// node --test test/unit — Deck-Speicher gegen eine nachgebaute Relay-Session.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createDeckStore, slideFromLayout, mergeDecks, cleanDeck, TYPE, LABEL, deckLabel } from "../../src/deck-store.js";

const RELAY = "r".repeat(64).replace(/r/g, "a"), ME = "b".repeat(64), AGENT = "c".repeat(64), BOB = "d".repeat(64);
function fakeRelay() {
  const events = []; let n = 0; const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
  const meta = (ch, labels) => events.push({ id: "m" + n++, kind: 39000, pubkey: RELAY, created_at: n, content: "", tags: [["d", ch], ["private"], ["t", "system"], ...labels.map((l) => ["t", l])] });
  const roster = (ch, roles) => events.push({ id: "r" + n++, kind: 39002, pubkey: RELAY, created_at: n, content: "", tags: [["d", ch], ...Object.entries(roles).map(([k, r]) => ["p", k, "", r])] });
  const rolesOf = (ch) => { const r = events.filter((e) => e.kind === 39002 && tag(e, "d") === ch).at(-1); return Object.fromEntries(r.tags.filter((t) => t[0] === "p").map((t) => [t[1], t[3]])); };
  const match = (e, f) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.ids || f.ids.includes(e.id)) && (!f.authors || f.authors.includes(e.pubkey)) &&
    Object.entries(f).filter(([k]) => k.startsWith("#")).every(([k, v]) => e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
  const session = (viewer) => ({
    viewer, relayAuthor: RELAY,
    async snapshotRead(filters) {
      let out = [];
      for (const f of filters) {
        let hits = events.filter((e) => match(e, f));
        if (f.kinds?.includes(45010)) {
          hits = hits.filter((e) => rolesOf(tag(e, "h"))[viewer]);
          if (f.artifact === "current") { const by = new Map(); for (const e of hits) by.set(tag(e, "d"), e); hits = [...by.values()]; }
        }
        if (f.kinds?.includes(39000) && !f["#d"]) hits = hits.filter((e) => rolesOf(tag(e, "d"))[viewer]);
        out.push(...hits);
      }
      return out;
    },
    configArtifactWriter: {
      async sign(t) { return { ...t, id: "e" + n++, pubkey: viewer }; },
      async publish(e) {
        const ch = tag(e, "h"), d = tag(e, "d");
        const role = rolesOf(ch)[viewer];
        if (!role || role === "guest") throw new Error("restricted: not allowed");
        const cur = events.filter((x) => x.kind === 45010 && tag(x, "d") === d).at(-1);
        if (cur && tag(e, "prev") !== cur.id) throw new Error("conflict: prev is not the current revision");
        events.push(e); return e;
      },
    },
    channelCreation: { async create(input) { const ch = crypto.randomUUID(); meta(ch, input.labels); roster(ch, { [viewer]: "owner" }); return ch; } },
    memberAdditions: { async add(ch, key) { roster(ch, { ...rolesOf(ch), [key]: "member" }); } },
    memberAdministration: { async run(ch, c) { const r = { ...rolesOf(ch) }; if (c.role === "remove") delete r[c.pubkey]; else r[c.pubkey] = c.role; roster(ch, r); } },
    outbox: { supports: () => true, send(e) { const ch = tag(e, "h"); roster(ch, { ...rolesOf(ch), [tag(e, "p")]: tag(e, "role") }); return "x"; } },
    channelWrites: { async delivered() {} },
  });
  return { events, session };
}
const layout = { id: "title_intro", description: "lang", components: [{ id: "c", description: "weg", elements: [{ type: "text", runs: [{ text: "Hallo" }] }] }] };

test("neu ist privat, Agent bekommt Zugriff, Bob nicht", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "Test", deck: { template: "general", slides: [slideFromLayout(layout)] }, agent: AGENT });
  assert.equal(d.deck.slides[0].ui.description, undefined, "Beschreibungen entfernt");
  assert.equal(d.deck.slides[0].ui.components[0].description, undefined);
  const meta = r.events.find((e) => e.kind === 39000);
  assert.ok(meta.tags.some((t) => t[1] === LABEL) && meta.tags.some((t) => t[1] === deckLabel(d.id)));
  assert.equal((await me.list()).length, 1);
  assert.equal((await bob.list()).length, 0);
  const s = await me.sharing(d);
  assert.equal(s.me, "owner"); assert.equal(s.roles[AGENT], "member");
});
test("gleiche id legt keinen zweiten Speicher an", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME));
  const id = crypto.randomUUID();
  await me.create({ id, title: "A" }); await me.create({ id, title: "A" });
  assert.equal(r.events.filter((e) => e.kind === 39000).length, 1);
  assert.equal(r.events.filter((e) => e.kind === 45010).length, 1);
});
test("teilen: lesen darf nicht speichern, bearbeiten schon, entfernen", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout)] } });
  await me.share(d, BOB, "read");
  const seen = await bob.get(d.channel, d.id);
  assert.equal(seen.title, "T");
  await assert.rejects(bob.save(seen, seen.deck));
  await me.share(d, BOB, "edit");
  const saved = await bob.save(seen, { ...seen.deck, slides: [...seen.deck.slides, slideFromLayout(layout)] });
  assert.equal(saved.count, 2);
  await me.share(d, BOB, "remove");
  assert.equal((await bob.list()).length, 0);
  await assert.rejects(bob.share(d, ME, "remove"));
});
test("Konflikt wird pro Folie zusammengeführt", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout), slideFromLayout(layout)] } });
  await me.share(d, BOB, "edit");
  const mine = await me.get(d.channel, d.id), theirs = await bob.get(d.channel, d.id);
  const t2 = structuredClone(theirs.deck); t2.slides[1].notes = "von Bob"; await bob.save(theirs, t2);
  const m2 = structuredClone(mine.deck); m2.slides[0].notes = "von mir";
  const out = await me.save(mine, m2);
  assert.equal(out.merged, true);
  assert.equal(out.deck.slides[0].notes, "von mir"); assert.equal(out.deck.slides[1].notes, "von Bob");
});
test("Papierkorb und Wiederherstellen", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME));
  const d = await me.create({ title: "Weg", deck: { slides: [slideFromLayout(layout)] } });
  await me.trash(d);
  assert.equal((await me.list()).length, 0); assert.equal((await me.list({ trash: true })).length, 1);
  const back = await me.restore(d);
  assert.equal(back.title, "Weg"); assert.equal(back.deck.slides.length, 1);
  assert.equal((await me.list()).length, 1);
  assert.ok((await me.history(d)).length >= 3);
});

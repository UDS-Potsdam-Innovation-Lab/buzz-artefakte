// node --test test/unit — Deck-Speicher gegen eine nachgebaute Relay-Session.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fakeRelay, RELAY, ME, AGENT, BOB } from "../fake-relay.mjs";
import { createDeckStore, slideFromLayout, mergeDecks, cleanDeck, TYPE, LABEL, deckLabel } from "../../src/deck-store.js";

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
test("Teilen prüft die erwartete Rolle (wie der Mitglieder-Dialog von Docs)", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout)] } });
  await assert.rejects(me.share(d, BOB, "edit", undefined, { expectedRole: "guest" }), /geändert/);
  await me.share(d, BOB, "read", undefined, { expectedRole: "absent" });
  await assert.rejects(me.share(d, BOB, "edit", undefined, { expectedRole: "absent" }), /geändert/);
  const after = await me.share(d, BOB, "edit", undefined, { expectedRole: "guest" });
  assert.equal(after.roles[BOB], "member");
});
test("Live: follow meldet neue Revisionen anderer", async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout)] } });
  await me.share(d, BOB, "edit");
  const seen = [];
  const stop = r.session(ME).artifacts.follow([d.channel], (events) => seen.push(...events));
  const cur = await bob.get(d.channel, d.id);
  await bob.save(cur, { ...cur.deck, slides: [...cur.deck.slides, slideFromLayout(layout)] });
  await new Promise((res) => setTimeout(res, 0));
  stop();
  assert.ok(seen.some((e) => e.kind === 45010 && e.pubkey === BOB));
});

// node --test test/unit — Anwesenheit (weiche Sperre) und Besprechung gegen die nachgebaute Relay-Session.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fakeRelay, ME, BOB, AGENT } from "../fake-relay.mjs";
import { createDeckStore, slideFromLayout } from "../../src/deck-store.js";
import { derivedId, mergePresence, activePeople, peopleBySlide, editorsOf, PRESENCE_TYPE, STALE } from "../../src/presence.js";
import { discussionOf, discussionMessage, slideLabel, unreadCount } from "../../src/discussion.js";

const layout = { id: "title_intro", components: [] };
const setup = async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout), slideFromLayout(layout)] } });
  await me.share(d, BOB, "edit");
  return { r, me, bob, d };
};

test("derivedId: NIP-AR-UUIDv8, stabil, je Person verschieden", async () => {
  const a = await derivedId("h", PRESENCE_TYPE, "x:" + ME), b = await derivedId("h", PRESENCE_TYPE, "x:" + ME), c = await derivedId("h", PRESENCE_TYPE, "x:" + BOB);
  assert.match(a, /^[0-9a-f]{8}-[0-9a-f]{4}-8[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.equal(a, b); assert.notEqual(a, c);
});

test("Anwesenheit: create, dann update mit prev; Bob sieht mich auf Folie 1", async () => {
  const { r, me, bob, d } = await setup();
  const w = me.presenceWriter(d);
  const s1 = d.deck.slides[0].id, s2 = d.deck.slides[1].id;
  await w.set(s1, "view");
  await w.set(s1, "view"); // gleich → kein Schreiben
  await w.set(s2, "edit");
  const mine = r.events.filter((e) => e.kind === 45010 && e.tags.some((t) => t[0] === "type" && t[1] === PRESENCE_TYPE));
  assert.equal(mine.length, 2);
  assert.equal(mine[0].tags.find((t) => t[0] === "op")[1], "create");
  assert.equal(mine[1].tags.find((t) => t[0] === "prev")[1], mine[0].id);
  const now = mine[1].created_at * 1000 + 1000;
  const table = mergePresence(new Map(), await bob.readPresence(d), d.id);
  assert.deepEqual(activePeople(table, BOB, now).map((p) => p.pubkey), [ME]);
  assert.deepEqual([...peopleBySlide(table, BOB, now).keys()], [s2]);
  assert.equal(editorsOf(table, BOB, s2, now).length, 1, "Folie 2 ist für Bob weich gesperrt");
  assert.equal(editorsOf(table, BOB, s1, now).length, 0);
  assert.equal(editorsOf(table, ME, s2, now).length, 0, "eigene Anwesenheit sperrt nie");
  assert.equal(activePeople(table, BOB, now + STALE).length, 0, "veraltet → weg");
  // Gesehene Präsenz eines anderen Foliensatzes zählt nicht.
  assert.equal(mergePresence(new Map(), await bob.readPresence(d), "anders").size, 0);
});

test("Anwesenheit: neuer Schreiber findet die bestehende Revision (Neustart der App)", async () => {
  const { r, me, d } = await setup();
  await me.presenceWriter(d).set("a", "view");
  await me.presenceWriter(d).set("b", "left"); // frischer Writer kennt prev nicht → Konflikt → Kopf lesen → update
  const p = r.events.filter((e) => e.kind === 45010 && e.tags.some((t) => t[1] === PRESENCE_TYPE));
  assert.equal(p.length, 2);
  assert.equal(p[1].tags.find((t) => t[0] === "op")[1], "update");
  const table = mergePresence(new Map(), p, d.id);
  assert.equal(activePeople(table, BOB, p[1].created_at * 1000).length, 0, "„left“ ist nicht mehr da");
});

test("Anwesenheit: Nur-Lesen darf nicht schreiben (Fehler, kein Absturz)", async () => {
  const { me, bob, d } = await setup();
  await me.share(d, BOB, "read");
  await assert.rejects(bob.presenceWriter(d).set("a", "view"));
});

test("Besprechung: senden, lesen, Folienbezug, Agent-Erwähnung, Bob ohne Zugriff sieht nichts", async () => {
  const { r, me, bob, d } = await setup();
  const sid = d.deck.slides[1].id;
  await me.sendDiscussion(d, { text: "Folie 2 ist zu voll", slide: sid });
  await bob.sendDiscussion(d, { text: "kürze ich", agents: [{ pubkey: AGENT, name: "Crafti" }], context: "Betrifft den Foliensatz in [🖼 T](buzz://plugin?id=uds.slides)." });
  const msgs = discussionOf(await me.readDiscussion(d), d.channel);
  assert.equal(msgs.length, 2);
  assert.equal(msgs[0].slide, sid); assert.equal(slideLabel(d.deck.slides, msgs[0].slide), "Folie 2");
  assert.ok(msgs[1].text.startsWith("@Crafti kürze ich")); assert.deepEqual(msgs[1].mentions, [AGENT]);
  assert.ok(msgs[1].text.includes("buzz://plugin"), "Agent bekommt den Link");
  assert.equal(unreadCount(msgs, ME, 0), 1);
  assert.equal(unreadCount(msgs, ME, msgs[1].at), 0);
  await me.share(d, BOB, "remove");
  assert.equal(discussionOf(await bob.readDiscussion(d), d.channel).length, 0);
  await assert.rejects(bob.sendDiscussion(d, { text: "hallo" }));
  void r;
});

test("Besprechung: leere und zu lange Nachrichten, gelöschte Nachrichten", () => {
  assert.throws(() => discussionMessage({ channel: "c", text: "  " }));
  assert.throws(() => discussionMessage({ channel: "c", text: "x".repeat(5000) }));
  const ev = (id, pk, extra = {}) => ({ id, pubkey: pk, kind: 9, created_at: 1, content: "hi", tags: [["h", "c"]], ...extra });
  const list = discussionOf([ev("1", ME), ev("2", BOB), { id: "3", pubkey: BOB, kind: 5, tags: [["e", "2"]] }, { id: "4", pubkey: ME, kind: 5, tags: [["e", "1"]] }, ev("5", BOB, { tags: [["h", "anders"]] })], "c");
  assert.deepEqual(list.map((m) => m.id), []);
  assert.equal(discussionOf([ev("1", ME), { id: "3", pubkey: BOB, kind: 5, tags: [["e", "1"]] }], "c").length, 1, "fremde Löschung zählt nicht");
});

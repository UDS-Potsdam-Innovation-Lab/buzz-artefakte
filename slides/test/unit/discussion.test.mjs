// node --test test/unit — Besprechung gegen die nachgebaute Relay-Session.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fakeRelay, ME, BOB, AGENT } from "../fake-relay.mjs";
import { createDeckStore, slideFromLayout } from "../../src/deck-store.js";
import { discussionOf, discussionMessage, slideLabel, unreadCount } from "../../src/discussion.js";

const layout = { id: "title_intro", components: [] };
const setup = async () => {
  const r = fakeRelay(); const me = createDeckStore(() => r.session(ME)), bob = createDeckStore(() => r.session(BOB));
  const d = await me.create({ title: "T", deck: { slides: [slideFromLayout(layout), slideFromLayout(layout)] } });
  await me.share(d, BOB, "edit");
  return { r, me, bob, d };
};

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

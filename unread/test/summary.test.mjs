import assert from "node:assert/strict";
import { summarize } from "../src/summary.js";
const now = 1_000_000;
const ch = { d1: { channelType: "dm", participants: ["me", "bob"] }, c1: { channelType: "stream", name: "infra" } };
const ppl = { bob: { name: "Bob" }, ann: { name: "Ann", isAgent: true } };
const opt = (o = {}) => ({ now, viewer: "me", channel: (id) => ch[id], person: (p) => ppl[p], ...o });
const items = [
  { channelId: "c1", authorId: "ann", unreadCount: 2, mentioned: false, thread: true, messageId: "m3", rootId: "r1", messages: [{ createdAt: now - 7200 }] },
  { channelId: "d1", authorId: "bob", unreadCount: 1, mentioned: false, messageId: "m1", messages: [{ createdAt: now - 4000 }], preview: "GEHEIM" },
  { channelId: "c1", authorId: "bob", unreadCount: 1, mentioned: true, messageId: "m2", messages: [{ createdAt: now - 60 }] },
  { channelId: "c1", authorId: "bob", unreadCount: 0, mentioned: true, messageId: "m4", messages: [{ createdAt: now - 9000 }] },
  { channelId: "c1", authorId: "me", unreadCount: 1, messageId: "m5", messages: [{ createdAt: now - 9000 }] },
];
let r = summarize(items, opt());
assert.equal(r.count, 2); assert.equal(r.messages, 3);
assert.equal(r.items[0].kind, "dm"); assert.deepEqual(r.items[0].with, ["Bob"]);
assert.equal(r.items[1].where, "#infra"); assert.equal(r.items[1].from_agent, true);
assert.ok(r.items[1].link.includes("thread=r1"));
assert.ok(!JSON.stringify(r).includes("GEHEIM"), "keine Texte");
r = summarize(items, opt({ minAge: 0 })); assert.equal(r.count, 3);
r = summarize(items, opt({ minAge: 0, mentionsOnly: true })); assert.deepEqual(r.items.map((i) => i.kind), ["dm", "mention"]);
assert.equal(summarize([], opt()).count, 0);
console.log("summary: ok");

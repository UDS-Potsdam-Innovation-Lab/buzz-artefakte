// node --test test/unit — Agent-Werkzeuge v2 und Folieninhalt gegen nachgebaute Relay-Session und Vorlage.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fakeRelay, ME, AGENT, BOB } from "../fake-relay.mjs";
import { agentToolsV2 } from "../../src/agent-v2.js";
import { contentSchema, readContent, applyContent, checkContent } from "../../src/content.js";
import { createDeckStore } from "../../src/deck-store.js";

const text = (name, t, max) => ({ type: "text", name, decorative: false, max_length: max, runs: [{ text: t, font: { size: 20 } }] });
const icon = (name) => ({ type: "image", name, decorative: false, is_icon: true, data: "/static/icons/placeholder.svg" });
const card = (n) => ({ type: "group", name: `card_${n}`, children: [icon(`card_icon_${n}`), text(`card_title_${n}`, `Karte ${n}`, 20)] });
const TEMPLATE = { id: "test", name: "Test", layouts: [
  { id: "title", description: "Titel", components: [
    { id: "bg", elements: [{ type: "vector", points: [] }] },
    { id: "head", elements: [text("heading", "Überschrift", 30), text("sub", "Unterzeile", 80)] },
  ] },
  { id: "cards", description: "Karten", components: [
    { id: "head", elements: [text("heading", "Überschrift", 30)] },
    { id: "body", elements: [{ type: "flex", name: "cards", min_children: 2, max_children: 4, children: [card(1), card(2)] }] },
  ] },
] };

test("Schema, Lesen und Einsetzen: Felder, Listen, Icons", () => {
  const l = TEMPLATE.layouts[1];
  const s = contentSchema(l);
  assert.deepEqual(Object.keys(s.properties), ["head", "body"]);
  assert.equal(s.properties.body.properties.cards.type, "array");
  assert.deepEqual(Object.keys(s.properties.body.properties.cards.items.properties), ["card_icon", "card_title"]);
  const c = readContent(l);
  assert.equal(c.body.cards[1].card_title, "Karte 2");
  const out = applyContent(l, { body: { cards: [{ card_title: "A", card_icon: { icon: "rocket" } }, { card_title: "B" }, { card_title: "C" }] } });
  const r = readContent(out);
  assert.deepEqual(r.body.cards.map((x) => x.card_title), ["A", "B", "C"]);
  assert.equal(r.body.cards[0].card_icon.icon, "rocket");
  assert.equal(out.components[1].elements[0].children[2].name, "card_3", "neue Einträge neu nummeriert");
  assert.equal(r.head.heading, "Überschrift", "nicht angegebene Felder bleiben");
  assert.equal(out.components[1].elements[0].children[0].children[1].runs[0].font.size, 20, "Schrift bleibt");
  assert.deepEqual(checkContent(s, { body: { cards: [{ card_title: "x" }] } }).errors.length, 1, "zu wenige Karten");
  assert.match(checkContent(s, { head: { titel: "x" } }).errors[0], /unbekanntes Feld/);
  assert.equal(checkContent(s, { head: { heading: "x".repeat(40) } }).warnings.length, 1, "zu lang = Warnung");
});

function setup() {
  const r = fakeRelay();
  const posts = [];
  const agentSession = () => r.session(AGENT);
  const tools = Object.fromEntries(agentToolsV2({
    ownerSession: () => r.session(ME), agentSession,
    listTemplates: async () => [{ id: "test", name: "Test" }],
    loadTemplate: async (id) => { if (id !== "test") throw new Error("nicht gefunden"); return TEMPLATE; },
    assetExists: async (p) => !/gibtsnicht/.test(p),
    postCard: async (_c, context, d, t) => posts.push({ context, d, t }),
  }).map((t) => [t.name, t]));
  const client = { pubkey: AGENT, owner: ME };
  const call = async (name, args, context = { channel: "chat" }) => JSON.parse(await tools[name].call(client, context, args));
  return { r, tools, call, posts, client };
}

test("Agent legt privaten Foliensatz an: Besitzer:in ist der Mensch, Agent darf bearbeiten, Bob nicht", async () => {
  const { r, call, posts } = setup();
  const d = await call("slides_create", { title: "Plan", template: "test", slides: [
    { layout: "title", content: { head: { heading: "Hallo", sub: "Welt" } }, notes: "Sag hallo" },
    { layout: "cards", content: { head: { heading: "Drei Punkte" }, body: { cards: [{ card_title: "Eins", card_icon: { icon: "users" } }, { card_title: "Zwei" }, { card_title: "Drei" }] } } },
  ] });
  assert.equal(d.slides, 2);
  assert.equal(posts.length, 1);
  const me = createDeckStore(() => r.session(ME));
  const share = await me.sharing((await me.list())[0]);
  assert.equal(share.me, "owner");
  assert.equal(share.roles[AGENT], "member");
  assert.equal((await createDeckStore(() => r.session(BOB)).list()).length, 0);
  const created = r.events.filter((e) => e.kind === 45010).at(-1);
  assert.equal(created.pubkey, AGENT, "Inhalt signiert der Agent");
  assert.equal(created.tags.find((t) => t[0] === "creator")[1], ME);

  const got = await call("slides_get", { id: "#" + d.short_id.slice(1) });
  assert.equal(got.slides[0].content.head.heading, "Hallo");
  assert.equal(got.slides[0].notes, "Sag hallo");
  assert.deepEqual(got.slides[1].content.body.cards.map((c) => c.card_title), ["Eins", "Zwei", "Drei"]);
});

test("Ändern: Felder setzen, einfügen, verschieben, löschen, Layout wechseln", async () => {
  const { call } = setup();
  const d = await call("slides_create", { title: "Plan", template: "test", post: false, slides: [{ layout: "title", content: { head: { heading: "A", sub: "a" } } }] });
  await call("slides_update", { id: d.id, title: "Plan 2", ops: [
    { op: "set", index: 0, content: { head: { sub: "neu" } } },
    { op: "insert", index: 1, layout: "cards", content: { head: { heading: "B" } } },
    { op: "insert", index: 0, layout: "title", content: { head: { heading: "Start" } } },
    { op: "move", from: 0, to: 2 },
  ] });
  let g = await call("slides_get", { id: d.id });
  assert.equal(g.title, "Plan 2");
  assert.deepEqual(g.slides.map((s) => s.content.head.heading), ["A", "B", "Start"]);
  assert.equal(g.slides[0].content.head.sub, "neu");
  await call("slides_update", { id: d.id, ops: [{ op: "set", index: 0, layout: "cards" }, { op: "delete", index: 2 }] });
  g = await call("slides_get", { id: d.id });
  assert.equal(g.slides.length, 2);
  assert.equal(g.slides[0].layout, "cards");
  assert.equal(g.slides[0].content.head.heading, "A", "Inhalt beim Layoutwechsel übernommen");
});

test("Fehler sind verständlich: falsches Feld, falsches Layout, unbekanntes Icon, fremder Besitzer", async () => {
  const { call, tools } = setup();
  await assert.rejects(call("slides_create", { title: "X", template: "test", slides: [{ layout: "title", content: { head: { titel: "x" } } }] }), /Folie 0: .*unbekanntes Feld/s);
  await assert.rejects(call("slides_create", { title: "X", template: "test", slides: [{ layout: "nope" }] }), /Layout nope gibt es/);
  await assert.rejects(call("slides_create", { title: "X", template: "test", slides: [{ layout: "cards", content: { body: { cards: [{ card_icon: { icon: "gibtsnicht" } }, {}] } } }] }), /Icons gibt es nicht: gibtsnicht/);
  await assert.rejects(tools.slides_create.call({ pubkey: AGENT, owner: BOB }, {}, { title: "X", template: "test", slides: [{ layout: "title" }] }), /Person, der du gehörst/);
  await assert.rejects(call("slides_get", { id: "#ffffff" }), /nicht gefunden/);
});

test("Vorlagen: Liste, Layouts mit Feldern, Schema mit Beispiel", async () => {
  const { call } = setup();
  assert.equal((await call("slides_templates", {}))[0].id, "test");
  const t = await call("slides_templates", { template: "test" });
  assert.equal(t.layouts[1].fields.body.cards, "2–4 × {card_icon:Icon,card_title:Text ≤20}");
  const one = await call("slides_templates", { template: "test", layout: "cards" });
  assert.equal(one.example.body.cards.length, 2);
  assert.ok(one.schema.properties.head);
});

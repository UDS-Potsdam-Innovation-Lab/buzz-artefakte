// node --test test/unit — Layout wechseln mit Inhalt (relayout).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readContent, applyContent } from "../../src/content.js";
import { slideFromLayout } from "../../src/deck-store.js";
import { relayout } from "../../src/relayout.js";

const text = (name, t, max = 200) => ({ type: "text", name, decorative: false, max_length: max, runs: [{ text: t, font: { size: 20 } }] });
const list = (name, items, max = 6) => ({ type: "text-list", name, decorative: false, max_items: max, items: items.map((t) => [{ text: t }]) });
const L = {
  cards: { id: "cards", components: [
    { id: "kopf", elements: [text("datum", "Datum")] },
    { id: "inhalt", elements: [text("titel", "Folientitel"), text("karte1_titel", "Karte A"), list("karte1_punkte", ["a", "b"]), text("karte2_titel", "Karte B"), text("karte2_text", "Beispieltext")] },
  ] },
  bullets: { id: "bullets", components: [
    { id: "kopf", elements: [text("datum", "Datum")] },
    { id: "inhalt", elements: [text("titel", "Folientitel"), list("punkte", ["eins", "zwei"])] },
  ] },
  statement: { id: "statement", components: [
    { id: "inhalt", elements: [text("titel", "Titel"), text("aussage", "Aussage")] },
  ] },
};
function filled() {
  const s = slideFromLayout(L.cards);
  s.id = "s1"; s.notes = "Notiz";
  s.ui = applyContent(s.ui, { inhalt: { titel: "Pilot", karte1_titel: "Stand", karte1_punkte: ["12 Schulen", "300 Lehrkräfte"], karte2_text: "Netz langsam" } });
  s.ui.components.push({ id: "user_text_abc", position: { x: 10, y: 10 }, elements: [text("frei", "Mein Element")] });
  return s;
}

test("Titel bleibt, Liste und Texte wandern in die Punkte, Beispieltexte nicht", () => {
  const r = relayout(filled(), L.cards, L.bullets);
  const c = readContent(r.slide.ui);
  assert.equal(c.inhalt.titel, "Pilot");
  assert.deepEqual(c.inhalt.punkte, ["Stand: 12 Schulen · 300 Lehrkräfte", "Netz langsam"]);
  assert.equal(c.kopf.datum, "Datum");
  assert.ok(!JSON.stringify(c).includes("Karte B") && !JSON.stringify(c).includes("Beispieltext"));
  assert.deepEqual(r.dropped, []);
  assert.equal(r.slide.id, "s1");
  assert.equal(r.slide.notes, "Notiz");
  assert.equal(r.slide.layout, "bullets");
  assert.ok(r.slide.ui.components.some((x) => x.id === "user_text_abc"), "eigenes Element fehlt");
});

test("Wenig Platz: Karten werden zu Zeilen im Textfeld; zurück bleibt der Titel erhalten", () => {
  const r = relayout(filled(), L.cards, L.statement);
  const c = readContent(r.slide.ui);
  assert.equal(c.inhalt.titel, "Pilot");
  assert.equal(c.inhalt.aussage, "• Stand: 12 Schulen · 300 Lehrkräfte\n• Netz langsam");
  assert.deepEqual(r.dropped, []);
  const back = relayout(r.slide, L.statement, L.cards);
  assert.equal(readContent(back.slide.ui).inhalt.titel, "Pilot");
});

test("Mehr Punkte als Karten: Punkte werden auf die Karten verteilt", () => {
  const s = slideFromLayout(L.bullets);
  s.ui = applyContent(s.ui, { inhalt: { punkte: ["1", "2", "3", "4", "5", "6"] } });
  const r = relayout(s, L.bullets, L.cards);
  const c = readContent(r.slide.ui).inhalt;
  assert.deepEqual(c.karte1_punkte, ["1", "2", "3"]);
  assert.equal(c.karte2_text, "4\n5\n6");
  assert.equal(c.karte1_titel, "");
  assert.deepEqual(r.dropped, []);
});

const icon = (name) => ({ type: "image", name, is_icon: true, data: "/static/icons/bold/star-bold.svg" });
const L2 = {
  three: { id: "three", components: [{ id: "inhalt", elements: [text("titel", "Titel"),
    icon("icon_1"), text("ueberschrift_1", "Erstes"), text("text_1", "Satz eins"),
    icon("icon_2"), text("ueberschrift_2", "Zweites"), text("text_2", "Satz zwei"),
    icon("icon_3"), text("ueberschrift_3", "Drittes"), text("text_3", "Satz drei")] }] },
  only: { id: "only", components: [{ id: "inhalt", elements: [text("titel", "Titel")] }] },
};

test("Nummerierte Felder (ueberschrift_1, text_1 …) sind Einträge: Karten → drei Punkte", () => {
  const r = relayout(filled(), L.cards, L2.three);
  const c = readContent(r.slide.ui).inhalt;
  assert.equal(c.titel, "Pilot");
  assert.equal(c.ueberschrift_1, "Stand");
  assert.equal(c.text_1, "12 Schulen\n300 Lehrkräfte");
  assert.equal(c.ueberschrift_2, "");
  assert.equal(c.text_2, "Netz langsam");
  assert.equal(c.ueberschrift_3, "Drittes", "unbenutzter Eintrag behält den Platzhalter");
  const back = readContent(relayout(r.slide, L2.three, L.bullets).slide.ui).inhalt;
  assert.deepEqual(back.punkte, ["Stand: 12 Schulen\n300 Lehrkräfte", "Netz langsam"]);
});

test("Kein Platz: Texte landen in den Sprechernotizen, nichts geht verloren", () => {
  const r = relayout(filled(), L.cards, L2.only);
  assert.equal(readContent(r.slide.ui).inhalt.titel, "Pilot");
  assert.ok(r.slide.notes.startsWith("Notiz\n\nAus dem vorigen Layout (nicht untergebracht):"));
  for (const t of ["Stand", "12 Schulen", "Netz langsam"]) assert.ok(r.slide.notes.includes(t), t);
  assert.equal(r.dropped.length, 2);
});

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
  assert.deepEqual(c.inhalt.punkte, ["12 Schulen", "300 Lehrkräfte", "Stand", "Netz langsam"]);
  assert.equal(c.kopf.datum, "Datum");
  assert.ok(!JSON.stringify(c).includes("Karte B") && !JSON.stringify(c).includes("Beispieltext"));
  assert.deepEqual(r.dropped, []);
  assert.equal(r.slide.id, "s1");
  assert.equal(r.slide.notes, "Notiz");
  assert.equal(r.slide.layout, "bullets");
  assert.ok(r.slide.ui.components.some((x) => x.id === "user_text_abc"), "eigenes Element fehlt");
});

test("Wenig Platz: übrige Texte werden gemeldet; zurück bleibt der Titel erhalten", () => {
  const r = relayout(filled(), L.cards, L.statement);
  const c = readContent(r.slide.ui);
  assert.equal(c.inhalt.titel, "Pilot");
  assert.equal(c.inhalt.aussage, "Netz langsam");
  assert.deepEqual(r.dropped, ["Stand", "12 Schulen · 300 Lehrkräfte"]);
  const back = relayout(r.slide, L.statement, L.cards);
  assert.equal(readContent(back.slide.ui).inhalt.titel, "Pilot");
});

test("Liste wird gekürzt, wenn das Ziel weniger Punkte erlaubt", () => {
  const s = slideFromLayout(L.bullets);
  s.ui = applyContent(s.ui, { inhalt: { punkte: ["1", "2", "3", "4", "5", "6"] } });
  const r = relayout(s, L.bullets, L.cards);
  assert.deepEqual(readContent(r.slide.ui).inhalt.karte1_punkte, ["1", "2", "3", "4", "5", "6"]);
});

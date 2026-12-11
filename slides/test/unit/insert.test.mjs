// node --test test/unit — Elemente einfügen (Werkzeugleiste über der Folie).
import { test } from "node:test";
import assert from "node:assert/strict";
import { insertElement, makeElement, themeOf, fitInto } from "../../src/insert.js";

const tpl = { theme: { colors: { primary: "#FE7235", primary_text: "#000000" }, fonts: { textFont: { name: "Rethink Sans" } } } };
const ui = { id: "title_intro", components: [{ id: "bg", position: { x: 0, y: 0 }, elements: [] }] };

test("Vorlagenfarben und -schrift werden übernommen", () => {
  const t = themeOf(tpl);
  const el = makeElement("text", t);
  assert.equal(el.font.family, "Rethink Sans");
  assert.equal(el.runs[0].font.color, "#000000");
  assert.equal(makeElement("rect", t).fill.color, "#FE7235");
  assert.equal(themeOf(null).font, "Inter");
});

test("Einfügen hängt eine eigene Komponente an, Original bleibt unverändert", () => {
  const next = insertElement(ui, makeElement("text", themeOf(tpl)), () => 0.5);
  assert.equal(ui.components.length, 1);
  assert.equal(next.components.length, 2);
  const c = next.components[1];
  assert.match(c.id, /^user_text_/);
  assert.deepEqual(c.position, { x: 400, y: 320 }, "mittig");
  assert.equal(next.id, "title_intro");
});

test("Weitere Einfügungen rücken versetzt ein und haben eindeutige IDs", () => {
  let u = ui; const seq = [0.1, 0.1, 0.2];
  let i = 0; const rand = () => seq[i++ % seq.length];
  u = insertElement(u, makeElement("rect", themeOf(tpl)), rand);
  u = insertElement(u, makeElement("rect", themeOf(tpl)), rand);
  const [a, b] = u.components.slice(1);
  assert.notEqual(a.id, b.id);
  assert.equal(b.position.x - a.position.x, 24);
});

test("Bild behält Seitenverhältnis, Pfeil ist offene Linie mit Spitze", () => {
  const img = makeElement("image", themeOf(tpl), { url: "https://x/y.png", width: 4000, height: 2000 });
  assert.deepEqual(img.size, { width: 640, height: 320 });
  assert.equal(img.data, "https://x/y.png");
  const arrow = makeElement("arrow", themeOf(tpl));
  assert.equal(arrow.closed, false); assert.equal(arrow.end_marker, "arrow");
  assert.deepEqual(fitInto(100, 50, 640, 400), { width: 100, height: 50 });
  assert.equal(makeElement("ellipse", themeOf(tpl)).shape, "ellipse");
  assert.throws(() => makeElement("nope", themeOf(tpl)));
});

test("Leere oder kaputte Folie: Einfügen geht trotzdem", () => {
  const next = insertElement(null, makeElement("text", themeOf(null)));
  assert.equal(next.components.length, 1);
});

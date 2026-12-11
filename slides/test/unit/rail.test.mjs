import test from "node:test";
import assert from "node:assert/strict";
import { moveSlides, nudgeSlides, duplicateSlides, deleteSlides, selectAfterClick, createHistory } from "../../src/rail.js";

const S = (...ids) => ids.map((id) => ({ id, ui: { t: id } }));
const ids = (a) => a.map((s) => s.id).join("");

test("moveSlides verschiebt einzelne und mehrere Folien", () => {
  assert.equal(ids(moveSlides(S("a", "b", "c", "d"), ["a"], 3)), "bcad");
  assert.equal(ids(moveSlides(S("a", "b", "c", "d"), ["d"], 0)), "dabc");
  assert.equal(ids(moveSlides(S("a", "b", "c", "d"), ["a", "c"], 4)), "bdac");
  assert.equal(ids(moveSlides(S("a", "b", "c", "d"), ["b", "d"], 0)), "bdac");
  assert.equal(ids(moveSlides(S("a", "b"), ["x"], 0)), "ab");
});

test("nudgeSlides schiebt den Block um eins", () => {
  assert.equal(ids(nudgeSlides(S("a", "b", "c", "d"), ["b", "c"], -1)), "bcad");
  assert.equal(ids(nudgeSlides(S("a", "b", "c", "d"), ["b", "c"], 1)), "adbc");
  assert.equal(ids(nudgeSlides(S("a", "b"), ["a"], -1)), "ab");
  assert.equal(ids(nudgeSlides(S("a", "b"), ["b"], 1)), "ab");
});

test("duplicateSlides setzt Kopien hinter die letzte Auswahl, mit neuen ids", () => {
  let n = 0;
  const r = duplicateSlides(S("a", "b", "c"), ["a", "b"], () => `n${++n}`);
  assert.equal(ids(r.slides), "abn1n2c");
  assert.deepEqual(r.ids, ["n1", "n2"]);
  assert.deepEqual(r.slides[2].ui, { t: "a" });
  assert.notEqual(r.slides[2].ui, r.slides[0].ui);
});

test("deleteSlides entfernt und wählt die Nachfolgerin", () => {
  assert.deepEqual(((r) => [ids(r.slides), r.at])(deleteSlides(S("a", "b", "c", "d"), ["b", "c"])), ["ad", 1]);
  assert.deepEqual(((r) => [ids(r.slides), r.at])(deleteSlides(S("a", "b"), ["b"])), ["a", 0]);
  assert.deepEqual(((r) => [ids(r.slides), r.at])(deleteSlides(S("a"), ["a"])), ["", 0]);
});

test("selectAfterClick: einfach, ⌘ umschalten, ⇧ Bereich", () => {
  const sl = S("a", "b", "c", "d");
  assert.deepEqual(selectAfterClick(sl, ["a"], "a", "c", "plain"), { selected: ["c"], anchor: "c" });
  assert.deepEqual(selectAfterClick(sl, ["a"], "a", "c", "toggle").selected, ["a", "c"]);
  assert.deepEqual(selectAfterClick(sl, ["a", "c"], "c", "a", "toggle").selected, ["c"]);
  assert.deepEqual(selectAfterClick(sl, ["c"], "c", "c", "toggle").selected, ["c"]);
  assert.deepEqual(selectAfterClick(sl, ["b"], "b", "d", "range"), { selected: ["b", "c", "d"], anchor: "b" });
  assert.deepEqual(selectAfterClick(sl, ["c"], "c", "a", "range").selected, ["a", "b", "c"]);
});

test("createHistory fasst Bearbeitungen zusammen, Leisten-Aktionen nicht", () => {
  let t = 0;
  const hst = createHistory({ now: () => t, merge: 1000 });
  hst.record("v0", "edit"); t = 500; hst.record("v1", "edit"); t = 3000; hst.record("v2", "rail"); hst.record("v3", "rail");
  assert.equal(hst.undo("v4"), "v3");
  assert.equal(hst.undo("v3"), "v2");
  assert.equal(hst.undo("v2"), "v0");
  assert.equal(hst.undo("v0"), null);
  assert.equal(hst.redo("v0"), "v2");
  assert.ok(hst.canUndo && hst.canRedo);
  hst.record("v2", "rail");
  assert.equal(hst.canRedo, false);
  hst.clear();
  assert.equal(hst.canUndo, false);
});

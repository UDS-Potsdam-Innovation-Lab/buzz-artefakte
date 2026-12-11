import test from "node:test";
import assert from "node:assert/strict";
import { agentsIn, aiMessage } from "../../src/ai-request.js";
const A = "a".repeat(64), B = "b".repeat(64), ME = "c".repeat(64);
test("agentsIn: nur Agenten, ohne mich, sortiert", () => {
  const p = new Map([[A, { name: "Zed", isAgent: true }], [B, { name: "Mensch" }], [ME, { name: "Ich", isAgent: true }]]);
  assert.deepEqual(agentsIn([A, B, ME, "kaputt"], p, ME), [{ pubkey: A, name: "Zed" }]);
});
test("aiMessage: Folie oder ganzer Satz, Link maskiert", () => {
  const m = aiMessage({ agent: { name: "Fizz" }, title: "Plan [Q1]", link: "buzz://x", scope: "slide", slideNo: 3, slideCount: 8, prompt: " kürzer " });
  assert.match(m, /^@Fizz kürzer/);
  assert.match(m, /Folie 3 von 8 in \[🖼 Plan \\\[Q1\\\]\]\(buzz:\/\/x\)/);
  assert.match(m, /index 2/);
  assert.match(aiMessage({ agent: { name: "F" }, title: "T", link: "l", scope: "deck", slideCount: 2, prompt: "x" }), /ganzen Foliensatz \(2 Folien\)/);
});

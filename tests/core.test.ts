import { test } from "node:test";
import assert from "node:assert/strict";
import { ELEMENTS, analyze, demoResult } from "../src/core.ts";

test("dataset: first 20 complete plus known heavy elements", () => {
  assert.equal(ELEMENTS.length, 35);
  for (let z = 1; z <= 20; z++) assert.ok(ELEMENTS.some((e) => e.z === z), `Z=${z}`);
  assert.equal(ELEMENTS.find((e) => e.symbol === "Fe")?.name_pt, "Ferro");
  assert.equal(ELEMENTS.find((e) => e.symbol === "Au")?.name_es, "Oro");
});
test("search works in EN, PT and ES, accents optional", () => {
  assert.equal(analyze({ query: "iron" }).elements[0].symbol, "Fe");
  assert.equal(analyze({ query: "oxigenio" }).elements[0].symbol, "O");
  assert.equal(analyze({ query: "azufre" }).elements[0].symbol, "S");
  assert.equal(analyze({ query: "79" }).elements[0].symbol, "Au");
});
test("category and period filters", () => {
  assert.equal(analyze({ category: "halogen" }).matched, 4);
  assert.equal(analyze({ period: 2 }).matched, 8);
  assert.equal(analyze({ query: "unobtainium" }).matched, 0);
});
test("demo is period 2, deterministic", () => {
  const d = demoResult();
  assert.equal(d.matched, 8);
  assert.equal(d.elements[0].symbol, "Li");
  assert.equal(d.reference_date, "2026-12-18");
});

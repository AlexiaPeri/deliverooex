import { test } from "node:test";
import assert from "node:assert/strict";
import { isCompatible, MODES } from "./healthy.js";
import { dishes } from "./data.js";

// Sits exactly on several Diet limits.
const base = { kcal: 350, protein: 25, carbsPct: 45, fatPct: 30, satFatPct: 10, fiber: 6, fried: false, addedSugar: false, fruitJuice: false, confidence: 0.7 };
const diet = (changes) => isCompatible({ nutrition: { ...base, ...changes } }, "diet");

test("values on the limits pass", () => {
  assert.equal(diet({}), true);
});

test("values outside the calorie range fail", () => {
  assert.equal(diet({ kcal: 349 }), false);
  assert.equal(diet({ kcal: 551 }), false);
});

test("fried, added sugar and fruit juice are excluded", () => {
  for (const flag of ["fried", "addedSugar", "fruitJuice"]) assert.equal(diet({ [flag]: true }), false);
});

test("low confidence or missing data hides the dish", () => {
  assert.equal(diet({ confidence: 0.69 }), false);
  assert.equal(diet({ fried: undefined }), false);
  assert.equal(diet({ fiber: undefined }), false);
  assert.equal(isCompatible({}, "diet"), false);
});

test("every mode has at least two dishes on the menu", () => {
  for (const mode of MODES) assert.ok(dishes.filter((d) => isCompatible(d, mode.id)).length >= 2, mode.label);
});

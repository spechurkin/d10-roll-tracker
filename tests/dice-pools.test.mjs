import { strict as assert } from "node:assert";
import { test } from "node:test";
import { extractD10FacesFromRolls } from "../scripts/statistics.js";

const die = (...results) => ({ faces: 10, results: results.map((result) => ({ result })) });

test("V20: count each separate roll in a seven-die pool", () => {
  const rolls = [1, 2, 3, 4, 5, 6, 10].map((face) => ({ terms: [die(face)] }));
  assert.deepEqual(extractD10FacesFromRolls(rolls, { allTerms: true }), [1, 2, 3, 4, 5, 6, 10]);
  assert.deepEqual(extractD10FacesFromRolls(rolls), [1]);
});

test("V5: count regular and hunger dice and exclude discarded results", () => {
  const hunger = die(6, 10, 4);
  hunger.results[2].discarded = true;
  const rolls = [{ terms: [die(1, 2, 3, 4, 5), { operator: "+" }, hunger] }];
  assert.deepEqual(extractD10FacesFromRolls(rolls, { allTerms: true }), [1, 2, 3, 4, 5, 6, 10]);
  assert.deepEqual(extractD10FacesFromRolls(rolls), [1, 2, 3, 4, 5]);
});

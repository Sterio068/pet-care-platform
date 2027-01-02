import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const source = readFileSync(new URL("../src/lib/calculations.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
});
const { parsePetAgeField, petAgeInHumanYears } =
  await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("age input rejects malformed and out-of-range values", () => {
  for (const value of ["", " ", "1.5", "1e1", "1E1", "-1", "+1", "1x", " 2", "2 ", "2\n", "Infinity", "999999999999999999999"]) {
    for (const max of [11, 30]) assert.equal(parsePetAgeField(value, max), null, value);
  }
  assert.equal(parsePetAgeField("12", 11), null);
  assert.equal(parsePetAgeField("31", 30), null);
});

test("valid boundary inputs preserve existing estimates", () => {
  for (const [value, max, expected] of [["0", 11, 0], ["11", 11, 11], ["0", 30, 0], ["30", 30, 30], ["06", 30, 6]]) {
    assert.equal(parsePetAgeField(value, max), expected);
  }
  assert.equal(petAgeInHumanYears("dog", 6, 11, "medium"), 49);
  assert.equal(petAgeInHumanYears("dog", 7, 0, "medium"), 49);
  assert.equal(petAgeInHumanYears("cat", 10, 0), 56);
});

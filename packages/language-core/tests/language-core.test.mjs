import test from "node:test";
import assert from "node:assert/strict";
import {
  findLanguageByFilename,
  getMissingCapabilities,
  normalizeExtension,
  validateLanguageDefinitions
} from "../dist/index.js";

const definitions = [
  {
    id: "typescript",
    name: "TypeScript",
    extensions: [".ts", ".tsx"],
    monacoId: "typescript",
    support: ["syntax", "completion"]
  },
  {
    id: "python",
    name: "Python",
    extensions: ["py"],
    monacoId: "python",
    support: ["syntax", "runtime"]
  }
];

test("normalizes extensions consistently", () => {
  assert.equal(normalizeExtension(".TS"), "ts");
  assert.equal(normalizeExtension("Py"), "py");
});

test("detects filenames without case sensitivity", () => {
  assert.equal(findLanguageByFilename("src/App.TSX", definitions)?.id, "typescript");
  assert.equal(findLanguageByFilename("scripts/main.PY", definitions)?.id, "python");
});

test("returns undefined for unknown extensions", () => {
  assert.equal(findLanguageByFilename("notes.unknown", definitions), undefined);
});

test("reports missing capabilities", () => {
  assert.deepEqual(
    getMissingCapabilities(definitions[0], ["syntax", "runtime"]),
    ["runtime"]
  );
});

test("accepts valid language definitions", () => {
  assert.doesNotThrow(() => validateLanguageDefinitions(definitions));
});

test("rejects duplicate language identifiers", () => {
  assert.throws(
    () => validateLanguageDefinitions([definitions[0], { ...definitions[1], id: "typescript" }]),
    /unique/
  );
});

test("rejects invalid language metadata", () => {
  assert.throws(
    () => validateLanguageDefinitions([{ ...definitions[0], extensions: [] }]),
    /extension/
  );
});

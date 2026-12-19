import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const registry = JSON.parse(readFileSync("languages/registry.json", "utf8"));
const toolchains = JSON.parse(readFileSync("languages/toolchains.json", "utf8"));
const servers = JSON.parse(readFileSync("languages/servers.json", "utf8"));
const ids = new Set(registry.languages.map((language) => language.id));

test("language catalog has unique IDs and broad coverage", () => {
  assert.ok(registry.languages.length >= 55);
  assert.equal(ids.size, registry.languages.length);
});
test("every language has editor metadata", () => {
  for (const language of registry.languages) {
    assert.ok(language.name);
    assert.ok(language.monacoId);
    assert.ok(language.extensions.length > 0);
    assert.ok(language.support.includes("syntax"));
  }
});
test("toolchain profiles reference known languages", () => {
  for (const toolchain of toolchains.toolchains) {
    assert.ok(toolchain.id && toolchain.executable);
    for (const languageId of toolchain.languageIds) assert.ok(ids.has(languageId), `Unknown language: ${languageId}`);
  }
});
test("language server profiles reference known languages", () => {
  for (const server of servers.servers) {
    assert.ok(server.id && server.executable);
    for (const languageId of server.languageIds) assert.ok(ids.has(languageId), `Unknown language: ${languageId}`);
  }
});
test("source examples are present", () => {
  const examples = readdirSync("examples/languages").filter((file) => file.startsWith("hello."));
  assert.ok(examples.length >= 20);
});

import test from "node:test";
import assert from "node:assert/strict";
import {
  compareVersions, createExtensionRegistry, installExtension, inspectExtensionManifest,
  planExtensionActivation, removeExtension, resolveExtensionPermissions,
  satisfiesVersionRange, setExtensionEnabled, validateExtensionManifest
} from "../dist/index.js";

const manifest = (overrides = {}) => ({
  schemaVersion: 1, id: "acme.tools", name: "Tools", publisher: "acme",
  version: "1.2.0", engines: { nexus: "^1.0.0" },
  permissions: ["workspace.read"], ...overrides
});

test("validates a complete extension manifest", () => {
  assert.equal(validateExtensionManifest(manifest()).id, "acme.tools");
  assert.deepEqual(inspectExtensionManifest(manifest()), []);
});
test("reports invalid identifiers, versions, and engine ranges", () => {
  const issues = inspectExtensionManifest(manifest({ id: "Bad ID", version: "1.2", engines: {} }));
  assert.ok(issues.some((issue) => issue.code === "manifest.id"));
  assert.ok(issues.some((issue) => issue.code === "manifest.version"));
  assert.ok(issues.some((issue) => issue.code === "manifest.engine"));
});
test("rejects unknown permission names", () => {
  assert.throws(() => validateExtensionManifest(manifest({ permissions: ["system.root"] })), /permissions/);
});
test("requires publisher to match extension ID namespace", () => {
  assert.throws(() => validateExtensionManifest(manifest({ publisher: "other" })), /Publisher must match/);
});
test("compares semantic versions including prereleases", () => {
  assert.equal(compareVersions("1.2.0", "1.1.9"), 1);
  assert.equal(compareVersions("1.0.0-beta.1", "1.0.0"), -1);
  assert.equal(compareVersions("2.0.0", "2.0.0"), 0);
});
test("supports exact, wildcard, caret, tilde, and comparator ranges", () => {
  assert.equal(satisfiesVersionRange("1.4.2", "^1.2.0"), true);
  assert.equal(satisfiesVersionRange("1.4.2", "~1.4.0"), true);
  assert.equal(satisfiesVersionRange("2.0.0", "^1.2.0"), false);
  assert.equal(satisfiesVersionRange("1.2.0", ">=1.2.0"), true);
  assert.equal(satisfiesVersionRange("1.2.1", "<1.2.0"), false);
  assert.equal(satisfiesVersionRange("9.0.0", "*"), true);
});
test("installs a compatible extension disabled by default", () => {
  const registry = installExtension(createExtensionRegistry(), manifest(), "1.5.0", "2026-12-20T00:00:00.000Z");
  assert.equal(registry.extensions.length, 1);
  assert.equal(registry.extensions[0].enabled, false);
});
test("rejects incompatible, duplicate, and invalid timestamp installations", () => {
  assert.throws(() => installExtension(createExtensionRegistry(), manifest(), "2.0.0"), /does not support/);
  const registry = installExtension(createExtensionRegistry(), manifest(), "1.5.0");
  assert.throws(() => installExtension(registry, manifest(), "1.5.0"), /already installed/);
  assert.throws(() => installExtension(createExtensionRegistry(), manifest(), "1.5.0", "bad-date"), /timestamp/);
});
test("toggles extension activation immutably", () => {
  const installed = installExtension(createExtensionRegistry(), manifest(), "1.5.0");
  const enabled = setExtensionEnabled(installed, "ACME.TOOLS", true);
  assert.equal(enabled.extensions[0].enabled, true);
  assert.equal(installed.extensions[0].enabled, false);
  assert.throws(() => setExtensionEnabled(installed, "missing.extension", true), /not installed/);
});
test("refuses to remove an extension required by another extension", () => {
  const dependent = manifest({ id: "acme.viewer", name: "Viewer", dependencies: { "acme.tools": "^1.0.0" } });
  let registry = installExtension(createExtensionRegistry(), manifest(), "1.5.0");
  registry = installExtension(registry, dependent, "1.5.0");
  assert.throws(() => removeExtension(registry, "acme.tools"), /required by acme.viewer/);
  assert.equal(removeExtension(registry, "acme.viewer").extensions.length, 1);
});
test("grants only explicitly approved requested permissions", () => {
  const result = resolveExtensionPermissions(manifest({ permissions: ["workspace.read", "workspace.write"] }), ["workspace.read"]);
  assert.deepEqual(result.granted, ["workspace.read"]);
  assert.deepEqual(result.denied, ["workspace.write"]);
});
test("plans dependencies before dependents", () => {
  const ui = manifest({ id: "acme.ui", name: "UI", dependencies: { "acme.tools": "^1.0.0" } });
  const plan = planExtensionActivation([ui, manifest()]);
  assert.deepEqual(plan.activationOrder, ["acme.tools", "acme.ui"]);
  assert.deepEqual(plan.missingDependencies, []);
});
test("reports missing and incompatible dependencies", () => {
  const consumer = manifest({ dependencies: { "acme.missing": "^1.0.0", "acme.other": "^2.0.0" } });
  const other = manifest({ id: "acme.other", name: "Other", version: "1.0.0" });
  const plan = planExtensionActivation([consumer, other]);
  assert.equal(plan.missingDependencies.length, 1);
  assert.equal(plan.incompatibleDependencies.length, 1);
});
test("detects dependency cycles and suppresses unsafe activation order", () => {
  const a = manifest({ dependencies: { "acme.b": "*" } });
  const b = manifest({ id: "acme.b", name: "B", dependencies: { "acme.tools": "*" } });
  const plan = planExtensionActivation([a, b]);
  assert.equal(plan.cycles.length, 1);
  assert.deepEqual(plan.activationOrder, []);
});
test("refuses removal of unknown extensions", () => {
  assert.throws(() => removeExtension(createExtensionRegistry(), "none.here"), /not installed/);
});

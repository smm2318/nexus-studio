import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWorkspaceTree,
  createWorkspaceManifest,
  getWorkspaceStats,
  normalizeWorkspacePath,
  validateWorkspaceEntries,
  validateWorkspaceManifest
} from "../dist/index.js";

test("normalizes Windows separators to portable workspace paths", () => {
  assert.equal(normalizeWorkspacePath("src\\components\\App.tsx"), "src/components/App.tsx");
});

test("rejects absolute, drive-qualified, and traversal paths", () => {
  for (const path of ["/etc/passwd", "C:\\temp\\file.txt", "../secret", "src/../../secret", "src//file.ts"]) {
    assert.throws(() => normalizeWorkspacePath(path));
  }
});

test("rejects Windows-reserved and invalid path segments", () => {
  for (const path of ["src/CON.txt", "folder/name.", "folder/name ", "src/a?.ts"]) {
    assert.throws(() => normalizeWorkspacePath(path));
  }
});

test("accepts a simple relative path", () => {
  assert.equal(normalizeWorkspacePath("src/main.ts"), "src/main.ts");
});

test("validates file sizes and timestamps", () => {
  assert.throws(() => validateWorkspaceEntries([{ path: "a.bin", kind: "file", sizeBytes: -1 }]));
  assert.throws(() => validateWorkspaceEntries([{ path: "a.bin", kind: "file", modifiedAt: "not-a-date" }]));
  assert.throws(() => validateWorkspaceEntries([{ path: "src", kind: "directory", sizeBytes: 4 }]));
});

test("rejects duplicate paths without regard to case", () => {
  assert.throws(() => validateWorkspaceEntries([
    { path: "src/App.tsx", kind: "file" },
    { path: "src/app.tsx", kind: "file" }
  ]), /Duplicate workspace path/);
});

test("rejects entries nested under a file", () => {
  assert.throws(() => validateWorkspaceEntries([
    { path: "src", kind: "file" },
    { path: "src/main.ts", kind: "file" }
  ]), /file cannot contain/);
});

test("builds implicit parent folders and sorts directories before files", () => {
  const tree = buildWorkspaceTree([
    { path: "README.md", kind: "file" },
    { path: "src/z.ts", kind: "file", sizeBytes: 10 },
    { path: "src/components/App.tsx", kind: "file", sizeBytes: 20 }
  ]);
  assert.deepEqual(tree.map((node) => node.name), ["src", "README.md"]);
  assert.deepEqual(tree[0].children.map((node) => node.name), ["components", "z.ts"]);
  assert.equal(tree[0].children[0].children[0].path, "src/components/App.tsx");
});

test("merges explicit directories with implicit parent folders", () => {
  const tree = buildWorkspaceTree([
    { path: "src", kind: "directory" },
    { path: "src/index.ts", kind: "file" }
  ]);
  assert.equal(tree.length, 1);
  assert.equal(tree[0].children.length, 1);
});

test("calculates file, directory, and byte totals", () => {
  assert.deepEqual(getWorkspaceStats([
    { path: "src/index.ts", kind: "file", sizeBytes: 120 },
    { path: "src/ui/App.tsx", kind: "file", sizeBytes: 80 },
    { path: "README.md", kind: "file", sizeBytes: 30 }
  ]), { files: 3, directories: 2, totalSizeBytes: 230 });
});

test("creates a deterministic version-one manifest", () => {
  const manifest = createWorkspaceManifest("  Demo App  ", [
    { path: "z.ts", kind: "file" },
    { path: "src/a.ts", kind: "file" }
  ], "2026-12-19T12:00:00.000Z");
  assert.equal(manifest.name, "Demo App");
  assert.equal(manifest.schemaVersion, 1);
  assert.deepEqual(manifest.entries.map((entry) => entry.path), ["src/a.ts", "z.ts"]);
  assert.doesNotThrow(() => validateWorkspaceManifest(manifest));
});

test("rejects invalid manifest metadata and unsupported schema versions", () => {
  assert.throws(() => createWorkspaceManifest(" ", []));
  assert.throws(() => createWorkspaceManifest("Demo", [], "invalid"));
  assert.throws(() => validateWorkspaceManifest({ schemaVersion: 2, name: "Demo", createdAt: "2026-01-01", entries: [] }));
});

test("manifest validation checks the entry collection", () => {
  assert.throws(() => validateWorkspaceManifest({
    schemaVersion: 1,
    name: "Demo",
    createdAt: "2026-01-01T00:00:00.000Z",
    entries: [{ path: "../outside", kind: "file" }]
  }));
});

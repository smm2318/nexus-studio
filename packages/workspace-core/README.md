# @smm2318/workspace-core

Portable workspace primitives for NEXUS Studio and other JavaScript/TypeScript applications.

## Install

```bash
npm install @smm2318/workspace-core
```

## Features

- Normalize portable relative paths and reject traversal, absolute paths, invalid segments, and Windows-reserved names.
- Validate workspace entry collections, duplicate paths, parent/child conflicts, file sizes, and timestamps.
- Build a deterministic file tree, including implicit parent directories.
- Calculate file counts, directory counts, and total file size.
- Create and validate version-one workspace manifests.

## Usage

```ts
import {
  buildWorkspaceTree,
  createWorkspaceManifest,
  getWorkspaceStats,
  normalizeWorkspacePath
} from "@smm2318/workspace-core";

const entries = [
  { path: "src/main.ts", kind: "file" as const, sizeBytes: 1200 },
  { path: "README.md", kind: "file" as const, sizeBytes: 400 }
];

const safePath = normalizeWorkspacePath("src\\main.ts");
const tree = buildWorkspaceTree(entries);
const stats = getWorkspaceStats(entries);
const manifest = createWorkspaceManifest("Example Project", entries);
```

## API overview

| API | Purpose |
| --- | --- |
| `normalizeWorkspacePath(path)` | Convert separators to `/` and validate a relative path. |
| `validateWorkspaceEntries(entries)` | Throw when entries are invalid or conflict. |
| `buildWorkspaceTree(entries)` | Build a sorted hierarchical tree. |
| `getWorkspaceStats(entries)` | Return file, directory, and byte totals. |
| `createWorkspaceManifest(name, entries, createdAt?)` | Create a validated schema-v1 manifest. |
| `validateWorkspaceManifest(value)` | Assert that an unknown value is a valid schema-v1 manifest. |

The package is deliberately filesystem-agnostic: it does not read, write, delete, or execute files. Native filesystem access remains the responsibility of the host application.

## Development

From this directory, run:

```bash
npm install
npm test
npm run pack:check
```

Requires Node.js 20+ and TypeScript 5.7+ for development. The published package has no runtime dependencies.

## License

Dual-licensed under MIT OR Apache-2.0. You may choose either license; see LICENSE and LICENSE-APACHE.

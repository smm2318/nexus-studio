import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
const required = [
  "packages/language-core/src/index.ts",
  "packages/workspace-core/src/index.ts",
  "packages/extension-sdk/src/index.ts",
  "packages/task-engine/src/index.ts",
  "packages/diagnostics/src/index.ts",
  "crates/nexus-core/src/lib.rs",
  "languages/registry.json",
  "tooling/go/main.go",
  "docs/architecture.md"
];
const missing = required.filter((path) => !existsSync(join(process.cwd(), path)));
if (missing.length) { console.error("Missing architecture files:", missing.join(", ")); process.exit(1); }
const registry = JSON.parse(readFileSync("languages/registry.json", "utf8"));
if (!Array.isArray(registry.languages) || registry.languages.length < 30) throw new Error("Language registry must contain at least 30 languages");
const goFiles = ["main.go","registry.go","detect.go","validate.go","registry_test.go"];
for (const file of goFiles) if (!existsSync(join("tooling/go", file))) throw new Error("Missing Go source: " + file);
console.log(`Architecture OK: ${registry.languages.length} languages, ${required.length} core files, 5 Go source files.`);

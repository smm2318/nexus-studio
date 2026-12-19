import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const required = [
  "packages/language-core/src/index.ts",
  "packages/language-core/src/snippets.ts",
  "packages/language-core/package.json",
  "packages/language-core/tsconfig.json",
  "packages/language-core/tests/language-core.test.mjs",
  "packages/workspace-core/src/index.ts",
  "packages/extension-sdk/src/index.ts",
  "packages/task-engine/src/index.ts",
  "packages/diagnostics/src/index.ts",
  "packages/toolchain-core/src/index.ts",
  "packages/lsp-bridge/src/index.ts",
  "packages/build-core/src/index.ts",
  "packages/project-system/src/index.ts",
  "packages/process-core/src/index.ts",
  "crates/nexus-core/src/lib.rs",
  "languages/registry.json",
  "languages/toolchains.json",
  "languages/servers.json",
  "tooling/go/main.go",
  "engines/cpp/CMakeLists.txt",
  "engines/cpp/workspace_guard.cpp",
  "engines/dotnet/Nexus.Toolchain/Program.cs",
  "engines/swift/ProjectProfile.swift",
  "engines/kotlin/WorkspacePolicy.kt",
  "engines/kotlin/WorkspacePolicyTest.kt",
  "engines/dart/lib/workspace_manifest.dart",
  "engines/dart/test/workspace_manifest_test.dart",
  "engines/elixir/lib/nexus/task_graph.ex",
  "engines/elixir/test/task_graph_test.exs",
  "engines/haskell/src/Nexus/Registry.hs",
  "engines/haskell/app/Main.hs",
  "services/java/task-engine/TaskGraph.java",
  "services/database/migrations/001_workspace_schema.sql",
  "tools/python/nexus_audit.py",
  "tools/ruby/release_manifest.rb",
  "integrations/php/registry-summary.php",
  "automation/windows/verify-project.ps1",
  "automation/unix/check-polyglot.sh",
  "docs/architecture.md",
  "docs/language-support.md",
  "docs/github-language-detection.md",
  "examples/languages/hello.rs"
];
const missing = required.filter((path) => !existsSync(join(process.cwd(), path)));
if (missing.length) {
  console.error("Missing architecture files:", missing.join(", "));
  process.exit(1);
}
const firstPackage = JSON.parse(readFileSync("packages/language-core/package.json", "utf8"));
if (firstPackage.name !== "@smm2318/language-core" || firstPackage.version !== "0.1.1") {
  throw new Error("The first NEXUS package must have its expected name and version");
}
const rootPackage = JSON.parse(readFileSync("package.json", "utf8"));
if (rootPackage.dependencies?.["@smm2318/language-core"] !== "file:packages/language-core") {
  throw new Error("The frontend must depend on the local @smm2318/language-core package");
}
const appSource = readFileSync("src/App.tsx", "utf8");
if (!appSource.includes('from "@smm2318/language-core/monaco"')) {
  throw new Error("The frontend must import the Monaco adapter from the published package scope");
}
if (appSource.includes("@nexus-studio/language-core")) {
  throw new Error("An obsolete language-core package scope is still referenced");
}
const registry = JSON.parse(readFileSync("languages/registry.json", "utf8"));
if (!Array.isArray(registry.languages) || registry.languages.length < 55) {
  throw new Error("Language registry must contain at least 55 languages");
}
const examples = readdirSync("examples/languages").filter((file) => file.startsWith("hello."));
const toolchains = JSON.parse(readFileSync("languages/toolchains.json", "utf8"));
const servers = JSON.parse(readFileSync("languages/servers.json", "utf8"));
if (!Array.isArray(toolchains.toolchains) || toolchains.toolchains.length < 15) {
  throw new Error("Expected at least 15 toolchain profiles");
}
if (!Array.isArray(servers.servers) || servers.servers.length < 10) {
  throw new Error("Expected at least 10 language server profiles");
}
if (examples.length < 20) throw new Error("Expected at least 20 language examples");
const goFiles = ["main.go", "registry.go", "detect.go", "validate.go", "registry_test.go"];
for (const file of goFiles) {
  if (!existsSync(join("tooling/go", file))) throw new Error("Missing Go source: " + file);
}
console.log("Architecture OK: " + registry.languages.length + " languages, " + examples.length + " examples, " + required.length + " core files.");

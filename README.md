# NEXUS Studio

NEXUS Studio is a Windows-first native IDE built with React, TypeScript, Tauri 2 and Rust.

## Repository architecture
- `src/` — desktop IDE interface and Monaco editor.
- `src-tauri/` — native desktop shell, filesystem commands and extension package management.
- `packages/` — language, workspace, diagnostics, task, extension, toolchain, LSP, build and process subsystems.
- `crates/` — reusable Rust core libraries.
- `languages/` — language registry and external toolchain discovery profiles.
- `examples/languages/` — real source examples across the supported language catalog.
- `tooling/go/` — Go-based language registry utilities and tests.
- `engines/` — C++, C# and Swift subsystems.
- `services/` — Java task engine and SQL persistence schema.
- `tools/` — Python audits and Ruby release tooling.
- `integrations/` — PHP registry integration.
- `automation/` — PowerShell and POSIX shell release checks.
- `docs/polyglot-architecture.md` — responsibilities of each implementation language.
- `docs/` — architecture and language capability documentation.
- `.github/workflows/` — independent CI workflows.

## Language support
The catalog contains 59 language and source-format entries. The repository itself is polyglot: TypeScript, Rust, Go, C++, Python, Java, C#, Swift, PHP, Ruby, PowerShell, POSIX shell and SQL each have bounded implementation or automation responsibilities. NEXUS includes editor syntax support and starter examples for a broad subset, plus toolchain discovery metadata. External compilers and language servers are not bundled or installed automatically.

## Development
Requirements: Node.js, npm and Rust for the native desktop build.

```bash
npm install
npm run dev
npm run validate:architecture
npm run validate:languages
npm run build
npm run tauri build
``

## Current limitations
The editor can recognize and tokenize many languages, but full semantic diagnostics, debugger integrations, language-server execution and secure native process supervision are separate milestones. Toolchain profiles describe how tools may be discovered; they do not execute arbitrary commands by themselves.

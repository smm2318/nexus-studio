# NEXUS Studio

NEXUS Studio is a Windows-first native IDE built with React, TypeScript, Tauri 2 and Rust.

## Repository architecture
- `src/` — desktop IDE interface and Monaco editor.
- `src-tauri/` — native desktop shell, filesystem commands and extension package management.
- `packages/` — language, workspace, diagnostics, task, extension, toolchain, LSP, build and process subsystems. The first standalone package is `@nexus-studio/language-core` (`packages/language-core`).
- `crates/` — reusable Rust core libraries.
- `languages/` — language registry and external toolchain discovery profiles.
- `examples/languages/` — real source examples across the supported language catalog.
- `tooling/go/` — Go-based language registry utilities and tests.
- `engines/` — C++, C#, Swift, Kotlin, Dart, Elixir and Haskell subsystems.
- `services/` — Java task engine and SQL persistence schema.
- `tools/` — Python audits and Ruby release tooling.
- `integrations/` — PHP registry integration.
- `automation/` — PowerShell and POSIX shell release checks.
- `docs/polyglot-architecture.md` — responsibilities of each implementation language.
- `.github/workflows/` — independent CI, security, engine and release checks.

## Language support

The editor catalog contains 59 language and source-format entries. The repository itself contains real implementation or automation code in TypeScript, Rust, Go, C++, Python, Java, C#, Swift, Kotlin, Dart, Elixir, Haskell, PHP, Ruby, PowerShell, POSIX shell and SQL. These source modules have bounded responsibilities and dedicated checks. External compilers and language servers are not bundled or installed automatically.

GitHub's Languages panel is calculated separately by Linguist. The root .gitattributes marks recognized source extensions as detectable and excludes generated build output. See docs/github-language-detection.md.

## Development

Requirements: Node.js, npm and Rust for the native desktop build.

Run npm install, npm run dev, npm run validate:architecture, npm run validate:languages, npm run build and npm run tauri build as needed.

## Current limitations

The editor can recognize and tokenize many languages, but full semantic diagnostics, debugger integrations, language-server execution and secure native process supervision are separate milestones. Toolchain profiles describe how tools may be discovered; they do not execute arbitrary commands by themselves.

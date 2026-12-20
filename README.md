# NEXUS Studio

NEXUS Studio is a Windows-first native IDE built with React, TypeScript, Vite, Monaco Editor, Tauri 2, and Rust.

## Project status

The repository is under active development. Editor language recognition, native filesystem operations, VSIX package management, and three standalone TypeScript packages are present. Full language-server execution, debugging, process supervision, and extension-code execution are not yet complete.

## Repository map

- `src/` — desktop interface and Monaco editor.
- `src-tauri/` — native desktop shell and Rust commands.
- `packages/` — reusable libraries: `@smm2318/language-core`, `@smm2318/workspace-core`, and `@smm2318/extension-core`.
- `crates/` — reusable Rust components.
- `languages/` — language catalog and toolchain profiles.
- `examples/languages/` — source examples.
- `engines/`, `services/`, `tools/`, `integrations/` — bounded polyglot utilities.
- `automation/` — Windows and Unix automation.
- `docs/` — project handbook and engineering guides.
- `.github/workflows/` — CI, package, security, and release automation.

## Language support

The editor catalog includes 59 language and source-format entries. The repository also contains implementation or automation code in TypeScript, Rust, Go, C++, Python, Java, C#, Swift, Kotlin, Dart, Elixir, Haskell, PHP, Ruby, PowerShell, POSIX shell, and SQL.

Editor recognition and syntax highlighting do not imply that a compiler, debugger, language server, or runtime is bundled. See [Language Support](docs/language-support.md) and [Polyglot Architecture](docs/polyglot-architecture.md).

## Getting started

See [Getting Started](docs/getting-started.md) for prerequisites and setup, [Development](docs/development.md) for workflows, and [Testing](docs/testing.md) for validation commands.

## Documentation

Start at [docs/README.md](docs/README.md). For AI-assisted issue fixes and pull-request reviews, see [GitHub Copilot agents](docs/copilot-agents.md).

## Reusable packages

- [@smm2318/language-core](packages/language-core/README.md) — language metadata, filename detection, capability checks, snippets, and optional Monaco registration.
- [@smm2318/workspace-core](packages/workspace-core/README.md) — portable workspace paths, safe entry validation, file-tree construction, statistics, and project manifests.
- [@smm2318/extension-core](packages/extension-core/README.md) — extension manifests, compatibility, dependency planning, permissions, and lifecycle management.

## License

NEXUS Studio is dual-licensed under **MIT OR Apache-2.0**. The existing MIT license is retained in [LICENSE](LICENSE); Apache License 2.0 is provided in [LICENSE-APACHE](LICENSE-APACHE). You may choose either license, subject to its terms.

## Current limitations

Full semantic diagnostics, debugger integrations, language-server execution, supervised native process execution, and a compatible extension host are separate milestones. Toolchain profiles describe discovery metadata; they do not execute arbitrary commands by themselves.

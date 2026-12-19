# NEXUS Studio architecture

NEXUS is organized as a desktop IDE with a React/Monaco frontend and a Tauri/Rust native shell.

## Main areas

- `src/`: current desktop UI and Monaco integration.
- `src-tauri/`: Tauri commands, filesystem boundary, extension package storage.
- `packages/language-core/`: language metadata and capability contracts.
- `packages/workspace-core/`: workspace path and file abstractions.
- `packages/extension-sdk/`: manifest and permission contracts for future extensions.
- `packages/task-engine/`: dependency-aware task graph primitives.
- `packages/diagnostics/`: common diagnostics model.
- `crates/nexus-core/`: platform-neutral Rust foundations.
- `languages/registry.json`: language catalog and syntax identifiers.
- `tooling/go/`: Go language registry utility and tests.

## Language support levels

NEXUS distinguishes syntax highlighting, diagnostics, completion, and runtime execution. A language appearing in the registry does not mean that its compiler, debugger, language server, or runtime is already installed. Those capabilities are added through explicit providers and user-configured toolchains.

## Parallel automation

GitHub Actions workflows are split by responsibility so frontend, Rust, Go, registry, architecture, extension-contract, and documentation checks can run independently on the same push. They must not share mutable build outputs.

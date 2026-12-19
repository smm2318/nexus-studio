# NEXUS Studio architecture

NEXUS is organized as a desktop IDE with a React/Monaco frontend and a Tauri/Rust native shell.

## Main areas

- src/: current desktop UI and Monaco integration.
- src-tauri/: Tauri commands, filesystem boundary, and extension package storage.
- packages/: reusable libraries with explicit public APIs.
- crates/: platform-neutral Rust components.
- languages/: language catalog and toolchain profiles.
- engines/, services/, tools/: bounded subsystem utilities.
- automation/ and .github/workflows/: checks and release automation.

## Language support levels

NEXUS distinguishes syntax highlighting, diagnostics, completion, and runtime execution. A language appearing in the registry does not mean that its compiler, debugger, language server, or runtime is installed. Those capabilities require explicit providers and user-configured toolchains.

## Native boundary

Filesystem operations are performed through explicit Rust commands. Path traversal validation must remain at the native boundary even when the frontend also validates input.

The VSIX installer validates package identity and archive paths, rejects unsafe entries and symlinks, enforces extraction limits, and stages extraction before final placement.

## Trust boundaries

Installed extension files are managed as files; extension code is not currently executed. Compiler, debugger, language-server, and task execution require a separately designed process supervisor with permissions, cancellation, output limits, and working-directory controls.

## Principles

Keep UI, native capabilities, and libraries separated. Prefer small typed packages. Validate untrusted data at the boundary that acts on it. Document implemented behavior separately from planned work.

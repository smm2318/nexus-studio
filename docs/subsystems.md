# NEXUS subsystem map

- **Desktop shell:** React/TypeScript + Tauri/Rust.
- **Workspace safety:** C++ command-line guard, with Rust path validation retained at the native boundary.
- **Task planning:** Java dependency graph engine; TypeScript task contracts remain the UI-facing API.
- **Toolchain profiles:** C# typed inspector and Go registry tooling.
- **Registry quality:** Python cross-reference auditor and Swift duplicate-ID inspector.
- **Release metadata:** Ruby deterministic manifest generator.
- **Integration output:** PHP emits a stable JSON summary for external tooling.
- **Windows automation:** PowerShell preflight.
- **Unix automation:** POSIX shell preflight.
- **Persistence design:** SQL migration defines workspace, task and extension tables.

Each subsystem is separately built or checked in CI. The desktop application does not dynamically load these command-line tools yet; the next integration milestone is a versioned process protocol and supervised execution API.

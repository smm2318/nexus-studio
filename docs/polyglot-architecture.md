# NEXUS Studio: Polyglot Architecture

NEXUS uses multiple implementation languages for separate subsystems. This is intentional: each component has a bounded responsibility and a testable interface.

| Language | Subsystem | Responsibility |
|---|---|---|
| TypeScript | Desktop UI and package APIs | Editor, workspace views, extension contracts |
| Rust | Tauri native core | Filesystem boundary and native capabilities |
| Go | Registry tooling | Language metadata normalization and validation |
| C++ | Workspace guard | Fast, platform-aware relative-path validation |
| Python | Architecture audit | Cross-check language, toolchain and server registries |
| Java | Task engine | Dependency-aware task ordering and cycle detection |
| C# | Toolchain inspector | Typed inspection of compiler/runtime profiles |
| PHP | Registry integration | Machine-readable language catalog summary |
| Ruby | Release tooling | Deterministic release manifest and registry digest |
| PowerShell | Windows release automation | Windows-specific preflight checks |

## Boundaries

These tools are separate executables or CI utilities; they do not load arbitrary code into the desktop UI. The UI/native bridge remains the authority for user-facing actions. Each subsystem is tested in CI before integration.

Adding an implementation language does not mean its compiler is bundled with NEXUS. Toolchain discovery and installation are separate capabilities.

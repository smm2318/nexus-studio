# NEXUS Studio: Polyglot Architecture

NEXUS uses multiple implementation languages for separate subsystems. Each component has a bounded responsibility and a testable interface.

| Language | Subsystem | Responsibility |
|---|---|---|
| TypeScript | Desktop UI and package APIs | Editor, workspace views, extension contracts |
| Rust | Tauri native core | Filesystem boundary and native capabilities |
| Go | Registry tooling | Language metadata normalization and validation |
| C++ | Workspace guard | Fast, platform-aware relative-path validation |
| Python | Architecture audit | Cross-check language, toolchain and server registries |
| Java | Task engine | Dependency-aware task ordering and cycle detection |
| C# | Toolchain inspector | Typed inspection of compiler/runtime profiles |
| Swift | Project profile inspector | Registry validation and project profile checks |
| Kotlin | Workspace policy engine | Relative-path policy checks before native resolution |
| Dart | Workspace manifest | Typed project manifest parsing and validation |
| Elixir | Task graph | Dependency validation and cycle detection |
| Haskell | Language registry | Pure registry identifier and extension validation |
| PHP | Registry integration | Machine-readable language catalog summary |
| Ruby | Release tooling | Deterministic release manifest and registry digest |
| PowerShell | Windows release automation | Windows-specific preflight checks |
| POSIX shell | Unix release automation | Cross-language release preflight |
| SQL | Persistence schema | Workspace, task and extension metadata tables |

## Boundaries

These tools are separate executables or CI utilities; they do not load arbitrary code into the desktop UI. The UI/native bridge remains the authority for user-facing actions. Each subsystem is tested in CI before integration.

Adding an implementation language does not mean its compiler is bundled with NEXUS. Toolchain discovery and installation are separate capabilities.

## GitHub language statistics

The repository language panel is based on source files detected by GitHub Linguist, not on the editor language catalog. See the GitHub language detection guide. The root .gitattributes explicitly keeps genuine source extensions detectable and excludes generated build output.

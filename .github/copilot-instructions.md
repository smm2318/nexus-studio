# Copilot instructions for NEXUS Studio

## Project identity
NEXUS Studio is a Windows-first native IDE. The UI is React + TypeScript + Vite + Monaco; the desktop shell is Tauri 2 with Rust. This is not a web-only application.

## Repository map
- `src/`: React workbench and Monaco editor.
- `src-tauri/`: Tauri configuration and Rust native commands.
- `packages/`: independently buildable TypeScript packages.
- `crates/`: reusable Rust code.
- `languages/`: language, toolchain, and language-server metadata.
- `engines/`, `services/`, `tools/`, `integrations/`: polyglot subsystem implementations.
- `automation/`: Windows and Unix automation.
- `tooling/`: repository validators.
- `docs/`: engineering and user documentation.

## Required environment and reliable commands
Use Node.js 22 for repository CI parity. The root repository intentionally has no committed npm lockfile, so use `npm install --no-audit --no-fund`; do not use `npm ci`.

Run checks from the repository root in this order:
1. `npm install --no-audit --no-fund`
2. `npm test`
3. `npm run validate:architecture`
4. `npm run validate:languages`
5. `npm run build`

The root `prebuild` script builds `packages/language-core` before TypeScript and Vite. The root `predev` does the same before starting Vite. `npm run check:project` runs the full validation sequence.

For package-only changes, from `packages/language-core` run:
1. `npm install --no-audit --no-fund`
2. `npm test`
3. `npm pack --dry-run`

The package is named `@smm2318/language-core`. Its optional Monaco adapter is imported as `@smm2318/language-core/monaco`. The root app consumes it through the local dependency `file:packages/language-core`. Do not use the obsolete `@nexus-studio/language-core` scope.

## Native Windows builds
A local Tauri Windows build requires the Windows WebView2 and MSVC-compatible C++ build prerequisites. Do not assume the frontend build produces an installer. The `build-windows.yml` workflow uses a GitHub-hosted Windows runner and is the supported path when those prerequisites are unavailable locally.

## Implementation rules
- Read the relevant source, tests, and workflow before editing.
- Keep changes narrow; do not rewrite unrelated UI or native code.
- Add or update tests for behavior changes.
- Preserve Rust-side path validation and VSIX archive safety checks.
- Installed VSIX files are managed as files; extension code is not currently executed. Do not claim full VS Code extension-host compatibility.
- Language catalog entries and syntax highlighting do not imply an installed compiler, runtime, LSP, diagnostics engine, or debugger.
- Do not add arbitrary command execution without a dedicated, permission-aware process supervisor.
- Keep package exports explicit and update package changelogs for public API changes.
- Preserve both license files when changing package packaging: `LICENSE` (MIT) and `LICENSE-APACHE` (Apache-2.0). The package is dual-licensed under `MIT OR Apache-2.0`.
- Never commit secrets, credentials, signing keys, local build output, `node_modules`, `dist`, or Rust `target` directories.

## Pull request expectations
Work on a feature branch, not directly on `main`. Explain the root cause, list changed areas, record commands actually run and their outcomes, and state any checks that could not be run. Do not claim success based on a partial build. Do not merge your own pull request; request human review.

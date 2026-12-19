# NEXUS Studio Wiki

Welcome to the NEXUS Studio project wiki.

NEXUS Studio is a Windows-focused desktop development environment built with React, TypeScript, Vite, Tauri 2, Rust, and Monaco Editor.

## Wiki pages

- [Getting Started](Getting-Started) — prerequisites, installation, and first launch.
- [Workspace Guide](Workspace-Guide) — projects, files, editor, and common workflows.
- [Languages and Toolchains](Languages-and-Toolchains) — language coverage and what is currently implemented.
- [Extensions](Extensions) — Open VSX discovery and VSIX installation.

## Project principles

- Keep the desktop application lightweight.
- Prefer native filesystem operations for project access.
- Keep extension installation separate from extension execution.
- Validate changes with automated checks.
- Be explicit about capabilities that are planned rather than implemented.

## Important status note

Monaco provides editing and syntax highlighting. It does not, by itself, provide compilers, language servers, debugging, or execution. Those capabilities require separate integrations.

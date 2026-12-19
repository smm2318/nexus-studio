# Changelog

## 0.1.1 - 2026-12-19

Patch release focused on correct workspace integration and complete dual-license distribution.

- Corrected the NEXUS application import to use the published `@smm2318/language-core/monaco` package subpath.
- Retained the MIT license and included the Apache License 2.0 option in the package archive.
- Added repository-level Copilot instructions and NEXUS-specific issue-fixing and pull-request review agents.
- Added structured GitHub issue forms and a pull-request template.
- Fixed stale documentation CI assertions so they validate the current architecture guide.
- Updated the architecture validator to enforce the package name, version, and workspace dependency wiring.

## 0.1.0 - 2026-12-19

Initial independently buildable package release candidate.

- Language definition types.
- File-extension normalization and filename detection.
- Language capability checks.
- Language definition validation.
- Starter snippets export.
- ESM output, TypeScript declarations and source maps.

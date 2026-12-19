# Development Guide

## Setup
Clone the repository, enter its directory, and install dependencies with npm install. Use Node.js 22 for root application workflows.

## Frontend
Run npm run dev for the Vite development server and npm run build for a production frontend build.

## Native application
The Tauri application uses Rust. A local Windows native build requires Tauri's Windows prerequisites, including an MSVC-compatible C++ toolchain. GitHub-hosted Windows runners can build the installer without requiring those tools locally.

## Before a pull request
Run npm run validate:architecture, npm run validate:languages, and npm run build. For language-core changes, run npm install and npm test from packages/language-core, followed by npm pack --dry-run.

## Conventions
- Keep public APIs small and typed.
- Add tests for behavior changes and regressions.
- Avoid unnecessary runtime dependencies.
- Keep generated output and local build artifacts out of commits.
- Update documentation when commands, behavior, or public APIs change.
- Do not claim compiler, debugger, LSP, or extension-host support unless implemented and tested.

If PowerShell blocks npm.ps1, use npm.cmd rather than weakening the machine-wide execution policy.
# Getting Started

NEXUS Studio is a Windows-first native IDE built with React, TypeScript, Vite, Monaco Editor, Tauri 2, and Rust.

## Prerequisites
- Git
- Node.js 22 and npm
- Rust stable for native desktop builds
- Tauri's Windows prerequisites, including an MSVC-compatible C++ toolchain and WebView2

If the native prerequisites are unavailable locally, use the GitHub-hosted Windows build workflow.

## Setup
Clone the repository, enter its directory, and run npm install. Start the frontend with npm run dev. Vite prints the local development URL.

## Validation
Run npm run validate:architecture, npm run validate:languages, and npm run build. Run npm run tauri build only when the native prerequisites are installed.

## First package
The first independently buildable library is packages/language-core. Its guide documents installation, exports, compatibility, and tests.

## Important distinction
Editor syntax support does not mean a compiler, debugger, language server, or runtime is bundled. See Language Support for capability definitions.
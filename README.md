# NEXUS Studio

An early multi-language desktop IDE prototype.

## Stack
- React + TypeScript — desktop interface
- Tauri 2 + Rust — native desktop shell and application core
- Planned toolchains — Rust, C#, C++, Python, and TypeScript

## Current prototype
- Multi-language editor shell with starter snippets
- Project explorer, inspector, and terminal/output panel
- Tauri + Rust desktop application scaffold

**Not implemented yet:** actual language execution, compiler discovery, file operations, visual designer, and standalone app packaging. The Run button is currently an explanatory placeholder, not a compiler.

## Development
Requirements: Node.js, npm, and Rust.

```bash
npm install
npm run tauri dev
```

Build frontend: `npm run build`

Build Windows installer: `npm run tauri build`

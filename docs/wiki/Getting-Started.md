# Getting Started

This page explains how to obtain and start working with NEXUS Studio.

## Download

When a Windows build is published, download the installer or application archive from the corresponding GitHub Release:

https://github.com/smm2318/nexus-studio/releases

Do not use a CI artifact as a permanent release link; artifacts can expire.

## First launch

1. Install or extract the published Windows build.
2. Launch NEXUS Studio.
3. Open an existing project folder or create a new project.
4. Open a source file in the editor.
5. Choose the appropriate language mode if it was not detected automatically.

## Building from source

The repository uses Node.js, npm, Rust, and Tauri 2.

Typical frontend checks:

```bash
npm install
npm run build
```

The native Windows desktop build also requires the Windows MSVC C++ build tools and the Tauri system prerequisites. The GitHub Actions Windows runner is configured for these prerequisites; a local machine without them cannot complete the native build.

## Troubleshooting

- If npm reports a missing package, run `npm install` from the repository root.
- If the native build reports missing MSVC tools, use the configured GitHub Actions workflow or install the required Windows build prerequisites.
- If an editor language feature is unavailable, check the Languages and Toolchains page: syntax highlighting is not the same as compiler or language-server support.

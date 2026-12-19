# Troubleshooting

## npm blocked in PowerShell
If PowerShell blocks npm.ps1, use npm.cmd install and npm.cmd run build. This avoids changing the machine-wide execution policy.

## Missing MSVC tools
Tauri's Windows build requires an MSVC-compatible C++ toolchain. Use a configured Windows development environment or the GitHub-hosted Windows build workflow. A Vite build does not produce a Windows installer.

## Package tests fail
Run npm install and npm test from packages/language-core. Investigate the first TypeScript error before later test output.

## Package missing from GitHub Packages
Check that the publish workflow ran for the intended tag, has packages: write permission, uses the correct owner scope, and completed its publish step. A GitHub Release attachment is not the same as a published GitHub Package.

## Marketplace extension does not activate
Current extension support manages VSIX files only. Extension execution and full VS Code API compatibility are not implemented.
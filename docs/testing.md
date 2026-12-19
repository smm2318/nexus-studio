# Testing and Validation

## Repository checks
Run npm run validate:architecture, npm run validate:languages, and npm run build from the repository root.

## Language Core
From packages/language-core, run npm install, npm test, and npm pack --dry-run. The test command builds TypeScript and runs the Node.js test suite. The initial suite contains seven tests; the count may grow.

## Polyglot subsystems
The polyglot CI workflow validates independent language-specific tools. A catalog entry alone is not proof of working toolchain integration; subsystem behavior should have a check or test and a documented responsibility.

## Desktop build
The Windows workflow builds the Tauri desktop application on a Windows runner. A successful frontend build does not prove that the native installer built successfully. Check the Windows job and its artifact separately.

## Reporting failures
Include the workflow URL, failing job, relevant sanitized error excerpt, and commit SHA. Never paste secrets or access tokens into issues or logs.
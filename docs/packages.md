# Package System

The packages directory contains reusable components with explicit public exports, independent build and test commands, versioned release artifacts, and isolated CI.

## Published packages

### @smm2318/language-core
- Directory: `packages/language-core`
- Version: 0.1.1
- Purpose: language metadata, filename detection, capability checks, starter snippets, and optional Monaco registration.
- Module format: ESM
- Runtime dependencies: none

### @smm2318/workspace-core
- Directory: `packages/workspace-core`
- Version: 0.1.0
- Purpose: portable workspace paths, entry validation, file-tree construction, workspace statistics, and project manifests.
- Module format: ESM
- Runtime dependencies: none

### @smm2318/extension-core
- Directory: `packages/extension-core`
- Version: 0.1.0
- Purpose: extension manifest validation, NEXUS compatibility, semantic version ranges, dependency planning, permission decisions, and registry lifecycle operations.
- Module format: ESM
- Runtime dependencies: none

See each package README for installation and API examples.

## Package requirements

Each package should include a manifest, explicit exports, a README, tests, a changelog, reproducible build checks, and independent CI.

## Distribution channels

GitHub Releases, GitHub Packages, and the npm public registry are different distribution channels. Publishing to one does not automatically publish to the others.

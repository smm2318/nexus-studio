# @smm2318/extension-core

A runtime-agnostic extension management core for NEXUS Studio.

## Features
- Validate extension manifests and report structured issues.
- Compare semantic versions and check supported NEXUS version ranges.
- Build dependency activation plans, reporting missing, incompatible, and cyclic dependencies.
- Maintain an immutable installed-extension registry.
- Install compatible extensions disabled by default, toggle activation, and safely remove extensions.
- Resolve requested permissions against an explicit user-approved grant list.

## Install
The package is distributed through GitHub Releases and GitHub Packages. For a downloaded local archive:

    npm install ./smm2318-extension-core-0.1.0.tgz

## Usage

    import {
      createExtensionRegistry,
      installExtension,
      planExtensionActivation,
      resolveExtensionPermissions,
      setExtensionEnabled,
      validateExtensionManifest
    } from "@smm2318/extension-core";

    const manifest = validateExtensionManifest({
      schemaVersion: 1,
      id: "acme.tools",
      name: "Tools",
      publisher: "acme",
      version: "1.2.0",
      engines: { nexus: "^1.0.0" },
      permissions: ["workspace.read"]
    });

    let registry = createExtensionRegistry();
    registry = installExtension(registry, manifest, "1.4.0");
    registry = setExtensionEnabled(registry, manifest.id, true);

## API
| API | Purpose |
| --- | --- |
| inspectExtensionManifest(value) | Return structured validation issues without throwing. |
| validateExtensionManifest(value) | Validate and return a typed manifest. |
| compareVersions(a, b) | Compare semantic versions. |
| satisfiesVersionRange(version, range) | Check exact, wildcard, caret, tilde, and comparator ranges. |
| createExtensionRegistry(records?) | Create a validated registry. |
| installExtension(registry, manifest, nexusVersion, installedAt?) | Add a compatible extension as disabled. |
| setExtensionEnabled(registry, id, enabled) | Return a registry with the selected extension toggled. |
| removeExtension(registry, id) | Remove an extension unless another extension depends on it. |
| resolveExtensionPermissions(manifest, granted?) | Separate requested, granted, and denied permissions. |
| planExtensionActivation(manifests) | Return dependency-first activation order and dependency issues. |

## Security boundary
This package validates metadata and produces management decisions only. It does not download, extract, load, or execute extension code; does not grant operating-system permissions; and does not implement the VS Code Extension API. NEXUS must obtain explicit user approval for permissions and enforce them in a separate sandboxed extension host before any extension code is run.

Requires Node.js 20+. Run npm install, npm test, and npm run pack:check from this directory. The package has no runtime dependencies.

## License
Dual-licensed under MIT OR Apache-2.0.

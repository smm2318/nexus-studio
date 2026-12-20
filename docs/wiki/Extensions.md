# Extensions

NEXUS Studio includes an extension marketplace panel backed by Open VSX.

## Discovering extensions

The marketplace searches Open VSX for extensions and displays matching results. Extension availability and compatibility depend on each extension's manifest and API requirements.

## Installing a VSIX

The current installer workflow downloads and extracts VSIX packages. It validates package identity and rejects unsafe archive paths and symbolic links. Extraction is bounded by entry-count and expanded-size limits and uses a staging directory before placing the extension in its final location.

## Important compatibility limitation

Installing an extension does not mean that its code is executed.

NEXUS Studio does not yet provide full VS Code extension API compatibility or a complete isolated extension host. Extensions that require those services may not work even if their VSIX package installs successfully.

## Safe extension practices

- Prefer trusted publishers.
- Review an extension's permissions and source where possible.
- Keep NEXUS Studio updated.
- Report installation or compatibility problems with the extension identifier and relevant logs.


## Extension management core

The `@smm2318/extension-core` package provides manifest validation, NEXUS version compatibility checks, dependency planning, explicit permission decisions, and installed-extension registry operations. It does not execute extension code or implement the VS Code Extension API. A separately sandboxed extension host is required for execution.

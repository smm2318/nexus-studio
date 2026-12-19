# Extensions

## Marketplace
NEXUS can search the Open VSX registry and download VSIX packages. Current support covers discovery and local installation management.

## Installation safety
The installer validates package identity, rejects unsafe archive paths and symlinks, applies entry-count and expanded-size limits, and extracts to a staging directory before moving content to its destination.

These checks reduce archive traversal and resource-exhaustion risks; they do not make extension code safe to execute.

## Execution status
Extension files can be installed and removed. Extension code is not currently executed, and the VS Code extension API is not fully implemented. Compatibility, activation events, isolation, permissions, and lifecycle management remain future work.

## Reporting
Include extension identifier, version, source registry, NEXUS version, and a sanitized error message. Never include private tokens or personal files.
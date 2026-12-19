# Release Process

NEXUS has separate release tracks for reusable packages and the desktop application.

## Language Core
The package version is defined in packages/language-core/package.json. Its tag format is language-core-v followed by the package version. For version 0.1.0, use language-core-v0.1.0.

Before tagging, update the version and changelog, run tests and npm pack --dry-run, confirm CI is green, push the matching tag, and verify the release workflow and archive.

GitHub Packages publishing is a separate workflow and must be verified in Actions and the Packages view.

## Desktop application
The desktop installer has a separate Windows build workflow and its own versioning policy. A package release is not a desktop IDE release.

Before a desktop release, verify frontend and native Windows jobs, inspect the installer artifact, verify application version metadata, and publish accurate release notes.

Never publish an artifact based only on a successful frontend build.
# Security Model

## Reporting
Do not publish exploitable vulnerability details in a public issue. Follow the private reporting instructions in SECURITY.md.

## Security boundaries
- Native filesystem commands validate paths at the Rust boundary.
- Archive extraction rejects traversal paths and unsafe links and enforces resource limits.
- Downloaded extension packages are untrusted input.
- Installed extension code is not currently executed.
- External toolchains and language servers are not automatically trusted or bundled.
- Future process execution must use an explicit supervisor with controlled arguments, working directories, environment, cancellation, and output limits.

Do not commit API keys, access tokens, signing keys, passwords, private certificates, or personal data. Use GitHub Actions secrets for CI credentials.

This document describes current boundaries; it is not a guarantee that the application is free of vulnerabilities.
# Security Policy

## Supported versions
Security fixes are currently targeted at the latest version on the default branch. Pre-1.0 package APIs and unreleased desktop builds may change without notice.

## Reporting a vulnerability
Do not report exploitable vulnerabilities in public issues. Use GitHub's private vulnerability reporting option in the repository Security tab, if enabled. Include the affected component and version, impact, reproduction conditions, and a minimal proof of concept that does not access real user data. Do not include credentials or personal information.

## Response
Maintainers will make a reasonable effort to acknowledge, investigate, and coordinate a fix and disclosure. No fixed response-time guarantee is made.

## Scope
The extension installer and native filesystem boundary are security-sensitive. Extension execution, arbitrary process execution, and full language-server isolation are not currently implemented and must not be assumed.
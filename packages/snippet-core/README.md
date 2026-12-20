# Snippet Engine

Snippet validation and predictable placeholder expansion without evaluating code.

## API

Import the public API from `@smm2318/snippet-core`. The package is TypeScript-first, has no runtime dependencies, and targets Node.js 20 or newer. Inputs are validated before transformation; no shell execution or downloaded extension code is performed by this package.

## Development

Run `npm test` in this package to compile the TypeScript sources and execute the Node test suite.

# @smm2318/language-core

The first independently buildable package in the NEXUS Studio ecosystem.

It provides platform-neutral utilities for language metadata, extension normalization, filename detection, capability checks, definition validation, starter snippets, and optional Monaco Monarch registration.

## Install

```bash
npm install @smm2318/language-core
```

## Usage

```ts
import {
  findLanguageByFilename,
  getMissingCapabilities,
  validateLanguageDefinitions,
  type LanguageDefinition
} from "@smm2318/language-core";

const languages: LanguageDefinition[] = [
  {
    id: "typescript",
    name: "TypeScript",
    extensions: [".ts", ".tsx"],
    monacoId: "typescript",
    support: ["syntax", "completion"]
  }
];

validateLanguageDefinitions(languages);
const language = findLanguageByFilename("src/main.ts", languages);
const missing = language
  ? getMissingCapabilities(language, ["syntax", "runtime"])
  : [];
```

## Optional Monaco integration

The ./monaco subpath exports registerNexusLanguages(monaco). Install monaco-editor in your application when using this optional integration. Core metadata and filename helpers do not require Monaco at runtime.

## Build and test

Run npm install, npm test, and npm run pack:check from this package directory.

The package is ESM-first and ships JavaScript, TypeScript declarations, and source maps in dist/. It has no runtime dependencies.

## Compatibility

- Node.js 20+
- TypeScript 5.7+
- Browser-compatible APIs; the library itself does not use Node.js runtime APIs.

## Status

Version 0.1.1 is an early public API candidate. API stability is not guaranteed until 1.0.0. API stability is not guaranteed until 1.0.0.

## License

This package is dual-licensed under MIT OR Apache-2.0. You may choose either license. See LICENSE and LICENSE-APACHE in this package.

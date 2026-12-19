# @nexus-studio/language-core

The first independently buildable package in the NEXUS Studio ecosystem.

It provides small, platform-neutral utilities for:
- defining language support metadata;
- normalizing file extensions;
- detecting a language from a filename;
- checking whether a language provides requested capabilities;
- validating language definitions;
- accessing starter code snippets;
- registering additional Monarch syntax tokenizers in Monaco Editor.

## Install

```bash
npm install @nexus-studio/language-core
```

## Usage

```ts
import {
  findLanguageByFilename,
  getMissingCapabilities,
  validateLanguageDefinitions,
  type LanguageDefinition
} from "@nexus-studio/language-core";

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

The `./monaco` subpath exports `registerNexusLanguages(monaco)`. If you use it, install `monaco-editor` in your application as an optional peer dependency. The core language metadata and filename helpers do not require Monaco at runtime.

## Build and test

```bash
npm install
npm test
npm run pack:check
```

The package is ESM-first and ships JavaScript, TypeScript declarations and source maps in `dist/`. It has no runtime dependencies.

## Compatibility

- Node.js 20+
- TypeScript 5.7+
- Browser-compatible APIs only; no Node.js runtime APIs are used by the library itself.

## Status

Version 0.1.0 is the initial public API candidate. API stability is not guaranteed until 1.0.0.

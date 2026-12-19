# Languages and Toolchains

NEXUS Studio contains a broad language catalog and source files across multiple implementation languages.

## Language coverage

The repository includes implementation or automation components written in:

- TypeScript
- Rust
- Go
- C++
- Python
- Java
- C#
- Swift
- Kotlin
- Dart
- Elixir
- Haskell
- PHP
- Ruby
- PowerShell
- POSIX shell
- SQL

The editor's language catalog is broader than the set of integrated toolchains.

## Syntax highlighting

Monaco Editor supplies syntax highlighting for many common languages. Highlighting helps read and edit code; it does not compile or execute it.

## Toolchain integration

A complete language integration may require several independent parts:

1. File and language identification.
2. Syntax highlighting.
3. Formatter and diagnostics.
4. Language server or semantic analysis.
5. Compiler or interpreter discovery.
6. Build and run task integration.
7. Debug adapter support.

These features should be described individually. Do not mark a language as fully supported merely because it appears in the language selector.

## Adding a language

When adding language support, update the language catalog and relevant documentation, add tests for any new behavior, and ensure the architecture validation workflow still passes.

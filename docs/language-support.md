# Language support in NEXUS Studio

NEXUS separates editor language awareness from external toolchain availability.

## Layers
1. **File recognition** — extension-to-language mapping and project detection.
2. **Syntax** — Monaco tokenization, including built-in grammars and NEXUS Monarch definitions.
3. **Toolchains** — external compiler/interpreter profiles in `languages/toolchains.json`. These profiles are discovery metadata; they do not install tools.
4. **Language servers** — optional LSP server metadata and client capability contracts.
5. **Build execution** — command plans are represented as argument arrays with shell execution disabled. A native process supervisor and user consent are required before execution is enabled.

## Included language families
Systems: C, C++, Objective-C, Rust, Go, Zig, Assembly, WebAssembly text.
Application: C#, F#, Java, Kotlin, Swift, Dart, PHP, Ruby, Python, JavaScript, TypeScript.
Functional/data: Haskell, OCaml, Elixir, Erlang, Clojure, Julia, R, Perl.
Web/configuration: HTML, CSS, SCSS, Less, Vue, Svelte, JSON, YAML, TOML, XML, GraphQL, SQL, Dockerfile, shell and PowerShell.

## Honest capability status
The language catalog and editor tokenizers do not mean every language compiler, debugger, formatter, or language server is installed. Toolchain discovery and actual execution are separate milestones.

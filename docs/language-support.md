# Language support in NEXUS Studio

NEXUS separates editor language awareness from external toolchain availability.

## Layers

1. **File recognition** — extension-to-language mapping and project detection.
2. **Syntax** — Monaco tokenization, including built-in grammars and NEXUS Monarch definitions.
3. **Toolchains** — external compiler/interpreter profiles. These profiles are discovery metadata; they do not install tools.
4. **Language servers** — optional LSP server metadata and client capability contracts.
5. **Build execution** — command plans require a native process supervisor and user consent before execution is enabled.

## Capability levels

| Capability | Meaning |
|---|---|
| File recognition | Associate a filename or extension with a language |
| Syntax highlighting | Tokenize and color source text |
| Snippets | Provide starter templates |
| Completion | Context-aware code suggestions |
| Diagnostics | Report syntax or semantic problems |
| Language server | Communicate with an external LSP |
| Build/run | Invoke a compiler or runtime through a controlled process layer |
| Debugging | Connect to a debugger adapter and manage sessions |

A capability should be described as implemented only when the relevant integration exists and is tested.

## Adding a language

Update the language definition, extensions, and Monaco identifier where applicable. Add valid snippets and toolchain metadata separately. Add validation tests and update documentation.

## Current limitations

NEXUS does not bundle every language compiler. Full semantic diagnostics, debugger integrations, language-server execution, and supervised build/run execution remain separate milestones.

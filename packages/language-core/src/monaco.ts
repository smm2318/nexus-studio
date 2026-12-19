import type * as Monaco from "monaco-editor";

const languageKeywords: Record<string, string[]> = {
  "objective-c": ["@interface", "@implementation", "@end", "self", "nil", "NSObject"],
  assembly: ["mov", "lea", "push", "pop", "call", "ret", "jmp", "cmp"],
  wasm: ["module", "func", "param", "result", "local", "memory", "export", "import"],
  perl: ["my", "our", "sub", "use", "package", "strict", "return"],
  groovy: ["def", "class", "trait", "interface", "static", "new", "return", "println"],
  fsharp: ["let", "mutable", "module", "namespace", "type", "match", "with", "fun"],
  julia: ["function", "end", "struct", "mutable", "module", "using", "import", "return"],
  ocaml: ["let", "rec", "in", "type", "module", "match", "with", "fun"],
  haskell: ["module", "where", "import", "data", "type", "newtype", "class", "instance"],
  clojure: ["def", "defn", "let", "fn", "if", "do", "loop", "recur"],
  erlang: ["module", "export", "import", "case", "of", "receive", "fun", "end"],
  elixir: ["def", "defmodule", "defp", "do", "end", "case", "cond", "fn"],
  r: ["function", "if", "else", "repeat", "while", "for", "in", "next", "break"],
  matlab: ["function", "end", "classdef", "properties", "methods", "if", "else", "for", "while"],
  fortran: ["program", "module", "subroutine", "function", "integer", "real", "implicit", "none"],
  zig: ["const", "var", "fn", "pub", "struct", "enum", "union", "try", "catch", "return"],
  nim: ["proc", "func", "iterator", "type", "var", "let", "const", "import", "return"],
  crystal: ["class", "struct", "module", "def", "end", "include", "extend", "unless"],
  solidity: ["contract", "interface", "library", "function", "modifier", "public", "private", "returns"],
  verilog: ["module", "endmodule", "input", "output", "wire", "reg", "always", "assign"],
  vhdl: ["entity", "architecture", "begin", "end", "signal", "process", "port", "is"]
};

export function registerNexusLanguages(monaco: typeof import("monaco-editor")): void {
  for (const [id, keywords] of Object.entries(languageKeywords)) {
    monaco.languages.register({ id });
    monaco.languages.setMonarchTokensProvider(id, {
      defaultToken: "",
      tokenPostfix: "." + id,
      keywords,
      tokenizer: {
        root: [
          [/[a-zA-Z_$][\w$]*/, { cases: { "@keywords": "keyword", "@default": "identifier" } }],
          [/"([^"\\]|\\.)*"/, "string"],
          [/'([^'\\]|\\.)*'/, "string"],
          [/\b\d+(\.\d+)?\b/, "number"],
          [/\/\/.*$/, "comment"],
          [/#.*$/, "comment"],
          [/;.*$/, "comment"],
          [/[{}()[\]]/, "@brackets"],
          [/[;,.]/, "delimiter"],
          [/[=><!~?:&|+*\/%^ -]+/, "operator"]
        ]
      }
    });
  }
}

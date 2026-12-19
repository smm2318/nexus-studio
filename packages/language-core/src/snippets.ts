export interface LanguageSnippet { id: string; languageId: string; label: string; prefix: string; body: string[]; }
export const coreSnippets: LanguageSnippet[] = [
  { id: "ts-main", languageId: "typescript", label: "TypeScript main", prefix: "main", body: ["function main(): void {", "  console.log(\"Hello from NEXUS\");", "}", "", "main();"] },
  { id: "py-main", languageId: "python", label: "Python main", prefix: "main", body: ["def main() -> None:", "    print(\"Hello from NEXUS\")", "", "if __name__ == \"__main__\":", "    main()"] },
  { id: "rs-main", languageId: "rust", label: "Rust main", prefix: "main", body: ["fn main() {", "    println!(\"Hello from NEXUS\");", "}"] },
  { id: "go-main", languageId: "go", label: "Go main", prefix: "main", body: ["package main", "", "import \"fmt\"", "", "func main() {", "    fmt.Println(\"Hello from NEXUS\")", "}"] }
];

export type ProjectKind = "node" | "rust" | "go" | "python" | "dotnet" | "cmake" | "generic";
export interface ProjectManifest { name: string; kind: ProjectKind; root: string; entrypoints: string[]; }
export function detectProjectKind(files: string[]): ProjectKind {
  if (files.includes("Cargo.toml")) return "rust";
  if (files.includes("go.mod")) return "go";
  if (files.includes("pyproject.toml") || files.includes("requirements.txt")) return "python";
  if (files.some((file) => file.endsWith(".csproj") || file.endsWith(".sln"))) return "dotnet";
  if (files.includes("CMakeLists.txt")) return "cmake";
  if (files.includes("package.json")) return "node";
  return "generic";
}

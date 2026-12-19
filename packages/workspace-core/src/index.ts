export interface WorkspaceFolder { name: string; path: string; }
export interface WorkspaceFile { name: string; path: string; languageId?: string; }
export function normalizeWorkspacePath(input: string): string {
  const parts: string[] = [];
  for (const part of input.replace(/\\/g, "/").split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") { if (parts.length === 0) throw new Error("Path escapes workspace root"); parts.pop(); }
    else parts.push(part);
  }
  return parts.join("/");
}
export function isPathInsideWorkspace(root: string, candidate: string): boolean {
  const base = normalizeWorkspacePath(root).replace(/\/$/, "");
  const target = normalizeWorkspacePath(candidate);
  return target === base || target.startsWith(base + "/");
}

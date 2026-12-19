export interface ProcessRequest { executable: string; args: string[]; cwd: string; env?: Record<string, string>; }
export function validateProcessRequest(request: ProcessRequest, workspaceRoot: string): void {
  if (!request.executable.trim()) throw new Error("Executable is required");
  if (!request.cwd || request.cwd.includes("\0")) throw new Error("Invalid working directory");
  if (request.args.some((arg) => arg.includes("\0"))) throw new Error("Arguments cannot contain NUL bytes");
  if (!workspaceRoot.trim()) throw new Error("Workspace root is required");
}
export function toSpawnSpec(request: ProcessRequest) {
  return { command: request.executable, args: [...request.args], cwd: request.cwd, shell: false as const };
}

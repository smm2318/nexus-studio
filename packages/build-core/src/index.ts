export interface BuildProfile {
  id: string;
  languageId: string;
  label: string;
  executable: string;
  args: string[];
  outputExtension?: string;
}
export interface CommandPlan { executable: string; args: string[]; cwd: string; shell: false; }
export function planBuild(profile: BuildProfile, projectRoot: string, sourcePath: string): CommandPlan {
  if (!projectRoot.trim() || !sourcePath.trim()) throw new Error("Project root and source path are required");
  if (sourcePath.startsWith("/") || sourcePath.split(/[\\/]/).includes("..")) throw new Error("Source path must be workspace-relative");
  return { executable: profile.executable, args: profile.args.map((arg) => arg.replaceAll("{file}", sourcePath).replaceAll("{root}", projectRoot)), cwd: projectRoot, shell: false };
}

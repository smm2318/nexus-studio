export type ToolchainKind = "compiler" | "interpreter" | "runtime" | "package-manager";
export interface ToolchainDefinition {
  id: string;
  languageIds: string[];
  kind: ToolchainKind;
  executable: string;
  versionArgs: string[];
  buildArgs?: string[];
  runArgs?: string[];
  platform: ("windows" | "linux" | "macos")[];
  detection: "path";
  notes: string;
}
export function toolchainsForLanguage(languageId: string, registry: ToolchainDefinition[]): ToolchainDefinition[] {
  return registry.filter((item) => item.languageIds.includes(languageId));
}
export function createToolchainProbe(toolchain: ToolchainDefinition) {
  return { executable: toolchain.executable, args: [...toolchain.versionArgs], shell: false as const };
}
export function createBuildCommand(toolchain: ToolchainDefinition, sourceFile: string) {
  if (!toolchain.buildArgs) throw new Error(`No build command is defined for ${toolchain.id}`);
  return { executable: toolchain.executable, args: toolchain.buildArgs.map((part) => part.replaceAll("{file}", sourceFile)), shell: false as const };
}

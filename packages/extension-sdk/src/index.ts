export type ExtensionCapability = "commands" | "languages" | "workspace-read" | "workspace-write" | "terminal" | "network";
export interface ExtensionManifest {
  publisher: string; name: string; version: string; displayName?: string;
  engines?: { vscode?: string }; activationEvents?: string[];
  contributes?: { commands?: { command: string; title: string }[]; languages?: { id: string; extensions?: string[] }[] };
}
export interface ExtensionGrant { extensionId: string; capabilities: ExtensionCapability[]; }
export function extensionId(manifest: Pick<ExtensionManifest, "publisher" | "name">): string {
  return publisherName(manifest.publisher) + "." + publisherName(manifest.name);
}
function publisherName(value: string): string {
  const cleaned = value.trim();
  if (!/^[a-zA-Z0-9._-]{1,100}$/.test(cleaned) || cleaned === "." || cleaned === "..") throw new Error("Invalid extension identifier segment");
  return cleaned.toLowerCase();
}
export function hasCapability(grant: ExtensionGrant, capability: ExtensionCapability): boolean {
  return grant.capabilities.includes(capability);
}

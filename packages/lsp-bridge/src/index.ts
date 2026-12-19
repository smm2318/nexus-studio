export type LspTransport = "stdio" | "tcp";
export interface LanguageServerDefinition {
  id: string;
  languageIds: string[];
  executable: string;
  args: string[];
  transport: LspTransport;
  installHint: string;
}
export interface LspClientCapabilities {
  completion: boolean;
  diagnostics: boolean;
  hover: boolean;
  definition: boolean;
  references: boolean;
  formatting: boolean;
}
export function serverForLanguage(languageId: string, servers: LanguageServerDefinition[]): LanguageServerDefinition | undefined {
  return servers.find((server) => server.languageIds.includes(languageId));
}
export function emptyLspCapabilities(): LspClientCapabilities {
  return { completion: false, diagnostics: false, hover: false, definition: false, references: false, formatting: false };
}

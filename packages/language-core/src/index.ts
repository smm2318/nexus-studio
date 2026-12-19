export type LanguageSupportLevel = "syntax" | "diagnostics" | "completion" | "runtime";
export interface LanguageDefinition {
  id: string;
  name: string;
  extensions: string[];
  monacoId: string;
  support: LanguageSupportLevel[];
}
export function normalizeExtension(extension: string): string {
  return extension.replace(/^\./, "").trim().toLowerCase();
}
export function findLanguageByFilename(filename: string, definitions: LanguageDefinition[]): LanguageDefinition | undefined {
  const lower = filename.toLowerCase();
  return definitions.find((language) => language.extensions.some((ext) => lower.endsWith("." + normalizeExtension(ext))));
}
export function getMissingCapabilities(language: LanguageDefinition, requested: LanguageSupportLevel[]): LanguageSupportLevel[] {
  return requested.filter((capability) => !language.support.includes(capability));
}

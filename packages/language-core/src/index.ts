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

export function validateLanguageDefinitions(definitions: LanguageDefinition[]): void {
  if (definitions.length === 0) throw new Error("At least one language definition is required");

  const ids = new Set<string>();
  for (const language of definitions) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(language.id)) {
      throw new Error(`Invalid language id: ${language.id}`);
    }
    if (ids.has(language.id)) throw new Error("Language identifiers must be unique");
    ids.add(language.id);

    if (!language.name.trim()) throw new Error(`Language name is required: ${language.id}`);
    if (!language.monacoId.trim()) throw new Error(`Monaco language id is required: ${language.id}`);
    if (language.extensions.length === 0) {
      throw new Error(`At least one file extension is required: ${language.id}`);
    }
    if (language.extensions.some((extension) => normalizeExtension(extension).length === 0)) {
      throw new Error(`Invalid file extension: ${language.id}`);
    }
  }
}

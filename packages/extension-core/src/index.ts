export type ExtensionPermission =
  | "workspace.read" | "workspace.write" | "terminal.create"
  | "network.request" | "settings.read" | "settings.write";

export interface ExtensionManifest {
  schemaVersion: 1;
  id: string;
  name: string;
  publisher: string;
  version: string;
  description?: string;
  engines: { nexus: string };
  categories?: string[];
  activationEvents?: string[];
  dependencies?: Record<string, string>;
  permissions?: ExtensionPermission[];
}
export interface ManifestIssue { code: string; message: string; path: string; }
export interface ExtensionRecord { manifest: ExtensionManifest; enabled: boolean; installedAt: string; }
export interface ExtensionRegistry { schemaVersion: 1; extensions: ExtensionRecord[]; }
export interface ExtensionPlan {
  activationOrder: string[];
  missingDependencies: Array<{ extensionId: string; dependencyId: string; range: string }>;
  incompatibleDependencies: Array<{ extensionId: string; dependencyId: string; range: string; installedVersion: string }>;
  cycles: string[][];
}

const ID_PATTERN = /^[a-z0-9][a-z0-9-]*\.[a-z0-9][a-z0-9-]*$/;
const VERSION_PATTERN = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/;
const PERMISSIONS = new Set<ExtensionPermission>(["workspace.read","workspace.write","terminal.create","network.request","settings.read","settings.write"]);
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseVersion(value: string): [number, number, number, string] | null {
  const match = VERSION_PATTERN.exec(value);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3]), match[4] ?? ""] : null;
}

export function compareVersions(left: string, right: string): number {
  const a = parseVersion(left), b = parseVersion(right);
  if (!a || !b) throw new Error("Versions must use semantic versioning (major.minor.patch)");
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i]! < b[i]! ? -1 : 1;
  if (a[3] === b[3]) return 0;
  if (!a[3]) return 1;
  if (!b[3]) return -1;
  return a[3].localeCompare(b[3]);
}

export function satisfiesVersionRange(version: string, range: string): boolean {
  if (!parseVersion(version) || typeof range !== "string" || !range.trim()) return false;
  const normalized = range.trim();
  if (normalized === "*" || normalized.toLowerCase() === "x") return true;
  const operator = [">=", "<=", "^", "~", ">", "<", "="].find((item) => normalized.startsWith(item)) ?? "=";
  const target = operator === "=" ? normalized : normalized.slice(operator.length).trim();
  const targetVersion = parseVersion(target), current = parseVersion(version);
  if (!targetVersion || !current) return false;
  const comparison = compareVersions(version, target);
  if (operator === "=") return comparison === 0;
  if (operator === ">") return comparison > 0;
  if (operator === ">=") return comparison >= 0;
  if (operator === "<") return comparison < 0;
  if (operator === "<=") return comparison <= 0;
  if (operator === "^") {
    if (targetVersion[0] > 0) return comparison >= 0 && current[0] === targetVersion[0];
    if (targetVersion[1] > 0) return comparison >= 0 && current[0] === 0 && current[1] === targetVersion[1];
    return comparison >= 0 && current[0] === 0 && current[1] === 0 && current[2] === targetVersion[2];
  }
  if (operator === "~") return comparison >= 0 && current[0] === targetVersion[0] && current[1] === targetVersion[1];
  return false;
}

export function inspectExtensionManifest(value: unknown): ManifestIssue[] {
  const issues: ManifestIssue[] = [];
  const issue = (code: string, path: string, message: string) => issues.push({ code, path, message });
  if (!isObject(value)) return [{ code: "manifest.object", path: "$", message: "Manifest must be an object" }];
  if (value.schemaVersion !== 1) issue("manifest.schema", "schemaVersion", "Only schema version 1 is supported");
  if (typeof value.id !== "string" || !ID_PATTERN.test(value.id)) issue("manifest.id", "id", "Use a lowercase publisher.extension identifier");
  if (typeof value.name !== "string" || !value.name.trim() || value.name.length > 80) issue("manifest.name", "name", "Name must contain 1 to 80 characters");
  if (typeof value.publisher !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._ -]{0,63}$/.test(value.publisher)) issue("manifest.publisher", "publisher", "Publisher must contain 1 to 64 valid characters");
  if (typeof value.version !== "string" || !parseVersion(value.version)) issue("manifest.version", "version", "Version must be valid semantic versioning");
  if (value.description !== undefined && (typeof value.description !== "string" || value.description.length > 500)) issue("manifest.description", "description", "Description must be a string of at most 500 characters");
  if (!isObject(value.engines) || typeof value.engines.nexus !== "string" || !value.engines.nexus.trim()) issue("manifest.engine", "engines.nexus", "A NEXUS version range is required");
  if (value.categories !== undefined && (!Array.isArray(value.categories) || value.categories.some((item) => typeof item !== "string" || !item.trim()))) issue("manifest.categories", "categories", "Categories must be non-empty strings");
  if (value.activationEvents !== undefined && (!Array.isArray(value.activationEvents) || value.activationEvents.some((item) => typeof item !== "string" || !item.trim()))) issue("manifest.activation", "activationEvents", "Activation events must be non-empty strings");
  if (value.permissions !== undefined && (!Array.isArray(value.permissions) || value.permissions.some((item) => typeof item !== "string" || !PERMISSIONS.has(item as ExtensionPermission)))) issue("manifest.permissions", "permissions", "One or more permissions are unknown");
  if (value.dependencies !== undefined) {
    if (!isObject(value.dependencies)) issue("manifest.dependencies", "dependencies", "Dependencies must map extension IDs to version ranges");
    else for (const [id, range] of Object.entries(value.dependencies)) {
      if (!ID_PATTERN.test(id)) issue("manifest.dependency.id", "dependencies." + id, "Dependency ID is invalid");
      if (typeof range !== "string" || !range.trim()) issue("manifest.dependency.range", "dependencies." + id, "Dependency range must be non-empty");
    }
  }
  if (typeof value.id === "string" && typeof value.publisher === "string" && value.id.includes(".") &&
      value.id.split(".")[0]!.toLowerCase() !== value.publisher.toLowerCase().replace(/[^a-z0-9-]/g, "-")) {
    issue("manifest.publisher-mismatch", "publisher", "Publisher must match the first segment of the extension ID");
  }
  return issues;
}

export function validateExtensionManifest(value: unknown): ExtensionManifest {
  const issues = inspectExtensionManifest(value);
  if (issues.length) throw new Error(issues.map((item) => item.path + ": " + item.message).join("\n"));
  return value as ExtensionManifest;
}

export function createExtensionRegistry(records: ExtensionRecord[] = []): ExtensionRegistry {
  const extensions = records.map((record) => ({ ...record, manifest: validateExtensionManifest(record.manifest) }));
  const ids = new Set<string>();
  for (const record of extensions) {
    const id = record.manifest.id.toLowerCase();
    if (ids.has(id)) throw new Error("Duplicate installed extension: " + id);
    ids.add(id);
  }
  return { schemaVersion: 1, extensions };
}

export function installExtension(registry: ExtensionRegistry, manifestInput: unknown, nexusVersion: string, installedAt = new Date().toISOString()): ExtensionRegistry {
  const manifest = validateExtensionManifest(manifestInput);
  if (!parseVersion(nexusVersion)) throw new Error("NEXUS version must be valid semantic versioning");
  if (!satisfiesVersionRange(nexusVersion, manifest.engines.nexus)) throw new Error("Extension " + manifest.id + " does not support NEXUS " + nexusVersion);
  if (registry.extensions.some((record) => record.manifest.id.toLowerCase() === manifest.id.toLowerCase())) throw new Error("Extension is already installed: " + manifest.id);
  if (!Number.isFinite(Date.parse(installedAt))) throw new Error("Installation timestamp is invalid");
  return { schemaVersion: 1, extensions: [...registry.extensions, { manifest, enabled: false, installedAt }] };
}

export function setExtensionEnabled(registry: ExtensionRegistry, extensionId: string, enabled: boolean): ExtensionRegistry {
  if (!registry.extensions.some((record) => record.manifest.id.toLowerCase() === extensionId.toLowerCase())) throw new Error("Extension is not installed: " + extensionId);
  return { schemaVersion: 1, extensions: registry.extensions.map((record) =>
    record.manifest.id.toLowerCase() === extensionId.toLowerCase() ? { ...record, enabled } : record
  ) };
}

export function removeExtension(registry: ExtensionRegistry, extensionId: string): ExtensionRegistry {
  const target = extensionId.toLowerCase();
  if (!registry.extensions.some((record) => record.manifest.id.toLowerCase() === target)) throw new Error("Extension is not installed: " + extensionId);
  const dependents = registry.extensions.filter((record) => Object.keys(record.manifest.dependencies ?? {}).some((id) => id.toLowerCase() === target));
  if (dependents.length) throw new Error("Cannot remove " + extensionId + "; required by " + dependents.map((record) => record.manifest.id).join(", "));
  return { schemaVersion: 1, extensions: registry.extensions.filter((record) => record.manifest.id.toLowerCase() !== target) };
}

export function resolveExtensionPermissions(manifestInput: unknown, granted: ExtensionPermission[] = []) {
  const manifest = validateExtensionManifest(manifestInput);
  const requested = [...new Set(manifest.permissions ?? [])].sort();
  const allowed = new Set(granted);
  return { requested, granted: requested.filter((permission) => allowed.has(permission)), denied: requested.filter((permission) => !allowed.has(permission)) };
}

export function planExtensionActivation(manifests: ExtensionManifest[]): ExtensionPlan {
  const byId = new Map<string, ExtensionManifest>();
  for (const input of manifests) {
    const manifest = validateExtensionManifest(input), id = manifest.id.toLowerCase();
    if (byId.has(id)) throw new Error("Duplicate extension in activation plan: " + id);
    byId.set(id, manifest);
  }
  const missingDependencies: ExtensionPlan["missingDependencies"] = [];
  const incompatibleDependencies: ExtensionPlan["incompatibleDependencies"] = [];
  const cycles: string[][] = [], state = new Map<string, 0 | 1 | 2>(), stack: string[] = [], order: string[] = [];
  const visit = (id: string): void => {
    const status = state.get(id) ?? 0;
    if (status === 2) return;
    if (status === 1) {
      const cycle = [...stack.slice(stack.indexOf(id)), id];
      if (!cycles.some((existing) => existing.join("|") === cycle.join("|"))) cycles.push(cycle);
      return;
    }
    state.set(id, 1); stack.push(id);
    const manifest = byId.get(id)!;
    for (const [dependencyId, range] of Object.entries(manifest.dependencies ?? {})) {
      const key = dependencyId.toLowerCase(), dependency = byId.get(key);
      if (!dependency) missingDependencies.push({ extensionId: id, dependencyId, range });
      else if (!satisfiesVersionRange(dependency.version, range)) incompatibleDependencies.push({ extensionId: id, dependencyId, range, installedVersion: dependency.version });
      else visit(key);
    }
    stack.pop(); state.set(id, 2); order.push(id);
  };
  for (const id of byId.keys()) visit(id);
  return { activationOrder: cycles.length ? [] : [...new Set(order)], missingDependencies, incompatibleDependencies, cycles };
}

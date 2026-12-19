export type WorkspaceEntryKind = "file" | "directory";

export interface WorkspaceEntry {
  path: string;
  kind: WorkspaceEntryKind;
  sizeBytes?: number;
  modifiedAt?: string;
}

export interface WorkspaceNode {
  name: string;
  path: string;
  kind: WorkspaceEntryKind;
  sizeBytes: number;
  children?: WorkspaceNode[];
}

export interface WorkspaceStats {
  files: number;
  directories: number;
  totalSizeBytes: number;
}

export interface WorkspaceManifest {
  schemaVersion: 1;
  name: string;
  createdAt: string;
  entries: WorkspaceEntry[];
}

const WINDOWS_RESERVED_NAME = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;
const INVALID_SEGMENT_CHARACTERS = /[<>:"|?*\u0000-\u001f]/;

export function normalizeWorkspacePath(input: string): string {
  if (typeof input !== "string" || input.length === 0) {
    throw new Error("Workspace path must be a non-empty string");
  }

  const path = input.replace(/\\/g, "/");
  if (path.startsWith("/") || /^[a-z]:/i.test(path)) {
    throw new Error("Absolute paths are not allowed in a workspace");
  }

  const segments = path.split("/");
  if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) {
    throw new Error("Workspace paths must not contain empty, dot, or parent segments");
  }

  for (const segment of segments) {
    if (INVALID_SEGMENT_CHARACTERS.test(segment) || /[. ]$/.test(segment)) {
      throw new Error(`Invalid workspace path segment: ${segment}`);
    }
    if (WINDOWS_RESERVED_NAME.test(segment)) {
      throw new Error(`Reserved workspace path segment: ${segment}`);
    }
  }

  return segments.join("/");
}

function normalizedEntry(entry: WorkspaceEntry): WorkspaceEntry {
  if (!entry || (entry.kind !== "file" && entry.kind !== "directory")) {
    throw new Error("Workspace entries must have kind 'file' or 'directory'");
  }

  const path = normalizeWorkspacePath(entry.path);
  if (entry.kind === "directory" && entry.sizeBytes !== undefined && entry.sizeBytes !== 0) {
    throw new Error(`Directories cannot declare a file size: ${path}`);
  }
  if (entry.kind === "file" && entry.sizeBytes !== undefined &&
      (!Number.isSafeInteger(entry.sizeBytes) || entry.sizeBytes < 0)) {
    throw new Error(`File size must be a non-negative safe integer: ${path}`);
  }
  if (entry.modifiedAt !== undefined && !Number.isFinite(Date.parse(entry.modifiedAt))) {
    throw new Error(`Invalid modification timestamp: ${path}`);
  }

  return {
    path,
    kind: entry.kind,
    ...(entry.kind === "file" && entry.sizeBytes !== undefined ? { sizeBytes: entry.sizeBytes } : {}),
    ...(entry.modifiedAt !== undefined ? { modifiedAt: entry.modifiedAt } : {})
  };
}

export function validateWorkspaceEntries(entries: WorkspaceEntry[]): void {
  if (!Array.isArray(entries)) throw new Error("Workspace entries must be an array");

  const byPath = new Map<string, WorkspaceEntry>();
  for (const original of entries) {
    const entry = normalizedEntry(original);
    const key = entry.path.toLocaleLowerCase("en-US");
    if (byPath.has(key)) throw new Error(`Duplicate workspace path: ${entry.path}`);
    byPath.set(key, entry);
  }

  for (const entry of byPath.values()) {
    const segments = entry.path.split("/");
    for (let index = 1; index < segments.length; index += 1) {
      const parentPath = segments.slice(0, index).join("/");
      const parent = byPath.get(parentPath.toLocaleLowerCase("en-US"));
      if (parent?.kind === "file") {
        throw new Error(`A file cannot contain another workspace entry: ${parentPath}`);
      }
    }
  }
}

function compareNodes(a: WorkspaceNode, b: WorkspaceNode): number {
  if (a.kind !== b.kind) return a.kind === "directory" ? -1 : 1;
  const lower = a.name.toLocaleLowerCase("en-US").localeCompare(b.name.toLocaleLowerCase("en-US"));
  return lower || a.name.localeCompare(b.name);
}

export function buildWorkspaceTree(entries: WorkspaceEntry[]): WorkspaceNode[] {
  validateWorkspaceEntries(entries);

  const roots: WorkspaceNode[] = [];
  const directories = new Map<string, WorkspaceNode>();

  for (const original of entries) {
    const entry = normalizedEntry(original);
    const segments = entry.path.split("/");
    let parentChildren = roots;
    let currentPath = "";

    for (let index = 0; index < segments.length; index += 1) {
      const name = segments[index]!;
      currentPath = currentPath ? `${currentPath}/${name}` : name;
      const isLeaf = index === segments.length - 1;
      const kind = isLeaf ? entry.kind : "directory";
      let node = directories.get(currentPath.toLocaleLowerCase("en-US"));

      if (!node) {
        node = {
          name,
          path: currentPath,
          kind,
          sizeBytes: isLeaf && kind === "file" ? entry.sizeBytes ?? 0 : 0,
          ...(kind === "directory" ? { children: [] } : {})
        };
        parentChildren.push(node);
        if (kind === "directory") directories.set(currentPath.toLocaleLowerCase("en-US"), node);
      } else if (isLeaf && kind === "file") {
        node.sizeBytes = entry.sizeBytes ?? 0;
      }

      if (node.kind === "directory") parentChildren = node.children!;
    }
  }

  const sortRecursively = (nodes: WorkspaceNode[]): void => {
    nodes.sort(compareNodes);
    for (const node of nodes) if (node.children) sortRecursively(node.children);
  };
  sortRecursively(roots);
  return roots;
}

export function getWorkspaceStats(entries: WorkspaceEntry[]): WorkspaceStats {
  const tree = buildWorkspaceTree(entries);
  const stats: WorkspaceStats = { files: 0, directories: 0, totalSizeBytes: 0 };

  const visit = (nodes: WorkspaceNode[]): void => {
    for (const node of nodes) {
      if (node.kind === "directory") {
        stats.directories += 1;
        visit(node.children ?? []);
      } else {
        stats.files += 1;
        stats.totalSizeBytes += node.sizeBytes;
      }
    }
  };
  visit(tree);
  return stats;
}

export function createWorkspaceManifest(
  name: string,
  entries: WorkspaceEntry[],
  createdAt = new Date().toISOString()
): WorkspaceManifest {
  const normalizedName = typeof name === "string" ? name.trim() : "";
  if (!normalizedName || normalizedName.length > 100) {
    throw new Error("Workspace name must contain 1 to 100 characters");
  }
  if (!Number.isFinite(Date.parse(createdAt))) throw new Error("Manifest creation timestamp is invalid");
  validateWorkspaceEntries(entries);

  return {
    schemaVersion: 1,
    name: normalizedName,
    createdAt,
    entries: entries.map(normalizedEntry).sort((a, b) => a.path.localeCompare(b.path))
  };
}

export function validateWorkspaceManifest(value: unknown): asserts value is WorkspaceManifest {
  if (!value || typeof value !== "object") throw new Error("Workspace manifest must be an object");
  const manifest = value as Partial<WorkspaceManifest>;
  if (manifest.schemaVersion !== 1) throw new Error("Unsupported workspace manifest schema version");
  if (typeof manifest.name !== "string" || !manifest.name.trim() || manifest.name.length > 100) {
    throw new Error("Workspace manifest name must contain 1 to 100 characters");
  }
  if (typeof manifest.createdAt !== "string" || !Number.isFinite(Date.parse(manifest.createdAt))) {
    throw new Error("Workspace manifest creation timestamp is invalid");
  }
  validateWorkspaceEntries(manifest.entries as WorkspaceEntry[]);
}

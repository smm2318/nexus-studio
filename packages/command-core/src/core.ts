import type { CommandDefinition } from "./types.js";
import { validateCommand } from "./validation.js";
export function registerCommands(items: CommandDefinition[]): Map<string, CommandDefinition> {
 const result = new Map<string, CommandDefinition>();
 for (const item of items) { validateCommand(item); if (result.has(item.id)) throw new Error("Duplicate command: " + item.id); result.set(item.id, {...item, args:[...(item.args ?? [])]}); }
 return result;
}
export function resolveCommand(registry: ReadonlyMap<string, CommandDefinition>, id: string, variables: Record<string,string> = {}) {
 const item = registry.get(id); if (!item || item.enabled === false) throw new Error("Command is unavailable: " + id);
 const replace = (s:string) => s.replace(/\$\{([A-Za-z0-9_]+)\}/g, (_m,k:string) => variables[k] ?? "");
 return { executable:item.command, args:(item.args ?? []).map(replace), shell:false as const };
}

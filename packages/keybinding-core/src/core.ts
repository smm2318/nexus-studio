import type { Keybinding } from "./types.js";
import { normalizeKeybinding } from "./validation.js";
export function findKeybindingConflicts(items: Keybinding[]): Array<{key:string;commands:string[]}> {
 const groups=new Map<string,string[]>(); for(const raw of items){const item=normalizeKeybinding(raw); const key=item.key+"|"+(item.when??""); groups.set(key,[...(groups.get(key)??[]),item.command]);}
 return [...groups].filter(([,commands])=>new Set(commands).size>1).map(([key,commands])=>({key,commands:[...new Set(commands)]}));
}
export function resolveKeybinding(items: Keybinding[], key: string, context: Record<string,boolean> = {}): string | undefined {
 const normalized=normalizeKeybinding({command:"lookup",key}).key;
 return items.map(normalizeKeybinding).filter(x=>x.key===normalized && (!x.when || context[x.when]===true)).at(-1)?.command;
}

import type { Keybinding } from "./types.js";
export function normalizeKeybinding(value: Keybinding): Keybinding {
 if (!value.command.trim() || !value.key.trim()) throw new Error("Command and key are required");
 const parts=value.key.split("+").map(x=>x.trim()).filter(Boolean); if(new Set(parts.map(x=>x.toLowerCase())).size!==parts.length) throw new Error("Duplicate key modifier");
 return {...value,key:parts.map(x=>x.length===1?x.toUpperCase():x[0].toUpperCase()+x.slice(1).toLowerCase()).join("+")};
}

import type { OutputEntry } from "./types.js";
export function validateOutput(entry:OutputEntry):void {if(!entry.message.trim()||entry.message.includes("\0"))throw new Error("Invalid output message");if(!Number.isFinite(entry.timestamp)||entry.timestamp<0)throw new Error("Invalid output timestamp");}

import type { SnippetDefinition } from "./types.js";
export function validateSnippet(value:SnippetDefinition):void {
 if(!value.name.trim() || !/^[\w.-]{1,80}$/.test(value.prefix)) throw new Error("Invalid snippet name or prefix");
 if(!value.body.length || value.body.some(line=>line.includes("\0"))) throw new Error("Snippet body is empty or invalid");
}

import type { SearchDocument } from "./types.js";
export function validateDocuments(items:SearchDocument[]):void {const seen=new Set<string>();for(const item of items){if(!item.path.trim()||item.path.includes("\0"))throw new Error("Invalid document path");if(seen.has(item.path))throw new Error("Duplicate document path: "+item.path);seen.add(item.path);}}

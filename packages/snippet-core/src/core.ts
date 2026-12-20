import type { SnippetDefinition } from "./types.js";
import { validateSnippet } from "./validation.js";
export function expandSnippet(snippet:SnippetDefinition, values:Record<string,string>={}):string {
 validateSnippet(snippet); return snippet.body.join("\n").replace(/\$\{(\d+):([^}]*)\}|\$\{([A-Za-z_][\w]*)\}/g,(_m,n,placeholder,name)=> n!==undefined ? values[n]??placeholder : values[name]??"");
}
export function findSnippets(items:SnippetDefinition[], prefix:string):SnippetDefinition[]{return items.filter(x=>x.prefix.toLowerCase().startsWith(prefix.toLowerCase())).sort((a,b)=>a.prefix.localeCompare(b.prefix));}

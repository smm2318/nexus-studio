import type { SettingValue } from "./types.js";
export function mergeSettings<T extends Record<string, unknown>>(...layers:T[]):T {
 const merge=(a:any,b:any):any=> { const out={...a}; for(const [k,v] of Object.entries(b)) out[k]=v && typeof v==="object" && !Array.isArray(v) && out[k] && typeof out[k]==="object" && !Array.isArray(out[k]) ? merge(out[k],v) : v; return out; };
 return layers.reduce((out,layer)=>merge(out,layer),{} as T);
}
export function getSetting(root: Record<string, SettingValue>, path: string): SettingValue | undefined {
 if (!path.trim()) return undefined; return path.split(".").reduce<SettingValue|undefined>((node,key)=>node && typeof node==="object" && !Array.isArray(node) ? node[key] : undefined,root);
}

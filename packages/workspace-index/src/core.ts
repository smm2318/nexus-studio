import type {WorkspaceFile} from "./types.js";
import {validateWorkspaceFiles} from "./validation.js";
export function normalizeWorkspacePath(path:string):string{return path.replace(/\\/g,"/").split("/").filter(x=>x&&x!==".").join("/");}
export function buildWorkspaceIndex(files:WorkspaceFile[]):Map<string,WorkspaceFile>{validateWorkspaceFiles(files);return new Map(files.map(f=>[normalizeWorkspacePath(f.path),{...f,path:normalizeWorkspacePath(f.path)}]));}
export function findWorkspaceFiles(index:ReadonlyMap<string,WorkspaceFile>,query:string):WorkspaceFile[]{const q=normalizeWorkspacePath(query).toLowerCase();if(!q)return[];return [...index.values()].filter(f=>f.path.toLowerCase().includes(q)||f.name.toLowerCase().includes(q)).sort((a,b)=>a.path.localeCompare(b.path));}

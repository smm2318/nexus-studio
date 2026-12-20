import type {DebugConfiguration} from "./types.js";
import {validateDebugConfiguration} from "./validation.js";
export function interpolateDebugConfiguration(c:DebugConfiguration,vars:Record<string,string>):DebugConfiguration{validateDebugConfiguration(c);const apply=(v:string|undefined)=>v?.replace(/\$\{([A-Za-z0-9_]+)\}/g,(_m,k)=>vars[k]??"");return {...c,program:apply(c.program),cwd:apply(c.cwd),args:c.args?.map(x=>apply(x)??x)};}
export function debugConfigurationKey(c:DebugConfiguration):string{validateDebugConfiguration(c);return [c.type,c.request,c.name].join(":").toLowerCase();}

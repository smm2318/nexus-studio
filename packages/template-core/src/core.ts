import type {ProjectTemplate} from "./types.js";
import {validateTemplate} from "./validation.js";
export function renderTemplate(t:ProjectTemplate,values:Record<string,string>):Record<string,string>{validateTemplate(t);for(const key of t.requiredVariables)if(values[key]===undefined)throw new Error("Missing template variable: "+key);const out:Record<string,string>={};for(const [path,content] of Object.entries(t.files))out[path]=content.replace(/\{\{([A-Za-z_][\w]*)\}\}/g,(_m,k)=>{if(values[k]===undefined)throw new Error("Missing template variable: "+k);return values[k];});return out;}
export function templateFileCount(t:ProjectTemplate):number{validateTemplate(t);return Object.keys(t.files).length;}

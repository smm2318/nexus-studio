import type { ThemeDefinition } from "./types.js";
import { validateTheme } from "./validation.js";
export function resolveThemeToken(theme:ThemeDefinition,key:string,fallback:string):string {validateTheme(theme);return theme.tokens[key]??fallback;}
export function mergeTheme(base:ThemeDefinition,overrides:Record<string,string>):ThemeDefinition {validateTheme(base);return {...base,tokens:{...base.tokens,...overrides}};}
export function contrastHex(hex:string):"light"|"dark" {const raw=hex.replace("#","");if(!/^[0-9a-f]{6}$/i.test(raw))throw new Error("Expected six-digit hex color");const n=parseInt(raw,16),r=n>>16&255,g=n>>8&255,b=n&255;return (0.2126*r+0.7152*g+0.0722*b)>140?"dark":"light";}

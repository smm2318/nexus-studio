import type { ThemeDefinition } from "./types.js";
export function validateTheme(theme:ThemeDefinition):void {
 if(!/^[a-z0-9.-]+$/.test(theme.id) || !theme.label.trim()) throw new Error("Invalid theme identity");
 for(const [key,value] of Object.entries(theme.tokens)) if(!/^[a-z][a-zA-Z0-9.-]*$/.test(key)||typeof value!=="string"||!value.trim()) throw new Error("Invalid theme token: "+key);
}

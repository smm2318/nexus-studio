export type ThemeKind = "dark"|"light";
export interface ThemeDefinition { id:string; label:string; kind:ThemeKind; tokens:Record<string,string>; }

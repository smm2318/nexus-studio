export interface SearchDocument { path:string; name:string; content?:string; } export interface SearchResult { path:string; score:number; matches:string[]; }

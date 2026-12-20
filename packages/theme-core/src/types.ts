export interface ThemeRecord { id:string; name:string; type:string; metadata:Record<string,unknown>; createdAt:number; updatedAt:number; }
export type RecordPatch=Partial<Omit<ThemeRecord,"id"|"createdAt">>;
export interface QueryOptions { text?:string; limit?:number; offset?:number; sort?:"id"|"updatedAt"; descending?:boolean; }
export interface Snapshot<T>{version:1;records:T[];}

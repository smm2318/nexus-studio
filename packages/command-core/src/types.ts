export interface CommandRecord { id:string; command:string; title:string; metadata:Record<string,unknown>; createdAt:number; updatedAt:number; }
export type RecordPatch=Partial<Omit<CommandRecord,"id"|"createdAt">>;
export interface QueryOptions { text?:string; limit?:number; offset?:number; sort?:"id"|"updatedAt"; descending?:boolean; }
export interface Snapshot<T>{version:1;records:T[];}

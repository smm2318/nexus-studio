export interface TaskRecord { id:string; command:string; group:string; metadata:Record<string,unknown>; createdAt:number; updatedAt:number; }
export type RecordPatch=Partial<Omit<TaskRecord,"id"|"createdAt">>;
export interface QueryOptions { text?:string; limit?:number; offset?:number; sort?:"id"|"updatedAt"; descending?:boolean; }
export interface Snapshot<T>{version:1;records:T[];}

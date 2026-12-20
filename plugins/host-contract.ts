export type PluginRequest={requestId:string;pluginId:string;capability:string;payload:unknown};
export type PluginResponse={requestId:string;ok:boolean;result?:unknown;error?:{code:string;message:string}};
export function validatePluginRequest(value:PluginRequest):string[]{const errors:string[]=[];if(!/^[a-z0-9][a-z0-9.-]+$/.test(value.pluginId))errors.push('Invalid plugin id');if(!/^[A-Za-z0-9_-]{8,80}$/.test(value.requestId))errors.push('Invalid request id');if(!/^[a-z][a-z0-9.:-]{1,80}$/.test(value.capability))errors.push('Invalid capability');return errors;}
export function isCapabilityGranted(requested:string,granted:string[]):boolean{return granted.includes(requested);}

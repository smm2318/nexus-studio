import type {RpcError,RpcId} from "./types.js";
export function rpcSuccess<T>(id:RpcId,result:T){return {jsonrpc:"2.0" as const,id,result};}
export function rpcFailure(id:RpcId,error:RpcError){if(!Number.isInteger(error.code)||!error.message.trim())throw new Error("Invalid RPC error");return {jsonrpc:"2.0" as const,id,error:{...error}};}
export function rpcMethodName(value:string):string{const name=value.trim();if(!/^[A-Za-z][A-Za-z0-9_./-]{0,127}$/.test(name))throw new Error("Invalid RPC method name");return name;}

import type {RpcRequest} from "./types.js";
export function validateRpcRequest(value:unknown):value is RpcRequest{if(!value||typeof value!=="object")return false;const x=value as Record<string,unknown>;return x.jsonrpc==="2.0"&&typeof x.method==="string"&&x.method.length>0&&("id" in x)&&(x.id===null||typeof x.id==="string"||typeof x.id==="number");}

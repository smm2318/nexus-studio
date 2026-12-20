import type {Session} from "./types.js";
export function validateSession(s:Session):void{if(!s.id.trim())throw new Error("Session id is required");if(!Number.isFinite(s.createdAt)||!Number.isFinite(s.updatedAt)||s.updatedAt<s.createdAt)throw new Error("Invalid session timestamps");if(s.exitCode!==undefined&&!Number.isInteger(s.exitCode))throw new Error("Exit code must be an integer");}

import type {Session,SessionState} from "./types.js";
import {validateSession} from "./validation.js";
const allowed:Record<SessionState,SessionState[]>={created:["starting","failed"],starting:["running","failed","stopping"],running:["stopping","exited","failed"],stopping:["exited","failed"],exited:[],failed:[]};
export function transitionSession(session:Session,next:SessionState,now=Date.now(),details:{exitCode?:number;error?:string}={}):Session{validateSession(session);if(!allowed[session.state].includes(next))throw new Error("Invalid session transition: "+session.state+" -> "+next);const updated={...session,...details,state:next,updatedAt:Math.max(now,session.updatedAt)};validateSession(updated);return updated;}
export function isTerminalSession(state:SessionState):boolean{return state==="exited"||state==="failed";}

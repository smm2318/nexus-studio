import type {Problem} from "./types.js";
export function validateProblem(p:Problem):void {if(!p.uri.trim()||!p.message.trim())throw new Error("Problem URI and message are required");if(!Number.isInteger(p.line)||p.line<1||!Number.isInteger(p.column)||p.column<1)throw new Error("Problem positions are one-based positive integers");}

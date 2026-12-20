import type {Problem,ProblemSeverity} from "./types.js";
import {validateProblem} from "./validation.js";
export function sortProblems(items:Problem[]):Problem[]{items.forEach(validateProblem);const rank:Record<ProblemSeverity,number>={error:0,warning:1,info:2,hint:3};return [...items].sort((a,b)=>rank[a.severity]-rank[b.severity]||a.uri.localeCompare(b.uri)||a.line-b.line||a.column-b.column);}
export function summarizeProblems(items:Problem[]):Record<ProblemSeverity,number>{const out:Record<ProblemSeverity,number>={error:0,warning:0,info:0,hint:0};for(const p of items){validateProblem(p);out[p.severity]++;}return out;}
export function groupProblemsByFile(items:Problem[]):Map<string,Problem[]>{const out=new Map<string,Problem[]>();for(const p of items){validateProblem(p);out.set(p.uri,[...(out.get(p.uri)??[]),p]);}return out;}

import type {OutputEntry,OutputLevel} from "./types.js";
import {validateOutput} from "./validation.js";
const rank:Record<OutputLevel,number>={debug:0,info:1,warning:2,error:3};
export function appendOutput(buffer:OutputEntry[],entry:OutputEntry,capacity=1000):OutputEntry[]{validateOutput(entry);if(!Number.isInteger(capacity)||capacity<1)throw new Error("Capacity must be positive");return [...buffer,entry].slice(-capacity);}
export function filterOutput(buffer:OutputEntry[],minimum:OutputLevel):OutputEntry[]{return buffer.filter(x=>rank[x.level]>=rank[minimum]);}
export function formatOutput(entry:OutputEntry):string{return new Date(entry.timestamp).toISOString()+" ["+entry.level.toUpperCase()+"] "+entry.message.replace(/\r\n?/g,"\n");}

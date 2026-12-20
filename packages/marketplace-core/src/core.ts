import type {MarketplaceEntry} from "./types.js";
import {validateMarketplaceEntry} from "./validation.js";
export function marketplaceId(e:Pick<MarketplaceEntry,"publisher"|"name">):string{return (e.publisher+"."+e.name).toLowerCase();}
export function filterMarketplace(items:MarketplaceEntry[],query:string):MarketplaceEntry[]{items.forEach(validateMarketplaceEntry);const q=query.trim().toLowerCase();return items.filter(x=>!q||[x.publisher,x.name,x.displayName,x.description??""].some(v=>v.toLowerCase().includes(q))).sort((a,b)=>(b.downloads??0)-(a.downloads??0)||a.displayName.localeCompare(b.displayName));}

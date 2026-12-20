import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("marketplace-core: behavior",()=>{
 const items=[{publisher:"smm",name:"theme",version:"1.0.0",displayName:"NEXUS Theme",downloads:20},{publisher:"a",name:"b",version:"1.0.0",displayName:"Other",downloads:5}];
 assert.equal(api.marketplaceId(items[0]),"smm.theme");
 assert.equal(api.filterMarketplace(items,"nexus").length,1);
 assert.equal(api.filterMarketplace(items,"")[0].downloads,20);
});

import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("output-core: behavior",()=>{
 const entries=[{level:"info",message:"ready",timestamp:100},{level:"error",message:"failed",timestamp:200}];
 assert.equal(api.appendOutput(entries,{level:"warning",message:"slow",timestamp:300},2).length,2);
 assert.equal(api.filterOutput(entries,"warning").length,1);
 assert.match(api.formatOutput(entries[0]),/INFO.*ready/);
});

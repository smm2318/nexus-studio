import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("command-core: behavior",()=>{
 const registry=api.registerCommands([{id:"file.open",title:"Open",command:"nexus",args:["--file","${file}"]}]);
 assert.deepEqual(api.resolveCommand(registry,"file.open",{file:"src/main.ts"}),{executable:"nexus",args:["--file","src/main.ts"],shell:false});
 assert.throws(()=>api.registerCommands([{id:"x",title:"X",command:"a"},{id:"x",title:"X2",command:"b"}]));
});

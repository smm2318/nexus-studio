import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("debug-core: behavior",()=>{
 const config={name:"Launch",type:"node",request:"launch",program:"${workspace}/app.js",args:["--port","${port}"]};
 const result=api.interpolateDebugConfiguration(config,{workspace:"/work",port:"3000"});
 assert.equal(result.program,"/work/app.js");
 assert.equal(result.args[1],"3000");
 assert.equal(api.debugConfigurationKey(config),"node:launch:launch");
});

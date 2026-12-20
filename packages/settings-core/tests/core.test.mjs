import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("settings-core: behavior",()=>{
 const merged=api.mergeSettings({editor:{tabSize:2,wordWrap:false}},{editor:{wordWrap:true}});
 assert.deepEqual(merged,{editor:{tabSize:2,wordWrap:true}});
 assert.equal(api.getSetting(merged,"editor.tabSize"),2);
 assert.equal(api.validateSetting(4,{type:"number",min:1,max:8}),true);
});

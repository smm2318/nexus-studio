import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("config-core: behavior",()=>{
 const root={editor:{tabSize:2}};
 const changed=api.setConfigValue(root,"editor.fontSize",14);
 assert.equal(api.getConfigValue(changed,"editor.fontSize"),14);
 assert.equal(api.getConfigValue(root,"editor.fontSize"),undefined);
 assert.deepEqual(api.deleteConfigValue(changed,"editor.tabSize"),{editor:{fontSize:14}});
});

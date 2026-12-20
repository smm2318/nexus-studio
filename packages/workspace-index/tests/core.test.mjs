import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("workspace-index: behavior",()=>{
 const files=[{path:"src\\App.tsx",name:"App.tsx",extension:"tsx",size:120}];
 const index=api.buildWorkspaceIndex(files);
 assert.equal(index.size,1);
 assert.equal(api.findWorkspaceFiles(index,"app").length,1);
 assert.equal(api.normalizeWorkspacePath("src\\.\\App.tsx"),"src/App.tsx");
});

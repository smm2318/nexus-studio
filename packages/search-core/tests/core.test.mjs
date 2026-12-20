import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("search-core: behavior",()=>{
 const docs=[{path:"src/App.tsx",name:"App.tsx",content:"React workspace"},{path:"README.md",name:"README.md",content:"Project"}];
 assert.equal(api.searchDocuments(docs,"app").at(0).path,"src/App.tsx");
 assert.equal(api.searchDocuments(docs,"").length,0);
 assert.equal(api.normalizeQuery("  React   App "),"react app");
});

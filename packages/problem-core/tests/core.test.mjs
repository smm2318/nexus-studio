import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("problem-core: behavior",()=>{
 const items=[{uri:"a.ts",message:"warn",severity:"warning",line:2,column:1},{uri:"a.ts",message:"bad",severity:"error",line:1,column:1}];
 assert.equal(api.sortProblems(items)[0].severity,"error");
 assert.equal(api.summarizeProblems(items).warning,1);
 assert.equal(api.groupProblemsByFile(items).get("a.ts").length,2);
});

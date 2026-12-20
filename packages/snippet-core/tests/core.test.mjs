import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("snippet-core: behavior",()=>{
 const snippet={name:"Console log",prefix:"log",body:["console.log(${1:message});"]};
 assert.equal(api.expandSnippet(snippet), "console.log(message);");
 assert.equal(api.expandSnippet(snippet,{"1":"hello"}), "console.log(hello);");
 assert.equal(api.findSnippets([snippet],"lo").length,0);
});

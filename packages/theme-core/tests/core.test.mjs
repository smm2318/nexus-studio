import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("theme-core: behavior",()=>{
 const theme={id:"nexus-dark",label:"NEXUS Dark",kind:"dark",tokens:{"editor.background":"#101010"}};
 assert.equal(api.resolveThemeToken(theme,"editor.background","#fff"),"#101010");
 assert.equal(api.resolveThemeToken(theme,"missing","#fff"),"#fff");
 assert.equal(api.contrastHex("#ffffff"),"dark");
});

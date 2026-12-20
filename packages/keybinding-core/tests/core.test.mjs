import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("keybinding-core: behavior",()=>{
 const bindings=[{command:"file.save",key:"ctrl+s"},{command:"other.save",key:"Ctrl+S"}];
 assert.equal(api.normalizeKeybinding(bindings[0]).key,"Ctrl+S");
 assert.equal(api.findKeybindingConflicts(bindings).length,1);
 assert.equal(api.resolveKeybinding(bindings,"CTRL+S"),"other.save");
});

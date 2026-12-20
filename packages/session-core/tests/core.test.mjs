import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("session-core: behavior",()=>{
 const session={id:"s1",state:"created",createdAt:1,updatedAt:1};
 const running=api.transitionSession(session,"starting",2);
 assert.equal(running.state,"starting");
 assert.throws(()=>api.transitionSession(session,"running",3));
 assert.equal(api.isTerminalSession("exited"),true);
});

import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("protocol-core: behavior",()=>{
 const request={jsonrpc:"2.0",id:7,method:"workspace/open"};
 assert.equal(api.validateRpcRequest(request),true);
 assert.equal(api.validateRpcRequest({jsonrpc:"1.0",id:7,method:"x"}),false);
 assert.deepEqual(api.rpcSuccess(7,{ok:true}),{jsonrpc:"2.0",id:7,result:{ok:true}});
 assert.equal(api.rpcMethodName("workspace/open"),"workspace/open");
});

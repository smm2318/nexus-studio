import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("template-core: behavior",()=>{
 const template={id:"react-app",name:"React App",files:{"package.json":'{"name":"{{projectName}}"}'},requiredVariables:["projectName"]};
 assert.deepEqual(api.renderTemplate(template,{projectName:"demo"}),{"package.json":'{"name":"demo"}'});
 assert.equal(api.templateFileCount(template),1);
 assert.throws(()=>api.renderTemplate(template,{}));
});

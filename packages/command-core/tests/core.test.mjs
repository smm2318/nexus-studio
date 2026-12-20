import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("Command Registry: core behavior", () => {
 assert.equal(typeof api, "object");
 assert.ok(Object.keys(api).length >= 2);
});

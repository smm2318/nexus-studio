import test from "node:test";
import assert from "node:assert/strict";
import * as api from "../dist/index.js";

test("Session State Machine: public API is exported", () => {
 assert.ok(Object.keys(api).length >= 3);
});

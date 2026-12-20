import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const policy=JSON.parse(readFileSync(new URL('./permission-policy.json',import.meta.url),'utf8'));
const schema=JSON.parse(readFileSync(new URL('./plugin.schema.json',import.meta.url),'utf8'));
test('plugin capabilities default to deny',()=>assert.equal(policy.defaultDecision,'deny'));
test('process spawning is critical',()=>assert.equal(policy.permissions.find(x=>x.id==='process.spawn').risk,'critical'));
test('plugin manifest rejects unknown root fields',()=>assert.equal(schema.additionalProperties,false));

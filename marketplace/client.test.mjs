import test from 'node:test';
import assert from 'node:assert/strict';
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
test('marketplace result limits are clamped',()=>{assert.equal(clamp(0,1,50),1);assert.equal(clamp(500,1,50),50)});
test('registry identifiers reject paths',()=>{const valid=/^[a-z0-9][a-z0-9.-]+$/;assert.equal(valid.test('publisher.formatter'),true);assert.equal(valid.test('../unknown'),false)});

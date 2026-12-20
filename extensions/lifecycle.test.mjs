import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const manifest=JSON.parse(readFileSync(new URL('./manifest.schema.json',import.meta.url),'utf8'));
const permissions=JSON.parse(readFileSync(new URL('./permissions.json',import.meta.url),'utf8'));
test('manifest requires identity fields',()=>assert.deepEqual(manifest.required,['id','name','version','publisher','engines']));
test('permissions are not pre-granted',()=>assert.deepEqual(permissions.defaults,[]));

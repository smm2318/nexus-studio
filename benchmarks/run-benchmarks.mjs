import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('.', import.meta.url);
const files = readdirSync(root).filter((name) => name.endsWith('.json'));
for (const name of files) { const value = JSON.parse(readFileSync(join(root.pathname, name), 'utf8')); if (!value.id && !value.version) throw new Error('Invalid benchmark definition: ' + name); }
console.log('Validated ' + files.length + ' benchmark definition files.');

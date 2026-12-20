import { readFileSync } from 'node:fs';
const defaults = JSON.parse(readFileSync(new URL('./defaults.json', import.meta.url), 'utf8'));
const flags = JSON.parse(readFileSync(new URL('./feature-flags.json', import.meta.url), 'utf8'));
if (defaults.version !== 1 || flags.version !== 1) throw new Error('Unsupported configuration version');
if (defaults.editor.fontSize < 8 || defaults.editor.fontSize > 32) throw new Error('Invalid editor font size');
if (!Array.isArray(defaults.workspace.exclude)) throw new Error('Workspace excludes must be an array');
for (const [name, flag] of Object.entries(flags.flags)) if (typeof flag.default !== 'boolean' || !flag.stage) throw new Error('Invalid feature flag: ' + name);
console.log('Configuration contracts are valid.');

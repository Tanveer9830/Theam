#!/usr/bin/env node
// Cross-checks the stylesheets against extension.json: every data-atyro-* attribute and --atyro-* token a
// stylesheet reads must be declared as a setting (or defined by the stylesheets), and every @import must exist.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'extension.json'), 'utf8'));
const settings = Object.values(manifest.theme.settings);
const attrs = new Set(settings.map((s) => s.attribute).filter(Boolean));
const tokens = new Set(settings.map((s) => s.token).filter(Boolean));
const errors = [];

const cssDir = join(root, 'src/styles');
const files = [join(root, 'src/theme.css'), ...readdirSync(cssDir).map((f) => join(cssDir, f))];
const allCss = files.map((f) => readFileSync(f, 'utf8')).join('\n');
const defined = new Set([...allCss.matchAll(/(--[a-zA-Z][\w-]*)\s*:/g)].map((m) => m[1]));

for (const f of files) {
    const css = readFileSync(f, 'utf8');
    const open = (css.match(/\{/g) ?? []).length, close = (css.match(/\}/g) ?? []).length;
    if (open !== close) errors.push(`${f}: unbalanced braces (${open} vs ${close})`);
    for (const m of css.matchAll(/\[(data-atyro-[a-z-]+)/g)) if (!attrs.has(m[1])) errors.push(`${f}: attribute ${m[1]} is not declared in extension.json`);
    for (const m of css.matchAll(/var\((--atyro-[\w-]+)/g)) if (!tokens.has(m[1]) && !defined.has(m[1])) errors.push(`${f}: ${m[1]} is neither a setting token nor defined`);
    for (const m of css.matchAll(/@import\s+'(\.[^']+)'/g)) if (!existsSync(join(dirname(f), m[1]))) errors.push(`${f}: missing import ${m[1]}`);
}
for (const a of attrs) if (!allCss.includes(`[${a}`) && !['data-atyro-sidebar'].includes(a)) errors.push(`attribute ${a} is declared but never styled`);
if (errors.length) { console.error('CSS problems:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`CSS OK: ${files.length} files, ${attrs.size} attributes and ${tokens.size} tokens cross-checked.`);

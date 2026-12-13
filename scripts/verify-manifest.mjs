#!/usr/bin/env node
// Checks extension.json against the panel's own rules for theme settings (app/Services/Themes/ThemeSetting.php).
// Usage: node scripts/verify-manifest.mjs [path/to/extension.json]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const KEY = /^[a-zA-Z][a-zA-Z0-9_]{0,47}$/;
const TOKEN = /^--[a-zA-Z][a-zA-Z0-9-]{0,62}$/;
const ATTR = /^data-[a-z][a-z0-9-]{0,58}$/;
const OPTION = /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/;
const TYPES = ['color', 'select', 'toggle', 'number', 'text', 'image'];
const ALLOWED = ['type', 'label', 'default', 'help', 'tab', 'token', 'attribute', 'options', 'min', 'max', 'step', 'unit', 'maxLength'];

const path = process.argv[2] ?? fileURLToPath(new URL('../extension.json', import.meta.url));
const m = JSON.parse(readFileSync(path, 'utf8'));
const errors = [];
const err = (msg) => errors.push(msg);

if (m.type !== 'theme') err('type must be "theme"');
if (!/^[a-z][a-z0-9-]*$/.test(m.id ?? '')) err('id must be lowercase letters, digits and dashes');
const t = m.theme ?? {};
for (const s of t.schemes ?? []) if (!['dark', 'light'].includes(s)) err(`unknown scheme ${s}`);
const seenTokens = new Set();
const seenAttrs = new Set();
for (const [key, def] of Object.entries(t.settings ?? {})) {
    if (!KEY.test(key)) err(`${key}: bad key`);
    for (const k of Object.keys(def)) if (!ALLOWED.includes(k)) err(`${key}: unknown field ${k}`);
    if (!TYPES.includes(def.type)) err(`${key}: bad type ${def.type}`);
    if (typeof def.label !== 'string' || !def.label) err(`${key}: label required`);
    if (def.token) {
        if (!TOKEN.test(def.token)) err(`${key}: bad token ${def.token}`);
        if (seenTokens.has(def.token)) err(`${key}: duplicate token ${def.token}`);
        seenTokens.add(def.token);
    }
    if (def.attribute) {
        if (!ATTR.test(def.attribute) || def.attribute === 'data-theme') err(`${key}: bad attribute ${def.attribute}`);
        if (seenAttrs.has(def.attribute)) err(`${key}: duplicate attribute`);
        seenAttrs.add(def.attribute);
    }
    if (def.type === 'select') {
        const opts = Object.keys(def.options ?? {});
        if (opts.length === 0) err(`${key}: select needs options`);
        for (const o of opts) if (!OPTION.test(o)) err(`${key}: bad option key ${o}`);
        if (def.default !== undefined && !opts.includes(def.default)) err(`${key}: default not among options`);
    } else if (def.options) err(`${key}: options only for select`);
    if (def.type === 'toggle' && def.default !== undefined && typeof def.default !== 'boolean') err(`${key}: toggle default must be boolean`);
    if (def.type === 'color' && def.default !== undefined && !/^#[0-9a-fA-F]{6}$/.test(def.default)) err(`${key}: color default must be #rrggbb`);
    if (def.type === 'text' && typeof def.default === 'string' && def.default.length > (def.maxLength ?? 255)) err(`${key}: default longer than maxLength`);
    if ((def.type === 'color' || def.type === 'image') && !def.token) err(`${key}: ${def.type} settings need a token to have an effect`);
}
if (errors.length) { console.error('Manifest problems:\n - ' + errors.join('\n - ')); process.exit(1); }
console.log(`Manifest OK: ${Object.keys(t.settings ?? {}).length} settings, ${seenTokens.size} tokens, ${seenAttrs.size} attributes.`);

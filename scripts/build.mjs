#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Normalizes knowledge/ (tier column of every source table), copies it to
// skills/seo-knowledge/references/ for installed agents and refreshes the numbers in
// README.md. Run after any change to knowledge/ or a skill: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { buildOutputs, loadKnowledge, refsDir, root } from './lib.mjs';

const knowledge = loadKnowledge();
const outputs = buildOutputs(knowledge);
fs.mkdirSync(refsDir, { recursive: true });
const keep = new Set([...outputs.keys()].map((p) => path.resolve(root, p)));
for (const f of fs.readdirSync(refsDir)) {
  const p = path.join(refsDir, f);
  if (!keep.has(p)) fs.rmSync(p);
}
let changed = 0;
for (const [rel, text] of outputs) {
  const file = path.join(root, rel);
  const before = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (before !== text) {
    fs.writeFileSync(file, text);
    changed++;
  }
}
console.log(`Built ${outputs.size} files, ${changed} changed.`);

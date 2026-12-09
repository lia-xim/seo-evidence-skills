#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Checks skills and knowledge topics. No dependencies. Run: node scripts/validate.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const skillsDir = path.join(root, 'skills');
const refsDir = path.join(skillsDir, 'seo-knowledge', 'references');
const errors = [];
const fail = (file, msg) => errors.push(`${path.relative(root, file)}: ${msg}`);

const SPEC_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
const KINDS = { official: 'A', study: 'B', practitioner: 'C', opinion: 'D' };
const MAY_SUPPORT = { A: ['official'], B: ['official', 'study'], C: Object.keys(KINDS), D: Object.keys(KINDS) };

function frontmatter(file, text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) {
    fail(file, 'missing frontmatter');
    return null;
  }
  const fields = {};
  for (const line of m[1].split('\n')) {
    const f = line.match(/^([a-z_-]+):\s?(.*)$/);
    if (f) fields[f[1]] = f[2];
  }
  return fields;
}

function checkLinks(file, text) {
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const p = path.resolve(path.dirname(file), target.split('#')[0]);
    if (!fs.existsSync(p)) fail(file, `broken link ${target}`);
  }
}

function read(file) {
  const text = fs.readFileSync(file, 'utf8');
  if (text.includes('\r')) fail(file, 'use LF line endings');
  return text.replace(/\r\n/g, '\n');
}

// Skills
const skillNames = fs.readdirSync(skillsDir).filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory());
for (const name of skillNames) {
  const file = path.join(skillsDir, name, 'SKILL.md');
  if (!fs.existsSync(file)) {
    fail(path.join(skillsDir, name), 'missing SKILL.md');
    continue;
  }
  const text = read(file);
  const fm = frontmatter(file, text);
  if (!fm) continue;
  for (const key of Object.keys(fm)) if (!SPEC_KEYS.has(key)) fail(file, `frontmatter key "${key}" is not in the Agent Skills spec`);
  if (fm.name !== name) fail(file, `name "${fm.name}" must equal the folder name "${name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(file, 'name must be lowercase letters, digits and single hyphens, at most 64 characters');
  if (!fm.description || fm.description.length > 1024) fail(file, 'description must be 1 to 1024 characters');
  if (text.split('\n').length > 500) fail(file, 'keep SKILL.md under 500 lines');
  if (/crawl ?foundry|\bws_[a-z0-9]{6,}|convex/i.test(text)) fail(file, 'product-specific reference in a generic skill');
  checkLinks(file, text);
}

// Knowledge topics
const index = read(path.join(skillsDir, 'seo-knowledge', 'SKILL.md'));
const listed = new Set([...index.matchAll(/\(references\/([a-z0-9-]+)\.md\)/g)].map((m) => m[1]));
const files = fs.readdirSync(refsDir).filter((f) => f.endsWith('.md'));
for (const f of files) if (!listed.has(f.slice(0, -3))) fail(path.join(refsDir, f), 'topic is not listed in seo-knowledge/SKILL.md');
for (const t of listed) if (!files.includes(`${t}.md`)) fail(path.join(refsDir, `${t}.md`), 'listed topic file does not exist');

let ruleCount = 0;
let sourceCount = 0;
for (const f of files) {
  const file = path.join(refsDir, f);
  const text = read(file);
  const fm = frontmatter(file, text);
  if (!fm) continue;
  if (fm.topic !== f.slice(0, -3)) fail(file, 'topic must equal the file name');
  for (const k of ['title', 'summary']) if (!fm[k]) fail(file, `missing ${k}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.last_reviewed ?? '')) fail(file, 'last_reviewed must be YYYY-MM-DD');
  if (/crawl ?foundry|\bws_[a-z0-9]{6,}|convex|`seo_[a-z_]+`/i.test(text)) fail(file, 'product-specific reference');

  const [body, sourcesPart] = text.split('\n## Sources\n');
  if (!sourcesPart) {
    fail(file, 'missing "## Sources" section');
    continue;
  }
  const sources = new Map();
  for (const line of sourcesPart.split('\n')) {
    if (!/^\| S\d+ /.test(line)) continue;
    const cells = line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
    const [id, kind, , date, title, , link] = cells;
    if (sources.has(id)) fail(file, `duplicate source ${id}`);
    if (!KINDS[kind]) fail(file, `${id}: unknown kind "${kind}"`);
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(date)) fail(file, `${id}: date must be YYYY-MM or YYYY-MM-DD`);
    if (!title) fail(file, `${id}: missing title`);
    if (!/^\[link\]\(https:\/\/\S+\)$/.test(link ?? '')) fail(file, `${id}: link must be [link](https://...)`);
    sources.set(id, kind);
  }
  sourceCount += sources.size;

  const frontEnd = body.indexOf('\n---\n', 4) + 5;
  for (const line of body.slice(frontEnd).split('\n')) {
    if (!line.startsWith('- ')) continue;
    const tag = line.match(/\[([ABCD])(?:;\s*([^\]]*))?\]\s*$/);
    if (!tag) {
      fail(file, `rule without a tier tag at the end: "${line.slice(0, 80)}…"`);
      continue;
    }
    ruleCount++;
    const ids = (tag[2] ?? '').split(/,\s*/).filter(Boolean);
    for (const id of ids) if (!sources.has(id)) fail(file, `rule cites unknown source ${id}`);
    const tier = tag[1];
    if (tier === 'A' || tier === 'B') {
      if (!ids.some((id) => MAY_SUPPORT[tier].includes(sources.get(id)))) {
        fail(file, `tier ${tier} needs a source of kind ${MAY_SUPPORT[tier].join(" or ")}: "${line.slice(0, 80)}…"`);
      }
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`OK: ${skillNames.length} skills, ${files.length} topics, ${ruleCount} rules, ${sourceCount} sources.`);

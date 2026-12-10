#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Checks knowledge, skills, plugins and source notes. No dependencies.
// Run: node scripts/validate.mjs
// With the local, unpublished transcripts in sources/transcripts/ it also checks
// timestamps and that no note or rule copies transcript text.
import fs from 'node:fs';
import path from 'node:path';
import {
  KIND_CAP,
  POLICY_TOPICS,
  TIERS,
  buildOutputs,
  coverage,
  frontmatter,
  loadKnowledge,
  read,
  root,
  skillNames,
  skillsDir,
  knowledgeDir,
} from './lib.mjs';

const errors = [];
const warnings = [];
const rel = (f) => path.relative(root, f).replaceAll('\\', '/');
const fail = (file, msg) => errors.push(`${rel(file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${rel(file)}: ${msg}`);

const SPEC_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
/** Claude Code skill keys, allowed only in the Claude Code plugin under plugins/. */
const CLAUDE_CODE_KEYS = new Set(['argument-hint', 'disable-model-invocation', 'user-invocable', 'model']);
const PRODUCT = /crawl ?foundry|\bws_[a-z0-9]{6,}|convex|`seo_[a-z_]+`|\bseo_(analyze|manage|research|find|build|create|get|inspect|insert|optimize|organize|publish|score|verify|generate|transfer|cancel)_?[a-z_]*/i;
const PRICE = /(€|\bEUR\b|\bUSD\b|\$)\s?\d|\d[\d.,]*\s?(€|\bEUR\b|\beuros?\b|\bdollars?\b)/i;
const PLACEHOLDER_WS = 'ws_ab12cd34ef56';

function checkLinks(file, text) {
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#|\$\{)/.test(target)) continue;
    const p = path.resolve(path.dirname(file), decodeURI(target.split('#')[0]));
    if (!fs.existsSync(p)) fail(file, `broken link ${target}`);
  }
}

/** Quoted passages of 15 or more words, per line, straight and curly quotes. */
function checkLongQuotes(file, text) {
  for (const line of text.split('\n')) {
    if (line.startsWith('| S') || line.startsWith('title:')) continue;
    const quoted = [...line.matchAll(/“([^”]+)”/g)].map((m) => m[1]);
    const parts = line.replace(/`[^`]*`/g, '').split('"');
    for (let i = 1; i < parts.length - 1; i += 2) quoted.push(parts[i]);
    for (const q of quoted) {
      if (q.trim().split(/\s+/).length >= 15) fail(file, `quote of 15 or more words: "${q.slice(0, 60)}..."`);
    }
  }
}

function checkSkill(file, name, generic) {
  const text = read(file);
  if (fs.readFileSync(file, 'utf8').includes('\r')) fail(file, 'use LF line endings');
  const fm = frontmatter(text);
  if (!fm) return fail(file, 'missing frontmatter');
  const f = fm.fields;
  for (const key of Object.keys(f)) if (!SPEC_KEYS.has(key) && (generic || !CLAUDE_CODE_KEYS.has(key))) fail(file, `frontmatter key "${key}" is not in the Agent Skills spec`);
  if (f.name !== name) fail(file, `name "${f.name}" must equal the folder name "${name}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(file, 'name must be lowercase letters, digits and single hyphens, at most 64 characters');
  if (!f.description || f.description.length > 1024) fail(file, 'description must be 1 to 1024 characters');
  if (text.split('\n').length > 500) fail(file, 'keep SKILL.md under 500 lines');
  if (text.includes('—')) fail(file, 'em dash');
  if (generic && PRODUCT.test(text)) fail(file, `product-specific reference: ${text.match(PRODUCT)[0]}`);
  if (generic && PRICE.test(text)) fail(file, `price: ${text.match(PRICE)[0]}`);
  checkLongQuotes(file, text);
  checkLinks(file, text);
  return text;
}

// 1. Knowledge
const knowledge = loadKnowledge();
const prefixTable = new Map(
  [...read(path.join(knowledgeDir, 'README.md')).matchAll(/^\| ([A-Z]{3}) \| ([a-z0-9-]+) \|$/gm)].map((m) => [m[2], m[1]]),
);
const files = fs.readdirSync(knowledgeDir).filter((f) => f.endsWith('.md') && !['README.md', 'reference-only.md'].includes(f));
const listed = knowledge.index.map((t) => t.topic);
for (const t of knowledge.index) if (t.topic !== t.file) fail(path.join(knowledgeDir, 'README.md'), `link name ${t.topic} differs from file ${t.file}`);
for (const f of files) if (!listed.includes(f.slice(0, -3))) fail(path.join(knowledgeDir, f), 'topic is not listed in knowledge/README.md');
for (const t of listed) if (!files.includes(`${t}.md`)) fail(path.join(knowledgeDir, `${t}.md`), 'listed topic file does not exist');

const allIds = new Map();
let ruleCount = 0;
let sourceCount = 0;
const videoCites = []; // {file, vid, t, ruleText}
for (const [topic, t] of knowledge.topics) {
  const file = path.join(knowledgeDir, `${topic}.md`);
  const text = read(file);
  if (fs.readFileSync(file, 'utf8').includes('\r')) fail(file, 'use LF line endings');
  if (!t.fm) {
    fail(file, 'missing header');
    continue;
  }
  if (t.fm.topic !== topic) fail(file, 'topic must equal the file name');
  for (const k of ['title', 'summary']) if (!t.fm[k]) fail(file, `missing ${k}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.fm.last_reviewed ?? '')) fail(file, 'last_reviewed must be YYYY-MM-DD');
  if (PRODUCT.test(text)) fail(file, `product-specific reference: ${text.match(PRODUCT)[0]}`);
  if (text.includes('—') || text.includes('${')) fail(file, 'em dash or placeholder');
  checkLongQuotes(file, text);
  const prefix = prefixTable.get(topic);
  if (!prefix) fail(file, 'topic has no ID prefix in the README table');

  // every bullet outside the sources is a rule with an ID
  let inSources = false;
  for (const line of t.lines) {
    if (line.startsWith('## ')) inSources = line === '## Sources';
    if (!inSources && line.startsWith('- ') && !/^- `[A-Z]{3}-\d{3}` /.test(line)) fail(file, `bullet without rule ID: "${line.slice(0, 70)}..."`);
  }
  const isPolicy = POLICY_TOPICS.has(topic);
  if (!isPolicy && !text.includes('\n## Sources\n')) fail(file, 'missing "## Sources" section');
  for (const s of t.sources.values()) {
    sourceCount++;
    if (!KIND_CAP[s.kind]) fail(file, `${s.id}: unknown kind "${s.kind}"`);
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(s.date)) fail(file, `${s.id}: date must be YYYY-MM or YYYY-MM-DD`);
    if (!s.title) fail(file, `${s.id}: missing title`);
    if (!s.publisher) fail(file, `${s.id}: missing publisher or channel`);
    const link = /^\[link\]\((https:\/\/\S+)\)$/.exec(s.link ?? '');
    if (!link) fail(file, `${s.id}: link must be [link](https://...)`);
    else if (/youtube\.com\/watch/.test(link[1]) && !/[?&]t=\d+s/.test(link[1])) fail(file, `${s.id}: video link needs a timestamp (&t=<seconds>s)`);
  }
  const cited = new Set();
  for (const r of t.rules) {
    ruleCount++;
    if (allIds.has(r.id)) fail(file, `duplicate rule ID ${r.id} (also in ${allIds.get(r.id)})`);
    allIds.set(r.id, topic);
    if (prefix && !r.id.startsWith(`${prefix}-`)) fail(file, `${r.id}: prefix must be ${prefix}`);
    if (isPolicy) continue;
    if (!r.tagged) {
      fail(file, `${r.id}: rule must end with [<tier>; S<n>, ...]`);
      continue;
    }
    if (r.sources.length === 0) fail(file, `${r.id}: rule has no source`);
    for (const id of r.sources) {
      const s = t.sources.get(id);
      if (!s) {
        fail(file, `${r.id}: cites unknown source ${id}`);
        continue;
      }
      cited.add(id);
      const v = /youtube\.com\/watch\?v=([\w-]{11})&t=(\d+)s/.exec(s.link);
      if (v) videoCites.push({ file, id: r.id, vid: v[1], t: Number(v[2]), text: r.text });
    }
    if (r.tier === 'A' || r.tier === 'B') {
      const ok = r.sources.some((id) => {
        const kind = t.sources.get(id)?.kind;
        return kind && TIERS.indexOf(KIND_CAP[kind]) <= TIERS.indexOf(r.tier);
      });
      if (!ok) fail(file, `${r.id}: tier ${r.tier} needs a source of kind ${r.tier === 'A' ? 'official' : 'official or study'}`);
    }
  }
  for (const id of t.sources.keys()) if (!cited.has(id)) fail(file, `source ${id} is never cited`);
}

// 2. Skills
const names = skillNames();
for (const name of names) {
  const file = path.join(skillsDir, name, 'SKILL.md');
  if (!fs.existsSync(file)) {
    fail(path.join(skillsDir, name), 'missing SKILL.md');
    continue;
  }
  const text = checkSkill(file, name, true);
  if (!text || name === 'seo-knowledge') continue;
  if (!/^## Rules this skill applies$/m.test(text)) fail(file, 'missing section "## Rules this skill applies"');
  for (const m of text.matchAll(/\b([A-Z]{3}-\d{3})\b/g)) if (!allIds.has(m[1])) fail(file, `unknown rule ID ${m[1]}`);
}
const agentRoot = path.join(root, 'plugins', 'crawl-foundry');
if (fs.existsSync(agentRoot)) {
  for (const name of fs.readdirSync(path.join(agentRoot, 'skills'))) {
    const file = path.join(agentRoot, 'skills', name, 'SKILL.md');
    const text = checkSkill(file, name, false);
    if (text) for (const m of text.matchAll(/`(seo-[a-z-]+)` skill|skill `(seo-[a-z-]+)`/g)) {
      const s = m[1] ?? m[2];
      if (!names.includes(s)) fail(file, `refers to unknown skill ${s}`);
    }
  }
  for (const f of ['reference/ground-rules.md', '.mcp.json', '.claude-plugin/plugin.json']) {
    const file = path.join(agentRoot, f);
    if (!fs.existsSync(file)) {
      fail(file, 'missing');
      continue;
    }
    const text = read(file).replaceAll(PLACEHOLDER_WS, '');
    if (/\bws_[a-z0-9]{6,}/.test(text)) fail(file, 'internal workspace ID');
    if (PRICE.test(text)) fail(file, `price: ${text.match(PRICE)[0]}`);
    if (text.includes('—')) fail(file, 'em dash');
    for (const m of text.matchAll(/`(seo-[a-z-]+)`/g)) if (!names.includes(m[1])) fail(file, `refers to unknown skill ${m[1]}`);
  }
}

// 3. Plugins
const market = JSON.parse(read(path.join(root, '.claude-plugin', 'marketplace.json')));
for (const p of market.plugins) {
  const dir = path.resolve(root, p.source);
  const manifest = path.join(dir, '.claude-plugin', 'plugin.json');
  if (!fs.existsSync(manifest)) {
    fail(path.join(root, '.claude-plugin', 'marketplace.json'), `plugin ${p.name}: no manifest at ${p.source}`);
    continue;
  }
  const m = JSON.parse(read(manifest));
  if (m.name !== p.name) fail(manifest, `name ${m.name} differs from the marketplace entry ${p.name}`);
  for (const d of m.dependencies ?? []) if (!market.plugins.some((x) => x.name === (d.name ?? d))) fail(manifest, `dependency ${d.name ?? d} is not in this marketplace`);
}

// 4. Coverage
const cov = coverage(knowledge);
for (const [id] of cov.refOnly) {
  if (!allIds.has(id)) fail(path.join(knowledgeDir, 'reference-only.md'), `unknown rule ID ${id}`);
  if (cov.applied.has(id)) fail(path.join(knowledgeDir, 'reference-only.md'), `${id} is applied by a skill, remove it here`);
}
const orphans = cov.all.filter((id) => !cov.applied.has(id) && !cov.refOnly.has(id));
if (orphans.length) fail(knowledgeDir, `${orphans.length} rule(s) neither applied by a skill nor reference-only: ${orphans.slice(0, 20).join(', ')}${orphans.length > 20 ? ', ...' : ''}`);

// 5. Generated files are current
for (const [r, expected] of buildOutputs(knowledge)) {
  const file = path.join(root, r);
  const actual = fs.existsSync(file) ? read(file) : null;
  if (actual !== expected) fail(file, 'stale, run node scripts/build.mjs');
}

// 6. Source notes
const notesRoot = path.join(root, 'sources');
const noteFiles = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory() && e.name !== 'transcripts') walk(p);
    else if (e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md') noteFiles.push(p);
  }
};
if (fs.existsSync(notesRoot)) walk(notesRoot);
const videoNotes = new Map();
for (const file of noteFiles) {
  const text = read(file);
  const fm = frontmatter(text);
  if (!fm) {
    fail(file, 'missing header');
    continue;
  }
  if (!['video', 'doctrine', 'document'].includes(fm.fields.kind)) fail(file, `unknown kind ${fm.fields.kind}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.fields.date ?? '')) fail(file, 'date must be YYYY-MM-DD');
  if (PRODUCT.test(text)) fail(file, `product-specific reference: ${text.match(PRODUCT)[0]}`);
  checkLongQuotes(file, text);
  if (fm.fields.kind === 'video') videoNotes.set(fm.fields.id, { file, text });
}

// 7. Local transcripts (not published)
const trRoot = path.join(notesRoot, 'transcripts');
let transcriptChecks = 'skipped (no local transcripts)';
if (fs.existsSync(trRoot)) {
  const transcripts = new Map();
  for (const ch of fs.readdirSync(trRoot)) {
    for (const f of fs.readdirSync(path.join(trRoot, ch))) {
      const text = read(path.join(trRoot, ch, f));
      const dur = Number(/^duration_s: (\d+)/m.exec(text)?.[1] ?? 0);
      // the header above the first blank line holds the title and metadata, not speech
      transcripts.set(f.replace(/\.txt$/, ''), { dur, text: text.slice(text.indexOf('\n\n') + 2) });
    }
  }
  const words = (s) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  // 15 words: shorter overlaps are names, figures and stock phrases, not copied passages
  const N = 15;
  const shingles = (ws) => {
    const out = new Set();
    for (let i = 0; i + N <= ws.length; i++) out.add(ws.slice(i, i + N).join(' '));
    return out;
  };
  const cache = new Map();
  const tShingles = (vid) => {
    if (!cache.has(vid)) cache.set(vid, shingles(words(transcripts.get(vid).text.replace(/\[\d+:\d+(:\d+)?\]/g, ' '))));
    return cache.get(vid);
  };
  let checked = 0;
  for (const c of videoCites) {
    const tr = transcripts.get(c.vid);
    if (!tr) continue;
    checked++;
    if (tr.dur && c.t > tr.dur + 5) fail(c.file, `${c.id}: timestamp ${c.t}s is past the end of video ${c.vid} (${tr.dur}s)`);
    const ts = tShingles(c.vid);
    for (const s of shingles(words(c.text))) if (ts.has(s)) {
      fail(c.file, `${c.id}: copies 15 or more words from the transcript of ${c.vid}`);
      break;
    }
  }
  for (const [vid, n] of videoNotes) {
    const tr = transcripts.get(vid);
    if (!tr) continue;
    checked++;
    for (const m of n.text.matchAll(/&t=(\d+)s/g)) if (tr.dur && Number(m[1]) > tr.dur + 5) fail(n.file, `timestamp ${m[1]}s is past the end (${tr.dur}s)`);
    const ts = tShingles(vid);
    const body = n.text.split('\n---\n').slice(1).join('\n').replace(/^# .*$/m, '');
    let hits = 0;
    for (const s of shingles(words(body))) if (ts.has(s)) hits++;
    if (hits) fail(n.file, `copies transcript text (${hits} overlapping 15-word sequences)`);
  }
  transcriptChecks = `${checked} checks against ${transcripts.size} local transcripts`;
}

if (warnings.length) console.warn(warnings.join('\n'));
if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
const pct = ((cov.covered.length / cov.all.length) * 100).toFixed(1);
console.log(
  `OK: ${names.length} skills, ${knowledge.topics.size} topics, ${ruleCount} rules, ${sourceCount} sources, ${videoNotes.size} video notes.\n` +
    `Coverage: ${cov.covered.length} of ${cov.all.length} rules applied by a task skill (${pct} %), ${cov.refOnly.size} reference-only.\n` +
    `Transcripts: ${transcriptChecks}.`,
);

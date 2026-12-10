// SPDX-License-Identifier: MIT
// Shared parsing for build.mjs and validate.mjs. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const knowledgeDir = path.join(root, 'knowledge');
export const skillsDir = path.join(root, 'skills');
export const refsDir = path.join(skillsDir, 'seo-knowledge', 'references');

/** Source kinds and the highest tier each kind can carry. */
export const KIND_CAP = { official: 'A', study: 'B', practitioner: 'C', opinion: 'C', doctrine: 'C' };
export const TIERS = ['A', 'B', 'C', 'D'];
export const RULE_LINE = /^- `([A-Z]{3}-\d{3})` (.*)$/;
export const RULE_TAG = /\[([ABCD])(?:; (S\d+(?:, S\d+)*))?\]$/;
export const SOURCE_ROW = /^\| (S\d+) \|/;
/** Topics whose bullets are method rules without an evidence tag. */
export const POLICY_TOPICS = new Set(['update-policy']);

export function read(file) {
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
}

export function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const fields = {};
  for (const line of m[1].split('\n')) {
    const f = line.match(/^([a-z_-]+):\s?(.*)$/);
    if (f) fields[f[1]] = f[2];
  }
  return { fields, length: m[0].length };
}

export function splitRow(line) {
  return line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
}

/** Topics in the order of the README index. */
export function topicIndex() {
  const readme = read(path.join(knowledgeDir, 'README.md'));
  const section = /^## Topics\n([\s\S]*?)(?=\n## |(?![\s\S]))/mu.exec(readme)?.[1] ?? '';
  return [...section.matchAll(/^- \[([a-z0-9-]+)\]\(([a-z0-9-]+)\.md\): (.+)$/gmu)].map((m) => ({
    topic: m[1],
    file: m[2],
    whenToRead: m[3],
  }));
}

/** Parses one topic file into header, rules and sources. */
export function parseTopic(topic, text) {
  const fm = frontmatter(text);
  const rules = [];
  const sources = new Map();
  const lines = text.split('\n');
  let inSources = false;
  lines.forEach((line, i) => {
    if (line.startsWith('## ')) inSources = line === '## Sources';
    const r = RULE_LINE.exec(line);
    if (r && !inSources) {
      const tag = RULE_TAG.exec(line);
      rules.push({
        id: r[1],
        line: i,
        text: line,
        tier: tag?.[1] ?? null,
        sources: tag?.[2]?.split(', ') ?? [],
        tagged: tag !== null,
      });
    }
    if (inSources && SOURCE_ROW.test(line)) {
      const [id, kind, tiers, date, title, publisher, link] = splitRow(line);
      sources.set(id, { id, kind, tiers, date, title, publisher, link, line: i });
    }
  });
  return { topic, fm: fm?.fields ?? null, rules, sources, lines };
}

export function loadKnowledge() {
  const index = topicIndex();
  const topics = new Map();
  for (const { topic } of index) {
    const file = path.join(knowledgeDir, `${topic}.md`);
    if (fs.existsSync(file)) topics.set(topic, parseTopic(topic, read(file)));
  }
  return { index, topics };
}

/** The tier a source of this kind supports for a rule of this tier. */
export function effectiveTier(kind, tier) {
  const cap = KIND_CAP[kind] ?? 'D';
  return TIERS.indexOf(tier) < TIERS.indexOf(cap) ? cap : tier;
}

/** Rewrites the Tiers column of every source row from the rules that cite it. */
export function normalizeTopic(parsed) {
  const tiers = new Map([...parsed.sources.keys()].map((id) => [id, new Set()]));
  for (const rule of parsed.rules) {
    for (const id of rule.sources) {
      const s = parsed.sources.get(id);
      if (s) tiers.get(id).add(effectiveTier(s.kind, rule.tier));
    }
  }
  const lines = [...parsed.lines];
  for (const s of parsed.sources.values()) {
    const t = [...tiers.get(s.id)].sort().join(', ') || s.tiers;
    lines[s.line] = `| ${s.id} | ${s.kind} | ${t} | ${s.date} | ${s.title} | ${s.publisher} | ${s.link} |`;
  }
  return lines.join('\n');
}

/** Rule IDs listed under "## Rules this skill applies" in a SKILL.md. */
export function skillRuleIds(text) {
  const section = /^## Rules this skill applies\n([\s\S]*?)(?=\n## |(?![\s\S]))/mu.exec(text)?.[1];
  if (section === undefined) return null;
  return [...section.matchAll(/\b([A-Z]{3}-\d{3})\b/g)].map((m) => m[1]);
}

/** Rule IDs listed in knowledge/reference-only.md. */
export function referenceOnlyIds() {
  const file = path.join(knowledgeDir, 'reference-only.md');
  if (!fs.existsSync(file)) return new Map();
  const out = new Map();
  for (const m of read(file).matchAll(/^- `([A-Z]{3}-\d{3})` (.+)$/gm)) out.set(m[1], m[2]);
  return out;
}

export function skillNames() {
  return fs
    .readdirSync(skillsDir)
    .filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory())
    .sort();
}

/** Coverage of rules by task skills (seo-knowledge itself does not count). */
export function coverage(knowledge) {
  const all = [];
  for (const t of knowledge.topics.values()) for (const r of t.rules) all.push(r.id);
  const bySkill = new Map();
  for (const name of skillNames()) {
    if (name === 'seo-knowledge') continue;
    const file = path.join(skillsDir, name, 'SKILL.md');
    if (!fs.existsSync(file)) continue;
    bySkill.set(name, skillRuleIds(read(file)) ?? []);
  }
  const applied = new Set([...bySkill.values()].flat());
  const refOnly = referenceOnlyIds();
  const covered = all.filter((id) => applied.has(id));
  return { all, bySkill, applied, refOnly, covered };
}

/** Generated files: path relative to root and expected content. */
export function buildOutputs(knowledge) {
  const out = new Map();
  for (const [topic, parsed] of knowledge.topics) {
    const normalized = normalizeTopic(parsed);
    out.set(path.join('knowledge', `${topic}.md`), normalized);
    out.set(path.join('skills', 'seo-knowledge', 'references', `${topic}.md`), normalized);
  }
  out.set(path.join('skills', 'seo-knowledge', 'references', 'README.md'), read(path.join(knowledgeDir, 'README.md')));
  const cov = coverage(knowledge);
  let sources = 0;
  const kinds = {};
  for (const t of knowledge.topics.values()) {
    for (const s of t.sources.values()) {
      sources++;
      kinds[s.kind] = (kinds[s.kind] ?? 0) + 1;
    }
  }
  const evidenceRules = [...knowledge.topics.values()]
    .filter((t) => !POLICY_TOPICS.has(t.topic))
    .reduce((n, t) => n + t.rules.length, 0);
  const pct = ((cov.covered.length / cov.all.length) * 100).toFixed(1);
  const stats = [
    '<!-- stats:start (generated by scripts/build.mjs) -->',
    `| Measure | Value |`,
    `| --- | --- |`,
    `| Topics | ${knowledge.topics.size - 1} plus the update policy |`,
    `| Evidence rules | ${evidenceRules} |`,
    `| Method rules (update policy) | ${cov.all.length - evidenceRules} |`,
    `| Source entries | ${sources} (${Object.entries(kinds)
      .sort()
      .map(([k, v]) => `${v} ${k}`)
      .join(', ')}) |`,
    `| Task skills | ${cov.bySkill.size} |`,
    `| Rules applied by at least one task skill | ${cov.covered.length} of ${cov.all.length} (${pct} %) |`,
    `| Rules marked reference-only | ${cov.refOnly.size} |`,
    '<!-- stats:end -->',
  ].join('\n');
  const readmeFile = path.join(root, 'README.md');
  const readme = read(readmeFile);
  out.set(
    'README.md',
    readme.replace(/<!-- stats:start[\s\S]*?<!-- stats:end -->/, stats),
  );
  return out;
}

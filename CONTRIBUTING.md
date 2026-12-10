# Contributing

Thank you for helping keep this knowledge honest. The most useful contributions are
corrections with a source, newer sources that replace outdated ones, and evidence on
either side of a disputed question.

## Before you start

- Open an issue first for a new topic or a new skill, so we can agree on the scope.
- Small fixes (a broken link, a typo, an outdated date) can go straight to a pull
  request.
- Run `node scripts/build.mjs` and then `node scripts/validate.mjs` before you push.
  They need Node 18 or newer and no install. The same check runs on every pull request.

## Rules for knowledge entries

The topic files live in `knowledge/`, one Markdown file per topic. The file name is
the topic name. `skills/seo-knowledge/references/` is a generated copy: never edit it,
run `node scripts/build.mjs` instead.

**Header.** `topic`, `title`, `summary` (one line) and `last_reviewed` (`YYYY-MM-DD`)
between `---` lines.

**Rules.** Every rule is one bullet that states one decision or fact an agent can act
on. It starts with its ID in backticks and ends with exactly one tag with at least one
source: `` - `CAN-045` <rule> [C; S13, S15] ``. A new rule takes the next free number
of its topic's prefix (see `knowledge/README.md`). IDs are never reused or renumbered.

- Tier A needs at least one `official` source: Google documentation, the Google
  Search Central blog, a Google Search Liaison statement, Search Console help, or
  another search engine's official documentation.
- Tier B needs at least one `official` or `study` source: a large or reproducible
  study or test.
- Tier C is consensus of several independent practitioners. Several videos or posts of
  one channel count as one source.
- Tier D is one case, one opinion or speculation.
- A study that is only retold in a video is tier C unless you cite the study itself.
- Lower the weight of claims that sell the speaker's course, tool or service, and say
  so in the rule.

**Disputes.** When Google's position and strong practice evidence diverge, do not mark
either side as a myth. Write two rules (the Google rule as A, the practice rule with its
own tier) or one bullet under `## Disputes and unsettled questions`: the question,
position A with its evidence, position B with its evidence, the verdict (which side is
stronger and why, or "no settled truth"), and the agent action. The tag is the tier of
the verdict.

**Grey and black tactics.** Grey tactics go into the topic where they apply, under
`## Grey tactics (only with human approval)`, each with a risk note: what it is, when it
is used, how hard and how often Google acts, and the safer alternative. Black tactics go
only into `spam-and-risk`, as recognition knowledge. Never write instructions for them.

**Sources.** Add each source as a row of the `## Sources` table at the end of the topic:

```text
| S31 | practitioner | C | 2026-11-06 | Video or article title (what it supports) | Channel or publisher | [link](https://...) |
```

- Kind is `official`, `study`, `practitioner`, `opinion` or `doctrine` (a written
  method decision of the maintainers in `sources/doctrine/`, at most tier C).
- Tiers lists the tiers of the rules that cite the source. `build.mjs` fills it in.
- Date is the publication or last update date, `YYYY-MM-DD` or `YYYY-MM`.
- For a video, put the timestamp of the cited passage into the URL (`&t=754s`).

**Your own words only.** Write rules and source notes in your own words. No transcript
passages, no quotes of 15 or more words, no paywalled text. Transcripts stay local in
`sources/transcripts/` (ignored by git), where the validator uses them to check
timestamps and copied text. Keep site-specific findings,
anecdotes and essays out: every rule must generalise.

## Rules for skills

- One folder per skill under `skills/`, with a `SKILL.md` whose `name` equals the folder
  name (lowercase letters, digits and hyphens).
- Use only the frontmatter fields of the Agent Skills specification: `name`,
  `description`, `license`, `compatibility`, `metadata`, `allowed-tools`. Other fields
  break some hosts.
- Keep a skill under 500 lines. Point to knowledge topics by name instead of copying
  their rules.
- Derive task skills from the rules. Every step, threshold and decision names the rule
  ID it rests on, and the section `## Rules this skill applies` lists every ID the skill
  applies. A new rule must be added to at least one skill or to
  `knowledge/reference-only.md` with a reason.
- Skills stay vendor-neutral. Name the data a step needs (for example "Search Console
  page × query rows"), not a product.

## How the knowledge is reviewed

- Monthly, each topic is checked against the Google Search Status Dashboard, the
  Search Central documentation changelog and blog, the Search Console data anomalies
  page and the main sources it cites. `last_reviewed` is set to the review day, also
  when nothing changed.
- Within about a week after a confirmed Google update, the update goes into
  `algorithm-updates-log` and the topics it touches are updated.
- When Google retires or adds a feature agents may plan for, the affected topics are
  updated right away.
- When a cited study is superseded, its numbers are replaced and the source date is
  updated.

These are the maintainers' goals, not a guarantee. The `last_reviewed` date of each
topic shows the real state.

## Releases

Every change to rules or skills gets a line in `CHANGELOG.md`. The version in
`.claude-plugin/plugin.json` and in the `metadata.version` of changed skills goes up
with each release, so plugin users receive the update.

## Conduct

Be precise and kind. Criticise claims, not people. Channels and authors cited here
shared their work in public. Represent their positions fairly, including when the
evidence goes against them.

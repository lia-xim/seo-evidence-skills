---
topic: update-policy
title: Update policy
summary: How agents treat each evidence tier, when and how the knowledge is reviewed, who changes it, and the format every entry follows.
last_reviewed: 2026-12-09
---

# Update policy

These are the rules of the knowledge base itself. They carry no evidence tier, because they
describe method, not SEO facts.

## How agents treat the tiers

- `POL-001` Tier A (Google documentation or an official statement) is stated as Google's position: "Google states ...", never "this ranks". Google rarely says how much a factor weighs, is often vague, and some of its past statements were contradicted later. Tier A is the reference for what Google officially says, not proof of what works.
- `POL-002` Tier B (consistent large studies or reproducible tests) may be stated with its source, its scope and its range. Never turn a study range into a promise for one site.
- `POL-003` Tier C (consensus of several independent practitioners) is never presented as fact. Write "practitioners recommend" or "commonly observed", and back any decision that rests on it with data from the site.
- `POL-004` Tier D (single case, speculation, opinion) is never a reason for a task on its own. It may only suggest what to test, with a verification plan.
- `POL-005` B and C weigh at least as much as A. When a Google rule and a practice rule on the same question diverge, present both positions and decide with the site's data, not by the tier letter.
- `POL-006` "No settled truth" means: give both positions, do not pick one as fact, and plan a test. A test names the baseline (for example Search Console performance data for the affected pages), the change, the pages, the verification window and the stop rule.
- `POL-007` When a recommendation rests on this knowledge, name the topic, the rule ID and the tier, for example "titles-and-snippets, TTL-012, tier C". For a disputed question name both sides, for example "A and C, disputed".
- `POL-008` Grey tactics appear in a plan only as a proposal with their risk note and the safer alternative, and only after a human approves. Black tactics never appear in a plan. Agents use them only to recognise and explain what they find on a site or at a competitor.
- `POL-009` When the site's data contradicts a rule here, the site's data wins for that site. Say so in the answer, with the rule ID and the data.
- `POL-010` When `last_reviewed` of a topic is older than 60 days, treat its tier A and B rules as possibly outdated in fast-moving areas (AI search, rich results, spam policies), say so, and check the cited source before relying on it.

## When the knowledge is reviewed

- `POL-011` Monthly: every topic is checked against the Google Search Status Dashboard, the Search Central documentation changelog, the Search Central blog, the Search Console data anomalies page and the main sources it cites. `last_reviewed` is set to the review day even when nothing changed.
- `POL-012` Within one week after a confirmed Google update (core, spam, Discover or a new policy): add it to `algorithm-updates-log` and update the topics it touches.
- `POL-013` Immediately when Google retires or adds a feature an agent may plan for (a rich result type, a report, a control, a policy).
- `POL-014` When a cited study is superseded: replace the numbers, keep the old study only if the trend matters, and update the source date.

## Who changes it

- `POL-015` The maintainers own the files. Every change goes through a pull request and passes `node scripts/validate.mjs`.
- `POL-016` Agents never edit the knowledge while they work for a site. An agent that finds a rule contradicted by Google documentation or by repeated results on sites reports it in its answer, with the rule ID and the source.
- `POL-017` Knowledge requests: when a decision needs knowledge no topic covers, open an issue that names the topic, the question and the evidence seen. The maintainers research it under this policy and answer in the issue.

## Where and how a change is made

- `POL-018` The topics live in `knowledge/<topic>.md`, one file per topic. The file name is the topic. A new topic needs a new file, a prefix for its rule IDs and a line in `knowledge/README.md`.
- `POL-019` `skills/seo-knowledge/references/` is a generated copy for installed agents. Run `node scripts/build.mjs` after any change to `knowledge/`. The validator fails when the copy is stale.
- `POL-020` Rule IDs are stable. A new rule gets the next free number of its topic. A removed rule keeps its number retired, and a rule that moves to another topic gets a new ID there and its old ID is listed as retired in the changelog.
- `POL-021` Every rule is applied by at least one task skill, which lists its ID under "Rules this skill applies", or the rule is listed in `knowledge/reference-only.md` with a reason. The validator enforces this and reports the coverage.

## Format of entries

- `POL-022` Header fields: `topic`, `title`, `summary` (one line) and `last_reviewed` (`YYYY-MM-DD`).
- `POL-023` Rule line: one bullet that starts with its ID in backticks and ends with exactly one tag, `[<tier>; S<n>, ...]`, with at least one source. Tier A needs at least one `official` source. Tier B needs at least one `official` or `study` source. Tier C and D may cite any kind. When Google's position and the practice evidence diverge, write two rules (the Google rule as A, the practice rule with its own tier) or one dispute entry.
- `POL-024` Sources go into the `## Sources` table at the end of the topic: ID, kind, tiers, date, title, publisher or channel, link. `kind` is `official` (Google documentation, Google blog, Search Liaison, Search Console help, other search engines' official documentation), `study` (a large or reproducible study), `practitioner` (experience reported by practitioners, including videos, talks and posts) or `opinion`. `date` is the publication or last update date, `YYYY-MM-DD` whenever it is known. A video link carries the timestamp of the cited passage (`&t=754s`).
- `POL-025` Disputes go into a section `## Disputes and unsettled questions`, one bullet each: the question, position A with its evidence, position B with its evidence, the verdict (which side is stronger and why, or "no settled truth") and the action. The tag is the tier of the verdict.
- `POL-026` Practice knowledge from videos, talks and posts is written in your own words as rules, never as transcript quotes. It is tier C when several independent practitioners agree or the mechanism matches tier A guidance, tier D when it is one person's experience or opinion. A study only retold in a video is tier C unless the study itself is cited. Several items from one channel count as one source. Lower the weight of claims that sell the speaker's course, tool or service, and say so.
- `POL-027` A Google statement that strong practice evidence contradicts is not marked as settled, and a practice claim that contradicts Google is not marked as a myth by default.
- `POL-028` Grey tactics go into the topic where they apply, under `## Grey tactics (only with human approval)`, each with its risk note. Black tactics are written only in `spam-and-risk`, as recognition knowledge.
- `POL-029` Every rule states one decision or fact an agent can act on. Essays, anecdotes, findings about a single site, prices and product names of tools that are not a source stay out.

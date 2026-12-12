---
name: seo-knowledge
description: Evidence-graded SEO knowledge base with 18 topics, about 1,430 rules with stable IDs, about 1,800 dated sources and a tier from A (Google states it) to D (one person's opinion) on every rule. Use before any SEO decision, recommendation or audit, to look up what Google says, what tests and practitioners show, where the two disagree, and which tactics are grey or black. Other seo-* skills read their topics from here.
license: CC-BY-4.0
metadata:
  last_reviewed: "2026-12-12"
  version: "2.2.0"
---

# SEO knowledge

General, dated SEO knowledge with an evidence tier on every rule. It holds no findings
about a single site. When the data of the site you work on contradicts a rule here, the
site data wins for that site. Say so when it happens.

Read only the topics the decision needs. Each topic file starts with a one-line summary,
then rules, then disputes, then a source table.

## Evidence tiers

Every rule starts with a stable ID such as `CAN-014` and ends with one tag such as
`[C; S4, S9]`: the tier, then the sources in the topic's source table. The ID prefix
names the topic (see the table at the end). Task skills list the rule IDs they apply,
so you can look up the evidence behind every step. The tier says what kind of evidence stands behind a rule, not how
true it is.

- **A**: Google says so in its documentation or an official statement. Write it as
  "Google states". Tier A tells you Google's official position, not what works.
  Google is often vague, rarely says how much a factor weighs, and some of its past
  statements were contradicted later.
- **B**: consistent large studies or reproducible tests. State it with its source, its
  scope and its range. Never turn a study range into a promise for one site.
- **C**: consensus of several independent practitioners. Not proven. Write
  "practitioners recommend" or "commonly observed".
- **D**: a single case, speculation or one person's opinion. Never a reason to act on
  its own. It can suggest what to test.

How to weigh them:

- B and C weigh at least as much as A. When a Google rule and a practice rule on the
  same question diverge, give both positions and decide with the site's data, not by
  the tier letter.
- "No settled truth" means: give both positions, do not pick one as fact, and plan a
  test. A test names the baseline, the change, the pages, the verification window and
  the stop rule. See [measurement-and-experiments](references/measurement-and-experiments.md).
- Never present C or D as fact. A decision that rests on C needs supporting data from
  the site. Work that rests on D alone is a test, not a recommendation.
- Several videos of one channel count as one source. A claim that sells the speaker's
  course, tool or service weighs less.
- When you recommend something, name the topic, the rule ID and the tier, for example
  "titles-and-snippets, TTL-012, tier C". For a disputed question name both, for
  example "A and C, disputed".
- Every topic has a `last_reviewed` date. When it is more than 60 days old, treat its
  A and B rules as possibly outdated in fast-moving areas (AI search, rich results,
  spam policies) and check the cited Google page before you rely on it.

## Risk levels

- **White**: within Google's guidelines and honest to people. The default for every
  recommendation.
- **Grey**: against Google's wishes but without deceiving people. Listed only under
  "Grey tactics (only with human approval)" with a risk note: what it is, when it is
  used, how hard and how often Google acts, and the safer alternative. Never a default.
  Propose it only with that risk note, and carry it out only after a human said yes.
- **Black**: fraud or deception, for example cloaking, hidden text for AI crawlers,
  fake reviews or identities, hacked links, invented data. Kept as recognition
  knowledge in [spam-and-risk](references/spam-and-risk.md) only. Never recommend it,
  never write instructions for it, never carry it out.

## Topics

| Topic | Read it when |
| --- | --- |
| [opportunity-sizing](references/opportunity-sizing.md) | you estimate or rank the expected effect of any task |
| [bottleneck-and-foundations](references/bottleneck-and-foundations.md) | you decide which area holds a site back, run a quarterly foundation check, or plan a project of several linked tasks |
| [strategy-by-site-type](references/strategy-by-site-type.md) | you assign a site type (local service provider, creative freelancer or portfolio, SaaS product or online tool, online shop) and choose the order of moves for it |
| [titles-and-snippets](references/titles-and-snippets.md) | you change a title, meta description or snippet control |
| [content-quality](references/content-quality.md) | you plan, write, update, merge or remove content |
| [search-intent-and-keyword-strategy](references/search-intent-and-keyword-strategy.md) | you pick target queries or plan a new page |
| [internal-linking-and-architecture](references/internal-linking-and-architecture.md) | you add, move or remove links, hubs or navigation |
| [cannibalization](references/cannibalization.md) | two or more of your URLs show for the same query |
| [indexing-and-crawling](references/indexing-and-crawling.md) | you act on a Page indexing status, robots rule, canonical, sitemap, redirect or migration |
| [structured-data-and-entities](references/structured-data-and-entities.md) | you add or change structured data or work on brand entity signals |
| [technical-performance](references/technical-performance.md) | you prioritise Core Web Vitals, rendering or speed work |
| [image-and-video-search](references/image-and-video-search.md) | you work on images, videos, YouTube or Discover, or the site is a photographer, shop, media or video site |
| [links-and-authority](references/links-and-authority.md) | you plan link building, digital PR or a disavow |
| [spam-and-risk](references/spam-and-risk.md) | you vet a link seller, vendor or domain, judge a competitor's sudden gains, audit a site's spam history, or before you propose any grey tactic |
| [ai-search-and-geo](references/ai-search-and-geo.md) | you plan for AI Overviews, AI Mode or citations in ChatGPT, Perplexity, Claude, Gemini or Copilot |
| [local-and-international](references/local-and-international.md) | the site is a local business or serves several countries or languages |
| [measurement-and-experiments](references/measurement-and-experiments.md) | you set a baseline, plan a verification, run a test or judge a result |
| [algorithm-updates-log](references/algorithm-updates-log.md) | traffic moved, or before you judge a before/after window |
| [update-policy](references/update-policy.md) | you need the full rules for tiers, review rhythm and the entry format |

## File format

Each topic file starts with a header between `---` lines: `topic`, `title`, `summary`
and `last_reviewed` (`YYYY-MM-DD`). The body holds the rules. Every rule is one bullet
that starts with its ID and ends with exactly one tag `[<tier>; S<n>, ...]` with at
least one source. The `## Sources` table at the end lists each source with its kind,
the tiers it supports, its date, title, publisher or channel, and link. Video links
carry the timestamp of the cited passage.

Source kinds limit the tier: an `official` source can carry A, a `study` source B,
`practitioner`, `opinion` and `doctrine` sources C or D. `doctrine` marks a written
method decision of the maintainers, used only where no outside evidence can exist (for
example how to treat noise in small numbers or where the safety lines are).

| Prefix | Topic | Prefix | Topic |
| --- | --- | --- | --- |
| AIS | ai-search-and-geo | MED | image-and-video-search |
| ARC | internal-linking-and-architecture | OPP | opportunity-sizing |
| BOT | bottleneck-and-foundations | POL | update-policy |
| CAN | cannibalization | PRF | technical-performance |
| CON | content-quality | SDE | structured-data-and-entities |
| IDX | indexing-and-crawling | SPM | spam-and-risk |
| INT | search-intent-and-keyword-strategy | STR | strategy-by-site-type |
| LNK | links-and-authority | TTL | titles-and-snippets |
| LOC | local-and-international | UPD | algorithm-updates-log |
| MEA | measurement-and-experiments | | |

## Gaps and contradictions

When a decision needs knowledge no topic covers, or the site's data contradicts a rule,
say so in your answer: the topic, the question, and the data you saw. Do not fill the
gap with a confident guess. If you want to improve the knowledge base, open an issue
or a pull request at the project repository (see its CONTRIBUTING file).

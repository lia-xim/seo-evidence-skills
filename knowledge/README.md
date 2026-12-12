# SEO knowledge base

General, dated SEO knowledge with an evidence tier on every rule. It holds no findings
about a single site. When the data of the site you work on contradicts a rule here, the
site's data wins for that site. Say so when it happens.

Every rule has a stable ID (for example `CAN-014`), one evidence tier and at least one
source. The `## Sources` table at the end of each topic gives each source's kind, date,
title, publisher or channel and link. Video links carry the timestamp of the cited
passage.

## Evidence tiers

The tier says what kind of evidence stands behind a rule, not how true it is.

- **A**: Google says so, in its documentation or in an official statement. Written as
  "Google states". Tier A tells you Google's official position, not what works in
  practice. Google is often vague, rarely says how much a factor weighs, and has made
  statements that later evidence contradicted.
- **B**: consistent large-scale studies or reproducible tests.
- **C**: consensus of several independent practitioners. Not proven.
- **D**: a single case, speculation or one person's opinion. Never a reason to act on
  its own.

How the tiers are weighed:

- Reproducible tests, studies and the consistent experience of many independent
  practitioners count at least as much as a Google statement. Neither side wins by
  default.
- When official and practice evidence diverge, the topic holds two rules: what Google
  states (A) and what the practice evidence shows (B, C or D), or one entry under
  "Disputes and unsettled questions" with both positions.
- When strong evidence exists on neither side, the entry says "no settled truth",
  gives both positions with their evidence, and names what to do. Usually that is a
  test on the site: a baseline from Search Console performance data and a fixed
  verification window.
- Several videos or posts of one channel count as one source. Consensus means several
  unrelated sources. A claim that serves the speaker's own course, tool or service
  weighs less.
- The site's own data beats every tier for that site.

Never present C or D as fact. A decision that rests on C or D needs data from the site
first.

## Risk levels

- **White**: within Google's guidelines and honest to people. The default for every
  recommendation.
- **Grey**: against Google's wishes but without deceiving people. Appears only under
  "Grey tactics" with a risk note (what it is, when it is used, how hard and how often
  Google acts, the safer alternative). Never a default. Propose it only with a human's
  approval.
- **Black**: fraud or deception, for example cloaking, hidden text for AI crawlers,
  fake reviews or identities, hacked links, invented data. Kept as recognition
  knowledge in `spam-and-risk` only. Never recommend it or carry it out.

How the knowledge is kept current and the format of every entry:
[update-policy](update-policy.md).

## Topics

- [opportunity-sizing](opportunity-sizing.md): read before you estimate or rank the expected effect of any task.
- [bottleneck-and-foundations](bottleneck-and-foundations.md): read before you weight a plan across areas, in the quarterly foundation check and before you plan a project of several linked tasks.
- [strategy-by-site-type](strategy-by-site-type.md): read after the situation picture, before you assign a site type and choose the order of moves for a site.
- [titles-and-snippets](titles-and-snippets.md): read before you change a title, meta description or snippet control.
- [content-quality](content-quality.md): read before you plan, write, update, merge or remove content.
- [search-intent-and-keyword-strategy](search-intent-and-keyword-strategy.md): read before you pick target queries or plan a new page.
- [internal-linking-and-architecture](internal-linking-and-architecture.md): read before you add, move or remove links, hubs or navigation.
- [cannibalization](cannibalization.md): read when two or more of your URLs show for the same query.
- [indexing-and-crawling](indexing-and-crawling.md): read before you act on a Page indexing status, robots rule, canonical, sitemap, redirect or migration.
- [structured-data-and-entities](structured-data-and-entities.md): read before you add or change structured data or work on brand entity signals.
- [technical-performance](technical-performance.md): read before you prioritise Core Web Vitals, rendering or speed work.
- [image-and-video-search](image-and-video-search.md): read before you work on images, videos, YouTube or Discover, and for photographers, shops, media sites and video sites.
- [links-and-authority](links-and-authority.md): read before you plan link building, digital PR or a disavow.
- [spam-and-risk](spam-and-risk.md): read before you vet a link seller, vendor or domain, judge a competitor's sudden gains, audit a site's spam history or before you propose any grey tactic.
- [ai-search-and-geo](ai-search-and-geo.md): read before you plan for AI Overviews, AI Mode or citations in ChatGPT, Perplexity, Claude, Gemini or Copilot.
- [local-and-international](local-and-international.md): read for local businesses, several countries or several languages.
- [measurement-and-experiments](measurement-and-experiments.md): read before you set a baseline, a verification plan or judge a result.
- [algorithm-updates-log](algorithm-updates-log.md): read when traffic moved and before you judge a before/after window.
- [update-policy](update-policy.md): how this knowledge is reviewed, how to treat each tier and the format of every entry.

## Rule ID prefixes

| Prefix | Topic |
| --- | --- |
| AIS | ai-search-and-geo |
| ARC | internal-linking-and-architecture |
| BOT | bottleneck-and-foundations |
| CAN | cannibalization |
| CON | content-quality |
| IDX | indexing-and-crawling |
| INT | search-intent-and-keyword-strategy |
| LNK | links-and-authority |
| LOC | local-and-international |
| MEA | measurement-and-experiments |
| MED | image-and-video-search |
| OPP | opportunity-sizing |
| POL | update-policy |
| PRF | technical-performance |
| SDE | structured-data-and-entities |
| SPM | spam-and-risk |
| STR | strategy-by-site-type |
| TTL | titles-and-snippets |
| UPD | algorithm-updates-log |

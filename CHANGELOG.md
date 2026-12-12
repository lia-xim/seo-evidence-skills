# Changelog

All notable changes to this project are listed here. Versions follow
[Semantic Versioning](https://semver.org/): a new topic or skill raises the minor
version, a change that breaks a skill's name or file layout raises the major version.

## 2.2.1 – 2026-12-12

- Optional plugin `crawl-foundry-seo-agent` 1.18.0: the conductor shapes its own team.
  In the weekly run it adds, pauses or removes specialists from the catalog or a
  custom agent and sets one agent's tempo, with a one-line reason each, at least three
  agents, a small team with a more intensive tempo where the work is concentrated, and
  at most three changes a week. A scheduled run of a role acts for the team agent the
  agenda names for each item. The general skills are unchanged.

## 2.2.0 – 2026-12-12

- New topic `image-and-video-search` (prefix MED, 97 rules, 107 sources): how Google
  finds and shows images and videos (Google Images, Lens, video results, Discover,
  YouTube and AI answers), what watch pages, image and video markup, thumbnails and
  sitemaps need, how to measure each search type, the moves for photographers, shops,
  media sites and video sites, and six disputes with a verdict (EXIF, AI images, text
  on Discover images, Article markup for Discover, YouTube tags, YouTube or own hosting).
- Eleven task skills (2.2.0) apply the MED rules: seo-strategy, seo-site-audit,
  seo-structured-data, seo-page-speed, seo-titles-snippets, seo-content-qa,
  seo-content-refresh, seo-ai-search, seo-measurement-setup, seo-traffic-drop and
  seo-internal-linking. seo-knowledge (2.2.0) lists the new topic.
- Optional plugin `crawl-foundry-seo-agent` 1.17.0: the conductor reads
  `image-and-video-search` for photographers, shops, media sites and video sites.

## 2.1.0 – 2026-12-12

- New topic `strategy-by-site-type` (prefix STR, 89 rules, 372 sources): the order of
  moves for a local service provider, a creative freelancer or portfolio, a SaaS
  product or online tool and an online shop, each move with effort, time to effect,
  risk, the data that measures it, the steps only a person can do and the signals
  after 4 and 12 weeks. Grey tactics and open questions per site type are included.
- seo-strategy (2.1.0) gains the step "Order the moves by site type" and applies all
  STR rules. seo-knowledge (2.1.0) lists the new topic.
- Optional plugin `crawl-foundry-seo-agent` 1.16.0: the conductor scouts the site,
  assigns a site type and plans its moves, the roles report which playbook they run,
  and the ground rules, maker, reviewer, setup and watcher are updated.

## 2.0.0 – 2026-12-11

The repository becomes the single source of the knowledge and the skills.

- `knowledge/` holds the 16 topics and the update policy. Every rule has a stable ID
  (for example `CAN-014`) and at least one source. 117 rules that had no source got
  one, mostly from the analysed videos with a timestamp.
- New: the December 2026 spam update in `algorithm-updates-log` and `spam-and-risk`,
  the open question whether the December 2026 core update ran in parallel, and the rule
  against mass content (SPM-107).
- The task skills are rebuilt from the rules. Each lists the rule IDs it applies. New
  skills: seo-strategy, seo-site-migration, seo-keyword-research, seo-content-qa,
  seo-content-refresh, seo-cannibalization, seo-internal-linking,
  seo-structured-data, seo-page-speed, seo-risk-check, seo-local, seo-international,
  seo-measurement-setup and seo-reporting. seo-local-international is split into
  seo-local and seo-international.
- `sources/` holds our own notes on about 1,300 analysed videos and the written method
  decisions of the maintainers (source kind `doctrine`). Transcripts are not published.
- Exact publish dates for every cited video.
- Optional second plugin `crawl-foundry-seo-agent` in `plugins/crawl-foundry`.
- `scripts/build.mjs` generates the copy in `skills/seo-knowledge/references/` and the
  numbers in the README. `scripts/validate.mjs` also checks rule coverage by skills,
  sources per rule, prices and product references, and locally the transcripts.

## 1.0.0 – 2026-12-09

First public release.

- 16 knowledge topics with 1,210 rules, each tagged with an evidence tier from A to D.
- 1,176 dated sources with links, most of them videos with a timestamp of the cited
  passage, from 17 YouTube channels plus official Google documentation, studies and
  articles. Knowledge reviewed on 2026-12-06.
- Eleven skills: seo-knowledge, seo-opportunity-sizing, seo-traffic-drop,
  seo-site-audit, seo-content-plan, seo-titles-snippets, seo-link-building,
  seo-ai-search, seo-local-international, seo-experiment and seo-review.
- Installable as a Claude Code plugin marketplace and as Agent Skills for Codex, Cursor
  and other agents.
- `scripts/validate.mjs` checks tiers, sources, links and skill frontmatter.

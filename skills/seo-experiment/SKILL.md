---
name: seo-experiment
description: Designs SEO tests and before/after measurements, sets the baseline, the noise range and the verification window by change type, checks the window for core updates, Search Console reporting errors and other confounders, and gives an honest verdict of win, loss or inconclusive. Covers split tests on page groups, controlled before/after on small sites, title, content, internal link, link, technical, local, structured data and AI visibility tests. Use when someone wants to test an SEO change, measure whether a fix worked, run an SEO split test, set a verification window, check a tier C or D claim on a real site, track AI visibility over time, or asks "did this change work", "how long until we see results" or "is this result real".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# SEO experiments and verification

An SEO experiment answers one question: did this change move this metric on this site by
more than the usual noise, with nothing else to explain it? The common mistake is to call
a move a win when it sits inside the noise, when a core update ran in the same window, or
when the baseline came from Search Console data that Google later called inaccurate.

## Knowledge

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md`
through their prefix (see the prefix table in the seo-knowledge skill). If that skill is
not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills
repository.

- `measurement-and-experiments` (MEA): always. Baselines, noise, windows, confounders,
  verdicts, AI sampling.
- `algorithm-updates-log` (UPD): for every window you compare, before you name a cause.
- `opportunity-sizing` (OPP): before you decide whether a change is worth its own test.
- `titles-and-snippets` (TTL): for title, description and snippet tests.
- `content-quality` (CON): for content updates, AI-assisted content, pruning and refreshes.
- `internal-linking-and-architecture` (ARC): for link, navigation, breadcrumb and variant
  URL tests.
- `indexing-and-crawling` (IDX) and `cannibalization` (CAN): for index, canonical and
  merge fixes.
- `links-and-authority` (LNK): for link batches and press releases.
- `local-and-international` (LOC): for Business Profile changes.
- `structured-data-and-entities` (SDE), `technical-performance` (PRF) and
  `ai-search-and-geo` (AIS): for markup, rendering, Core Web Vitals and AI visibility.
- `search-intent-and-keyword-strategy` (INT) and `bottleneck-and-foundations` (BOT): for
  new pages, page splits, format bets and migrations.

## Data you need

- Search Console performance data: daily clicks, page-level and unfiltered, for the
  treated pages and comparable unchanged pages. At least 8 to 12 stable weeks before the
  change, plus the same window one year earlier when seasonality matters.
- Search Console Page indexing report and URL Inspection for index and canonical tests.
- Core Web Vitals field data for speed tests.
- Analytics with key events for conversion tests and referral visits.
- Rank tracking for every query a page ranks for, not only the main one. Grid rank
  tracking for local tests.
- AI visibility tracking with repeated runs per prompt and engine.
- The Search Status Dashboard and Google's data anomalies page for both windows.
- The site's change log with dates: content, templates, internal and external links,
  releases, tracking changes, outages.
- The live SERP for the tested queries, to see new AI Overviews, ads or features.

When data is missing, say which data and what it blocks. No baseline means no verdict,
only a description of what happened. No change log means a result cannot be attributed to
the change. Pages with too little traffic get grouped (step 4), not judged alone. Do not
fill a gap with an estimate.

## Method

1. **Decide whether the change deserves a test.**
   - An estimated gain below the noise of the page does not justify its own verification.
     Bundle it with related pages or skip it (OPP-054).
   - Practitioners observe that only about 10 to 20% of SEO tests win in large
     split-testing programmes. Use about 0.2 to 0.3 as the default probability for
     unproven on-page changes unless the site has its own test history (OPP-040, MEA-024).
   - Before acting on a tier C or D claim, or on a Google statement that practice
     contradicts, turn it into a test with the steps below (MEA-047). Never cite a tier D
     tactic as the reason for a task (AIS-040).
   - Test risky or experimental tactics on owned test sites first, never first on a
     client site (MEA-082).
   - Keep experimental or programmatic sections in their own folder, or launch them in one
     market first, and report them separately (INT-061).

2. **Write the hypothesis.** One changed variable, one page-level metric, an expected
   direction (MEA-047, MEA-026). Record the old state in the task: the old title text
   (TTL-046), both URLs with their clicks per query before a merge (CAN-036), the grid
   baseline before a profile change (LOC-076), the link source you change (ARC-017).

3. **Pick the design.**
   - SEO split test: divide similar pages, not users, into control and variant groups,
     change only the variant group and compare against a forecast built from the control.
     Practitioners use it because it removes seasonality and most algorithm noise (MEA-023). Practitioners name about
     1,000 organic sessions a day to the tested section across hundreds of same-template
     pages, assignment stratified on historic traffic (MEA-024).
   - Controlled before/after: for sites that cannot run split tests. Compare treated
     pages against a control group of similar unchanged pages, or against the same window
     a year earlier. A control beats a plain before/after (MEA-014, MEA-024).
   - Matched groups: same template, similar clicks and positions, picked from Search
     Console performance data (MEA-047, MEA-026).
   - User A/B tests (half the visitors see a variant at the same URL) measure conversion,
     not rankings (MEA-029). Load the testing tag only on the pages that need it and never
     synchronously in the head. One agency saw a global testing tag distort the conversion
     test it served (PRF-026).
   - Google states testing is allowed without cloaking, with `rel="canonical"` on variant
     URLs, 302 rather than 301 for test redirects, and an end date (MEA-028).
   - Change one variable at a time (MEA-026, TTL-046, LOC-076). Change templates per page
     type, not page by page (TTL-028).

4. **Pick the primary metric.**
   - Clicks, from unfiltered or page-level data. Query filters drop anonymised queries
     (MEA-002). Measure per page, not per tracked keyword, because rank trackers see only
     a subset of a page's queries (INT-047).
   - Pages with fewer than about 100 clicks per week rarely give a readable page-level
     result. Measure them as a group of similar pages with the same change (MEA-021).
   - Titles and snippets: CTR at a comparable position first, then position (MEA-085,
     TTL-046). Baseline every ranking query in rank tracking before you shorten a title
     (TTL-008).
   - Structured data: CTR per page where a rich result shows, never rankings (SDE-007,
     SDE-046).
   - Index fixes: index status and impressions, not clicks alone (IDX-064, MEA-011).
   - New pages: impressions and query count per query in the first weeks, then clicks
     once the page beats the noise range (MEA-088).
   - Core Web Vitals: the field metric you expect to improve (field LCP, INP or CLS), not
     rankings (PRF-028).
   - Links: rankings and referral visits over a defined window, never a third-party score.
     One practitioner reports that link metrics lag behind rankings (LNK-015, D, LNK-072).
   - AI visibility: presence rates per engine and prompt cluster, with brand mention,
     linked citation and correct attribution counted separately (AIS-036, MEA-062).

5. **Take the baseline.**
   - Every change gets a baseline before it goes live: metric, page or page group, window,
     and the same window a year earlier when seasonality matters (MEA-001).
   - Google states Search Console data runs about two to three days behind and is kept
     for 16 months. A baseline that ends today is incomplete (MEA-005).
   - Compare the same weekdays and the same window length (MEA-013).
   - Estimate the noise: the standard deviation of weekly clicks for the page or group
     over the previous 8 to 12 stable weeks. A change inside about two standard deviations
     is not distinguishable from noise (MEA-020, MEA-047).
   - Google states a logging error made impressions inaccurate from 2025-05-13 to
     2026-04-27, and corrected data may show fewer. Never use impressions, CTR or average
     position from that period against a later window. Clicks were not affected (MEA-003,
     OPP-031, UPD-030).
   - Google removed the 100-results parameter around 2025-09-10. Practitioners saw
     impressions beyond position 20 fall and average position improve without a ranking
     change. Never compare impressions, average position or tracker history across that
     date. Use clicks (MEA-035, C).
   - For a merge, the baseline is the combined clicks of both URLs (CAN-036).

6. **Set the verification window by change type** before the change goes live. A first
   read inside the window is a check, not a verdict.

   | Change | Window | Rules |
   | --- | --- | --- |
   | Title or description | From the day Google shows the new text, at least 4 weeks for CTR, then position over the next 4 to 8 weeks | MEA-007, TTL-046, TTL-061, MEA-085 |
   | Content update of an existing page | 4 to 8 weeks after recrawl | MEA-008, CON-034, CON-097 |
   | Term-frequency change on one page | 4 weeks | CON-095 |
   | New page | Judge after 3 to 6 months, longer in competitive SERPs. First read after about 6 to 8 weeks, when new content usually settles | MEA-009, BOT-039 |
   | Contrarian format ("format bet") | Search Console check after 8 to 12 weeks, with a stop rule | INT-083 |
   | Internal links | 4 to 8 weeks. One link source changed: first read after 2 to 4 weeks | MEA-010, ARC-017 |
   | Home page links, anchor wording | 4 to 6 weeks | ARC-060, ARC-061 |
   | External links | Months. Check rankings after each small batch | MEA-010, LNK-006 |
   | Press release on one landing page | 4 to 8 weeks | LNK-088 |
   | Indexing, canonical, redirect fix | Index status first, then impressions, over 2 to 8 weeks by crawl frequency | MEA-011, IDX-064 |
   | Canonical or duplicate fix | At least 2 weeks, then inspect again | IDX-043, CAN-034 |
   | "Discovered" or "Crawled, not indexed" sample | 4 to 6 weeks | IDX-078 |
   | Merge of two pages | 4 to 8 weeks, expect fluctuation for 2 to 8 weeks | CAN-035, CAN-036 |
   | Core Web Vitals | At least 28 days after release | MEA-012, PRF-028 |
   | Collapsed content blocks | 4 weeks against control | PRF-040 |
   | Redesign without URL changes | Days to about 2 weeks | BOT-040 |
   | URL and structure change | Weeks to 3 to 6 months | BOT-040 |
   | Domain move | Longest of all, judged against a floor agreed before launch | BOT-040 |
   | Site-wide quality work | Next named core update plus one week. Google states some changes show within days, site-wide signals can take months | UPD-084, MEA-006, CON-034 |
   | AI-assisted content batch | At least 6 months per batch | CON-093 |
   | Pruning after a site-wide drop | Open timeline, no promised date | CON-063 |
   | Business Profile field | 2 to 4 weeks. Revert a primary category change within 2 weeks if coverage drops | LOC-076, LOC-013 |
   | Restructured passages for AI | 4 to 8 weeks | AIS-082 |
   | Markup for AI visibility | 6 to 8 weeks | SDE-051 |
   | Split test on a large site | About 3 weeks | MEA-024 |

   Judge new, recently changed and rarely shown pages on the longer end of their window,
   since they have little interaction history (TTL-063).

7. **Log the change.** Keep a dated log of every content, template, technical and link
   change per URL with the reason and the starting position, and review each entry after
   about three months (MEA-057). Log the date Google first shows a new title (TTL-061),
   the date of a deletion (CON-063) and the start date of a new feature such as a
   preferred-source button (AIS-080).

8. **Check the window for confounders** before you read the result.
   - Algorithm updates: core, spam and Discover updates overlapping either window. Check
     the Search Status Dashboard. If one overlapped, the result is confounded. Say so
     (MEA-017, MEA-030). Google states it also makes smaller, unannounced core updates
     between named ones (UPD-002).
   - Use the dashboard start and end of the specific update, never an average duration
     (UPD-085). Google advises waiting at least one full week after an update has
     finished, then comparing with the week before it started (UPD-003, MEA-015).
     Practitioners recommend before and after windows of at least three weeks, since
     core updates since 2024 took about 6 to 24 days and one about 45 (UPD-062).
   - Whether the December 2026 core update rolls out after the spam update or alongside it
     is not settled. Treat any window that starts on or after 2026-12-08 as possibly confounded by both
     the December 2026 spam update and the announced December 2026 core update until the
     dashboard shows the core update's start and end. Check losses in that window against
     the spam policies before content quality (UPD-088).
   - Search Console logging errors and reporting changes: check the data anomalies page
     for both windows (MEA-004, MEA-031).
   - Seasonality, holidays, news, campaigns, TV, social bursts, price changes (MEA-032).
   - Site changes outside the task: releases, migrations, template and tracking changes,
     outages, robots or noindex accidents (MEA-033). Check that no test page got linked or
     changed by accident (MEA-026).
   - SERP changes: a new AI Overview, ads or features can cut CTR without a ranking loss
     (MEA-034).
   - Bot clicks: before you report a click increase, segment it by query, page, device,
     country and position. If it matches the bot pattern, report with and without the
     suspicious segment, say which one you trust, and use the mobile trend as a sanity
     check (MEA-059).
   - AI model version changes: annotate them like core updates (MEA-063).

9. **Segment before you conclude.** Google states totals hide opposite moves. Split by
   branded and non-branded, device, country, search type and page group (MEA-016).

10. **Judge the result** (see Decision rules) and report the effect size with the noise
    range, for example "plus 18% clicks, noise range plus or minus 9%" (MEA-022).

11. **Roll out carefully.**
    - One verified result is evidence for this site, not a general rule. Repeat it on a
      second page group before applying it everywhere (MEA-046, MEA-047).
    - A winning test can still fail at full rollout. Monitor after rollout, with a
      holdout group where possible. One large retailer keeps 10% (MEA-025).
    - Title results often do not transfer across sites and markets. Test per market and
      per template (TTL-034). Content changes on listing templates are tested per
      template too (CON-042).
    - Hold structural changes (migrations, mass pruning, redesigns, reversals of suspected
      tactics) during a core update rollout and during a multi-week spam update. Routine
      publishing can continue (MEA-083).

### Test designs the rules prescribe

Use these when the hypothesis matches. Each one still follows steps 2 to 11.

- **Title shortening:** a test, not a cleanup. One agency cut a 275-character title to 41
  characters, lost a top keyword and regained it after restoring the title (TTL-008, D).
  Test what you remove, not length. Practitioners report that dropping generic action
  words won about 11% and 24% in split tests, while removing synonym keywords lost about
  27% (TTL-036, C).
- **Long titles:** keep the visible part clean, add variants of one concept after it,
  record query count, clicks and CTR per page, change one page group and compare after
  4 weeks against unchanged pages of the same type (TTL-066).
- **Missing top queries in the title:** append them on pages with many impressions and
  few clicks. One agency reports about 20% more clicks without a stated test design, so
  treat it as a hypothesis (TTL-009, D).
- **Prices in titles:** in two split tests static prices lost about 15% and 7% of organic
  traffic on one ecommerce and one rental site, and live prices gained about 10% on the
  rental site. Use only live, accurate prices and test on a page group against control
  pages first (TTL-016, B).
- **Capitals and trust words:** split tests on ecommerce category and travel titles
  measured about 8.5% more organic sessions and about 14% more mobile traffic with no
  desktop effect. Results swing either way. Test on a matched page group with CTR at
  comparable positions (TTL-031, B). Propose capitals or a true trust word only as a
  page-group test, no emojis by default, never a claim the business cannot prove
  (TTL-068, B).
- **Template-level snippet rewrites:** practitioners call this the best-tested snippet
  win. One site raised clicks about 11% over six weeks against a matched control group
  (TTL-028, C).
- **Listing and category copy:** do not strip it without a test. One split test lost
  significant traffic after removing boilerplate, and a 3,000-URL test with a weak setup
  saw long category text gain about 18% clicks (CON-042, C).
- **AI-drafted copy:** only on pages a human edits and fact-checks, rolled out in batches
  with a baseline. The single split test behind it was short (CON-048, D).
- **Term frequency:** when a page stalls at positions 4 to 15 with full coverage, change
  only the terms, baseline in rank tracking, verify after 4 weeks (CON-095).
- **Refreshes:** refresh on triggers (declining clicks, competitor sections added, facts
  or prices changed, the result set turned over), set the date only after a real update
  and verify over 4 to 8 weeks (CON-097).
- **Pruning after a drop:** keep pages that bring leads, log the deletion date, promise
  neither recovery nor a date (CON-063, D).
- **Internal links:** change one link source at a time and compare positions and clicks
  after 2 to 4 weeks (ARC-017, D). Never remove navigation or many links in one change
  without a measurement plan, and check that each removed link had no job (ARC-048).
  Placing key links first and choosing targets by topic are hypotheses to test on a few
  URLs before scaling (ARC-055, D). Link rotation is untested, so try it on a few pages
  with a measurement plan only (ARC-053, D).
- **Breadcrumbs:** change the visible trail and its BreadcrumbList markup in the same
  release and test removals on commercial templates against control pages. One split test
  lost about 5.5% after removing the self-linking last item (ARC-057, C).
- **Variant URLs:** consider them only for searches the main title does not cover, and
  test on a product group with a control group. One retailer's split test saw about 15 to
  16% more traffic (ARC-043, C).
- **Page splits:** test a split on one variant first and measure both URLs (INT-025).
- **Stuck URLs:** baseline affected URLs per template in Page indexing, check Crawl Stats
  first, then add links from indexed pages with clicks to a sample of 20 URLs with 20 as
  control, over 4 to 6 weeks (IDX-078).
- **Paid search as a data source:** a small paid budget on new pages can give real volume
  and headline CTR data for titles and H1s. It is not a ranking factor (IDX-070, D).
- **Links:** plan link work in small batches and check rankings after each one (LNK-006,
  D). Value nofollow links by expected referral traffic and test only with a single change
  and a ranking baseline (LNK-072, D). Press releases only for real news, with brand or
  URL anchors and nofollow where the wire allows it, tested on one landing page (LNK-088,
  D).
- **Local profile:** change one profile and one field at a time against a grid baseline,
  compare after 2 to 4 weeks, revert the primary category within two weeks if coverage
  drops (LOC-076, LOC-013).
- **Rendering window:** put a unique token into a delayed element on one test URL, check
  it after indexing with URL Inspection (crawled page) and a quoted-phrase search
  (PRF-039).
- **Collapsed content:** search a quoted sentence from the block on two indexed URLs,
  keep the main answer visible, and test collapsing secondary blocks on a page group with
  a control group over 4 weeks (PRF-040).
- **Structured data:** add only types the gallery lists, for content on the page, and
  record which rich result you expect and how you will check it (SDE-046).

### AI visibility tests

- LLM answers vary between runs, users and days, and API answers can differ from the
  chat interface. A single prompt result or a one-day snapshot proves nothing (AIS-035).
- Track a fixed set of prompts over time and count brand mention, linked citation and
  correct attribution separately (AIS-036). Prompt-tracking results need repeated runs
  before they count as a trend (AIS-040).
- With n runs and presence rate p, the 95% range is roughly p plus or minus
  2 × √(p(1−p)/n). At 20 runs and 50% that is about 22 points either way. Practitioners
  see rates settle only around 30 runs (MEA-062). Fewer than about 20 runs per prompt
  cluster rarely give a readable result (MEA-021).
- Use reworded prompt sets for the level and fixed repeated prompts for change, keep the
  method stable between periods, and buy extra runs only when a decision depends on it
  (MEA-063, MEA-087).
- Markup test for AI visibility: at least 20 runs per prompt, markup on half of comparable
  pages or locations, compare after six to eight weeks (SDE-051).
- Passage restructuring: restructure only pages that also need it for readers, change
  nothing else on them, and compare per-engine AI visibility for a fixed prompt set and
  the page's clicks over four to eight weeks against unchanged pages of the same type
  (AIS-082).
- Preferred-source button: one practitioner presents it as a global ranking signal that
  also feeds Discover. Google describes the effect only for users who chose the site, in
  Top Stories, AI Overviews and AI Mode. Do not sell it as a ranking factor or a Discover
  lever. Log the start date and compare Top Stories, Discover and generative AI
  impressions before and after, without promising an effect (AIS-080, D).

### Reading published evidence

- Rank evidence as controlled test over study over anecdote (MEA-026).
- Read correlation studies against their sample size. A correlation of about 0.2 is
  significant only with about 100 data points, with 10 points it needs about 0.63. Treat
  vendor ranking-factor or AI-citation correlations as hypotheses for a site test
  (MEA-027).
- Published tests age quickly. Discount case studies that bundle several changes or
  compare only before and after without a control group (MEA-082).

## Decision rules

- **Win:** the primary metric moved beyond the noise range in the expected direction,
  with no confounder that explains it (MEA-043). In a split test, practitioners call a
  winner only when the whole confidence interval of the uplift is above zero (MEA-024).
- **Inconclusive:** inside the noise, or a confounder overlaps. Say inconclusive, never
  round it up to a win (MEA-044, MEA-017).
- **Loss:** beyond the noise in the wrong direction. Record it as a lesson and consider
  rolling back (MEA-045).
- **Rankings:** practitioners expect about 3 positions of drift either way as noise on
  matched pages (MEA-026).
- **AI presence:** a change is real only when the ranges of the two periods do not overlap
  (MEA-062).
- **Small sites:** during an update rollout, daily swings on a few dozen clicks a day are
  noise. Judge only after the rollout has finished, against a longer baseline (MEA-083).
- **Do clicks and CTR feed ranking? (MEA-085, B):** the click side is stronger on the
  existence of click-based ranking systems (sworn testimony, the 2024 leak). Google
  remains right that a single page's raw CTR is not shown to be a direct lever. Do title
  work for its own value, measure CTR at stable position over four weeks, then position
  over the next four to eight weeks, and report position effects as tier C even when
  observed.
- **Are impressions a leading indicator? (MEA-088, C):** one practitioner reads rising
  impressions as the first sign of new content working. Others show scraper and bot noise
  and the 2025 to 2026 logging error. Use impressions per query as an early signal for
  new pages from 2026-04-28 onward only, never as a success metric, and switch to clicks
  once the page beats the noise range.
- **Do fixes show only at core updates? (UPD-084, C):** a semantic SEO consultant and
  several practitioners see big moves only at core updates. Google says sites need not
  wait and some changes show within days. Close to agreement: verify page-level fixes
  (titles, internal links, intent fit) after 2 to 4 weeks and site-wide quality work at
  the next named core update plus one week, with a dated fix log.
- **How to sample AI visibility (MEA-087, C):** one camp runs many reworded prompts once,
  the other runs fixed prompts 5 to 20 times a day. No settled truth because they answer
  different questions. Clean-session tracking shows a floor, not what a given user sees.
- **Chunking for AI citations (AIS-082, C):** Google says there is no need to break
  content into small pieces. Practitioners cite retrieval mechanics and correlational
  analyses, with no controlled test. No settled truth. Test only on pages that need it
  for readers.
- **Structured data and AI (SDE-051, C):** for Google's AI features the no-effect side is
  stronger. For ChatGPT and Bing no settled truth. Implement markup for rich results and
  entity clarity, never as an AI promise.
- **AI and scaled content (CON-093, C):** Google states it judges helpfulness, not
  production method, and that scaled abuse covers low-value pages however produced.
  Some practitioners argue Google detects AI text, based on anecdotes and detector
  scores. Several others report unedited AI at scale rising for about three months and
  then collapsing. Judge by added value and human review, never by detector scores. A
  scaled AI programme is a grey tactic. Risk note: Google's scaled abuse policy applies
  however the pages are made, and the reported collapse follows velocity and scale
  without added value. Safer alternative: human-edited AI drafts rolled out in batches
  (CON-048). Propose it only with this note and a human's approval, with a baseline per
  folder and judgment per batch over at least six months.
- **Keyword density (CON-095, C):** no settled truth on density targets. Both sides agree
  the query must appear in key places. A term-frequency change is a legitimate single-page
  test, never a density target above readable ranking pages.
- **Refresh dates (CON-097, C):** no settled truth on a date alone, and a false update date
  is black. Never change a date without a real update.
- **Stuck indexing (IDX-078, C):** no settled single cause between server load and quality.
  Run the 20-against-20 link sample and improve or merge the pattern if links do not help.
- **Home page links (ARC-060, D):** no settled truth. Reduce home page links to priority
  pages for one section, keep hub links for the rest, compare clicks of priority pages and
  indexing of new pages over 4 to 6 weeks.
- **Anchor wording (ARC-061, C):** no settled truth. Never switch a whole site. Test one
  consistent descriptive anchor on a page group against a control group over 4 to 6 weeks.
- **Press releases (LNK-088, D):** Google's link spam policy settles optimised anchors.
  Indirect value of real news releases is open. Test on one landing page.
- **Long titles (TTL-066, C):** no settled truth. Long titles can add ranking breadth, a
  cluttered visible part can cost clicks. Test on one page group against control.
- **SERP format bets (INT-083, C):** match the dominant format by default. A contrarian
  format is a labelled upside bet with small effort and a stop rule.
- **Renderer wait (PRF-039, C):** no settled truth on the window. Until tested on the site,
  keep critical content in the initial HTML.
- **Collapsed content (PRF-040, C):** Google is stronger on indexing, controlled tests
  disagree on weight by page type. Test per page type.
- **Core Web Vitals (PRF-028, C):** do not promise ranking gains. Verify the named field
  metric after 28 days.
- **Migrations (BOT-040, UPD-062, C):** judge only after the windows in step 6, against a
  benchmark with a floor agreed before launch. Practitioners advise against migrations or
  large launches late in the year, when several core updates landed.
- **Head terms on a new domain (BOT-039, C):** never promise results within a year.

## Output

For a test plan, hand back:

1. Hypothesis: the one variable, the metric, the expected direction, the topic and rule ID
   with its tier.
2. Design: split test, controlled before/after or user A/B test, with the treated and
   control pages listed.
3. Baseline: window dates, source, weekly mean and noise range, year-earlier window if
   seasonal, and any reporting break the window avoids.
4. Verification window with its start condition (for example "from the day Google shows
   the new title"), the date of the first read and the date of the verdict.
5. Stop and rollback rule.

For a verdict, hand back:

1. Win, loss or inconclusive, in the first line.
2. Effect size with the noise range, treated against control.
3. Data seen: source, windows, segments checked.
4. Confounders checked (updates with dashboard dates, data anomalies, change log, SERP
   changes, bot segments) and which ones overlap.
5. What it means: evidence for this site only, and the next page group to repeat it on.

Every recommendation carries topic, rule ID, tier, the data seen and the verification
window.

## Rules this skill applies

- AIS: AIS-035, AIS-036, AIS-040, AIS-080, AIS-082
- ARC: ARC-017, ARC-043, ARC-048, ARC-053, ARC-055, ARC-057, ARC-060, ARC-061
- BOT: BOT-039, BOT-040
- CAN: CAN-034, CAN-035, CAN-036
- CON: CON-034, CON-042, CON-048, CON-063, CON-093, CON-095, CON-097
- IDX: IDX-043, IDX-064, IDX-070, IDX-078
- INT: INT-025, INT-047, INT-061, INT-083
- LNK: LNK-006, LNK-015, LNK-072, LNK-088
- LOC: LOC-013, LOC-076
- MEA: MEA-001, MEA-002, MEA-003, MEA-004, MEA-005, MEA-006, MEA-007, MEA-008, MEA-009, MEA-010, MEA-011, MEA-012, MEA-013, MEA-014, MEA-015, MEA-016, MEA-017, MEA-020, MEA-021, MEA-022, MEA-023, MEA-024, MEA-025, MEA-026, MEA-027, MEA-028, MEA-029, MEA-030, MEA-031, MEA-032, MEA-033, MEA-034, MEA-035, MEA-043, MEA-044, MEA-045, MEA-046, MEA-047, MEA-057, MEA-059, MEA-062, MEA-063, MEA-082, MEA-083, MEA-085, MEA-087, MEA-088
- OPP: OPP-031, OPP-040, OPP-054
- PRF: PRF-026, PRF-028, PRF-039, PRF-040
- SDE: SDE-007, SDE-046, SDE-051
- TTL: TTL-008, TTL-009, TTL-016, TTL-028, TTL-031, TTL-034, TTL-036, TTL-046, TTL-061, TTL-063, TTL-066, TTL-068
- UPD: UPD-002, UPD-003, UPD-030, UPD-062, UPD-084, UPD-085, UPD-088

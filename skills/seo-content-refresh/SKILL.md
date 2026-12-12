---
name: seo-content-refresh
description: Decides page by page whether existing content should be refreshed, merged, noindexed, removed or left alone, then carries out the change without losing links, long-tail queries or trust. Covers content decay, refresh triggers, gap analysis against the current results, honest update dates and year stamps, seasonal and event pages, merges and redirects, 404 and 410 removals, pruning after a sitewide drop and cleanup of scaled or AI-written sections. Use for a content audit, a refresh plan, "which old posts should we update", "should we merge these two articles", "can we delete these pages", "our blog traffic is decaying", "prune thin content", "update the year in our best-of list", seasonal sale pages, or removed products and posts.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Refresh, merge, prune or remove existing content

This job decides what happens to pages that already exist: a real update, a merge into a stronger page, noindex, removal, or nothing. The common mistake is to act on age or traffic alone. Teams bump dates on unchanged pages, delete low-traffic pages that still hold links or customers, merge pages that each own a long tail, and redirect everything dead to the home page.

## Knowledge

Read `image-and-video-search` before you add or change images or videos on a page, or plan a YouTube version of it.

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `content-quality` (CON): always. Refresh triggers, gap analysis, dates, pruning, scaled AI content.
- `cannibalization` (CAN): before any merge of two of your own URLs.
- `indexing-and-crawling` (IDX): before you noindex, redirect or remove a URL, or act on a Page indexing status.
- `internal-linking-and-architecture` (ARC): after every merge or removal, and for orphan pages.
- `titles-and-snippets` (TTL): before you change a year in a title, an update date or a seasonal page.
- `search-intent-and-keyword-strategy` (INT): when you mine a page's queries or handle seasonal sale URLs.
- `opportunity-sizing` (OPP): when you build the candidate list and plan around seasonal peaks.
- `measurement-and-experiments` (MEA): before you set the baseline and the verification window.
- `algorithm-updates-log` (UPD): when traffic moved around an update and before you prune after it.
- `spam-and-risk` (SPM): when the site has large page batches, AI-written sections or affiliate templates, and before any grey tactic.
- `ai-search-and-geo` (AIS): when the page is cited by AI answers or competes in product comparisons.
- `links-and-authority` (LNK): when a merged or removed URL has backlinks, or the page is a linkable asset.
- `local-and-international` (LOC): for location and suburb pages.
- `bottleneck-and-foundations` (BOT): when you weigh refresh work against new content.

## Data you need

- Search Console performance data: page-level clicks and impressions, the queries per page, the same weeks one year earlier, and 12 to 16 months of weekly clicks for a seasonal index (OPP-007).
- Search Console Page indexing report and URL Inspection for the URLs you plan to touch.
- Web analytics with conversions per landing page, and behaviour data (scroll, interaction, session recordings) for pages with traffic and few conversions.
- Backlink data: referring domains per URL.
- A crawler for internal links, orphans, status codes, canonicals and sitemap membership.
- Rank tracking for the target queries, and the live SERP for the current top results.
- Sitemaps or crawl history to chart new URLs per month.
- AI visibility tracking and Bing Webmaster Tools' AI Performance report when AI citations matter.
- The site's change log, including publish, update and pruning dates.

When backlink data is missing, you cannot do the referring-domain check that must come before a delete, redirect or merge (CON-040). Hold those actions and mark the URL "needs backlink check". When conversion data is missing, a low-traffic page may still serve conversions (CON-039), and pages with clicks may only be pruned with a stated reason why each has no job (IDX-063). Holding all pruning of pages with clicks until conversion data exists is this skill's judgement, not a rule. When the change log has no publish or update dates, reconstruct them from sitemap lastmod or crawl history and say so. No rule covers this either, and lastmod is only trustworthy where the site keeps it accurate (IDX-045).

## Method

Where a step does not name its tier, look up the rule's tier tag in the knowledge file. Treat C as practitioner advice that needs the site's data before you act, and D as a hypothesis to test.

1. **Build the inventory and the candidate list.**
   - Export page-level clicks and build a cumulative clicks curve. Practitioners commonly observe that clicks and conversions concentrate on a few URLs (on one small blog 15 of 107 URLs earned most clicks). Monitor the top converting URLs first. A large share of pages with no clicks is a hint, not proof, of a quality problem (OPP-047).
   - List pages with zero impressions over a full year. Practitioners treat them as the first audit pile for merge, retarget or removal (OPP-045).
   - Segment clicks and conversions by folder before you judge single pages (UPD-065, CON-038).
   - Refresh candidates (CON-027): practitioners recommend starting with pages that lost the most clicks year over year, pages that used to rank and still hold referring domains, or pages just outside the top results. Practitioners recommend working existing pages with impressions at positions 4 to 20 before new pages unless a clear high-value gap exists (INT-046, BOT-027). Flag top-10 pages with a click rate below the low end of their position bucket and pages at positions 4 to 20 whose intent fits but which leave out what the top results cover (BOT-015).
   - Compare windows with the same weeks one year earlier, or derive a seasonal index from 12 to 16 months of weekly clicks, so a seasonal dip is not read as decay (OPP-007).
   - Add these special cases to the list: yearly articles republished under a new URL each year (CAN-005), old posts still live after a migration or a blog move (CAN-017), orphan pages (ARC-024), and pages that AI answers cite (AIS-073).
   - Practitioners recommend tracking the plain brand query and its suggested variants (legit, reviews, price, scam, cancel, complaints), recording the AI Overview text and top 20 results, and fixing the owned pages that rank for them first (AIS-071).
   - Chart new URLs per month from sitemaps or crawl data. Flag sudden large batches and sections whose volume or topic lies outside what the business does (SPM-056, SPM-058).
   - If rank tracking shows the brand's distinctive name without the site's domain, check new URLs per month and index status before other causes. One agency traced this to about 25,000 generated pages (SPM-057, a hypothesis to test).

2. **Decide whether a trigger exists.**
   - Google states that content decay is not a ranking factor and that old content is fine while it is correct (CON-029). Age alone is no reason to touch a page.
   - Refresh on triggers: declining clicks, competitor sections added, facts or prices changed, or the result set turned over. Practitioners consistently support real refreshes of declining pages. Fixed intervals have no evidence behind them (CON-097).
   - Re-run the gap analysis when a page declines or the result set changes, not on a calendar. Practitioners observe that topic borders widen and competitors add sections, so a page can fall behind without any change of its own (CON-028).
   - Bottom-of-funnel pages: one practitioner reports purchase-intent pages ranking for years untouched. Set review triggers on offer changes (price, features, service area) and on falling clicks or conversions, not on a calendar (CON-073, a hypothesis to test).
   - Freshness by topic: one agency compares a page's last substantive update with the pages ranking above it, query by query, aims to sit within the freshest quarter of the top results, and schedules refreshes before the seasonal peak. Required freshness differs widely by topic (CON-072, a hypothesis to test). Size and time updates on the peak season of the target country (OPP-007).
   - Practitioners recommend giving new pages 6 to 12 months before a refresh and avoiding full rewrites of pages already in the top 3 (CON-027).
   - After an update, leave pages that still rank alone and fix the affected folders first (CON-061).

3. **Give every candidate a job and an action.** Prune by the job of the page, not by traffic alone: improve, merge with a redirect, noindex, or remove with 404 or 410. A low-traffic page can still serve customers, links or conversions (CON-039, ARC-035). Never noindex, block or remove pages with clicks without stating why each one has no job (IDX-063). Before you delete, redirect or merge, check referring domains and the internal links the page passes (CON-040). Use the table in Decision rules.

4. **Diagnose before you rewrite.**
   - Google's self-assessment asks whether readers leave satisfied or need to search again. Treat pages with many impressions and weak engagement as intent or answer problems first (CON-005).
   - For pages with solid organic traffic and few conversions, analyse a behaviour segment first: organic channel, that landing page, sessions without the conversion event, split by device and by new and returning visitors. Rage clicks are more reliable than dead clicks. One recording proves nothing (MEA-075).
   - Organic visitors who neither scroll nor interact point to a mismatch between ranking queries and page, not a form problem. Check the page's queries before redesigning (MEA-076, a hypothesis to test).
   - For stalled or top-losing pages, check whether the first screen answers the intent before adding text. Start with pages that bring leads or sales (TTL-054). Answer the searcher's question on the first screen, before background and history (CON-079).

5. **Write the refresh brief.** Every content task states the target intent, what the page adds against the current top results, and which sources back factual claims (CON-086). Use Google's self-assessment questions as the checklist: original information or analysis, complete description, insight beyond the obvious, substantial value compared with other results (CON-002).

6. **Refresh the page.**
   - Mine the page's own Search Console queries before buying keyword research (INT-043). Add relevant queries the page does not yet use verbatim, as H2 sections or in the opening text, and compare with the top 5 (TTL-053).
   - Look for pages that already satisfy a buying query but do not name it in title or H1, and align them (TTL-052). Make sure the exact target query and its natural variants appear in the title, H1, opening paragraph and body (CON-014). Work close variants without their own demand in through their distinguishing words in the upper part of the page, not by repeating every phrasing (INT-026, a hypothesis to test). Hand title changes to the `seo-titles-snippets` skill.
   - Cover what most of the top 5 agree on as sections, then add what none of them has: own data, tests, prices, cases, expert input. If the page can add nothing, say so (CON-007).
   - Keep the main intent dominant. Split a long guide that drifts into side topics (CON-008).
   - Set length by what the answer needs. Use the median of the top results only as a soft range, never the average (CON-013).
   - Use term and entity tools to find missing subtopics, not to hit a frequency (CON-016). If you measure density at all, measure it on clean body text after adding variants and entities (CON-017, a hypothesis to test).
   - Replace outdated figures and proof. Keep the element that earned the page its links, often a statistic (CON-027). For linkable assets such as surveys, keep the method documented and repeat the measurement yearly (LNK-050).
   - Structure for scanning: headings that say what the section answers, the key point at the start of each paragraph, lists for parallel items (CON-077, tier B: usability studies of how people read on the web show most visitors scan first). Use H2 for each main question and H3 only for real sub-parts. Drop headings such as "Introduction" or "Conclusion" (CON-081).
   - Make sections understandable to a reader landing in the middle: descriptive heading, claim early, the entity named instead of a pronoun, sources and numbers in the text. Do not split pages into fragments, append generated Q&A blocks or build separate AI versions (AIS-028).
   - Product pages competing in comparisons: publish the decision attributes buyers ask assistants about (material, exact dimensions, fit) in plain text and rewrite supplier descriptions that omit them (AIS-067).
   - Landing pages with traffic: state the offer and main benefit plainly in the H1 and first screen, place genuine reviews near it and near checkout, show only true trust markers, answer objections in an FAQ. Never write or edit reviews (CON-075, a hypothesis to test).
   - Listing and category templates: do not strip copy without a split test per template (CON-042).
   - Do not change a live URL only to add a keyword (INT-070).
   - YMYL content needs review by a qualified human before it goes live. Never publish YMYL claims on your own judgment (CON-087). Run the `seo-content-qa` skill before the update goes live.

7. **Set dates and year stamps honestly.**
   - Google states that the visible date should change only after a substantive update, and calls "updated for" titles on unchanged content clickbait (CON-030, TTL-013).
   - Google states that sitemap `lastmod` is used when consistently accurate. Change it only on meaningful content changes (IDX-045).
   - Practitioners recommend a yearly update for year-stamped listicles, tests and "best X" pages. Change the year only after a real check of every pick and price (CON-031, TTL-014).
   - In one study of about 17 million AI citations, pages cited by AI assistants were on average 25.7 % fresher than organic results, while Google's AI Overviews cited slightly older pages than organic. Read this as a stronger freshness lever for ChatGPT and Perplexity than for Google rankings, within that study's scope (CON-032, tier B).
   - Where AI Overviews cite YouTube videos for key topics, check the upload dates of the cited videos and plan a refresh cadence (AIS-062).
   - For pages AI answers cite, keep those few pages accurate and current first, and check that the statement attributed to the page is actually on it (AIS-073, a hypothesis to test).

8. **Handle seasonal and event pages.**
   - Google states that recurring sales events should use one recurring URL without the year in the path, created well before the event, linked from the homepage, and live between events with useful content (TTL-037, INT-065).
   - Practitioners recommend the year in the title, not the slug, last year's content on a year-specific archive URL, and filler between seasons (what to expect, last year's dates, a sign-up), because an emptied seasonal category is often dropped as a soft 404 (TTL-038). Publish months ahead and check indexing well before the event (INT-066).
   - One-off event pages can be removed after the event. Campaign pages without search demand can be noindexed from the start. Check demand with keyword research data first (TTL-039).

9. **Merge.**
   - Google states that very similar pages are better merged into one, and that a redirect fits when an old page is replaced while a canonical fits when both pages stay reachable (CAN-025). Google states duplicate content is not penalised unless deceptive, and it picks a canonical itself. Consolidate to make that choice yours (CON-035).
   - Before a merge, export the query sets of both pages and check the overlap. Merge only when the weaker page's queries are mostly also the stronger page's (CAN-022).
   - Do not merge two pages that each rank in the top 3 for different query sets (CAN-037), or pages with different intents (CAN-038).
   - Move the unique, useful parts into the target, then 301 or 308 redirect the other URL to it (CAN-027). Prefer one strong page over several thin pages that split one intent (CON-033).
   - Yearly republished articles: merge into one URL and redirect the rest (CAN-005). Old posts after a migration: merge or redirect to the matching page, remove dead ones (CAN-017). Suburb pages without demand or a Business Profile: merge into the city page (LOC-043).
   - Google states 301 and 302 redirects lose no PageRank. Redirect merged URLs with backlinks to their closest equivalent in one hop and keep the redirects for a long time. Update internal links that point to redirects for crawl and data hygiene (LNK-019).
   - A full rewrite can win back a page pushed out by a newer post on the same topic. One case on a new site returned within four days (CAN-024, a hypothesis to test).

10. **Noindex.** To keep a page out of the index, allow crawling and use `noindex` in meta robots or an X-Robots-Tag header. Google must crawl the page to see it (IDX-039). Noindex utility pages users need but searchers do not (ARC-036). When unreviewed AI pages are live, noindex them and index them in batches only after a human fact-checked and edited them (CON-049).

11. **Remove.**
   - Remove a page that has no job, no links and no traffic worth keeping. Return 404 or 410 and fix internal links (CAN-031, ARC-036).
   - Google states that removed URLs should return 404 or 410, be dropped from sitemaps, not be blocked in robots.txt and not be redirected to the home page. Redirect only to a true successor. Keep the 404 page helpful while it returns 404 (IDX-032, UPD-009).
   - Google states that 404 and 410 are strong signals not to crawl again, that soft 404s keep being crawled, and that 404s for removed pages do not hurt the rest of the site (IDX-023). A 200 page that looks empty or an unrelated redirect produces a soft 404 (IDX-012, ARC-033).
   - Gone shop products: successor exists, 301 to it. A category only if it really replaces the product. Temporarily sold out, keep 200 with a back-soon note and alternatives. Gone for good with no equivalent, 404 or 410. A removed URL with backlinks, impressions or internal links is worth restoring or redirecting to its closest equivalent (IDX-033).
   - To clear many URLs fast, getting them recrawled matters more than the status code: a separate sitemap of removed URLs with fresh lastmod, an HTML list linking them, or inspection requests (IDX-034). Google states its removal tool only hides URLs for about six months (IDX-035).
   - After pruning, point every internal link to a removed URL at the closest equivalent page, or remove the link. Never use the home page as a catch-all (ARC-037). For each orphan, link it if it has a job, merge it if it duplicates a page, remove it if it has none (ARC-024).
   - One shop redirected a small, well-linked advice section to the homepage, lost visibility on money keywords domain-wide within about three weeks and recovered after restoring it (CON-041, a hypothesis to test). Use it as a warning when a section holds many of the site's most-linked URLs.

12. **Clean up sitewide quality problems.**
   - Google states that a large share of unhelpful pages can weigh on a whole site, names removing content made mainly for search engines as a last resort, and presumes new pages match the domain's other pages. Fix or remove weak sections before launching new content (CON-037).
   - Practitioners observe that a large share of off-topic content weighs on a site. Compare clicks and conversions per topic folder before you expand (CON-038). Practitioners report that in the November 2026 core update, folders built from one template repeated thousands of times were hit hardest, especially for searches unrelated to the business (UPD-065).
   - Google's scaled content abuse signals: many low-value pages in a short time, templated folders unrelated to the business, unreviewed AI articles, pages that stitch together existing results, city pages that only swap the place name (SPM-054). Flag sections that match.
   - Google's thin affiliation policy: compare product text with the merchant's text and flag templates that add no price information, original reviews, testing, ratings, navigation or comparisons (SPM-055).
   - Practitioners commonly observe mass AI content rise steeply and collapse within months. Never read early growth as success, and plan review or removal before the next update (SPM-056). Review generated sections as one set, and do not count on a few edited pages to offset many raw AI pages (CON-051, a hypothesis to test).
   - Google's Search Relations staff say "Discovered" or "Crawled, currently not indexed" more often stems from a URL pattern judged low value, often a site-wide quality concern (IDX-002). For crawled, not indexed, check technical eligibility first, then uniqueness, intent fit and usefulness (IDX-004). Check each URL's impressions before acting and never mass-delete on this status alone (IDX-005).
   - Work in batches by section and wait for Google's response before continuing. Practitioners see quality systems react three to six months after publication (CON-061).
   - Treat pruning after a sitewide drop as an experiment with an open timeline. One owner reports recovery after deleting thin AI posts, one agency saw no recovery after deleting half the content of several sites. Keep pages that bring leads, log the deletion date, and promise neither recovery nor a date (CON-063, a hypothesis to test).

13. **Verify.** Set a baseline per changed page in Search Console performance data before the change. Check on-page updates four to eight weeks after recrawl (MEA-008, CON-097). Check the index status of removed URLs after 3 to 4 weeks (IDX-080). Verify pruning with page-level clicks and index status and log the pruning date (CON-039). For sitewide cleanup, judge over three to six months (CON-061). Hand formal tests to the `seo-experiment` skill.

## Decision rules

**The action table** (CON-039, ARC-036, CAN-027, CAN-031, IDX-033):

| Page situation | Action |
| --- | --- |
| Same intent as a stronger page, queries mostly overlap | Merge, move unique parts, 301 or 308 (CAN-022, CAN-027) |
| Has a job, declining or behind the current results | Refresh the same URL (CON-027) |
| Users need it, searchers do not | Noindex (ARC-036) |
| No job, no links, no traffic worth keeping | 404 or 410, remove from sitemaps and internal links (CAN-031, IDX-032) |
| Removed, but has backlinks, impressions or internal links | Restore, or redirect to the closest equivalent (IDX-033) |
| Still ranks, no trigger | Leave alone (CON-029, CON-061) |

**Disputes, both sides and the action:**

- **Merge when two pages split impressions?** Some practitioners merge as soon as two own URLs show for one query. Others merge only on same intent with redundant content and otherwise leave it, because each page often wins its own long tail. Verdict: the second side is stronger. Run the query-set overlap check before any merge and leave pairs with distinct long tails alone (CAN-044, C).
- **Does a new date or a fixed refresh interval help?** Some practitioners call the date a ranking factor and refresh every three to six months, a split test measured +11 % traffic from a freshness message in titles, and a tool vendor's study shows AI-cited content is fresher. Google states decay is not a ranking factor and dates must reflect real updates. Verdict: no settled truth on a date alone, and a false update date is black anyway. Refresh on triggers, set the date only after a real update, verify over 4 to 8 weeks (CON-097, C).
- **Keep publishing to hold rankings?** One consultant saw sites that stopped publishing lose crawl volume and queries. Google states frequency is not a ranking factor. Verdict: no settled truth. Do not plan content for cadence alone. When a site loses queries after a long pause, check whether competitors added fresher pages and answer that gap (BOT-063, D).
- **Density and length targets?** Tool vendors report density patterns and single-variable tests. Google, other studies and semantic SEO practitioners find no consistent density correlation and almost no length correlation, and keyword stuffing is a spam policy. Verdict: no settled truth on density, the second side is stronger on length. Place query and variants in title, H1, opening and body, use term tools for gaps, never exceed what readable ranking pages show. For a page stalled at positions 4 to 15 with full coverage, a term-frequency change is a legitimate single-page test: baseline in rank tracking, change only the terms, verify after 4 weeks (CON-095, C).
- **Self-contained chunks for AI citations?** Google states there is no need to break content into small pieces. Several practitioners say retrieval works on passages, without a controlled test. Verdict: no settled truth. Restructure only pages that also need it for readers, change nothing else on them, and compare per-engine AI visibility and Search Console clicks over four to eight weeks against unchanged pages of the same type (AIS-082, C).
- **410 faster than 404?** Practitioners report faster removal with 410. Google states all 4xx except 429 are treated the same, and a small log test agrees. Verdict: no reproducible gap. Use 410 for deliberate permanent removals where it costs nothing, never promise faster removal (IDX-080, Google states).
- **Empty 200 page instead of 404 or 410?** One vendor suggests it without a test. Google treats empty 200 pages as soft 404s that keep being crawled. Verdict: Google. Use 404 or 410 (IDX-083, Google states).
- **Redirect dead URLs to the home page?** Two practitioners do, also for URLs with backlinks. Google states mass redirects to unrelated pages may be treated as soft 404s, and several practitioners report losses. Verdict: redirect only to a true successor. For a dead URL with backlinks, redirect to the closest equivalent or restore the content, otherwise 404 or 410 and outreach to linking sites when the links matter (IDX-084, ARC-062, Google states).
- **Delete seasonal pages after the season?** One agency deletes or deindexes them. Google and a practitioner recommend one stable URL per recurring event. Verdict: one recurring URL for recurring events with demand, removal for one-off events and campaign pages nobody searches for. Check demand per event (TTL-069, Google states).

**Grey tactics.** Propose only with the risk note and a human's approval. Default to the safer alternative.

- Swapping the year in the title of accurate but unreviewed content, or republishing under a new URL with a fresh date. Used for listicles, Discover and news. Google's guidance treats artificial freshening as a warning sign and unchanged "updated for" titles as clickbait. No enforcement is reported, the main risk is lost reader trust. Safer: review the page, make real updates, then change the year on the same URL (CON-091, TTL-065, SPM-016).
- Keyword frequency above what readable ranking pages show. Used on stalled pages in competitive niches, usually driven by term tools. Google's keyword stuffing policy applies, and after one publicised test Google removed the page and about 20 unrelated sites of the same owner. Safer: coverage of related terms and entities (CON-092).

**Black.** A visible "updated" date without a real update is invented data. Never do it (CON-091, TTL-014, SPM-016).

## Output

Hand back:

1. **Inventory summary.** Page count, cumulative clicks curve, folders by clicks and conversions, zero-impression pile, flagged batches or off-topic sections, data gaps.
2. **Action list.** One row per URL: current clicks, conversions, referring domains, internal links in, index status, the page's job, the action from the table, the target URL for merges and redirects, and priority.
3. **Refresh briefs.** Per refreshed page: trigger, target intent, query gaps from Search Console, consensus gaps and the added value against the current top 5, figures to replace, the element to keep, sources, YMYL review owner.
4. **Removal and redirect plan.** Status code per URL, redirect targets, sitemap changes, internal links to update, recrawl method.
5. **Proposals needing approval.** Grey tactics with their risk note, and pruning of pages with clicks.

Every recommendation carries: the topic, the rule ID, the tier in tier wording ("Google states" for A, study scope and range for B, "practitioners recommend" or "commonly observed" for C, "a hypothesis to test" for D), the data seen with source and date range, the expected effect without a promise, and the verification window with the date to check again (four to eight weeks after recrawl for updates, 3 to 4 weeks for removals, three to six months for sitewide cleanup). Mark anything that rests only on C or D as needing site data. Log every change with its date in the site's change log.

## Rules this skill applies

- AIS: AIS-028, AIS-062, AIS-067, AIS-071, AIS-073, AIS-082
- ARC: ARC-024, ARC-033, ARC-035, ARC-036, ARC-037, ARC-062
- BOT: BOT-015, BOT-027, BOT-063
- CAN: CAN-005, CAN-017, CAN-022, CAN-024, CAN-025, CAN-027, CAN-031, CAN-037, CAN-038, CAN-044
- CON: CON-002, CON-005, CON-007, CON-008, CON-013, CON-014, CON-016, CON-017, CON-027, CON-028, CON-029, CON-030, CON-031, CON-032, CON-033, CON-035, CON-037, CON-038, CON-039, CON-040, CON-041, CON-042, CON-049, CON-051, CON-061, CON-063, CON-072, CON-073, CON-075, CON-077, CON-079, CON-081, CON-086, CON-087, CON-091, CON-092, CON-095, CON-097
- IDX: IDX-002, IDX-004, IDX-005, IDX-012, IDX-023, IDX-032, IDX-033, IDX-034, IDX-035, IDX-039, IDX-045, IDX-063, IDX-080, IDX-083, IDX-084
- INT: INT-026, INT-043, INT-046, INT-065, INT-066, INT-070
- LNK: LNK-019, LNK-050
- LOC: LOC-043
- MEA: MEA-008, MEA-075, MEA-076
- MED: MED-005, MED-016, MED-017, MED-019, MED-020, MED-022, MED-023, MED-025, MED-033, MED-038, MED-059, MED-067, MED-079
- OPP: OPP-007, OPP-045, OPP-047
- SPM: SPM-016, SPM-054, SPM-055, SPM-056, SPM-057, SPM-058
- TTL: TTL-013, TTL-014, TTL-037, TTL-038, TTL-039, TTL-052, TTL-053, TTL-054, TTL-065, TTL-069
- UPD: UPD-009, UPD-065

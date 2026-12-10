---
name: seo-cannibalization
description: Detects and resolves keyword cannibalization, where two or more own URLs compete for the same query and intent. Pulls page and query data from Search Console, filters out brand queries, noise and harmless double rankings, applies a click-cost test, finds the cause (internal links, titles, e-commerce levels, filters, old content, syndication) and picks the fix: merge and redirect, canonical, re-target, noindex, remove or leave alone. Verifies the result against a combined baseline. Use when two pages rank for the same keyword, rankings flip between URLs, the wrong page ranks, Google picks a different canonical, before merging or consolidating pages, after a migration or a large publishing batch, or when asked "are our pages cannibalizing each other", "should we merge these pages" or "why does the blog post rank instead of the product page".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Finding and fixing keyword cannibalization

Cannibalization means two or more own URLs compete for the same intent and the same modifier, so neither ranks as well as one strong page would. The common mistake is to flag every query where two own pages appear and merge them. Most of those pairs serve different intents, rank well together or each win their own long tail, and a merge can lose one of those query sets.

## Knowledge

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `cannibalization` (CAN): always. Definition, detection, fixes, disputes.
- `search-intent-and-keyword-strategy` (INT): to decide whether two queries share an intent and whether a variant needs its own page.
- `indexing-and-crawling` (IDX): when the Page indexing report shows duplicate statuses or a canonical fix is planned.
- `content-quality` (CON): before a merge, and when many near-identical pages exist.
- `internal-linking-and-architecture` (ARC): for product variant URLs and anchor changes.
- `measurement-and-experiments` (MEA): before you take a ranking URL from a tracker.
- `spam-and-risk` (SPM): when sister sites or sets of near-identical pages target the same queries.

## Data you need

- Search Console performance data: page × query rows with the date dimension, 28 to 90 days, plus page-level totals.
- URL Inspection and the Page indexing report for the canonical Google chose.
- A crawler: titles, H1s, main content, internal links with anchors, canonicals, sitemap entries, and embedding similarity where the crawler offers it.
- The live SERP for each flagged query.
- Analytics: conversions per landing page, to see which of two pages converts better.
- Rank tracking, read only as a domain-level radar.
- The site's change log: publishing batches, migrations, blog moves, syndication, confirmed core updates.

When data is missing, say which step it blocks. Without page × query rows from Search Console, no pair can be flagged with confidence, because the method rests on those rows (CAN-007) and one practitioner saw trackers misreport the ranking URL (MEA-050, tier D). Without conversion data, the click-cost test cannot judge which page should win on business value, so decide by fit (CAN-021) and say the conversion check is open.

## Method

1. **Set expectations by site type.**
   - Practitioners observe that frequency depends on site type: content sites with near-synonym pages and shops with indexable variants have it often, small service sites rarely (CAN-006).
   - One practitioner finds it in about 90% of client projects, mostly on content sites with near-synonym pages. Use that view only to prioritise the check on such sites, never as the decision rule (CAN-041, tier D).
   - Google has no penalty for it (CAN-001). Google states duplicate content is not penalised as such unless it is deceptive: it picks one canonical and folds signals into it. Consolidating makes that choice yours (CON-035).

2. **Pull the data and flag candidates.**
   - Pull page × query rows for 28 to 90 days. Practitioners flag queries where at least two URLs each hold a meaningful share of impressions, roughly 10% to 20% or more, and the best position is outside the top 3 (CAN-007).
   - Ignore queries with very few impressions. Splits on tiny numbers are noise (CAN-010). No rule sets the minimum, so state the cut-off you used.
   - Exclude brand queries. Brand queries, image packs and sitelinks put several own URLs on one query without any loss, and tools overcount for that reason (CAN-008).
   - Add the date dimension: a query whose top URL changes from week to week is flipping (CAN-009).
   - Take the ranking URL per query from Search Console, not from a tracker. Since Google began routing result links through google.com/goto redirects, one practitioner saw trackers report URLs a live check did not confirm. That is one case, not a measured effect. Until your own spot checks settle it, use rank tracking for domain trends and confirm URL-level findings in Search Console before acting (MEA-050, tier D).
   - Read the Page indexing report. Google states that "Duplicate without user-selected canonical" means Google saw duplicates and chose a canonical itself (IDX-008), and that "Duplicate, Google chose different canonical than user" means your canonical hint lost against redirects, internal links, sitemap or content (IDX-009).

3. **Check each pair by hand and against the live result.**
   - Check the live result before flagging a pair (CAN-008).
   - Compare the URLs: same intent, same modifier, same format, overlapping content? Only then call it cannibalization (CAN-011).
   - Shared seed words do not count. A product page and a "best tools" guide, an article and a category page, or city pages for one service serve different query sets and often support each other (CAN-001). Pages with different intents, such as a guide and a product page or a comparison and a review, can both deserve impressions on the same query (CAN-004).
   - To judge whether two queries share an intent, compare their results. When several of the top 10 URLs rank for both, one page can serve both. When the results differ, they need separate pages (INT-022). The threshold is disputed (INT-085, see Decision rules).
   - Close synonyms belong on one page. A separate page is justified only when the results for the variant differ and companies, not directories, rank dedicated pages for it (CAN-020).

4. **Apply the click-cost test.**
   - Practitioners treat it as a real problem only when it costs clicks: the wrong page ranks (for example a blog post instead of the product page), rankings flip between URLs, or the combined result sits lower than a consolidated page would (CAN-002).
   - Two own pages in the top results for one query is a win. Leave it alone (CAN-003).
   - Weekly flips between near-identical pages are normal and matter only when they cost clicks or send visitors to the page that converts worse (CAN-009). Compare conversions per landing page in analytics.

5. **Find the cause.**
   - Internal links and titles: practitioners observe that the site itself often points the main anchor of a topic at the weaker page (CAN-012).
   - Yearly articles republished under a new URL each year compete. Merge them into one URL and redirect the rest (CAN-005).
   - E-commerce levels: home, category and product compete for the head term, and Google tends to pick the strongest page (home over category, category over product) (CAN-014).
   - Overlapping categories and filters: a subcategory next to a filter for the same attribute, subcategories with one to three products, every colour or condition variant indexable (CAN-015).
   - Long advisory texts on category pages can turn the category into a guide that competes with the magazine article (CAN-016).
   - Old content left live after a migration or a blog move competes with the new pages (CAN-017).
   - Syndication: Google states that copies of an article on other platforms can outrank the original and that it shows no "original" label (CAN-018).
   - Content growth: one practitioner observed two pages that coexisted for years start to compete after many new documents arrived (CAN-013, tier D).
   - Core updates can split one query meaning into two, so a page covering both begins to compete with itself (INT-010, tier D).
   - Exact-match domains: one practitioner observes that the homepage usually owns the head term and a second page aimed at it competes with the homepage. Check this on the site (INT-071, tier D).
   - Parts that fit many models: near-identical pages per model were reportedly folded together like scaled content (INT-068, tier D).
   - Wrong canonical: Google states that it handles duplicates by clustering first and choosing the canonical second, and that most "wrong canonical" complaints are clustering errors (CAN-026).

6. **Decide which page owns the query.**
   - Decide ownership by fit, not by which page ranks today. Compare the query with each candidate's main topic through embedding similarity in a crawler or a manual read of title, H1 and main content. Use the same comparison to pick redirect and internal link targets and to avoid soft 404s from redirects to the homepage (CAN-021).
   - If a bottom-of-funnel query brings solid clicks at a weak position (around 9) through a page that barely matches it and no other URL targets it, the site lacks the owner. One practitioner plans a dedicated page in that case. Treat it as a hypothesis to test (INT-054, tier D).
   - One primary intent per URL. Variants, synonyms and sub-questions belong on the same page (INT-023).

7. **Run the overlap check before any merge.**
   - Export the query sets of both pages and check their overlap. Merge only when the weaker page's queries are mostly also the stronger page's queries, because each competing page often still wins its own long tail (CAN-022).
   - Do not merge two pages that each rank in the top 3 for different query sets. You risk losing one set (CAN-037).
   - Do not merge pages with different intents to concentrate signals. The merged page then fits neither intent (CAN-038).

8. **Pick the fix.**
   - **Merge and redirect.** Google states this fits same intent where one page is clearly stronger or easier to improve. Move the unique, useful parts into the target, then 301 or 308 redirect the other URL. Redirects are a strong canonical signal (CAN-027). Google states very similar pages are better merged for users and for reporting, and that a redirect fits when an old page is replaced (CAN-025). Practitioners prefer one strong page over several thin pages that split an intent (CON-033).
   - **Canonical.** Google states this fits near-duplicates that must stay reachable for users (variants, print versions, parameters), and that a canonical fits when both pages stay reachable. `rel="canonical"` is a strong hint, not a directive (CAN-028, CAN-025). Do not use canonicals to hide content differences, because Google ignores canonicals between clearly different pages (CAN-039). When Google picks the wrong one of two own pages, Google states you should make the pages more distinct before adding canonical hints (CAN-026).
   - **Re-target.** Practitioners recommend this when both pages have a job but overlap: sharpen each page's intent, title and main heading, cut the overlapping section from one, and point internal anchors for the query at the chosen page (CAN-029).
   - **Noindex.** Google states this fits a weaker page that serves users but not searchers, such as internal search results or thin tag pages. It stops showing once recrawled. Never combine noindex with a canonical to another URL (CAN-030, IDX-042).
   - **Remove.** Google states a page with no job, no links and no traffic worth keeping can return 404 or 410. Fix internal links (CAN-031).
   - **Leave alone.** When the pair fails the click-cost test (CAN-002, CAN-003) or each page owns a distinct long tail (CAN-044).
   - Fix order for a split query that one practitioner uses: an exact anchor from the unwanted page to the wanted one, then strengthen the wanted page, then reduce the term on the other page, merge last. A hypothesis to test when both pages have a job (CAN-023, tier D).
   - A full rewrite can win back a page a newer post on the same topic pushed out. One case on a new site returned within four days after a rewrite. A hypothesis to test (CAN-024, tier D).
   - Cause-specific fixes:
     - E-commerce: keep the head term on the category, never use a category's head term alone as a product H1, and point the head-term anchor from product and home pages at the category (CAN-014).
     - Filters: canonicalise filter URLs to the category unless the filtered variant has its own search demand, then build one dedicated indexable page for it. Consolidate product variants on one indexable product page (CAN-015).
     - Variant URLs as the exception: a large retailer's controlled split test found that indexing selected colour and storage variants raised the test group's organic traffic by about 15 to 16% against control without cannibalising the main pages, with internal links still pointing at the main product. Practitioners consider variant URLs only where they target searches the main title does not cover, tested on a product group with a control group (ARC-043).
     - Category against magazine: keep a short transactional intro on the category and the guide in the magazine (CAN-016).
     - Old content after a migration: inventory old posts with traffic and rankings, merge or redirect them to the matching page, remove the dead ones (CAN-017).
     - Syndication: syndicate only when the business accepts that the copy may outrank the original, or publish a shortened version with a link back (CAN-018).
     - Parts for many models: start with one page listing the compatible models and split only when demand and unique content justify it (INT-068, tier D).
     - Hub against variant pages: one hub with variants as H2 sections tends to win the head term, dedicated variant pages the long tail, rarely both on one site. One practitioner's observation. Check which form the current results reward (CAN-019, tier D).
   - Splitting instead of merging: give a query its own page only when a strong page ranks beyond position 50 for it, its results barely overlap with the main term, or the visitor would not convert on the existing page. Split only where an attribute changes behaviour or demand justifies it, and test a split on one variant first while measuring both URLs. Too many combination pages raise "Crawled, currently not indexed" (INT-025).
   - Google's scaled content and doorway policies cover sets of pages made for keyword variants. Default to one page per intent (CON-088).

9. **Implement so all signals agree.**
   - Google states redirects should stay in place for at least one year, better indefinitely (CAN-032).
   - Update internal links to the final URL and leave only canonical URLs in the sitemap (CAN-033).
   - Google states `rel="canonical"` is a strong hint. Back it with redirects, internal links and sitemap entries that all point to the same URL, put it in the initial HTML, and keep it consistent if JavaScript changes it (IDX-041).
   - For duplicate statuses in the Page indexing report: declare a canonical on the duplicates or make the pages distinct (IDX-008), and align all signals on one URL when Google chose a different canonical (IDX-009).

10. **Record the baseline and verify.**
    - Before the change, record both URLs, their clicks per query and the decision in the task. Compare the combined baseline with the result in Search Console 4 to 8 weeks later (CAN-036, CAN-043).
    - Google states it re-evaluates canonical choices when it recrawls the pages, which can take days to weeks, longer for rarely crawled URLs (CAN-034). Google states it may hold pages in a duplicate cluster for up to two weeks after a fix. Wait at least two weeks, then inspect the URLs again. A second-hand recap of a Google talk put canonical changes at one to three weeks typically and months at the slowest (IDX-043).
    - Practitioners expect fluctuation for two to eight weeks after a merge before the consolidated page settles (CAN-035). Do not judge inside that window.
    - After a split, re-check whether both queries behave as separate intents (INT-085).

11. **Prevent new cases.**
    - Before creating a new page, search Search Console and the site for an existing page with the same intent. Practitioners find improving it usually the better move (CAN-040).
    - Re-check page-query ownership after each larger publishing batch (CAN-013, tier D) and re-run the overlap check for the main clusters after a confirmed core update (INT-010, tier D).

## Decision rules

- **Is it cannibalization?** Only same intent plus same modifier (CAN-001, CAN-011, C), brand queries excluded (CAN-008, C), and only when it costs clicks (CAN-002, C). Two own top 3 results are a win (CAN-003, C).
- **Is cannibalization real or a myth? (dispute, CAN-043, C).** One side (a semantic SEO consultant, a practitioner who finds it in about 90% of projects, a panel host) says it is real and common through near-duplicates and near-synonym pages, from case observations. The other (Google's staff, an agency channel, a German panel, several agencies) says there is no penalty, several own pages per query are often fine, every site has some and tools overcount, while Google recommends merging very similar pages. Verdict: both are right about different things. Action: flag only same intent plus same modifier, exclude brand queries, apply the click-cost test, and compare combined clicks per query 4 to 8 weeks after the fix with the baseline.
- **Merge or leave alone when two pages split impressions? (dispute, CAN-044, C).** One side removes or merges the weaker page as soon as two own URLs show for the exact query, from experience. The other merges only when intent is the same and the content does not need both pages, differentiates only when two distinct searched terms exist, and otherwise leaves it, especially for low-value queries. Verdict: the second position is stronger, because merging two pages that each own a long tail risks losing one set. Action: run the query-set overlap check (CAN-022) before any merge and leave pairs with distinct long tails alone.
- **The 24-hour exact-query view (CAN-041, D).** One practitioner removes the weaker page with noindex or a redirect whenever a 24-hour check shows two own URLs, notes that on small local sites the homepage is often one of the two so the other page has to go, finds titles and internal links rarely cause or cure it, and changes slugs because he treats the slug as nearly all of a page's targeting. Google's SEO Starter Guide says keywords in the URL path alone have hardly any effect beyond breadcrumbs, and four other channels side with the click-cost rule. Action: keep the click-cost rule as the decision rule, use his view only to prioritise content sites with many near-synonym pages, and test a noindex or redirect on one query group against a Search Console baseline before applying it widely. This conflicts with CAN-012 (C), which finds internal links and titles a common cause. CAN-012 is the stronger tier, so check links and titles first.
- **How many shared top-10 URLs make two queries one intent? (dispute, INT-085, C).** Several practitioners use about three or more shared URLs. An agency and a trainer use about half shared as the borderline and about a fifth as clearly separate, plus a reader check. Verdict: no settled truth, the count is a proxy for intent. Action: with three to five shared URLs, decide by intent and by how the existing page performs for both queries, using keyword clustering and rank tracking, and re-check after a split.
- **Redirect, canonical or noindex?** Google states: redirect when a page is replaced (CAN-025, CAN-027, A), canonical when both must stay reachable and are near-identical (CAN-028, A), noindex when the page serves users but not searchers (CAN-030, A). Never canonical between clearly different pages (CAN-039, A). Never noindex plus a canonical elsewhere (CAN-030, A, IDX-042, C).
- **Merge order against fix order.** CAN-027 (A) covers clear duplicates where one page is stronger: merge. CAN-023 (D) covers pairs where both pages have a job: links and strengthening first, merge last, as a test.
- **Grey tactic: sister sites (CAN-042, C).** Sister sites on shared templates target the same queries to hold several result slots, used in competitive local and affiliate niches. Google acts through the doorway and scaled content policies, usually as site-level demotions in spam and core updates. The safer alternative is one strong page per intent on one site, and separate sites only for real separate businesses. Recognise it when you find it in an audit. Propose it only with this risk note and a human's approval, never as a default. The doorway boundary is in spam-and-risk.

## Output

Hand back:

1. **Summary.** How many candidate pairs were flagged, how many passed the hand check and the click-cost test, and the top fixes by clicks at stake.
2. **Pair table.** One row per confirmed pair: query or query group, both URLs, impressions share and best position per URL, flipping yes or no, intent and modifier check, click-cost evidence, cause, owner by fit, query-set overlap, chosen fix.
3. **Dismissed pairs.** Pairs left alone with the reason: brand query, different intent, both in the top 3, distinct long tails, too few impressions.
4. **Implementation list.** Redirects, canonicals, noindex, removals, title and H1 changes, anchor changes and sitemap updates per pair.
5. **Verification plan.** Baseline clicks per query for both URLs, dates of the change, the URL Inspection check after two weeks, and the Search Console comparison 4 to 8 weeks later.

Every recommendation carries: the topic, the rule ID, the tier written in tier wording ("Google states" for A, scope and range for B, "practitioners recommend" or "commonly observed" for C, "a hypothesis to test" for D), the data seen with source and dates, and the verification window with the date to check again. Mark anything that rests only on C or D as needing site data. Name the sister-site tactic only as a proposal with its risk note and a human's approval.

## Rules this skill applies

- ARC: ARC-043
- CAN: CAN-001, CAN-002, CAN-003, CAN-004, CAN-005, CAN-006, CAN-007, CAN-008, CAN-009, CAN-010, CAN-011, CAN-012, CAN-013, CAN-014, CAN-015, CAN-016, CAN-017, CAN-018, CAN-019, CAN-020, CAN-021, CAN-022, CAN-023, CAN-024, CAN-025, CAN-026, CAN-027, CAN-028, CAN-029, CAN-030, CAN-031, CAN-032, CAN-033, CAN-034, CAN-035, CAN-036, CAN-037, CAN-038, CAN-039, CAN-040, CAN-041, CAN-042, CAN-043, CAN-044
- CON: CON-033, CON-035, CON-088
- IDX: IDX-008, IDX-009, IDX-041, IDX-042, IDX-043
- INT: INT-010, INT-022, INT-023, INT-025, INT-054, INT-068, INT-071, INT-085
- MEA: MEA-050

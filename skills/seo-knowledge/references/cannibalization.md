---
topic: cannibalization
title: Keyword cannibalization
summary: Detect competing own URLs with page x query data, rule out false positives, decide whether it really costs clicks, handle e-commerce levels, filters and hub versus variant pages, and pick merge, canonical, redirect or re-targeting.
last_reviewed: 2026-12-06
---

# Keyword cannibalization

Read this when two or more of your own URLs show for the same query, or before you
create a page that may compete with an existing one.

## What it is and when it matters

- `CAN-001` Cannibalization means two or more own URLs compete for the same intent and the same modifier, so that Google splits or alternates between them and none ranks as well as one strong page would. Shared seed words do not count: a product page and a "best tools" guide, an article and a category page, or city pages for one service serve different query sets and often support each other. Practitioners on several unrelated channels draw the line the same way, and Google has no penalty for it. [C; S13, S15, S16, S20]
- `CAN-002` It is a real problem only when it costs clicks: the wrong page ranks (for example a blog post instead of the product page), rankings flip between URLs, or the combined result sits lower than a consolidated page would. [C; S15, S28]
- `CAN-003` Two of your pages in the top results for one query is a win, not a problem. Leave it alone. [C; S31, S32]
- `CAN-004` Pages that serve different intents (a guide and a product page, a comparison and a review) can both deserve impressions on the same query. Different intent is not cannibalization. [C; S13, S20]
- `CAN-005` Several informational articles on one keyword do compete. The classic case is a yearly article republished under a new URL each year (hay fever 2023, 2024 and so on): merge them into one URL and redirect the rest. [C; S20]
- `CAN-006` How often it happens depends on site type: content sites with near-synonym pages and shops with indexable variants have it often, small service sites rarely (see Disputes). [C; S8, S15, S23]

## Detecting it with Search Console data

- `CAN-007` Pull page x query rows for 28 to 90 days. Flag queries where at least two URLs each hold a meaningful share of impressions, roughly 10% to 20% or more, and the best position is outside the top 3. [C; S5]
- `CAN-008` Exclude brand queries and check the live result before flagging a pair: brand queries, image packs and sitelinks put several own URLs on one query without any loss, and tools overcount for that reason. [C; S15, S16]
- `CAN-009` Add the date dimension: a query whose top URL changes from week to week is flipping. Weekly flips between near-identical pages are normal and matter only when they cost clicks or send visitors to the page that converts worse. [C; S5, S15]
- `CAN-010` Ignore queries with very few impressions. Splits on tiny numbers are noise. [C; S33]
- `CAN-011` Check the URLs by hand: same intent, same modifier, same format, overlapping content? Only then call it cannibalization. [C; S13, S16]
- `CAN-012` Check internal links and titles. Often the site itself points the main anchor of a topic at the weaker page. [C; S34, S35, S36]
- `CAN-013` A growing content network changes which page fits a query. Two pages that coexisted for years can start to compete after many new documents arrive, so re-check page-query ownership after each larger publishing batch. [D; S23]

## Typical real cases

- `CAN-014` E-commerce levels compete for the head term: home, category and product. Google tends to pick the strongest page (home over category, category over product). Keep the head term on the category, never use a category's head term alone as a product H1, and point the head-term anchor from product and home pages at the category. [C; S17, S21]
- `CAN-015` Overlapping categories and filters duplicate at scale (a "round tables" subcategory next to a "round" filter on tables, subcategories with one to three products, every colour or condition variant indexable). Canonicalise filter URLs to the category unless the filtered variant has its own search demand, then build one dedicated indexable page for it. Consolidate product variants on one indexable product page. [C; S18, S19, S21]
- `CAN-016` Long advisory texts on category pages can turn the category into a guide that competes with the magazine article. Keep a short transactional intro on the category and the guide in the magazine. [C; S20, S22]
- `CAN-017` Old content left live after a migration or a blog move (for example a former blog subdomain) competes with the new pages. Inventory old posts with traffic and rankings, merge or redirect them to the matching page, remove the dead ones. [C; S22]
- `CAN-018` Google states that copies of an article syndicated to other platforms can outrank the original and that it shows no "original" label. Syndicate only when the business accepts that, or publish a shortened version with a link back. [A; S12]

## Hub page or variant pages

- `CAN-019` For a cluster with a head term and many variants (bonus types, sub-services), one hub with the variants as H2 sections tends to win the head term and dedicated variant pages tend to win the long tail, rarely both on one site. Established sites can fold variants into the broad page, new sites can start with long-tail pages and consolidate later. Check which form the current results reward before you choose. [D; S24]
- `CAN-020` Close synonyms (hill walking and hiking, commercial and flat roofing) belong on one page. Build a separate page only when the results for the variant differ and companies, not directories, rank dedicated pages for it. [C; S14, S16, S25, S26]

## Choosing which page owns a query

- `CAN-021` Decide ownership by fit, not by which page ranks today: compare the query with each candidate's main topic (embedding similarity in a crawler, or a manual read of title, H1 and main content). Use the same comparison to pick redirect and internal link targets and to avoid soft 404s from redirects to the homepage. [C; S15, S27]
- `CAN-022` Before a merge, export the query sets of both pages and check their overlap. Merge only when the weaker page's queries are mostly also the stronger page's queries, because each competing page often still wins its own long tail. [C; S15, S16, S28]
- `CAN-023` One practitioner's fix order for a split query: an exact anchor from the unwanted page to the wanted one first, then strengthen the wanted page, then reduce the term on the other page, merge last. [D; S28]
- `CAN-024` A rewrite can win back a page that a newer post on the same topic pushed out. In one case on a new site the original fell out of the top 100 for about a month and returned within four days after a full rewrite. [D; S29]

## Choosing the fix

- `CAN-025` Google states that very similar pages are better merged into one for users and for reporting, and that a redirect fits when an old page is replaced while a canonical fits when both pages stay reachable. [A; S9, S10]
- `CAN-026` Google states that it handles duplicates in two steps, clustering and then the canonical choice, and that most "wrong canonical" complaints are clustering errors. When Google picks the wrong one of two own pages, make the pages more distinct before you add canonical hints. [A; S11]
- `CAN-027` Merge and redirect: same intent, one page clearly stronger or easier to improve. Move the unique, useful parts into the target page, then 301 or 308 redirect the other URL to it. Redirects are a strong canonical signal. [A; S1, S2]
- `CAN-028` Canonical: near-duplicates that must stay reachable for users (variants, print versions, parameters). `rel="canonical"` is a strong hint, not a directive, and Google may ignore it when the pages differ clearly. [A; S1]
- `CAN-029` Re-target: both pages have a job but overlap. Sharpen each page's intent, title and main heading, cut the overlapping section from one, and point internal anchors for the query at the chosen page. [C; S15, S31, S37]
- `CAN-030` Noindex: the weaker page serves users but not searchers (internal search results, thin tag pages). A noindexed page stops showing in Search once recrawled. Do not combine noindex with a canonical to another URL. [A; S6]
- `CAN-031` Remove: the page has no job, no links and no traffic worth keeping. Return 404 or 410 and fix internal links. [A; S2]

## Executing a merge safely

- `CAN-032` Keep redirects in place for at least one year, and better indefinitely. [A; S3]
- `CAN-033` Update internal links to the final URL. Leave only canonical URLs in the sitemap. [A; S1]
- `CAN-034` Google re-evaluates canonical choices when it recrawls the pages. That can take from days to weeks, longer for rarely crawled URLs. [A; S4]
- `CAN-035` Expect fluctuation for two to eight weeks after a merge before the consolidated page settles. [C; S4, S26]
- `CAN-036` Record both URLs, their clicks per query before the change and the decision in the task, so the verification compares the combined baseline with the result in Search Console performance data 4 to 8 weeks later. [C; S38, S39]

## When not to act

- `CAN-037` Do not merge two pages that each rank in the top 3 for different query sets. You risk losing one set. [C; S15, S31]
- `CAN-038` Do not merge pages with different intents to concentrate signals. The merged page then fits neither intent. [C; S26, S32]
- `CAN-039` Do not use canonical tags to hide content differences. Google ignores canonicals between clearly different pages. [A; S1]
- `CAN-040` Before creating a new page, search Search Console and the site for an existing page with the same intent. Improving it is usually the better move. [C; S15, S40]

## Practice notes (practitioner sources, 2026)

Distilled from practitioner videos reviewed up to 2026-12-06. Tier D notes need site data before they drive a task.

- `CAN-041` Contested (see Disputes): a practitioner who reviews many client projects (September 2026) finds cannibalization in about 90% of them, mostly on content sites that write near-synonym pages, and a semantic SEO consultant holds a similar view. When a check of the exact query over 24 hours shows two own URLs, the first removes the weaker page with noindex or a redirect, notes that on small local business sites the homepage is often one of the two so the other page has to go, and finds that titles or internal links rarely cause or cure it. He also changes slugs, because he treats the slug as nearly all of a page's targeting. Google's SEO Starter Guide says keywords in the URL path alone have hardly any effect beyond breadcrumbs, and four other channels side with the click-cost rule above. Keep that rule as the decision rule, use his view only to prioritise the check on content sites with many near-synonym pages, and test a noindex or redirect on one query group against a baseline in Search Console performance data before applying it widely. [D; S7, S8]

## Grey tactics (only with human approval)

- `CAN-042` Sister sites on shared templates that target the same queries to hold several result slots. When used: competitive local and affiliate niches. Google acts: the doorway and scaled content policies, usually as site-level demotions in spam and core updates. Safer: one strong page per intent on one site, and separate sites only for real separate businesses. The doorway boundary and its recognition signs are in spam-and-risk. [C; S41, S42]

## Disputes and unsettled questions

- `CAN-043` Is cannibalization real or a myth?: a semantic SEO consultant, a practitioner who finds it in about 90% of projects and a panel host say it is real and common, mostly through near-duplicates and near-synonym pages, based on case observations (canonical switching between Australian and New Zealand versions, variant URLs splitting signals, pages that started competing after a content expansion). Google's staff, an agency channel, a German panel and several agencies say there is no penalty, several own pages per query are often no problem, every site has some, and tools overcount, while Google recommends merging very similar pages. Verdict: both are right about different things. No penalty exists and two own top 3 results are a win, but near-duplicates for the same intent lose clicks through split or flipping rankings and the wrong page converting. Frequency depends on site type. Agent action: flag candidates only for same intent plus same modifier, exclude brand queries, apply the click-cost test, and compare combined clicks per query in Search Console performance data before and 4 to 8 weeks after the fix. [C; S8, S9, S10, S15, S16, S23, S30]
- `CAN-044` Merge or leave alone when two pages split impressions?: the 90% practitioner and the semantic SEO consultant remove or merge the weaker page as soon as two own URLs show for the exact query, from experience. An agency channel, a German panel and a migration specialist merge only when intent is the same and the content does not need both pages, differentiate only when two distinct searched terms exist, and otherwise leave it, especially for low-value queries, because each page often still wins its own long tail. Verdict: the second position is stronger, because merging two pages that each own a long-tail set risks losing one set. Agent action: run the query-set overlap check before any merge and leave pairs with distinct long tails alone. [C; S8, S15, S16, S28, S30]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A | 2026-12-01 | How to specify a canonical URL with rel="canonical" and other methods | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) |
| S2 | official | A | 2026-12-01 | Redirects and Google Search | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/301-redirects) |
| S3 | official | A | 2026-06-17 | Site moves with URL changes (keep redirects at least one year) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) |
| S4 | official | A, C | 2026-07-10 | Troubleshoot canonicalization issues (re-evaluation timing) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting) |
| S5 | official | C | 2026-12-01 | Performance report (Search results) | Google Search Console Help | [link](https://support.google.com/webmasters/answer/7576553) |
| S6 | official | A | 2026-12-01 | Block Search indexing with noindex | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| S7 | official | D | 2026-12-01 | SEO Starter Guide (URL structure) | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| S8 | practitioner | C, D | 2026-09-01 | Stop Panicking About Google's Goto Redirects. Build Your Own Tools Instead. | Edward Sturm | [link](https://www.youtube.com/watch?v=LlRTNxcCiv4&t=1760s) |
| S9 | official | A, C | 2024-11-12 | How to avoid duplicate content (merging very similar pages) | Google Search Central | [link](https://www.youtube.com/watch?v=VQ0CW1fS2Og&t=184s) |
| S10 | official | A, C | 2024-05-09 | Let's talk Content Decay (redirect vs canonical for an expanded post) | Google Search Central | [link](https://www.youtube.com/watch?v=DyWyHCYOXds&t=793s) |
| S11 | official | A | 2024-12-05 | Handling Dupes: Same Same or Different? (clustering, then canonical choice) | Google Search Central | [link](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=124s) |
| S12 | official | A | 2024-06-13 | English Google SEO office-hours from June 2024 (syndicated copies can outrank the original) | Google Search Central | [link](https://www.youtube.com/watch?v=MVH7Lk_zdbo&t=854s) |
| S13 | practitioner | C | 2025-09-22 | The SEO Audit Process I'd Use in 2026 (same intent and modifier) | Nathan Gotch | [link](https://www.youtube.com/watch?v=hDBsQTK7VTc&t=849s) |
| S14 | practitioner | C | 2025-12-25 | #1 Secret to Dominating Local SEO (separate page only when the SERP shows one) | Ippei Kanehara | [link](https://www.youtube.com/watch?v=vLozKrlKvg4&t=302s) |
| S15 | practitioner | C | 2026-11-05 | How to avoid cannibalization, and why it's often impossible | Bloofusion | [link](https://www.youtube.com/watch?v=EaZrqys28S8&t=304s) |
| S16 | practitioner | C | 2026-03-01 | SISTRIX SEO Talk Runde 10 (cannibalization overrated, tool false positives) | OMT | [link](https://www.youtube.com/watch?v=obKys8CgGow&t=2492s) |
| S17 | practitioner | C | 2026-04-21 | SEO Testing vs Faith-Based SEO (e-commerce levels) | SEO Fight Club | [link](https://www.youtube.com/watch?v=bG-Oj2rKru8&t=3253s) |
| S18 | practitioner | C | 2022-03-06 | Optimizing Categories Pages in E-Commerce SEO Processes (overlapping categories and filters) | Crawling Mondays | [link](https://www.youtube.com/watch?v=Z7doisAo2Bw&t=610s) |
| S19 | practitioner | C | 2023-08-11 | Dissecting Gamestop's SEO (indexed variants) | Growth Memo | [link](https://www.youtube.com/watch?v=RYS0Jr4cBAY&t=727s) |
| S20 | practitioner | C | 2025-03-26 | So baue ich eine SEO-Strategie! (informational vs commercial, yearly articles) | OMT | [link](https://www.youtube.com/watch?v=C1ef4KoBB6E&t=2609s) |
| S21 | practitioner | C | 2025-05-19 | E-Commerce SEO 2025 (generic terms to categories, long tail to products) | SISTRIX | [link](https://www.youtube.com/watch?v=eeMS_DbJDf0&t=2609s) |
| S22 | practitioner | C | 2025-06-18 | SISTRIX Website Clinic (old blog left live after a move) | OMT | [link](https://www.youtube.com/watch?v=xaUeerSB210&t=3652s) |
| S23 | practitioner | C, D | 2024-07-02 | Topical Authority for Google Update Proof Brands (pages that started competing after expansion) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=rNyYA0yLcg0&t=183s) |
| S24 | practitioner | D | 2026-08-18 | Building Topical Authority (with David G Quaid, hub vs variant pages) | James Dooley | [link](https://www.youtube.com/watch?v=mE2Y-3fNorE&t=1214s) |
| S25 | practitioner | C | 2026-10-20 | Entity SEO: Is Google an Entity Based Algorithm (with Dixon Jones, close synonyms on one page) | James Dooley | [link](https://www.youtube.com/watch?v=mlmAZNhXrTI&t=183s) |
| S26 | practitioner | C | 2025-02-11 | SEO Fight Club Ep 276 (related services ranked separately) | SEO Fight Club | [link](https://www.youtube.com/watch?v=3pbSbnp-xFs&t=2451s) |
| S27 | practitioner | C | 2024-05-09 | Vector Embeddings is All You Need (page-query ownership by embeddings) | iPullRank | [link](https://www.youtube.com/watch?v=mRhuq0G4bcc&t=182s) |
| S28 | practitioner | C, D | 2025-01-14 | SEO Fight Club Ep 273 (fix order for split queries) | SEO Fight Club | [link](https://www.youtube.com/watch?v=eompEfnJBE0&t=4450s) |
| S29 | practitioner | D | 2024-09-04 | I Paid Zero Star Fiverr Freelancers to Rank #1 On Google (duplicate-topic post) | Ahrefs | [link](https://www.youtube.com/watch?v=xDxNZPBTaVg&t=798s) |
| S30 | opinion | C | 2026-07-18 | How to Rank in AI Search with Semantic SEO and Topical Authority (cannibalization remains real) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=AlHiLfYah74&t=4915s) |
| S31 | practitioner | C | 2025-02-04 | SEO Fight Club Ep 275: KW Variation, SEO Tool APIs, SEO Testing, Site Reputational Abuse & Penalties | SEO Fight Club | [link](https://www.youtube.com/watch?v=rGZygOZX-qU&t=5418s) |
| S32 | practitioner | C | 2025-03-27 | WordPress SEO - So geht Suchmaschinenoptimierung mit dem beliebtesten CMS der Welt! | OMT | [link](https://www.youtube.com/watch?v=C5ve-7Q0-Qg&t=1338s) |
| S33 | doctrine | C | 2026-12-09 | Method decisions: noise in small numbers | SEO Evidence Skills maintainers | [link](https://github.com/lia-xim/seo-evidence-skills/blob/main/sources/doctrine/method.md#noise-in-small-numbers) |
| S34 | practitioner | C | 2025-05-27 | SEO Fight Club - Marketing AI Tools Revolution: Technical SEO Definitions and Cannibalization SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=g9yL8bflDvE&t=3555s) |
| S35 | practitioner | C | 2023-12-14 | Help Google and LLMs Understand Your Business with AI | iPullRank | [link](https://www.youtube.com/watch?v=upeA0TNk7wI&t=2730s) |
| S36 | practitioner | C | 2026-10-23 | Black Friday SEO: How to Rank on Google & ChatGPT (Even If You're Starting Late) | Edward Sturm | [link](https://www.youtube.com/watch?v=9YrmjkCtDNI&t=1207s) |
| S37 | practitioner | C | 2024-06-19 | Duplicate Content – finden, eliminieren und mit der Webseite durchstarten! (Markus Fritzsche) | OMT | [link](https://www.youtube.com/watch?v=PuyU7ri-gEg&t=2332s) |
| S38 | practitioner | C | 2026-03-17 | Local SEO & AI Search Masterclass for 2026 | Nathan Gotch | [link](https://www.youtube.com/watch?v=53h_-LoEGiw&t=61s) |
| S39 | practitioner | C | 2024-01-03 | Enterprise SEO Strategy: How To Scale Organic Traffic Upgrading Your Existing Content | iPullRank | [link](https://www.youtube.com/watch?v=T56a0SZ0rlk&t=1891s) |
| S40 | practitioner | C | 2026-08-26 | SEO's Biggest Debates Right Now (with David Quaid) | Sterling Sky | [link](https://www.youtube.com/watch?v=TjrrE_OAWkU&t=1347s) |
| S41 | practitioner | C | 2025-07-28 | Why Cutting Content Is the Wrong Move for AI Search Visibility | iPullRank | [link](https://www.youtube.com/watch?v=2HApQWyMkIE&t=430s) |
| S42 | practitioner | C | 2026-10-15 | Why I Avoid Microsites (Google's Scaled AI Content Abuse) | Ippei Kanehara | [link](https://www.youtube.com/watch?v=PF_-nDvIvAU&t=916s) |

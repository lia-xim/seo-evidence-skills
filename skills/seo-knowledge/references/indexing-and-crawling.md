---
topic: indexing-and-crawling
title: Indexing and crawling
summary: What each Page indexing status means and what to do, crawl budget and crawl rate, robots.txt errors, sitemaps, canonicals, noindex, redirects and removals, soft 404, 5xx and CDNs, Indexing API, JavaScript, site migrations, hreflang, grey tactics and open disputes.
last_reviewed: 2026-12-06
---

# Indexing and crawling

Read this before you act on a Page indexing status, a robots rule, a canonical, a
sitemap, a redirect, a migration or hreflang. An indexing label names a state, never a
single cause. Inspect the URL before you prescribe a fix.

## Page indexing statuses and what to do

- `IDX-001` Discovered, currently not indexed: Google's help text explains it only as a crawl that was postponed because crawling was expected to overload the site. [A; S1]
- `IDX-002` Google's Search Relations staff say on video that "Discovered" or "Crawled, currently not indexed" more often stems from a URL pattern Google judges low value, and that many such URLs point to site-wide quality concerns. [A; S40, S41]
- `IDX-003` Work a "Discovered" backlog in this order: Crawl Stats (5xx, response time, host status), then crawlable links from indexed pages, then whether the URL pattern is thin or duplicate. The cause is disputed (see Disputes). [C; S60]
- `IDX-004` Crawled, currently not indexed: Google fetched the page and chose not to index it for now. Check technical eligibility first (status, canonical, rendering), then uniqueness, intent fit and usefulness against similar pages. It may also be indexed later without changes. [A; S1]
- `IDX-005` "Crawled, currently not indexed" is no dead end: in one practitioner's Search Console data about a quarter of such URLs still had impressions, and recrawl gaps of four to six months are normal for low-value URLs. Check the URL's impressions before acting and never mass-delete on this status alone. [C; S58]
- `IDX-006` URLs not crawled for about 130 days are almost always not indexed (vendor study of about 1.4 million pages on 18 sites, 99% unindexed beyond 130 days, two practitioners saw about 128 to 130 days). Correlation only, Google states no such rule. Pull last crawl dates for key URLs via URL Inspection, flag important URLs near 100 days without a crawl and strengthen their internal links. [C; S39, S57, S59]
- `IDX-007` In one controlled practitioner test a single followed link from an indexed page raised indexing from about 18% to about 78%, and unlinked plain-text URLs went uncrawled for about three months in another. Every page that should be indexed gets at least one crawlable link from an indexed page before anything else is tried. [D; S50]
- `IDX-008` Duplicate without user-selected canonical: Google sees duplicates and picked a canonical itself. Declare a canonical on the duplicates, or make the pages distinct. [A; S1, S7]
- `IDX-009` Duplicate, Google chose different canonical than user: your canonical hint lost against other signals (redirects, internal links, sitemap, content). Align all signals on one URL. [A; S1, S7]
- `IDX-010` Alternate page with proper canonical tag: working as intended. No action. [A; S1]
- `IDX-011` Excluded by noindex, Blocked by robots.txt, Page with redirect, Not found (404): correct when intended. Act only when the URL should be indexed. [A; S1]
- `IDX-012` Soft 404: the page returns 200 but looks like an error or empty page to Google. Return a real 404 or 410, or give the page real content. Redirecting removed pages to unrelated pages also produces soft 404s. [A; S1, S4]
- `IDX-013` Google states that error pages served with status 200 get clustered together as duplicates and rarely recover even after the fix. [A; S46]
- `IDX-014` Server error (5xx): see the section on status codes. Fix server health first. [A; S1, S4]
- `IDX-015` Indexed, though blocked by robots.txt: Google indexed the URL from links without reading it. To keep it out, allow crawling and use noindex. [A; S1, S6]
- `IDX-016` Google says the ratio of indexed to all known URLs is no quality measure (its own developer site has only a small share indexed). Compute an indexed share only over sitemap-submitted, indexable URLs per template. [A; S41]
- `IDX-017` Use URL Inspection on a sample of each status, and compare page families, before you generalise a cause. [C; S59, S79, S80]

## Crawl budget, crawl rate and server signals

- `IDX-018` Crawl budget matters for sites with about a million or more unique pages changing weekly, or about 10,000 or more changing daily, or when Google reports many URLs as discovered but not crawled. Most sites do not need to manage it. [A; S2]
- `IDX-019` Crawl budget is the set of URLs Googlebot can and wants to crawl: capacity (server health) and demand (popularity, freshness, inventory). Faster servers do not by themselves raise demand. A site is one hostname: www.example.com and shop.example.com have separate budgets, and every site starts with the same conservative capacity limit. Never sell a subdomain cleanup as a crawl budget fix for the main host. [A; S2]
- `IDX-020` Wasted crawling comes from near-infinite URL spaces (facets, parameters, calendars), long redirect chains and soft 404s. Fix those before you ask for more crawling. [A; S2]
- `IDX-021` Google reports that faceted navigation caused about half of the crawl problems it saw in 2025 and action parameters (add to cart, sort) about a quarter. Check these two patterns first in crawl audits. [A; S49]
- `IDX-022` To save crawling on huge URL spaces, robots.txt is the tool: it blocks the fetch and lowers the chance that other Google systems process the URL, while noindex and canonical still cost a fetch per URL. Do not use robots.txt to shift budget temporarily. [A; S2]
- `IDX-023` A 404 or 410 is a strong signal not to crawl the URL again, soft 404s keep being crawled and waste budget, and 4xx (except 429) do not lower the crawl rate. 404s for removed pages are normal and do not hurt the rest of the site. [A; S2, S4]
- `IDX-024` Googlebot for Search fetches the first 2 MB of an HTML or other text file (64 MB for PDFs), including headers, and each subresource has its own limit. 15 MB is only the default for Google crawlers that set no own limit. Content beyond the limit is not indexed. Flag HTML over about 1.5 MB uncompressed and keep main content and links early. [A; S3, S32]
- `IDX-025` The Search Console crawl rate limiter was removed on 2024-01-08. To slow Googlebot, return 500, 503 or 429 (with Retry-After for 503 and 429) for a few hours up to one or two days only, because over several days URLs may drop from the index. For lasting overload use Google's Googlebot report form. A crawl increase cannot be requested. Treat advice to "set the crawl rate in Search Console" as outdated. [A; S31, S33]
- `IDX-026` 5xx and 429 make Google slow down crawling, persistent server errors drop URLs from the index over time, and crawling recovers gradually once 2xx returns. Fix server errors before any content work. [A; S4]
- `IDX-027` Practitioners report about two weeks to recover crawling after a run of 5xx, and two German agencies saw a CDN misconfiguration stop all Googlebot crawling for four to six weeks with no ranking change in their log data. Alert on any multi-day 5xx or 429 streak and on crawl drops in Crawl Stats, but do not predict ranking loss from a short crawl gap alone. [C; S68]
- `IDX-028` Google states that a first switch to a CDN or a cold cache can make Googlebot crawl much faster and overload the origin. [A; S47]
- `IDX-029` CDN, WAF or storage bot protection can serve Googlebot a challenge, a 403 or a 200 block page. One publisher traced weeks of image losses to a block at its storage provider, which Google confirmed as a bug. After a CDN, WAF or file host change, check Crawl Stats host status, a live URL Inspection on a page and a file URL, and server logs for Googlebot within a week. [C; S26, S47, S68]

## Status codes, redirects and removals

- `IDX-030` Google states 301 and 308 are a strong and 302 and 307 a weak canonical signal, that no ranking signals are lost with either and that the type only decides which URL is shown. Long-lived temporary redirects are eventually treated as permanent. Crawlers follow up to 10 hops, but server-side single hops are preferred because JavaScript and meta refresh redirects are slower and can be missed. [A; S4, S37, S44, S45]
- `IDX-031` Pages that return a status other than 200 may not be sent to rendering. Do not rely on JavaScript to fix content on error pages. [A; S5]
- `IDX-032` Google states (crawl budget guidance expanded 2026-11-27) that removed URLs should return 404 or 410, be dropped from sitemaps, not be blocked in robots.txt and not be redirected to the home page. Redirect only to a true successor, otherwise 404 or 410, and make the 404 page helpful while it still returns 404. [A; S2, S23, S43]
- `IDX-033` Gone shop products: successor exists, 301 to it. A category only if it really replaces the product. Temporarily sold out, keep 200 with a back-soon note and alternatives. Gone for good with no equivalent, 404 or 410. A removed URL that still has backlinks, impressions or internal links is worth restoring or redirecting to its closest equivalent. [C; S73, S74]
- `IDX-034` To clear many URLs from the index fast, getting them recrawled matters more than the choice between 404, 410 and noindex: a separate sitemap of removed URLs with a fresh lastmod, an HTML list linking them, or inspection requests. [C; S59]
- `IDX-035` Google's removal tool only hides URLs for about six months, it does not remove them from the index. [A; S48]

## Robots, noindex and canonicals

- `IDX-036` robots.txt controls crawling, not indexing. A URL blocked in robots.txt can still be indexed from links, without content. [A; S6]
- `IDX-037` Google's robots.txt status handling (revised 2026-12-02): 2xx is processed as served. Redirects are followed for at least five hops, then treated as 404. Any 4xx except 429 means no crawl restrictions. 5xx and 429 stop all crawling for the first 12 hours, then the last good copy is used for up to 30 days, after that Google crawls as if no robots.txt exists if the site is otherwise available. DNS errors, timeouts and dropped connections stop crawling until fixed, generally without a cached fallback. Contents are cached up to 24 hours. Monitor the robots.txt status like an uptime check and never let it return 5xx or 429. [A; S30]
- `IDX-038` Google reads only user-agent, allow, disallow and sitemap lines, and a Googlebot-specific group replaces the `*` group completely. When a site has a Googlebot group, repeat every needed disallow inside it. [A; S6, S75]
- `IDX-039` To keep a page out of the index, allow crawling and use `noindex` in a meta robots tag or an X-Robots-Tag header. Google must crawl the page to see noindex. [A; S10]
- `IDX-040` Google describes noindex added or removed by JavaScript as not well defined. Put noindex in the initial HTML or header. [A; S5]
- `IDX-041` `rel="canonical"` is a strong hint. Back it with redirects, internal links and sitemap entries that all point to the same URL. Put the canonical in the initial HTML, and if JavaScript changes it, keep it consistent. [A; S5, S7]
- `IDX-042` Do not combine noindex with a canonical pointing to another URL. The signals conflict. [C; S7]
- `IDX-043` Google states that it may hold pages in a duplicate cluster for up to two weeks after content issues are fixed. Wait at least two weeks after a canonical or duplicate fix, then inspect again. A second-hand recap of a Google talk (October 2026) put canonical changes at one to three weeks typically and months at the slowest. [A; S22, S24]

## Sitemaps and submission tools

- `IDX-044` List only canonical, indexable URLs with status 200. A sitemap full of redirected or noindexed URLs teaches Google to trust it less. [C; S8]
- `IDX-045` `lastmod` is used when it is consistently accurate. Change it only on meaningful content changes. [A; S8]
- `IDX-046` One sitemap file holds at most 50,000 URLs or 50 MB uncompressed. Use a sitemap index for more. Nested sitemap index files are not supported. [A; S8]
- `IDX-047` A sitemap helps discovery. It does not make Google index a page. [A; S8]
- `IDX-048` Google states the Indexing API is only for pages with JobPosting or BroadcastEvent (livestream) markup, that all submissions undergo spam detection (documented since 2024-09) and that abuse such as several accounts to exceed quotas may lose access. Use URL Inspection for single urgent URLs and links and sitemaps for the rest. [A; S34, S35]
- `IDX-049` Bing and other IndexNow engines fetch IndexNow submissions quickly, Google does not use IndexNow. Use it for Bing visibility, which feeds several AI assistants, not for Google. [C; S8]
- `IDX-050` On sites you control, use URL Inspection and fix crawl or quality causes. Even an indexing-service founder says third-party indexers are only for pages without Search Console access, such as placements on other sites. [C; S1, S14, S29]

## JavaScript rendering

- `IDX-051` Google renders JavaScript with an evergreen Chromium, but rendering can happen later than crawling. Critical content, links, titles and canonicals should be in the server-rendered HTML where possible. [A; S5]
- `IDX-052` Content that loads only after user interaction (click, scroll beyond what the renderer triggers) may not be indexed. [A; S5]
- `IDX-053` Do not block JavaScript, CSS or API endpoints that the page needs to render. [A; S5, S6]

## Site moves and migrations

- `IDX-054` Google's site move guide: move small and medium sites all at once, large sites may move in sections after testing a piece first. Use 301 or 308, keep redirects at least a year, use Change of Address for every host variant (added 2026-06-17), not for HTTP to HTTPS or www changes. Most pages of a small or medium site move in a few weeks, larger sites take longer, rankings fluctuate meanwhile. When a move is still open after three months, check redirects and the crawl of old and new URLs instead of calling it failed. [A; S23, S32]
- `IDX-055` Traffic recovers much more slowly than the index moves: an updated study of 892 domain migrations (third-party traffic estimates, crowd-sourced sample, collected 2024-10, migration quality not controlled) found 523 days on average until the new domain matched the old one, 17% not recovered after 1,000 days and the fastest in about 19 to 33 days. The 2023 version with 171 sites reported 229 days. [B; S38]
- `IDX-056` Before any domain change ask for the business reason, set a baseline of clicks and indexed URLs, and judge the move at 1, 3, 6 and 12 months against it. Practitioners on two unrelated channels treat a domain change as a long traffic risk, not a routine task. [C; S53, S65]
- `IDX-057` Most migration losses come from incomplete execution: old URLs left without a single-hop 301, old URLs still emitted by sitemaps, feeds, ad URLs, internal links and canonicals, and "accidental migrations" (CMS swap, template rewrite, www or trailing-slash changes in internal links). Build the old URL list from crawl, logs, Search Console pages with impressions, analytics landing pages and backlink targets, crawl it after launch and purge every old reference. [C; S53, S62]
- `IDX-058` Google states that a changed HTML structure can change what it reads as main content. Do not combine a domain move with a redesign, URL structure change or CMS change. [A; S42, S53]

## hreflang

- `IDX-059` hreflang tells Google which language or regional version to show. Each version must list itself and all other versions, and the links must be reciprocal. Missing return links make Google ignore the annotation. [A; S9]
- `IDX-060` Use ISO 639-1 language codes with optional ISO 3166-1 alpha-2 regions, and `x-default` for the fallback page. [A; S9]
- `IDX-061` Each language version should be canonical to itself, not to another language. [A; S9]

## Agent rules

- `IDX-062` Before any indexing fix, inspect a sample of affected URLs and record status, canonical choice and last crawl in the task. [C; S59, S79, S80]
- `IDX-063` Never noindex, block or remove pages with clicks without stating why each one has no job. [C; S53, S81, S82]
- `IDX-064` Index fixes are verified by index status and impressions, not by clicks alone, and need weeks, not days. [C; S22, S58, S59, S83]

## Practice notes (practitioner sources, 2026)

These rules are tier C or D. Inspect the affected URLs in Search Console before acting on any of them.

- `IDX-065` Track the indexed share of sitemap-submitted, indexable URLs per template (Google rejects the overall ratio as a quality measure). Practitioners treat 60% or less as a sign of quality problems or dead sections, and a rising count of "Crawled" or "Discovered, currently not indexed" as quiet devaluation. A third-party study found mostly AI-written pages indexed less often (about 40% against 49%). Google's John Mueller wrote in September 2026 that Google's systems may lose faith in a site based on old low-value pages, and a long-time search news reporter reads a falling indexed share as one visible sign. Investigate a falling share before adding pages, review newly dropped URLs weekly with a live test, and verify with the Search Console API. [C; S11, S12, S26, S27]
- `IDX-066` If a URL sits in "Discovered, currently not indexed" for weeks despite links, one practitioner reports that publishing it at a changed URL with a redirect gets it crawled, while repeated manual submissions do not. Test this on a few URLs only. [D; S13]
- `IDX-067` Structured data is not an indexing fix. One practitioner's small, disputed test on throwaway domains saw a higher indexing rate for thin pages with markup. Test on the specific site with Search Console data before drawing conclusions. [D; S14]
- `IDX-068` On new or weak domains, publish in waves tied to indexing status and link each new page from pages that are already indexed. Many new URLs at once are a known cause of "Discovered, currently not indexed". One agency starts a new domain with about 7 to 20 pages and scales only once they are indexed and earn some traffic, another practitioner grows small sites in steps of about a quarter of the existing page count. [C; S1, S17, S20, S21]
- `IDX-069` On an established domain with real traffic, one practitioner published a couple hundred pages at once without problems, so drip-feeding is not needed there. This does not cover new or weak domains. [D; S18]
- `IDX-070` A small paid search budget on new pages can give real volume data and headline CTR data for titles and H1s, and one practitioner sees faster indexing from it. It is not a ranking factor. [D; S19]
- `IDX-071` Track the index status of key off-site placements such as press releases and citations. Practitioners see syndicated releases archived or dropped after about 90 days, so their effect on rankings and AI answers fades. Verify live and lost status with backlink data. [C; S15, S16]
- `IDX-072` Second hand only: a recap of a Google talk lists discovery of a new URL at about 20 hours, a refresh of a known URL at about a month, sitemap processing at about a day (up to 14 days or never at the slowest) and end-to-end indexing at about 1.5 hours (months or never at the slowest), plus one to three months for a typical site move and six months to over a year at the slowest. Google has not published these figures or a sample. Use them only to tell a client when a URL counts as stuck, and when a URL or sitemap makes no progress beyond the slowest range, check its links and quality instead of resubmitting it. [D; S24]

## Grey tactics (only with human approval)

Each entry gives what the tactic is, when it is used, how hard and how often Google acts,
and the safer alternative, which the agent names first. None is a default. Anything shown
differently to Googlebot than to users (facet or variant links only for bots, cleaner HTML
for search engine user agents, links only bots can see) is cloaking: black, recognition
only, see spam-and-risk.

- `IDX-073` Indexing API for pages without job or livestream markup: used by sites that cannot get pages crawled, with effects practitioners report as short-lived. Google runs spam detection on all submissions since 2024-09 and can revoke API access, other enforcement is not documented. Safer: crawlable links from indexed pages with clicks, accurate sitemaps, URL Inspection for single URLs. Never on a client's main money pages. [C; S34, S35, S51]
- `IDX-074` Paid indexing services: used on new domains, citations and off-site placements. Their mechanisms are undisclosed and often place links to the URL elsewhere, so the risk lies in the link networks they use, Google does not act on the services directly. Useless where Search Console access exists. Safer: links from indexed pages and better pages. Only for third-party placements. [C; S14, S29]
- `IDX-075` Moving to a fresh domain with a coexistence phase to escape a core update demotion: one consultant reports gains, while Google's site move guide says signals follow redirects. No data on how often it fails, and it risks duplicate clusters and a long recovery (see the migration study). Safer: fix the site in place and wait for a later core update. [D; S23, S38, S67]

## Disputes and unsettled questions

- `IDX-076` Is crawl budget counted per hostname or per domain?: one German agency host says per domain, so forgotten subdomains eat the main site's budget, as an assertion without data. Google's crawl budget guide defines a site as one hostname with its own budget and a capacity limit tied to that host's server. Verdict: Google is stronger and nothing in practice contradicts it, while the host's cleanup advice is sound for other reasons. Agent action: retire or noindex stale subdomains for index hygiene, security and brand, and measure main-host crawling in Crawl Stats instead of expecting a gain from the cleanup. [A; S2, S64]
- `IDX-077` Is Googlebot's file limit 2 MB or 15 MB?: a 2022 Google post and 2026 remarks by Googlers name 15 MB per fetch and call the PDF limit undocumented. Since the 2026-02-03 documentation change and the 2026-03 blog post, Googlebot for Search fetches the first 2 MB of HTML and text files including headers and 64 MB of PDFs, and 15 MB is the default for other Google crawlers. Verdict: 2 MB is current for Search HTML. Agent action: flag HTML over about 1.5 MB uncompressed (inline data, base64 images, large JSON state) and keep main content and links early. [A; S3, S32, S72, S76]
- `IDX-078` Is "Discovered" or "Crawled, currently not indexed" about load or quality?: Google's help text explains "Discovered" as postponement against overload and the crawl budget guide reads many discovered URLs as a capacity sign. Google's Search Relations staff on video name low-value URL patterns and site-level quality, a German tool vendor's news host reads "Discovered" as quality, some practitioners treat "Crawled" as missing link support and get pages indexed with links from pages that get traffic or a changed slug, a controlled link test (18% to 78% indexed with one link) supports the link side, and others blame near-duplicates and rebuild or remove weak pages first. Verdict: no settled single cause, Google contradicts itself between help text and staff statements, and server load is the rare case on small and medium sites. Agent action: baseline the affected URLs per template (sitemap-filtered) in Page indexing, check Crawl Stats first, then add links from indexed pages with clicks to a sample of 20 URLs with 20 as control, and improve or merge the pattern if links do not help. Verification window 4 to 6 weeks. [C; S1, S2, S11, S13, S14, S20, S28, S40, S41, S50, S60, S66]
- `IDX-079` Does Google pause rendered indexing during core updates?: one tool vendor host says so without a test. Google documents a render queue with no pause, and a separate practitioner saw indexing of new pages stall for about four days around the November 2026 rollout, which is a different claim. Verdict: no evidence for a render pause, indexing of new pages can lag during rollouts. Agent action: do not diagnose JavaScript problems by update timing, keep critical content and links in the server HTML, and wait a few days after a rollout before calling an indexing stall. [C; S5, S55, S78]
- `IDX-080` Does 410 remove URLs faster than 404?: practitioners say 410 removes URLs within about a day and gets them crawled half as often, and a case-study collection relays about twice as fast removal, from experience with unsourced figures. Google states all 4xx except 429 are treated the same for indexing and crawl rate, and a practitioner's small log test found 410 URLs recrawled like 404s. Verdict: no reproducible evidence for a meaningful gap, Google's equal treatment plus the counter-test is stronger. Agent action: use 410 for deliberate permanent removals where it costs nothing (clearer in logs), never promise faster removal, and check the index status of removed URLs after 3 to 4 weeks. [A; S4, S25, S43, S52, S61, S62, S63]
- `IDX-081` What does a failing robots.txt do?: a migration webinar guest says a 500 on robots.txt deindexes the site, another guest thinks a 404 robots.txt stops crawling, and a 2022 Google video said a 503 robots.txt stops crawling for days to weeks. The robots.txt specification revised 2026-12-02 says 4xx means crawl everything, 5xx and 429 stop crawling for 12 hours, then a cached copy serves for up to 30 days. Verdict: the specification wins, the deindexing claim is wrong, the stop-crawling part is right for 5xx and network errors. Agent action: treat a 5xx or unreachable robots.txt as a site-wide crawl outage and fix it the same day. [A; S30, S62, S71]
- `IDX-082` Should robots.txt handle parameter and facet URLs?: Google's faceted navigation guide recommends a robots.txt disallow or URL fragments for facet URLs that need not be indexed, while its canonicalization guide warns against robots.txt for consolidating duplicates. One panel says robots.txt is useless for parameters and suggests not rendering facet links for Googlebot (cloaking, black), several German agencies use robots.txt as a pragmatic fallback when developers cannot fix the source, and some prefer noindex for internal search pages. Verdict: the two Google documents cover different cases: robots.txt for infinite, demand-free spaces (sort, filter combinations, internal search, action parameters), canonical or redirect for duplicates with links or demand. Agent action: classify parameters by demand and external links, disallow the demand-free spaces, render filter links users need as non-crawlable controls (buttons or fragments) for users and bots alike, and verify the parameter share in Crawl Stats after 2 to 4 weeks. [A; S7, S36, S56, S59, S77]
- `IDX-083` Empty 200 pages or 404 and 410 when pruning?: one tool vendor host suggests an empty 200 page for deleted URLs so Google stops retrying, without a test. Google treats empty 200 pages as soft 404s that keep being crawled, while 404 and 410 are strong signals to stop. Verdict: Google, the tactic creates soft 404s and wastes crawling. Agent action: 404 or 410, removed from sitemaps and internal links. [A; S2, S4, S51]
- `IDX-084` Redirect dead URLs to the home page?: a semantic SEO consultant and an agency guest redirect dead URLs, also those with backlinks, to the home page or nearest section. Google's site move guide and the 2026-11-27 guidance say mass redirects to an unrelated page may be treated as soft 404, and several practitioner channels report losses from home page redirects. Verdict: redirect only to a true successor. Agent action: for a dead URL with backlinks, redirect to the closest equivalent or restore the content, otherwise 404 or 410 and outreach to linking sites when the links matter. [A; S2, S23, S53, S69, S70]
- `IDX-085` Do redirects lose PageRank?: a tool vendor host estimates 15 to 30% loss per hop, agency guests say each redirect loses some equity and a migration webinar says a 302 passes nothing, all opinion without tests. Google says no PageRank is lost with 301 or 302 and the type only decides the shown URL. Verdict: no evidence of loss per hop, and both sides agree on the action. Agent action: single-hop 301 or 308 and internal links updated to final URLs, argued with crawl efficiency and clean signals, not PageRank. [A; S44, S45, S53, S62]
- `IDX-086` Staged or all-at-once site moves, and how long recovery takes?: a Googler advised in 2023 to consolidate complex multi-domain setups one ccTLD at a time, one panel host keeps both sites live with canonicals for a while and one consultant moves to a fresh domain with three months of coexistence. The current guide moves small and medium sites at once and large sites by section after a pilot. On duration Google says a few weeks for most pages, while the 892-migration study measures 523 days on average for traffic. Verdict: follow the current guide on method, the 2023 advice concerns multi-domain consolidations. On duration both can be true because one describes index movement and the other traffic estimates without quality control: no settled number for recovery. Agent action: move sites under about 100,000 URLs at once and larger ones by section with a pilot, never run two live copies with cross-canonicals, and judge against a clicks and indexed URLs baseline at 1, 3, 6 and 12 months. [C; S23, S38, S42, S54, S67]
- `IDX-087` Can the Indexing API be used for normal pages?: two practitioner panels report that other page types get crawled and indexed through it, with volatile results. Google limits it to job and livestream pages, runs spam detection on all submissions and may revoke access, and Googlers said it "might work" briefly. Verdict: Google is stronger on what is allowed, practitioners are right that it can work short term. Agent action: default to URL Inspection, links and sitemaps, see Grey tactics. [A; S34, S35, S51]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2026-12-01 | Page indexing report | Google Search Console Help | [link](https://support.google.com/webmasters/answer/7440203) |
| S2 | official | A, C | 2026-11-27 | Optimize your crawl budget (incl. 404 and crawl budget update) | Google crawling documentation | [link](https://developers.google.com/crawling/docs/crawl-budget) |
| S3 | official | A | 2026-03 | Inside Googlebot: demystifying crawling, fetching, and the bytes we process | Google Search Central Blog | [link](https://developers.google.com/search/blog/2026/03/crawler-blog-post) |
| S4 | official | A | 2025-12-18 | How HTTP status codes, and network and DNS errors affect Google Search | Google crawling documentation | [link](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes) |
| S5 | official | A, C | 2025-12-18 | JavaScript SEO basics (non-200 pages may not be rendered, noindex in JavaScript, canonicals in JavaScript) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| S6 | official | A | 2026-12-01 | Introduction to robots.txt | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/robots/intro) |
| S7 | official | A, C | 2026-12-01 | How to specify a canonical URL | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) |
| S8 | official | A, C | 2026-11-27 | Build and submit a sitemap (nested sitemap index files unsupported) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| S9 | official | A | 2026-12-01 | Tell Google about localized versions of your page (hreflang) | Google Search Central | [link](https://developers.google.com/search/docs/specialty/international/localized-versions) |
| S10 | official | A | 2026-12-01 | Block Search indexing with noindex | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| S11 | practitioner | C | 2026-10-21 | Google’s AI Content-Killing Algorithm Is Coming (15-Year Recovery Expert Explains) | Edward Sturm | [link](https://www.youtube.com/watch?v=NztIlVnndy0&t=1754s) |
| S12 | practitioner | C | 2026-11-02 | AI Watermarking Is Coming to Everything: The AI Content That Will Still Rank | Edward Sturm | [link](https://www.youtube.com/watch?v=amw-WvmGny4&t=1s) |
| S13 | practitioner | C, D | 2026-11-25 | SEO Experts Are Hiding Their Best Tactics From AI | Edward Sturm | [link](https://www.youtube.com/watch?v=rmQpx5jPDpU&t=363s) |
| S14 | practitioner | C, D | 2026-11-29 | Black Hat SEO: What's Still Working (and What Google Can't Stop) | Edward Sturm | [link](https://www.youtube.com/watch?v=lUKnt01jcuM&t=2861s) |
| S15 | practitioner | C | 2026-11-03 | Craig Campbell: The SEO Tricks Google Still Can't Stop | Edward Sturm | [link](https://www.youtube.com/watch?v=BX5Pir_5DFA&t=1513s) |
| S16 | practitioner | C | 2026-08-28 | GEO vs SEO: James Dooley Says Only 1% of SEOs Can Actually Do It | Edward Sturm | [link](https://www.youtube.com/watch?v=wvdyX7-wUgs&t=3353s) |
| S17 | practitioner | C | 2026-11-10 | How to Build Viral Linkable Assets with Claude Code (Zero Coding Experience) | Edward Sturm | [link](https://www.youtube.com/watch?v=ULvVvU0fWj8&t=670s) |
| S18 | practitioner | D | 2026-11-20 | He Bought a $200/Month Affiliate Site for $4K. It Hit $30K/Month | Edward Sturm | [link](https://www.youtube.com/watch?v=UrmfITafsc4&t=787s) |
| S19 | practitioner | D | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=6737s) |
| S20 | practitioner | C | 2026-10-20 | The Local SEO Tricks Google Hasn’t Caught Yet (Bodhi Gallo) | Edward Sturm | [link](https://www.youtube.com/watch?v=isPsAsFBKp4&t=4175s) |
| S21 | practitioner | C | 2026-10-29 | The New SEO Business Model: Buy News Sites Instead of Backlinks (w/ David Quaid) | Edward Sturm | [link](https://www.youtube.com/watch?v=FywTyQtwKd0&t=4254s) |
| S22 | official | A, C | 2026-12-01 | Troubleshoot canonicalization issues (duplicate clusters after content fixes) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting) |
| S23 | official | A, C, D | 2026-12-01 | Site moves with URL changes (how long a move takes) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) |
| S24 | practitioner | C, D | 2026-10-09 | How Long Does SEO Take? Google Finally Shares the Real Numbers | Edward Sturm | [link](https://www.youtube.com/watch?v=sRZizu5mi_c&t=182s) |
| S25 | practitioner | C | 2026-10-08 | 9,249 SEO Case Studies Reveal the Weirdest Tactics That Work | Edward Sturm | [link](https://www.youtube.com/watch?v=q3zknvoFuNc&t=181s) |
| S26 | practitioner | C | 2026-10-07 | Barry Schwartz: Google's War on AI Scrapers Is Breaking SEO Tools | Edward Sturm | [link](https://www.youtube.com/watch?v=wu_hOPmuDHE&t=2912s) |
| S27 | practitioner | C | 2026-09-13 | Google Can Lose Faith In Your Website (Here's How To Get It Back) | Edward Sturm | [link](https://www.youtube.com/watch?v=Q4cB34UticI&t=61s) |
| S28 | practitioner | C | 2026-09-10 | The $50,000 Internal Linking Experiment: Links That Get Clicked Carry More Weight | Edward Sturm | [link](https://www.youtube.com/watch?v=biy8lLxTzqc&t=186s) |
| S29 | practitioner | C | 2026-09-08 | LinkedIn Is Still a Blue Ocean (45,000 Views With a Dead Account) | Edward Sturm | [link](https://www.youtube.com/watch?v=S7Zw-Moa-G0&t=120s) |
| S30 | official | A | 2026-12-02 | Google's interpretation of the robots.txt specification (status code handling revised 2026-12-02) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) |
| S31 | official | A | 2026-10-06 | Reduce the Googlebot crawl rate (status codes, Retry-After) | Google crawling documentation | [link](https://developers.google.com/crawling/docs/crawlers-fetchers/reduce-crawl-rate) |
| S32 | official | A | 2026-12-04 | Crawling documentation changelog (file size limits 2026-02-03, crawl budget 2026-07-22, robots.txt errors 2026-12-02) | Google | [link](https://developers.google.com/crawling/docs/changelog) |
| S33 | official | A | 2023-11-24 | Upcoming deprecation of Crawl Rate Limiter Tool in Search Console | Google Search Central Blog | [link](https://developers.google.com/search/blog/2023/11/sc-crawl-limiter-byebye) |
| S34 | official | A, C | 2026-12-06 | Indexing API quickstart (supported page types, spam detection, revoked access) | Google | [link](https://developers.google.com/search/apis/indexing-api/v3/quickstart) |
| S35 | practitioner | C | 2024-09-12 | Google Indexing API: submissions undergo rigorous spam detection | Search Engine Roundtable | [link](https://www.seroundtable.com/google-updates-indexing-api-spam-detection-38056.html) |
| S36 | official | A | 2025-12-18 | Managing crawling of faceted navigation URLs | Google crawling documentation | [link](https://developers.google.com/crawling/docs/faceted-navigation) |
| S37 | official | A | 2026-12-01 | Redirects and Google Search | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/301-redirects) |
| S38 | study | B, C, D | 2025-01-08 | How long should an SEO migration take? Study updated with 892 domain migrations | Search Engine Journal | [link](https://www.searchenginejournal.com/study-how-long-should-seo-migration-take/492050/) |
| S39 | study | C | 2026-12-06 | New study: the 130 day indexing rule (1.4 million pages) | Indexing Insight | [link](https://indexinginsight.substack.com/p/new-study-the-130-day-indexing-rule) |
| S40 | official | A, C | 2024-08-20 | Help! Google Search isn't indexing my pages | Google Search Central | [link](https://www.youtube.com/watch?v=Q5kYrmzNhcU&t=185s) |
| S41 | official | A, C | 2026-07-16 | How to read the Indexing Report | Google Search Central | [link](https://www.youtube.com/watch?v=1-PcVLHplwc&t=1240s) |
| S42 | official | A, C | 2023-02-23 | Site moves: Are they getting any easier? Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=SOyeNx80fKY&t=606s) |
| S43 | official | A | 2026-10-28 | Should we be scared of a 404 status code? | Google Search Central | [link](https://www.youtube.com/watch?v=zJcuRhx08ek&t=60s) |
| S44 | official | A | 2022-11-17 | Let's talk redirects, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=304s) |
| S45 | official | A | 2026-11-04 | 301, 302, 307 or 308: Which redirect is the chosen one? | Google Search Central | [link](https://www.youtube.com/watch?v=vfGGiFQbb7A&t=73s) |
| S46 | official | A | 2024-12-05 | Handling Dupes: Same Same or Different? Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=971s) |
| S47 | official | A, C | 2026-11-11 | Moved to a CDN: Why Is Everything Crawling Everywhere All at Once? | Google Search Central | [link](https://www.youtube.com/watch?v=alGu2A97c98&t=135s) |
| S48 | official | A | 2026-07-30 | Should you block your Search result pages? | Google Search Central | [link](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=622s) |
| S49 | official | A | 2026-02-03 | Crawling Challenges: What the 2025 Year-End Report Tells Us | Google Search Central | [link](https://www.youtube.com/watch?v=UC67EY4U744&t=306s) |
| S50 | practitioner | C, D | 2025-09-12 | Google Indexing Signals: Decoding the Primary Index with Technical SEO and Testing | SEO Fight Club | [link](https://www.youtube.com/watch?v=BqHDO7iY2QU&t=1768s) |
| S51 | practitioner | C | 2024-11-26 | SEO Fight Club Ep 268: Google's Affiliate War, Site Reputational Abuse Policy and Website Migrations | SEO Fight Club | [link](https://www.youtube.com/watch?v=sXxz2gP6avI&t=3534s) |
| S52 | practitioner | C | 2025-07-29 | Charles Taylor Rants About 404 vs 410 SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=0GRmqeNJKSQ&t=679s) |
| S53 | practitioner | C | 2026-10-27 | Unlocking Small Website Migrations and Site Migration Strategy | SEO Fight Club | [link](https://www.youtube.com/watch?v=OX8JY5jpYRU&t=1050s) |
| S54 | practitioner | C | 2026-06-30 | Charles Demands Proof! and SEO Q and A | SEO Fight Club | [link](https://www.youtube.com/watch?v=RUAetQRLoPE&t=3826s) |
| S55 | practitioner | C | 2025-10-28 | CMS for SEO Truths, JavaScript Rendering SEO Risks and Google Main Content Detection | SEO Fight Club | [link](https://www.youtube.com/watch?v=v8f-QbpAWP0&t=307s) |
| S56 | practitioner | C | 2025-02-18 | Episode 277: Crawl Budget Optimization, Website Migrations, Wix SEO, Canonical Tags | SEO Fight Club | [link](https://www.youtube.com/watch?v=R7fvtqx4hNc&t=245s) |
| S57 | practitioner | C | 2025-04-22 | GSC Mysteries And Bullying ChatGPT: Crawled Not Indexed | SEO Fight Club | [link](https://www.youtube.com/watch?v=oMoOZ4ylXoo&t=614s) |
| S58 | practitioner | C | 2025-05-20 | GSC Lies: Crawled But Not Indexed, Log File Analysis, Rank Tracking | SEO Fight Club | [link](https://www.youtube.com/watch?v=yT-Nfl2xkQU&t=1230s) |
| S59 | practitioner | C | 2024-12-10 | The Art of Indexing, live with Stephan Czysch | SISTRIX | [link](https://www.youtube.com/watch?v=ZBdPf86zjxs&t=2059s) |
| S60 | practitioner | C | 2025-07-31 | SEO-Monatsrückblick Juli 2025 | SISTRIX | [link](https://www.youtube.com/watch?v=wdBkl9Fh3co&t=788s) |
| S61 | practitioner | C | 2025-01-28 | Logfile-Analyse leicht gemacht, SEOPRESSO | SISTRIX | [link](https://www.youtube.com/watch?v=m03MG2BOUic&t=2258s) |
| S62 | practitioner | C | 2024-03-13 | Website Migrations and Replatforms: How SEOs Lead with Confidence | iPullRank | [link](https://www.youtube.com/watch?v=icnwUTvFBXU&t=2305s) |
| S63 | practitioner | C | 2022-12-07 | Log File Analysis: The Process and Value, Rankable Ep. 93 | iPullRank | [link](https://www.youtube.com/watch?v=HoK6WRfUox8&t=1096s) |
| S64 | practitioner | C | 2026-06-25 | Der Subdomain-Check: Hast Du noch Altlasten? Search Camp 453 | Bloofusion | [link](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=62s) |
| S65 | practitioner | C | 2025-02-17 | SEO + Relaunch + Domain-Wechsel: Wie kann das gelingen? Search Camp 363 | Bloofusion | [link](https://www.youtube.com/watch?v=Nwq0i4KQsVo&t=122s) |
| S66 | practitioner | C | 2026-08-26 | SEO's Biggest Debates Right Now (with David Quaid) | Sterling Sky | [link](https://www.youtube.com/watch?v=TjrrE_OAWkU&t=2770s) |
| S67 | practitioner | C, D | 2024-02-16 | Doubling Traffic with a Fresh Domain Migration | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=M_6QoZk5ydY&t=65s) |
| S68 | practitioner | C | 2025-11-23 | SISTRIX SEO Talk Runde 7 | OMT | [link](https://www.youtube.com/watch?v=7XbW77Df14o&t=2189s) |
| S69 | practitioner | C | 2025-02-14 | 4 erfolgreiche SEO-Maßnahmen (Daniel Sternberger) | OMT | [link](https://www.youtube.com/watch?v=m56u2rUyF04&t=3099s) |
| S70 | practitioner | C | 2024-03-11 | The Art of Convincing Search Engines for Re-Rankings | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=TNwjEwDX-ik&t=490s) |
| S71 | official | A | 2022-08-25 | Should I worry about crawl budget? Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=LIMqmzuzpVg&t=733s) |
| S72 | official | A | 2026-03-30 | Are websites getting fat? Page weight, HTML size and Googlebot limits explained | Google Search Central | [link](https://www.youtube.com/watch?v=kype1JQbrks&t=490s) |
| S73 | practitioner | C | 2026-07-28 | The 404 Trap: How You're Losing Rankings and Sales in Your Online Store | Seokratie | [link](https://www.youtube.com/watch?v=-VFE0LBfY5s&t=61s) |
| S74 | practitioner | C | 2025-09-22 | The SEO Audit Process I'd Use in 2026 | Nathan Gotch | [link](https://www.youtube.com/watch?v=hDBsQTK7VTc&t=546s) |
| S75 | practitioner | C | 2023-08-11 | Dissecting Gamestop's SEO w/ Marcus Tandler | Growth Memo | [link](https://www.youtube.com/watch?v=RYS0Jr4cBAY&t=880s) |
| S76 | official | A | 2026-10-13 | PDFs in Search: Indexing, AI and Pitfalls | Google Search Central | [link](https://www.youtube.com/watch?v=wJukFIpZybY&t=375s) |
| S77 | practitioner | C | 2025-01-27 | OMT Podcast #246: Learnings aus 10 Jahren SEO: Pragmatisches SEO (Nora Taubert) | OMT | [link](https://www.youtube.com/watch?v=4P9mOPGhua0&t=972s) |
| S78 | practitioner | C | 2026-11-29 | Black Hat SEO: What's Still Working (and What Google Can't Stop), indexing during the November 2026 rollout | Edward Sturm | [link](https://www.youtube.com/watch?v=lUKnt01jcuM&t=671s) |
| S79 | practitioner | C | 2025-06-03 | Deine Inhalte werden nicht indexiert? Ursachen + Lösungen | Bloofusion | [link](https://www.youtube.com/watch?v=t_ptqbo7MSA&t=0s) |
| S80 | practitioner | C | 2024-05-02 | Manuelle Indexierung mit der Google Search Console: Schritt-für-Schritt-Anleitung | Seokratie | [link](https://www.youtube.com/watch?v=uCnXk7JX4TY&t=55s) |
| S81 | practitioner | C | 2026-03-25 | Otto.de & 10 million PDPs: How smart index management works with Jan Wölk | SISTRIX | [link](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=725s) |
| S82 | practitioner | C | 2025-09-03 | SEO Fight Club - Lee Rants About Indexation Audits: XML Sitemaps, GSC & Technical SEO Issues | SEO Fight Club | [link](https://www.youtube.com/watch?v=eeec3mF8DLc&t=6041s) |
| S83 | practitioner | C | 2024-01-04 | Shut up. TechSEO Isn't Dead. - iPullRank Fireside Chat | iPullRank | [link](https://www.youtube.com/watch?v=qDot_BaEr5c&t=2130s) |

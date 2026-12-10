---
topic: algorithm-updates-log
title: Algorithm updates log
summary: Confirmed Google ranking updates, policy changes and crawling or reporting changes from 2024 to the review date, with dates and what changed, for judging traffic moves and before/after windows, with open disputes.
last_reviewed: 2026-12-06
---

# Algorithm updates log

Read this when traffic moved and before you judge a before/after window. Dates are UTC
days from the Search Status Dashboard. End dates are start plus the listed duration
and can be off by one day. Google publishes no list of unannounced changes, so a move
outside these windows is not explained by this log.

## How to use it

- `UPD-001` Core updates are broad changes to how Google assesses content. They do not target single sites, and a drop does not mean something is wrong with a page. Recovery usually needs real improvement and can take until a later core update. [A; S6]
- `UPD-002` Google also makes smaller, unannounced core updates between the named ones, which can lift sites that improved. [A; S6]
- `UPD-003` Wait at least one full week after an update has finished, then compare with the week before it started. [A; S6]
- `UPD-004` Spam updates improve automated spam detection. A drop during a spam update points to the spam policies first. [A; S1]
- `UPD-005` A move that starts days after an update began can still belong to it. Impact is not uniform across the rollout. [C; S9]
- `UPD-006` Site reputation abuse, current scope (spam policies as of 2026-12): third-party content published mainly to exploit the host's ranking signals, judged by a human review of how fully it is integrated (presentation, quality, stated authorship, whether the same content runs elsewhere), with no single factor decisive. Google names as not abusive: freelance content under clear editorial responsibility with a named author, native ads aimed at readers, appropriately treated affiliate links, news syndication, forums and comments. Outside the EEA a manual action hits the affected section only, inside the EEA from 2026-08-30 the section may be ranked separately from the main domain over time, without the manual action's impact. Audit a publisher client's partner sections against the integration factors and compare EEA and non-EEA SERPs separately. [A; S4, S41]

## 2026

- `UPD-086` December 2026 spam update: 2026-12-08 00:29 to 2026-12-09 04:43 US/Pacific, global and in all languages. Google named no target category. Judge a loss in this window against the spam policies as a whole. [A; S48]
- `UPD-087` A search news report on the completion of the December 2026 spam update says it did not target link spam and expects the December 2026 core update to start soon. Do not blame a loss in this window on link spam without other evidence. [D; S49]
- `UPD-007` December 2026 core update: listed on the dashboard on 2026-11-24 as an announcement ("Information") before its rollout. Check the dashboard for the actual start and end before using it as a window. [A; S1]
- `UPD-008` 2026-12-02: robots.txt error handling revised: 5xx and 429 stop crawling for 12 hours, then a cached copy is used for up to 30 days, DNS and network errors stop crawling without a cached fallback (details in indexing-and-crawling). [A; S39]
- `UPD-009` 2026-11-27: 404 guidance expanded (crawl budget effects, drop gone URLs from sitemaps, no robots.txt blocking and no home page redirects for 404s), and nested sitemap index files stated as unsupported. Documentation, not a ranking change. [A; S2]
- `UPD-010` November 2026 core update: 2026-11-10 to about 2026-11-24. Google called it a regular update to better surface relevant, satisfying content. [A; S1, S9]
- `UPD-011` 2026-11-24: Google added a ranking section to its documentation (ranking principles, staying informed, feedback) and pages on generative AI controls and on attribution and factuality in AI features. Google-Extended got its own documentation page. [A; S2, S39]
- `UPD-012` 2026-10-30: Google documented its intent to support a shared machine-readable AI training preference signal in robots.txt (details in ai-search-and-geo). [A; S39]
- `UPD-013` 2026-10-23: URL structure guidance clarified: hyphens rather than underscores between words. [A; S2]
- `UPD-014` 2026-10-16: Indexing API quota page updated with current limits and the request process. [A; S2]
- `UPD-015` 2026-10-08: UGC Fresh Data Program documented for large user-generated content sites (eligibility, participation), with no ranking benefit stated. [A; S2]
- `UPD-016` 2026-10-06: Retry-After details added to the guide on reducing the crawl rate. [A; S39]
- `UPD-017` September 2026 spam update: 2026-09-24 to about 2026-10-08. [A; S1]
- `UPD-018` 2026-10-01: guidance on using generative AI content updated with material from the rater guidelines on scaled content abuse and low-effort main content. [A; S2]
- `UPD-019` 2026-08-28: site reputation policy updated. From 2026-08-30 the impact of manual actions under it no longer applies to users in the EEA. The criteria are listed on the spam policies page (current scope under How to use it). [A; S4, S41]
- `UPD-020` August 2026 spam update: 2026-08-18 to about 2026-08-21. [A; S1]
- `UPD-021` 2026-08-31: Search Console generative AI performance reports and the Search generative AI control available to all sites, after a start on 2026-06-03. [A; S2]
- `UPD-022` 2026-07-22: crawl budget guide clarified: a site is one hostname, and every site starts with the same conservative crawl capacity. Google calls it a clarification, practitioners called it a rewrite. [A; S39]
- `UPD-023` June 2026 spam update: 2026-06-24 to about 2026-06-26. [A; S1]
- `UPD-024` 2026-06-17: site move guide now asks for Change of Address for every subdomain variant in domain moves. [A; S2]
- `UPD-025` 2026-06-15: Google stated that Search does not use llms.txt and removed the FAQ rich result documentation. [A; S2]
- `UPD-026` May 2026 core update: 2026-05-21 to about 2026-06-02. [A; S1]
- `UPD-027` 2026-05-15: guide to optimising for generative AI features published, and spam policies clarified to apply to generative AI responses. [A; S2]
- `UPD-028` 2026-05-07: FAQ rich results stopped appearing in Search. FAQ impressions in Search Console dropped accordingly. [A; S2, S7]
- `UPD-029` 2026-04-13: new spam policy against back button hijacking (part of malicious practices), with an FAQ added on 2026-11-23. [A; S5]
- `UPD-030` 2026-04-03: Google disclosed that a logging error kept Search Console from reporting impressions accurately from 2025-05-13 to 2026-04-27, and that corrected data may show fewer impressions. Impressions, CTR and position in that period are unreliable, clicks are not affected. [A; S7]
- `UPD-031` March 2026 core update: 2026-03-27 to about 2026-04-08. [A; S1]
- `UPD-032` March 2026 spam update: 2026-03-24 to 2026-03-25. [A; S1]
- `UPD-033` 2026-03-20: Google-Agent user agent documented for user-requested agent actions, with IP ranges. [A; S39]
- `UPD-034` February 2026 Discover update: 2026-02-05 to about 2026-02-27, the first update announced for Discover only. It does not affect web Search rankings. [A; S1, S2]
- `UPD-035` 2026-02-03: Googlebot file size limits clarified and moved to the crawler overview: 2 MB for HTML and other text files for Search, 64 MB for PDFs, 15 MB default for crawlers without their own limit. No change in crawling behaviour announced. [A; S39]
- `UPD-036` 2026-01-21 to about 2026-02-02 (unconfirmed): sites with many self-promotional listicles lost about 30 to 49% organic visibility in one analyst's multi-site review of third-party visibility data (one B2B brand with 191 such pages lost 49%, losses concentrated in the blog). Google confirmed no update, and two local SEO channels relayed the same analysis, so it is one source. When a client fell in this window, check for scaled "best X" pages that rank the own brand first. [D; S42, S43]
- `UPD-037` 2026-01-06: practice problem structured data documentation removed. [A; S2]

## 2025

- `UPD-038` December 2025 core update: 2025-12-11 to about 2025-12-29. [A; S1]
- `UPD-039` 2025-12-09: Google documented smaller core updates between announced ones. [A; S6]
- `UPD-040` 2025-11-20: branded queries filter announced for the Search Console Performance report. [A; S2]
- `UPD-041` 2025-11-05: practice problem and dataset rich results phased out. Dataset markup now serves Dataset Search only. [A; S2]
- `UPD-042` 2025-09 (about 2025-09-10 to 2025-09-12): the num=100 results parameter stopped working. Search Console desktop impressions fell for most sites and average position improved while clicks stayed flat, because scraper and rank-tracker requests no longer generated deep-position impressions. Google said only that the parameter was never formally supported. Never read a September 2025 impression drop or position gain as a ranking change, compare clicks. [C; S40, S46]
- `UPD-043` August 2025 spam update: 2025-08-26 to about 2025-09-21. [A; S1]
- `UPD-044` June 2025 core update: 2025-06-30 to about 2025-07-17. [A; S1]
- `UPD-045` 2025-06-12: Google announced the retirement of several structured data features (course info, claim review, estimated salary, learning video, special announcement, vehicle listing), removed from the docs on 2025-09-09. [A; S8]
- `UPD-046` 2025-06-16: AI Mode traffic counted in Search Console totals. [A; S2]
- `UPD-047` March 2025 core update: 2025-03-13 to about 2025-03-27. [A; S1]
- `UPD-048` 2025-01: breadcrumb rich results limited to desktop. Site reputation abuse FAQ added (2025-01-21). [A; S2]

## 2024

- `UPD-049` December 2024 spam update: 2024-12-19 to about 2024-12-26. December 2024 core update: 2024-12-12 to about 2024-12-18. [A; S1]
- `UPD-050` 2024-11-19: site reputation abuse policy extended to third-party content even when the host is involved in or oversees it. [A; S36]
- `UPD-051` November 2024 core update: 2024-11-11 to about 2024-12-05. Sitelinks search box removed from results from 2024-11-21. [A; S1, S2]
- `UPD-052` 2024-09 (late): the cache: search operator stopped working, after cache links had left the results in early February 2024, as confirmed by Google to search news sites. Use URL Inspection (crawled page, rendered HTML) to see what Google stored, never third-party "Google cache" viewers. [C; S34, S35]
- `UPD-053` 2024-09-12 (reported): Indexing API documentation added that all submissions undergo spam detection and that abuse may lose access. Scope stays job postings and livestreams. [A; S37, S38]
- `UPD-054` August 2024 core update: 2024-08-15 to about 2024-09-03. [A; S1]
- `UPD-055` June 2024 spam update: 2024-06-20 to about 2024-06-27. [A; S1]
- `UPD-056` March 2024 core update: 2024-03-05 to 2024-04-19. The helpful content system was folded into the core ranking systems, and Google aimed to cut low-quality, unoriginal content in results. [A; S1, S3]
- `UPD-057` March 2024 spam update (2024-03-05 to about 2024-03-20) with three new spam policies: scaled content abuse, expired domain abuse and site reputation abuse (enforced from 2024-05-05). [A; S1, S3]
- `UPD-058` 2024-03-12: Interaction to Next Paint replaced First Input Delay as a Core Web Vital. [A; S2]
- `UPD-059` 2024-01-08: the Search Console crawl rate limiter was removed. Google slows crawling automatically on 500, 503 and 429 and lowered the minimum crawl rate. [A; S33]

## Maintenance

- `UPD-060` Add every new dashboard entry within one week of its start, and add its end date when the dashboard lists the duration. See update-policy. [C; S1, S50]

## Practice notes (practitioner sources, 2026)

Distilled from practitioner videos reviewed on 2026-12-01. Dated observations about single updates are tier C or D. Confirm every pattern in the site's own data before naming a cause.

- `UPD-061` The December 2026 core update was pre-announced on 2026-11-24 for release in December 2026. Google names better understanding and ranking of relevant content, including longer and more complex questions, and improved personalised results for users with personalisation turned on. Annotate December 2026 in every report and check performance of long, multi-part queries after it. [A; S10, S11]
- `UPD-062` From the dashboard dates in this log, core updates since 2024 took about 6 to 24 days, most about two weeks, the March 2024 update about 45. Several landed in November and December of 2024, 2025 and 2026. Use before and after windows of at least three weeks and avoid migrations or large launches late in the year. [C; S1, S16]
- `UPD-063` Practitioners saw the November 2026 core update show in Search Console data from about 2026-11-13, three days after the start. Use 2026-11-10 as the window start and look for the turn from 2026-11-13. [C; S9, S11, S12]
- `UPD-064` Update losses usually begin in the first one or two weeks of a rollout, but volatility was reported from about 2026-10-19, weeks before the November announcement. Match the exact start of a drop to rollout dates, look at a wider window and check for overlapping updates before naming a cause. [C; S16, S17]
- `UPD-065` Hardest hit in the November 2026 core update were folders built from one template repeated thousands of times (a page per word, area code, glossary term, translation or X vs Y pair), especially when they targeted searches unrelated to what the business sells. Product and brand pages mostly stayed stable, and AI Overview citations to those folders fell too. Segment clicks by folder first. [C; S11, S13, S14]
- `UPD-066` Sites that started scaled, unreviewed AI publishing (daily AI articles, AI rebuilds, batches of new location pages) shortly before the November 2026 rollout reported sharp drops. When a site lost visibility in that window, check its publishing history first. [C; S12, S15]
- `UPD-067` Sistrix UK data summarised by a practitioner showed lead-generation sites in finance, health and law that publish articles mainly to collect leads among the biggest November 2026 losers, and official sites, original data sources and brands searched by name among the winners. [D; S11]
- `UPD-068` Platform shares in the SERP move with updates. Third-party estimates in November 2026 showed Reddit's Google clicks down about a quarter since late September 2026 and Facebook at a high. When informational rankings move, check which platform types now occupy the SERP before changing content. Reddit's machine-translated threads, which fell in the May 2026 core update and the June 2026 spam update, were reported surging again in Italy, Germany, Brazil, France and other markets in the September 2026 spam update, so in non-English markets check whether translated forum threads took the positions. Verify with competitor data. [C; S11, S12, S23]
- `UPD-069` Sites hit in an earlier core update often recover only at a later one: some sites hit in December 2025 reported recovery in November 2026. Keep improving and measure at the next rollout. [C; S6, S12, S17, S22]
- `UPD-070` When growth stalls, overlay the full traffic history with the update dates in this log. Practitioners find sites suppressed across Search, News and Discover by a hit 18 months earlier that nobody had noticed. [C; S6, S17]
- `UPD-071` Indexing of new pages reportedly stalled for about four days around the November 2026 rollout. Wait a few days before diagnosing site-level indexing problems during a rollout. A separate claim that Google pauses rendered indexing during core updates has no evidence, so a stall during a rollout is a reason to wait, not a JavaScript diagnosis. [D; S18]
- `UPD-072` Practitioners saw publisher coupon and affiliate sections lose rankings or receive manual actions in late 2024 after the 2024-11-19 site reputation extension. [C; S47]
- `UPD-073` Since the 2026-08-30 site reputation change, compare EEA and non-EEA SERPs separately when you analyse publisher sections or parasite competitors. Practitioners expect the separation inside the EEA to be gradual, so results may diverge for a while. [C; S4, S19]
- `UPD-074` Practitioners cite antitrust trial testimony that NavBoost uses about 13 months of click data, and one tester reports that CTR effects can be shown while dwell time and pogo-sticking could never be isolated. Google documents no such rule. Treat click satisfaction as a slow, long-window effect and never promise ranking gains from engagement work. [C; S13, S20]
- `UPD-075` A practitioner who runs pages on third-party platforms reports that the September 2026 spam update lifted many free platform pages and some paid hosts (one publishing platform's estimated traffic value roughly doubled). When a client lost queries in that window, check whether platform pages took the positions before changing the client's pages. This rests on one person's tool estimates. [D; S21]
- `UPD-076` The September 2026 spam update arrived in waves inside its window: practitioners saw hits on about 2026-09-25 to 2026-09-27, again on 2026-09-30 and on about 2026-10-04 and 2026-10-06. Google had said this rollout would take about two weeks, while the 2026 spam updates before it took one to three days. Match the start of a site's drop to these days, expect a site to move in different directions on different days, and judge the update only after the dashboard marks it complete. [C; S1, S23, S24, S25]
- `UPD-077` A Google Research paper that became public in September 2026 describes SAFE, a multi-agent system that investigates networks of mass-produced synthetic media through channel relationships, inorganic timing patterns and checks of policy intent, and reports early deployment without test results. It speaks of channels, accounts and videos, not of websites, rankings or spam updates, and Google has not linked it to Search. Practitioners and a search news site tied it to the September 2026 spam update by timing alone. Never name it, or any other "AI spam detector", as the cause of a drop. Diagnose spam update losses against the published spam policies and the site's publishing and link history. [D; S25, S26]
- `UPD-078` Sites hit by an earlier spam update (one in August 2026) were reported recovering in the September 2026 spam update after their owners fixed problems, one from near zero to about 8,000 daily clicks in Search Console. The practitioner reads this as a re-evaluation of the site, not as gains from competitors dropping. In a separate case shared by another SEO, a site began to recover about five months after its fixes started, just outside a core update and in no spam update window. That post names a December 2025 spam update as the cause of the drop, but the dashboard lists only the December 2025 core update (from 2025-12-11). Keep a dated record of every fix, track visibility weekly rather than only at named updates, and expect recovery to take one to several months before calling a site lost. [C; S1, S23, S29]
- `UPD-079` In one analyst's four anonymised cases of the August 2026 spam update, the sites that lost most combined programmatic page sets with fully AI-written text in a YMYL niche (over 200,000 queries lost), built affiliate categories from marketplace data with AI text under the listings, ran about 1.5 million thin product pages with heavy ads, where some genuine user content did not prevent an impact across all sections, or scaled to over 250,000 URLs in a risky niche whose main links sent users on to riskier sites (close to 25,000 queries lost). The first three match the scaled content abuse and thin affiliation policies, and the analyst suspects the last site of breaking several policies at once (see spam-and-risk). When a client fell between 2026-08-18 and 2026-08-21, check for these patterns first, and segment Search Console performance data by folder, because a spam update can hit the whole domain and not only the spammy section. [C; S1, S29]
- `UPD-080` Two SERP changes from late August 2026 are not ranking updates and are not on the dashboard, but they confound windows that start then. A Google spokesperson confirmed to a search news site on 2026-08-26 that result links now pass through google.com/goto redirects (tests from July 2026), after which a practitioner saw his rank tracker report positions that a live check did not confirm. From about 2026-08-28 Google tested fully expanded AI Overviews for some queries, which push organic results further down (details in ai-search-and-geo). Both came about a week after the August 2026 spam update ended. When tracker positions or CTR moved from late August 2026, check Search Console position and clicks per query and the live result layout before naming the spam update as the cause. [D; S30, S31, S32]
- `UPD-081` Sites with scaled content were seen losing traffic before, between and after named spam updates over the past year, and a long-time search news reporter expects established spam systems to run continuously, with named updates only when Google changes or adds a system. A drop outside an update window does not rule out spam systems, and a drop inside one does not prove them. Check the publishing and link history either way. [D; S24]
- `UPD-082` Mobile organic results for local queries became much more dependent on the search location from mid-May 2026, overlapping the May 2026 core update, and stayed so through at least early August 2026 with a partial easing (Yext Research, details in local-and-international). When a local client's mobile organic ranks turned erratic in that window, check rankings from several locations before calling it a loss. [B; S27]
- `UPD-083` A local SEO agency names the June 2025, December 2025 and May 2026 core updates as the most damaging for local business sites, with domain-wide drops on sites that had published scaled AI content, and none of the sites it pruned in spring 2026 had recovered in the later 2026 updates. When a local client fell sitewide in one of those windows, check its publishing history before page-level fixes, and expect a long recovery. [D; S28]

## Disputes and unsettled questions

- `UPD-084` Do fixes show only at the next core update?: a semantic SEO consultant (the most repeated idea on his channel, many client graphs, no test) and several practitioners see big moves only at core updates and trajectories that persist between them, so a sound plan needs about six months or four to five core updates, and others report recoveries only at a later update. Google's core update doc says sites do not necessarily have to wait for an update, some changes show within days, smaller unannounced core updates happen between named ones, and site-wide reassessment can take months. Verdict: close to agreement: site-wide quality reassessments mostly land at named or unnamed core updates, page-level fixes (titles, internal links, intent fit) can show within weeks. Agent action: verify page-level fixes after 2 to 4 weeks and site-wide quality work at the next named core update plus one week, with a dated fix log and a baseline in Search Console performance data so either window can be judged. [C; S6, S12, S17, S44]
- `UPD-085` How long do updates take?: a German agency host averages core updates at about 12 to 13 days and spam updates at two to three days. The dashboard dates in this log show core updates since 2024 at about 6 to 45 days, spam updates from one day (March 2026) to about four weeks (August 2025), and the September 2026 spam update at about two weeks. Verdict: the dashboard, because averages hide the spread. Agent action: always use the dashboard start and end of the specific update, never an average. [A; S1, S45]
- `UPD-088` Did the December 2026 core update roll out alongside the December 2026 spam update?: the dashboard lists the core update only as an announcement of 2026-11-24 for release in December 2026, with no rollout entry by 2026-12-09, and a search news site still expected its start after the spam update had finished. Others assumed both ran in parallel. Verdict: no settled truth. Agent action: treat any before/after window that starts on or after 2026-12-08 as possibly confounded by both updates until the dashboard shows the core update's start and end, and check losses in that window against the spam policies before content quality. [A; S1, S10, S49]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2026-12-01 | Google Search Status Dashboard, ranking incidents history | Google | [link](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) |
| S2 | official | A | 2026-11-27 | Search Central documentation changelog | Google Search Central | [link](https://developers.google.com/search/updates) |
| S3 | official | A | 2024-03-05 | What web creators should know about our March 2024 core update and new spam policies | Google Search Central Blog | [link](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) |
| S4 | official | A, C | 2026-08-28 | Updating our site reputation policy | Google Search Central Blog | [link](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) |
| S5 | official | A | 2026-04-13 | Introducing a new spam policy for back button hijacking | Google Search Central Blog | [link](https://developers.google.com/search/blog/2026/04/back-button-hijacking) |
| S6 | official | A, C | 2025-12-09 | Google Search's core updates (smaller core updates) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/core-updates) |
| S7 | official | A | 2026-11-12 | Data anomalies in Search Console | Google Search Console Help | [link](https://support.google.com/webmasters/answer/6211453) |
| S8 | official | A | 2025-06-12 | Simplifying the search results page | Google Search Central Blog | [link](https://developers.google.com/search/blog/2025/06/simplifying-search-results) |
| S9 | practitioner | C | 2026-11-10 | Google November 2026 core update rollout coverage | Search Engine Journal | [link](https://www.searchenginejournal.com/google-november-2026-core-update/596614/) |
| S10 | official | A | 2026-11-24 | December 2026 core update (pre-announcement) | Google Search Status Dashboard | [link](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) |
| S11 | practitioner | C, D | 2026-11-27 | Google's November Core Update: Who Got Hit (And a December Update Is Already Coming) | Edward Sturm | [link](https://www.youtube.com/watch?v=CNTwDaQ2WcI&t=183s) |
| S12 | practitioner | C | 2026-11-21 | Google’s November Core Update Is Crushing AI Content Sites | Edward Sturm | [link](https://www.youtube.com/watch?v=kroDk8LuKtY&t=123s) |
| S13 | practitioner | C | 2026-11-28 | Google's Secret Site Quality Score: How Bad Pages Drag Down Your Whole Site | Edward Sturm | [link](https://www.youtube.com/watch?v=bg0fqIwCzN0&t=548s) |
| S14 | practitioner | C | 2026-11-25 | SEO Experts Are Hiding Their Best Tactics From AI | Edward Sturm | [link](https://www.youtube.com/watch?v=rmQpx5jPDpU&t=5322s) |
| S15 | practitioner | C | 2026-11-20 | He Bought a $200/Month Affiliate Site for $4K. It Hit $30K/Month | Edward Sturm | [link](https://www.youtube.com/watch?v=UrmfITafsc4&t=2663s) |
| S16 | practitioner | C | 2026-11-12 | Google Just Unleashed the November 2026 Core Update. Here’s Who It’s Coming For | Edward Sturm | [link](https://www.youtube.com/watch?v=JN080xtRPyI&t=45s) |
| S17 | practitioner | C | 2026-10-21 | Google’s AI Content-Killing Algorithm Is Coming (15-Year Recovery Expert Explains) | Edward Sturm | [link](https://www.youtube.com/watch?v=NztIlVnndy0&t=6783s) |
| S18 | practitioner | D | 2026-11-29 | Black Hat SEO: What's Still Working (and What Google Can't Stop) | Edward Sturm | [link](https://www.youtube.com/watch?v=lUKnt01jcuM&t=671s) |
| S19 | practitioner | C | 2026-09-24 | Google Just Dropped the Parasite SEO Penalty in Europe. Here's the Catch | Edward Sturm | [link](https://www.youtube.com/watch?v=NsptdY_L85A&t=183s) |
| S20 | practitioner | C | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=728s) |
| S21 | practitioner | D | 2026-10-10 | Parasite SEO: How Charles Floate Ranks Pages on Google.com Itself | Edward Sturm | [link](https://www.youtube.com/watch?v=clcy9RbjrXQ&t=428s) |
| S22 | practitioner | C | 2026-10-09 | How Long Does SEO Take? Google Finally Shares the Real Numbers | Edward Sturm | [link](https://www.youtube.com/watch?v=sRZizu5mi_c&t=121s) |
| S23 | practitioner | C | 2026-10-02 | Google's September 2026 Spam Update Phase 2 Hits (And Reddit's AI Translations Are Winning Again) | Edward Sturm | [link](https://www.youtube.com/watch?v=26JS6SyJUmA&t=123s) |
| S24 | practitioner | C, D | 2026-10-07 | Barry Schwartz: Google's War on AI Scrapers Is Breaking SEO Tools | Edward Sturm | [link](https://www.youtube.com/watch?v=wu_hOPmuDHE&t=731s) |
| S25 | practitioner | C, D | 2026-09-27 | Google's September 2026 Spam Update Is Here (And It Came With a Secret AI Spam Detector) | Edward Sturm | [link](https://www.youtube.com/watch?v=EkgJQlWtyFI&t=60s) |
| S26 | official | D | 2026-09 | The Synthetic Gap: Automating Forensic Investigation of "AI Slop" with the Scaled Abuse Forensics Examiner (SAFE) | Google Research | [link](https://research.google/pubs/the-synthetic-gap-automating-forensic-investigation-of-ai-slop-with-the-scaled-abuse-forensics-examiner-safe/) |
| S27 | study | B | 2026-09-04 | What Changed in Google's Mobile Organic Results in May? (location-specific organic SERP snapshots, January to August 2026) | Yext Research | [link](https://www.yext.com/research/articles/google-mobile-organic-results-may-2026) |
| S28 | practitioner | D | 2026-09-12 | Position #1 On Google Is Dead (8.1 Million Searches Prove It) | Edward Sturm | [link](https://www.youtube.com/watch?v=jIh1xEDAqZQ&t=3213s) |
| S29 | practitioner | C | 2026-09-06 | Google's August Spam Update: 4 Sites That Got Wiped Out (Glenn Gabe Case Studies) | Edward Sturm | [link](https://www.youtube.com/watch?v=OVskWvm9HKY&t=62s) |
| S30 | practitioner | D | 2026-08-26 | Confirmed: Google Search Rolling Out google.com/goto Tracking Parameters | Search Engine Roundtable | [link](https://seroundtable.com/google-search-goto-tracking-41957.html) |
| S31 | practitioner | D | 2026-08-28 | Google AI Overviews Pushing Searchers Into AI Mode, Drops Show More Button | Search Engine Roundtable | [link](https://www.seroundtable.com/google-ai-overviews-push-ai-mode-responses-41974.html) |
| S32 | practitioner | D | 2026-09-01 | Stop Panicking About Google's Goto Redirects. Build Your Own Tools Instead. | Edward Sturm | [link](https://www.youtube.com/watch?v=LlRTNxcCiv4&t=182s) |
| S33 | official | A | 2023-11-24 | Upcoming deprecation of Crawl Rate Limiter Tool in Search Console | Google Search Central Blog | [link](https://developers.google.com/search/blog/2023/11/sc-crawl-limiter-byebye) |
| S34 | practitioner | C | 2024-02-02 | Google Search officially retires cache link | Search Engine Land | [link](https://searchengineland.com/google-search-officially-retires-cache-link-437122) |
| S35 | practitioner | C | 2024-09 | Google cache is dead (cache: operator no longer works) | Search Engine Roundtable | [link](https://seroundtable.com/google-cache-dead-38112.html) |
| S36 | official | A | 2024-11-19 | Updating our site reputation abuse policy | Google Search Central Blog | [link](https://developers.google.com/search/blog/2024/11/site-reputation-abuse) |
| S37 | official | A | 2026-12-06 | Indexing API quickstart (spam detection, revoked access) | Google | [link](https://developers.google.com/search/apis/indexing-api/v3/quickstart) |
| S38 | practitioner | C | 2024-09-12 | Google Indexing API: submissions undergo rigorous spam detection | Search Engine Roundtable | [link](https://www.seroundtable.com/google-updates-indexing-api-spam-detection-38056.html) |
| S39 | official | A | 2026-12-04 | Crawling documentation changelog | Google | [link](https://developers.google.com/crawling/docs/changelog) |
| S40 | practitioner | C | 2025-09 | Google num=100 impact data | Search Engine Land | [link](https://searchengineland.com/google-num100-impact-data-462231) |
| S41 | official | A | 2026-12-06 | Spam policies for Google web search (site reputation abuse section) | Google Search Central | [link](https://developers.google.com/search/docs/essentials/spam-policies) |
| S42 | practitioner | D | 2026-12-02 | The AI SEO Tactic That's Backfiring on Google | Sterling Sky | [link](https://www.youtube.com/watch?v=bPNrKJpE2DQ&t=422s) |
| S43 | practitioner | D | 2026-05-19 | The Whitespark Local Update E31: Reddit and Socials in GBP, Google Personal Intelligence and AI Search | Whitespark | [link](https://www.youtube.com/watch?v=txJqdYo9NHg&t=1042s) |
| S44 | practitioner | C | 2024-03-11 | The Art of Convincing Search Engines for Re-Rankings (Ranking State Changing) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=TNwjEwDX-ik&t=974s) |
| S45 | practitioner | C | 2026-09-24 | Google Updates: Am I Affected? Search Camp 471 | Bloofusion | [link](https://www.youtube.com/watch?v=p2oxGpMqT20&t=184s) |
| S46 | practitioner | C | 2025-09-17 | How I Improved Rankings by 57% in 24 Hours | Nathan Gotch | [link](https://www.youtube.com/watch?v=12BnhcS3gsU&t=0s) |
| S47 | practitioner | C | 2025-11-13 | The Future of SEO: What Google Won't Tell You (But We Will) | Sterling Sky | [link](https://www.youtube.com/watch?v=N7DsxkyDuOI&t=497s) |
| S48 | official | A | 2026-12-09 | December 2026 spam update (incident) | Google Search Status Dashboard | [link](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) |
| S49 | practitioner | C, D | 2026-12-09 | Google December 2026 Spam Update Is Done Rolling Out | Search Engine Roundtable | [link](https://www.seroundtable.com/google-december-2026-spam-update-done-42721.html) |
| S50 | official | C | 2024-07-18 | English Google SEO office-hours from July 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=VuzvVnKSwV4&t=367s) |

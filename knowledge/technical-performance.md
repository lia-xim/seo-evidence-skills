---
topic: technical-performance
title: Technical performance and page experience
summary: Core Web Vitals including INP, mobile-first indexing, rendering limits, HTTPS and other page experience aspects, third-party scripts, and how much page experience realistically weighs in ranking, with open disputes.
last_reviewed: 2026-12-06
---

# Technical performance and page experience

Read this before you prioritise speed, Core Web Vitals, rendering or mobile work against
content or link work.

## Core Web Vitals (as of 2026-12-06)

- `PRF-001` The three stable Core Web Vitals are Largest Contentful Paint (good at 2.5 seconds or less), Interaction to Next Paint (good at 200 milliseconds or less) and Cumulative Layout Shift (good at 0.1 or less). [A; S1]
- `PRF-002` They are judged at the 75th percentile of real page loads, separately for mobile and desktop. A page passes only if all three are good. [A; S1]
- `PRF-003` Poor starts above 4.0 seconds for LCP, above 500 milliseconds for INP and above 0.25 for CLS. Between good and poor is "needs improvement". [A; S1, S5]
- `PRF-004` INP replaced First Input Delay as a Core Web Vital on 2024-03-12. INP measures the latency of all interactions, not just the first one. [A; S3]
- `PRF-005` Stable metrics change at most once a year and changes are announced. Reports of new thresholds in 2026 come from third parties and are not confirmed by Google as of the review date. [A; S1]
- `PRF-006` Search Console's Core Web Vitals report uses field data from the Chrome UX Report grouped by similar URLs. Pages without enough traffic have no field data. Lab tools (Lighthouse) help debugging but are not what Google uses. [A; S5]
- `PRF-007` A status flip between good and needs improvement in the report often means a value hovering at a threshold, not a real regression. Look at the field distribution and the 75th percentile trend before opening a task. [C; S32]

## How much page experience weighs

- `PRF-008` Google states that Core Web Vitals are used by its ranking systems, that good scores do not guarantee top rankings and that chasing perfect scores only for SEO may not be the best use of time. Other page experience aspects (HTTPS, no intrusive interstitials, mobile display, ad separation) do not directly help a site rank higher, though they make it more satisfying to use. Never sell HTTPS, interstitial or mobile fixes as ranking work, sell them as trust, conversion and access work. [A; S2]
- `PRF-009` Google states there is no single page experience signal or standalone page experience system, ranking systems look at a variety of signals that align with page experience, and Googlers say small Core Web Vitals gains do not show in rankings. [A; S2, S22]
- `PRF-010` Relevance comes first: Google shows the most relevant content even if its page experience is poor. Page experience helps most when many pages are similarly helpful. [A; S2]
- `PRF-011` Google announced HTTPS as a lightweight ranking signal in 2014, and the current page experience doc no longer names it as a direct ranking aid (see Disputes). HTTPS is a baseline requirement for every site (browser warnings, trust, referrer data), with no ranking promise. [A; S2, S20]
- `PRF-012` Practitioner correlation work and client data from several independent groups (a US testing panel, an enterprise agency, a German tool vendor's founder who recalls effects only for very slow sites, a German agency, a retold factor study) find no or tiny ranking effects of Core Web Vitals: a tiebreaker at most. This is practitioner work, not published studies. Expect conversions and engagement to gain more than rankings. [C; S30, S31, S32, S36, S37]
- `PRF-013` Fix poor first, needs improvement second. Moving from poor to good on a template with traffic is worth more than polishing pages that already pass, and beyond the good thresholds practitioners see little ranking gain: fix the templates that fail, then stop. [C; S2, S8, S9, S33]

## Mobile-first indexing

- `PRF-014` Google indexes and ranks with the mobile version of pages for practically all sites. Since 2024-07-05 Google crawls remaining sites with the mobile crawler too. [A; S4]
- `PRF-015` The mobile version must hold the same main content, structured data, titles, meta robots and links as desktop. Content missing on mobile is missing for Google. [A; S4]
- `PRF-016` Lazy-loaded content must load without user interaction such as a click. [A; S4]

## Rendering, resources and HTML size

- `PRF-017` Google publishes no fixed render timeout and calls its renderer patient, but the renderer does not click and runs stateless (fresh session, consent never accepted). [A; S22, S39]
- `PRF-018` Practitioner tests found content that appeared about 4 seconds (one long-running test site) or about 5 seconds (most of one consultant's small test setups) after load missing from the index. Keep content and links that must be indexed in the initial HTML or rendered within about 3 seconds without interaction, and verify with the crawled page of an indexed URL in URL Inspection, not only the live test. [D; S26, S28]
- `PRF-019` Inside a `picture` element Google Search indexes the `img` fallback src. [A; S38]
- `PRF-020` A base64 or blank placeholder in the `img` src hid all product images from image indexing in one practitioner test, and lazy-loading libraries that keep the real URL only in `data-src` can hide images too. Flag picture and img elements whose src is a placeholder in raw and rendered HTML. [D; S28]
- `PRF-021` Googlebot for Search reads the first 2 MB of an HTML file. 15 MB applies only to Google crawlers without their own limit, and each external CSS or JavaScript file has its own limit. Base64-inlined images, heavy inline scripts and large inline JSON can push content past 2 MB. Flag HTML above about 1.5 MB uncompressed and move inline data to external files. [A; S6, S21, S34]

## Fixing INP, LCP and CLS: what usually works

- `PRF-022` LCP: serve the main image or text block early, preload the LCP image, avoid lazy-loading it, cut server response time and render-blocking resources. [C; S1]
- `PRF-023` INP: break up long JavaScript tasks, defer non-critical third-party scripts, reduce work in event handlers and avoid large re-renders on interaction. [A; S7]
- `PRF-024` CLS: reserve space for images, ads and embeds with width and height or aspect ratio, and avoid inserting content above existing content. [C; S1]
- `PRF-025` Template-level fixes beat page-level fixes: one change to a template fixes every page that uses it. [C; S40, S41]
- `PRF-026` Give every third-party script an owner and a KPI, load it only on pages that need it and never synchronously in the head. One agency saw a global testing tag distort the very conversion test it served. List third-party scripts per template in the site audit and price each with request blocking in a lab run. [C; S30]

## Agent rules

- `PRF-027` Prioritise performance work by the traffic of affected templates and how far they are from "good", not by lab scores. [C; S5, S33, S42, S43]
- `PRF-028` Do not promise ranking gains from Core Web Vitals work. Name the user metric you expect to improve (field LCP, INP or CLS) and verify it in field data after 28 days, the window of the Chrome UX Report. [C; S5]
- `PRF-029` A content or relevance gap always outranks a performance gap in priority, unless the page is poor on Core Web Vitals and already ranks in the top 5. [C; S2]

## Practice notes (practitioner sources, 2026)

Tier C and D unless a Google source is named. Check each rule against the site audit and Search Console data before it drives a task.

- `PRF-030` Measure server response time (TTFB) and total blocking time separately from Core Web Vitals. Practitioners often find very poor values on sites that lost visibility and aim for a TTFB well under 600 ms. A claim that very slow TTFB can stop indexing is second hand and unverified. [C; S8, S9]
- `PRF-031` Compare raw and rendered HTML on JavaScript-heavy templates. Practitioners regularly find H1s that disappear after load and category pages whose header claims 45 products while the raw HTML links only 24. Links, headings and prices missing from raw HTML are invisible to crawlers that do not render, including most AI crawlers. Check that pricing and review content is in the raw HTML, because assistants search brand plus price and brand plus review. Prefer server-side rendering or static generation. [C; S10, S11, S12, S19]
- `PRF-032` After every release, run a rendered crawl with screenshots, check console errors and validate the head section. In one case a broken JavaScript loop left 900 pages blank for Googlebot while browsers hid the problem, and tracking pixels that break the head can push CSS and JavaScript out of it. [C; S8]
- `PRF-033` Page builders often put slider and dropdown text into bare divs and duplicate copy for mobile and desktop, so a platform switch can halve the indexed text. Before and after a CMS migration, compare rendered word counts, check URL Inspection, and search a unique phrase of seven or eight words in quotes to test whether hidden components are indexed. [C; S9]
- `PRF-034` Use one H1 per page, no heading tags for styling in navigation, sidebar or footer, and semantic landmarks (nav, main, footer). This helps parsers, AI agents and screen readers alike. Flag violations in the site audit. [C; S8]
- `PRF-035` Google indexes a video only when it is embedded on a watch page, a page whose main purpose is that single video. Videos that sit only inside articles can show as text or image results but not in video features. Check Search Console's video indexing report and create watch pages for videos that matter. [A; S13, S8]
- `PRF-036` Include a security sweep in health reviews: inventory all indexed subdomains for hacks and casino redirects, look for pages and outbound links the owner did not create, and check removal notices in Search Console. Practitioners report automated attacks, fake takedown notices and forgotten hacked legacy subdomains rising in 2026. [C; S14, S15]

## Disputes and unsettled questions

- `PRF-037` Is HTTPS still a ranking factor?: Google's 2014 announcement made HTTPS a lightweight signal applied to a small share of queries. Google's current page experience doc says aspects beyond Core Web Vitals do not directly help rank, and a practitioner panelist recalled HTTPS as no ranking factor at all (a misremembered 2014 post, but close to the current doc). Verdict: no settled truth on the current weight, Google's own documents moved from lightweight signal to no direct aid and no test isolates it, and either way the effect is too small to plan on. Agent action: keep HTTPS mandatory, report an HTTPS migration as security and trust work, and baseline clicks in Search Console performance data to catch migration damage, not to prove gains. [C; S2, S20, S29]
- `PRF-038` How much do Core Web Vitals weigh?: Google says they are used but small and that small gains do not show, and practitioner correlation work on several unrelated channels finds no or tiny effects, while one practitioner saw test pages that took about 25 seconds to load keep their positions. One practitioner reports drops of 20 to 40% within 48 hours after a site regressed from mostly good to poor, a single uncontrolled case. Verdict: the small-effect side is stronger for ranking gains, and a sudden severe regression usually comes with other breakage (blank renders, timeouts, 5xx) that explains drops better. Agent action: after a release that sharply worsens field LCP, INP or CLS, compare clicks per template against the 28 days before and check rendering and server errors in the same window before blaming Core Web Vitals. Treat a speed-related drop as D unless site data aligns it with a deploy. [C; S2, S8, S9, S22, S30, S31, S32, S37]
- `PRF-039` How long does Google's renderer wait?: one tool vendor's test site indexed only content present about 4 seconds after load (earlier about 20 seconds), a consultant's tests stopped at about 5 seconds in most setups and an agency guest says the same. Google states its renderer is patient, publishes no fixed timeout and describes a render queue without a pause. Verdict: no settled truth on the window, the practical observations point to a few seconds while Google's statement concerns queueing, not how long one render waits. Agent action: put a unique token into a delayed element on one test URL, check it after indexing with URL Inspection (crawled page) and a quoted-phrase search, and until tested keep critical content in the initial HTML. [C; S22, S26, S27, S28, S39]
- `PRF-040` Is text in tabs, accordions and `details` indexed and weighted fully?: Google's staff say content collapsed for usability is indexed and weighted normally under mobile-first indexing while critical information should stay visible. One tool vendor host claims text inside `details` is not indexed (own tests, not shown), a German agency host cites older two-page tests that suggest slightly less weight, and SearchPilot split tests went both ways: visible product facts instead of tabs gave about 12% more organic sessions (2020), a collapsed FAQ on category pages about 6% more (2022). Verdict: on indexing Google is stronger and the claim is checkable per site. On weight no settled truth, controlled tests disagree by page type. Agent action: search a quoted sentence from the collapsed block on two indexed URLs, and if it is missing check the raw HTML (content loaded on click is missing for Google and AI crawlers). Keep the main answer visible on load and test collapsing secondary blocks on a page group with a control group over 4 weeks. [C; S4, S16, S17, S18, S23, S24, S25, S35]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2024-10-31 | Web Vitals | web.dev (Google) | [link](https://web.dev/articles/vitals) |
| S2 | official | A, C | 2026-12-01 | Understanding page experience in Google Search results | Google Search Central | [link](https://developers.google.com/search/docs/appearance/page-experience) |
| S3 | official | A | 2024-03-12 | Interaction to Next Paint becomes a Core Web Vital on March 12 | web.dev (Google) | [link](https://web.dev/blog/inp-cwv-march-12) |
| S4 | official | A, C | 2024-07-05 | Mobile site and mobile-first indexing best practices (mobile crawling of remaining sites from 2024-07-05) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) |
| S5 | official | A, C | 2026-12-01 | Core Web Vitals report | Google Search Console Help | [link](https://support.google.com/webmasters/answer/9205520) |
| S6 | official | A | 2026-03 | Inside Googlebot: demystifying crawling, fetching, and the bytes we process | Google Search Central Blog | [link](https://developers.google.com/search/blog/2026/03/crawler-blog-post) |
| S7 | official | A | 2026-12-01 | Optimize Interaction to Next Paint | web.dev (Google) | [link](https://web.dev/articles/optimize-inp) |
| S8 | practitioner | C | 2026-10-21 | Google’s AI Content-Killing Algorithm Is Coming (15-Year Recovery Expert Explains) | Edward Sturm | [link](https://www.youtube.com/watch?v=NztIlVnndy0&t=5812s) |
| S9 | practitioner | C | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=608s) |
| S10 | practitioner | C | 2026-09-29 | AEO Companies Are Selling You 2016 SEO | Edward Sturm | [link](https://www.youtube.com/watch?v=T-tLaB7RaSw&t=3097s) |
| S11 | practitioner | C | 2026-11-13 | ChatGPT vs Claude vs Gemini for SEO: We Tested All 3 on Nike’s Site (One Was Terrible) | Edward Sturm | [link](https://www.youtube.com/watch?v=vuRS54KSHeI&t=1397s) |
| S12 | practitioner | C | 2026-11-10 | How to Build Viral Linkable Assets with Claude Code (Zero Coding Experience) | Edward Sturm | [link](https://www.youtube.com/watch?v=ULvVvU0fWj8&t=853s) |
| S13 | official | A | 2026-12-01 | Video SEO best practices (watch pages) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/video) |
| S14 | practitioner | C | 2026-11-20 | He Bought a $200/Month Affiliate Site for $4K. It Hit $30K/Month | Edward Sturm | [link](https://www.youtube.com/watch?v=UrmfITafsc4&t=3205s) |
| S15 | practitioner | C | 2026-11-29 | Black Hat SEO: What's Still Working (and What Google Can't Stop) | Edward Sturm | [link](https://www.youtube.com/watch?v=lUKnt01jcuM&t=1161s) |
| S16 | study | C | 2020-07-09 | Bringing content out of tabs (grocery product pages split test) | SearchPilot | [link](https://searchpilot.com/resources/case-studies/seo-split-test-lessons-bringing-content-out-of-tabs) |
| S17 | study | C | 2022-11-03 | Can FAQ content in a collapsible section harm SEO? (ecommerce category split test) | SearchPilot | [link](https://www.searchpilot.com/resources/case-studies/can-faq-content-in-a-collapsible-section-harm-seo) |
| S18 | practitioner | C | 2026-10-22 | Same Traffic, 25X the Money: How to Build Landing Pages That Convert | Edward Sturm | [link](https://www.youtube.com/watch?v=TOZQOyUxva8&t=669s) |
| S19 | practitioner | C | 2026-10-26 | Google Explains How It Understands Keywords (And How to Rank for More) | Edward Sturm | [link](https://www.youtube.com/watch?v=iyWdNu51Nuk&t=424s) |
| S20 | official | A, C | 2014-08-06 | HTTPS as a ranking signal | Google Search Central Blog | [link](https://developers.google.com/search/blog/2014/08/https-as-ranking-signal) |
| S21 | official | A | 2022-06-28 | Googlebot and the 15 MB thing (superseded for Search HTML by S6) | Google Search Central Blog | [link](https://developers.google.com/search/blog/2022/06/googlebot-15mb) |
| S22 | official | A, C | 2024-03-28 | Deciphering INP and Core Web Vitals, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=1408s) |
| S23 | official | C | 2024-11-21 | A discussion of UX for SEO, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=Epqm754Q6C4&t=1582s) |
| S24 | practitioner | C | 2025-06-10 | GSC Secrets: Domain Verification, Details Tag and the MC4 web spam filter | SEO Fight Club | [link](https://www.youtube.com/watch?v=Ajs-1zhDZVk&t=122s) |
| S25 | practitioner | C | 2026-03-26 | Eingeklappte Inhalte: Funktionieren die für SEO/GEO? Search Camp 432 | Bloofusion | [link](https://www.youtube.com/watch?v=b0tHL2iK2WM&t=244s) |
| S26 | practitioner | C, D | 2026-04-21 | SEO Testing vs Faith-Based SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=bG-Oj2rKru8&t=1971s) |
| S27 | practitioner | C | 2025-10-28 | CMS for SEO Truths, JavaScript Rendering SEO Risks and Google Main Content Detection | SEO Fight Club | [link](https://www.youtube.com/watch?v=v8f-QbpAWP0&t=307s) |
| S28 | practitioner | C, D | 2025-02-19 | Die Macht des Testens im technischen SEO, SEOPRESSO | SISTRIX | [link](https://www.youtube.com/watch?v=70SCnHnlNAo&t=303s) |
| S29 | practitioner | C | 2025-09-12 | Google Indexing Signals: Decoding the Primary Index | SEO Fight Club | [link](https://www.youtube.com/watch?v=BqHDO7iY2QU&t=2012s) |
| S30 | practitioner | C | 2024-01-04 | iPullRank Fireside Chat: Shut up. TechSEO Isn't Dead | iPullRank | [link](https://www.youtube.com/watch?v=qDot_BaEr5c&t=185s) |
| S31 | practitioner | C | 2026-11-01 | OMT Podcast #332: SISTRIX SEO Talk Round 18 | OMT | [link](https://www.youtube.com/watch?v=uVZPH93PphA&t=488s) |
| S32 | practitioner | C | 2026-02-26 | Ist deine Website technisch fit? Die 10 wichtigsten technischen SEO-Checks | Bloofusion | [link](https://www.youtube.com/watch?v=OvEvEO2Qrnc&t=667s) |
| S33 | practitioner | C | 2025-02-25 | How to Rank #1 on Google (SEO Checklist) | Nathan Gotch | [link](https://www.youtube.com/watch?v=cE8LzQg3G48&t=243s) |
| S34 | official | A | 2026-03-30 | Are websites getting fat? Page weight, HTML size and Googlebot limits explained | Google Search Central | [link](https://www.youtube.com/watch?v=kype1JQbrks&t=735s) |
| S35 | practitioner | C | 2026-03-03 | Ted Kubaitis Discusses MC4 | SEO Fight Club | [link](https://www.youtube.com/watch?v=9pkLM7j8-E0&t=2758s) |
| S36 | practitioner | C | 2024-01-23 | Episode 230: SEMRush Factor Study Part 2 | SEO Fight Club | [link](https://www.youtube.com/watch?v=moIGEca-3oc&t=3688s) |
| S37 | practitioner | C | 2024-10-29 | Episode 265: Core Web Vitals Myths, Entity Based SEO, and Negative SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=f2BOqW24n-c&t=977s) |
| S38 | official | A | 2025-08-21 | Lazy loading demystified | Google Search Central | [link](https://www.youtube.com/watch?v=XgkhNF1gDKA&t=609s) |
| S39 | official | A, C | 2025-12-18 | JavaScript SEO basics | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| S40 | practitioner | C | 2026-01-19 | Mehr SEO, aber nicht mehr Budget? So kann das gelingen! [Search Camp 413] | Bloofusion | [link](https://www.youtube.com/watch?v=wp32pBYNB0g&t=244s) |
| S41 | practitioner | C | 2023-04-20 | SEO Auditing Large Websites | Crawling Mondays | [link](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=121s) |
| S42 | official | C | 2024-06-13 | English Google SEO office-hours from June 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=MVH7Lk_zdbo&t=62s) |
| S43 | practitioner | C | 2021-07-22 | Eli Schwartz on Product-Led SEO | Growth Memo | [link](https://www.youtube.com/watch?v=MmNxtoAYGVQ&t=486s) |

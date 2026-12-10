---
topic: bottleneck-and-foundations
title: Bottleneck diagnosis and site foundations
summary: Tell from site data whether technical, content, on-page, authority, conversion, local proximity or brand demand holds a site back, weight the plan by it, check foundations every quarter and run migrations and site mergers safely.
last_reviewed: 2026-12-06
---

# Bottleneck diagnosis and site foundations

Read this before the weekly plan decides how much weight goes to content, on-page,
technical and link work, in the foundation check (first run in a site, then every
quarter) and before you plan a project of several linked tasks. Link value lives
in links-and-authority, structure rules in internal-linking-and-architecture, sizing in
opportunity-sizing.

## Name the bottleneck first

- `BOT-001` A site usually has one main limit at a time: technical (pages cannot be indexed), content (no page for the demand), on-page (a page exists but does not answer or present the query well), authority (pages fit the query but rank below stronger sites), or outside search: conversion (traffic arrives, leads do not), local proximity (the listing's location caps the pack) and brand demand (searchers prefer known names). Name the main limit, at most one secondary, and the numbers behind each, before you choose the mix of work. [C; S33, S34, S36, S37]
- `BOT-002` Google states that there is no secret to ranking first, that best practices only make crawling, indexing and understanding easier, and that many of them (clean structure, for example) have little immediate traffic effect because the right levers differ per site. Never present a best-practice fix as a ranking lever without site data that it is the limit. [A; S20, S21]
- `BOT-003` Check in this order and stop rejecting a cause only with data: technical, then content and intent, then on-page, then authority. Authority is the conclusion that remains after the others are ruled out, never the first guess. [C; S2]
- `BOT-004` Read the diagnosis from page and query rows, not from the property average. Average position is averaged over impressions, so new impressions at deep positions lower the property average even when no page lost a place. [A; S1]
- `BOT-005` Rising impressions with flat clicks and an average position beyond 20 mean the site is shown for more queries on pages few people reach. Click rates there are low in every published curve (see opportunity-sizing), so title and snippet rewrites cannot close the gap. It is a ranking question, not a snippet question. [B; S1, S10]

## The technical step

- `BOT-006` Google states that sites on common systems (WordPress, Wix, Squarespace, standard shop systems) are usually technically fine, and that the first check is a search for the brand and the domain. [A; S22]
- `BOT-007` Practice agrees that on standard CMS and shop systems technical SEO is rarely the biggest lever. Run the technical step there as a quick blocker check (silent killers, indexing gaps), not a full audit, unless the data shows indexing gaps. [C; S51, S54]
- `BOT-008` Google states that a technical audit covers what blocks crawling and indexing, groups findings by effort and impact, gives site-specific advice and ignores arbitrary tool scores. Text-to-code ratio is not used, valid HTML gives no ranking boost, and HTML errors matter only where machine-readable parts break. Drop tool warnings that do not block crawling, indexing or understanding of a page with demand. [A; S21, S23]
- `BOT-009` Silent killers, found by several independent channels on randomly audited sites: a staging noindex or `Disallow: /` left live, robots.txt blocks for search or AI crawlers, a plugin canonicalising every page to the home page, both www and non-www indexed, and redesigns that lost internal links or redirects. Check all five in every foundation check, before any content work. [C; S27, S32, S50, S57]
- `BOT-010` On large sites the usual blocker is URL bloat: filter combinations, parameters, variants, calendar and attachment pages that create crawlable URLs without demand (reported audits: 160,000 crawled URLs with 8,000 indexable, half a million parameter URLs against 560 indexed pages). Compare crawled, indexable and indexed counts from the site audit and Search Console, and reduce, unlink or noindex the excess before adding pages. [C; S43, S54]
- `BOT-011` Fix templates, not single warnings. Segment the site by page type and fix the template once (adding a generic searched word to title, description and H1 templates lifted thousands of pages in site clinics). The same 404 matters on a page with potential and not elsewhere. Group findings by template and state the expected impact per group. [C; S50, S51]

## Signals per bottleneck

- `BOT-012` **Technical.** Pages that should rank are missing from the index, excluded as duplicates, canonicalised to another URL, blocked or answer with an error. Check them with the URL inspection and the site audit. A technical cause that keeps important pages out comes before every other area. [A; S2, S3]
- `BOT-013` **Technical or update.** A drop across the whole site on one date, without a matching change in demand, points to a technical problem, a manual or spam action, or an algorithm update. Check the manual actions, the update log and the technical state before you plan content. [A; S2]
- `BOT-014` **Content.** Queries with demand that no own page serves (the content gap analysis), or impressions that land on a page of the wrong type for the intent (a blog post for a tool query, a product page for a how-to query). [C; S6]
- `BOT-015` **On-page.** Pages in the top 10 with a click rate below the low end of their position bucket (snippet), and pages at positions 4 to 20 whose intent fits but which leave out what the top results cover. [C; S59, S60]
- `BOT-016` **Authority.** All of these hold: many pages whose intent and page type match the top results sit at positions 11 to 50 for weeks, on-page changes on such pages did not move them, the own top 10 rankings are mostly long-tail or brand queries, and the pages that rank above have clearly more referring domains to the page and to the domain. Compare with backlink data and competitor data. An authority verdict without that comparison is a guess. [C; S11, S12, S13]
- `BOT-017` On head terms held by strong brands, on-page work alone rarely reaches page one. Size such gains at the low end and say why in the item. [C; S12, S13]
- `BOT-018` Once on-page work is competitive, referring domains to the page itself are often the cheapest authority lever (product pages outranked a large marketplace with about 25 referring domains to the page). [D; S29]
- `BOT-019` **Conversion.** Traffic arrives but leads do not: broken phone links or buttons, contact forms whose mails silently fail, forms that accept junk leads, no call to action on top landing pages. In one case a site ranked first for most service terms yet only about 20% of home page visitors went further. Test forms and phone links, the thank-you page and the confirmation mail, and list top organic landing pages without a call to action before planning traffic work. [C; S33, S37, S41]
- `BOT-020` **Local proximity.** Google states that local results depend on relevance, distance and prominence. [A; S26]
- `BOT-021` A listing ranks only within a radius set by business density and competition. When the rank grid is already mostly won, more SEO does little, and a new real, staffed location is the lever, named only to the human. [C; S34]
- `BOT-022` The city boundary Google draws decides "service plus city" rankings, so a pin just outside it blocks that city. Read the grid and the boundary before planning local work. [D; S34]
- `BOT-023` **Brand demand.** A site whose brand nobody searches competes against brands that searchers already prefer. Read branded impressions before sizing head terms (see Disputes). [C; S36, S42, S48]
- `BOT-024` For local businesses diagnose the pack and organic separately. Core and spam updates hit organic rankings while the same businesses' pack rankings held, even after organic losses of 90%, and links and penalties barely transfer to the pack. Keep two verdicts. [C; S35, S37]

## What the verdict changes in the plan

- `BOT-025` **Technical:** prerequisites and technical fixes first. Content work waits for pages that can be indexed. [C; S54, S61, S62]
- `BOT-026` **Content:** new pages from the content gap analysis lead, one page per search intent. [C; S6]
- `BOT-027` **On-page:** optimisation and snippet work on pages with impressions lead. [C; S54, S63]
- `BOT-028` **Authority:** stop adding informational pages that will only reach position 30 to 50. Weight the plan towards links from pages that already have clicks or external links to the money pages, a hub that collects links for many child pages, easier related pages that can rank now and then link up, and one linkable asset in a format that earns links (see links-and-authority). Link work names the asset, the audience that would link and the measurement (referring domains, referral visits, positions of the target pages), never a link count. [C; S11, S12, S14, S15]
- `BOT-029` **Conversion, local proximity, brand demand:** fix the lead path before buying traffic, report the location or brand ceiling to the human, and size search work at the low end until it moves. [C; S33, S34, S36]
- `BOT-030` Without a clear verdict, keep a balanced mix across technical, content, on-page and authority work and say that the diagnosis was open. [C; S64]
- `BOT-031` Repeat the diagnosis in every foundation check and after a confirmed core update. Record it with the numbers, so the next check can tell whether the limit moved. [C; S65, S66]

## Focus and order

- `BOT-032` Google states that owning several sites is no ranking problem but spreads effort until each site is mediocre. When a site runs several thin sites, recommend focusing effort on the strongest one. [A; S25]
- `BOT-033` Grow one site around one central topic and expand only through topics that bridge from the core. [D; S58]
- `BOT-034` Work one category or cluster at a time, bottom of the funnel first (brand, pricing, reviews, "best X for Y", alternatives, versus), in sprints of about 30 to 90 days. Give the weekly plan one focus cluster and move on when it shows clicks. [C; S27, S31]
- `BOT-035` Fundamentals come before AI visibility tactics: pages must be discoverable, crawlable, indexable and visible in server HTML, and in one practitioner's bot data non-indexable URLs almost never appeared in chatbots. Put speculative "AI readiness" work behind open fundamentals. [C; S38, S45]
- `BOT-036` Most projects stall on implementation, not diagnosis. Deliver the top five to ten issues by business value, each with expected impact, cost, a ready-to-ship fix and acceptance criteria, skip what the organisation will never change, and track whether each item shipped. [C; S41, S44]
- `BOT-037` Google states that some signals take months to change and recommends diversifying traffic sources meanwhile. [A; S24]
- `BOT-038` A site with most traffic on a few pages (one case: six pages carrying about 70%) or almost all traffic from organic search carries business risk. Report traffic concentration in the foundation check and name owned channels (email list, community) as the cushion. [D; S28]

## Time to effect

- `BOT-039` New content settles at its final position after about 6 to 8 weeks, title and description changes can show within days, a new domain needs about two years for contested head terms, organic programmes for new businesses often show proof only in year three, and pages already at positions 6 to 7 can reach the top three within a year. Set the verification window by change type, and never promise head-term results for a new domain within a year. [C; S36, S47]
- `BOT-040` Migrations: a redesign without URL changes settles in days to about two weeks, a full URL and structure change takes weeks to three to six months, and domain moves take longest (a retold study from third-party estimates: 523 days on average to regain traffic). Judge a migration only after these windows, against a benchmark with a floor agreed before launch. [C; S39, S53]

## Foundation check

Run it when you start work on a site, then every quarter, and after a
redesign or a site move.

- `BOT-041` **Home page.** The first screen says in plain words what the offer is, for whom, and where to go next, and links to the money pages and the main hubs. Google asks site owners to make it easy for people and search engines to understand what a site is about. Judge the rendered page, not the source: full-page screenshots at 390 and 1280 pixels wide, read as a first-time visitor. [C; S4, S6]
- `BOT-042` **Where authority lands.** Press and partner links often point to the home page alone. A home page that links only weakly to the money pages and hubs leaves that value on itself. Check with backlink data which pages hold the links, and give the home page plain, crawlable links into the hubs. [C; S5, S16, S17]
- `BOT-043` **Structure.** Money pages and hubs sit within three or four clicks of the home page. Each main topic has a hub page that lists and explains its child pages, and supporting pages link up to the money page they serve. Read click depth, orphans and hub coverage from the site audit's link analysis. [C; S4, S14, S15]
- `BOT-044` **Links into money pages.** Count the internal links each money page gets from indexed pages with clicks, whether they sit in the main content with descriptive anchors, and whether navigation reaches them. Google uses links and their anchor text to understand pages. [A; S5]
- `BOT-045` **Silent killers and conversion.** Run the five silent-killer checks, test forms, phone links, thank-you page and confirmation mail, and list top landing pages without a call to action. [C; S27, S33, S37, S41]
- `BOT-046` **Brand demand and concentration.** Record branded impressions over 12 months from Search Console performance data and the share of clicks on the top pages. [C; S28, S36]
- `BOT-047` **Competitors.** For three to five competitors of the recorded competitor set, compare the home page message (screenshots at the same widths), the hub structure from their sitemaps, and the referring domains to the domain and to comparable money pages. Never copy their pages. [C; S58, S67, S68]
- `BOT-048` Write one line per question with its data and the biggest weakness. A weakness that costs no measurable clicks or impressions goes into the report, not into work. [C; S23, S44, S59]

## Projects for large changes

- `BOT-049` A weakness that needs several changes in a fixed order (a new home page, a hub with its child pages, the restructure of a section) becomes one project: a goal, two to six linked tasks in order, and one measurement on the money pages it should lift. Size it from those pages' query rows like any other item. A project whose low end is below the noise waits. [C; S69]
- `BOT-050` Google states that after a move each old URL redirects permanently to its closest new equivalent, internal links are updated, and rankings can fluctuate for a while, so judge the result only once the changed pages are recrawled. Keep content that ranks and measure before and after. [A; S8, S9]
- `BOT-051` Changing URLs is the largest single cause of migration losses, and most unexplained shop crashes trace back to relaunches with missing redirects or lost content. Keep URLs and structure stable where possible, bring search requirements in at kickoff, flag any project with URL changes as high risk, and never launch shortly before the peak season. [C; S39, S49, S55, S56]
- `BOT-052` Minimum redirect set: every URL with a click in the last 16 months plus every URL with backlinks, each in one 301 hop to an indexable page that canonicalises to itself, built from Search Console and backlink data and tested on staging. Never send old URLs to the home page (treated like a soft 404 in practice). Keep legacy redirects for years: removing them years after a brand merger dropped rankings within days. [C; S40, S52]
- `BOT-053` On launch day check robots.txt first, then redirects, directives, sitemaps and tracking, and monitor for 30 days (up to 90): performance comparison, page indexing filtered by sitemap, crawl stats and leftover staging hosts. A staging `Disallow: /` pushed live is the recurring disaster, with recoveries from about eight weeks to six months or more. Run an automated pre-launch and launch-day check. [C; S49, S52, S57]
- `BOT-054` Merging real sites (a merged business, a consolidation of owned properties with matching content): check one to three years of link history, manual actions and traffic volatility first, merge one site at a time, and expect that a broader merged site may compete in a different topical set, so traffic does not simply add up. A penalised site redirected into a healthy one can import its problem. Recommend a merger only to the human, with this due diligence written out. [C; S40, S53]

## Grey tactics (only with human approval)

- `BOT-055` Google states that its expired domain abuse policy covers buying an expired domain and repurposing it mainly to manipulate rankings by hosting low-value content, and that link schemes are spam. [A; S7]
- `BOT-056` Expired or bought domains redirected into a site for their links. When used: hard niches, "skipping the sandbox". Google acts by algorithm and manual action, redirects of unrelated domains can lose their signals, and hosting unrelated low-value content on them is a documented violation. Whether redirects pass value is disputed. The full risk note lives in links-and-authority (Grey tactics) and the black boundary in spam-and-risk. Agents never buy, register or redirect a domain and mention the tactic only when the human asks or approves, with the safer alternative: one strong site, or taking over a real site of the same topic whose purpose continues. [C; S7, S18]
- `BOT-057` When authority is the limit and the human asks about buying a domain or a site, the agent only gives a recommendation. The one case to discuss is a real site of the same topic and audience whose purpose continues (for example a merged business), moved page to page with redirects. Before that, check its archive history, traffic curve, link profile and real brand demand, as spam-and-risk describes. A domain with a history of spam or mass AI content may not recover. [C; S7, S8, S18, S19]
- `BOT-058` Merging several owned sites into one to pool their history without a real merged business or matching content. When used: portfolio owners chasing combined authority. Risk: Google treats redirected signals by relevance, a demoted or penalised site imports its problem, and the merged site may lose the topical fit both had. Safer: focus effort on the strongest site and merge only what a real consolidation with matching content justifies (see Projects for large changes). [C; S25, S40, S53]
- `BOT-059` Moving a demoted site to a new domain to escape a demotion is listed in spam-and-risk. Google states that redirects pass signals, so the demotion can follow and the cause stays unaddressed. Do not propose it, fix the cause. [C; S9]

## Disputes and unsettled questions

- `BOT-060` Is brand demand a precondition for SEO?: brand awareness drives rankings and search work cannot create it, hundreds of branded searches a month is a good readiness sign, new small businesses should start with brand and ads, and sites without branded searches or returning visitors lose in core updates (several local, shop and semantic SEO practitioners, correlation and heuristics). New sites win on precise long-tail and bottom-of-funnel queries before they have a brand, and Google states a generic brand name becomes findable as users show they want it (two practitioner channels, Google video). Verdict: no settled truth on a threshold. The correlation is consistent across channels, the causal path is not shown, and the threshold is one person's heuristic. Agent action: record branded impressions as a foundation metric. When branded demand is near zero and competitor brands dominate head terms, size SEO at the low end, plan long-tail and bottom-of-funnel pages first, tell the human brand building outside search would raise the ceiling, and quote no threshold as fact. [C; S22, S27, S31, S36, S42, S48]
- `BOT-061` Are speed and technical scores a bottleneck?: load time is among the best-return tasks for small teams and tools flag performance scores as critical. Client data shows no measurable ranking effect from Core Web Vitals, a perfect PageSpeed score is no goal, and speed only has to avoid being clearly worse than the competition. Verdict: consensus that speed is a user and conversion matter first and a ranking bottleneck only when field data is poor and competitors are clearly faster (see technical-performance). Agent action: name speed as the bottleneck only when field data fails the Core Web Vitals thresholds on pages with demand and the top competitors pass, otherwise file it as a conversion or user item. [C; S30, S46, S54]
- `BOT-062` Map every URL or only the top pages in a migration?: map every legacy URL one to one, including subdomains, images and case or slash variants (several independent relaunch practitioners). One guest maps only the top 100 URLs and lets the long tail go. Verdict: map at least every URL with clicks or backlinks, top-100-only accepts a loss the long tail shows later. Agent action: use the minimum redirect set, and if the human limits the scope, state the clicks and linked URLs left out. [C; S40, S49, S52, S56]
- `BOT-063` Must a site keep publishing to hold rankings?: sites that stopped publishing lost crawl volume and queries, and the first pages published shape how a new site is judged (one semantic SEO consultant). Google states frequency is not a ranking factor, and the same consultant shows a niche site that kept growing without new content (see content-quality, Disputes). Verdict: no settled truth. Agent action: do not plan content for cadence alone. When a site loses queries after a long publishing pause, check whether competitors added fresher pages, and answer that gap. [D; S42, S43]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, B | 2026-12-01 | Performance report (Search results) | Google Search Console Help | [link](https://support.google.com/webmasters/answer/7576553) |
| S2 | official | A, C | 2026-12-01 | Debugging drops in Google Search traffic | Google Search Central | [link](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops) |
| S3 | official | A | 2026-12-01 | Page indexing report | Google Search Console Help | [link](https://support.google.com/webmasters/answer/7440203) |
| S4 | official | C | 2026-12-01 | SEO Starter Guide | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| S5 | official | A, C | 2026-12-01 | Link best practices for Google | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) |
| S6 | official | C | 2026-12-01 | Creating helpful, reliable, people-first content | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| S7 | official | A, C | 2026-11-23 | Spam policies for Google web search (expired domain abuse, link spam) | Google Search Central | [link](https://developers.google.com/search/docs/essentials/spam-policies) |
| S8 | official | A, C | 2026-12-01 | Site moves with URL changes | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) |
| S9 | official | A, C | 2026-12-01 | Redirects and Google Search | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/301-redirects) |
| S10 | study | B | 2026-11-30 | Google Organic CTR by Position: 2026 Study + AI Overviews | Advanced Web Ranking | [link](https://www.advancedwebranking.com/seo/organic-ctr) |
| S11 | study | C | 2026-11-18 | Backlinks on Autopilot: 535-Site Study (about 4,000 top link-earning URLs) | Zyppy Signal (Cyrus Shepard) | [link](https://signal.zyppy.com/p/seo-backlinks) |
| S12 | practitioner | C | 2026-11-06 | Can You Rank Without Backlinks? Kyle Roof's 3-to-1 Internal Link Rule | Edward Sturm | [link](https://www.youtube.com/watch?v=tedrgpMAWVk&t=301s) |
| S13 | practitioner | C | 2026-10-21 | Google's AI Content-Killing Algorithm Is Coming (15-Year Recovery Expert Explains) | Edward Sturm | [link](https://www.youtube.com/watch?v=NztIlVnndy0&t=4359s) |
| S14 | practitioner | C | 2026-10-27 | The Backlinks Worth Paying $2,000 For (w/ Ilias ISM) | Edward Sturm | [link](https://www.youtube.com/watch?v=5NRS4ibsMKg&t=2554s) |
| S15 | practitioner | C | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=4679s) |
| S16 | practitioner | C | 2026-10-14 | Elon Musk's Grokipedia Just Lost 97% of Its Google Traffic. Here's Why | Edward Sturm | [link](https://www.youtube.com/watch?v=9AwTxWy4BrU&t=483s) |
| S17 | practitioner | C | 2026-09-15 | SaaS Link Building: Why One Listicle Placement Is Worth $1,000 | Edward Sturm | [link](https://www.youtube.com/watch?v=yUlBVXJI3Zs&t=242s) |
| S18 | practitioner | C | 2026-11-20 | He Bought a $200/Month Affiliate Site for $4K. It Hit $30K/Month | Edward Sturm | [link](https://www.youtube.com/watch?v=UrmfITafsc4&t=2723s) |
| S19 | practitioner | C | 2026-11-21 | Google's November Core Update Is Crushing AI Content Sites | Edward Sturm | [link](https://www.youtube.com/watch?v=kroDk8LuKtY&t=486s) |
| S20 | official | A | 2024-09-25 | Google Trends for SEO (opening on ranking best practices) | Google Search Central | [link](https://www.youtube.com/watch?v=63WH3rLuq2k&t=0s) |
| S21 | official | A | 2024-08-21 | English Google SEO office-hours from August 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=Fj42gKDQxYI&t=1036s) |
| S22 | official | A, C | 2025-07-10 | SEO for small businesses | Google Search Central | [link](https://www.youtube.com/watch?v=BKDymFYpvL8&t=431s) |
| S23 | official | A, C | 2025-11-06 | How to perform a technical SEO audit | Google Search Central | [link](https://www.youtube.com/watch?v=aLWQqlpwHK8&t=61s) |
| S24 | official | A | 2022-06-29 | How to SEO optimize your ecommerce website (8 Tips) | Google Search Central | [link](https://www.youtube.com/watch?v=sGyZqUs9XqA&t=610s) |
| S25 | official | A, C | 2024-04-18 | English Google SEO office-hours from April 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=byZyonmPTLo&t=0s) |
| S26 | official | A | 2026-12-06 | Tips to improve your local ranking on Google | Google Business Profile Help | [link](https://support.google.com/business/answer/7091) |
| S27 | practitioner | C | 2025-05-14 | 17 Years of Brutally Honest SEO Advice | Ahrefs | [link](https://www.youtube.com/watch?v=KgAyQoLYUEo&t=61s) |
| S28 | practitioner | C, D | 2025-07-02 | Their $800K Business Runs on Google. One Move Might Kill It | Ahrefs | [link](https://www.youtube.com/watch?v=qYE0AyBoCuY&t=304s) |
| S29 | practitioner | D | 2024-06-25 | SEO Fight Club Episode 248 | SEO Fight Club | [link](https://www.youtube.com/watch?v=lkNM78MHeHI&t=2640s) |
| S30 | practitioner | C | 2024-01-23 | SEO Fight Club Episode 230: SEMRush Factor Study Part 2 | SEO Fight Club | [link](https://www.youtube.com/watch?v=moIGEca-3oc&t=3688s) |
| S31 | practitioner | C | 2025-04-25 | Google is Stealing Your Traffic (New SEO Plan) | Nathan Gotch | [link](https://www.youtube.com/watch?v=81frelcbxJQ&t=303s) |
| S32 | practitioner | C | 2024-06-20 | Free Local SEO Course | Nathan Gotch | [link](https://www.youtube.com/watch?v=s2iwkXh_pmo&t=1217s) |
| S33 | practitioner | C | 2025-10-28 | The On-Page SEO System I'd Use for Google and ChatGPT | Nathan Gotch | [link](https://www.youtube.com/watch?v=4tqCKkGilXI&t=1336s) |
| S34 | practitioner | C, D | 2026-08-19 | We Audited 500+ Google Listings | Sterling Sky | [link](https://www.youtube.com/watch?v=wCr7g-z4hFs&t=275s) |
| S35 | practitioner | C | 2026-06-03 | Google Just Deleted 90% of Their Traffic | Sterling Sky | [link](https://www.youtube.com/watch?v=JruqCSIVLvU&t=395s) |
| S36 | practitioner | C | 2025-11-13 | The Future of SEO: What Google Won't Tell You (with Lars Lofgren) | Sterling Sky | [link](https://www.youtube.com/watch?v=N7DsxkyDuOI&t=3189s) |
| S37 | practitioner | C | 2024-01-17 | Establishing and Analyzing Baseline SEO Rankings (Ep. 5) | Whitespark | [link](https://www.youtube.com/watch?v=CARIS1gN_T4&t=182s) |
| S38 | opinion | C | 2026-02-28 | Google AI Overviews: Get LLMs to Recommend You (with Chris Munch) | James Dooley | [link](https://www.youtube.com/watch?v=LVonYWjrUYw&t=1033s) |
| S39 | practitioner | C | 2024-03-13 | Website Migrations and Replatforms: How SEOs Lead with Confidence | iPullRank | [link](https://www.youtube.com/watch?v=icnwUTvFBXU&t=487s) |
| S40 | practitioner | C | 2024-01-04 | The Business of Consolidating a Website | iPullRank | [link](https://www.youtube.com/watch?v=lvlUseuVDfw&t=1216s) |
| S41 | practitioner | C | 2020-09-09 | Making enterprise SEO work (with Jared Gardner) | Growth Memo | [link](https://www.youtube.com/watch?v=VnkZ577087w&t=3032s) |
| S42 | practitioner | C, D | 2024-03-13 | Positive Ranking State: 35 SEO Projects' Performance | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=IFIcVnzd74E&t=307s) |
| S43 | practitioner | C, D | 2024-10-24 | SEO for Finance Niche (HCU Affected Exact Match Domain) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=kA2JmdJ7bUE&t=977s) |
| S44 | practitioner | C | 2023-04-20 | SEO Auditing Large Websites | Crawling Mondays | [link](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=908s) |
| S45 | practitioner | C | 2026-08-23 | Technical Optimization for AI Search (GEO, AEO) | Crawling Mondays | [link](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=365s) |
| S46 | practitioner | C | 2025-02-06 | SEO Success in 2025: How to Properly Prioritize Your Tasks | Seokratie | [link](https://www.youtube.com/watch?v=z66wubwZQr4&t=140s) |
| S47 | practitioner | C | 2024-06-27 | Dauer SEO: Wann und wie schnell siehst Du Resultate | Seokratie | [link](https://www.youtube.com/watch?v=8A6DByr_pm0&t=121s) |
| S48 | opinion | C | 2021-08-11 | Online Shop SEO: Darum rankt Dein Online Shop nicht | Seokratie | [link](https://www.youtube.com/watch?v=FFvoKF73d3w&t=182s) |
| S49 | practitioner | C | 2021-05-14 | Website Relaunch: What steps should you keep in mind? | SISTRIX | [link](https://www.youtube.com/watch?v=YDpLxBVOld4&t=2065s) |
| S50 | practitioner | C | 2025-12-16 | AI Search, Content Shift and Brand Battle: SEO Strategies 2026 (agency panel) | SISTRIX | [link](https://www.youtube.com/watch?v=KntaNyPVnpY&t=123s) |
| S51 | practitioner | C | 2025-09-15 | Das ist gut für SEO! NEIN! (Search Camp 388) | Bloofusion | [link](https://www.youtube.com/watch?v=e8KSA1LO3Fc&t=246s) |
| S52 | practitioner | C | 2024-04-17 | 301-Umleitungen prüfen: Der wichtigste Relaunch-Skill | Bloofusion | [link](https://www.youtube.com/watch?v=DwI0toGu1zU&t=796s) |
| S53 | practitioner | C | 2025-02-17 | SEO + Relaunch + Domain-Wechsel: Wie kann das gelingen? (Search Camp 363) | Bloofusion | [link](https://www.youtube.com/watch?v=Nwq0i4KQsVo&t=430s) |
| S54 | practitioner | C | 2025-01-27 | Learnings aus 10 Jahren SEO: Pragmatisches SEO (Nora Taubert) | OMT | [link](https://www.youtube.com/watch?v=4P9mOPGhua0&t=182s) |
| S55 | practitioner | C | 2024-09-10 | Top 10 SEO Fehler in Online Shops (Mario Träger) | OMT | [link](https://www.youtube.com/watch?v=-HmjIh6cs1E&t=975s) |
| S56 | practitioner | C | 2025-01-07 | Relaunch NEU denken (Uwe Roll und Juliana Schmidt) | OMT | [link](https://www.youtube.com/watch?v=1oE24Dl_eag&t=3337s) |
| S57 | practitioner | C | 2024-01-04 | Shut up. TechSEO Isn't Dead. (Fireside Chat) | iPullRank | [link](https://www.youtube.com/watch?v=qDot_BaEr5c&t=2130s) |
| S58 | opinion | C, D | 2024-11-04 | Technical SEO and Semantic SEO with Koray Tuğberk Gübür | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=5PAoIhyalsg&t=613s) |
| S59 | practitioner | C | 2024-09-23 | SEO-Audits in Practice (Rico Melzer) | OMT | [link](https://www.youtube.com/watch?v=i7iIW4CJbZQ&t=2548s) |
| S60 | practitioner | C | 2025-09-22 | The SEO Audit Process I'd Use in 2026 | Nathan Gotch | [link](https://www.youtube.com/watch?v=hDBsQTK7VTc&t=1638s) |
| S61 | official | C | 2024-08-22 | Working with the Search Console API \| Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=ZFEYYmJjJ94&t=370s) |
| S62 | practitioner | C | 2026-02-03 | AI Search, SEO, and Conversion Strategy in Higher Education - Ray Martinez - Inside SEO Week | iPullRank | [link](https://www.youtube.com/watch?v=mr4xAJZgu4w&t=429s) |
| S63 | practitioner | C | 2021-02-05 | Nigel Stevens on SEO data, forecasting, and agency value | Growth Memo | [link](https://www.youtube.com/watch?v=wdsVM-F34WY&t=1880s) |
| S64 | doctrine | C | 2026-12-09 | Method decisions: open diagnosis | SEO Evidence Skills maintainers | [link](https://github.com/lia-xim/seo-evidence-skills/blob/main/sources/doctrine/method.md#open-diagnosis) |
| S65 | practitioner | C | 2021-03-01 | SEO Project Management for Agencies: How to Successfully Manage an SEO Process as an Agency | Crawling Mondays | [link](https://www.youtube.com/watch?v=q_CSuBqYkZI&t=1762s) |
| S66 | practitioner | C | 2026-11-29 | SISTRIX SEO Talk Round 19 (Johan von Hülsen, Markus Hövener & Julia Weißbach) \| OMT Podcast #336 | OMT | [link](https://www.youtube.com/watch?v=KiFMnCNTDYg&t=786s) |
| S67 | practitioner | C | 2024-12-17 | SEO for 2026: The Complete Guide | Nathan Gotch | [link](https://www.youtube.com/watch?v=FC-bF9_FN9M&t=848s) |
| S68 | practitioner | C | 2025-02-11 | SEO Fight Club Ep 276 AI Answer Spoilers: Featured Snippets, Website Migration, Video Strategies | SEO Fight Club | [link](https://www.youtube.com/watch?v=3pbSbnp-xFs&t=1288s) |
| S69 | practitioner | C | 2025-03-31 | Cultivating Momentum for Large SEO Projects with Ruth Burr Reedy - SEO Week | iPullRank | [link](https://www.youtube.com/watch?v=j7afWKY5zHc&t=551s) |

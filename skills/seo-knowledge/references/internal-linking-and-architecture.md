---
topic: internal-linking-and-architecture
title: Internal linking and site architecture
summary: Crawlable links and menus, noindex and pagination effects, hubs, home page links, orphan pages, click depth, anchor text, links to money pages, folders versus subdomains, pruning, faceted navigation and variants, with open disputes.
last_reviewed: 2026-12-06
---

# Internal linking and site architecture

Read this before you add, move or remove internal links, change navigation, build a
hub, change folders or hosts, or remove pages.

## Links Google can follow

- `ARC-001` Google follows links in `<a>` elements with an `href` attribute. Links made only from JavaScript click handlers, buttons or non-href elements may not be found, and Googlebot does not click or hover. [A; S1, S6]
- `ARC-002` Menus built from scripts, country switchers built as forms and flyouts that insert links only after a click or hover can hide whole sections. Reload a template, search the DOM for a target path before interacting, and flag every menu or filter link that is missing. [C; S44, S45]
- `ARC-003` Links in rendered HTML count once Google renders the page, but links in the initial HTML are found faster and more reliably. [C; S6]
- `ARC-004` Every page you want indexed needs at least one crawlable link from another indexed page. A sitemap helps discovery, but does not replace links. [A; S1, S4]
- `ARC-005` Google's staff say a page kept on noindex for a long time eventually drops out and its links may stop counting, and links on pages blocked by robots.txt barely help discovery. [A; S31]
- `ARC-006` Practitioners report long-term noindex,follow on paginated pages acting like nofollow. Never noindex or block categories, hubs, tag pages or pagination that are the only path to their items. Noindex only leaf pages with no linking job. [C; S34, S36]
- `ARC-007` Google states that paginated pages need their own crawlable URL, a self-referencing canonical and real `href` links, also behind "load more". Canonicalising page 2 onwards to page 1 hides the items listed there. [A; S28]
- `ARC-008` Linear pagination on a large archive can push the last items twenty or more clicks deep. Add category, date or topic entry points. [C; S34, S46]

## Anchor text

- `ARC-009` Google uses anchor text to understand the target page. Use descriptive, concise anchors that tell users what they will get. Avoid "click here" and avoid stuffing keywords into anchors. [A; S1]
- `ARC-010` Use descriptive anchors that fit the sentence and avoid generic ones. Whether one consistent anchor or varied anchors work better is untested on any given site (see Disputes). [C; S1]
- `ARC-011` The text around a link adds context. A link inside a relevant sentence is more useful than one in a generic block. [A; S1]

## Hubs, depth and structure

- `ARC-012` Organise content so users and crawlers can find it: a clear hierarchy, navigation and breadcrumbs that reflect it. [A; S2]
- `ARC-013` Important pages should be few clicks from the homepage, usually within three or four. Googlers have said click depth matters more than URL folder structure. Practitioners flag indexable pages deeper than three clicks and pages with fewer than about five unique internal inlinks, while one agency calls a fixed five-click limit folklore: use these as audit flags, never as hard targets. [C; S34, S37]
- `ARC-014` A hub lists and explains the pages of a topic and links to each of them, and each child links back to the hub. Hubs earn their place by helping users choose, not by adding URLs. [C; S21]
- `ARC-015` Google's staff say the home page is almost always the most important page and that linking a new page from it gets it crawled sooner, while a sitemap only says a URL exists. Link launches and priority pages from the home page or main hubs for their first weeks. [A; S30]
- `ARC-016` Pages linked from strong pages (homepage, main navigation, pages with many external links) are discovered and refreshed sooner and tend to rank better. [C; S30, S35]
- `ARC-017` Single-client tests show links from strong pages as a cheap lever: removing links from a strong page dropped the linked pages (one from position 1 to 3), one link from an authority page doubled another page's traffic, and trimming menus to lead-driving pages raised traffic to the remaining pages by 40% and 89% in two cases, without controls or published timeframes. Change one link source at a time, record it in the task and compare positions and clicks after 2 to 4 weeks. [D; S35]
- `ARC-018` Template link budgets: in an agency sample of about 1,700 German shops about 45% kept menu plus footer links under about 200, a few exceeded 1,000. There is no documented cap, but very many template links flatten priority. Report template link counts per page type and the unique inlinks of each category, and lift under-linked categories that carry demand. [C; S36]
- `ARC-019` Breadcrumb navigation helps users and gives Google a clear parent path. [A; S2]

## Folders and hosts

- `ARC-020` For new builds keep a blog, guide hub or tool section in a folder of the main domain. Several unrelated channels report that separate blog domains or subdomains split authority and that consolidating into a folder helped (see Disputes for Google's position). [C; S32, S33, S34, S41]
- `ARC-021` Keep content types (products, blog, glossary, programmatic sets, third-party content) in separate folders. Update hits tend to stay inside one folder, and clean folders make segmentation, risk isolation and removal easy. [C; S17, S18]
- `ARC-022` One practitioner reports that URLs more than one folder deep perform worse, while Googlers have said click depth matters more than folder structure. Never restructure existing URLs for this. At most prefer flat URLs on new sites and keep the hierarchy in menus and breadcrumbs. [D; S14]

## Orphan pages

- `ARC-023` An orphan page has no internal links. Google may still know it from a sitemap or external links, but it gets crawled less and is weighted as unimportant. [C; S4, S24]
- `ARC-024` For each orphan: link it from its parent and related pages if it has a job, merge it into a better page if it duplicates one, or remove it if it has no job. [C; S24, S51]
- `ARC-025` Find orphans by comparing the sitemap and Search Console pages with the crawled link graph. [C; S33, S52, S53]

## Linking to money pages

- `ARC-026` Supporting articles should link to the most relevant product, service or category page where a reader would want it. That passes context and users. [C; S12, S54]
- `ARC-027` Commercial pages may link back to the best supporting evidence (guides, case studies, comparisons) where it helps the buyer decide. [C; S55, S56]
- `ARC-028` Informational assets (tools, data, guides), high-traffic informational pages and pages that just earned external links are the best sources for contextual links to commercial or new pages: they earn links far more easily than commercial pages and low-intent readers lose little from an extra link. Build external links to category pages rather than product URLs, which disappear and leave 404s or redirect chains. Find sources with Search Console performance data and backlink data. [C; S12, S13, S20, S43, S47, S48]
- `ARC-029` Do not add the same block of money-page links to every page. Sitewide identical link blocks add little and dilute the signal of contextual links. [C; S8, S57]
- `ARC-030` Count your links honestly: a few relevant contextual links beat many automated ones. There is no documented ideal number of links per page. [C; S25, S57]

## Changing links and URLs

- `ARC-031` When a URL changes, redirect the old URL with a permanent redirect (301 or 308) to the closest equivalent and update internal links to the final URL. Google says redirects lose no PageRank, so the fix is about crawl efficiency and clean signals. [A; S7]
- `ARC-032` Internal links to redirects or 404s are standard audit findings (one site had a contact link redirecting on 174 pages, one shop 14,000 internal 301 URLs). Rewrite internal links to final 200 URLs after every URL change and strip tracking parameters from internal links. [C; S33, S37]
- `ARC-033` Do not redirect unrelated pages to a hub or the homepage just to avoid a 404. Google may treat that as a soft 404. [A; S5, S42]
- `ARC-034` Keep internal links pointing to the canonical URL, not to parameter, tracking or non-canonical variants. [A; S1]

## Pruning

- `ARC-035` Remove or merge pages by their job, not by traffic alone. A page with little traffic may hold links, serve customers or support a conversion path. [C; S58, S59]
- `ARC-036` Merge near-duplicates with a redirect to the stronger URL, noindex utility pages users need but searchers do not, and return 404 or 410 for pages with no job and no links, never an empty or thin page with status 200 (a soft 404 that keeps being crawled). [A; S5, S7]
- `ARC-037` After pruning, point every internal link that went to a removed URL at the closest equivalent page, or remove it. Never use the home page as a catch-all. [C; S42, S53, S60]

## Faceted navigation and variants

- `ARC-038` Facets (filters, sorting, parameters) can create near-infinite URL combinations that waste crawling and dilute signals. [A; S3]
- `ARC-039` If facet URLs need not appear in Search, block them from crawling with robots.txt or use URL fragments that Google does not crawl. Canonical tags and nofollow are weaker controls, because Google must still crawl the URLs. [A; S3]
- `ARC-040` A robots-blocked facet URL cannot pass or consolidate signals, so facet URLs with external links or demand need a canonical or an indexable page instead. Filter links meant only for users can be non-crawlable controls (fragments, buttons) for users and bots alike. Serving different links to Googlebot than to users is cloaking, black and recognition only (see spam-and-risk). [C; S3]
- `ARC-041` If some facet combinations have real search demand (for example a brand plus category), give them clean, static, indexable URLs with unique content and link to them deliberately. [C; S3]
- `ARC-042` Sort parameters never get an indexable page and canonicalise to the parent. Attribute facets (colour, brand, fit) get a self-canonical, optimised and linked page only with real search demand and enough products (practitioners suggest at least three to five, without data). A facet canonicalised to its parent cannot rank for the facet query. Re-check facet index rules at least every six months. [C; S38, S46, S49]
- `ARC-043` A large German retailer's controlled split test (about 50,000 product pages with about 200,000 variants) found that indexing selected colour and storage variants as own URLs raised the test group's organic traffic by about 15 to 16% against control without cannibalising the main pages, with internal links still pointing at the main product. Consider variant URLs only where they target searches the main title does not cover, and test on a product group with a control group. [C; S39]
- `ARC-044` Return 404 for facet combinations without results instead of empty pages with status 200. [A; S3]
- `ARC-045` Crawl efficiency matters mostly for large sites. A site with a few thousand pages that are crawled the day they appear has no crawl budget problem. [A; S5]

## Agent rules

- `ARC-046` Add links where a reader of the source page would want them, with descriptive anchors. Record which links you added in the task. [C; S1, S25]
- `ARC-047` Every new page ships with at least two relevant internal links to it and is listed in the sitemap. [C; S22]
- `ARC-048` Never remove navigation or many links in one change without a measurement plan. Check that each removed link had no job first. [C; S35, S45]

## Practice notes (practitioner sources, 2026)

These rules are tier C or D. Record each link change in the task and compare positions before and after.

- `ARC-049` Choose internal link sources for a priority page among pages with real organic clicks, and place the links in the main content flow where readers want the next step. Several practitioners report that links users actually click carry more weight and that sprinkling links from every page does not lift weak pages. Google has not confirmed a click-based weighting. An expired Google patent family on ranking documents by user behaviour describes weighting links by the predicted probability that they are selected, and a site owner who tracked clicks per internal link reports only a correlation with ranking gains. A patent shows a described method, not its use, so never present click weighting as fact, and never try to raise link clicks artificially (see spam-and-risk). A quick source list for one target query: the site's pages that already get impressions for that query (query filter in Search Console performance data), or that appear when you search the domain together with the quoted term. Link the most relevant sentence on each of them to the one page that best answers the query, not to a generic page. Verify with page clicks in Search Console performance data and the internal link graph in the site audit. [C; S8, S9, S10, S11, S20, S25, S27]
- `ARC-050` Category, location and service hubs that link to all their children spread authority through large sites, and external links pointed at a hub reach the pages it lists. Point link building at hubs when many child pages need support. [C; S14]
- `ARC-051` When a site lacks authority for a competitive term, build closely related, easier pages first (from queries an existing page already gets impressions for that share words with the target), let them rank, then link them to the target with descriptive anchors. [C; S11, S12, S14, S26]
- `ARC-052` One tester estimates that three internal links of a given strength equal one external link of that strength, and builds silos of supporting pages that link to each other and up to the target. Treat the ratio as a heuristic without published data. [D; S12, S14]
- `ARC-053` Link rotation (link from a ranking page to a weak page until it ranks stably, then move the link to the next weak page) is reported to hold the first target's position if users are satisfied. Untested in controlled form, so try it on a few pages with a measurement plan only. [D; S15]
- `ARC-054` On category pages, link from the body copy and from visible editorial blocks (shop by goal, related categories) to sub-categories instead of relying on filters. In one comparison of three brand sites, the site that did this outranked the others, which is correlation, not proof. [D; S16]
- `ARC-055` A practitioner cites an unpublished internal linking test that found no harm from many added links and more effect from links placed higher in the main content. A forum post by a site owner who reports about 50,000 USD of tests on 15 content sites over one year, without a control group, describes the same: no ranking decline after going from three or four to over 20 body links per page, and more value for the link placed first among the page's internal links, wherever in the body that is. He picks link targets by topical similarity across the whole site rather than by shared category or tag, and the gain he quantifies is ad revenue per thousand views, not rankings. Treat all of it as hypotheses: place key links first among a page's internal links where readers want them, choose targets by topic, and measure clicks and rankings on a few URLs before adding links at scale. [D; S20, S27]
- `ARC-056` Before adding sitewide footer or template links whose anchors name regulated products (medicines, for example), check what every page then appears to sell. In one case such links made all pages look like they sold those products and Google Ads kept rejecting the client's ads for those terms. Links that are visible to crawlers but hidden from users fall under the hidden links policy (black, see spam-and-risk). [D; S19]
- `ARC-057` Removing the self-linking last item of the breadcrumb on retail product listing pages cost about 5.5% organic traffic in a SearchPilot split test (2024). SearchPilot suspects that the breadcrumb markup still listed the removed link, so markup and visible trail disagreed. Change the visible breadcrumb and its BreadcrumbList markup in the same release, and test breadcrumb removals on commercial templates against control pages, even though some practitioners dislike breadcrumbs on landing pages. [C; S23, S24]
- `ARC-058` Keep outgoing internal links on bottom-of-funnel landing pages few, so the call to action keeps the clicks, and put link building for other pages on informational pages instead. One practitioner keeps such pages deliberately minimal for this reason. This narrows the rule above that commercial pages may link to supporting evidence: keep only links that help the buyer decide. Compare conversion rate and clicks on the call to action before and after removing links with web analytics. [D; S25]

## Disputes and unsettled questions

- `ARC-059` Subdomain or subfolder?: a Googler who worked on the systems says subdirectories versus subdomains make no difference for Search, another said in 2017 that Search handles both equally well, and a Googler reportedly said at a 2019 conference that subdomains are sometimes treated as part of the main site and sometimes not. An enterprise agency, a German audit consultant, a podcast host (one anecdote of 37 times the revenue), a German agency host who sees links between own domains largely discounted, a tool vendor panel and a local agency report gains from consolidating into folders, from experience without a controlled test, while a reverse-proxied hosted shop moved into a folder lost traffic and location subdomains were cited heavily in one vendor's AI data. Verdict: no settled truth. The practitioner consensus is broad, but every reported gain came with a consolidation that also changed links and content, and Google's statement concerns how Search treats a host, not link equity between separately branded sections. Agent action: default to a folder for new sections since it costs nothing, never move an existing subdomain only for this, and if a move is planned anyway treat it as a site move with a clicks and indexed URLs baseline for both hosts in Search Console performance data, single-hop 301s, Change of Address per host and checks at 1, 3 and 6 months. [C; S29, S32, S33, S34, S41, S50]
- `ARC-060` Should home page links go to a few money pages only?: a local SEO coach links the home page only to three or four money pages and lets supporting pages link up, and a semantic SEO consultant wants internal link counts to mirror business priority, as opinion and single-site experience. Google's staff say home page links get new pages crawled sooner, so hiding many pages from the home page and menus can slow discovery, while one agency's menu trimming raised traffic to the pages left in the menu. Verdict: no settled truth. Both sides agree that fewer, deliberate home page links lift the linked pages, and the risk is starving new or deep pages of discovery. Agent action: reduce home page links to priority pages for one section, keep hub links for the rest, and compare clicks of the priority pages and indexing of new pages over 4 to 6 weeks. [D; S30, S35, S40]
- `ARC-061` One consistent anchor or varied anchors?: Google asks for descriptive, concise anchors, and the earlier rule here said exact-match on every link looks automated. Guests on a German podcast point many contextual links with one or two consistent anchor terms at key pages, a reviewer of a large collection of published tests (not named) found consistent exact anchors doing better, and a 48-hour test of exact-match internal anchors showed no movement, too short to count. Verdict: no settled truth. Google's guidance concerns clarity, not variation, and practice leans slightly towards consistent descriptive anchors. Agent action: never switch a whole site, test one consistent descriptive anchor on a page group against a control group in rank tracking over 4 to 6 weeks, and keep the wording natural for readers. [C; S1, S19, S33, S47]
- `ARC-062` Redirect removed pages to the home page, or serve empty 200 pages?: two practitioners redirect dead URLs home and one vendor host suggests empty 200 pages, against Google's guidance that redirects to unrelated pages may be soft 404s and that empty 200 pages keep being crawled. Verdict: Google is stronger (details in indexing-and-crawling). Agent action: internal links go to the closest equivalent page, removed URLs return 404 or 410. [A; S5, S42]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2026-12-01 | Link best practices for Google (crawlable links, anchor text) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) |
| S2 | official | A | 2026-12-01 | SEO Starter Guide | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| S3 | official | A, C | 2025-12-18 | Managing crawling of faceted navigation URLs | Google crawling documentation | [link](https://developers.google.com/crawling/docs/faceted-navigation) |
| S4 | official | A, C | 2026-12-01 | Build and submit a sitemap | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| S5 | official | A | 2026-12-01 | Optimize your crawl budget | Google crawling documentation | [link](https://developers.google.com/crawling/docs/crawl-budget) |
| S6 | official | A, C | 2025-12-17 | JavaScript SEO basics | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| S7 | official | A | 2026-12-01 | Redirects and Google Search | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/301-redirects) |
| S8 | practitioner | C | 2026-11-25 | SEO Experts Are Hiding Their Best Tactics From AI | Edward Sturm | [link](https://www.youtube.com/watch?v=rmQpx5jPDpU&t=1088s) |
| S9 | practitioner | C | 2026-11-08 | Press Release Backlinks Work: How an SEO Ranked Google’s Head of Webspam for a Made-Up Keyword | Edward Sturm | [link](https://www.youtube.com/watch?v=4Xai_CtAsks&t=275s) |
| S10 | practitioner | C | 2026-10-15 | Nofollow Backlinks Do Boost Rankings (The Tests Google Doesn’t Talk About) | Edward Sturm | [link](https://www.youtube.com/watch?v=CSIf-98t9RU&t=335s) |
| S11 | practitioner | C | 2026-11-09 | How to Rank for “Reddit” Keywords on Your Own Website (Topical Bridges) | Edward Sturm | [link](https://www.youtube.com/watch?v=U0Zg2gIWphc&t=240s) |
| S12 | practitioner | C, D | 2026-11-06 | Can You Rank Without Backlinks? Kyle Roof’s 3-to-1 Internal Link Rule | Edward Sturm | [link](https://www.youtube.com/watch?v=tedrgpMAWVk&t=483s) |
| S13 | practitioner | C | 2026-11-10 | How to Build Viral Linkable Assets with Claude Code (Zero Coding Experience) | Edward Sturm | [link](https://www.youtube.com/watch?v=ULvVvU0fWj8&t=2609s) |
| S14 | practitioner | C, D | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=4679s) |
| S15 | practitioner | D | 2026-11-22 | How to Spot Fake Backlinks (From Someone Who Used to Sell Them) | Edward Sturm | [link](https://www.youtube.com/watch?v=cw28nirVrqo&t=731s) |
| S16 | practitioner | D | 2026-11-13 | ChatGPT vs Claude vs Gemini for SEO: We Tested All 3 on Nike’s Site (One Was Terrible) | Edward Sturm | [link](https://www.youtube.com/watch?v=vuRS54KSHeI&t=301s) |
| S17 | practitioner | C | 2026-11-27 | Google's November Core Update: Who Got Hit (And a December Update Is Already Coming) | Edward Sturm | [link](https://www.youtube.com/watch?v=CNTwDaQ2WcI&t=365s) |
| S18 | practitioner | C | 2026-11-28 | Google's Secret Site Quality Score: How Bad Pages Drag Down Your Whole Site | Edward Sturm | [link](https://www.youtube.com/watch?v=bg0fqIwCzN0&t=426s) |
| S19 | practitioner | C, D | 2026-10-24 | He Dug Through 9,249 SEO Case Studies. Here's What Actually Works | Edward Sturm | [link](https://www.youtube.com/watch?v=dzZZ_v3i9QU&t=912s) |
| S20 | practitioner | C, D | 2026-10-28 | 10 SEO Tips That Made Clients $35M (And Where I Disagree) | Edward Sturm | [link](https://www.youtube.com/watch?v=woDXzKOdRn8&t=362s) |
| S21 | practitioner | C | 2026-10-27 | The Backlinks Worth Paying $2,000 For (w/ Ilias ISM) | Edward Sturm | [link](https://www.youtube.com/watch?v=5NRS4ibsMKg&t=2554s) |
| S22 | practitioner | C | 2026-10-20 | The Local SEO Tricks Google Hasn't Caught Yet (Bodhi Gallo) | Edward Sturm | [link](https://www.youtube.com/watch?v=isPsAsFBKp4&t=2358s) |
| S23 | study | C | 2024-07-25 | Removing the self-referential breadcrumb link (retail split test) | SearchPilot | [link](https://www.searchpilot.com/resources/case-studies/removing-self-referential-breadcrumb) |
| S24 | practitioner | C | 2026-10-08 | 9,249 SEO Case Studies Reveal the Weirdest Tactics That Work | Edward Sturm | [link](https://www.youtube.com/watch?v=q3zknvoFuNc&t=181s) |
| S25 | practitioner | C, D | 2026-09-20 | The Internal Linking Trick That Uses Topical Authority You Already Have | Edward Sturm | [link](https://www.youtube.com/watch?v=2dPc80Z_DZk&t=61s) |
| S26 | practitioner | C | 2026-09-23 | Legal SEO: How Personal Injury Lawyers Turn Google Searches Into Signed Cases | Edward Sturm | [link](https://www.youtube.com/watch?v=7gaz1rSZ0vc&t=1213s) |
| S27 | practitioner | C, D | 2026-09-10 | The $50,000 Internal Linking Experiment: Links That Get Clicked Carry More Weight | Edward Sturm | [link](https://www.youtube.com/watch?v=biy8lLxTzqc&t=246s) |
| S28 | official | A | 2026-12-06 | Pagination, incremental page loading, and their impact on Google Search | Google Search Central | [link](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading) |
| S29 | official | C | 2024-07-25 | Internationalization and hreflang, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=WcNTOKdh8Ss&t=304s) |
| S30 | official | A, C, D | 2024-03-14 | What is a web crawler, really? Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1041s) |
| S31 | official | A | 2024-07-18 | English Google SEO office-hours from July 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=VuzvVnKSwV4&t=857s) |
| S32 | practitioner | C | 2024-01-03 | SEO Budget Playbook: The $1M Dream Budget and the $1K Startup Reality | iPullRank | [link](https://www.youtube.com/watch?v=OOmtN4otNpA&t=1095s) |
| S33 | practitioner | C | 2024-09-15 | OMT Podcast #227: Belastbare Erkenntnisse aus über 50 umfangreichen SEO-Audits (René Dhemant) | OMT | [link](https://www.youtube.com/watch?v=8d853TduPOc&t=1398s) |
| S34 | practitioner | C | 2026-10-15 | The Big On-Page FAQ: 20 Common Questions | Bloofusion | [link](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1824s) |
| S35 | practitioner | C, D | 2026-08-17 | 7 Local SEO Tactics That Exploded Website Traffic in 2026 | Sterling Sky | [link](https://www.youtube.com/watch?v=ihUMPP9oAfE&t=132s) |
| S36 | practitioner | C | 2021-02-19 | E-commerce SEO: The strongest SEO potential for online shops | SISTRIX | [link](https://www.youtube.com/watch?v=KV9-sTOD_RY&t=1040s) |
| S37 | practitioner | C | 2025-04-08 | Your Complete 90-Day SEO Plan | Nathan Gotch | [link](https://www.youtube.com/watch?v=9l1SnCTKAMI&t=1206s) |
| S38 | practitioner | C | 2019-01-07 | What faceted pages should be indexed when doing SEO | Crawling Mondays | [link](https://www.youtube.com/watch?v=LEZx2U6hTNA&t=182s) |
| S39 | practitioner | C | 2026-03-25 | Otto.de and 10 million PDPs: How smart index management works with Jan Wölk | SISTRIX | [link](https://www.youtube.com/watch?v=gbM8u7Tsz64&t=2061s) |
| S40 | practitioner | D | 2025-09-10 | Mobile Detailing and Roofing Expansion: How to Scale Across Multiple Cities | Ippei Kanehara | [link](https://www.youtube.com/watch?v=T2bjDk8t8ks&t=122s) |
| S41 | practitioner | C | 2024-09-10 | SEO Fight Club Ep 257: Google Leaks, Semantic Triples, Entities, Crawl Budget Optimization | SEO Fight Club | [link](https://www.youtube.com/watch?v=L8QxfP-H1S8&t=2766s) |
| S42 | official | A, C | 2026-12-01 | Site moves with URL changes (redirects to an unrelated page may be a soft 404) | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) |
| S43 | practitioner | C | 2022-03-06 | Optimizing Categories Pages in E-Commerce SEO Processes | Crawling Mondays | [link](https://www.youtube.com/watch?v=Z7doisAo2Bw&t=1397s) |
| S44 | practitioner | C | 2026-06-15 | Chrome DevTools: The Secret SEO Weapon | SISTRIX | [link](https://www.youtube.com/watch?v=pZ8k22ce4jc&t=486s) |
| S45 | practitioner | C | 2024-07-24 | Successful Navigation Optimization | SISTRIX | [link](https://www.youtube.com/watch?v=147591m68Ss&t=100s) |
| S46 | practitioner | C | 2025-03-23 | OMT Podcast #254: Pagination Gestaltungsbeispiele und Best Practices (Yvonne Westerbeck) | OMT | [link](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=724s) |
| S47 | practitioner | C | 2022-08-24 | SaaS SEO Case Study: 10X Traffic in 1 Year | Ahrefs | [link](https://www.youtube.com/watch?v=kWsA_rkdzuo&t=553s) |
| S48 | practitioner | C | 2025-06-17 | The Ranking Factor That Matters in Google, ChatGPT, and Perplexity | Nathan Gotch | [link](https://www.youtube.com/watch?v=QMzccIPHtns&t=60s) |
| S49 | practitioner | C | 2025-03-11 | The State of eCommerce SEO: How to Win in Today's Products SERPs with Aleyda Solis, SEO Week | iPullRank | [link](https://www.youtube.com/watch?v=KMbWMcv0iik&t=490s) |
| S50 | practitioner | C | 2019-02-11 | Choosing an International Web Structure (ccTLDs, Subdomains, Subdirectories) | Crawling Mondays | [link](https://www.youtube.com/watch?v=r5W52S5liTs&t=363s) |
| S51 | practitioner | C | 2025-02-06 | 7-Step Ecommerce SEO Checklist (2026) | Nathan Gotch | [link](https://www.youtube.com/watch?v=ITtyPCvGur8&t=243s) |
| S52 | practitioner | C | 2026-06-17 | SISTRIX Website Clinic: Live SEO Analyse mit Hands on Tipps! (Vanessa Wurster) | OMT | [link](https://www.youtube.com/watch?v=RwKQ9uKRppg&t=1337s) |
| S53 | practitioner | C | 2026-08-25 | How fix technical SEO issues with AI (2026) | Nathan Gotch | [link](https://www.youtube.com/watch?v=y-lyVyv800E&t=61s) |
| S54 | practitioner | C | 2026-03-12 | Ask the Pros – We answer your SEO questions! (Webinar recording 12.03.2026) | Bloofusion | [link](https://www.youtube.com/watch?v=9xaIgCpr4vY&t=2313s) |
| S55 | practitioner | C | 2026-01-26 | Informationale Inhalte + AI: Sollte man die jetzt noch erstellen? [Search Camp 415] | Bloofusion | [link](https://www.youtube.com/watch?v=xmo6CCUerH8&t=366s) |
| S56 | practitioner | C | 2024-09-24 | SEO & UX: Diese Nutzersignale sind wirklich rankingrelevant (Thomas Gruhle) | OMT | [link](https://www.youtube.com/watch?v=fQav6WZHPCM&t=1817s) |
| S57 | practitioner | C | 2024-10-08 | SEO Fight Club - Episode 261: Tracking of Non-Link URLs, Negative SEO, and Crawl Budget Optimization | SEO Fight Club | [link](https://www.youtube.com/watch?v=tEdkB53KKbo&t=2808s) |
| S58 | practitioner | C | 2025-02-25 | How to Rank #1 on Google (SEO Checklist) | Nathan Gotch | [link](https://www.youtube.com/watch?v=cE8LzQg3G48&t=1946s) |
| S59 | practitioner | C | 2020-10-02 | Der wahre SEO-Wert von informativem Content für E-Commerce | SISTRIX | [link](https://www.youtube.com/watch?v=d_JpTEXp_hw&t=1890s) |
| S60 | practitioner | C | 2025-01-07 | Relaunch NEU denken – Strategien zur Performancesteigerung (Uwe Roll & Juliana Schmidt) #webinar | OMT | [link](https://www.youtube.com/watch?v=1oE24Dl_eag&t=3581s) |

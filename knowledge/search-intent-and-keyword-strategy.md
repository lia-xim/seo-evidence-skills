---
topic: search-intent-and-keyword-strategy
title: Search intent and keyword strategy
summary: Read intent from the live SERP, research from customer language, cluster by shared results, decide one page or several, judge difficulty, domains and URLs honestly and prioritise by value and odds.
last_reviewed: 2026-12-06
---

# Search intent and keyword strategy

Read this before you choose target queries, plan a new page or decide which page
should own a query. Tier C and D rules need site data before they drive a task.

## Read intent from the SERP

- `INT-001` Classify intent from the live results, mainly the top three and the SERP features, not from the wording of the query or from tool intent labels, which are too coarse ("transactional" covers bread rolls and floor tiles alike). Check signed out at the target location, note that intent shifts around events, and store format, page type and angle of the top three per query in the task. [C; S69, S79, S98]
- `INT-002` Google's rater guidelines group needs as Know (with Know Simple for short factual answers), Do, Website (navigation) and Visit-in-person (local), and distinguish dominant, common and minor interpretations of a query. Practitioners use informational, commercial investigation, transactional, navigational and local. Map one to the other, both work. [A; S1]
- `INT-003` Google states that query understanding moved from keyword matching to natural language, that long conversational queries are routine, and that negation and prepositions remain hard for its systems. Do not build a page around a negated query ("X without Y") before checking that the SERP honours the negation. [A; S68]
- `INT-004` Note the dominant format of the top results: guide, list, product or category page, tool, video, forum thread, local listing. A page in the wrong format rarely ranks, however good it is (see Disputes for format bets). [C; S72, S79]
- `INT-005` Mixed SERPs (several formats in the top 10) mean fractured intent. Serve the dominant interpretation, else a common one, else the format where weaker sites rank, else drop the query, and name the choice and the reason. In a small exercise three SEOs disagreed on most intent labels but agreed on the dominant one. [C; S69]
- `INT-006` Google states that shopping intent includes research queries that compare products, not only purchase queries. Plan comparison and buying-guide pages as part of the commercial set. [A; S65]
- `INT-007` Commercial queries increasingly show guides, forums and videos. Group queries by product line, see which domains and formats win on mobile and desktop, and isolate queries where forums or video rank in the top 10 while the site sits at 11 to 20. Record the winning formats per group with rank tracking. [C; S87, S93]
- `INT-008` Read a blog-dominated SERP for a buying query with care. When product or service pages already target the query and rank below the posts, treat the intent as weaker than assumed. When none does, no seller may have built a dedicated page yet, and a landing page may outrank the posts. Check page types and exact-term targeting of the top 10 with rank tracking. [D; S43]
- `INT-009` Wording heuristics for a first pass at page type: plural lists, costs, how-to and feature queries (top X tools, X alternatives, X cost in a city) usually want a guide with neutral comparisons and prices, a product or service type with buying intent or a service plus a city wants a landing page, a generic product category wants a category page with heading, one or two lines of text and the priced products on the first screen, and "best X for a need" may want a hybrid. One practitioner targets the singular "X alternative" with a landing page. Treat these heuristics and any LLM classification only as a hypothesis and confirm each keyword against the live top 10. [D; S38, S44]
- `INT-010` Core updates can split one query meaning into two (in one example "install X" and "set up X" returned different results afterwards, so a page covering both began to compete with itself). After a confirmed core update, re-run the overlap check for the main clusters before changing pages. [D; S86]

## SERP features change the value of a query

- `INT-011` Google states that SERP features follow the query: local intent brings local results, visual intent brings images. [A; S50, S68]
- `INT-012` Before you size or plan, record which features show: AI Overview, ads, shopping, local pack, video, images, People Also Ask, forum results. Each lowers the clicks that organic results get. [C; S6]
- `INT-013` A local pack needs a Google Business Profile, not a page. A video carousel needs a video. Plan the asset the SERP asks for. [C; S40]
- `INT-014` Know Simple queries and queries dominated by AI Overviews and answer boxes give visibility but few clicks. Size them with the AI Overview CTR range (see opportunity-sizing) and value them more for brand visibility. [B; S6]

## Keyword research inputs

- `INT-015` Seed research from the customer's own words: sales and support transcripts, chatbot questions, internal site search, recurring terms in own and competitor reviews and forum threads. Ask the site owner for these sources before buying research, and use personal data only with written client permission. [C; S71, S80, S89, S95]
- `INT-016` Harvest modifiers from the SERP itself: ads, snippets, People Also Ask, refinement chips, autocomplete and filters. Whether two modifiers are interchangeable ("cheap" vs "best") is decided by comparing their results, not by the dictionary. [C; S78, S90]
- `INT-017` Name categories and products the way people search: generic searched terms instead of fantasy names, the model numbers people type, subcategories that stand alone as pages ("children's shoes", not "Kids"). Translation is not localisation: check the term locals search. Map each name to a researched query before launch or rename. [C; S91, S93, S95]
- `INT-018` Build the topic map from the business first (what it sells, how it earns, which sections are core and which are outer), then fill it with keyword data. Clustering a keyword export misses relevant topics and includes unfit ones, and maps generated by a language model reflect training-data concepts, not how the SERP groups queries. Never take difficulty, volume or ranking odds from a model without live data: use models to learn a niche and group queries, feed them keyword research data and rank tracking data, and decide with SERP and Search Console data. [C; S43, S76, S77]
- `INT-019` Keep two keyword sets: queries the own site can win, and queries only third-party pages can win ("brand review", "best X in region", comparisons that name a winner). Route the second set to the off-site and AI visibility plan instead of creating own pages for it. [C; S78, S89]
- `INT-020` Prompts are not keywords. Users describe problems in dialogue, and tool "prompt volumes" are cluster estimates. A large German prompt dataset retold by a tool vendor found only about 20 % of prompts are knowledge questions. A deliberate set of about 35 to 40 prompts across product lines, personas and stages can be enough: derive it from keyword data and customer problems, start with recommendation prompts and cap it. Vendors of prompt research have a commercial interest. [C; S88, S92]
- `INT-021` Ranking factor studies are correlational and differ by category. Use them as hypotheses per vertical, never as uniform targets such as a fixed word count, and name the vertical of any study you quote. [C; S81, S83]

## Clusters, hubs and one page or several

- `INT-022` Cluster queries by shared results: when several of the top 10 URLs rank for two queries, one page can serve both. When the results differ, they need separate pages. The threshold is disputed (see Disputes). [C; S42, S79, S94]
- `INT-023` One primary intent per URL. Variants, synonyms and sub-questions belong on the same page, not on their own pages. [C; S43, S47]
- `INT-024` Google states that its AI features run fan-out queries for sub-topics, that pages need not be rewritten for every long-tail variant, and that writing a page for every phrasing of a long query is the wrong approach. Treat phrasing variants as one page unless the SERP differs. [A; S2, S64]
- `INT-025` Give a query its own page when the intent differs: a strong page ranks beyond position 50 for it, its results barely overlap with the main term, or the visitor would not convert on the existing page. Decide per query between own page, heading or sentence, split only where an attribute changes behaviour or demand justifies it, and test a split on one variant first while measuring both URLs. Too many combination pages raise "Crawled, currently not indexed". [C; S72, S85]
- `INT-026` Close variants without enough demand for their own page are covered by working their distinguishing words (for example "kitchen" or "online" next to the main phrase) naturally into the upper part of the primary page, not by repeating every phrasing. Check which variants gain impressions in Search Console performance data. [D; S28]
- `INT-027` Localise a topic only where the answer changes by location (cost, season, regulation). A city version of a topic whose answer is the same everywhere is a doorway pattern (see What to avoid), so never plan it. [C; S73]
- `INT-028` Google states that service businesses compete on service plus city and must say plainly what they offer and where, and that a local business gains more from satisfied customers, reviews and locally relevant topics than from generic content that attracts non-customers. Put service and location in plain words on the service page before any content programme. [A; S66, S67]
- `INT-029` Build landing pages for needs and use cases (a watch for swimming, a phone for seniors), not only for features. Combine categories with filter attributes only where the combination has search demand and enough products, and leave thin combinations non-indexable. [C; S93, S99]
- `INT-030` A hub page links to the pages of a topic and helps users choose. Hubs help crawling and context when they serve users, not when they only add URLs (see internal-linking-and-architecture). [C; S14, S71, S100, S101]
- `INT-031` Google documents topic authority as a system for news. For other content, depth across a topic is consistently observed to help, but there is no documented sitewide topic score. [C; S7]
- `INT-032` The semantic SEO school describes a sitewide topical authority mechanism with topical maps. That is a model, not a documented system: use it as a planning frame, never as a promise. [D; S84, S86]
- `INT-033` Where keyword tools have little data, publish a focused page or a small interlinked cluster (about 10 to 15 pieces on one subtopic), read which queries and pages gain impressions in Search Console within weeks, then invest links and depth in those. Every page must still help users on its own, or the approach becomes scaled content abuse. [C; S3, S15, S16, S18]

## Keyword difficulty and realism

- `INT-034` Keyword difficulty is a tool estimate, mostly from the link profiles of the current top 10. One vendor describes its own score as a weighted count of referring domains to the top 10 that ignores link quality and site strength. Scores are not comparable between tools and say nothing about content or intent fit, so check the ranking pages' own links. [C; S70]
- `INT-035` Compare yourself with the actual top 10: are there pages of similar strength, smaller sites, forums or outdated pages? Those are the openings. A SERP held only by much stronger brands with matching pages is a long-term bet. [C; S79, S102, S103]
- `INT-036` Flag unwinnable SERPs instead of scoring them: brand navigational results and walls of large publishers. Low link difficulty can hide a brand-owned transactional SERP. [C; S71]
- `INT-037` New sites and sections win first on specific long-tail queries, where no result is dedicated to the query or the results miss the intent, and small sites can beat big brands on narrow terms through exact relevance. Against results with strong link profiles they tend to stall on page two or three. Compare difficulty with the site's own profile from backlink data, defer head terms and build up to them. [C; S16, S17, S44, S73, S75]
- `INT-038` On an established domain a page for a brand-new query can rank within hours, and competitor-based content tools mislead because the SERP is not yet about the topic. For emerging topics publish a useful page early and read Search Console after a few days, without tool-based term targets. [D; S73]

## Long tail and volume data

- `INT-039` Google has said for years that about 15% of daily searches are new. Many valuable queries never show volume in tools. [A; S5]
- `INT-040` Keyword Planner shows ranges and groups close variants, and third-party volumes are modelled. Treat volumes as order-of-magnitude signals. [A; S4]
- `INT-041` Tool volumes below about 200 searches a month are modelled guesses. People Also Ask and fan-out questions often show zero volume yet bring real impressions. Do not drop them on volume alone, and validate demand with Search Console impressions after publishing. [C; S14, S15]
- `INT-042` In B2B and niche markets, zero-volume queries with clear buying intent can be worth more than high-volume informational ones. [C; S104, S105, S106]
- `INT-043` Search Console reveals the real long tail of an existing page. Mine it before buying new keyword research. [C; S107, S108]

## Prioritisation and success measures

- `INT-044` Score each candidate as estimated clicks (range) × value per click × probability of success, divided by effort. Write the four inputs into the task. [C; S109, S110, S111]
- `INT-045` Value, not volume: revenue potential, queries that already convert in paid search, and side benefits such as links from embeds or tools. Traffic the business cannot convert or serve is no opportunity, and a top-three ranking for a high-volume query outside its market brings no sales. [C; S16, S17, S23, S32]
- `INT-046` Existing pages with impressions at positions 4 to 20 usually beat new pages on probability and effort. Work through them first unless a clear gap with high value exists. [C; S36, S43]
- `INT-047` Measure success per page, not per tracked keyword. A page ranks for many queries of one intent and rank trackers see only a subset, so estimate page potential from summed Search Console query impressions and report per page. [C; S81, S94]
- `INT-048` Diagnose a traffic loss by query and intent before you blame AI answers. A widely reported 2025 to 2026 loss of a large software brand sat mostly in informational queries unrelated to its products, and losses often sit on specific queries of a page while its other queries hold. Base strategy changes on the site's own Search Console and SERP data, not on announcements or predictions. [C; S12, S13, S31, S47]
- `INT-049` When a site has long lost its non-branded top positions while new pages rank within about two weeks and then slip, check the page type per primary keyword before suspecting a penalty: start with the most-clicked pages, name each primary keyword and compare its page type with the top results. One consultant found this on a site of a few thousand pages. Verify with Search Console performance data and the rank history in rank tracking. [D; S38]

## Commercial and bottom-of-funnel queries

- `INT-050` Where AI Overviews answer the informational queries, put lead and revenue goals on bottom-of-funnel queries where searchers still click to buy or hire. Practitioners also believe such pages are steadier through core and spam updates, which is not measured. [C; S20, S21, S22, S29, S41, S45, S47, S48]
- `INT-051` A commercial query set covers reviews, pricing, competitor names, alternatives, comparisons and the specific situations the offer solves, grouped under a crawlable hub. Mine competitors' keywords with competitor data for task intent the business can fulfil, start with queries that no page in the SERP targets directly, and make sure the brand plus "price" or "reviews" lands on pages it controls, because AI assistants append such words in their visible fan-out searches. [C; S10, S19, S22, S28, S29, S43]
- `INT-052` Add jobs-to-be-done queries as a third bucket next to category and alternatives queries: usually how-to searches for a task the offer solves. A content agency sees them convert better than the category term, whose searchers often fill in several agencies' forms at once. First list the 10 to 20 obvious product queries and check each has a dedicated URL before any schema or technical work, using keyword research data and Search Console performance data. [D; S46]
- `INT-053` Comparison and alternatives pages are core bottom-of-funnel assets, but only honest ones hold up: use the competing products, say where they are better, state the relationship and do not pose as neutral. One channel saw self-serving comparison pages lose in the November 2026 core update (client Search Console data). The borderline for self-promotional lists is in `spam-and-risk`. [C; S74, S89]
- `INT-054` A bottom-of-funnel query that brings solid clicks at a weak position (around 9) through a page that barely matches it shows demand the site does not serve. Plan a dedicated page instead of tuning the unrelated page, after checking that no other URL targets the query. [D; S37]
- `INT-055` Large incumbents often avoid wording such as "cheap" or "value" and formats such as video. These avoided modifiers and formats can be openings for smaller competitors. [D; S27]

## Brand queries and modifiers

- `INT-056` Branded and comparison queries are not owned traffic. List every query containing the brand, see who else ranks and with what sentiment, and split branded and non-branded performance in Search Console performance data before reporting branded growth. [C; S89]
- `INT-057` Audit the branded query set as a reputation check: list the words searchers add to the brand (reviews, price, legit, scam, cancel, complaints) with impressions, read the top 20 for each and group criticism by cause. Answer each cause on an owned page (prices and fees, cancellation, a statement on a past incident with what changed), because facts a brand hides get answered by forums and AI Overviews instead. Build these pages before a crisis. [D; S39]
- `INT-058` Google states that a brand name that collides with a common word is hard to find at first and that its systems adapt over months as users show they want the brand. Pair such a name with the category in titles and measure branded impressions over months. [A; S66]
- `INT-059` Press news with an on-site announcement page, creator programmes and large hiring campaigns can raise branded searches. Measure branded impressions before and after. Whether branded demand improves non-branded rankings is not confirmed by Google, so never promise it. [D; S24, S25, S26, S34]
- `INT-060` Many searchers add "reddit" to a query to find peer opinions, and the results are not limited to Reddit. Target "<topic> reddit" queries only with pages that hold genuine experience or discussion. "Reddit" in the title of a page without any misleads users. [D; S15]
- `INT-061` Keep experimental or programmatic sections in their own folder, or launch them in one market first, and report them separately, so a problem is visible before it spreads. [C; S17, S35]

## E-commerce and AI shopping surfaces

- `INT-062` Google Merchant Center offers optional conversational attributes, among them `question_and_answer` and `popularity_rank`, which Google says are primarily meant for conversational experiences such as AI Mode. Q&A entries hold product facts only: no prices, dates or keywords, and nothing already in the title, description or linked documents. [A; S8, S9]
- `INT-063` State features and use cases explicitly on product pages and in feeds (for example "sweat resistant, for the gym"), so the page matches the long-tail questions buyers ask AI shopping answers. [C; S10, S11]
- `INT-064` Google checks price and availability on the landing page against the Merchant Center data. A mismatch can get the product disapproved and, when it persists, the account suspended, and a sale price needs a correctly set sale period. Compare feed and live page (including structured data) for price, discount and stock before every sale. [A; S30, S33]
- `INT-065` Google recommends one recurring URL for a sales event that stays live from year to year. [A; S65]
- `INT-066` Seasonal sale pages need months of lead time: publish early in the year, keep the permanent URL with the year in the title rather than the slug (the year in titles is disputed, see titles-and-snippets), move past years to archive URLs, and check indexing well before the event. Close to the sale, news and gift guides often fill the top results, so check the live SERP with rank tracking. [C; S30]
- `INT-067` Check "<brand> deals", "discount" and "coupon" queries each season. When coupon or affiliate sites own them, publish a page that lists only real, currently valid offers. [D; S30]
- `INT-068` For a part that fits many models, start with one page listing the compatible models. Near-identical pages per model were reportedly folded together like scaled content. Split only when demand and unique content justify it. [D; S17]

## Domains and URLs

- `INT-069` Google states that keywords in the domain or URL are a very small signal that matters mainly when Google has nothing else (a new, empty site) and becomes basically irrelevant once content exists, and that hyphens are preferable to underscores. [A; S50, S51, S52, S97]
- `INT-070` Use a short, readable slug with words from the topic when the URL is created. Never change a live URL only to add a keyword: the redirect costs more than it gains. Keep an existing exact-match domain and recommend a brandable domain for a new business (see Disputes). [C; S54, S55]
- `INT-071` On an exact-match domain the homepage usually owns the head term, and a second page aimed at it competes with the homepage. Check this before planning a head-term page on such a domain (see cannibalization). [D; S60]

## Competitor page inventory

- `INT-072` A competitor's sitemap lists the pages it chose to publish. Grouped by path section (blog, glossary, free tools, templates, comparisons, integrations), it shows which page types and topics the competitor invests in. It does not show which pages earn traffic, so confirm demand per topic with keyword data before you plan a page. [C; S75, S76, S112]
- `INT-073` The inventory is free. robots.txt names the sitemaps, and a sitemap index lists the child sitemaps. Read only the URL lists, and compare sections and slugs with the own sitemap to find topics the site does not cover. [C; S113, S114, S115]
- `INT-074` Turn a missing topic into queries, check volume and intent, then plan one own page per intent that adds what the competitor page lacks: own data, a worked example, a tool or a clearer answer. Never copy or paraphrase a competitor's text, structure, images or examples. Scraped and reworded content violates the spam policies and the competitor's copyright. [A; S3]
- `INT-075` Never generate one page per competitor URL. In 2023 a startup turned a competitor's sitemap into about 1,800 AI articles and publicly boasted about the traffic. Within weeks the copying site lost a large part of its Google traffic. Treat bulk cloning as scaled content abuse. [C; S3, S49]
- `INT-076` Leave out topics outside the business profile and queries for a competitor's brand or product names. A page about a named competitor needs real demand for that pair (see content-quality). [C; S116, S117, S118, S119]

## What to avoid

- `INT-077` Google's spam policies name doorway pages (many near-identical pages for cities, variants or phrasings that funnel users to one destination) and pages per keyword variant generated at scale, whatever tool produced them, as scaled content abuse. [A; S3]
- `INT-078` Practitioners still run city and variant page programmes with short-term gains and report such sites dropping in the 2026 spam updates. Treat them as grey: never start one without the risk note in `spam-and-risk` and human approval. Variant pages where the answer genuinely changes (price, regulation, stock, local proof) are normal pages. [C; S73, S85]

## Grey tactics (only with human approval)

- `INT-079` Keyword-named lead-generation domains, city microsites that funnel to one business, exact-match satellite or network domains and expired domains are grey at best. Their risk notes, how Google acts and the safer alternatives are in `spam-and-risk` (doorways, scaled pages) and `links-and-authority` (networks, expired domains). They turn black when the sites pose as a company or reviewer that does not exist. Agents never propose them without the risk note and human approval. [C; S62, S63]
- `INT-080` Google's Business Profile guidelines require the business name to match the real-world name used consistently on signage, stationery and elsewhere. A keyword in the profile name is grey only when it is that legally registered name at a real, staffed location, otherwise black (see `spam-and-risk`). [A; S53]

## Disputes and unsettled questions

- `INT-081` Do exact-match domains still rank better?: Google states that domain keywords are a very small signal that fades once content exists, the 2012 exact-match domain update targeted low-quality sites on such domains, and the expired domain abuse policy covers buying used domains to rank thin content (official docs and videos). Several channels say exact-match domains still rank strongly, also in local results and sometimes above stronger brands, one local agency calls a service-plus-city domain the biggest advantage of 2025 because naked-URL links carry the keyword, and one small sample found exact or partial match domains in 27 % of AI-cited results, while sellers of rank-and-rent and lead sites have a commercial interest. Counterpoints from practice: keyword lead domains look untrustworthy, rebrands are expensive, expansion is limited, the advantage can vanish between updates, and a 2026 drop of local lead sites was tied to missing business entities rather than to the domains. Verdict: no settled truth on a direct ranking effect, most observed benefit is plausibly indirect (keyword anchors, a matching local business name, click-through), and the costs are clear and lasting. Agent action: never recommend buying or switching to an exact-match domain for rankings, keep an existing one and build brand signals (named people, real address, branded search), and run any owner-requested test as a separate, openly owned project measured against the main site for at least six months with human approval. [C; S3, S50, S52, S55, S56, S57, S58, S59, S61, S62, S63, S96]
- `INT-082` Does a keyword in the URL matter?: Google calls it a tiny signal, mostly for new pages (official videos). On-page checklists from several channels put the primary keyword in the slug as a fixed step, others agree the effect is very small. Verdict: consensus that the effect is small, the checklists serve readability and consistency. Agent action: add a short descriptive slug at creation and never propose a URL change for keywords alone. [C; S50, S51, S54, S55]
- `INT-083` Match the SERP format or bet against it?: one side says a page in the wrong format rarely ranks and SEO is relative to the competing pages (several channels). The other cites a guide among tool pages that became a software company's top traffic and conversion page, while other such bets failed (one analyst). Verdict: SERP-implied intent is strong evidence, not proof, so match the dominant format by default and treat a contrarian format as a labelled upside bet. Agent action: mark such a task "format bet", keep effort small and set a Search Console check after 8 to 12 weeks with a stop rule. [C; S72, S79, S82]
- `INT-084` New sites: all hub pages at once or cluster by cluster?: one guest recommends publishing all core hubs on day one to signal focus (opinion). Others build one cluster at a time, start with precise long-tail terms and step up after clicks arrive (several channels). Verdict: no settled truth on launch order, consensus that new sites win first on precise long-tail queries. Agent action: publish the core service or category pages the business needs anyway at launch, then build content clusters one at a time and move on when the first shows impressions and clicks in Search Console. [C; S73, S75, S77]
- `INT-085` How many shared top-10 URLs justify one page for two queries?: several practitioners use about three or more shared URLs (one channel's query augmentation method and others). An agency and a German trainer use about half the results shared as the borderline and about a fifth as clearly separate pages, plus a reader check whether the topics differ. Verdict: no settled truth, the count is a proxy for intent. Agent action: with three to five shared URLs decide by intent and by how the existing page performs for both queries, using keyword clustering and rank tracking, and re-check after a split. [C; S40, S42, S79, S94]

## Data to use

Use the data you already have first, then get only what is missing for the decision.
Get data rather than guess when the decision needs it.

1. Search Console performance data for queries the site already gets impressions for.
2. Keyword research data for volume, difficulty and SERP features, and keyword clustering to group the queries.
3. Rank tracking and competitor data to see who ranks and with what page type.

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A | 2025-09-11 | Search Quality Rater Guidelines, section on understanding user intent | Google | [link](https://services.google.com/fh/files/misc/hsw-sqrg.pdf) |
| S2 | official | A | 2026-05-15 | Optimizing your website for generative AI features on Google Search (query fan-out) | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| S3 | official | A, C | 2026-11-23 | Spam policies for Google web search (doorway abuse, scaled content abuse) | Google Search Central | [link](https://developers.google.com/search/docs/essentials/spam-policies) |
| S4 | official | A | 2026-12-01 | Use Keyword Planner (search volume ranges and close variants) | Google Ads Help | [link](https://support.google.com/google-ads/answer/7337243) |
| S5 | official | A | 2022-09-28 | Google: 15% of daily searches are new (repeated in How Search works material) | Google | [link](https://www.google.com/search/howsearchworks/how-search-works/) |
| S6 | study | B, C | 2026-02-04 | Update: AI Overviews Reduce Clicks by 58% | Ahrefs | [link](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/) |
| S7 | official | C | 2023-05-23 | Understanding news topic authority | Google Search Central Blog | [link](https://developers.google.com/search/blog/2023/05/understanding-news-topic-authority) |
| S8 | official | A | 2026-12-01 | Question and answer [question_and_answer] (conversational attribute) | Google Merchant Center Help | [link](https://support.google.com/merchants/answer/17085211) |
| S9 | official | A | 2026-12-01 | Popularity rank [popularity_rank] (conversational attribute) | Google Merchant Center Help | [link](https://support.google.com/merchants/answer/17085297) |
| S10 | practitioner | C | 2026-11-15 | Google Says You Should Use AI (And That AI Search Is Just SEO) | Edward Sturm | [link](https://www.youtube.com/watch?v=rhF15szPTsE&t=155s) |
| S11 | practitioner | C | 2026-11-19 | Affiliates Are Hijacking Perplexity With Google Docs (16% of Citations) | Edward Sturm | [link](https://www.youtube.com/watch?v=eEQP8D3R7i4&t=1342s) |
| S12 | practitioner | C | 2026-11-23 | Salesforce's CEO Says SEO Is Dead. Google Searches Are at an All-Time High. | Edward Sturm | [link](https://www.youtube.com/watch?v=1bJbXoUtDBU&t=370s) |
| S13 | opinion | C | 2026-11-17 | Google Is Testing Removing AI Mode (Because AI Ads Don't Pay) | Edward Sturm | [link](https://www.youtube.com/watch?v=ktuPZDOZ-Pg&t=305s) |
| S14 | practitioner | C | 2026-10-30 | Kyle Roof Ranked Gibberish #1 on Google. Then Google Deindexed 20 of His Sites. | Edward Sturm | [link](https://www.youtube.com/watch?v=LCrW28jb9UM&t=5406s) |
| S15 | practitioner | C, D | 2026-11-09 | How to Rank for "Reddit" Keywords on Your Own Website (Topical Bridges) | Edward Sturm | [link](https://www.youtube.com/watch?v=U0Zg2gIWphc&t=110s) |
| S16 | practitioner | C | 2026-11-06 | Can You Rank Without Backlinks? Kyle Roof's 3-to-1 Internal Link Rule | Edward Sturm | [link](https://www.youtube.com/watch?v=tedrgpMAWVk&t=60s) |
| S17 | practitioner | C, D | 2026-11-25 | SEO Experts Are Hiding Their Best Tactics From AI | Edward Sturm | [link](https://www.youtube.com/watch?v=rmQpx5jPDpU&t=664s) |
| S18 | opinion | C | 2026-08-28 | GEO vs SEO: James Dooley Says Only 1% of SEOs Can Actually Do It | Edward Sturm | [link](https://www.youtube.com/watch?v=wvdyX7-wUgs&t=4325s) |
| S19 | practitioner | C | 2026-11-07 | ChatGPT Is Building Its Own Search Console (And It Shows Clicks Google Won't) | Edward Sturm | [link](https://www.youtube.com/watch?v=hpMUymHxGM0&t=365s) |
| S20 | opinion | C | 2026-11-18 | Google Can Detect AI Content (But Not All AI Content Is Equal) | Edward Sturm | [link](https://www.youtube.com/watch?v=hTt4lGN7asw&t=791s) |
| S21 | opinion | C | 2026-11-12 | Google Just Unleashed the November 2026 Core Update. Here's Who It's Coming For | Edward Sturm | [link](https://www.youtube.com/watch?v=JN080xtRPyI&t=485s) |
| S22 | opinion | C | 2026-11-21 | Google's November Core Update Is Crushing AI Content Sites | Edward Sturm | [link](https://www.youtube.com/watch?v=kroDk8LuKtY&t=789s) |
| S23 | practitioner | C | 2026-11-14 | Build Your Own Rank Tracker (Google Is Poisoning the Third-Party Ones) | Edward Sturm | [link](https://www.youtube.com/watch?v=XydesYkkLwY&t=183s) |
| S24 | opinion | D | 2026-11-08 | Press Release Backlinks Work: How an SEO Ranked Google's Head of Webspam for a Made-Up Keyword | Edward Sturm | [link](https://www.youtube.com/watch?v=4Xai_CtAsks&t=320s) |
| S25 | practitioner | D | 2026-11-02 | AI Watermarking Is Coming to Everything: The AI Content That Will Still Rank | Edward Sturm | [link](https://www.youtube.com/watch?v=amw-WvmGny4&t=547s) |
| S26 | practitioner | D | 2026-11-20 | He Bought a $200/Month Affiliate Site for $4K. It Hit $30K/Month | Edward Sturm | [link](https://www.youtube.com/watch?v=UrmfITafsc4&t=4846s) |
| S27 | opinion | D | 2026-11-16 | What Top SEOs Shared Off-Stage at Chiang Mai SEO 2026 | Edward Sturm | [link](https://www.youtube.com/watch?v=n35P_Mjsk3Y&t=4804s) |
| S28 | practitioner | C, D | 2026-10-26 | Google Explains How It Understands Keywords (And How to Rank for More) | Edward Sturm | [link](https://www.youtube.com/watch?v=iyWdNu51Nuk&t=424s) |
| S29 | practitioner | C | 2026-10-28 | 10 SEO Tips That Made Clients $35M (And Where I Disagree) | Edward Sturm | [link](https://www.youtube.com/watch?v=woDXzKOdRn8&t=60s) |
| S30 | practitioner | C, D | 2026-10-23 | Black Friday SEO: How to Rank on Google & ChatGPT (Even If You're Starting Late) | Edward Sturm | [link](https://www.youtube.com/watch?v=9YrmjkCtDNI&t=60s) |
| S31 | opinion | C | 2026-10-29 | The New SEO Business Model: Buy News Sites Instead of Backlinks (w/ David Quaid) | Edward Sturm | [link](https://www.youtube.com/watch?v=FywTyQtwKd0&t=4014s) |
| S32 | practitioner | C | 2026-10-20 | The Local SEO Tricks Google Hasn't Caught Yet (Bodhi Gallo) | Edward Sturm | [link](https://www.youtube.com/watch?v=isPsAsFBKp4&t=2783s) |
| S33 | official | A | 2026-12-01 | How to fix: Mismatched product price | Google Merchant Center Help | [link](https://support.google.com/merchants/answer/12159029) |
| S34 | practitioner | D | 2026-10-27 | The Backlinks Worth Paying $2,000 For (w/ Ilias ISM) | Edward Sturm | [link](https://www.youtube.com/watch?v=5NRS4ibsMKg&t=3583s) |
| S35 | practitioner | C | 2026-10-16 | Why Rihanna's Fenty Beats Dior in AI Search (And What You Can Copy) | Edward Sturm | [link](https://www.youtube.com/watch?v=fvM93XlSCK4&t=1513s) |
| S36 | practitioner | C | 2026-10-17 | 9 SEO Strategies That Actually Work (Real Answers From Reddit) | Edward Sturm | [link](https://www.youtube.com/watch?v=V26vyGWxqRM&t=304s) |
| S37 | practitioner | D | 2026-10-18 | Google Is Feeding Ahrefs and Semrush Fake Rankings. Here’s What to Trust Instead | Edward Sturm | [link](https://www.youtube.com/watch?v=KcoNVX1Yj64&t=486s) |
| S38 | practitioner | D | 2026-10-05 | Blog Post, Landing Page, or Category Page? (Search Intent Quiz) | Edward Sturm | [link](https://www.youtube.com/watch?v=YvDLuccZ6II&t=61s) |
| S39 | practitioner | D | 2026-10-03 | Google's AI Overviews Now Tell Customers Why to Avoid Your Brand (w/ Ann Smarty) | Edward Sturm | [link](https://www.youtube.com/watch?v=n33DlHUJUrI&t=732s) |
| S40 | practitioner | C | 2026-09-25 | Ross Hudgens: The Page Type That Drives the Most AI Search Traffic | Edward Sturm | [link](https://www.youtube.com/watch?v=ZIQdzcVPii0&t=3462s) |
| S41 | practitioner | C | 2026-09-27 | Google's September 2026 Spam Update Is Here (And It Came With a Secret AI Spam Detector) | Edward Sturm | [link](https://www.youtube.com/watch?v=EkgJQlWtyFI&t=121s) |
| S42 | practitioner | C | 2026-09-18 | Query Augmentation: How One Page Ranks for Thousands of Keywords | Edward Sturm | [link](https://www.youtube.com/watch?v=rHRlAMH99Y8&t=2133s) |
| S43 | practitioner | C, D | 2026-09-16 | How SEOs Actually Find Keywords in 2026 (What Reddit Gets Right and Wrong) | Edward Sturm | [link](https://www.youtube.com/watch?v=yIsli0iMQQs&t=241s) |
| S44 | practitioner | C, D | 2026-09-14 | Claude Sites Have a Serious SEO Problem: Too Many Words | Edward Sturm | [link](https://www.youtube.com/watch?v=2Al_GYBMVmg&t=667s) |
| S45 | practitioner | C | 2026-09-12 | Position #1 On Google Is Dead (8.1 Million Searches Prove It) | Edward Sturm | [link](https://www.youtube.com/watch?v=jIh1xEDAqZQ&t=4183s) |
| S46 | practitioner | D | 2026-08-26 | Everyone's Overcomplicating AI Visibility (Just Do Bottom-of-Funnel SEO) | Edward Sturm | [link](https://www.youtube.com/watch?v=wF9qVUOGCCE&t=1460s) |
| S47 | practitioner | C | 2026-08-25 | Why Your SEO Traffic Is Declining (The Reason Nobody Wants to Admit) | Edward Sturm | [link](https://www.youtube.com/watch?v=TVMCf9MThIA&t=62s) |
| S48 | opinion | C | 2026-08-29 | Google's Goto Redirect Broke Rank Tracking. Moz Explains What Happens Now. | Edward Sturm | [link](https://www.youtube.com/watch?v=arXkcZI6Eew&t=1209s) |
| S49 | practitioner | C | 2023-12-19 | AI-powered "SEO heist" copying website loses significant Google traffic | The Decoder | [link](https://the-decoder.com/ai-powered-seo-heist-copying-website-loses-significant-google-traffic/) |
| S50 | official | A, C | 2026-10-14 | What can you actually put in a URL? | Google Search Central | [link](https://www.youtube.com/watch?v=Mfvw43BbHy0&t=325s) |
| S51 | official | A, C | 2024-04-18 | English Google SEO office-hours from April 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=byZyonmPTLo&t=62s) |
| S52 | official | A, C | 2026-12-06 | SEO Starter Guide (domain and URL words) | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) |
| S53 | official | A | 2026-12-06 | Guidelines for representing your business on Google (business name) | Google Business Profile Help | [link](https://support.google.com/business/answer/3038177) |
| S54 | practitioner | C | 2026-11-09 | The URL SEO FAQ: Common Questions + Answers | Bloofusion | [link](https://www.youtube.com/watch?v=bDz4nz1TxkQ&t=798s) |
| S55 | practitioner | C | 2025-04-01 | SEO Myths Debunked: 2026 Edition | Nathan Gotch | [link](https://www.youtube.com/watch?v=dw3cTI2hpS0&t=424s) |
| S56 | practitioner | C | 2024-11-20 | Top ChatGPT SEO Ranking Factors: I Analyzed 528 Results | Nathan Gotch | [link](https://www.youtube.com/watch?v=IXuK4pJtGPI&t=240s) |
| S57 | opinion | C | 2025-08-26 | Mastering On-Page SEO: Kyle Roof Shares The Secrets You're Missing | Sterling Sky | [link](https://www.youtube.com/watch?v=eWEx2lA6QOM&t=1642s) |
| S58 | practitioner | C | 2025-05-14 | Timo Spechts letztes OMT Live: Local SEO 2025 | OMT | [link](https://www.youtube.com/watch?v=yFbm7nIDNSE&t=1154s) |
| S59 | opinion | C | 2026-06-03 | Best SEO Strategies to Rank a New Website Fast (with Craig Campbell) | James Dooley | [link](https://www.youtube.com/watch?v=1H-S68kUXnk&t=1090s) |
| S60 | opinion | D | 2024-10-24 | SEO for Finance Niche (HCU Affected Exact Match Domain) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=kA2JmdJ7bUE&t=1158s) |
| S61 | practitioner | C | 2024-10-17 | Importance of Constant Freshness in Topical Authority | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=T2_PZQbOQ-8&t=549s) |
| S62 | opinion | C | 2026-10-15 | Why I Avoid Microsites (Google's Scaled AI Content Abuse) | Ippei Kanehara | [link](https://www.youtube.com/watch?v=PF_-nDvIvAU&t=306s) |
| S63 | opinion | C | 2025-02-11 | SEO Fight Club Ep 276 (brand domain vs exact-match domain) | SEO Fight Club | [link](https://www.youtube.com/watch?v=3pbSbnp-xFs&t=3734s) |
| S64 | official | A | 2025-12-17 | Thoughts on SEO & SEO for AI, part 1 | Google Search Central | [link](https://www.youtube.com/watch?v=h1rZdfW5vqM&t=2128s) |
| S65 | official | A | 2022-06-29 | How to SEO optimize your ecommerce website (8 Tips) | Google Search Central | [link](https://www.youtube.com/watch?v=sGyZqUs9XqA&t=487s) |
| S66 | official | A | 2025-08-07 | SEO for photographers: websites, social media, and Google Search | Google Search Central | [link](https://www.youtube.com/watch?v=5sJPKghoUeU&t=728s) |
| S67 | official | A | 2026-01-08 | SEO, AIO, GEO, your site, & third-party support to optimize for LLMs | Google Search Central | [link](https://www.youtube.com/watch?v=i4jDc58ofH4&t=1280s) |
| S68 | official | A | 2024-06-27 | Search Off the Record: Inside Search Quality: Using metrics and data science to improve Search | Google Search Central | [link](https://www.youtube.com/watch?v=YrqpIPQ0Pmc&t=791s) |
| S69 | practitioner | C | 2022-01-26 | Fractured Search Intent: Understanding Mixed SERPs | Ahrefs | [link](https://www.youtube.com/watch?v=KGm17ERgqTw&t=619s) |
| S70 | practitioner | C | 2020-06-03 | How Reliable are Keyword Difficulty scores? | Ahrefs | [link](https://www.youtube.com/watch?v=qcpI17UI_YA&t=126s) |
| S71 | practitioner | C | 2026-07-08 | This AI Tool Does Keyword Research For You | Ahrefs | [link](https://www.youtube.com/watch?v=3n-24cTaE0Y&t=743s) |
| S72 | practitioner | C | 2025-09-17 | How I Improved Rankings by 57% in 24 Hours | Nathan Gotch | [link](https://www.youtube.com/watch?v=12BnhcS3gsU&t=304s) |
| S73 | practitioner | C, D | 2026-08-11 | The Complete SEO Keyword Research Masterclass for 2026 | Nathan Gotch | [link](https://www.youtube.com/watch?v=9CajZ7SJQ_w&t=2666s) |
| S74 | practitioner | C | 2026-11-30 | Google's November Core Update: What It Actually Hit | Nathan Gotch | [link](https://www.youtube.com/watch?v=MgNObaPmNXE&t=667s) |
| S75 | practitioner | C | 2024-07-22 | How to do Local SEO Keyword Research | Ippei Kanehara | [link](https://www.youtube.com/watch?v=5OtDQR4BooU&t=187s) |
| S76 | opinion | C | 2026-08-04 | The High-Level Process for Creating a Topical Map (with Germans Frolovs) | James Dooley | [link](https://www.youtube.com/watch?v=IhGjaAai2Is&t=0s) |
| S77 | practitioner | C | 2026-08-18 | Building Topical Authority: How to Gain Traction For a New Topic (with David Quaid) | James Dooley | [link](https://www.youtube.com/watch?v=mE2Y-3fNorE&t=484s) |
| S78 | practitioner | C | 2026-09-04 | Advanced AEO Strategies (with Malte Landwehr, Jabez Reuben, Kasra Dash) | James Dooley | [link](https://www.youtube.com/watch?v=iO5UUShod5A&t=1149s) |
| S79 | opinion | C | 2024-01-19 | SEO is Relative: Modern Search Intent (with Lyndon Nelson-Allen) | iPullRank | [link](https://www.youtube.com/watch?v=DVedUBOQl98&t=611s) |
| S80 | practitioner | C | 2026-02-20 | Mining Transcripts for Fun and Profit (Jordan Choo) | iPullRank | [link](https://www.youtube.com/watch?v=t9L_smxG5yI&t=121s) |
| S81 | practitioner | C | 2025-02-05 | Death of the SEO keyword | Growth Memo | [link](https://www.youtube.com/watch?v=9p2Ce4JZOIM&t=210s) |
| S82 | practitioner | C | 2021-02-05 | Nigel Stevens on SEO data, forecasting, and agency value | Growth Memo | [link](https://www.youtube.com/watch?v=wdsVM-F34WY&t=1760s) |
| S83 | practitioner | C | 2019-11-20 | Why SEO Ranking Factors are category-specific (with Jordan Koene) | Growth Memo | [link](https://www.youtube.com/watch?v=tjf1hxXJU7A&t=670s) |
| S84 | practitioner | D | 2024-03-05 | The Secret Life of Google Queries: Rewriting and Semantic SEO Strategies | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=4Kp0IWpqERA&t=249s) |
| S85 | practitioner | C | 2026-11-17 | Topical Authority in 2027 and How Google Ranks Websites Now | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=JjRqqRKjdkA&t=1821s) |
| S86 | practitioner | D | 2024-11-27 | Topical Authority and Topical Maps in 5 Minutes | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=bWjlnI4gXxo&t=364s) |
| S87 | practitioner | C | 2024-05-12 | Is Reddit Rankings Increase Hurting Your Site Visibility? | Crawling Mondays | [link](https://www.youtube.com/watch?v=ASTgYViYp0s&t=307s) |
| S88 | practitioner | C | 2026-07-12 | AI Search Optimization (GEO, AEO): Common Errors & How to Optimize | Crawling Mondays | [link](https://www.youtube.com/watch?v=7hrGPw-p2RY&t=1149s) |
| S89 | practitioner | C | 2025-01-10 | SEO for Brand Recognition and Visibility | Crawling Mondays | [link](https://www.youtube.com/watch?v=bqvVmsDJXK0&t=367s) |
| S90 | practitioner | C | 2024-12-19 | Keyword research: Find the best terms for free and without tools | Seokratie | [link](https://www.youtube.com/watch?v=Qk9TcqryfRE&t=140s) |
| S91 | practitioner | C | 2021-02-19 | E-commerce SEO: The strongest SEO potential for online shops | SISTRIX | [link](https://www.youtube.com/watch?v=KV9-sTOD_RY&t=736s) |
| S92 | practitioner | C | 2025-07-24 | AI Insights mit Hanns Kronenberg: ChatGPT-Daten, Google AIO | SISTRIX | [link](https://www.youtube.com/watch?v=6PbvddA0WAQ&t=303s) |
| S93 | practitioner | C | 2025-02-04 | Warum Shops jetzt mehr Fokus auf Produktdetailseiten legen müssen | Bloofusion | [link](https://www.youtube.com/watch?v=G-PyZzbodo4&t=243s) |
| S94 | practitioner | C | 2024-09-27 | Keywords: Suchvolumen ist nicht das Wichtigste! (Lydia Flügel) | OMT | [link](https://www.youtube.com/watch?v=_0hQeeCXMVQ&t=1214s) |
| S95 | practitioner | C | 2024-12-03 | SEO Fight Club Episode 269: SEO Audits & Keyword Targeting | SEO Fight Club | [link](https://www.youtube.com/watch?v=jkZo6gkGWJw&t=1046s) |
| S96 | opinion | C | 2026-11-01 | SEO in the iGaming Industry (with Kushal Arora) | James Dooley | [link](https://www.youtube.com/watch?v=N98et2OlirY&t=726s) |
| S97 | official | A | 2026-12-06 | URL structure best practices for Google Search | Google Search Central | [link](https://developers.google.com/search/docs/crawling-indexing/url-structure) |
| S98 | practitioner | C | 2026-07-02 | Der SEO-Strategie-Workshop (Juli 2026) | Bloofusion | [link](https://www.youtube.com/watch?v=5gbf4Iwa5DI&t=792s) |
| S99 | practitioner | C | 2025-04-30 | The Messy Middle vs. the classic marketing funnel | SISTRIX | [link](https://www.youtube.com/watch?v=dH-VXzVUYiU&t=280s) |
| S100 | official | C | 2024-02-22 | How Google Search crawls pages | Google Search Central | [link](https://www.youtube.com/watch?v=JuK7NnfyEuc&t=61s) |
| S101 | practitioner | C | 2025-09-11 | Advanced Roofing SEO: Authority & Trust Strategies That Actually Work in 2025! | Ippei Kanehara | [link](https://www.youtube.com/watch?v=Dl7lcdjhQKU&t=243s) |
| S102 | practitioner | C | 2026-02-18 | Keyword Research Tutorial for Google and AI SEO | Ahrefs | [link](https://www.youtube.com/watch?v=KjK5-L-wDVg&t=245s) |
| S103 | practitioner | C | 2025-11-11 | The Ultimate Guide to Roofing GBP Verification in 2025 | Ippei Kanehara | [link](https://www.youtube.com/watch?v=6emkfVsNQEA&t=121s) |
| S104 | practitioner | C | 2026-06-25 | Null Suchvolumen = Null Traffic? Wie B2B-SEO ohne Keyword-Daten funktioniert (Aufzeichnung: 25.6.26) | Bloofusion | [link](https://www.youtube.com/watch?v=gtOyI3v152M&t=974s) |
| S105 | practitioner | C | 2026-05-03 | SISTRIX SEO Talk: Runde 12 (Aufzeichnung) (Beus, von Hülsen, Hövener & Wurster) \| OMT-Podcast #309 | OMT | [link](https://www.youtube.com/watch?v=B-8uxs5wDsg&t=930s) |
| S106 | practitioner | C | 2025-05-28 | How This Blog Dominates Google Preparing for Doomsday | Ahrefs | [link](https://www.youtube.com/watch?v=DQdpW8AkSkU&t=181s) |
| S107 | practitioner | C | 2025-02-06 | 7-Step Ecommerce SEO Checklist (2026) | Nathan Gotch | [link](https://www.youtube.com/watch?v=ITtyPCvGur8&t=122s) |
| S108 | practitioner | C | 2026-08-26 | SEO's Biggest Debates Right Now (with David Quaid) | Sterling Sky | [link](https://www.youtube.com/watch?v=TjrrE_OAWkU&t=1347s) |
| S109 | practitioner | C | 2024-06-26 | Watch This If Your Website Gets Under 10k Visits/Month | Ahrefs | [link](https://www.youtube.com/watch?v=_RVG1pJlGNE&t=183s) |
| S110 | practitioner | C | 2024-08-23 | The #SEOFOMO State of SEO Consulting in 2024 | Crawling Mondays | [link](https://www.youtube.com/watch?v=HKCjaq_1B7I&t=181s) |
| S111 | practitioner | C | 2025-03-26 | So baue ich eine SEO-Strategie! (Kai Spriestersbach) | OMT | [link](https://www.youtube.com/watch?v=C1ef4KoBB6E&t=972s) |
| S112 | practitioner | C | 2026-11-03 | The RIGHT Way to Track Your AI Visibility \| E54 The Whitespark Local Update | Whitespark | [link](https://www.youtube.com/watch?v=IHdTkHMwMss&t=669s) |
| S113 | official | C | 2026-10-21 | What can you actually put in a robots.txt? | Google Search Central | [link](https://www.youtube.com/watch?v=-jHONLQgE-s&t=192s) |
| S114 | practitioner | C | 2024-12-10 | SEO Fight Club - Episode 270 - Bing XML Sitemaps: Advanced Tech SEO, Schema & eCommerce Navigation | SEO Fight Club | [link](https://www.youtube.com/watch?v=icGsHhlwhvM&t=790s) |
| S115 | practitioner | C | 2024-11-04 | Technical SEO & Semantic SEO with Koray Tugberk Gubur | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=5PAoIhyalsg&t=734s) |
| S116 | practitioner | C | 2026-10-20 | Entity SEO: Is Google an Entity Based Algorithm (James Dooley Interviews Dixon Jones) | James Dooley | [link](https://www.youtube.com/watch?v=mlmAZNhXrTI&t=244s) |
| S117 | practitioner | C | 2025-03-31 | SEO Masterclass: In-Depth Interview with Experts Ritadeep Roy & Chavan Krishna (SEO for Saas) | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=PCNnLSCjSMc&t=1941s) |
| S118 | practitioner | C | 2025-03-26 | SISTRIX Website Clinic  Live SEO Tipps für bessere Rankings! Vanessa Wurster | OMT | [link](https://www.youtube.com/watch?v=qri9T6W4XH8&t=1156s) |
| S119 | practitioner | C | 2026-02-25 | Embeddings in der SEO-Praxis: Content-Gaps finden & Wettbewerber clustern (Live mit Olaf Pleines) | SISTRIX | [link](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=1334s) |

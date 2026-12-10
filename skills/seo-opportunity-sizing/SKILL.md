---
name: seo-opportunity-sizing
description: Estimates what an SEO task is worth before anyone does it, as a low and a high range of extra clicks per month from Search Console query rows, with a business value score, a probability of success, the effort and the time until the effect can show, then ranks tasks by value per effort. Covers existing pages, new pages, snippet and rich result work, refreshes, recovery claims, link, technical and Core Web Vitals work, AI Overview exposure, AI assistant traffic and local reviews. Use for "what will this fix bring", "which SEO tasks first", "prioritise the audit findings", "is this keyword worth a page", "forecast traffic for this content plan", "how many clicks if we reach position 3", "is chasing AI citations worth it" or "turn this to-do list into a ranked plan".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Sizing and ranking SEO opportunities

Sizing turns a list of possible tasks into a ranked plan. Each task gets a range of extra clicks, what those clicks are worth to the business, how likely the change is to work, what it costs and when it can show. The usual mistake is one optimistic number built from an old CTR curve and a tool's search volume. It overstates almost every task and hides that most of the upside sits on a few query rows of pages that already rank.

## Knowledge

Read from the `seo-knowledge` skill: `opportunity-sizing` before any estimate, `measurement-and-experiments` for verification windows and the noise of a page, `search-intent-and-keyword-strategy` before you size a new page or read a SERP, `bottleneck-and-foundations` when brand demand, authority or conversion caps the plan, `titles-and-snippets` for snippet work, `ai-search-and-geo` for queries with AI Overviews and for assistant traffic, `links-and-authority` for link work, `technical-performance` for Core Web Vitals and template fixes, `content-quality` for refreshes and conversion work, `structured-data-and-entities` for rich results, `local-and-international` for local and foreign markets, `indexing-and-crawling` for migrations and indexing time, `cannibalization` when two own URLs share a query, `internal-linking-and-architecture` for link placement, `spam-and-risk` before you use a competitor as a benchmark, and `algorithm-updates-log` before you read a long window.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data: page × query rows for at least the last three months, per device, the same weeks one year earlier, 12 to 16 months of weekly clicks, the page totals, the branded queries filter and a list of brand terms and product names.
- The live SERP for every query you size: the features above the first organic result, AI Overview presence and layout, and who ranks.
- Backlink data and competitor data: referring domains to the target page and domain and to the top 10.
- Keyword research data for new pages, with the monthly trend, not only the average.
- Web analytics: conversions per landing page and per source, AI assistant referrals and whether key events are tracked at all.
- Rank tracking, field Core Web Vitals per template, the site's change log and its own test history. AI visibility tracking for assistant work. For local work, review counts with dates for the client and the pack leaders.

When data is missing, say which data and which decision waits on it. Label any study figure that stands in for a site number as a fallback. A task you cannot size waits. The exception is a prerequisite that makes sizing possible, such as connecting Search Console or fixing what keeps a page that should rank out of the index. Mark it as a prerequisite and name the decision it unlocks.

## Method

### 1. Clean the window

1. Google states that Search Console data arrives about two to three days late and covers 16 months. Do not size on the last three days (OPP-033).
2. Google states that query rows leave out rare and anonymised queries, so their sum is lower than the page total. When the long tail matters, size on page totals and treat query rows as a sample (OPP-032).
3. Split branded from non-branded before you size anything. Practitioners recommend it because branded demand comes from marketing, product and press, search work rarely changes it, and it inflates CTR curves (OPP-035). Google states that the branded queries filter classifies with AI assistance and can misclassify. Check it against the brand term list (OPP-036).
4. Drop burst weeks. News, TV, campaigns, social posts and viral moments create impression bursts that organic work cannot repeat. Practitioners exclude weeks above roughly twice the median weekly impressions unless the burst recurs every year (OPP-008).
5. Handle seasonality. Compare with the same weeks one year earlier, or derive a seasonal index from 12 to 16 months of weekly clicks. Size on the peak season of the target country in which the change will be live, not on the planning month, and publish or update before that peak (OPP-007). Google states that Trends reads seasonal peaks over five years per country, separates growth from seasonality by comparing the last 12 months with earlier 12-month ranges, and shows rising terms before they peak. Trends topics beat single terms because they cover languages and misspellings (OPP-006).
6. For a foreign market, check which search engine leads before you forecast organic traffic. In one older project Naver results in South Korea were largely paid placements, a single case (LOC-074).

### 2. Test a recovery claim before you size it

1. For any task that claims to recover lost traffic, practitioners use one order: same period year over year, branded against non-branded, then average position. Falling clicks at stable positions mean lower demand or a SERP that absorbs the click, not a ranking problem (OPP-011).
2. Rising impressions with flat clicks and an average position beyond 20 mean the site is shown on pages few people reach. Studies show low CTR there in every curve, so title rewrites cannot close the gap. Size it as ranking work (BOT-005).
3. When AI Overviews could explain the loss, take the queries that showed one consistently, compare clicks and CTR year over year at stable position against queries without AI features, split cited and uncited queries, report conversions next to clicks, and lower the forecast only for that cluster (AIS-085, OPP-057).
4. Since late August 2026 Google has tested fully expanded AI Overviews for some queries. One news report, a hypothesis to test: record per priority query whether the expanded layout appears and split those clicks from the rest before reading a CTR drop as site-wide (AIS-081).
5. Size cannibalization only when it costs clicks: the wrong page ranks, rankings flip between URLs, or the combined result sits lower than one consolidated page would (CAN-002).

### 3. Set the expected CTR

1. Practitioners recommend the site's own curve: CTR per position bucket (1, 2, 3, 4-5, 6-10, 11-20) for non-branded queries over the last three months, per device. Use it when each bucket has a few hundred query rows (OPP-028).
2. Otherwise fall back to the study ranges, and say so. Published curves differ by device, country, SERP features, branded share and averaging. Recent position 1 values run from about 9% (median, non-branded, May to August 2026) to about 20% (US desktop average, 2026). Curves from 2020 to 2023 reported 27% to 40% and are an upper bound today (OPP-019). One study of 1.28 million non-branded query observations in five countries measured medians of 9.0%, 4.0% and 3.0% at positions 1 to 3 for May to August 2026, down from 15.9%, 5.6% and 4.6% in early 2025, with desktop falling far more than mobile (OPP-020).
3. Study working ranges (US, all queries, 2026):
   - Positions 4-5: 0.7% to 2.94%. Desktop 0.91% to 1.45%, mobile 1.34% to 2.94%, blended 0.7% to 1.1% (OPP-023).
   - Positions 6-10: 0.2% to 1.15%. Desktop 0.37% to 0.75%, mobile 0.30% to 1.15%, blended 0.2% to 0.6% (OPP-024).
   - Positions 11-20: 0.34% to 1.74%. Desktop 0.34% to 0.99%, mobile 0.65% to 1.74%, from few impressions per position and noisy (OPP-025).
4. CTR falls steeply after position 3. Every 2026 curve cited stays below 2% from position 6 on. Moving from 15 to 8 is worth far less than moving from 4 to 1 (OPP-022).
5. Use the low end of a working range as the expected CTR, per device where you know the mix, and the high end only as the upper value. The curves include branded queries, and one study puts position 10 at 0.8% for non-branded against 4.0% for branded queries (US, July 2026), so non-branded sizing belongs at the low end (OPP-026).
6. Never use 30% as the expected position 1 CTR (OPP-060).
7. Take the current CTR from Search Console, never from a curve (OPP-001).

### 4. Read the SERP of every sized query

1. Google states that SERP features follow the query: local intent brings local results, visual intent brings images (INT-011). Record which features show (AI Overview, ads, shopping, local pack, video, images, People Also Ask, forum results), because each lowers organic clicks (INT-012).
2. Record the number of blocks above the first organic result and apply the AI Overview or feature-heavy range. Practitioners observe AI Overviews pushing organic results down by roughly 200 to 1,000 pixels, and branded navigational queries reaching very high CTR at position 1 (OPP-016).
3. With an AI Overview on the page, studies show markedly lower top organic CTR: about 58% fewer position 1 clicks (one vendor, December 2025 against December 2023), roughly half (another vendor), position 1 from about 27% to about 11% in Germany, and a click on a traditional result in 8% of visits with an AI summary against 15% without. All are correlational. The direction is consistent, the size is not (OPP-021, AIS-024).
4. Below position 3 the studies contradict each other (OPP-027, see Decision rules). For a query with an AI Overview, size from the lower values.
5. Measure the site's own exposure before you apply any average loss: the share of clicks on queries with an AI Overview. One method found exposure from 1 to 2% of a domain's traffic (recipes) to 50 to 70% (health, calculators). A study of about 2,500 German shops found that the share of keywords with an AI Overview rose from 4.3% to 14.2% in a year, about 70% of them informational and about 0.2% of transactional queries (OPP-018).
6. Volume is not clicks. Some queries earn almost no clicks (a unit conversion query at about 0.17 clicks per search), and one vendor's sample showed AI Overviews on about 21% of keywords and about 58% of question queries. Use a clicks-per-search metric where available and treat simple fact questions with an AI Overview as visibility, not traffic (OPP-015). Know Simple queries and those dominated by answer boxes give visibility but few clicks. Size them with the AI Overview range and value them for brand visibility (INT-014).
7. Zero-click figures quoted in practice run from about 37% to about 68% because they mix years and definitions. Quote year and source with any such figure and size from the site's own CTR first (OPP-017).

### 5. Size existing pages

1. Click potential of a query row = monthly impressions in a stable window × (expected CTR at the target position − current CTR) (OPP-001). Size per query and page row, then sum. A page-level average position mixes head and tail queries and hides where the upside is (OPP-003). Report per page, because a page ranks for many queries of one intent and rank trackers see only a subset (INT-047).
2. Give a low and a high value from the low and the high CTR at the target position, and name the window, the device mix and the assumptions (OPP-002).
3. Demand caps the gain at impressions × the realistic top CTR of that SERP. A query with 50 impressions a month is no priority, whatever the position gap (OPP-004).
4. Snippet work. Practitioners treat a stable top 3 position with CTR clearly below the site's own curve as snippet work first, unless an AI Overview or a SERP feature explains the gap (OPP-052). Practitioners see a better title or snippet raise CTR at the same position, fastest for pages at a stable top 5 position with CTR below the curve (TTL-027). Size title changes only for pages with impressions, a top 10 position stable for at least four weeks and a CTR gap against the site's curve (TTL-045). Size descriptions first where the snippet can win a click: top 10 pages with impressions and transactional pages with few AI Overviews (TTL-023).
5. Rich results. Google states that valid markup makes a page eligible and never guarantees a rich result (SDE-002). Practitioners see markup act through rich results and their clicks, not rankings. Size it as a CTR effect where a rich result shows, never as a ranking jump (SDE-007). Practitioners add product markup once the page reaches page one and competitors there show rich results, and see it help mainly in product carousels and shopping surfaces, not overall rankings (TTL-057).
6. Refreshes. Practitioners on six unrelated channels report refreshing an existing URL with the same intent as the fastest content win, with single-page cases from days to about two months and no controls. Candidates are pages that lost the most clicks year over year, used to rank and still hold referring domains, or sit just outside the top results. Give new pages 6 to 12 months before a refresh and avoid full rewrites of pages already in the top 3 (CON-027).
7. Templates. Practitioners recommend grouping findings by template and stating the expected impact per group. The same 404 matters on a page with potential and not elsewhere (BOT-011).

### 6. Size new pages

1. Potential = summed monthly volume of the queries the page can serve × CTR at the position it can realistically reach in three to six months × a coverage share for the variants it will rank for (OPP-042).
2. Judge the reachable position from what ranks now. With much stronger sites and exactly matching intent in the top results, assume page 2 first. Pages of similar strength make positions 4 to 10 a fair working assumption (OPP-043).
3. Compute bottom-up and top-down and report the overlap as the range (OPP-056, see Decision rules).
4. Treat volumes as order-of-magnitude signals. Google states that Keyword Planner shows ranges and groups close variants, and third-party volumes are modelled (INT-040). Practitioners report tool volumes as 12-month averages, often bucketed or modelled from clickstream. A vendor test of 72,635 keywords (June 2021) found Keyword Planner far off about half the time, worst on local queries. Check the monthly trend before you trust an average for a seasonal query (OPP-009). Third-party traffic estimates for competitor pages can be off by a multiple. Calibrate them against a second source or a site whose real numbers you know (OPP-005).
5. Do not drop a query on volume alone. Practitioners treat volumes below about 200 a month as modelled guesses, and People Also Ask and fan-out questions often show zero volume yet bring impressions. Validate demand with Search Console impressions after publishing (INT-041). In B2B and niche markets zero-volume queries with clear buying intent can be worth more than high-volume informational ones (INT-042). Source those topics from sales, support and Search Console and score them by audience fit, offer fit, purchase intent and effort, not volume (OPP-039).
6. A bottom-of-funnel query with solid clicks at a weak position (around 9) through a page that barely matches it shows demand the site does not serve. One case suggests a dedicated page after checking that no other URL targets the query. It is a hypothesis to test (INT-054).
7. Commercial keywords with real volume can be easier to win when the ranking pages do not use the exact term in title, slug or H1. Check the SERP before you choose between candidates (TTL-059).
8. A new-page estimate is one order of magnitude, not a forecast. Prefer work on existing pages with impressions when both compete for the same slot (OPP-044). Before you size more pages of a type that has never earned traffic, compute the click concentration per page (MEA-077).

### 7. Set the probability of success

1. Default for unproven on-page changes: about 0.2 to 0.3, unless the site has its own test history. Practitioners report that only about 10 to 20% of tests won in a large split-testing programme (the best reach the high 20s), and a change that tested positive can still fail at full rollout (OPP-040).
2. Feasibility comes from the competition, not the volume. A weak site in the top five marks a winnable query. Compare the target page's referring domains with the top-10 median. When the top pages have hundreds to thousands and the target page has few, on-page work alone will not move it. A high-authority competitor with low traffic value per page is often easier to beat (OPP-041). Keyword difficulty is a tool estimate built mostly from the top-10 link profiles and not comparable between tools. Check the ranking pages' own links (INT-034).
3. Look for openings in the actual top 10: pages of similar strength, smaller sites, forums or outdated pages. A SERP held only by much stronger brands with matching pages is a long-term bet (INT-035). Flag brand navigational SERPs and walls of large publishers as unwinnable instead of scoring them. Low link difficulty can hide a brand-owned transactional SERP (INT-036).
4. Link gap. Practitioners on unrelated channels agree that links still move rankings when the site has clearly fewer relevant referring domains than the pages above it. Compare with the top 5 and plan link work only where the gap is real (LNK-004). Practitioners observe that on head terms held by strong brands, on-page work alone rarely reaches page one, because their link and brand signals compensate for average content. Compare the backlink and brand gap with competitor and backlink data before promising a head-term ranking, size such gains at the low end and say why in the item (BOT-017, LNK-071). Bottom-of-funnel pages can rank without links but usually take longer, and a small steady link programme shortens that (LNK-067). Pages linked from strong pages are commonly observed to be discovered and refreshed sooner and to rank better (ARC-016).
5. Brand ceiling. Practitioners observe that brand demand caps non-brand potential: an incumbent with far more branded searches (one local case about 720 against 20 a month) holds head terms even with weaker content. Read brand volume from Search Console impressions, since tools under-report it. Where a competitor's brand demand dwarfs the client's, size on long-tail leads and promise no head-term timeline (OPP-014, BOT-023). When conversion, local proximity or brand demand is the limit, fix the lead path before buying traffic, report the location or brand ceiling to the human, and size search work at the low end until it moves (BOT-029). The threshold is disputed (BOT-060, see Decision rules).
6. Small businesses. Google states that broad head terms (a restaurant plus a big city) are mostly out of reach and of little use for small businesses, and that traffic built on commodity facts is fragile because Search answers it directly. Size on well-defined local and service queries and discount commodity-fact traffic (OPP-013).
7. Benchmarks. Do not benchmark against a competitor whose jumps came from link blasts or mass AI pages. Such gains are often cleaned up by a later update, so note whether they survive it (SPM-008). Record parasite pages in the client's SERPs and do not read their persistence as tolerance or use them as a benchmark (SPM-068, a hypothesis-level claim from one practitioner).

### 8. Weight by business value

1. Practitioners recommend weighting clicks by value before volume: a 0 to 3 fit score (does the offer solve the searcher's problem), CPC as a commercial proxy, distance from the core transactional topic and ticket size in local markets. One business saw conversion rates differ about 40-fold between keyword groups. Write the value score and its basis next to the click range (OPP-038).
2. Traffic the business cannot convert or serve is no opportunity. Count revenue potential, queries that already convert in paid search, and side benefits such as links from embeds or tools (INT-045).
3. Comparison and alternatives pages for buyer queries often carry far more traffic value than a broad guide of similar effort (one cited pair: about 17,000 against 1,900 USD a month in third-party estimates). Compare traffic value per URL in the site's own data and rank tracking before you shift writing time (CON-070).
4. On landing pages with solid organic traffic but few conversions, practitioners analyse a behaviour segment before rewriting: organic channel, that landing page, sessions without the conversion event, split by device and by new and returning visitors, patterns across many sessions (MEA-075). One practitioner reports that conversion work there can pay more than more traffic, with 25 times the revenue from unchanged traffic after rewriting the first screen, reviews and FAQ. That is a single case, a hypothesis to test, and reviews are never written or edited (CON-075).
5. For informational content plans on AI Overview queries, recompute payback before approval. If clicks halve, payback time more than doubles (OPP-053).

### 9. Size technical, performance and trust work

1. Google states that Core Web Vitals are used by its ranking systems, that good scores do not guarantee top rankings and that chasing perfect scores only for SEO may not be the best use of time. HTTPS, interstitial and mobile fixes do not directly help a site rank (PRF-008). Google states there is no single page experience signal and Googlers say small Core Web Vitals gains do not show in rankings (PRF-009). Google states that relevance comes first and page experience helps most when many pages are similarly helpful (PRF-010). Practitioners find no or tiny ranking effects, a tiebreaker at most, and expect conversions and engagement to gain more (PRF-012). Size performance work in conversions and engagement, not rankings.
2. Prioritise performance work by the traffic of affected templates and their distance from "good", not by lab scores (PRF-027). Fix poor first, needs improvement second, then stop (PRF-013). One template fix beats many page fixes (PRF-025).
3. A content or relevance gap outranks a performance gap, unless the page is poor on Core Web Vitals and already ranks in the top 5 (PRF-029).
4. Trust page elements alone (author boxes, method pages, source lists) showed no algorithmic effect in one publisher's experience. Size no ranking gain from them (CON-024, a single source).
5. Never size ranking gains from CTR or engagement work. Practitioners cite trial testimony that NavBoost uses about 13 months of click data, which Google documents nowhere. Treat click satisfaction as a slow, long-window effect (UPD-074). Google documents no "higher CTR, higher rank" rule (TTL-029). A 2018 internal Google deck, public since 2023, calls the link between user behaviour and result quality tenuous and hard to read from single examples. Read it neither as proof that clicks count nor that they do not (TTL-062).

### 10. Size AI assistant work

1. Studies show that ranking in the index an assistant grounds on is the strongest known correlate of AI citation, not a guarantee. Page-one Google rankings correlated about 0.65 with LLM brand mentions (finance and SaaS, January 2025), yet only about 38% of AI Overview citations came from the top 10 for the same query (863,000 keywords, March 2026). Report citation per engine separately from organic position and never forecast citations from rank alone (AIS-016).
2. Size assistant traffic as a small share. Several agency datasets put AI assistants at about 0.5 to 2% of organic traffic or leads (OPP-049). One web analytics study of 100 sites over 12 months found ChatGPT sessions at 0.62% of Google organic sessions, converting at 13.8% against 3.02%, while Google organic drove about 27 times more conversions than all LLMs together. Judge by conversion volume, not rate, and first check that the site tracks key events (45 of the 100 did not) (AIS-076). Practitioners report AI assistant shares from about 0.6% to at most about 8% of leads. Measure the site's own AI assistant leads before you shift budget from search (MEA-068).
3. Practitioners report ChatGPT as the bulk of measurable LLM referrals, and a leaked dataset put the CTR of its links at about 0.7%. Size assistant work by the site's own referral and lead data, not industry shares (AIS-027, AIS-077).
4. Practitioners report that Google demand does not show AI demand. Run a topic's prompts over several weeks with AI visibility tracking before you plan work for it, and weigh the result next to search value, difficulty and effort. One agency weights AI visibility only when tracked prompts name the brand or comparable brands in roughly 20% of answers (AIS-056).
5. Use the AI visibility data you already have and pay for new prompt runs only when a decision depends on them (AIS-041).
6. Never promise a citation as a traffic fix. In two published site cases a citation did not protect clicks: a retail site lost about 48% of clicks on cited queries, a SaaS site about 76% on uncited ones (AIS-026, a hypothesis-level finding).

### 11. Size local review work

1. Practitioners see review pace relative to the local pack matter more than the total count. Compare the client's count and last eight weeks of reviews with the pack leaders and report the gap as a concrete target (LOC-033).
2. One update analysis found dense competitor clusters lost most while smaller listings expanded. Use competitor density around each location when you forecast, as a hypothesis to test (LOC-051).

### 12. Set the time to effect

1. Google states that some changes take effect in a few days, while signals that a site is helpful overall can take months (MEA-006).
2. Practitioners measure titles and snippets for at least four weeks from the day Google shows the new text (MEA-007), on-page updates four to eight weeks after recrawl (MEA-008), and new pages after three to six months, longer in competitive SERPs (MEA-009).
3. Practitioners see new content settle after about 6 to 8 weeks, title and description changes can show within days, a new domain need about two years for contested head terms, organic programmes for new businesses often show proof only in year three, and pages at positions 6 to 7 can reach the top three within a year. Set the verification window by change type. Never promise head-term results for a new domain within a year (BOT-039).
4. Migrations: one study of 892 domain migrations (third-party estimates, crowd-sourced, migration quality not controlled) found 523 days on average until the new domain matched the old one and 17% not recovered after 1,000 days (IDX-055).
5. Indexing: second-hand figures from a Google talk (discovery of a new URL in about 20 hours, slowest cases months or never) only tell a client when a URL counts as stuck. Then check its links and quality instead of resubmitting (IDX-072, unpublished by Google).

### 13. Score and rank

1. Score = estimated clicks (range) × value per click × probability of success ÷ effort. Write the four inputs into the task (INT-044). Use the low end of the click range as the expected value (OPP-026).
2. Order the rows: first positions 1 to 3 that lose clicks (protect, because small losses at the top outweigh moves further down), then high-impression queries at positions 4 to 15 whose intent the page already matches. Treat 16 to 50 as longer work. Beyond 50 is usually a wrong-intent page that needs its own URL. Sort every sized row into protect, improve, validate or remove (OPP-051).
3. Existing pages with impressions at positions 4 to 20 usually beat new pages on probability and effort. Work through them first unless a clear gap with high value exists (INT-046).
4. A gain below the noise of the page does not justify its own verification. Bundle it with related pages or skip it (OPP-054).
5. Several changes in a fixed order become one project with one measurement on the money pages it should lift, sized from their query rows. A project whose low end is below the noise waits (BOT-049).
6. Never present the high end as the expected result. Report the range and what would move it (OPP-055).

## Decision rules

- **Own curve or study curve?** Practitioners recommend the site's curve when each bucket has a few hundred non-branded rows, study ranges otherwise (OPP-028). Studies win over the 30% rule of thumb (dispute OPP-060, B): practitioners still use about 30% for a plain position 1, 2026 studies measure about 9% to 20%, and 30% matches 2020 to 2023 curves. Action: own curve first, then study ranges, never 30%.
- **Bottom-up or top-down for new pages? (dispute OPP-056, C).** Bottom-up sizes per query from impressions or volume × CTR gap. Top-down starts from the real organic traffic of pages already ranking for the topic or the addressable market, with two data sources, because single-keyword volume undercounts variants. Verdict: both are valid, bottom-up for existing pages with Search Console data, top-down for new topics. Action: for a new page compute both and report the overlap as the range. When they differ by more than a factor of three, say so and use the lower value as expected.
- **How many clicks do AI Overviews take? (dispute OPP-057 and AIS-085, B).** Google states total organic clicks are relatively stable and quality clicks slightly up, without figures. Studies show 35 to 60% lower top-result CTR and informational sites losing 10 to 50% year over year while purchases hold. Others show curves nearly equal past position 3 and transactional queries barely touched, with client impact from none to 55%. Verdict: the direction is settled and the click-loss side is stronger for informational queries, but the size does not transfer to one page. Stable totals can hide a shift toward forums, video and big brands. Action: compare the site's own clicks per query group before and after an AI Overview appeared, size from that, and use study ranges only as fallback.
- **AI Overviews below position 3 (OPP-027, B).** One study reports 0.3% to 0.5% at 4-5 and 0.1% to 0.3% at 6-10 with an AI answer (3.7% and 2.5%, and 0.5% to 1.8%, without). Another finds the curves nearly equal past position 3 (October 2026). Action: size from the lower values.
- **Is brand demand a precondition? (dispute BOT-060, C).** Several practitioners say brand awareness drives rankings and sites without branded searches lose in core updates. Others show new sites win on precise long-tail and bottom-of-funnel queries first, and Google states a generic brand name becomes findable as users show they want it. Verdict: no settled truth on a threshold. Action: record branded impressions. When they are near zero and competitor brands hold the head terms, size at the low end, plan long-tail and bottom-of-funnel pages first, tell the human that brand building outside search would raise the ceiling, and quote no threshold as fact.
- **What do low AI referral counts mean? (AIS-077, C).** One side sizes AI work by referral share and conversion. Critics say assistants work like a brand channel whose effect does not show in clicks. A working paper on about 1,900 shops (not peer reviewed) valued a paid ChatGPT visit at about a third of a paid Google visit. Action: size by the site's own referrals and conversions, report presence in answers next to them as influence, never as a traffic promise, and do not move budget from search on referral counts alone (OPP-049).
- **How much do Core Web Vitals weigh? (dispute PRF-038, C).** Google and practitioner correlation work find no or tiny effects. One uncontrolled case reports drops of 20 to 40% within 48 hours after a site regressed to poor. Verdict: the small-effect side is stronger, and a sudden regression usually comes with other breakage. Action: after a release that sharply worsens field metrics, compare clicks per template against the 28 days before and check rendering and server errors before blaming Core Web Vitals. Treat a speed-related drop as a hypothesis unless site data ties it to a deploy.
- **Is HTTPS a ranking factor? (dispute PRF-037, C).** Google's 2014 post called it a lightweight signal, its current page experience doc says aspects beyond Core Web Vitals do not directly help rank. No settled truth, too small to plan on. Action: keep HTTPS mandatory, size a migration as security and trust work and baseline clicks only to catch damage.
- **Snippet or ranking work?** A stable top 3 with CTR clearly below the site's curve is snippet work (OPP-052, C). Rising impressions, flat clicks and a position beyond 20 is ranking work (BOT-005, B).
- **Existing page or new page?** Prefer existing pages with impressions at 4 to 20 (INT-046, OPP-044, C) unless a clear gap with high value exists.
- **Link work or not?** Only where the referring-domain gap to the top 5 is real (LNK-004, OPP-041, C).

## Output

For each task, in this order:

1. What changes on the site, in plain words, and the pages or template affected.
2. The click range first, then the calculation with every input. For example, +120 to 192 clicks per month on /pricing from 12,000 impressions per month × (expected CTR 1.8% to 2.4% at positions 4-5 from the site's own curve, minus 0.8% today). Name the window, device mix, brand split, SERP features recorded and whether the CTR came from the site's curve or a study.
3. The baseline with its date window and source.
4. Value score and its basis, probability and its basis, effort, and the resulting score.
5. Time to effect and the verification window with the date to check, by change type.
6. What would move the range up or down.
7. The topic, rule IDs and tier in tier wording: "Google states" for A, source scope and range for B, "practitioners recommend" or "commonly observed" for C, "a hypothesis to test" for D. Mark anything resting only on C or D as needing site data.

End with a ranked table: task, sort class (protect, improve, validate or remove), click range, value, probability, effort, score, time to effect, topic and tier. List prerequisites, bundled items and tasks left out for missing data below it, each with the data or decision it waits on.

## Rules this skill applies

- AIS: AIS-016, AIS-024, AIS-026, AIS-027, AIS-041, AIS-056, AIS-076, AIS-077, AIS-081, AIS-085
- ARC: ARC-016
- BOT: BOT-005, BOT-011, BOT-017, BOT-023, BOT-029, BOT-039, BOT-049, BOT-060
- CAN: CAN-002
- CON: CON-024, CON-027, CON-070, CON-075
- IDX: IDX-055, IDX-072
- INT: INT-011, INT-012, INT-014, INT-034, INT-035, INT-036, INT-040, INT-041, INT-042, INT-044, INT-045, INT-046, INT-047, INT-054
- LNK: LNK-004, LNK-067, LNK-071
- LOC: LOC-033, LOC-051, LOC-074
- MEA: MEA-006, MEA-007, MEA-008, MEA-009, MEA-068, MEA-075, MEA-077
- OPP: OPP-001, OPP-002, OPP-003, OPP-004, OPP-005, OPP-006, OPP-007, OPP-008, OPP-009, OPP-011, OPP-013, OPP-014, OPP-015, OPP-016, OPP-017, OPP-018, OPP-019, OPP-020, OPP-021, OPP-022, OPP-023, OPP-024, OPP-025, OPP-026, OPP-027, OPP-028, OPP-032, OPP-033, OPP-035, OPP-036, OPP-038, OPP-039, OPP-040, OPP-041, OPP-042, OPP-043, OPP-044, OPP-049, OPP-051, OPP-052, OPP-053, OPP-054, OPP-055, OPP-056, OPP-057, OPP-060
- PRF: PRF-008, PRF-009, PRF-010, PRF-012, PRF-013, PRF-025, PRF-027, PRF-029, PRF-037, PRF-038
- SDE: SDE-002, SDE-007
- SPM: SPM-008, SPM-068
- TTL: TTL-023, TTL-027, TTL-029, TTL-045, TTL-057, TTL-059, TTL-062
- UPD: UPD-074

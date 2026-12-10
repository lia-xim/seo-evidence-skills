---
topic: opportunity-sizing
title: Opportunity sizing
summary: Estimate additional clicks as a range from demand, impressions, CTR gaps, seasonality, SERP features and AI Overview exposure, then weight by value and probability before you rank work.
last_reviewed: 2026-12-06
---

# Opportunity sizing

Use this before you state the expected effect of a task or rank work by value. The
output is a range of additional clicks per month with its inputs, never a single
promise. Then weight it by value and probability of success.

## The core estimate

- `OPP-001` Click potential of a query on a page = monthly impressions in a stable window × (expected CTR at the target position − current CTR). Take the current CTR from Search Console, not from a curve. [C; S41]
- `OPP-002` Always give a low and a high value, from the low and the high CTR at the target position, and name the window, the device mix and the assumptions. A single number pretends a precision that no CTR data has. [C; S1, S2]
- `OPP-003` Size per query and page row, then sum. A page-level average position mixes head and tail queries and hides where the upside is. [C; S34, S52]
- `OPP-004` Demand caps the gain: a page cannot win more than its impressions × the realistic top CTR of that SERP. Ranking higher on a query with 50 impressions a month is not a priority, whatever the position gap. [C; S41, S53]
- `OPP-005` Traffic estimates of third-party tools for competitor pages can be off by a multiple. Calibrate them against a second source or a site whose real numbers you know before a forecast uses them. [C; S34]

## Demand and seasonality

- `OPP-006` Google states that rising terms (Trending Now, Explore without a term) show topics before they peak, that seasonal peaks are read over five years and per country, and that growth is separated from seasonality by comparing the last 12 months with earlier 12-month ranges. Trends topics beat single terms because they cover languages and misspellings. [A; S11, S12]
- `OPP-007` Compare a window with the same weeks one year earlier, or derive a seasonal index from 12 to 16 months of weekly clicks. Size on the peak season of the target country in which the change will be live, not on the planning month, and publish or update before that peak. [C; S11, S13, S54]
- `OPP-008` News, TV, campaigns, social posts and viral moments create impression bursts that organic work cannot repeat. Exclude weeks above roughly twice the median weekly impressions unless the burst recurs every year. [C; S55]
- `OPP-009` Keyword volumes from research tools are 12-month averages, often bucketed or modelled from clickstream. A vendor test of 72,635 keywords (June 2021) found Keyword Planner far off about half the time, worst on local queries, and with ad spend its values are midpoints of about 50 fixed buckets that merge close variants. Both vendors sell alternative volumes. Check the monthly trend before you trust an average for a seasonal query. [C; S17, S43]
- `OPP-010` Google states that a traffic drop can be lost demand or a competing product rather than a site problem, and to check Trends by country and category first. [A; S13]
- `OPP-011` Practice uses the same order for any traffic loss: same period year over year, branded against non-branded, then average position. Falling clicks at stable positions mean lower demand or a SERP that absorbs the click, not a ranking problem. Run this check before any task that claims to recover lost traffic. [C; S39, S46]
- `OPP-012` Check demand before betting on SEO. Established product types almost always have search demand, new categories often do not. Target the problem the product solves, or create demand with brand and paid campaigns that search later captures. A short paid campaign tests fast whether a keyword converts. When there is no measurable demand, say so and propose a problem-led topic set or a paid test instead of a content plan. Some of these speakers sell ads. [C; S30, S37, S44]
- `OPP-013` Google states that broad head terms (a restaurant plus a big city) are mostly out of reach and of little use for small businesses, recommends asking customers what they searched and where, and states that traffic built on commodity facts (start times, puzzle answers) is fragile because Search answers it directly. Size small businesses on well-defined local and service queries and discount commodity-fact traffic. [A; S14, S15]
- `OPP-014` Brand demand caps non-brand potential: an incumbent with far more branded searches (one local case: about 720 against 20 a month) holds head terms even with weaker content. Tools under-report brand volume, so read it from Search Console impressions. Where a competitor's brand demand dwarfs the client's, size on long-tail leads and promise no head-term timeline. [C; S27, S35]

## From volume to clicks

- `OPP-015` Volume is not clicks. Some high-volume queries earn almost no clicks (a unit conversion query at about 0.17 clicks per search). A vendor's SERP sample of about 146 million results (September 2025) showed AI Overviews on about 21% of keywords and about 58% of question queries. Use a clicks-per-search metric where available and treat simple fact questions with an AI Overview as visibility, not traffic. [C; S16, S50]
- `OPP-016` SERP features above the first organic result lower organic CTR: ads, shopping units, local packs, video and image blocks, AI Overviews. AI Overviews push organic results down by roughly 200 to 1,000 pixels, and some SERPs need several screens of scrolling to reach organic. Branded navigational queries reach very high CTR at position 1. Record the number of blocks above organic for every sized query and apply the AI Overview or feature-heavy range. [C; S2, S19, S21, S31]
- `OPP-017` Zero-click figures quoted in practice range from about 37% to about 68% because they mix years and definitions. The 2026 reference retold in practice is about 68% of US searches without a click (January to April 2026). Quote year and source with any zero-click figure and size from the site's own CTR data first. [C; S31]
- `OPP-018` AI Overview exposure differs strongly by industry: one method found the share of a domain's traffic on AI Overview keywords between 1 to 2% (recipes) and 50 to 70% (health, calculators). A study of about 2,500 German shops found the share of keywords with an AI Overview rose from 4.3% to 14.2% in a year, about 70% of them informational and only about 0.2% of transactional queries. Measure the site's own exposure (share of clicks on queries with an AI Overview) before applying any average loss figure. [C; S42, S46, S51]

## CTR by position: ranges, not constants

- `OPP-019` Published CTR curves disagree widely because they differ in device, country, SERP features, branded share and averaging. Recent position 1 values range from about 9% (median, non-branded, May to August 2026) to about 20% (US desktop average, 2026). Older curves from 2020 to 2023 reported 27% to 40% and are an upper bound today. [B; S1, S2]
- `OPP-020` SE Ranking (1.28 million non-branded query observations in five countries) measured median CTR of 9.0% at position 1, 4.0% at position 2 and 3.0% at position 3 for May to August 2026, against 15.9%, 5.6% and 4.6% for January to April 2025. Desktop fell far more than mobile. [B; S1]
- `OPP-021` With an AI Overview on the page, top organic CTR is markedly lower: Ahrefs estimates 58% fewer clicks for position 1 (December 2025 against December 2023), Advanced Web Ranking describes roughly half, SISTRIX data for Germany shows position 1 falling from about 27% to about 11%, and Pew found users clicked a traditional result on 8% of visits with an AI summary against 15% without. The direction is consistent, the size is not (see Disputes). [B; S2, S3, S4, S48]
- `OPP-022` CTR falls steeply after position 3. From position 6 on, every 2026 curve cited here stays below 2%, page 2 included. Moving from 15 to 8 is worth far less than moving from 4 to 1. [B; S2, S9]
- `OPP-023` Positions 4-5: 0.91% to 1.45% on desktop and 1.34% to 2.94% on mobile (Advanced Web Ranking, US, all queries and SERP types, September and October 2026), 0.7% to 1.1% blended across devices (First Page Sage, US-weighted, March to August 2026). Working range: 0.7% to 2.94%. [B; S2, S9]
- `OPP-024` Positions 6-10: 0.37% to 0.75% on desktop and 0.30% to 1.15% on mobile (Advanced Web Ranking, same scope), 0.2% to 0.6% blended (First Page Sage, same scope). Working range: 0.2% to 1.15%. [B; S2, S9]
- `OPP-025` Positions 11-20: 0.34% to 0.99% on desktop and 0.65% to 1.74% on mobile (Advanced Web Ranking, same scope). First Page Sage publishes no values beyond position 10. Page 2 values rest on far fewer impressions per position than page 1 and are noisy. Working range: 0.34% to 1.74%. [B; S2]
- `OPP-026` Use the low end of a working range, per device where you know the device mix, as the expected CTR, and the high end only as the upper value of the estimate. These curves include branded queries, and Advanced Web Ranking's own split puts position 10 at 0.8% for non-branded against 4.0% for branded queries (US, July 2026), so non-branded sizing belongs at the low end. The ranges are the study fallback named in the next rule but one. [B; S9, S10]
- `OPP-027` With an AI Overview on the page, the studies contradict each other below position 3: First Page Sage reports 0.3% to 0.5% at positions 4-5 and 0.1% to 0.3% at 6-10 when an AI answer is present (3.7% and 2.5%, and 0.5% to 1.8%, without one), while Advanced Web Ranking finds the curves with and without an AI Overview nearly equal past position 3 (October 2026). For a query with an AI Overview, size from the lower values. [B; S2, S9]
- `OPP-028` The best curve is the site's own: compute CTR by position bucket (1, 2, 3, 4-5, 6-10, 11-20) for non-branded queries over the last three months, per device. Use it when each bucket has a few hundred query rows. Fall back to the study ranges otherwise. [C; S56, S57]
- `OPP-029` Search Console counts every link inside an AI Overview at the position of the AI Overview, often position 1. A low CTR at "position 1" can therefore be an AI Overview citation, not a weak snippet. [B; S1]

## Read Search Console correctly

- `OPP-030` Average position is the topmost position of the property's result per impression, averaged over impressions. Impressions and position depend on what the user actually saw. [A; S7]
- `OPP-031` A Google logging error made impressions from 2025-05-13 to 2026-04-27 inaccurate, and corrected data may show fewer. Impressions, CTR and average position in that window are affected, clicks are not. Never compare impressions or CTR across that boundary. Use clicks, or windows that lie fully outside it. [A; S5]
- `OPP-032` Query rows leave out rare and anonymised queries, so the sum of query rows is lower than the page total. When the long tail matters, size on page totals and treat query rows as a sample. [A; S7]
- `OPP-033` Search Console data arrives with a delay of about two to three days and covers 16 months. Do not size on the last three days. [A; S7]
- `OPP-034` Clicks from AI Overviews and AI Mode count in the Web search type of the Performance report. Until 2026-12-01 the generative AI report showed impressions only. For clicks and CTR in that report since then, see AIS-032. [A; S8]

## Branded and non-branded

- `OPP-035` Split branded from non-branded queries before you size. Branded demand is created by marketing, product and press. Search work rarely changes it, and it inflates CTR curves. [C; S10, S39]
- `OPP-036` Search Console has a branded queries filter in the Performance report. Google classifies queries with AI assistance, so it can misclassify. Check the brand split against a list of brand terms and product names. [A; S6]
- `OPP-037` A drop in branded clicks is a brand or demand question first, an SEO question second. Check impressions of the brand query and Trends by country and category (see Demand and seasonality) before you plan page work. [C; S13, S39]

## Value and probability

- `OPP-038` Weight clicks by business value before volume: a 0 to 3 fit score (does the offer solve the searcher's problem), CPC as a commercial proxy (no advertisers usually means weak commercial value), distance from the core transactional topic (core, one step, two steps removed) and ticket size in local markets. One business saw conversion rates differ about 40-fold between keyword groups. Write the value score and its basis into the task next to the click range. [C; S16, S21, S28, S34]
- `OPP-039` In B2B and niche markets, queries with 0 to 50 tool searches can come from exactly the right buyer, and Search Console often shows impressions for topics that tools list at zero. Source B2B topics from sales, support and Search Console, and score them by audience fit, offer fit, purchase intent and effort, not volume. [C; S33, S38, S45]
- `OPP-040` Probability of success is lower than most plans assume: in a large split-testing programme only about 10 to 20% of SEO tests won (the best programmes reach the high 20s), and a change that tested positive can still fail at full rollout. Use about 0.2 to 0.3 as the default probability for unproven on-page changes unless the site has its own test history. [C; S32]
- `OPP-041` Feasibility comes from the competition, not the volume. A weak site in the top five marks a winnable query. When the top pages have hundreds to thousands of referring domains and the target page has few, on-page work alone will not move it. A competitor with high authority but low traffic value per page is often easier to beat. Compare the target page's referring domains with the top-10 median and set the probability accordingly. [C; S21, S36]

## Pages without impressions yet

- `OPP-042` For a new page: potential = summed monthly volume of the queries it can serve × CTR at the position you can realistically reach in three to six months × a coverage share for the variants it will actually rank for. A top page ranks for hundreds of related queries, so cross-check top-down (see Disputes). [C; S16, S33, S34]
- `OPP-043` Judge the realistic position from what ranks now: if the top results are much stronger sites with exactly matching intent, assume page 2 first. If pages of similar strength rank, positions 4 to 10 are a fair working assumption. [C; S36, S58, S59]
- `OPP-044` Treat a new-page estimate as one order of magnitude, not a forecast. Prefer work on existing pages with impressions when both compete for the same slot. [C; S34, S60]
- `OPP-045` Pages with zero impressions over a full year are the first audit pile (merge, retarget or remove). List them before you size new content. [C; S20]

## Measuring what the work is worth

- `OPP-046` Judge search work by leads, revenue and margin, not by a visibility index. Visibility indices are weighted keyword scores without an absolute "good" value and mislead with the wrong country database or ambiguous brand keywords (one clinic: index halved while clicks fell 7%). A minority keeps traffic as a KPI because AI mentions break attribution. Report clicks and conversions first, visibility only as context. [C; S47]
- `OPP-047` Clicks and conversions concentrate on few URLs: on one small blog 15 of 107 URLs earned 1,181 of 1,272 clicks, and one consultant found about 20% of URLs producing about 80% of conversions on every audited site. Build a cumulative clicks curve from the pages export and monitor the top converting URLs first. A large zero-click share is a hint, not proof, of a quality problem. [C; S30, S40]
- `OPP-048` Local search: calls from organic Business Profile listings can fall while rankings hold, because of image-style and AI local packs without call buttons and more ads in and above the pack. Click behaviour differs sharply by vertical (in one EU hotel user study most mobile clicks went to ads and directories). Size local work on calls and leads, not pack positions, and do not use generic CTR curves for local packs. [C; S23, S24, S25, S26]

## AI referrals

- `OPP-049` Google still carries most traffic. Across several independent agency datasets AI assistants sent about 0.5 to 2% of organic traffic or leads, one shop saw about 75,000 Google clicks a day against about 80 ChatGPT visits, a panel put ChatGPT near 3% of US desktop search activity against about 73% for Google (Q4 2025), and only 6.9% of about 118,000 ChatGPT prompts carried purchase intent. Size AI assistant traffic as a small share and do not move budget from search on AI referral counts alone. [C; S22, S23, S26, S49]
- `OPP-050` AI recommendations often end in a branded Google search, so last-touch attribution credits Google. Track branded search impressions and assisted conversions alongside AI referrals. [C; S22, S49]

## Data to use

Use the data you already have first, then get only what is missing for the decision.
Do not guess to save money or time: when a recommendation needs data you do not have,
ask for it. Do not collect data that no decision needs.

1. Search Console performance data for clicks, impressions, CTR and position by query and page, the branded split, zero-impression pages and the drop check.
2. Page × query rows from the Search Console API or an export, with a date dimension for seasonality or a device split when you need them.
3. Rank tracking for tracked positions and SERP features (AI Overview, blocks above organic), keyword research data for volume and difficulty of queries without impressions, and backlink data for the referring-domain gap to the top 10.
4. Write the range, the window, the CTR source, the value score, the probability and the assumptions into the task, next to the baseline.

## Decision rules

- `OPP-051` Rank first: positions 1 to 3 that lose clicks (protect, because small losses at the top outweigh moves further down), then queries with high impressions at positions 4 to 15 whose intent the page already matches. Treat 16 to 50 as longer work, and beyond 50 usually a wrong-intent page that needs its own URL. Sort every sized row into protect, improve, validate or remove. [C; S21, S41]
- `OPP-052` A stable top 3 position with CTR clearly below the site's own curve is snippet work first (see titles-and-snippets), unless an AI Overview or a SERP feature explains the gap. [C; S39, S61, S62]
- `OPP-053` Recompute payback for informational content plans on AI Overview queries before approving them: if clicks halve, payback time more than doubles. [C; S46]
- `OPP-054` An estimated gain below the noise of the page (see measurement-and-experiments) does not justify its own verification. Bundle it with related pages or skip it. [C; S63, S64]
- `OPP-055` Never present the high end of a range as the expected result. Report the range and what would move it. [C; S34]

## Disputes and unsettled questions

- `OPP-056` Bottom-up or top-down sizing: per query and page from impressions or volume × CTR gap (SISTRIX method, core estimate above). Top-down from the real organic traffic of pages already ranking for the topic, or from the addressable market, with two data sources, because single-keyword volume undercounts variants (Ahrefs, product-led and forecasting practitioners). Verdict: both valid for different questions, bottom-up for existing pages with Search Console data, top-down for new topics. Agent action: for new pages compute both and report the overlap as the range. When they differ by more than a factor of three, say so and use the lower value as expected. [C; S16, S33, S34, S41]
- `OPP-057` How many clicks AI Overviews take: large losses (Ahrefs 58% at position 1, SISTRIX Germany about 27% to 11%, Pew 8% against 15%). Smaller or uneven losses (Advanced Web Ranking curves nearly equal past position 3, transactional shop queries barely touched, client impact from none to 55% in agency data). Verdict: the direction is settled by several studies, the size depends on industry, query type and position and does not transfer to one page. Agent action: compare the site's own clicks per query group before and after an AI Overview appeared, size from that, and use study ranges only as fallback. [B; S2, S3, S4, S42, S46, S48]
- `OPP-058` Are tool and task queries safe from AI Overviews: yes, the user must act, and a vendor's evergreen post fell about 77% at flat rankings while its tool page held (one channel, sells tools). No, one practitioner method found calculator domains with 50 to 70% of traffic on AI Overview keywords, and SERPs where Google itself is the tool are poor targets. Verdict: no settled truth. Agent action: check each tool query for an AI Overview and a built-in Google tool before sizing, build only where neither is present or the tool does clearly more, verify clicks after 8 to 12 weeks. [C; S18, S30, S51]
- `OPP-059` Do AI referrals convert better: yes, claims of four to five times better conversion and B2B agencies seeing AI at 2 to 3% of visits but 25 to 30% of inquiries, mostly self-reported by sellers of AI visibility services. Volumes are a rounding error for established shops (ChatGPT Shopping about 0.07% of organic search revenue across 50 shops). Verdict: the small volume is settled, better conversion is not. Agent action: measure conversion rate by source in the site's analytics over at least 90 days with enough conversions per source, and quote no external multiplier in forecasts. [D; S22, S29, S49]
- `OPP-060` CTR rule of thumb against current studies: practitioners still use about 30% for a plain position 1, half or less on crowded SERPs. 2026 studies measure about 9% (median, non-branded) to about 20% (US desktop average). Verdict: the studies win, 30% matches 2020 to 2023 curves. Agent action: never use 30% as expected position-1 CTR, use the site's own curve, then the study ranges above. [B; S1, S2, S21]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | study | B, C | 2026-11-30 | CTR for Google's #1 organic result fell 44% in 2026 | SE Ranking | [link](https://seranking.com/blog/google-organic-ctr-benchmarks/) |
| S2 | study | B, C | 2026-11-30 | Google Organic CTR study (monthly, Search Console based, US) | Advanced Web Ranking | [link](https://www.advancedwebranking.com/free-seo-tools/google-organic-ctr) |
| S3 | study | B | 2026-02-04 | Update: AI Overviews Reduce Clicks by 58% | Ahrefs | [link](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/) |
| S4 | study | B | 2025-07-22 | Google users are less likely to click on links when an AI summary appears in the results | Pew Research Center | [link](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) |
| S5 | official | A | 2026-11-10 | Data anomalies in Search Console (entry of 2026-04-03) | Google Search Console Help | [link](https://support.google.com/webmasters/answer/6211453) |
| S6 | official | A | 2025-11-20 | Introducing the branded queries filter in Search Console | Google Search Central Blog | [link](https://developers.google.com/search/blog/2025/11/search-console-branded-filter) |
| S7 | official | A | 2026-12-01 | Performance report (Search results) | Google Search Console Help | [link](https://support.google.com/webmasters/answer/7576553) |
| S8 | official | A | 2026-12-01 | Optimizing your website for generative AI features on Google Search | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| S9 | study | B | 2026-11-06 | Google Clickthrough Rates (CTRs) by Ranking Position in 2026 | First Page Sage | [link](https://firstpagesage.com/reports/google-click-through-rates-ctrs-by-ranking-position/) |
| S10 | study | B, C | 2026-11-30 | Google Organic CTR by Position: 2026 Study + AI Overviews | Advanced Web Ranking | [link](https://www.advancedwebranking.com/seo/organic-ctr) |
| S11 | official | A, C | 2024-09-25 | Google Trends for SEO | Google Search Central | [link](https://www.youtube.com/watch?v=63WH3rLuq2k&t=307s) |
| S12 | official | A | 2024-08-28 | Google Trends Advanced Tips | Google Search Central | [link](https://www.youtube.com/watch?v=Kkd2PkbCdSc&t=184s) |
| S13 | official | A, C | 2023-03-29 | Analyzing drops in Google Search traffic | Google Search Central | [link](https://www.youtube.com/watch?v=IIvIRgpCOqc&t=241s) |
| S14 | official | A | 2025-07-10 | SEO for small businesses | Google Search Central | [link](https://www.youtube.com/watch?v=BKDymFYpvL8&t=311s) |
| S15 | official | A | 2025-12-17 | Thoughts on SEO and SEO for AI, part 1 | Google Search Central | [link](https://www.youtube.com/watch?v=h1rZdfW5vqM&t=790s) |
| S16 | practitioner | C | 2026-09-23 | Learn 80% of SEO in 14 Minutes (retold own data) | Ahrefs | [link](https://www.youtube.com/watch?v=EJj4CpzawPI&t=181s) |
| S17 | practitioner | C | 2022-02-09 | How Accurate is Google Keyword Planner? (retold own study) | Ahrefs | [link](https://www.youtube.com/watch?v=HDFQlxIfgHY&t=62s) |
| S18 | practitioner | C | 2026-02-18 | Keyword Research Tutorial for Google and AI SEO | Ahrefs | [link](https://www.youtube.com/watch?v=KjK5-L-wDVg&t=367s) |
| S19 | practitioner | C | 2025-07-01 | SEO Fight Club: Keyword Triage | SEO Fight Club | [link](https://www.youtube.com/watch?v=MkspXnL7CjQ&t=3244s) |
| S20 | practitioner | C | 2025-03-12 | SEO Fight Club: eCommerce SEO, Goose-Egg SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=HxDLYcNhtJw&t=2227s) |
| S21 | practitioner | C | 2025-03-04 | 21 SEO Habits Killing Your Rankings | Nathan Gotch | [link](https://www.youtube.com/watch?v=2zINp9b6HCs&t=243s) |
| S22 | practitioner | C, D | 2026-04-21 | SEO Isn't Dead, But Search Has Changed Forever | Nathan Gotch | [link](https://www.youtube.com/watch?v=p1PaWuTloGo&t=62s) |
| S23 | practitioner | C | 2025-12-17 | Surviving Local SEO in 2026: 3 Major Threats | Sterling Sky | [link](https://www.youtube.com/watch?v=5GWo16IpX2I&t=5861s) |
| S24 | practitioner | C | 2026-01-14 | AI is Quietly Taking Over Local SEO | Sterling Sky | [link](https://www.youtube.com/watch?v=bHsZY5RZJbs&t=0s) |
| S25 | practitioner | C | 2024-09-20 | Category-Specific Strategies for Keyword Success (retold Near Media user studies) | Sterling Sky | [link](https://www.youtube.com/watch?v=hRWlrFajo-s&t=306s) |
| S26 | practitioner | C | 2026-12-02 | Is Optimizing for ChatGPT a Waste of Time? | Whitespark | [link](https://www.youtube.com/watch?v=aVbWKj6NbRY&t=61s) |
| S27 | practitioner | C | 2024-07-12 | Local SEO: How to optimize Homepage properly | Ippei Kanehara | [link](https://www.youtube.com/watch?v=HuMjWutUcvU&t=486s) |
| S28 | practitioner | C | 2026-01-14 | Top 10 SEO Hacks to Dominate Rank and Rent in 2026 | Ippei Kanehara | [link](https://www.youtube.com/watch?v=WtkRCMgeilw&t=0s) |
| S29 | opinion | D | 2026-07-13 | How to Get AI to Recommend Your Business (Karl Hudson) | James Dooley | [link](https://www.youtube.com/watch?v=RhUP0eEIEx0&t=247s) |
| S30 | practitioner | C | 2025-08-01 | The Brave New World of SEO, SEO Week 2025 | iPullRank | [link](https://www.youtube.com/watch?v=Bs6-ROULCLk&t=2341s) |
| S31 | practitioner | C | 2025-09-25 | How to Win Visibility in AI Search: The AI Search Manual Walkthrough | iPullRank | [link](https://www.youtube.com/watch?v=ukpU-EfRtV4&t=241s) |
| S32 | practitioner | C | 2024-07-30 | SEO Split Testing The Factors Revealed By The Google Algorithm Leak (retold SearchPilot programme data) | iPullRank | [link](https://www.youtube.com/watch?v=wir1ui7eEjs&t=3716s) |
| S33 | opinion | C | 2021-07-22 | Eli Schwartz on Product-Led SEO | Growth Memo | [link](https://www.youtube.com/watch?v=MmNxtoAYGVQ&t=1818s) |
| S34 | practitioner | C | 2021-02-05 | Nigel Stevens on SEO data, forecasting, and agency value | Growth Memo | [link](https://www.youtube.com/watch?v=wdsVM-F34WY&t=427s) |
| S35 | practitioner | C | 2023-08-11 | Dissecting Gamestop's SEO with Marcus Tandler | Growth Memo | [link](https://www.youtube.com/watch?v=RYS0Jr4cBAY&t=2178s) |
| S36 | opinion | C | 2023-08-17 | Compare Competitors, and Prioritize Topics based on Competitor Strength | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=VS-aLDmc0tQ&t=1038s) |
| S37 | practitioner | C | 2024-07-28 | Should your Ecommerce Create and Optimize Informational Content for SEO? | Crawling Mondays | [link](https://www.youtube.com/watch?v=SKw6_QxGugM&t=426s) |
| S38 | practitioner | C | 2024-09-25 | Erfolgreiches B2B SEO | Seokratie | [link](https://www.youtube.com/watch?v=LZz-Qs93rlM&t=185s) |
| S39 | practitioner | C | 2026-06-01 | Traffic Loss Due to AI? How to Properly Analyze It | Seokratie | [link](https://www.youtube.com/watch?v=T-JwfhA_7VA&t=80s) |
| S40 | practitioner | C | 2024-01-11 | So berechnest Du die SEO-Effizienz Deiner URLs | Seokratie | [link](https://www.youtube.com/watch?v=wg2-kgrVfo8&t=307s) |
| S41 | practitioner | C | 2020-12-04 | First Things First: Methode der SEO-Priorisierung | SISTRIX | [link](https://www.youtube.com/watch?v=jQUhnA4O6ko&t=1228s) |
| S42 | practitioner | C | 2026-09-16 | AI Is Eating SEO Traffic: What E-Commerce Needs to Do Now (retold own shop study) | SISTRIX | [link](https://www.youtube.com/watch?v=C5pqOsR7_bA&t=1336s) |
| S43 | practitioner | C | 2021-04-30 | Wieso unterscheidet sich das Suchvolumen von SISTRIX und dem Google Keyword Planner? | SISTRIX | [link](https://www.youtube.com/watch?v=O3LmwxwfWT4&t=611s) |
| S44 | practitioner | C | 2025-09-25 | SEO für KMUs: Zwischen AI-Hype und SEO-Basics | SISTRIX | [link](https://www.youtube.com/watch?v=LCIuHY9czgc&t=1151s) |
| S45 | practitioner | C | 2026-06-25 | Null Suchvolumen = Null Traffic? B2B-SEO ohne Keyword-Daten | Bloofusion | [link](https://www.youtube.com/watch?v=gtOyI3v152M&t=64s) |
| S46 | practitioner | C | 2025-08-11 | Google AI Overviews: Was ist jetzt wichtig? | Bloofusion | [link](https://www.youtube.com/watch?v=BqiQhMKaRz0&t=244s) |
| S47 | practitioner | C | 2024-09-10 | Top 10 SEO Fehler in Online Shops (Mario Träger) | OMT | [link](https://www.youtube.com/watch?v=-HmjIh6cs1E&t=425s) |
| S48 | practitioner | C | 2026-11-13 | AI Search: How to Find Relevant Prompts for Your Brand (retold SISTRIX CTR data) | OMT | [link](https://www.youtube.com/watch?v=ukvasfFworc&t=243s) |
| S49 | practitioner | C, D | 2025-07-15 | ChatGPT Shopping und Google Organic Shopping (Mario Träger) | OMT | [link](https://www.youtube.com/watch?v=dcYLvmxfkJU&t=366s) |
| S50 | practitioner | C | 2026-05-06 | Keyword and Prompt Research for AI SEO, AEO Course (retold own SERP study) | Ahrefs | [link](https://www.youtube.com/watch?v=b8PyeJOE--Y&t=182s) |
| S51 | practitioner | C | 2025-07-24 | AI Insights mit Hanns Kronenberg | SISTRIX | [link](https://www.youtube.com/watch?v=6PbvddA0WAQ&t=1762s) |
| S52 | practitioner | C | 2024-07-04 | Advanced SEO: Mustererkennung in Google Search Console Daten (Marcus Tandler) | OMT | [link](https://www.youtube.com/watch?v=5TtRO4rfGew&t=792s) |
| S53 | practitioner | C | 2024-09-10 | SEO Fight Club Ep 257 Google Leaks: Semantic Triples, Entities, Crawl Budget Optimization &Local SEO | SEO Fight Club | [link](https://www.youtube.com/watch?v=L8QxfP-H1S8&t=5448s) |
| S54 | practitioner | C | 2024-01-03 | How to Analyze Rankings Drops - SEO Cheat Sheet | Crawling Mondays | [link](https://www.youtube.com/watch?v=FhEsz9fYZqc&t=20s) |
| S55 | doctrine | C | 2026-12-09 | Method decisions: bursts that organic work cannot repeat | SEO Evidence Skills maintainers | [link](https://github.com/lia-xim/seo-evidence-skills/blob/main/sources/doctrine/method.md#bursts-that-organic-work-cannot-repeat) |
| S56 | practitioner | C | 2024-08-05 | So antwortest du auf SEO Fragen von Geschäftsführern & Vorgesetzten (Niels Dahnke) | OMT | [link](https://www.youtube.com/watch?v=GX6h6tOrXRM&t=1153s) |
| S57 | practitioner | C | 2024-11-27 | Google Search Console – Zahlen, Daten, Fakten Fuckups (Behrend von Hülsen) | OMT | [link](https://www.youtube.com/watch?v=do4e6wNciPI&t=3665s) |
| S58 | practitioner | C | 2025-12-31 | If I Had to Win at SEO in 2026, I'd Start Here | Nathan Gotch | [link](https://www.youtube.com/watch?v=m5-YU5cPo10&t=1088s) |
| S59 | practitioner | C | 2026-11-06 | Can You Rank Without Backlinks? Kyle Roof’s 3-to-1 Internal Link Rule | Edward Sturm | [link](https://www.youtube.com/watch?v=tedrgpMAWVk&t=0s) |
| S60 | practitioner | C | 2025-03-28 | Erfolgreicher SEO Prozess für Onlineshops: So nutzt Du Neuanfänge optimal!   (Stefan Vorwerk) | OMT | [link](https://www.youtube.com/watch?v=LnUIc6A09iw&t=2119s) |
| S61 | practitioner | C | 2024-09-23 | SEO-Audits in Practice (Rico Melzer) | OMT | [link](https://www.youtube.com/watch?v=i7iIW4CJbZQ&t=2548s) |
| S62 | official | C | 2024-06-13 | English Google SEO office-hours from June 2024 | Google Search Central | [link](https://www.youtube.com/watch?v=MVH7Lk_zdbo&t=672s) |
| S63 | practitioner | C | 2021-01-06 | SEO Testing 101 with Will Critchlow | Growth Memo | [link](https://www.youtube.com/watch?v=_DS5zq-FcEU&t=606s) |
| S64 | practitioner | C | 2026-10-24 | He Dug Through 9,249 SEO Case Studies. Here’s What Actually Works | Edward Sturm | [link](https://www.youtube.com/watch?v=dzZZ_v3i9QU&t=3471s) |

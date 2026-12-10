---
name: seo-reporting
description: Writes honest SEO reports for a client or team. Picks the KPIs, checks that each window's data is valid, separates real moves from noise, tracker errors, bot clicks and algorithm updates, states what changed and why with an attribution caveat, and reports AI visibility, links, local and technical work without overclaiming. Use for a monthly or quarterly SEO report, a client update, a results review, a KPI or dashboard definition, a before/after summary, or when asked "did our SEO work pay off", "why did rankings drop", "how do we report AI visibility" or "what should we tell the client".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Honest SEO reporting

An SEO report tells a client or team what moved, whether the move is real, what caused it and what it earned. The common mistake is to report a number that looks like a result but is not one: a tracker drop that Search Console does not show, a click spike from bots, a gain inside the noise, a third-party score presented as Google data, or a win credited to SEO while a core update ran in the same window.

## Knowledge

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `measurement-and-experiments` (MEA): always. Baselines, noise, Search Console traps, tracker problems, attribution.
- `algorithm-updates-log` (UPD): for every reporting window, before you name a cause.
- `opportunity-sizing` (OPP): when the report carries a forecast, a brand split or a visibility index.
- `ai-search-and-geo` (AIS): when the report has an AI visibility or AI referral section.
- `links-and-authority` (LNK): when the report covers link building or digital PR.
- `local-and-international` (LOC): for local businesses and pack rankings.
- `technical-performance` (PRF): when the report covers Core Web Vitals or page experience work.
- `indexing-and-crawling` (IDX): for index coverage KPIs, domain moves and stuck URLs.
- `search-intent-and-keyword-strategy` (INT): when you define the tracked query set or report branded demand.
- `bottleneck-and-foundations` (BOT): when the report ends with priorities or a foundation check.
- `content-quality` (CON): when you report a content programme.
- `spam-and-risk` (SPM): for manual actions, partner content sections and suspected click manipulation.

## Data you need

- Search Console performance data: unfiltered totals, page-level rows and query-level rows, by device, country and search type. The generative AI performance report for AI Overviews and AI Mode.
- Search Console Page indexing report and Core Web Vitals report.
- Web analytics with at least one working key event, plus the consent setup of the property.
- The Search Status Dashboard and Google's data anomalies page for every window you compare.
- The site's change log: content, template, technical and link changes with dates.
- Rank tracking, read as a secondary source. Grid or multi-point checks for local clients.
- Backlink data for gained and lost referring domains and placement status.
- AI visibility tracking with repeated runs per prompt and engine. Bing Webmaster Tools for Copilot citations.
- Call tracking and Business Profile data for local clients.
- Server or CDN logs when the report covers assistant or crawler activity.
- The live SERP for manual checks of surprising rankings.

When data is missing, say which section of the report it blocks and leave that section as "not measured". Never fill the gap with a tool estimate presented as Google data (MEA-073). When no key event is tracked, report that first, because no outcome section is possible without it (MEA-070, AIS-076). When the Search Console bulk export is not set up, recommend it, because the export does not backfill and history beyond 16 months is lost (MEA-056).

## Method

1. **Fix the KPI set before you read numbers.**
   - Lead with conversions from web analytics and first-party Search Console clicks. Google states that it does not evaluate third-party SEO tools, that they have no access to its internal metrics, and that search and AI search work should be judged by business goals such as leads, sales and sign-ups (MEA-073).
   - Practitioners recommend judging search work by leads, revenue and margin, not a visibility index. One clinic's index halved while clicks fell 7%. A minority keeps traffic as a KPI because AI mentions break attribution. Report clicks and conversions first, visibility only as context (OPP-046).
   - Report visibility and outcomes together: rankings and impressions show whether a page is seen, leads and conversions show whether it works. Revenue alone is a poor weekly SEO metric, because offer, price, brand and conversion work move it too (MEA-072).
   - Use clicks as the primary search metric, read from unfiltered or page-level data (MEA-002).
   - Set growth targets on non-branded clicks for the target queries. Report branded traffic, off-market countries and off-topic queries as separate segments and label off-market traffic as such (MEA-055).
   - Track and report a defined set of deliberately targeted queries, labelled by folder, hub or intent. Incidental queries distort averages (MEA-054).
   - Measure success per page, not per tracked keyword. A page ranks for many queries of one intent, so estimate its reach from summed Search Console query impressions (INT-047).
   - For local businesses, use calls from first-time callers and leads as the outcome metric while click data in Search Console and the Business Profile is noisy (MEA-069). Calls from organic Business Profile listings can fall while rankings hold, so report calls and leads, not pack positions (OPP-048).
   - Report experimental or programmatic sections as their own segment, so a problem shows before it spreads (INT-061).
   - Report client sections that host partner or sponsored content separately for EEA and non-EEA visibility. Practitioners read the EEA change as a move from penalties to ranking systems, so the section loses borrowed authority either way (SPM-064).

2. **Check that each window's data is valid.**
   - Check the data anomalies page for both windows before you compare (MEA-004, MEA-031). Google has logged errors in the generative AI report, for example 2026-08-13 to 2026-08-17 and 2026-11-09 to 2026-11-11 (AIS-033).
   - Google states that a logging error made impressions inaccurate from 2025-05-13 to 2026-04-27 and that corrected data may show fewer. Impressions, CTR and average position in that period are unreliable, clicks are not. Never use them as a baseline across that boundary. Compare clicks, or windows fully outside it (MEA-003, OPP-031, UPD-030).
   - The num=100 parameter stopped working around 2025-09-10. Practitioners saw impressions beyond position 20 fall by about 60% across 20 to 30 accounts while clicks held, and average position improve without any ranking change. Trackers changed their read depth at the same time. Never compare impressions, average position or tracker history across that date. Use clicks (MEA-035, UPD-042).
   - Google states that AI Mode traffic counts in the Search Console totals since 2025-06-16 (UPD-046) and that clicks and impressions from AI Overviews and AI Mode sit inside the Web search type (MEA-061). The generative AI report has been available to all sites since 2026-08-31 after a start on 2026-06-03 (UPD-021). It showed impressions only until 2026-12-01 (OPP-034, MEA-061). Since 2026-12-01 it shows clicks and CTR by page, country, device and date. These numbers are a subset of the Web totals, an AI impression counts only when the link is on screen, individual AI queries are not shown, properties with too few AI impressions get no report, and query groups with an AI impression share in five bands (groups above 100 impressions) roll out gradually (AIS-032, MEA-036). Use it as the first-party record of AI Overview and AI Mode clicks from 2026-12-01. Never claim AI Overview click attribution for earlier dates, and never compare it with periods before 2026-05-18, when its data starts (MEA-036, MEA-061).
   - FAQ rich results stopped appearing on 2026-05-07, and FAQ impressions dropped with them. Do not report that drop as lost rankings (UPD-028).
   - Google states that query-level data omits anonymised queries. One study of 146,741 sites found they hide about 46% of clicks, far more on long-tail sites. Any query filter drops them, so brand plus non-brand never adds up to the total and an exclude-brand view can lose most non-brand clicks. Read totals from unfiltered or page-level data, state the hidden share and compare query sums with page totals (MEA-037, OPP-032).
   - The branded queries filter was announced on 2025-11-20 (UPD-040). Google states that it uses an AI classifier, exists only for properties with enough traffic and can misclassify. Spot-check it on the top queries and against a list of brand terms and product names before you report a brand split (MEA-038, OPP-036).
   - Search Console keeps 16 months. If the bulk export to BigQuery is not running, recommend it now (MEA-056).
   - Data that a broken or removed analytics tag never sent cannot be recovered. If a tag broke in the window, report the gap as missing data, not as a drop, and propose an anomaly insight on daily event count plus an alert for a steep week-over-week drop in users (MEA-081).

3. **Check for confounders in the window.**
   - Check the Search Status Dashboard. If a core or spam update overlapped the window, the result is confounded. Say so instead of claiming the change caused it (MEA-017).
   - Google recommends waiting at least one full week after an update has finished, then comparing with the week before it started (UPD-003).
   - November 2026 core update: 2026-11-10 to about 2026-11-24, described by Google as a regular update to surface relevant, satisfying content (UPD-010).
   - December 2026 core update: pre-announced on 2026-11-24 for December 2026. Google names better ranking of relevant content including longer, more complex questions, and improved personalised results for users with personalisation on. Check the dashboard for the actual start and end before using it as a window. Annotate December 2026 in every report and check long, multi-part queries after it (UPD-007, UPD-061).
   - Two late August 2026 SERP changes are not ranking updates but confound windows that start then: google.com/goto result redirects, confirmed by a Google spokesperson on 2026-08-26, and tests of fully expanded AI Overviews from about 2026-08-28. When tracker positions or CTR moved from late August 2026, check Search Console position and clicks per query and the live layout before naming the August spam update as the cause (UPD-080, tier D).
   - Read every chart against the site's dated change and fix log (UPD-078, UPD-084). The seo-measurement-setup skill covers how to keep it.

4. **Build the comparison.**
   - Every change needs a baseline: metric, page or page group, window, and the same window a year earlier when seasonality matters (MEA-001).
   - Compare the same weekdays and the same length of window (MEA-013).
   - Control for seasonality with a year-over-year comparison or a control group of similar unchanged pages. A control beats a plain before/after (MEA-014).
   - Google recommends segmenting by branded and non-branded, device, country, search type and page group before you conclude. Totals hide opposite moves (MEA-016).
   - Estimate the noise: the standard deviation of weekly clicks over the previous 8 to 12 stable weeks. Practitioners treat a change inside about two standard deviations as indistinguishable from noise (MEA-020).
   - Report effect size with the noise range, for example "plus 18% clicks, noise range plus or minus 9%" (MEA-022).
   - Google defines average position as the topmost position of the property's result per impression, averaged over impressions (OPP-030). New impressions at deep positions lower the property average without any page losing a place, so read diagnosis from page and query rows (BOT-004). Read average position per query, never per page. For local queries without a city, ranking across a wider radius lowers the average while clicks rise, so check clicks before calling it a decline (MEA-053).
   - Use impressions as an early signal only for new pages, at query level and from 2026-04-28 onward, and switch the verdict to clicks once the page beats the noise range (MEA-088, see Decision rules).

5. **Screen gains for fake clicks and sessions.**
   - Practitioners reported bot clicks in Search Console from late October 2026, with a spike around 2026-10-31 to 2026-11-02. Signs: clicks jump two to six times while impressions stay flat, clicks on positions beyond 10 with an implausible CTR, a rise on desktop only, many one-off reworded queries with one click from one impression, one country or one page carrying the spike, or the same single click recurring every few days. Google had not commented as of 2026-12-01 (MEA-058).
   - Before you report a click increase, segment it by query, page, device, country and position. When it matches the bot pattern, report the result with and without the suspicious segment, say which one you trust, and use the mobile trend as a sanity check (MEA-059).
   - Google states that automated queries violate its machine-generated traffic policy. CTR manipulation is one source of fake clicks. Never recommend it. When a competitor's jump matches it, expect a reversal (SPM-095).
   - Before reporting engagement or conversion trends, look for sessions with implausible session counts or zero engagement and report them separately. One analytics author saw assistants that render JavaScript show up as human sessions. Treat this as a hypothesis to check in the site's data (MEA-079, tier D).
   - Website clicks in the Business Profile rose for many local businesses without a matching rise elsewhere in one report. Cross-check them against analytics sessions on the profile's landing URL before calling it growth (MEA-060, tier D).

6. **Confirm every ranking claim in first-party data.**
   - Google states that rank trackers send automated queries, which its spam policies prohibit, so their data can be blocked, sampled or incomplete at any time. Search Console is the first-party record for the site's clicks and positions (MEA-048).
   - Practitioners have seen sudden tracker drops since autumn 2026, even for branded queries, that Search Console and a live check do not confirm, and many trackers read only the top 20. Before you report a ranking crash or roll back a change, confirm the drop in Search Console query-level position for the same queries and dates. Label a tracker-only drop as an unconfirmed tracker reading, ask the vendor for a statement and carry the caveat into the report for the affected dates (MEA-049).
   - Tracker errors run in both directions. Treat a tracker gain like a drop: confirm it in Search Console for the same dates and with a manual check of the live SERP before you report it (MEA-052).
   - One local SEO vendor's crawl data showed about 8% of tracker-collected result pages fake from 2026-09-13, against 0.17% before. Signs: no local pack, businesses far from the searched place, an odd mix of directories. When Maps grids stay flat while organic tracking drops, suspect poisoning before reporting a loss (MEA-039).
   - Since the google.com/goto redirects, one practitioner keeps tracker data as a domain-level radar and takes the ranking page per query only from Search Console. Do the same before you report cannibalization or a wrong landing page (MEA-050, tier D). A tool vendor executive said trackers that do not follow the redirect can record google.com or only the domain as the ranking URL, and that some read fewer positions in daily tracking than in their competitive modules. Treat rows with google.com as the ranking domain as unresolved data, never as a loss, ask each vendor how it resolves goto links and how deep each module reads, and annotate the change date (MEA-051, tier D).
   - Practitioners recommend treating a single ranking check as a sample. One research team found the mobile top 10 order 48.7% more varied between nearby locations after mid-May 2026 (matched reports, January to August 2026). Report rankings as the share of top three appearances over many checks, ask each vendor how many searches stand behind a figure, and read changes against Search Console clicks and leads. One local SEO runs 40 to 50 searches per keyword. That is his rule of thumb, not a standard (MEA-074).
   - Practitioners observe that local pack rankings vary by the searcher's exact location, so one check from one point is not the local ranking. Use grid or multi-point checks (LOC-048).
   - Practitioners observe that being open at search time lifts pack visibility. Run grid scans on the same weekday and time window, during the hours competitors are open, at least weekly for high-value clients, and report inside and outside opening hours separately. Never extend hours to times when nobody can be served (LOC-019).
   - The same research covered location-specific snapshots from January to August 2026: the mobile top 10 was 48.7% more varied between nearby points from mid-May 2026, 76.3% more for queries that name a place. It measures spread, not traffic, and does not prove the May 2026 core update caused it. Track service plus city keywords on a mobile organic grid too and judge them by clicks and calls (LOC-050).

7. **Give each change a verdict within its window.**
   - Win: the primary metric moved beyond the noise range in the expected direction, with no confounder that explains it (MEA-043).
   - Inconclusive: inside the noise, or a confounder overlaps. Say inconclusive. Do not round it up to a win (MEA-044).
   - Loss: beyond the noise in the wrong direction. Record it as a lesson and consider rolling back (MEA-045).
   - Set the window by change type. Google states that some changes take effect within days, that signals about a site's helpful content overall can take months (MEA-006), and that updates take effect when Google recrawls and reprocesses the page (CON-034). Practitioners commonly observe new content settling after about 6 to 8 weeks, title and description changes showing within days, a new domain needing about two years for contested head terms, and pages at positions 6 to 7 reaching the top three within a year. Never promise head-term results for a new domain within a year (BOT-039).
   - Verify page-level fixes after 2 to 4 weeks and site-wide quality work at the next named core update plus one week (UPD-084, see Decision rules).
   - Verify index fixes by index status and impressions, not clicks alone, over weeks, not days (IDX-064).
   - Judge a domain change at 1, 3, 6 and 12 months against a baseline of clicks and indexed URLs (IDX-056).
   - Verify Core Web Vitals work in field data after 28 days, the Chrome UX Report window (PRF-028).
   - Practitioners report that sites hit in a core update often recover only at a later one, for example some December 2025 cases in November 2026. Keep improving and measure at the next rollout (UPD-069). After a spam update hit, practitioners saw recovery in the next spam update once problems were fixed, and in one case about five months after fixes started outside any update window. Keep a dated fix log, track visibility weekly, and expect one to several months before calling a site lost (UPD-078).
   - Google states that some signals take months to change and recommends diversifying traffic sources meanwhile (BOT-037).
   - When a client asks whether something is stuck, second-hand recaps of Google talks give reference times: new URL discovery about 20 hours, sitemap processing about a day (up to 14 days or never), a site move one to three months (six months to over a year at the slowest) (IDX-072), a removal request about two hours, core update recovery three to six months or until the next core update (MEA-084), and a manual action removal one to two weeks, four to six weeks at the slowest (SPM-101). Google has not published these figures. Use them as reference points, never as deadlines, and check the stage in Search Console first. After a reconsideration request, judge recovery only once the action is lifted and the pages are recrawled (SPM-101).

8. **State attribution honestly.**
   - Practitioners recommend reporting organic outcomes with an attribution caveat, not as clean last-click ROI. A searcher can return later through another channel, Search Console cannot link those visits, and visitors who decline consent are missing from analytics or only modelled. Check the consent setup and say which conversion numbers are observed and which are modelled (MEA-071).
   - To tell a client how much of its user count is modelled, compare the same GA4 report under Blended and Observed reporting identity, then switch back. The setting changes every user's reports, so agree the moment with the client and never leave it changed (MEA-080).
   - Report AI referrals as a lower bound. Referrer data misses most AI influence, GA4's AI Assistant channel exists only since 2026-05-13 and excludes AI Overviews and AI Mode, and in-app assistants often pass no referrer. Report self-reported AI leads from a "how did you hear about us" field next to AI referral sessions (MEA-066).
   - Practitioners observe assistant referrals as referrers such as chatgpt.com or perplexity.ai, and much AI-driven demand arriving later as branded search (AIS-037). AI recommendations often end in a branded Google search, so last-touch attribution credits Google. Track branded impressions and assisted conversions next to AI referrals (OPP-050).

9. **Report AI visibility per engine.**
   - Large studies found Google page-one rankings correlating about 0.65 with LLM brand mentions (finance and SaaS, January 2025) and citation rates falling sharply beyond position 10, yet only about 38% of AI Overview citations came from the top 10 for the same query (863,000 keywords, March 2026). Report citation per engine separately from organic position, and never forecast citations from rank alone (AIS-016).
   - Practitioners recommend not inferring Google eligibility from assistant citations, or the reverse. Measure each engine separately (AIS-050).
   - One agency saw ChatGPT show about a third of the visibility of AI Overviews and AI Mode for SEO-led clients. Treat that as a hypothesis: judge SEO-led work first in AI Overviews and AI Mode, and do not call it a failure on ChatGPT alone (AIS-049, tier D).
   - Report AI visibility per topic and weight engines by their real share of the client's AI traffic, not one aggregate score that counts every engine equally. Check each engine's share of referrals in web analytics before buying prompt runs for it, and track several phrasings per topic (MEA-067).
   - AI answer tracking is a sampling problem. With n runs and an observed presence rate p, the 95% range is roughly p plus or minus 2 times the square root of p(1-p)/n. At 20 runs and 50% that is about 22 points either way. Practitioners see rates settle around 30 runs. Report presence with its range per engine and prompt cluster, and call a change real only when the ranges of the two periods do not overlap (MEA-062).
   - For assistants without reports, track a fixed prompt set over time and count brand mention, linked citation and correct attribution separately (AIS-036).
   - Microsoft states that Bing Webmaster Tools reports citations in Copilot and Bing AI answers since February 2026, without clicks (AIS-034).
   - Count unlinked mentions on cited pages as progress, never as proof of cause. The mention study behind this is correlational and comes from a vendor that sells mention tracking (AIS-021).
   - Size AI channels from the site's own analytics. Across several agency datasets, assistants sent about 0.5 to 2% of organic traffic or leads (OPP-049). One GA4 study of 100 sites over 12 months found ChatGPT sessions at 0.62% of Google organic, converting at 13.8% against 3.02%, yet Google organic drove about 27 times more conversions than all LLMs combined. Judge AI channels by conversion volume, not rate (AIS-076). Report AI visibility as influence on the journey, not a traffic promise (AIS-077). Measure conversion rate by source over at least 90 days and quote no external multiplier (OPP-059).
   - Google states that its AI features send quality clicks and that total organic clicks are relatively stable, without figures. Present that as unquantified (AIS-025). Two published site cases lost clicks on cited queries too, so never promise a citation as a traffic fix (AIS-026, tier D). For the click loss question, follow AIS-085 in Decision rules.
   - Google's ads VP wrote that people arriving from AI surfaces may be more informed or ready to convert, without data. Find the landing pages with AI referrals or AI impressions and check that offer, price, reviews and next step are on the first screen before recommending more AI visibility work (AIS-068).

10. **Report links by quality and churn.**
    - Report referring domains, not total links. In one study an outlier with millions of links from about 600 domains reversed the expected correlation (LNK-016, tier D).
    - Report gained and lost referring domains separately for the client and its main competitors. Net growth can hide churn (LNK-059, tier D).
    - Practitioners recommend reporting link quality and its effect, never a monthly link count. One editorial link from a relevant site with real traffic beats many marketplace links (LNK-057).
    - Measure link and PR outcomes separately: relevant referring domains, referral visits, branded search demand, coverage, mentions in AI answers and conversions (LNK-028).
    - Third-party link metrics lag, so judge a link by rankings and referral visits over a defined window, not a score change (LNK-015, tier D).
    - Never count press release wire copies as equity links. Value releases by the coverage and branded demand they trigger (LNK-030, tier D). Track the index status of key off-site placements with backlink data, because practitioners see syndicated releases archived or dropped after about 90 days (IDX-071).
    - One vendor's outreach campaign got about 17.6% replies and 5.8% links from 515 emails. Use such figures as a sanity check for campaign reports, not as targets (LNK-077, tier D).

11. **Report technical and index work for what it is.**
    - Google states that the share of indexed to all known URLs is no quality measure. Compute an indexed share only over sitemap-submitted, indexable URLs per template (IDX-016).
    - Google states that the Core Web Vitals report uses Chrome UX Report field data grouped by similar URLs, that low-traffic pages have no field data, and that lab tools are for debugging (PRF-006). A flip between good and needs improvement often means a value hovering at a threshold. Check the field distribution and the 75th percentile trend before you report a regression (PRF-007).
    - Google states that Core Web Vitals are used in ranking but good scores do not guarantee top rankings, and that HTTPS, interstitial and mobile fixes do not directly help rank. Report them as trust, conversion and access work (PRF-008). Name the user metric you expect to improve, never a ranking gain (PRF-028). Report an HTTPS migration as security work and use the click baseline to catch damage, not to prove gains (PRF-037).

12. **Report brand demand and concentration.**
    - Record branded impressions over 12 months and the share of clicks on the top pages (BOT-046).
    - Split branded from non-branded before you size or report growth. Practitioners observe that branded demand comes from marketing, product and press, and that search work rarely changes it (OPP-035). List every query containing the brand and check who else ranks before reporting branded growth (INT-056).
    - Google states that a brand name colliding with a common word is hard to find at first and that its systems adapt over months. Measure branded impressions over months (INT-058).
    - PR, creator programmes and hiring campaigns can raise branded searches. Measure branded impressions before and after. Whether branded demand improves non-branded rankings is unconfirmed, so never promise it (INT-059, tier D).
    - Practitioners commonly observe clicks and conversions concentrating on few URLs. Build a cumulative clicks curve from the pages export and monitor the top converting URLs first (OPP-047). One case reads a site with most traffic on a few pages or almost all traffic from organic search as a business risk. Report the concentration and name owned channels as the cushion (BOT-038, tier D).
    - Practitioners observe that informational blog traffic that rarely converted is the most likely to keep falling. Check its historical lead contribution before you report a drop as a problem, and judge content programmes by clicks and conversions, not impressions (CON-062).

13. **Write forecasts and next steps.**
    - Always give a low and a high value with window, device mix and assumptions (OPP-002). Never present the high end as the expected result (OPP-055).
    - Quote year and source with any zero-click figure, which ranges from about 37% to 68% in practice depending on year and definition, and size from the site's own CTR first (OPP-017).
    - Deliver the top five to ten issues by business value, each with expected impact, cost, a ready fix and acceptance criteria, skip what the organisation will never change, and track whether each item shipped (BOT-036).
    - Write one line per question with its data and its biggest weakness. A weakness that costs no measurable clicks or impressions goes into the report, not into work (BOT-048).
    - Practitioners cite trial testimony that NavBoost uses about 13 months of click data, and Google documents no such rule. Never promise ranking gains from engagement work (UPD-074).

## Decision rules

- **Tool number or Google number?** Lead with first-party Search Console and analytics data. Label third-party visibility, authority and AI scores as tool estimates (MEA-073, A). Google states rank trackers break its policies and can be incomplete (MEA-048, A).
- **Tracker shows a drop or gain.** Unconfirmed until Search Console query-level position for the same queries and dates and a live SERP check agree (MEA-049, MEA-052, C). Rows with google.com as the ranking URL are unresolved data (MEA-051, D).
- **Click spike.** Segment first. If it matches the bot pattern, report with and without the segment (MEA-058, MEA-059, C).
- **Impressions as a signal (dispute, MEA-088, C).** One practitioner reads rising impressions and new queries as the first sign that new content works. Others show impressions carry scraper and bot noise (over 40% on some properties before September 2025), a logging error inflated them, and bot spikes hit clicks too. Verdict: impressions are a valid early signal for new pages at query level, never a success metric or a baseline across known reporting changes. Action: read impressions and query count per query from 2026-04-28 onward in the first weeks, then switch to clicks.
- **Do fixes show only at core updates? (dispute, UPD-084, C).** A semantic SEO consultant and several practitioners see big moves only at core updates. Google's documentation says sites need not wait, some changes show within days and site-wide reassessment can take months. Verdict: close to agreement. Action: verify page-level fixes after 2 to 4 weeks and site-wide quality work at the next named core update plus one week, with a dated fix log and a Search Console baseline.
- **Do AI Overviews cost clicks? (dispute, AIS-085, B).** Google states total organic clicks are relatively stable and quality clicks slightly up, without figures. Third-party studies and agency cases show 35 to 60% lower top-result CTR with an AI Overview and informational sites losing 10 to 50% year over year while purchases and form fills stay flat. One vendor moved its own figure from 34.5% to 58% on a different baseline. Verdict: the click-loss side is stronger for informational queries, and both can be true because stable totals hide a shift toward forums, video and big brands. Action: compare clicks and CTR year over year at stable position for queries with a consistent AI Overview against queries without AI features, split cited and uncited, report conversions next to clicks, and lower click forecasts only for the affected cluster.
- **Do AI referrals convert better? (dispute, OPP-059, D).** Sellers of AI visibility services claim four to five times better conversion. Volumes are tiny for established shops. Verdict: the small volume is settled, better conversion is not. Action: measure conversion by source over at least 90 days with enough conversions per source, and quote no external multiplier. AIS-076 (B, one 100-site dataset) supports a higher rate but much lower volume, so judge by volume.
- **What do low AI referral numbers mean? (dispute, MEA-066 and AIS-077, C).** One side reads them as proof AI search is a minor channel. The other treats assistants as a brand channel whose effect, like a billboard's, does not show in clicks. A working paper on about 1,900 shops (not peer reviewed) valued a paid ChatGPT visit at about a third of a paid Google visit. Action: report referrals as a lower bound, self-reported AI leads and presence in answers next to them, and do not move budget from search on referral counts alone (OPP-049).
- **Does attribution model organic conversions? (MEA-071, C).** Both sides of an October 2026 debate agreed on the gaps but disagreed on whether GA4 models lost organic conversions. Action: check consent setup and label observed versus modelled numbers.
- **Is HTTPS a ranking factor? (dispute, PRF-037, C).** Google's 2014 post called it a lightweight signal, its current page experience doc says aspects beyond Core Web Vitals do not directly help rank. No settled truth, too small to plan on. Action: keep HTTPS mandatory and report it as security and trust work.
- **Press releases (LNK-030, D).** One local agency saw ranking gains on the linked page in three client cases and AI Overviews quoting the release text, after earlier finding no effect. That is a hypothesis to test. Report releases by coverage and branded demand, never wire copies as links.
- **Second-hand timing figures (IDX-072, MEA-084, SPM-101, D).** Google has not published them. They set client expectations, never deadlines or verdicts.
- **Verdict wording.** Win, loss and inconclusive follow MEA-043, MEA-044 and MEA-045 (C). A confounder in the window makes the verdict inconclusive (MEA-017, A).

## Output

Hand back a report in this order:

1. **Summary.** A few sentences: outcomes first (conversions, calls, non-branded clicks on the target set), then the verdict on the main changes, then the top next action.
2. **Data validity.** Windows compared, data anomalies checked, known reporting breaks in or across the windows, updates overlapping, anonymised share of clicks, brand filter check, observed versus modelled conversions.
3. **Outcomes.** Conversions and leads by source, clicks by segment (branded, non-branded, device, country, search type, page group), each with change and noise range.
4. **Visibility.** Target query set per query and per page from Search Console. Tracker readings labelled as such, with any vendor caveat for the dates.
5. **Changes and verdicts.** One row per change from the change log.
6. **AI visibility, links, local, technical.** Only the sections that apply, each with its own metrics as above.
7. **Next steps.** Five to ten items by business value.

Every finding and recommendation carries: the topic, the rule ID, the tier written in tier wording ("Google states" for A, scope and range for B, "practitioners recommend" or "commonly observed" for C, "a hypothesis to test" for D), the data seen with source and dates, the verdict or expected range, and the verification window with the date to check again. Mark anything that rests only on C or D as needing site data. Name grey tactics only as proposals with their risk note and a human's approval. Never recommend black tactics.

## Rules this skill applies

- AIS: AIS-016, AIS-021, AIS-025, AIS-026, AIS-032, AIS-033, AIS-034, AIS-036, AIS-037, AIS-049, AIS-050, AIS-068, AIS-076, AIS-077, AIS-085
- BOT: BOT-004, BOT-036, BOT-037, BOT-038, BOT-039, BOT-046, BOT-048
- CON: CON-034, CON-062
- IDX: IDX-016, IDX-056, IDX-064, IDX-071, IDX-072
- INT: INT-047, INT-056, INT-058, INT-059, INT-061
- LNK: LNK-015, LNK-016, LNK-028, LNK-030, LNK-057, LNK-059, LNK-077
- LOC: LOC-019, LOC-048, LOC-050
- MEA: MEA-001, MEA-002, MEA-003, MEA-004, MEA-006, MEA-013, MEA-014, MEA-016, MEA-017, MEA-020, MEA-022, MEA-031, MEA-035, MEA-036, MEA-037, MEA-038, MEA-039, MEA-043, MEA-044, MEA-045, MEA-048, MEA-049, MEA-050, MEA-051, MEA-052, MEA-053, MEA-054, MEA-055, MEA-056, MEA-058, MEA-059, MEA-060, MEA-061, MEA-062, MEA-066, MEA-067, MEA-069, MEA-070, MEA-071, MEA-072, MEA-073, MEA-074, MEA-079, MEA-080, MEA-081, MEA-084, MEA-088
- OPP: OPP-002, OPP-017, OPP-030, OPP-031, OPP-032, OPP-034, OPP-035, OPP-036, OPP-046, OPP-047, OPP-048, OPP-049, OPP-050, OPP-055, OPP-059
- PRF: PRF-006, PRF-007, PRF-008, PRF-028, PRF-037
- SPM: SPM-064, SPM-095, SPM-101
- UPD: UPD-003, UPD-007, UPD-010, UPD-021, UPD-028, UPD-030, UPD-040, UPD-042, UPD-046, UPD-061, UPD-069, UPD-074, UPD-078, UPD-080, UPD-084

---
name: seo-traffic-drop
description: Diagnoses a drop in organic clicks, impressions or rankings. Dates and shapes the drop, rules out Search Console and rank tracker artefacts, demand, seasonality and SERP or AI Overview changes, segments by folder, query and device, then matches what is left to technical faults, the site's own changes and Google core, spam or site reputation updates before any fix. Use when someone says "our traffic dropped", "we lost rankings", "were we hit by the core update", "recover from the spam update", "impressions fell but clicks held", "CTR fell at the same position", "the rank tracker shows a crash", "the brand no longer ranks", or after a release, migration or local ranking shift.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Diagnose an organic traffic drop

This job finds out why clicks, impressions or rankings fell, and proves it before anyone changes a page. The usual mistake is to blame a Google update because the calendar fits, when a reporting change, a tracker error, a season, a new results layout or a deploy explains the same chart.

## Knowledge

Read these topics of the `seo-knowledge` skill:

- `algorithm-updates-log` and `measurement-and-experiments`: always. They hold the update windows, the reporting changes and the rules for reading Search Console and rank trackers.
- `opportunity-sizing`: for demand checks, AI Overview exposure and sizing the loss.
- `indexing-and-crawling` and `technical-performance`: when the drop is a sharp step, follows a release or pages left the index.
- `spam-and-risk` and `links-and-authority`: when the drop sits in a spam update window, the site published at scale or bought links.
- `content-quality`, `search-intent-and-keyword-strategy`, `internal-linking-and-architecture` and `cannibalization`: when the loss sits in folders or query groups after a core update.
- `ai-search-and-geo`: when clicks or CTR fell at stable positions.
- `image-and-video-search`: when the loss sits in Discover, image or video search, or in YouTube referrals.
- `local-and-international`: for local businesses and sites in several languages.
- `bottleneck-and-foundations`: for the order of checks and the repeat diagnosis.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data, daily, for the full 16 months: clicks, impressions, CTR and position by page, query, country, device, search type and search appearance. Pull unfiltered and page-level totals as well as query rows.
- The Search Console generative AI performance report, the manual actions and security issues reports, the removals report, the Page indexing report, Crawl Stats and URL Inspection for the pages that lost most.
- Google's Search Status Dashboard and the Search Console data anomalies page.
- Google Trends by country and category for the main topics and the brand.
- The site's change log: releases, migrations, template changes, robots or noindex changes, tracking changes, outages, content batches, link purchases and vendor work, each with a date.
- Server logs for Googlebot, and a crawler that renders pages and takes screenshots.
- Analytics: organic sessions and conversions per landing page.
- Sitemaps or crawl data to count new URLs per month.
- The live SERP for the queries that lost most, checked by hand.
- Rank tracking history, used as a radar only.
- Backlink data plus the client's own records of bought, exchanged or vendor-placed links.
- For local businesses: the business profile, its edit history, reviews and grid rank data.

When daily Search Console data is missing, do not name a cause. Ask for it. When there is no change log, rebuild one from release notes, sitemaps and the client's memory and mark it as incomplete. When only rank tracker data exists, every finding is an unconfirmed tracker reading (MEA-049). When the site has only a few dozen clicks a day, daily swings are noise, so use a longer baseline (MEA-083).

## Method

1. **Set clean windows.** Use clicks as the primary metric and read them from unfiltered or page-level data (MEA-002, MEA-037). Search Console data runs about two to three days behind and covers 16 months, so leave the last days out of any window (MEA-005, OPP-033). Compare the same weekdays and the same window length (MEA-013). Practitioners exclude burst weeks from news, TV, campaigns or social posts above roughly twice the median weekly impressions, unless the burst recurs every year (OPP-008).

2. **Date the drop and read its shape.** Find the first day of the drop in daily clicks. Google states the shape hints at the cause: a sharp drop points to an outage or technical problem, a slower one to page-level issues, a gradual one to a core update or a change in demand, and a spike that returns to a reporting glitch (MEA-018). Google states a drop across the whole site on one date without a matching change in demand points to a technical problem, a manual or spam action or an algorithm update (BOT-013). Overlay the full traffic history, from analytics where it reaches past Search Console's 16 months, with the update dates below, because practitioners find sites held down by a hit 18 months earlier that nobody noticed (UPD-070).

3. **Rule out reporting artefacts.** Check the data anomalies page for both windows (MEA-004, MEA-031, AIS-033). Then check the dated reporting changes:
   - Google states a logging error made impressions inaccurate from 2025-05-13 to 2026-04-27. Impressions, CTR and position in that period are unreliable, clicks are not affected. Never use them as a baseline against a later window. Use clicks or windows fully outside it (UPD-030, MEA-003, OPP-031).
   - Around 2025-09-10 the num=100 parameter stopped working. Practitioners saw desktop impressions fall and average position improve while clicks stayed flat, with impressions beyond position 20 down about 60% across 20 to 30 accounts. Never read that as a ranking change. Compare clicks across the date (UPD-042, MEA-035).
   - Google states FAQ rich results stopped appearing on 2026-05-07 and FAQ impressions dropped with them (UPD-028). Check search appearance for other features Google retired: several structured data features from 2025-06-12 (UPD-045), breadcrumb rich results limited to desktop from 2025-01 (UPD-048) and the sitelinks search box from 2024-11-21 (UPD-051).
   - Practitioners reported bot clicks from late October 2026: clicks two to six times higher at flat impressions, clicks at positions beyond 10 with an implausible CTR, a desktop-only rise, many one-click reworded queries, or one country or page carrying the spike. Take such clicks out of the baseline before you call the weeks after it a drop (MEA-058).
   - Query filters drop anonymised queries, which hid about 46% of clicks across 146,741 sites in one study and more on long-tail sites. Brand plus non-brand never adds up to the total. State the hidden share (MEA-037). Google's branded filter (announced 2025-11-20) uses an AI classifier that can misclassify. Spot-check its top queries before you report a brand split (UPD-040, MEA-038).
   - Google states the generative AI reports show clicks and CTR from 2026-12-01, as a subset of the Web totals, with data from 2026-05-18. Never compare them with periods before 2026-05-18 (AIS-032, MEA-036).
   - Compare organic sessions in analytics with Search Console clicks. Google lists tracking changes as a confounder, so a drop that shows in one source only is a measurement question first (MEA-033).

4. **Rule out rank tracker artefacts.** Google states automated rank checking breaks its spam policies, so tracker data can be blocked, sampled or incomplete at any time. Search Console is the first-party record (MEA-048). Practitioners see sudden tracker drops, even for branded queries, that Search Console and a live check do not confirm, and trackers that read only the top 20. Confirm every tracker drop in Search Console query-level position for the same queries and dates, or label it an unconfirmed tracker reading (MEA-049). Treat a tracker gain the same way, because practitioners saw plausible but wrong result pages in autumn 2026 (MEA-052). From 2026-09-13 one local vendor's crawl data showed about 8% of tracker-collected result pages faked. Signs are no local pack, businesses far from the searched place and an odd mix of directories (MEA-039). Since Google routes result links through google.com/goto redirects (confirmed 2026-08-26), treat rows with google.com as the ranking domain as unresolved data, ask each vendor how it resolves goto links and how deep each module reads, and take the ranking URL per query from Search Console only (UPD-080, MEA-050, MEA-051).

5. **Check demand and seasonality.** Google states a drop can be lost demand or a competing product, and to check Trends by country and category first (OPP-010). Practitioners use this order for any loss: same period year over year, branded against non-branded, then average position. Falling clicks at stable positions mean lower demand or a SERP that absorbs the click, not a ranking problem (OPP-011). Practitioners treat a drop in branded clicks as a brand or demand question before an SEO question (OPP-037). Control for seasonality year over year or with a control group of similar pages that did not change (MEA-014). List holidays, news events, campaigns, TV, social bursts and price changes in both windows (MEA-032).

6. **Segment before you conclude.** Google states totals hide opposite moves: split branded and non-branded, device, country, search type (Web, Image, Video, News, Discover) and page group (MEA-016). Read the diagnosis from page and query rows. Google states average position is the topmost position per impression averaged over impressions, so new deep impressions lower the property average with no page losing a place (BOT-004, OPP-030). Read position per query, never per page, and for local queries without a city check clicks before you call a lower average a decline (MEA-053). Then:
   - Segment clicks by folder first. Practitioners saw the November 2026 core update hit hardest in folders built from one template repeated thousands of times, while product and brand pages mostly held (UPD-065). Clean folders per content type make this split possible (ARC-021, CON-060).
   - Compare clicks per folder or language with publishing dates (CON-054).
   - Diagnose by query and intent before you blame AI answers. Practitioners see that losses often sit on specific queries of a page while its other queries hold (INT-048).
   - Check the historical lead contribution of informational folders that lose. Practitioners see rarely converting blog traffic fall most, so judge by clicks and conversions, not impressions (CON-062). Compare clicks and conversions per topic folder to spot a large off-topic share (CON-038).
   - On a YMYL site, count queries per folder. One source reports a trust problem showing as fewer ranking queries rather than a uniform position loss. Treat it as a hypothesis (CON-025).

7. **Split ranking losses from click-through losses.** Practitioners report that a new AI Overview, ads or features can cut CTR without any ranking loss (MEA-034). For the affected pages, compare generative AI impressions and clicks with Web clicks. When AI impressions hold while clicks fall, the loss is in click-through, not visibility (MEA-065). Search Console counts every link inside an AI Overview at the Overview's position, so a low CTR at position 1 can be a citation, not a weak snippet (OPP-029). Large studies measured top-result CTR about 58% lower with an AI Overview (300,000 keywords), position 1 CTR about 27% against 11% in Germany and a click in 8% against 15% of visits, all correlational (AIS-024). One method found exposure differs by industry, from 1 to 2% of a domain's traffic on AI Overview keywords to 50 to 70%, so measure the site's own share first (OPP-018). Since late August 2026 Google has tested fully expanded AI Overviews. Record per priority query whether that layout appears and split those clicks from the rest. One source reports tools and booking pages are less exposed than pure information pages, which is not measured (AIS-081). Google's self-assessment asks whether readers leave satisfied, so treat weak engagement on pages with many impressions as an intent or answer problem first (CON-005). When AI visibility itself drops, practitioners check the pages closest to revenue first, rerun the tracked buyer prompts several times and read the competitor page that replaced yours section by section (AIS-075).

8. **Check the site's own changes and technical state.** Google lists releases, migrations, template changes, tracking changes, outages and robots or noindex accidents as confounders (MEA-033). Match the drop date against the change log, and watch the titles and H1s of top pages that other teams change (MEA-057). Practitioners check technical causes first, then content and intent, then on-page, then authority, which is the conclusion left after the others are ruled out (BOT-003). Check:
   - Server errors. Google states 5xx and 429 slow crawling and persistent errors drop URLs over time. Fix them before any content work (IDX-026). Practitioners report about two weeks for crawling to recover, and a CDN fault that stopped crawling for four to six weeks without a ranking change. Do not predict a ranking loss from a short crawl gap alone (IDX-027).
   - robots.txt status. Google states 5xx and 429 stop all crawling for 12 hours, then the last good copy serves for up to 30 days, and DNS errors and timeouts stop crawling with generally no cached fallback (IDX-037, UPD-008). A 5xx or unreachable robots.txt is a site-wide crawl outage to fix the same day (IDX-081).
   - Bot protection. After a CDN, WAF or file host change, check Crawl Stats host status, a live URL Inspection of a page and a file URL and server logs for Googlebot (IDX-029).
   - Rendering. Run a rendered crawl with screenshots after every release, check console errors and validate the head section (PRF-032). Measure TTFB and total blocking time apart from Core Web Vitals (PRF-030). Before blaming Core Web Vitals, compare clicks per template against the 28 days before the release and check rendering and server errors in the same window (PRF-038).
   - Language sections. One practitioner saw automatic IP or language redirects knock whole language sections out of the index (LOC-061).
   - Security. Inventory indexed subdomains for hacks and casino redirects, look for pages and outbound links the owner did not create and check removal notices (PRF-036). Recognise sabotage signals such as injected links, anchor floods, false legal complaints and canonical or redirect chains that impersonate the brand (SPM-034).
   - Takedowns. When URLs vanish from results without a ranking decline, one source reports false copyright notices as a cause. Search the Lumen database for notices naming them and use Google's counter-notification process with legal advice (SPM-073).

9. **Match the drop to updates.** Use the Search Status Dashboard to check whether a core, spam or Discover update overlapped the window. If one did, the result is confounded (MEA-017, MEA-030). Google states a Discover update does not affect web Search rankings, so it confounds only Discover traffic (UPD-034). Always use the dashboard start and end of the specific update, never an average duration (UPD-085). Then:
   - Practitioners report that a move starting days after an update began can still belong to it and that losses usually begin in the first one or two weeks, with volatility seen weeks before an announcement. Check for overlapping updates before you name one (UPD-005, UPD-064).
   - Practitioners rule out an update as the cause of a drop that began more than a month before it (MEA-019).
   - Google states it also makes smaller, unannounced core updates between named ones (UPD-002).
   - Practitioners use before and after windows of at least three weeks around core updates (UPD-062). Google states to wait at least one full week after an update finishes and compare it with the week before it started (UPD-003, MEA-015).
   - Indexing of new pages reportedly stalled for about four days around the November 2026 rollout. Wait a few days before diagnosing an indexing stall, and never diagnose JavaScript problems from update timing (UPD-071, IDX-079).
   - Then follow the branch for the update type in steps 10 to 13.

10. **Spam update branch.** Google states spam updates improve automated spam detection and a drop during one points to the spam policies first (UPD-004). Google names no target, so judge the loss against the policies as a whole, first scaled content abuse and expired domain abuse. Google states using AI is not a violation by itself, pages made at scale without value for people are (SPM-106, UPD-086, UPD-018). Then:
    - List every content, link, technical and vendor change of the previous six to twelve months and compare it with the policies and the drop date. Reverse suspect changes selectively and step by step while you watch the data, and check for an unrelated technical change such as a Googlebot block. This is one reporter's advice (SPM-102).
    - Chart new URLs per month from sitemaps or crawl data and flag sections whose volume or topic lies outside what the business does (SPM-058, D). Practitioners see mass AI content rise steeply and collapse within months, and one search news reporter expects a jump in output alone to be enough for detection (SPM-056). Practitioners on at least six unrelated channels report unedited AI at scale growing for about three to eight months, then dropping (CON-047). Manually scaled templates follow the same curve (CON-054). Sites that started scaled, unreviewed AI publishing shortly before the November 2026 rollout reported sharp drops (UPD-066).
    - For a drop between 2026-08-18 and 2026-08-21, one analyst's four cases point to these patterns first: programmatic pages with fully AI-written text in YMYL niches, affiliate categories built from marketplace data with AI text, thin product pages with heavy ads and large URL sets linking to riskier sites, and segment by folder, because a spam update can hit the whole domain (UPD-079).
    - For a drop from 2026-01-21 to about 2026-02-02, one analyst links losses to scaled "best X" listicles that rank the own brand first. No update was confirmed (UPD-036, D).
    - When the brand no longer ranks for its own distinctive name without a manual action, one agency reports mass AI content as a cause. Check new URLs per month and index status first (SPM-057, D).
    - Practitioners saw the September 2026 spam update hit in waves around 2026-09-25 to 09-27, 09-30, 10-04 and 10-06. Match the drop to those days and judge only after the dashboard marks it complete (UPD-076). A reporter expects spam systems to run continuously, so a drop outside a window does not rule them out and one inside does not prove them (UPD-081, D).
    - Inventory the site's own link history from client records and backlink data: every link bought, exchanged or placed by a vendor, with period and anchors (LNK-041). Record domains the client never owned that 301-redirect to it and check their spam history (SPM-048, D).
    - One news report says the December 2026 spam update did not target link spam. Do not blame links in that window without other evidence (UPD-087, D).
    - Never name SAFE or any other "AI spam detector" as the cause. A Google Research paper describes it for media channels, and its link to Search rests on timing alone (UPD-077).

11. **Core update branch.** Google states core updates are broad changes that do not target single sites, a drop does not mean a page is wrong, and recovery usually needs real improvement and can take until a later core update (UPD-001). Then:
    - Segment by folder first (UPD-065). One source reports lead-generation sites in finance, health and law among the biggest November 2026 losers and official sites, original data and searched brands among the winners (UPD-067, D).
    - Google states a large share of unhelpful pages can weigh on a whole site and names removal as a last resort. Fix or remove weak sections before you launch new content (CON-037). Google states rater scores do not change rankings directly, but the rater guidelines describe what launched systems are tuned toward (CON-020).
    - Re-run the gap analysis against the current results, because competitors add sections and a page can fall behind without a change of its own (CON-028). One source reports core updates splitting one query meaning into two, so re-run the overlap check for the main clusters (INT-010, D). When new pages rank for about two weeks and then slip, one consultant checks the page type per primary keyword against the top results before suspecting a penalty (INT-049, D). A query whose top URL flips week to week matters only when it costs clicks or sends visitors to the page that converts worse (CAN-009).
    - For review sites, practitioners saw first-hand testing alone fail to protect sites in the 2023 to 2024 updates, while recovered sites combined proof of testing with a faster page (CON-065).
    - After the December 2026 core update, check long, multi-part queries, which Google named in its announcement (UPD-061).
    - Inventory bought links here too. One agency ties them to sitewide demotions in core updates months or years later (LNK-041, LNK-087). Check the drop timing against the update log and other changes before you blame them. Then remove what can be removed, disavow the rest of the known set and set a recovery window of one or more core updates (LNK-041).
    - For local sites that fell sitewide in the June 2025, December 2025 or May 2026 core update, one agency names scaled AI content and saw no pruned site recover in the later 2026 updates (UPD-083, D).

12. **Site reputation branch.** For publishers with third-party sections, Google states site reputation abuse is judged by a human review of how fully the content is integrated: presentation, quality, stated authorship and whether it runs elsewhere (UPD-006, CON-057). The policy covers third-party content even when the host oversees it (UPD-050), and practitioners saw coupon and affiliate sections lose rankings or get manual actions in late 2024 (UPD-072). Since 2026-08-30 Google states manual actions under it no longer apply in the EEA, where the section may be ranked separately over time (UPD-019). Compare EEA and non-EEA SERPs separately. Practitioners expect the split to be gradual (UPD-073).

13. **Manual action branch.** Check the manual actions report for every sitewide drop (BOT-013). Google states partial fixes earn no partial return: fix every issue on every affected page, explain the issue, fixes and outcome in the reconsideration request, remove paid links you control and disavow only the rest (SPM-100). One recap of a Google talk puts the lifting of an action at one to two weeks typically and four to six at the slowest. Tell the client to expect weeks, and judge recovery only after the action is lifted and the pages are recrawled (SPM-101, D).

14. **Check who took the positions.** Practitioners see platform shares in the SERP move with updates. Check which platform types now hold the SERP before you change content, and in non-English markets whether machine-translated forum threads took the positions (UPD-068). One practitioner saw platform pages gain in the September 2026 spam update, so check that before changing the client's pages (UPD-075, D). When a site lost queries after a long publishing pause, check whether competitors added fresher pages and answer that gap. Do not plan content for cadence alone (BOT-063).

15. **Local branch.** Keep two verdicts, one for the pack and one for organic, because practitioners saw core and spam updates hit organic rankings while pack rankings held (BOT-024). Then:
    - A local vendor's study found the mobile top 10 for local queries 48.7% more varied between nearby search points from mid-May 2026 (76.3% for queries naming a place), with a partial easing in early August. It measures spread, not traffic. Check rankings from several locations and judge by clicks and calls (LOC-050, UPD-082).
    - From around 25 to 27 October 2026 practitioners saw Maps rankings shift toward proximity. Compare the grid ranks of all competitors and of the client's other listings before blaming a site or profile change (LOC-049). One source reports dense competitor clusters and service-area businesses without a visible address hit hardest (LOC-051, D).
    - Check the profile for accepted public edits to hours, status, reopening date or phone, and revert unwanted ones (LOC-024). Look for same-category listings at or near the same address filtering each other: no ranking at the own pin while the grid around it is green, or ranks alternating with one competitor (LOC-029). One analysis found about 2% of new reviews removed within a week, so export reviews and use the missing-reviews support path (LOC-036, D).
    - When the page linked from the profile is held back in organic results for the profile's terms, one agency restored rankings by linking another relevant, indexed page. Treat it as a reversible test and compare grid and organic ranks for four weeks (LOC-028, D).
    - When Maps grids stay flat while organic tracking drops, suspect tracker poisoning before you report a loss (MEA-039).

16. **Name the cause and set verification.** Give the most likely cause, the evidence for it, what would refute it, and the loss in clicks against the comparable window. Then plan:
    - Fix confirmed technical faults first (IDX-026).
    - During a core update rollout, or a spam update running in waves, hold structural changes such as migrations, mass pruning, redesigns and reversals of suspected tactics until it has finished. Routine publishing can continue (MEA-083). Practitioners avoid migrations and large launches late in the year, when several core updates landed (UPD-062).
    - After an update, leave pages that still rank alone, fix the affected folders first, rework in batches by section and wait for Google's response before continuing (CON-061).
    - Verify page-level fixes after 2 to 4 weeks and site-wide quality work at the next named core update plus one week (UPD-084). Google states updates take effect when Google recrawls and reprocesses the page, small ones within days and sitewide reassessment over months (CON-034).
    - Keep a dated record of every fix and track visibility weekly, not only at named updates. Practitioners saw recovery take one to several months after fixes (UPD-078) and often only at a later core update (UPD-069).
    - Treat pruning after a sitewide drop as an experiment with an open timeline. Keep pages that bring leads, log the deletion date and promise neither recovery nor a date (CON-063).
    - One recap of a Google talk gives core update recovery at three to six months, up to a year. Use such figures as reference points when a client asks whether a change is stuck, never as deadlines (MEA-084, D).
    - Repeat the diagnosis after the next confirmed core update and record it with the numbers (BOT-031).

### Update and event windows

Check the dashboard for current dates before you use any window (UPD-007, UPD-085).

| Window | Event | Tier | ID |
| --- | --- | --- | --- |
| 2026-12-08 to 2026-12-09 | December 2026 spam update, global, no named target | A | UPD-086 |
| December 2026 | December 2026 core update, announced 2026-11-24, no rollout entry by 2026-12-09. Whether it runs in parallel with the spam update is unsettled | A | UPD-007, UPD-061, UPD-088 |
| 2026-12-02 | robots.txt error handling revised | A | UPD-008 |
| 2026-11-10 to about 2026-11-24 | November 2026 core update. Practitioners saw it in data from about 2026-11-13 | A, C | UPD-010, UPD-063 |
| late Oct 2026 | Bot clicks in Search Console, Maps proximity shift | C | MEA-058, LOC-049 |
| 2026-10-01 | Generative AI content guidance updated | A | UPD-018 |
| 2026-09-24 to about 2026-10-08 | September 2026 spam update, in waves | A, C | UPD-017, UPD-076 |
| from 2026-09-13 | Rank tracker poisoning | C | MEA-039 |
| 2026-08-28, EEA change from 2026-08-30 | Site reputation policy update | A | UPD-019 |
| from late Aug 2026 | goto redirects, expanded AI Overview tests | D | UPD-080, AIS-081 |
| 2026-08-18 to about 2026-08-21 | August 2026 spam update | A | UPD-020 |
| 2026-06-24 to about 2026-06-26 | June 2026 spam update | A | UPD-023 |
| 2026-05-21 to about 2026-06-02 | May 2026 core update, overlaps local mobile volatility | A, B | UPD-026, UPD-082 |
| 2026-05-07 | FAQ rich results gone | A | UPD-028 |
| 2026-03-27 to about 2026-04-08 | March 2026 core update | A | UPD-031 |
| 2026-03-24 to 2026-03-25 | March 2026 spam update | A | UPD-032 |
| 2026-02-05 to about 2026-02-27 | Discover update, does not affect web Search | A | UPD-034 |
| 2026-01-21 to about 2026-02-02 | Unconfirmed listicle losses | D | UPD-036 |
| 2025-12-11 to about 2025-12-29 | December 2025 core update | A | UPD-038 |
| about 2025-09-10 | num=100 removed | C | UPD-042 |
| 2025-08-26 to about 2025-09-21 | August 2025 spam update | A | UPD-043 |
| 2025-06-30 to about 2025-07-17 | June 2025 core update | A | UPD-044 |
| 2025-05-13 to 2026-04-27 | Impression logging error | A | UPD-030 |
| 2025-03-13 to about 2025-03-27 | March 2025 core update | A | UPD-047 |
| 2024-12-12 to about 2024-12-26 | December 2024 core update to about 2024-12-18, then spam update 2024-12-19 to about 2024-12-26 | A | UPD-049 |
| 2024-11-11 to about 2024-12-05 | November 2024 core update, site reputation extended 2024-11-19 | A | UPD-051, UPD-050 |
| 2024-08-15 to about 2024-09-03 | August 2024 core update | A | UPD-054 |
| 2024-06-20 to about 2024-06-27 | June 2024 spam update | A | UPD-055 |
| 2024-03-05 to 2024-04-19 | March 2024 core update, helpful content folded into core | A | UPD-056 |
| 2024-03-05 to about 2024-03-20 | March 2024 spam update, scaled content, expired domain and site reputation policies | A | UPD-057 |

## Decision rules

- **Order of checks.** Practitioners check, after the shape, demand and seasonality, then SERP layout and competitors, then update overlap, then the site's own changes (MEA-019). Within the site, they check technical first and authority last (BOT-003). When the shape is a sharp step on one date, check outages, site changes and manual actions first, because Google states that shape points to a technical problem or an action (MEA-018, BOT-013). The method collects the change log in step 8 before the update match so it is ready for that case. For a gradual drop, weigh update overlap before the site's own changes when you name the cause (MEA-019).
- **Update attribution.** Google states an overlap with an update makes the result confounded, so say so instead of claiming the cause (MEA-017). Practitioners rule out an update for a drop that began more than a month before it (MEA-019).
- **Clicks over impressions.** Never read impressions or position across 2025-05-13 to 2026-04-27 or across about 2025-09-10 as a ranking change (MEA-003, MEA-035).
- **Tracker readings.** A drop or gain that Search Console and a live check do not confirm is an unconfirmed tracker reading, never a ranking loss (MEA-049, MEA-052).
- **CTR at stable position.** Practitioners read lower clicks at a stable position as demand or a SERP that absorbs the click, not a ranking problem (OPP-011).
- **Dispute: do AI Overviews cost clicks?** Google states total organic clicks are relatively stable and quality clicks slightly up, without figures. Studies and agency cases show 35 to 60% lower top-result CTR with an AI Overview and informational sites losing 10 to 50% year over year while conversions stay flat. The click-loss side is stronger for informational queries (AIS-085). The direction is settled by several studies, the size depends on industry, query type and position (OPP-057, B). Action: compare clicks and CTR year over year at stable position for queries with and without AI features, split cited and uncited, report conversions next to clicks, size from the site's own data and lower forecasts only for the affected cluster.
- **Dispute: when do fixes show?** Practitioners see big moves mostly at core updates. Google states sites do not necessarily have to wait and some changes show within days. Close to agreement: site-wide reassessment lands mostly at core updates, page-level fixes can show within weeks (UPD-084, C). Action: step 16.
- **Dispute: did the December 2026 core and spam updates overlap?** The dashboard lists the core update only as an announcement of 2026-11-24, with no rollout entry by 2026-12-09, and a search news site expected it to start after the spam update finished. Others assumed both ran in parallel. No settled truth (UPD-088). Treat every window that starts on or after 2026-12-08 as possibly confounded by both until the dashboard shows the core update's dates, and check losses there against the spam policies before content quality.
- **Dispute: paid links neutralised or penalised?** Link sellers say bad links are mostly ignored. Google states SpamBrain neutralises unnatural links and violators may rank lower, and one agency reports sitewide demotions years later. No settled truth on frequency, and the risk is asymmetric (LNK-087, C). Record bought links as a liability, check the drop timing against the update log and other changes before blaming them, and measure any link test against a rank tracking baseline across the next core update.
- **Dispute: toxic links and routine disavow.** Single cases support routine disavow. Google states it ignores irrelevant links, and practitioners report almost no real negative SEO cases. The second position is stronger for links the site did not build (LNK-090, C). Practitioners also see competitor link blasts mostly fail (SPM-041). No routine disavow and no panic disavow. Disavow only with a manual action or a known paid or schemed set that cannot be removed. Propose a disavow for an unrequested anchor flood only as a human-approved test with a rank tracking baseline.
- **Dispute: render pause during core updates.** No evidence for it, though indexing of new pages can lag during rollouts (IDX-079, C). Wait a few days and keep critical content in the server HTML.
- **Dispute: what a failing robots.txt does.** The specification wins: 4xx means crawl everything, 5xx and 429 stop crawling, and the claim that a 500 deindexes the site is wrong (IDX-081, A).
- **Dispute: Core Web Vitals.** The small-effect side is stronger for ranking. A sudden severe regression usually comes with other breakage that explains the drop better. Treat a speed-related drop as D unless site data aligns it with a deploy (PRF-038, C).
- **Dispute: E-E-A-T.** Google states it is a rater framework, not a single ranking factor. Unsupported is only the idea that on-page E-E-A-T elements move rankings alone. Where a YMYL site lost queries, plan reputation work with real authors, reviews and mentions (CON-096, C).
- **Dispute: must a site keep publishing?** No settled truth (BOT-063, D). Do not plan content for cadence alone.
- **New domain to escape a demotion.** Never propose it. Google states signals follow redirects, so the demotion can follow and the cause stays (BOT-059, SPM-017, IDX-075).
- **Mass AI content.** Never recommend unedited AI at scale on a client or money domain, and judge AI programmes over months (CON-047).
- **Grey and black.** Paid links appear only as a grey proposal with their risk note and a human's approval (LNK-087). Hacked links, anchor floods, false takedowns and penalised redirects are recognition signals only. Never carry them out, and filing false notices is never an option (SPM-034, SPM-048, SPM-073).
- **Tier wording.** Write A as "Google states", B with its scope and range, C as "practitioners report", and D as a hypothesis to test. A cause that rests on C or D needs site data that points to it before you act.

## Output

1. **Drop profile.** Start date, shape, size in clicks against the comparable window, and the segments that carry the loss (folder, query group, device, country, search type, brand split with the hidden query share).
2. **Artefacts and confounders ruled out.** Each with the check that ruled it out and the data seen: anomalies page, dated reporting changes, tracker checks, demand, seasonality, overlapping updates.
3. **Ranking or click-through.** Which pages lost positions and which lost CTR at stable positions, with AI report data where it exists.
4. **Most likely cause.** The evidence, the rule ID and tier it rests on, what would refute it, and any competing cause still open. Say "confounded" when an update overlaps.
5. **Actions in order of certainty.** Each carries the topic, rule ID, tier, the data seen, the baseline, the verification window and what counts as success. Grey proposals sit apart with their risk note and need human approval.
6. **Hold list.** Structural changes to postpone until a rollout ends.
7. **Open questions and missing data.** Data you asked for, tracker caveats to carry into client reports for the affected dates, and the date of the next check.

## Rules this skill applies

- AIS: AIS-024, AIS-032, AIS-033, AIS-075, AIS-081, AIS-085
- ARC: ARC-021
- BOT: BOT-003, BOT-004, BOT-013, BOT-024, BOT-031, BOT-059, BOT-063
- CAN: CAN-009
- CON: CON-005, CON-020, CON-025, CON-028, CON-034, CON-037, CON-038, CON-047, CON-054, CON-057, CON-060, CON-061, CON-062, CON-063, CON-065, CON-096
- IDX: IDX-026, IDX-027, IDX-029, IDX-037, IDX-075, IDX-079, IDX-081
- INT: INT-010, INT-048, INT-049
- LNK: LNK-041, LNK-087, LNK-090
- LOC: LOC-024, LOC-028, LOC-029, LOC-036, LOC-049, LOC-050, LOC-051, LOC-061
- MEA: MEA-002, MEA-003, MEA-004, MEA-005, MEA-013, MEA-014, MEA-015, MEA-016, MEA-017, MEA-018, MEA-019, MEA-030, MEA-031, MEA-032, MEA-033, MEA-034, MEA-035, MEA-036, MEA-037, MEA-038, MEA-039, MEA-048, MEA-049, MEA-050, MEA-051, MEA-052, MEA-053, MEA-057, MEA-058, MEA-065, MEA-083, MEA-084
- MED: MED-076, MED-083, MED-084
- OPP: OPP-008, OPP-010, OPP-011, OPP-018, OPP-029, OPP-030, OPP-031, OPP-033, OPP-037, OPP-057
- PRF: PRF-030, PRF-032, PRF-036, PRF-038
- SPM: SPM-017, SPM-034, SPM-041, SPM-048, SPM-056, SPM-057, SPM-058, SPM-073, SPM-100, SPM-101, SPM-102, SPM-106
- UPD: UPD-001, UPD-002, UPD-003, UPD-004, UPD-005, UPD-006, UPD-007, UPD-008, UPD-010, UPD-017, UPD-018, UPD-019, UPD-020, UPD-023, UPD-026, UPD-028, UPD-030, UPD-031, UPD-032, UPD-034, UPD-036, UPD-038, UPD-040, UPD-042, UPD-043, UPD-044, UPD-045, UPD-047, UPD-048, UPD-049, UPD-050, UPD-051, UPD-054, UPD-055, UPD-056, UPD-057, UPD-061, UPD-062, UPD-063, UPD-064, UPD-065, UPD-066, UPD-067, UPD-068, UPD-069, UPD-070, UPD-071, UPD-072, UPD-073, UPD-075, UPD-076, UPD-077, UPD-078, UPD-079, UPD-080, UPD-081, UPD-082, UPD-083, UPD-084, UPD-085, UPD-086, UPD-087, UPD-088

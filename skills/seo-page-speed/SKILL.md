---
name: seo-page-speed
description: Prioritises Core Web Vitals, rendering and page speed work from field data. Reads the Core Web Vitals report correctly, decides whether speed is a real bottleneck or a user and conversion item, ranks failing templates by traffic and distance from "good", names the fix per metric, checks that rendering, lazy loading and HTML size keep content indexable, and verifies results in field data after 28 days. Use when someone asks whether to fix Core Web Vitals, why a page fails LCP, INP or CLS, whether speed hurts rankings, what to do about a poor PageSpeed or lab score, whether a traffic drop came from a slow release, or how to plan performance work.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Page speed and Core Web Vitals priorities

Practitioners agree that speed work is user and conversion work first, and a ranking
matter only when field data fails on pages with demand and competitors are clearly
faster. The common mistake is to chase a perfect lab score, or to sell Core Web Vitals
fixes as a ranking lever, while a content gap on the same pages should come first.

## Knowledge

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md`
through their prefix (see the prefix table in the seo-knowledge skill). If that skill is
not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills
repository.

- `technical-performance` (PRF): always. Thresholds, field versus lab data, fixes per
  metric, rendering, ranking weight.
- `bottleneck-and-foundations` (BOT): before you call speed the bottleneck of a site.
- `indexing-and-crawling` (IDX): for JavaScript rendering and HTML size limits.
- `measurement-and-experiments` (MEA): before you set the verification window.
- `image-and-video-search` (MED): before you change image formats, lazy loading or
  placeholders, so a speed fix does not hide images from Google.
- `algorithm-updates-log` (UPD): when a crawler limit or a speed-related drop needs a date.

## Data you need

- Search Console Core Web Vitals report: field data from the Chrome UX Report, grouped by
  similar URLs, mobile and desktop separately.
- Field data per template: the distribution and the 75th percentile trend of LCP, INP and
  CLS, not only the status.
- Field data for the top competitor URLs on the same queries, where it exists.
- Search Console performance data: clicks and impressions per template, to weight the
  work, and the 28 days before any release you suspect.
- Lab runs per template for debugging, with request blocking to price third-party
  scripts.
- A crawler that saves raw and rendered HTML, with HTML size and image `src` values.
- URL Inspection: the crawled page of indexed URLs, not only the live test.
- Server logs or monitoring for server response time (TTFB), 5xx errors and timeouts.
- The site's change log with release dates.

When a page group has no field data, it lacks enough traffic (PRF-006). Say so, debug with
lab data, and do not report a pass or fail for it. When performance data per template is
missing, do not rank the work. Ask for it.

## Method

1. **Decide what kind of item this is.**
   - Name speed as the bottleneck only when field data fails the Core Web Vitals
     thresholds on pages with demand and the top competitors pass. Otherwise file it as a
     conversion or user item. Practitioners agree a perfect lab score is no goal and speed
     only has to avoid being clearly worse than the competition (BOT-061).
   - Practitioners recommend that a content or relevance gap always outranks a
     performance gap in priority, unless the page is poor on Core Web Vitals and already
     ranks in the top 5 (PRF-029, C). Google states
     that relevance comes first and page experience helps most when many pages are
     similarly helpful (PRF-010).

2. **Read the field data correctly.**
   - Google states the three stable Core Web Vitals and their "good" thresholds: LCP at
     2.5 seconds or less, INP at 200 milliseconds or less, CLS at 0.1 or less (PRF-001).
     Poor starts above 4.0 seconds for LCP, above 500 milliseconds for INP and above 0.25
     for CLS. Between them is "needs improvement" (PRF-003).
   - They are judged at the 75th percentile of real page loads, separately for mobile and
     desktop. A page passes only if all three are good (PRF-002).
   - INP replaced First Input Delay on 2024-03-12 and measures the latency of all
     interactions (PRF-004). Ignore advice still built on First Input Delay.
   - Google states stable metrics change at most once a year with an announcement.
     Reports of new 2026 thresholds come from third parties and are not confirmed by
     Google as of the review date (PRF-005). Keep the thresholds above until Google says
     otherwise.
   - Google states the report uses Chrome UX Report field data grouped by similar URLs.
     Lab tools help debugging but are not what Google uses (PRF-006).
   - A status flip between good and needs improvement often means a value hovering at a
     threshold, not a regression. Practitioners recommend checking the distribution and
     the 75th percentile trend before opening a task (PRF-007).

3. **Rank the work by template.** These are practitioner recommendations (C). Check them
   against the site's traffic and field data.
   - Prioritise by the traffic of affected templates and how far they are from "good",
     not by lab scores (PRF-027).
   - Fix poor first, needs improvement second. Practitioners see little ranking gain
     beyond the good thresholds, so fix the templates that fail, then stop (PRF-013).
   - Fix at template level. One change to a template fixes every page that uses it
     (PRF-025).

4. **Name the fix per failing metric.**
   - LCP: commonly recommended fixes are to serve the main image or text block early,
     preload the LCP image, not lazy-load it, and cut server response time and
     render-blocking resources (PRF-022, C).
   - INP: Google recommends breaking up long JavaScript tasks, deferring non-critical
     third-party scripts, reducing work in event handlers and avoiding large re-renders
     on interaction (PRF-023).
   - CLS: commonly recommended fixes are to reserve space for images, ads and embeds with
     width and height or an aspect ratio, and not insert content above existing content
     (PRF-024, C).
   - Third-party scripts: practitioners recommend listing them per template, giving each
     an owner and a KPI, loading each only on pages that need it and never synchronously
     in the head. Price each one with request blocking in a lab run (PRF-026, C).
   - Server: measure server response time (TTFB) and total blocking time separately from
     Core Web Vitals. Practitioners often find very poor values on sites that lost
     visibility and aim for a TTFB well under 600 ms. The claim that very slow TTFB can
     stop indexing is second hand and unverified (PRF-030).

5. **Check that speed work keeps content indexable.** Fixes such as lazy loading,
   client-side rendering and inlining can hide content from Google.
   - Google states it renders JavaScript with an evergreen Chromium, but rendering can
     happen later than crawling. Keep critical content, links, titles and canonicals in
     the server-rendered HTML where possible (IDX-051).
   - Google states lazy-loaded content must load without user interaction such as a
     click (PRF-016).
   - Practitioner tests found content that appeared about 4 or 5 seconds after load
     missing from the index (PRF-018, D). Treat the timing as a hypothesis to verify on
     the site, not a fixed limit. As a precaution, keep content and links that
     must be indexed in the initial HTML or rendered within about 3 seconds without
     interaction. Verify with the crawled page of an indexed URL in URL Inspection.
   - Flag `picture` and `img` elements whose `src` is a base64 or blank placeholder in raw
     and rendered HTML, and lazy-loading setups that keep the real URL only in `data-src`.
     One practitioner test lost all product images from image indexing this way (PRF-020,
     D).
   - Google states Googlebot for Search fetches the first 2 MB of an HTML or other text
     file, including headers, 64 MB for PDFs, and each subresource has its own limit.
     15 MB is only the default for crawlers without their own limit. Content beyond the
     limit is not indexed (IDX-024, PRF-021). Google moved these limits to its crawler
     overview on 2026-02-03 without announcing a change in crawling (UPD-035).
   - Flag HTML above about 1.5 MB uncompressed. Base64-inlined images, heavy inline
     scripts and large inline JSON can push content past the limit. Move inline data to
     external files and keep main content and links early in the HTML (PRF-021, IDX-024).

6. **Investigate a drop after a slow release.** After a release that sharply worsens
   field LCP, INP or CLS, compare clicks per template against the 28 days before it, and
   check rendering and server errors (blank renders, timeouts, 5xx) in the same window
   before blaming Core Web Vitals. Treat a speed-related drop as a tier D hypothesis
   unless site data aligns it with a deploy (PRF-038).

7. **Ship and verify.** Name the user metric you expect to improve (field LCP, INP or
   CLS) and verify it in field data at least 28 days after release, the rolling window of
   the Chrome UX Report (PRF-028, MEA-012). Do not judge a fix from lab runs alone
   (PRF-006).

## Decision rules

- **How much Core Web Vitals weigh (PRF-008, PRF-009, A):** Google states Core Web Vitals
  are used by its ranking systems, that good scores do not guarantee top rankings and that
  chasing perfect scores only for SEO may not be the best use of time. Google states there
  is no single page experience signal, and Googlers say small Core Web Vitals gains do not
  show in rankings.
- **Practice (PRF-012, C):** correlation work and client data from several independent
  practitioner groups find no or tiny ranking effects, a tiebreaker at most. Expect
  conversions and engagement to gain more than rankings.
- **Dispute on severe regressions (PRF-038, C):** one practitioner reports drops of 20 to
  40% within 48 hours after a site regressed from mostly good to poor, a single
  uncontrolled case. Google and correlation work on several unrelated channels point to
  small effects, and one practitioner saw pages that took about 25 seconds to load keep
  their positions. The small-effect side is stronger. A sudden severe regression usually
  comes with other breakage that explains a drop better. Action: step 6.
- **Speed as bottleneck (BOT-061, C):** only when field data fails on pages with demand
  and the top competitors pass. Otherwise a conversion or user item.
- **Other page experience items (PRF-008, A):** Google states HTTPS, no intrusive
  interstitials, mobile display and ad separation do not directly help a site rank higher.
  Never sell them as ranking work. Sell them as trust, conversion and access work.
- **Content before speed (PRF-029, C):** practitioners rank a content or relevance gap
  above a performance gap, except for a page that is poor on Core Web Vitals and already
  ranks in the top 5.
- **Hovering status (PRF-007, C):** a flip at a threshold is not a regression until the
  75th percentile trend shows one.
- **Rendering delay (PRF-018, D):** a hypothesis from small tests. It supports Google's
  own advice to keep critical content in the server-rendered HTML (IDX-051, A), and is
  never a reason on its own to rebuild a site.
- **Promises (PRF-028, C):** never promise ranking gains from speed work. Promise only the
  field metric you will verify.

## Output

Hand back:

1. Verdict on the site: is speed the bottleneck, or a conversion and user item? Name the
   field data and competitor data behind it (BOT-061).
2. A ranked table of templates: template, clicks per month, device, failing metric, 75th
   percentile value against the "good" threshold, status, proposed fix, effort.
3. Per fix: the metric it targets, the rule ID and tier, the data seen, and the
   verification date at least 28 days after release.
4. Indexability flags: content or links outside the initial HTML, placeholder image
   sources, HTML above about 1.5 MB, with the URLs checked in URL Inspection.
5. Third-party scripts per template with owner, KPI and lab cost.
6. Gaps: page groups without field data, missing competitor data, missing release dates.

State the expected effect as a change in the field metric, conversions or engagement,
never as a ranking gain.

## Rules this skill applies

- BOT: BOT-061
- IDX: IDX-024, IDX-051
- MEA: MEA-012
- MED: MED-007, MED-008, MED-009, MED-010
- PRF: PRF-001, PRF-002, PRF-003, PRF-004, PRF-005, PRF-006, PRF-007, PRF-008, PRF-009, PRF-010, PRF-012, PRF-013, PRF-016, PRF-018, PRF-020, PRF-021, PRF-022, PRF-023, PRF-024, PRF-025, PRF-026, PRF-027, PRF-028, PRF-029, PRF-030, PRF-038
- UPD: UPD-035

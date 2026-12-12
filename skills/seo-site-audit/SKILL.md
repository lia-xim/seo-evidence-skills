---
name: seo-site-audit
description: Runs an evidence-graded technical and indexing audit of a website. Covers server status codes, robots.txt, search and AI crawler access, the Page indexing report status by status, canonicals and duplicates, URL bloat from facets and parameters, redirects and removed URLs, sitemaps, JavaScript rendering, mobile parity, file size limits, internal links, structured data and a security sweep. Finds what keeps pages that should rank out of the index and turns it into a short list of template-level fixes, each with rule IDs, tier and verification window. Use for "technical SEO audit", "site audit", "why are my pages not indexed", "Discovered or Crawled, currently not indexed", "check robots.txt", "canonical problems", "crawl budget", "JavaScript SEO check", "are AI crawlers blocked", a quarterly foundation check, or before and after a relaunch, CMS, CDN or hosting change.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Technical and indexing audit

This job finds what stops Google and other crawlers from fetching, rendering and indexing
the pages that should rank, and fixes it once per template. Most people hand over a
crawler's warning list. Most of those warnings block nothing, and the few silent faults
that keep a site out of the index get lost in it (BOT-008, BOT-009).

## Knowledge

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the `seo-knowledge` skill). Read `indexing-and-crawling` always and
`bottleneck-and-foundations` before you start. Add `internal-linking-and-architecture`
and `technical-performance` for links and rendering, `cannibalization` and
`content-quality` when duplicates or thin sets show up, `ai-search-and-geo` when AI
crawlers are in scope, and `structured-data-and-entities`, `titles-and-snippets`,
`local-and-international`, `links-and-authority` or `spam-and-risk` for the steps that
touch them, and `image-and-video-search` for images, alt text, video pages and the Video
indexing report. Read `measurement-and-experiments` and `algorithm-updates-log` before you set
a verification window. If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console: Page indexing, URL Inspection (live test and crawled page), Crawl
  Stats, Sitemaps, performance data by page and query, Core Web Vitals, rich result and
  video indexing reports, Manual actions, Security issues, Removals, and the generative
  AI performance report when AI controls are in scope.
- A crawler that fetches raw HTML and renders JavaScript: status codes, canonicals, meta
  robots, X-Robots-Tag, internal links, click depth, HTML size.
- Server or CDN logs with user agents (analytics cannot replace them, MEA-078), and the
  CDN, WAF and hoster bot and rate-limit settings.
- The change log, backlink data for removed URLs, analytics for top landing pages, and
  for shops the product feed.

When data is missing, mark the checks it blocks as "not run". Never infer index status
from a crawl alone. URL Inspection or the Page indexing report must confirm it (IDX-062).
Without logs, report crawler access from robots.txt and CDN rules only. Without Search
Console, state up front that the audit covers only crawl and live SERP.

## Method

### 1. Triage before you crawl

1. Search for the brand and the domain first. Google states sites on common systems
   (WordPress, Wix, Squarespace, standard shops) are usually technically fine (BOT-006).
   Practitioners recommend a quick blocker check there, not a full audit, unless the data
   shows indexing gaps (BOT-007).
2. Size the site. Google states crawl budget matters only from about a million unique
   pages changing weekly, about 10,000 changing daily, or many "Discovered" URLs
   (IDX-018), and that a few thousand pages crawled the day they appear have no budget
   problem (ARC-045). Below that line, skip the budget work in step 7.
3. Read the change log and update log. One practitioner saw new-page indexing stall about
   four days around a core update (D). Wait a few days after a rollout before you call a
   site-level stall, and never diagnose JavaScript from update timing (UPD-071, IDX-079).
   Then segment by page type, since practitioners fix templates, not single warnings
   (BOT-011, PRF-025).

### 2. Run the five silent-killer checks

Practitioners found these on randomly audited sites. Check all five before any content
work (BOT-009, BOT-045, BOT-025). Google states a technical cause that keeps important
pages out comes before every other area (BOT-012).

1. Staging `noindex` or `Disallow: /` left live. Read meta robots and X-Robots-Tag in the
   initial HTML of the home page and one page per template. Google states noindex belongs
   there or in the header, since noindex set by JavaScript is not well defined (IDX-039,
   IDX-040).
2. robots.txt blocks for search or AI crawlers (step 4).
3. A plugin canonicalising every page to the home page (step 6).
4. Both www and non-www indexed. Align redirects, canonicals, links and sitemap on one
   host (IDX-009, IDX-041).
5. A redesign that lost links or redirects. Check where old URLs with impressions or
   backlinks land now (IDX-033, ARC-032).

### 3. Check server health and status codes

1. Crawl Stats: host status, 5xx, 429, response time. Google states 5xx and 429 slow
   crawling, persistent errors drop URLs over time and crawling recovers gradually once
   2xx returns. Fix server errors before content work (IDX-014, IDX-026).
2. Practitioners report about two weeks to recover crawling after a 5xx run, and a CDN
   fault that stopped Googlebot for four to six weeks with no ranking change in the logs.
   Alert on multi-day 5xx or 429 streaks, but never predict ranking loss from a short
   crawl gap (IDX-027).
3. CDN, WAF or file storage rules can serve Googlebot a challenge, a 403 or a 200 block
   page (IDX-029, C). Google states a first CDN switch or cold cache can overload the
   origin (IDX-028). Within a week of such a change, check host status, a live URL
   Inspection of one page and one file URL, and Googlebot in the logs (IDX-029).
4. Monitor the robots.txt response like uptime. Google states (revised 2026-12-02): 2xx is
   processed, redirects are followed at least five hops, 4xx except 429 means no
   restrictions, 5xx and 429 stop all crawling for 12 hours and then the last good copy
   serves up to 30 days, DNS errors and timeouts stop crawling, generally without a cached fallback, and
   contents are cached up to 24 hours (IDX-037, UPD-008). Treat a 5xx or unreachable
   robots.txt as a site-wide outage and fix it the same day (IDX-081).
5. To slow Googlebot (the Search Console limiter is gone since 2024-01-08, UPD-059),
   return 500, 503 or 429 (with Retry-After on 503 and 429) for a few hours up to one or
   two days only, since over several days URLs may drop from the index. Use Google's
   report form for lasting overload (IDX-025, UPD-016). Measure TTFB apart from Core Web
   Vitals. Practitioners aim well under 600 ms, and the claim that slow TTFB stops
   indexing is unverified (PRF-030).

### 4. Check crawler access for search and AI bots

1. Google states robots.txt controls crawling, not indexing. A blocked URL can be indexed
   from links (IDX-036, IDX-015). Google reads only user-agent, allow, disallow and
   sitemap lines, and a Googlebot group replaces the `*` group, so repeat every needed
   disallow in it (IDX-038). Never block JS, CSS or APIs needed to render (IDX-053).
2. Audit robots.txt, CDN or WAF bot rules and hoster rate limits for 403 or 429 to AI
   fetchers, and count each bot in server logs, never in analytics (MEA-078).
   Practitioners often find AI crawlers blocked by a forgotten CDN setting (AIS-014).
3. OpenAI and Anthropic document separate training, search and user-triggered crawlers
   (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User).
   Blocking the training bot keeps search visibility, a blanket disallow removes it
   (AIS-012). Practitioners recommend allowing search crawlers and deciding on training
   crawlers separately (AIS-014).
4. Google states Google-Extended governs training and grounding in Gemini apps, not
   Search, AI Overviews or AI Mode (AIS-009). The Search generative AI control in Search
   Console hides the site from AI Overviews, AI Mode and AI in Discover (AIS-008).
   `nosnippet`, `data-nosnippet` and `max-snippet` limit AI features, `noindex` removes
   the page (AIS-007). AI Overviews need only an indexed, snippet-eligible page (AIS-001).
5. Google states user-triggered fetchers such as Google-Agent generally ignore robots.txt
   (AIS-013, UPD-033). Count them in logs, never promise robots.txt blocks them.
6. Training: a shared robots.txt AI-training token was announced on 2026-10-30, Google
   aims for 2027. Record the client's decision, recheck the token before using it
   (AIS-011, UPD-012). In one test, 200 sites open only to Common Crawl's crawler produced
   no LLM answers about their invented entities after 10 weeks. Treat training and live
   retrieval as separate goals and decide on CCbot with the client (AIS-052). OpenAI
   documents an offline web search setting for some Enterprise, Edu and regulated ChatGPT
   workspaces. For clients selling to them, keep OAI-SearchBot allowed (AIS-054).
7. Never change AI controls yourself. First show the client the clicks and impressions
   from the generative AI performance report that would be lost (AIS-015). Practitioners
   put fundamentals (crawlable, indexable, in server HTML) before AI readiness (BOT-035).

### 5. Read the Page indexing report status by status

1. Baseline the indexed share only over sitemap-submitted, indexable URLs per template.
   Google states the overall ratio is no quality measure (IDX-016). Practitioners treat
   60% or less, or rising "Crawled" or "Discovered" counts, as a warning sign (IDX-065,
   C). Investigate a falling share before adding pages, review newly dropped URLs weekly
   with a live test, verify with the Search Console API (IDX-065).
2. Inspect a sample per status and page family before you generalise (IDX-017). Record
   status, canonical choice and last crawl for each URL (IDX-062).
3. Act per status:

| Status | Meaning | Action |
| --- | --- | --- |
| Discovered, currently not indexed | Help text: crawl postponed against overload (IDX-001). Staff on video: often a low-value URL pattern (IDX-002). | Crawl Stats, then links from indexed pages, then thin or duplicate pattern (IDX-003, C). Dispute below (IDX-078). |
| Crawled, currently not indexed | Fetched, not indexed for now (IDX-004). | Status, canonical, rendering, then uniqueness and intent fit (IDX-004). About a quarter still had impressions in one practitioner's data. Check them, never mass-delete (IDX-005). |
| Duplicate without user-selected canonical | Google chose itself (IDX-008). | Declare a canonical or make pages distinct (IDX-008). |
| Duplicate, Google chose different canonical | Hint lost to other signals (IDX-009). | Align redirects, links, sitemap, content (IDX-009). |
| Alternate page with proper canonical tag | Intended (IDX-010). | None. |
| Excluded by noindex, Blocked by robots.txt, Page with redirect, Not found (404) | Fine when intended (IDX-011). | Act only if the URL should be indexed (IDX-011). |
| Soft 404 | 200 page that looks empty (IDX-012). | Real 404 or 410, or real content. Google states such pages rarely recover after the fix (IDX-012, IDX-013). |
| Server error (5xx) | Server health (IDX-014). | Step 3. |
| Indexed, though blocked by robots.txt | Indexed from links (IDX-015). | Allow crawling, use noindex (IDX-015). |

4. Pull last crawl dates for key URLs. A vendor study and practitioners observed URLs not
   crawled for about 130 days almost always unindexed (correlation, no Google rule). Flag
   important URLs near 100 days and strengthen their links (IDX-006).
5. Stuck URLs: second-hand Google timings (D) only tell the client when a URL counts as
   stuck. Beyond them, check links and quality instead of resubmitting (IDX-072). One
   practitioner (D) gets them crawled at a changed URL with a redirect, so test that on a
   few URLs only (IDX-066). Never diagnose non-indexing with information gain (CON-010,
   D) or fix it with structured data (IDX-067, D).
6. One-token page sets (city, variant, X vs Y): practitioners recommend a small set with
   indexing checks before scaling, unique data per page, a cap the team can maintain and
   near-duplicate checks in the crawl (CON-055). Country folders sharing one language
   without localisation broke indexing in reported cases. Launch one market fully, then
   the next (LOC-063).
7. Pages with zero impressions over a full year are the first pile for merge, retarget or
   removal (OPP-045, C). Never noindex, block or remove a page with clicks without
   stating why it has no job (IDX-063).

### 6. Check canonicals and duplicates

1. Google states `rel="canonical"` is a strong hint, not a directive. Put it in initial
   HTML, keep it consistent if JavaScript changes it, back it with redirects, links and
   sitemap entries to the same URL (IDX-041, CAN-028). Flag noindex plus a canonical to
   another URL, because the signals conflict (IDX-042, CAN-030).
2. Google states it clusters duplicates, then picks a canonical, and most "wrong
   canonical" cases are clustering errors. Make own pages more distinct before adding
   hints (CAN-026). Canonicals between clearly different pages are ignored (CAN-039).
3. Google states duplicate content is not penalised unless deceptive (CON-035), and
   identical titles across a section are a typical trigger for duplicate selection
   (TTL-010). Links and
   sitemap point only to canonical URLs (ARC-034, CAN-033).
4. Google states paginated pages need their own URL, a self-referencing canonical and
   real `href` links, also behind "load more". Canonicalising page 2 onwards to page 1
   hides their items (ARC-007).
5. Wait at least two weeks after a canonical fix, which Google states as cluster hold
   time. A second-hand recap says one to three weeks, months at the slowest (IDX-043).

### 7. Find URL bloat, facets and parameters

1. Compare crawled, indexable and indexed counts. Practitioners report 160,000 crawled
   against 8,000 indexable as a typical large-site blocker. Reduce, unlink or noindex the
   excess before adding pages (BOT-010).
2. Google reports facets caused about half and action parameters about a quarter of the
   crawl problems it saw in 2025. Check them first (IDX-021). Infinite URL spaces, long
   chains and soft 404s waste crawling (IDX-020, ARC-038).
3. Google states crawl budget is capacity plus demand, faster servers do not raise
   demand, and a site is one hostname with its own budget (IDX-019, UPD-022). Retire or
   noindex stale subdomains for hygiene and security, not as a budget fix (IDX-076).
4. Classify each parameter and facet by demand and external links (IDX-082):
   - Demand-free infinite spaces (sort, filter combinations, internal search, actions):
     Google states robots.txt saves crawling, since noindex and canonical still cost a
     fetch (IDX-022, ARC-039). Never use robots.txt to shift budget temporarily (IDX-022).
   - Duplicates with links or demand: a blocked URL passes no signals, so use a canonical
     or an indexable page (ARC-040). Practitioners canonicalise filter URLs without
     their own search demand to the category and consolidate variants on one page
     (CAN-015). Sort parameters never get
     an indexable page (ARC-042).
   - Combinations with demand and enough products: a static, indexable, linked URL with
     unique content (ARC-041, INT-029). Practitioners suggest three to five products,
     without data (ARC-042). One retailer's split test (C) gained about 15 to 16% from
     indexing selected variants. Consider variant URLs only for searches the main title
     does not cover, and test on one product group with a control (ARC-043).
   - Combinations without results return 404, not an empty 200 (ARC-044). Filter links
     only for users can be non-crawlable controls for users and bots alike (ARC-040).
5. Google states indexable internal search results are a spam target (SPM-070).
   Practitioners saw query-echoing search pages draw spam links and a manual action
   (SPM-071). Keep them out of the index (CAN-030).
6. Re-check facet index rules at least every six months (ARC-042).

### 8. Check redirects and removed URLs

1. Google states 301 and 308 are strong, 302 and 307 weak canonical signals, no ranking
   signals are lost, and long-lived temporary redirects become permanent. Crawlers follow
   10 hops, but single server-side hops beat JavaScript or meta refresh (IDX-030,
   LNK-019). Fix chains to one hop (LNK-089). Point internal links at final 200 URLs
   without tracking parameters (ARC-032).
2. Google states removed URLs return 404 or 410, leave the sitemap, stay crawlable and
   are not redirected home (IDX-032, UPD-009). Redirect only to a true successor, since
   unrelated targets may count as soft 404 (ARC-033). Keep the 404 page helpful (IDX-032).
3. Google states 404 and 410 stop recrawling, soft 404s keep being crawled, 4xx except
   429 do not lower crawl rate and removed-page 404s do not hurt the site (IDX-023).
   Non-200 pages may not be rendered, so JavaScript cannot fix error pages (IDX-031).
4. Gone products: practitioners recommend a 301 to a successor, 200 with a back-soon note
   for temporary stock-outs, 404 or 410 when gone for good. URLs with backlinks,
   impressions or links get restored or redirected to the closest equivalent (IDX-033).
   Google advises merging near-duplicates by redirect, noindexing utility pages and
   returning 404 or 410 for pages with no job and no links (ARC-036).
5. Mass removal: practitioners report that recrawling matters more than the status code
   (a removal sitemap with fresh lastmod, an HTML list, inspection requests) (IDX-034).
   Google states the removal tool only hides URLs for about six months (IDX-035). For URL
   tests Google allows `rel="canonical"` on variants, 302 redirects and an end date
   (MEA-028).

### 9. Check sitemaps and indexing requests

1. Practitioners recommend only canonical, indexable 200 URLs, because sitemaps full of
   redirects and noindex are trusted less (IDX-044). Google states `lastmod` is used when
   consistently accurate (IDX-045), one file holds 50,000 URLs or 50 MB and nested index
   files are unsupported (IDX-046, UPD-009). A sitemap helps discovery, not indexing
   (IDX-047).
2. Use URL Inspection for single urgent URLs (IDX-048). Practitioners, an
   indexing-service founder among them, keep third-party indexers for pages without
   Search Console access (IDX-050). Google does not use IndexNow, practitioners
   use it for Bing, which feeds several AI assistants (IDX-049).
3. Google states the Indexing API is only for JobPosting and BroadcastEvent pages, with
   spam detection on every submission and access loss on abuse (IDX-048, UPD-053). Its
   quota page lists limits and the request process (UPD-014). Large user-generated
   content sites can check the UGC Fresh Data Program, with no ranking benefit (UPD-015).

### 10. Check rendering, mobile parity and file size

1. Compare raw and rendered HTML per JavaScript template. Practitioners find H1s that
   vanish and category pages whose raw HTML links fewer products than claimed. Links,
   headings, prices and reviews missing from raw HTML are invisible to non-rendering
   crawlers, most AI crawlers included (PRF-031). Google states rendering can lag
   crawling, so critical content, links, titles and canonicals belong in server HTML
   (IDX-051). Links in initial HTML are found faster (ARC-003, C).
2. Google states it follows only `<a href>` links and does not click or hover (ARC-001).
   Search the DOM of a reloaded template for a target path before interacting, and flag
   menus, country switchers or filters whose links appear only on interaction (ARC-002).
3. Google states content needing a click or scroll the renderer does not trigger may not
   be indexed (IDX-052, PRF-016). The renderer is stateless, never accepts consent and
   never clicks (PRF-017). Practitioner tests (D) lost content shown 4 to 5 seconds after
   load (PRF-018). See the render wait dispute (PRF-039). Verify with the crawled page of
   an indexed URL, not only the live test (PRF-018).
4. Collapsed text: search a quoted sentence from the block on two indexed URLs. If it is
   missing, check the raw HTML (PRF-040).
5. Google states it indexes the mobile version and crawls all sites with the mobile
   crawler since 2024-07-05 (PRF-014). Mobile must hold the same content, structured
   data, titles, meta robots and links (PRF-015).
6. Google states Googlebot for Search reads the first 2 MB of HTML including headers and
   64 MB of PDFs, 15 MB being only the default for other crawlers. Content beyond is not
   indexed (IDX-024, IDX-077, UPD-035). Flag HTML over about 1.5 MB uncompressed, move
   base64 images and inline JSON out, keep content and links early (PRF-021).
7. Google indexes the `img` fallback src in `picture` (PRF-019). One test (D) saw
   placeholder or `data-src`-only images hidden from image indexing. Flag them in raw and
   rendered HTML and confirm with image data (PRF-020). Google states it indexes video
   only on a watch page. Check the video indexing report (PRF-035).
8. After every release, practitioners run a rendered crawl with screenshots, console
   errors and head validation. A broken script once blanked 900 pages for Googlebot
   (PRF-032). Around a CMS migration, compare rendered word counts and search a unique
   seven or eight word phrase in quotes (PRF-033). See what Google stored in URL
   Inspection, never in third-party cache viewers (UPD-052).

### 11. Check internal links and architecture

1. Google states every page to be indexed needs a crawlable link from an indexed page,
   and a sitemap does not replace it (ARC-004). One test (D) lifted indexing from about
   18% to 78% with one link (IDX-007).
2. Find orphans by comparing sitemap and Search Console pages with the link graph
   (ARC-025). Orphans are crawled less (ARC-023, C). Flag orphans outside navigation and
   sitemap that promote other businesses for the owner's review. One case (D) saw such
   pages cited by AI assistants (SPM-072).
3. Google's staff say long-noindexed pages drop and their links may stop counting, and
   robots-blocked pages barely help discovery (ARC-005). Never noindex or block hubs,
   categories, tags or pagination that are the only path to their items (ARC-006). Add
   entry points where linear pagination buries items twenty clicks deep (ARC-008).
4. Practitioners recommend money pages and hubs within three or four clicks, a hub per
   main topic and supporting pages linking up (BOT-043). Flag pages deeper than three
   clicks or under about five unique inlinks. One agency calls a fixed limit folklore,
   so these are flags, not targets (ARC-013).
5. Google states a clear hierarchy and breadcrumbs help users and crawlers (ARC-012,
   ARC-019). Report template link counts per page type and category inlinks. No cap is
   documented (ARC-018). Google prefers hyphens to underscores in new URLs (UPD-013).

### 12. Check page experience and template signals

1. Read field data. Google states Core Web Vitals use the 75th percentile per device and
   pass only if all three are good (PRF-002). Low-traffic pages have no field data, and
   lab tools only help debugging (PRF-006). HTTPS is a baseline with no ranking promise
   (PRF-011). Practitioners give each third-party script an owner and KPI and load it only
   where needed, never synchronously in the head (PRF-026).
2. One H1, no styling headings in navigation or footer, semantic landmarks (PRF-034, C).
   Practitioners rank many pages without a meta description, so treat a missing one as a
   snippet issue, not a cause of non-indexing (TTL-024). One practitioner (D)
   saw clutter above the H1 push the answer off the first screen. Check one page per
   template (TTL-055).
3. Keep alt text short. Practitioners report stuffed alt text as a recovery blocker
   (TTL-060), and Google lists stuffing under its spam policies (SPM-059).

### 13. Check structured data, feeds and entity links

1. Google states required-property errors make markup ineligible, warnings do not.
   Validate with the Rich Results Test and watch the reports (SDE-004). Unsupported
   markup does not hurt. Remove it only when wrong or costly (SDE-029).
2. Google renders JavaScript-injected markup (SDE-005). Practitioners (D) report many
   other crawlers miss it and suggest server-rendered markup with every fact visible.
   Treat that as a hypothesis to test on the site, not a finding (SDE-010).
3. Validators check syntax, not truth. Compare marked-up pages with the rendered page
   (SDE-011). Check product and merchant reports monthly and after releases (SDE-012).
4. Shops: Google states it checks landing page price and stock against Merchant Center,
   and lasting mismatches can suspend the account. Compare feed, page and markup before
   sales (INT-064). Practitioners find feeds missing part of the range (SDE-019). Check
   entity home links to profiles and back, `sameAs` only for agreeing profiles (SDE-038).

### 14. International, security and conversion

1. Practitioners report most hreflang errors come from alternates that redirect, 404, are
   noindexed or canonicalised elsewhere, and from missing return links. Fix in that
   order, first where impressions land on the wrong country version (LOC-070).
2. Sweep indexed subdomains for hacks and casino redirects, pages and outbound links the
   owner did not create, removal notices, Manual actions and Security issues (PRF-036).
3. Recognise black patterns, never build them: responses varying by user agent, hidden
   `.md` endpoints for AI crawlers, bot-only text (SPM-027, SPM-026), zero-contrast or
   prompt-like hidden text (SPM-028, SPM-059), and back-button hijacking, a Google spam
   policy since 2026-04-13 (SPM-035, UPD-029). Google calls a robots-blocked script that
   hides content from every client hacky, not cloaking. Prefer `data-nosnippet` (SPM-014).
4. Practitioners recommend testing forms, phone links, thank-you page and confirmation
   mail, and listing top landing pages without a call to action (BOT-019, BOT-045).

### 15. Group, rank and hand over

1. Drop warnings that block nothing on pages with demand. Google states text-to-code
   ratio is unused and valid HTML gives no boost (BOT-008), and best practices are no
   ranking lever without site data that they are the limit (BOT-002).
2. Group findings by template with expected impact per group (BOT-011, PRF-025).
   Technical causes that keep key pages out come first, content work only on indexable
   pages (BOT-012, BOT-025).
3. Deliver the top five to ten issues by business value, skip what will never change,
   track what shipped (BOT-036). Verify index status first, then impressions, over two
   to eight weeks (MEA-011), never by clicks alone or after days (IDX-064).

## Decision rules

- **"Discovered" or "Crawled, currently not indexed": load or quality?** Google's help
  text says overload (IDX-001), its staff say low-value patterns and site quality
  (IDX-002). No settled single cause, and load is rare on small and medium sites. Action:
  baseline per template, Crawl Stats first, then links from indexed pages with clicks to
  20 URLs with 20 as control, improve or merge if links fail. Window 4 to 6 weeks
  (IDX-078).
- **robots.txt or canonical for facets?** Google's facet guide recommends robots.txt or
  fragments (ARC-039), its canonical guide warns against robots.txt for duplicates. Both
  hold for different cases: robots.txt for demand-free spaces, canonical or redirect for
  duplicates with links or demand, as in practitioners' filter canonicals (CAN-015). Links shown only to Googlebot
  differ from users' and are cloaking, black. Check parameter share in Crawl Stats after
  2 to 4 weeks (IDX-082, ARC-040).
- **404 or 410?** Practitioners claim 410 is faster, without reproducible evidence.
  Google states all 4xx except 429 are equal, and a log test agreed. Use 410 where it
  costs nothing, never promise speed, check after 3 to 4 weeks (IDX-080). Home redirects
  or empty 200 pages for dead URLs, which some practitioners use, lose to Google's soft
  404 guidance (ARC-062, IDX-083).
- **Do redirect hops lose link value?** A podcast panel claims 15 to 30% per hop without
  a test. Google states 30x lose no PageRank. Fix chains for crawling, never sell it as
  recovered equity (LNK-089, LNK-019).
- **Crawl budget per hostname or domain?** One agency host says domain, without data.
  Google defines one hostname. Measure main-host crawling, expect no gain (IDX-076).
- **Settled by current Google documents:** older remarks of a 15 MB limit lose to 2 MB
  for Search HTML (IDX-077). Claims that a 500 robots.txt deindexes or a 404 stops
  crawling lose to the 2026-12-02 specification (IDX-081). A render pause during core
  updates has no evidence, only new-page indexing lag (IDX-079).
- **How long does the renderer wait?** No settled truth. Practitioners observe a few
  seconds, Google calls the renderer patient. Put a unique token in a delayed element on
  one URL, check it after indexing with URL Inspection and a quoted search. Until then,
  keep critical content in the initial HTML (PRF-039).
- **Collapsed text fully indexed and weighted?** Google's staff say yes. Split tests on
  weight went both ways by page type. Keep the main answer visible, test collapsing
  secondary blocks on a page group with a control over 4 weeks (PRF-040).
- **Tier D items** (IDX-007, IDX-066, IDX-072, PRF-018, PRF-020, SDE-010, TTL-055,
  SPM-072, CON-010, IDX-067, UPD-071) are hypotheses to test, never a reason to act alone.

### Grey tactics (only with human approval)

- **Indexing API for other page types.** Used by sites that cannot get pages crawled.
  Practitioners report short-lived, volatile effects. Google states it covers only job
  and livestream pages, runs spam detection on every submission since 2024-09 and can
  revoke access. Other enforcement is not documented. Never on money pages. Safer: links from
  indexed pages, accurate sitemaps, URL Inspection (IDX-073, IDX-087, SPM-013).

## Output

1. **Scope and blockers.** Platform, size class, templates, data used, checks "not run".
   Then silent killers, outages and indexing faults on pages with demand, with data.
2. **Top five to ten fixes**, ranked by business value per effort (BOT-036). Each
   carries topic, rule IDs and tier in the matching wording ("Google states",
   "practitioners recommend", "one test suggests"), the data seen (template, URL count,
   sample URLs with status, canonical and last crawl, clicks and impressions, IDX-062),
   the fix per template with acceptance criteria, and the verification metric and window
   (MEA-011, IDX-064, or the window a dispute names).
3. **Hygiene bundle.** Non-blocking findings per area with summed impressions (BOT-008).
4. **Client decisions.** AI controls with the traffic at stake (AIS-015), grey tactics
   with risk notes, removal candidates with the reason each has no job (IDX-063).
5. **Open tests.** Each D-tier hypothesis worth testing, with setup and window.

## Rules this skill applies

- AIS: AIS-001, AIS-007, AIS-008, AIS-009, AIS-011, AIS-012, AIS-013, AIS-014, AIS-015, AIS-052, AIS-054
- ARC: ARC-001, ARC-002, ARC-003, ARC-004, ARC-005, ARC-006, ARC-007, ARC-008, ARC-012, ARC-013, ARC-018, ARC-019, ARC-023, ARC-025, ARC-032, ARC-033, ARC-034, ARC-036, ARC-038, ARC-039, ARC-040, ARC-041, ARC-042, ARC-043, ARC-044, ARC-045, ARC-062
- BOT: BOT-002, BOT-006, BOT-007, BOT-008, BOT-009, BOT-010, BOT-011, BOT-012, BOT-019, BOT-025, BOT-035, BOT-036, BOT-043, BOT-045
- CAN: CAN-015, CAN-026, CAN-028, CAN-030, CAN-033, CAN-039
- CON: CON-010, CON-035, CON-055
- IDX: IDX-001, IDX-002, IDX-003, IDX-004, IDX-005, IDX-006, IDX-007, IDX-008, IDX-009, IDX-010, IDX-011, IDX-012, IDX-013, IDX-014, IDX-015, IDX-016, IDX-017, IDX-018, IDX-019, IDX-020, IDX-021, IDX-022, IDX-023, IDX-024, IDX-025, IDX-026, IDX-027, IDX-028, IDX-029, IDX-030, IDX-031, IDX-032, IDX-033, IDX-034, IDX-035, IDX-036, IDX-037, IDX-038, IDX-039, IDX-040, IDX-041, IDX-042, IDX-043, IDX-044, IDX-045, IDX-046, IDX-047, IDX-048, IDX-049, IDX-050, IDX-051, IDX-052, IDX-053, IDX-062, IDX-063, IDX-064, IDX-065, IDX-066, IDX-067, IDX-072, IDX-073, IDX-076, IDX-077, IDX-078, IDX-079, IDX-080, IDX-081, IDX-082, IDX-083, IDX-087
- INT: INT-029, INT-064
- LNK: LNK-019, LNK-089
- LOC: LOC-063, LOC-070
- MEA: MEA-011, MEA-028, MEA-078
- MED: MED-006, MED-007, MED-008, MED-009, MED-010, MED-011, MED-012, MED-013, MED-014, MED-015, MED-016, MED-020, MED-021, MED-024, MED-027, MED-032, MED-035, MED-039, MED-040, MED-041, MED-042, MED-043, MED-044, MED-049, MED-050, MED-051, MED-055, MED-085, MED-092
- OPP: OPP-045
- PRF: PRF-002, PRF-006, PRF-011, PRF-014, PRF-015, PRF-016, PRF-017, PRF-018, PRF-019, PRF-020, PRF-021, PRF-025, PRF-026, PRF-030, PRF-031, PRF-032, PRF-033, PRF-034, PRF-035, PRF-036, PRF-039, PRF-040
- SDE: SDE-004, SDE-005, SDE-010, SDE-011, SDE-012, SDE-019, SDE-029, SDE-038
- SPM: SPM-013, SPM-014, SPM-026, SPM-027, SPM-028, SPM-035, SPM-059, SPM-070, SPM-071, SPM-072
- TTL: TTL-010, TTL-024, TTL-055, TTL-060
- UPD: UPD-008, UPD-009, UPD-012, UPD-013, UPD-014, UPD-015, UPD-016, UPD-022, UPD-029, UPD-033, UPD-035, UPD-052, UPD-053, UPD-059, UPD-071

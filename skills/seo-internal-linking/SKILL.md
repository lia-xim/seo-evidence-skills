---
name: seo-internal-linking
description: Plans and audits internal links, hubs, navigation, breadcrumbs, pagination, anchors and site architecture with evidence-graded rules. Finds orphan and deep pages, links search engines cannot follow, authority stuck on the home page, money pages without contextual links, template link bloat and links to redirects or non-canonical URLs, then picks link sources and anchors and sets a measurement plan. Use for "internal linking audit", "which pages should link to this page", "build a topic hub", "orphan pages", "click depth", "fix our navigation", "anchor text for internal links", "subdomain or subfolder for the blog", "our new pages are not getting indexed" or "push this page with internal links".
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Plan internal links and site architecture

Internal links tell people and crawlers which pages exist, how they relate and which ones
matter. The common mistake is to treat linking as a volume game: sitewide blocks of the
same money links, links from pages nobody visits, or menus that only appear after a click.
Practitioners find that a few crawlable, well-placed links from pages that already earn
clicks or backlinks do more.

## Knowledge

Read from the `seo-knowledge` skill: `internal-linking-and-architecture` before any link,
hub or navigation change, `bottleneck-and-foundations` to decide how much of a plan goes
to links and where authority sits, `indexing-and-crawling` when pages are not crawled or
indexed, `cannibalization` when two of the site's URLs compete for one query,
`image-and-video-search` when new articles need early Discover engagement,
`links-and-authority` to see where external links land, `content-quality` before you
remove, merge or move a page, `search-intent-and-keyword-strategy` before you plan a hub,
and `measurement-and-experiments` before you set the verification window.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- A crawl of the site, raw and rendered: link graph, click depth, unique inlinks per URL,
  anchors, link position, status codes and canonicals of link targets, and template link
  counts per page type.
- XML sitemaps and the list of pages in Search Console with impressions.
- Search Console performance data by page and query.
- URL Inspection for key URLs, including last crawl date.
- Backlink data with target URLs and referring domains.
- Analytics with clicks on internal links and calls to action where available.
- Rank tracking for the target pages and a control group when you run a test.
- Full-page screenshots of the home page and main templates at 390 and 1280 pixels wide.
- The site's change log.

When data is missing, say which data and what it blocks. Without a crawl you cannot find
orphans or click depth. Without backlink data you cannot tell where authority lands
(BOT-042). Without page clicks you cannot pick strong link sources (ARC-049).

## Method

### 1. Make sure links can be followed

1. Google states it follows links in `<a>` elements with an `href` attribute. Links built
   only from click handlers, buttons or elements without `href` may not be found, and
   Googlebot does not click or hover (ARC-001).
2. Reload each main template and search the DOM for a target path before interacting.
   Practitioners report that script menus, country switchers built as forms and flyouts
   that insert links on click or hover can hide whole sections. Flag every missing menu or
   filter link (ARC-002).
3. Prefer links in the initial HTML. Practitioners observe that rendered links count once
   Google renders the page, but links in the initial HTML are found faster and more
   reliably (ARC-003).
4. Check pagination. Google states paginated pages need their own crawlable URL, a
   self-referencing canonical and real `href` links, also behind "load more".
   Canonicalising page 2 onwards to page 1 hides the items listed there (ARC-007). Add
   category, date or topic entry points where linear pagination pushes old items twenty or
   more clicks deep (ARC-008).
5. Check noindex and robots rules on linking pages. Google's staff say a page kept on
   noindex for a long time drops out and its links may stop counting, and that links on
   pages blocked by robots.txt barely help discovery (ARC-005). Never noindex or block
   categories, hubs, tag pages or pagination that are the only path to their items.
   Noindex only leaf pages with no linking job (ARC-006).

### 2. Map the structure

1. Google asks for a clear hierarchy, with navigation and breadcrumbs that reflect it
   (ARC-012, ARC-019).
2. Read click depth, orphans and hub coverage from the crawl. Practitioners keep money
   pages and hubs within three or four clicks of the home page (BOT-043, ARC-013). Flag
   indexable pages deeper than three clicks and pages with fewer than about five unique
   internal inlinks as audit flags, never as hard targets (ARC-013).
3. Give each main topic a hub that lists and explains its child pages. Each child links
   back to the hub and supporting pages link up to the money page they serve (BOT-043,
   ARC-014). A hub earns its place by helping users choose, not by adding URLs (ARC-014,
   INT-030).
4. Keep content types (products, blog, glossary, programmatic sets, third-party content)
   in separate folders. Practitioners observe update losses staying inside one folder,
   and clean folders make segmentation and removal easy (ARC-021, CON-060). Verify with
   clicks by folder in Search Console performance data (CON-060).
5. For new builds, keep a blog, guide hub or tool section in a folder of the main domain
   (ARC-020, ARC-059).
6. Never restructure existing URLs to make them flatter. Keep the hierarchy in menus and
   breadcrumbs (ARC-022).
7. Change the visible breadcrumb and its BreadcrumbList markup in the same release, and
   test breadcrumb removals on commercial templates against control pages. A split test
   that removed the self-linking last breadcrumb item lost about 5.5 % organic traffic
   (ARC-057).

### 3. Find orphans and pages Google stops crawling

1. Compare the sitemap and Search Console pages with the crawled link graph to find
   orphans (ARC-025). Practitioners observe that an orphan known only from a sitemap or
   external links gets crawled less and is weighted as unimportant (ARC-023).
2. Google states every page you want indexed needs at least one crawlable link from
   another indexed page. A sitemap does not replace links (ARC-004). Give each such page
   that link before anything else is tried. One practitioner test saw indexing rise from
   about 18 % to about 78 % after a single link from an indexed page, which is a single
   case (IDX-007).
3. Decide each orphan: link it from its parent and related pages if it has a job, merge it
   into a better page if it duplicates one, remove it if it has no job (ARC-024).
4. Pull last crawl dates for key URLs with URL Inspection. A vendor study and two
   practitioners saw URLs not crawled for about 130 days almost always unindexed, which is
   a correlation Google does not state. Flag important URLs near 100 days without a crawl
   and strengthen their internal links (IDX-006).

### 4. Find where authority lands

1. Check with backlink data which pages hold the external links. Press and partner links
   often point to the home page alone (BOT-042, LNK-064).
2. Give the home page plain, crawlable links into the money pages and the main hubs
   (BOT-042, BOT-041). Judge the rendered home page as a first-time visitor in
   screenshots at 390 and 1280 pixels: the first screen says what the offer is, for whom
   and where to go next (BOT-041).
3. Give journalists hub, data or subfolder landing pages to link to, and link from the
   home page into those hubs (LNK-064).
4. Link launches and priority pages from the home page or a main hub for their first
   weeks. Google's staff say the home page is almost always the most important page and a
   link from it gets a new page crawled sooner (ARC-015). Practitioners observe that pages
   linked from strong pages are discovered and refreshed sooner and tend to rank better
   (ARC-016).
5. Point link building at hubs when many child pages need support. Practitioners report
   that hubs linking to all their children spread authority through large sites (ARC-050).
   Build external links to category pages rather than product URLs, which disappear
   (ARC-028).

### 5. Choose link sources for a priority page

1. Pick sources among pages with real organic clicks and place the link in the main
   content where readers want the next step (ARC-049). Good sources are informational
   assets, high-traffic informational pages and pages that just earned external links
   (ARC-028, BOT-028).
2. Quick source list for one target query: the site's pages that already get impressions
   for that query in Search Console performance data, or pages that appear when you search
   the domain with the quoted term. Link the most relevant sentence on each to the one page
   that best answers the query (ARC-049).
3. Supporting articles link to the most relevant product, service or category page where
   a reader would want it (ARC-026). Commercial pages may link back to guides, case
   studies or comparisons that help the buyer decide (ARC-027).
4. Count the internal links each money page gets from indexed pages with clicks, whether
   they sit in the main content with descriptive anchors and whether navigation reaches
   them. Google states it uses links and their anchor text to understand pages (BOT-044).
5. When the site lacks authority for a competitive term, build closely related, easier
   pages first from queries an existing page already gets impressions for, let them rank,
   then link them to the target (ARC-051, BOT-028).
6. On category pages, link sub-categories from the body copy and visible editorial blocks
   rather than relying on filters. This rests on a three-site comparison, so test it
   (ARC-054).

### 6. Write anchors and place links

1. Google states it uses anchor text to understand the target. Use descriptive, concise
   anchors that tell users what they get. Avoid "click here" and keyword-stuffed anchors
   (ARC-009, ARC-010).
2. Google states the text around a link adds context. Place links inside a relevant
   sentence rather than in a generic block (ARC-011).
3. Add links where a reader of the source page would want them, and record each added link
   in the task (ARC-046).
4. Before adding sitewide template links whose anchors name regulated products, check
   what every page then appears to sell. In one case such links made every page look like
   it sold those products (ARC-056, a single case).

### 7. Control template and sitewide links

1. Report template link counts per page type and the unique inlinks of each category, and
   lift under-linked categories that carry demand. No cap is documented, but practitioners
   observe that very many template links flatten priority (ARC-018).
2. Do not add the same block of money-page links to every page. Practitioners report that
   sitewide identical blocks add little and dilute contextual links (ARC-029).
3. Prefer a few relevant contextual links over many automated ones. There is no
   documented ideal number of links per page (ARC-030).
4. Never remove navigation or many links in one change without a measurement plan. Check
   first that each removed link had no job (ARC-048).
5. Keep outgoing links on bottom-of-funnel landing pages few, so the call to action keeps
   the clicks. This is one practitioner's practice. Compare conversion rate and call to
   action clicks before and after in analytics (ARC-058).

### 8. Use links to settle cannibalization

1. Check internal links and titles first. Practitioners often find the site pointing the
   main anchor of a topic at the weaker page (CAN-012).
2. When both pages have a job, sharpen each page's intent, title and main heading, cut the
   overlap from one and point internal anchors for the query at the chosen page (CAN-029).
3. In shops, keep the head term on the category and point the head-term anchor from
   product and home pages at the category. Never use a category's head term alone as a
   product H1 (CAN-014).
4. One practitioner's fix order for a split query: an exact anchor from the unwanted page
   to the wanted one first, then strengthen the wanted page, then reduce the term on the
   other, merge last. Treat it as a hypothesis (CAN-023).

### 9. Keep link targets clean

1. Google states internal links should point to the canonical URL, not to parameter,
   tracking or non-canonical variants (ARC-034, CAN-033). Leave only canonical URLs in
   the sitemap (CAN-033).
2. When a URL changes, redirect the old URL with a 301 or 308 to the closest equivalent
   and update internal links to the final URL. Google says redirects lose no PageRank, so
   the fix is about crawl efficiency and clean signals (ARC-031).
3. Before you delete, redirect or merge a page, check its referring domains and the
   internal links it passes (CON-040). After pruning, point every internal link to a
   removed URL at the closest equivalent or remove it, never at the home page as a
   catch-all (ARC-037).
4. Every new page ships with at least two relevant internal links to it and is listed in
   the sitemap (ARC-047).

### 10. Measure

1. Set a baseline for the target pages before the change: clicks, positions and index
   status, the window, and the same window a year earlier when seasonality matters
   (MEA-001).
2. Change one link source at a time on a priority page, record it, and compare positions
   and clicks after 2 to 4 weeks (ARC-017). Judge internal link changes overall over four
   to eight weeks (MEA-010).
3. Verify with page clicks in Search Console performance data and the internal link graph
   in the crawl (ARC-049).

## Decision rules

- **One consistent anchor or varied anchors.** No settled truth. Google asks for
  descriptive, concise anchors and speaks about clarity, not variation. Practice leans
  slightly towards consistent descriptive anchors. Never switch a whole site. Test one
  consistent descriptive anchor on a page group against a control group in rank tracking
  over 4 to 6 weeks (ARC-061, ARC-009, ARC-010).
- **Home page links to a few money pages only.** No settled truth. A local coach links
  the home page only to three or four money pages, and a consultant wants internal link
  counts to mirror business priority, both as opinion and single-site experience. Google's staff say home page
  links get new pages crawled sooner. Both sides agree fewer, deliberate home page links
  lift the linked pages, and the risk is starving new or deep pages. Reduce home page
  links to priority pages for one section, keep hub links for the rest, and compare
  clicks of the priority pages and indexing of new pages over 4 to 6 weeks (ARC-060,
  ARC-015).
- **Subdomain or subfolder.** No settled truth. Googlers say Search handles both equally,
  though one reportedly said subdomains are sometimes treated as part of the main site and
  sometimes not.
  Practitioners report gains from consolidating into folders, without controlled tests
  and always alongside link and content changes. Default to a folder for new sections and
  never move an existing subdomain only for this. A planned move is a site move with a
  baseline for both hosts, single-hop 301s, Change of Address per host and checks at 1, 3
  and 6 months (ARC-059, ARC-020).
- **How many links per page.** Practitioners recommend a few relevant contextual links
  and no sitewide identical blocks (ARC-030, ARC-029). An unpublished test and an
  uncontrolled site owner's report saw no harm from many body links and more value for
  the link placed first among a page's internal links. Treat that as a hypothesis: place
  key links first where readers want them, choose targets by topic and measure a few URLs
  before adding links at scale (ARC-055).
- **Links from commercial pages.** Commercial pages may link to supporting evidence
  (ARC-027). On bottom-of-funnel landing pages keep only links that help the buyer decide
  (ARC-058, a hypothesis to test with conversion data).
- **Click depth and inlink thresholds.** Three or four clicks and about five unique
  inlinks are practitioner audit flags. One agency calls a fixed five-click limit
  folklore. Never treat them as hard targets (ARC-013).
- **Links users click.** Several practitioners report that links users actually click
  carry more weight. Google has not confirmed it, and an expired patent only describes a
  method. Never present click weighting as fact (ARC-049).
- **Internal versus external link value.** One tester's ratio of three internal links to
  one external link of the same strength has no published data. Use it only as a
  heuristic (ARC-052).
- **Link rotation.** Moving a link from page to page once each target ranks is untested in
  controlled form. Try it on a few pages with a measurement plan only (ARC-053).
- **Single-case lever reports.** Removing or adding links on strong pages and trimming
  menus moved rankings and traffic in single-client tests without controls. Treat them as
  hypotheses for a one-change test (ARC-017).

### Risk patterns to recognise, never to use

- Links visible to crawlers but hidden from users fall under Google's hidden links policy
  (black). Report them when found, never add them (ARC-056).
- Raising internal link clicks artificially (see `spam-and-risk`). Never attempt it
  (ARC-049).

## Output

1. **Crawlability findings.** Links search engines cannot follow, by template, with
   example URLs.
2. **Structure findings.** Click depth by page group, orphans with their decision, hubs
   missing or incomplete, pages near 100 days without a crawl.
3. **Authority map.** Pages that hold external links and whether they link on to money
   pages and hubs.
4. **Link plan.** One row per link: source URL, target URL, anchor, position in the
   content, and why a reader would want it.
5. **Template and hygiene fixes.** Template link counts per page type, links to
   redirects, 404s or non-canonical URLs, with counts and examples.
6. **Recommendations.** Each carries:
   - what changes, where, and for which URLs
   - topic, rule ID and tier, in tier wording ("Google states", "practitioners
     recommend", "hypothesis to test")
   - the data seen (crawl, Search Console, backlinks, analytics) with dates
   - the baseline, the verification window (2 to 4 weeks per link source, four to eight
     weeks for internal link changes, 4 to 6 weeks for anchor and home page tests) and the
     measure (positions, clicks, index status)
7. **Missing data** and the decisions it blocks.

## Rules this skill applies

- ARC: ARC-001, ARC-002, ARC-003, ARC-004, ARC-005, ARC-006, ARC-007, ARC-008, ARC-009, ARC-010, ARC-011, ARC-012, ARC-013, ARC-014, ARC-015, ARC-016, ARC-017, ARC-018, ARC-019, ARC-020, ARC-021, ARC-022, ARC-023, ARC-024, ARC-025, ARC-026, ARC-027, ARC-028, ARC-029, ARC-030, ARC-031, ARC-034, ARC-037, ARC-046, ARC-047, ARC-048, ARC-049, ARC-050, ARC-051, ARC-052, ARC-053, ARC-054, ARC-055, ARC-056, ARC-057, ARC-058, ARC-059, ARC-060, ARC-061
- BOT: BOT-028, BOT-041, BOT-042, BOT-043, BOT-044
- CAN: CAN-012, CAN-014, CAN-023, CAN-029, CAN-033
- CON: CON-040, CON-060
- IDX: IDX-006, IDX-007
- INT: INT-030
- LNK: LNK-064
- MEA: MEA-001, MEA-010
- MED: MED-081

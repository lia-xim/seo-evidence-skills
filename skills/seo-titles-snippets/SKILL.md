---
name: seo-titles-snippets
description: Finds pages whose Google click-through rate lags their position, and writes and tests titles, meta descriptions and snippet controls with evidence-graded rules. Covers when a CTR gap is a snippet problem and when it is a ranking or SERP feature problem, how Google builds and rewrites title links, title length and keyword placement, prices, years and freshness wording, capitals and emojis, meta descriptions, nosnippet and max-snippet, the result image and site name, and how to measure a change against control pages. Use for "write SEO titles", "optimise title tags", "meta descriptions", "low CTR", "Google rewrites my title", "should the year be in the title", "title too long", "nosnippet", "snippet test" or "does CTR affect rankings".
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Titles and snippets

A title or snippet rewrite is cheap and measurable, but it only pays on pages that already
rank well and earn fewer clicks than their position should bring. The usual mistake is to
rewrite titles to fix a ranking problem, or to judge a rewrite after a few days at a
different position.

## Knowledge

Read from the `seo-knowledge` skill: `titles-and-snippets` before any title, description
or snippet control change, `opportunity-sizing` for CTR by position and the gap size,
`measurement-and-experiments` before you set a baseline or judge a test,
`content-quality` for keyword placement, dates and AI drafts, `image-and-video-search`
for the preferred image, image previews, Discover headlines and YouTube titles,
thumbnails, descriptions and chapters, `cannibalization` when two
URLs show for the query, `local-and-international` for regional versions and Business
Profile pages, `bottleneck-and-foundations` to decide whether snippet work is the right
lever, and `spam-and-risk` before any grey tactic.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data, page by query, long enough to show at least four weeks
  of stable position (TTL-045): impressions, clicks, CTR, average position.
- The site's own CTR curve by position, built from that data.
- The live SERP for each page's main queries: competing titles, AI Overview, ads and other
  features above the organic results.
- A crawler export of titles, H1s, meta descriptions, robots meta and `data-nosnippet`
  use, and the titles Google actually shows for key URLs.
- Rank tracking for every query a page ranks for, not only the main one.
- URL Inspection for pages whose new title does not appear.
- The site's change log with the date of each title or template change.

When data is missing, say which data and what decision waits on it. Without a CTR curve
and a stable position there is no candidate list (TTL-045). Without a recorded old text
and change date there is no test (TTL-046).

## Method

### 1. Decide whether this is snippet work at all

1. Rising impressions with flat clicks and an average position beyond 20 is a ranking
   question. Click rates there are low in every published curve, so rewrites cannot close
   the gap (BOT-005, B).
2. Snippet candidates are pages in the top 10 with a CTR below the low end of their
   position bucket (BOT-015). A stable top 3 position with CTR clearly below the site's
   own curve is snippet work first, unless an AI Overview or a SERP feature explains the
   gap (OPP-052).
3. Rule out SERP causes before you blame the snippet. A new AI Overview, ads or features
   can cut CTR without any ranking loss (MEA-034). Search Console counts every link inside
   an AI Overview at the AI Overview's position, often 1, so a low CTR at "position 1" can
   be an AI Overview citation, not a weak snippet (OPP-029, B).
4. Check that the right URL ranks. Practitioners often find the site pointing the main
   anchor and title of a topic at the weaker page (CAN-012). When two pages overlap,
   sharpen each page's intent, title and main heading and point internal anchors at the
   chosen page (CAN-029).
5. Regional versions: Google states that it clusters near-identical same-language regional
   pages and can show the canonical's title and snippet, including another country's price
   or shipping details (LOC-068). When markets need their own snippets, practitioners make
   the pages genuinely different or supply prices through Merchant Center (LOC-069).

### 2. Pick and order the pages

1. Change titles only on pages with impressions, a stable top 10 position for at least four
   weeks and a CTR gap against the site's curve (TTL-045). Practitioners put on-page and
   snippet work on pages with impressions first (BOT-027).
2. Practitioners see the fastest lever in a stable top 5 page with CTR below the site's
   curve. A better title or snippet can raise CTR at the same position (TTL-027).
3. Do not rewrite titles of pages that already beat the site's curve (TTL-047).
4. Look for pages that already satisfy a buying query but do not name it in title or H1.
   Find them through queries with impressions but weak position per page in Search Console
   and align title and H1 with the query. Practitioners report this as a fast win on strong
   domains, with unverified revenue figures (TTL-052).
5. Order the work: title, H1 and headings first, then descriptions, FAQs or schema.
   Practitioners note that AI tools tend to rank FAQs and FAQ markup first because older
   SEO content repeated them (TTL-056). Never schedule description work as ranking work
   (TTL-048).
6. Prefer template changes on large sites. A template-level rewrite raised clicks about 11%
   over six weeks against a matched control group of the same page type, the best-tested
   snippet win practitioners cite. Change templates per page type (TTL-028).

### 3. Baseline before you change anything

1. Record per page the old title and description, the change date, and clicks, CTR,
   position and query count from Search Console (TTL-046).
2. Baseline every query the page ranks for in rank tracking. One local agency cut a
   275-character title to 41 characters, lost a top keyword and regained it after restoring
   the title (TTL-008, D). Treat shortening a long ranking title as a test.
3. For new pages without data, one practitioner uses a small paid search budget to get
   volume and headline CTR data for titles and H1s. It is not a ranking factor (IDX-070, D).

### 4. Read the SERP

1. Read the current top results before you write. If they promise a list, a price, a
   comparison or a tool, practitioners observe that a title promising something else loses
   clicks even at a good position (TTL-018).
2. For mixed intent, practitioners name the dominant need first and the second need after
   a separator (TTL-020).

### 5. Write the title

1. Know how Google builds the title link. Google states that the `<title>` element is the
   main source but that it may use the main heading, other prominent text, anchor text or
   Open Graph titles when the title is missing, boilerplate, repeated, stuffed or out of
   line with the page (TTL-001). Google said after its 2021 changes that it uses the title
   element about 87% of the time, and a study of about 81,000 titles before that adjustment
   found 61% rewritten. Expect a minority of rewrites, more for long, stuffed or mismatched
   titles (TTL-002, B).
2. Every indexable page needs a unique, descriptive title. Google states that identical or
   near-identical titles across a section are a typical trigger for rewrites and for
   duplicate selection (TTL-010).
3. Front-load. Google states there is no length limit and that the title link is cut to fit
   the device. It advises against long, verbose or keyword-list titles (TTL-006).
   Practitioners write the first 50 to 60 characters (about 600 pixels on desktop) for the
   click: main term, the qualifier the SERP rewards (best, price, template, year, near me)
   and the offer or format. Close variants of the same concept may follow, never a list of
   cities or unrelated services (TTL-007). See the long-title dispute in Decision rules
   (TTL-066).
4. Place the main term naturally in the title, the H1, the URL slug and the start of the
   first sentence. Practitioners rank these as the strongest placements (TTL-049), and they
   agree on presence and placement of the exact query and its natural variants even when
   they disagree on density (CON-014). Google's June 2026 article for CMOs says awkward,
   keyword-stuffed copy is not needed. The two positions differ on placement, not on
   stuffing: use the term once in each place where it reads naturally (TTL-049).
5. Use variants, not repetition. Practitioners work the extra words of close variants that
   have their own volume into the title, introduction or first H2 (TTL-050). Google states
   that its systems correct spelling and match synonyms. Do not add misspelled, plural or
   synonym variants. Add only qualifiers that change the meaning (TTL-051).
6. Do not stuff. Google states that keyword stuffing and repeated boilerplate in titles are
   against the spam policies and get rewritten (TTL-011). Practitioners who test long
   titles do not count close variants of one concept after the visible part as stuffing.
   Several cities, several services or a phone number in one title are grey and need
   human approval, see Grey tactics (TTL-012, TTL-064).
7. Keep the promise. Practitioners observe that a title that over-promises can win the
   click and lose the visit, seen as a quick return to the results (TTL-019).
8. Rewrites are feedback. Google states that the fix is to bring the title in line with the
   main heading and the page content, not to fight with a longer title, and also said in
   2024 that title and H1 do not need to match (TTL-003). Practitioners treat a rewrite as a
   sign that the visible part is long, stuffed, generic or off-topic, and see fewer
   rewrites when the H1 repeats the front of the title and the brand sits at the end. Keep
   both aligned on pages whose title must show as written: home, service and category
   pages (TTL-004).
9. Brand. The site name above the title link comes from WebSite structured data and other
   site signals, not from the title (TTL-005). Google states that WebSite markup with
   `name` and `alternateName` on the homepage is the main way to influence it (SDE-032). A
   brand suffix in every title is optional on that account. Google states that a brand
   name that collides with a common word is hard to find at first. Pair such a name with
   the category in titles and measure branded impressions over months (INT-058).
10. Local pages. On the page a Business Profile links to, practitioners put the primary
    category term and the city in the title, with the higher-value service first, never
    "Home" or only the brand (TTL-017).
11. Prices and stock. Google states that title changes take days to show, so prices that
    change often and stock levels do not belong in titles (TTL-015). Static prices in
    titles lost traffic in two split tests (about 15% on an ecommerce site, about 7% on a
    rental site), while the rental site gained about 10% once prices followed current
    rates. Use a price only from live data that stays accurate, and test it on a page group
    first (TTL-016, B).
12. What to drop. Split tests saw gains from removing generic words: about 24% from
    dropping "Compare" on retail product titles and about 11% from dropping "Find", "Book"
    and state names so prices were no longer cut off. The same retold meta-study reports
    about 27% less traffic after removing synonym keywords. Test what you remove, not
    length: drop generic action words, keep words that name the product, service or a
    searched variant, and test each removal against control pages (TTL-036).
13. Capitals and claims. Split tests saw about 8.5% more organic sessions from capitalising
    the first keyword set of ecommerce category titles and about 14% more mobile traffic
    from full uppercase titles on travel listings, with no significant desktop or overall
    effect (TTL-031, B). Title tests swing either way, so test on a matched page group
    against control pages before any rollout (TTL-031). Practitioners extend this to one capitalised superlative or trust
    claim. Use one at most, only when it is literally true and visible on the page. An
    unprovable claim, rating or award is invented data and black (TTL-032). See the
    capitals dispute in Decision rules (TTL-068).
14. Emojis. They lost or showed no effect in every test found (about 6% less organic
    traffic from a topical emoji in informational titles, about 5% less from number emojis
    in category descriptions). Keep them out unless a single-change test on the site's own
    pages shows a gain (TTL-033).
15. Markets differ. "Best deals" gained about 9% on a retailer's UK site and lost on its
    Spanish site. Test per market and per template (TTL-034).
16. AI drafts. Google calls it critical to review AI-generated titles and descriptions
    before publishing (CON-044). One analysis of about 11,000 LLM-written pages found
    roughly 60% without the target term in title or H1, so audit AI drafts for placement
    and make the first sentence say concretely what the reader gets (TTL-049).

### 6. Dates, years and seasonal pages

1. Google states that a byline or "updated" date must reflect a substantial change, and
   calls "updated for" titles on unchanged content clickbait (TTL-013, CON-030).
2. Practitioners update year-stamped listicles, tests and "best X" pages yearly because
   buyers and AI fan-out queries add the current year. Change the year only after a real
   check of every pick and price (CON-031). A year in the title follows the same logic
   (TTL-014).
3. Freshness wording on pages that really change often lifted traffic in split tests:
   about 5% from adding month and year on a listings site, about 11% from "Updated Daily"
   on a site that updates daily. Use it only when true and test it against the current form (TTL-035).
4. Recurring events: Google states they should use one recurring URL without the year in
   the path, created well before the event, linked from the homepage and kept live between
   events with useful content (TTL-037). Practitioners put the year in the title, not the
   slug, move last year's content to an archive URL, and fill the page between seasons,
   because an emptied seasonal category is often dropped as a soft 404. Verify with
   backlink data for the main URL (TTL-038).

### 7. Write the meta description

1. Google states that the meta description is not a ranking signal, that changing it
   changes how the snippet shows, and that Google uses it when it describes the page better
   than page text (TTL-021).
2. Google shows page text instead of the description for many queries. A 2020 tool-vendor
   study found it rewritten about 63% of the time. Write it for the main query anyway, but
   do not expect control (TTL-022, B).
3. Practitioners write descriptions first where the snippet can win a click: pages with
   impressions in the top 10 and transactional pages with few AI Overviews. State facts the
   SERP and the extracted text lack (offer, audience, scope, assortment, free returns,
   delivery time, price range) in about 150 to 160 characters. On large sites a template
   or prompt per page type is enough (TTL-023).
4. Practitioners rank many pages without a description and do not see a missing one as a
   cause of non-indexing. Treat it only as a snippet and CTR issue (TTL-024).
5. Heavy emoji and special characters in descriptions are often stripped or make Google
   drop the description (TTL-033).

### 8. Snippet controls, deep links and image

1. Google states that `nosnippet`, `max-snippet` and `data-nosnippet` limit what it may
   show from a page in Search, AI features included, and that `noindex` removes the page
   entirely (AIS-007, TTL-025). Use them only for a legal or business reason because they
   lower snippet quality (TTL-025).
2. To keep part of a page out of snippets, use `data-nosnippet`. Google's search team
   called blocking a script with robots.txt for this hacky and advises against blocking
   resources needed for rendering. It is not cloaking, because every client gets the same
   response (SPM-014).
3. Google states that it can add "read more" deep links that jump to a section. Clear
   section headings and stable anchors help, and no markup exists for it (TTL-026).
4. Google picks the result image automatically but accepts og:image or
   `primaryImageOfPage` as a preferred image. Choose a relevant, representative,
   high-resolution image without text, generic logo or extreme aspect ratio, and check
   which image Google shows for key URLs (TTL-058).

### 9. Ship and measure

1. Change one element per page at a time and record the old text in the task (TTL-046).
2. Log the change date and start the CTR window when Google shows the new text, not on the
   publish date (MEA-007). An attendee recap of a Google talk lists typical visibility
   within one to two days and several weeks to months at the slowest, second hand only.
   Look for a cause (a rewrite, a missing recrawl) only when the new text has not appeared
   after several weeks (TTL-061, D).
3. Measure CTR at a comparable position for at least four weeks after the new text shows
   (MEA-007, TTL-046).
4. For a ranking question, measure in two steps on a page group with a control: CTR at
   stable position over four weeks after the new title shows, then position over the
   following four to eight weeks. Report position effects as tier C even when observed
   (MEA-085).
5. If Google rewrites the new title, fix the cause from step 5.8 instead of forcing the
   old wording back (TTL-003, TTL-004).

## Decision rules

- **Snippet or ranking problem.** Position beyond 20 with rising impressions: ranking
  (BOT-005). Stable top 10 with a CTR gap and no SERP feature to explain it: snippet
  (BOT-015, OPP-052, MEA-034).
- **Do clicks and CTR feed Google ranking?** Google states that it uses aggregated,
  anonymised interaction data to assess relevance, judges launches partly on behaviour in
  results, and defines a quality click as one where the user does not quickly return
  (MEA-040). Sworn testimony in US v. Google (October 2023) says NavBoost uses about 13
  months of click data, and the authentic 2024 leak lists good, bad and last longest click
  attributes, so aggregated click behaviour is an established input with unknown weights
  (MEA-041, B). Still unproven: that one page's CTR or dwell time moves its own ranking
  directly, how fast and at what weight. Practitioners who call CTR a proven factor
  overstate it, as earlier Google denials understated it (MEA-042, TTL-029). Verdict (B):
  the click side is stronger on the existence of click-based systems, Google is right that
  a single page's raw CTR is not shown to be a direct lever. Action: do title and snippet
  work for its own value, never promise a ranking gain from CTR, and use the two-step
  measurement in section 9 (MEA-085).
- **Never manipulate clicks.** Google states that automated or paid clicks are
  machine-generated traffic under the spam policies (TTL-030). It is black (MEA-042).
- **Do long, keyword-rich titles help?** One side: a local agency, a local ranking survey's
  author, a 2019 study of local sites and a retold meta-study report more rankings from
  long titles with variants of one concept, including the 275-to-41 reversal and about 27%
  less traffic after removing synonyms. Other side: Google advises against long or
  keyword-list titles and may rewrite them, a clinic's test found long titles cut CTR, the
  survey's author now wants a retest, and removing generic words won about 11% and 24%.
  Verdict (C): no settled truth. Long titles can add ranking breadth, a cluttered visible
  part can cost clicks. Action: keep the visible part clean, add variants of one concept
  after it, never a list, record query count, clicks and CTR per page, change one page
  group and compare after four weeks against unchanged pages of the same type (TTL-066).
- **Is the meta description a ranking factor?** Google and most practitioners say no. A
  panel host speculates, without data, that missing descriptions cause volatility and that
  description CTR feeds rankings. Verdict (A): Google's position is stronger for direct
  effects, an indirect path through clicks is plausible at system level but unmeasured for
  single pages. Action: treat descriptions as CTR work only, measured as CTR change at a
  stable position over four weeks (TTL-067).
- **Do capitals, trust words and emojis lift clicks?** Split-test vendors and a local agency
  report modest gains from one capitalised superlative or trust claim. Google may normalise
  capitals and rewrite promotional titles, and emojis lost or did nothing in every test.
  Verdict (B): capitals bring modest, test-backed gains, mostly on mobile, emojis are not
  supported, and no test isolates trust words. Action: propose capitals or a true trust
  word only as a page-group test with control pages, no emojis by default, never a claim
  the business cannot prove (TTL-068).
- **Add top queries to a title.** Appending a page's top Search Console queries that the
  title lacks is a cheap test for pages with many impressions and few clicks. One agency
  reports about 20% more clicks per change without a stated test design. Hypothesis only,
  run it as a test (TTL-009, D).

## Grey tactics

Propose these only with the risk note and a human's approval. Never as a default.

- **Titles stuffed with several cities, several services or a phone number (C).** Used by
  local service businesses that cover many areas. Google acts through the keyword stuffing
  policy, mostly with title rewrites and weaker relevance rather than manual actions, and
  practitioners report gains after cleaning such titles. Safer: one concept and its close
  variants after a clean visible part, plus dedicated pages for areas or services with
  real demand (TTL-064).
- **Swapping the year on accurate but unreviewed content (C).** Used on listicles and
  guides competing on "best X" plus year queries, and on republished articles with a fresh
  date. No enforcement is reported, but Google calls artificial freshening a warning sign
  and unchanged "updated for" titles clickbait. Risk: lost trust when readers find stale
  content. Safer: review the page, make the real updates on the same URL, then change the
  year. A visible "updated" date without an update is invented data and black (TTL-065,
  CON-091, TTL-014).

## Output

Hand back:

1. The diagnosis per page: snippet problem, ranking problem or SERP feature, with the data
   seen (position, CTR against the site's curve, AI Overview or other features, date
   window).
2. Per candidate page or template:
   - current title, H1 and description, and the title Google shows
   - the CTR gap at this position, sized with the range from `opportunity-sizing`
   - two or three proposals with the reason for each and the recommended one
   - topic, rule ID and tier for every choice, in tier wording ("Google states",
     "split tests found", "practitioners recommend", "hypothesis to test")
   - which queries the page ranks for and which a change could put at risk
   - the verification plan: change date, start of the window when Google shows the new
     text, at least four weeks of CTR at a comparable position, control pages for template
     tests, and a second four to eight week window for position when that is asked
3. Snippet control findings with the legal or business reason for each.
4. Grey tactics, if any, in a separate section with the risk note and "needs human
   approval".
5. Missing data and the decisions it blocks.

## Rules this skill applies

- AIS: AIS-007
- BOT: BOT-005, BOT-015, BOT-027
- CAN: CAN-012, CAN-029
- CON: CON-014, CON-030, CON-031, CON-044, CON-091
- IDX: IDX-070
- INT: INT-058
- LOC: LOC-068, LOC-069
- MEA: MEA-007, MEA-034, MEA-040, MEA-041, MEA-042, MEA-085
- MED: MED-026, MED-027, MED-028, MED-060, MED-064, MED-065, MED-066, MED-079, MED-094, MED-096
- OPP: OPP-029, OPP-052
- SDE: SDE-032
- SPM: SPM-014
- TTL: TTL-001, TTL-002, TTL-003, TTL-004, TTL-005, TTL-006, TTL-007, TTL-008, TTL-009, TTL-010, TTL-011, TTL-012, TTL-013, TTL-014, TTL-015, TTL-016, TTL-017, TTL-018, TTL-019, TTL-020, TTL-021, TTL-022, TTL-023, TTL-024, TTL-025, TTL-026, TTL-027, TTL-028, TTL-029, TTL-030, TTL-031, TTL-032, TTL-033, TTL-034, TTL-035, TTL-036, TTL-037, TTL-038, TTL-045, TTL-046, TTL-047, TTL-048, TTL-049, TTL-050, TTL-051, TTL-052, TTL-056, TTL-058, TTL-061, TTL-064, TTL-065, TTL-066, TTL-067, TTL-068

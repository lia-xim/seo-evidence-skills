---
name: seo-site-migration
description: Plans, checks and judges site migrations with evidence-graded rules. Covers relaunches and redesigns, URL and structure changes, domain moves, subdomain to folder moves, HTTPS and host changes, CMS, platform, CDN or WAF switches, site mergers, redirect mapping, launch-day checks, post-launch monitoring and recovery windows. Use for "plan our relaunch", "migration checklist", "build a redirect map", "we are moving to a new domain", "switching CMS", "move the blog from a subdomain to a folder", "traffic dropped after the relaunch", "should we redirect old pages to the home page", "how long until a site move recovers" or "merge two sites".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Plan and check a site migration

A migration is any change that moves URLs, hosts, templates or the platform under a site
that already has search traffic. Practitioners report that most losses do not come from
Google but from incomplete execution: missing redirects, old URLs still linked or listed, a staging block
pushed live, or a template that quietly dropped content.

## Knowledge

Read from the `seo-knowledge` skill: `indexing-and-crawling` before any redirect, robots,
sitemap or host decision, `bottleneck-and-foundations` for the migration risk class,
the redirect set and the launch checks, `measurement-and-experiments` before you set the
baseline and the judging windows, `algorithm-updates-log` before you pick a launch date,
`internal-linking-and-architecture` for internal links and subdomain or folder questions,
`links-and-authority` for backlinks to moved URLs, `technical-performance` for rendering,
mobile parity and HTTPS, `cannibalization` and `content-quality` for old content and
redirect targets, `search-intent-and-keyword-strategy` for new slugs and names,
`structured-data-and-entities` for markup and brand entities, `local-and-international`
when a rebrand touches a Business Profile, and `spam-and-risk` before you buy a domain,
merge sites or move content under a manual action.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data for the last 16 months, by page and query, for every
  host variant that will change.
- The Page indexing report, Crawl Stats (host status, response codes) and URL Inspection
  for key pages and file URLs.
- A full crawl of the current site and of staging, rendered and raw, with word counts and
  screenshots.
- Server logs with Googlebot requests, before and after launch.
- Analytics landing pages for organic search.
- Backlink data with target URLs and referring domains.
- Every XML sitemap, feed, ad landing URL list and canonical tag that emits URLs.
- Product, merchant listing and other rich result reports in Search Console.
- The site's change log and the planned launch date.
- For domain purchases or mergers: archive history, traffic curves, link history and
  manual action history of every domain involved.

When data is missing, say which data and what it blocks. Without 16 months of clicks and
backlink targets you cannot build the minimum redirect set (BOT-052), so say that the
mapping is incomplete. Without a baseline you cannot judge the result (MEA-001, IDX-056).

## Method

### 1. Frame the change and its risk

1. Ask for the business reason before any domain change. Practitioners treat a domain
   change as a long traffic risk, not a routine task (IDX-056).
2. Classify the project. Practitioners report that changing URLs is the largest single
   cause of migration losses. Flag every project with URL changes as high risk, keep URLs
   and structure stable where possible and bring search requirements in at kickoff
   (BOT-051).
3. Watch for accidental migrations. A CMS swap, a template rewrite, or www and
   trailing-slash changes in internal links count as migrations even when nobody called
   them one (IDX-057).
4. Do not stack changes. Google states that a changed HTML structure can change what it
   reads as main content, so do not combine a domain move with a redesign, a URL structure
   change or a CMS change (IDX-058).
5. Pick the launch date. Never launch shortly before the peak season (BOT-051). Core
   updates since 2024 took about 6 to 24 days and several landed in November and
   December, so practitioners avoid migrations and large launches late in the year and
   use before and after windows of at least three weeks (UPD-062). Hold structural changes while a core update or a multi-week spam update
   rolls out (MEA-083).
6. Decide all at once or by section. Google's site move guide moves small and medium sites
   at once and lets large sites move in sections after testing a piece first (IDX-054).
   The dispute in IDX-086 resolves to this: move sites under about 100,000 URLs at once,
   larger ones by section with a pilot, and never run two live copies with
   cross-canonicals (IDX-086).

### 2. Inventory and baseline

1. Build the old URL list from five sources: the crawl, server logs, Search Console pages
   with impressions, analytics landing pages and backlink targets (IDX-057). Include
   subdomains, images and case or slash variants (BOT-062).
2. Set the baseline before launch: clicks and indexed URLs, by page group, with the
   same window one year earlier when seasonality matters (MEA-001, IDX-056). Agree a floor
   for the benchmark before launch (BOT-040).
3. For every URL that will be removed, redirected or merged, record its referring domains
   and the internal links it passes (CON-040).
4. Inventory old content that will stay live, for example a former blog subdomain.
   Practitioners report that it competes with the new pages after the move (CAN-017).
5. Record the migration in the change log with its date. Migrations, template changes,
   tracking changes and robots or noindex accidents are the site changes that confound
   every later reading (MEA-033).

### 3. Design new URLs and names

1. Use short, readable slugs with words from the topic and hyphens between words
   (INT-070, UPD-013, INT-069). Google states that keywords in a domain or URL are a very
   small signal that fades once content exists (INT-069, INT-082).
2. Never change a live URL only to add a keyword. Practitioners agree the redirect costs
   more than it gains (INT-070, INT-082).
3. Never restructure existing URLs to flatten folders. One practitioner reports deeper
   URLs perform worse, which is a hypothesis to test, and Googlers have said click depth
   matters more than folder structure (ARC-022).
4. For new sections, default to a folder of the main domain (ARC-020, ARC-059).
5. Name new or renamed categories and products the way people search, mapped to a
   researched query before the rename, and check the term locals search when you
   translate (INT-017).
6. Keep an existing exact-match domain. Never recommend buying or switching to an
   exact-match domain for rankings (INT-070, INT-081).

### 4. Build the redirect map

1. Start from the minimum redirect set: every URL with a click in the last 16 months plus
   every URL with backlinks, each in one 301 hop to an indexable page that canonicalises
   to itself (BOT-052). Practitioners map every legacy URL one to one where they can
   (BOT-062).
2. Pick each target by fit. Compare the old page's main topic with each candidate
   (title, H1 and main content, or embedding similarity in a crawler) and redirect to the
   closest new equivalent (CAN-021, BOT-050, ARC-031).
3. Use 301 or 308. Google states that 301 and 308 are strong and 302 and 307 weak
   canonical signals, that no ranking signals are lost with either and that long-lived
   temporary redirects are eventually treated as permanent (IDX-030, IDX-054).
4. Use server-side single hops. Crawlers follow up to 10 hops, but Google prefers
   server-side single hops because JavaScript and meta refresh redirects are slower and can
   be missed (IDX-030). Collapse existing chains so legacy URLs point straight at the
   final URL (IDX-085, LNK-089).
5. Pages with no true successor return 404 or 410, are dropped from sitemaps and are not
   blocked in robots.txt (IDX-032, UPD-009). Make the 404 page helpful while it still
   returns 404 (IDX-032).
6. Never send old URLs to the home page or to an unrelated hub. Google states such
   redirects may be treated as soft 404s (ARC-033, IDX-032), practitioners see them
   treated like soft 404s in practice (BOT-052), and one shop lost money keywords
   domain-wide after redirecting a small advice section home (CON-041, a single case).
7. For a dead URL with backlinks, redirect to the closest equivalent or restore the
   content. Otherwise return 404 or 410 and contact the linking sites when the links
   matter (IDX-084).
8. Test the full map on staging before launch (BOT-052).

### 5. Purge old references

1. Update every internal link to the final 200 URL. Strip tracking parameters from
   internal links (ARC-031, ARC-032, LNK-019).
2. Remove old URLs from sitemaps, feeds, ad landing URLs and canonical tags (IDX-057).
3. Merge or redirect old content that stays live to its matching page, and remove the
   dead pieces (CAN-017).
4. Optionally, after launch, ask the few strongest referring sites to update their links
   to the new URL. One practitioner suggests it to remove a hop and the dependency on old
   redirect rules. Treat it as a hypothesis, not a required step (LNK-020).

### 6. Check templates, rendering and parity on staging

1. Compare rendered word counts per template before and after, check URL Inspection,
   and search a unique phrase of seven or eight words in quotes to test whether hidden
   components are indexed. Practitioners report that page builders can halve the indexed
   text after a platform switch (PRF-033).
2. Compare raw and rendered HTML on JavaScript templates. Links, headings and prices
   missing from raw HTML are invisible to crawlers that do not render (PRF-031). Google
   states its renderer does not click and runs stateless (PRF-017).
3. Check mobile parity. Google states it indexes the mobile version, which must hold the
   same main content, structured data, titles, meta robots and links as desktop (PRF-014,
   PRF-015).
4. Validate structured data. Practitioners report that plugins and template releases
   break product markup silently (SDE-012). For a rebrand, keep stable `@id` values and
   connect old and new brand explicitly (SDE-035).
5. Run a rendered crawl with screenshots, check console errors and validate the head
   section (PRF-032).

### 7. Launch day

1. Check in this order: robots.txt, redirects, directives, sitemaps, tracking (BOT-053).
2. Check the five silent killers: a staging noindex or `Disallow: /` left live, robots
   blocks for search or AI crawlers, a plugin canonicalising every page to the home page,
   both www and non-www indexed, and lost internal links or redirects (BOT-009).
   Practitioners report a staging `Disallow: /` pushed live as the recurring disaster,
   with recoveries from about eight weeks to six months or more (BOT-053).
3. Run an automated pre-launch and launch-day check (BOT-053).
4. For a domain move, file Change of Address in Search Console for every host variant.
   Google states it is not used for HTTP to HTTPS or www changes (IDX-054, UPD-024).
5. Crawl the old URL list and confirm every entry returns one hop to a 200 page that
   canonicalises to itself (IDX-057, BOT-052).

### 8. Monitor and judge

1. Monitor for 30 days, up to 90: performance comparison, page indexing filtered by
   sitemap, crawl stats and leftover staging hosts (BOT-053).
2. After a CDN, WAF or file host change, check Crawl Stats host status, a live URL
   Inspection on a page and a file URL, and Googlebot in the server logs within a week
   (IDX-029). Google states a new CDN or a cold cache can make Googlebot crawl much faster
   and overload the origin (IDX-028).
3. Measure index status first, then impressions, over two to eight weeks for redirect
   and canonical work (MEA-011). Google states rankings fluctuate until changed pages are
   recrawled (BOT-050, IDX-054).
4. Judge the move against the baseline at 1, 3, 6 and 12 months (IDX-056, IDX-086).
5. When a move is still open after three months, check the redirects and the crawl of old
   and new URLs instead of calling it failed (IDX-054).
6. Use the expected windows in Decision rules when a client asks whether the move is
   stuck. Check the stage in Search Console before you escalate (MEA-084).
7. Check the product and merchant listing reports after the release and monthly after
   (SDE-012).
8. Keep every redirect at least one year, better indefinitely (CAN-032, IDX-054).
   Practitioners saw rankings drop within days after legacy redirects were removed years
   after a brand merger (BOT-052).

### 9. Special cases

1. **Subdomain to folder.** Treat it as a site move: a clicks and indexed URLs baseline for
   both hosts, single-hop 301s, Change of Address per host and checks at 1, 3 and 6 months
   (ARC-059). Google states that a site is one hostname and that every site starts with
   the same conservative crawl capacity (UPD-022).
2. **HTTPS migration.** Report it as security and trust work. Baseline clicks to catch
   migration damage, not to prove gains (PRF-011, PRF-037).
3. **Rebrand with a Business Profile.** Classify the change as minor rename, ownership
   transfer or new business before any edit. Google treats a material change of name,
   services or category as a new business with a new profile (LOC-007, LOC-086).
4. **Merging real sites.** Check one to three years of link history, manual actions and
   traffic volatility first, merge one site at a time, and expect that traffic does not
   simply add up. Recommend a merger only to the human, with this due diligence written
   out (BOT-054).
5. **Buying a domain.** Check archive history for network, adult or spam use, the traffic
   curve for a rise and collapse, the link profile and real brand demand (SPM-044).
6. **Content under a site reputation manual action.** Google states that moving it to
   another folder or subdomain does not resolve the action and may be treated as
   circumvention. Plan removal or a move without redirects plus a reconsideration request
   (SPM-067).

## Decision rules

- **Redirect target.** Google states removed URLs go to a true successor or return 404 or
  410, never to the home page (IDX-032, ARC-033). Dispute: a consultant and an agency
  guest redirect dead URLs, also linked ones, home or to the nearest section, against
  Google's guide and several practitioner channels that report losses. Verdict: redirect
  only to a true successor (IDX-084). A second dispute adds empty 200 pages as an
  alternative. Google is stronger: removed URLs return 404 or 410 (ARC-062).
- **Map every URL or only the top pages.** Several relaunch practitioners map every legacy
  URL one to one. One maps only the top 100 and lets the long tail go. Verdict: map at
  least every URL with clicks or backlinks. If the human limits the scope, state the
  clicks and linked URLs left out (BOT-062).
- **Do redirects lose PageRank.** Google states that 301 and 302 redirects lose no
  PageRank (LNK-019, ARC-031). Some practitioners claim 15 to 30 % loss per hop, without
  tests. Verdict: no evidence of loss per hop. Use single-hop 301 or 308 and fix internal
  links for crawl efficiency and clean signals, and never sell redirect cleanup as
  recovered link equity (IDX-085, LNK-089).
- **All at once or staged.** Follow Google's current guide. A 2023 Googler advice to move
  one ccTLD at a time concerns multi-domain consolidations. Never run two live copies with
  cross-canonicals (IDX-086, IDX-054).
- **How long recovery takes.** No settled number (IDX-086). Google states most pages of a
  small or medium site move in a few weeks (IDX-054). Practitioners commonly observe a
  redesign without URL changes settling in days to about two weeks, a URL and structure
  change in weeks to three to six months, and domain moves taking longest (BOT-040). An
  updated study of 892 domain migrations, based on third-party traffic estimates without
  quality control, found 523 days on average until traffic matched the old domain, 17 %
  not recovered after 1,000 days and the fastest in about 19 to 33 days. The 2023 version
  with 171 sites found 229 days (IDX-055). A recap of a Google talk gives one to three
  months for a site move, six months to over a year at the slowest, which Google has not
  published (MEA-084, hypothesis). Use these as reference points, never as deadlines.
- **Subdomain or folder.** No settled truth. Googlers say Search treats both the same,
  though one reportedly said subdomains are sometimes treated as part of the main site and
  sometimes not. Practitioners report gains from consolidating into folders, without controlled tests and
  always together with link and content changes (ARC-059, ARC-020). Default to a folder
  for new sections and never move an existing subdomain only for this (ARC-059).
- **Exact-match domains.** No settled truth on a direct ranking effect. Never recommend a
  switch to one for rankings. A test the owner asks for runs as a separate project for at
  least six months with human approval (INT-081).
- **HTTPS as a ranking factor.** No settled truth on its current weight. Google moved from
  "lightweight signal" (2014) to no direct ranking aid in its current doc. Keep HTTPS
  mandatory and plan on no ranking gain (PRF-037, PRF-011).
- **Business Profile after a rebrand.** A vendor advises keeping the old profile and
  renaming it in stages. Google's rule wins: classify the change first. Staging edits to
  slip past Google's checks is black, so recognise it and never do it (LOC-086).

### Grey tactics and risk patterns

- **Merging owned sites to pool their history** without a real merged business or
  matching content (grey). Portfolio owners use it to chase combined authority. Risk:
  Google weighs redirected signals by relevance, a demoted or penalised site imports its
  problem, and the merged site may lose the topical fit both had. Safer: focus on the
  strongest site and merge only what a real consolidation justifies. Propose it only with
  this risk note and the human's approval (BOT-058, BOT-054).
- **Moving to a fresh domain to escape a core update demotion.** One consultant reports
  gains, a practitioner who recommends it reports the demotion returning after two to four
  months, and
  Google states that signals follow redirects. Both entries are single-source hypotheses.
  It risks duplicate clusters and a long recovery. Safer: fix the site in place and wait
  for a later core update. Do not recommend it (IDX-075, SPM-017).

## Output

1. **Migration summary.** Type of change, risk class with the reason (BOT-051, IDX-057),
   launch date with the season and update check (UPD-062, MEA-083), all at once or staged.
2. **Baseline.** Clicks and indexed URLs per page group and host, with windows and the
   agreed floor.
3. **Redirect map.** Old URL, new URL, status code, match reason, clicks and referring
   domains of the old URL. List every URL with clicks or backlinks that has no target,
   and the clicks and links any scope limit leaves out.
4. **Pre-launch findings.** Parity, rendering, markup and template issues with the URLs
   affected.
5. **Launch-day checklist.** In the order of step 7, with pass or fail per item.
6. **Monitoring plan.** What is checked when: first week (hosts, logs), 30 to 90 days,
   then 1, 3, 6 and 12 months.
7. **Recommendations.** Each carries:
   - what changes, where, and for which URLs
   - topic, rule ID and tier, in tier wording ("Google states", "practitioners
     recommend", "hypothesis to test")
   - the data seen (Search Console, crawl, logs, backlinks) with dates
   - the verification window and the measure (index status, impressions, clicks against
     the baseline)
8. **Grey tactics**, if any, in their own section with the full risk note and "needs human
   approval".
9. **Missing data** and the decisions it blocks.

## Rules this skill applies

- ARC: ARC-020, ARC-022, ARC-031, ARC-032, ARC-033, ARC-059, ARC-062
- BOT: BOT-009, BOT-040, BOT-050, BOT-051, BOT-052, BOT-053, BOT-054, BOT-058, BOT-062
- CAN: CAN-017, CAN-021, CAN-032
- CON: CON-040, CON-041
- IDX: IDX-028, IDX-029, IDX-030, IDX-032, IDX-054, IDX-055, IDX-056, IDX-057, IDX-058, IDX-075, IDX-084, IDX-085, IDX-086
- INT: INT-017, INT-069, INT-070, INT-081, INT-082
- LNK: LNK-019, LNK-020, LNK-089
- LOC: LOC-007, LOC-086
- MEA: MEA-001, MEA-011, MEA-033, MEA-083, MEA-084
- PRF: PRF-011, PRF-014, PRF-015, PRF-017, PRF-031, PRF-032, PRF-033, PRF-037
- SDE: SDE-012, SDE-035
- SPM: SPM-017, SPM-044, SPM-067
- UPD: UPD-009, UPD-013, UPD-022, UPD-024, UPD-062

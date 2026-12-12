---
name: seo-structured-data
description: Plans, audits and checks structured data with evidence-graded rules. Covers which schema types still earn rich results, retired features such as FAQ and HowTo, truth and visibility of marked-up facts, Product, ProductGroup, merchant and return policy markup kept in line with the Merchant Center feed, review stars and their rules, breadcrumbs, LocalBusiness, Organization, WebSite and sameAs, and brand entity work for knowledge panels and AI answers. Use for "add schema", "structured data audit", "why did our rich results disappear", "Rich Results Test errors", "FAQ schema", "product markup", "review stars", "Organization schema", "sameAs", "knowledge panel", "entity SEO", "does schema help AI Overviews or ChatGPT" or "does schema help rankings".
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Structured data and entity signals

Structured data describes what a page already shows so Google can offer a rich result for
it, and it helps machines agree on who a business is. Most mistakes come from treating
markup as a ranking or AI lever, or from marking up facts the page does not show or that
are no longer true.

## Knowledge

Read from the `seo-knowledge` skill: `structured-data-and-entities` before any markup or
entity work, `algorithm-updates-log` before you plan a type (features get retired),
`spam-and-risk` before you touch review markup or judge a competitor's markup,
`ai-search-and-geo` when the question is AI answers or FAQ content,
`local-and-international` for LocalBusiness, `titles-and-snippets` for the site name and
the result image, `image-and-video-search` for ImageObject, VideoObject, Clip and product
images, `search-intent-and-keyword-strategy` for Merchant Center data, and
`measurement-and-experiments` before you judge a result.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- A crawler that extracts the structured data of each page from the server HTML and from
  the rendered page.
- The Rich Results Test or another validator for a sample of templates.
- The rich result reports in Search Console (product, merchant listing, review and the
  other enhancement reports the site has), plus the manual actions report.
- Search Console performance data per page, with search appearance filters where the site
  has rich results.
- URL Inspection for a few pages per template.
- For shops: the Merchant Center feed export and its diagnostics.
- The live SERP for the main queries of each template, to see which rich results
  competitors get.
- For entity work: the knowledge panel on brand searches, the Knowledge Graph Search API,
  the brand's third-party profiles and a few prompts in AI assistants, or AI visibility
  tracking over many runs.
- The site's change log, to tie template and plugin releases to report changes.

When data is missing, say which data and what decision waits on it. Do not plan a type
without checking the current gallery (SDE-013). Do not claim an effect without a CTR
baseline per page (SDE-046).

## Method

### 1. Set expectations before you plan anything

1. Google states that valid markup makes a page eligible for a rich result and never
   guarantees one. Google decides per query and device (SDE-002, TTL-044).
2. Markup acts through rich results and the clicks they earn. Practitioners commonly
   observe no ranking change from Article, Organization or BreadcrumbList markup and see
   effects in split tests only where a rich snippet shows (SDE-007). Add markup for the
   SERP space it can earn, not as a ranking lever (TTL-057). See Decision rules for the
   ranking dispute (SDE-052).
3. LocalBusiness markup does not move Google rankings. A controlled study of 29 lawn-care
   domains with 36 locations found no confident change in organic, mobile, Bing or Maps
   rankings (SDE-008, LOC-047). Implement it as hygiene.
4. Google states that structured data is not required for AI Overviews or AI Mode and that
   no special schema exists for them (SDE-003). A citation study of 1,885 pages against
   4,000 matched controls over about seven months found no meaningful citation change from
   added JSON-LD (SDE-009). See Decision rules for the AI dispute (SDE-051).
5. Google's Discover documentation names no special markup for Discover. Do not add
   Article markup for that reason (SDE-006).
6. Structured data is not an indexing fix. One small, disputed test saw more thin pages
   indexed with markup. Treat it as a hypothesis to test with Search Console data on the
   site (IDX-067).
7. Never sell markup as a ranking or AI visibility lever (SDE-049).

### 2. Inventory what the site has

1. Crawl every template and list each type, where it sits (server HTML or injected by
   JavaScript) and which visible content it describes.
2. Compare each type with the search gallery. Google lists Article, Breadcrumb, Carousel
   (with Recipe, Course list, Restaurant or Movie), Course list, Dataset, Discussion forum,
   Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local
   business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review
   snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental and
   Video. Re-check the gallery before each plan because the list keeps shrinking (SDE-013,
   TTL-040).
3. Mark retired features. Google states:
   - FAQ rich results stopped appearing on 2026-05-07 and the documentation was removed on
     2026-06-15, with the Search Console FAQ report and API support removed. FAQ
     impressions in Search Console dropped accordingly (SDE-025, AIS-029, TTL-041,
     UPD-028, UPD-025).
   - HowTo rich results ended in 2023 (SDE-026, TTL-042).
   - The sitelinks search box ended on 2024-11-21, and existing markup does no harm
     (SDE-027, UPD-051).
   - Course info, claim review, estimated salary, learning video, special announcement and
     vehicle listing were announced for retirement on 2025-06-12 and removed from the docs
     on 2025-09-09 (SDE-028, UPD-045).
   - Practice problem and dataset rich results were phased out on 2025-11-05, and the
     practice problem docs were removed on 2026-01-06. Dataset markup now serves Dataset
     Search only (SDE-024, UPD-041, UPD-037).
   - Breadcrumb rich results show on desktop only since January 2025 (SDE-023, TTL-043,
     UPD-048).
4. Leave unsupported markup in place unless it is wrong or costs maintenance. Google
   states that it does not hurt rankings (SDE-029, AIS-029, SDE-027).
5. When FAQ impressions in Search Console dropped around 2026-05-07, read the drop as the
   feature ending before you look for a site problem (UPD-028).

### 3. Check that every marked-up fact is visible and true

1. Google states that structured data must describe content that is visible on the page
   and true. Hidden, misleading or irrelevant markup violates the guidelines and can cost
   rich result eligibility through a manual action (SDE-001).
2. Never mark up reviews, ratings, prices, authors or credentials that the page does not
   show or that are not true (SDE-047).
3. Validators check syntax, not truth. Practitioners keep finding valid markup with wrong
   content: an author field holding a biography, a German name on an English page, prices
   that differ from the visible offer, two Product blocks with different aggregate ratings.
   Compare a sample of marked-up pages with the rendered page in the site audit (SDE-011).
4. Google calls it critical to fact-check and review all AI-generated content before
   publishing, structured data included (CON-044). Treat generated markup like generated
   copy.
5. Look for recognition signals of deception, on the site and at competitors:
   - pages that hold only structured data, or markup for entities, reviews or offers the
     page does not show. Sign: the Rich Results Test shows elements a visitor cannot find
     (SPM-029)
   - markup that misrepresents the page type, for example discussion markup on a page that
     is not a forum (SPM-061)
   Report them. Never build them.

### 4. Implement and validate

1. Google supports JSON-LD, Microdata and RDFa and recommends JSON-LD. Errors on required
   properties make markup ineligible, warnings on recommended properties do not (SDE-004).
2. Google renders structured data injected with JavaScript unless critical resources fail
   to load (SDE-005). Practitioners report that many live LLM fetchers and non-Google
   crawlers read visible text and miss or flatten client-side markup, a hypothesis from
   few sources (SDE-010). Where non-Google fetchers matter to the client, server HTML is
   the cautious choice, and every fact in the markup must be visible anyway (SDE-001).
3. Validate with the Rich Results Test before each release, and record the expected rich
   result and CTR baseline from section 11 before the change goes live (SDE-004, SDE-046). Practitioners
   recommend a validator check on generated markup before every release because Search
   Console alerts arrive late (TTL-057).
4. After release, watch the rich result reports in Search Console (SDE-004). Plugins and
   template releases break product markup silently, so practitioners check the product and
   merchant listing reports monthly and after every release (SDE-012).

### 5. Product and merchant data

1. Google states that product snippets and merchant listings use price, availability,
   shipping and return policy markup, which must match the visible offer (SDE-014).
2. Variants: Google documents `ProductGroup` with `hasVariant` or `isVariantOf`,
   `variesBy` and `productGroupID`, each variant with a unique ID and a URL that preselects
   it. On single-page setups the group gets one canonical `url`. On multi-page setups the
   full group repeats on each variant page without a group `url`. Older advice (one
   canonical variant describing all) predates this (SDE-015).
3. Policies: Google supports return and shipping policies at Organization level for
   shop-wide rules and at offer level for exceptions, and requires `returnPolicyCountry`
   for `MerchantReturnPolicy` (SDE-016).
4. Run markup and a Merchant Center feed together. A Google shopping engineer advises both,
   with the feed controlling how fast prices refresh (SDE-017).
5. Keep page, markup and feed identical. Shop agencies see this data set feeding Shopping
   grids, Lens, AI Mode and shopping agents, and Merchant Center can pull data from the
   site, so a mismatch spreads (SDE-018). Google states that it checks price and
   availability on the landing page against Merchant Center. A mismatch can get the
   product disapproved and, when it persists, the account suspended, and a sale price needs
   a correctly set sale period. Compare feed and live page, structured data included, for
   price, discount and stock before every sale (INT-064).
6. Audit feed completeness before blaming rankings. Practitioners see shops sending only
   part of the range because the ads team excludes cheap or low-stock items. Submit the
   full range for free listings even without ads (SDE-019).
7. Google offers optional conversational attributes in Merchant Center, among them
   `question_and_answer` and `popularity_rank`, which it says are mainly meant for
   conversational experiences such as AI Mode. Q&A entries hold product facts only: no
   prices, dates or keywords, and nothing already in the title, description or linked
   documents (INT-062).
8. EEA shopping units: one practitioner panel reported that from October 2026 redesigned
   shopping units in the EEA fill from crawled web data rather than feeds. Treat it as a
   hypothesis. Keep feeds running and recheck EEA SERPs before planning around it
   (SDE-020).
9. Result image: Google picks the image automatically but accepts og:image or
   `primaryImageOfPage` as a preferred image. Choose a relevant, representative,
   high-resolution image without text, generic logo or extreme aspect ratio. On product
   pages with near-identical photos, set a distinctive preferred image and check which
   image Google shows for key URLs (TTL-058).

### 6. Reviews and ratings

1. Google's review snippet rules: no self-serving reviews on LocalBusiness or Organization
   pages, no reviews aggregated from other sites, review text and rating visible on the
   marked-up page, and since July 2026 no fake and no undisclosed incentivised reviews.
   Google recommends accepting only ratings with a comment and an author name (SDE-021).
2. Google's review snippet rule excludes only undisclosed incentivised reviews, while its
   Maps policy bans incentives outright. Never propose rewards for reviews, disclosed or
   not, and mark up only reviews collected without them (SDE-022).
3. Flag these as rule violations: aggregate stars on category or listing pages, self-reviews
   on a local business, and real third-party reviews copied from software review platforms
   or embedded Maps reviews into own markup. Practitioners report that Google removes stars
   or issues a structured data manual action, with enforcement described as weak. Once
   ratings are invented or untraceable this is black (SPM-018, SDE-050). Safer: first-party
   product reviews collected and marked up on the product page.

### 7. Breadcrumbs and local business

1. Keep BreadcrumbList markup for structure even though the rich result shows on desktop
   only (SDE-023).
2. Change the visible breadcrumb and its markup in the same release. In one 2024 split
   test, removing the self-linking last breadcrumb item on retail listing pages cost about
   5.5% organic traffic, probably because markup and visible trail disagreed. Test
   breadcrumb removals on commercial templates against control pages (ARC-057).
3. Google states that LocalBusiness markup with address, geo, opening hours and the
   profile's NAP data helps it connect site and business (LOC-012). Implement it as
   hygiene that states the business facts once, never as a ranking lever (SDE-008,
   LOC-047).

### 8. Organization, website and people

1. Google states that Organization markup on the homepage or an About page helps it
   understand the organization: name, legal name, logo, url, contact points, address and
   identifiers (SDE-030).
2. Google states that WebSite markup with `name` and `alternateName` on the homepage is the
   main way to influence the site name shown in results (SDE-032). The site name comes from
   that markup and other site signals, not from the title, so a brand suffix in every title
   is optional on that account (TTL-005).
3. Practitioners recommend stating `legalName` and `name`, agreeing one spelling, and
   using the official name consistently, because the Knowledge Graph entity is usually the
   legal organisation, rarely the product brand (SDE-034).
4. Practitioners recommend stable `@id` values for the organization, website and people,
   one connected graph per page, and explicit links between related organisations (old and
   new brand, `parentOrganization` or `subOrganization`, links from both sites, profile
   links, third-party confirmation) (SDE-035).
5. Google states that `sameAs` lists pages that clearly refer to the same organization or
   person: official social profiles, Wikidata, Wikipedia, industry registries. Include only
   profiles you control or that are authoritative, current and agree with your facts
   (SDE-031).
6. Author markup (Person with name and url to an author page) supports clear authorship.
   Practitioners stress that it does not create expertise the page does not show (SDE-039).

### 9. Entity and brand signals

1. Check the current state. For founders and brands, practitioners check whether a
   knowledge panel exists, whether it is claimed and whether a same-name entity is
   confused with it (AIS-074). Look the name up in the Knowledge Graph Search API for IDs,
   descriptions and result scores. Google calls the API unsuitable for production-critical
   use and is moving it to Cloud Enterprise Knowledge Graph, so use it for manual checks.
   A machine ID is not a panel, and a missing panel does not prove that no entity exists
   (SDE-041, hypothesis-grade: the main sources sell panel services).
2. Find conflicting facts. Practitioners commonly observe that conflicting founding years,
   location counts, old job titles or several founding dates on one site make AI answers
   vary and are the most common reason brands fail to get a stable entity. Find conflicts
   with a knowledge panel search, the Knowledge Graph Search API and a few AI prompts.
   Resolve each fact in one place, for example a dated company-facts table on the About
   page, and keep names, addresses, prices, dates and authors identical across visible
   content, markup, feeds and profiles (SDE-037).
3. Keep brand facts current on the site and on third-party profiles. Practitioners observe
   listicles and assistants copying outdated facts from the brand's own pages. After a
   material change (company name, policy, an amenity), state it explicitly on the site,
   and for larger companies in a press release (AIS-061).
4. Practitioners recommend one entity home, usually a fact-rich About page. Its first lines say in plain
   sentences who the entity is, what it does, for whom, where, since when and why it is
   credible, naming entities a machine already knows (the city, the customer type), plus
   legal and transparency details. Add a neutral descriptive block above any storytelling
   (SDE-036).
5. Agree one short factual description. Practitioners recommend about 150 words fitting
   the shortest profile field, repeated on the homepage, footer, press boilerplate and
   every profile (SDE-034). Give partners, journalists and directories one plain sentence
   that says what the company does (SDE-043). One source reports that how others
   describe a brand widens the queries its pages rank for, a hypothesis to check with rank
   tracking on key URLs (LNK-065).
6. Practitioners recommend linking from the entity home to every corroborating profile (LinkedIn, Crunchbase,
   Facebook, X, at least one review platform), having each link back, and listing in `sameAs`
   only profiles whose facts agree. Practitioners call withholding these links to keep
   link equity a common mistake. Check them on a schedule in the site audit, because
   changed handles break silently (SDE-038).
7. Names. Practitioners observe that a brand made only of generic words often gets no
   panel on brand searches, and Google then shows competitors, and that for names shared
   with better-known entities Google prefers the more notable one. Practitioners recommend one distinctive word in new brand
   names and distinguishing facts (role, place, subject) on the entity home and profiles of
   existing ones (SDE-042, LOC-031).
8. Corroborate from third parties. One entity specialist finds panels built only on
   self-declared facts unstable and makes them stick with press coverage and show notes
   that use the agreed wording. His timelines (about four to five months for a clean new
   company, about nine for an established one with an inconsistent footprint) are his
   cases, not a forecast (SDE-043).
9. Treat these as hypotheses to test, not rules: writing conclusions out in plain words
   for weak-reasoning models, keeping capitalisation consistent so a common-word brand
   keeps its proper-noun reading, and checking the text with an entity analysis tool
   (SDE-044).
10. Changing how Google describes an entity: a few practitioners report that edit
    suggestions are usually rejected and that changing the documents about the entity
    over months works instead. Treat it as a hypothesis and record the current
    description before you start (SDE-045).
11. Knowledge panels: Google states they are generated automatically from sources across
    the web and data partners, can be claimed by the subject or an official
    representative, and cannot be requested or bought. Never promise a panel or a date for
    one, and have the client claim one once it exists (SDE-033). Practitioners stress that
    markup alone does not create a panel (SDE-040).
12. Grounding pages. A neutral fact page about the brand, written for assistants, is white
    when visible to users, linked normally and accurate. Its effect is contested. Hidden
    from users or served only to bots it is cloaking (AIS-091). See Decision rules
    (SDE-053).

### 10. FAQ content

1. Do not plan FAQ, HowTo or other retired markup to win SERP space. If the content helps
   users, keep it as content (SDE-048).
2. Practitioners recommend FAQs only where they answer real buyer questions. One split test
   measured about +9.7% organic clicks from a category-specific FAQ below e-commerce
   listings, while identical FAQ blocks across many products add duplicate text (CON-068).
3. Take questions from Search Console queries, sales questions or observed fan-out
   queries, not from the wish to add markup (AIS-030). See Decision rules for AI answers
   (AIS-084).

### 11. Measure

1. Before each addition, record which rich result you expect and how you will check it:
   CTR per page before and after in Search Console performance data (SDE-046, SDE-007).
2. Judge by rich result appearance and CTR, never by ranking (SDE-052).
3. For AI questions, follow the test in the AI dispute below (SDE-051).

## Decision rules

- **Add a type or not.** Add it only when the gallery lists it, the content is on the page
  and a rich result is expected for the template's queries (SDE-046, SDE-013).
  Practitioners add product markup after crawlability and relevance fixes, once pages
  reach page one and competitors there show rich results (TTL-057).
- **Remove markup or not.** Remove only wrong or costly markup. Google states that
  unsupported markup does not hurt (SDE-029).
- **Does structured data improve rankings?** One side: an agency founder saw e-commerce
  rankings rise after adding review markup (unsure whether star CTR caused it), a German
  agency claims immediate gains, and a test panel reports markup-only pages ranking on test
  sites. Other side: Google states markup enables rich results, and the controlled
  LocalBusiness study and split tests show no ranking effect. Verdict (B): the second side
  is stronger. The star-CTR path is plausible where stars still show. Markup-only pages are
  a lab effect that breaks the guidelines. Action: plan markup for eligible rich results
  only and judge it by CTR (SDE-052).
- **Does structured data help AI visibility?** One side: one controlled study saw
  LocalBusiness markup lift ChatGPT positions by about 3.3 places at 92.9% confidence and
  share of voice by about 10 points, Bing has said markup helps Bing and Copilot, and a
  tool provider's correlation shows FAQPage pages cited about 1.5x. Other side: Google
  states no special schema is needed, a larger controlled comparison found no meaningful
  lift in AI Mode or ChatGPT, and several practitioners see no link. Verdict (C): for
  Google's AI features the second side is stronger. For ChatGPT and Bing there is no
  settled truth. Action: implement markup for rich results and entity clarity, never as an
  AI promise. If a client wants to know, take a baseline of at least 20 runs per prompt in
  AI visibility tracking, add markup to half of comparable pages or locations and compare
  after six to eight weeks (SDE-051, SDE-009).
- **Does FAQ markup or an FAQ block help AI answers?** Google says no special schema is
  needed and FAQ rich results are gone. Some practitioners say FAQ blocks are cited often
  and markup may help weaker AI crawlers, on one accidental observation and agency
  experience, while two tool-provider samples contradict each other. Verdict (D): settled
  for Google's results page (no effect), no settled truth for other assistants. Action:
  keep existing markup, do not add it for AI, add FAQ content only from Search Console
  queries, sales questions or observed fan-out queries, and measure as for chunking in
  `ai-search-and-geo` (AIS-084).
- **Separate grounding page or a strong About page?** One side: the concept's author
  reports AI answers changing within about two days on one site, and a German agency
  proposes one fact page per entity. Other side: agencies and a tool provider's guest find
  a fact-rich About page does both jobs, and Google's AI guide asks for no special formats.
  Verdict (C): no evidence that a separate page beats a good About page. Action: improve the
  About page and main pages first, use a separate page only against same-name ambiguity,
  and measure AI descriptions of the brand before and after over at least four weeks
  (SDE-053, AIS-091).
- **Feed or markup for products.** Both. A Google shopping engineer advises both, with
  the feed controlling how fast prices refresh (SDE-017). Practitioners keep page, markup
  and feed identical (SDE-018).
- **Brand facts conflict.** Practitioners recommend resolving each fact in one place
  first, then making visible content, markup, feeds and profiles repeat it (SDE-037,
  AIS-061).

## Grey and black tactics

Propose a grey tactic only with its risk note and a human's approval. Black tactics appear
here as recognition signals only. Never recommend or carry them out.

- **Paid awards and paid knowledge-panel helpers (grey, D).** Paid awards, paid books,
  Wikidata entries for non-notable entities and Wikipedia editing with disclosed payment.
  Google acts: none reported, but entries get deleted. Wikidata deletes items for
  non-notable entities quickly, which makes later attempts harder (SPM-023, SDE-050).
  Safer: awards with published criteria and notable coverage, earned press before any
  entry, then let volunteers create it. Black when the award or recognition is invented.
- **Review stars outside the rules (grey to black, C).** See section 6 (SPM-018, SDE-050).
- **Inheriting a former business's entity (black signal, D).** A new owner keeps the old
  business's panel, profile and reviews after the business changed in substance, or feeds
  conflicting facts into a competitor's entity. Sign: panel facts, founding dates or
  reviews that describe a different business (SPM-030).
- **Markup without visible content and false page types (black signal).** See section 3
  (SPM-029, SPM-061).

## Output

Hand back:

1. An inventory table per template: type, location (server HTML or JavaScript), gallery
   status (supported, retired with date, unsupported), errors and warnings, truth check
   result against the rendered page.
2. Findings ranked by effect, each with:
   - what changes, in plain words, and on which templates or pages
   - topic, rule ID and tier, in tier wording ("Google states", "a study of ... found",
     "practitioners recommend", "hypothesis to test")
   - the data seen (validator output, Search Console report, crawl sample, feed diff, SERP
     check) with date
   - the expected effect as a rich result and CTR, never as a ranking or AI promise
   - the verification: rich result report and CTR per page in Search Console over a stated
     window, or the AI visibility test design from the dispute above
3. For shops: a page, markup and feed mismatch list with product IDs.
4. For entity work: the fact table (fact, value on site, markup, each profile, conflicts),
   the knowledge panel and Knowledge Graph status, and the corroboration plan.
5. Grey tactics in a separate section with the risk note and "needs human approval".
6. Spam signals found at competitors, kept apart from the client plan.
7. Missing data and the decisions it blocks.

## Rules this skill applies

- AIS: AIS-029, AIS-030, AIS-061, AIS-074, AIS-084, AIS-091
- ARC: ARC-057
- CON: CON-044, CON-068
- IDX: IDX-067
- INT: INT-062, INT-064
- LNK: LNK-065
- LOC: LOC-012, LOC-031, LOC-047
- MED: MED-026, MED-029, MED-030, MED-031, MED-036, MED-037, MED-047, MED-048, MED-052, MED-053, MED-054, MED-057, MED-095
- SDE: SDE-001, SDE-002, SDE-003, SDE-004, SDE-005, SDE-006, SDE-007, SDE-008, SDE-009, SDE-010, SDE-011, SDE-012, SDE-013, SDE-014, SDE-015, SDE-016, SDE-017, SDE-018, SDE-019, SDE-020, SDE-021, SDE-022, SDE-023, SDE-024, SDE-025, SDE-026, SDE-027, SDE-028, SDE-029, SDE-030, SDE-031, SDE-032, SDE-033, SDE-034, SDE-035, SDE-036, SDE-037, SDE-038, SDE-039, SDE-040, SDE-041, SDE-042, SDE-043, SDE-044, SDE-045, SDE-046, SDE-047, SDE-048, SDE-049, SDE-050, SDE-051, SDE-052, SDE-053
- SPM: SPM-018, SPM-023, SPM-029, SPM-030, SPM-061
- TTL: TTL-005, TTL-040, TTL-041, TTL-042, TTL-043, TTL-044, TTL-057, TTL-058
- UPD: UPD-025, UPD-028, UPD-037, UPD-041, UPD-045, UPD-048, UPD-051

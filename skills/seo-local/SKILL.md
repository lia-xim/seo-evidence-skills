---
name: seo-local
description: Audits and plans local SEO for businesses that serve customers at a real location or in a service area, with evidence-graded rules. Covers the Google Business Profile (type, name, categories, pin, hours, services, linked page), reviews and review requests, local pack versus local organic rankings, grid rank measurement, location and city pages, citations, local links, AI local results and listing or review spam at competitors. Use for "local SEO audit", "why did we drop in the map pack", "Business Profile categories", "get more Google reviews", "Business Profile suspended", "service area business", "city pages", "near me rankings", "multi-location business", "local citations" or "show up in AI answers for plumber in my town".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Local SEO for businesses with real locations

Local search runs on two systems: the local pack, driven by the Business Profile, distance
and reviews, and local organic results, driven by the website. Most mistakes come from
treating them as one, from reading a single rank check as "the ranking", and from selling
profile tweaks that tests show do nothing.

## Knowledge

Read from the `seo-knowledge` skill: `local-and-international` before any local work,
`spam-and-risk` before you judge competitor listings or reviews, audit a review programme
or describe a grey tactic, `measurement-and-experiments` before a grid baseline or a
ranking report, `links-and-authority` for local links, `structured-data-and-entities` for
LocalBusiness markup and review stars, `ai-search-and-geo` for AI local answers,
`titles-and-snippets`, `search-intent-and-keyword-strategy` and `content-quality` for
local pages, `opportunity-sizing` and `bottleneck-and-foundations` to size a plan, and
`algorithm-updates-log` when rankings moved.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix
table in the seo-knowledge skill). If that skill is not installed, the topics are in the
`knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- The Business Profile: type, name, primary and secondary categories, address or service
  area, pin, hours, phone, services and products, description, linked URL, users and
  owners, and the edit history.
- Grid or multi-point local pack rankings around each location, taken repeatedly, plus a
  mobile organic rank check from several search points.
- Search Console performance data for local queries, analytics sessions on the URL the
  profile links to, call tracking with first-time callers, and lead data.
- A review export with dates for the client and the pack leaders.
- The live mobile SERP for each core keyword, searched from the target place.
- The listings on the major directories and platforms, backlink data, a crawler and the
  Page indexing report for location pages.
- AI visibility tracking over many runs for service plus town prompts.
- The site's change log and the domain's registration and renewal status.

When data is missing, say which data and what decision waits on it. Make no profile change
without a grid baseline (LOC-076). Make no ranking claim from one check (LOC-048, MEA-074).

## Method

### 1. Frame the job before touching anything

1. Google states that local results depend on relevance, distance and prominence
   (LOC-001, BOT-020). Prominence includes reviews, links and articles.
2. Keep two verdicts: one for the local pack, one for local organic. Practitioners
   commonly observe core and spam updates hitting organic while pack rankings hold, and
   links and penalties barely transfer to the pack (BOT-024).
3. Check the Business Profile before the website. Practitioners find most local
   visibility problems in type, primary category, pin, hours and name (LOC-075).
4. Plan the asset the SERP asks for. A local pack needs a Business Profile (INT-013).
5. Check the reach limit. Practitioners report that a listing ranks only within a radius
   set by business density and competition. When the grid is already mostly won, more SEO
   does little, and a new real, staffed location is the lever, named only to the human
   (BOT-021). A single practitioner reports that the city boundary Google draws decides
   "service plus city" rankings, so a pin just outside blocks that city. Treat it as a
   hypothesis and read the grid against the boundary before planning (BOT-022).
6. Size on calls and leads, not pack positions. Practitioners see calls from organic
   Business Profile listings fall while rankings hold, because of AI and image-style packs without call
   buttons and more ads. Do not use generic CTR curves for local packs (OPP-048). Google
   states that broad head terms (a restaurant plus a big city) are mostly out of reach for
   small businesses and that commodity-fact traffic is fragile. Size on well-defined local
   and service queries (OPP-013).

### 2. Set the baseline

1. Run grid or multi-point checks, since one check from one point is not the local
   ranking (LOC-048). Record the grid baseline before any profile change (LOC-076).
   Practitioners recommend scans on the same weekday and time window, while competitors are
   open, at least weekly for high-value clients, reported inside and outside opening hours
   separately (LOC-019).
2. Report rankings as the share of top-three appearances over many checks, not one
   position. Ask each rank or AI visibility vendor how many searches stand behind a
   figure. The 40 to 50 searches per keyword is one practitioner's rule of thumb (MEA-074).
3. Track service plus city keywords on a mobile organic grid too. Yext Research found the
   mobile top 10 for local queries 48.7% more varied between nearby search points from
   mid-May 2026 (76.3% for queries naming a place, January to August 2026 snapshots, partial
   easing in early August). It measures spread, not traffic, and does not prove the update
   caused it. Judge these keywords by clicks and calls (LOC-050, UPD-082).
4. Read average position per query, never per page. For local queries without a city, a
   wider ranking radius lowers the average while clicks rise (MEA-053).
5. Use call tracking with first-time callers as the outcome metric. Practitioners find it
   more reliable than clicks while Search Console and Business Profile click data is noisy
   (MEA-069). One report saw profile website clicks rise without a matching rise in
   analytics, so cross-check them against analytics sessions on the linked URL (MEA-060).

### 3. Audit the Business Profile

Check each field against the rule. Note the tier, because most practice rules are C or D.

1. **Type.** Google sets the type by where customers are met: service-area business
   (address hidden), storefront (permanent fixed signage at the address) or hybrid. One
   profile per central office with a service area of about two hours' driving, a further
   profile only for a location with its own service area and staff (LOC-005).
2. **Name.** Google allows only the real-world name used on signage, stationery and
   branding, without service, product or location descriptors, URLs, phone numbers or
   taglines (LOC-003, INT-080, SPM-092). Never add a keyword (LOC-084, see Decision
   rules). Practitioners observe that a name of only generic words often gets no brand
   panel. Recommend one distinctive word at founding or rebrand (LOC-031).
3. **Primary category.** Google asks for the most specific category that completes "this
   business is a" (LOC-004). Practitioners call the primary the strongest single lever the
   business controls: set it to the main revenue service, choose by literal meaning, change
   one profile at a time against a grid baseline and revert within two weeks if coverage
   drops (LOC-013).
4. **Secondary categories.** Practitioners recommend every secondary category that truthfully
   describes a service the business sells, added one at a time with grids compared after two
   to four weeks. Never add a category the business is not (LOC-014).
5. **Pin.** Practitioners observe rankings anchor to the map pin, and suite details in
   address line 1 can misplace it. Google wants the suite or floor in address line 2
   (LOC-006). Check the pin against the real entrance and correct it only to the true
   location (LOC-015).
6. **Hours.** Google asks for regular customer-facing hours, special hours for holidays and
   closures, and no hours for appointment-only businesses (LOC-006). Practitioners commonly
   observe a visibility lift while the business is open (LOC-019). Enter only hours when a
   customer can be served (LOC-087).
7. **Phone.** Google requires a number under the business's direct control that connects
   to the location (LOC-009). Practitioners recommend keeping the real local number in the
   page source and in citations and swapping tracking numbers in only for visitors. Replace
   old tracking numbers in citations (LOC-025).
8. **Services and products.** Practitioners recommend every relevant service with its own
   real description, linked to the matching page, named after real search phrases from
   keyword research data, and products only with a real price. The effect is modest and
   rests on correlation research and small tests (LOC-020).
9. **Description.** Repeated agency tests show no pack effect. One vendor reports that Ask
   Maps reads it to summarise and choose businesses, which is a hypothesis. Write it once,
   accurately and plainly (LOC-027).
10. **Linked page.** Hypothesis from one agency: the linked page shapes which services the
    profile ranks for, and the same URL can be held back in organic results. Act only when
    such a drop is visible: switch to another relevant, indexed page, never a noindexed,
    redirected or thin one, and compare grid and organic ranks for four weeks (LOC-028).
11. **Completeness.** Google states that a complete, accurate profile helps and that it
    should match the website (LOC-002).
12. **Service area.** Practitioners found that added ZIP codes or areas moved nothing.
    Never sell service-area edits as a ranking lever (LOC-016). Practitioners trace
    service-area suspensions mostly to overlapping areas between one company's profiles.
    Stay within about two hours and keep sister profiles non-overlapping (LOC-017). For a
    hidden versus shown address, see Decision rules (LOC-018, LOC-085).
13. **Practitioner and department profiles.** Google allows one profile per public-facing
    practitioner reachable at the location during stated hours, not per specialisation,
    and none for support staff. A solo practitioner in a branded firm shares the firm's
    profile (LOC-008, SPM-092). Whether practitioner profiles bring leads is untested:
    start with one or two eligible people and compare calls before and after (LOC-030).
    Extra department listings beyond distinct public-facing entities are grey at best
    (LOC-080).
14. **Proximity filter.** Practitioners observe that same-category listings at one address
    or very close together filter each other. Signs: no rank at the own pin while the
    surrounding grid is green, or ranks alternating with one competitor. Remove duplicate
    or lead-less practitioner listings (LOC-029).
15. **Low-value levers.** Posts, seeded Q&A, geotagged photos, keyword file names, logos,
    keyword text on photos and keywords in owner replies showed no pack effect in agency
    tests. Treat posts as free ad space measured with tagged URLs and keep the habit only if
    they bring clicks (LOC-026).
16. **Edits and access.** Practitioners recommend checking the profile monthly against the
    website and reverting unwanted public edits fast (LOC-024). Check the domain's expiry
    and auto-renewal, keep owner and manager accounts on addresses the business controls
    and review access after any agency change (SPM-074, a single source). Keep the owner
    account on a domain mailbox the business reads, at least three users and no restricted
    manager account, because it can take every profile it manages down with it (LOC-022).

### 4. Change profile fields safely

1. Record the grid baseline, change one field at a time, compare after two to four weeks
   (LOC-076).
2. Practitioners recommend updating website, markup and core citations first, waiting about
   two weeks, then changing one of name, address, phone or category. Several major edits in
   one day are a recurring trigger for reverification or suspension (LOC-021).
3. Before a rename or ownership change, classify it. Google treats a change of name,
   services or category in substance as a new business with a new profile, allows edits for
   a minor rename only, and moves an unchanged business by ownership transfer (LOC-007,
   LOC-086).
4. Video verification, as practitioners recommend: one continuous take under about a minute
   showing the street, permanent signage, proof of management and proof of operation. Align
   name, address and phone and switch off tracking numbers first (LOC-023).
5. Suspension, as practitioners recommend: no shared phone numbers between profiles, no
   co-working or mailbox addresses without staff and signage. For an appeal, fix the profile
   and prepare matching documents (licence, registry entry, utility bill, signage photos)
   before opening the form. Never create a new profile to get around a suspension (LOC-022).

### 5. Reviews

1. Audit the request templates first. Practitioners saw review gating cause the largest
   wipeouts: all reviews removed and rankings still depressed a year later (LOC-035). A
   request that sends happy customers to the review link and unhappy ones to support
   discourages negative reviews, even when every customer receives it (SPM-094).
2. Google asks businesses to request reviews and reply, and states that reviews and
   positive ratings can improve visibility. Its Maps policy bans incentives of any kind,
   asking only selected customers, discouraging negative reviews, staff quotas, requests
   naming staff, pressure on the premises and conflicts of interest (LOC-010, SPM-085).
   Peer review swaps between businesses in one industry fall under the conflict of
   interest rule (SPM-094). Never propose rewards for reviews, disclosed or not (SDE-022).
3. Set the target from pace, not total. Practitioners recommend comparing the client's count
   and last eight weeks of reviews with the pack leaders, reporting the gap as a concrete
   target and aiming slightly above their pace (LOC-033).
4. Ask every customer the same way, once, automatically after every completed job, spread
   over the month (LOC-033). Practitioners observe that unusual volume (an event, a mass
   email, a QR push) leads to filtering, removals and review blocks of about 30 to 60 days
   (LOC-034). Make the request an automated step so no staff incentive is needed (LOC-082).
5. Ask for a review in the customer's own words about the job, never for keywords. The
   Maps policy forbids soliciting specific content (LOC-038).
6. Reply within about a day, admit the valid part, state what changed, avoid boilerplate,
   and do not reply to years-old negatives. Practitioners see no ranking effect from replies,
   but consumers read them (LOC-037).
7. Export reviews regularly. One analysis found about 2% of new reviews removed within a
   week, one-star reviews about three times as often. Use the missing-reviews support path
   with evidence (LOC-036, single source).
8. Track review counts per platform, not only on Google. Practitioners see assistants draw
   on Yelp, BBB, Apple Maps and Facebook, with different sources per model (AIS-046).
9. Review stars in structured data: Google's rules forbid self-serving reviews on
   LocalBusiness or Organization pages, reviews aggregated from other sites, and fake or
   undisclosed incentivised reviews (SDE-021). Self-serving stars on a local business are a
   grey tactic, black when ratings are invented (SPM-018). An on-site slider showing only
   reviews above a star threshold is grey while every review stays reachable (SPM-021).

### 6. The website

1. Google states that service businesses compete on service plus city and must say plainly
   what they offer and where. Put service and location in plain words on the service page
   before any content programme (INT-028).
2. Mirror the profile on the site, as practitioners recommend: profile name in the homepage
   title or H1, one page per real category and service with that wording, location pages
   matching the service areas, full name, address and phone in the footer (LOC-039).
3. Title of the page the profile links to, as practitioners recommend: primary category
   term and city, higher-value service first, never "Home" or only the brand (TTL-017).
   Practitioners who test long titles do not treat close variants of one concept after the
   visible part as stuffing (TTL-012). Several cities, several services or a phone number in
   one title is a grey tactic (TTL-064). Practitioners report gains from one capitalised
   superlative or claim. Use one at most, only when literally true and visible on the page.
   An unprovable claim, rating or award is invented data and black (TTL-032).
4. State trust facts (years in business, accreditations, awards), every served area and
   attributes in plain text, the same way as in directory fields. Write the opening lines of
   the homepage and service pages as accurate listing text (LOC-054).
5. Google states that LocalBusiness markup with address, geo, opening hours and the
   profile's data helps it connect site and business (LOC-012). A controlled study of 29
   lawn-care domains with 36 locations found no confident change in organic or Maps
   rankings (LOC-047, SDE-008). Implement it as hygiene, never as a ranking lever.
6. In very competitive markets, practitioners see the website's organic strength influence
   Maps rankings. Review profile and site authority together there (LOC-040).

### 7. Local keyword research and location pages

1. Start from the real services list. Treat a map pack or local organic results as proof of
   local intent and let the SERP decide whether a variant gets its own page or a section
   (LOC-042).
2. Localise a topic only where the answer changes by location (cost, season, regulation)
   (INT-027).
3. One page per real location with unique content (staff, directions, local services,
   reviews) is fine. Google's doorway policy names city pages for places without presence
   or distinct content (LOC-011, INT-077, LOC-077).
4. Location pages need demand or a real location, and data that truly varies (local rules,
   seasonal constraints, sub-districts, real local jobs). Merge suburb pages without demand
   or a Business Profile into the city page (LOC-043). Keep two locations in one city on one
   shared city page (LOC-029).
5. City and variant page programmes and keyword-named microsites are grey at best
   (INT-078, INT-079, CON-090, SPM-012). See Decision rules for the near-identical city page
   dispute (LOC-088).
6. Keyword domains (service plus city): one exact-match domain breaks no policy, but its
   ranking effect rests on one local SEO's observation. Never move a client to one for
   rankings alone (LOC-044). A set of keyword domains reusing the main site's template is a
   doorway pattern (SPM-060). Rank-and-rent and lead-generation sites that say who they are
   or show the real contractor's details are grey. They are black with invented businesses,
   profiles at addresses nobody operates from or staged verification. Safer: the client's
   own site and profile (LOC-083).

### 8. Citations and other platforms

1. Practitioners recommend a few real, indexed core profiles kept exact and current: the
   major directories, industry directories that rank for brand or category searches,
   chamber or registry. Bulk citation packages showed no pack effect in agency tests. Match
   hours, categories, services and prices too, fix large indexed directories first and
   recheck monthly (LOC-041).
2. Practitioners recommend setting up Bing Places, Apple Business Connect and Yelp once and
   keeping them identical to the Business Profile, noting that ChatGPT search draws on Bing
   (LOC-032). Accept directory listings only
   where people look for suppliers (LNK-024).
3. Keep brand facts identical across site, markup and profiles. After a material change,
   state it explicitly on the site (AIS-061, SDE-037).

### 9. Local links

1. Practitioners observe that links help local organic far more than the pack. Split a
   local link budget by where the client's leads come from (LNK-005).
2. Practical sources practitioners name: local club and nonprofit sponsorships, chambers and
   trade associations, community events, expert comment for local journalists tied to
   seasonal risks, and a priced list of relevant local directories (LOC-045).
3. Google states that a link given for a sponsorship, donation, free product or service is
   a paid link and needs `rel="sponsored"` or `rel="nofollow"` (LNK-069, SPM-051).
4. Plan only community work the client would do without a link, offer the story with facts
   and dates to local outlets, and count editorial links separately from donor listings
   (LNK-070, single accounts without data).
5. Google's spam policies treat excessive link exchanges and cross-linking partner pages as
   link spam. Keep links with complementary businesses few and editorial (LOC-046, LNK-086).
6. In audits, flag recurring clusters of followed links from donor, sponsor and partner
   pages and ask whether they were requested in exchange (SPM-051).

### 10. AI local results

1. Check the mobile SERP per core keyword. Google shows AI local results for some queries,
   and grid trackers do not report which layout appears. Measure AI local visibility
   separately (LOC-052).
2. Steady Demand's analysis of Gemini citations for about 1,500 local queries in 50 US
   metros found business websites made up about half of citations in its September 2026
   retest, and repeated queries reused only about 40 to 46% of cited domains. Write service,
   area and trust facts on the client's pages and judge AI visibility over many runs
   (LOC-055).
3. Hypothesis from practitioners: AI local results weigh third-party signals (awards, press,
   third-party reviews, accreditation) and trust facts on the site more, and keyword names,
   hours and proximity less (LOC-053). Test it with the client's data before acting on it.
4. List the platforms cited for service plus town prompts per model, check profile, review
   count and rating on each (AIS-046), and which review details answers quote (LOC-038).
5. Compare the order of AI local results with self-ranking lists on competitor sites and
   record matches. For the client, quote real awards from the awarding body instead
   (SPM-082, single case).

### 11. Diagnose a local ranking change

1. Split pack and organic first (BOT-024).
2. Suspect tracker poisoning when Maps grids stay flat while organic tracking drops. One
   vendor's data shows about 8% fake result pages from 2026-09-13. Signs: no local pack,
   businesses far from the searched place (MEA-039).
3. Around 25 to 27 October 2026 practitioners saw Maps shift toward proximity. Compare grid
   ranks of all competitors and the client's other listings before blaming a site or profile
   change, and report absolute coverage and rank relative to competitors side by side
   (LOC-049). One source saw dense clusters, listings with thousands of reviews and
   hidden-address service-area businesses lose most. Use competitor density as a hypothesis when
   explaining changes (LOC-051).
4. For erratic mobile organic ranks from mid-May 2026, check from several locations before
   calling it a loss (UPD-082, LOC-050).
5. For a sitewide fall in the June 2025, December 2025 or May 2026 core updates, check the
   publishing history for scaled AI content before page-level fixes. One agency reports no
   recovery for pruned sites in later 2026 updates (UPD-083, hypothesis).
6. Read the change against calls and leads before advising the client (MEA-069, MEA-074),
   and make no drastic change right after a ranking shift (LOC-018).

### 12. Competitor spam check

1. Check competitor profiles against Google's name, signage, department and practitioner
   rules (SPM-092). Recognise listing spam: keyword-stuffed names, several profiles per
   location, virtual offices, unstaffed addresses, lead-generation listings with
   exact-match names (SPM-087). Treat a name that reads like a search phrase, a short-term
   office leased for verification, or several profiles at one location differing only by
   service as the same pattern (SPM-091).
2. Recognise listing fraud: false hours, false categories, moved pins, duplicate profiles,
   staged verification, new profiles to shed reviews, coordinated edits. Signs: co-working
   suite numbers, no signage, rotating tracking numbers, implausible service areas
   (SPM-088). An address that toggles between shown and hidden without signage or staff is
   the same (SPM-090).
3. Recognise Maps reach built far from the base: unstaffed satellite offices, an office per
   city, county microsites, network links, service-area profiles at employees' homes. Ask
   for staffing and signage evidence before any new client location profile (SPM-093).
4. Recognise review manipulation: bursts against a slow cadence, identical wording naming
   staff, reviewer clusters across the same businesses, counts far above plausible customer
   volume (SPM-086). Recognise review pods and coordinated flagging (SPM-089). Recognise fake
   engagement: staged direction requests and calls, branded-search bots (SPM-096).
5. Spam reports have no settled track record. One practitioner saw reports against clear
   violations lead to removal within days. A local search vendor estimates local reports
   succeed perhaps 20% of the time. Report clear violations with URLs and dates, never
   promise an outcome, and re-check the reported pages with rank tracking after 30 days
   (SPM-105). Suggest a report for
   listing spam (SPM-087) and record competitor names that are not their real-world name
   (LOC-084).

## Decision rules

- **Keyword in the profile name (LOC-084, dispute).** Practitioners say yes: a vendor's
  correlation study of 1.4M+ listings found 2x to 5x more top-3 rankings for keyword names,
  and single-listing tests moved ranks. Google allows only the real-world name and can
  suspend. The vendor founder's 2026 retest on a service-area business moved nothing.
  Verdict: the effect is real but weakening and inconsistent, the policy is clear. Action: never add a keyword. A legal rename is only the grey tactic with
  human approval, in the order legal name, signage, licence, website, citations, profile,
  compared on grids for at least eight weeks (LOC-079, SPM-019, INT-080).
- **Show the address of a service-area business? (LOC-085, dispute).** Practitioners see
  hidden addresses rank weaker on small evidence (LOC-018). Google ties a shown address to
  signage and customers received in listed hours. Action: keep it hidden unless the business
  can receive customers there under signage, otherwise propose a real, staffed office as a
  project and compare grids for eight weeks after it opens.
- **Keep or replace the profile after a rebrand or acquisition (LOC-086, dispute).** A vendor
  advises staged renaming. Google treats a material change as a new business. Google's rule
  wins. Classify the change first. Staging edits to slip past checks is black.
- **Phone or answering-service hours as opening hours (LOC-087, dispute).** An agency reports
  extended or 24/7 hours with an answering service winning the openness boost. Google asks for
  regular customer-facing hours and none for appointment-only businesses. Verdict: the openness
  effect is real, the tactic misleads searchers. Hours are true only when the business takes and serves
  jobs then (dispatch, emergency crews). Phone-only hours shown as opening hours are black
  (SPM-020).
- **Near-identical city pages (LOC-088, CON-090, dispute).** One agency's internal test
  favoured them. Google's doorway policy names them, and newer observations side with Google
  at scale. Action: a few pages with real local proof, merge or noindex the rest, and check
  indexing of the set in the site audit.
- **Secondary categories (LOC-004 versus LOC-014).** Google asks for as few as needed.
  Practitioners add every truthful one and see no dilution. Both hold because Google's wording
  targets keyword categories. Never add a category the business is not.
- **The two-hour service area (LOC-005 versus LOC-017).** Google states about two hours.
  Practitioners call it a myth and blame overlap for suspensions. Stay within two hours anyway
  and keep sister profiles non-overlapping.
- **Sponsorship links (LNK-069).** Google states they need `rel="sponsored"` or
  `rel="nofollow"`. Practitioner advice that treats them as followed links contradicts the
  policy. Follow the policy (LNK-086).
- **Grey tactics (SPM-002).** Never a default and never executed alone. Describe one only for a
  hard niche where the white plan visibly falls short, with the risk note (what it is, when it
  is used, how hard and how often Google acts, the safer alternative first), and act only after
  written human approval. Local grey tactics: a legally registered keyword name at a staffed
  location (SPM-019), a second real, staffed office opened mainly for an address, seasonal
  category switching, services listed as products, branch descriptors in chain names,
  labelled appointment-only phone hours (SPM-020, LOC-079), a star-threshold review slider
  (SPM-021), department listings (LOC-080), platform-tuned review requests asked of every
  customer the same way (LOC-081), a flat reward for staff following the ask-everyone procedure
  (LOC-082), disclosed rank-and-rent sites (LOC-083), city and variant page sets (INT-078,
  SPM-012), keyword-named lead-generation domains and city microsites (INT-079), multi-city titles (TTL-064) and link exchanges (LNK-086). For seasonal
  categories the safer route keeps both with the main revenue service as primary all year
  (LOC-079).
- **Black, recognition only.** Invented businesses, unstaffed offices, false hours, categories
  the business is not, review gating, paid or incentivised reviews, staff review contests,
  keyword names that are not the legal name in use, and pages claiming offices or work that do
  not exist (LOC-081, LOC-082, LOC-083, SPM-019, SPM-020, SPM-085, SPM-086, CON-090). Never recommend or carry them out.

## Output

Hand back:

1. Two verdicts: local pack and local organic, each with the data seen and its date window.
2. The profile audit as a table: field, current value, rule ID, tier, finding, action.
3. A ranked list of recommendations. Each carries:
   - what changes, in plain words, and where (profile field, page, platform)
   - topic, rule ID and tier, with tier wording ("Google states", "practitioners
     recommend", "hypothesis to test")
   - the data seen (grid scans with date and time window, reviews, calls, Search Console)
   - expected effect sized on calls and leads where possible, never as a promise
   - the verification window from the rule (two to four weeks for a profile field, four weeks
     for a linked-page switch, eight weeks for a rename or a new office) and the measure
     (grid share of top three, mobile organic grid, calls)
4. Review gap: client and pack leaders, count and last eight weeks, target pace.
5. Competitor spam findings with evidence and a suggested report, kept apart from the client
   plan.
6. Grey tactics, if any, in a separate section with the full risk note and "needs human
   approval".
7. Missing data and the decisions it blocks.

## Rules this skill applies

- AIS: AIS-046, AIS-061
- BOT: BOT-020, BOT-021, BOT-022, BOT-024
- CON: CON-090
- INT: INT-013, INT-027, INT-028, INT-077, INT-078, INT-079, INT-080
- LNK: LNK-005, LNK-024, LNK-069, LNK-070, LNK-086
- LOC: LOC-001, LOC-002, LOC-003, LOC-004, LOC-005, LOC-006, LOC-007, LOC-008, LOC-009, LOC-010, LOC-011, LOC-012, LOC-013, LOC-014, LOC-015, LOC-016, LOC-017, LOC-018, LOC-019, LOC-020, LOC-021, LOC-022, LOC-023, LOC-024, LOC-025, LOC-026, LOC-027, LOC-028, LOC-029, LOC-030, LOC-031, LOC-032, LOC-033, LOC-034, LOC-035, LOC-036, LOC-037, LOC-038, LOC-039, LOC-040, LOC-041, LOC-042, LOC-043, LOC-044, LOC-045, LOC-046, LOC-047, LOC-048, LOC-049, LOC-050, LOC-051, LOC-052, LOC-053, LOC-054, LOC-055, LOC-075, LOC-076, LOC-077, LOC-079, LOC-080, LOC-081, LOC-082, LOC-083, LOC-084, LOC-085, LOC-086, LOC-087, LOC-088
- MEA: MEA-039, MEA-053, MEA-060, MEA-069, MEA-074
- OPP: OPP-013, OPP-048
- SDE: SDE-008, SDE-021, SDE-022, SDE-037
- SPM: SPM-002, SPM-012, SPM-018, SPM-019, SPM-020, SPM-021, SPM-051, SPM-060, SPM-074, SPM-082, SPM-085, SPM-086, SPM-087, SPM-088, SPM-089, SPM-090, SPM-091, SPM-092, SPM-093, SPM-094, SPM-096, SPM-105
- TTL: TTL-012, TTL-017, TTL-032, TTL-064
- UPD: UPD-082, UPD-083

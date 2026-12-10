---
topic: structured-data-and-entities
title: Structured data and entities
summary: Which schema types still yield rich results, what was retired, what markup does and does not do for rankings and AI answers, product variant and feed consistency, and how to build a stable entity with Organization, sameAs, an entity home and corroborating profiles.
last_reviewed: 2026-12-06
---

# Structured data and entities

Read this before you add, change or remove structured data, or before you promise a
rich result or a knowledge panel to anyone. Black markup tactics (markup for content that
is not on the page, invented reviews, authors or offers, misrepresented page types) are
recognition knowledge in spam-and-risk only.

## Principles: what Google states

- `SDE-001` Google states that structured data must describe content that is visible on the page and true. Marking up hidden, misleading or irrelevant content violates the guidelines and can cost rich result eligibility through a manual action. [A; S4]
- `SDE-002` Google states that valid markup makes a page eligible for a rich result and never guarantees one. Google decides per query and device. [A; S1, S4]
- `SDE-003` Google states that structured data is not required for AI Overviews or AI Mode and that no special schema exists for them. [A; S9]
- `SDE-004` Google supports JSON-LD, Microdata and RDFa and recommends JSON-LD. Errors on required properties make markup ineligible, while warnings on recommended properties do not. Validate with the Rich Results Test before release and watch the rich result reports in Search Console after release. [A; S4]
- `SDE-005` Google renders structured data injected with JavaScript unless critical resources fail to load. [A; S33]
- `SDE-006` Google's Discover documentation names no special markup for getting into Discover. Do not add Article markup for that reason. [A; S41]

## What markup does in practice

- `SDE-007` Structured data acts through rich results and the clicks they earn, not as a general ranking signal. A split-testing platform sees markup effects through rich snippets rather than classic rankings, and a German agency saw no change after adding Article markup and finds Article, Organization and BreadcrumbList add little in Google. Expect click-through effects where a rich result shows, never ranking jumps, and measure CTR per page in Search Console performance data. [C; S17, S24]
- `SDE-008` LocalBusiness markup does not move Google rankings. In a controlled study of 29 lawn-care domains with 36 locations (all markup removed, five-week reset, then LocalBusiness markup on the test group's homepages for five more weeks, one-tailed t-test at a 90% threshold) Google organic, mobile, Bing and Maps rankings showed no confident change, and an agency's repeated tests found the same. Implement it as hygiene that states the business facts once. [B; S14, S15]
- `SDE-009` Markup is not an AI visibility lever. A citation study (1,885 pages that added JSON-LD against 4,000 matched control pages, about seven months) found no meaningful change in AI Mode or ChatGPT citations and a small decline in AI Overviews, and several practitioners with their own tool data see no link between schema types and AI citations. Correlations showing cited pages carry more schema (nearly 3x in that study, FAQPage pages cited about 1.5x in a German tool provider's study) reflect content and site type, as the provider itself says. Put facts for AI answers in visible text. [B; S15, S16, S18, S20, S21]
- `SDE-010` Live LLM fetchers mostly read visible text. Practitioners report that many strip markup or read JSON-LD as plain text and that many non-Google crawlers miss client-side markup. Put structured data in the server-rendered HTML where possible and make every fact in it visible on the page too. [D; S14, S22]
- `SDE-011` Validators check syntax, not truth. Audits keep finding valid markup with wrong content: an author field holding a whole biography, a German name on an English page, prices that differ from the visible offer, two Product blocks on one page with different aggregate ratings. Check a sample of marked-up pages against the rendered page in the site audit, not only in the Rich Results Test. [C; S17, S24]
- `SDE-012` Plugins and template releases break product markup silently. Check the product and merchant listing reports in Search Console monthly and after every release. [C; S16]

## Types that still yield rich results (as of 2026-12-06)

- `SDE-013` The search gallery lists: Article, Breadcrumb, Carousel (with Recipe, Course list, Restaurant or Movie), Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, Video. Re-check the gallery before each plan, because the list keeps shrinking. [A; S1]
- `SDE-014` Google states that product snippets and merchant listings use price, availability, shipping and return policy markup, which must match the visible offer. [A; S10]
- `SDE-015` Google documents variants with `ProductGroup` (`hasVariant` or `isVariantOf`, `variesBy`, `productGroupID`), each variant with a unique ID and a URL that preselects it. On single-page setups the group gets one canonical `url`, on multi-page setups the full group repeats on each variant page without a group `url`. Older advice (one canonical variant describing all) predates this. [A; S35]
- `SDE-016` Google supports return and shipping policies at Organization level for shop-wide rules and at offer level for exceptions, and requires `returnPolicyCountry` for `MerchantReturnPolicy`. [A; S3, S36]
- `SDE-017` A Google shopping engineer advises using both markup and a Merchant Center feed, with the feed controlling how fast prices refresh. [A; S34]
- `SDE-018` Treat page, markup and Merchant Center feed as one data set: shop agencies see it now feed Shopping grids, Lens, AI Mode and shopping agents, and Merchant Center can pull data from the site, so a mismatch spreads. Keep the three identical. [C; S24, S26, S27]
- `SDE-019` Audit feed completeness before blaming rankings: shops often send only part of the range because the ads team excludes cheap or low-stock items (one shop missed about 1,400 products). Submit the full range for free listings even without ads. [C; S27]
- `SDE-020` A practitioner panel reported that from October 2026 the redesigned shopping units in the EEA are filled from crawled web data rather than feeds, which would make on-page product data and markup matter more there. Keep feeds running and recheck EEA SERPs before planning around it. [D; S27]
- `SDE-021` Google's review snippet rules: no self-serving reviews on LocalBusiness or Organization pages, no reviews aggregated from other sites, review text and rating visible on the marked-up page, and since July 2026 no fake and no undisclosed incentivised reviews. Google recommends accepting only ratings with a comment and an author name. [A; S3, S8]
- `SDE-022` Google's review snippet rule excludes only undisclosed incentivised reviews, while its Maps policy bans incentives for reviews outright. Never propose rewards for reviews, disclosed or not, and mark up only reviews collected without them. [A; S8, S37]
- `SDE-023` Breadcrumb rich results show on desktop only since January 2025. Keep the markup for structure. [A; S3]
- `SDE-024` Dataset markup now serves Dataset Search only, not general Search results. [A; S3]

## Retired or restricted (do not promise these)

- `SDE-025` FAQ rich results stopped appearing on 2026-05-07, after being limited to authoritative government and health sites in 2023. The documentation was removed on 2026-06-15. FAQ markup no longer produces a SERP feature. [A; S3]
- `SDE-026` HowTo rich results ended in 2023. [A; S3]
- `SDE-027` The sitelinks search box ended on 2024-11-21. Existing markup does no harm and need not be removed. [A; S7]
- `SDE-028` Retired in the June 2025 simplification and removed from the docs on 2025-09-09: course info, claim review (fact check), estimated salary, learning video, special announcement, vehicle listing. Practice problem was removed on 2026-01-06. [A; S2, S3]
- `SDE-029` Google states that unsupported markup does not hurt rankings. Remove it only when it is wrong or costs maintenance. [A; S2, S7]

## Entities and identity

- `SDE-030` Google states that Organization markup on the homepage or an about page helps it understand the organization: name, legal name, logo, url, contact points, address and identifiers. [A; S5]
- `SDE-031` Google states that `sameAs` lists pages that clearly refer to the same organization or person (official social profiles, Wikidata, Wikipedia, industry registries). Include only profiles you control or that are authoritative, current and agree with your facts. [A; S5]
- `SDE-032` Google states that WebSite markup with `name` and `alternateName` on the homepage is the main way to influence the site name shown in results. [A; S6]
- `SDE-033` Google states that knowledge panels are generated automatically from sources across the web and data partners and update as that information changes. The subject or an official representative can claim a panel and then suggest changes, anyone can send feedback, and no way to request or buy a panel exists. Never promise a panel or a date for one, and have the client claim one once it exists. [A; S12]
- `SDE-034` Use the organisation's official name consistently: in the Knowledge Graph the entity is usually the legal organisation, rarely the product brand. State `legalName` and `name` in Organization markup, agree one spelling, and repeat one short factual description (about 150 words, fitting the shortest profile field) on the homepage, footer, press boilerplate and every profile. [C; S11, S23, S28, S29]
- `SDE-035` Use stable `@id` values for the organization, website and people, interconnect the JSON-LD blocks of a page into one graph, and connect related organisations explicitly (old and new brand, parent and child with `parentOrganization` or `subOrganization`, links from both sites, profile links, third-party confirmation). [C; S5, S25]
- `SDE-036` Build the entity on one owned entity home, usually a fact-rich About page: its first lines say in plain sentences who the entity is, what it does, for whom, where, since when and why it is credible, naming related entities a machine already knows (the city, the customer type), plus legal and transparency details (registration and VAT numbers, a privacy contact). Many brand homepages never say concretely what the company offers, so add a neutral descriptive block above the storytelling. Agencies find this does the job of a separate grounding page (see Disputes). [C; S5, S11, S19, S23, S28, S29]
- `SDE-037` Conflicting facts across the web (founding year, number of locations, old job titles, three founding dates on one site) make AI answers vary or repeat errors and are the most common reason brands fail to get a stable entity or get confused with namesakes. Find conflicts with a knowledge panel search, the Knowledge Graph Search API and a few AI prompts, resolve each fact in one place (for example a dated company-facts table on the About page) and keep names, addresses, prices, dates and authors identical across visible content, markup, feeds and profiles. [C; S11, S13, S23, S24, S26, S28]
- `SDE-038` Link from the entity home to every profile that corroborates it (LinkedIn, Crunchbase, Facebook, X, at least one review platform), let each profile link back, and list in `sameAs` only profiles whose facts agree. Withholding these outbound links to keep link equity is a common mistake. Check them on a schedule: one specialist saw a changed LinkedIn handle redirect for about a year and then return 404. Verify the links in the site audit. [C; S5, S11, S23, S29]
- `SDE-039` Author markup (Person with name and url to an author page) supports clear authorship. It does not create expertise that the page does not show. [C; S4]
- `SDE-040` Knowledge panels and entity recognition come from many sources. Markup alone does not create a panel. [C; S11, S23]
- `SDE-041` A Knowledge Graph machine ID is not a knowledge panel. Practitioners get an ID fairly easily (a Wikidata item almost always yields one), while a visible, filled panel follows branded search demand and corroboration, and a duplicate ID was reportedly merged 4 to 6 weeks after both were listed as one entity in `sameAs`. A missing panel also does not prove that no entity exists, because Google decides per query. Look the name up in the Knowledge Graph Search API (IDs, descriptions, result score), which Google calls unsuitable for production-critical use and is moving to Cloud Enterprise Knowledge Graph, so use it for manual checks. The main sources here sell panel services. [D; S11, S13, S23]
- `SDE-042` A brand name made only of generic words often gets no panel on brand searches, and Google then shows competitors for the brand query. For names shared with better-known people or companies, Google prefers the more notable or better-documented entity. Recommend one distinctive word in new brand names, and add distinguishing facts (role, place, subject area) to the entity home and profiles of existing ones. [C; S11, S32]
- `SDE-043` Self-declared facts on the site and owned profiles can be enough for a panel, but one entity specialist finds such panels unstable. Third-party descriptions (press coverage, podcast show notes using the agreed wording) make them stick, so ask hosts and partners to use the client's one-sentence description. He reports about four to five months to a panel for a clean new company, about nine months for an established one with an inconsistent footprint, and finds people easier than companies. These are his cases, not a forecast. [D; S11]
- `SDE-044` The same specialist writes conclusions out ("therefore an SEO expert") because he assumes the models that ground answers reason little, and warns that brand names made of common words lose their proper-noun reading, especially at the start of a sentence. Keep capitalisation consistent and check the text with an entity analysis tool before publishing. [D; S11]
- `SDE-045` Knowledge panel edit suggestions are usually rejected. Changing how Google describes an entity works by changing the documents about it over months: a new or corrected entity home, consistent profiles, third-party sources on the intended topic. [D; S12, S25]

## Agent rules

- `SDE-046` Only add a type the gallery lists, for content that is on the page, and record which rich result you expect and how you will check it (CTR per page before and after). [C; S1]
- `SDE-047` Never mark up reviews, ratings, prices, authors or credentials that the page does not show or that are not true. [A; S4]
- `SDE-048` Do not plan new FAQ, HowTo or other retired markup to win SERP space. If the content helps users, keep it as content. [A; S3]
- `SDE-049` Never sell markup as a ranking or AI visibility lever. The LocalBusiness markup test is summarised the same way in local-and-international. [C; S15]

## Grey tactics (only with human approval)

The risk notes for these live in spam-and-risk under Grey tactics, and the black
boundary there too. Entity-specific detail only:

- `SDE-050` Real third-party reviews copied into own review markup (software review platforms, embedded Maps reviews) or aggregate stars on category and listing pages are against the review snippet rules: lost stars or a structured data manual action, enforcement reported as weak, black once ratings are invented or untraceable. Wikidata items and Wikipedia articles for the client are used to get a Knowledge Graph ID or panel, but Wikidata deletes items for non-notable entities quickly, which makes later attempts harder, and paid Wikipedia editing is allowed only with disclosure. Safer: first-party product reviews collected and marked up on the product page, and earned press coverage before any entry, then let volunteers create it. [D; S8, S23, S38, S39]

## Disputes and unsettled questions

- `SDE-051` Does structured data help AI visibility?: one controlled study saw LocalBusiness markup lift ChatGPT positions by about 3.3 places (92.9% confidence) and ChatGPT share of voice by about 10 points (91.5%), Bing has said markup helps Bing and Copilot, and a German tool provider's correlation shows FAQPage pages cited about 1.5x. Google states that no special schema is needed for its AI features, a larger controlled comparison found no meaningful citation lift in AI Mode or ChatGPT, several practitioners with tool data see no link, and a well-known technical SEO argues LLMs do not use schema at all. Verdict: for Google's AI features the second side is stronger. For ChatGPT and Bing no settled truth: two studies point in different directions and both are small or bounded (the larger one covered only pages already heavily cited). Agent action: implement markup for rich results and entity clarity, never as an AI promise. If a client wants to know, take a baseline of at least 20 runs per prompt in AI visibility tracking, add markup to half of comparable pages or locations, and compare after six to eight weeks. [C; S9, S14, S15, S16, S18, S20, S21]
- `SDE-052` Does structured data improve rankings?: an agency founder saw e-commerce rankings rise after adding review markup (unsure whether star CTR caused it), a German agency claims immediate gains, and a test panel reports pages holding only markup and no visible content ranking on test sites. Google states markup enables rich results, and the controlled LocalBusiness study and split-test experience show no ranking effect. Verdict: the second side is stronger. The star-CTR path is plausible where review stars still show, and the markup-only test pages are a lab effect that breaks the guidelines. Agent action: plan markup for eligible rich results only and judge it by CTR in Search Console performance data. [B; S4, S15, S22, S24, S31]
- `SDE-053` Separate grounding page or a strong About page?: the concept's author reports AI answers changing within about two days on one site, his own speaker calls the mechanism plausible but unproven, and a German agency proposes one sober fact page per entity, also in English. Agencies and a tool provider's guest find a fact-rich About page does both jobs, and Google's AI guide asks for no special formats. Verdict: no evidence that a separate page beats a good About page. Use a separate page only against ambiguity (same-name companies). Agent action: improve the About page and main pages first, and measure AI descriptions of the brand before and after over at least four weeks with AI visibility tracking. [C; S9, S19, S29, S30]

## Sources

Kind sets the highest tier a source can carry: `official` up to A, `study` up to B,
`practitioner` and `opinion` up to C or D. "Tiers" lists the tiers of the rules that cite
the source. Video links jump to the cited minute.

| ID | Kind | Tiers | Date | Title | Publisher or channel | Link |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | official | A, C | 2026-12-01 | Structured data markup that Google Search supports (search gallery) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) |
| S2 | official | A | 2025-06-12 | Simplifying the search results page | Google Search Central Blog | [link](https://developers.google.com/search/blog/2025/06/simplifying-search-results) |
| S3 | official | A | 2026-11-18 | Search Central documentation changelog (FAQ end 2026-05-07, practice problem and dataset 2025-11-05 and 2026-01-06, retired types 2025-09-09) | Google Search Central | [link](https://developers.google.com/search/updates) |
| S4 | official | A, B, C | 2026-12-01 | General structured data guidelines | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) |
| S5 | official | A, C | 2026-12-01 | Organization structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/organization) |
| S6 | official | A | 2026-12-01 | Influence your site name in search results | Google Search Central | [link](https://developers.google.com/search/docs/appearance/site-names) |
| S7 | official | A | 2024-10-21 | Sitelinks search box is going away | Google Search Central Blog | [link](https://developers.google.com/search/blog/2024/10/sitelinks-search-box) |
| S8 | official | A, D | 2026-07-24 | Review snippet structured data (incl. fake and undisclosed incentivized reviews) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) |
| S9 | official | A, C | 2026-05-15 | Optimizing your website for generative AI features on Google Search | Google Search Central | [link](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| S10 | official | A | 2026-07-07 | Merchant listing structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) |
| S11 | practitioner | C, D | 2026-08-27 | How to Get a Google Knowledge Panel in 3 Months (Jason Barnard) | Edward Sturm | [link](https://www.youtube.com/watch?v=mXOFIx1Hvto&t=426s) |
| S12 | official | A, D | 2026-12-01 | About knowledge panels | Google Knowledge Panel Help | [link](https://support.google.com/knowledgepanel/answer/9163198) |
| S13 | official | C, D | 2026-12-01 | Knowledge Graph Search API | Google for Developers | [link](https://developers.google.com/knowledge-graph) |
| S14 | practitioner | C, D | 2026-06-09 | AI Search Data in GSC, Schema for LLMs & GBP Video Verification, E34 The Whitespark Local Update | Whitespark | [link](https://www.youtube.com/watch?v=bDUpeuUJ3lE&t=426s) |
| S15 | study | B, C | 2026-06-26 | To schema or not to schema: marketers finally have an answer (Evergrow controlled LocalBusiness study, 29 domains, and Ahrefs JSON-LD citation study, 1,885 vs 4,000 pages) | CMSWire | [link](https://www.cmswire.com/digital-experience/to-schema-or-not-to-schema-marketers-finally-have-an-answer/) |
| S16 | practitioner | C | 2026-11-05 | SEO/GEO Monthly Review October 2026: The Most Important SEO News | SISTRIX | [link](https://www.youtube.com/watch?v=0hS1bfw9yA8&t=122s) |
| S17 | practitioner | C | 2025-10-27 | Markup Audit: Was? Wie? Welche Tools? [Search Camp 394] | Bloofusion | [link](https://www.youtube.com/watch?v=D2cv9hFPPOY&t=428s) |
| S18 | practitioner | C | 2025-08-25 | AI-Suchmaschinen: Helfen strukturierte Daten wirklich? [Search Camp 385] | Bloofusion | [link](https://www.youtube.com/watch?v=ftsPc67svi4&t=244s) |
| S19 | practitioner | C | 2026-06-25 | Das SEO/GEO-KI-Playbook 2026 für B2B-Unternehmen | Bloofusion | [link](https://www.youtube.com/watch?v=uwvHSWU0cW4&t=489s) |
| S20 | practitioner | C | 2026-11-25 | OVERRATED: The Worst AI SEO Advice Ever | Nathan Gotch | [link](https://www.youtube.com/watch?v=rBcXsRE6LwI&t=426s) |
| S21 | practitioner | C | 2026-05-13 | Technical SEO for AI: Robots.txt, GPTBot & llms.txt Explained, AEO Course by Ahrefs | Ahrefs | [link](https://www.youtube.com/watch?v=RyJYGpVyl0o&t=363s) |
| S22 | practitioner | C, D | 2026-10-19 | Is Schema Important for SEO? If So, What Does It Do? (James Dooley interviews Dixon Jones) | James Dooley | [link](https://www.youtube.com/watch?v=3ep5YqRkTzU&t=60s) |
| S23 | practitioner | C, D | 2026-11-08 | How to Create a Company Google Knowledge Panel (James Dooley interviews Paul Truscott) | James Dooley | [link](https://www.youtube.com/watch?v=BoHg6Z6HBEs&t=669s) |
| S24 | practitioner | C | 2024-07-30 | SEO Split Testing The Factors Revealed By The Google Algorithm Leak | iPullRank | [link](https://www.youtube.com/watch?v=wir1ui7eEjs&t=2867s) |
| S25 | practitioner | C, D | 2024-02-16 | Doubling Traffic with a Fresh Domain Migration - Ranking Signal Transfer SEO Case Study | Koray Tuğberk Gübür | [link](https://www.youtube.com/watch?v=M_6QoZk5ydY&t=610s) |
| S26 | practitioner | C | 2026-10-10 | How to Coordinate AI Search Optimization Across Marketing Teams | Crawling Mondays | [link](https://www.youtube.com/watch?v=emZDDYrdaCw&t=1336s) |
| S27 | practitioner | C, D | 2025-10-14 | Next Level E Commerce SEO Extended: Von AI Mode bis ChatGPT Shopping (Michael Müller) | OMT | [link](https://www.youtube.com/watch?v=Kp7qBl_xKq4&t=1584s) |
| S28 | practitioner | C | 2025-06-01 | Googles geheimes Gehirn: Den Knowledge Graph für Dich nutzen (Benny Windolph), OMT Podcast #263 | OMT | [link](https://www.youtube.com/watch?v=T8-0kiUKqmw&t=1025s) |
| S29 | practitioner | C | 2026-07-28 | Who are you to Google & AI? How entity optimization works (Maximilian D. Muhr) | SISTRIX | [link](https://www.youtube.com/watch?v=Q-9VsDbLLSo&t=307s) |
| S30 | practitioner | C | 2026-08-15 | Grounding Pages for AI & SEO: How to Help AI Better Understand Your Website | Seokratie | [link](https://www.youtube.com/watch?v=wik2hnVh4FA&t=30s) |
| S31 | practitioner | C | 2024-09-10 | SEO Fight Club Ep 257: Google Leaks, Semantic Triples, Entities (markup-only test pages) | SEO Fight Club | [link](https://www.youtube.com/watch?v=L8QxfP-H1S8&t=4413s) |
| S32 | practitioner | C | 2025-08-20 | Why Your Local SEO Rankings Dropped (And How To Fix It), generic names segment | Sterling Sky | [link](https://www.youtube.com/watch?v=QJU3-nCUbvQ&t=913s) |
| S33 | official | A | 2024-07-11 | Rendering JavaScript for Google Search, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=735s) |
| S34 | official | A | 2024-09-05 | Let's talk shopping markup, Search Off the Record | Google Search Central | [link](https://www.youtube.com/watch?v=uYGPMvCqUPU&t=429s) |
| S35 | official | A | 2026-12-06 | Product variant structured data (ProductGroup, Product) | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/product-variants) |
| S36 | official | A | 2026-12-06 | Merchant return policy structured data | Google Search Central | [link](https://developers.google.com/search/docs/appearance/structured-data/return-policy) |
| S37 | official | A | 2026-12-06 | Prohibited and restricted content (fake engagement) | Google Maps user contributed content policy | [link](https://support.google.com/contributionpolicy/answer/7400114) |
| S38 | practitioner | D | 2025-03-04 | 21 SEO Habits Killing Your Rankings | Nathan Gotch | [link](https://www.youtube.com/watch?v=2zINp9b6HCs&t=1579s) |
| S39 | practitioner | D | 2026-09-17 | In a Nutshell: The SEO Strategy Workshop, A Website Under the SEO Magnifying Glass | Bloofusion | [link](https://www.youtube.com/watch?v=fsnkuynk1MM&t=968s) |
| S41 | official | A | 2026-12-06 | Get on Discover | Google Search Central | [link](https://developers.google.com/search/docs/appearance/google-discover) |

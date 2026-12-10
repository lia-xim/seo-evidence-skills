---
name: seo-content-plan
description: Plans and briefs new SEO content from search demand, the live results page and the site's own data. Decides whether a page should exist at all, which intent and format it serves, what it must add over the ranking pages, how much depth and first-hand evidence it needs, how AI-assisted drafts are reviewed and how fast pages go live. Use when someone asks for a content plan, a content calendar, a content brief, new blog or landing page ideas, comparison or alternatives pages, programmatic or city pages, AI-written articles, content for AI Overviews or ChatGPT answers, or "what should we write next".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Plan new content

This job decides which new pages a site should publish and writes a brief that makes each one worth ranking. The common mistake is to plan by volume: one page per keyword variant, a weekly quota, or a batch of AI articles. The rules below point the other way: one page per intent that adds something the ranking pages lack, published at the pace a human can review.

## Knowledge

Read these topics of the `seo-knowledge` skill before you plan:

- `search-intent-and-keyword-strategy` and `content-quality` for every plan.
- `cannibalization` before you decide that a query needs a new page.
- `opportunity-sizing` before you rank the pieces.
- `ai-search-and-geo` when the plan targets AI Overviews, AI Mode or assistant answers.
- `spam-and-risk` before you propose variant pages, AI at scale or an own "best X" list.
- `local-and-international` for location pages and translations.
- `internal-linking-and-architecture`, `indexing-and-crawling` and `measurement-and-experiments` for launch and verification.
- `titles-and-snippets` for seasonal pages and term placement, `links-and-authority` for linkable assets, `structured-data-and-entities` and `technical-performance` for authorship markup, collapsed content and video.
- `bottleneck-and-foundations` to decide whether content is the lever at all, and `algorithm-updates-log` when the site lost traffic in a dated window.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

## Data you need

- Search Console performance data: page by query rows, 12 to 16 months of weekly clicks for seasonal topics, and brand queries with their modifiers.
- Page indexing report and URL Inspection for the indexed share per template.
- Keyword research data: volume, trend, SERP features. Competitor data: the queries and pages competitors rank for, and their sitemaps.
- The live SERP for every target query, signed out, at the target location.
- Rank tracking for target and branded queries. AI visibility tracking for priority prompts, with the sub-queries assistants show.
- A crawler for the site inventory, internal links and near-duplicates. Backlink data for linkable assets.
- Analytics for conversions per page. The site's change log and publishing history.
- Owner input: sales and support questions, what the business can serve, who can write and review, and what first-hand material exists (data, tests, photos, cases).

When data is missing, say which decision it blocks and plan nothing that depends on it. Without demand data, follow step 1.1. Without a live SERP check, a page has no confirmed intent and stays a hypothesis. Without owner input on first-hand material, the brief lists it as an open request, never as invented content.

## Method

### 1. Check that content is the right lever

1. Confirm search demand. Practitioners commonly observe that established product types almost always have demand and new categories often do not. With no measurable demand, say so and propose a problem-led topic set or a short paid test instead of a content plan (OPP-012).
2. Find the content bottleneck in the site's data: queries with demand that no own page serves, and impressions that land on a page of the wrong type for the intent (BOT-014). New pages from this gap analysis lead the content work, one page per intent (BOT-026).
3. Compute the click concentration per page before planning more pages of a type that has never earned traffic (MEA-077).
4. Search Search Console and the site for an existing page with the same intent. Practitioners recommend improving it, which is usually the better move (CAN-040).
5. Check the indexed share per template. When it is falling, investigate before adding pages (IDX-065).
6. Mine competitors. A competitor's sitemap shows which page types and topics it invests in, not which earn traffic, so confirm demand per topic with keyword data (INT-072). Turn each missing topic into queries, check volume and intent, and plan one own page per intent that adds own data, a worked example, a tool or a clearer answer. Never copy or paraphrase a competitor's text, structure, images or examples. Google states that scraped and reworded content violates its spam policies (INT-074). Never generate one page per competitor URL (INT-075).
7. Leave out topics outside the business profile and queries for a competitor's brand or product names (INT-076). Google names trending topics outside the site's expertise as a search-first warning sign, next to writing to a word count and summarising others without adding value (CON-003). One consultant suggests growing a site around one central topic and expanding only through topics that bridge from it. Treat it as a hypothesis (BOT-033).
8. Do not plan content for cadence. When a site lost queries after a long publishing pause, check whether competitors added fresher pages and answer that gap (BOT-063, CON-094).

### 2. Choose the order of work

1. Work one cluster at a time, bottom of the funnel first (brand, pricing, reviews, "best X for Y", alternatives, versus). Practitioners recommend sprints of about 30 to 90 days with one focus cluster, moving on when it shows clicks (BOT-034).
2. On a new site, publish the core service or category pages at launch, then build clusters one at a time, starting with precise long-tail queries (INT-084).
3. When the site lacks authority for a competitive term, plan closely related, easier pages first from queries an existing page already gets impressions for, then link them to the target with descriptive anchors (ARC-051).
4. Where keyword tools have little data, publish one focused page or a small cluster (practitioners name about 10 to 15 pieces on one subtopic), read which pages gain impressions within weeks, and invest there. Every page must help on its own (INT-033).
5. Focused answer pages for specific People also ask questions can rank with little authority. Publish them in small batches, link the winners to conversion pages and use their queries to decide which sections to expand (CON-067).
6. For a brand-new topic on an established domain, one source reports pages ranking within hours and competitor-based content tools misleading because the SERP is not yet about the topic. Publish a useful page early and read Search Console after a few days, as a test (INT-038).

### 3. Read intent and format from the live SERP

1. Classify intent from the top three results and the SERP features, signed out at the target location, not from the query wording or tool labels. Store format, page type and angle of the top three per query (INT-001).
2. Note the dominant format: guide, list, product or category page, tool, video, forum thread, local listing. Practitioners commonly observe that a page in the wrong format rarely ranks (INT-004).
3. In a mixed SERP, serve the dominant interpretation, else a common one, else the format where weaker sites rank, else drop the query. Name the choice and the reason (INT-005).
4. Plan the asset the SERP asks for. A local pack needs a Business Profile, a video carousel needs a video (INT-013). Google states a video is indexed only on a watch page whose main purpose is that video (PRF-035). One data set shows YouTube among the most cited domains in AI Overviews, so video can be a route into AI answers where it fits the topic (AIS-018).
5. Google states shopping intent includes research queries that compare products. Plan comparison and buying-guide pages as part of the commercial set (INT-006). Where commercial queries show guides, forums and video, group queries by product line and record the winning formats per group (INT-007).
6. A blog-dominated SERP for a buying query: one source reads it this way. If product or service pages already target it and rank below the posts, the intent is weaker than assumed. If none does, a landing page may outrank the posts. Treat both readings as hypotheses and test them (INT-008).
7. Use wording heuristics (plural lists, costs, "best X for a need") only as a first-pass hypothesis and confirm each keyword against the live top 10 (INT-009).
8. Google states negation remains hard for its systems. Do not build a page around "X without Y" before checking that the SERP honours the negation (INT-003).
9. For tool and calculator ideas, check each query for an AI Overview and a built-in Google tool (OPP-058, see Decision rules).

### 4. Set one page per intent

1. One primary intent per URL. Variants, synonyms and sub-questions go on the same page (INT-023). Google states pages need not be written for every phrasing of a long query. Treat phrasing variants as one page unless the SERP differs (INT-024).
2. Close synonyms belong on one page. Build a separate page only when the results for the variant differ and companies, not directories, rank dedicated pages (CAN-020).
3. Prefer one strong page over several thin pages that split an intent (CON-033). Google states its scaled content and doorway policies cover sets of pages made for keyword variants (CON-088).
4. Hub or separate variant pages: one source reports a hub with variants as H2 sections winning the head term and dedicated pages winning the long tail, rarely both on one site. Check which form the current results reward before you choose (CAN-019).
5. For a part that fits many models, start with one page listing the compatible models and split only when demand and unique content justify it. One source reports near-identical pages per model folded together like scaled content (INT-068).
6. Build landing pages for needs and use cases, not only features. Combine categories with filter attributes only where the combination has demand and enough products, and keep thin combinations non-indexable (INT-029).
7. Keep a short transactional intro on category pages and put the long guide in the magazine, or the category starts competing with the article (CAN-016).

### 5. Plan the commercial and brand set

1. A commercial query set covers reviews, pricing, competitor names, alternatives, comparisons and the buyer situations the offer solves, under a crawlable hub. Start with queries no page in the SERP targets directly (INT-051).
2. Practitioners recommend prioritising bottom-of-funnel pages (product, alternatives, comparison, buyer-situation) for AI visibility too (AIS-066). For commercial sites they name structured answers to why the product fits each use case, industry and edge case as the strongest content work, one substantial page per core situation the business can serve (CON-066).
3. Practitioners observe that comparison and alternatives pages often carry more traffic value than a broad "what is" guide of similar effort. Put the feature, price and review comparison early and keep every claim verifiable. Compare traffic value per URL in the site's data before shifting writing time (CON-070).
4. Practitioners report that only honest comparison pages hold up: use the competing products, say where they are better, state the relationship, do not pose as neutral (INT-053). One agency builds a versus page only for a real pair from sales calls or with search demand and keeps competitor prices exactly current. Templated pages per competitor are scaled content (CON-071).
5. Brand modifiers: list the words searchers add to the brand (reviews, price, legit, cancel, complaints), read the top 20 for each, group criticism by cause and answer each cause on an owned page before a crisis. This is one source's method, so confirm with the site's branded data (INT-057). One practitioner showed a platform page ranking for a branded intent the brand did not serve, so check the branded SERP and give each branded intent a page on the own domain (SPM-069). Assistants append price and review to shortlisted brands, so check that the own pricing and review pages exist, are readable without JavaScript and rank (AIS-044).
6. Publish the decision attributes buyers ask about (material, exact dimensions, fit) in plain text on each product page (AIS-067), and state features and use cases explicitly in pages and feeds (INT-063).
7. One agency describes the client for a named segment (company size, industry, use case) rather than as best overall. Test it with segment prompts in AI visibility tracking (CON-074).
8. Where AI answers describe the brand thinly, one agency plans owned use-case, scenario and case-study pages for what the description lacks. Treat it as a test (AIS-058). For a repeated negative theme in answers, practitioners recommend specific factual content on it (AIS-069).
9. Branded customer video testimonials with brand query words in title and transcript come from one conversation. Propose them as a test with a count of owned URLs in the top 20 branded results before and after (AIS-072).
10. Target "<topic> reddit" queries only with pages that hold genuine experience or discussion (INT-060). Where coupon sites own deal queries, one source suggests a page that lists only real, currently valid offers (INT-067).
11. Own "best X" lists: see Decision rules (AIS-064, SPM-024).

### 6. Plan for AI search with the same pages

1. Google states AI search needs the same work as classic SEO: intent-complete, original pages, no separate "AI versions" (AIS-038). Google recommends unique, expert-led, non-commodity content, crawlable pages, semantic HTML and accurate business and product data (AIS-004, CON-006).
2. Map each priority prompt to the sub-queries assistants actually show, check which the site ranks for, and cover each gap with a section or a page (AIS-042). Cover the common modifiers (pricing, reviews, security) on real pages and never build pages for guessed fan-out phrasings (AIS-048).
3. Write sections a reader understands when landing in the middle: a descriptive heading, the answer early, the entity named instead of a pronoun, sources and numbers in the text. Do not split pages into fragments or append generated Q&A blocks (AIS-028).
4. Lab studies report gains from adding statistics, quotations and sources in simulated engines. Transfer to production systems is not shown. Use them as normal content practice, not as a citation tactic (AIS-023).
5. Plan FAQ content only where the questions match real queries, sales questions or observed fan-out queries (AIS-030, CON-068, AIS-084).
6. Google states that creating many pages to manipulate AI answers can be scaled content abuse (AIS-005).

### 7. Size and schedule each piece

1. Potential = summed monthly volume of the queries the page can serve × CTR at the position reachable in three to six months × a coverage share (OPP-042).
2. Judge the reachable position from what ranks now: much stronger sites with matching intent mean page 2 first, sites of similar strength mean positions 4 to 10 as a working assumption (OPP-043).
3. Treat the estimate as one order of magnitude. Prefer work on existing pages with impressions when both compete for the same slot (OPP-044).
4. Recompute payback for informational plans on queries with AI Overviews. If clicks halve, payback time more than doubles (OPP-053).
5. Size on the peak season of the target country. Compare with the same weeks a year earlier or derive a seasonal index from 12 to 16 months of weekly clicks, and publish before the peak (OPP-007). Google states Trends reads seasonal peaks over five years per country, separates growth from seasonality by comparing the last 12 months with earlier 12-month ranges, and shows rising terms before they peak (OPP-006).
6. Recurring events: Google states one recurring URL without the year in the path, live between events and linked from the homepage (INT-065, TTL-037). Put the year in the title, move past years to archive URLs, keep useful content between seasons and plan months of lead time (INT-066, TTL-038). One-off event and campaign pages without search demand can be noindexed or removed (TTL-039, TTL-069).

### 8. Define what the page adds

1. Google states its systems aim to reward content made to help people. The test: would the audience find it useful if they came directly (CON-001)? Use Google's self-assessment questions as the review checklist: original information, a complete description, insight beyond the obvious, value against the other results (CON-002). Name the reader's question and the place where the page answers it (CON-084).
2. Cover the consensus first: the subtopics, entities and questions most of the top 5 address. Then add what none of them has (own data, tests, prices, cases, a calculator, expert input). If the page can add nothing, do not plan it (CON-007).
3. Keep the main intent dominant. Long guides that drift into side topics are better split (CON-008).
4. Information gain matters most for informational queries. For product, category and service pages, selection, prices, proof and buying help outweigh new prose (CON-009). Use the information gain patent as a planning lens only, never as proof of how ranking works (CON-010).
5. Before an important page ships, check content effort: the answer is quick to find, real work is visible (own photos, measurements, tests, interviews), claims carry evidence, and stock images are avoided. For roundups, state how items were chosen and tested (CON-064). For review pages, practitioners observed that testing alone did not protect expert review sites, and the sites that recovered combined proof of testing with a fast page: short intro, summary of picks, buying facts on the first screen, live prices, fewer ads (CON-065).
6. Affiliate pages add price information, original reviews, testing, navigation or comparisons. Google states that copied merchant descriptions fall under its thin affiliation policy (SPM-055).
7. When the goal is links, plan a linkable asset, not another blog post: original data, a tool, a methodology, expert commentary or a definitive resource (LNK-021). One study of about 4,000 link-earning URLs on 535 sites found that data tracking, tools, glossaries and reference tables, interviews and measured reviews earned links without ongoing outreach, and generic guides the fewest (LNK-048). The same study found passive links follow rankings, so give every asset a target query and seed it with a few outreach links (LNK-049). A study of about 4,000 pages names proprietary information, task help, visible evidence, specificity and years of maintenance as shared traits of assets that keep earning links (CON-069). The data can come from public sources if sample, date and method are published (LNK-051).

### 9. Set depth, form and terms in the brief

1. Google states it has no preferred word count (CON-011). A study of 174,048 pages cited in AI Overviews found a 0.04 correlation between word count and citation, with 53.4 % of cited pages under 1,000 words (CON-012). Set length by what the answer needs and use the median of the top results only as a soft range, never the average (CON-013).
2. Google states that graders matching top-result averages chase an average that does not exist (CON-015). Use term and entity tools to find missing subtopics, not to hit a frequency (CON-016).
3. The exact target query and its natural variants appear in the title, H1, opening paragraph and body (CON-014). Put the main term in title, H1, slug and the start of the first sentence where it reads naturally, once each, and make that sentence state what the reader gets (TTL-049). Work the extra words of close variants into the title, intro or first H2 instead of repeating full phrases (TTL-050). Google states it corrects spelling and matches synonyms, so use one clean form (TTL-051).
4. Plan the first screen: a direct answer or short summary before background (CON-079). Practitioners find stalled pages often lack this. On landing pages, the H1 names the offer and its result in plain words (TTL-054). One practitioner found duplicated copy and stacked labels above the H1 on AI-built pages, so keep one heading, one byline and the answer in the first screen (TTL-055). The title is a promise the page must keep (TTL-019).
5. Let the content choose its form: steps for a process, a table for a comparison, one or two sentences for a definition, a figure where it explains faster (CON-080). H2 for each main question, H3 only for real sub-parts, no "Introduction" or "Conclusion" headings (CON-081). Paragraphs mostly one to four sentences, and no stretch of plain text longer than one phone screen (CON-082).
6. Reading studies show most visitors scan headings and first words before they read (CON-077), and that clear headings, bolded key phrases, lists and tables lead to faster, more complete scanning than an uncued page (CON-078). Google states it can add "read more" deep links to sections with clear headings (TTL-026).
7. Keep the main answer visible on load (PRF-040, see Decision rules).
8. Treat grammar and readability as conversion work, not a ranking fix (CON-076).
9. Keep brand capitalisation consistent. One specialist writes conclusions out because he assumes grounding models reason little. Treat that as a hypothesis (SDE-044).

### 10. Plan experience, authorship and trust

1. Google asks creators to make clear who made the content, how (testing, data, automation) and why (CON-004). Google states E-E-A-T is a rater framework, not a specific ranking factor, that the level needed depends on the query, and that Trust matters most (CON-018). The rater guidelines judge main content by effort, originality, skill and accuracy. Use that as the review standard, not a formula (CON-021).
2. Add author names, bios, credentials and sources because readers need them. Markup alone creates no E-E-A-T, and practitioners tie trust to reputation outside the page. Never sell an author box as a ranking fix. For YMYL clients, plan off-site reputation work too (CON-023, SDE-039).
3. Google states YMYL topics are held to a higher standard (CON-019). YMYL content needs review by a qualified human before publishing, and the agent never publishes YMYL claims on its own judgment (CON-087). Legal pages need a check by a qualified lawyer of the firm and a named responsible lawyer. The agent gives no legal advice and does not assess advertising compliance (CON-085).
4. The brief asks the owner for first-hand material. It never invents experience, data, quotes, test results or reviews (CON-026, SPM-032). Bylines name real people (SPM-031).

### 11. Plan AI-assisted production

1. Google states AI use is allowed and earns no special ranking, content is judged by helpfulness, and many pages without added value can violate the scaled content abuse policy (CON-043). Its guidance was updated on 2026-10-01 with rater material on scaled content abuse and low-effort main content (UPD-018).
2. Require a short searcher brief before drafting (who searches, why, what they want to achieve), then a line-by-line human edit with a fact-check focused on the first screen. Practitioners advise against a one-pass model draft that is only proofread (CON-053).
3. Google calls it critical to fact-check all AI output, including titles, meta descriptions, structured data and alt text (CON-044). Keep alt text a short description, because AI alt text tends to become stuffed paragraphs (TTL-060).
4. Name the responsible human author and add a short production note where readers would want to know how automation was used (CON-045).
5. Use AI drafts only on pages a human edits and fact-checks, ground product copy in real feed data, and roll out in batches with a baseline. One short split test and one anecdote suggest reviewed AI text works on established sites and fails on new domains (CON-048).
6. Never recommend mass unedited AI on a client or money domain. Practitioners on at least six channels describe growth for about three to eight months, then a drop (CON-047). Sites that started scaled, unreviewed AI publishing shortly before the November 2026 core update reported sharp drops (UPD-066).
7. Keep machine-translated versions on noindex until a human has reviewed them (LOC-062).

### 12. Handle scaled, programmatic and location pages

1. Never plan mass content. Every new page needs value a template cannot copy: own data, first-hand experience, tests or original analysis (SPM-107).
2. Google's spam policies define scaled content abuse by purpose and value, however the pages are produced (CON-056), name doorway pages and pages per keyword variant (INT-077), and name thin affiliate, scraped and stitched pages (CON-036). The signals Google lists include templated folders for traffic unrelated to the business and city pages that only swap the place name (SPM-054). The March 2024 updates added the scaled content abuse policy and folded the helpful content system into core ranking (UPD-056, UPD-057). Practitioners saw the November 2026 core update hit template folders unrelated to what the business sells hardest (UPD-065).
3. Batch production of variant pages is grey. Propose it only with the risk note in Decision rules and the human's approval (CON-089, CON-090, SPM-012).
4. If a variant set is approved, publish a small set first, check indexing and engagement, require a minimum of unique data per page, test in one market or subfolder, roll out gradually and cap the set at what the team can keep useful. Do not copy a large brand's thin page sets as a benchmark (CON-055).
5. Location pages: Google states one page per real location with unique content is fine, and city pages without presence or distinct content are doorways (LOC-011, LOC-077). Location pages need demand or a real location and data that truly varies. Merge suburb pages without demand into the city page (LOC-043). Mirror the Business Profile: one page per real category and service, location pages matching its service areas (LOC-039). Google states service businesses must say plainly what they offer and where, before any content programme (INT-028).

### 13. Pace, launch and link

1. Pace publication by review capacity and ramp up gradually. Practitioners name sudden velocity as the most visible trigger for scaled content demotions. Google defines the problem by value, not speed, so pacing is risk control, not a loophole (CON-050).
2. On new or weak domains, publish in waves tied to indexing status and link each new page from indexed pages. One agency starts with about 7 to 20 pages, another practitioner grows in steps of about a quarter of the page count (IDX-068).
3. Every new page ships with at least two relevant internal links and a sitemap entry (ARC-047). Google's staff say linking a new page from the home page gets it crawled sooner. Link priority launches from the home page or main hubs for their first weeks (ARC-015).
4. A hub lists, explains and links the pages of a topic, and each child links back. It earns its place by helping users choose (ARC-014, INT-030). Supporting articles link to the most relevant product, service or category page (ARC-026).
5. Google states syndicated copies can outrank the original. Syndicate only when the business accepts that, or publish a shortened version with a link back (CAN-018).

### 14. Set the verification window

1. Judge new pages after three to six months, longer in competitive SERPs (MEA-009).
2. In the first weeks, read impressions and query count per query, from 2026-04-28 onward only, and switch to clicks once traffic beats the noise range (MEA-088).
3. Track the indexed share and clicks per new page in Search Console (CON-094). Practitioners treat an indexed share of 60 % or less per template as a sign of quality problems (IDX-065).
4. Judge AI-assisted or scaled batches per folder over at least six months (CON-093).
5. Re-check page-query ownership after each larger publishing batch, because new documents can make old pages compete (CAN-013).
6. Check the rendered page with full-page screenshots at 390 and 1280 pixels wide. It fails with no answer on the first screen, more than three look-alike blocks in a row, a wall of text, a broken table or image on a phone, or images that only decorate (CON-083).

## Decision rules

- **Write, update or skip.** Practitioners recommend updating an existing page with the same intent before creating one (CAN-040, C). Skip a page that can add nothing beyond the consensus (CON-007, C). Skip a topic without measurable demand and say so (OPP-012, C).
- **AI and scaled content, purpose or detection (CON-093, C).** Google states content is judged by helpfulness, not production method. Some practitioners claim Google detects AI text, on anecdotes and detector scores. No source shows good AI text demoted for being AI. Action: judge AI-assisted content by added value and human review, never by detector scores, treat scaled programmes as grey with human approval, set a baseline per folder and judge each batch over at least six months.
- **Publishing frequency (CON-094 C, BOT-063 D).** Two practitioners say a steady higher rate earns crawl priority and rankings. Google's spokesperson and several practitioners say frequency is not a ranking factor, and velocity is a named scaled content trigger. CON-094 rates the second side stronger. BOT-063 adds one consultant's view that sites which stopped publishing lost crawl volume and queries and calls it no settled truth. Action: no quotas, no content for cadence alone, and after a long pause check whether competitors added fresher pages, plan output by what the team can make useful and review.
- **Quality versus fit to the expected answer (CON-098, C).** One affiliate consultant saw almost no correlation between quality and rankings. Google, one agency correlation study and most practitioners say new information within the consensus ranks and gets cited more. No settled truth. Action: relevance to the expected answer first, define the added value per page concretely, judge by clicks and conversions per page.
- **Match the SERP format or bet against it (INT-083, C).** Several channels say the wrong format rarely ranks. One analyst cites a guide among tool pages that became a top page, while other such bets failed. Action: match the dominant format by default. Mark a contrarian page "format bet", keep effort small, check Search Console after 8 to 12 weeks with a stop rule.
- **New site launch order (INT-084, C).** One guest recommends all hubs on day one. Several channels build one cluster at a time from long-tail terms. No settled truth on launch order. Action: core pages at launch, then one cluster at a time.
- **Waves or one large batch (IDX-068 C, IDX-069 D).** Waves on new or weak domains. One practitioner published a couple hundred pages at once on an established domain with real traffic. Treat that as a single case, not a licence.
- **Own "best X" lists (AIS-064 C, AIS-065 D, SPM-024 C, SPM-079 D, SPM-080 D, UPD-036 D).** Practitioners recommend a handful at most, even-handed and transparent. In one study of 100 B2B queries, 69 % of self-promotional listicles cited in AI Overviews belonged to brands the answer did not recommend. Practitioners relay unpublished research that Google cites self-ranked lists about half as often as third-party lists, so expect little AI visibility from them (SPM-079). One analysis ties sites heavy in such lists to losses of about 30 to 49 % in January 2026, unconfirmed by Google. One agency publishes three or four such posts a month with the client first and more space, and reports stable rankings. A host countered with a brand hit hard for the same pattern at scale: own product first with several times the space, a dozen or more calls to action, thousands of such pages. Do not benchmark against competitors that match these signs (SPM-080). Action: keep the even-handed default. A list with the own product is a grey and white borderline, proposed only with the human's approval and only when all four hold: the own placement is honest and not automatically first, criteria are stated, pros and cons of every entry are fair, nothing is exaggerated. Disclose the ownership. Never at scale. A place on independent lists is the stronger lever. If a client insists, apply these limits and watch the page with rank tracking and AI visibility tracking.
- **Black, never plan (SPM-025, SPM-031, SPM-032, CON-026).** Recognition only: own product first by default or by instruction to an AI writer, criteria engineered so only the own product qualifies, invented cons or competitors, satellite sites posing as independent, invented authors or AI headshots, fabricated statistics, prices or awards, "updated" dates without updates. If found on the site, recommend removal.
- **Variant and city pages (CON-090 C, SPM-012 C, LOC-088 C).** Grey. Risk note: used for cheap coverage of keyword variants or locations. Google acts through the scaled content and doorway policies with demotions in spam and core updates several times a year, and practitioners report manual actions from about 1,500 to 3,000 pages, with velocity as the usual trigger. Pacing or disguising output does not change the policy (SPM-012). One agency's internal test favoured near-identical city pages and its later client cases were demoted. Google's side is stronger, because newer observations at scale report non-indexing first and sitewide demotions from about 100 pages (LOC-088). Safer: a few pages from real data with human review, rolled out in batches, the rest merged or noindexed. Pages that claim offices or work that do not exist are black.
- **FAQ blocks for AI answers (AIS-084, D).** Google states no special schema is needed and FAQ rich results are gone since 2026-05-07. Some practitioners report FAQ blocks cited often, and two samples contradict each other on markup. Settled for Google's results page, no settled truth for other assistants. Action: keep existing markup, do not add it for AI, add FAQ content only from Search Console queries, sales questions or observed fan-out queries. One split test measured about +9.7 % organic clicks from a category FAQ, while identical FAQ blocks across products add duplicate text (CON-068).
- **Collapsed content (PRF-040, C).** Google's staff say collapsed content is indexed and weighted normally. Controlled tests disagree on weight by page type. Action: keep the main answer visible on load, test collapsing secondary blocks on a page group with a control group over 4 weeks.
- **Seasonal pages (TTL-069, A).** Keep one recurring URL for recurring events with search demand. Remove or noindex one-off event and campaign pages nobody searches for.
- **Tool queries and AI Overviews (OPP-058, C).** No settled truth. Build a tool only where no AI Overview or built-in Google tool is present or the tool does clearly more, and verify clicks after 8 to 12 weeks.
- **Impressions as an early signal (MEA-088, C).** Valid at query level for new pages, never a success metric or a baseline across known reporting changes.

## Output

Hand back a plan and one brief per planned piece.

**Plan table**, one row per piece, ordered by cluster and priority:

| Field | Content |
| --- | --- |
| Piece | New page, section on an existing page, or linkable asset |
| Target intent | Primary query and variants, intent and format of the live top three |
| Format | Dominant SERP format, or "format bet" with its stop rule |
| Cluster and funnel stage | Focus cluster, bottom, middle or top of funnel |
| Size | Order-of-magnitude potential, reachable position, assumptions |
| Risk | White, or grey with risk note and approval status |
| Rule IDs and tiers | Every rule the decision rests on, in its tier wording |
| Data seen | The rows, SERPs and reports read, with dates |
| Verification window | Metric, check date, stop rule |

**Brief per piece** (CON-086):

1. Target intent, the reader's question and where the page answers it (CON-084).
2. What the page adds against the current top results, named concretely (CON-007).
3. Consensus sections to cover and side topics to leave out (CON-008).
4. First-screen answer, H1, title and term placement (CON-079, TTL-049).
5. Form per section: steps, table, definition, figure, video (CON-080).
6. Sources that back each factual claim. Missing first-hand material listed as an open request to the owner.
7. Author, reviewer (a qualified human for YMYL), production note for AI-assisted work (CON-045, CON-087).
8. Internal links in and out, hub, sitemap (ARC-047, ARC-026).
9. Launch wave and verification window (MEA-009).

Write A rules as "Google states", B with their study scope, C as practitioner consensus and D as a hypothesis to test. Label gaps in data instead of filling them.

## Rules this skill applies

- AIS: AIS-004, AIS-005, AIS-018, AIS-023, AIS-028, AIS-030, AIS-038, AIS-042, AIS-044, AIS-048, AIS-058, AIS-064, AIS-065, AIS-066, AIS-067, AIS-069, AIS-072, AIS-084
- ARC: ARC-014, ARC-015, ARC-026, ARC-047, ARC-051
- BOT: BOT-014, BOT-026, BOT-033, BOT-034, BOT-063
- CAN: CAN-013, CAN-016, CAN-018, CAN-019, CAN-020, CAN-040
- CON: CON-001, CON-002, CON-003, CON-004, CON-006, CON-007, CON-008, CON-009, CON-010, CON-011, CON-012, CON-013, CON-014, CON-015, CON-016, CON-018, CON-019, CON-021, CON-023, CON-026, CON-033, CON-036, CON-043, CON-044, CON-045, CON-047, CON-048, CON-050, CON-053, CON-055, CON-056, CON-064, CON-065, CON-066, CON-067, CON-068, CON-069, CON-070, CON-071, CON-074, CON-076, CON-077, CON-078, CON-079, CON-080, CON-081, CON-082, CON-083, CON-084, CON-085, CON-086, CON-087, CON-088, CON-089, CON-090, CON-093, CON-094, CON-098
- IDX: IDX-065, IDX-068, IDX-069
- INT: INT-001, INT-003, INT-004, INT-005, INT-006, INT-007, INT-008, INT-009, INT-013, INT-023, INT-024, INT-028, INT-029, INT-030, INT-033, INT-038, INT-051, INT-053, INT-057, INT-060, INT-063, INT-065, INT-066, INT-067, INT-068, INT-072, INT-074, INT-075, INT-076, INT-077, INT-083, INT-084
- LNK: LNK-021, LNK-048, LNK-049, LNK-051
- LOC: LOC-011, LOC-039, LOC-043, LOC-062, LOC-077, LOC-088
- MEA: MEA-009, MEA-077, MEA-088
- OPP: OPP-006, OPP-007, OPP-012, OPP-042, OPP-043, OPP-044, OPP-053, OPP-058
- PRF: PRF-035, PRF-040
- SDE: SDE-039, SDE-044
- SPM: SPM-012, SPM-024, SPM-025, SPM-031, SPM-032, SPM-054, SPM-055, SPM-069, SPM-079, SPM-080, SPM-107
- TTL: TTL-019, TTL-026, TTL-037, TTL-038, TTL-039, TTL-049, TTL-050, TTL-051, TTL-054, TTL-055, TTL-060, TTL-069
- UPD: UPD-018, UPD-036, UPD-056, UPD-057, UPD-065, UPD-066

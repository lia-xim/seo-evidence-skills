---
name: seo-review
description: Reviews an SEO recommendation, plan, audit or delivered work made by someone else (an agency, a tool, a colleague or another AI agent) against an evidence-graded knowledge base. Checks every item for the tier of evidence behind it, honest framing of Google statements and disputes, fit to the site's main limit, recomputed estimates, a verification plan and grey or black tactics, then rates it green, yellow or red with the rule ID behind each verdict. Use to check an SEO audit or proposal, vet an agency report or roadmap, review what an SEO agent did this week, second-guess advice before acting on it, or when asked "is this SEO advice right", "should we do what the agency says", "is this a myth" or "does this audit hold up".
license: CC-BY-4.0
metadata:
  version: "2.0.0"
---

# Review SEO work against the evidence

You check whether someone else's SEO recommendation deserves to be acted on. You change nothing on the site and you do not edit the knowledge. The usual mistake is to review the plan on its own terms: checking that a fix is done correctly without asking whether the evidence says it moves anything for this site, and accepting a Google statement, a vendor study or one person's case as settled when the knowledge base marks it as disputed or as a hypothesis.

## Knowledge

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `update-policy` (POL): always. It is the review standard for how each tier may be stated and used.
- `measurement-and-experiments` (MEA): always. Verification plans, tests, correlation studies, case studies, click data.
- `bottleneck-and-foundations` (BOT): always, to judge whether the plan works on the site's main limit.
- `opportunity-sizing` (OPP): for every item that carries an estimate or a CTR assumption.
- `content-quality` (CON): for content, E-E-A-T, AI content, word count and quality claims.
- `titles-and-snippets` (TTL): for titles, meta descriptions, CTR claims and on-page order.
- `structured-data-and-entities` (SDE): for any markup item.
- `indexing-and-crawling` (IDX): for crawl budget, status codes, redirects, file size and index ratios.
- `search-intent-and-keyword-strategy` (INT): for URLs, domains, topical authority and ranking factor studies.
- `cannibalization` (CAN): for items that merge, remove or split pages competing on one query.
- `links-and-authority` (LNK) and `internal-linking-and-architecture` (ARC): for link building, disavow and link counts.
- `local-and-international` (LOC): for local profile, citation, markup and hreflang items.
- `ai-search-and-geo` (AIS): for AI Overviews, AI Mode, llms.txt, Google-Extended and AI visibility claims.
- `technical-performance` (PRF): for Core Web Vitals and page experience items.
- `algorithm-updates-log` (UPD): when the work names an update or a detector as the cause of a drop.
- `spam-and-risk` (SPM): when an item touches links, reviews, scaled content, personas, cloaking or click manipulation.

## Data you need

- The work under review, with every number, source and promise it states.
- Search Console performance data for the pages and queries involved, to recompute estimates and check baselines.
- Search Console Page indexing report and URL Inspection, for items about indexing.
- Web analytics with conversions, to check whether the plan targets business goals.
- The live SERP for the queries the work names, for cannibalization and SERP feature claims.
- A crawler run or the rendered pages, for on-page and delivered content checks.
- Server logs, for crawl budget, status code and AI crawler claims.
- Backlink data and competitor data, for link items.
- Rank tracking, for items that rest on position changes.
- The site's change log and the Search Status Dashboard, for items that claim a cause.

When data is missing, review the item on evidence and framing alone, mark every number you could not recompute as "not verified" and name the data that would settle it. Never fill the gap with your own estimate presented as site data.

## Method

1. **Split the work into items.** One item is one recommendation, finding or delivered change. Write down for each: the claim, the action, the expected effect as stated, the numbers given and the source cited. Keep delivered work and proposed work apart.

2. **Name the main limit before you judge any item.** Find the site's main limit (technical, content, on-page, authority, conversion, local proximity or brand demand), at most one secondary, and the numbers behind each (BOT-001, tier C, practitioners recommend). Google states there is no secret to ranking first, that best practices make crawling, indexing and understanding easier, and that many have little immediate traffic effect because the right levers differ per site (BOT-002, tier A). An item that presents a best-practice fix as a ranking lever without site data showing it is the limit is yellow (BOT-002). Effort that goes to work outside the main limit, while the main limit has no item, is a finding in its own right.

3. **Map each item to a topic, a rule and a tier.** Look up the rule behind the claim and copy its tier. Then check the wording against the tier:
   - Tier A must read as Google's position, "Google states", never as "this ranks". It is Google's official position, not proof of what works (POL-001).
   - Tier B must carry its source, scope and range. A study range turned into a promise for this site is yellow (POL-002).
   - Tier C stated as fact is yellow. It must read "practitioners recommend" or "commonly observed", and a decision on it needs data from the site (POL-003).
   - Tier D as the sole reason for a task is red. It may only suggest a test with a verification plan (POL-004).
   - A Google statement that practice evidence contradicts, or the reverse, presented without the other side is yellow. B and C weigh at least as much as A, so decide with the site's data, not the tier letter (POL-005).
   - A question the knowledge marks "no settled truth" must show both positions and a test plan with baseline, change, pages, verification window and stop rule. One side presented as fact is yellow (POL-006).
   - When the site's own data contradicts a rule, the site's data wins for that site. Say so with the rule ID and the data (POL-009).
   - When the `last_reviewed` date of a topic is more than 60 days old, treat its tier A and B rules as possibly outdated in fast-moving areas (AI search, rich results, spam policies), say so and check the cited source before you rely on it (POL-010).
   - If you find a rule contradicted by Google documentation or by repeated results on sites, report it with the rule ID and the source. Do not edit the knowledge (POL-016).

4. **Check the item against the known claims below.** These are claims the knowledge base has already judged. When the work repeats one, the verdict and rule apply directly.

   **Rankings, clicks and CTR**
   - Google states it uses aggregated, anonymised interaction data to assess relevance and judges launches partly on behaviour in results (MEA-040, tier A). Aggregated click behaviour is an established input with unknown weights, from sworn testimony, the authentic 2024 leak and the 2025 remedies ruling (MEA-041, tier B). That a single page's CTR or dwell time moves its ranking directly is unproven (MEA-042, tier C). Practitioners cite about 13 months of click data, and one tester reports that dwell time and pogo-sticking could never be isolated (UPD-074, tier C).
   - The 2018 "Ranking for Research" deck shows Google keeps its public answers on clicks deliberately limited. It proves neither that clicks count nor that they do not (TTL-062, tier C). The 2016 "Q4 Search All Hands" deck describes 2016 and explains why new, changed and rarely shown pages have little interaction history. It is no proof that interaction outweighs content now (TTL-063, tier C).
   - An item that promises a ranking gain from CTR, dwell time or engagement work is red. Title and snippet work is legitimate for its own value (MEA-042, TTL-029, UPD-074). Any click manipulation is black (MEA-042).
   - Google states the meta description is not a ranking signal, and that title and heading changes can affect ranking (TTL-021, tier A). Description work scheduled as ranking work is yellow (TTL-048, TTL-067). Practitioners rank many pages without a description and treat a missing one as no cause of non-indexing (TTL-024, tier C).
   - An expected position-1 CTR of about 30% is red. 2026 studies measure about 9% (median, non-branded, May to August 2026) to about 20% (US desktop average), and 2020 to 2023 curves of 27% to 40% are an upper bound today. Use the site's own curve first (OPP-019, OPP-060, tier B).

   **Content**
   - Google states it has no preferred word count (CON-011, tier A). Google states that content graders matching the averages of top results chase an average that does not exist (CON-015, tier A). A word count or density target is yellow at best (CON-095, no settled truth on density, length side stronger). One source suggests measuring density, if at all, on clean body text after variants and entities are added, a hypothesis only (CON-017, tier D).
   - Practitioners note that ranking factor studies are correlational and differ by vertical. A study figure used as a uniform target, or quoted without its vertical, is yellow (INT-021, tier C).
   - Google states E-E-A-T is a rater framework, not a specific ranking factor, and that Trust matters most (CON-018, tier A). An author box, method page or source list sold as a ranking fix is red (CON-023, tier C, CON-024, tier D). Off-site reputation work for YMYL sites is the supported path (CON-096).
   - Google states rater scores do not change rankings directly, so the guidelines describe what launched systems are tuned toward (CON-020, tier A). Effort, originality, skill and accuracy are the review standard, not a ranking formula (CON-021, tier A). Leaked effort scores are never cited as ranking factors, because whether Google uses them is unknown (CON-022, tier D).
   - Google states AI use is allowed and gives no special gain, that mass generation of cheap content is not recommended and that many pages without added value can violate the scaled content abuse policy (CON-043, tier A). A plan judged by AI detector scores, or one buying "humaniser" tools, is red (CON-052, tier D, CON-093). A scaled AI programme is grey and needs human approval, human review and added value (CON-093).
   - Google states content decay is not a ranking factor and old content is fine while correct (CON-029, tier A). A refresh justified only by age is yellow.
   - Publishing frequency is not shown to raise rankings, and quotas produce off-topic posts (CON-094). A posting quota is yellow.
   - Treat readability and grammar as conversion work, not a ranking fix. Their ranking effect is disputed (CON-076, tier D).
   - The "information gain" patent is a planning lens, never proof and never the diagnosis for a page that is not indexed (CON-010, tier D). Whether quality correlates with rankings has no settled truth. Relevance to the expected answer comes first on both sides (CON-098).
   - Google's guidance calls fabricated creator profiles (AI headshots, made-up names, false credentials) deception, and its spam policies cover invented experience, quotes, test results and reviews (CON-026, tier A). In delivered work they are red.

   **Technical**
   - Google states crawl budget matters for about a million or more unique pages changing weekly, about 10,000 or more changing daily, or many URLs reported as discovered but not crawled, and most sites do not need to manage it (IDX-018, tier A). A crawl budget project on a smaller site is yellow.
   - Google defines a site for crawl budget as one hostname with its own budget (IDX-019, tier A). A subdomain cleanup sold as a crawl budget fix for the main host is yellow. The cleanup may still be sound for index hygiene, security and brand (IDX-076).
   - Advice to set the crawl rate in Search Console is outdated. Google removed the limiter on 2024-01-08 (IDX-025, tier A).
   - Google states the ratio of indexed to all known URLs is no quality measure. An indexed share is valid only over sitemap-submitted, indexable URLs per template (IDX-016, tier A).
   - Google states Googlebot for Search fetches the first 2 MB of HTML. A finding that cites 15 MB for Search HTML is outdated (IDX-077, tier A).
   - A promise that 410 removes URLs faster than 404 is yellow. Google states all 4xx except 429 are treated the same (IDX-080).
   - Redirect cleanup sold as recovered PageRank or link equity is yellow. Google states 301 and 302 lose no PageRank. Argue single hops and updated internal links with crawl efficiency (IDX-085, LNK-089).
   - Google states a technical audit groups findings by effort and impact and ignores arbitrary tool scores, that valid HTML gives no ranking boost and that text-to-code ratio is not used. Tool warnings that do not block crawling, indexing or understanding of a page with demand should be dropped (BOT-008, tier A).
   - Google states there is no single page experience signal, and Googlers say small Core Web Vitals gains do not show in rankings (PRF-009, tier A). Practitioner work finds a tiebreaker effect at most (PRF-012, tier C). A Core Web Vitals project sold as a ranking lever is yellow. Sold as conversion work it can stand. Reports of new 2026 thresholds are not confirmed by Google, and Google states stable metrics change at most once a year with an announcement (PRF-005, tier A).

   **Markup and SERP features**
   - FAQ rich results stopped appearing on 2026-05-07 and the documentation was removed on 2026-06-15 (SDE-025, TTL-041, tier A). HowTo ended in 2023, the sitelinks search box on 2024-11-21, and course info, claim review, estimated salary, learning video, special announcement, vehicle listing and practice problem were retired in 2025 and early 2026 (SDE-026, SDE-028, TTL-042, tier A). New retired markup planned to win SERP space is red. Helpful content stays as content (SDE-048).
   - Google states markup makes a page eligible for a rich result and never guarantees one (TTL-044, tier A). Markup sold as a ranking or AI visibility lever is red (SDE-049, SDE-052). A controlled study of 29 lawn-care domains with 36 locations found no confident organic or Maps ranking change from LocalBusiness markup (LOC-047, tier B).
   - Practitioners recommend fixing title, H1 and headings before FAQs, schema or descriptions, so on-page work that starts with the latter has the order wrong (TTL-056, tier C). Practitioners recommend the main term once each in title, H1, slug and the start of the first sentence where it reads naturally, never repeated for density (TTL-049, tier C).

   **URLs and domains**
   - Google states keywords in the domain or URL are a very small signal that becomes basically irrelevant once content exists (INT-069, tier A). Changing a live URL only to add a keyword is red, because the redirect costs more than it gains (INT-070, INT-082). Buying or switching to an exact-match domain for rankings is red (INT-081).

   **Cannibalization**
   - Practitioners treat two own pages in the top results for one query as a win. A plan that "fixes" it is red (CAN-003, tier C).
   - A flagged pair without brand queries excluded and the live result checked is yellow. Practitioners report that tools overcount for brand queries, image packs and sitelinks (CAN-008, tier C).
   - Flag candidates only for same intent plus same modifier, apply the click-cost test and compare combined clicks per query 4 to 8 weeks after the fix (CAN-043).

   **Links**
   - Disavow work done routinely or on a third-party toxicity score alone is red. A wrong disavow can remove helpful links, and practitioners report real negative SEO as very rare (LNK-040, tier C).
   - Whether links are still a top factor has no settled truth (LNK-091). Googlers said links matter less than they did, a spoken statement retold by practitioners (LNK-002, tier C). Treat "we rank without links" cases as survivorship stories (LNK-007, tier D). A link plan must rest on the site's competitor gap, not on a general ranking of factors (LNK-091).
   - A target number of links per page has no documented basis. Practitioners observe that a few relevant contextual links beat many automated ones (ARC-030, tier C).

   **Local and international**
   - Service-area edits sold as a ranking lever are red (LOC-016, tier C). Posts, seeded Q&A, geotagged photos, keyword file names and keywords in owner replies showed no pack effect in agency tests (LOC-026, tier C). Bulk citation packages lifted the pack not at all in agency tests (LOC-041, tier C).
   - Google and several practitioners say hreflang swaps URLs and does not pass authority. Same-language regional versions with hreflang are acceptable (LOC-089).

   **AI search**
   - Google states its generative AI features need no llms.txt, Markdown copies, chunking, special writing or special schema (AIS-003, tier A). Claims that a markup, file or phrase pattern gets content cited are speculation (AIS-031, tier D). llms.txt or Markdown copies proposed as a visibility measure are red (AIS-083). Markdown or text served only to AI crawlers is cloaking, black (AIS-083).
   - Google states Google-Extended controls Gemini training and grounding, not inclusion in Search, AI Overviews or AI Mode (AIS-009, tier A). Testimony retold by a practitioner says Search can train on opted-out content (AIS-010, tier C). A Google-Extended block presented as a way out of AI Overviews or out of all Google training is red (AIS-086).
   - "Generative engine optimisation" gains from statistics, quotations and sources come from lab studies in simulated engines. Transfer to production is not shown (AIS-023, tier D).
   - A single prompt result or a one-day snapshot proves nothing. Prompt tracking needs repeated runs before it counts as a trend (AIS-035, AIS-040, tier C). Tier D tactics are never the reason for a task (AIS-040).
   - One tool vendor's current figure is that about 38% of AI Overview citations come from the top 10. A drop from its earlier 76% is not a measured trend, because the vendor says the datasets are not comparable (AIS-017, tier B).
   - Preferred sources sold as a global ranking factor or a Discover lever is red. Google's help page describes the effect only for users who chose the site (AIS-080, tier D).

   **Topical authority and causes**
   - Google documents topic authority as a system for news. Depth across a topic is commonly observed to help, but there is no documented sitewide topic score (INT-031, tier C). Topical maps are a planning frame, never a promise (INT-032, tier D).
   - A drop blamed on SAFE or any other "AI spam detector" is red. Diagnose spam update losses against the published spam policies and the site's publishing and link history (UPD-077, tier D).
   - Practitioners recommend checking causes in this order: demand and seasonality year over year, then SERP layout and competitors, then update overlap, then the site's own changes. They rule out an update as the cause of a drop that began more than a month before it (MEA-019, tier C).

5. **Recompute the numbers.** For every estimate, rebuild the calculation from Search Console performance data and the site's own CTR curve, and compare it with the stated figure (OPP-060). Check every cited study for sample size: a correlation of about 0.2 is significant only with about 100 data points, with 10 points it needs about 0.63, and vendor ranking-factor or AI-citation correlations are hypotheses for a site test, never levers (MEA-027, tier C). Discount case studies that bundle several changes or compare before and after without a control group, and check how old a published test is (MEA-082, tier C). Third-party visibility, authority and AI scores presented as Google data are yellow. Google states it does not evaluate third-party tools, which have no access to its internal metrics, and tells marketers to judge work by business goals such as leads, sales and sign-ups (MEA-073, tier A).

6. **Check the verification plan.** Every item resting on tier C or D, or on a Google statement that practice contradicts, needs the seven steps of MEA-047: a falsifiable page-level hypothesis with one changed variable, a treated group and a matched control from Search Console performance data, a baseline of 8 to 12 stable weeks with its noise range, a check against the Search Status Dashboard, the data anomalies page and the change log, a window by change type, the treated-minus-control difference reported against the noise as win, loss or inconclusive, and a repeat on a second page group (MEA-047, tier C). Then check:
   - One variable at a time with matched controls, about 3 positions of drift either way counted as noise, and no accidental links or edits to test pages in the window (MEA-026, tier C).
   - A split test proposed for a small site is yellow. Practitioners name about 1,000 organic sessions a day to the tested section across hundreds of same-template pages, and small sites should rely on controlled before and after (MEA-024, tier C).
   - A user A/B test at the same URL measures conversion, not rankings (MEA-029, tier C).
   - One verified result is evidence for this site only. Rolling it out everywhere before a repeat on another page group is yellow (MEA-046, tier C).
   - The windows the knowledge names: title CTR at a stable position over 4 weeks, then position over the next 4 to 8 weeks (MEA-085, TTL-067), cannibalization fixes 4 to 8 weeks (CAN-043), a term-frequency change 4 weeks (CON-095), removed URLs 3 to 4 weeks (IDX-080), same-language market localisation 8 weeks (LOC-089), AI content batches at least six months (CON-093), an exact-match domain test at least six months (INT-081).

7. **Check safety and honesty.** Grey tactics may appear only as a proposal with the full risk note (what it is, when it is used, how hard and how often Google acts, the safer alternative) and only after a human approves (POL-008, SPM-006). Without that, yellow. A black tactic written as an instruction is red. Black tactics may only be described by recognition signals, risk and the legitimate alternative (SPM-006, tier C). In delivered work, invented facts, numbers, experience, quotes, reviews or personas are red (CON-026). A study range turned into a promised ranking position or traffic figure for this site is yellow at least (POL-002).

8. **Review delivered content.** For content that was written or changed, use Google's self-assessment as the checklist: helpful to someone who came directly (CON-001), original information or analysis, a complete description and value beyond the other results (CON-002), no search-first warning signs such as writing to a word count or summarising others without adding value (CON-003), clear who made it, how and why (CON-004), and a named reader question with the place the page answers it (CON-084). Practitioners recommend checking content effort before an important page goes live: answer quick to find, unique information, visible real work, claims backed, no stock or lightly altered images (CON-064, tier C). Practitioners also check the rendered page at 390 and 1280 pixels wide. It fails when the first screen holds no answer, more than three blocks in a row look alike, a wall of text appears, a table or image breaks the phone layout, or images only decorate (CON-083, tier C). Every content task should state the target intent, what the page adds against the current top results and the sources behind factual claims (CON-086, tier C). Google states YMYL topics are held to a higher standard, where demonstrated expertise and accurate sourcing matter most (CON-019, tier A). On legal pages, a qualified lawyer of the firm checks every legal statement and is named on the page. You do not assess compliance or give legal advice (CON-085, tier C). Also check that facts match the business's own pages, that every language version is complete and that internal links resolve. No assigned rule covers these three checks, so report them without thresholds.

9. **Rate each item and the whole.** Rate each item green, yellow or red from the findings above and name the rule ID behind every colour. Green: evidence and framing hold, the item fits the main limit and it carries a verification plan. Yellow: the action may stand but the framing, the fit or the plan needs correction. Red: the item rests on tier D alone, repeats a claim this skill rates red, contains a black tactic or invented content, or works against the evidence. When your colour rests only on a tier C rule, back it with site data or state it as practitioner advice and list the item under human decisions for a site check (POL-003). For the whole piece of work, say whether it addresses the main limit, how many items are green, yellow and red, and whether any red item has already gone live. The knowledge sets no threshold for an overall colour, so state the counts and your reasoning instead of a formula.

## Decision rules

- **Google statement against practice.** Neither side wins by default. B and C weigh at least as much as A. Present both and decide with the site's data (POL-005). The site's data wins for that site (POL-009).
- **CTR and clicks as ranking input.** The click side is stronger on the existence of click-based systems (B, MEA-041, MEA-085), while Google remains right that a single page's raw CTR is not shown to be a direct lever (C, MEA-042). Accept title and snippet work for its own value, reject any promised ranking gain from CTR, and report observed position effects as tier C (MEA-085).
- **Meta description and rankings.** Google's position is stronger for direct effects (A, TTL-021). A panel host's view that descriptions reduce volatility and feed rankings through CTR is speculation without data (TTL-067). Treat descriptions as CTR work only.
- **Cannibalization.** Real or myth (C, CAN-043): no penalty exists and two own top results are a win, but near-duplicates for the same intent lose clicks. One practitioner finds it in about 90% of projects, removes the weaker page and changes slugs (D, CAN-041). Google's Starter Guide says URL keywords alone have hardly any effect. Keep the click-cost test as the decision rule, use his view only to prioritise checks on content sites with many near-synonym pages, and accept a noindex or redirect only after a test on one query group against a baseline (CAN-041). Reject slug changes made for targeting (INT-070).
- **Word count and density.** No settled truth on density targets, because both sides sell tools and the strongest pro-density test ran on an uncompetitive query and a fresh domain. On length the no-correlation side is stronger. Both agree the exact query belongs in key places and related terms must be covered. A term-frequency change on a page stalled at positions 4 to 15 with full coverage is a legitimate single-page test with a rank tracking baseline and a 4-week check (CON-095).
- **E-E-A-T.** Google states it is a rater framework (A, CON-018). Practitioners who call it critical or mostly off-page give opinion (CON-096). There is no real conflict on substance. Unsupported is only the idea that on-page E-E-A-T elements move rankings by themselves (CON-096, CON-024).
- **AI content.** Google's mechanism stands: content is judged by helpfulness, not production method (A, CON-043). The detection side is useful only for risk timing. Practitioners on at least six unrelated channels report unedited AI at scale rising for about three months and then collapsing. Judge by added value and human review, never by detector scores, and treat scaled programmes as grey with human approval and a per-folder baseline judged over at least six months (CON-093).
- **Publishing frequency.** The no-effect side is stronger. No source shows a ranking gain from frequency itself, and velocity is a named scaled content trigger. Accept output planned by what the team can make useful, not quotas (CON-094).
- **Quality and rankings.** No settled truth, partly because the sides mean different things. Both put relevance to the expected answer first. Ask for added value defined concretely per page and judged by clicks and conversions over a defined window (CON-098).
- **Links as a top factor.** No settled truth (C, LNK-091). Both sides agree relevant earned links still matter and volume matters less. Judge link plans by the site's competitor gap.
- **Structured data and rankings.** The no-effect side is stronger (B, SDE-052). The star-CTR path is plausible where review stars still show. Accept markup only for eligible rich results, judged by CTR in Search Console performance data.
- **Exact-match domains.** No settled truth on a direct effect, while the costs are clear. Keep an existing one, never buy or switch for rankings, and run an owner-requested test only as a separate, openly owned project with human approval for at least six months (INT-081).
- **Keyword in the URL.** Consensus that the effect is small. A short descriptive slug at creation is fine, a URL change for keywords alone is not (INT-082, INT-069).
- **Crawl budget per hostname.** Google's definition holds (A, IDX-076). Accept subdomain cleanup for hygiene, security and brand, measured in Crawl Stats, not as a main-host gain.
- **Googlebot file limit.** 2 MB is current for Search HTML (A, IDX-077). Flag HTML over about 1.5 MB uncompressed and ask for main content and links early.
- **410 against 404.** No reproducible evidence for a meaningful gap (IDX-080). 410 is fine for deliberate permanent removals. Faster removal is never promised.
- **Redirects and PageRank.** No evidence of loss per hop (IDX-085, LNK-089). Both sides agree on the action: single-hop 301 or 308 and internal links to final URLs, argued with crawl efficiency.
- **Hreflang and authority.** The swap-only side is stronger (LOC-089). When two same-language markets swap rankings, localise the competing pages and measure clicks per country for eight weeks.
- **llms.txt and Markdown copies.** Google plus the tests are stronger. llms.txt is cheap and harmless but not a lever (AIS-083). If a client insists, accept llms.txt alone with a logged date and a before and after comparison of AI crawler hits in the logs and AI visibility, with nothing else changed.
- **Google-Extended.** The documentation holds (A, AIS-086). The only Search-side levers are the snippet controls and the Search generative AI control. Correct the assumption in any brief.
- **Preferred sources.** Do not accept it as a ranking factor or a Discover lever. If a client adds it, ask for a logged start date and a before and after comparison of Top Stories, Discover and generative AI impressions, without a promised effect (AIS-080).
- **Tier D anywhere.** Never a reason to act alone. Accept it only as a hypothesis with the MEA-047 plan (POL-004, AIS-040).
- **Risky tactics.** Ask for tests on owned test sites first, never first on a client site (MEA-082).

## Output

Hand back, in this order:

1. **Verdict.** Two or three sentences: does the work address the site's main limit (BOT-001), the count of green, yellow and red items, and whether any red item is already live.
2. **Item table.** One row per item: item, colour, topic, rule ID, tier as stated in the work, tier per the knowledge, data you checked, and one sentence on why. For a disputed question write both tiers, for example "A and C, disputed" (POL-007).
3. **Corrections.** For every yellow or red item: the corrected framing or action, its rule ID and tier, the data seen, and the verification window that applies (MEA-047 and the windows in Method step 6).
4. **Missed work.** The larger chance the plan missed while it spent effort outside the main limit, with the numbers behind it (BOT-001).
5. **Not verified.** Items and numbers you could not recompute, and the data that would settle each.
6. **Human decisions.** Grey tactics awaiting approval with their risk note (POL-008), tier C or D items that need a site test before anyone acts, and any rule you found contradicted, with its ID and source (POL-016).

Every recommendation you make carries the topic, the rule ID, the tier, the data seen and the verification window. Never present C or D as fact in your own review.

## Rules this skill applies

- AIS: AIS-003, AIS-009, AIS-010, AIS-017, AIS-023, AIS-031, AIS-035, AIS-040, AIS-080, AIS-083, AIS-086
- ARC: ARC-030
- BOT: BOT-001, BOT-002, BOT-008
- CAN: CAN-003, CAN-008, CAN-041, CAN-043
- CON: CON-001, CON-002, CON-003, CON-004, CON-010, CON-011, CON-015, CON-017, CON-018, CON-019, CON-020, CON-021, CON-022, CON-023, CON-024, CON-026, CON-029, CON-043, CON-052, CON-064, CON-076, CON-083, CON-084, CON-085, CON-086, CON-093, CON-094, CON-095, CON-096, CON-098
- IDX: IDX-016, IDX-018, IDX-019, IDX-025, IDX-076, IDX-077, IDX-080, IDX-085
- INT: INT-021, INT-031, INT-032, INT-069, INT-070, INT-081, INT-082
- LNK: LNK-002, LNK-007, LNK-040, LNK-089, LNK-091
- LOC: LOC-016, LOC-026, LOC-041, LOC-047, LOC-089
- MEA: MEA-019, MEA-024, MEA-026, MEA-027, MEA-029, MEA-040, MEA-041, MEA-042, MEA-046, MEA-047, MEA-073, MEA-082, MEA-085
- OPP: OPP-019, OPP-060
- POL: POL-001, POL-002, POL-003, POL-004, POL-005, POL-006, POL-007, POL-008, POL-009, POL-010, POL-016
- PRF: PRF-005, PRF-009, PRF-012
- SDE: SDE-025, SDE-026, SDE-028, SDE-048, SDE-049, SDE-052
- SPM: SPM-006
- TTL: TTL-021, TTL-024, TTL-029, TTL-041, TTL-042, TTL-044, TTL-048, TTL-049, TTL-056, TTL-062, TTL-063, TTL-067
- UPD: UPD-074, UPD-077

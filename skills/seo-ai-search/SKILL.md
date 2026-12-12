---
name: seo-ai-search
description: Plans and measures a site's visibility in Google AI Overviews and AI Mode and its citations in ChatGPT, Perplexity, Claude, Gemini and Copilot, from evidence-graded rules. Audits AI crawler access and the Search generative AI controls, sizes AI traffic from the site's own data, builds and samples a prompt set, maps fan-out queries, diagnoses each missing citation as a rank gap or a corroboration gap, plans owned-page and third-party work, and reports presence per engine with ranges. Use for GEO, AEO, LLM SEO, AI Overview optimisation, "why does ChatGPT not mention us", AI citations, brand answers in assistants, llms.txt, FAQ or schema-for-AI questions, Google-Extended, GPTBot or OAI-SearchBot decisions, AI visibility tracking, AI referral reporting and click loss from AI Overviews.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# AI search visibility and citations

This job decides where a brand should appear in AI answers, what work gets it there and how to tell whether anything changed. The common mistake is to treat AI search as a separate discipline with its own files, markup and page versions, and then to read one prompt run as a result. Google states its AI features are still SEO (AIS-002), and practitioners observe that LLM answers vary so much between runs that a single result proves nothing (AIS-035).

## Knowledge

Read `image-and-video-search` before you plan YouTube or video work for AI answers.

Rule IDs in this skill point to `knowledge/<topic>.md` via their prefix (see the prefix table in the `seo-knowledge` skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `ai-search-and-geo` (AIS): read first, every time. Controls, crawlers, fan-out, citations, disputes and grey tactics.
- `measurement-and-experiments` (MEA): before you build a prompt set, read a tracker or judge a change.
- `opportunity-sizing` (OPP): before you size AI traffic or AI Overview click loss.
- `search-intent-and-keyword-strategy` (INT): when you build prompts or choose own pages against third-party pages.
- `content-quality` (CON): before you change or create pages for AI answers.
- `structured-data-and-entities` (SDE): for schema questions and brand entity facts.
- `links-and-authority` (LNK) and `spam-and-risk` (SPM): before any third-party placement, list, press or community work, and in every competitor audit.
- `local-and-international` (LOC): for local businesses and several markets or languages.
- `indexing-and-crawling` (IDX), `technical-performance` (PRF), `titles-and-snippets` (TTL), `bottleneck-and-foundations` (BOT): for the access and rendering checks in step 1.
- `algorithm-updates-log` (UPD): before you read any before/after window.

Dates that bound AI windows: AI Mode traffic counted in Search Console totals since 2025-06-16 (UPD-046). Google-Agent documented 2026-03-20 (UPD-033). AI optimisation guide published and spam policies applied to generative AI responses 2026-05-15 (UPD-027). Google stated that Search does not use llms.txt and removed the FAQ rich result documentation 2026-06-15 (UPD-025). Generative AI reports and the Search generative AI control for all sites 2026-08-31 (UPD-021). Shared AI training signal announced 2026-10-30 (UPD-012). Ranking, generative AI controls and AI attribution documentation added 2026-11-24 (UPD-011).

## Data you need

- Search Console performance data (Web search type) and the generative AI performance report.
- Search Console settings: the state of the Search generative AI control per property.
- Page indexing report and URL Inspection for the priority pages.
- Bing Webmaster Tools AI Performance report (citations and grounding queries).
- Server or CDN logs with user agents, plus robots.txt, CDN or WAF bot rules and hoster rate limits.
- Web analytics with referrers, key events and conversions per source. A lead form source field if one exists.
- AI visibility tracking: a fixed prompt set run repeatedly per engine, storing answer text, brand mentions, linked citations and cited URLs.
- Rank tracking in Google and Bing for head queries, sub-queries and branded variants. Brave Search positions checked by hand where Claude matters.
- The live SERP on mobile per priority query, recording AI Overview, AI Mode and local AI layouts.
- Backlink data for cited third-party pages and competitor placements.
- Merchant Center feed and Business Profile data where products or locations exist.
- The site's change log and a log of model version changes seen in trackers.

When data is missing: without logs, mark crawler access as unverified and do not claim that assistants read the site. Without key events, set them up before you size AI channels (AIS-076). Without AI visibility tracking, use the data already on hand first (AIS-041) and say that presence is unmeasured. Never fill a gap with an industry average presented as the site's number (AIS-022, OPP-018).

## Method

### 1. Check that AI systems can reach the pages

1. Confirm the priority pages are indexed and eligible to show with a snippet. Google states that this is the only technical requirement for AI Overviews and AI Mode (AIS-001). Practitioners recommend putting "AI readiness" work behind open fundamentals: discoverable, crawlable, indexable, visible in server HTML (BOT-035).
2. Compare raw and rendered HTML on JavaScript templates. Prices, reviews, headings and links missing from raw HTML are invisible to most AI crawlers, practitioners observe (PRF-031). Make every fact in structured data visible text in server HTML too (SDE-010, a hypothesis that this matters for LLM fetchers).
3. Audit robots.txt, CDN or WAF rules and hoster rate limits for 403 or 429 answers to AI fetchers (AIS-014). OpenAI and Anthropic document separate training, search and user-triggered crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User). Blocking the training bot keeps search visibility, a blanket disallow removes it, and anything not disallowed is allowed (AIS-012). Recommend allowing AI search crawlers (AIS-014) and leave the training decision to step 13.
4. Count each bot's visits in server or CDN logs (AIS-014). Google states that GA4 excludes known bots and the excluded volume cannot be seen, so GA4 is no crawler source (MEA-078). Google states that user-triggered fetchers such as Google-Agent generally ignore robots.txt (AIS-013, UPD-033). Count them in logs and never promise that robots.txt blocks agent visits.
5. To learn whether an assistant reads a page, ask it to fetch the page and find the request in the server log. Missing GA4 hits are no proof, because some assistants fetch without running JavaScript (MEA-079, single source).
6. Keep Bing coverage healthy. Practitioners report that ChatGPT search draws on Bing (LOC-032), and practitioners use IndexNow for Bing, which Google does not use (IDX-049).
7. For clients that sell to organisations on ChatGPT plans with offline web search, keep OAI-SearchBot allowed. OpenAI documents that ChatGPT on such plans answers only from cached content with no refresh guarantee, so publish material price or product changes early and state them plainly (AIS-054).
8. Look for orphan pages outside navigation and sitemap that promote other businesses and remove them. One audit found such pages cited by assistants (SPM-072).

### 2. Read the first-party data you already have

1. Use existing AI data before you pay for new prompt runs (AIS-041).
2. Google states that since 2026-12-01 the generative AI performance reports show clicks and CTR next to impressions for AI Overviews, AI Mode and Discover AI features, by page, country, device and date. These numbers are part of the Web totals, an AI impression counts only when the link is on screen, and query groups with an AI impression share in five bands roll out gradually (AIS-032, MEA-036). Properties with too few AI impressions get no report (MEA-036). Never compare with periods before 2026-05-18, and never claim AI click attribution for dates before 2026-12-01 (MEA-036, MEA-061). OPP-034 still says the report shows impressions only. That was true before 2026-12-01.
3. Search Console counts every link in an AI Overview at the AI Overview's position. A low CTR at position 1 can be a citation, not a weak snippet (OPP-029, tier B).
4. Bing Webmaster Tools reports citations in Copilot and Bing AI answers without clicks, Bing states (AIS-034). Its grounding queries are a sample of the phrases Bing's AI used to retrieve cited pages. Use them as observed fan-out queries. The report shows no competitor comparison or share of voice (AIS-045).
5. List the cited pages per site. One practitioner saw tens of thousands of citations spread over about 19 pages (AIS-073, hypothesis). Keep those pages accurate first and check that the statement an answer attributes to a page is on it.
6. In analytics, find referrers such as chatgpt.com and perplexity.ai (AIS-037). Report them as a lower bound: GA4's AI Assistant channel exists only since 2026-05-13 and excludes Google's AI features, ChatGPT links carry a utm_source, and assistants in office apps or checkouts often pass no referrer (MEA-066). Separate sessions with implausible counts or zero engagement before reporting trends (MEA-079).
7. Practitioners recommend a "how did you hear about us" field with an AI assistant option and a free-text field for the prompt (MEA-066). Track branded search impressions and assisted conversions next to AI referrals, because practitioners see much AI demand land later as branded search (OPP-050, AIS-037).
8. Find the landing pages that receive AI referrals and the pages with AI impressions. A Google VP wrote, without data, that AI visitors may be more ready to convert (AIS-068). Check that offer, price, reviews and next step are visible on the first screen before investing in more AI visibility.

### 3. Size the opportunity from the site's own numbers

1. Size AI work by the site's own AI referral share and conversion (AIS-077, AIS-027). Judge AI channels by conversion volume, not rate (AIS-076).
2. For context only, cite ranges with their scope. One GA4 dataset of 100 sites over 12 months (145 million sessions, published 2026-10-23) found ChatGPT sessions equal to 0.62% of Google organic sessions (0.73% with all LLMs), ChatGPT converting at 13.8% against 3.02%, and Google organic driving about 27 times more conversions (AIS-076, MEA-068). Practitioners report assistants at about 0.5 to 2% of organic traffic or leads (OPP-049) and 0.6% to at most about 8% of leads (MEA-068). Do not move budget from search on AI referral counts alone (OPP-049).
3. Whether AI referrals convert better is disputed (OPP-059). Measure conversion rate by source over at least 90 days with enough conversions per source and quote no external multiplier.
4. Check that a topic is asked in assistants at all. Google demand does not show AI demand (AIS-056). Run the topic's prompts over several weeks before planning work for it. One agency weights a topic only when about 20% of answers name the brand or comparable brands, a practitioner threshold to test on the site's data.
5. Measure the site's exposure to AI Overviews as the share of clicks on queries that show one before applying any average loss (OPP-018). Then size click loss per OPP-057 (see Decision rules).
6. Treat simple fact questions with an AI Overview as visibility, not traffic (OPP-015, INT-014). Recompute payback for informational content plans on AI Overview queries, because halved clicks more than double payback time (OPP-053).
7. Google states that total organic clicks are relatively stable and AI clicks are of higher quality, with no figures (AIS-025). Present this as unquantified. Two site cases lost clicks while cited (AIS-026, hypothesis), so never promise a citation as a traffic fix.
8. Record per priority query whether the fully expanded AI Overview layout appears, split those queries' clicks from the rest and lower forecasts only for them (AIS-081, hypothesis). Whether tool queries are safe from AI Overviews has no settled truth: one vendor saw a tool page hold while its evergreen post fell, one method found calculator domains with 50 to 70% of traffic on AI Overview keywords. Check each tool query for an AI Overview and a built-in Google tool before sizing, build only where neither is present or the tool does clearly more, and verify clicks after 8 to 12 weeks (OPP-058).
9. Where AI Overviews answer the informational queries, put lead and revenue goals on bottom-of-funnel queries (INT-050).

### 4. Build the prompt set

1. Prompts are not keywords (INT-020). Practitioners recommend a deliberate set of about 35 to 40 prompts across product lines, personas and funnel stages, derived from keyword data and customer problems, starting with recommendation prompts and capped. The source has a commercial interest in prompt research.
2. Weight bottom-of-funnel prompts (product, alternatives, comparison, buyer situation) before informational ones (AIS-066).
3. Add the plain brand query and its suggested variants: legit, reviews, price, scam, cancel, complaints (AIS-071, INT-057).
4. Long Search Console queries are disputed as an AI proxy. Some practitioners seed prompt sets with them, others show that long queries with impressions and no clicks are mostly rank trackers repeating prompts. Use those with clicks as prompt ideas, discard those without clicks as likely tool noise (MEA-086). Google's fan-out queries never appear in Search Console (MEA-064). Take AI query themes from the generative AI report's query groups where available.
5. Write prompts per target market and language. Practitioners report wrong regional URLs and English sources in answers (AIS-051, hypothesis) and hreflang often ignored by AI answers (LOC-072).
6. Group prompts by topic with several phrasings per topic, and weight engines by their share of the client's AI referrals, not as one aggregate score that counts every engine equally (MEA-067). Check each engine's referral share before buying runs for it.
7. When the client's buyers use Claude, track Claude prompts separately and check Brave Search positions for the fan-out queries by hand, because Google positions do not predict them (AIS-055).
8. Use two designs: many reworded prompts run once or a few times for the level, the same fixed prompts run repeatedly for change (MEA-063, MEA-087). Keep the method stable between periods and annotate model version changes like core updates (MEA-063).

### 5. Run and read the tracking

1. Count brand mention, linked citation and correct attribution separately (AIS-036). Review sentiment and factual accuracy, not only counts (AIS-069).
2. Report a presence rate with its range per engine and prompt cluster. With n runs and rate p, the 95% range is roughly p ± 2·√(p(1−p)/n). At 20 runs and 50% that is about 22 points either way (MEA-062). Call a change real only when the ranges of two periods do not overlap.
3. Practitioners see rates settle around 30 runs (MEA-062) and call fewer than about 20 runs per prompt cluster rarely readable (MEA-021). One practitioner doubts figures built on about 20 prompts per keyword and distrusts one reading per day (MEA-074). Ask every tracker vendor how many runs stand behind a figure.
4. Treat clean-session tracking as a floor, not what a given user sees, because personal context changes answers (MEA-087).
5. Report each engine separately. Do not infer Google eligibility from assistant citations or the reverse (AIS-050). One agency saw ChatGPT show about a third of the visibility of AI Overviews for SEO-led work (AIS-049, hypothesis), so judge SEO-led work first in AI Overviews and AI Mode and do not call it failed on ChatGPT alone.
6. Citation sets drift around a small stable core, practitioners observe (AIS-020). Act only on sources that recur across weeks, never on one run's citations.
7. Repeated runs come before any trend claim, and tier D tactics never justify a task (AIS-040). Read vendor correlations against sample size: about 0.2 needs about 100 data points, with 10 points about 0.63 (MEA-027). Treat them as hypotheses for a site test.

### 6. Map fan-out queries

1. Assistants run sub-queries: practitioners report about 10 per Gemini prompt, about 95% without search volume, and a median of about 3 for ChatGPT (AIS-019). Target the sub-queries that repeat across runs.
2. For each priority prompt, record the sub-queries the assistant shows (Perplexity and Claude show them) and Bing's grounding queries (AIS-045), and check which ones the site ranks for. Cover each gap with a section on an existing page or a new page. Closely related questions become headings, adjacent ones supporting pages (AIS-042).
3. Google states that pages need not be rewritten for every long-tail variant. Treat phrasing variants as one page unless the SERP differs (INT-024). Never build pages for guessed fan-out variants. One agency found cited sources mostly ranked for ordinary topic keywords while fan-out added common modifiers (AIS-048, hypothesis).
4. Re-check the mapping for priority prompts monthly, because fan-out wording drifts (AIS-043, hypothesis).
5. Check platform and trust modifiers (reviews, legit, pricing, alternatives, the year) that own pages can rank for. Skip variants with site:, where only the platform can rank. Confirm that pricing and review pages exist, are readable without JavaScript and rank for brand plus price and brand plus review, and compare with the main competitors (AIS-044, INT-051, PRF-031).
6. For B2B software and local services, list the review platforms and directories that appear for money prompts and check the client's profile, review count and rating on each, per model (AIS-046).
7. If ChatGPT's fan-out names competitors and not the client, treat the gap as third-party association, not on-page wording (AIS-047, hypothesis).

### 7. Diagnose each priority prompt

1. Run two checks per prompt (AIS-039, AIS-088). Rank gap: does the site or a page naming it rank for the head query and the sub-queries? Corroboration gap: do the cited pages name the brand? Fix the gap found, not both by default.
2. Treat rankings as the entry condition, not a forecast (AIS-016). Studies with their scope: page-one Google rankings correlated about 0.65 with LLM brand mentions (finance and SaaS, January 2025), citation rates fall sharply beyond position 10, yet only about 38% of AI Overview citations come from the top 10 for the same query (863,000 keywords, March 2026), and 10 to 30% of domains cited by ChatGPT and Gemini were in Google's top 10. A lower-ranked competitor can be the cited source. Cite 38% as the current figure, not the gap to an older 76% as a trend (AIS-017).
3. When AI visibility drops, check the pages closest to revenue first, rerun the tracked buyer prompts several times and read the competitor page that replaced yours section by section (AIS-075).
4. After a traffic drop, compare generative AI impressions and clicks with Web clicks for the affected pages. Held impressions with falling clicks mean a CTR loss, not lost visibility (MEA-065).

### 8. Close rank gaps on owned pages

1. Do the same work as classic SEO: intent-complete, original pages that rank for the topic and its sub-questions. Google states not to build separate AI versions (AIS-038, AIS-003). Google recommends unique, expert-led, non-commodity content, crawlable pages, semantic HTML, good page experience, little duplication, supporting images and video, and accurate Business Profile and Merchant Center data (AIS-004, CON-006).
2. Practitioners recommend covering what the top 5 agree on, then adding what none of them has: own data, tests, prices, cases, expert input. If the page can add nothing, do not write it (CON-007).
3. Answer the question on the first screen (CON-079). Write sections a reader understands when landing in the middle: descriptive heading, early answer, the entity named, sources and numbers in the text (AIS-028). Do not split pages into fragments or append generated Q&A blocks (see the chunking dispute).
4. Do not set word counts. One study of 174,048 pages cited in AI Overviews found a 0.04 correlation between length and citation (CON-012).
5. Keep key pages current. One study of about 17 million citations found assistant-cited pages about 25.7% fresher than organic results, while AI Overviews cited slightly older pages (CON-032). Freshness weighs more for ChatGPT and Perplexity.
6. Publish decision attributes buyers ask about (material, exact dimensions, water resistance, fit) in plain text on product pages, and features and use cases on pages and feeds (AIS-067, INT-063). Google documents optional Merchant Center conversational attributes such as `question_and_answer` with product facts only (INT-062). Keep page, markup and feed identical (SDE-018).
7. Prioritise product, alternatives, comparison and versus pages (AIS-066). Keep two keyword sets and route queries only third-party pages can win ("brand review", "best X in region") to the off-site plan (INT-019).
8. Publish use-case, scenario and case-study pages where answers describe the client thinly (AIS-058, hypothesis), and describe the client for a named segment, not as best overall, on all pages and profiles (CON-074, hypothesis). Verify both with tracking.
9. Where AI Overviews cite YouTube for a topic, video can be a route in (AIS-018, vendor data). Practitioners see recent uploads favoured, so check upload dates of cited videos and plan a refresh cadence (AIS-062).
10. Google states that creating many pages to influence AI answers can be scaled content abuse (AIS-005, CON-059).

### 9. Close corroboration gaps off-site

1. Build the outreach list from sources cited for category prompts where competitors appear and the client does not (AIS-057). Practitioners observe that assistants repeat a positioning when several trusted external sources state it, and own-site claims alone are often not enough.
2. Count unlinked mentions on cited pages as progress, never as proof of cause. One vendor study (about 75,000 brands) found web mentions correlated about 0.66 with AI Overview visibility against 0.22 for backlinks (AIS-021). Whether Google counts unlinked mentions is not documented (LNK-018). Practitioners still value a followed editorial link more (LNK-063).
3. Target "best X" lists and industry articles that rank or are cited for category prompts. Give authors accurate facts or a trial. Never pay, offer commission or credits on your own initiative (LNK-063, AIS-060). Digital PR that earns editorial coverage is the unpaid route.
4. Before outreach to a cited third-party page, check its organic traffic with rank tracking and backlink data. Count citations, not retrievals (AIS-063, hypothesis).
5. Invest only where the client's own cited-domain data points, per engine, over several weeks (AIS-022, AIS-087). For Reddit, use one own, disclosed account, only where the audience already discusses the category and only in threads that are actually cited (AIS-087, SPM-022). Never make a third-party platform the main channel (SPM-065).
6. Build a steady process for genuine reviews and never buy them. Compare review counts with brands that keep appearing, as an observation, not a threshold (AIS-059, hypothesis).
7. Use press releases only for genuine news. Check brand prompts often afterwards (AIS-070). Placing releases on strong syndication hosts to seed brand facts is a grey tactic (AIS-090, see Grey tactics). Track live and lost status of releases and placements, which practitioners see archived after about 90 days (IDX-071).
8. Keep own "best X" lists to a handful and even-handed (AIS-064, SPM-024, see Decision rules).

### 10. Keep brand facts and the entity consistent

1. Keep address, people, prices, features and target segment current and identical on the site and third-party profiles. After a material change, state it explicitly on the site, and for larger companies in a press release (AIS-061).
2. Use one official name and one short factual description everywhere, with `legalName` and `name` in Organization markup (SDE-034). Make a fact-rich About page the entity home, with a plain descriptive block above the storytelling (SDE-036).
3. Find conflicting facts with a knowledge panel search, the Knowledge Graph Search API and a few prompts, and resolve each in one place, such as a dated facts table (SDE-037).
4. For founders and brands, check knowledge panel existence, claim status and same-name confusion, and fix Wikidata, Organization markup with sameAs and profiles (AIS-074). Google states panels cannot be requested or bought (SDE-033). Never promise one.
5. Prefer the About page to a separate grounding page (SDE-053, AIS-091, see Decision rules).
6. Keep pricing, specs and contact pages correct in every market and in English (LOC-072).

### 11. Protect branded results and brand answers

1. Track the plain brand query and its suggested variants, record the AI Overview text and the top 20 results for each, and fix the owned pages that rank for them first (AIS-071). Practitioners observe that Google's AI features move sooner than answers resting on training data.
2. Answer each recurring criticism on an owned page (prices and fees, cancellation, a statement on a past incident) before a crisis (INT-057, hypothesis). When a negative theme repeats in answers, publish specific factual content on it and re-measure over months. Answer Reddit criticism on owned pages, because brand replies in subreddits are often removed (AIS-069).
3. Testing idea only: genuine customer video testimonials with brand query words in title and description and transcripts as text. Count owned URLs in the top 20 branded results before and after (AIS-072, hypothesis).
4. Trace each claim in competitor or expert answers to its source and check whether it rests only on self-published or paid material (AIS-070).
5. When a harmful page is removed from Google, check Bing and each assistant separately and report the page to Bing too (AIS-053, hypothesis).
6. When new scam, fraud or lawsuit wording appears, trace the cited sources, document planted pages with dates, report them to the platforms and Google, and answer genuine complaints on owned pages (SPM-084). Recommend an official account that answers criticism openly, never deletion or paid voices (SPM-097).

### 12. Local businesses

1. Check the mobile SERP per core keyword for AI local packs and AI Overviews naming national brands, and measure AI local visibility separately (LOC-052).
2. State trust facts (years, accreditations, awards), every served area and attributes in plain text on the site, the same way as in directories (LOC-054). Write the homepage and service page openings as accurate listing text, and write the profile description once, plainly (LOC-054, LOC-027).
3. Business websites are the largest source in AI local answers. One study of Gemini citations for about 1,500 local queries found them at about half of citations, with repeated queries reusing only about 40 to 46% of cited domains (LOC-055). Judge local AI visibility over many runs.
4. Practitioners see more weight on third-party signals and trust facts in AI local results (LOC-053, hypothesis). Set up Bing Places, Apple Business Connect and Yelp and keep them identical to the Business Profile (LOC-032).
5. Ask each customer for a review in their own words, never for keywords, and check which details AI answers quote (LOC-038).
6. Compare the order of AI local results with self-ranking lists on competitor sites and record matches. For the client, quote real awards from the awarding body (SPM-082).

### 13. Controls: prepare the decision, never take it

1. Agents never change AI controls or crawler blocks on their own. Before any decision, show the client the clicks and impressions from the generative AI report that would be lost (AIS-015).
2. Google states that `nosnippet`, `data-nosnippet` and `max-snippet` limit what it shows in Search including AI features, and `noindex` removes the page (AIS-007). Use them only for a legal or business reason (TTL-025).
3. Google states that the Search generative AI control in Search Console is one property-level switch for AI Overviews, AI Mode and Discover AI. It usually takes effect within one to two days, inherits from the closest parent property, is no ranking signal elsewhere and does not touch training (AIS-008).
4. Google states that Google-Extended governs Gemini training and grounding, not Search or AI Overviews (AIS-009, AIS-086). Never present it as a way out of AI Overviews or out of all Google training (AIS-010, practitioner retelling of testimony).
5. Record the client's training decision once. Recheck the status of the shared robots.txt AI-training token before implementing it (AIS-011, UPD-012). Decide on blocking CCbot with the client as a long-term trade-off. One test saw no LLM answers from Common Crawl-only access after 10 weeks (AIS-052).
6. Google states users can choose preferred sources, shown in AI Overviews and AI Mode since May 2026 (AIS-006). Any site with fresh content is eligible at domain or subdomain level, and the AI placements need the site included in generative AI features (AIS-079). Before proposing the button, check the host in the source preferences tool and the generative AI control, and build the button as one reusable component. Never sell it as a ranking factor or Discover lever (AIS-080).

### 14. Audit competitors and vendors for manipulation

Use these only as recognition signals. Record the source and owner, report it, never copy it, never benchmark against it.

1. Signs of manipulated AI visibility: self-serving lists on brand-controlled or shell publishers, brand-owned "reviews" domains, invented award bodies, undisclosed paid placement in top-cited lists, hidden instructions in "summarize with AI" buttons, satellite sites in a third-party voice, coordinated mass mentions or releases, dated posts declaring a new market leader (SPM-075).
2. Self-declared titles and awards repeated by AI Overviews (SPM-078). Review videos or articles that show no product use and end in one alternative (SPM-077). Fake endorsement networks with hidden common ownership (SPM-033).
3. Self-promotional listicles at scale (own product first, several times the space, many calls to action) (SPM-080). Hidden ownership of review sites that rate one brand first (SPM-081). Mention swaps with links and keyword-named list domains that rank their owner first (SPM-083).
4. Followed links from many roundups that list products from unrelated industries (SPM-050). Bought community reach: off-theme subreddits ranking for commercial queries, single-purpose accounts (SPM-066). Parasite placements on third-party hosts (SPM-011).
5. Cloaking: Markdown or text served only to AI user agents, hidden `.md` endpoints, content for one crawler only (SPM-027, SPM-015, AIS-083). Hidden text and prompt injection: zero-contrast text, prompt-like phrasing, FAQ markup not visible on the page (SPM-028, AIS-031).

### 15. Verify and report changes

1. Plan from the SERP features observed for the client's queries, not from announcements (AIS-078).
2. For any content restructure, compare per-engine AI visibility for a fixed prompt set and the page's Search Console clicks over four to eight weeks against unchanged pages of the same type (AIS-082). Use the same design for FAQ content (AIS-084).
3. Pages under about 100 clicks per week rarely give a readable page-level result. Measure them as a group with the same change (MEA-021).
4. Annotate windows. When positions or CTR moved from late August 2026, check Search Console per query and the live layout before blaming the August spam update, because the google.com/goto redirects and expanded AI Overviews began then (UPD-080, AIS-081).

## Decision rules

- **Is AI visibility just SEO?** Google and several channels say ranking for the query or a sub-query comes first. Others, several selling trackers or placements, say corroboration, reviews and lists decide which brand gets recommended. Verdict: the first holds for the retrieval gate, the second for which retrieved brand is named. Diagnose both gaps per prompt and fix the one found (AIS-088, AIS-039, tier C).
- **Separate AI versions, llms.txt, Markdown copies?** Google states none are needed and llms.txt neither helps nor harms Search (AIS-003, UPD-025). Some vendors report more mentions after bundled changes without a control. Tests point the other way: pages linked only from llms.txt got no AI crawler visit and small panel tests found no effect. Verdict: harmless, not a lever. Never propose either. If a client insists, add llms.txt alone, log the date and compare AI crawler hits and AI visibility before and after with nothing else changed (AIS-083, tier C). Markdown served only to AI crawlers is cloaking.
- **Chunking into self-contained blocks?** Google states its systems pick the relevant part and chunking gives no lasting edge. Practitioners argue retrieval works on passages and some prescribe 80 to 300 words per block, with no controlled test and several selling courses. Verdict: no settled truth. Restructure only pages that also need it for readers, change nothing else, and test per step 15 (AIS-082, AIS-028, tier C).
- **FAQ markup or FAQ blocks?** Google states FAQ rich results stopped on 2026-05-07 and existing markup does no harm (AIS-029). Some practitioners say FAQ blocks get cited, and two samples from one vendor contradict each other. Verdict: no effect on Google's results page, no settled truth for other assistants. Keep existing markup, do not add it for AI, and add FAQ content only from Search Console queries, sales questions or observed fan-out (AIS-084, AIS-030, tier D for the AI claim).
- **Schema for AI?** Google states no special schema exists for AI Overviews or AI Mode (SDE-003). One matched study of 1,885 pages found no meaningful citation change in AI Mode or ChatGPT (SDE-009, tier B). One controlled study saw LocalBusiness markup lift ChatGPT positions, and Bing says markup helps Bing and Copilot. Verdict: the no-effect side is stronger for Google's AI features, no settled truth for ChatGPT and Bing. Implement markup for rich results and entity clarity, never as an AI promise. To test: baseline of at least 20 runs per prompt, markup on half of comparable pages, compare after six to eight weeks (SDE-051, tier C).
- **GEO lab tactics (statistics, quotes, sources)?** Gains in simulated engines only. Treat as normal content practice, never as a citation tactic (AIS-023, tier D). Claims that a markup, file or phrase gets content cited are speculation (AIS-031, tier D).
- **How many clicks do AI Overviews take?** Studies agree on direction: about 58% lower position 1 CTR (300,000 keywords, December 2025 against December 2023), position 1 about 27% to 11% in Germany, clicks on 8% against 15% of visits (AIS-024, OPP-021, tier B). Size varies by industry, query type and position. Below position 3 the studies conflict, so size from the lower values (OPP-027). Compare the site's own clicks per query group before and after an AI Overview appeared, and use study ranges only as fallback (OPP-057).
- **Do AI referrals matter?** One side reads low referral numbers as proof of a minor channel. The other sees a brand channel whose effect does not show in clicks (MEA-066, AIS-077, tier C). Report presence in answers next to referrals, and report AI visibility as influence, never as a traffic promise.
- **How to sample?** One camp runs many reworded prompts once, the other repeats each prompt 5 to 20 times a day and expects about 30 runs to settle. Verdict: they answer different questions. Use reworded sets for level, fixed repeated sets for change, report ranges, buy extra runs only when a decision depends on them (MEA-087, tier C).
- **Reddit and UGC share?** Vendor data ranks Reddit among the top cited domains. A local study of 6.8 million citations found about 2%, ChatGPT's Reddit citations fell after an August 2026 model change, and a local Gemini study saw Reddit fall from 13.7% to 1.7% (AIS-087, AIS-022, LOC-055). Verdict: no settled general share. Decide from the client's own cited-domain data over several weeks.
- **Third-party mentions or own pages?** Practitioners say external sources decide whether a brand is named (AIS-057, tier C). One agency says own use-case pages supply how it is described (AIS-058, tier D). They complement each other. Check both in answer text.
- **Own "best X" list?** Default: a handful, even-handed, equal space, neutral wording, reasons for the own ranking (AIS-064, tier C). It is grey/white borderline only if the own placement is honest and not automatically first, criteria are stated, every entry gets fair pros and cons and nothing is exaggerated, with ownership disclosed. Propose it only with human approval and never at scale (SPM-024). Practitioners relay that self-ranked lists get cited while the brand is left out (SPM-079, tier D). Contested: one agency publishes openly framed lists with the client first and more space, against cases of brands hit after doing this at scale (AIS-065, tier D). If a client insists, apply the shared limits (low volume, no posing as neutral review, no self-awarded rank) and watch rank tracking and AI visibility.
- **Inauthentic mentions?** Google states seeking them does not help, because the same quality and spam systems apply (AIS-003, LNK-037, SPM-076). A host argued a handful works, while expecting such channels to be caught (SPM-077, tier D). Google's statement stays the rule. Recommend disclosed creator programmes, real reviews and earned coverage.
- **Grounding page or About page?** No evidence that a separate page beats a good About page. Use one only against same-name ambiguity. A visible, accurate, normally linked facts page is white. One hidden from users or served only to bots is cloaking. Measure AI brand descriptions before and after over at least four weeks (SDE-053, AIS-091, tier C and D).
- **Training opt-out?** A business decision separate from search visibility. Google-Extended does not affect AI Overviews (AIS-009, AIS-086). Blocking GPTBot or ClaudeBot keeps their search visibility (AIS-012).

### Grey tactics (proposal only, with risk note and human approval)

- **Paid or affiliate placement in cited "best X" lists** (AIS-089, LNK-081, SPM-050). Used in crowded B2B software and consumer categories. Google's link spam policy covers paid links that pass value. Enforcement hits list sites more often than buyers, and assistants drop brands backed only by self-serving lists. Labelled placements with `rel="sponsored"` are compliant. Unlabelled paid placement is grey with legal risk. A bought first place presented as independent is black. Safer: ask authors to assess the product on merit, earned reviews and digital PR.
- **Press releases on strong syndication hosts to seed brand facts** (AIS-090). Works within hours, fades on cheap hosts. Google takes no action against genuine news releases. Only for genuine news. Invented claims, titles or awards are black. Safer: earned coverage of the same news.
- **Own content on strong third-party hosts** (SPM-011, SPM-065). Used for competitive queries. The site reputation abuse policy applies, and rankings reportedly last a few months. Own content on own, disclosed profiles is not this policy. Safer: own domain and earned coverage.
- **Noindexed domain fed only to LLM crawlers** (SPM-015, tier D). Scaled content policy applies once anything is indexed, and different content for bots on one URL is cloaking.

Black tactics (cloaking, hidden text or prompt injection, fake reviews, fake endorsement networks, alt accounts, astroturfing, invented awards) appear in step 14 as recognition signals only (SPM-027, SPM-028, SPM-033, SPM-022, SPM-097).

## Output

Hand back, in this order:

1. **Access check**: indexing and snippet eligibility of priority pages, crawler rules per bot, bot visits from logs, raw HTML gaps. Mark anything unverified.
2. **Baseline**: per engine and prompt cluster, presence rate with run count and range, linked citations, attribution accuracy, sentiment themes. Generative AI report clicks and impressions with the date range. AI referrals as a lower bound, self-reported AI leads, conversions by source.
3. **Sizing**: AI referral share and conversion volume from the site's data, AI Overview exposure share, any study range used as fallback with its scope.
4. **Diagnosis per priority prompt**: rank gap, corroboration gap, or both, with the sub-queries and cited sources seen across runs.
5. **Recommendations**, ranked by expected effect on conversions and effort. Each carries: topic, rule ID, tier in the right wording (Google states / study scope and range / practitioners recommend / hypothesis to test), the data seen on the site, the engine it targets, the metric and the verification window (for example four to eight weeks against unchanged pages, or ranges that must not overlap).
6. **Decisions for the human**: control or crawler changes with the clicks and impressions at stake, grey tactics with their risk note, disputed claims with both positions and the proposed test.
7. **Recognition findings**: manipulation signals seen at competitors or vendors, with source, owner and date.
8. **Measurement plan**: prompt design (level or change), runs per prompt, engines and their weights, annotations for model changes and SERP layout changes.

## Rules this skill applies

- AIS: AIS-001, AIS-002, AIS-003, AIS-004, AIS-005, AIS-006, AIS-007, AIS-008, AIS-009, AIS-010, AIS-011, AIS-012, AIS-013, AIS-014, AIS-015, AIS-016, AIS-017, AIS-018, AIS-019, AIS-020, AIS-021, AIS-022, AIS-023, AIS-024, AIS-025, AIS-026, AIS-027, AIS-028, AIS-029, AIS-030, AIS-031, AIS-032, AIS-034, AIS-035, AIS-036, AIS-037, AIS-038, AIS-039, AIS-040, AIS-041, AIS-042, AIS-043, AIS-044, AIS-045, AIS-046, AIS-047, AIS-048, AIS-049, AIS-050, AIS-051, AIS-052, AIS-053, AIS-054, AIS-055, AIS-056, AIS-057, AIS-058, AIS-059, AIS-060, AIS-061, AIS-062, AIS-063, AIS-064, AIS-065, AIS-066, AIS-067, AIS-068, AIS-069, AIS-070, AIS-071, AIS-072, AIS-073, AIS-074, AIS-075, AIS-076, AIS-077, AIS-078, AIS-079, AIS-080, AIS-081, AIS-082, AIS-083, AIS-084, AIS-086, AIS-087, AIS-088, AIS-089, AIS-090, AIS-091
- BOT: BOT-035
- CON: CON-006, CON-007, CON-012, CON-032, CON-059, CON-074, CON-079
- IDX: IDX-049, IDX-071
- INT: INT-014, INT-019, INT-020, INT-024, INT-050, INT-051, INT-057, INT-062, INT-063
- LNK: LNK-018, LNK-037, LNK-063, LNK-081
- LOC: LOC-027, LOC-032, LOC-038, LOC-052, LOC-053, LOC-054, LOC-055, LOC-072
- MEA: MEA-021, MEA-027, MEA-036, MEA-061, MEA-062, MEA-063, MEA-064, MEA-065, MEA-066, MEA-067, MEA-068, MEA-074, MEA-078, MEA-079, MEA-086, MEA-087
- MED: MED-059, MED-067, MED-068, MED-069, MED-070, MED-071, MED-072, MED-073, MED-074
- OPP: OPP-015, OPP-018, OPP-021, OPP-027, OPP-029, OPP-034, OPP-049, OPP-050, OPP-053, OPP-057, OPP-058, OPP-059
- PRF: PRF-031
- SDE: SDE-003, SDE-009, SDE-010, SDE-018, SDE-033, SDE-034, SDE-036, SDE-037, SDE-051, SDE-053
- SPM: SPM-011, SPM-015, SPM-022, SPM-024, SPM-027, SPM-028, SPM-033, SPM-050, SPM-065, SPM-066, SPM-072, SPM-075, SPM-076, SPM-077, SPM-078, SPM-079, SPM-080, SPM-081, SPM-082, SPM-083, SPM-084, SPM-097
- TTL: TTL-025
- UPD: UPD-011, UPD-012, UPD-021, UPD-025, UPD-027, UPD-033, UPD-046, UPD-080

---
id: uVZPH93PphA
kind: video
title: "SISTRIX SEO Talk: Round 18 (Recording) (Beus, Weißbach, Hövener & von Hülsen) | OMT Podcast #332"
channel: "OMT"
date: 2026-11-01
date_precision: exact
url: https://www.youtube.com/watch?v=uVZPH93PphA
---

# SISTRIX SEO Talk: Round 18 (Recording) (Beus, Weißbach, Hövener & von Hülsen) | OMT Podcast #332

OMT, published 2026-11-01. [Watch on YouTube](https://www.youtube.com/watch?v=uVZPH93PphA)

Own summary in our words. No transcript is published.

## Summary

Monthly SISTRIX SEO talk recorded about five weeks after 17 September 2026 (late October 2026; Julia Weißbach absent). Topics: Google's new warning against fabricated author profiles, ChatGPT's model and answer-layout changes, Google's UGC Fresh Data Program, page speed as a ranking factor (host anecdote vs panel scepticism), handling planned downtime with 503, Google feeding wrong SERPs to scrapers, GSC BigQuery export, the EU comparison-site box, B2B vs B2C AI assistant usage, Bing AI topic reports, AI Mode links, Knowledge Graph/Wikidata work, Discover and Google's publisher AI pilot.

## Points

- [0:02:02](https://www.youtube.com/watch?v=uVZPH93PphA&t=122s) Google's people-first content guidance now states that fabricating creator profiles (AI headshots, invented names, false credentials) is deception and a low-quality signal; useful as a citation when clients want fake author boxes. (evidence: official google)
- [0:03:02](https://www.youtube.com/watch?v=uVZPH93PphA&t=182s) High-quality AI-assisted content without a named author is acceptable to Google as long as a human has reviewed and approved it and it is genuinely useful, per the panelist's reading of Google's guidance. (evidence: official google)
- [0:04:03](https://www.youtube.com/watch?v=uVZPH93PphA&t=243s) In October 2026 ChatGPT switched model versions, temporarily dropped its UTM attribution parameter (so ChatGPT referral traffic looked like it vanished) and moved to dynamically assembled answer blocks; the speaker expects Google to move to dynamic result layouts too. (evidence: practitioner experience)
- [0:06:05](https://www.youtube.com/watch?v=uVZPH93PphA&t=365s) Google launched a UGC Fresh Data Program: a separate pipeline for large forums and social platforms to push new posts to Google. Panelists see it as a faster indexing route only, with no ranking benefit, and not a reason to start a forum. (evidence: official google)
- [0:07:06](https://www.youtube.com/watch?v=uVZPH93PphA&t=426s) LLM workflows that pull SERPs to compare page content with AI Overviews, PAA and competitors broke because most SERP API providers now return poor or wrong results. (evidence: practitioner experience)
- [0:08:08](https://www.youtube.com/watch?v=uVZPH93PphA&t=488s) The OMT host attributes almost all of a visibility recovery to fixing severe site-speed problems; Hövener sees speed as a tie-breaker, with indirect effects via crawl budget, impatient AI crawlers (high TTFB) and users, and Beus recalls a SISTRIX analysis that only grossly bad speed shows ranking effects. (evidence: case study)
- [0:12:10](https://www.youtube.com/watch?v=uVZPH93PphA&t=730s) Improving INP is often blocked by the CMS or shop system and many clients cannot justify the effort; not every Core Web Vital can be made green. (evidence: practitioner experience)
- [0:17:16](https://www.youtube.com/watch?v=uVZPH93PphA&t=1036s) If a site must go offline (e.g. emergency security patching), serve HTTP 503 with an optional Retry-After header, keep robots.txt reachable, and show a helpful maintenance page; short outages of a day or two are not a big ranking problem. Shop systems often have a maintenance mode that does this correctly. (evidence: official google)
- [0:18:17](https://www.youtube.com/watch?v=uVZPH93PphA&t=1097s) Recent PHP, Node.js and other vulnerabilities forced many sites offline and two well-known German SEO sites were hacked; reducing the publicly executable attack surface (static HTML, only cart or checkout dynamic) limits outages. (evidence: practitioner experience)
- [0:22:20](https://www.youtube.com/watch?v=uVZPH93PphA&t=1340s) Since late September 2026 Google sometimes returns plausible but wrong search results to automated queries instead of blocking them, after earlier steps (JavaScript requirement, removal of num=100, redirecting result links). SISTRIX now scores the plausibility of each SERP against history and only keeps results it trusts; rejection rates range from about 5% to over 50% by query type. (evidence: practitioner experience)
- [0:28:24](https://www.youtube.com/watch?v=uVZPH93PphA&t=1704s) Search Console is the only primary source for performance and index data; switching third-party tools does not escape scraping problems. All online marketing data is directional, including keyword volumes. (evidence: opinion)
- [0:31:24](https://www.youtube.com/watch?v=uVZPH93PphA&t=1884s) The GSC BigQuery bulk export delivers far more data than the API, which delivers more than the interface: Wingmen sees up to about 70% more keywords via BigQuery than the same API query, with similar gaps for impressions and smaller for clicks; it also keeps data beyond 16 months. (evidence: case study)
- [0:35:25](https://www.youtube.com/watch?v=uVZPH93PphA&t=2125s) Since September 2026 Google shows a comparison-site box on many EU product searches under the EU Commission's requirements; SISTRIX measured 51 providers in Germany, with Google Shopping in about 80% of boxes and in the top three in almost half. (evidence: large study)
- [0:38:25](https://www.youtube.com/watch?v=uVZPH93PphA&t=2305s) A Wingmen survey of 1,000 German internet users found ChatGPT dominates private AI use (near 50% of respondents), while at work about a third use no AI, ChatGPT is less dominant, and Claude and Microsoft Copilot take larger shares. For B2B or affluent audiences, Copilot and Bing matter more. (evidence: large study)
- [0:43:31](https://www.youtube.com/watch?v=uVZPH93PphA&t=2611s) Bing Webmaster Tools' AI topic reports (grounding queries grouped into topics, competitor citations) are worth using, but they show Microsoft's world only, and low citation coverage of a topic is not a reason to create content unless the topic has business value. (evidence: opinion)
- [0:46:33](https://www.youtube.com/watch?v=uVZPH93PphA&t=2793s) Google's added inline links in AI Mode and its 'billions of clicks' claims lack a comparison with classic SERPs; users of AI search rarely click, and SISTRIX sees Google surfacing a lot of YouTube, so many clicks may stay inside Google. (evidence: opinion)
- [0:48:35](https://www.youtube.com/watch?v=uVZPH93PphA&t=2915s) For AI brand and product recommendations, ensure correct representation in Google's Knowledge Graph and Shopping Graph: product feeds, Merchant Center and structured data for shopping; for entities, richer schema.org properties that state relationships, and a correct, complete Wikidata entry. Fix wrong facts (CEO, location, confused brands) on prominent pages. (evidence: practitioner experience)
- [0:55:39](https://www.youtube.com/watch?v=uVZPH93PphA&t=3339s) Discover traffic is fully at Google's discretion and should not be planned as a stable channel; reports about Discover becoming an AI super app came from a job posting, not an announcement. (evidence: opinion)
- [0:57:40](https://www.youtube.com/watch?v=uVZPH93PphA&t=3460s) Google's AI contribution pilot that pays publishers is a test with a few hundred sites; the panelist doubts it becomes a viable business model because payments would not cover human-written content. (evidence: opinion)

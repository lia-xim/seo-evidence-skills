---
id: hDYQ3AqMOOs
kind: video
title: "Query Fan Out - What it is, How it Works, and What You Should Do About it for AI Search Strategy"
channel: "iPullRank"
date: 2026-01-16
date_precision: exact
url: https://www.youtube.com/watch?v=hDYQ3AqMOOs
---

# Query Fan Out - What it is, How it Works, and What You Should Do About it for AI Search Strategy

iPullRank, published 2026-01-16. [Watch on YouTube](https://www.youtube.com/watch?v=hDYQ3AqMOOs)

Own summary in our words. No transcript is published.

## Summary

Webinar recorded in January 2026 (pitch deadline Jan 31 mentioned, Danny Sullivan's chunking remarks 'last week'; apify date approximate). Mike King explains query fan-out in AI search, retells third-party data on fan-out size and citation overlap, shows how to get fan-out queries from ChatGPT and the Gemini API, and argues for passage-level 'relevance engineering' including chunk-friendly writing, which he defends against Google's public advice. Heavy promotion of his open-source Qforia tool, agency services and SEO Week.

## Points

- [4:04](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=244s) AI search systems expand a prompt into many synthetic sub-queries, retrieve passages for each, then compare passages pairwise before the final model writes the answer; each sub-query a page ranks for acts like an extra raffle ticket for citation. (evidence: practitioner experience)
- [8:06](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=486s) Gemini fan-outs average about 10.7 sub-queries per prompt (up to 28), about 6.7 words long, and about 95% have no measurable search volume. (evidence: large study)
- [7:06](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=426s) Profound data retold: overlap between ChatGPT citations and Google rankings rises from about 19% (seed query) to about 39% when fan-out queries are included, about 62% of ChatGPT citations come from outside Google results, and there is little position bias within the ranking set. (evidence: large study)
- [8:06](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=486s) Per retold Profound data, a single URL ranking across several fan-out queries builds consensus, but returns diminish after about two queries; one strong page can cover many sub-queries. (evidence: large study)
- [6:05](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=365s) A cited earlier dataset (attributed to 'Zip', likely ZipTie) found only about a 25% chance that a Google top-10 page appears in other AI platforms' answers. (evidence: large study)
- [10:07](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=607s) Fan-out sub-queries are routed to preferred content types (video, printable guide, infographic, specific article types); if a site lacks the expected format it is not eligible for that sub-query. (evidence: speculation)
- [16:11](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=971s) ChatGPT's response metadata exposes its search queries, and it decides whether to open a page from URL, title and the search snippet (the snippet Google shows, often rewritten), so snippet clarity affects whether a page gets read. (evidence: practitioner experience)
- [18:13](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1093s) Calling the Gemini API with Google Search grounding returns the grounding queries used, which serves as a proxy for whether and how grounding happens for a prompt in Google's systems. (evidence: practitioner experience)
- [19:14](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1154s) A 'reverse intersect' grounds synthetic fan-out lists in reality: pull the cited URLs from AI answers, fetch the queries they rank for, and intersect them to find the queries actually used. (evidence: practitioner experience)
- [25:19](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1519s) API-based AI tracking returns different results from the consumer front ends; to know what users see, the front end must be scraped. ChatGPT also appears to cache results after a few repeated runs of the same prompt. (evidence: practitioner experience)
- [29:21](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1761s) ChatGPT fetches URLs live and gives up on slow servers; HTTP 499 (client closed request) in logs signals the fetcher timed out, so slow time to first byte can cost AI citations. (evidence: practitioner experience)
- [30:23](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1823s) AI systems retrieve passages, so content should be structured in self-contained passages with clear heading boundaries; the speaker defends this against Google's public advice not to chunk content for LLMs. (evidence: practitioner experience)
- [31:25](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1885s) A review of Google's Discovery Engine (Vertex AI Search) API found default chunks of about 500 tokens with an option to include headings in chunks. (evidence: practitioner experience)
- [32:27](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1947s) Sentences that state subject, predicate and object explicitly, use concrete data points and avoid vague pronouns are easier for retrieval systems to extract and score as relevant. (evidence: opinion)
- [28:21](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1701s) AI visibility depends on the whole content ecosystem: YouTube is said to be the second most cited source across AI platforms, Reddit and other UGC matter, and digital PR spreads the brand message. (evidence: opinion)
- [28:21](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=1701s) The agency sees value in using schema.org vocabulary beyond the types that trigger Google rich results. (evidence: practitioner experience)
- [41:36](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2496s) To replicate retrieval scoring, embed pages with the same family the platform uses (Gemini or OpenAI embeddings); open-source options (Gemma, mixedbread) and vector columns in standard databases suffice without a dedicated vector DB. (evidence: practitioner experience)
- [44:36](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2676s) Increasing personalization (personal context) means vague prompts get answered from user context, so broad generic content will lose visibility to persona-specific content. (evidence: speculation)
- [45:36](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=2736s) The speaker considers near-identical location pages unproblematic because each ranks in its own location. (evidence: opinion)
- [3:03](https://www.youtube.com/watch?v=hDYQ3AqMOOs&t=183s) The speaker's 2023 model predicted AI Overviews would cut CTR by 20 to 60% depending on vertical; he reports NerdWallet later lost 37.3% against a predicted 30.81%. (evidence: case study)

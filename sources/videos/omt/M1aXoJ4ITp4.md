---
id: M1aXoJ4ITp4
kind: video
title: "SISTRIX Website Clinic: Live-SEO-Analyse mit Hands-on-Tipps!"
channel: "OMT"
date: 2025-12-17
date_precision: exact
url: https://www.youtube.com/watch?v=M1aXoJ4ITp4
---

# SISTRIX Website Clinic: Live-SEO-Analyse mit Hands-on-Tipps!

OMT, published 2025-12-17. [Watch on YouTube](https://www.youtube.com/watch?v=M1aXoJ4ITp4)

Own summary in our words. No transcript is published.

## Summary

Live audit of one Austrian school-book publisher site with a shop, recorded mid-December 2025 (GSC data to 30 Nov 2025, Christmas wishes, a Google update 'last week' still rolling out; Apify date 2026-01-06 is approximate). The auditor shows how to verify a reported visibility drop (country setting, GSC year-on-year, search volume change), then finds a contradictory robots.txt/meta robots/canonical setup, mixed 301/302 host redirects, internal links to redirects and 404s, thin Product markup, duplicate titles and navigation problems. She closes with keyword-gap and prompt-gap analysis in Sistrix.

## Points

- [0:04:12](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=252s) Visibility tools default to one country; a drop for a site in another market can look tiny until the correct country index is selected (here Austria showed a near-halving that the German index hid). (evidence: case study)
- [0:09:14](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=554s) A visibility index drop must be checked against real traffic: here visibility roughly halved while GSC clicks fell only about 7% year on year (about 440k to 408k, Sept to Nov). (evidence: case study)
- [0:07:13](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=433s) Traffic dips often match holidays and school calendars; compare with the same period of the previous year rather than the previous weeks. GSC keeps only 16 months, so full-year comparisons need exported data. (evidence: case study)
- [0:10:14](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=614s) Fewer clicks are not always a ranking loss: check average position, impressions, search volume change (here one keyword fell from 1,300 to 880 monthly searches) and SERP layout before acting. Rising impressions with falling clicks can hint at AI Overviews but is not proof. (evidence: case study)
- [0:18:22](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=1102s) Not every lost keyword is worth recovering; off-topic informational rankings can be let go, while lost keywords that fit the business and intent should be reviewed against the current SERP. (evidence: practitioner experience)
- [0:22:27](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=1347s) Time to First Byte was the main speed problem (field data in CrUX near the poor threshold) and GSC crawl stats also showed high average response times; LCP, INP and CLS were acceptable. (evidence: case study)
- [0:26:31](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=1591s) Lab data (PageSpeed Insights simulation without cache) often looks worse than field data; prioritise field data, and if no CrUX data exists, the site likely has too little traffic. (evidence: practitioner experience)
- [0:34:36](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2076s) Pages blocked in robots.txt but marked index,follow with a canonical to another URL send three conflicting signals; Google indexed such a URL without being able to read it ('no information available' snippet). (evidence: case study)
- [0:33:35](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2015s) Per-product 'question about this product' links each generate a new URL; such URL-generating widgets create masses of irrelevant URLs even when blocked in robots.txt. (evidence: case study)
- [0:36:37](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2197s) Host and slash variants (http/https, www/non-www, trailing slash) should all 301 to one version; the site mixed 301, 302 and canonicals for these, which is inconsistent. (evidence: practitioner experience)
- [0:38:38](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2318s) The site linked internally to 230 redirecting URLs (including 19 http URLs linked 105 times) and 36 broken URLs; these should be updated to final targets. (evidence: case study)
- [0:39:39](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2379s) For product pages, uniqueness beats length: keep distinguishing details like ISBN in titles even if they get truncated, rather than shortening into duplicates. Merge duplicate pages such as repeated webinar pages with identical titles and H1s. (evidence: opinion)
- [0:41:40](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2500s) Category pages for different subjects (e.g. German vs English for one school type) had identical generic headings; each needs a unique H1 and header aligned to a chosen keyword such as subject plus school type. (evidence: practitioner experience)
- [0:44:43](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2683s) The shop marked up very little Product data; adding availability, brand and other Google-required attributes is needed for free product listings and grids. (evidence: practitioner experience)
- [0:45:45](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2745s) Related-product modules showing unrelated items (e.g. maths material on a job-application book page) waste relevance; show products from the same or a similar category. (evidence: opinion)
- [0:46:46](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2806s) A refined keyword gap: filter for keywords where the competitor ranks top 10 and the site ranks 11 or worse with some volume, instead of only 'competitor ranks, we do not'. Exclude competitor-own products the site cannot sell. (evidence: practitioner experience)
- [0:52:54](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=3174s) Prompt gap analysis: take a competitor's monitored prompts, filter answers that do not mention the own brand, and move relevant ones into tracking before optimising content for them. (evidence: practitioner experience)
- [0:54:55](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=3295s) Auditor reports that at Search Central Live Zurich (the week before) John Mueller and colleagues said good SEO is the foundation for AI search visibility. (evidence: official google)
- [0:49:52](https://www.youtube.com/watch?v=M1aXoJ4ITp4&t=2992s) A multi-level navigation that resets filters and hides subjects made it hard for users to find products; the client blamed a new menu for the visibility drop, and the auditor suspects confusing crawl signals instead or in addition. (evidence: case study)

---
id: _rbep2GAgH4
kind: video
title: "The Big On-Page FAQ: 20 Common Questions!"
channel: "Bloofusion"
date: 2026-10-15
date_precision: exact
url: https://www.youtube.com/watch?v=_rbep2GAgH4
---

# The Big On-Page FAQ: 20 Common Questions!

Bloofusion, published 2026-10-15. [Watch on YouTube](https://www.youtube.com/watch?v=_rbep2GAgH4)

Own summary in our words. No transcript is published.

## Summary

Webinar recording (German despite the English title) answering 20 recurring on-page questions: structured data benefits, CMS choice and JavaScript, GSC 'not indexed' statuses, images and Core Web Vitals, alt text, soft 404s, ignored canonicals, hreflang, meta descriptions, sitemaps, author bylines, brand in titles, heading order, click depth, page speed, noindex for legal pages, URL paths, status codes, boilerplate, and AI-generated content.

## Points

- [1:01](https://www.youtube.com/watch?v=_rbep2GAgH4&t=61s) Google supports only about 25 schema.org types. Real benefits are rich results (CTR, e.g. Product/Offer, Recipe) and access to features like Google Jobs or Discover; informational markup like Organization and claimed 'semantic understanding' or GEO effects have no proof. (evidence: practitioner experience)
- [4:03](https://www.youtube.com/watch?v=_rbep2GAgH4&t=243s) Standard CMS and shop systems now cover almost all SEO basics; the critical check when choosing one is JavaScript dependence, because AI crawlers mostly do not execute JavaScript. (evidence: practitioner experience)
- [6:05](https://www.youtube.com/watch?v=_rbep2GAgH4&t=365s) Filter the GSC page report to submitted pages. 'Not indexed' statuses lag, so re-check via URL Inspection API. 'Discovered' often means not yet crawled (e.g. mass uploads); 'Crawled' usually signals low quality, and repeated low quality makes Google less willing to index new pages. (evidence: practitioner experience)
- [9:07](https://www.youtube.com/watch?v=_rbep2GAgH4&t=547s) Image file size mainly matters for the LCP element (green threshold 2.5 s); it must never be lazy-loaded, while all below-the-fold images should be. Missing width/height attributes cause layout shift; images hardly affect INP. srcset support helps serve smaller files on mobile. (evidence: practitioner experience)
- [13:11](https://www.youtube.com/watch?v=_rbep2GAgH4&t=791s) Missing alt text is not a disaster since Google uses filenames, captions and surrounding text. From a pure SEO view, alt text only matters for images that are search- and revenue-relevant, and then it should contain the target keyword rather than a product's own name. (evidence: opinion)
- [16:15](https://www.youtube.com/watch?v=_rbep2GAgH4&t=975s) A soft 404 means the server returns 200 but Google sees no real content (e.g. a category with zero results) and deindexes it. Google sometimes misclassifies pages, e.g. when hidden text like 'no results' is in the HTML. Crawler soft-404 detection uses English phrases and fails on German sites. (evidence: practitioner experience)
- [17:15](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1035s) Google always canonicalises, with or without a tag; the canonical tag is a hint, not a directive. Google may override it when the other page has stronger signals such as backlinks, and especially for same-language country variants. (evidence: practitioner experience)
- [20:15](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1215s) hreflang is required when one language has several country target pages; then the folded variant is still shown to the right country, while GSC attributes all clicks to the canonical page. Otherwise hreflang is optional and never harmful when correct. (evidence: practitioner experience)
- [22:16](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1336s) Meta descriptions are still worth setting even if Google often rewrites snippets, because only a written description can place selling points like free returns cleanly; templates or an LLM can produce them cheaply. (evidence: opinion)
- [23:17](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1397s) XML sitemaps are not strictly required but give four benefits: better GSC indexing data, discovery of pages missing internal links, lastmod hints for recrawling, and a basis for internal link checks in crawlers. (evidence: practitioner experience)
- [24:18](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1458s) Author information matters most for YMYL and high-trust pages per the Quality Rater Guidelines, yet many health sites rank without it. Generic 'editorial team' bylines bring no benefit, and Google recently stated that fabricated creator profiles with invented names are deception. (evidence: official google)
- [27:22](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1642s) Appending the brand to titles is unnecessary; Google often removes it anyway, and it causes false 'too long/too short' warnings in crawlers. The host would drop it. (evidence: opinion)
- [28:22](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1702s) There should be exactly one H1, visually dominant, because Google sometimes uses it as the title link; Google renders pages and sees if it is styled small. Wrong H2/H3 order is very likely harmless and fixing it rarely changes anything. (evidence: practitioner experience)
- [30:24](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1824s) Click depth (internal-link distance from the homepage, not URL depth) matters for ranking because deep pages usually receive little link equity and fewer anchor texts, though they can still be indexed via sitemaps. There is no hard limit; 'max 5' is folklore. (evidence: practitioner experience)
- [32:25](https://www.youtube.com/watch?v=_rbep2GAgH4&t=1945s) Page speed is a tie-breaker with small practical ranking impact, judged relative to competitors; still, good LCP and TTFB help crawl efficiency and may prevent being dropped as a source by slow-fetching AI systems. (evidence: practitioner experience)
- [35:28](https://www.youtube.com/watch?v=_rbep2GAgH4&t=2128s) Noindexing imprint, terms and privacy pages has little quality benefit on large sites since they are a tiny share; the main argument for it is reducing exposure to legal warning letters. (evidence: opinion)
- [36:30](https://www.youtube.com/watch?v=_rbep2GAgH4&t=2190s) Keywords in URLs are a very small ranking factor, somewhat more relevant for new pages. Avoid filler words and very long URLs; folders help segment analysis. Crawler length limits like 115 characters are arbitrary. (evidence: practitioner experience)
- [38:31](https://www.youtube.com/watch?v=_rbep2GAgH4&t=2311s) Use 301 for permanent redirects and always verify the actual status code, because developers often set 302. A long-standing 302 is eventually treated as permanent. 410 and 404 end the same, but 410 may be processed faster and save crawl budget per a case study the host mentions. (evidence: practitioner experience)
- [40:31](https://www.youtube.com/watch?v=_rbep2GAgH4&t=2431s) Boilerplate (menus, footers, repeated disclaimers) is normal and filtered out by Google when it is a small share; problems would show as canonicalisation or 'crawled - currently not indexed' in GSC. (evidence: practitioner experience)
- [42:32](https://www.youtube.com/watch?v=_rbep2GAgH4&t=2552s) AI-generated content is penalised under scaled content abuse only when produced at scale with poor quality; Google says it does not care who creates content if quality is right and recently added that a human should review AI output for accuracy before publishing. (evidence: official google)

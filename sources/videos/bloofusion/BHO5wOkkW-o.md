---
id: BHO5wOkkW-o
kind: video
title: "Halten sich Crawler immer an Deine Anweisungen? [Search Camp 485]"
channel: "Bloofusion"
date: 2026-11-26
date_precision: exact
url: https://www.youtube.com/watch?v=BHO5wOkkW-o
---

# Halten sich Crawler immer an Deine Anweisungen? [Search Camp 485]

Bloofusion, published 2026-11-26. [Watch on YouTube](https://www.youtube.com/watch?v=BHO5wOkkW-o)

Own summary in our words. No transcript is published.

## Summary

Explains which crawl and index signals Googlebot must obey (robots.txt, noindex, noimageindex) and which are only hints (canonical tags, XML sitemaps, index). Covers two special cases, JavaScript-set robots directives and conflicting directives, and closes with the advice to align all signals.

## Points

- [1:02](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=62s) Googlebot follows robots.txt for crawling, but a blocked URL can still be indexed as a bare entry without content because Google cannot fetch the page. (evidence: practitioner experience)
- [2:02](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=122s) noindex and noimageindex are directives Google strictly follows; an 'index' value is not a guarantee, pages set to index often stay unindexed for quality reasons. (evidence: practitioner experience)
- [3:02](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=182s) Canonical tags are only hints. On a normal site Google follows them in roughly 99% of cases, but can pick another URL; on international sites it ignores them more often. (evidence: practitioner experience)
- [3:02](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=182s) XML sitemaps are support, not directives; Google has said it may ignore a sitemap, possibly due to other quality signals on the site. (evidence: official google)
- [4:03](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=243s) If JavaScript changes a robots meta tag (e.g. index to noindex), Google says it handles it, but most AI crawlers do not execute JavaScript and will only see the original value. (evidence: practitioner experience)
- [5:03](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=303s) When robots directives conflict (e.g. both index and noindex), Google applies the most restrictive one, regardless of order. (evidence: official google)
- [6:03](https://www.youtube.com/watch?v=BHO5wOkkW-o&t=363s) All signals should point the same way: canonical tags, XML sitemaps and internal links must agree, e.g. a sitemap should not list URL B when B canonicalizes to A. (evidence: practitioner experience)

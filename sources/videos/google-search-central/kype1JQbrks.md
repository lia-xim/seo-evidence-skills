---
id: kype1JQbrks
kind: video
title: "Are websites getting “fat”? Page weight, HTML size & Googlebot limits explained"
channel: "Google Search Central"
date: 2026-03-30
date_precision: exact
url: https://www.youtube.com/watch?v=kype1JQbrks
---

# Are websites getting “fat”? Page weight, HTML size & Googlebot limits explained

Google Search Central, published 2026-03-30. [Watch on YouTube](https://www.youtube.com/watch?v=kype1JQbrks)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (2026) on page weight: definitions of page size, Web Almanac growth figures, Googlebot's per-URL fetch limit, inlined images bloating HTML, structured data as machine-only bloat, an IETF idea of separate machine endpoints, past mobile/desktop parity problems, and whether page size still matters for users. Note: Gary Illyes cites a 15 MB per-URL limit, while the current Googlebot doc (and a later episode) says Search fetches the first 2 MB. Upload date approximate.

## Points

- [8:10](https://www.youtube.com/watch?v=kype1JQbrks&t=490s) Googlebot's fetch limit applies per URL: the HTML and each referenced resource (CSS, JS, images) has its own limit. Illyes cites 15 MB per URL here, but the current Googlebot documentation says Search fetches only the first 2 MB of HTML and similar files (64 MB for PDFs), uncompressed. (evidence: official google)
- [12:15](https://www.youtube.com/watch?v=kype1JQbrks&t=735s) Inlining images as base64 strings in HTML to save requests can inflate HTML to tens of megabytes, pushing content past crawler limits. (evidence: official google)
- [5:05](https://www.youtube.com/watch?v=kype1JQbrks&t=305s) Median mobile home page weight grew from about 845 KB in 2015 to about 2.3 MB in July 2025, roughly tripling, and Splitt suspects transferred bytes are growing faster than median mobile speeds. (evidence: large study)
- [18:15](https://www.youtube.com/watch?v=kype1JQbrks&t=1095s) Structured data is content only for machines and can add considerable page weight; Illyes questions how much benefit heavy markup brings users, while acknowledging it can bring traffic via search features. (evidence: official google)
- [20:15](https://www.youtube.com/watch?v=kype1JQbrks&t=1215s) Serving machine-only versions of content to trusted clients was discussed at the IETF, but Illyes expects it would increase spam; Google says it catches billions of spam URLs daily (he recalls about 40 billion). (evidence: official google)
- [22:25](https://www.youtube.com/watch?v=kype1JQbrks&t=1345s) During mobile-first indexing, many sites with separate mobile URLs lacked parity with desktop: missing content, links, navigation, metadata, hreflang and link elements, which cost rankings. (evidence: official google)
- [27:25](https://www.youtube.com/watch?v=kype1JQbrks&t=1645s) Page size still matters: faster sites show better retention and conversion, and size affects transfer and processing time; caching, compression and lazy loading reduce the pain. Google's own docs site blocks images over 1 MB. (evidence: official google)

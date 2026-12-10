---
id: xVg9LcrSwyQ
kind: video
title: "What is a web crawler, really? | Search Off the Record"
channel: "Google Search Central"
date: 2024-03-14
date_precision: exact
url: https://www.youtube.com/watch?v=xVg9LcrSwyQ
---

# What is a web crawler, really? | Search Off the Record

Google Search Central, published 2024-03-14. [Watch on YouTube](https://www.youtube.com/watch?v=xVg9LcrSwyQ)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (upload date approximate, likely 2024) on how Googlebot works: fetcher, controller and scheduler, crawl limits versus search demand, why not every URL should be crawled or indexed, pagination trade-offs, natural links and home page links as discovery signals, the narrow purpose of the Indexing API, and how quality improvements raise crawl demand. Gary Illyes speaks informally; some suggestions are offhand.

## Points

- [6:10](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=370s) Googlebot consists of a fetcher, a controller that merges links found in HTML with sitemap and other sources, and a scheduler that decides when and what to fetch; Googlebot itself makes no indexing decisions. The Googlebot name is reserved for Search fetching. (evidence: official google)
- [9:12](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=552s) Crawl volume depends on a host load limit (to avoid overloading the server) and on search demand; when search wants less from a site, the crawl limit also goes down. To get more crawled, search has to see the content as worth fetching. (evidence: official google)
- [12:17](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=737s) Not every URL should be crawled or indexed; Google's index space is finite and URLs are often left out for capacity, not low quality. Site owners should identify the URLs that matter as search landing pages (not carts or hyper-filtered facets). (evidence: official google)
- [13:18](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=798s) Pagination has no single right answer: if paginated pages are the only path to products or articles, blocking them hurts discovery; letting them be crawled helps, especially without a sitemap. Whether page 2+ should be indexed depends on whether it is a useful landing page. (evidence: official google)
- [17:21](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1041s) Natural links are more valuable for discovery and scheduling than sitemaps: a sitemap only says a URL exists, while a link from a trusted source signals importance and gives context. New sites should promote content (e.g. social media) to earn links; bought links are not meant. (evidence: official google)
- [18:21](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1101s) For Google the home page is almost always the most important page on a site; linking new important pages from it signals they should be crawled sooner. (evidence: official google)
- [20:22](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1222s) The Indexing API is meant only for job posting and livestream (BroadcastEvent) URLs. Using it for other content may get pages in, but Google re-evaluates often and low-quality pages can drop out within minutes; Gary would prefer to lock it down further. Google does not use IndexNow. (evidence: official google)
- [25:26](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1526s) Improving or removing a large low-quality section of a site can raise crawl demand fairly quickly without notifying Google; one or two URLs make no difference, and large sites need more time. (evidence: official google)
- [27:28](https://www.youtube.com/watch?v=xVg9LcrSwyQ&t=1648s) Gary suggests, as a test, temporarily blocking the improved section to see if crawl demand for the rest rises, which would indicate it was still holding the site back. (evidence: opinion)

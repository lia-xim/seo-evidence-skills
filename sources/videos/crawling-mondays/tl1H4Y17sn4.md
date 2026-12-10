---
id: tl1H4Y17sn4
kind: video
title: "How to add, test and validate Hreflang Tags: An Hreflang Implementation Guide for Success"
channel: "Crawling Mondays"
date: 2019-03-05
date_precision: exact
url: https://www.youtube.com/watch?v=tl1H4Y17sn4
---

# How to add, test and validate Hreflang Tags: An Hreflang Implementation Guide for Success

Crawling Mondays, published 2019-03-05. [Watch on YouTube](https://www.youtube.com/watch?v=tl1H4Y17sn4)

Own summary in our words. No transcript is published.

## Summary

Tenth Crawling Mondays episode (about 2019, approximate apify date) on hreflang: it is one of several locale signals, should be prioritized where Search Console or tool data show pages ranking in the wrong country or language, and can be implemented in the HTML head, XML sitemaps or HTTP headers. Covers ISO code rules, no region or continent codes, self-referencing canonicals, generator and checker tools, and fixing return-tag errors caused by non-indexable alternates.

## Points

- [2:02](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=122s) Hreflang is one of several signals Google uses to match a page to a locale (with ccTLDs, folder or subdomain setup and content); it is useful because it works per page, but it is not required for international SEO to succeed. (evidence: official google)
- [4:02](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=242s) Prioritize hreflang where versions are misaligned: pages for one country or language getting impressions and clicks from another country where an equivalent local page exists. (evidence: practitioner experience)
- [9:03](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=543s) Each hreflang set must list every alternate including the page itself, on every page of the set; language codes use ISO 639-1, optional region codes ISO 3166-1 alpha-2 joined by a hyphen, and a region always needs a language. (evidence: official google)
- [13:06](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=786s) Use head tags when the team can edit HTML and versions are few; use XML sitemaps when there are many versions or the head cannot be edited; use HTTP headers for non-HTML files like PDFs. (evidence: official google)
- [15:06](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=906s) Google does not support region or continent values such as EU in hreflang, only language and country codes. (evidence: official google)
- [16:06](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=966s) Each localized page is the original for its audience and should canonicalize to itself, not to another language or country version. (evidence: practitioner experience)
- [19:10](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=1150s) Most hreflang errors come from alternates that are not the indexable version (redirecting, 404, canonicalized elsewhere) or missing return links, often from CMS plugins generating tags in bulk. (evidence: practitioner experience)
- [21:12](https://www.youtube.com/watch?v=tl1H4Y17sn4&t=1272s) If Google already shows the right version in each country with no misalignment, hreflang is a nice-to-have and can be deprioritized given its implementation cost. (evidence: opinion)

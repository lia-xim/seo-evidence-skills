---
id: UaFl5PhxqrY
kind: video
title: "Understanding and Applying Crawling, Rendering & Indexing Correctly"
channel: "Seokratie"
date: 2023-12-07
date_precision: exact
url: https://www.youtube.com/watch?v=UaFl5PhxqrY
---

# Understanding and Applying Crawling, Rendering & Indexing Correctly

Seokratie, published 2023-12-07. [Watch on YouTube](https://www.youtube.com/watch?v=UaFl5PhxqrY)

Own summary in our words. No transcript is published.

## Summary

Explains crawling, rendering and indexing, then when to block crawling (large sites, shop filters, internal search, pagination via robots.txt) and when to prevent indexing (duplicates via canonical, thin, outdated, thank-you and campaign pages via noindex). Mentions that long-term noindex reduces crawling. Upload date is approximate (apify).

## Points

- [0:55](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=55s) Crawling, rendering (executing JavaScript to see dynamic content like feeds, recommendations, stock status) and indexing are separate steps, each of which can be supported or blocked. (evidence: practitioner experience)
- [3:05](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=185s) Crawl control matters mainly for very large sites; every site's crawl budget is limited and larger for big sites, and can be estimated from log files or the GSC crawl stats. (evidence: practitioner experience)
- [4:55](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=295s) Shop filter combinations, internal search results and endless pagination create countless low-value URLs; block e.g. colour filter URLs from crawling so bots focus on categories and products. (evidence: case study)
- [6:15](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=375s) Firewall or bot-protection rules from IT can accidentally block Googlebot site-wide. (evidence: practitioner experience)
- [6:30](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=390s) A long-standing noindex reduces crawling over time, sometimes so much that the page takes very long to get indexed after noindex is removed. (evidence: practitioner experience)
- [6:40](https://www.youtube.com/watch?v=UaFl5PhxqrY&t=400s) Content that does not belong in the index: temporary campaigns, duplicate product variants (colour/size URLs), thin pages, outdated archives and old press releases, newsletter thank-you pages. (evidence: practitioner experience)

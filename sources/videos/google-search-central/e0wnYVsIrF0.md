---
id: e0wnYVsIrF0
kind: video
title: "3 Tips for Crawling Errors"
channel: "Google Search Central"
date: 2024-12-13
date_precision: exact
url: https://www.youtube.com/watch?v=e0wnYVsIrF0
---

# 3 Tips for Crawling Errors

Google Search Central, published 2024-12-13. [Watch on YouTube](https://www.youtube.com/watch?v=e0wnYVsIrF0)

Own summary in our words. No transcript is published.

## Summary

Short tutorial on troubleshooting pages that do not get into Search at the crawling stage: test with URL Inspection instead of a browser, read the Crawl Stats response breakdown, and analyse server logs while remembering that many fake Googlebots exist. Upload date is approximate.

## Points

- [1:01](https://www.youtube.com/watch?v=e0wnYVsIrF0&t=61s) A page that loads in your browser may still be inaccessible to Googlebot because of robots.txt, firewalls or bot protection, or network routing issues between Google and the server. (evidence: official google)
- [1:01](https://www.youtube.com/watch?v=e0wnYVsIrF0&t=61s) In the Crawl Stats response breakdown, frequent or spiking 5xx, fetch errors, timeouts and DNS problems need investigation; occasional ones are transient. On very large sites (millions of pages) 5xx errors can also slow down crawling. (evidence: official google)
- [3:04](https://www.youtube.com/watch?v=e0wnYVsIrF0&t=184s) Server logs show crawl patterns, timing and responses, but many requests claiming to be Googlebot are third-party scrapers, so odd requests should not cause worry. (evidence: official google)

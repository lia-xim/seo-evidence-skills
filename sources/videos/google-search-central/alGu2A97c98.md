---
id: alGu2A97c98
kind: video
title: "Moved to a CDN: Why Is Everything Crawling Everywhere All at Once?"
channel: "Google Search Central"
date: 2026-11-11
date_precision: exact
url: https://www.youtube.com/watch?v=alGu2A97c98
---

# Moved to a CDN: Why Is Everything Crawling Everywhere All at Once?

Google Search Central, published 2026-11-11. [Watch on YouTube](https://www.youtube.com/watch?v=alGu2A97c98)

Own summary in our words. No transcript is published.

## Summary

Sketch-style Search Relations episode on what happens to Googlebot crawling after a site moves behind a CDN. Faster responses make Google ramp up crawling while empty caches still push load to the origin, and blanket bot protection on the CDN can block Googlebot and drop pages from the index. It recommends allowing verified bots, pre-warming caches and using 429/5xx or CDN rate limits if load is too high. Upload date is approximate.

## Points

- [2:15](https://www.youtube.com/watch?v=alGu2A97c98&t=135s) Google's crawlers adapt crawl rate to server health: faster responses lead to gradually more crawling, slower responses make them back off. A CDN that cuts response time to near zero can therefore trigger a crawl surge. (evidence: official google)
- [3:16](https://www.youtube.com/watch?v=alGu2A97c98&t=196s) A newly deployed CDN has empty caches, so every first request for a unique URL is a cache miss served by the origin. A crawler fetching many unique URLs can still overload the origin until caches fill. (evidence: official google)
- [5:20](https://www.youtube.com/watch?v=alGu2A97c98&t=320s) Blanket CDN bot protection can serve Googlebot a CAPTCHA, a 403 or a block page with status 200. Google cannot tell it is a security check, sees the site as broken or hidden, backs off, and pages drop from Search and Shopping. (evidence: official google)
- [6:20](https://www.youtube.com/watch?v=alGu2A97c98&t=380s) Use the CDN setting that lets known, verified bots through, or block only specific unwanted bots, instead of a blanket bot block. (evidence: official google)
- [7:20](https://www.youtube.com/watch?v=alGu2A97c98&t=440s) If crawl volume still overloads the server, return 429 or 5xx status codes or enable CDN rate limiting; Google's crawlers slow down when they see this. (evidence: official google)

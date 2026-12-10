---
id: JpweMBnpS4Q
kind: video
title: "Google crawlers behind the scenes"
channel: "Google Search Central"
date: 2026-03-12
date_precision: exact
url: https://www.youtube.com/watch?v=JpweMBnpS4Q
---

# Google crawlers behind the scenes

Google Search Central, published 2026-03-12. [Watch on YouTube](https://www.youtube.com/watch?v=JpweMBnpS4Q)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (2026) explaining Google's crawling infrastructure as an internal service that many product teams call; Googlebot is just one client. Covers crawler vs fetcher, which crawlers get documented, shared caching, geo-blocking problems because crawling mostly comes from US IPs, infrastructure-level throttling on slow responses and 503s, and size limits: 15 MB default, overridden to 2 MB for Search HTML and about 64 MB for PDFs. Upload date approximate.

## Points

- [2:05](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=125s) Googlebot is not a program but one client name of Google's central crawling service; many teams call the same service with their own user agent, robots.txt token, timeouts and limits. Only crawlers above a volume threshold are documented on Google's crawler page. (evidence: official google)
- [7:15](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=435s) Crawlers work in batches on continuous URL streams, while fetchers fetch single URLs on behalf of a waiting user; they use different IP ranges but the same infrastructure. (evidence: official google)
- [11:20](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=680s) Google caches fetched content internally across products, so a page fetched by one Google product seconds earlier may be reused instead of refetched, subject to reuse policies between products. (evidence: official google)
- [13:25](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=805s) Google crawls mostly from US (California) IPs; geo-blocked sites return 403s or dropped connections. Google can lease IPs located in other countries but has little capacity there and uses them sparingly for high-value content; relying on this is a very bad idea. (evidence: official google)
- [18:30](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=1110s) Throttling happens at the infrastructure level: rising connection times make Google slow down, a 503 slows it further, while 403 and 404 responses are treated as ordinary client errors and do not reduce crawl rate. (evidence: official google)
- [20:20](https://www.youtube.com/watch?v=JpweMBnpS4Q&t=1220s) The crawling infrastructure has a 15 MB default fetch limit; Google Search overrides it to 2 MB for HTML and most file types and about 64 MB for PDFs; bytes beyond the limit are not fetched. Images may have different limits. (evidence: official google)

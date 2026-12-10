---
id: UTAo-mfM75o
kind: video
title: "Crawling smarter, not harder | Search Off the Record"
channel: "Google Search Central"
date: 2024-08-08
date_precision: exact
url: https://www.youtube.com/watch?v=UTAo-mfM75o
---

# Crawling smarter, not harder | Search Off the Record

Google Search Central, published 2024-08-08. [Watch on YouTube](https://www.youtube.com/watch?v=UTAo-mfM75o)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on crawl efficiency: more crawling is not a quality signal you can force, crawl demand follows quality while capacity follows server health, 304/If-Modified-Since is under-used, URL parameters create infinite spaces, and slow response times in Crawl Stats limit crawling. Upload date approximate (apify); recorded in 2024 before Google's Dec 2024 HTTP caching post.

## Points

- [3:04](https://www.youtube.com/watch?v=UTAo-mfM75o&t=184s) More crawling is not proof of quality and cannot be forced to gain rankings; high-quality, helpful sites tend to get crawled more, but spikes can also mean hacked pages or infinite spaces. (evidence: official google)
- [5:05](https://www.youtube.com/watch?v=UTAo-mfM75o&t=305s) A gradual decline in crawling can signal that Google re-evaluated the site's quality as lower. (evidence: official google)
- [8:07](https://www.youtube.com/watch?v=UTAo-mfM75o&t=487s) Crawl volume depends on search demand (content quality) and on how much the server can handle; the crawl issue report form is only for reducing crawl in emergencies, Google will not raise crawl on request. (evidence: official google)
- [12:11](https://www.youtube.com/watch?v=UTAo-mfM75o&t=731s) Googlebot sends If-Modified-Since, but most servers ignore it and return 200; answering 304 Not Modified when nothing changed saves bandwidth and server compute. CMSs that bump dates on trivial edits undermine it. (evidence: official google)
- [23:29](https://www.youtube.com/watch?v=UTAo-mfM75o&t=1409s) URL parameters create de facto infinite URL versions; Google must crawl a large sample to learn a parameter is irrelevant. The Search Console URL parameter tool was removed for low use; robots.txt is flexible enough to block parameter spaces. (evidence: official google)
- [22:28](https://www.youtube.com/watch?v=UTAo-mfM75o&t=1348s) Fragment (#) URLs live only on the client side; Googlebot cannot reach content behind them without rendering. (evidence: official google)
- [6:07](https://www.youtube.com/watch?v=UTAo-mfM75o&t=367s) Even unchanged pages keep getting recrawled, since Google cannot know when a page will change next. (evidence: official google)
- [32:40](https://www.youtube.com/watch?v=UTAo-mfM75o&t=1960s) Slow average response times (seconds instead of milliseconds) in the Search Console Crawl Stats report limit how much Google crawls; multiplying pages by response time shows the waste. (evidence: official google)
- [35:45](https://www.youtube.com/watch?v=UTAo-mfM75o&t=2145s) Some 'Google is not crawling us' cases are DNS, server or network blocks at the host or CDN, which hosting companies often wrongly blame on Google. (evidence: official google)

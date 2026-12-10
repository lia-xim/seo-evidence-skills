---
id: iGguggoNZ1E
kind: video
title: "How Googlebot Crawls the Web"
channel: "Google Search Central"
date: 2025-05-29
date_precision: exact
url: https://www.youtube.com/watch?v=iGguggoNZ1E
---

# How Googlebot Crawls the Web

Google Search Central, published 2025-05-29. [Watch on YouTube](https://www.youtube.com/watch?v=iGguggoNZ1E)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on the history and design of Google's crawling: crawlers as simple HTTP clients, the move from one Googlebot service to a shared crawling infrastructure with separate user agents, the difference between crawlers that obey robots.txt and user-triggered fetchers that may not, protocol changes, and Gary Illyes's view that indexing, not crawling, consumes most resources. Upload date approximate (around late 2025).

## Points

- [15:15](https://www.youtube.com/watch?v=iGguggoNZ1E&t=915s) All Google crawlers run on one shared infrastructure, each with its own user agent; it enforces robots.txt and host-load limits uniformly and slows down when a host becomes unhealthy. A Google IP fetching your site therefore is not necessarily Search's Googlebot. (evidence: official google)
- [19:20](https://www.youtube.com/watch?v=iGguggoNZ1E&t=1160s) User-triggered fetchers (actions a user starts, e.g. site verification or loading a URL into a spreadsheet) generally ignore robots.txt and are processed immediately, while crawlers queue URLs and obey robots.txt. The Search Console live test is a high-priority crawler, not a user fetcher. (evidence: official google)
- [12:10](https://www.youtube.com/watch?v=iGguggoNZ1E&t=730s) Crawl budget only becomes a concern for single sites at roughly a million pages, but page construction matters too: pages that need expensive database operations put more load on the server per fetch than static HTML. (evidence: official google)
- [23:30](https://www.youtube.com/watch?v=iGguggoNZ1E&t=1410s) Googlebot benefits from HTTP/2 multiplexing; HTTP/3 was not supported at recording time, though Google expects to support it eventually. (evidence: official google)
- [27:25](https://www.youtube.com/watch?v=iGguggoNZ1E&t=1645s) Google tried to reduce its crawling footprint in the past year, but new products, including AI fetchers, add load back; Illyes says indexing and processing, not crawling, are what consume resources, and expects more automated traffic from AI agents. (evidence: official google)

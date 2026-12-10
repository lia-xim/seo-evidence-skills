---
id: IXNEVt9rZG8
kind: video
title: "How Robots.txt Works"
channel: "Google Search Central"
date: 2024-12-04
date_precision: exact
url: https://www.youtube.com/watch?v=IXNEVt9rZG8
---

# How Robots.txt Works

Google Search Central, published 2024-12-04. [Watch on YouTube](https://www.youtube.com/watch?v=IXNEVt9rZG8)

Own summary in our words. No transcript is published.

## Summary

Search Central Lightning Talk by Martin Splitt on robots meta tags, the X-Robots-Tag header and robots.txt: what each controls, where robots.txt must live, rule syntax, and why combining a robots.txt disallow with noindex fails. Official statements consistent with current docs (he calls the header 'X-Robots'; the documented name is X-Robots-Tag). Upload date approximate.

## Points

- [0:00](https://www.youtube.com/watch?v=IXNEVt9rZG8&t=0s) The robots meta tag (or the equivalent HTTP header) controls indexing and snippet behaviour per page and can target specific crawlers such as googlebot-news. (evidence: official google)
- [2:00](https://www.youtube.com/watch?v=IXNEVt9rZG8&t=120s) robots.txt controls crawling, must sit at the root of each host (subdomains have their own file), and supports user-agent groups, allow/disallow rules, wildcards and a sitemap directive; not all bots obey it. (evidence: official google)
- [3:00](https://www.youtube.com/watch?v=IXNEVt9rZG8&t=180s) Blocking a URL in robots.txt prevents Google from seeing its noindex, so the URL can still be indexed with limited information if linked; to keep it out of the index, allow crawling and use noindex. (evidence: official google)
- [4:01](https://www.youtube.com/watch?v=IXNEVt9rZG8&t=241s) The Search Console robots.txt report and Google's open-source robots.txt parser show how robots.txt affects Google. (evidence: official google)

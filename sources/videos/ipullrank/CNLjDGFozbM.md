---
id: CNLjDGFozbM
kind: video
title: "Protect Yourself From JS Rendering Disasters ft Dan Reno & Zach Chahalis - Rankable Ep. 91"
channel: "iPullRank"
date: 2022-11-16
date_precision: exact
url: https://www.youtube.com/watch?v=CNLjDGFozbM
---

# Protect Yourself From JS Rendering Disasters ft Dan Reno & Zach Chahalis - Rankable Ep. 91

iPullRank, published 2022-11-16. [Watch on YouTube](https://www.youtube.com/watch?v=CNLjDGFozbM)

Own summary in our words. No transcript is published.

## Summary

Podcast on JavaScript rendering for large sites. The guests say Google's rendering improved but still costs extra resources, that JS-heavy enterprise sites can wait weeks for Google to get through them, and use GSC 'not indexed' statuses as proxies for render budget. Much of the episode promotes Botify's SpeedWorkers dynamic rendering, which Google now calls a workaround. Upload date approximate (apify); likely recorded around 2022-2023.

## Points

- [4:04](https://www.youtube.com/watch?v=CNLjDGFozbM&t=244s) Google renders JavaScript better than a few years ago, but pages still go through an HTML crawl and a later rendering step, which is less efficient and slows indexing for JS-dependent content. (evidence: practitioner experience)
- [7:08](https://www.youtube.com/watch?v=CNLjDGFozbM&t=428s) On JS-heavy sites with hundreds of thousands of pages, Google can take weeks to a month and still not get through half the site, made worse by redirects, dead pages and other crawl waste. (evidence: practitioner experience)
- [9:09](https://www.youtube.com/watch?v=CNLjDGFozbM&t=549s) Render budget acts as a modifier of crawl budget; Google gives no metric for it, but 'Discovered - currently not indexed' and 'Crawled - currently not indexed' counts indicate discovery and rendering problems. (evidence: practitioner experience)
- [14:18](https://www.youtube.com/watch?v=CNLjDGFozbM&t=858s) Dynamic rendering (serving bots pre-rendered HTML while users get client-side rendering) is presented as the enterprise fix because server-side rendering often is not enough at scale. (evidence: practitioner experience)
- [21:24](https://www.youtube.com/watch?v=CNLjDGFozbM&t=1284s) Dynamic rendering is not cloaking as long as bots get the same content users would see; the risk is serving substantially different content. (evidence: official google)
- [15:18](https://www.youtube.com/watch?v=CNLjDGFozbM&t=918s) Googlebot will perform up to about five clicks to reveal content, so content needing more interaction should be pre-rendered for bots. (evidence: speculation)
- [16:21](https://www.youtube.com/watch?v=CNLjDGFozbM&t=981s) Google prefers responses within about 300 milliseconds for bots, so serving cached pre-rendered pages quickly helps crawling. (evidence: speculation)
- [23:27](https://www.youtube.com/watch?v=CNLjDGFozbM&t=1407s) Cleaning unnecessary tracking parameters and redirected URLs out of what bots crawl reduces crawl waste so Google reaches content and links sooner, with gains mostly on non-brand queries. (evidence: practitioner experience)
- [19:24](https://www.youtube.com/watch?v=CNLjDGFozbM&t=1164s) Pre-rendering setups break silently, for example new pages not being included, so monitoring for failed or missing renders is needed. (evidence: practitioner experience)
- [25:31](https://www.youtube.com/watch?v=CNLjDGFozbM&t=1531s) User-generated reviews loaded by JavaScript on product pages are often not rendered for search engines, so only a fraction of review content gets indexed. (evidence: practitioner experience)

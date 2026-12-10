---
id: jDpuJsFgdsI
kind: video
title: "Der Subdomain-Check: Hast Du noch Altlasten? [Search Camp 453]"
channel: "Bloofusion"
date: 2026-06-25
date_precision: exact
url: https://www.youtube.com/watch?v=jDpuJsFgdsI
---

# Der Subdomain-Check: Hast Du noch Altlasten? [Search Camp 453]

Bloofusion, published 2026-06-25. [Watch on YouTube](https://www.youtube.com/watch?v=jDpuJsFgdsI)

Own summary in our words. No transcript is published.

## Summary

Short episode prompted by a client case: historically grown sites often have forgotten subdomains (old microsites, newsletter archives, PDF catalogues, stage/dev systems) open to crawling. Markus Hövener shows two ways to find them (iterative site: operator queries and the Search Console crawl stats of a Domain property) and how to retire them (delete DNS record, robots.txt block, or noindex).

## Points

- [0:40](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=40s) Old subdomains (anniversary microsites, newsletter archives, PDF catalogues, stage and dev systems) are often still crawlable and indexed and clutter the index of historically grown sites. (evidence: practitioner experience)
- [1:30](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=90s) Speaker says crawl budget applies per domain, so crawling of legacy subdomains takes budget away from the main www site. (evidence: opinion)
- [2:03](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=123s) Indexed subdomains can be found with an iterative query: site:domain.tld minus site:www.domain.tld, then adding a minus site: exclusion for each subdomain found until no new ones appear. (evidence: practitioner experience)
- [3:03](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=183s) In Search Console, the crawl stats report (Settings) of a Domain property lists every subdomain (host) Googlebot crawls; a URL-prefix property does not show this. (evidence: practitioner experience)
- [4:03](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=243s) Deleting the subdomain's DNS record removes connectivity entirely (not just a 404) and makes the subdomain drop from Google's index fairly quickly. (evidence: practitioner experience)
- [4:30](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=270s) Subdomains to keep but hide: robots.txt protects crawl resources, noindex keeps them out of the index; decide which goal matters. Speaker thinks password protection may still consume crawling. (evidence: practitioner experience)
- [5:05](https://www.youtube.com/watch?v=jDpuJsFgdsI&t=305s) After removal or blocking, retired subdomains keep appearing in GSC crawl stats for a long time because Google keeps re-checking them. (evidence: practitioner experience)

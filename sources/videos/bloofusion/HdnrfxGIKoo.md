---
id: HdnrfxGIKoo
kind: video
title: "What does \"Host status\" in Google Search Console mean? [Search Camp 479]"
channel: "Bloofusion"
date: 2026-11-05
date_precision: exact
url: https://www.youtube.com/watch?v=HdnrfxGIKoo
---

# What does "Host status" in Google Search Console mean? [Search Camp 479]

Bloofusion, published 2026-11-05. [Watch on YouTube](https://www.youtube.com/watch?v=HdnrfxGIKoo)

Own summary in our words. No transcript is published.

## Summary

Explains the host status in Search Console's Crawl Stats report: what it checks, what the icons mean, when non-green status matters and how a domain property reveals all known subdomains. The host recommends regular checks to find leftover subdomains, but his claim that crawl budget is shared per domain conflicts with Google's documentation.

## Points

- [0:01](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=1s) Host status in Crawl Stats (Settings) tracks three availability checks over 90 days: robots.txt fetching, DNS resolution and server connectivity. (evidence: official google)
- [1:04](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=64s) Red means a significant availability problem in the last seven days. The neutral (white) icon means a problem within 90 days but more than a week ago. Green means no significant problem in 90 days. (evidence: official google)
- [2:06](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=126s) Brief outages that return 503 have no lasting effect because Google simply retries later. Repeated failures, or robots.txt being unreachable, can make Google pause crawling. (evidence: practitioner experience)
- [4:06](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=246s) If the host status is repeatedly not green, look first at the hosting provider or CDN (status pages), an undersized server package, or a denial-of-service attack. Fixes include changing host or putting a CDN in front. (evidence: practitioner experience)
- [5:08](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=308s) In a domain property, the Crawl Stats report lists the subdomains Google crawls, which often reveals forgotten staging or old relaunch subdomains that keep getting crawled and may clutter the index. (evidence: practitioner experience)
- [6:09](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=369s) The host says crawl budget is counted per domain, not per subdomain, so leftover subdomains eat budget needed by the main www host. (evidence: opinion)
- [7:10](https://www.youtube.com/watch?v=HdnrfxGIKoo&t=430s) The report tends to dramatize single short incidents, such as five minutes of downtime at night. One event rarely has consequences. (evidence: practitioner experience)

---
id: tOhmqRx15Ew
kind: video
title: "Hunting a heinous hreflang headache"
channel: "Google Search Central"
date: 2022-10-18
date_precision: exact
url: https://www.youtube.com/watch?v=tOhmqRx15Ew
---

# Hunting a heinous hreflang headache

Google Search Central, published 2022-10-18. [Watch on YouTube](https://www.youtube.com/watch?v=tOhmqRx15Ew)

Own summary in our words. No transcript is published.

## Summary

SEO Fairy Tales episode: Bastian Grimm describes a DACH/France ccTLD shop whose German site started ranking in Austria and Switzerland, causing unshippable cross-border orders. After ruling out geotargeting, hreflang return links, user-agent hacks and CDN geo redirects, the cause was a new noscript containing an iframe in the head, which closed the head in the rendered DOM before the hreflang tags. Upload date approximate (apify).

## Points

- [3:03](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=183s) When same-language ccTLD sites (DE, AT, CH) target the same generic keywords, broken hreflang lets one country site outrank the others locally, with real business damage such as orders the local site cannot ship. (evidence: case study)
- [5:04](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=304s) Even with same-language markets, each country site should carry exclusive content reflecting local nuances, not only currency differences. (evidence: practitioner experience)
- [21:15](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=1275s) A noscript with an iframe placed in the head closes the head in the rendered DOM, so hreflang and other directives after it are dropped; raw-HTML checks and crawlers without rendering miss this. (evidence: case study)
- [28:21](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=1701s) A client's 'nothing changed' is unreliable; the breaking noscript line turned out to be new despite everyone saying it had always been there. (evidence: case study)
- [11:05](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=665s) Confirm ranking anomalies with at least two data sources (third-party visibility overlays plus GSC impressions per domain and country) to avoid chasing red herrings. (evidence: practitioner experience)
- [13:06](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=786s) Debug hreflang systematically: return links, 200 status of targets, targets not canonicalized elsewhere, user-agent-based content differences (hacks), and CDN or IP-based geo redirects. (evidence: practitioner experience)
- [19:09](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=1149s) Adding the same hreflang annotations via XML sitemap did not fix the problem in this case. (evidence: case study)
- [30:25](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=1825s) After removing the offending head content, GSC impressions per market returned to the old baseline within about a week. (evidence: case study)
- [9:05](https://www.youtube.com/watch?v=tOhmqRx15Ew&t=545s) The Search Console geotargeting setting used in this debugging is not needed for ccTLDs, which are geotargeted by default. (evidence: practitioner experience)

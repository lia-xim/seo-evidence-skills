---
id: hDva5VoZJsE
kind: video
title: "Do sitemaps still matter?"
channel: "Google Search Central"
date: 2026-10-01
date_precision: exact
url: https://www.youtube.com/watch?v=hDva5VoZJsE
---

# Do sitemaps still matter?

Google Search Central, published 2026-10-01. [Watch on YouTube](https://www.youtube.com/watch?v=hDva5VoZJsE)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (2026) on XML sitemaps: history, ignored fields, how lastmod is trusted, who needs sitemaps, news sitemaps, RSS feeds as sitemaps, size limits, naming and AI crawlers, HTML sitemaps, llms.txt, and why Search Console reports 'couldn't fetch' for valid sitemaps (host load and low crawl demand from perceived quality). Upload date approximate; content refers to 2026.

## Points

- [4:25](https://www.youtube.com/watch?v=hDva5VoZJsE&t=265s) Google ignores the priority and changefreq fields; it focuses on the URL and lastmod. lastmod should reflect the last significant change; setting today's date for all URLs makes Google disregard the dates, but it is not treated as spam. (evidence: official google)
- [6:20](https://www.youtube.com/watch?v=hDva5VoZJsE&t=380s) Small sites do not strictly need a sitemap, but John Mueller recommends keeping the CMS default sitemap on for every site since there is no harm. (evidence: official google)
- [7:25](https://www.youtube.com/watch?v=hDva5VoZJsE&t=445s) Sitemaps matter most for sites with non-trivial, frequently changing content such as news and e-commerce (e.g. price changes); a news sitemap should list only recently changed articles (about the last 1,000). (evidence: official google)
- [8:55](https://www.youtube.com/watch?v=hDva5VoZJsE&t=535s) Google trusts lastmod per sitemap file only if the dates within it look reasonable; otherwise it falls back to treating new URLs as the signal. (evidence: official google)
- [9:50](https://www.youtube.com/watch?v=hDva5VoZJsE&t=590s) List only the canonical URL versions in sitemaps, not tracking or timestamped variants; being listed in a sitemap makes a URL somewhat more likely to be chosen as canonical among similar URLs. (evidence: official google)
- [11:20](https://www.youtube.com/watch?v=hDva5VoZJsE&t=680s) RSS/Atom feeds can be submitted as sitemaps; they list recently changed URLs with dates, so they help Google find updates faster than scanning many large sitemap files. Combining both is useful. (evidence: official google)
- [12:55](https://www.youtube.com/watch?v=hDva5VoZJsE&t=775s) Sitemap limits are 50,000 URLs or 50 MB uncompressed per file; gzip is allowed but does not raise the limit. Index files can only nest one level, but you may submit many sitemaps and index files. (evidence: official google)
- [14:25](https://www.youtube.com/watch?v=hDva5VoZJsE&t=865s) A sitemap with a non-standard name that is not listed in robots.txt must be submitted to each engine separately; AI crawlers have no console, so if you want AI systems to find content, use the generic sitemap.xml name, list it in robots.txt or rely on RSS. Mueller has seen AI crawlers fetch his sitemap and RSS files. (evidence: official google)
- [17:25](https://www.youtube.com/watch?v=hDva5VoZJsE&t=1045s) HTML sitemaps are user-facing link lists, usually covering categories rather than all products; they help crawling like any links but cannot be submitted or processed as XML sitemaps. (evidence: official google)
- [19:30](https://www.youtube.com/watch?v=hDva5VoZJsE&t=1170s) llms.txt is not used by Google's systems and cannot act as a sitemap; it might be processed some day, but site owners should focus on what is documented and works now and not prioritise it. (evidence: official google)
- [22:35](https://www.youtube.com/watch?v=hDva5VoZJsE&t=1355s) 'Couldn't fetch' for a valid, public sitemap in Search Console often means Google did not try: either host load left no crawl capacity, or crawl demand is low, often because Google perceives the site's overall quality as low. It is not purely technical. (evidence: official google)
- [24:25](https://www.youtube.com/watch?v=hDva5VoZJsE&t=1465s) Sitemaps can carry hreflang annotations; image and video sitemaps remain supported but matter less because Google recognises media on pages more easily now. (evidence: official google)

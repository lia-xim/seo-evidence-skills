---
id: cfIQ_ksB61U
kind: video
title: "Should you block your Search result pages?"
channel: "Google Search Central"
date: 2026-07-30
date_precision: exact
url: https://www.youtube.com/watch?v=cfIQ_ksB61U
---

# Should you block your Search result pages?

Google Search Central, published 2026-07-30. [Watch on YouTube](https://www.youtube.com/watch?v=cfIQ_ksB61U)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on a website's own internal search result pages. John Mueller explains why they create infinite crawl spaces, compares robots.txt and noindex as fixes, warns against 500s and the removal tool as workarounds, and describes spammers abusing indexable search pages to rank phone numbers for adult or pharma queries. Upload date is approximate.

## Points

- [4:16](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=256s) Internal site search result pages form an infinite crawl space: any linked query, filter or sort order produces new URLs, and uncached search pages put real database load on the server when crawled. (evidence: official google)
- [6:17](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=377s) Google tries to recognise search-result and infinite-space patterns and deprioritises crawling them, but recognition can take time and Search Console does not report it. (evidence: official google)
- [8:20](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=500s) Two recommended fixes: disallow the search path in robots.txt (easiest, works in most CMSs), or serve noindex via meta tag or X-Robots-Tag, which Google learns to stop crawling after seeing batches of noindexed pages and which avoids indexed-but-blocked URLs. (evidence: official google)
- [15:34](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=934s) Write one broad robots.txt rule that covers the whole search pattern, e.g. the search path followed by a question mark, rather than many nuanced rules; complex rule sets are hard to maintain and debug. (evidence: official google)
- [10:22](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=622s) The Search Console removal tool only hides URLs from results; it does not stop crawling, so it does not solve an infinite-crawl problem. (evidence: official google)
- [11:26](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=686s) Serving 500 errors on search pages to stop crawling backfires: Google reads it as server overload and reduces crawling for the whole site. A 404 works but is not very clean. (evidence: official google)
- [13:32](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=812s) Some CMSs (Blogger is named) implement tag or category pages as search queries. Category pages are valuable for crawling and site hierarchy, so they should not be blocked along with real search pages. (evidence: official google)
- [16:34](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=994s) Indexable search results are no longer listed as a policy violation; Google sees them as inefficient, not as spam. Allowing a few chosen query URLs is possible, but a real category page with context is usually better. (evidence: official google)
- [20:37](https://www.youtube.com/watch?v=cfIQ_ksB61U&t=1237s) Indexable search pages that echo the query in a heading are a spam vector: third parties link to them with adult, pharma or casino terms plus phone numbers, and Google may flag the site as hacked or filter it algorithmically, often only partly and with delay. (evidence: official google)

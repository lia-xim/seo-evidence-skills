---
id: 6bAlB0RHs9c
kind: video
title: "Handling Dupes - Same Same or Different? | Search Off the Record"
channel: "Google Search Central"
date: 2024-12-05
date_precision: exact
url: https://www.youtube.com/watch?v=6bAlB0RHs9c
---

# Handling Dupes - Same Same or Different? | Search Off the Record

Google Search Central, published 2024-12-05. [Watch on YouTube](https://www.youtube.com/watch?v=6bAlB0RHs9c)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record with Allan Scott, the Google engineer who has worked on duplicate detection for over 12 years. He separates clustering from canonical selection, explains conflicting signals, how localized pages cluster, how hreflang and x-default interact, and how undetected error pages served with status 200 form clusters that crawling rarely leaves. Upload date is approximate.

## Points

- [2:04](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=124s) Deduplication has two steps: clustering (which pages are the same) and canonical selection (which page represents the cluster). Most 'wrong canonical' complaints are actually clustering problems where pages should not have been grouped. (evidence: official google)
- [3:05](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=185s) rel=canonical works in both steps: it tries to put two pages into one cluster and, if they are clustered, acts as a canonical selection signal. Canonical selection uses roughly 40 signals. (evidence: official google)
- [4:05](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=245s) Google aims for an HTTPS canonical only if the page is actually secure. Redirect chains that bounce HTTPS to HTTP to insecure HTTPS can push the canonical to HTTP. A heuristic preferring shorter redirect targets was being removed. (evidence: official google)
- [6:05](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=365s) When strong signals conflict, most often a 301 pointing one way and rel=canonical the other, Google falls back on weaker signals such as sitemaps or PageRank, making the outcome unpredictable. (evidence: official google)
- [9:05](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=545s) Fully translated pages should not cluster because they match different queries. Boilerplate-only translations (only UI translated) are clustered, consolidating signals and saving crawl. Pages differing only in price or currency are hard cases Google tries to keep apart. (evidence: official google)
- [11:07](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=667s) hreflang is a separate system that swaps in the local URL at serving time, even for clustered pages. Google was working on serving hreflang variants more widely on sites whose annotations it verifies as reliable. (evidence: official google)
- [12:07](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=727s) hreflang x-default is a fairly important canonical selection signal (not a clustering signal). Allan Scott says Google's list of canonical signals is mostly current but lacks x-default. (evidence: official google)
- [16:11](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=971s) Undetected error pages served with HTTP 200 get identical checksums and cluster together. Temporarily unavailable pages pulled into such a cluster rarely come back because crawling deprioritises known duplicates. (evidence: official google)
- [17:11](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=1031s) Even small error rates matter: occasional server errors or failed JavaScript dependency fetches that break rendering can feed pages into error clusters. (evidence: official google)
- [20:13](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=1213s) Only pages returning 200 can be clustered. Serving correct status codes (404, 403, 503) keeps pages out of error clusters. If a JS app cannot set the status, show an unambiguous error message or redirect to a URL that returns a real error status. (evidence: official google)
- [22:16](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=1336s) noindex and error status codes differ in urgency: an error code gets a grace period before removal, noindex is removed promptly. Use noindex on error pages only if the page is permanently gone. (evidence: official google)
- [24:17](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=1457s) After fixing wrong canonicals, recovery depends on recrawl scheduling, which the dupes system does not control. rel=canonical targets not yet crawled can trigger a crawl. (evidence: official google)
- [27:21](https://www.youtube.com/watch?v=6bAlB0RHs9c&t=1641s) Broken rel=canonical values are a real risk: unresolved template variables send all canonicals to one wrong URL, and an empty canonical can resolve to the site root. Google's validation catches only some mistakes. (evidence: official google)

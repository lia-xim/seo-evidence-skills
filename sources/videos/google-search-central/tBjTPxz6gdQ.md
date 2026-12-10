---
id: tBjTPxz6gdQ
kind: video
title: "Let’s talk redirects | Search Off the Record"
channel: "Google Search Central"
date: 2022-11-17
date_precision: exact
url: https://www.youtube.com/watch?v=tBjTPxz6gdQ
---

# Let’s talk redirects | Search Off the Record

Google Search Central, published 2022-11-17. [Watch on YouTube](https://www.youtube.com/watch?v=tBjTPxz6gdQ)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode on redirects: 301 vs 302, 307/308, meta refresh and JavaScript redirects, domain moves vs merges and splits, geo and interstitial redirects, mobile redirects, and why URL Inspection shows 200 for redirected URLs. Upload date approximate (apify).

## Points

- [5:04](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=304s) 301 vs 302 is not about losing PageRank: a permanent redirect moves signals and the shown URL to the target, a temporary one keeps them on the source. Nothing is lost either way. (evidence: official google)
- [6:04](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=364s) 307/308 differ from 302/301 mainly by also forwarding POST requests; for SEO the difference does not matter. (evidence: official google)
- [7:04](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=424s) Meta refresh redirects work because Google renders the page and sees it land on a new URL, but they are hacky and poor for accessibility; with content-only control, a JavaScript redirect may be cleaner. (evidence: official google)
- [13:13](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=793s) A pure domain move with 1:1 redirects is easy for Google to process; merging or splitting sites forces Google to reassess the whole site, causing longer fluctuations before a new equilibrium. (evidence: official google)
- [16:13](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=973s) Spinning a prominent section (e.g. a top product or blog) out to its own domain changes how both sites rank, then settles. (evidence: official google)
- [19:15](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=1155s) Forced geo redirects or 'not available in your country' blocks can stop indexing, because Googlebot mostly crawls from the US; banners or country switchers are better. (evidence: official google)
- [20:15](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=1215s) Age gates or bot checks implemented as redirects to a form page block Googlebot; an overlay div on top of the content lets Google still render and index the content. (evidence: official google)
- [22:16](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=1336s) For separate m-dot sites, redirect mobile users to mobile and desktop users to desktop, with 302 as the technically right code; content should be equivalent for mobile-first indexing. (evidence: official google)
- [24:17](https://www.youtube.com/watch?v=tBjTPxz6gdQ&t=1457s) URL Inspection shows 200 for a redirecting URL because it reports the final page Google would index, also for JavaScript redirects. (evidence: official google)

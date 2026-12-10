---
id: 2snXeMR6jRU
kind: video
title: "How Does Googlebot Render Web Pages? - Martin Splitt"
channel: "Koray Tuğberk Gübür"
date: 2020-06-08
date_precision: exact
url: https://www.youtube.com/watch?v=2snXeMR6jRU
---

# How Does Googlebot Render Web Pages? - Martin Splitt

Koray Tuğberk Gübür, published 2020-06-08. [Watch on YouTube](https://www.youtube.com/watch?v=2snXeMR6jRU)

Own summary in our words. No transcript is published.

## Summary

Re-upload of a remote conference talk (recorded around early 2020, for an event in Kyiv) in which Google's Martin Splitt explains how the Web Rendering Service turns HTML into a render tree, how it decides a page is done, and which browser features Googlebot disables. He corrects rendering myths (old Chrome, week-long render delays, render budget) and gives caching and bundling tips. Upload date is approximate; content is official Google statements as of 2020.

## Points

- [6:02](https://www.youtube.com/watch?v=2snXeMR6jRU&t=362s) Googlebot rendering stops before painting pixels: it uses the DOM and layout/render tree (element positions, sizes, styles), not the screenshot. (evidence: official google)
- [13:09](https://www.youtube.com/watch?v=2snXeMR6jRU&t=789s) There is no fixed render timeout; WRS uses heuristics such as network idleness and an empty event loop, and Google changes its cutoff over time based on real sites. (evidence: official google)
- [14:10](https://www.youtube.com/watch?v=2snXeMR6jRU&t=850s) WRS can read content inside shadow DOM of web components, unlike a naive headless-browser HTML dump. (evidence: official google)
- [15:12](https://www.youtube.com/watch?v=2snXeMR6jRU&t=912s) Googlebot caches resources aggressively (including GET API responses), while Google's live testing tools bypass the cache and are less patient than the real pipeline. (evidence: official google)
- [16:13](https://www.youtube.com/watch?v=2snXeMR6jRU&t=973s) Googlebot runs an evergreen Chromium updated to the latest stable version shortly after each Chrome release; the 'old Chrome' belief is outdated. (evidence: official google)
- [18:15](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1095s) Googlebot does not keep cookies between page loads, rejects service worker registration and immediately denies permission requests (camera, notifications, geolocation). (evidence: official google)
- [20:18](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1218s) Date/time functions in rendering may return the crawl date rather than the actual date, and random numbers may use a fixed seed to keep renders deterministic. (evidence: official google)
- [24:21](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1461s) The median time between crawl and render (queue time) is about 5 seconds and the 90th percentile is within minutes; the claim that rendering takes up to a week is a myth. (evidence: official google)
- [25:21](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1521s) There is no render budget, only a cutoff; a page that renders in 10 to 30 seconds should be fine, much longer is a problem for users and Googlebot alike. (evidence: official google)
- [26:21](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1581s) Many 'JavaScript does not index' cases are not caused by JavaScript: after rendering, other pipeline steps can drop a page for thin content, duplication or noindex, even for static HTML. (evidence: official google)
- [27:22](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1642s) Googlebot's resource cache hit rate is typically 60 to 70 percent; content-hashed file names with long cache lifetimes, fewer resources and sensible code splitting (shared runtime bundle) reduce fetch work. (evidence: official google)
- [32:23](https://www.youtube.com/watch?v=2snXeMR6jRU&t=1943s) He recommends the mobile-friendly test and rich results test for checking rendering. (evidence: official google)

---
id: XBT_DUzUbOI
kind: video
title: "Rendering JavaScript for Google Search | Search Off the Record"
channel: "Google Search Central"
date: 2024-07-11
date_precision: exact
url: https://www.youtube.com/watch?v=XBT_DUzUbOI
---

# Rendering JavaScript for Google Search | Search Off the Record

Google Search Central, published 2024-07-11. [Watch on YouTube](https://www.youtube.com/watch?v=XBT_DUzUbOI)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode with Google rendering engineer Zoe Clifford (upload date approximate, likely 2024). Google renders all HTML pages in a headless evergreen Chromium, structured data via JavaScript works, but fragile pages that fail when one resource errors (e.g. 429 from an API) can lose content. Covers requestIdleCallback emulation, user-agent-specific code paths that rot over time, JavaScript redirects, stateless rendering with cookies enabled but banners not clicked, and robots.txt blocking of API resources.

## Points

- [4:12](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=252s) Google renders all HTML pages (not PDFs or other content types) in its indexing pipeline, despite the cost; pages that need no JavaScript are cheap to render anyway. The renderer follows stable Chromium since 2019, so modern JavaScript features are supported. (evidence: official google)
- [12:15](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=735s) Structured data injected with JavaScript works, but complex pages loading hundreds of resources may not get all of them fetched (crawl rate, HTTP errors). If a critical API call returns an error such as 429 and the page has no fallback, Google may index partial content, a blank page or an error. (evidence: official google)
- [14:17](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=857s) Uncaught JavaScript errors from minor elements (e.g. a video failing to load) sometimes trigger redirects to google.com or blank pages in Googlebot's renderer, throwing away good content. (evidence: official google)
- [15:17](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=917s) Googlebot's renderer is never truly idle, so it now periodically fakes idleness to fire requestIdleCallback; content deferred until that event was previously missed. (evidence: official google)
- [17:22](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=1042s) Special code paths for the Googlebot user agent (dynamic rendering) tend to rot as sites change and can serve broken or missing content or wrong redirects to Google only; Google now discourages dynamic rendering. Spoofing the Googlebot user agent in Chrome DevTools reproduces such issues. (evidence: official google)
- [20:22](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=1222s) JavaScript redirects are followed like server redirects, only at render time instead of crawl time; JavaScript redirect loops are a known failure. (evidence: official google)
- [21:23](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=1283s) Rendering is stateless: each render is a fresh session, cookies are enabled but cookie consent buttons are never clicked, and nothing persists between renders. (evidence: official google)
- [21:23](https://www.youtube.com/watch?v=XBT_DUzUbOI&t=1283s) Rendering fetches respect robots.txt: if an API endpoint or script that loads the main content is disallowed, Google renders without it and may index a broken-looking page. (evidence: official google)

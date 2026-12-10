---
id: QdcKuo-N3kU
kind: video
title: "Deciphering INP and Core Web Vitals | Search Off the Record"
channel: "Google Search Central"
date: 2024-03-28
date_precision: exact
url: https://www.youtube.com/watch?v=QdcKuo-N3kU
---

# Deciphering INP and Core Web Vitals | Search Off the Record

Google Search Central, published 2024-03-28. [Watch on YouTube](https://www.youtube.com/watch?v=QdcKuo-N3kU)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record with Chrome's Rick Viscomi on Core Web Vitals after INP replaced FID (March 2024, so recorded around spring 2024; upload date approximate). Covers LCP, CLS and INP, field vs lab data, the 75th-percentile threshold, web-vitals.js and the Long Animation Frame API for attribution, why the Lighthouse score in PageSpeed Insights is not the ranking signal, and Google's confirmation that ranking systems do use Core Web Vitals but small metric gains are rarely visible in Search.

## Points

- [13:12](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=792s) Core Web Vitals are LCP, CLS and INP; INP replaced First Input Delay because FID only measured the delay of the first interaction and almost all sites passed it (about 99.9% desktop, about 95% mobile). INP measures full latency of all interactions and reports roughly the slowest. (evidence: official google)
- [8:06](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=486s) Core Web Vitals are judged on real-user field data: a metric counts as good when at least 75% of experiences meet the threshold. Local tests on fast developer machines mislead, which is why Search Console can show slow pages that feel fast locally. (evidence: official google)
- [19:16](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=1156s) The red Lighthouse score in PageSpeed Insights is lab data from a throttled emulated mobile device that never scrolls or clicks; it uses Total Blocking Time as a proxy for INP. When a page lacks CrUX data, PSI falls back to origin-level field data or only lab data. (evidence: official google)
- [16:14](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=974s) The web-vitals.js library (a few kilobytes) sends field metrics with attribution data to your analytics, including GA, and the Long Animation Frame API shows which script caused a slow interaction. Many RUM tools are built on it. (evidence: official google)
- [23:28](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=1408s) Google's ranking systems do use Core Web Vitals, now stated explicitly in documentation, but Google does not share thresholds or weights; incremental metric gains are usually not visible in rankings, and a fast but weak page will not rank for speed alone. (evidence: official google)
- [21:17](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=1277s) Googlebot does not click or navigate within a page: it loads each linked URL as a fresh page and is very patient with rendering, so CWV as experienced by users is not a proxy for how Googlebot sees the page. (evidence: official google)
- [30:34](https://www.youtube.com/watch?v=QdcKuo-N3kU&t=1834s) Client-side rendering hurts the initial load; Chrome recommends rendering the first view on the server and using JavaScript responsibly rather than avoiding it. (evidence: official google)

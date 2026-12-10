---
id: XsfuZtvPpq4
kind: video
title: "SEO Fight Club - Ted Rants about num=10 and rank trackers"
channel: "SEO Fight Club"
date: 2026-06-02
date_precision: exact
url: https://www.youtube.com/watch?v=XsfuZtvPpq4
---

# SEO Fight Club - Ted Rants about num=10 and rank trackers

SEO Fight Club, published 2026-06-02. [Watch on YouTube](https://www.youtube.com/watch?v=XsfuZtvPpq4)

Own summary in our words. No transcript is published.

## Summary

The host walks through manual pagination experiments with Google's start and num parameters and finds that pages often carry fewer than 10 organic results when universal widgets appear, that offsets behave inconsistently, and that parallel, stateless fetching by rank trackers likely mixes data centres and inflates volatility and apparent cannibalisation. Q&A covers AI rank tracking, pop-ups, sites for agents and whether a ranking gain is a win. Recording date around early June 2026 (a query 'AI tools June 2026' is shown, a core update is rolling out); upload date approximate.

## Points

- [5:08](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=308s) Google pages do not reliably hold 10 organic results: in the host's checks page one had 8 organic results with universal widgets, later pages had 10 or 9, so rank trackers assuming 10 per page misplace positions across pages. (evidence: controlled test)
- [32:38](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=1958s) When Google adds universal widgets to a page it appears to drop one to three organic results; the host has not seen widgets plus 10 organic results together. (evidence: practitioner experience)
- [13:19](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=799s) Offset parameters behave oddly: start=9 returned the last page-one result, num=1&start=0 returned no organic result, and num=10&start=1 gave an organic-only mode that paginates 1, 11, 21 and drops results on later pages. (evidence: controlled test)
- [25:29](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=1529s) Hypothesis: tools that fetch result pages in parallel through rotating proxies and headless browsers get each page from a different session or data centre, while users paginate one cached result set; this can show duplicate or missing results. (evidence: speculation)
- [28:32](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=1712s) Host now thinks part of the volatility and the frequent 'two URLs ranking' (apparent cannibalisation) seen in tracker data, including his own volatility tool, may be artefacts of mixed-session collection rather than real double rankings. (evidence: speculation)
- [36:44](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=2204s) Many queries show little or no organic above the fold (local pack, shopping, AI Overviews, Wikipedia, Reddit, videos, PAA), so getting seen needs a presence in those surfaces; other keywords still show classic 10 results, so triage keywords first. (evidence: case study)
- [42:53](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=2573s) For AI answer tracking, the host would want keyword-level citation coverage (cited or not) rather than citation position, and waits for user-data case studies before investing; another panelist sees AI traffic as too small yet. (evidence: opinion)
- [57:08](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=3428s) Pop-up content in the HTML source (hidden div revealed by JS) is indexed whether shown or not, while content fetched dynamically from an ad server is not; a pop-up that loads immediately can be taken as the page's main content. (evidence: practitioner experience)
- [49:00](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=2940s) Host is wary of making unique database content fully accessible to AI agents, since competitors and AI companies can extract it; panelist adds AI crawlers already cope with imperfect HTML, so extra agent formats are not proven worth the effort. (evidence: opinion)
- [55:08](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=3308s) A ranking gain (e.g. 7 to 3 after adding a linked local page) is only a win if traffic and conversions rise and the position holds after the running core update ends; new paths can also attract bot traffic. (evidence: practitioner experience)
- [58:10](https://www.youtube.com/watch?v=XsfuZtvPpq4&t=3490s) Ecommerce gets many Google surfaces tied to Merchant Center feeds and product schema, while informational and local service sites have no equivalent. (evidence: opinion)

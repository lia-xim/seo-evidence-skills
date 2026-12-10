---
id: jAuo8DXwHQk
kind: video
title: "Pagination Gestaltungsbeispiele & Best Practices (Yvonne Westerbeck) | OMT-Podcast #254"
channel: "OMT"
date: 2025-03-23
date_precision: exact
url: https://www.youtube.com/watch?v=jAuo8DXwHQk
---

# Pagination Gestaltungsbeispiele & Best Practices (Yvonne Westerbeck) | OMT-Podcast #254

OMT, published 2025-03-23. [Watch on YouTube](https://www.youtube.com/watch?v=jAuo8DXwHQk)

Own summary in our words. No transcript is published.

## Summary

Podcast on pagination patterns (numbered pages, load-more buttons, infinite scroll, view-all) chosen by user goal, plus SEO and accessibility implementation. The SEO advice (unique crawlable URLs per page, self-referencing canonicals, no rel next/prev, controlled filter and sort variants, crawlable links behind load-more) matches Google's pagination documentation. Recorded in spring 2025 (after the German federal election); upload date is approximate (apify).

## Points

- [12:04](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=724s) Each paginated page needs its own crawlable URL (no fragment identifiers) and a self-referencing canonical; rel next/prev is no longer used by Google. (evidence: official google)
- [9:04](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=544s) Load-more buttons and infinite scroll load items via JavaScript that crawlers do not click, so products behind them need crawlable links, sitemap entries or a Merchant Center feed. (evidence: official google)
- [14:06](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=846s) Sort and filter variants of listing pages must be controlled so they do not get indexed and compete; one wrong filter combination can flood the index with thousands of URLs. (evidence: official google)
- [4:02](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=242s) Choose the pagination pattern by user goal: infinite scroll suits passive browsing, numbered pages suit active search and comparison (users remember page numbers), load-more suits mobile; Google moved back from continuous scroll to numbered results for this reason. (evidence: opinion)
- [10:04](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=604s) A view-all page can replace pagination but must be checked for load speed with hundreds of items. (evidence: opinion)
- [22:11](https://www.youtube.com/watch?v=jAuo8DXwHQk&t=1331s) Accessible pagination needs keyboard operability in the right order, visible focus with sufficient contrast, a labelled nav element and ARIA marking of the current page and previous/next links. (evidence: practitioner experience)

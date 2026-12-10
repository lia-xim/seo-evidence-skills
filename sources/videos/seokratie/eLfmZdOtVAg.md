---
id: eLfmZdOtVAg
kind: video
title: "Erfolgreicher Relaunch: URLs korrekt weiterleiten ohne Rankingverluste"
channel: "Seokratie"
date: 2023-09-07
date_precision: exact
url: https://www.youtube.com/watch?v=eLfmZdOtVAg
---

# Erfolgreicher Relaunch: URLs korrekt weiterleiten ohne Rankingverluste

Seokratie, published 2023-09-07. [Watch on YouTube](https://www.youtube.com/watch?v=eLfmZdOtVAg)

Own summary in our words. No transcript is published.

## Summary

Step-by-step relaunch redirect process: collect URLs (GSC API export sorted by clicks plus a crawl), classify URL types, agree changes with stakeholders, build an old-to-new redirect list with formulas, write htaccess rules (with ChatGPT help and testers), then crawl old URLs and targets on staging. Upload date approximate (apify).

## Points

- [2:01](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=121s) Relaunches often change URLs unintentionally: CMS builds slugs from the H1, adds directories, drops www, changes trailing slashes or file endings, or transliterates umlauts differently. (evidence: practitioner experience)
- [1:00](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=60s) Every old URL that changes needs a 301 to its specific new equivalent; without it old URLs return 404 and their rankings are lost. (evidence: practitioner experience)
- [3:03](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=183s) Exporting pages with clicks from the GSC API over about 12 months gives a prioritised URL list but misses noindex, canonicalised and brand-new URLs; a crawl finds those but misses removed URLs that once performed. Combine both. (evidence: practitioner experience)
- [5:06](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=306s) The consultant drops URLs with zero clicks from the redirect list on large sites, accepting resulting 404 errors in GSC to focus on URLs that matter. (evidence: practitioner experience)
- [9:12](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=552s) Use the relaunch to remove pointless category levels that push important subcategories deeper and to fix misspelled URL slugs. (evidence: practitioner experience)
- [11:14](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=674s) Pattern-based htaccess redirect rules can be drafted with ChatGPT if the change is described precisely, but output is often wrong and must be tested in an htaccess tester and regex debugger. (evidence: practitioner experience)
- [13:14](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=794s) On staging, rewrite the old URL list to the staging host and crawl it: unchanged URLs must return 200, moved ones 301 to the listed target, and the targets must return 200. (evidence: practitioner experience)
- [14:14](https://www.youtube.com/watch?v=eLfmZdOtVAg&t=854s) If redirects go wrong at launch, fixes after go-live still help but should be made as fast as possible. (evidence: practitioner experience)

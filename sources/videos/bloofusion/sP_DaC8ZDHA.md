---
id: sP_DaC8ZDHA
kind: video
title: "Wie gut kann Google mittlerweile mit JavaScript umgehen? [Search Camp 374]"
channel: "Bloofusion"
date: 2025-05-26
date_precision: exact
url: https://www.youtube.com/watch?v=sP_DaC8ZDHA
---

# Wie gut kann Google mittlerweile mit JavaScript umgehen? [Search Camp 374]

Bloofusion, published 2025-05-26. [Watch on YouTube](https://www.youtube.com/watch?v=sP_DaC8ZDHA)

Own summary in our words. No transcript is published.

## Summary

Short technical episode (episode 374, apify date approximate, likely mid-2025) explaining raw vs. rendered HTML, the end of the 'two waves of indexing', and what still goes wrong with JavaScript: blocked script files, content behind user events such as load-more buttons or timers, crawl budget cost, and AI crawlers that do not render. Recommends a rendering check at the start of every project and server-side rendering for very large sites.

## Points

- [3:00](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=180s) Google now says it renders all pages, so the earlier two-wave indexing delay for JavaScript content largely no longer exists. (evidence: official google)
- [4:00](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=240s) Script files blocked in robots.txt cannot be fetched for rendering. Blocking tracking scripts is fine, but scripts that load content must stay crawlable. (evidence: practitioner experience)
- [5:02](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=302s) Googlebot does not trigger user events such as clicks on 'load more' buttons, and content that appears only after a delay (e.g. 30 seconds) is usually not seen. Code run on page load is processed. (evidence: practitioner experience)
- [7:04](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=424s) To check whether JavaScript content is seen, run a live URL test in Search Console's URL Inspection and search the rendered HTML for a distinctive phrase from the loaded block. Screaming Frog can do the same at scale. (evidence: practitioner experience)
- [8:04](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=484s) Heavy JavaScript slows rendering and can reduce how many pages get crawled and indexed per time unit, which matters for sites with millions of URLs. (evidence: practitioner experience)
- [9:04](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=544s) Most AI crawlers do not render JavaScript, so content generated client-side may be invisible to them. (evidence: practitioner experience)
- [10:04](https://www.youtube.com/watch?v=sP_DaC8ZDHA&t=604s) Server-side rendering delivers already rendered HTML and solves most JS crawl issues, but it is complex and few sites need it. (evidence: opinion)

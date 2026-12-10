---
id: DnhaOHHSRuY
kind: video
title: "AI Search and Page Speed: Critical Considerations for SEOs"
channel: "iPullRank"
date: 2026-01-13
date_precision: exact
url: https://www.youtube.com/watch?v=DnhaOHHSRuY
---

# AI Search and Page Speed: Critical Considerations for SEOs

iPullRank, published 2026-01-13. [Watch on YouTube](https://www.youtube.com/watch?v=DnhaOHHSRuY)

Own summary in our words. No transcript is published.

## Summary

Short clip: Mike King says AI assistants without their own index fetch pages in real time and give up on slow pages, which shows as 499 responses in server logs. He recommends checking bot logs for 499, 429 and 403 responses, focusing on time to first byte, and caching at the CDN edge. Upload date approximate (apify).

## Points

- [1:04](https://www.youtube.com/watch?v=DnhaOHHSRuY&t=64s) Assistants like ChatGPT fetch selected pages in real time after fan-out; if a page responds too slowly, the fetch is abandoned and logged as a 499, so the page cannot be used in the answer. (evidence: case study)
- [1:04](https://www.youtube.com/watch?v=DnhaOHHSRuY&t=64s) Sites often throttle or block AI assistant fetchers unintentionally through rate limiting and firewall rules, visible as 429 and 403 responses. (evidence: case study)
- [2:05](https://www.youtube.com/watch?v=DnhaOHHSRuY&t=125s) For real-time AI fetchers the key speed metric is time to first byte and time to deliver the HTML, not rendering metrics, because they do not execute JavaScript or load media. (evidence: practitioner experience)
- [3:06](https://www.youtube.com/watch?v=DnhaOHHSRuY&t=186s) Caching full HTML at the CDN edge is the fastest fix for slow responses to bots because it skips database work. (evidence: practitioner experience)
- [0:04](https://www.youtube.com/watch?v=DnhaOHHSRuY&t=4s) The Core Web Vitals ranking boost was small in practice because everyone optimised for it at once. (evidence: opinion)

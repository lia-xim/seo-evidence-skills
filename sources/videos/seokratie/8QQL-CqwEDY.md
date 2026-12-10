---
id: 8QQL-CqwEDY
kind: video
title: "Invisible in ChatGPT & Co.? Check Your robots.txt! | GEO-Tip"
channel: "Seokratie"
date: 2026-10-28
date_precision: exact
url: https://www.youtube.com/watch?v=8QQL-CqwEDY
---

# Invisible in ChatGPT & Co.? Check Your robots.txt! | GEO-Tip

Seokratie, published 2026-10-28. [Watch on YouTube](https://www.youtube.com/watch?v=8QQL-CqwEDY)

Own summary in our words. No transcript is published.

## Summary

Explains that AI providers run separate training, search-index and user-triggered crawlers, that robots.txt can control them individually, and recommends allowing search crawlers while treating training crawlers as a policy choice. Uses spiegel.de and merkur.de robots.txt as examples. Upload date approximate (apify).

## Points

- [0:00](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=0s) A blanket Disallow for AI bots in robots.txt is a common reason a site is missing from AI assistants' answers. (evidence: practitioner experience)
- [0:30](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=30s) AI providers separate crawlers: OpenAI uses GPTBot for training and OAI-SearchBot for search; Anthropic uses ClaudeBot for training, Claude-SearchBot for search and Claude-User for user requests. (evidence: practitioner experience)
- [1:00](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=60s) Blocking both training and search crawlers of an assistant removes the site from that assistant entirely; blocking only training keeps search visibility. (evidence: case study)
- [3:01](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=181s) No Allow line is needed: anything not disallowed is permitted, including bots not named at all. Fix by deleting the disallow line. (evidence: practitioner experience)
- [2:20](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=140s) Recommendation: let AI search crawlers in because AI search is growing; blocking training crawlers is a philosophical choice, not an SEO/GEO one. (evidence: opinion)
- [3:30](https://www.youtube.com/watch?v=8QQL-CqwEDY&t=210s) Do not edit robots.txt without fully understanding it; it is a powerful file. (evidence: opinion)

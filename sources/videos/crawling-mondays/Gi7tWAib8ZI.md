---
id: Gi7tWAib8ZI
kind: video
title: "Technical Optimization for AI Search (GEO, AEO)"
channel: "Crawling Mondays"
date: 2026-08-23
date_precision: exact
url: https://www.youtube.com/watch?v=Gi7tWAib8ZI
---

# Technical Optimization for AI Search (GEO, AEO)

Crawling Mondays, published 2026-08-23. [Watch on YouTube](https://www.youtube.com/watch?v=Gi7tWAib8ZI)

Own summary in our words. No transcript is published.

## Summary

Panel in Aleyda's AI search roadmap series on technical optimisation for AI crawlers and agents: assume AI bots do not render JavaScript, check raw HTML, accessibility tree for agents, log files as the source of truth, Cloudflare and country blocking, robots.txt and WAF as the only controls, and tool recommendations. Upload date approximate; sponsored by Similarweb; several tools are the panellists' own.

## Points

- [1:00](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=60s) Most AI bots render little or no JavaScript, unlike Googlebot's evergreen Chromium; content, navigation, pagination, FAQs and reviews that depend on client-side JS can be invisible to them. (evidence: practitioner experience)
- [1:00](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=60s) Crawler tools' default bot settings do not simulate AI bots; CDNs or pre-rendering may serve Googlebot differently from AI user agents. (evidence: practitioner experience)
- [2:00](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=120s) Agentic browsers sometimes act on the accessibility tree; elements missing there (e.g. checkout controls) can stop an agent from completing a task. (evidence: practitioner experience)
- [4:03](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=243s) Server log files are the source of truth for AI bot behaviour because AI platforms provide little documentation; start with logs before optimising. Microsoft Clarity offers an AI bot activity view as a fallback. (evidence: practitioner experience)
- [5:04](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=304s) Blocking is happening beyond robots.txt: CDN defaults (e.g. a Cloudflare checkbox) and country blocks can exclude AI crawlers, many of which no longer crawl from the US. (evidence: practitioner experience)
- [6:05](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=365s) Fundamentals stay the same for AI search: URLs must be discoverable via internal links and XML sitemaps, crawlable, indexable and visible; weak internal linking hides content from AI bots too. (evidence: practitioner experience)
- [9:06](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=546s) Mobile templates that tuck product content into tabs or hidden elements can hide it from Google's mobile crawler and from AI bots. (evidence: practitioner experience)
- [15:09](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=909s) Only two controls exist for AI crawlers: robots.txt (with per-bot rules matching each bot's purpose) and the WAF; robots.txt wildcard and ordering mistakes are common. (evidence: practitioner experience)
- [11:07](https://www.youtube.com/watch?v=Gi7tWAib8ZI&t=667s) Many new 'AI readiness' tools only repackage raw-vs-rendered HTML comparison and tracking; existing technical SEO tools (rendering diff extensions, crawler response-vs-render reports) already cover this. (evidence: opinion)

---
id: Vkn3R6DUJ34
kind: video
title: "Should I use markdown for my site?"
channel: "Google Search Central"
date: 2026-06-15
date_precision: exact
url: https://www.youtube.com/watch?v=Vkn3R6DUJ34
---

# Should I use markdown for my site?

Google Search Central, published 2026-06-15. [Watch on YouTube](https://www.youtube.com/watch?v=Vkn3R6DUJ34)

Own summary in our words. No transcript is published.

## Summary

Search Off the Record episode (2026, dated from Martin's '14 years since 2012') on whether sites should publish Markdown or llms.txt files for LLMs. Both Googlers say crawlers already handle HTML, parallel versions for machines repeat the dynamic-rendering maintenance problem, and llms.txt cannot help discovery because systems cannot trust self-descriptions. Markdown versions may make sense for developer documentation generated from one source. Agent-facing formats (llms.txt, well-known JSON files, WebMCP) are described as unsettled.

## Points

- [1:00](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=60s) Converting a website to Markdown for LLMs is not needed: crawlers had to handle HTML at web scale and turning HTML into text is trivial. Normal HTML pages remain the baseline for being crawled and indexed by search and AI systems. (evidence: official google)
- [12:16](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=736s) Markdown versions strip headers, footers, sidebars and navigation links, which crawlers use to discover other pages and understand how content connects to the rest of the site. (evidence: official google)
- [15:20](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=920s) Separate machine-only versions of content double maintenance and break silently because no user reports when the bot version fails. Google compares this to dynamic rendering, which it says caused more problems than it solved in practice. (evidence: official google)
- [16:20](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=980s) llms.txt does not help discovery by search or AI systems because a site's own claims about its best pages cannot be trusted for ranking between sites. At most it could help an agent that is already on the site find its way. (evidence: official google)
- [18:23](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=1103s) Standards for agents acting on a site (llms.txt, well-known JSON files, WebMCP) are still in discussion; Mueller expects large systems to unify on a mechanism within roughly six months to a year or longer. (evidence: speculation)
- [20:23](https://www.youtube.com/watch?v=Vkn3R6DUJ34&t=1223s) Markdown versions can make sense for developer documentation, where an agent already on the site needs to understand an API. Generate the HTML from the same Markdown source to avoid drift; for product catalogues it makes no sense. (evidence: official google)

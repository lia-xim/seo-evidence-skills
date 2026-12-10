---
id: 52IA_vMIF8g
kind: video
title: "Common Crawl for AI Visibility Explained (James Dooley Interviews Stephen Burns)"
channel: "James Dooley"
date: 2026-08-27
date_precision: exact
url: https://www.youtube.com/watch?v=52IA_vMIF8g
---

# Common Crawl for AI Visibility Explained (James Dooley Interviews Stephen Burns)

James Dooley, published 2026-08-27. [Watch on YouTube](https://www.youtube.com/watch?v=52IA_vMIF8g)

Own summary in our words. No transcript is published.

## Summary

A Common Crawl staff member explains what the foundation's open web archive is, how CCBot crawls monthly, and why blocking it removes a site's own voice from datasets used to train language models. He lists three gates (robots.txt, CDN bot filters, HTML without JavaScript rendering) and promotes harmonic centrality as a link quality measure. Organisation-level facts are plausible and partly checked; the claim that one high-centrality link beats 50 high-PageRank links is opinion.

## Points

- [2:04](https://www.youtube.com/watch?v=52IA_vMIF8g&t=124s) Common Crawl publishes a free monthly web archive used by researchers and, since about 2020, by LLM builders as training data; blocking CCBot removes a brand's own pages from that corpus while third-party talk about it stays. (evidence: practitioner experience)
- [3:07](https://www.youtube.com/watch?v=52IA_vMIF8g&t=187s) Many CDN and firewall presets block AI bots by default, which can block CCBot even when robots.txt allows it. (evidence: practitioner experience)
- [3:07](https://www.youtube.com/watch?v=52IA_vMIF8g&t=187s) CCBot does not render JavaScript and does not fetch images or video; it only sees text in the raw HTML. (evidence: practitioner experience)
- [4:07](https://www.youtube.com/watch?v=52IA_vMIF8g&t=247s) Common Crawl runs a discovery crawl guided by harmonic centrality and a monthly crawl of about 2.3 billion pages, published publicly near the end of each month. (evidence: practitioner experience)
- [7:10](https://www.youtube.com/watch?v=52IA_vMIF8g&t=430s) Links from hosts with high Common Crawl harmonic centrality bring a site closer to the web's core and into the crawl; the guest says one such link can be worth more than 50 high-PageRank links. (evidence: opinion)

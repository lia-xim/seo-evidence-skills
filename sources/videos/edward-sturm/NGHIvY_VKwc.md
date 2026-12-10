---
id: NGHIvY_VKwc
kind: video
title: "Google Analytics Is Hiding Your AI Traffic (And Google Can Detect Your AI Content)"
channel: "Edward Sturm"
date: 2026-08-30
date_precision: exact
url: https://www.youtube.com/watch?v=NGHIvY_VKwc
---

# Google Analytics Is Hiding Your AI Traffic (And Google Can Detect Your AI Content)

Edward Sturm, published 2026-08-30. [Watch on YouTube](https://www.youtube.com/watch?v=NGHIvY_VKwc)

Own summary in our words. No transcript is published.

## Summary

Analytics consultant Jason Packer walks through hidden GA4 reports and explains how bots, blocked visits and AI assistant fetches can vanish from or distort analytics. The second half asks whether Google can detect AI text through SynthID watermarks or classifiers, and most of that part is speculation.

## Points

- [26:24](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=1584s) GA4 filters out a lot of traffic by design, including visits from ad blockers, excluded IP addresses and many bots, and the excluded data is not stored anywhere else. AI crawler and agent visits can therefore disappear from standard reports. (evidence: practitioner experience)
- [27:26](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=1646s) Bots that disguise themselves or execute JavaScript often land in GA4 as human sessions. Machine and person traffic get mixed, so reported trends can be wrong in both directions. (evidence: practitioner experience)
- [28:28](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=1708s) When an AI assistant fetches a page without running JavaScript, client-side analytics never fires. The request usually comes from a cloud proxy rather than a visitor IP. Some agents do render JavaScript and then appear in analytics as humans. (evidence: practitioner experience)
- [29:28](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=1768s) User agent strings are unreliable for telling bots, AI agents and humans apart, because many bots have an incentive to hide what they are. (evidence: opinion)
- [30:28](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=1828s) Cloudflare Radar gives a comparatively good view of crawling, because its proxy sees requests whether or not a visitor runs JavaScript. The guest reads its data as showing a strong rise in crawling from Anthropic and AI crawlers in general. (evidence: practitioner experience)
- [3:05](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=185s) With consent mode, GA4 still receives cookieless pings after a visitor declines consent. It models those users, so some GA4 counts are modelled rather than observed, and standard reports do not separate the two. (evidence: practitioner experience)
- [4:05](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=245s) The reporting identity setting in GA4 changes what reports show, not the stored data. Switching it to device-based reveals how much data is modelled, and switching back to blended restores the default view. (evidence: practitioner experience)
- [7:07](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=427s) GA4 anomaly and custom insight alerts are off by default. Tracking that breaks, such as a removed tag, cannot be recovered later, so an early alert on daily event counts or a sharp week-over-week user drop is a cheap safeguard. (evidence: practitioner experience)
- [10:08](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=608s) GA4 explorations let you build custom tables from chosen dimensions and metrics. The user explorer lists individual user IDs with their sessions, which helps when debugging tracking or finding unusually heavy users, such as possible bots. (evidence: practitioner experience)
- [16:13](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=973s) The built-in GA4 AI advisor gave different numbers for the same prompt in the guest's experience. Small wording changes can also change which dimensions it picks. (evidence: practitioner experience)
- [34:30](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=2070s) AI answers draw on two sources: what the model learned in training, and search results it fetches while answering, which the model then reads. The speakers say how these interact is unclear, and the two may need different optimization. (evidence: speculation)
- [38:32](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=2312s) The guest thinks strong Google visibility for the same topics is among the best routes to AI visibility, because AI visibility usually follows from it in most cases. (evidence: opinion)
- [50:41](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=3041s) The guest believes Google may detect AI text through SynthID watermarks, since Google developed the technique and may have used it on text for close to two years. Google has not publicly confirmed that it watermarks all of its text output. (evidence: speculation)
- [63:49](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=3829s) The guest says Google publicly states it judges content by quality rather than by how it is made. He notes that John Mueller liked posts claiming AI content is poor, which suggests the stance may be more nuanced than the public line. (evidence: opinion)
- [61:47](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=3707s) According to the guest, the August spam update mainly hit scaled content sites, many of them built on AI-written pages. Some people read that update as a step against more AI content. (evidence: opinion)
- [62:48](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=3768s) AI-assisted content works only when a human reads it, keeps the brand voice and makes it useful. The host's view is that a quick glance at AI output is not real oversight. (evidence: practitioner experience)
- [67:51](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=4071s) After a human writes a draft, an AI checker prompt can flag logical gaps, weak phrasing and factual claims to verify. Its suggestions were mixed and needed judgment before use. (evidence: practitioner experience)
- [68:51](https://www.youtube.com/watch?v=NGHIvY_VKwc&t=4131s) The host's workflow starts with questions about who searches the keyword, what they want to achieve, and what must appear first on the page. Only after that is an AI draft produced and then rewritten to fit. (evidence: practitioner experience)

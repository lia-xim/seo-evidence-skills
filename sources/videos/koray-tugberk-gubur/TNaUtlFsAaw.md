---
id: TNaUtlFsAaw
kind: video
title: "Things Change: The Google API Leak - Things You Didn't Hear Before"
channel: "Koray Tuğberk Gübür"
date: 2024-08-23
date_precision: exact
url: https://www.youtube.com/watch?v=TNaUtlFsAaw
---

# Things Change: The Google API Leak - Things You Didn't Hear Before

Koray Tuğberk Gübür, published 2024-08-23. [Watch on YouTube](https://www.youtube.com/watch?v=TNaUtlFsAaw)

Own summary in our words. No transcript is published.

## Summary

Koray talks with Erfan Azimi, who found the Google Content Warehouse API documentation and passed it to Rand Fishkin. Content dates from shortly after the leak went public in late May 2024 (apify upload date is approximate). Main SEO threads: NavBoost and click data, Chrome data, topic-sensitive PageRank and anchor text, site-level topicality embeddings, grouping of similar sites in rankings, document update thresholds, and an account-linkage warning about Search Console. Large parts are opinion and a rant against Google's search relations team. Both speakers describe their own past use of PBNs, bought Chrome traffic and fake e-commerce signals. Google confirmed the documents were authentic but called them out of context, outdated or incomplete. Leak attributes show that features exist, not how they are weighted.

## Points

- [0:45:47](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2747s) Clicks feed Google rankings through NavBoost. Google VP Pandu Nayak confirmed NavBoost in DOJ testimony, and the leak lists click attributes such as good, bad and last-longest clicks. Erfan says NavBoost mainly learns which content types satisfy a query. It is not a counter where sending many clicks lifts a page. (evidence: documented)
- [0:07:06](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=426s) Speakers say the leak shows Google's search relations team misled the industry by denying click and Chrome data use. In their reading, a few leaked modules reference Chrome-derived signals. (evidence: documented)
- [0:14:11](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=851s) Erfan reports that a friend lost access to about 500 sites because one person, previously blocked by Google, had been added as a user to all their Search Console and Analytics accounts. (evidence: anecdotal)
- [0:32:31](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=1951s) Leak attributes include image quality defects. Erfan reads them as saying truncated images or text lower quality scores. (evidence: documented)
- [0:33:31](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2011s) Koray claims core updates largely reassign topicality and relevance scores from historical click and engagement data across time windows, which he calls a broad index refresh. (evidence: opinion)
- [0:34:33](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2073s) A leak attribute is read as a site-level embedding that measures how far pages drift from a site's core topic. Koray says off-topic sections lower rankings. (evidence: documented)
- [0:37:38](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2258s) Both speakers say PageRank flow is topic-sensitive. Anchor text and the text around a link carry topical context, so generic anchors like 'click here' pass little topical value. (evidence: opinion)
- [0:40:40](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2440s) Koray's internal link rules: use the same anchor no more than about three times, vary with synonyms or word order, and align anchor, target heading and title. He avoids too many links per page because patents say crawlers skip parts of link-heavy pages. (evidence: opinion)
- [0:43:43](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2623s) Erfan advises against paying for 'NavBoost optimization' or bulk links. He recommends UX work, intent-matched pages, media where the intent needs it, and demand outside Google (newsletters, community). (evidence: opinion)
- [0:47:50](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=2870s) Koray describes a patent where Google groups similar sites by a category score and ranks them as blocks, so an affiliate mainly competes with other affiliates in the same results. (evidence: opinion)
- [1:04:07](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=3847s) Koray says Google keeps document versions with an update score based on update amount and frequency. Above a threshold it re-evaluates the whole page, and small text tweaks wait longer. (evidence: opinion)
- [1:06:09](https://www.youtube.com/watch?v=TNaUtlFsAaw&t=3969s) Koray cites a Paul Haahr-related patent: a page covering unrelated query clusters is treated as spam unless it has enough PageRank, so authority makes Google tolerate broader pages. (evidence: opinion)

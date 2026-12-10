---
id: VLDa_RoczYI
kind: video
title: "Topical Authority and Answer Engine Optimization: How LLMs Actually Retrieve Content"
channel: "Koray Tuğberk Gübür"
date: 2026-08-24
date_precision: exact
url: https://www.youtube.com/watch?v=VLDa_RoczYI
---

# Topical Authority and Answer Engine Optimization: How LLMs Actually Retrieve Content

Koray Tuğberk Gübür, published 2026-08-24. [Watch on YouTube](https://www.youtube.com/watch?v=VLDa_RoczYI)

Own summary in our words. No transcript is published.

## Summary

Conversation between Jason Barnard and Koray Tuğberk Gübür on how search engines and LLMs pick sources: Koray's document-ranking, passage-ranking and citation triad, his 'cost of retrieval' idea (Google prefers sources that are cheap to understand and trust), the need for early clicks and impressions before Google 'invests' in a new site, topic segmentation via subdomains, co-occurrence and attribute-combination prompting for LLM visibility, and recency. Koray also describes serving agent-specific markdown to LLM crawlers and making new documents look old, which are deceptive techniques. Mostly experience and opinion; upload date approximate (apify).

## Points

- [1:03](https://www.youtube.com/watch?v=VLDa_RoczYI&t=63s) Koray's triad: a page must first rank as a document, then its passages must be indexed and ranked, and only then can a generated answer cite it; without document ranking there is no passage extraction or citation. (evidence: opinion)
- [4:04](https://www.youtube.com/watch?v=VLDa_RoczYI&t=244s) Koray claims retrieval differs by assistant: ChatGPT tends to judge from the URL and top of a document (dates in the URL, early entities) and skips the rest below a threshold, Claude reads more of the document, Perplexity sits between; he cites a 'Veni Vidi Vici' agentic-browsing study saying GPT picks the first product in a category, Claude the third or fourth. (evidence: practitioner experience)
- [7:06](https://www.youtube.com/watch?v=VLDa_RoczYI&t=426s) Koray's 'cost of retrieval': Google is an ads business that minimises crawling, indexing and understanding costs, so it prefers one source that covers a whole topic cheaply; content, layout and visuals should be easy to interpret with few hints. (evidence: opinion)
- [9:06](https://www.youtube.com/watch?v=VLDa_RoczYI&t=546s) Koray says Google runs expensive systems (e.g. RankBrain) only once a site has clicks, citing a Paul Haahr document from the DOJ case; his framework aims for about 10,000 impressions a day for new sites, after which he sees more frequent crawling and SERP-feature tests. (evidence: practitioner experience)
- [10:06](https://www.youtube.com/watch?v=VLDa_RoczYI&t=606s) Koray prefers exact- or partial-match domains for new projects because they earn first clicks sooner, while a purely branded new domain may take longer before Google tests it. (evidence: practitioner experience)
- [12:08](https://www.youtube.com/watch?v=VLDa_RoczYI&t=728s) Launch trick: Koray blocks Googlebot fully while building a new site to 80-90 structured documents and already sends traffic from newsletters and social; when he then allows Googlebot, he says the site gets indexed and ranked faster because Google sees others can view content it cannot. (evidence: practitioner experience)
- [13:09](https://www.youtube.com/watch?v=VLDa_RoczYI&t=789s) Sites without strong PageRank or brand prestige should keep new topics contextually related to the core topic; prestige brands (e.g. Forbes) rank for unrelated topics. Koray says pricelisto.com recovered from the helpful content update after he moved unrelated price topics into separate country and service subdomains. (evidence: case study)
- [19:12](https://www.youtube.com/watch?v=VLDa_RoczYI&t=1152s) To measure topic-entity association, compare exact-phrase co-occurrence counts on the web (e.g. brand name plus topic in quotes) against competitors, considering PageRank and recency of those documents; Koray's link campaigns now target mentions and co-occurrences rather than links to change LLM answers. (evidence: practitioner experience)
- [20:12](https://www.youtube.com/watch?v=VLDa_RoczYI&t=1212s) Koray's 'three attributes' prompt test: ask 'best X for attribute1, attribute2, attribute3' across many attribute combinations taken from Google for an entity type, then see which brand wins each combination and publish content backing the brand for missing ones. (evidence: practitioner experience)
- [24:15](https://www.youtube.com/watch?v=VLDa_RoczYI&t=1455s) Search systems weight recent documents when old and new sources disagree, so a brand's claims must be repeated and refreshed regularly or newer content can override them. (evidence: opinion)

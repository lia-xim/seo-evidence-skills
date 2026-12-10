---
id: uHt6iMSaR7U
kind: video
title: "Common Crawl Uses Harmonic Centrality (James Dooley Interviews Stephen Burns)"
channel: "James Dooley"
date: 2026-08-27
date_precision: exact
url: https://www.youtube.com/watch?v=uHt6iMSaR7U
---

# Common Crawl Uses Harmonic Centrality (James Dooley Interviews Stephen Burns)

James Dooley, published 2026-08-27. [Watch on YouTube](https://www.youtube.com/watch?v=uHt6iMSaR7U)

Own summary in our words. No transcript is published.

## Summary

Short interview with Stephen Burns of Common Crawl explaining that Common Crawl's monthly web graph computes harmonic centrality, which measures how few hops a domain sits from the web's well-connected core and drives how deeply and often CCBot crawls it. Both argue more Common Crawl coverage means more presence in LLM training data (parametric memory). Apify upload date is approximate.

## Points

- [0:00](https://www.youtube.com/watch?v=uHt6iMSaR7U&t=0s) Common Crawl publishes a monthly domain- and host-level web graph and uses harmonic centrality from it to decide which sites CCBot crawls more deeply and often. The score rewards proximity to the well-connected core of the web, not raw link count. (evidence: case study)
- [1:08](https://www.youtube.com/watch?v=uHt6iMSaR7U&t=68s) Gaining links from sites in the web's core raises a domain's harmonic centrality and Common Crawl crawl depth, and losing them lowers it. The guest argues this increases presence in LLM training data and thus brand memory in models. (evidence: opinion)
- [2:11](https://www.youtube.com/watch?v=uHt6iMSaR7U&t=131s) Distinguish parametric memory (what a model learned in training, e.g. from Common Crawl) from retrieval at answer time (RAG search). Common Crawl presence affects being remembered, live search affects being recalled for fresh facts. (evidence: opinion)
- [3:13](https://www.youtube.com/watch?v=uHt6iMSaR7U&t=193s) LLM developers download and filter the Common Crawl corpus in undisclosed ways. Google's C4 dataset is publicly documented as built from Common Crawl. (evidence: practitioner experience)

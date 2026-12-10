---
id: rcSWCWYylHk
kind: video
title: "Vector Embeddings in Search - Beginner's Guide"
channel: "iPullRank"
date: 2024-05-21
date_precision: exact
url: https://www.youtube.com/watch?v=rcSWCWYylHk
---

# Vector Embeddings in Search - Beginner's Guide

iPullRank, published 2024-05-21. [Watch on YouTube](https://www.youtube.com/watch?v=rcSWCWYylHk)

Own summary in our words. No transcript is published.

## Summary

Mike King explains the vector space model, TF-IDF/BM25 (sparse) vs word2vec and BERT (dense) embeddings, cosine similarity, and Google's hybrid lexical plus semantic retrieval with merge and rerank, as background to his blog post on using embeddings (e.g. in Screaming Frog) for SEO. Upload date is approximate (apify); content fits mid 2024, around Google I/O.

## Points

- [0:10](https://www.youtube.com/watch?v=rcSWCWYylHk&t=10s) Search engines plot queries and documents as vectors and treat the closest documents as most relevant; relevance is measured by cosine similarity (near 1 related, near 0 unrelated, near -1 opposite). Google uses different embeddings for queries and documents. (evidence: practitioner experience)
- [8:05](https://www.youtube.com/watch?v=rcSWCWYylHk&t=485s) Google retrieves with a hybrid approach: a lexical result set from the inverted index (BM25-like) and a semantic result set from dense embeddings, merged and then reranked. (evidence: official google)
- [4:25](https://www.youtube.com/watch?v=rcSWCWYylHk&t=265s) Subtracting one page's embedding from another reveals the semantic difference, so you can find missing concepts rather than only missing keywords. (evidence: practitioner experience)
- [2:50](https://www.youtube.com/watch?v=rcSWCWYylHk&t=170s) Semantic understanding was layered onto Google's lexical ranking from about 2013 (Hummingbird, linked by the speaker to word2vec by Tomas Mikolov and Jeff Dean) and deepened with BERT, which understands words in context (river bank vs bank deposit). (evidence: practitioner experience)
- [9:45](https://www.youtube.com/watch?v=rcSWCWYylHk&t=585s) Dense retrieval scores down to sentence or passage level, visible in featured snippets with scroll-to-text highlights and in AI Overviews. (evidence: practitioner experience)
- [10:40](https://www.youtube.com/watch?v=rcSWCWYylHk&t=640s) Google also keeps embedding representations of websites and authors, which the speaker connects to how E-E-A-T is assessed. (evidence: speculation)
- [11:10](https://www.youtube.com/watch?v=rcSWCWYylHk&t=670s) Crawlers such as Screaming Frog can now generate embeddings for pages, letting SEOs vectorise their own content and measure relevance. (evidence: practitioner experience)

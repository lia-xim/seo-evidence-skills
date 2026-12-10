---
id: TbJcJPDWCKM
kind: video
title: "Embeddings in der SEO-Praxis: Content-Gaps finden & Wettbewerber clustern (Live mit Olaf Pleines)"
channel: "SISTRIX"
date: 2026-02-25
date_precision: exact
url: https://www.youtube.com/watch?v=TbJcJPDWCKM
---

# Embeddings in der SEO-Praxis: Content-Gaps finden & Wettbewerber clustern (Live mit Olaf Pleines)

SISTRIX, published 2026-02-25. [Watch on YouTube](https://www.youtube.com/watch?v=TbJcJPDWCKM)

Own summary in our words. No transcript is published.

## Summary

Livestream on using vector embeddings for SEO: main-content extraction and paragraph chunking to avoid false similarity, a step-by-step content gap workflow against competitors (embed, UMAP, HDBSCAN, distance thresholds, enrichment with traffic metrics), comparing own pages to AI Overview text, delivering results to editors and management, model choice, and passage-level internal linking. Practitioner method without outcome numbers. Upload date approximate (apify).

## Points

- [5:03](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=303s) Embeddings express meaning as distance between texts and beat TF-IDF style text statistics for similarity, but short strings such as single keywords lack context, so homonyms (bank, rust) produce false clusters. (evidence: practitioner experience)
- [7:04](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=424s) Main cause of false positives in page-level embeddings: boilerplate (header, footer, aside, delivery terms) dominates thinly described pages, and models with small context windows silently embed only the top part of long documents. (evidence: practitioner experience)
- [11:05](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=665s) A homogeneity score per document (how similar its paragraphs are to each other), plus comparing paragraph positions across documents, reveals boilerplate and also documents whose sections do not fit together. (evidence: practitioner experience)
- [15:09](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=909s) Content gap workflow: segment competitors, extract only editorial main content via XPath, split into paragraphs, embed (guest uses OpenAI text-embedding large), store locally, reduce dimensions with UMAP, cluster with HDBSCAN, plot own vs competitor documents, then export competitor documents beyond a chosen distance from all own documents as gaps. (evidence: practitioner experience)
- [22:14](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=1334s) Embedding gaps need prioritization with business data: enrich each gap document with estimated traffic and keyword counts from SEO tools, and drop irrelevant gaps (e.g. a competitor's architect directory). If competitors are weak, add non-competitor corpora such as Wikipedia embeddings. (evidence: practitioner experience)
- [26:17](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=1577s) Embedding-based topic maps can surface related topics and unexpected competitors that keyword-seeded gap analyses miss, because keyword lists narrow the view to one predefined topic. (evidence: opinion)
- [30:22](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=1822s) Treat the AI Overview text as Google's synthesis of the best answer: embed its sections and compare with own page and top-20 competitor pages, then point editors to competitor passages that are close to the AI Overview but missing on the own page. (evidence: practitioner experience)
- [36:27](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=2187s) Deliver to management as a visual content map plus a prioritized table (pages to create or refresh with traffic, potential score). Translate distances into plain work items such as 12 new pages and 30 refreshes, and measure success with classic clicks and shop-entry metrics. (evidence: practitioner experience)
- [41:31](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=2491s) Embedding costs are negligible (a few dollars per project), so pick the large model. Limits are storage and compute. Screaming Frog can fetch embeddings per paragraph via custom JavaScript but bloats crawls; Python or R is cleaner for processing. (evidence: practitioner experience)
- [44:35](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=2675s) Search engines can identify boilerplate by seeing the same block (e.g. delivery terms) repeated across thousands of pages on a domain. (evidence: speculation)
- [48:37](https://www.youtube.com/watch?v=TbJcJPDWCKM&t=2917s) Passage-level embeddings (sliding window over sentences or paragraphs) find internal link sources and targets that whole-document embeddings wash out, e.g. a small leaf-blower paragraph inside a general garden article. (evidence: practitioner experience)

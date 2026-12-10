---
id: XMYrqhdJFxU
kind: video
title: "Website rendering strategies"
channel: "Google Search Central"
date: 2025-01-08
date_precision: exact
url: https://www.youtube.com/watch?v=XMYrqhdJFxU
---

# Website rendering strategies

Google Search Central, published 2025-01-08. [Watch on YouTube](https://www.youtube.com/watch?v=XMYrqhdJFxU)

Own summary in our words. No transcript is published.

## Summary

Search Central Lightning Talk explaining pre-rendering (static site generation), server-side rendering, client-side rendering and hydration from the site owner's perspective, with trade-offs for robustness, security, cost and interactivity. The SEO point: if client-side code fails, search engines may see no content and cannot index it. Upload date is approximate and the talk is not tied to a specific year.

## Points

- [1:03](https://www.youtube.com/watch?v=XMYrqhdJFxU&t=63s) Pre-rendering (static site generators such as Hugo, Jekyll, Gatsby) is simple, robust and secure, but needs a rebuild for every content change and cannot respond to visitor interactions. (evidence: official google)
- [3:03](https://www.youtube.com/watch?v=XMYrqhdJFxU&t=183s) Server-side rendering builds the page per request, supports logins and user-generated content, but needs more security work and server resources; caching and proxies reduce the cost. (evidence: official google)
- [6:05](https://www.youtube.com/watch?v=XMYrqhdJFxU&t=365s) With client-side rendering the content depends on JavaScript running in the visitor's browser; if it fails or transmission breaks, users and search engines may see no content, so it cannot be indexed. Hydration (SSR first, CSR for later interactions) mitigates this at the cost of complexity. (evidence: official google)
- [7:07](https://www.youtube.com/watch?v=XMYrqhdJFxU&t=427s) No rendering strategy is best in general; the choice depends on what the site does, how often content changes, needed interactions and available resources. (evidence: official google)

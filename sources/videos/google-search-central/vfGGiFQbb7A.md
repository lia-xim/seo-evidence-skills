---
id: vfGGiFQbb7A
kind: video
title: "301, 302, 307, 308: Which redirect is the chosen one?"
channel: "Google Search Central"
date: 2026-11-04
date_precision: exact
url: https://www.youtube.com/watch?v=vfGGiFQbb7A
---

# 301, 302, 307, 308: Which redirect is the chosen one?

Google Search Central, published 2026-11-04. [Watch on YouTube](https://www.youtube.com/watch?v=vfGGiFQbb7A)

Own summary in our words. No transcript is published.

## Summary

Short Search Central episode on redirect types. Crawlers follow any redirect and all of them work for clustering, but only permanent redirects (301, 308) push canonicalization toward the new URL. 307 and 308 differ from 302 and 301 only in keeping POST data. Server-side redirects are preferred over JavaScript or meta refresh. Upload date approximate.

## Points

- [0:09](https://www.youtube.com/watch?v=vfGGiFQbb7A&t=9s) Whatever redirect is used, one of the URLs stays in Search. Getting the type wrong only changes which URL is shown, not whether the content is indexed. (evidence: official google)
- [1:13](https://www.youtube.com/watch?v=vfGGiFQbb7A&t=73s) Googlebot follows 301 and 302 alike and both work for clustering duplicates. For canonicalization, a 301 passes signals to the new URL, while with a 302 Google assumes a return and tends to keep the old URL in results. (evidence: official google)
- [4:19](https://www.youtube.com/watch?v=vfGGiFQbb7A&t=259s) 308 is the permanent and 307 the temporary counterpart of 301 and 302. They keep POST data across the redirect, and Search treats them the same as 301 and 302. (evidence: official google)
- [6:23](https://www.youtube.com/watch?v=vfGGiFQbb7A&t=383s) Server-side HTTP redirects are preferred. JavaScript and meta refresh redirects are slow, hurt user experience and may be missed by search engines. (evidence: official google)

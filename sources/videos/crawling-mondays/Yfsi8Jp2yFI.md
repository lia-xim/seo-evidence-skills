---
id: Yfsi8Jp2yFI
kind: video
title: "SEO Auditing Large Websites"
channel: "Crawling Mondays"
date: 2023-04-20
date_precision: exact
url: https://www.youtube.com/watch?v=Yfsi8Jp2yFI
---

# SEO Auditing Large Websites

Crawling Mondays, published 2023-04-20. [Watch on YouTube](https://www.youtube.com/watch?v=Yfsi8Jp2yFI)

Own summary in our words. No transcript is published.

## Summary

Panel on how auditing large sites differs from small ones: complexity (templates, CMSs, facets) matters more than URL count, the real URL inventory is often far larger than the company thinks, crawling everything is unnecessary if you segment by patterns, multiple data sources and log files reveal hidden URLs and crawl waste, and the deliverable must be a short prioritized list with acceptance criteria aligned to the organization's teams. Upload date approximate (apify, about 2023).

## Points

- [2:01](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=121s) On large sites you do not need to crawl every URL; segment by page templates and URL patterns and crawl samples per pattern, because issues repeat per template. (evidence: practitioner experience)
- [3:01](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=181s) Large organizations often do not know their real URL count (Patrick cites a company saying 70,000 pages with about 370 million found); site: queries are useless at that scale, while GSC and third-party indexes reveal unknown indexed URLs. (evidence: practitioner experience)
- [5:02](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=302s) Site size alone does not define a big site; complexity does: many templates, CMSs, facets and parameters multiply URLs (e.g. ten parameters with five values each across millions of products), which is where crawl budget becomes a real concern. (evidence: practitioner experience)
- [9:06](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=546s) Large, older sites almost always have redirect debt from migrations, mergers and pruned content: missing redirects or broad redirects that send everything to the homepage. (evidence: practitioner experience)
- [10:07](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=607s) Log files are ideal but need not be a big project: CDNs often keep them, and a filtered Googlebot report by folder, top 404s and most-requested URLs is enough to find crawl waste such as tracking URLs hit billions of times. (evidence: practitioner experience)
- [12:07](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=727s) Combine an enterprise or cloud crawler for scale, a real-time change monitor for regressions, and a desktop crawler for quick post-release checks and deep detail on samples. (evidence: practitioner experience)
- [15:08](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=908s) Checklist audits fail in enterprises; deliver the top 5 to 10 issues by traffic or business value, with how to fix them and acceptance criteria, and skip items the company will not change (legacy systems, URL structures). (evidence: practitioner experience)
- [19:09](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=1149s) Issues that cannot be reproduced on large sites often come from specific servers, clusters or CDN nodes with inconsistent code replication; check which server served the faulty response. (evidence: practitioner experience)
- [18:09](https://www.youtube.com/watch?v=Yfsi8Jp2yFI&t=1089s) In-house teams usually already know the issues; an outside audit mainly helps sell them internally, and recurring issues need root-cause fixes or automated pre-release checks. (evidence: practitioner experience)

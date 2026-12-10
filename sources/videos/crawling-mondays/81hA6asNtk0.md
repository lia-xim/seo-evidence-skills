---
id: 81hA6asNtk0
kind: video
title: "JavaScript SEO in 2024 - A Survey and Crawl Report from Sitebulb"
channel: "Crawling Mondays"
date: 2024-08-05
date_precision: exact
url: https://www.youtube.com/watch?v=81hA6asNtk0
---

# JavaScript SEO in 2024 - A Survey and Crawl Report from Sitebulb

Crawling Mondays, published 2024-08-05. [Watch on YouTube](https://www.youtube.com/watch?v=81hA6asNtk0)

Own summary in our words. No transcript is published.

## Summary

Discussion of Sitebulb's 2024 JavaScript SEO report: SEOs rate JS understanding as important but many do not feel able to investigate or explain JS issues, many audits skip rendering, and aggregated crawl data shows critical response-versus-render differences such as noindex and H1 changes. Upload date approximate (apify); content dates to mid 2024.

## Points

- [1:00](https://www.youtube.com/watch?v=81hA6asNtk0&t=60s) In Sitebulb's survey, most SEOs called understanding what Google sees critical, yet only a minority said they understand well how Google crawls, renders and indexes JavaScript. (evidence: large study)
- [5:05](https://www.youtube.com/watch?v=81hA6asNtk0&t=305s) About 15% of respondents could not determine a site's JavaScript dependence and over 30% were not comfortable investigating or explaining JS issues to stakeholders. (evidence: large study)
- [8:08](https://www.youtube.com/watch?v=81hA6asNtk0&t=488s) About 31% of respondents always work on JS-dependent sites and 57% sometimes, yet only about 36% always use tools to assess JS impact. (evidence: large study)
- [10:09](https://www.youtube.com/watch?v=81hA6asNtk0&t=609s) JavaScript dependence differs by template and tech stack (home page vs product or category pages), so a sample of every page type must be crawled with rendering before a full rendered crawl. (evidence: practitioner experience)
- [12:10](https://www.youtube.com/watch?v=81hA6asNtk0&t=730s) Sitebulb usage data: in January 2020 about 65% of audits used the non-JS crawler; after Chrome rendering became the default in mid 2021 and adoption grew from 2023, about 60% of audits now render JavaScript. (evidence: large study)
- [16:12](https://www.youtube.com/watch?v=81hA6asNtk0&t=972s) A noindex present in the raw HTML response but removed by JavaScript is critical: Google may not render the page, so the page stays out of the index even though the rendered version is indexable. This hint fired at least once on 4.6% of Sitebulb audits. (evidence: official google)
- [17:12](https://www.youtube.com/watch?v=81hA6asNtk0&t=1032s) H1s modified by JavaScript between response and render appeared surprisingly often in Sitebulb's aggregated hint data, alongside the expected JS-inserted content and links. (evidence: large study)

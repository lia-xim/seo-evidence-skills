---
id: YBpYB9c-uGQ
kind: video
title: "Intro to Search Console bulk data export - Google Search Console Training"
channel: "Google Search Central"
date: 2023-05-18
date_precision: exact
url: https://www.youtube.com/watch?v=YBpYB9c-uGQ
---

# Intro to Search Console bulk data export - Google Search Console Training

Google Search Central, published 2023-05-18. [Watch on YouTube](https://www.youtube.com/watch?v=YBpYB9c-uGQ)

Own summary in our words. No transcript is published.

## Summary

Official Search Console training (2023) comparing the four ways to export performance data (UI, Looker Studio, API, BigQuery bulk export) and walking through bulk export setup, costs, error handling and data retention. Bulk export is the only route without row limits apart from always-filtered anonymized queries.

## Points

- [0:00](https://www.youtube.com/watch?v=YBpYB9c-uGQ&t=0s) Search Console export limits by route: UI export up to 1,000 rows, Looker Studio connector and API up to 50,000 rows, BigQuery bulk export without row limits except anonymized queries, which are always filtered. (evidence: official google)
- [1:01](https://www.youtube.com/watch?v=YBpYB9c-uGQ&t=61s) Bulk export is a scheduled daily export of all data Search Console uses for performance reports, aimed at sites with tens of thousands of pages or tens of thousands of daily queries. It may incur BigQuery costs, though BigQuery has a free tier. (evidence: official google)
- [3:03](https://www.youtube.com/watch?v=YBpYB9c-uGQ&t=183s) Setup needs the BigQuery API enabled and BigQuery Job User plus Data Editor roles granted to the Search Console service account. Only a property owner can start it, the dataset location cannot be changed later, and the first export can take up to 48 hours. All owners get an email. (evidence: official google)
- [4:05](https://www.youtube.com/watch?v=YBpYB9c-uGQ&t=245s) Exported data accumulates indefinitely unless a table expiration is set. On errors such as missing permissions or exceeded quota, owners are notified and Google retries daily for a few days before stopping. An export log table allows monitoring. (evidence: official google)

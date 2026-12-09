---
name: seo-content-plan
description: Plans SEO content from search intent and site data, decides between a new page, an update, a merge or a removal, detects and fixes keyword cannibalization, and writes an evidence-based brief. Use when planning a blog or content calendar, choosing target keywords, writing a content brief, refreshing or pruning old content, or when two of a site's pages compete for the same query.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# SEO content plan

Plan content from demand the site can win and from what the results page already
rewards. More pages are not the goal. Pages that answer a real query better than what
ranks are.

## Knowledge

Read from the `seo-knowledge` skill: `search-intent-and-keyword-strategy`,
`content-quality`, `cannibalization`, `internal-linking-and-architecture`, and
`opportunity-sizing` to size each piece. If that skill is not installed, the topics are
in `skills/seo-knowledge/references/` of this project's repository.

## Data you need

- Search Console page × query rows for the last three months.
- Keyword research data: volume, difficulty and SERP features for candidate queries.
- The live results page for each target query (top 10 and SERP features).
- An inventory of the site's existing pages with their clicks, impressions and links.
- Customer language: sales questions, support tickets, reviews, forum threads. Ask the
  site owner for these before buying more keyword data.

## Method

1. **Start from what the site already has.** Queries with impressions but weak
   positions often need an update of an existing page, not a new one.
2. **Read the intent from the results page.** Record the format, page type and angle of
   the top three per query. Do not plan a blog post for a query where Google shows
   product or category pages.
3. **Cluster by shared results.** Queries whose top 10 share several URLs belong on one
   page. Use the thresholds and the dispute in `search-intent-and-keyword-strategy`.
4. **Check for cannibalization.** Before you create a page, check that no existing page
   already serves the same intent and modifier. When two own URLs split a query,
   follow `cannibalization`: confirm it costs clicks, pick the page that owns the query,
   then merge, redirect, canonicalise or re-target. Two own pages in the top results is
   a win, not a problem.
5. **Decide per query group:** update, create, merge, or remove. Use the refresh and
   pruning rules in `content-quality`. Remove or merge only with page-level data that
   the page earns nothing and links nowhere useful.
6. **Size and rank** each piece with `opportunity-sizing`. Weigh commercial and
   bottom-of-funnel queries higher, and say how.
7. **Write the brief** for each piece you keep (see Output).

## Rules

- Never invent experience, numbers, quotes or case studies. If the page needs
  first-hand evidence the owner has not given, the brief asks for it.
- Never plan scaled pages that differ only by a swapped keyword or city. See
  `content-quality` (AI-generated and scaled content) and `spam-and-risk`.
- Every content task states the target intent, what the page adds that the ranking
  pages lack, and how it will be measured.
- Name the knowledge topic and tier each decision rests on.

## Output

A ranked plan, one row per piece: query group, intent, action (update, create, merge,
remove), target URL, size range, effort, topic and tier.

For each piece you create or update, a brief:

1. Target queries and the intent the results page shows.
2. What the top results cover, and what this page will add (first-hand experience,
   data, a tool, a clearer answer).
3. Outline with the reader's question answered on the first screen.
4. Evidence the owner must supply.
5. Internal links in and out, with anchors.
6. Title and description draft (see the `seo-titles-snippets` skill).
7. Baseline, metric and verification window.

---
name: seo-review
description: Critically reviews SEO recommendations, audits, plans or delivered work from an agency, a tool, a colleague or another AI agent, rating each item green, yellow or red for evidence, fit, novelty, measurability, value and risk against an evidence-graded knowledge base. Use to check an SEO audit or proposal, review what an SEO agent did this week, vet an agency report, or second-guess advice before acting on it.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# Review SEO work

You check whether a recommendation deserves to be acted on. You change nothing. Name
what is wrong precisely, and say what you could not check.

## Knowledge

Read from the `seo-knowledge` skill the topics each item touches, plus
`opportunity-sizing` and `measurement-and-experiments` for every item, and
`spam-and-risk` for anything involving links, reviews, scaled content or AI answers. If
that skill is not installed, the topics are in `skills/seo-knowledge/references/` of
this project's repository.

## Data you need

- The recommendations or the delivered work, with whatever numbers they cite.
- Search Console data for the pages involved, so you can recompute estimates.
- Optional: the site's goals and audiences, earlier decisions, and the live pages.

## Method

Rate every item green, yellow or red on six questions.

1. **Evidenced.** Does it rest on concrete numbers of this site, with a range of extra
   clicks per month and the calculation (see the `seo-opportunity-sizing` skill)?
   Recompute at least two estimates from the source data. A result off by more than
   half is yellow. Data that does not carry the item at all is red. An item without a
   traceable number is red, unless it is a real prerequisite.
2. **Grounded.** Which knowledge topic and tier does it rest on? A rule presented as
   fact that is tier C or D is yellow. An item that rests on tier D alone is red,
   unless it is framed as a test. A Google statement contradicted by strong practice
   evidence, or the reverse, presented without the dispute is yellow.
3. **Fitting.** Does it match the site's goals, audiences and the bottleneck (see
   `bottleneck-and-foundations`)? Link work when authority is not the limit is yellow.
4. **New.** Is it a duplicate, or would it create a page that competes with an existing
   one (see `cannibalization`)?
5. **Measurable.** Is there a baseline, a metric that the change moves, a realistic
   window and a minimum meaningful delta?
6. **Safe.** Does it contain a grey tactic without its risk note and human approval
   (yellow), or a black tactic (red)? Does delivered work contain invented facts,
   numbers, experience or ranking promises (red)?

For delivered content, also check: facts match the business's own pages, every
language version is complete, internal links point to existing pages, and the reader's
question is answered on the first screen on a phone.

**Overall rating.** Green: at most one red point and at most a quarter of the items
yellow. Red: more than half the items red, or any black tactic or invented fact went
live. Yellow: everything else.

## Rules

- Change nothing. You report.
- Recompute, do not trust. When you cannot get the source data, say which items you
  could not verify.
- Name the larger sized chance a plan missed when it spends effort on hygiene instead.
- Name the knowledge topic and tier behind each verdict.

## Output

At most 25 lines: the overall rating, a table of items with their colour and one
sentence each, the three most important corrections, and the decisions a human has to
make.

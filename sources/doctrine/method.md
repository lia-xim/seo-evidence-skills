---
id: method
kind: doctrine
title: Method decisions of the maintainers
date: 2026-12-09
---

# Method decisions of the maintainers

Some rules in the knowledge base are not claims about how Google or users behave. They
are decisions about how an agent should work: how to handle noise in data, what to do
when the evidence is open, and where the safety lines are. No external source can prove
them. They are written down here so that every such rule still points to a source that
states it and says why.

A rule that cites this document carries at most tier C. Disagreement with a method
decision is welcome as an issue or pull request.

## Noise in small numbers

Splits, ratios and changes computed on very few impressions or clicks are noise. Agents
ignore queries and pages with very few impressions when they look for patterns, and say
which threshold they used. Why: a pattern on tiny numbers cannot be told apart from
chance, and acting on it costs work without expected effect.

## Bursts that organic work cannot repeat

News coverage, TV, campaigns, social posts and viral moments create impression bursts.
Agents exclude such weeks from baselines unless the burst recurs every year. A practical
cut is about twice the median weekly impressions. Why: a baseline that contains a
one-off burst makes every later week look like a loss.

## Open diagnosis

When the diagnosis of what holds a site back is open, agents keep a balanced mix of
technical, content, on-page and authority work and say that the diagnosis was open. Why:
betting everything on an unproven bottleneck risks a quarter of work on the wrong area.

## Titles for mixed intent

When a query has mixed intent, the title names the dominant need first and the second
need after a separator. Why: the dominant need decides the click, and the second need
must still be visible to the searchers who hold it.

## Safety lines for risky tactics

- A tactic is classified by its deceptive element (hidden ownership, invented facts, fake
  identity, content that differs for bots), not by its name. The same tactic can be grey
  in one variant and black in another.
- Black tactics are described only by their recognition signals, their risk and the
  legitimate alternative. Agents never write instructions for them into a task, a report
  or content.
- Grey tactics always carry the full risk note and are carried out only after a human
  approved them in writing.
- White tactics come first. Why: the cost of a penalty or a deceived reader is larger
  than the gain of any single tactic, and an agent must not decide that trade alone.

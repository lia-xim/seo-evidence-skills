---
name: seo-ai-search
description: Plans and measures visibility in AI search (Google AI Overviews and AI Mode, ChatGPT, Perplexity, Claude, Gemini, Copilot) with evidence-graded rules, separating what Google states from practitioner claims and speculation, and diagnoses why a brand is not cited. Use for GEO, AEO, LLM SEO, AI Overview optimisation, AI citations, llms.txt questions, AI crawler controls, or tracking brand mentions in AI answers.
license: CC-BY-4.0
metadata:
  version: "1.0.0"
---

# AI search and citations

This field changes fast and much of what is sold as GEO is tier D. Start from what is
known, test the rest, and keep the classic SEO work that AI answers depend on.

## Knowledge

Read from the `seo-knowledge` skill: `ai-search-and-geo` first, then
`structured-data-and-entities`, `measurement-and-experiments` and, for local
businesses, `local-and-international` (AI local results). Check `last_reviewed`: AI
search rules older than 60 days may be outdated. If that skill is not installed, the
topics are in `skills/seo-knowledge/references/` of this project's repository.

## Data you need

- A prompt set per topic: the questions buyers ask assistants, in their language.
- Repeated AI answer runs per prompt and engine (any AI visibility tracker), with cited
  sources and brand mentions.
- Rank tracking for the sub-queries the engines search for (fan-out queries).
- Analytics referrals from assistants (for example chatgpt.com, perplexity.ai) and
  their conversions.
- Bing Webmaster Tools AI performance data, where available.

## Method

1. **Measure before planning.** Run each prompt several times per engine. Answers vary
   between runs. A presence rate from fewer than about 20 runs per prompt cluster rarely
   gives a readable result.
2. **Diagnose a missing citation in two steps.** Rank gap: does the site, or a page that
   names it, rank for the sub-queries? Corroboration gap: do the cited pages name the
   brand? Fix the gap you found, not both by default.
3. **Fix rank gaps with classic SEO work:** intent-complete, original pages that rank
   for the topic and its sub-questions. Do not create separate "AI versions" of pages.
4. **Fix corroboration gaps off-site:** reviews, directories, independent lists,
   press and partner pages that describe the brand consistently. Check that a
   third-party page has real organic traffic before you invest in it.
5. **Size by the AI referral share and conversions** in the site's own analytics, not
   by published averages, which do not transfer to a niche.
6. **Treat crawler and snippet controls as business decisions.** Blocking AI crawlers
   or limiting snippets has a visibility cost. Read `ai-search-and-geo` (Controls and
   crawlers) and let a human decide.

## Rules

- Never recommend hidden text for AI crawlers, fake reviews, fake lists or other
  manipulation. These are black tactics, listed in `spam-and-risk` for recognition
  only.
- Self-promotional "best X" lists on the site's own domain are a grey tactic with
  documented losses. Follow the limits and risk note in `ai-search-and-geo`.
- Never cite a tier D tactic as a reason for a task. It can suggest a test.
- Report visibility per engine. A trend needs repeated runs over several weeks.
- Name the knowledge topic and tier each decision rests on.

## Output

1. Current presence per engine and prompt cluster, with the number of runs.
2. Gap per prompt cluster: rank gap, corroboration gap, or both.
3. Tasks ranked by AI referral value and effort, each with topic and tier.
4. Disputed claims relevant here, with both positions and a proposed test.
5. Measurement plan with run counts and window.

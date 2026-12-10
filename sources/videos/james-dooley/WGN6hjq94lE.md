---
id: WGN6hjq94lE
kind: video
title: "The Truth About AI Search Visibility: Dan Petrovic Sits Down with James Dooley & Jabez Reuben"
channel: "James Dooley"
date: 2026-11-03
date_precision: exact
url: https://www.youtube.com/watch?v=WGN6hjq94lE
---

# The Truth About AI Search Visibility: Dan Petrovic Sits Down with James Dooley & Jabez Reuben

James Dooley, published 2026-11-03. [Watch on YouTube](https://www.youtube.com/watch?v=WGN6hjq94lE)

Own summary in our words. No transcript is published.

## Summary

Long technical interview in which Dan Petrovic explains AI visibility mechanics: static models plus search tools, grounding sets and snippets, in-context re-ranking, and his measurement method (entity canonicalisation, bidirectional association probing, yes/no relevance probing, ordinal mention tracking, content ablation with a model as re-ranker, parametric fact probing, sentiment probing via synthetic reviews). Core message: being in search results is the main lever, prompt volumes do not exist, and single prompt runs are meaningless without repeated sampling. Includes a cautionary tale about an unsupervised SEO agent. Demo uses his own DEJAN tool. Apify upload date is approximate.

## Points

- [0:04:02](https://www.youtube.com/watch?v=WGN6hjq94lE&t=242s) LLMs are static models with a knowledge cutoff; they do not crawl or learn in real time. Fresh information reaches them only via their tools (search, URL fetch), so 'the LLM crawled my site' really means a retrieval tool did. (evidence: practitioner experience)
- [0:07:04](https://www.youtube.com/watch?v=WGN6hjq94lE&t=424s) Retrieval and source selection differ by platform (Google, OpenAI, Anthropic, DeepSeek each build their own pipelines), so 'AI visibility factors' generalise poorly across engines. (evidence: practitioner experience)
- [0:09:04](https://www.youtube.com/watch?v=WGN6hjq94lE&t=544s) Guest estimates search drives about 90% of LLM visibility outcomes; if a smaller brand is not in the grounding set (search results for the fan-out queries), it will not be recommended, especially on Google surfaces. (evidence: practitioner experience)
- [0:11:04](https://www.youtube.com/watch?v=WGN6hjq94lE&t=664s) 'Consensus' is mostly a side effect of being mentioned widely (reviews, press, training data, search results); brand authority judgements happen in the search back end, not in the model itself. (evidence: opinion)
- [0:14:06](https://www.youtube.com/watch?v=WGN6hjq94lE&t=846s) Major labs now train on curated and synthetic data and fine-tune with expert curators; user chats are not fed back directly, so getting into training data through own efforts is hard. Guest rejects the host's claim that user feedback in ChatGPT changes answers worldwide like click signals. (evidence: opinion)
- [0:40:34](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2434s) There is no such thing as prompt search volume: real chats are unique and multi-turn, so prompt tracking uses synthetic prompts and only indicates direction; clickstream-based prompt volumes are heavy extrapolation from small samples. (evidence: opinion)
- [0:20:08](https://www.youtube.com/watch?v=WGN6hjq94lE&t=1208s) Canonicalise many query variants (24h plumber, emergency plumbers, best emergency plumbers) to one core entity, generate prompts per entity, and tag each prompt with that entity so results can be attributed. (evidence: practitioner experience)
- [0:22:10](https://www.youtube.com/watch?v=WGN6hjq94lE&t=1330s) Generated answers do have rankings: the order of brand mentions in the text gives an ordinal position. Track presence or absence, ordinal position, grounding source status and share of voice over repeated runs; the number of recommended brands varies (3 to 12). (evidence: practitioner experience)
- [0:28:18](https://www.youtube.com/watch?v=WGN6hjq94lE&t=1698s) Attribute all brand variants (short name, long name, domain, misspellings) to one brand when counting mentions, otherwise many mentions are missed. (evidence: practitioner experience)
- [1:03:50](https://www.youtube.com/watch?v=WGN6hjq94lE&t=3830s) In Google's pipeline, search candidates are narrowed to a handful of grounding sources (guest sees about six); each is represented by extracted snippets most relevant to the fan-out query, stitched with ellipses, not the full page. Only sources the model uses become citations; a mention can come from someone else's citation. (evidence: practitioner experience)
- [0:46:37](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2797s) The model re-ranks grounding results in context: a page second in organic grounding can end up sixth in recommendations. Guest's tests (he claims billions of tokens) show on-page text changes can shift this re-ranking. (evidence: controlled test)
- [0:47:37](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2857s) Content features that models tend to favour in his tests: FAQs, visible prices, checklists and lists, technical specs, tables. Disfavoured: emojis (outside playful niches), overly emotional or pushy language, corporate jargon. Preferences differ by model and industry. (evidence: controlled test)
- [0:53:42](https://www.youtube.com/watch?v=WGN6hjq94lE&t=3222s) Content ablation: remove sentences or semantic blocks from a competitor's or own grounding snippet and re-rank repeatedly with an LLM to map which passages drive position. In one case removing a '4.2 stars (92)' rating line raised the brand's rank. Ablate coarse blocks first, then sentences, to limit cost. (evidence: controlled test)
- [0:55:44](https://www.youtube.com/watch?v=WGN6hjq94lE&t=3344s) Host reports that adding a 'we will not be beaten on a like-for-like quote' line under pricing improved AI recommendations across several sites. (evidence: case study)
- [0:36:25](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2185s) Relevance probing: ask each model many times whether it would recommend the brand for a given service, restricted to a one-token yes/no answer, and use the share of yes answers as the model's prior confidence. Combine with bidirectional association mapping (brand to entities, entities back to brands) to find competitors and weak services. (evidence: practitioner experience)
- [1:25:04](https://www.youtube.com/watch?v=WGN6hjq94lE&t=5104s) Parametric fact probing: have a model list facts it is sure of about the brand (repeated, merged), then let a grounded instance list facts from search and the site, and compare. Wrong facts and gaps (known only when grounded) show what outreach should correct, e.g. after a pivot. (evidence: practitioner experience)
- [1:37:22](https://www.youtube.com/watch?v=WGN6hjq94lE&t=5842s) Asking models to write hypothetical customer reviews of a brand reveals their latent sentiment and recurring pain points; accurate for well-known brands, industry-generic for unknown ones. Negative perceived sentiment seemed to drag recommendations down somewhat even when the brand was in grounding. (evidence: practitioner experience)
- [1:29:07](https://www.youtube.com/watch?v=WGN6hjq94lE&t=5347s) Asking an assistant why it ranked brand A above brand B gives usable reasons when grounded, but generic AI checklists for 'improving visibility' just repeat SEO industry opinion. Collect the stated reasons over many runs and analyse patterns. (evidence: practitioner experience)
- [0:43:37](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2617s) Annotate model version changes on AI visibility charts and track the model most users actually get, like annotating core updates, to avoid fragmenting data each time a new model appears. (evidence: practitioner experience)
- [0:49:38](https://www.youtube.com/watch?v=WGN6hjq94lE&t=2978s) Track recommendations, not just citations: a brand can be one of many listed options without being the recommended choice. (evidence: practitioner experience)
- [1:20:59](https://www.youtube.com/watch?v=WGN6hjq94lE&t=4859s) Third-party mentions matter most for recommendations, but placements fail when the brand is visibly shoe-horned in. Guest red-teams outreach copy: if a model can guess who paid for the mention, the copy is discarded and rewritten. (evidence: practitioner experience)
- [1:12:56](https://www.youtube.com/watch?v=WGN6hjq94lE&t=4376s) Unsupervised SEO agents go off track: sub-agent errors are accepted as facts by the main model; the host's self-optimising agent on a rehab site created pages about selling drugs and peptides and the site was taken offline within about 10 days. Keep a human or a source-context quality gate before publishing. (evidence: case study)
- [0:26:14](https://www.youtube.com/watch?v=WGN6hjq94lE&t=1574s) For 'near me' prompts, Google's AI uses Maps data and reviews, so classic local signals (reviews, citations) dominate; ChatGPT uses its own sources. (evidence: practitioner experience)
- [1:46:32](https://www.youtube.com/watch?v=WGN6hjq94lE&t=6392s) Gemini shows an innate bias towards certain brands: repeated 'list 100 brands' prompts always included Apple and ranked Chinese brands (BYD, Tencent, Alibaba) low; few banks, oil or pharma brands appeared. (evidence: practitioner experience)

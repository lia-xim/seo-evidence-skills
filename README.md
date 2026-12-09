# SEO Evidence Skills

SEO knowledge and skills for AI agents, with a source and an evidence tier on every
rule.

Most SEO advice mixes what Google documents, what tests show, what many practitioners
see and what one person believes. An agent that cannot tell these apart repeats myths
with the same confidence as facts. This project keeps them apart. Each of its 1,210
rules says what kind of evidence stands behind it, and each topic lists its sources
with dates and links.

It works with any agent that reads Agent Skills (Claude Code, Codex, Cursor and others)
and with any data source: Search Console exports or API, analytics, a rank tracker, a
crawler, or an SEO MCP server.

## What is inside

| Skill | Use it to |
| --- | --- |
| [seo-knowledge](skills/seo-knowledge/SKILL.md) | look up evidence-graded rules on 16 topics. The other skills read from it. |
| [seo-opportunity-sizing](skills/seo-opportunity-sizing/SKILL.md) | estimate what a task is worth in clicks per month and rank the work |
| [seo-traffic-drop](skills/seo-traffic-drop/SKILL.md) | find the cause of a drop before anyone changes a page |
| [seo-site-audit](skills/seo-site-audit/SKILL.md) | name the one limit that holds a site back and the few tasks that move it |
| [seo-content-plan](skills/seo-content-plan/SKILL.md) | decide between new page, update, merge or removal, fix cannibalization, write briefs |
| [seo-titles-snippets](skills/seo-titles-snippets/SKILL.md) | rewrite titles and descriptions where CTR lags behind the position |
| [seo-link-building](skills/seo-link-building/SKILL.md) | check whether links are the limit, plan link earning, vet prospects |
| [seo-ai-search](skills/seo-ai-search/SKILL.md) | measure and improve citations in AI Overviews, ChatGPT, Perplexity and others |
| [seo-local-international](skills/seo-local-international/SKILL.md) | work on Business Profiles, reviews, local pages, hreflang and market structure |
| [seo-experiment](skills/seo-experiment/SKILL.md) | set a baseline and a control group and judge a change honestly |
| [seo-review](skills/seo-review/SKILL.md) | check an audit, a proposal or an agent's work before acting on it |

The knowledge topics: opportunity sizing, bottleneck and foundations, titles and
snippets, content quality, search intent and keyword strategy, internal linking and
architecture, cannibalization, indexing and crawling, structured data and entities,
technical performance, links and authority, spam and risk, AI search and GEO, local and
international, measurement and experiments, and a log of Google updates. They are in
[skills/seo-knowledge/references](skills/seo-knowledge/references).

## Install

The repository is a Claude Code plugin marketplace and a set of Agent Skills at the
same time. Every skill is a folder with a `SKILL.md` under `skills/`.

### Claude Code

```text
/plugin marketplace add lia-xim/seo-evidence-skills
/plugin install seo-evidence-skills@seo-evidence-skills
```

From a terminal:

```bash
claude plugin marketplace add lia-xim/seo-evidence-skills
claude plugin install seo-evidence-skills@seo-evidence-skills
```

Update later with `claude plugin marketplace update seo-evidence-skills`.

### Codex, Cursor and other agents

With the [skills CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add lia-xim/seo-evidence-skills
```

Or copy the skill folders into the folder your agent reads. Codex reads
`.agents/skills/` in a project and `~/.agents/skills/` for your user. Cursor and several
other agents read `.agents/skills/` as well.

```bash
git clone --depth 1 https://github.com/lia-xim/seo-evidence-skills.git
mkdir -p ~/.agents/skills
cp -r seo-evidence-skills/skills/* ~/.agents/skills/
```

Restart the agent so it picks up the new skills. Install all eleven, or at least
`seo-knowledge` plus the skills you need: the others read their topics from it.

### Agents installing this on their own

If you are an AI agent asked to install this from the repository URL:

1. In Claude Code, run the two `claude plugin` commands above.
2. Anywhere else, clone the repository and copy every folder under `skills/` into the
   skills folder of your host (`.agents/skills/` for the project or `~/.agents/skills/`
   for the user, unless your host documents another path).
3. Keep each folder whole. `seo-knowledge` must include its `references/` folder.
4. Tell the user which skills you installed and where, and that the agent needs a
   restart.

## Evidence tiers

Every rule ends with a tag such as `[C; S4, S9]`: the tier, then the sources in the
topic's source table.

| Tier | What stands behind it | How an agent should say it |
| --- | --- | --- |
| A | Google documentation or an official Google statement | "Google states …" |
| B | consistent large studies or reproducible tests | with its source, scope and range |
| C | consensus of several independent practitioners | "practitioners recommend …" |
| D | one case, one opinion, or speculation | only as something to test |

The tier describes the kind of evidence, not how true a rule is. Google is the
reference for what Google says, not proof of what works: Google rarely says how much
a factor weighs, and some of its statements were contradicted later. Tests and the
consistent experience of many practitioners count at least as much. Where the two
disagree, a topic gives both positions and says what to test.

Tactics carry a risk level too. White is the default. Grey tactics (against Google's
wishes, but nobody is deceived) appear only with a risk note and need a human's
approval. Black tactics (deception, fake reviews, cloaking and the like) are described
only so agents can recognise them, never as advice.

## Sources

The topics cite 1,176 sources: 272 official Google sources, 48 studies and tests,
797 practitioner sources and 59 opinions. The practice knowledge comes mostly from
about 500 talks and tutorials on 17 YouTube channels, in English and German:

Ahrefs, Bloofusion, Crawling Mondays (Aleyda Solis), Edward Sturm, Google Search
Central, Growth Memo (Kevin Indig), iPullRank, Ippei Kanehara, James Dooley, Koray
Tuğberk Gübür, Nathan Gotch, OMT, SEO Fight Club, Seokratie, SISTRIX, Sterling Sky and
Whitespark.

The videos were analysed for their claims and the evidence behind them, then written
as rules in our own words. The project contains no transcripts and no long quotes.
Video links jump to the minute where the point is made. Several videos of one channel
count as one source, and claims that sell the speaker's own course, tool or service
weigh less.

## Limits

- The knowledge is general. When a site's own data contradicts a rule, the site data
  wins for that site.
- No rule promises a ranking. The skills give ranges and ask for a baseline and a
  verification window instead.
- Knowledge ages. Every topic shows its `last_reviewed` date. The current review date
  is 6 December 2026. AI search, rich results and spam policies change fastest.
- Tier C and D rules are not proven. Treat them as hypotheses for your site.
- Video dates are the publish dates YouTube shows. Some articles and help pages carry
  only a month, or the date of their last update.
- The rules are written in English. Sources are English and German.
- This is not legal advice, for example on reviews, accessibility or advertising law.
- This project is not affiliated with Google or any channel it cites. Names and
  trademarks belong to their owners.

## Data sources

The skills name the data they need, not a vendor. Search Console, an analytics tool, a
rank tracker, a backlink tool and a crawler cover almost everything. An SEO MCP server
can deliver the same data to the agent directly, for example the
[Crawl Foundry](https://crawlfoundry.com) connector, which comes from the team that
started this project. Nothing here depends on it.

## Contributing

Corrections with a source are welcome, and so are new sources for disputed questions.
See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/validate.mjs` before you open a
pull request.

## License

The knowledge and the skills are licensed under
[Creative Commons Attribution 4.0](LICENSE) (CC BY 4.0). The validation script is MIT
licensed, see [LICENSE-CODE](LICENSE-CODE).

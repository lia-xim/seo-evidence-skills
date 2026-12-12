# SEO Evidence Skills

SEO knowledge and skills for AI agents, with a source and an evidence tier on every
rule.

Most SEO advice mixes what Google documents, what tests show, what many practitioners
see and what one person believes. An agent that cannot tell these apart repeats myths
with the same confidence as facts. This project keeps them apart. Every rule has a
stable ID, says what kind of evidence stands behind it and cites dated sources. Every
task skill is derived from those rules and lists the IDs it applies, so each step of a
skill can be traced back to its evidence.

It works with any agent that reads Agent Skills (Claude Code, Codex, Cursor and others)
and with any data source: Search Console exports or API, analytics, a rank tracker, a
crawler, or an SEO MCP server.

## How it is built

```text
knowledge/          18 topics plus the update policy. One rule per bullet:
                    `CAN-014` <rule> [C; S13, S15]. Sources table at the end.
skills/             Task skills derived from the rules, plus seo-knowledge,
                    which carries a generated copy of knowledge/ for installed agents.
plugins/crawl-foundry/  Optional second plugin: a standing SEO agent that applies
                    the skills with Crawl Foundry data.
sources/            Our own notes on the sources: one per analysed video, and the
                    written method decisions of the maintainers.
scripts/            build.mjs (copies and normalizes) and validate.mjs (checks).
```

## Skills

| Skill | Use it to |
| --- | --- |
| [seo-knowledge](skills/seo-knowledge/SKILL.md) | look up evidence-graded rules on 18 topics. The task skills point here. |
| [seo-strategy](skills/seo-strategy/SKILL.md) | find what holds a site back, weight the plan across areas and order the moves for the site type |
| [seo-opportunity-sizing](skills/seo-opportunity-sizing/SKILL.md) | estimate what a task is worth and rank the work |
| [seo-traffic-drop](skills/seo-traffic-drop/SKILL.md) | find the cause of a drop before anyone changes a page |
| [seo-site-audit](skills/seo-site-audit/SKILL.md) | audit crawling, indexing, canonicals, sitemaps and rendering |
| [seo-site-migration](skills/seo-site-migration/SKILL.md) | plan and check a relaunch, domain move or URL change |
| [seo-keyword-research](skills/seo-keyword-research/SKILL.md) | pick target queries, read intent from the SERP, map queries to pages |
| [seo-content-plan](skills/seo-content-plan/SKILL.md) | plan and brief new content |
| [seo-content-qa](skills/seo-content-qa/SKILL.md) | check a draft or page before it goes live |
| [seo-content-refresh](skills/seo-content-refresh/SKILL.md) | update, merge, prune or remove existing content |
| [seo-cannibalization](skills/seo-cannibalization/SKILL.md) | detect and resolve own URLs that compete for one query |
| [seo-internal-linking](skills/seo-internal-linking/SKILL.md) | plan internal links, hubs and navigation |
| [seo-titles-snippets](skills/seo-titles-snippets/SKILL.md) | rewrite titles and descriptions where CTR lags behind the position |
| [seo-structured-data](skills/seo-structured-data/SKILL.md) | plan and check markup, rich results and entity signals |
| [seo-page-speed](skills/seo-page-speed/SKILL.md) | prioritise Core Web Vitals and speed work by what it costs |
| [seo-link-building](skills/seo-link-building/SKILL.md) | check whether links are the limit, plan link earning, vet prospects |
| [seo-risk-check](skills/seo-risk-check/SKILL.md) | vet vendors and domains, judge spam history and grey tactics, handle a spam update loss |
| [seo-ai-search](skills/seo-ai-search/SKILL.md) | measure and improve citations in AI Overviews, ChatGPT, Perplexity and others |
| [seo-local](skills/seo-local/SKILL.md) | work on Business Profiles, reviews, the local pack and local pages |
| [seo-international](skills/seo-international/SKILL.md) | set up hreflang and the market structure for several countries or languages |
| [seo-experiment](skills/seo-experiment/SKILL.md) | set a baseline and a control group and judge a change honestly |
| [seo-measurement-setup](skills/seo-measurement-setup/SKILL.md) | set up the tracking a site needs before SEO work starts |
| [seo-reporting](skills/seo-reporting/SKILL.md) | report results honestly, with attribution and limits |
| [seo-review](skills/seo-review/SKILL.md) | check an audit, a proposal or an agent's work against the evidence |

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

The marketplace has a second, optional plugin, `crawl-foundry-seo-agent`. It runs a
standing SEO agent with four roles (conductor, watcher, maker, reviewer) that applies
the skills above with data from a Crawl Foundry account. It needs that account and its
MCP connector and installs `seo-evidence-skills` as a dependency. Without the account,
install only the first plugin.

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

Restart the agent so it picks up the new skills. Install all of them, or at least
`seo-knowledge` plus the skills you need: the task skills cite rules from it.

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

Every rule starts with an ID such as `CAN-014` and ends with a tag such as
`[C; S4, S9]`: the tier, then the sources in the topic's source table.

| Tier | What stands behind it | How an agent should say it |
| --- | --- | --- |
| A | Google documentation or an official Google statement | "Google states ..." |
| B | consistent large studies or reproducible tests | with its source, scope and range |
| C | consensus of several independent practitioners | "practitioners recommend ..." |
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

## Numbers

<!-- stats:start (generated by scripts/build.mjs) -->
| Measure | Value |
| --- | --- |
| Topics | 18 plus the update policy |
| Evidence rules | 1401 |
| Method rules (update policy) | 29 |
| Source entries | 1806 (5 doctrine, 393 official, 73 opinion, 1260 practitioner, 75 study) |
| Task skills | 23 |
| Rules applied by at least one task skill | 1407 of 1430 (98.4 %) |
| Rules marked reference-only | 23 |
<!-- stats:end -->

Every rule has at least one source. A rule that no task skill applies is listed with
its reason in [knowledge/reference-only.md](knowledge/reference-only.md). The validator
fails when a rule is neither applied nor listed there.

## Sources

Official sources are Google's documentation, blog, Search Status Dashboard and Search
Central videos. The practice knowledge comes mostly from about 1,300 analysed talks and
tutorials on 17 YouTube channels, in English and German:

Ahrefs, Bloofusion, Crawling Mondays (Aleyda Solis), Edward Sturm, Google Search
Central, Growth Memo (Kevin Indig), iPullRank, Ippei Kanehara, James Dooley, Koray
Tuğberk Gübür, Nathan Gotch, OMT, SEO Fight Club, Seokratie, SISTRIX, Sterling Sky and
Whitespark.

Each video has a note in [sources/videos](sources/videos): our own summary and its
points, each linked to the minute where it is made. The notes rest on transcripts of
the videos, which are not published. Rules are written in our own words. Several
videos of one channel count as one source, and claims that sell the speaker's own
course, tool or service weigh less. A few rules are method decisions with no possible
outside evidence, such as where the safety lines for risky tactics are. They cite
[sources/doctrine](sources/doctrine) and carry at most tier C. See
[sources/README.md](sources/README.md) for all source kinds.

## Limits

- The knowledge is general. When a site's own data contradicts a rule, the site data
  wins for that site.
- No rule promises a ranking. The skills give ranges and ask for a baseline and a
  verification window instead.
- Knowledge ages. Every topic shows its `last_reviewed` date. AI search, rich results
  and spam policies change fastest.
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
started this project. Nothing in the general skills depends on it.

## Contributing

Corrections with a source are welcome, and so are new sources for disputed questions.
See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/build.mjs` and
`node scripts/validate.mjs` before you open a pull request.

## License

The knowledge, the skills and the source notes are licensed under
[Creative Commons Attribution 4.0](LICENSE) (CC BY 4.0). The scripts and the CI
workflow are MIT licensed, see [LICENSE-CODE](LICENSE-CODE).

---
name: seo-content-qa
description: Checks a draft or a live page before it is published or republished. Verifies that the reader's question is answered on the first screen, that headings, paragraphs and formats support scanning, that the page shows real effort and evidence beyond the current results, that AI-assisted text, titles, meta descriptions, structured data and alt text were fact-checked by a human, that YMYL claims had qualified review, and that the rendered page works on a phone and a desktop. Use for a pre-publish check, a content QA pass, an editorial review, "is this article ready to go live", "review this draft for SEO", "check this AI-written page", a refreshed page before republishing, or a quality gate in a content pipeline.
license: CC-BY-4.0
metadata:
  version: "2.2.0"
---

# Check a page before it goes live

This job is the last gate before a page is published or republished. It checks whether the page answers its reader fast, shows work no other result has, holds up to a fact-check, and still reads well once rendered on a phone. The common mistake is to review the text in an editor and never look at the rendered page, or to trust AI-written titles, alt text and structured data because only the body copy was read.

## Knowledge

Read `image-and-video-search` before you check images, alt text or AI images in a draft.

Read from the `seo-knowledge` skill. Rule IDs in this skill point to `knowledge/<topic>.md` through their prefix (see the prefix table in the seo-knowledge skill). If that skill is not installed, the topics are in the `knowledge/` folder of the seo-evidence-skills repository.

- `content-quality` (CON): always. Every rule in this skill comes from it.
- `spam-and-risk` (SPM): when the page is one of many generated pages, so the check covers the set and not only this page.
- `titles-and-snippets` (TTL): when the title or meta description is part of the change. The `seo-titles-snippets` skill covers how to write them.

## Data you need

- The draft or the live URL, with its title, meta description, structured data and image alt text.
- The content task: target query, intent and the sources the writer used.
- The live SERP for the target query, to compare against the current top results.
- A browser or rendering tool that takes full-page screenshots at 390 and 1280 pixels wide.
- A list of which parts were written or rewritten with AI.
- For YMYL topics, the name and qualification of the reviewer.

When no screenshot tool is available, mark the rendered check as not done and do not pass the page on that point (CON-083). Two fallbacks are this skill's judgement, not rules: when the content task is missing, reconstruct the intent from the target query and the live SERP and mark it as reconstructed, and when you cannot tell which parts are AI-written, treat the whole page as AI-assisted for the fact-check.

## Method

1. **Confirm the task.** Practitioners recommend that every content task state the target intent, what it adds against the current top results, and the sources behind its factual claims (CON-086). Name the reader's question and the exact place where the page answers it. Google's self-assessment asks whether readers can reach their goal after reading (CON-084). If no one can name that place, stop and report it before checking style.

2. **Check the first screen.** Practitioners recommend answering the searcher's question on the first screen, as a direct answer or a short summary, before background and history (CON-079). Read only what is visible without scrolling at 390 pixels. If the answer is below it, the page fails this step (CON-083).

3. **Check the structure for scanning.**
   - Usability studies of how people read on the web show that most visitors scan headings, the first words of paragraphs and lists, and leave when they do not quickly see their answer (CON-077, tier B). Check that each heading says what its section answers, that each paragraph starts with its key point, and that parallel items are lists.
   - The same research body shows the F-shaped scanning pattern appears when a page gives no visual cues. Clear headings, bolded key phrases, lists and tables move readers to faster, more complete patterns (CON-078, tier B). Flag long sections with no such cue.
   - Practitioners recommend H2 for each main question the page answers and H3 only for real sub-parts. Flag headings such as "Introduction", "Overview" or "Conclusion", which say nothing about the content (CON-081).
   - Practitioners recommend letting the content choose its form: a process as numbered steps, a comparison as a table, a definition as one or two short sentences, an example set apart, a figure where it explains faster than text. A page where every section is a heading followed by the same number of equal paragraphs fails, however good the words are (CON-080).
   - Practitioners recommend short paragraphs of varied length, mostly one to four sentences, and no stretch of plain text longer than one phone screen without a list, table, figure or heading (CON-082).

4. **Check effort and evidence.**
   - Google's self-assessment asks whether the content offers original information, reporting, research or analysis, a substantial and complete description of the topic, insight beyond the obvious, and substantial value compared with other pages in the results. Answer each question for this page against the live top results (CON-002).
   - Practitioners recommend checking content effort before publishing an important page: the answer is quick to find, there is unique information or research, real work is visible (own photos, measurements, tests, interviews), depth goes beyond a basic search, and claims have evidence. Rewritten summaries of other sites' reviews add nothing. Roundups state how items were chosen and tested. Stock or lightly altered images count against the page. Verify with a content score (CON-064).
   - List every factual claim without a source and every image that only decorates (CON-064, CON-083).

5. **Fact-check AI-assisted text.** Google calls it critical to fact-check and review all AI-generated content before publishing, including titles, meta descriptions, structured data and alt text (CON-044). Check every figure, name, date, quote and source in those fields as well as the body. A claim that cannot be traced to a source is removed or sent back to the writer (CON-064).

6. **Route YMYL content.** Practitioners recommend that YMYL content get review by a qualified human before publishing. The agent never publishes YMYL claims on its own judgment (CON-087). If no named reviewer has signed off, the page does not pass, whatever the other checks show.

7. **Check the rendered page.** Take full-page screenshots at 390 and 1280 pixels wide. Practitioners recommend failing the page when the first screen holds no answer, when more than three blocks in a row look alike, when a wall of text appears, when a table or image breaks the layout on a phone, or when images only decorate (CON-083). Check the rendered page, not the editor view.

## Decision rules

- **Pass, fix or block.** Block when the reader's question has no answer on the page (CON-084), when AI-assisted fields are not fact-checked (CON-044, Google states), or when YMYL content lacks qualified review (CON-087). Send back for fixes when the first screen, structure or rendered layout fails (CON-079, CON-080, CON-081, CON-082, CON-083). Pass only when all seven steps pass.
- **Effort is judged against the results, not in isolation.** A page that covers its topic well but adds nothing beyond the current top results fails Google's self-assessment question on substantial value (CON-002, Google states). Practitioners treat summaries of other sites' reviews and stock images as missing effort (CON-064). Ask the writer for own data, tests, photos or expert input, never invent them.
- **Tier wording in findings.** Google's self-assessment questions (CON-002, CON-084) and the AI fact-check rule (CON-044) are Google's stated position, not proof of a ranking effect. Scanning findings (CON-077, CON-078) hold within the scope of usability research on web reading, not as a promise for one page. The structure, length and screenshot checks (CON-079 to CON-083), the effort check (CON-064), the task check (CON-086) and the YMYL review (CON-087) are practitioner recommendations. Say so in each finding.
- **Do not fix by padding.** When the effort check fails, the fix is new substance (own data, tests, photos, expert input), not more words (CON-002, CON-064).

## Output

Hand back a QA report:

1. **Verdict.** Pass, fix or block, with the blocking reason first.
2. **Task check.** Target intent, the reader's question, where the page answers it, what the page adds against the top results.
3. **Findings.** One row per failed check: the step, the location (heading or screenshot area), what is wrong, the exact fix.
4. **Fact-check log.** Each checked claim and field (body, title, meta description, structured data, alt text), its source, and the result.
5. **YMYL review.** Whether it applies, reviewer and status.
6. **Screenshots.** The 390 and 1280 pixel captures, with the failing areas named.

Every finding carries: the topic, the rule ID, the tier in tier wording ("Google states" for A, study scope for B, "practitioners recommend" for C), what was seen on the page or screenshot, and the check to rerun after the fix. After publishing, hand the page to the site's change log with its date so its effect can be checked later.

## Rules this skill applies

- CON: CON-002, CON-044, CON-064, CON-077, CON-078, CON-079, CON-080, CON-081, CON-082, CON-083, CON-084, CON-086, CON-087
- MED: MED-016, MED-017, MED-018, MED-022, MED-038

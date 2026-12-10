# Sources

The knowledge rules cite their sources in the `## Sources` table of each topic. This
folder holds what we wrote about those sources ourselves.

| Folder | Kind | What it holds |
| --- | --- | --- |
| [videos/](videos/) | `video` | One note per analysed video: our own summary and its main points, each with a link to the passage. |
| [doctrine/](doctrine/) | `doctrine` | Written method decisions of the maintainers, for rules where no outside evidence can exist. |
| `documents/` | `document` | Notes on other sources such as papers, talks, posts or internal guidelines that are published. Same format as a video note, with `url` pointing to the document. |

Every note starts with a header between `---` lines: `id`, `kind`, `title`, `date`
(`YYYY-MM-DD`) and, for videos and documents, `url`. Notes are written in our own words.
They never contain transcripts or quotes of 15 or more words.

## How sources enter the knowledge

1. A source is read or watched and a note is written here.
2. A claim from the note becomes a rule only when it states a decision or fact an agent
   can act on. The rule cites the source in its topic's table, with a timestamp for
   videos.
3. The tier follows the kind and the agreement of independent sources (see
   `knowledge/update-policy.md`, POL-023 to POL-027). A doctrine source carries at most
   tier C.

## Transcripts

The video notes rest on transcripts of the videos. The transcripts are third-party
texts and are not published. Maintainers who keep them locally in
`sources/transcripts/<channel>/<videoId>.txt` (ignored by git) get extra checks from
`node scripts/validate.mjs`: every timestamp must lie inside the video, and no rule or
note may copy 15 or more words from a transcript.

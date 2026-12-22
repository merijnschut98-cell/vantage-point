# perf.behaviour, topic H1 `target`: draft lessons

Draft only: nothing is wired into the app, no practice-test items.

| Lesson | Level | Parts | Pre / recall / practice | Status |
|---|---|---|---|---|
| `perf.behaviour.attention` What you measure gets attention | Basis | 4 | 1 / 4 / 3 | new |
| `perf.behaviour.gaming` When the number becomes the goal | Werkkennis | 4 | 1 / 4 / 4 | from `pm.perform.gaming` |
| `perf.behaviour.campbell` Measuring to learn or to judge | Gevorderd | 4 | 1 / 4 / 4 | from `pm.perform.campbell` |
| `perf.behaviour.redesign` Introducing a number that stays honest | Expert | 5 | 1 / 5 / 3 | new |

Files: `target.en.js`, `target.nl.js`, `target.pictures.js`.

## What changes in the two old lessons

Kept: `pre`, the four `recall` slots (same order, same kind, same key index or number, checked against `tests/fixtures/v13-pm.perform-recall-keys.json`), `gist`, `said`, `sayIt`, `terms`, the situations and the two worked stories (both marked as made up). The quotes of bank items b24 to b28 are still literal in both languages.

Changed:
- Both: `teach` and `example` are split into 4 parts with `why`, `simpler`, `ask` and select-all, order or match practice. Title of gaming follows the proposal.
- gaming: pre option 4 shorter; recall 1 option 1 slightly longer (both against length cues); nl recall 3 option 3 has one word added. The pointer "next lesson" now names "Measuring to learn or to judge".
- campbell pre (nl): the key and option 4 read "niet meer gemeld".
- campbell recall: recall 1 options 1 and 2 reworded (nl), option 2 (en); small wording changes in recall 3 and 4 (en).
- campbell situation: "tier 1 board" is now "team board on the floor". The model answer ends with showing the boards after three months (it offered to compare plants on near misses, a ranking again). The pushback model no longer says "rank on something you want more of", which contradicted the lesson. Pushback rubric 2 and 3 reworded to match.

## Ids and progress

- The new ids follow the proposal and the goals draft. "Keep its id" is read as: the learner's record moves by alias, `pm.perform.gaming` to `perf.behaviour.gaming` and `pm.perform.campbell` to `perf.behaviour.campbell` (wave 6 rows in `tests/fixtures/perf-alias-plan.json`). `aliases.js` is not touched.
- Recall slots are carried at the same index and none are appended, so a learner who passed keeps the level. The new parts, pictures and practice add no review boxes.

## Departures from the proposal

- gaming and campbell have 4 parts, not 5: each part needs its own recall question and there are only 4 carried slots. Gaming merges "what it looks like" and "why ordinary people do it"; campbell merges "keep the number away" and "say aloud what it is for".
- attention's fourth part is the warehouse example only.

## Pictures

- `gaming.bands` (columns) and `campbell.silence` (two-panel line) use kind `chart`, which exists only on branch `chart-stage1`. They pass its `checkChart`; on the base branch the validator would not know the kind. All chart values are made up, and the lessons say so.
- The gaming columns are labelled with the lower edge of each 2% band (axis labels allow 4 characters).
- `redesign.plan` is a table.

## Doubts for the reviewer

- Basis: the research on attention moving is mostly about incentives. A number on a board without pay is an extrapolation; the lesson says "can" or "probably" in most places, not all.
- Not re-checked against sources: Wells Fargo "about two million" and the OSHA 2012 memo (both carried from the live lessons), Kerr 1975, Austin 1996, Campbell 1979 (no quotation marks used).
- Expert: asking people beforehand how to get round a number is called common advice, not proven. The order of steps on bent figures is called craft, company rules first. Both need a second look against H3 (confidence) for overlap.
- Gaming recall 3 (carried) has two weak wrong options (written warning, stop measuring). Kept, because it is a live item.
- Carried questions with a unique longest or shortest key differ by a few characters only.

## Checks

Own script: `checkParts`, `checkLesson`, `danglingRefs`, select-all spread, question lint (no findings), picture checks with the chart-stage1 validator, nl/en shape and key parity, pins, bank quotes: no errors. `node src/content/courses/validate.js`: passed (it does not read drafts). Select-all key positions: 2-3, 1-3-4, 2-4-5, 1-2-5. Key positions over all multiple-choice items: 5 / 6 / 6 / 6.

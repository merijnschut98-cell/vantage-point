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

Recall 3 of `gaming` has two rewritten wrong options after review.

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

## After review

The review's findings are applied. Points that remain:
- Ship after the chart component (`chart-stage1`): the `gaming` and `campbell` cards point at charts.
- Wells Fargo follows the CFPB testimony only (accounts and card applications that may not have been authorised). Later figures and the 2020 settlement are left out: the pages could not be opened.
- Austin's book could not be opened; the idea is described without a definition in his name. Campbell wrote about government figures; the card says that applying it to a company is plausible.
- Once wired, the `bent` card can name the data lesson "Wie mag een cijfer aanpassen?" instead of "the data lessons".
- Expert: asking beforehand is common advice and the order of steps on bent figures is craft; check for overlap with H3.

Old recall items changed after review: `gaming` recall 3, options 1 and 4 (key unchanged). The `gaming` worked example moved from part `pair` to part `forms`; no slot moved.

## Checks

Own script: `checkParts`, `checkLesson`, `danglingRefs`, select-all spread, question lint (no findings), picture checks with the chart-stage1 validator, nl/en shape and key parity, pins, bank quotes: no errors. `node src/content/courses/validate.js`: passed (it does not read drafts). Select-all key positions: 2-3, 1-3-4, 2-4-5, 1-2-5. Key positions over all multiple-choice items: 5 / 6 / 6 / 6.

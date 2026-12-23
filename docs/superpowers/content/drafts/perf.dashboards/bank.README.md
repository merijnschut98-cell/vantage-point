# perf.dashboards practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (16 charts, all values made up). 42 items, all with tap answers.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `decisions` | b1-b2 | b3-b5 | b6-b8 | b9-b10 | 2/3/3/2 = 10 |
| `charts` | b11-b13 | b14-b16 | b17-b19 | b20-b21 | 3/3/3/2 = 11 |
| `notation` | b22-b23 | b24-b26 | b27-b29 | b30-b31 | 2/3/3/2 = 10 |
| `board` | b32-b34 | b35-b37 | b38-b40 | b41-b42 | 3/3/3/2 = 11 |

Kinds: 30 mc, 5 best (b5, b10, b19, b26, b39), 3 select-all (b13, b16, b37), 2 order (b7, b28), 2 match (b22, b32). No gap, no `num`, no sum (the validator warns about both). Variants: none.

## Chart tasks

18 tasks: 16 items with a `chart` and two put-together items in words (b16, b22). Per topic: decisions 1, charts 8, notation 6, board 3.

| Form | Items | Fault or skill |
|---|---|---|
| Choose (charts A to D) | b11, b41 | movement over weeks; the chart that carries a title |
| Read | b2, b12, b17, b18, b23, b24, b40 | which decision; what it cannot answer; lowest level; no movement in a bullet graph; largest variance; bad is the plus; notes against red boxes |
| Repair | b14, b15, b20, b25, b27, b30, b36 | months sorted by size; no title; cut line unsaid; gap too small to see; look tied to series order; old and new differ; hours to an action |
| Put together | b16 (select-all), b22 (match) | parts of a ranking chart; the four looks |

"Start at zero" is part of the key of one item (b16). b20 is about a line, where the rule is to say it.

## The three old items

At wiring they leave `banks/pm.perform.*` under their old ids.

| Old | New | Change |
|---|---|---|
| b31 | b32 | Text unchanged; lesson `readboard`, level 1. |
| b32 | b35 | Text unchanged; lesson `board`, level 2. |
| b33 | b36 | Rewritten: an hour-by-hour chart to read and judge (a returning reason becomes an action), no sum. New hours (24 per hour; 24, 17, 16, 25). |

b32 (old b31) contains needle-stick injuries. It is a sorting task, not a reaction, so it asks no warning; the item is unchanged.

## Closest pairs with lesson questions

Compared on trap and key with recall, pre, practice, situation and terms; word overlap by script (at most 0.31).

| Bank | Near to | Judgement |
|---|---|---|
| b11 | `question#r2`, `r0` | The closest: "is it rising" again takes a line. Kept because the proposal asks this chart choice; the wrong charts are new (days of one week). |
| b22 | `samelook#c0`, `r0` | Matches kinds to looks; `r0` matches sentences to kinds, `c0` judges a swap. |
| b14 | `clean#r1` | `r1` links order to "search for the largest". b14 tests the exception (months keep their order). |
| b17 | `dense#c0` | Same kind of picture; c0 asks which team slides, b17 which is lowest (the falling one is a wrong answer). |
| b20 | `clean#c1` | c1: cut bars, key "from zero", the note is wrong. b20: a line, where the note with values is right. |
| b24 | `variance#c0`, `p0` | Same rule (more is bad here); b24 adds that the longest bar is the good one. |
| b26 | `variance#r4` | r4: both fit one scale. b26: they do not. |
| b27 | `samelook#c1`, `r5` | Those find the swapped page; b27 asks for the cause in the tool. |
| b36 | `board#r4`, `c1` | Those judge notes; b36 is the returning reason. |
| b40 | `board#r2`, `alive#r3`, `c2` | Those read notes falling away as a warning; b40 has fewer notes because there is less red. |
| b41 | `story` card, `r1` | r1 changes a title; b41 picks the chart for a title. |

The made-up repair example of the proposal (91 and 94 from 90) is not used. Not reused: the hours 40/38, 40/29, 30/27, the swapped notes, team South, the cases of replaced lesson questions.

## Next to other banks

- `perf.variation`: no item reads limits or signals. b36 names waiting for a signal as a wrong answer for hours.
- `perf.data`: b30 (two reports, different number) is near "match the lists" (b24-b27 there); here the point is a trial of looks. b13 and b5 show a number with something beside it, not a measure of the middle.
- `pm.perform`: only the three moved or replaced items. b37 (action list) is near the follow-up of b35, but tests what an entry needs.
- `eng.industry40`: b2 is near b13 there (which requests belong on a meeting dashboard); here one chart is read for the decision it serves.

## Sources

No item rests on a new study. Every item quotes its lesson (`source.quote`, checked per language); the sources behind the lessons are in the topic READMEs.

## Checks

Script (outside the repo): `checkBank` with all lesson and test charts and the lessons flattened by `normaliseModule`, `checkChart` on every test chart, no lesson-picture values reused, no unused chart, `lintBank` and `lintQuestion`, nl and en the same shape: 0 errors, 0 lint findings, 2 warnings (no `num`, no `gap`). Right answer positions 1-4 (mc and best): 8, 9, 9, 9. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest, except the depot names in b23. All 16 chart questions rendered at 320 px in nl and en, light and dark: no overlap, nothing outside the box, no sideways scroll; looked at. Answered once without the key in Dutch: the same answers. That was by the writer, so it says little. `npm test` and browser suites not run; `validate.js` does not read drafts.

## Doubts

1. b11 stays close to the lesson (see above). A harder choose item may be wanted.
2. b30: the chart is two small bar panels; a reader may see the difference at once. It tests noticing before sending, not reading.
3. b21 and b42 have no chart and rest on one card sentence each.
4. b18 uses bars with `limit` lines as a stand-in for a bullet graph, like the lesson.
5. b19 and b39 are `best`: check that the second answer is really defensible ("Ook verdedigbaar").
6. There is no gap or number item; add one if the tests should show those kinds.
7. b2, b37: the lint flagged a distractor as off topic (false positive); both carry `lintOk`.

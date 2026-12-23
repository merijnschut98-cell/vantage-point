# perf.dashboards practice test draft (23 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (16 charts, all values made up). 42 items, all with tap answers.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `decisions` | b1-b2 | b3-b5 | b6-b8 | b9-b10 | 2/3/3/2 = 10 |
| `charts` | b11-b13 | b14-b16 | b17-b19 | b20-b21 | 3/3/3/2 = 11 |
| `notation` | b22-b23 | b24-b26 | b27-b29 | b30-b31 | 2/3/3/2 = 10 |
| `board` | b32-b34 | b35-b37 | b38-b40 | b41-b42 | 3/3/3/2 = 11 |

Kinds: 31 mc, 4 best (b5, b19, b26, b39), 3 select-all (b13, b16, b37), 2 order (b7, b28), 2 match (b22, b32). No gap, no `num`, no sum (the validator warns about both). Variants: none.

## Chart tasks

18 tasks: 16 items with a `chart` and two put-together items in words (b16, b22). Per topic: decisions 1, charts 8, notation 6, board 3.

| Form | Items | Fault or skill |
|---|---|---|
| Choose (charts A to D) | b11, b41 | which chart covers weeks; the chart that carries a title |
| Read | b2, b12, b17, b18, b23, b24, b27, b36, b40 | which decision; falling is not low; lowest level; no movement in a bullet graph; largest variance; bad is the plus; which column the tool fills; which hours need a reason; notes against red boxes |
| Repair | b14, b15, b20, b25, b30 | months sorted by size; no title; a cut line with only a sentence; gap too small to see; old and new differ |
| Put together | b16 (select-all), b22 (match) | parts of a chart that shows a trend and a target; the four looks |

"Start at zero" is part of the key of one item (b16). b20 is about a line, where the rule is to say it and give the values.

## The three old items

At wiring they leave `banks/pm.perform.*` under their old ids.

| Old | New | Change |
|---|---|---|
| b31 | b32 | Lesson `readboard`, level 1. One pair changed: late discharge letters instead of patients waiting over four hours (that can be danger). |
| b32 | b35 | Text unchanged; lesson `board`, level 2. |
| b33 | b36 | Rewritten: an hour-by-hour chart, which hours need a reason, no sum. New hours (24 per hour; 24, 17, 16, 25). |

b32 (old b31) contains needle-stick injuries. It is a sorting task, not a reaction, so it asks no warning.

## Changes after the review (23 Dec)

All 11 Important and 9 Minor points of `reviews/perf-dashboards-bank-review.md` are applied with its texts. After that, the notes of a blind reader (who saw the old texts) were checked against the new ones. Where the point still held:

| Item | Change | Why |
|---|---|---|
| b2 | Options: the mechanic goes to South / to Middle / two other decisions about Middle | The key was the only option without "Middle"; now two options stay open until you read the chart. |
| b8 | Stem reworded | "A click deeper" in the Dutch read twice. |
| b9 | Option 1 now names the project lead; Dutch key reworded | Pattern "the key goes to the project lead"; "moet mogelijk toch instemmen" read twice. |
| b10, b21 | A wrong option names the project lead too | Same pattern. |
| b31 | New key: tell the head of sales purchasing comes first and let him watch; two wrong options name the project lead | Same pattern: a key of another kind (the lesson: keep to one department, then you have something to show). |
| b38 | Wrong option: a trial month, then talk it over with the project lead | Same pattern; "first" no longer marks the key. |
| b18 | Option 1: "the mark for last month lies above the bar" (replaces the review's M6 text) | The chart now has to be read to reject it. |
| b30 | Option 1: "send both, they show the same numbers" (replaces one of the review's I6 options) | The other options all said the reports differ, so the chart was not needed. |
| b36 | Option 4: 6–7, 7–8 and 8–9 (replaces one of the review's I5 options) | It differs from the key only in what the chart shows (6–7 met the plan). The "differ from plan" trap is gone. |
| b29 | Stem and option 4: "fixed rule" for "house rule" | The Dutch read twice. |
| b17, b41 | "wk" labels under the lines | No word "week" under the axis. A small chart shows the first and last label. b11 has them since the review. |

Left as they are:

- b14, b15, b20, b25 (repair) can be answered by someone who knows the rule; that is what they test.
- b27: all four options are possible for someone who does not know that a tool fills the first series; who knows it can guess without the chart.
- b18: the two limit lines ("start of fair", "start of good") look alike, as in the lesson's stand-in. A different look needs a change in the chart kit.

## Closest pairs with lesson questions

Compared on trap and key with recall, pre, practice, situation and terms; word overlap by script (at most 0.28).

| Bank | Near to | Judgement |
|---|---|---|
| b11 | `question#c0` | Choose a chart. Now two lines rise and only one runs over weeks. |
| b18 | `dense#r0` | The closest in trap: the explanation of r0 says a bullet graph shows no earlier week. r0 reads band and target; b18 asks the question itself. |
| b22 | `samelook#c0`, `r0` | The reader first decides which kind each number is, then its look. |
| b14 | `clean#r1` | `r1` links order to "search for the largest". b14 tests the exception (months keep their order). |
| b17 | `dense#c0` | Same kind of picture; c0 asks which team slides, b17 which is lowest. The key is now A, not C. |
| b20 | `clean#r2`, `c1` | A line may start higher; b20 adds that the values are still needed. |
| b24 | `variance#c0`, `p0` | Same rule (more is bad here); b24 adds that the longest bar is the good one. |
| b26 | `variance#r4` | r4: both fit one scale. b26: they do not. |
| b27 | `samelook#c1`, `r5` | Those find the swapped page; b27 asks which column the tool fills. |
| b36 | `board#r4`, `c1` | Those judge notes; b36 asks which hours need one. |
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

Script (outside the repo): `checkBank` with all lesson and test charts and the lessons flattened by `normaliseModule`, `checkChart` on every test chart, no lesson-picture values reused, no unused chart, `lintBank` and `lintQuestion`, nl and en the same shape: 0 errors, 0 lint findings, 2 warnings (no `num`, no `gap`). Right answer positions 1-4 (mc and best): 9, 8, 9, 9. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest, except the depot names in b23. All 16 chart questions rendered at 320 px in nl and en, light and dark: no overlap, nothing outside the box, no sideways scroll; looked at. A blind reader answered the text before the review and got every item right; the changed items have not been answered blind. `npm test` and browser suites not run; `validate.js` does not read drafts.

## Doubts

1. b31: the key answers the head of sales directly. The lesson says to keep to one department and that you propose while others decide; check that "invite him to watch" stays within that.
2. b18, b30, b36: the new options are meant to be believable, not traps of wording.
3. There is no gap or number item; add one if the tests should show those kinds.
4. b2, b37: the lint flagged a distractor as off topic (false positive); both carry `lintOk`.

## Second blind round (23 Dec)

A reader without the key answered 37 of the 38 choice items as the key. b20 differed: its first option was true as a sentence, so it now claims that the note takes the effect away, which the lesson rejects.

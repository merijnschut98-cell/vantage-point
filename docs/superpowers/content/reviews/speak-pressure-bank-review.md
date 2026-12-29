# Review: speak.pressure practice test (24 December 2026)

Draft: `docs/superpowers/content/drafts/speak.pressure/bank.{nl,en}.js`, 40 items. Repairs are in the files.

**Verdict: ready to wire in.** After the repairs every item has one answer that a lesson rule decides. The test stays easy: many wrong options fail on tone as well as on the rule, as in the lessons.

## Blind round

Dutch sheet from `scripts/blind-items.mjs`, answered before the bank, the README or a lesson was read; the key file was not opened. **38 of 40 right** (wrong: b10, b25).

| Level | Right | Common sense | Tell | Knowledge |
|---|---|---|---|---|
| 1 Basis | 10/10 | 7 | 0 | 3 |
| 2 Werkkennis | 9/10 | 3 | 0 | 6 |
| 3 Gevorderd | 10/10 | 5 | 1 | 4 |
| 4 Expert | 9/10 | 9 | 0 | 0 |

The columns count right answers. The one tell (b37: a concession with “maar”) is the rule of the lesson itself. Common-sense items were not rewritten for that reason alone: no tell or silly option gave them away. Level 4 is the weak spot: no right answer there needed the subject. The repaired items were not answered blind again.

## Second answers, repaired

| Item | What could be defended | Repair |
|---|---|---|
| b15 | Handing the question back (“U bedoelt dus …?”): the stem did not say the question was clear. The key was also a sentence of the lesson | Stem says it is clear; new key; flattery and the vague promise now also end on “Even denken” |
| b25 | Finishing the sentence: the explanation itself called it good “if his point can wait”, which the stem does not settle | Explanation: that is for a calm addition, not for someone going red |
| b28 | “This plan makes quality worse”, about a plan the stem never named | Stem names the proposal; the option says quality is sure to drop |
| b29 | “Probably, yes, we test Thursday”: the only option with a next step | The key has the Thursday test too, so only the labels differ |
| b34 | “My people want to know the evening before” against “urgent jobs mostly come in after nine” | The key now says hardly any urgent job comes in at night, which removes the reason for the plan |

## The writer’s doubts

- **b5** stands: the planner who nodded is the friendly face; the director is the real trap.
- **b7** stands: the last point is still there and nobody noticed, so say it again in other words; the sheet is the lesson’s later move.
- **b14** stands: the lesson says one open question and then quiet again.
- **b25** repaired (explanation): visibly angry is one of the lesson’s reasons to give the floor.
- **b26** stands: only the key says what is true, then what is not, then what happens. Wording fixed (“de nachtploeg”).
- **b28** repaired: “weer” is the assumption; the feared effect of the proposal is not.
- **b29** repaired: see above.
- **b32** stands: five corners, no goals is the only line that says what was seen and how little.
- **b35** stands: “Dat zei ik niet” never gives his view.
- **b37** stands: the lesson rules out “maar” in so many words, so the close option stays second.

## Wording

- Dutch: b16 “Om de vrijdag” reads as “every other Friday”; b26 “de nacht” as a group; b27 explanation claimed the crew hears everything in both straight answers.
- English: b1, b18 (“partner” read as spouse), b21, b22, b26, b34, b39.

## Checks

`checkBank` (with the copy check) and `lintBank`, both languages, against the four lesson drafts: 0 errors, 0 lint findings, 2 warnings (no num and no gap item). No right answer (mc, best) is more than 12 percent longer than the longest other option or shorter than the shortest. Options are under 30 words.

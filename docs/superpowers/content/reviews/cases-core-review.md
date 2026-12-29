# Review of the core of the hard cases (23 December 2026)

Reviewed: commits 5c461dcb5, 12a6f5e4c and 7e50b6acd (`src/core/cases.js`, `src/content/courses/validatecases.js`, `src/content/cases/` and their tests). Verdict: approved after the fixes below. All fixes are in the branch, with tests.

## 1. The saved run

| Attack | Result |
|---|---|
| Damaged or tampered record, `__proto__` as value or key, inherited fields, a string of 100,000 letters | Refused by shape. Unknown fields are dropped. |
| A step is rewritten and keeps its letters | **Was wrong.** An old pick stood for something he never chose. The version belongs in the record now: adding it after the first sync would mean two shapes for ever. |
| Two devices | **Was not possible.** Nothing told a finished run from a run in progress, so a half run on the tablet would come back after he finished on the phone. |

The record is now `{ s, v, n, p }`: seed, version of the case, which play this is, picks. At most 60 bytes. `readRun` refuses another version; `mergeRuns` picks one run in any order of merging and drops the run of a finished play.

Nobody remembers to raise a version by hand, so the validator locks the questions, options, tiers and flags of the Dutch file (`LOCKS`). A change gives an error that asks for the decision: raise `v`, or only lock again after a typing error.

## 2. The scoring

Every path was scored.

| | Pump | Changeover |
|---|---|---|
| Paths | 10,240 | 2,560 |
| Mean of random picking | 56 | 55 |
| Random: strong | 1.5 percent | 1.9 percent |
| Random: defensible | 25 percent | 24 percent |
| Random with one harmful choice: defensible | 19 percent, up to a score of 83 | 11 percent, up to 80 |
| Random with two harmful choices: defensible | 18 paths of 2,160, up to 66 | none |

- Random picking does not pass: about three in four random runs are "Leerzame run". A test now holds this for every new case (under 3 percent strong, under a third better than "Leerzame run").
- The borders are fair. No reachable score lies just under a line through rounding. "Defensible at every step" gives 67 and passes at 65; the ask step can pull it down to 63 only when a risky question is asked.
- Harm early or late counts the same. A strong run can hold one risky choice, never a harmful one.
- Open for Merijn on his phone: with two harmful choices and all else best, the pump case still says "Verdedigbaar" (66). Rare, not changed.

## 3. The endings

Forty transcripts were read as a player: ten random runs per case, in Dutch and in English. No two texts contradict each other on facts. Found and fixed:

1. The answers of an ask step came without their questions. "Yes, of course. As long as it pays off." says nothing alone. Each answer now carries its question.
2. Two endings could run backwards in time: first the audit in spring, then January. Each ending now has a `month`; the two that are told stand in the order of time. Which two are told has not changed: the harmful ones first.
3. A harmful choice without its own ending would finish on the good default ending. Not the case in the pilots; the validator now refuses it.

A finished run can be weak and still end well (the pump case with risky choices that set no flag). That is honest: a weak decision does not always go wrong. The result and the review say it.

## 4. Does `shuffled()` hurt the live app?

No for the puzzles and tests, and a related bug yes.

- `shuffled()` with the ids a, b, c, d gives 1 order in 1,000 seeds (b c d a). It needs texts longer than about five characters.
- Live puzzles use whole texts. Of the 982 puzzles with four items (Dutch: lessons, extra practice and banks) the first item stands in place 1 to 4 in 20, 24, 27 and 30 percent. A fair shuffle that never shows the solved order gives 21, 25, 25 and 29.
- Too short for the hash: two match questions, "I, L, U, O" and "IaaS, PaaS, SaaS". Each puzzle has one fixed order anyway, so nothing is seen.
- Practice tests shuffle select-all options with another function; that works. Multiple choice is shown in the order of the file in every attempt, by design; the answers there are spread 24, 27, 26 and 23 percent.
- The blind check of generated questions uses `shuffled()` too. For short options of one length its order is fixed. Only the checking model sees that.
- **Bug, fixed:** the term questions of a lesson ("which term fits?") chose the three wrong terms by the lowest hash and ordered the options by the same hash. Over all 3,899 terms the answer stood last in 41 percent. In the 16 lessons that still ask term questions (`pm.perform`) it was 16 of 40 in Dutch and 10 of 40 in English. Now 25, 25, 26 and 25 percent over all terms. No id or saved value changes.

`tests/puzzleorder.test.js` measures the live puzzles from now on. `shuffled()` itself is unchanged, so no puzzle changes its order.

## 5. The validator

Thirty-three breaks were tried. The checks missed nineteen: a harmful choice without an ending, in a choose step and in an ask step; a person without a name, or without a wish; a quote with a misspelled field; `set` for `sets`; `sets` as a string; a takeaway without a lesson; an ask step with nothing best, or nothing weak; a leftover `[check]`; a hidden character; "option B" in a text, while the options are shuffled; the same reaction twice; a step id with a dot; an anchor outside its field or of another subject; an anchor module that is not complete, so the case never opens; no minutes. All are caught now.

**The step kind `flag`: not needed for the next seven.** Ticking every risk that applies has one right set, so it is a lesson question; it has no story reaction per choice and no real alternative. A step about seeing risks works as an `ask` step: which two do you look into first? If a case ever needs it, the saved run already has room for up to five letters per step.

## 6. Load and spoilers

- None of the 141 files that load with `app.js` is a case, the core or the checks. The validator loads its case part only when it runs.
- `core/cases.js` and `validatecases.js` are in the precache list, as every file is (about 30 kB together); the four case files are not.
- `stepView` gave the whole step, with tiers and reasons. It now gives only what the card shows, so no attribute or label can spoil a case.
- The case files are on the public site, like every lesson and bank. Nothing in the app links to them.

## 7. One source

`src/content/cases/` is the source. The draft copies were equal except for their first lines and the `sources` field; they and `check.mjs` are deleted. The drafts folder keeps the truth table, the sources and the played paths.

## For the builder of the screens

1. Draw a step only from `stepView`, the result and the review only from `reviewOf` after the last step. Do not put a case object on an element or in a log.
2. `after` holds either `then`, or `answers` as `{ text, answer }`: show the question small above its answer. The same for `lastAnswers` on the last card.
3. Start with `startRun(c, seed, plays)`; save the run after each `choose`. `choose` returns the same object when a tap does not fit, so compare with `===`.
4. On opening: `readRun` gives a run, go on there. `readRun` null and `cleanRun` not null: the case has changed since he started; say so in one line and offer to start again. When the saved `v` is higher than the case's `v`, this phone has the older app: say that, and leave the saved run alone.
5. Finish once: only when `run.n === plays + 1`, then set `plays = run.n`. A second tap or a second tab then gives no XP twice.
6. Keep the finished run (for example as `done`, with the same cleaning) when `progress` is removed. Otherwise closing the app on the result card loses the review for good.
7. The record in design 9.4 has `first` but no day for it, so two devices cannot tell which first play came first. Add `firstDay`.
8. Sync: clean both sides, `plays` is the highest, then `progress = mergeRuns(a.progress, b.progress, plays)`. Accept only case ids that are in `CASES` and test with `Object.hasOwn`; the keys of the stored map are untrusted.
9. The heading is "Later". Show `ending.texts` in the order given. A harmful mark must be easy to see next to the word: a run with one harmful choice can be called "Verdedigbaar".
10. `takeawayLinks`: with `open` false show "comes later" and the name of the module, not a link.
11. Put the four case files in `SHELL`, remove the exception in `tests/sw.test.js`, and replace the test "nothing in the app imports the hard cases" by one that allows only your screen, loaded on demand.
12. When a text changes after Merijn has played: run the validator, and follow its question about `v`.
13. Draw every text with `textContent`.

## Not checked

No browser and no phone. The storage and sync code does not exist yet. The facts and tiers of the two cases were reviewed on their own (`cases-pilot-review.md`) and were not opened again here.

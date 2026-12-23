# perf.behaviour practice test draft (23 Dec, after review)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`, `bank.pictures.js` (3 charts, all values made up). 37 items, no variants, no calculation. The review (`reviews/perf-behaviour-bank-review.md`) is applied.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `target` | b1-b4 | b5-b8 | b9-b12, b37 | b13-b14 | 4/4/5/2 = 15 |
| `reward` | b15-b17 | b18-b20 | b21-b23 | b24-b25 | 3/3/3/2 = 11 |
| `red` | b26-b28 | b29-b31 | b32-b34 | b35-b36 | 3/3/3/2 = 11 |

Kinds: 30 mc, 3 best (b11, b25, b27), 2 select-all (b28, b34), 1 order (b14), 1 match (b24). No `num` and no gap item, so the validator warns about both.

Chart items: b7 (which way of working makes a gap under the threshold and a pile-up on it, columns), b8 (which of A to D shows a side effect in the second number), b12 (fewer reports, more breakdowns, two panels of two columns).

## The five old items

They are still in `banks/pm.perform.*`. At wiring they leave it under these new ids. All five quotes occur in the rewritten lessons, nl and en.

| Old | New | Change |
|---|---|---|
| b24 housing repairs | b5 | Same scene and tested idea. Stem shortened; "staff admit" became what the fitters do and why. Options reworded to even length. |
| b25 discharges before 10:00 | b6 | `best` became `mc`: the shorter stay, the old runner-up, is not a second best sign. The aim is now in the stem. |
| b26 site faults | b9 | `best` became `mc`: a fairer comparison keeps the bonus on few reports, which the lesson rejects. A second option without a bonus (league table) so the key is not the only one that drops it. |
| b27 open bugs | b10 | Same scene. Key and explanation speak of pressure, not of anyone tampering. |
| b28 pass rate | b11 | Still `best`. The key is now lower scores on an independent test of the whole subject (the work got worse, which is what Campbell adds); the teachers' remark stays the runner-up. The old flat test showed the number moving more than the work getting worse. |

## Sources of variants

None.

## Closest pairs, with a judgement

Word overlap by script (at most 0.21 with a lesson question, 0.18 with another bank), then by reading.

| Bank | Near to | Judgement |
|---|---|---|
| b7 | `gaming` practice 3 (tickets closed just before 24 hours) | Same kind of picture. Since the review b7 asks which way of working makes this shape, no longer what you do about a pile-up. |
| b17 | `fine` lesson, windscreen study | New since the review: which question shows whether the result carries over. No lesson question asks it. |
| b10 | `campbell` practice 1 (customers call back) | Old item. Same sign of worse work, other question. |
| b31 | `askred` recall 4, practice 4 | All about the hour after. b31 tests the last step only: come back at the agreed time, also without news. |
| b33 | `confidence` recall 5 (emergency stop) | Both danger. b33 adds first aiders, keeping distance and no repair. Kept by the reviewer. |
| b35 | `blame` part on starting with one team | New since the review: which condition is missing from a start plan. |
| b37 | `campbell` practice 3 (downtime minutes and HR) | New: whether to promise "only to learn from" when that is not true. |
| b36 | `blame` practice 2 (match) | The match has "no signal"; b36 has too few points to say. |
| b32 | `confidence` practice 1 | Harassment of yourself, not of the teller. |
| b18 | `bonusread` recall 2 | Well above the limit instead of far below. |
| b13 | `redesign` practice 2, recall 3 | They ask what a stop rule needs; b13 picks a usable one. |
| `perf.conversation` b22, b23 | b35, b36 | Same subject (a boss and red), other questions. |
| `perf.variation` b4 | b8 | Same form (four small panels), other rule. |
| `pm.lead`, `pm.devops`, `eng.safety`, `pm.perform` | none | No shared scene or question. `eng.safety` b6 (pay per job) is near the subject of b8. |

There is no `pm.people` bank in this worktree, so it was not compared.

## Sources

Every item quotes its lesson; nothing rests on anything outside the three draft topics. Studies behind an item: Milliken and others (b26), Minson and others (b30), Lazear (b16), Cerasoli and others (b22), Bareket-Bojmel and others (b23). What was read of each is in the topic READMEs. No item asks for a law.

## Checks

Scripts outside the repo: `checkBank` on the drafts with the twelve draft lessons (parts flattened by `normaliseModule`), `lintBank` and `lintQuestion`, `checkChart`, nl and en: 0 errors, 0 lint findings, 2 warnings (no `num`, no gap). Same shape in both languages. Right answer positions 1-4 (mc and best): 8, 9, 8, 8. No key is more than 15 percent longer than the longest other option or shorter than the shortest. b7, b8 and b12 were rendered with their options at 320 px, nl and en, light and dark: no overlap, nothing outside the frame. `npm test` not run; `validate.js` does not read drafts.

## Doubts

- b33: "alert first aid and supervisor" names two warnings at once. The learner cannot hold Milan back, only tell him to keep away.
- b23: the lesson's finding is a one-day reward in one factory; the scene is a month-long bonus. The key says only what was seen in one factory, after "may".
- b12: the Dutch "Vraag hoe melden nu voelt" is short; "hoe het nu is om te melden" is the longer form.
- b19: two of two blind readers took asking the manager as the first step, so that option became an untested claim to the manager and the item became `mc`.
- b36, b18: among the longer stems; check them on a phone.

## Blind round (23 Dec)

A reader without the key answered all 32 choice items without a chart: 31 agreed with the key. b19 differed and was changed; four Dutch phrases that had to be read twice were rewritten.

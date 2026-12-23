# Review: "Dit ken ik al" (level check), 23 December

Reviewed: c1b37c628 and 2e6dda29e, on branch `known-level`. Browser results and verdict at the end.

## What was asked

Eight questions per level (Basis, Werkkennis) per module. At least 7 right marks the lessons of that level done and opens the next level. No XP for them, a failed try again the next day, undo possible, lessons he did himself stay as they are.

## Findings, all fixed in this branch

| # | Weight | Finding | Fix |
|---|---|---|---|
| 1 | Medium | 22 more questions could not be answered without the lesson: its story, its exercise, what the app shows in it, or its own set of questions. | Read all 2180 eligible Dutch questions; the list `STORY_QUESTIONS` now has 25. A test checks that each id exists, that every level keeps at least twelve questions (nl and en), that every topic has some, and that the draw covers every topic. |
| 2 | Medium | A known lesson whose questions sat high in review showed as "owned": earned, while he never did it. | `levelState` gives "passed" for a known lesson. |
| 3 | Medium | A damaged stamp such as 1e308 could lock a lesson as known, or as undone, for good. | A stamp from the year 2100 on is no stamp; the merge uses the same rule as storage. |
| 4 | Low | After a miss the screen said nothing changes, but the questions do go into review. | The intro says the questions come back; the miss says his lessons stay as they were. Both languages. |
| 5 | Medium | The browser sections could not run: they opened `server.url`, which does not exist. | `server.base`; each outcome now runs in light and dark, with the two-tap undo and a check that nothing is recorded before the last answer. |

## Progress: lost or invented?

- A simulation of 1500 runs with three devices used the real code of version 791 next to the new code: lessons, checks, undos, syncs cut off halfway, going back to 791 and forward again, clocks up to three days wrong. 3388 marks, 363 undos, 5459 version changes. No lesson he did was lost, none was invented, XP never moved with a check, and all devices ended the same.
- Undo on the phone while the laptop goes on at Werkkennis: the work stays, Basis is open again.
- Known limit: when one device's clock runs days ahead and undoes there, a mark made on another device before it synced loses to that undo. He can take the check again.
- Known limit: version 791 shows a known lesson as not done. Nothing is lost.

## Mutations

38 deliberate breaks in known, joins, sync, storage, levelcheck, course, testrules, lookback, levelup, standing, pathmap and the screen. At first 13 were not noticed. Tests were added; now 37 are caught. The last one (the first of two cleanings of the attempts in sync.js) changes nothing, because the merge cleans them again.

## Every place that asks "is this lesson done?"

Counts a known lesson as done: next lesson, recommended module, resume, map and path, progress counts, tracks, standing, level tests, practice tests, topic rows. Only his own work counts: XP, perfect, medals, titles, badges, look back, grown notes, "nothing left" exercises (situation, say it), event preparation, the lesson count on the level-up.

## Stored data

`__proto__`, wrong types, huge numbers and markup in ids are dropped on load and on merge. The new screens put all text in as text nodes.

## On a 360 px phone

Looked at every screen in light and dark. No sideways scroll, tap targets of 44 px. Before: how many questions, how many right, no XP, the questions come back. During: no hints, no answers. After: the score, what is open or which lessons to visit, and every question with the right answer. The X, or a reload halfway, records nothing, and the same questions come back. The phone's back button leaves the app, as on every other screen. Fixed: after a pass the undo stood above the check for the next level, and the heading "Hier ging het mis" touched the buttons.

## Merging

- Development branch: two conflicts, both simple. `src/core/storage.js`: keep the import from `known.js` and the import with `ALL_SUBJECTS`. `sw.js`: keep both sides of SHELL.
- `home-b`: the same two conflicts (it now contains the development branch). The new start screen picks its lesson through functions that already count a known lesson as done; tried after a passed Basis in three modules.
- `deck-all`: only the development-branch conflicts above. `home-b` and `deck-all` conflict with each other in `scenes.js`, `sw.js` and `tests/perf-subject.test.js`, apart from this branch.
- After the merge: a lesson marked known still opens as a fresh stack, because its micro lessons are not done. That is intended.

## Verdict

Good to merge, after the checks have run again on the merged branch.

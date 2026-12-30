# Review: start screen design B (commits 85ed211a4, 0a9caa67a, f1fc7e609)

23 December. The development branch was merged in first (conflicts in `scenes.js`, `sw.js` and `tests/perf-subject.test.js`; `tests/scenes.test.js` now expects `SUBJECT_SCENES[m.subject] || FALLBACK_SCENE`). World knowledge shows nowhere.

Verdict: good to merge, with the fixes below.

## Findings and fixes

| # | Severity | Finding | Fix |
|---|---|---|---|
| 1 | Medium | A due plan follow-up was not reachable when a lesson of that subject was left halfway: the subject home puts the lesson first, and the start screen shows no plans. Speaking's home never showed one. | A quiet row "Heb je het gebruikt?" on the course homes and the speaking home (`planRow`), unless the today card already asks it. |
| 2 | Medium | "Je hebt 0 medailles en de titel Leerling" showed. | No line with zero medals; the stored note is cleared. |
| 3 | Low | A one-line title stood far from the subject's name. | The room for a second line is held by an unseen twin below the title and module line; nothing moves when the title arrives. |
| 4 | Low | The microphone could not be read at 68 px. | Crop of 220 px around it, from `specs/look-and-feel/scenes/speak.jpg`. |
| 5 | Low | The flame's number had no name for a screen reader. | `role="img"` with "12 dagen op rij". |
| 6 | Low | Two imports left unused. | Removed. |

## Reachable within two taps from the start screen

- Plan follow-up: the subject's picture, then the today card or the row under it.
- Due reflection: Spreken, then the row "real week" near the foot of the speaking home; or Instellingen, then "Mijn echte week". The start screen itself does not say that one waits.

## Next-lesson rule

Checked (code and `tests/startnext.test.js`): a lesson left halfway comes back; a finished subject passes to the next; everything finished and speaking done today gives the calm card; a visitor gets today's drill; only speaking done keeps speaking; coming modules have no lessons; a lesson id that no longer exists is ignored; no time limit on resuming. The button opens the lesson and closing it returns to the start screen.

Choices to know, left as built:
- The subject worked in last wins, so a lesson left halfway in another subject waits there.
- A coming real event (rehearsal) shows on the start screen only when speaking is the subject.

## Checked

360, 412, 430 and 1280 px, light and dark, nl and en, 130 percent text; no sideways scroll, small vertical scroll only at large text; all buttons 44 px or more; keyboard focus visible; no animation under reduced motion; no console or content-policy errors; offline after first load; slow title and painting move nothing. "Mijn echte week" reads the same stored events as before.

## Merge notes

- `known-level`: conflicts in `src/core/storage.js` and `sw.js` only (those come from the development branch). `startNext` already treats a known lesson as done. Two gaps to decide: a level check does not count as work in that subject (`lastWorkedIn` does not read `known`), and someone who only did a check still gets the tour button.
- `deck-all`: the same two files only. After it, the course home's today card is a stack for every split lesson; the plan row stands under it. Its shelf and this start screen do not touch.
- The integrator bumps `CACHE` and `VERSION`: `brand/subjects/speak.webp` changed under the same name.

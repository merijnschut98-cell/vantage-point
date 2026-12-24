# Review of the hard cases: screens, storage, sync (24 December 2026)

Reviewed: branch `cases-ui` up to 2aecb18d0, merged with the development branch (v797). Both pilots were played in Dutch and English, on a good and a bad path, at 412 px; also at 360 px in dark and with all text at 130 percent. Verdict: can go live after the fixes below; all are in the branch, with tests.

## Findings and fixes

| Severity | Finding | Fix |
|---|---|---|
| Serious | The line "swipe on to choose this" stood under the options. On most step cards it was out of sight at the moment he tapped, so a swipe made the choice final without warning. | The line stands in the bottom row between the arrows, which stays in sight. |
| Medium | 40 strange ids of the right shape could push a real case of a newer app out of an older app. Broken records took a place too, a merge could hold 80, and the order of the row decided. | Cases this app knows have no cap. Of the others only well-formed records count, finished plays first, then the id; the cap also holds after a merge. |
| Medium | A stored count of 9999 plays became 10000 at the next finish, which is no valid count: the case read as never played and gave XP again. | The count stops at 9998. The case still plays. |
| Medium | "Opent als je Als je vastzit hebt afgerond" cannot be read. | "Opent als je de module “Als je vastzit” hebt afgerond"; the same quotes in "Komt later, in". |
| Medium | Nothing said how a case works. | One line on the card with the people: the number of steps, often more than one reasonable answer, the judgement comes at the end. |
| Small | The grey pill: the bar "Beantwoord eerst de vraag" lost its text and then faded out, empty, over the card. It came after a swipe without a choice, in every card stack. | An empty bar is hidden at once, and an answer removes the message (`reelpager.js`, `styles.css`). |
| Small | A sliver of text under the bottom row at a fractional pixel ratio, in every card stack. | The row covers one pixel more. |
| Small | The lesson of a step stood after the folded options; his own choice could stand second. | Own choice, strong option, the lesson, then the fold. |
| Small | The dossier repeated the two answers that stood on the same card. "Op het werk" lay below the fold of a long card. | The dossier starts one card later. "Op het werk" stands with the takeaways. |
| Small | The one-time swipe hint never showed on the first card of a case. | It does. |
| Text | "Ze slaan af" (pumps); Anouk and Wim without saying who they are; "your own project lead" while he leads the project; "the new moulds have been scrapped". | Repaired in both languages. No option, tier or flag changed, so `v` and the locks stay. |

## What was checked and is right

- **Storage and sync.** Hostile and broken records through load, backup, cloud and restore; three devices in every order; the old app writing a stale copy; half a run of an older and of a newer case version; a clock five years ahead (the earliest first play wins, so the true one stays). XP, badges and streak once, also with a second tab or a run that was finished elsewhere.
- **Final by turning the card.** Until the turn he can change his mind, also after looking at an earlier card. After it the earlier card shows his choice, closed, with "Deze keuze staat vast". It shows no tier, also after the end.
- **Two harmful choices.** Every path of both cases is scored in `tests/cases.test.js`: with two or more never "Verdedigbaar", with one never strong. The screen test plays both.
- **Nothing given away.** The step card is drawn from `stepView` only; the browser check searches the text of every step for the labels.
- **Leaks.** Nothing on the start screen; no question in spaced review; a case earns no medal. "I know this already" counts for opening.
- **Cards rule.** Tap, swipe, small arrows, no filled button. Arrow keys work. Choices are `aria-pressed`, marked with a word and a tick as well as a border.

## For the integrator: the back gesture

The case screen has the normal cross (`.round-top .icon-btn`), which branch `back-gesture` presses for "back". A case also opens from a module (depth 2), so add `case: 3` to `DEPTH` in `src/ui/backnav.js`; an unlisted screen counts as 2. Back leaves the case; the run is saved after every step. Both branches touch `src/ui/reelpager.js`.

## For the next nine cases

1. A step card has room for about 60 words of scene and quotes before the options leave the screen. The fourth step of the pump case is the limit.
2. Name the new person where he first speaks, and say who somebody is when he is not on the card with the people.
3. Different questions per step ("Wat adviseer je over die 600 pompen?"): in the review the question is the only heading.
4. Two best options in an ask step make a long review card; three is too many.
5. The harmful option should sound organised ("with rules, on a tally sheet"). That is what makes the pilots work.
6. Give every harmful choice an ending that he can trace to it without the review.
7. Read the text aloud in both languages; check the role of the learner in every line.

## Not checked

No real phone and no real screen reader. The facts and tiers were reviewed earlier (`cases-pilot-review.md`) and not opened again.

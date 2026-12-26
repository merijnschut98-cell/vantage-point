# Review: the roomy lesson card (`CARD_ROOM`)

24 December 2026, branch `card-room`. Merijn chooses between 'now', 'A' (recommended) and 'B' in `src/core/reel.js`.

**26 December: variant A was chosen and the switch is gone.** `CARD_ROOM`, 'now' and 'B' below describe the state at the time of this review.

## Verdict

- **'now'**: the html of the seven screens compared (read card with painting, terms, chart, table, turned question, English, on its side) is the same, byte for byte, as on the development branch; the pictures differ by at most one pixel by a shade.
- **A**: can go live.
- **B**: can go live. Under the text nothing says that the two questions in the bottom row belong to it; A is clearer.

## Found and repaired

1. **Serious.** The tap area of the progress line (44 px) lay over the place line and the lower edge of the title: a tap there jumped back to a finished micro lesson. It now starts at the line and ends at the card's edge (24 px high, the whole width of the stretch). That is under our 44 px, on purpose: there is no free 44 px without covering words or the card, and the trail behind the cross offers the same jump at full size.
2. **Serious.** 'now' was not today's html: the why button had two extra spans, on the deck and in the old step-by-step flow. The plain button is back; the roomy card passes its own label.
3. **Medium.** At 360 px, 301 of 832 Dutch titles were cut with "…", at 320 px 436. A title now gets two lines from 700 px window height, and a tap on the title or the place shows all of both, on every size.
4. **Medium.** English showed only "Why" under 480 px. Now "Why is that?" in A and "Why?" in B; Dutch keeps "Waarom werkt het zo?" in A and gets "Waarom?" in B.
5. **Medium.** The card's height was measured once and at a window resize. A status bar inset that comes late, or a title that unfolds, would have pushed the lower edge out of view. A ResizeObserver on the header measures again.
6. Small. A camera hole at the side (phone on its side): the header keeps clear of it (left and right insets).
7. Small. A chart card at 320 px had lost its narrower side margin, so its text was smaller than before.
8. Small. A figure or table that scrolls under the bottom row showed as slivers left and right of it (also in 'now', not changed there). In A and B the row runs from edge to edge.
9. Small. On its side the painting filled the whole card; it is at most 36 percent of the window height now.

## Removing the loser

The switch costs one class name and a few conditions; nothing is loaded for it. Every place: `grep -rn "CARD_ROOM\|roomClass\|room-b\|row-folds\|whyShort\|whyDeck" src styles.css tests e2e`.

- **A wins:** in `src/ui/lesson.js` delete the block "CARD_ROOM B: the folds' buttons go down" in `build()` and the `'whyShort'` branch in `whyWord`; `whyShort` twice in `src/i18n.js`; in `styles.css` every rule with `.room-b` or `.row-folds` and the comment "B:" above them. `roomClass` then gives 'room' always; the 'now' conditions can go in a later round.
- **B wins:** delete only the `'whyDeck'` branch and its two texts. B is built on A, so A's css stays.
- **'now' wins:** revert the branch: `roomHeader`, `panelScroll` and `showPanel` in `src/ui/reelpager.js`, the css from "The roomy card" to "Wereld nu", the conditions in `lesson.js`, `casescreen.js` and `nowpack.js`, the two texts and `tests/cardroom.test.js`.

## Together with split-cards

At its head f85daf31b the branch merges without a conflict (`git merge-tree`), and the unit tests for the cards, the reel, split examples and card length pass on the merged files. Both touch `teachNodes` / `exampleContent` in `lesson.js` and `reelCards` in `reel.js`, on different lines. If split-cards changes the import line of `reel.js` in `lesson.js` again, keep the names of both.

## Checks

- Unit tests, `validate.js` and `shellcheck.sh`: green. The card tests also pass with the constant on 'now' and 'B'.
- A: `look`, `framed`, `back` and `smoke` (180 steps) green. `micro`: all green except our own new check of the tap area, which was wrong about the header's height; repaired, and the deck, why and hard case sections run again.
- B: `micro` green after three expectations in the suite learned that the two questions may stand in the bottom row.
- Looked at in A: every card kind at 360 x 740 and 320 x 640; a choice of them at 360 x 560, 740 x 360, 360 x 400 (the room a keyboard leaves), text at 130 percent, dark and English; "Wereld nu" with the sample pack; status and gesture bar insets of 32 and 24 px, also changing while a card is up.

## Not checked

- A real phone: the Samsung keyboard, the gesture bar and the installed app. The insets were simulated.
- iPhone and Samsung Internet.

## Second review, 26 December (variant A as the card)

Repaired: the box around the card could scroll 12 px, so a focused field pushed the card under the header and it stayed there (`overflow: clip`); on a laptop the header was wider than the card; the keyboard ring was covered by the bottom row; Ken lay over the card's edge when no painting could load. The practice test, Ophalen, the level check and the speaking round keep their old header and card size.

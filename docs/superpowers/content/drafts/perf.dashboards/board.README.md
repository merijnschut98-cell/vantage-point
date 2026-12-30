# perf.dashboards B4 `board` (Het bord in gebruik / The board in use): draft

Four lessons, one per level: `readboard` (Basis), `board` (Werkkennis, the old `pm.perform.board`), `alive` (Gevorderd), `story` (Expert). Files: `board.nl.js`, `board.en.js`, `board.pictures.js`. Not wired, no bank items. All cases and numbers are made up and marked as such. The only calculation is the old `r0`; no gap questions.

Pictures: `readboard.board` (table), `board.hours` (table), `alive.dying` (table), `story.titles` (line, the same series in two panels with two titles).

## The carried lesson: what happened to each slot

| Slot | Result |
|---|---|
| pre | unchanged, both languages |
| r0 (number, 25 planned parts) | unchanged; part `hourly`. The card there says how the plan follows from working minutes and takt |
| r1 (SQDC) | unchanged; part `minute`, where one line repeats the four words |
| r2 (red day without a note) | unchanged; part `red` |
| r3 (filled in by hand) | unchanged; part `hourly` |
| r4 | new (two notes swapped on someone else's board: an hour and a weekly figure), because the sharper rule for red is new teaching |
| r5 | new (a manager who comes and reads but does nothing with the reasons), because part `leaders` needs a recall question |
| r6 (best) | new (errors per employee with names), because part `wrong` needs one |
| c0 to c3 | new practice questions; c0 tests the one-minute rule with a passer-by |

- `gist`, `title`, `said`, `sayIt` and the whole situation with pushback: unchanged, both languages.
- Terms: the second term stays "Prestatiebord" / "Performance board", so `pm.perform.board#1` in the `pm.field.people` film only needs the new lesson id. "SQDC" moved to `readboard`; "Takt" took its place.
- The description of what is on a board moved to `readboard`; screens against whiteboards moved to `alive`.
- Worked example: every missed hour now has a reason (the old one had one of three). The housings now arrive at 9:04, not 9:20: with 9:20 the 27 units after nine could not be made. The action is justified by "third time this week". The team lead calls at 8:45, when the cell stands still.
- The index needs 7 recall questions for this lesson.

## Bank quotes (proposal, section 6)

Checked by script, nl and en: the quote of `b31` is in `readboard`; the quotes of `b32` and `b33` are still in `board`.

## Sources

No new study or law. Mann (*Creating a Lean Culture*) is carried over from the live lesson, evidence C, not reopened. "About a minute" is marked as a rule of thumb. Takt in one line with a link. The rule for red is the short version from `reviews/perf-variation-signal-review.md`, split over two blocks, with "ongeveer tien punten" and the note "binnen de gewone schommeling, deze week geen actie"; the serious event stands alone. Screens against whiteboards is marked as experience, not hard evidence. Von Haartman (2023) is left out: only the abstract was seen and it did not measure performance. Knaflic is not named.

## Numbers

- Board of `readboard`: quality 5 against 2 and delivery 46 against 50 are red; overtime 4 against at most 6 is not.
- Hours: 60/1.5 = 40, 45/1.5 = 30; 38 + 29 + 27 = 94 of 110, 16 behind. After a start at 9:04, less a 15-minute break, there are 41 minutes, so 27.3 units.
- `story`: 82, 83, 84, 86, 88, 89 against 90. South (about a sixth of the work) 85 to 74 fits the total if the other two go from about 81 to 92.

## Choices and doubts

- Part title "Elk rood: actie of notitie" (approved in review, now also in the proposal): "Bij elk rood een actie of notitie" has seven words and the validator allows six.
- Part title "Het uur-per-uurbord" (approved in review, now also in the proposal): the word of the live lesson, its questions and `eng.industry40.floor`.
- `readboard`: "number and plan" are one column ("Stand" / "Status") with the trend, because four columns broke words on 320 px. The `board` table joins plan and actual for the same reason.
- The reading order and the trend words (rising, falling, steady / loopt op, daalt, blijft gelijk) are marked in the lesson as habits from practice. The red/word rule is craft.
- The kept situation in `board` is about screens; screens are now taught in `alive`. It was kept because it tests steering, not the form.
- `alive` r1 is near `eng.industry40.floor` (automate the count, reasons by hand) but asks what that lesson does not: two reasons that differ.
- `board` r4 and r5 were changed after review, away from `perf.variation.signals` and bank item `b32`. A new bank item must not reuse the hours 40/38, 40/29, 30/27, the swapped notes (r4) or team South.
- Links by title to drafts: "Een teambord lezen", "Waar leg je de actiegrens?", "Signaal en ruis in het overleg", "Van wie is dit dashboard?", "Wie is eigenaar van de definitie?", "De vergelijking die de directie maakt", "Kiezen en schrappen", "Afwijkingen laten zien", "Als het bord een schandpaal wordt".
- Links by title to live lessons or other drafts added after review: "Eerlijke status", "Tien minuten aan het bord", "Wat leeft waar: werktool en systeem van vastlegging".
- Terms defined here: Teambord, SQDC, Trend, Afwijkend, Dagelijkse sturing, Prestatiebord, Takt, Uur-per-uurbord, Visuele sturing, Muurbord, Mengvorm, Dood bord, Boodschaptitel, Directievraag.

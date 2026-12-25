# Review: World knowledge opens with Money (branch world-open)

24 December 2026. Reviewed: c6e0576b9, e9c249c2f, 3f4a8a123, b829a2bbc, on top of v797 with the back gesture. The branch waits for Merijn's yes and is not merged into the development branch.

**Verdict: ready for Merijn's yes.** Nothing of an existing learner is lost or changed by opening. Two things could be better first, neither blocks: the two paintings, and the choice below about "0 van 96 lessen".

## Findings

No blocking finding.

| Weight | Finding | Status |
|---|---|---|
| Important | With an empty news index the World home kept a 74 px place and then said "Wereld nu: het volgende pack komt eraan". | Fixed: no card, no line, no place. The same when every item has expired. With a live pack the place is kept as soon as the index is in. A test holds the index empty. |
| Important | The welcome and tour line promised power, places and history, which are not there. | Fixed: "Hoe geld en de economie werken. Er komt meer bij." A test holds it while modules are still to come. |
| Important | Someone who had finished everything and spoke today got a second speaking drill instead of the calm card, every day, and never the new subject. | Fixed: when one never opened subject is all that is left, its first lesson comes after today's speaking. |
| Minor | The tabs had five different widths in two rows. | Fixed: two equal, three equal; a longer word takes more. |
| Minor | At 130 percent text and under 400 px the names under the round pictures touched. | Fixed: 4 px between them. |
| Minor | The two zones of the World map had no colour, on the map and on the tour. | Fixed, with the colours of the first two Performance zones. |
| Minor | "Er zijn geen nieuwe lessen meer" on the calm card, while modules are still to come. | Fixed: "Er staan nu geen nieuwe lessen klaar." |
| Minor | One hint in `world.money.burden` was not Dutch ("Welke ... dan het andere"). | Fixed. |
| Minor | The rollback test knew nothing of v797's stored fields. | Added: the rating for speaking gold and a news item read. |
| Open | The mountain shows twice on the World home (standing panel and lesson card) and once more in the round picture. | Acceptable for a short time. The header painting removes the second one, so ask for that one first. |
| Open | At 320 px with 130 percent text in English the fifth round picture is almost out of view. It slides, and the tab bar has it. | Left. |

## "0 van 96 lessen": follows Performance

The ruling was: count open lessons only, unless other subjects with coming modules do otherwise. They do. Performance has one of eight modules open and says "0 van 116"; titles are measured against the same total, and tests hold both (`perf-coming-count.test.js`). The reason: a stored title never goes down, so counting 16 lessons would give Meester for one module. World knowledge therefore keeps 96. The map and the module list count open lessons only (0/16). The title card never asks for more than the open modules can give. If Merijn wants 16 in the standing line, change it for all subjects at once, and leave the titles alone.

The tour also counts places on the map (6 modules, 16 lessons), as it does for Performance (8 modules, 16 lessons).

## What an existing learner notices

- A fifth round picture on the start screen. The other four are 64 px instead of 68.
- The tab bar of every subject is two rows on a phone instead of one, so everything below it moves down by about 51 px.
- "Vijf vakken" on the tour, a World card there, and Money in the list of My real week.
- Unchanged: the next lesson, streak, daily goal, level, XP, titles, medals, badges, reminders, weekly look, waiting reviews and practice tests. The full-moon badge stays with Engineering and Projects.
- Only someone who had finished every lesson sees another start card. Before: "Alles af voor nu". Now: today's drill, and once that is done "Geld en prijzen". Acceptable: there is something new, it comes after the speaking and nothing is marked as late. The calm card is back once Money is finished.

## Going back

Safe to v792 and later, for a phone that goes back and for a second phone that has not updated. Lessons, medal, title, reviews, streak and XP stay on the phone and in the cloud. v792 does not know the rating for speaking gold or the level checks, but keeps them as they are; an older rating it still holds is corrected at the next sync of a newer phone. The branch changes nothing in `storage.js`, `sync.js`, `spoken.js` or `now.js`, so v797 itself reads the state with the same code. **Never go back below v792:** World work that has not synced would be lost on that phone.

## Leaks

The five coming modules: no button, no lesson, no "Dit ken ik al", no place in My real week, no title or medal, and never the next step (`worldsubject`, `perf-coming-ui`, `perf-coming-count`). News: the index is empty, the card draws nothing, and only the World home asks for it.

## The two lessons, read on the screen

- `world.money.money`: begins at the till, short cards, every question fits its card, both charts are readable. Good first lesson. The lesson card on the home shows the topic's name ("Geld en inflatie") and the lesson its own title ("Geld en prijzen"), as in every module.
- `world.money.burden`: eight parts and by far the densest lesson, as fits Expert. The text on Reinhart and Rogoff and on the pension is balanced. The pension date says "stand december 2026"; the module's `checkBy` is 1 March 2027. It is a reading tip for Merijn only; the app starts at Basis.

## Checks

`npm test` 3139 passed, 0 failed; `validate.js` and `shellcheck.sh` clean; browser suites look, back and smoke (176 steps) pass. Micro: one check failed, "a drag on the film card's video is the video's", the one that fails now and then on every branch. Start screen, World home, welcome and module screen measured at 320, 360 and 412 px, nl and en, light and dark, text at 100 and 130 percent: nothing runs off the side and no name is cut. The tour at 360 and 412 px, at 100 percent.

## The day itself

1. Merijn says yes. Merge the development branch into `world-open` once more and run all checks.
2. Merge `world-open` into the development branch. Nothing else in the same push, so that going back is one step. A first news pack comes in a later push.
3. Bump `CACHE` in `sw.js` and `VERSION` in `src/core/version.js`. `brand/subjects/world.webp` is already in `SHELL`.
4. Push after `npm test`, `validate.js` and `shellcheck.sh`.
5. Watch on Merijn's phone: the new version number, five round pictures in one row, the World home without a news card, the first part of "Geld en prijzen", one sync, then the same progress on a second device.
6. Way back: revert the merge commit (`git revert -m 1`), bump `CACHE` and `VERSION` again (never down) and push. That is v797 with a new number. Progress in Money stays stored and shows again when the subject reopens. To merge the branch again later, first revert the revert.
7. Paintings: header first, then the round picture (`docs/superpowers/content/briefs/world-paintings.md`).
8. When a second module opens, change `welcomeSubject_world` and its test in `tests/worldsubject.test.js`: both name Money only.

## Again on the newest app (25 December, branch world-release)

The branch is merged with the app of v813 and later (subject page with cards that turn, contents page per module, everything in cards). What changed against the text above:

- The World home has two theme cards. "Hoe de wereld werkt" is muted and says "Komt nog"; "Geld, macht en bedrijven" turns to Geld en economie (open) and three modules to come. No date anywhere. Without a painting each card shows its icon on a tinted field.
- The mountain panel, the drawn map and the module list are gone from the subject page; the zone colours are only on the tour now.
- Repaired: at twice the text size "Wereldkennis" ran off the subject page and was cut without a hyphen on the start screen; with five subjects the first button of the welcome fell off a phone of 740 px high.
- Going back is now tested against v792 and v812 (both frozen), with plans, practice tests, level checks, reviews skipped, a line half typed, a test not handed in and a backup file.
- The way back is still the revert of the merge into the development branch with a higher version number, so the code is that of the release before it.

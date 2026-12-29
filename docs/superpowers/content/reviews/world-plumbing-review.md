# Review: groundwork for World knowledge (branch world-plumbing)

23 December 2026. Reviewed: 4b53d5cc5, 698da1064, f028c0241, 91131addf, against c6172e579. Design: `2026-12-18-the-world-design.md` section 5 and steps 1 and 2 of section 8; `2026-12-23-world-history-design.md` for the history module.

**Verdict: ready to merge after the fixes below.** No progress is lost in any order tested, and nothing of the subject is on screen. The history topics wait for Merijn's approval and stay `coming`.

## Findings

No blocking finding.

| Weight | Finding | Status |
|---|---|---|
| Important | The history module had topics of its own (farmers to empires, colonies, industry, twentieth century) and stood in the first zone. | Fixed: the four topics of the history design, last in the zone "Geld, macht en bedrijven"; map, field, track, blurbs and introduction follow. |
| Important | After the merge with home-b, `tests/scenes.test.js` fails: world modules have no subject painting yet. | At the merge, see below. |
| Minor | The number of waiting reviews on the start screen counted subjects that are not on screen. Zero today, because every world module is still to come, but wrong as soon as content exists before the subject opens. | Fixed: it counts the subjects on the bar. |
| Minor | The test against own subject lists only saw lists of three or more, so the list of two in `badges.js` was missed. | Fixed: it sees two or more, and chains of conditions, with the known exceptions named. |
| Minor | Only one older version was tested against the new one, in one order. | Fixed: `tests/world-order.test.js`. |
| Minor | Several sentences were not natural Dutch or English ("de telefoon gebruik je", "starts about tariffs", "wie daaraan kan draaien"). | Fixed. |
| Minor | The round painting asked for a globe on a plain paper background with a wooden stand. The other four pictures fill their circle; this one would look empty and lose its detail at 64 px. The header had its harbour at the side, which a phone cuts off. | Fixed in the prompts. |
| Minor | The comment said that one word opens the subject. The start screen of home-b also needs two pictures. | Fixed: comment and a test. |

## Storage and sync

- The frozen client is the live code: `idalias.js`, `storage.js` and `sync.js` are equal to c6172e579 apart from the import paths, and those files and the ones they import are the same in release 791 (6abdf41a1). It imports the current `joins.js`, `micro.js` and content index, as the older frozen clients do. A later change there also changes the frozen client.
- `world-order.test.js` plays 150 random runs of 40 steps with two phones on this version, one on 791 and one on 791, the version before the perf move, or the one before micro lessons. Syncs are cut off before or after the write; phones reload and leave. Every lesson, medal, session and review box is in the row at the end, and no world lesson ever leaves the row.
- An older app drops `courses.world` from its own phone when it reloads. The row keeps it.
- Rollback of this release: the older load drops an empty record, and coming forward again gives the same state. **After the subject opens, never roll back to 791 or older:** world work on a phone that has not synced yet would be lost there. Rolling back to this release is safe. For the same reason, open the subject at least one release after this one.
- Every row gains one empty `courses.world`, under 150 bytes, once; it does not grow. It is not strictly needed and could wait until there is progress. It stays, because leaving it out means a special case in every push, for a gain nobody notices, and perf went live the same way.

## A hidden subject

Checked: subject bar, start screen, tour, welcome, My real week, glossary, map, settings, progress, titles, medals, badges, streak, due list, practice tests, plans, scripts, the film kit. None shows it. The glossary search and the plan and test lists work per subject. A remembered choice or a link to a world module goes to the start screen. The title rules give no rank without a passed lesson. The full-moon badge is about Engineering and Projects only, as before; the design adds World once it has a bank.

## Load cost

The first screen loads 142 files instead of 141: 8.5 kB more source, 2.9 kB zipped, on 560 kB (0.5 percent). The introductions (5.8 kB more) load only when a module screen opens. `openers.world.js` loads only with a lesson of the subject.

## Security

`__proto__` and `constructor` as subject, title or course name in stored or synced data are ignored, and no prototype changes (new test). A world title is stored as a rank number and a time only. No text from storage reaches the screen in this change.

## Mutations

Sixteen rules broken on purpose, sixteen caught: load without the world record; title whitelist; remembered-subject whitelist; row cleaner drops an unknown subject; the local lessons overwrite the row; title copy for perf only; push without `courses.world`; world on the bar; shown subjects ignore the bar; hidden home opens; tour lists all; start total counts hidden ones; unsafe keys allowed; a rank without lessons; world review boxes dropped; a place missing on the phone map.

## At the merge with home-b

Tried on a scratch copy of the merged tree.

1. One conflict, `tests/perf-subject.test.js`: keep `ALL_SUBJECTS: SUBJECTS` in the first import and `homeSubject, startNext` in the second.
2. `tests/scenes.test.js`: expect `SUBJECT_SCENES[m.subject] || FALLBACK_SCENE` (the mountain) for a module of a subject without a painting. It is the only failing test.
3. `src/core/today.js`, `src/ui/flairui.js`, `src/i18n.js` and `sw.js` merge by themselves. Bump `CACHE` and `VERSION` with the push.

Merging with the development branch gives no conflict.

## To open the subject later

`'world'` in `SUBJECT_BAR`; both paintings and their lines in `scenes.js`; `badges.js` once there is a bank; and the tests that pin four subjects.

## To look at in a browser (not done here)

- The start screen, bar, tour and welcome list look the same as before.
- The world map, wide and at 390, 360 and 320 px, with four places in the second zone (`e2e/mapfit.mjs`). The drawings are borrowed: a signpost for Earth and map, stacked papers for history.
- With the subject opened in a test build: five tabs in the bar and five round pictures at 390 px.
- A phone with an existing account: one sync after the update, progress unchanged.

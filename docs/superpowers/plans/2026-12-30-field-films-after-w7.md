# The field films after Performance wave 7

Wave 7 takes the module `pm.perform` (Sturen op prestaties) out of Projecten. Four field films still know it. Nothing is rebuilt for the release; this is the list for the next render (question Q3 in `2026-12-23-perf-wiring.md`).

**On release day.** Under "Over deze module" of the four modules of the field Mensen en invloed one line by the film says where the last station went (`filmNote` in `src/content/courses/index.js`). The fallback text and the lessons themselves name no fifth station. The other three films need no line: they say nothing about the module, only their map shows it.

## pm.field.people: narration, page and map

| Where | Now | Becomes |
|---|---|---|
| nl 0:09, 1:44 | "Daar zijn vijf stations voor." "De vijf stations van de mensenkant liggen op een rij." | vier |
| nl 1:09 | "Het vierde station is Projecten leiden buiten je vakgebied." | "Het laatste station is ..." |
| nl 1:27 to 1:44 | "Het laatste station is Sturen op prestaties." up to and including "Zonder dit krijg je een muur vol cijfers die niemand leest." | out, the whole scene |
| nl 2:01, 2:06 | "Dan Projecten leiden buiten je vakgebied, ..." "Tot slot Sturen op prestaties, voor cijfers, doelen en het gesprek." | "Tot slot Projecten leiden buiten je vakgebied, ..."; the second sentence out |
| en 0:11, 1:55 | "There are five stations for that." "The five stations of the people side lie in a row." | four |
| en 1:16 | "The fourth station is Leading projects outside your field." | "The last station is ..." |
| en 1:37 to 1:55 | "The last station is Performance management." up to and including "Without this you get a wall of numbers nobody reads." | out, the whole scene |
| en 2:14, 2:21 | "Then Leading projects outside your field, ..." "Finally Performance management, for numbers, targets and the conversation." | "Finally Leading projects outside your field, ..."; the second sentence out |

- Subtitles (`.nl.vtt`, `.en.vtt`) and the short captions on the page carry the same sentences; they follow from the build.
- Build script `films/pm.field.people/build.mjs`: `pm.perform` out of `ROAD` (until then the build stops at the check that `ROAD` equals the field), scene s6 with its `has(...)` checks, `TOOL_LINKS` and `restoreToolLinks`, the last entry of `MAPS`, the label "five stations"; `stage.js`: the drawing of s6 and five stations to four in s1.
- With s6 go the two term links by old ids, `pm.perform.tree#0` and `pm.perform.board#1`. The map is drawn again without the place `pm.perform`.
- Render nl and en again, then the subtitles, the poster and `manifest.json`; Merijn uploads both MP4s. Then take `filmNote` and its test away.

## pm.field.portfolio, pm.field.lifecycle, pm.field.it: only the map

Page, narration and subtitles in nl and en name nothing of `pm.perform`. The map shows the place "Sturen op prestaties" / "Performance management". The map comes from `src/content/courses/maps/pm.js`, so building and rendering again is enough, with no text to change. It can wait until these films are rendered for another reason.

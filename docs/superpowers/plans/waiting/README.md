# State on 30 December 2026, after the round-up

Merijn asked to round up on 30 December. Nothing new is started until he says so.

## Performance waves
- All seven had their final review. Branches perf-w1 to perf-w7 on the cloud machine; everything together is on GitHub in `claude/perf-waves` (9e5b1845b).
- Commits: w1 070af3ef6, w2 29371f05c, w3 ff64aafca, w4 e0acbec18, w5 e18e49bcf, w6 af519b826, w7 277f5ea5b. The commits are in the history of the backup branch, so the branches can be made again from it.
- All browser suites passed on w1 (56be29f72, before its last test and runbook commits), w2, w3, w4 and w5. Still to run in full: w6 and w7.
- Release from 4 January 2027, one a day at most, after he opened the one before. Steps: `docs/superpowers/plans/2026-12-30-perf-release-runbook.md` on those branches. Update 829 is in between, so wave 1 starts with `OLD=829; X=830`, and this branch is merged with the wave first.
- Before wave 7: the page of the Autoriteit Persoonsgegevens on sick leave, opened in a normal browser (it refuses our reader).

## Films
- `film-strength-fix.patch`: goes into a release only after Merijn has uploaded the two strength films. Checksums:
  - `ea41a6fee71c42d573e9d90e0d34cf77ebe3351ead249af5d19eabebd04b8078  films-out/eng.mechanics.strength/en.mp4`
  - `a5457ca0a47a9a9444a8d9ff31628872f05c768d213740b180c297a4fd4e2c82  films-out/eng.mechanics.strength/nl.mp4`
- `film-robotbasics.patch`: page, subtitles and lesson text that belong to the 3D robot film; in a release only after the upload of both languages. The film's source is in `films-3d/robotbasics`.
- Both films went to Merijn in one zip on 30 December (`films-out.zip`). Checksums of the robot film:
  - `9866f969c8e120b5dd63ec8f0accd180cba7b81d064b52f966ca3185b5cbfeab  films-out/eng.lines.robotbasics/en.mp4`
  - `3eefe024596cfa974e8fb68dcf8c7e4b0eccad868838fe124618f95d48a08bed  films-out/eng.lines.robotbasics/nl.mp4`
- After the upload of the robot film the subtitles beside this file (`eng.lines.robotbasics.nl.vtt` and `eng.lines.robotbasics.en.vtt`) replace those in `src/content/courses/films/`: they have the times of the new voice.
- Apply with `git apply docs/superpowers/plans/waiting/<name>.patch`, run the tests, then remove the patch here.

## Waiting for his answer
- The eleven questions of 29 December (interviews, data model, war lessons, wars of today, Hungary, and the speaking practice). "All A" is all recommendations and the go for building the speaking practice.
- The film about people in the field: keep it with the line next to it (recommended), or record it again.
- The cheat sheets on Intake and Capaciteit en flow: does he find what he needs within ten seconds.

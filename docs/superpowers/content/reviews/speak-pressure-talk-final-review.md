# Final review: Onder druk and Gesprek en luisteren go live (branch press-app)

24 Dec 2026. Reviewed: the code since v799, the text that had no reviewer yet, both practice tests against the final lessons, and both modules in the app.

**Verdict: both are ready to go live.** No blockers left. Opening commits: `5f067574b` (Onder druk), `79040da5e` (Gesprek en luisteren).

## Findings

### Important, fixed

1. **The phone spoke without saying so first.** In `blank`, `floor` and `loaded` the other person cuts in aloud, and in eight lessons of Gesprek en luisteren Start reads the line aloud. No card said the phone itself would talk. Above Start it now says: "Je telefoon praat hier hardop mee, ook als je niet tikt." Not shown when he reads along, or when the phone has no voice in his language.
2. **A double tap skipped a line or ended the take.** The next button stands where the last one stood. A tap within 0.35 seconds of a change does nothing now. This also holds for the Replies in the older modules.
3. **`steer` pointed at a lesson that comes later**, in Onder druk ("nam je het woord terug"). It would also have pointed at nothing if Onder druk were withdrawn. The sentence no longer names a lesson; a test guards it.
4. **`upward` gave its exercise away.** The card before the Reply showed the same half answer as the Reply ("tot de zomer loopt het door"), and the closing text repeated it. The second line is now a new half answer: money for two blocks of flats, the rest is up to the board.

### Minor, fixed

5. After a stopped or interrupted take the line he had asked to read stayed on screen, and Start did not speak it again. Starting again is now always afresh.
6. When the other person cut in, a screen reader read the line through the phone's voice. It now stays quiet, and has the line when the voice fails.
7. One opener (`defend` 4) read stiffly in Dutch.
8. Tests named the open modules in five places. They now follow the index, so a module can open or be withdrawn with one line.

### Read, nothing to change

The other nine closing texts, the other openers, both introductions, both set pieces, the changed cards in `blank`, `floor` and `loaded`. The overlap check found the openers sharing a few words with the one-line summary of their lesson, which is what they announce.

## Code

- Leaving, hiding the app, a call and a refused microphone end the voice, the timer and the microphone. A late cut-in cannot come.
- The microphone is muted before the first sound of the phone and 0.6 seconds after it; that stretch is cut out before anything is measured.
- All new text is drawn as text nodes. The voice log holds the same number fields as before; nothing new is synced.
- `pressure.js`: "goede vraag" no longer counts as acknowledging. The checklist is only shown after a round; no score, medal or stored round reads it.

## Practice tests

40 items each, two languages. Copy check, lint and the select-all order rule: no finding, no `lintOk`. All 160 source quotes stand in the final lessons.

## In the app

At 412 x 892 and at 360 px with text at 130 percent, with a fake microphone and voice: `visible`, `start`, `blank`, `floor`, `loaded`, `dontknow`, `summary`, `hook`, `worry`, `upward` and `steer` from start to finish, then the test (20 of 20, silver), the final recording rated 4, and gold. The cut-in came at 15 and 20 seconds. The microphone was muted at every line the phone spoke. The buttons stayed in view in every turn, also under a double tap. Drill rounds were passed with "Ik heb het hardop gezegd".

At 360 px and 130 percent the facts are partly under the buttons during the cut-in; a short scroll shows them.

## An existing learner

Compared with v799 on eight stored states: no medal, title, badge or XP is given or lost, and the total stays 80 lessons. Someone halfway another module keeps his next lesson. Someone who had finished the three open modules gets a next lesson again: Gesprek en luisteren, then Onder druk. A medal from the old drill groups stays on its row.

**Back to v799:** lessons, rating, medal and reviews of both modules survive a load and a sync there, and are back after the update.

## Withdrawing one

- **Gesprek en luisteren:** `git revert 79040da5e`. Clean, tried.
- **Onder druk alone:** its revert conflicts, because both write the same lines. Revert both, then run `node scripts/speakwire.mjs speak.talk --open` and put `speak.talk` back in the lists of `tests/speakmodules.test.js` and `tests/simpler.test.js`. Tried.

## Not checked

A real phone: how the Dutch voice sounds, the voice during a recording, a call during a recording, speech recognition, a screen reader. The repaired questions had no blind round. `CACHE` and `VERSION` are not bumped.

## Checks

- `npm test`: 3321 passed, 0 failed, 13 skipped. One earlier run on a busy machine had one failure whose name was not kept. Under load the Reply tests then failed now and then, because their taps came too close after each other; with more room they passed 40 runs out of 40.
- `validate.js`: passed. `lintquestions.js`: nothing in the Speaking modules. `shellcheck.sh`: ok.
- Browser: `voice`, `smoke`, `look`, `back` and `sync` passed. `micro` first failed on its Reply sections, where the test tapped "Klaar" within the new double-tap guard. After giving the test half a second its Reply sections passed, and so did the same sections in `smoke`; the whole of `micro` was not run again by itself.

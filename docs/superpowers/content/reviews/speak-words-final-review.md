# Final review: speak.words goes live (branch sw-words-wire)

23 Dec 2026. Reviewed: `git diff claude/improvisation-practice-game-voon91...f8189505d -- src sw.js styles.css tests e2e`. The fixes are in the commits after that one.

**Verdict: live, with the fixes below.** No blockers. Two important points on privacy, both fixed.

## Findings

### Important, fixed

1. **The text on the voice was not true for the drills.** The module introduction said that recordings stay on the phone. A drill uses the browser's speech recognition, and that service may send audio to the browser's maker. The card said only that the drill "can use the speech recognition of your phone". The introduction now speaks about recordings in a lesson, and the drill card says what the recognition may do, that Vantage Point sends no audio, and that typing is possible.
2. **A drill kept listening after switching to another app.** `src/ui/round.js` did nothing on `visibilitychange`. A round started from a lesson now closes the microphone, saves nothing, and comes back at its start with the reason. The screen stays on during such a round, so a dark screen does not end it. Test: `tests/drillmic.test.js`.

### Minor, fixed

3. **"I know this already".** The start and the passed result now say, for Speaking only, that this checks knowing and not saying. Two questions that need the lesson itself are out of the check: `speak.words.tone#r3` and `speak.words.spot#r3`. The other questions of Basis (18) and Werkkennis (21) stand on their own, the same ones in both languages.
4. **Text written while wiring.** Eleven of the twelve openers rewritten, nl and en. Changed lesson sentences: `leaveout`, `nuance`, `ask`, `swap`, `differ`, `feedback` (three), `askortell` and `badnews`. The bank quotes moved along where they cite such a sentence.
5. **Buttons.** Centred on all three cards (drill, reply, plain recording), so also in the live voice lessons.
6. **Left over from the merges.** A comment in `storage.js` stood above the wrong code; an empty `comingTopics` and a broken comment in `index.js`.

### Open, for the integrator

7. **A round of its own** (home, the daily session) still listens until its timer ends when the app is hidden. That was so before this branch and is left alone; it deserves the same fix.
8. **The order of the subject changes.** Someone who has done part of Voice now gets "What you say, Basis" as the next lesson before Voice at Werkkennis, because the subject goes level by level. This follows the existing rule; nothing is lost.
9. `CACHE` and `VERSION` are not bumped.

## The questions

**1. Merges.** `voicepart.js`: reply, deck and "no swipe while recording" are all there; leaving the card, closing and hiding release the microphone, the wake lock and the audio. `storage.js`, `validate.js` (`checkVoiceModule`: line count and kind for every module, a voice or drill part per lesson for Speaking) and `sw.js` hold both sides. The voice lessons: the voice suite is green.

**2. Progress and sync.** With the recorded state of someone with a speaking history: opening the module gives no medal, title, badge or XP and changes nothing. The whole module once gives silver; a part again gives no XP and no second medal. The development version, where this module is still "coming", and the frozen v18 app were put in between: lessons, reviews, medals, titles, XP and streak came back equal. The v18 case is now a test in `tests/speak-oldclient.test.js`. Leaving a drill halfway leads back to its card, with the part not done.

**3. Gold.** Until the spoken check exists, the practice test alone gives gold, and that medal stays. The design (`docs/superpowers/plans/2026-12-23-speak-gold-check.md`) is approved with corrections written into it: cleaner and merge defined, offered from silver on, the result text of the final test, the older phone, and the tests to write first.

## Not checked

A real phone: real speech recognition, a phone call during a drill, the phone's own voice in the reply exercise, and a screen reader.

## Checks

`npm test` 3020 passed, 0 failed, 2 skipped; `validate.js`, the question lint for this module and `shellcheck.sh` clean; `e2e/voice.mjs` green. `e2e/micro.mjs`: the first complete run, next to `npm test`, failed on one check outside this module ("a mouse drag on the video does not page", film card at 390 px). That section then passed four times on its own, and a second complete run was green (44 lines). The cause was not traced; the pager itself is not changed on this branch.

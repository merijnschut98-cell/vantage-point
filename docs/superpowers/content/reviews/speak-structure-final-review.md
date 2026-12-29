# Final review: speak.structure goes live (branch struct-app)

24 Dec 2026. Reviewed: the code of `ac24d6093`, `0317d9b91`, `c5ecac4f1`, `a303e4afa`, `8495c710c`, the text that had no reviewer yet, and the module in the app.

**Verdict: ready to go live.** No blockers. The opening is one commit, `66817c049`.

## Findings

### Important, fixed

1. **The app sent him away from "Wat je zegt".** Halfway that module the next lesson was the first one of "Hoe je het zegt", and Structuren Basis would have come in between as well, because a subject goes level by level. In Speaking a module he has begun is now finished first (`recommendedModule`, test in `tests/breadth.test.js`). The other subjects still go level by level.
2. **"Volgende zin" was cut off by the card's edge in `mt`, at 412 px and ordinary text too**, not only at 130 percent. While he talks the buttons now stay in view, the line he answers comes to the top, and the privacy line stands under the buttons. At 412 px the line, the facts and the buttons fit together. At 360 px and 130 percent the facts are one short scroll away.
3. **The lesson files were older than the drafts** after the last merge, so `tests/speakwire.test.js` failed. The script was run again.

### Minor, fixed

4. **Practice test:** nine wrong options reworded (the lint found seven items; two had a second option behind the first). No `lintOk`. The right answers did not change.
5. **Openers:** `story` 2 had a wrong word ("een die" for "een verhaal"); `explain` 2 said "hij" about nobody; `story` 4 promised that a group wants to act after a good story; `present` 4 now says "nastuurt". Both languages.
6. **Set piece: 105 seconds stays, the contract follows.** The task asks for about 90, and the recorder cuts off at its limit. The other two modules ask for about 60 and stop at 75.
7. **`speakwire.mjs`** wrote "undefined" into the app when an opener or a paragraph of the introduction was missing. It now stops.

### Read, nothing to change

The introduction, the set piece, the terms "wat, waar, vandaag" and "run over" (nl: "uitloop"), the two self-check items.

## Code

- `text` on a reply or free part is drawn as a text node; it comes from the content files only. The validator refuses markup and more than 40 words. No `innerHTML` in the changed code.
- `frameKnown` works at drill level 3: `tradeoff` shows its frame at once, `mt` still lets him choose.
- `speakwire.mjs`: a second run gives the same bytes, hidden and open. It refuses an unknown module, a module without drafts, a wrong flag, a missing or half practice test, and a missing text.
- The leak tests passed before the opening and are skipped now that the module is open.

## In the app

At 412 px and at 360 px with text at 130 percent, with a fake microphone: `first`, `prep`, `check`, `mt` and `tradeoff` from start to finish, with their recordings, replies and drills, and back from the drill to the lesson. Then the final test (20 of 20), silver, the final recording rated 4, and gold. The Speaking screen shows three open modules and two to come.

The drill round was started and shown; its end was called by the script, because a test browser has no speech recognition.

## An existing learner

Compared with v798 on the same stored states:

- Loading changes nothing. Opening gives no medal, title, badge or XP and takes none.
- The total of Speaking stays 80 lessons: the sixteen counted already as "to come". The title and what it still needs stay the same.
- The Structuren row can be tapped and shows 0/16. A medal from the old drill group stays on that row, before he has done a lesson.
- The next lesson may differ, see finding 1. The suggestion to take a practice test then comes less often: it appears between modules.
- Someone who had finished both open modules gets a next lesson again.

**Back to v798:** the lessons, test, rating, medal, reviews and XP of Structuren stay stored, are not shown, and are there again after the update. A sync through a v798 phone loses nothing.

## Open

- At 360 px and 130 percent the line with the streak at the top of the subject home is 22 px too wide. It is the shared header, not this module.
- The practice test has not had a blind round since its last repairs. The estimate is 11 of 40 by common sense; the goal is 10.
- `CACHE` and `VERSION` are not bumped.

## Not checked

A real phone: speech recognition, the phone's own voice in the reply exercise, a call during a recording, a screen reader.

## Checks

`npm test`: 3259 passed, 0 failed, 11 skipped (nine are the tests for the hidden module). `validate.js` and `shellcheck.sh` clean; the question lint has no finding in Speaking. Browser suites voice, micro, smoke, look, back and sync: green.

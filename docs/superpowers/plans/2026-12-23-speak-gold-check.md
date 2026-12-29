# Speaking gold: the spoken check (approved with corrections, 23 Dec; not built)

Ruling: gold in a Speaking module needs the practice test plus one spoken recording he judges himself; earned medals stay (10 Dec Q8 B; 23 Dec S5 a).

## Today

`medalFor` (src/core/flair.js) gives gold for silver plus the final test at 90 percent or more (or an old perfect module check). That holds for `speak.words` and `speak.voice`: no recording is asked. No part of the check exists: no screen, no stored field, no sync, no text.

## Design (own builder and review)

1. **Content.** One set piece per module, nl and en, next to the lessons, with 2 to 4 self-check items from `VOICE_CHECKS`. Voice: the 10 Dec set piece with its pictures shown. What you say: a 60 second update that ends in one clear request. The validator checks it as a `free` voice block, equal in both languages. A module without a set piece keeps today's rule.
2. **Screen.** On the module screen, under the practice test, one quiet line "Record your module piece", from silver on (gold is out of reach before that). It opens a screen of its own around `voicePart`: record, listen back, self-check, then one rating 1 to 5. The microphone rules of a lesson hold: released on leaving, on hiding and when another app takes it. Without a microphone: say it aloud and rate. No number is measured into the medal. No XP. A rating below 4 closes nothing: he may do it again at once.
3. **Store.** `courses.speak.spoken[moduleId] = { ts, rating }`. Numbers only: no audio, no transcript, no copy of his words.
   - One cleaner, `cleanSpoken`, used by storage.js (load) and sync.js (both sides): a plain object, ids of the form `speak.<name>`, at most 20 entries, `rating` an integer 1 to 5, `ts` checked as the other stamps are; anything else is dropped. An id this version does not know is kept, so that an older app does not wipe a newer module.
   - Merge per module: the higher rating wins; at the same rating the earlier `ts`. That gives the same answer in either order.
   - A lower rating later does not overwrite a higher one.
   - No database change: it travels in the state that already syncs.
4. **Rule.** In `medalFor`, the last line: gold needs `(check.perfect || final.best >= GOLD_PCT)` and, for a module with a set piece, `spoken.rating >= 4`. Otherwise silver. The order does not matter: `awardFlair` runs after the test and after the recording. A stored gold is never taken away (`awardFlair` and `mergeMedals` only raise). `courseStanding` needs no change: it takes the higher of the stored and the computed medal.
5. **Texts.** `medalHow_gold` for Speaking names both steps, the module screen says which one is still open, and the result of the final test (`testGoldReached`, src/ui/practicetest.js) may not say gold while the recording is missing: "Your test is good enough for gold. Now your recording."

## Accepted

A phone on an older version still gives gold for the test alone, and that medal then syncs and stays. This lasts until that phone has updated, and falls under "earned medals stay".

## Tests the builder writes first

- Test at 90 without a recording: silver. Then rating 4: gold, once. Rating 3: silver, and a later 5 gives gold.
- Recording first, test later: gold at the test.
- A gold stored before this version stays after load, after `awardFlair` and after a sync.
- `cleanSpoken` on a string, an array, `__proto__`, rating 9, 4.5 and "5", and 500 entries.
- Merge both ways round gives the same result; the older client of `tests/speak-oldclient.test.js` in between loses nothing for good.
- `eng`, `pm` and `lss` medals unchanged.
- In a browser: the microphone is released on leaving and on hiding, no request goes out, and it can be finished without a microphone.

Until it ships: gold comes from the practice test alone, and a medal earned that way stays.

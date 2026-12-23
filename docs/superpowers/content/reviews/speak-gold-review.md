# Review: the spoken gold check and the microphone (23 December 2026)

Design: `docs/superpowers/plans/2026-12-23-speak-gold-check.md`. Reviewed: commits 6916754d5 and f52f99468.

## Storage and sync

- `courses.speak.spoken` goes through `cleanSpoken` on load, on both sides of a merge and on a restore. Only a rating of 1 to 5 and a moment come through; strings, arrays, `__proto__`, extra fields and other subjects' ids are dropped.
- **Fixed.** The cap of 20 kept the first ids by alphabet, so a damaged row with 20 strange `speak.` ids pushed out his real rating. Modules that have the check now come first, in one fixed order, so a merge still gives the same answer either way round.
- Three devices in all six orders, with wrong clocks (negative, far in the future), and a repeated sync: the same rating, gold once, no XP. The moment only breaks a tie between equal ratings.
- An older app in between can put an older rating in the cloud for a while; the next sync of the phone that has the higher one repairs it.

## Medals

- A stored gold stays after load, award, sync and restore.
- **Fixed.** An old perfect module check gives gold on its own again. Nothing in the app makes such a check any more, so it opens no way round the recording.
- Who gets less than on v796: somebody with 90 percent or more on the final test and no silver yet. On v796 gold came by itself with silver; now silver comes first and the module screen says that only the recording is open. Such a person never saw a gold medal.
- Not kept: a gold that follows from the test but was not stored yet. Every test, lesson, round and sync stores it at once, so this needs two tabs that each hold half of the result, and no lesson, round or sync afterwards.
- An app that is not updated yet still gives gold for the test alone (accepted in the design).

## Microphone

- The ordinary round, the daily session, the lesson drill and the module piece close it when the app is hidden.
- **Fixed.** When the recognition failed and he went on typing, a round with "record" on kept its recorder running, also behind the app. It stops now; that round has no recording to listen back to.
- **Added.** The practice conversation: the microphone closes, the conversation stays and this answer is asked again. The situation: the microphone closes and what he said stays in the box. Both, and the round, use `onAppHidden` in `src/core/speech.js`.
- `voicepart.js` keeps its own handling: it also stops the phone's voice and a take that is running.

## The two tasks

| | Was | Now |
|---|---|---|
| What you say, check | "Did you stop after your point, without explaining?" beside a task that asks for a minute with a request at the end: the two contradict | "Did you end with one request: who, what and when?" (new item `oneRequest`), the words of the lesson "One request, one no" |
| What you say, task | "message", "what you need, from whom and by when" | "core sentence" and "who, what and when", as taught |
| How you say it, task | "what changes next week": nothing to say in a week without a change | one change in your work, with an example (a daily stand-up fifteen minutes earlier) |
| How you say it, check | pause, falling end, calm pace | also stress on the words that matter, so that the topic on pitch counts too |

## Texts and screen

- "Module piece" / "modulestuk" is a word nobody uses. It is now "final recording" / "eindopname", beside the final test.
- "Your test is good enough for gold. Now your recording." stays: clear, and it says what comes next. The result card now has a small button that goes there.
- Without silver: "First silver, then your recording." "Nothing is closed" is now "You can record it again right away, as often as you like."
- The chosen answer and rating were visible by colour only. Now a tick, bold and a thicker edge.
- Cards rule: one filled button (Record); the rest is quiet.


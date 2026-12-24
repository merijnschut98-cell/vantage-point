# Security read, 24 December 2026

Read on branch `sec-read` (development branch at `93fd10b9e`): everything added since v786, and the places the new parts
lean on. Earlier work (hardening plan of 21 December, shared phone of 22 December) is taken as settled and not repeated.
No live site, no database, no browser. This file names the place and the fix, not how to misuse anything.

**Verdict: sound, no way found for one person to reach another person's data, and no text that becomes code.** The weak
spot was robustness: a damaged value in a synced row or a restored backup could stop the app at every start. Repaired.

## Repaired (test first; the badge date was read from the code, its test also passed before)

| Weight | Place | What could happen | Fix |
|---|---|---|---|
| Medium | `src/core/storage.js` `load()`, `src/core/sync.js` `clean()`: `xp`, `streak`, `plan.cue`, a session, a round | One damaged value from a restored backup or, for XP and streak, from the own cloud row stopped the app at every start, on every device that syncs. Only the owner's own row or a file he restores himself can carry it | `cleanXp`, `cleanFreezes`, `cleanStreak`, `validRound`, `isMoment`: used on load, on restore and on merge. Empty sessions, events and reviews are dropped, the language is one of the two |
| Low | the same, moments on rounds, badges and medals | A moment outside the calendar took down Progress or the badge sheet | the same moment check |
| Low | `src/core/recorder.js` | When a phone gave the microphone but could not record, the microphone the recorder had opened itself stayed on | closed on every way out; a shared microphone is still closed by its owner |
| Low | `src/core/syncer.js` `tidy()` | A recording made while the phone's clock was ahead stayed behind for the next person after a change of hands or "erase everything" | the clean-up at the change itself removes every recording. A clean-up that has to finish at the next start still goes by the time, so that it never removes a new recording |

Tests: `tests/hostilestate.test.js` (boots the app with a damaged state in three ways: stored, synced, restored),
`tests/recorder.test.js`, one case in `tests/shareddevice.test.js`.

## Proposed, not built

1. **The Anthropic key travels in the backup file (low to medium, needs a choice).** `exportJson()` in `src/app.js` writes the
   whole stored state, with the key and the sync address, and the button does not say so. A restore also takes the key from the
   file. Proposal: leave the key out of the export and keep the key of this phone on a restore (`keepSyncChoice()` in
   `storage.js` already does that for the sync choice). Cost: on a new phone the key is typed once more.
2. **The privacy line under a recording says too much (low, text).** `voicePrivacy` in `src/i18n.js` says nothing is sent. The
   recording indeed never leaves the phone, but the summary numbers of a lesson take (pauses, pace, pitch) go into `voiceLog`,
   and with sync on that goes to his own row. Proposal: "De opname blijft op deze telefoon en is weg als je deze stap verlaat.
   Alleen een paar getallen (pauzes, tempo, toonhoogte) worden bewaard, en gesynchroniseerd als dat aanstaat." The recording
   for gold keeps no numbers, so that screen needs its own line. The other way: keep `voiceLog` on the device.
3. **A day far in the future wins a merge (low).** A phone with a wrong clock can leave a streak day, a level-check day or a
   voice take in the future; it stays the latest. Nothing leaks and nothing crashes; the streak stands still or the
   "once a day" of a level check is lost. A bound against the clock of this device could drop good data when that clock
   is the wrong one, so this needs a small design first.
4. **Size (low).** `levelChecks`, `lessons` and topic lists have no cap of their own; the row is capped at 8 MiB. Only the
   owner can fill it.

## For the waiting service worker release (`claude/security-hold`)

Nothing found here has to go there. The changes in `storage.js`, `sync.js` and `syncer.js` have to come along when that
branch takes the development branch in. The worker that is live now was read as it is.

## Read and found sound

- **Stored fields since v786:** `known`/`unknown`, `levelChecks`, `cases`, `spoken`, `voiceLog`, `unclear`, `ui.drillVisit`,
  `ui.swipeSeen`, the parts of "Wereld nu". All rebuilt from known parts, on load and on merge; keys by pattern; `cases`,
  `spoken`, `voiceLog` and `unclear` capped; marks bounded in time; prototype keys dropped before a merge.
- **Text to page:** the list of markup places (`tests/domsinks.test.js`) did not grow with stored or content text. Case, news and
  check screens write text nodes only. CSS values are numbers that are bounded first. No URL is built from stored text.
- **Links outside:** only the news sources, https on a list of sites, `noopener noreferrer`.
- **Address bar:** challenge, rating and answer links are parsed by pattern and removed; a login link does nothing.
  History entries hold only a number, which is not trusted when read back.
- **Microphone:** the lesson card, the reply with the phone's voice, the recording for gold, rounds, conversations and
  situations close it on leaving and on going to the background; a late permission is closed at once.
- **Recordings:** lesson takes and the one for gold live in memory only and go with the screen. Rounds: IndexedDB, newest 20,
  never synced, erased at a change of hands. After signing out without erasing they stay with the progress, as designed.
- **Policy (CSP):** matches what the pages use (own origin, Supabase, Anthropic, the film bucket). Frames stay sandboxed without
  same-origin, and messages are taken only from the frame itself.
- **Service worker:** same-origin files only, stored by path without the query, so a friend's answer in a link is not kept. The
  only personal data is the small reminder record (last day, reminder texts), overwritten at a change of hands.
- **Published folders:** no secrets. The Supabase key is the publishable one. First name of the owner in some code comments.
- **Database files:** own row only for read, insert and update; no delete, nothing for visitors without a login; additive.
- **Error texts:** the start-up line shows only the name of an error. A message of the AI service is shown for three kinds of
  error, on the owner's own key.

## Not checked

The live database and the live site; a real phone; browser suites; the vendored SDKs beyond their existing hash test; the content of
`claude/security-hold`; the hosting settings of the film bucket.

## Review of the four repairs (24 December, second reader)

**Verdict: merge.** The four repairs lose and change nothing in a healthy state. Four small gaps found and repaired.

**Healthy states.** The code before and after was run side by side on 62 states: learners played with the app's own rules
(up to 420 days), 23 states played with the app's code of earlier versions (October to 23 December), the two stored
fixtures and a fresh install. In them: a long streak, freezes, XP per day, rounds, medals, titles, badges, lesson parts, marks
"Dit ken ik al" with undo, level checks, tests, cases, voice log, events, plans, reminder. Practice ran around
midnight, on both nights the clock changes, at New Year, and on two devices in other time zones with a clock two hours
ahead or a day behind.

- 62 loads (and a second load), 372 restores (sync on and off) and 876 merges (pairs in both orders): the same text, byte for
  byte, before and after the change.
- For two devices of one person: the same content in either order and when repeated; every round, take, part, mark, badge, medal,
  test, case and answered plan of either side is still there. Of the same day or week each device keeps its own quests and
  week focus, as before.
- Kept as a test: `tests/healthystate.test.js`, with the learner in `tests/fixtures/learner.js`.

**Damaged states.** Each of 401 stored fields was replaced once by 19 wrong values, and the app was really started on
the result: as stored, as synced and as restored (about 22,000 starts, each with the homes, Progress, badges and settings).

| Found | Repair |
|---|---|
| A value that cannot be compared was taken out in a merge, but not on load: in a review, a session or a situation it stopped the start | `defuse()` is in `joins.js` now and `load()` uses it too. A backup with such a value is now read without it, no longer refused |
| Quests of today in the wrong shape stopped the Speaking home | `load()` uses the check the merge had |
| A page that fell asleep during the change of hands could, on waking, remove what the next person had recorded in another tab since, and write its empty state over theirs | after ten seconds it leaves both alone; the next start cleans by the time |
| At a start, a list of recordings that could not be read counted as empty, and the clean-up then removed everything | it waits for the next start |

**Recordings of the present person:** a clean-up at a start removes only what was made before the change of hands. One case is left
as it was: when the clean-up at the change failed and the clock is set back afterwards, a new recording can carry a time from before
the change and go with the old ones.

**Not checked:** a real phone, the live site and database, two damaged fields at once, and damage in the pages behind the lessons.

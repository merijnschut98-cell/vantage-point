# Badges: a shelf of fun rewards

Date: 14 Dec 2026. Status: draft for Merijn's approval.

## Intent

Medals stay what they are: earned for subjects and lessons, bronze to gold. Badges are something else. They are special rewards, fun things you unlock, inspired by Audible's badge collection. Some are easy and some are hard. Some say what to do in their name or in a hint, and some are real easter eggs. Every badge is entertaining. Ken's name reward is a badge, and its sheet always tells what his name means, so a learner can look it up again at any time.

## Goals

- One shelf with every badge: earned ones in colour, the rest as dark slots.
- Tapping a badge opens a sheet that shows:
  - for an earned badge: the painting, the name, a short story line, and the date it was unlocked
  - for an open badge: the hint
  - for a secret badge: a cryptic riddle
- The 12 Speaking journey milestones become badges, so what learners already earned is on the shelf from day one.
- Every badge gets its own gouache painting (Merijn generates them; Claude writes the prompts).

## Non-goals

- No change to medals, titles or how they are earned.
- No sharing button for now (Audible has "Delen"; it can come later).
- No badges that need a server or other learners' data.

## Anti-goals

- A badge that nags, gates content or costs anything. Badges are never required for anything.
- A badge that rewards unhealthy use (no "practise 5 hours today").
- Copy that sounds like a game show. The tone stays calm and a little wry, like Ken.

## Approaches (Merijn chose A)

- **A. One shelf that takes in the milestones.** The 12 milestones become badges next to 12 new ones (24 in total). The old journey list on Progress goes away. Chosen: one system, and nothing earned is lost.
- B. A new shelf next to the milestones. Less art, but two systems that do nearly the same thing.
- C. A new shelf, and the milestones are dropped. Learners would lose what they earned.

## What the learner sees

On **Progress**, a "Badges" card shows the count ("7 of 24") and a row of the last three badges unlocked. Tapping the card opens the **Badges screen**: a 3-column grid of round badges with the name under each, like Audible.

- Earned: the painting in colour inside a thin ring, with the name.
- Not yet earned, with a hint: a dark outline with the name.
- Secret: a dark outline with "?" and no name.

Tapping a badge opens a sheet from the bottom:

```
   ( painting )
   Early wolf
   Done a lesson before 7:00.
   The pack hunts at dawn.
   Unlocked 3 Dec 2026
```

For a badge you have not earned, the sheet shows a dark painting and the hint ("Do a lesson before 7:00"). For a secret badge it shows "?" and the riddle ("The wolf likes attention"). The Ken badge's sheet always carries the meaning of his name, the existing `kenMedal` line.

When a badge unlocks, it joins the existing end-of-lesson celebration as a quiet line ("Badge unlocked: Early wolf"), and for an easter egg a short toast appears where it happened. Ken's badge keeps its current big moment.

Until a badge's painting exists, it shows a drawn seal in the brand colours with the badge's first letter. No push waits for a painting.

## The badges

Kind: **open** means the name or hint says what to do; **secret** means the riddle shows on the shelf.

| id | Name (en / nl) | Unlocks when | Kind | Hint or riddle (en / nl) |
|---|---|---|---|---|
| ken | Ken / Ken | first level test passed (`kenMedalEarned`) | open | Pass your first level test / Haal je eerste niveautoets |
| earlyWolf | Early wolf / Vroege wolf | a lesson or round finished before 07:00 local time | open | Do a lesson before 7:00 / Doe een les voor 7:00 |
| nightHowl | Night howl / Nachtroep | a lesson or round finished between 23:00 and 04:00 | open | Do a lesson after 23:00 / Doe een les na 23:00 |
| packRunner | Pack runner / Roedelloper | a 7-day streak | open | Practise seven days in a row / Oefen zeven dagen achter elkaar |
| lookBack | Look back / Terugblik | the first look back opened | open | Reach a vantage point and look back / Bereik een uitkijkpunt en kijk terug |
| filmBuff | Film buff / Filmkijker | 10 films watched to the end | open | Watch ten films to the end / Kijk tien films helemaal uit |
| flawless | Flawless / Foutloos | 100% on a practice test | open | Score every point on a practice test / Haal alle punten op een oefentoets |
| comeback | Comeback / Terug van weg | a lesson or round after at least 14 days away | open | Come back after two weeks away / Kom terug na twee weken weg |
| summit | Summit / Top | an Expert level test passed | open | Pass an Expert test / Haal een Experttoets |
| fullMoon | Full moon / Volle maan | gold on every module of one subject | open | Earn gold on every module of one subject / Haal goud op elke module van een vak |
| bilingual | Bilingual / Tweetalig | the app language switched (either way) | secret | Some say it better in another tongue / Soms zeg je het beter in een andere taal |
| curious | Curious / Nieuwsgierig | the Ken at the top of the Badges screen tapped five times within a few seconds | secret | The wolf likes attention / De wolf houdt van aandacht |
| firstWords … tableTopics | the 12 existing milestones, with their current names | their current rules (`MILESTONES`) | open | their current `msHow_*` lines |

Each badge also has a one-line story for its earned sheet (en and nl), written with the build in Ken's calm tone, for example "The pack hunts at dawn" for Early wolf.

## Rules

- **Storage.** `state.badges = { [id]: ts }` is synced like medals. Unlocks never go away. The 12 milestone badges keep reading `state.milestones` (no migration), and the Ken badge keeps reading `state.kenMedal`. A badge counts as earned if any of these records it. The milestone date is unknown for old records, so their sheet shows no date.
- **Device-only counters** (Ken taps, the language switch) live under `ui` and are never synced. Only the unlock itself syncs.
- **When badges are checked.**
  - Rule-based badges (`earlyWolf`, `streak`, `flawless`, and so on) are checked where `awardFlair` already runs, and once on app start (the `backfillFlair` call), so old learners get what they have already earned. `earlyWolf` and `nightHowl` can only be judged at the moment of finishing, so they are not backfilled.
  - Easter eggs are checked at their event.
- **Film buff** counts distinct films seen to the end (the video's `ended` event). Today only module intros pass `onSeen` (src/ui/modulescreen.js); the build also passes it from lesson films (src/ui/lesson.js). Seen ids go in a new synced `state.filmsSeen` (array of film ids). Backfill from `state.seenIntros`. HTML-frame films without an MP4 do not count.
- **Curious** lives on the Badges screen only: that screen always shows Ken at the top (even with the guide turned off), as a button labelled "Ken". Elsewhere Ken stays a decorative picture. (Claude's call: one tappable Ken keeps accessibility simple and makes the riddle solvable on the shelf itself.)
- **"A lesson or round finished"** means wherever `awardFlair` runs: a lesson or micro lesson, a practice or level test, a speaking round. Review sessions do not count. Early wolf, Night howl and Comeback are checked there with the finish time.
- **Comeback** compares the finish day with the last practised day before it (`state.days`).
- **Pack runner** uses `streak.count >= 7`, frozen days included (they are part of the streak the learner sees). Backfill from the current streak only.
- **Look back** unlocks when the learner taps the look-back sheet's open button. Backfill: any entry in `ui.lookBack` on this device.
- **Full moon** counts course subjects only (Engineering, Projects). "Every module" means every module of that subject that has a practice bank (`hasBank`); modules still being written do not block it. Speaking drill-group medals do not count.
- **Milestone badges** keep being checked where they are today (speaking rounds, src/core/round.js). Course badges are checked in `awardFlair` and `backfillFlair` (src/core/flair.js; `backfillFlair` runs at start in src/app.js).
- **Where unlocks are told.** Course lessons and tests use the celebration in `flairui.js` (a quiet line "Badge unlocked: X"). Speaking rounds use `renderDone` (src/ui/done.js), whose "Milestones reached" block becomes "Badges unlocked", and the toast in src/ui/feedback.js names the badge.
- **Ken on medal surfaces** (the medals line and the home card) stays as it is; the shelf is an extra place to find him, not a move.
- **Progress screen.** The `journeyCard` is replaced by the Badges card. 
- **Paintings** live at `brand/badges/<id>.webp`, about 40 kB each, and are listed in the `SHELL` when they arrive. A missing file falls back to the drawn seal.
- **Accessibility.** Each badge in the grid is a button with its name (or "Secret badge") as its label. The sheet traps focus and closes on Escape, like the look-back sheet.

## Constraints

- Phone first: the grid works at 320 px wide (3 columns, names wrap to two lines).
- Light and dark themes: `e2e/look.mjs` gains the Badges screen.
- Bilingual: every string in both `en` and `nl` in `i18n.js`.
- Paintings follow "Paintings on request" in `docs/superpowers/specs/2026-12-13-look-and-feel-design.md`. Prompts go to Merijn in batches of about six, the Ken badge first.

## Left to the builder

- The exact layout of the drawn seal fallback, within the brand tokens.
- The wording of each badge's story line, in Ken's tone, reviewed before merge.
- The time window for "five taps" on Ken (a few seconds is enough).

## Builder check

A reviewer read this as the builder. Every open point was a call Claude could make from the code; they are written into Rules above, and none needed Merijn.

# Review: wave W4 (perf.dashboards live, board out of pm.perform)

Range `6614430af..2acf89efc` plus the merge `c1c86868b` (the tip), on top of W3 (`61bd12d9a`). Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 3.3, 6.1, 6.2 W4, 7.

**Verdict: approve.** No stored progress was lost or changed in any order simulated. No high or medium findings. The low ones are text only; the diff and the pairs can go in with the push or after it.

## Findings

### Low

- **L1. The blurb of `pm.perform` still promises boards.** "een ritme van borden en overleggen dat blijft" / "a rhythm of boards and reviews that lasts". The board lesson leaves in this wave; what remains (Een overlegritme dat blijft, Het maandoverleg van de plantmanager) is about reviews and only mentions a board in passing. Reproduction: the `pm.perform` entry in `src/content/courses/index.js`. Diff below. The introduction of the module does not mention boards and is still true.
- **L2. The new hint on the SQDC question halves the options.** `perf.dashboards.board` recall 2: "Het zijn vier Engelse woorden; het eerste gaat over veiligheid." All four options are four words, and only two start with Safety. It does not name the answer, but it removes two options without any thinking. Pairs, nl and en.
- **L3. English details.** Six straight apostrophes in the lessons of topic charts, where the other modules of the subject have none, and "asks you to take the talk". Pairs.

### Notes (no action needed)

- **N1.** The board lesson shows "5 van 5" to who passed it before, although three questions and most of the text are new. Same as L3 of the W3 review; the line on branch `grew` covers it. Someone who owned the lesson drops to "passed" on wave day (7 questions instead of 4).
- **N2.** The small "i" at Werkkennis opens the level text "Een bord lezen kun je al". For who passed board before and has Basis open, that is not yet true. It is shown only on a tap, never by itself. I would leave it.
- **N3.** The new title test checks 5 of the lesson titles that perf.dashboards quotes. I checked all of them by script; they are right today. A later change of another title would not be noticed.
- **N4.** English uses both "team leader" and "team lead" in this module (16 and 54 times). The other open modules mostly say "team leader". Something for one pass over the subject, not for this wave.
- **N5.** The film of the people field still names the KPI tree and the performance board as tools of Sturen op prestaties, while both lessons are now in Prestaties. Known since W1; it needs a new render.

## The eight points

1. **The wave 4 block.** Right. It equals plan 6.2 and the shipped pin. Compared by script: r0 to r3 have the same question, options, answer and explanation in both languages; r1 only gained a hint. Title, gist, first guess and practice situation are identical too. So every kept box stands on the same concept. r4 to r6 are new and get no box.
2. **Four waves together.** Right. 1400 of 1400 simulated histories (v780, v781, W1, W2, W3, W4, W4 withdrawn, W4 again; three devices in mixed order, one lagging, one or two long offline, old backups from every version, straight): nothing lost, all devices end equal, and a new device gets the same. Rollback in a scratch clone: the revert gives a tree equal to W3; with `withdrawn: true` in the pin 707 related tests and the validator pass; reverting the revert gives a tree equal to the tip.
   Not simulated: withdrawing W4 while the live state is only W1 or W2, since W4 is never live without W3. Devices that were still on v780, v781, W1 or W2 when W4 was withdrawn are in the simulation.
3. **A learner who passed board.** Right. Node and a browser at 320 px: the topic shows Basis open, Werkkennis passed, Gevorderd open, "1/4". The continue button goes to the first Basis lesson of the module, not past it. The lesson has 5 of 5 parts done and can be taken again; then r4 to r6 start at box 2 and r0 to r3 keep box and date. The due list holds only r0 to r3 until then. The level text does not pop up for board or Basis. See N1 and N2.
4. **`restoreToolLinks` and the caption.** Right. I ran the build in a scratch copy: its film data is identical to the published data. The page around it differs in the stylesheet and the drawing (probably newer map styles and another version of the drawing kit; not traced); the commit itself changed only the film data and one Dutch subtitle line. A tap on "prestatiebord" cannot land wrong, because it lands nowhere: the player draws it as plain bold text, and nothing in the player or the app reads the key `k`. The key `pm.perform.board#1` is only a record. The subtitle lost "(performance board)", the same as "KPI-boom" did in W1.
5. **b18 and the other chart questions.** Right. b18: 64 lies in the band fair (55 to 70), the target is 78, and nothing in the chart is about last month; only "This does not show that" is right, and the explanation is correct. All 34 charts of the module were measured at nl 384, nl 320 and en 320: no text cut off or overlapping. I looked at the 16 bank charts at nl 384 and en 320: each can be answered from the chart and has one right option.
6. **Changed test pins.** None hides a real change. Coming 4 to 3, perf 64 to 80 lessons, pm 311 to 310, zone 28 to 44, `pm.perform` 7 to 6. The new hashes of the pm map come from two texts only, in both languages: "0/71" to "0/70" and "0 van 7" to "0 van 6" levels. `APPENDED` 3 equals r4 to r6. `CACHE` and `VERSION` 781 come from the merge of the live branch, not from a wave commit.
7. **Step 6 sentences.** Right, except L1. "(zie Prestaties, Een prestatiebord dat stuurt)" and "(see Performance, A performance board that steers)" are exact, and that lesson does teach the hour-by-hour board. All lesson titles quoted in perf.dashboards exist in an open module, nl and en. The two modules that are still closed (Ritme en overleg, Gedrag en prikkels) are only named as the place a subject belongs to. "De volgende les" in gaming and "de vorige les" in campbell still point to the right lesson.
8. **The lessons.** All 16 lessons and the bank read, nl and en. The sums I recomputed are right (among them 94 of 110, 12 percent, the axis examples of 2.5, 3 and 5 times). IBCS and ISO 24896 are shown as one of three choices, with their price and with honest limits on the evidence. No contradiction with the four modules before it; the rule for red follows the action line and signal of perf.variation. Only two questions of the module have a hint: see L2; the other (the hour plan) is the old one and gives the method, not the answer.

## Checks

| Check | Result |
|---|---|
| `npm test`, once, on the tip plus the diff and the pairs, regenerated | 2720 tests, 2718 pass, 0 fail, 2 skipped |
| Validator and shellcheck, on the tip and on the tip plus the fix | pass |
| `git apply --check` of the diff on the tip | applies |
| Simulation, 200 histories each in 7 modes | 1400 of 1400 |
| Related tests with wave 4 withdrawn | 707 of 707 |
| 320 and 384 px drawing of all 34 charts | no cut or overlapping text |

I started the 707 related tests without looking at the process list directly before; another agent's test run was active around that time. My browser run and the full `npm test` waited until none was running.

## Not checked

- `e2e/smoke.mjs`, `e2e/look.mjs` and `e2e/micro.mjs`: not run. The wave changed counts in the first two (6 lessons left; 5 open, 3 coming).
- A real phone, the live site, the real Supabase project, dark mode.
- The whole `npm test` on the bare tip.
- Sources: none looked up. Least sure of: ISO 24896 (June 2026), the two IBCS studies and the sparkline study with medical students.
- The 18 lesson charts were measured, not looked at one by one.
- A trial merge with the branch `grew` or with `claude/security-hold`.

## Fix: tested diff (applies on the tip)

```diff
diff --git a/src/content/courses/index.js b/src/content/courses/index.js
index 7eca10f6f..401e197d0 100644
--- a/src/content/courses/index.js
+++ b/src/content/courses/index.js
@@ -388,7 +388,7 @@ export const MODULES = [
     lessons: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition', 'pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers', 'pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational', 'pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'],
     questions: { 'pm.lead.power': 6, 'pm.lead.persuade': 6, 'pm.lead.influence': 6, 'pm.lead.coalition': 6, 'pm.lead.feedback': 6, 'pm.lead.candor': 7, 'pm.lead.difficult': 6, 'pm.lead.triggers': 6, 'pm.lead.listen': 6, 'pm.lead.kata': 7, 'pm.lead.cycle': 7, 'pm.lead.situational': 6, 'pm.lead.self': 7, 'pm.lead.stages': 6, 'pm.lead.teams': 8, 'pm.lead.safety': 7 },
     parts: { 'pm.lead.power': ['sources', 'junior', 'personal', 'commit', 'pitfalls'], 'pm.lead.persuade': ['seven', 'others', 'firm', 'honest', 'phrases'], 'pm.lead.influence': ['trade', 'giving', 'credible', 'map', 'onetoone'], 'pm.lead.coalition': ['network', 'rings', 'blocker', 'politics', 'sponsor'], 'pm.lead.feedback': ['sbi', 'behaviour', 'timing', 'up', 'receive'], 'pm.lead.candor': ['axes', 'quadrants', 'order', 'limits', 'sentences'], 'pm.lead.difficult': ['three', 'prepare', 'open', 'impact', 'agree'], 'pm.lead.triggers': ['three', 'truth', 'switch', 'kinds', 'decide'], 'pm.lead.listen': ['more', 'pies', 'silence', 'questions', 'experience'], 'pm.lead.kata': ['shape', 'conditions', 'five', 'roles', 'fit'], 'pm.lead.cycle': ['tools', 'size', 'mistakes', 'second', 'starter'], 'pm.lead.situational': ['styles', 'critique', 'grow', 'upwards', 'choose'], 'pm.lead.self': ['youngest', 'impostor', 'nerves', 'say', 'recover'], 'pm.lead.stages': ['five', 'doing', 'critique', 'vocabulary', 'newcomer'], 'pm.lead.teams': ['pyramid', 'research', 'recognise', 'outsider', 'commit'], 'pm.lead.safety': ['zones', 'toolkit', 'response', 'measure', 'start'] } },
-  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation and behaviour, and a rhythm of boards and reviews that lasts.', nl: 'Het prestatiegesprek en gedrag, en een ritme van borden en overleggen dat blijft.' },
+  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation and behaviour, and a rhythm of reviews that lasts.', nl: 'Het prestatiegesprek en gedrag, en een ritme van overleggen dat blijft.' },
     lessons: ['pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach', 'pm.perform.rhythm', 'pm.perform.monthly'],
     questions: { 'pm.perform.dialogue': 4, 'pm.perform.gaming': 4, 'pm.perform.campbell': 4, 'pm.perform.coach': 4, 'pm.perform.rhythm': 4, 'pm.perform.monthly': 4 } },
   { id: 'pm.negotiate', subject: 'pm', track: 'project', level: 3, title: { en: 'Negotiating and holding your ground', nl: 'Onderhandelen en voet bij stuk houden' }, blurb: { en: 'Preparing with interests and alternatives, offers and trades at the table, scope and fees with clients, and holding your ground with seniors.', nl: 'Voorbereiden met belangen en alternatieven, bieden en ruilen aan tafel, scope en tarief met klanten, en voet bij stuk houden tegenover senioren.' },
```

## Pairs for the draft files

Each Old occurs once in its file. Afterwards run `node scripts/perfwire.mjs perf.dashboards`.

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `far better, can\'t you?`
- New: `far better, can’t you?`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `“Looks fresh, doesn\'t it?`
- New: `“Looks fresh, doesn’t it?`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `on his phone: this week\'s on-time`
- New: `on his phone: this week’s on-time`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `per row and this week\'s number`
- New: `per row and this week’s number`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `“I don\'t get those little bars`
- New: `“I don’t get those little bars`

`docs/superpowers/content/drafts/perf.dashboards/charts.en.js`
- Old: `In someone else\'s chart, check`
- New: `In someone else’s chart, check`

`docs/superpowers/content/drafts/perf.dashboards/decisions.en.js`
- Old: `asks you to take the talk.`
- New: `asks you to answer.`

`docs/superpowers/content/drafts/perf.dashboards/board.nl.js`
- Old: `Het zijn vier Engelse woorden; het eerste gaat over veiligheid.`
- New: `Elke letter is een rij op het bord. Waar kijkt een team elke dag naar, van boven naar beneden?`

`docs/superpowers/content/drafts/perf.dashboards/board.en.js`
- Old: `They are four words; the first is about safety.`
- New: `Each letter is a row on the board. What does a team look at every day, from top to bottom?`

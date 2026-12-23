# Review: wave W1 (perf.kpis live, four lessons out of pm.perform)

Reviewed: `perf-w1` at `a788672d1`, the wave `d25f01ae5..75e60dc12` on release R1 (`perf-d2`). Reviewer did not write it.

**Verdict: approve with text fixes.** No finding loses or changes stored progress. No high finding. The one medium finding is stale text in lessons the wave made visible in a new shape; the diff below fixes it.

## Findings

### Medium

**M1. The 12 waiting lessons point at topics and levels that no longer exist.** pm.perform is now a flat list without topics or levels, but 8 passages per language still say "niveau 4 van dit onderwerp", "onderwerp 4 van deze module", "onderwerp 2".
Reproduce: open Sturen op prestaties, lesson SMART-doelen en hun grenzen; the text says "Die vraag komt terug op niveau 4 van dit onderwerp." Same line numbers in `src/content/courses/pm/perform.nl.js` and `perform.en.js`: 19, 21, 182, 184, 185, 269, 851, 939.
Fix: name the lesson instead (diff). Text in explanations only; no question, answer or slot changes.

### Low

**L1. The module's own description still promises what moved out.** The blurb starts "Indicatoren die sturen, ..." (`index.js`) and the introduction says the module is about "cijfers kiezen die sturen" (`introtext.js`). Those four lessons are now in Prestaties. Fix: diff.

**L2. Two perf.kpis passages say the answer "staat in" a module that is not open.** Both in `perf.kpis.basket`: "staat in Doelen en targets" and "staat in Gedrag en prikkels". Plain names are allowed (R-8), but "staat in" sends the learner looking. `perf.kpis.tree` already uses the neutral "hoort bij Doelen en targets". Fix: Old/New pairs.

**L3. A gold (or silver, bronze) medal on pm.perform vanishes from view without a word.** This is what the design promises (5.4 and 8.1: M4a, D8b: stays in the data, not shown, not counted), and the data does stay. The learner is told nothing. Question for Merijn, not a fault: add one sentence to the introduction, or leave it.

**L4. The build source of the film `pm.field.people` can no longer rebuild it.** `films/pm.field.people/build.mjs` lines 116 to 119 still require `pm.perform.kpis` and `pm.perform.tree` in the lesson file, and lines 301 and 374 still make the KPI-boom link. The published page is right and is edited by hand. Matters only at the next rebuild, which would stop, not publish something wrong. Fix then, or note it in the film's folder now.

### Nits (no action needed)

- `ALIAS_WAVES` in `src/content/courses/aliases.js`: the outer list is frozen, the block inside is not; the design's sample froze both. Nothing writes to it.
- `perf.kpis.activity`: "Bij gedrag kom je hierop terug" points at a module that is not open, without naming it.
- pm.perform `monthly` line 854 names "de KPI-kaart", whose lesson now lives in perf.kpis. Still understandable.

## The eight attack points

1. **Alias block, seeds, retyped slot.** Right. The block equals plan 6.2 and the shipped pin. Every carried slot asks the same thing under its new id. `tree#r1` changed from a typed number to a choice on the same concept (what halving one step does to the sum), so carrying is right and it is listed. `tree#r0` and `strategymap#r0` ask something else and are seeded, not carried. `steer#r4` is appended: someone who already passed gets no box for it, as design section 6 accepts. Seeds appear only where an old entry existed.
2. **Two devices.** 2000 simulated histories with the real load, save, merge, syncer, fold, restore and lesson code of both versions, one shared cloud row, no failure (table below). Rollback by `git revert -m 1` plus `withdrawn: true` applies without conflict and passes; shipping again gives a tree identical to the wave. `security-hold` (`f2d42e950`): trial merge without conflict; both sides touch only `sw.js` and `e2e/smoke.mjs`; the shared-device, sync, restore and perf tests pass on the merged tree. Either can ship first; the integrator sets `CACHE` and `VERSION` again.
3. **`retiringTier`.** Right place and right values (equal to the old topic places). It answers only when `meta.retiring === true`, so no other live module changes.
4. **pm.perform as retiring module.** Flat list, all 12 lessons open and playable, reviews continue, no topics, tests or medal, not recommended. Stored titles never drop. The 12 lessons still count in the pm standing total (316, was 320) but not toward the title level. Full moon no longer needs this module, so a learner who lacked only this one may receive the badge at the next start (accepted in 5.4 and 5.6). Text problems: M1, L1, L3.
5. **Changed tests.** No claim weakened. The four named tests change as the plan says. `perf-table` also takes the old question counts from the frozen entry, needed because the live entry shrank. `perf-release` runs its failing cases from an R1 list, same claims. `perf-retiring` uses pm.intake as stand-in for the full moon. `progresskeep` accepts a retiring module without topics and gained positive and negative cases. `perf-coming-ui` has an R1 list and new counts. The synthetic fixture uses the frozen entry, which is stronger than the live one.
6. **Passed lesson, split later.** Not a fault of this wave. The same code on the live `eng.flow.oee` in R1 and `perf.kpis.tree` in W1, both passed before any part was stored, gives the same picture: all parts done, reel starts at card 0, the guess. It is the existing "a retake starts at the top" rule. No UI code changed in the wave.
7. **Film.** Right. Four lesson ids gone, one scene term gone, two links became plain text, the Dutch subtitle lost the English gloss, the rest is byte-identical. The timed segments keep the old key, which R-6 allows. See L4 for the source.
8. **The 16 lessons in Dutch.** Facts, dates, sources and arithmetic right (checked from memory, no web lookup). References to live lessons use the right titles. See L2.

## Checks

| Check | Result |
|---|---|
| `npm test` on the tip, once | 2594 tests, 2592 pass, 0 fail, 2 skipped |
| `node src/content/courses/validate.js` | passed |
| `bash scripts/shellcheck.sh` | ok |
| `node e2e/look.mjs`, once | 51 ok, 0 fail |
| `E2E_SET=app node e2e/smoke.mjs`, once | 112 steps, all good |
| Simulation, 400 histories each: mixed order; R1 device offline; W1 device offline; W1 to R1 to W1; old R1 backup restored on W1 with sync on | 2000 of 2000 |
| Control: fold of boxes or of lessons switched off (four modes, 1600 histories) | all 1600 fail, so the simulation can see a loss |
| Diff below on the tip | `git apply --check` ok; 330 related tests and the validator pass |
| Old/New pairs, regenerated, with the diff | validator passes; 151 perf, introtext and progresskeep tests pass |

## Not checked

- A real phone, the live site, the real Supabase project.
- Restoring an old backup with sync off in the simulation (it replaces the state by design; `tests/perf-real-wave.test.js` covers the fold).
- The signed-in person changing on a W1 device: only the trial merge and the merged tests, no simulation.
- The English perf.kpis lessons: only the carried slots and the findings above, not read whole.
- The whole `npm test` on the merged tree or with the fixes applied (one whole run was allowed).

## Fix: tested diff (on the tip)

```diff
diff --git a/src/content/courses/index.js b/src/content/courses/index.js
index 3964b3a81..b3e640c4a 100644
--- a/src/content/courses/index.js
+++ b/src/content/courses/index.js
@@ -388,7 +388,7 @@ export const MODULES = [
     lessons: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition', 'pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers', 'pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational', 'pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'],
     questions: { 'pm.lead.power': 6, 'pm.lead.persuade': 6, 'pm.lead.influence': 6, 'pm.lead.coalition': 6, 'pm.lead.feedback': 6, 'pm.lead.candor': 7, 'pm.lead.difficult': 6, 'pm.lead.triggers': 6, 'pm.lead.listen': 6, 'pm.lead.kata': 7, 'pm.lead.cycle': 7, 'pm.lead.situational': 6, 'pm.lead.self': 7, 'pm.lead.stages': 6, 'pm.lead.teams': 8, 'pm.lead.safety': 7 },
     parts: { 'pm.lead.power': ['sources', 'junior', 'personal', 'commit', 'pitfalls'], 'pm.lead.persuade': ['seven', 'others', 'firm', 'honest', 'phrases'], 'pm.lead.influence': ['trade', 'giving', 'credible', 'map', 'onetoone'], 'pm.lead.coalition': ['network', 'rings', 'blocker', 'politics', 'sponsor'], 'pm.lead.feedback': ['sbi', 'behaviour', 'timing', 'up', 'receive'], 'pm.lead.candor': ['axes', 'quadrants', 'order', 'limits', 'sentences'], 'pm.lead.difficult': ['three', 'prepare', 'open', 'impact', 'agree'], 'pm.lead.triggers': ['three', 'truth', 'switch', 'kinds', 'decide'], 'pm.lead.listen': ['more', 'pies', 'silence', 'questions', 'experience'], 'pm.lead.kata': ['shape', 'conditions', 'five', 'roles', 'fit'], 'pm.lead.cycle': ['tools', 'size', 'mistakes', 'second', 'starter'], 'pm.lead.situational': ['styles', 'critique', 'grow', 'upwards', 'choose'], 'pm.lead.self': ['youngest', 'impostor', 'nerves', 'say', 'recover'], 'pm.lead.stages': ['five', 'doing', 'critique', 'vocabulary', 'newcomer'], 'pm.lead.teams': ['pyramid', 'research', 'recognise', 'outsider', 'commit'], 'pm.lead.safety': ['zones', 'toolkit', 'response', 'measure', 'start'] } },
-  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'Indicators that steer, goals and targets, the performance conversation and behaviour, and a rhythm of boards and reviews that lasts.', nl: 'Indicatoren die sturen, doelen en targets, het prestatiegesprek en gedrag, en een ritme van borden en overleggen dat blijft.' },
+  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'Goals and targets, the performance conversation and behaviour, and a rhythm of boards and reviews that lasts.', nl: 'Doelen en targets, het prestatiegesprek en gedrag, en een ritme van borden en overleggen dat blijft.' },
     lessons: ['pm.perform.smart', 'pm.perform.targets', 'pm.perform.hoshin', 'pm.perform.deming', 'pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach', 'pm.perform.board', 'pm.perform.rhythm', 'pm.perform.monthly', 'pm.perform.signals'],
     questions: { 'pm.perform.smart': 4, 'pm.perform.targets': 4, 'pm.perform.hoshin': 4, 'pm.perform.deming': 4, 'pm.perform.dialogue': 4, 'pm.perform.gaming': 4, 'pm.perform.campbell': 4, 'pm.perform.coach': 4, 'pm.perform.board': 4, 'pm.perform.rhythm': 4, 'pm.perform.monthly': 4, 'pm.perform.signals': 4 } },
   { id: 'pm.negotiate', subject: 'pm', track: 'project', level: 3, title: { en: 'Negotiating and holding your ground', nl: 'Onderhandelen en voet bij stuk houden' }, blurb: { en: 'Preparing with interests and alternatives, offers and trades at the table, scope and fees with clients, and holding your ground with seniors.', nl: 'Voorbereiden met belangen en alternatieven, bieden en ruilen aan tafel, scope en tarief met klanten, en voet bij stuk houden tegenover senioren.' },
diff --git a/src/content/courses/introtext.js b/src/content/courses/introtext.js
index 2a71029a4..098a2c3c8 100644
--- a/src/content/courses/introtext.js
+++ b/src/content/courses/introtext.js
@@ -219,9 +219,9 @@ export default {
       'First Influence without authority: bringing people along. Then Feedback and difficult conversations: staying clear. Next Listening and coaching: with Toyota Kata. Last Leading teams and yourself: giving a team direction and staying balanced.'],
   },
   'pm.perform': {
-    nl: ['Wat je meet stuurt gedrag, ten goede en ten kwade. Deze module gaat over cijfers kiezen die sturen en een routine bouwen die erop reageert.',
+    nl: ['Wat je meet stuurt gedrag, ten goede en ten kwade. Deze module gaat over doelen, het gesprek over cijfers en een routine die erop reageert.',
       'De lessen van deze module verhuizen stap voor stap naar Prestaties. Wat hier nog staat, kun je gewoon blijven volgen.'],
-    en: ['What you measure steers behaviour, for better and for worse. This module is about choosing numbers that steer and building a routine that responds to them.',
+    en: ['What you measure steers behaviour, for better and for worse. This module is about targets, the conversation about numbers and a routine that responds to them.',
       'The lessons of this module are moving to Performance step by step. What is still here you can keep following.'],
   },
   'pm.negotiate': {
diff --git a/src/content/courses/pm/perform.en.js b/src/content/courses/pm/perform.en.js
index a5edaedb8..b41578833 100644
--- a/src/content/courses/pm/perform.en.js
+++ b/src/content/courses/pm/perform.en.js
@@ -16,9 +16,9 @@ export default {
       teach: [
         'SMART comes from a short 1981 article by George Doran in Management Review. His letters: Specific, Measurable, Assignable (someone is named to do it), Realistic and Time-related. Later versions often read Achievable and Relevant instead.\n\nA SMART goal on the floor: “Cut scrap on press line 2 from 4% to 3% of parts made by 30 June; owner: the line leader.”',
         'Four words that get mixed up. The goal says what you want and why: fewer customer complaints, lower cost. The KPI is the number that shows it: scrap in %. The target is the level you aim for: 3%. The deadline is when.\n\nOn a plant board, “target” usually means the green line on the chart. Write all four down, or people will argue about which one was agreed.',
-        'The limit of SMART: it checks the form of a goal, not whether it is the right goal. A perfectly SMART goal can push the wrong thing, and “measurable” pulls attention towards what is easy to count. Doran himself wrote that not every objective has to be quantified at every level of management.\n\nAnd “realistic” says nothing about the method. How will you get there? That question returns at level 4 of this topic.',
+        'The limit of SMART: it checks the form of a goal, not whether it is the right goal. A perfectly SMART goal can push the wrong thing, and “measurable” pulls attention towards what is easy to count. Doran himself wrote that not every objective has to be quantified at every level of management.\n\nAnd “realistic” says nothing about the method. How will you get there? That question returns in the lesson Targets and variation: Deming’s challenge.',
         'Make a SMART goal stronger in three steps. Add the first actions: “by fixing the two biggest defect causes on the Pareto” (a chart of causes ranked from biggest to smallest). Add a guard: a paired indicator, such as output per shift, that must not drop. And say what you won’t do, so the goal doesn’t quietly eat all the team’s time.',
-        'What goes wrong: SMART turns into form-filling in the yearly appraisal; goals set in January and forgotten by March; team leaders writing goals they know they will hit.\n\nExperts disagree on whether individual numerical goals belong in appraisals at all; Deming said no, as level 4 explains.\n\nA sharp question: “If we hit this target and nothing else changed, would the customer notice?”',
+        'What goes wrong: SMART turns into form-filling in the yearly appraisal; goals set in January and forgotten by March; team leaders writing goals they know they will hit.\n\nExperts disagree on whether individual numerical goals belong in appraisals at all; Deming said no, as the lesson Targets and variation explains.\n\nA sharp question: “If we hit this target and nothing else changed, would the customer notice?”',
       ],
       example: {
         kind: 'worked',
@@ -179,10 +179,10 @@ export default {
         },
       ],
       teach: [
-        'Hoshin kanri, Japanese for roughly “direction management” and in English often called policy deployment, grew in Japanese companies in the 1960s as part of total quality management. Yoji Akao’s Hoshin Kanri (English edition 1991) is a standard reference.\n\nIt separates two kinds of work: a few breakthrough objectives that need a real change this year, and daily management, keeping the normal work at its standard. Topic 4 of this module covers the daily side.',
+        'Hoshin kanri, Japanese for roughly “direction management” and in English often called policy deployment, grew in Japanese companies in the 1960s as part of total quality management. Yoji Akao’s Hoshin Kanri (English edition 1991) is a standard reference.\n\nIt separates two kinds of work: a few breakthrough objectives that need a real change this year, and daily management, keeping the normal work at its standard. The lessons on the performance board and the review rhythm cover the daily side.',
         'Keep it to a few. Practitioners often advise about three to five breakthrough objectives for a plant per year; more, and attention spreads too thin.\n\nAt each level the question is: what does this mean for us, and by what means will we get there? The means of one level become the objectives of the level below. A plant’s “20% less cost of poor quality” becomes the assembly hall’s “camera check on line A” and maintenance’s “fix the three worst fixtures”.',
-        'Catchball is how the objectives travel. A draft goes down; the level below answers with what it can do, what it needs and what it doubts; the draft goes back up. It takes weeks, often in the autumn before the plan year.\n\nThe point is a plan people believe and own. It builds goal acceptance, from the targets lesson in this topic, into the planning itself.',
-        'Many practitioners put the result on one page, the X-matrix: a grid that links the breakthrough objectives, the annual objectives, the improvement priorities, the measures and the owners, with dots showing which belong together.\n\nThen comes the check: each month, actual against plan per objective, in the plant manager’s monthly review (topic 4 of this module), and a new plan where it is off track. Plan, do, check, act.',
+        'Catchball is how the objectives travel. A draft goes down; the level below answers with what it can do, what it needs and what it doubts; the draft goes back up. It takes weeks, often in the autumn before the plan year.\n\nThe point is a plan people believe and own. It builds goal acceptance, from the lesson Targets people believe, into the planning itself.',
+        'Many practitioners put the result on one page, the X-matrix: a grid that links the breakthrough objectives, the annual objectives, the improvement priorities, the measures and the owners, with dots showing which belong together.\n\nThen comes the check: each month, actual against plan per objective, in the plant manager’s monthly review (which has its own lesson), and a new plan where it is off track. Plan, do, check, act.',
         'What goes wrong: fifteen “breakthrough” objectives, which means none; catchball as a ritual where the answer was fixed beforehand; an X-matrix filled in for its own sake and never opened again.\n\nExperts argue about the X-matrix: some call it the heart of the method, others an extra layer of bureaucracy that a simple list does just as well.\n\nA sharp question: “Which of these objectives would we drop if a new one came in tomorrow?”',
       ],
       example: {
@@ -266,7 +266,7 @@ export default {
         'W. Edwards Deming, the statistician who taught quality in Japan after the war, listed 14 points for management in Out of the Crisis (1986). Point 11: eliminate quotas on the floor, and eliminate management by objective, managing by numerical goals; substitute leadership.\n\nHis reasoning: in a stable process, one whose results vary only around a steady average, the system sets the result. A target without a method changes the pressure, not the result. His question was: by what method?',
         'The arithmetic behind it: in a stable process about half the weeks fall below the average, by nature. Set the target at the average and about half the weeks turn red, each one triggering explanations of noise. The background is in Quality basics (Variation: common and special cause).\n\nBrian Joiner, who worked with Deming, named three ways people meet a target: improving the system, distorting the system, or distorting the data. Only the first helps, and it needs a method.',
         'This seems to clash with the targets lesson. In “Goals gone wild” (2009), Ordóñez and colleagues listed side effects of goals: narrow focus, more risk-taking, cheating. Locke and Latham replied in the same issue, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, that the harm was overstated.\n\nA workable reconciliation: specific, hard goals help when people control the means and the method is known. They hurt when the result is mostly set by the system around them.',
-        'Stretch goals, targets far beyond anything achieved, need extra care. Sitkin and colleagues (2011) described a paradox: the organisations that could best use them, with recent success and spare resources, use them least, while struggling ones use them most and get hurt.\n\nIn practice a stretch goal needs resources, an approach that allows learning, and permission to miss along the way. Hoshin kanri, at level 3, ties every target to its means for this reason.',
+        'Stretch goals, targets far beyond anything achieved, need extra care. Sitkin and colleagues (2011) described a paradox: the organisations that could best use them, with recent success and spare resources, use them least, while struggling ones use them most and get hurt.\n\nIn practice a stretch goal needs resources, an approach that allows learning, and permission to miss along the way. Hoshin kanri, which has its own lesson, ties every target to its means for this reason.',
         'What goes wrong: “last year minus ten percent” for every plant; a manager who bans red from the board; teams that hit the target exactly, month after month, a strong hint of distorting the data.\n\nExperts still argue about Deming and targets; many lean practitioners keep targets, but only with a method attached.\n\nA sharp question for any new target: “By what method?”',
       ],
       example: {
@@ -848,7 +848,7 @@ export default {
         },
       ],
       teach: [
-        'The monthly performance review is where the plant manager and his department heads look at the slow numbers and the breakthrough objectives, often in 60 to 90 minutes. It is not a long version of the daily tier meeting: it handles trends, patterns that daily meetings can’t see, and decisions about people and money.\n\nIn hoshin kanri, from the targets topic, this is the monthly check on each objective.',
+        'The monthly performance review is where the plant manager and his department heads look at the slow numbers and the breakthrough objectives, often in 60 to 90 minutes. It is not a long version of the daily tier meeting: it handles trends, patterns that daily meetings can’t see, and decisions about people and money.\n\nIn hoshin kanri, from the lesson Hoshin kanri and catchball, this is the monthly check on each objective.',
         'The main tool is the bowling chart: one row per objective or KPI, twelve monthly columns, each with plan and actual, coloured red or green, like a bowling score sheet. It shows at a glance where the year is off track.\n\nAdd a year-to-date column: the actual so far this year against the plan so far. One green month can hide a red year.',
         'Use management by exception: discuss the red rows, plus green rows that look too good to be true. Skip the rest.\n\nFor each red row the owner brings a countermeasure on one page: the gap, the cause found, the action, the owner, the date and the result expected. Some plants use an A3 for it, a single sheet of A3 paper. Send everything two days before, so the meeting is for deciding, not reading.',
         'Link it to the daily system. A red row should already be known from the tier meetings; if the monthly review is the first place a problem shows up, escalation is broken. The ladder of daily meetings is in Land (Tiered meetings and escalation).\n\nAsk each department head what the teams did about the red during the month. And use the same definitions as the floor boards, from the KPI definition card.',
@@ -936,7 +936,7 @@ export default {
         'Most red-green boards compare one point with a target. That mixes two questions: is it good enough (the target), and has anything changed (a signal)?\n\nDonald Wheeler’s Understanding Variation (1993) brings the control chart from the shop floor to management numbers, under the name process behaviour chart. The background on common and special causes is in Quality basics (Variation: common and special cause).',
         'The usual version is the XmR chart, called the I-MR chart in Quality basics: X for the individual values, mR for the moving range, the difference between each value and the one before it, ignoring the sign.\n\nThe natural process limits are the average plus and minus 2.66 times the average moving range; values between them are this process’s routine noise. The moving ranges get their own upper range limit: 3.268 times the average moving range. Both factors are fixed constants, not choices.',
         'Two common rules give a signal: a point outside the limits, or a long run on one side of the average. Wheeler counts eight in a row; Quality basics teaches seven, and some plants use nine. Agree one count per plant and keep to it.\n\nWithout a signal, don’t ask anyone to explain a single week. If the process is stable but its average or spread isn’t good enough, the system needs changing: an improvement project, not a meeting action.',
-        'In the review, replace “why was this week red?” with “is there a signal?” If yes, look for the special cause, with facts, cause and commitment from the performance conversation. If no, and the level isn’t good enough, change the system, as in Deming’s challenge (topic 2).\n\nRecompute the limits only after a real, explainable change. Compare the target with the limits: a target inside them will be met and missed by chance.',
+        'In the review, replace “why was this week red?” with “is there a signal?” If yes, look for the special cause, with facts, cause and commitment from the performance conversation. If no, and the level isn’t good enough, change the system, as in the lesson Targets and variation: Deming’s challenge.\n\nRecompute the limits only after a real, explainable change. Compare the target with the limits: a target inside them will be met and missed by chance.',
         'What goes wrong: limits worked out from too few points; limits confused with targets or with the customer’s spec limits; charts drawn but red-green still deciding the discussion.\n\nExperts argue about the statistics. Wheeler holds that the limits work well enough for most data, even when it isn’t bell-shaped; others want more data or other charts.\n\nA sharp question: “Is this a signal, or just this process’s normal week?”',
       ],
       example: {
diff --git a/src/content/courses/pm/perform.nl.js b/src/content/courses/pm/perform.nl.js
index 70d4ff3b4..055981b46 100644
--- a/src/content/courses/pm/perform.nl.js
+++ b/src/content/courses/pm/perform.nl.js
@@ -16,9 +16,9 @@ export default {
       teach: [
         'SMART komt uit een kort artikel van George Doran uit 1981 in Management Review. Zijn letters: Specific (specifiek), Measurable (meetbaar), Assignable (toewijsbaar: er is iemand die het gaat doen), Realistic (realistisch) en Time-related (tijdgebonden). Latere versies maken er vaak Achievable (haalbaar) en Relevant van.\n\nEen SMART-doel op de vloer: “Uitval op perslijn 2 van 4% naar 3% van de gemaakte stuks voor 30 juni; eigenaar: de lijnleider.”',
         'Vier woorden die door elkaar lopen. Het doel (goal) zegt wat je wilt en waarom: minder klachten, lagere kosten. De KPI is het cijfer dat het laat zien: uitval in %. De streefwaarde (target) is het niveau waar je op mikt: 3%. De deadline is wanneer.\n\nOp een bord in de fabriek betekent “target” meestal de groene lijn in de grafiek. Schrijf alle vier op, anders wordt er gediscussieerd over welke er nou was afgesproken.',
-        'De grens van SMART: het toetst de vorm van een doel, niet of het het juiste doel is. Een volmaakt SMART-doel kan het verkeerde opdrijven, en “meetbaar” trekt de aandacht naar wat makkelijk te tellen is. Doran schreef zelf al dat niet elk doel op elk managementniveau in getallen hoeft.\n\nEn “realistisch” zegt niks over de methode. Hoe ga je er komen? Die vraag komt terug op niveau 4 van dit onderwerp.',
+        'De grens van SMART: het toetst de vorm van een doel, niet of het het juiste doel is. Een volmaakt SMART-doel kan het verkeerde opdrijven, en “meetbaar” trekt de aandacht naar wat makkelijk te tellen is. Doran schreef zelf al dat niet elk doel op elk managementniveau in getallen hoeft.\n\nEn “realistisch” zegt niks over de methode. Hoe ga je er komen? Die vraag komt terug in de les Doelen en spreiding: de uitdaging van Deming.',
         'Maak een SMART-doel sterker in drie stappen. Voeg de eerste acties toe: “door de twee grootste defectoorzaken op de pareto aan te pakken” (een grafiek met oorzaken van groot naar klein). Voeg een bewaker toe: een gekoppelde indicator, zoals output per dienst, die niet mag zakken. En zeg wat je níet gaat doen, zodat het doel niet stilletjes alle tijd van het team opslokt.',
-        'Wat misgaat: SMART wordt invulwerk in de jaarlijkse beoordeling; doelen die in januari worden gezet en in maart vergeten zijn; teamleiders die doelen opschrijven waarvan ze weten dat ze die halen.\n\nDeskundigen zijn het oneens of individuele getalsdoelen überhaupt in een beoordeling horen; Deming zei nee, zoals niveau 4 uitlegt.\n\nEen scherpe vraag: “Als we deze streefwaarde halen en verder verandert er niks, merkt de klant het dan?”',
+        'Wat misgaat: SMART wordt invulwerk in de jaarlijkse beoordeling; doelen die in januari worden gezet en in maart vergeten zijn; teamleiders die doelen opschrijven waarvan ze weten dat ze die halen.\n\nDeskundigen zijn het oneens of individuele getalsdoelen überhaupt in een beoordeling horen; Deming zei nee, zoals de les Doelen en spreiding uitlegt.\n\nEen scherpe vraag: “Als we deze streefwaarde halen en verder verandert er niks, merkt de klant het dan?”',
       ],
       example: {
         kind: 'worked',
@@ -179,10 +179,10 @@ export default {
         },
       ],
       teach: [
-        'Hoshin kanri, Japans voor ruwweg “richting managen” en in het Engels vaak policy deployment genoemd, groeide in de jaren zestig in Japanse bedrijven als onderdeel van total quality management (integrale kwaliteitszorg). Het boek Hoshin Kanri van Yoji Akao (Engelse uitgave 1991) is een standaardwerk.\n\nHet scheidt twee soorten werk: een paar doorbraakdoelen die dit jaar een echte verandering vragen, en de dagelijkse sturing (daily management): het gewone werk op standaard houden. Onderwerp 4 van deze module gaat over die dagelijkse kant.',
+        'Hoshin kanri, Japans voor ruwweg “richting managen” en in het Engels vaak policy deployment genoemd, groeide in de jaren zestig in Japanse bedrijven als onderdeel van total quality management (integrale kwaliteitszorg). Het boek Hoshin Kanri van Yoji Akao (Engelse uitgave 1991) is een standaardwerk.\n\nHet scheidt twee soorten werk: een paar doorbraakdoelen die dit jaar een echte verandering vragen, en de dagelijkse sturing (daily management): het gewone werk op standaard houden. De lessen over het prestatiebord en het overlegritme gaan over die dagelijkse kant.',
         'Houd het bij een paar. Praktijkmensen adviseren vaak zo’n drie tot vijf doorbraakdoelen per fabriek per jaar; meer, en de aandacht wordt te dun verdeeld.\n\nOp elk niveau is de vraag: wat betekent dit voor ons, en met welke middelen komen we er? De middelen van het ene niveau worden de doelen van het niveau eronder. “20% minder faalkosten” van de fabriek wordt “camerakeuring op lijn A” voor de assemblagehal en “de drie slechtste mallen repareren” voor onderhoud.',
-        'Catchball is hoe de doelen reizen. Een concept gaat omlaag; het niveau eronder antwoordt met wat het kan, wat het nodig heeft en waar het aan twijfelt; het concept gaat weer omhoog. Dat duurt weken, vaak in het najaar voor het planjaar.\n\nHet gaat om een plan waar mensen in geloven en eigenaar van zijn. Zo bouw je doelacceptatie, uit de les over doelen in dit onderwerp, in de planning zelf in.',
-        'Veel praktijkmensen zetten het resultaat op één pagina, de X-matrix: een raster dat de doorbraakdoelen, de jaardoelen, de verbeterprioriteiten, de maatstaven en de eigenaren met elkaar verbindt, met stippen die laten zien wat bij elkaar hoort.\n\nDaarna komt de check: elke maand werkelijk tegen plan per doel, in het maandoverleg van de plantmanager (onderwerp 4 van deze module), en een nieuw plan waar het afwijkt. Plan, do, check, act.',
+        'Catchball is hoe de doelen reizen. Een concept gaat omlaag; het niveau eronder antwoordt met wat het kan, wat het nodig heeft en waar het aan twijfelt; het concept gaat weer omhoog. Dat duurt weken, vaak in het najaar voor het planjaar.\n\nHet gaat om een plan waar mensen in geloven en eigenaar van zijn. Zo bouw je doelacceptatie, uit de les Doelen waar mensen in geloven, in de planning zelf in.',
+        'Veel praktijkmensen zetten het resultaat op één pagina, de X-matrix: een raster dat de doorbraakdoelen, de jaardoelen, de verbeterprioriteiten, de maatstaven en de eigenaren met elkaar verbindt, met stippen die laten zien wat bij elkaar hoort.\n\nDaarna komt de check: elke maand werkelijk tegen plan per doel, in het maandoverleg van de plantmanager (daar is een eigen les over), en een nieuw plan waar het afwijkt. Plan, do, check, act.',
         'Wat misgaat: vijftien “doorbraakdoelen”, wat betekent dat er geen enkele is; catchball als ritueel waarbij het antwoord vooraf vaststond; een X-matrix die wordt ingevuld om het invullen en daarna nooit meer opengaat.\n\nDeskundigen discussiëren over de X-matrix: de een noemt hem het hart van de methode, de ander een extra laag bureaucratie die een simpele lijst net zo goed doet.\n\nEen scherpe vraag: “Welk van deze doelen laten we vallen als er morgen een nieuw bijkomt?”',
       ],
       example: {
@@ -266,7 +266,7 @@ export default {
         'W. Edwards Deming, de statisticus die na de oorlog kwaliteit doceerde in Japan, zette in Out of the Crisis (1986) 14 punten voor management op een rij. Punt 11: schaf quota op de vloer af, en schaf sturen op doelstellingen (management by objective) af, managen met getalsdoelen; zet er leiderschap voor in de plaats.\n\nZijn redenering: in een stabiel proces, waarvan de resultaten alleen rond een vast gemiddelde schommelen, bepaalt het systeem het resultaat. Een doel zonder methode verandert de druk, niet het resultaat. Zijn vraag was: met welke methode?',
         'De rekensom erachter: in een stabiel proces valt ongeveer de helft van de weken onder het gemiddelde, vanzelf. Zet het doel op het gemiddelde en ongeveer de helft van de weken wordt rood, en elke rode week leidt tot uitleg van ruis. De achtergrond staat in Kwaliteit: de basis (Spreiding: gewone en speciale oorzaken).\n\nBrian Joiner, die met Deming werkte, noemde drie manieren waarop mensen een doel halen: het systeem verbeteren, het systeem vervormen, of de data vervormen. Alleen de eerste helpt, en die vraagt een methode.',
         'Dat lijkt te botsen met de les over doelen. In “Goals gone wild” (2009) zetten Ordóñez en collega’s de bijwerkingen van doelen op een rij: een smalle blik, meer risico nemen, valsspelen. Locke en Latham antwoordden in hetzelfde nummer, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, dat de schade werd overdreven.\n\nEen werkbare verzoening: specifieke, lastige doelen helpen als mensen de middelen in de hand hebben en de methode bekend is. Ze schaden als het resultaat vooral door het systeem eromheen wordt bepaald.',
-        'Stretchdoelen, doelen ver voorbij alles wat ooit gehaald is, vragen extra zorg. Sitkin en collega’s (2011) beschreven een paradox: de organisaties die ze het best kunnen gebruiken, met recent succes en ruimte in mensen en geld, gebruiken ze het minst, terwijl organisaties die het moeilijk hebben ze het meest gebruiken en zich eraan bezeren.\n\nIn de praktijk vraagt een stretchdoel middelen, een aanpak waarin je mag leren, en toestemming om onderweg te missen. Hoshin kanri, op niveau 3, koppelt daarom elk doel aan zijn middelen.',
+        'Stretchdoelen, doelen ver voorbij alles wat ooit gehaald is, vragen extra zorg. Sitkin en collega’s (2011) beschreven een paradox: de organisaties die ze het best kunnen gebruiken, met recent succes en ruimte in mensen en geld, gebruiken ze het minst, terwijl organisaties die het moeilijk hebben ze het meest gebruiken en zich eraan bezeren.\n\nIn de praktijk vraagt een stretchdoel middelen, een aanpak waarin je mag leren, en toestemming om onderweg te missen. Hoshin kanri, dat een eigen les heeft, koppelt daarom elk doel aan zijn middelen.',
         'Wat misgaat: “vorig jaar min tien procent” voor elke fabriek; een manager die rood van het bord verbant; teams die maand na maand precies het doel halen, een sterke aanwijzing dat iemand de data vervormt.\n\nDeskundigen discussiëren nog steeds over Deming en doelen; veel lean-praktijkmensen houden doelen, maar alleen met een methode erbij.\n\nEen scherpe vraag bij elk nieuw doel: “Met welke methode?”',
       ],
       example: {
@@ -848,7 +848,7 @@ export default {
         },
       ],
       teach: [
-        'Het maandelijks prestatieoverleg is waar de plantmanager en zijn afdelingshoofden kijken naar de trage cijfers en de doorbraakdoelen, vaak in 60 tot 90 minuten. Het is geen lange versie van het dagelijkse tier-overleg: het gaat over trends, patronen die dagelijkse overleggen niet zien, en besluiten over mensen en geld.\n\nIn hoshin kanri, uit het onderwerp over doelen, is dit de maandelijkse check op elk doel.',
+        'Het maandelijks prestatieoverleg is waar de plantmanager en zijn afdelingshoofden kijken naar de trage cijfers en de doorbraakdoelen, vaak in 60 tot 90 minuten. Het is geen lange versie van het dagelijkse tier-overleg: het gaat over trends, patronen die dagelijkse overleggen niet zien, en besluiten over mensen en geld.\n\nIn hoshin kanri, uit de les Hoshin kanri en catchball, is dit de maandelijkse check op elk doel.',
         'Het belangrijkste hulpmiddel is de bowlingkaart (bowling chart): één regel per doel of KPI, twaalf maandkolommen, elk met plan en werkelijk, rood of groen gekleurd, zoals een scoreformulier bij bowlen. Zo zie je in één oogopslag waar het jaar uit koers ligt.\n\nVoeg een kolom year-to-date toe: het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe. Eén groene maand kan een rood jaar verbergen.',
         'Sturen op uitzonderingen (management by exception) betekent: bespreek de rode regels, plus groene regels die te mooi lijken om waar te zijn. Sla de rest over.\n\nVoor elke rode regel brengt de eigenaar een tegenmaatregel (countermeasure) op één pagina: het gat, de gevonden oorzaak, de actie, de eigenaar, de datum en het verwachte resultaat. Sommige fabrieken gebruiken er een A3 voor, één vel A3-papier. Stuur alles twee dagen vooraf, zodat het overleg is om te besluiten, niet om te lezen.',
         'Verbind het met het dagelijkse systeem. Een rode regel hoort al bekend te zijn uit de tier-overleggen; als het maandoverleg de eerste plek is waar een probleem opduikt, werkt het escaleren niet. De ladder van dagelijkse overleggen staat in Landen (Getrapt overleg en escaleren).\n\nVraag elk afdelingshoofd wat de teams in de maand aan het rood hebben gedaan. En gebruik dezelfde definities als de borden op de vloer, van de KPI-kaart.',
@@ -936,7 +936,7 @@ export default {
         'De meeste rood-groenborden vergelijken één punt met een doel. Dat haalt twee vragen door elkaar: is het goed genoeg (het doel), en is er iets veranderd (een signaal)?\n\nDonald Wheeler brengt in Understanding Variation (1993) de regelkaart (control chart) van de werkvloer naar managementcijfers, onder de naam procesgedragkaart. De achtergrond over gewone en speciale oorzaken staat in Kwaliteit: de basis (Spreiding: gewone en speciale oorzaken).',
         'De gangbare versie is de XmR-kaart, in Kwaliteit: de basis de I-MR-kaart genoemd: X voor de afzonderlijke waarden, mR voor het bewegend bereik (moving range), het verschil tussen elke waarde en de waarde ervoor, zonder op het teken te letten.\n\nDe natuurlijke procesgrenzen zijn het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik; waarden daartussen zijn de gewone ruis van dit proces. Het bewegend bereik krijgt een eigen bovengrens (upper range limit): 3,268 keer het gemiddelde bewegend bereik. Beide factoren zijn vaste constanten, geen keuze.',
         'Twee gangbare regels geven een signaal: een punt buiten de grenzen, of een lange reeks aan één kant van het gemiddelde. Wheeler telt acht op rij; Kwaliteit: de basis leert zeven, en sommige fabrieken gebruiken negen. Spreek per fabriek één aantal af en houd je eraan.\n\nZonder signaal vraag je niemand om één week uit te leggen. Is het proces stabiel maar het gemiddelde of de spreiding niet goed genoeg, dan moet het systeem veranderen: een verbeterproject, geen actie uit het overleg.',
-        'Vervang in het overleg “waarom was deze week rood?” door “is er een signaal?” Zo ja, zoek de speciale oorzaak, met feiten, oorzaak en afspraak uit het prestatiegesprek. Zo nee, en het niveau is niet goed genoeg, verander dan het systeem, zoals in de uitdaging van Deming (onderwerp 2).\n\nHerbereken de grenzen alleen na een echte, verklaarbare verandering. Leg het doel naast de grenzen: een doel dat erbinnen ligt, haal en mis je bij toeval.',
+        'Vervang in het overleg “waarom was deze week rood?” door “is er een signaal?” Zo ja, zoek de speciale oorzaak, met feiten, oorzaak en afspraak uit het prestatiegesprek. Zo nee, en het niveau is niet goed genoeg, verander dan het systeem, zoals in de les Doelen en spreiding: de uitdaging van Deming.\n\nHerbereken de grenzen alleen na een echte, verklaarbare verandering. Leg het doel naast de grenzen: een doel dat erbinnen ligt, haal en mis je bij toeval.',
         'Wat misgaat: grenzen berekend uit te weinig punten; grenzen verward met doelen of met de specificatiegrenzen van de klant; kaarten die er wel zijn, terwijl rood-groen nog steeds de discussie bepaalt.\n\nDeskundigen discussiëren over de statistiek. Wheeler vindt dat de grenzen voor de meeste data goed genoeg werken, ook als die niet klokvormig verdeeld zijn; anderen willen meer data of andere kaarten.\n\nEen scherpe vraag: “Is dit een signaal, of gewoon een normale week voor dit proces?”',
       ],
       example: {
```

## Fix: Old/New pairs for the drafts (L2)

Then run `node scripts/perfwire.mjs perf.kpis` (it rewrites the two lesson files and the sizes in `wiring.json`).

`docs/superpowers/content/drafts/perf.kpis/few.nl.js`

- Old: `Hoe doelen langs die lijn doorlopen staat in Doelen en targets.`
- New: `Hoe doelen langs die lijn doorlopen, hoort bij Doelen en targets.`
- Old: `Hoe dat bespelen werkt staat in Gedrag en prikkels.`
- New: `Hoe dat bespelen werkt, hoort bij Gedrag en prikkels.`

`docs/superpowers/content/drafts/perf.kpis/few.en.js`

- Old: `How goals run along that line is in Goals and targets.`
- New: `How goals run along that line belongs to Goals and targets.`
- Old: `How that works is in Behaviour and incentives.`
- New: `How that works belongs to Behaviour and incentives.`

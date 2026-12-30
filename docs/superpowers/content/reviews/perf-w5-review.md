# Review: wave W5 (perf.rhythm live, lessons rhythm and monthly out of pm.perform)

Range: b2172f342..f5121df0f plus the merge a8bd83a98 (tip of perf-w5), on top of perf-w4. Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 3.3, 6.1, 6.2 W5, 7.

**Verdict: approve.** No high or medium findings. No learner loses or changes progress in any case tried. The low findings are wording and one stale test message; none blocks the push.

## Findings

### Low

1. **The new hint on the opening question of the monthly lesson steers to a wrong option.** It speaks of the "scoreformulier" / "score sheet"; only the wrong option "Een ranglijst die de teams rangschikt op hun maandscores" / "monthly scores" shares that word. Writing checklist, "Hints". Reproduce: read `pre[0]` of `perf.rhythm.monthly`, nl and en. Pairs below.
2. **The new blurb of pm.perform reads wrongly.** The colon makes "het prestatiegesprek" consist of gaming and coaching, and "spelen met een target" is not natural Dutch. Reproduce: `pm.perform` in `src/content/courses/index.js`. In the diff.
3. **A pointer in perf.goals has a loose reference.** ogsmtest: "Hoe je zulke overleggen op elkaar laat aansluiten" follows sentences about how a red number is received, so "zulke" points at nothing clear. The lesson it names is right. Pairs below.
4. **Some wording in perf.rhythm is translated or stiff.** en: "cuts the knot", "touches today", "small or double", "the doubles", "the manager fills up", "whether it is meant", "it will be nothing", "turns it into a form"; nl: "de twaalf of zo doelen". Pairs below.
5. **The message of a browser check is stale.** `e2e/look.mjs` still says three coming places and five buttons, while the check itself tests two and six. In the diff.

### Notes (no change proposed)

- adjust: 460 in June with "in dit tempo 940" uses the rounded "ongeveer 80 per maand"; 460/6 is 76.7, which gives 920. The text says "ongeveer" and the content review accepted it. If you want it exact, use 470 in June, in the text and in both chart series, nl and en.
- Someone who passed the monthly lesson sees all 5 parts done, although r4 and its text are new. Its state goes from owned to passed, because r4 has no box yet. The four old boxes are kept. Same behaviour as in earlier waves.
- Reverting the wave commit by commit conflicts in the generated `perf.dashboards/wiring.json`. Reverting the merge, as the plan says, is clean. So wave 5 must land as a merge commit.
- meetings r1 sends "a choice with money and people" to the quarter, while decidemonth lets the month move this year's people and money. decidemonth explains the difference; no contradiction for the reader who gets that far.

## The eight points

1. **Block, slot by slot: right.** All 8 slots have the same question, right answer, answer position and explanation, nl and en. Reworded, each time one wrong option: cadence r0 and r2 (nl) and the opening question (en, which has no box). monthly r0 and r2 are identical; r1 and r3 only gain a hint; r4 is new and gets no box. Boxes rightly kept.
2. **Five waves together: right.** 1400 of 1400 simulated runs: v780, v781, W1 to W5, W5 withdrawn and shipped again, on three devices; online, mixed versions, a device that lags, long offline, and old backups of every version. Nothing lost, all devices end equal, a new device gets the same, a reload changes nothing. Rollback dry run: revert of the merge equals the W4 tree exactly; with the pin on `withdrawn: true` the validator passes and 811 of 811 related tests pass; shipping again equals the tip exactly.
3. **Changed guard: fine.** The made-up cases prove that the check can fail and pass. What is gone is the demand that real text is matched, and that demand cannot be met any more: no waiting lesson names a moved lesson. I put such a sentence in `pm/perform.nl.js`: without the module name the test fails, with it the test passes. A reference to an OLD title is not caught, and was not caught before either; a search finds none in the live lessons.
4. **Pointers: all keep their promise.** cascade to "Tien minuten aan het bord": that lesson does teach the daily start, and the sentence only says that the daily side begins there. ogsm to "Een ritme dat blijft draaien", part `often`: answered (finding 3 is about the wording). okr, part `agenda`: exact. 4DX and dashboards: fine. The introduction of pm.perform is true for the four lessons left; the blurb is true but badly put (finding 2). "De volgende les" (gaming) and "de vorige les" (campbell) are still right.
5. **The governance sentence: in place and natural**, nl and en, and equal to the plan. The rule that the line manager chairs as early as possible is consistent in cadence, daystart (the adviser opens the first times, then the team leader), review and the bank (b5, b33).
6. **Hints.** New: r1 is good, r3 is fine, the opening question is not (finding 1). Kept, monthly r0 and cadence r3: they give the method, not the answer; acceptable.
7. **Chart questions (b25, b27, b29, b30): right.** At 320 and 384 px, nl and en, nothing is cut off or overlaps, and labels and legends are readable. Each has exactly one right option and can be answered from the chart.
8. **The 12 lessons and the 37 bank items, nl and en: right.** Sums recomputed and right, apart from the rounding in the first note. No contradiction with the five modules before it. Language: finding 4.

## Checks

| Check | Result |
|---|---|
| Simulation | 1400 of 1400 |
| `npm test`, once, on tip + diff + pairs | 2724 pass, 0 fail, 2 skipped |
| After that run only the new hint was reworded: perf, hint, question, words, clarity and course tests again | 318 pass, 0 fail |
| Validator, on tip + diff + pairs | passed |
| `scripts/shellcheck.sh` in the scratch clone (checks HEAD, so the tip without the fix) | ok |
| `git apply --check` of the diff on the tip | applies |
| Rollback dry run | 811 of 811; both reverts give the expected tree |
| Charts in the browser, 5 charts, 4 combinations | nothing cut off or overlapping |
| A learner who passed both lessons | cadence owned, monthly passed, 4 boxes each at 5, nothing due under pm |

The disk of the machine was full until about 13:30 UTC. The version copies used by the simulation were compared with git (W4, W5) and with the copies of the wave 4 review (the others) afterwards: identical. Browser, test and rollback runs were done after that time.

## Not checked

e2e smoke, look and micro (look.mjs only for syntax after the edit); a real phone; dark mode; the live site and Supabase; the sources behind the facts; trial merges with other branches.

## Fix: tested diff (applies on the tip)

```diff
diff --git a/e2e/look.mjs b/e2e/look.mjs
index 21decb8cf..dd6e80799 100644
--- a/e2e/look.mjs
+++ b/e2e/look.mjs
@@ -150,7 +150,7 @@ const SCREENS = [
     setup: async (page) => { await seed(page, stateOf({ subject: 'perf' })); await page.evaluate(() => window.__app.go('home')); await page.locator('.map-place').first().waitFor(); },
     extra: async (page, check) => {
       check((await page.locator('.map-place.coming[role="img"]').count()) === 2 && (await page.locator('.map-place[role="button"], .map-place[tabindex]').count()) === 6
-        && (await page.locator('.map-place[role="button"][data-module="perf.data"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.rhythm"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.kpis"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.goals"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.variation"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.dashboards"]').count()) === 1, 'the three coming places are pictures, not buttons; perf.goals, perf.kpis, perf.data, perf.variation and perf.dashboards are the buttons');
+        && (await page.locator('.map-place[role="button"][data-module="perf.data"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.rhythm"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.kpis"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.goals"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.variation"]').count()) === 1 && (await page.locator('.map-place[role="button"][data-module="perf.dashboards"]').count()) === 1, 'the two coming places are pictures, not buttons; perf.goals, perf.kpis, perf.data, perf.variation, perf.dashboards and perf.rhythm are the buttons');
       const size = page.viewportSize();
       const widths = size.width < 560 ? (size.width === 390 ? [320, 360, 384, 390, 430] : [320]) : [size.width];
       // Android's font size 1.3 scales the pixel text sizes, so the tokens are scaled here.
diff --git a/src/content/courses/index.js b/src/content/courses/index.js
index e72f5ae47..213c65622 100644
--- a/src/content/courses/index.js
+++ b/src/content/courses/index.js
@@ -388,7 +388,7 @@ export const MODULES = [
     lessons: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition', 'pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers', 'pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational', 'pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'],
     questions: { 'pm.lead.power': 6, 'pm.lead.persuade': 6, 'pm.lead.influence': 6, 'pm.lead.coalition': 6, 'pm.lead.feedback': 6, 'pm.lead.candor': 7, 'pm.lead.difficult': 6, 'pm.lead.triggers': 6, 'pm.lead.listen': 6, 'pm.lead.kata': 7, 'pm.lead.cycle': 7, 'pm.lead.situational': 6, 'pm.lead.self': 7, 'pm.lead.stages': 6, 'pm.lead.teams': 8, 'pm.lead.safety': 7 },
     parts: { 'pm.lead.power': ['sources', 'junior', 'personal', 'commit', 'pitfalls'], 'pm.lead.persuade': ['seven', 'others', 'firm', 'honest', 'phrases'], 'pm.lead.influence': ['trade', 'giving', 'credible', 'map', 'onetoone'], 'pm.lead.coalition': ['network', 'rings', 'blocker', 'politics', 'sponsor'], 'pm.lead.feedback': ['sbi', 'behaviour', 'timing', 'up', 'receive'], 'pm.lead.candor': ['axes', 'quadrants', 'order', 'limits', 'sentences'], 'pm.lead.difficult': ['three', 'prepare', 'open', 'impact', 'agree'], 'pm.lead.triggers': ['three', 'truth', 'switch', 'kinds', 'decide'], 'pm.lead.listen': ['more', 'pies', 'silence', 'questions', 'experience'], 'pm.lead.kata': ['shape', 'conditions', 'five', 'roles', 'fit'], 'pm.lead.cycle': ['tools', 'size', 'mistakes', 'second', 'starter'], 'pm.lead.situational': ['styles', 'critique', 'grow', 'upwards', 'choose'], 'pm.lead.self': ['youngest', 'impostor', 'nerves', 'say', 'recover'], 'pm.lead.stages': ['five', 'doing', 'critique', 'vocabulary', 'newcomer'], 'pm.lead.teams': ['pyramid', 'research', 'recognise', 'outsider', 'commit'], 'pm.lead.safety': ['zones', 'toolkit', 'response', 'measure', 'start'] } },
-  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation and behaviour: gaming a target and coaching the leader in a review.', nl: 'Het prestatiegesprek en gedrag: spelen met een target en de leidinggevende coachen in het overleg.' },
+  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation, what numbers do to behaviour, and coaching the leader in the review.', nl: 'Het prestatiegesprek, wat cijfers met gedrag doen, en de leidinggevende coachen in het overleg.' },
     lessons: ['pm.perform.dialogue', 'pm.perform.gaming', 'pm.perform.campbell', 'pm.perform.coach'],
     questions: { 'pm.perform.dialogue': 4, 'pm.perform.gaming': 4, 'pm.perform.campbell': 4, 'pm.perform.coach': 4 } },
   { id: 'pm.negotiate', subject: 'pm', track: 'project', level: 3, title: { en: 'Negotiating and holding your ground', nl: 'Onderhandelen en voet bij stuk houden' }, blurb: { en: 'Preparing with interests and alternatives, offers and trades at the table, scope and fees with clients, and holding your ground with seniors.', nl: 'Voorbereiden met belangen en alternatieven, bieden en ruilen aan tafel, scope en tarief met klanten, en voet bij stuk houden tegenover senioren.' },
```

## Pairs for the draft files

Each Old occurs once in its file. Afterwards run `node scripts/perfwire.mjs perf.rhythm` and `node scripts/perfwire.mjs perf.goals`.

`docs/superpowers/content/drafts/perf.rhythm/review.nl.js`
- Old: `De naam komt van het scoreformulier bij bowlen. Wat kun je op zo’n formulier tijdens het spel volgen?`
- New: `Bij bowlen vul je het formulier het hele spel lang in, beurt voor beurt. Wat zou een bedrijf op die manier willen bijhouden?`

`docs/superpowers/content/drafts/perf.rhythm/review.en.js`
- Old: `The name comes from the score sheet in bowling. What can you follow on such a sheet during a game?`
- New: `In bowling you fill in the sheet all game long, turn by turn. What would a company want to track that way?`

`docs/superpowers/content/drafts/perf.rhythm/review.nl.js`
- Old: `de twaalf of zo doelen en KPI’s`
- New: `de ongeveer twaalf doelen en KPI’s`

`docs/superpowers/content/drafts/perf.goals/ogsm.nl.js`
- Old: `Hoe je zulke overleggen op elkaar laat aansluiten, staat`
- New: `Hoe je dit overleg laat aansluiten op de andere, staat`

`docs/superpowers/content/drafts/perf.goals/ogsm.en.js`
- Old: `How such meetings connect is in`
- New: `How this review connects to the other meetings is in`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`
- Old: `and who cuts the knot`
- New: `and who makes the decision`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`
- Old: `A sick colleague touches today.`
- New: `A sick colleague affects today.`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`
- Old: `are small or double.`
- New: `are small or duplicates.`

`docs/superpowers/content/drafts/perf.rhythm/cadence.en.js`
- Old: `merge the doubles and count`
- New: `merge the duplicates and count`

`docs/superpowers/content/drafts/perf.rhythm/daystart.en.js`
- Old: `and the manager fills up.`
- New: `and the manager’s desk fills up.`

`docs/superpowers/content/drafts/perf.rhythm/daystart.en.js`
- Old: `what it takes and whether it is meant.`
- New: `what it takes and whether the child is serious.`

`docs/superpowers/content/drafts/perf.rhythm/daystart.en.js`
- Old: `already saying it will be nothing.`
- New: `already saying it will come to nothing.`

`docs/superpowers/content/drafts/perf.rhythm/bank.en.js`
- Old: `Arranging a question turns it into a form.`
- New: `Arranging a question beforehand is what makes it an empty form.`

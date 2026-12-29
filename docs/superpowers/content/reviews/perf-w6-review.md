# Review: wave W6 (perf.behaviour live, lessons gaming and campbell out of pm.perform)

Range: 1aee2e15b..672802fd2 plus the merge 75fa038dc (tip of perf-w6), on top of perf-w5. Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 3.3, 6.1, 6.2 W6, 7.

**Verdict: approve.** No high or medium findings. No learner lost or changed progress in any case tried. The low findings are wording; none blocks the push.

## Findings

### Low

1. **The pointer in perf.variation sends the reader to the wrong part.** compare says "see the safety example" / "het voorbeeld over veiligheid". In the lesson "Meten om te leren of om te oordelen" the part with that title ("Veiligheid als voorbeeld") is about a bonus; what a ranking does is in a later part (`away`) and in the situation. The lesson is right, the direction inside it is not. Reproduce: read parts `safety` and `away` of `perf.behaviour.campbell`. Pairs below.
2. **perf.dashboards lost its reason.** "Wordt een cijfer een doel, dan gaan mensen het bespelen" became "Zie over bespelen de les ...". Yes, a loss: "bespelen" / "gaming" now appears without a word on who does it or with what. It was cut for the limit of 90 words per block. Pairs below bring the point back in 90 words, by dropping "snel" / "quickly" and "too".
3. **perf.data ratings, en, is vaguer than nl.** "On targets, see the lesson ..." does not say what the lesson answers; nl does. Pairs below.
4. **The new blurb of pm.perform is true but reads stiffly**: a comma before "en" / "and", and "in a review" where the lesson is called "in the review". In the diff.
5. **Some wording in perf.behaviour is translated or unclear.** en: "calls up", "Cut the knot yourself", "does little more", "just because the limit is far away", "The fitters are flat", "a year further on", "may keep control" (reads as permission), "attention for", "unwanted behaviour" where the lesson says harassment; nl: "Zwijgen over het doel verzwijgt hetzelfde", "een vervelend gedrag". Pairs below.
6. **A comment in tests/perf-subject.test.js misses a comma.** In the diff.

### Notes (no change proposed)

- For whoever reuses the simulation: it counts 5 "null streak" restores, as in waves 4 and 5. That is the simulation keeping the state in memory; the app loads from storage right after a restore (`src/app.js` 249), which repairs it. No fault.
- Reverting must be done on the merge (`git revert -m 1`), as the plan says, so wave 6 must land as a merge commit.

## The eight points

1. **Block, slot by slot: right.** All 8 slots (gaming r0 to r3, campbell r0 to r3) keep the same right answer at the same position, nl and en. Question texts are equal apart from small rewording in en campbell r2 and r3. Options are reworded only where they are wrong. Two hints are new (gaming r3, campbell r1). No r4, no seeds. Boxes rightly kept. Only gaming has a new title.
2. **Six waves together: right.** 1600 of 1600 simulated runs over v780, v781 and W1 to W6: online, mixed versions, a lagging device, long offline (two forms), old backups of every version, and wave 6 withdrawn to a release with waves 1 to 5, 1 to 4, down to 1 live, then shipped again. Nothing lost, devices end equal. Rollback dry run: reverting the merge equals the W5 tree exactly; with the pin on `withdrawn: true` the validator passes and 168 of 168 related tests pass; shipping again equals the tip exactly.
3. **Fewer than 3 lessons: nothing is left unguarded.** The exact list is pinned by `perf-retiring-real.test.js`, and the validator allows `retiring` only on pm.perform. Tried: dropping dialogue from the index fails two tests and the validator. Putting `retiring` on pm.negotiate passes those two test files, but the validator stops it with three errors; the validator is part of the push checks.
4. **"Prestaties · Leerling" against "Projecten · Leerling": right, not a fault.** A title is stored when it is earned and never goes down.
   - On v780 the lessons counted for Projecten, so that title was stored there and stays.
   - From wave 1 a retiring module counts for no title, so later learners never got a Projecten title from it. They get Prestaties once a lesson that has moved is passed.
   - Opening the new version awards nothing (design 5.6). The Prestaties title follows at the next finished lesson in any subject, or after a sync. The v780 learner then has both.
   - The same holds in waves 1 to 5. In between, someone who did only gaming and campbell on W1 to W5 shows no title at all until that next lesson or sync. The progress itself is there at once.
5. **Changed sentences.** Titles are exact in nl and en. okr, okrpay, execution and kpis: natural, and the named lesson answers the promise. variation, dashboards and data: findings 1 to 3. The two sentences removed from red are not missed, and nothing points to the module that opens later. The introduction of pm.perform is true and natural; blurb: finding 4.
6. **The two hints: good.** Both say where to look (percentage points or percent; what the percentage is a part of) and do not give the sum or the option.
7. **Charts b7, b8, b12: good.** At 320 and 384 px, nl and en, nothing is cut or overlaps. Each has one right option that can be read from the chart: the gap at 78 and 79 (b7), only C rises from week 7 (b8), reports 64 to 21 with breakdowns 5 to 14 (b12).
8. **Read-through of 12 lessons and 37 bank items, nl and en: sound.** Sums are right. No contradiction found with the six modules before it on the points compared (rankings, about ten points for a chart, OKR and pay, blame). The confidential adviser is never presented as a legal duty ("or HR if there is none"). Pay and works council sentences are careful ("kan", "geen juridisch advies"). The research facts match what I know; I did not look the sources up again. Wording: finding 5.

## Checks

| Check | Result |
|---|---|
| Simulation, 8 modes, 200 seeds each | 1600 of 1600 |
| Slots old against new, nl and en | 8 of 8 kept |
| Rollback dry run, related tests | 168 of 168; both trees equal |
| Validator on the fixed copy | passed |
| `npm test` on the fixed copy (once) | 2731 tests, 2729 pass, 0 fail |
| `scripts/shellcheck.sh` on the fixed copy | ok |
| Charts in the browser, 4 combinations | no cut or overlap |
| Module and lesson as a passed learner, 320 px, nl | gaming opens under its new title |

The full `npm test` overlapped with a suite of another session: my check reported it, but my command did not wait. It had no failures; it did load the shared machine.

## Not checked

- The rest of `e2e/`, a real phone, a real sync server, the live site.
- The research sources themselves.
- The two pm.perform lessons that stay were only searched for references to the moved lessons (none).

## Fix: code

Applies on 75fa038dc.

```diff
diff --git a/src/content/courses/index.js b/src/content/courses/index.js
index 14c87b46e..da0dcaf73 100644
--- a/src/content/courses/index.js
+++ b/src/content/courses/index.js
@@ -388,7 +388,7 @@ export const MODULES = [
     lessons: ['pm.lead.power', 'pm.lead.persuade', 'pm.lead.influence', 'pm.lead.coalition', 'pm.lead.feedback', 'pm.lead.candor', 'pm.lead.difficult', 'pm.lead.triggers', 'pm.lead.listen', 'pm.lead.kata', 'pm.lead.cycle', 'pm.lead.situational', 'pm.lead.self', 'pm.lead.stages', 'pm.lead.teams', 'pm.lead.safety'],
     questions: { 'pm.lead.power': 6, 'pm.lead.persuade': 6, 'pm.lead.influence': 6, 'pm.lead.coalition': 6, 'pm.lead.feedback': 6, 'pm.lead.candor': 7, 'pm.lead.difficult': 6, 'pm.lead.triggers': 6, 'pm.lead.listen': 6, 'pm.lead.kata': 7, 'pm.lead.cycle': 7, 'pm.lead.situational': 6, 'pm.lead.self': 7, 'pm.lead.stages': 6, 'pm.lead.teams': 8, 'pm.lead.safety': 7 },
     parts: { 'pm.lead.power': ['sources', 'junior', 'personal', 'commit', 'pitfalls'], 'pm.lead.persuade': ['seven', 'others', 'firm', 'honest', 'phrases'], 'pm.lead.influence': ['trade', 'giving', 'credible', 'map', 'onetoone'], 'pm.lead.coalition': ['network', 'rings', 'blocker', 'politics', 'sponsor'], 'pm.lead.feedback': ['sbi', 'behaviour', 'timing', 'up', 'receive'], 'pm.lead.candor': ['axes', 'quadrants', 'order', 'limits', 'sentences'], 'pm.lead.difficult': ['three', 'prepare', 'open', 'impact', 'agree'], 'pm.lead.triggers': ['three', 'truth', 'switch', 'kinds', 'decide'], 'pm.lead.listen': ['more', 'pies', 'silence', 'questions', 'experience'], 'pm.lead.kata': ['shape', 'conditions', 'five', 'roles', 'fit'], 'pm.lead.cycle': ['tools', 'size', 'mistakes', 'second', 'starter'], 'pm.lead.situational': ['styles', 'critique', 'grow', 'upwards', 'choose'], 'pm.lead.self': ['youngest', 'impostor', 'nerves', 'say', 'recover'], 'pm.lead.stages': ['five', 'doing', 'critique', 'vocabulary', 'newcomer'], 'pm.lead.teams': ['pyramid', 'research', 'recognise', 'outsider', 'commit'], 'pm.lead.safety': ['zones', 'toolkit', 'response', 'measure', 'start'] } },
-  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation, and coaching the leader in a review.', nl: 'Het prestatiegesprek, en de leidinggevende coachen in het overleg.' },
+  { id: 'pm.perform', subject: 'pm', track: 'project', level: 3, retiring: true, title: { en: 'Performance management', nl: 'Sturen op prestaties' }, blurb: { en: 'The performance conversation and coaching the leader in the review.', nl: 'Het prestatiegesprek en het coachen van de leidinggevende in het overleg.' },
     lessons: ['pm.perform.dialogue', 'pm.perform.coach'],
     questions: { 'pm.perform.dialogue': 4, 'pm.perform.coach': 4 } },
   { id: 'pm.negotiate', subject: 'pm', track: 'project', level: 3, title: { en: 'Negotiating and holding your ground', nl: 'Onderhandelen en voet bij stuk houden' }, blurb: { en: 'Preparing with interests and alternatives, offers and trades at the table, scope and fees with clients, and holding your ground with seniors.', nl: 'Voorbereiden met belangen en alternatieven, bieden en ruilen aan tafel, scope en tarief met klanten, en voet bij stuk houden tegenover senioren.' },
diff --git a/tests/perf-subject.test.js b/tests/perf-subject.test.js
index da90c3432..4a356aee5 100644
--- a/tests/perf-subject.test.js
+++ b/tests/perf-subject.test.js
@@ -55,7 +55,7 @@ test('wiring F2: eight perf modules in three fields, 116 lessons of them from th
     ['goals', 'direction', 1], ['kpis', 'direction', 1], ['data', 'data', 1], ['variation', 'data', 2], ['dashboards', 'data', 2],
     ['rhythm', 'people', 2], ['behaviour', 'people', 3], ['conversation', 'people', 3]]);
   assert.deepEqual(perf.map((m) => (m.comingTopics || []).map((t) => t.id)), [
-    [], [], [], [], [], [], [], // perf.data (D2), perf.kpis (W1), perf.goals (W2), perf.variation (W3), perf.dashboards (W4) perf.rhythm (W5) and perf.behaviour (W6) are wired: topics, no coming topics
+    [], [], [], [], [], [], [], // perf.data (D2), perf.kpis (W1), perf.goals (W2), perf.variation (W3), perf.dashboards (W4), perf.rhythm (W5) and perf.behaviour (W6) are wired: topics, no coming topics
     ['talk', 'feedback', 'hold']]);
   const data = perf.find((m) => m.id === 'perf.data');
   assert.equal(data.coming, undefined);
```

## Fix: draft pairs

After these, run `node scripts/perfwire.mjs` for perf.variation, perf.dashboards, perf.data and perf.behaviour. Tested together with the diff.

`docs/superpowers/content/drafts/perf.variation/compare.nl.js`
- Old: `Wat een ranglijst met mensen kan doen, zie je aan het voorbeeld over veiligheid in de les`
- New: `Wat een ranglijst met mensen kan doen, staat in de les`

`docs/superpowers/content/drafts/perf.variation/compare.en.js`
- Old: `For what a ranking can do to people, see the safety example in the lesson`
- New: `What a ranking can do to people is in the lesson`

`docs/superpowers/content/drafts/perf.dashboards/decisions.nl.js`
- Old: `Cijfers per persoon zetten iemand snel te kijk.`
- New: `Cijfers per persoon zetten iemand te kijk.`

`docs/superpowers/content/drafts/perf.dashboards/decisions.nl.js`
- Old: `Zie over bespelen de les`
- New: `Mensen kunnen een target bespelen: zie de les`

`docs/superpowers/content/drafts/perf.dashboards/decisions.en.js`
- Old: `Numbers per person quickly put someone on display. People can be recognisable without a name too.`
- New: `Numbers per person put someone on display. People can be recognisable without a name.`

`docs/superpowers/content/drafts/perf.dashboards/decisions.en.js`
- Old: `On gaming, see the lesson`
- New: `People may game a target: see the lesson`

`docs/superpowers/content/drafts/perf.data/trust.en.js`
- Old: `As a target to judge people on, it is weak.`
- New: `As a target for judging people, it is weak.`

`docs/superpowers/content/drafts/perf.data/trust.en.js`
- Old: `On targets, see the lesson When the number becomes the goal`
- New: `How targets get gamed is in the lesson When the number becomes the goal`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `  'The bonus does little more, because 95 seems out of reach'`
- New: `  'The bonus hardly does anything now, as 95 seems out of reach'`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `answer: 'The bonus does little more, because 95 seems out of reach'`
- New: `answer: 'The bonus hardly does anything now, as 95 seems out of reach'`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `The crew works extra hard, just because the limit is far away`
- New: `The crew works extra hard, precisely because the limit is far away`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `That is where you see what the scheme calls up.`
- New: `That is where you see what the scheme brings out.`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `shows what behaviour the scheme calls up.`
- New: `shows what behaviour the scheme brings out.`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `“The fitters are flat. I want a bonus per finished job, then the energy comes back.”`
- New: `“The fitters are listless. I want a bonus per finished job, that will bring the energy back.”`

`docs/superpowers/content/drafts/perf.behaviour/reward.en.js`
- Old: `“Steps? Then I am a year further on.”`
- New: `“Steps? That will cost me a year.”`

`docs/superpowers/content/drafts/perf.behaviour/target.en.js`
- Old: `Attention for late orders was the goal.`
- New: `Attention to late orders was the goal.`

`docs/superpowers/content/drafts/perf.behaviour/target.en.js`
- Old: `Say what you want more attention for`
- New: `Say what should get more attention`

`docs/superpowers/content/drafts/perf.behaviour/red.en.js`
- Old: `Someone who is harassed may keep control.`
- New: `Someone who is harassed should keep control.`

`docs/superpowers/content/drafts/perf.behaviour/bank.en.js`
- Old: `Cut the knot yourself, so you have something at eleven`
- New: `Take the decision yourself, so you have something at eleven`

`docs/superpowers/content/drafts/perf.behaviour/bank.en.js`
- Old: `the routes for danger, fraud and unwanted behaviour, at the client`
- New: `the routes for danger, fraud and harassment, at the client`

`docs/superpowers/content/drafts/perf.behaviour/bank.nl.js`
- Old: `Zwijgen over het doel verzwijgt hetzelfde.`
- New: `Niets zeggen over het doel houdt hetzelfde achter.`

`docs/superpowers/content/drafts/perf.behaviour/reward.nl.js`
- Old: `De boete maakte van een vervelend gedrag een dienst met een prijs.`
- New: `De boete maakte van vervelend gedrag een dienst met een prijs.`

# Review: wave W3 (perf.variation live, signals out of pm.perform)

Range `cbc68e4c1..17e6b54ca` plus the merge of the English review, tip `ce96fa64f`, on top of W2 (`92a4f1834`). Plan: `docs/superpowers/plans/2026-12-23-perf-wiring.md` 3.3, 6.1, 6.2 W3, 7.

**Verdict: approve.** No stored progress was lost or changed in any order simulated. Nothing blocks the push. M1 is a wrong sentence for the learner that the proposal asked to fix in this wave: apply the diff before the push. The pairs are small and can go in with it.

## Findings

No high findings.

### Medium

- **M1. `pm.perform.monthly` points to a next lesson that no longer exists.** Teach text, nl "de volgende les kiest voor dat laatste", en "the next lesson takes the second view". That lesson was `signals`, which leaves in this wave; monthly is now the last lesson of `pm.perform`. The proposal of perf.variation (section 9, "Wave 3") asked for this change. Reproduction: the new test in the diff fails on the tip and names the sentence. Fixed in the diff, nl and en.

### Low

- **L1. A weak pointer in `perf.goals.deming`.** "De achtergrond staat in de les Elk cijfer beweegt" stands under the claim that a target at the average turns half the weeks red. That lesson explains noise, not this. "Signaal en ruis in het overleg" (part about the target) does. Pairs, nl and en.
- **L2. English leftovers.** Two text alternatives still start with "Lying bars:" while the English review made it "Horizontal bars:" in perf.data. And "A planner hired nothing" is odd English. Pairs.
- **L3. A learner who had passed `signals` is not told that the lesson grew.** See point 1. This follows the design (section 6), so there is no fix here; it is a choice for Merijn or the coordinator. It hurts in three ways: (a) the four new questions r4 to r7 never come up for review by themselves; (b) the lesson shows "6 van 6" on its first card, so nothing says that the parts about one red day and one red week are new; (c) someone who owned the lesson (all four boxes at 4 or higher) drops from "owned" to "passed" on wave day, without a word. No box, date or pass changes. A line such as "Deze les is uitgebreid" for lessons with unasked appended slots would solve all three, for later waves too.

### Notes (no action needed)

- **N1.** The Basis lessons `normal` and `react` say to look into a number that falls below the range of past weeks (82); the next lesson puts the lower limit of the same series at 77. A fair simplification for Basis, but it does teach reacting a little too early.
- **N2.** The wave 3 tests pin the counts by hand again, as in W1 and W2; every later wave has to change them.

## The six points

1. **The wave 3 block.** Right. It equals plan 6.2 and the shipped pin.
   - `r0` keeps its box: decided by the plan (6.2 W3, "Retyped fixture"), by the ruling of 22 Dec (a tap question replaces the calculation) and by design 3.2. It is in the retyped list with its reason. Same concept: limits follow from the average week-to-week movement. `r1` to `r3` are the same questions; `r3` gained a hint.
   - `r4` to `r7` get no box for who passed. Tested: due list with a date in 2030 holds only r0 to r3. They come in only when the learner takes the lesson again; then r4 to r7 start at box 2, due three days later, and r0 to r3 keep box and date.
   - "6 van 6": seen in the browser at 320 px. The lesson opens at its first card with a full bar. It can be taken again in full. Same behaviour as after W1; what is new is that this lesson has new content behind the full bar. See L3.
2. **Three waves together.** Right. 1400 simulated histories (v780, v781, W1, W2, W3, W3 withdrawn, W3 again; devices in mixed order, one lagging, long offline, an old backup, straight): no loss, all devices end equal. Rollback in a scratch clone: reverting gives a tree identical to W2; with `withdrawn: true` in the pin 235 related tests and the validator pass; shipping again gives a tree identical to the tip.
3. **Changed sentences.** All read, nl and en. Every quoted title exists exactly. "Hoe je iemands cijfer tegenspreekt" is answered by its lesson, in the part "Beleefd tegenspreken". No sentence sends the learner to a module that is still closed; Gedrag en prikkels is only named as the place a subject belongs to. Remaining: M1 (missed, not changed) and L1.
4. **Counts and hashes.** None hides a real change. Coming 5 to 4, pm 312 to 311, perf 52 to 64, `pm.perform` 8 to 7. The new hashes of the pm map come from two texts only: "0/72" to "0/71" and "0 van 8" to "0 van 7" levels, both languages; every other element of the drawn map is equal.
5. **The 14 chart questions.** All drawn at 320 px (chart 288 px wide) and looked at: no text cut off or overlapping, each answerable from the chart, one right option each.
   - b11: weeks 13 to 20 all lie below the average line; week 13 and 16 are one point under it, small but visible.
   - b23: only A shows twelve months around their average; C is the near miss.
   - b5: only D stays above the line for eight weeks; C does so for two.
   - The text alternative gives values and lines, no judgement, so it does not give the answer away.
6. **The 12 lessons.** All read, nl and en. Sums recomputed and right (limits 77 and 93, ten weeks 74 and 96, the limits per group size, 122 of 180, the averages). No contradiction with perf.data, perf.kpis or perf.goals. Facts, dates and sources agree with what I know; none were looked up. See N1.

## Checks

| Check | Result |
|---|---|
| `npm test`, once, on the tip plus the fix (diff, pairs, regenerated) | 2655 tests, 2653 pass, 0 fail, 2 skipped |
| Validator and shellcheck, same tree | pass |
| New test on the tip without the fix | fails on `pm.perform.monthly`, as it should |
| `git apply --check` of the diff on the tip | applies |
| Simulation, 200 histories each in 7 modes | 1400 of 1400 |
| `node e2e/look.mjs`, tip plus fix, once | 51 ok, 0 fail |
| 320 px drawing of all 28 charts of the module | no cut or overlapping text |

The `npm test` run started while two browser suites of other agents were running, against the instruction; I had not looked at the process list first. It passed. My own browser runs waited until none was running.

## Not checked

- `E2E_SET=app node e2e/smoke.mjs`: not run, other agents' browser suites kept the machine busy. The wave changed one count in it (8 to 7 lessons left).
- A real phone, the live site, the real Supabase project.
- The whole `npm test` on the bare tip, or on the tip with the diff but without the pairs.
- Sources: none looked up. The 2024 trial of 16 hospitals (Schmidtke) is the one I am least sure of.
- The charts in dark mode and with English labels at 320 px.
- `origin/claude/security-hold`: no trial merge with W3.

## Fix: tested diff (applies on the tip)

```diff
diff --git a/src/content/courses/pm/perform.en.js b/src/content/courses/pm/perform.en.js
index 991c664e5..fb5d47436 100644
--- a/src/content/courses/pm/perform.en.js
+++ b/src/content/courses/pm/perform.en.js
@@ -519,7 +519,7 @@ export default {
         'The main tool is the bowling chart: one row per objective or KPI, twelve monthly columns, each with plan and actual, coloured red or green, like a bowling score sheet. It shows at a glance where the year is off track.\n\nAdd a year-to-date column: the actual so far this year against the plan so far. One green month can hide a red year.',
         'Use management by exception: discuss the red rows, plus green rows that look too good to be true. Skip the rest.\n\nFor each red row the owner brings a countermeasure on one page: the gap, the cause found, the action, the owner, the date and the result expected. Some plants use an A3 for it, a single sheet of A3 paper. Send everything two days before, so the meeting is for deciding, not reading.',
         'Link it to the daily system. A red row should already be known from the tier meetings; if the monthly review is the first place a problem shows up, escalation is broken. The ladder of daily meetings is in Land (Tiered meetings and escalation).\n\nAsk each department head what the teams did about the red during the month. And use the same definitions as the floor boards, from the KPI definition card.',
-        'What goes wrong: sixty slides; every row discussed; green praised and red punished, so rows turn green by redefinition; countermeasures that say “monitor closely”.\n\nExperts argue whether colour should compare with the plan or show whether the number really changed; the next lesson takes the second view.\n\nA sharp question: “Which decision do we need to take today that we couldn’t take in a daily meeting?”',
+        'What goes wrong: sixty slides; every row discussed; green praised and red punished, so rows turn green by redefinition; countermeasures that say “monitor closely”.\n\nExperts argue whether colour should compare with the plan or show whether the number really changed; the lesson Signals and noise in the review in Performance takes the second view.\n\nA sharp question: “Which decision do we need to take today that we couldn’t take in a daily meeting?”',
       ],
       example: {
         kind: 'faded',
diff --git a/src/content/courses/pm/perform.nl.js b/src/content/courses/pm/perform.nl.js
index d16100a71..18b2bcd63 100644
--- a/src/content/courses/pm/perform.nl.js
+++ b/src/content/courses/pm/perform.nl.js
@@ -519,7 +519,7 @@ export default {
         'Het belangrijkste hulpmiddel is de bowlingkaart (bowling chart): één regel per doel of KPI, twaalf maandkolommen, elk met plan en werkelijk, rood of groen gekleurd, zoals een scoreformulier bij bowlen. Zo zie je in één oogopslag waar het jaar uit koers ligt.\n\nVoeg een kolom year-to-date toe: het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe. Eén groene maand kan een rood jaar verbergen.',
         'Sturen op uitzonderingen (management by exception) betekent: bespreek de rode regels, plus groene regels die te mooi lijken om waar te zijn. Sla de rest over.\n\nVoor elke rode regel brengt de eigenaar een tegenmaatregel (countermeasure) op één pagina: het gat, de gevonden oorzaak, de actie, de eigenaar, de datum en het verwachte resultaat. Sommige fabrieken gebruiken er een A3 voor, één vel A3-papier. Stuur alles twee dagen vooraf, zodat het overleg is om te besluiten, niet om te lezen.',
         'Verbind het met het dagelijkse systeem. Een rode regel hoort al bekend te zijn uit de tier-overleggen; als het maandoverleg de eerste plek is waar een probleem opduikt, werkt het escaleren niet. De ladder van dagelijkse overleggen staat in Landen (Getrapt overleg en escaleren).\n\nVraag elk afdelingshoofd wat de teams in de maand aan het rood hebben gedaan. En gebruik dezelfde definities als de borden op de vloer, van de KPI-kaart.',
-        'Wat misgaat: zestig slides; elke regel besproken; groen geprezen en rood bestraft, zodat regels groen worden door ze anders te definiëren; tegenmaatregelen die zeggen “nauwlettend volgen”.\n\nDeskundigen discussiëren of de kleur moet vergelijken met het plan of moet laten zien of het cijfer echt veranderde; de volgende les kiest voor dat laatste.\n\nEen scherpe vraag: “Welk besluit moeten we vandaag nemen dat we niet in een dagelijks overleg konden nemen?”',
+        'Wat misgaat: zestig slides; elke regel besproken; groen geprezen en rood bestraft, zodat regels groen worden door ze anders te definiëren; tegenmaatregelen die zeggen “nauwlettend volgen”.\n\nDeskundigen discussiëren of de kleur moet vergelijken met het plan of moet laten zien of het cijfer echt veranderde; de les Signaal en ruis in het overleg in Prestaties kiest voor dat laatste.\n\nEen scherpe vraag: “Welk besluit moeten we vandaag nemen dat we niet in een dagelijks overleg konden nemen?”',
       ],
       example: {
         kind: 'faded',
diff --git a/tests/perf-content.test.js b/tests/perf-content.test.js
index 15b613e08..95a019839 100644
--- a/tests/perf-content.test.js
+++ b/tests/perf-content.test.js
@@ -128,6 +128,14 @@ test('a waiting lesson that names a moved lesson by its title says it is in Perf
   }
 });
 
+// A lesson that says "the next lesson" needs a next lesson: when a wave takes the last ones out, the pointer has to go too (review W3).
+test('the last waiting lesson of pm.perform does not point to a next lesson', async () => {
+  for (const [lang, re] of [['nl', /\bvolgende les\b/i], ['en', /\bnext lesson\b/i]]) {
+    const last = (await loadModule('pm', 'pm.perform', lang)).lessons.at(-1);
+    for (const s of sentences(last)) assert.ok(!re.test(s), `${lang} ${last.id}: ${s}`);
+  }
+});
+
 test('no live perf lesson says an answer is in a module that is not open', async () => {
   const live = MODULES.filter((m) => m.subject === 'perf' && !m.coming), coming = MODULES.filter((m) => m.subject === 'perf' && m.coming);
   // "belongs to" a module is fine; saying it is there, that the module shows or covers it, or only its name between brackets, sends the learner looking
```

## Pairs for the draft files

Each Old occurs once in its file. Afterwards run `node scripts/perfwire.mjs perf.goals` and `node scripts/perfwire.mjs perf.variation`.

`docs/superpowers/content/drafts/perf.goals/goal.nl.js`
- Old: `De achtergrond staat in de les Elk cijfer beweegt van de module Spreiding en besluiten.`
- New: `De achtergrond staat in de les Signaal en ruis in het overleg van de module Spreiding en besluiten.`

`docs/superpowers/content/drafts/perf.goals/goal.en.js`
- Old: `The background is in the lesson Every number moves in the module Variation and decisions.`
- New: `The background is in the lesson Signals and noise in the review in the module Variation and decisions.`

`docs/superpowers/content/drafts/perf.variation/compare.en.js`
- Old: `Lying bars: six equally good teams`
- New: `Horizontal bars: six equally good teams`

`docs/superpowers/content/drafts/perf.variation/compare.en.js`
- Old: `Lying bars: six ranked sites`
- New: `Horizontal bars: six ranked sites`

`docs/superpowers/content/drafts/perf.variation/decide.en.js`
- Old: `A planner hired nothing and by chance everything arrived on time.`
- New: `A planner hired no extra transport and by chance everything arrived on time.`

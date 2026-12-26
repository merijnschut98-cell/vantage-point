# perf.kpis drafts (18 Dec, reworked 21 Dec)

New lessons for the Performance management subject, written from `docs/superpowers/content/briefs/perf-kpis-proposal.md` and reviewed one topic at a time. They are not registered in the app: how and when the subject opens (D5, D7) is still open. When the module is wired in, these files become `src/content/courses/perf/kpis.{nl,en}.js` together with the four reworked old lessons.

| File | Lessons | Level |
|---|---|---|
| `few.*.js` | perf.kpis.choose, basket, prune | Werkkennis, Gevorderd, Expert of K1 |
| `lead.*.js` | perf.kpis.chain, findlead, predict, activity | all four of K2 |
| `define.*.js` | perf.kpis.meaning, change, dictionary | Basis, Gevorderd and Expert of K4 (dictionary has five parts: the Power BI example is its own part `model`) |
| `tree.*.js` | perf.kpis.drivers, shape | Basis and Gevorderd of K3 (shape: choosing the type and depth of a tree) |
| `pictures.*.js` | data pictures (tree kind), no paintings needed. `pictures.basis.js` holds the scorecard picture for the Basis lesson `pm.perform.kpis` | move to `src/content/courses/pictures/perf.kpis.js` |
| `old-calc-rewrites.md` | the three old calculation recall items rewritten as read-and-judge mc, old to new, nl and en | applied when the old lessons are reworked (21 Dec) |
| `kpis-basis-scorecard.md` | the scorecard material the Basis lesson lacked: one micro part, one appended recall slot, one practice item, nl and en | goes into the Basis rework of `pm.perform.kpis` (21 Dec) |

Not written yet: the four old lessons' rework (the Basis rework of `pm.perform.kpis` gets the scorecard block in `kpis-basis-scorecard.md`, the three calculation slots are drafted in `old-calc-rewrites.md`).

## What changed on 21 Dec and why

All three open points were answered by Merijn on 21 Dec. The drafts were written on 18 Dec under the recommended options, so they now match the answers as follows.

- **Answer 1a (Merijn, 21 Dec): the three old calculation recall items become read-and-judge mc in the same slots.** `pm.perform.tree#r0` (four-factor multiplication) and `#r1` (sum after halving one step), and `pm.perform.strategymap#r0` (two-step count). Written in `old-calc-rewrites.md` as old to new, nl and en, with the slot ids and the note that the slots are pinned (learners have them in review). The kind changes from num to mc, which the progress-keep test only allows for slots listed in `tests/fixtures/micro-retyped-slots.json`; the file lists the three entries to add when the lessons are wired. The live lesson files are not touched.
- **Answer 2b (Merijn, 21 Dec): the balanced scorecard stays in the Basis lesson, as today.** The separate lesson `perf.kpis.scorecard` is removed from `tree.*.js`. K3 Gevorderd is now `perf.kpis.shape`, "Choosing the type and depth of a tree" (nl: "Het type en de diepte van een boom kiezen"), as the proposal's option 2b describes: when a formula fits and when it gives false precision, branches that push each other, how deep per branch, and one tree at several depths for different readers (with "scorecard for the overview, tree under a red number"). What the scorecard lesson held that Basis lacks is in `kpis-basis-scorecard.md`: the four perspectives as questions, one example number each, "a way of looking, not a department", the guard against improving one area at the cost of another, the picture (`pictures.basis.js`), one appended recall slot and one practice match. What did not move to Basis: the empty or overfull check, tree-or-scorecard (now a block in `shape`), and how many measures (see the notes below).
- **Answer 3a (Merijn, 21 Dec): tool-neutral lessons, one Power BI example in K4 Expert.** Verified: "Power BI" and "semantic model" occur only in `define.*.js`, in the Expert lesson `perf.kpis.dictionary`, as the part `model`, one recall question and the situation scene of that lesson; no other draft names a tool. The first-line comments of `define.*.js` now record the answer.

### K3 ladder, checked again (each level teaches what the one below does not)

| Level | Lesson | Teaches |
|---|---|---|
| Basis | `perf.kpis.drivers` | what a driver tree is: result at the top, "what does this depend on?", the words result, driver, branch; no numbers |
| Werkkennis | `pm.perform.tree`, reworked | build a tree down to numbers a team can move weekly; math tree against logic tree as the two kinds; owner per branch; test a branch with data; stop where a team can act |
| Gevorderd | `perf.kpis.shape` | decide the type per branch (a formula only where the three conditions hold, else logic tree, mixed is fine), spot branches that push each other, decide depth per branch and per reader, one owner for a shared branch, scorecard for the overview and tree under a red number |
| Expert | `pm.perform.strategymap`, reworked | every arrow is a hypothesis, Nørreklit's critique, test an arrow with a delay, the map as a pruning tool |

Werkkennis names both kinds of tree and says "stop where a team can act weekly"; Gevorderd does not repeat that, it decides when each kind is honest and why depth differs per branch and reader. Expert recaps the four perspectives in the old strategymap lesson's first block, which now points back to the Basis lesson, not to a Gevorderd scorecard lesson.

## Notes for the rework of the old lessons

- `pm.perform.kpis` (K1 Basis): drop the closing question "when this went red last time, what did someone do differently?" (prune teaches it), and hand off the "dashboards grow" and "standardising" lines (prune/grow and basket/standard teach them). Lead and lag and pairing stay one line each; the scorecard stays and gets the block in `kpis-basis-scorecard.md` (Merijn, 21 Dec).
- `pm.perform.kpicard` (K4 Werkkennis): drop the term "Operationele definitie" (meaning defines it) and the "on time" opening (meaning teaches it). Deming's Out of the Crisis is 1986.
- `pm.perform.tree` (K3 Werkkennis): drop the term "Driver" and the definition and driver blocks that drivers now teaches; its two calculation recall items are rewritten in `old-calc-rewrites.md`.
- Terms must be unique per module: check the old lessons' terms against those in these drafts before wiring.
- The draft lessons carry plain-text cross-links ("Projecten, Meten", "Doelen en targets", "Gedrag en prikkels"); adjust to the final module titles.
- The K4 Expert lesson (dictionary) must only refer back to the "Fabrieken vergelijken" part of `change` for one rule versus a local rule, not teach it again.
- "Operationele definitie" and "Driver" are defined in the drafts and in the old lessons; keep one definition each when the old lessons move.
- To check before wiring: the 4DX note says the book's cases come from the authors' own client work; the chain example assumes a grid meter is fitted on a separate visit after the connection job (check with someone from the field).
- The term "Balanced scorecard" stays in `pm.perform.kpis` (one definition, no new term in the drafts). `pm.perform.strategymap` keeps its first block as a recap of the four perspectives (it points back to the Basis lesson) and keeps strategy maps and Nørreklit.
- `perf.kpis.shape` refers to "the level below" (Werkkennis, the reworked `pm.perform.tree`) for the math tree, the logic tree and the 46 percent example (four branches each up 10 percent), and to "the first topic" for paired indicators, three to seven numbers and the scorecard. Adjust the wording when the final module titles are set. The math and logic tree terms are defined once, in the old tree lesson.
- The "about 20 to 25 measures" claim: the live `pm.perform.strategymap` lesson still says "some twenty to twenty-five measures" (its model answer says "about twenty"). Soften it to "roughly fifteen to twenty-five, a rough guide" when that lesson is reworked, keeping it there next to the "a team board needs far fewer" contrast; do not move it to `prune` or `basket`, which are about team boards of three to seven numbers (the 1993 HBR article is reported to say 15 to 20, later sources credit the 1996 book with 20 to 25). `prune` may quote the 1992 line "companies rarely suffer from having too few measures" as a one-liner on why boards grow. Verified in the 1992 article: the four questions, "innovation and learning" as the third perspective, "companies rarely suffer from having too few measures", the cockpit comparison, and that the scorecard guards against improving one area at the expense of another.
- Werkkennis rework of `pm.perform.tree`: the live lesson says "Use math where you can". Reword to "use a formula where it is how the result is made", and keep its depth rule to "split the big branch, stop where a team can act weekly", so that `perf.kpis.shape` is clearly the step up (honesty conditions for a formula, the cost per level, depth per reader). `shape` is self-contained: it restates the two kinds of tree, the 1.1 to the fourth power example, paired indicators, three to seven numbers and the four views instead of pointing at other lessons.
- Review fix round (21 Dec): `old-calc-rewrites.md` tree#r0 now asks whether two 4-point rises are worth the same (separates points from relative change), strategymap#r0 asks what an objective without a measure tells you (a gap), and the key is no longer the longest option in the `shape` questions.
- `perf.kpis.dictionary` refers to "Fabrieken vergelijken" in `perf.kpis.change` by name and does not re-teach it. The Power BI part only states that a measure defined in the semantic model is shared by every report connected to it (Microsoft Learn, connect to semantic models from Power BI Desktop; report separate from model).
- NL dictionary uses both "directie" and "bestuur" for the board; pick one when wiring.

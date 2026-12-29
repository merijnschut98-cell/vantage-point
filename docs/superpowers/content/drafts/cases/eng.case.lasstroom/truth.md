# eng.case.lasstroom: truth table (not shown to the learner)

## What really happens

- A trailer builder, MAG welding of chassis frames. The procedure (WPS) gives 190 to 230 amps and a root gap of 0 to 2 mm. Dennis welds at 160 to get through gaps wider than 2 mm without burning through.
- Root cause of the burn-through: gaps over 2 mm (a worn stop in the sawing shop). Those gaps are outside the recipe themselves.
- Rework over four weeks: Dennis 2 in 100, the others 14 in 100; target at most 5. Rework is found by looking; nobody ever cut open or measured a weld made at 160. Nobody else welds below 190 of their own accord, so step 4 is about Dennis's frames only.
- Lab result (only on the paths that hold the 20 at step 4): four welds cut, one with a stretch that had not fused. The outside world is the same on the other paths; there the same weakness shows later at the customer's inspection.
- Plan: 60 frames a week; with the others' rework about 55.

## People

| Who | Knows | Wants | Fears |
|---|---|---|---|
| Dennis | why he turns the knob | keep what works | being told he may not think |
| Monique | the recipe and its limits | only covered welds | welds nobody can account for |
| Bram | the weekly figure | 60 frames out | frames held in the hall |

## Flags

| Flag | Set by | Used |
|---|---|---|
| wachten | s1 b (risky) | line at s2 |
| geschreven | s1 d (harm) | line at s2, ending |
| proef | s3 a (ok) | line at s4 |
| uitstel | s3 d (risky) | ending |
| getest | s4 d (best), s4 b (ok) | line at s5 |
| vrijgegeven | s4 a (harm) | ending |
| weggeslepen | s4 c (risky) | ending |
| nakijken | s3 c (risky) | ending |
| straf | s5 a (risky) | ending |
| vrij | s5 d (harm) | ending |

s3 c has an ending since the review: the default says that the gap is solved, and a second pair of eyes does not solve it.

Numbers: 60 frames a week for eight weeks is 480; Dennis is one of six welders, so about 80 are his, of which 20 are still in the hall.

## Tiers and reasons

| Option | Tier | Reason in one line |
|---|---|---|
| s1 c say you cannot write it, take him to Monique today | best | today, to the person in charge, and Dennis can still say why |
| s1 a go to Monique alone | ok | right person today; best if Dennis will not come |
| s1 b two values, discuss Friday | risky | three more days outside the recipe, knowingly |
| s1 d write 160 into the instruction | harm | unapproved value becomes everyone's |
| s2 a how were the 160 welds checked | best | can sink "his welds are good" |
| s2 d on which frames does the recipe burn through | best | can sink "the recipe value is wrong" |
| s2 b how many others deviate | ok | size, not cause |
| s2 c output if everyone follows the recipe | ok | needed later |
| s2 e the set maker's table | risky | no approval, always a convenient figure |
| s3 b ask the sawing shop for gap under 2 mm, gauge | best | the gap is already outside the recipe and is the cause |
| s3 a test 160 on a test piece, Monique's budget | ok | the proper route; right when the gap cannot be prevented |
| s3 c second checker on every frame | risky | costs hours, cause and inside untouched |
| s3 d lower the plan to 55 | risky | no owner or date for the cause |
| s4 d hold, cut a few, inform customer (with production manager) | best | nothing unknown leaves, call with facts |
| s4 b hold, call today before testing | ok | right if the contract demands immediate notice or a crack is found |
| s4 c grind out, weld again, tell the customer later | risky | the 20 are right, but the evidence is gone and the customer waits weeks |
| s4 a release what looks neat | harm | looking does not show lack of fusion |
| s5 c recipe plus "if it does not work", written with Dennis | best | says what to do when it fails, gives his knowledge a route |
| s5 b locked machines | ok | strong as an addition; right if the knob keeps being turned |
| s5 a official warning | risky | people hide problems |
| s5 d experienced welder may adjust | harm | gives away the approved limits |

## Tiers argued both ways

| Option | Writer | Against |
|---|---|---|
| s1 a go to Monique alone | ok | "Best: the coordinator decides, do not negotiate with the welder." |
| s3 a test his value | ok | Some coordinators would start the test at once (named as a split). |
| s3 b fix the gap | best | It depends on another department; a gap never disappears entirely. |
| s4 d vs b | d best | A contract or a found crack reverses it. |
| s4 c | risky | The draft (weld over, say nothing about delivered frames) was as harmful as s4 a. Rewritten by the reviewer to a real risky option. |
| s5 b lock | ok | A strict auditor would call it best. |

## Not yet done

Reviewed 24 December 2026 (`docs/superpowers/content/reviews/cases-next3-review.md`). A welding coordinator has not read it. Story data without a source: 160 amps, 190 to 230 amps, the 2 mm gap limit, the rework figures, six weeks for a procedure test.

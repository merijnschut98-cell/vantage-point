# Review: long cards, third batch (Engineering)

24 December. All 93 changed texts read old next to new, in Dutch and English. 56 stand as written, 37 repaired (19 nl, 18 en). Commits 7ac3c8359 and 12f38a5f4.

## Repaired
| Text | Was | Now |
|---|---|---|
| quality.controlplan#r0 | en "says the caliper reads right, not finely enough" reads as the opposite claim; nl "de spreiding onder de Cpk" reads as "below" | full sentences |
| power.sizing#c0 | "does not change the running hours" / "verandert de draaiuren niet": the reason was gone | changes only the first seconds |
| improve.whys | "test on the dropped caps": a logic check read as a test on parts | "test for / voor de vallende doppen" |
| improve.a3review | "investment" and "existing" dryer gone, telegram ending | restored |
| switchgear.safety | the crew no longer "zoekt ... op" the right cable before sawing | "op" restored |
| spc.floor#r0 | "all was still in order" from one point; nl kept a sentence en had dropped | the 09:00 point was the last good one; same in both |
| gridplanning.forecast (nl) | the measured peak lost "measured" | "De gemeten, temperatuurgecorrigeerde piek" |
| gridplanning.structures | card 2: "the sum" of what | the two peaks together, 340 A |
| cost.capex (en) | "leave with the camera system" | reordered |
| cost.vsc | en "overhead out of stock" (sold out); "the two match" unclear | "released from stock", says what matches |
| gridops.switching#r4 | "not in it / er niet in": which plan | names the plan |
| pokayoke card 2 | "Go to the source" of what | names the missing screw; film page repinned (only the fingerprint of ex.text.4 changed; voice, captions and video untouched) |

Smaller wording: cost.vsc, drawings.dims, gridplanning.investment ("Station B"), 8d, gemba, pdca, system, rivets, power.air, loops, debottleneck, rcm, machinerisk.

## The writer's ten doubts
1. controlplan#r0: rewritten. 2. power.sizing#c0: repaired. 3. spc.floor#r0: repaired. 4. rcm#r1: en fine, nl now says the measurements find the wear in time. 5. machinerisk#r2: en hand speed sentence rewritten, nl fine. 6. 8d: reads as sentences; the data request now has a colon. 7. cost.vsc: repaired. 8. pokayoke: repaired. 9. gemba (nl): "De krassen kwamen nooit door de handschoenen". 10. pdca: the claim holds (as in the Dutch and as before the cut, a fact of this example; the lesson text does not speak about coolant); now "below 5% it no longer protects".

## Look
Six split examples at 412 x 892 and 360 x 740, nl and en. Both cards hold their half. At 412 the second cards show the whole example except pokayoke (272 px of scroll, nl: closing line and figure) and a few lines on capex (nl). At 360 most second cards scroll (13 to 518 px), mostly the closing line of the lesson below the example; capex and diagrams also lose the last lines of the example. Same finding as split-cards-review.md.

## Checks
npm test, validate.js, lintquestions (440) and shellcheck.sh green.

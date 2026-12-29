# Long cards, third batch: the Engineering texts

24 December. All 93 `eng.` texts on `tests/fixtures/long-cards-pending.json` are within the limit and off the list: 23 explanations, 8 answers of faded examples, 62 examples. The list is empty now. No read card was on it. Ids, questions, options, keys, `variant:` and the banks are untouched.

Shortened: 63. Split over two cards: 30 (15 examples, nl and en). No partner text within the limit had to be split.

A split also changes a few words at the start of card 2, so that it says what it is about. A new count with a plus is card 1 + card 2; the question of a faded example counts with card 2.

A trial merge with `playful-3`, `long-cards-2` and the development branch has no conflict; on the merge with `playful-3` no card is over the limit.

One constraint: the film of `eng.lines.pokayoke` is built on the sentences of its example, so card 2 there keeps "Ga naar de bron:" / "Go to the source:" unchanged.

## Doubtful, please look at these first

1. `eng.quality.controlplan#r0` (nl 87 to 58, en 78 to 59): the biggest cut. "Die drie waarden zijn schuifmaatstappen, geen instabiel proces" and "Calibration says the caliper reads right, not finely enough" are dense.
2. `eng.power.sizing#c0` (nl 81, en 84 to 60): three wrong options are now answered in one sentence; "the drive" and "without one" lean on the question.
3. `eng.spc.floor#r0` (78 to 60): "nobody can say when" is gone ("somewhere between" carries it), and so is "does not move that start".
4. `eng.reliability.rcm#r1` (77/75 to 60): "om de twee weken meten is op tijd bij vier weken waarschuwing" no longer says "to swap the belt before it snaps".
5. `eng.safety.machinerisk#r2`: the hand speed and the response time sentences were rebuilt; in en "The press does not change the standard’s hand speed".
6. `eng.improve.8d/practice/reveal` (140 to 120): many small cuts in a list of data to ask for; check that it does not read as a note.
7. `eng.cost.vsc/practice/reveal` (137/134 to 120): the reason the two figures match is now a short bracket.
8. `eng.lines.pokayoke/false/example`: card 2 opens with "Ga naar de bron:" without naming the screws first (see the film constraint above).
9. `eng.improve.gemba/practice/example` (nl): "De oorzaak van de krassen waren nooit de handschoenen"; card 2 leans on the rollers named at the end of card 1.
10. `eng.improve.pdca/practice/example` (en): "below 5% rust protection stops" is tighter than the Dutch.

## Explanations (limit 60)

| lang | text | old | new |
|---|---|---|---|
| en | eng.drawings.dims#r4 | 68 | 60 |
| nl | eng.drawings.dims#r4 | 66 | 57 |
| en | eng.flow.toc#r0 | 66 | 59 |
| en | eng.fluids.cavitation#r4 | 66 | 59 |
| en | eng.gridops.switching#r4 | 66 | 60 |
| nl | eng.gridops.switching#r4 | 63 | 59 |
| en | eng.joining.adhesives#r1 | 64 | 58 |
| en | eng.joining.rivets#r4 | 61 | 59 |
| nl | eng.joining.rivets#r4 | 61 | 58 |
| nl | eng.maintenance.cmms#r1 | 61 | 58 |
| en | eng.power.basics#r0 | 65 | 58 |
| nl | eng.power.basics#r0 | 62 | 60 |
| en | eng.power.sizing#c0 | 84 | 60 |
| nl | eng.power.sizing#c0 | 81 | 60 |
| en | eng.quality.controlplan#r0 | 78 | 59 |
| nl | eng.quality.controlplan#r0 | 87 | 58 |
| nl | eng.quality.fmea#r0 | 62 | 59 |
| en | eng.reliability.rcm#r1 | 75 | 60 |
| nl | eng.reliability.rcm#r1 | 77 | 60 |
| en | eng.safety.machinerisk#r2 | 70 | 59 |
| nl | eng.safety.machinerisk#r2 | 66 | 60 |
| en | eng.spc.floor#r0 | 78 | 57 |
| nl | eng.spc.floor#r0 | 78 | 60 |

## Answers of faded examples (limit 120)

| lang | text | old | new |
|---|---|---|---|
| en | eng.cost.vsc/practice/reveal | 134 | 119 |
| nl | eng.cost.vsc/practice/reveal | 137 | 120 |
| en | eng.improve.8d/practice/reveal | 140 | 119 |
| nl | eng.improve.8d/practice/reveal | 140 | 119 |
| en | eng.improve.a3review/practice/reveal | 131 | 120 |
| nl | eng.improve.a3review/practice/reveal | 124 | 120 |
| en | eng.improve.system/practice/reveal | 124 | 120 |
| nl | eng.improve.system/practice/reveal | 129 | 120 |

## Examples (limit 120)

| lang | text | old | new |
|---|---|---|---|
| en | eng.cost.capex/practice/example | 142 | 68 + 84 |
| nl | eng.cost.capex/practice/example | 145 | 71 + 84 |
| en | eng.cost.contribution/practice/example | 133 | 63 + 78 |
| nl | eng.cost.contribution/practice/example | 136 | 65 + 79 |
| en | eng.cost.waste/practice/example | 123 | 119 |
| nl | eng.cost.waste/practice/example | 121 | 118 |
| en | eng.fluids.pumps/throttle/example | 122 | 117 |
| nl | eng.fluids.pumps/throttle/example | 123 | 119 |
| en | eng.gridops.chain/commission/example | 124 | 120 |
| en | eng.gridops.switching/bottleneck/example | 130 | 84 + 53 |
| nl | eng.gridops.switching/bottleneck/example | 129 | 85 + 51 |
| nl | eng.gridplanning.forecast/pitfalls/example | 125 | 120 |
| en | eng.gridplanning.investment/noregret/example | 137 | 76 + 67 |
| nl | eng.gridplanning.investment/noregret/example | 134 | 75 + 64 |
| en | eng.gridplanning.loadflow/moments/example | 130 | 119 |
| en | eng.gridplanning.structures/pitfall/example | 132 | 84 + 54 |
| nl | eng.gridplanning.structures/pitfall/example | 129 | 84 + 51 |
| en | eng.improve.a3/practice/example | 143 | 77 + 73 |
| nl | eng.improve.a3/practice/example | 135 | 73 + 69 |
| en | eng.improve.breakdown/practice/example | 135 | 68 + 74 |
| nl | eng.improve.breakdown/practice/example | 138 | 65 + 80 |
| en | eng.improve.fishbone/practice/example | 147 | 101 + 55 |
| nl | eng.improve.fishbone/practice/example | 140 | 93 + 54 |
| en | eng.improve.gemba/practice/example | 130 | 88 + 49 |
| nl | eng.improve.gemba/practice/example | 129 | 86 + 49 |
| en | eng.improve.pdca/practice/example | 124 | 120 |
| en | eng.improve.whys/practice/example | 139 | 96 + 47 |
| nl | eng.improve.whys/practice/example | 145 | 101 + 48 |
| en | eng.industry40.machinedata/clean/example | 126 | 120 |
| nl | eng.industry40.machinedata/clean/example | 131 | 120 |
| en | eng.industry40.powerbi/measure/example | 122 | 119 |
| nl | eng.industry40.powerbi/measure/example | 121 | 118 |
| en | eng.industry40.stack/tap/example | 121 | 118 |
| nl | eng.industry40.stack/tap/example | 124 | 119 |
| en | eng.lines.pokayoke/false/example | 135 | 75 + 60 |
| nl | eng.lines.pokayoke/false/example | 136 | 76 + 60 |
| en | eng.lines.safety/pl/example | 124 | 118 |
| en | eng.machining.toolbasics/shaft/example | 124 | 119 |
| nl | eng.machining.toolbasics/shaft/example | 122 | 120 |
| en | eng.mechanics.bending/check/example | 125 | 120 |
| en | eng.moulding.clamp/lid/example | 123 | 120 |
| nl | eng.power.air/pressure/example | 128 | 119 |
| en | eng.process.debottleneck/proven/example | 124 | 118 |
| nl | eng.process.debottleneck/proven/example | 121 | 120 |
| en | eng.process.diagrams/value/example | 147 | 56 + 98 |
| nl | eng.process.diagrams/value/example | 134 | 46 + 94 |
| en | eng.process.loops/deadtime/example | 143 | 53 + 101 |
| nl | eng.process.loops/deadtime/example | 138 | 49 + 97 |
| en | eng.process.mass/close/example | 124 | 120 |
| en | eng.process.scaleup/stirrer/example | 130 | 120 |
| nl | eng.process.scaleup/stirrer/example | 122 | 119 |
| en | eng.process.variables/leveltemp/example | 128 | 120 |
| en | eng.quality.stackup/motor/example | 127 | 120 |
| nl | eng.safety.guarding/example/example | 124 | 117 |
| en | eng.safety.investigate/example/example | 130 | 118 |
| nl | eng.safety.investigate/example/example | 122 | 119 |
| en | eng.safety.loto/example/example | 130 | 62 + 79 |
| nl | eng.safety.loto/example/example | 129 | 58 + 83 |
| en | eng.safety.machinerisk/example/example | 123 | 119 |
| en | eng.safety.nen3140/example/example | 135 | 52 + 88 |
| nl | eng.safety.nen3140/example/example | 138 | 53 + 92 |
| nl | eng.switchgear.safety/practice/example | 127 | 120 |

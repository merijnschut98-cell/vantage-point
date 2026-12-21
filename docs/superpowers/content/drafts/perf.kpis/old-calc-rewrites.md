# Old calculation recall items, rewritten as read-and-judge (draft, 21 Dec)

Answer 1a (Merijn, 21 Dec): the three recall items of the old `pm.perform` lessons that ask for a calculation are rewritten as read-and-judge multiple-choice questions in the same slots. Nothing here edits the live lesson files; the rewrites are applied when the old lessons are reworked and split into micro lessons.

**The slots are pinned.** Learners have these questions in their review boxes under the keys `<lang>|<lessonId>#r<n>`, and `tests/fixtures/v13-pm.perform-recall-keys.json` pins each slot's kind and number. The slot id stays, so the review box stays and the question still tests the same idea. The kind changes from `num` to `mc`, which `tests/progresskeep.test.js` allows only when the slot is listed with its reason in `tests/fixtures/micro-retyped-slots.json`. When these lessons are wired, add these three entries in the same commit (reasons given under each item). The answer position of the new mc is free, because the old slot was numeric; the fixture entry for the slot then no longer needs `number`. A bank `variant:` target must stay numeric (`checkCopy` fails with "has no number to change"); checked on 21 Dec: `src/content/courses/banks/pm.perform.{nl,en}.js` has no `variant:` on these three slots.

Each lesson keeps its other recall slots as they are (tree r2 and r3, strategymap r1 to r3).

## 1. `pm.perform.tree#r0` (K3 Werkkennis), was num, becomes mc

Idea kept: a math tree multiplies its factors, and a factor counts by its relative change, so the same number of points is not worth the same in every factor. The old item computed the output; the new one asks the learner to judge, with no arithmetic. The answer cannot be reached by counting points: both rises are 4 points.

Old (en): Weekly good output of a line = available hours per week × share of those hours running × parts per running hour × share of good parts. The line has 80 available hours per week, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. How many good parts does it make per week? (number 11400, tolerance 1)

New (en), kind mc:
- q: Weekly good output of a line = available hours × share of those hours running × parts per running hour × share of good parts. Today the line has 80 available hours, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. A colleague says: “Raising the good share from 95% to 99% and raising the running share from 75% to 79% are both 4 points, so they are worth the same.” What do you say?
- options: Right: in a product every extra point adds the same, whichever factor it is / No: running share gains more, since 4 on 75 is a bigger step than 4 on 95 / No: the good share gains more, as a good part is worth more than an hour / No: the factor that comes first in the formula always counts the most
- answer: No: running share gains more, since 4 on 75 is a bigger step than 4 on 95
- why: In a product, what counts is the relative change of a factor. Four points on a base of 75 is a bigger step than four points on a base of 95, so the running share gains more. The order of the factors in the formula does not matter.

Old (nl): Goede output van een lijn per week = beschikbare uren per week × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. De lijn heeft 80 beschikbare uren per week, draait 75% daarvan, maakt 200 stuks per draaiuur, en 95% van de stuks is goed. Hoeveel goede stuks maakt hij per week? (number 11400, tolerance 1)

New (nl), kind mc:
- q: Goede output van een lijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. Nu heeft de lijn 80 beschikbare uren, draait hij 75% daarvan, maakt hij 200 stuks per draaiuur en is 95% van de stuks goed. Een collega zegt: “Het aandeel goed van 95% naar 99% en het draaiaandeel van 75% naar 79% zijn allebei 4 punten, dus ze zijn evenveel waard.” Wat zeg je?
- options: Klopt: in een product telt elk extra punt even zwaar, welke factor het ook is / Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95 / Nee: het aandeel goed wint meer, want een goed stuk is meer waard dan een uur / Nee: de factor die in de formule vooraan staat telt altijd het zwaarst mee
- answer: Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95
- why: In een product telt de relatieve verandering van een factor. Vier punten op een basis van 75 is een grotere stap dan vier punten op een basis van 95, dus het draaiaandeel wint meer. De volgorde van de factoren in de formule maakt niet uit.

Reason for `micro-retyped-slots.json`: "11,400 four-factor product (80 x 75% x 200 x 95%), now: whether two 4-point rises in two factors are worth the same (no: the same points on the lower base are the bigger relative step)".

## 2. `pm.perform.tree#r1` (K3 Werkkennis), was num, becomes mc

Idea kept: in a sum tree the lead time is the sum of steps that run one after another, so halving one step takes off exactly that half of it.

Old (en): A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. If waiting for a crew is cut in half and nothing else changes, what is the new lead time, in weeks? (number 21, tolerance 0.1)

New (en), kind mc:
- q: A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. Waiting for a crew is cut in half and nothing else changes. What happens to the lead time?
- options: It halves, because waiting for a crew is the biggest step / It falls by exactly what waiting for a crew loses: half of that step / It falls by half of the total lead time, so it ends at 13 weeks / It does not change until the other four steps have improved as well
- answer: It falls by exactly what waiting for a crew loses: half of that step
- why: In a sum tree the top moves by exactly what one branch gains or loses. Half of ten weeks comes off the total, no more and no less. It does not halve, because the other four steps stay as they are.

Old (nl): De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Als het wachten op een ploeg wordt gehalveerd en de rest gelijk blijft, wat is dan de nieuwe doorlooptijd, in weken? (number 21, tolerance 0.1)

New (nl), kind mc:
- q: De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Het wachten op een ploeg wordt gehalveerd en de rest blijft gelijk. Wat gebeurt er met de doorlooptijd?
- options: Hij halveert, want wachten op een ploeg is de grootste stap / Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap / Hij daalt met de helft van de totale doorlooptijd, dus naar 13 weken / Hij verandert niet totdat de andere vier stappen ook beter zijn geworden
- answer: Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap
- why: In een somboom beweegt het cijfer bovenaan precies met wat een tak wint of verliest. De helft van tien weken gaat van het totaal af, niet meer en niet minder. Hij halveert niet, want de andere vier stappen blijven zoals ze zijn.

Reason for `micro-retyped-slots.json`: "26 - 5 = 21 weeks sum after halving one of five steps, now: what happens to the lead time of a sum tree when one step is halved (it drops by exactly what that step loses, not by half of the total)".

## 3. `pm.perform.strategymap#r0` (K3 Expert), was num, becomes mc

Idea kept: cleaning up with the map. The old item counted 31 - 9 + 2; the new one asks what an objective without a measure tells you. `strategymap#r3` (unchanged) is about orphan measures, measures without an objective, so r0 now covers the reverse, the gap, and the two together keep the clean-up idea without overlapping.

Old (en): A management scorecard has 31 measures. On the strategy map, 9 turn out to be orphans; you move them to the monthly report. You add 2 new measures for an objective that had none. How many measures stay on the scorecard? (number 24, tolerance 0.1)

New (en), kind mc:
- q: On the strategy map, one objective has no measure on the scorecard. What does that tell you?
- options: A gap: add a measure for it and decide who owns it / An orphan: move the objective to the monthly report / Nothing yet: an objective needs a measure once it goes red / A map error: take the objective off until it has a measure
- answer: A gap: add a measure for it and decide who owns it
- why: An objective without a measure is a gap in the story: nobody sees whether it moves. Orphans are the reverse, measures without an objective.

Old (nl): Een managementscorecard heeft 31 maatstaven. Op de strategiekaart blijken er 9 weescijfers te zijn; die verplaats je naar de maandrapportage. Je voegt 2 nieuwe maatstaven toe voor een doel dat er nog geen had. Hoeveel maatstaven blijven er op de scorecard? (number 24, tolerance 0.1)

New (nl), kind mc:
- q: Op de strategiekaart heeft één doel geen maatstaf op de scorecard. Wat zegt dat?
- options: Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af / Een weescijfer: verplaats het doel naar de maandrapportage / Nog niets: een doel krijgt pas een maatstaf als het rood wordt / Een fout in de kaart: haal het doel eraf tot het een maatstaf heeft
- answer: Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af
- why: Een doel zonder maatstaf is een gat in het verhaal: niemand ziet of het beweegt. Weescijfers zijn het omgekeerde: maatstaven zonder doel.

Reason for `micro-retyped-slots.json`: "31 - 9 + 2 = 24 count after cleaning with the map, now: what an objective without a measure tells you (a gap: add a measure and an owner)".

Answer position: the key is first here; when wiring, move it to match the final position plan, since the old slot was numeric and any position is free.

## Beyond the three

`pm.perform.kpis#r3` (75% schedule completion, 180 of 240) is also a numeric recall slot. It is one basic one-step item and the rule allows one per lesson, so it stays, as the proposal said. Only these three were named in answer 1a.

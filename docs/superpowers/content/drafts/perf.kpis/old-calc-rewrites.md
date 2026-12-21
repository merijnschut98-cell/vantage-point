# Old calculation recall items, rewritten as read-and-judge (draft, 21 Dec)

Answer 1a (Merijn, 21 Dec): the three recall items of the old `pm.perform` lessons that ask for a calculation are rewritten as read-and-judge multiple-choice questions in the same slots. Nothing here edits the live lesson files; the rewrites are applied when the old lessons are reworked and split into micro lessons.

**The slots are pinned.** Learners have these questions in their review boxes under the keys `<lang>|<lessonId>#r<n>`, and `tests/fixtures/v13-pm.perform-recall-keys.json` pins each slot's kind and number. The slot id stays, so the review box stays and the question still tests the same idea. The kind changes from `num` to `mc`, which `tests/progresskeep.test.js` allows only when the slot is listed with its reason in `tests/fixtures/micro-retyped-slots.json`. When these lessons are wired, add these three entries in the same commit (reasons given under each item). The answer position of the new mc is free, because the old slot was numeric; the fixture entry for the slot then no longer needs `number`. A bank `variant:` target must stay numeric (`checkCopy` fails with "has no number to change"); checked on 21 Dec: `src/content/courses/banks/pm.perform.{nl,en}.js` has no `variant:` on these three slots.

Each lesson keeps its other recall slots as they are (tree r2 and r3, strategymap r1 to r3).

## 1. `pm.perform.tree#r0` (K3 Werkkennis), was num, becomes mc

Idea kept: a math tree multiplies its factors, so each branch is worth a different amount at the top. The old item computed the output; the new one reads which branch is worth most.

Old (en): Weekly good output of a line = available hours per week × share of those hours running × parts per running hour × share of good parts. The line has 80 available hours per week, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. How many good parts does it make per week? (number 11400, tolerance 1)

New (en), kind mc:
- q: Weekly good output of a line = available hours × share of those hours running × parts per running hour × share of good parts. Today the line has 80 available hours, runs 75% of them, makes 200 parts per running hour, and 95% of parts are good. Which single change raises good output the most?
- options: Available hours from 80 to 82 / Running share from 75% to 85% / Parts per running hour from 200 to 205 / Share of good parts from 95% to 99%
- answer: Running share from 75% to 85%
- why: In a product every factor counts by its relative change. Running share rises by about an eighth, good share by about a twenty-fifth, and hours and rate by about a fortieth each. Looking at the relative size, not the points, shows where the tree is worth most.

Old (nl): Goede output van een lijn per week = beschikbare uren per week × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. De lijn heeft 80 beschikbare uren per week, draait 75% daarvan, maakt 200 stuks per draaiuur, en 95% van de stuks is goed. Hoeveel goede stuks maakt hij per week? (number 11400, tolerance 1)

New (nl), kind mc:
- q: Goede output van een lijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. Nu heeft de lijn 80 beschikbare uren, draait hij 75% daarvan, maakt hij 200 stuks per draaiuur en is 95% van de stuks goed. Welke ene verandering verhoogt de goede output het meest?
- options: Beschikbare uren van 80 naar 82 / Draaiaandeel van 75% naar 85% / Stuks per draaiuur van 200 naar 205 / Aandeel goede stuks van 95% naar 99%
- answer: Draaiaandeel van 75% naar 85%
- why: In een product telt elke factor mee naar zijn relatieve verandering. Het draaiaandeel stijgt met ongeveer een achtste, het aandeel goed met ongeveer een vijfentwintigste, en uren en snelheid met ongeveer een veertigste. Kijken naar de relatieve grootte, niet naar de punten, laat zien waar de boom het meest waard is.

Reason for `micro-retyped-slots.json`: "11,400 good parts four-factor product (80 x 75% x 200 x 95%), now: which single change to one factor of that product raises good output most (the running share, the biggest relative change)".

Check on the numbers: 75 to 85 is +13.3%, 95 to 99 is +4.2%, 200 to 205 is +2.5%, 80 to 82 is +2.5%. The one-step reading is a comparison, not a calculation.

## 2. `pm.perform.tree#r1` (K3 Werkkennis), was num, becomes mc

Idea kept: in a sum tree the lead time is the sum of steps that run one after another, so halving one step takes off exactly that half of it.

Old (en): A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. If waiting for a crew is cut in half and nothing else changes, what is the new lead time, in weeks? (number 21, tolerance 0.1)

New (en), kind mc:
- q: A connection’s lead time is the sum of five steps that run one after another: intake 3, design and permits 9, waiting for a crew 10, execution 1 and meter placement 3 weeks. Waiting for a crew is cut in half and nothing else changes. What happens to the lead time?
- options: It halves, because waiting for a crew is the biggest step / It falls by exactly what waiting for a crew loses: half of that step / It falls by a fifth of the waiting step, because there are five steps / It does not change until the other four steps improve too
- answer: It falls by exactly what waiting for a crew loses: half of that step
- why: In a sum tree the top moves by exactly what one branch gains or loses. Half of ten weeks comes off the total, no more and no less. It does not halve, because the other four steps stay as they are.

Old (nl): De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Als het wachten op een ploeg wordt gehalveerd en de rest gelijk blijft, wat is dan de nieuwe doorlooptijd, in weken? (number 21, tolerance 0.1)

New (nl), kind mc:
- q: De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Het wachten op een ploeg wordt gehalveerd en de rest blijft gelijk. Wat gebeurt er met de doorlooptijd?
- options: Hij halveert, want wachten op een ploeg is de grootste stap / Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap / Hij daalt met een vijfde van de wachtstap, want er zijn vijf stappen / Hij verandert niet zolang de andere vier stappen niet ook beter worden
- answer: Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap
- why: In een somboom beweegt het cijfer bovenaan precies met wat een tak wint of verliest. De helft van tien weken gaat van het totaal af, niet meer en niet minder. Hij halveert niet, want de andere vier stappen blijven zoals ze zijn.

Reason for `micro-retyped-slots.json`: "26 - 5 = 21 weeks sum after halving one of five steps, now: what happens to the lead time of a sum tree when one step is halved (it drops by exactly what that step loses, not by half of the total)".

## 3. `pm.perform.strategymap#r0` (K3 Expert), was num, becomes mc

Idea kept: moving orphan measures to the report and filling a gap changes the length of the scorecard in two steps. The old item counted 31 - 9 + 2; the new one reads the net effect.

Old (en): A management scorecard has 31 measures. On the strategy map, 9 turn out to be orphans; you move them to the monthly report. You add 2 new measures for an objective that had none. How many measures stay on the scorecard? (number 24, tolerance 0.1)

New (en), kind mc:
- q: A management scorecard has 31 measures. On the strategy map, 9 turn out to be orphans and one objective has no measure at all. You move the 9 orphans to the monthly report and add 2 measures for the objective that had none. What describes the scorecard now?
- options: Shorter, and every objective has a measure / The same length, because every orphan was replaced / Longer, because the gap needed more measures than the orphans took off / Shorter, but one objective still has no measure
- answer: Shorter, and every objective has a measure
- why: Nine come off and two go on, so the scorecard ends up shorter, and the gap is filled. Cleaning with the map is not only cutting: it removes numbers that tell no part of the story and adds the one that does.

Old (nl): Een managementscorecard heeft 31 maatstaven. Op de strategiekaart blijken er 9 weescijfers te zijn; die verplaats je naar de maandrapportage. Je voegt 2 nieuwe maatstaven toe voor een doel dat er nog geen had. Hoeveel maatstaven blijven er op de scorecard? (number 24, tolerance 0.1)

New (nl), kind mc:
- q: Een managementscorecard heeft 31 maatstaven. Op de strategiekaart blijken er 9 weescijfers te zijn en heeft een doel helemaal geen maatstaf. Je verplaatst de 9 weescijfers naar de maandrapportage en voegt 2 maatstaven toe voor het doel dat er geen had. Wat beschrijft de scorecard nu?
- options: Korter, en elk doel heeft een maatstaf / Even lang, want elk weescijfer is vervangen / Langer, want het gat vroeg om meer maatstaven dan de weescijfers wegnamen / Korter, maar een doel heeft nog steeds geen maatstaf
- answer: Korter, en elk doel heeft een maatstaf
- why: Er gaan er negen af en twee erbij, dus de scorecard wordt korter en het gat is gevuld. Opruimen met de kaart is niet alleen schrappen: je haalt cijfers weg die niets van het verhaal vertellen en voegt toe wat dat wel doet.

Reason for `micro-retyped-slots.json`: "31 - 9 + 2 = 24 measures count after moving orphans and filling a gap, now: what the cleaned scorecard looks like (shorter, with every objective measured)".

Note on `strategymap#r3` (what to say about one orphan measure): the new r0 overlaps it a little, because both name orphans. r3 asks what to do with one orphan; r0 asks what the scorecard looks like after the whole clean-up. If the review finds them too close, r0 can ask instead about the gap: "An objective on the map has no measure. What does that tell you?" with the answer "a gap: add a measure, and decide who owns it".

## Beyond the three

`pm.perform.kpis#r3` (75% schedule completion, 180 of 240) is also a numeric recall slot. It is one basic one-step item and the rule allows one per lesson, so it stays, as the proposal said. Only these three were named in answer 1a.

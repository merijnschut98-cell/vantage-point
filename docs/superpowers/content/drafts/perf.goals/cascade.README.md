# perf.goals G2 drafts (22 Dec): "Doelen door de organisatie / Cascading goals" (`cascade`)

Draft only, not registered in the app. Files: `cascade.nl.js`, `cascade.en.js` (same keys and structure).

| Level | Lesson | From | Micro lessons | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.goals.linesight` | new | 4 | (from nothing) cascade, line of sight, five method names, one worked cascade |
| Werkkennis | `perf.goals.translate` | new | 4 | do one step with a team: what it controls, no equal split, one or two goals, the coverage check, the means question |
| Gevorderd | `perf.goals.hoshin` | `pm.perform.hoshin` | 4 | breakthrough or daily work, how few, means become objectives, catchball, X-matrix and follow-up |
| Expert | `perf.goals.ownership` | new | 4 | ownership, clashes between departments, the MBO evidence and its limits, questions before cascading |

## Deviations from the proposal

- **hoshin has 4 micro lessons, not 6.** Each must ask a recall slot, the old lesson has four, and no slot is appended (same choice as G1). Merged: "a few" with "means become objectives"; "X-matrix" with "what goes wrong".
- Carried from `pm.perform.hoshin`, identical to live in nl and en (script): `pre`, `recall` (all four at their index; r0 stays a number answer), `situation`, `said`, `sayIt`, `gist`, `title`. Practice questions are new. `terms` differs from live by one word: "One of a few yearly objectives" is now "One of a few objectives" (nl: "een van een paar jaardoelen" is now "een van een paar doelen"), to fit the multi-year sentence.
- Edited old teach text: "Yoji Akao's Hoshin Kanri" is now "edited by Yoji Akao"; a sentence on multi-year breakthroughs is added; "topic 4" and "monthly review (topic 4)" became one pointer to the module on meeting rhythm (check the module name at wiring); the targets-lesson pointer now names level 2 of the first topic; "Experts argue" is now "Practitioners disagree"; the X-matrix block also says to add up the commitments (r0 is asked there).
- MBO gets no lesson of its own; the Basis text says it returns at Expert.
- `checkParts`, `checkLesson` and `danglingRefs` run on the drafts: no errors. The full `validate.js` cannot run on drafts. `hoshin#r2` (nl) has the key as the longest option; it is carried live text and left as it is.

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases. "Search" means seen only in search results or secondary summaries on 22 Dec, not in the primary text.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Line of sight: understanding the goals and how to contribute (linesight) | Boswell and Boudreau 2001, Management Decision 39(10), 851-860 | B | confirmed (abstract, by the review) |
| The floor test and reading a cascade in both directions (linesight, translate) | our own advice | C | not from a source |
| MBO: Drucker 1954, goals that serve the whole, self-control (linesight) | Drucker, The Practice of Management, ch. 11 | C | confirmed (chapter; full text not opened) |
| Hoshin from Japan, 1960s, part of total quality control (TQC); Akao (ed.) 1991 (hoshin) | Akao 1991; Shingo Institute | C | TQC and the Bridgestone dating (about 1962 to 1965) confirmed by the review from secondary sources; Akao not opened |
| OGSM: the four parts | Van Eck, Leenhouts and Tielen, Businessplan op 1 A4 (Pearson Benelux 2012; English: Business Plan on 1 Page) | C | confirmed (review). The proposal's title "Het geheim van OGSM" could not be found; tell the G3 writer |
| OKR: from Intel, made widely known by Doerr | Doerr 2018, Measure What Matters | C | confirmed (publisher text, by the review) |
| 4DX: four disciplines, one or two top goals, driving measures, scoreboard, weekly meeting | McChesney, Covey and Huling 2012 | C | "one or two" from the review; book not opened. Use the same wording in the G5 drafts |
| OGSM, OKR, 4DX rest mainly on practitioner books | proposal section 4, research file | C | confirmed against the research file (review); no new search for controlled studies |
| The choice of five names (linesight) | our own list | - | said so in the lesson |
| No equal split; control, influence, cannot touch; one or two goals per team (translate) | our own and practitioner advice | C | [check] no source; the lesson says "practical advice" for one or two |
| Hoshin: two tracks, means become the next level's objectives, catchball, autumn timing | Akao 1991; Jackson 2006, Hoshin Kanri for the Lean Enterprise | C | confirmed as practitioner method (review); books not opened; [check] autumn timing |
| About three to five breakthroughs (hoshin) | practitioner guides | C | confirmed as practitioner advice |
| Breakthroughs sometimes planned over several years (hoshin) | practitioner X-matrix guides (3 to 5 years) | C | confirmed as practitioner practice |
| X-matrix contents and the disagreement about it (hoshin) | Jackson 2006; practitioners | C | confirmed as practitioner; it is a later, mostly Western form, so cite Jackson for it, not Akao (the lesson claims no origin) |
| 68 of 70 studies showed productivity gains; larger with strong top-management commitment (ownership) | Rodgers and Hunter 1991, J. Applied Psychology 76(2), 322-336 | B | [check] citation confirmed (Crossref); figures from secondary summaries only, abstract not read. Percentages (56 and 6) left out on purpose |
| Successes published more often, studies old, link is not cause (ownership) | our caution | - | [check] we did not see that the authors tested publication bias |
| Deming against managing by numerical goals (ownership) | Deming 1986, point 11 | B | carried from G1 |
| Function goals that clash (ownership) | our own examples | C | not from a source |

All cases (pump factory, parts plant, grid operator, plastics plant, the numbers in them) are made up.

## Bank items

Moved from the `pm.perform` bank with hoshin: b16, b17, b18 (Gevorderd); their source quotes are still literally in the new text (checked, nl and en).

New items (9; n7 was dropped in fix round 1, numbers kept). `*` correct, `(close)` runner-up of a best item; match sides in pairing order. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 linesight | best | A warehouse team tracks "pallets moved". What best gives them line of sight? *Show how a late pallet holds up a truck / (close) Post the site's yearly goal at the loading dock / Praise the shift that moves most pallets / Add the site's figures to their weekly mail | Een magazijnteam volgt "verplaatste pallets". Wat geeft hen het beste zichtlijn? *Laten zien hoe een late pallet een vrachtwagen ophoudt / (close) Het jaardoel van de hele locatie bij het laaddock ophangen / De ploeg prijzen die de meeste pallets verplaatst / De cijfers van de locatie in hun weekmail zetten |
| n2 | 1 linesight | all | In which cases is a cascade broken? *Nobody owns the plant's energy goal / *A team polishes a figure no one above uses / A team that chooses its own means / Two teams that share one goal on the same line / A goal that is checked every week | Wanneer is een cascade stuk? *Niemand pakt het energiedoel van de fabriek op / *Een team poetst een cijfer op dat boven niemand gebruikt / Een team dat zijn eigen middelen kiest / Twee teams die op dezelfde productielijn samen één doel delen / Een doel dat elke week wordt gecheckt |
| n3 | 1 linesight | mc | Which of these still has to be cascaded before a team can work on it? *Halve the plant's late deliveries / Clean the press before each shift / Log every stop longer than five minutes / Put each tool back on the shadow board | Wat moet nog worden gecascadeerd voor een team eraan kan werken? *De late leveringen van de fabriek halveren / De pers voor elke dienst schoonmaken / Elke stop van meer dan vijf minuten noteren / Elk gereedschap terughangen op het schaduwbord |
| n4 | 2 translate | best | A plant wants less energy per product. A day team cannot change the machines. What is the best goal for it? *Switch off idle equipment within an agreed time / (close) Cut its own fair share of the plant's energy bill / Replace the oldest motor in its own area / Report the energy figure every single week | Een fabriek wil minder energie per product. Een dagploeg kan de machines niet veranderen. Wat is het beste doel voor die ploeg? *Stilstaande apparaten binnen een afgesproken tijd uitzetten / (close) Zijn eigen eerlijke deel van de energierekening van de fabriek verlagen / De oudste motor in het eigen gebied vervangen / Het energiecijfer elke week zonder uitzondering melden |
| n5 | 2 translate | all | A maintenance team wants fewer breakdowns. Which of these are in its own hands? *How it does its greasing round / *How it records a fault / The age of machines bought years ago / The volume that sales books / The quality of a supplier's parts | Een onderhoudsploeg wil minder storingen. Wat heeft ze zelf in de hand? *Hoe ze haar smeerronde doet / *Hoe ze een storing vastlegt / De leeftijd van machines die jaren geleden zijn gekocht / Het volume dat verkoop binnenhaalt / De kwaliteit van onderdelen van een leverancier |
| n6 | 2 translate | best | All four team goals are met, yet the plant goal is missed. What is the best first check? *Whether the team goals together cover the plant goal / (close) Whether each team measured its figure correctly / Whether the plant goal was announced clearly enough / Whether the teams had a bonus for meeting their goals | Alle vier teamdoelen zijn gehaald, maar het fabrieksdoel niet. Wat is de beste eerste controle? *Of de teamdoelen samen het fabrieksdoel wel afdekken / (close) Of elk team zijn eigen cijfer wel goed heeft gemeten / Of het fabrieksdoel duidelijk genoeg is aangekondigd / Of de teams een bonus kregen voor het halen van hun doel |
| n8 | 3 hoshin | mc | In catchball a department answers "fine" to every draft within a day. What does this most likely show? *The answer is treated as a formality / The drafts are exactly right every time / The department has plenty of spare capacity / The level above has listened very well beforehand | In catchball antwoordt een afdeling binnen een dag "prima" op elk concept. Wat laat dit het waarschijnlijkst zien? *Het antwoord wordt als een formaliteit gezien / De concepten kloppen elke keer weer precies / De afdeling heeft ruim voldoende capaciteit over / Het niveau erboven heeft vooraf heel goed geluisterd |
| n9 | 4 ownership | best | A group fixes both a team's target and its method. What is the best way to present this to the team? *As an instruction, and say so openly / (close) As a draft that they may still comment on / As a round of catchball on the new target / As a goal that the team has set for itself | Een concern legt zowel het doel als de werkwijze van een team vast. Wat is de beste manier om dit te brengen? *Als een opdracht, en zeg dat eerlijk / (close) Als een concept waarop ze nog mogen reageren / Als een ronde catchball over het nieuwe doel / Als een doel dat het team zelf heeft gesteld |
| n10 | 4 ownership | best | A director wants to start a cascade and hand it to HR to run. What does the MBO evidence suggest you say? *MBO gains were larger where top management was committed / (close) Most MBO studies showed gains, so it should work here as well / The research is old, so the role of the top hardly matters any more / HR is much better placed than top management to keep it going | Een directeur wil een cascade starten en het verder aan HR overlaten. Wat zeg je op basis van het MBO-onderzoek? *Bij MBO was de winst groter als de top betrokken bleef / (close) De meeste MBO-studies lieten winst zien, dus dit werkt hier ook / Het onderzoek is oud, dus de rol van de top doet er niet meer toe / HR kan zo'n cascade veel beter levend houden dan de directie |

Totals with the moved items: Basis 3, Werkkennis 3, Gevorderd 4, Expert 2 (12; the proposal planned 10). No calculation items among the new ones.

## Fix round 1 (22 Dec, after the opus review)

- I1: the `ownership#r2` key no longer implies cause ("gains were larger with a committed top"); the why says so.
- I2: bank n10 replaced (cascade handed to HR); it no longer copies `ownership#c1`.
- I3: `hoshin#c0` is a new bottling-plant case; no shared key words between the sides, nothing from the teach text or b17.
- Also: TQM to TQC; 4DX line says one or two goals and names driving measures (`linesight#r2`, `#c1` aligned); nl OGSM line matches en.
- Minors taken: 4, 5, 6, 7, 8 (a non-key X-matrix option in `hoshin#c2`; the monthly check stays with b18), 10, 11, 12, 13, 14 (n7 dropped, straw man in n8 replaced), 15, 16, 17.
- Minor left out: 9 (optional; the lesson claims no origin for the X-matrix, the Western origin is noted above).


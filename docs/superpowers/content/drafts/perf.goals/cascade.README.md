# perf.goals G2 drafts (22 Dec): "Doelen door de organisatie / Cascading goals" (`cascade`)

Draft only, not registered in the app. Files: `cascade.nl.js`, `cascade.en.js` (same keys and structure).

| Level | Lesson | From | Micro lessons | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.goals.linesight` | new | 4 | (from nothing) cascade, line of sight, five method names, one worked cascade |
| Werkkennis | `perf.goals.translate` | new | 4 | do one step with a team: what it controls, no equal split, one or two goals, check both ways, the means question |
| Gevorderd | `perf.goals.hoshin` | `pm.perform.hoshin` | 4 | breakthrough or daily work, how few, means become objectives, catchball, X-matrix and follow-up |
| Expert | `perf.goals.ownership` | new | 4 | ownership, clashes between departments, the MBO evidence and its limits, questions before cascading |

## Deviations from the proposal

- **hoshin has 4 micro lessons, not 6.** Each must ask a recall slot, the old lesson has four, and no slot is appended (same choice as G1). Merged: "a few" with "means become objectives"; "X-matrix" with "what goes wrong".
- Carried from `pm.perform.hoshin`, identical to live in nl and en (script): `pre`, `recall` (all four at their index; r0 stays a number answer), `situation`, `said`, `sayIt`, `gist`, `title`. Practice questions are new.
- Edited old teach text: "Yoji Akao's Hoshin Kanri" is now "edited by Yoji Akao"; a sentence on multi-year breakthroughs is added; "topic 4" and "monthly review (topic 4)" became one pointer to the module on meeting rhythm (check the module name at wiring); the targets-lesson pointer now names level 2 of the first topic; "Experts argue" is now "Practitioners disagree"; the X-matrix block also says to add up the commitments (r0 is asked there).
- MBO gets no lesson of its own; the Basis text says it returns at Expert.
- `checkParts`, `checkLesson` and `danglingRefs` run on the drafts: no errors. The full `validate.js` cannot run on drafts. `hoshin#r2` (nl) has the key as the longest option; it is carried live text and left as it is.

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases. "Search" means seen only in search results or secondary summaries on 22 Dec, not in the primary text.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| Line of sight: understanding the goals and how own work adds (linesight) | Boswell and Boudreau 2001, Management Decision 39(10) | B | search (definition); article not opened |
| The floor test and reading a cascade in both directions (linesight, translate) | our own advice | C | not from a source |
| MBO: Drucker 1954, goals that serve the whole, self-control (linesight) | Drucker, The Practice of Management, ch. 11 | C | search (chapter title and summaries) |
| Hoshin from Japan, 1960s, part of TQM; Akao (ed.) 1991 (hoshin) | Akao 1991 | C | [check] carried; the 1960s origin not checked in Akao |
| OGSM: the four parts | practitioner books (Van Eck and Leenhouts) | C | [check] not opened; origin not claimed |
| OKR: from Intel, made widely known by Doerr | Doerr 2018, Measure What Matters | C | [check] not opened |
| 4DX: one top goal, scoreboard, weekly meeting | McChesney, Covey and Huling 2012 | C | [check] not opened |
| OGSM, OKR, 4DX rest mainly on practitioner books | proposal section 4, research file | C | [check] no controlled study searched for again |
| The choice of five names (linesight) | our own list | - | said so in the lesson |
| No equal split; control, influence, cannot touch; one or two goals per team (translate) | our own and practitioner advice | C | [check] no source; the lesson says "practical advice" for one or two |
| Hoshin: two tracks, means become the next level's objectives, catchball, autumn timing | Akao 1991; Jackson 2006, Hoshin Kanri for the Lean Enterprise | C | [check] carried; books not opened |
| About three to five breakthroughs (hoshin) | practitioner advice (guides found by search; Jackson not opened) | C | [check] |
| Breakthroughs sometimes planned over several years (hoshin) | practitioner guides | C | search; [check] in Jackson |
| X-matrix contents and the disagreement about it (hoshin) | Jackson 2006; practitioner | C | [check] carried |
| 68 of 70 studies showed productivity gains; larger with strong top-management commitment (ownership) | Rodgers and Hunter 1991, J. Applied Psychology 76(2), 322-336 | B | [check] citation confirmed (Crossref); figures from secondary summaries only, abstract not read. Percentages (56 and 6) left out on purpose |
| Successes published more often, studies old, link is not cause (ownership) | our caution | - | [check] we did not see that the authors tested publication bias |
| Deming against managing by numerical goals (ownership) | Deming 1986, point 11 | B | carried from G1 |
| Function goals that clash (ownership) | our own examples | C | not from a source |

All cases (pump factory, parts plant, grid operator, plastics plant, the numbers in them) are made up.

## Bank items

Moved from the `pm.perform` bank with hoshin: b16, b17, b18 (Gevorderd); their source quotes are still literally in the new text (checked, nl and en).

New items (10). `*` correct, `(close)` runner-up of a best item; match sides in pairing order. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 linesight | best | A warehouse team tracks "pallets moved". What best gives them line of sight? *Show how a late pallet holds up a truck / (close) Post the site's yearly goal at the loading dock / Praise the shift that moves most pallets / Add the site's figures to their weekly mail | Een magazijnteam volgt "verplaatste pallets". Wat geeft hen het beste zichtlijn? *Laten zien hoe een late pallet een vrachtwagen ophoudt / (close) Het jaardoel van de hele locatie bij het laaddock ophangen / De ploeg prijzen die de meeste pallets verplaatst / De cijfers van de locatie in hun weekmail zetten |
| n2 | 1 linesight | all | In which cases is a cascade broken? *A plant goal that no team works towards / *A team goal that helps nothing above / A team that chooses its own means / Two teams that share one goal / A goal that is checked every week | Wanneer is een cascade stuk? *Een fabrieksdoel waar geen team aan werkt / *Een teamdoel dat boven niets helpt / Een team dat zijn eigen middelen kiest / Twee teams die één doel delen / Een doel dat elke week wordt gecheckt |
| n3 | 1 linesight | mc | Which of these still has to be cascaded before a team can work on it? *Halve the plant's late deliveries / Label every pallet before the shift ends / Check parts two days before the start / Report a missing part on the same day | Wat moet nog worden gecascadeerd voor een team eraan kan werken? *Halveer de late leveringen van de fabriek / Elke pallet labelen voor de dienst eindigt / Onderdelen twee dagen voor de start controleren / Een ontbrekend onderdeel dezelfde dag melden |
| n4 | 2 translate | best | A plant wants less energy per product. A day team cannot change the machines. What is the best goal for it? *Switch off idle equipment within an agreed time / (close) Cut its own fair share of the plant's energy bill / Replace the oldest motor in its own area / Report the energy figure every single week | Een fabriek wil minder energie per product. Een dagploeg kan de machines niet veranderen. Wat is het beste doel voor die ploeg? *Stilstaande apparaten binnen een afgesproken tijd uitzetten / (close) Zijn eigen eerlijke deel van de energierekening van de fabriek verlagen / De oudste motor in het eigen gebied vervangen / Het energiecijfer elke week zonder uitzondering melden |
| n5 | 2 translate | all | A maintenance team wants fewer breakdowns. Which of these are in its own hands? *How it does its greasing round / *How it records a fault / The age of machines bought years ago / The volume that sales books / The quality of a supplier's parts | Een onderhoudsploeg wil minder storingen. Wat heeft ze zelf in de hand? *Hoe ze haar smeerronde doet / *Hoe ze een storing vastlegt / De leeftijd van machines die jaren geleden zijn gekocht / Het volume dat verkoop binnenhaalt / De kwaliteit van onderdelen van een leverancier |
| n6 | 2 translate | best | All four team goals are met, yet the plant goal is missed. What is the best first check? *Whether the team goals together cover the plant goal / (close) Whether each team measured its figure correctly / Whether the plant goal was announced clearly enough / Whether the teams had a bonus for meeting their goals | Alle vier teamdoelen zijn gehaald, maar het fabrieksdoel niet. Wat is de beste eerste controle? *Of de teamdoelen samen het fabrieksdoel wel afdekken / (close) Of elk team zijn eigen cijfer wel goed heeft gemeten / Of het fabrieksdoel duidelijk genoeg is aangekondigd / Of de teams een bonus kregen voor het halen van hun doel |
| n7 | 3 hoshin | best | A plant keeps its safety walk every week and wants to halve changeover time. Which is the breakthrough? *Halving changeover time, as the method must change / (close) The safety walk, as safety always comes first / Both, since both matter a great deal to the plant / Neither, until the group names one of them as such | Een fabriek loopt elke week haar veiligheidsronde en wil de omsteltijd halveren. Wat is de doorbraak? *De omsteltijd halveren, want de werkwijze moet anders / (close) De veiligheidsronde, want veiligheid gaat altijd voor / Beide, want allebei zijn ze heel belangrijk voor de fabriek / Geen van beide, tot het concern er een zo noemt |
| n8 | 3 hoshin | mc | In catchball a department answers "fine" to every draft within a day. What does this most likely show? *The answer is treated as a formality / The drafts are exactly right every time / The department has plenty of spare capacity / The X-matrix has been filled in very well | In catchball antwoordt een afdeling binnen een dag "prima" op elk concept. Wat laat dit het waarschijnlijkst zien? *Het antwoord wordt als een formaliteit gezien / De concepten kloppen elke keer weer precies / De afdeling heeft ruim voldoende capaciteit over / De X-matrix is heel erg goed ingevuld |
| n9 | 4 ownership | best | A group fixes both a team's target and its method. What is the best way to present this to the team? *As an instruction, and say so openly / (close) As a draft that they may still comment on / As a round of catchball on the new target / As a goal that the team has set for itself | Een concern legt zowel het doel als de werkwijze van een team vast. Wat is de beste manier om dit te brengen? *Als een opdracht, en zeg dat eerlijk / (close) Als een concept waarop ze nog mogen reageren / Als een ronde catchball over het nieuwe doel / Als een doel dat het team zelf heeft gesteld |
| n10 | 4 ownership | all | What can you fairly say from the MBO meta-analysis? *Most pooled studies reported gains / *Gains were larger with committed top management / Every cascade raises output / OKR has been shown to work / Commitment alone causes the gain | Wat kun je eerlijk zeggen op basis van de MBO-meta-analyse? *De meeste studies meldden winst / *De winst was groter bij een top die zich inzette / Elke cascade verhoogt de productie / Van OKR is aangetoond dat het werkt / Alleen inzet veroorzaakt de winst |

Totals with the moved items: Basis 3, Werkkennis 3, Gevorderd 5, Expert 2 (13; the proposal planned 10, so trim if wanted). No calculation items among the new ones.

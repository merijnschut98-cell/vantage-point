# perf.goals G1 drafts (22 Dec): "Een doel dat mensen halen / A goal people reach" (`goal`)

Draft only, not registered in the app. Files: `goal.nl.js`, `goal.en.js` (same keys and structure).

| Level | Lesson | From | Parts | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.goals.smart` | `pm.perform.smart` | 4 | the shape of a goal, four words, what SMART does not check |
| Werkkennis | `perf.goals.targets` | `pm.perform.targets` | 4 | set a believable target: theory, baseline, range and trigger, team |
| Gevorderd | `perf.goals.stretch` | new | 4 | choose the kind of goal: performance or learning, stretch or not, how many, team or person |
| Expert | `perf.goals.deming` | `pm.perform.deming` | 4 | can the system carry the target, distortion, the debate, by what method |

## Deviations from the proposal

- **4 parts instead of 5 for the three old lessons.** Every micro part must ask at least one recall question, the old lessons have four slots each, and the proposal says no slot is appended. So parts were merged: smart "make stronger" with "what goes wrong"; targets "specific and difficult" with "too hard"; deming "point 11" with "the system sets the result". A fifth part each is possible by appending `#r4` (learners who passed then get no review box for it, migration design section 6).
- Carried: `pre`, `recall` (all 12 slots, same index, text identical to the live lessons, num items stay num) and, for the three old lessons, `situation`, `said`, `sayIt`, checked by script against `pm/perform.{nl,en}.js`. Practice questions (`#c`) are new.
- Edited old text: the trigger pointer in targets now names the variation module; the stretch-debate lines left targets; the Sitkin block and the term "Stretch goal" left deming for stretch (rewritten); the deming example points to the variation module. Adjust the module name when final.
- Validator checks run on the drafts (`checkParts`, `checkLesson`, dangling phrases): no errors. The full `validate.js` cannot run on drafts.

## Sources per claim

Grades: A experiments, meta-analysis or standard; B consistent peer-reviewed or expert support; C practitioner books and cases. Carried claims were not re-checked in the primary text.

| Claim (lesson) | Source | Grade | Status |
|---|---|---|---|
| SMART letters, Assignable not Achievable (smart) | Doran 1981, Management Review 70(11) | C | carried |
| Not every objective has to be quantified (smart) | Doran 1981, 70(11), 35-36 | C | confirmed in secondary sources quoting the article (review) |
| Specific, difficult goals beat "do your best", given acceptance, skills, feedback (targets) | Locke and Latham 2002, Am. Psychologist 57(9) | A | carried |
| "Some 400 studies ... summed up in their 2002 review" (targets) | Locke and Latham 2006, Current Directions in Psych. Science 15(5) (figure); 1990 book as base; 2002 (review) | B | confirmed (review) |
| Near-misses overstate results (targets) | Schweitzer, Ordóñez and Douma 2004, AMJ 47(3) | A (lab) | carried |
| Learning goal when the task is new or complex; hasty unsystematic trying (stretch) | Seijts and Latham 2005, AME 19(1) | A/B | confirmed, read in full by the reviewer |
| Stretch goals need both slack and strong recent performance; strugglers reach for them most (stretch) | Sitkin et al. 2011, AMR 36(3), 544-566 | B | confirmed (review) |
| The three conditions to ask before a stretch goal (stretch) | slack and recent performance from Sitkin; room to experiment and miss is practitioner advice | C | our translation; the lesson does not attribute the list to Sitkin |
| With many goals people tend to serve one; in one experiment with hard quantity and quality goals, quality slipped (stretch) | Ordóñez et al. 2009, AMP 23(1), 6-16, citing Gilliland and Landis 1992 | B | confirmed, reworded (review) |
| Personal goals on one's own score hurt group results; personal goals on one's contribution to the group helped (stretch) | Kleingeld, van Mierlo and Arends 2011, J. Applied Psych. 96(6), 1289-1304 | A | confirmed, reworded (review) |
| Deming point 11, stable process, "by what method?" (deming) | Deming 1986, Out of the Crisis | B | confirmed (review) |
| About half the values below the average in a stable process (deming) | arithmetic, roughly symmetric spread assumed | B | carried |
| Three ways to meet a target (deming) | Joiner 1994, Fourth Generation Management | C | confirmed through secondary sources; book not opened |
| "Goals gone wild" and the reply (deming) | Ordóñez et al. 2009; Locke and Latham 2009, AMP 23(1), 17-23 | B | confirmed (review) |
| Reconciliation: control over means, known method (deming) | our synthesis | C | keep labelled "a workable reconciliation" |

All cases (parts plant, grid operator, maintenance crew, order pickers, software, the numbers in them) are made up.

## Bank items

Moved from the `pm.perform` bank with their lessons (ids become `<lesson>#b<n>` at wiring): b11, b12 (Basis), b13, b14, b15 (Werkkennis), b19, b20 (Expert). Their source quotes are still literally in the new texts (checked, nl and en).

New items below (9; n6 dropped in fix round 1). `*` marks a correct answer, `(close)` the runner-up of a best item; match sides are listed in pairing order. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 smart | all | A canteen manager writes: "Shorten the queue at lunch, soon." What must be added to make it SMART? *A number for how much shorter / *A named person / *A date / A bonus / The group's approval | Een kantinebeheerder schrijft: "De rij bij de lunch korter maken, binnenkort." Wat moet erbij om het SMART te maken? *Een getal voor hoeveel korter / *Een aangewezen persoon / *Een datum / Een bonus / Instemming van de groep |
| n2 | 1 smart | mc | A helpdesk hits "answer every mail within 2 hours" with automatic replies; customers wait as long as before. What does this show? *The form fit, the goal did not / It could not be measured well / It had no deadline to work towards / Nobody had been made its owner | Een helpdesk haalt "elke mail binnen 2 uur beantwoorden" met automatische antwoorden; klanten wachten even lang. Wat laat dit zien? *De vorm klopte, het doel niet / Het was niet goed te meten / Er stond geen deadline bij om op te werken / Niemand was eigenaar van het doel |
| n3 | 2 targets | best | A depot's best week ever was one in December with extra temporary staff. The manager wants it as the starting point for next quarter's target. What is the best reply? *Start from normal recent weeks and see what that week had / (close) Use that record week, as it proves what the team can do / Use last year's average and add ten percent on top of that / Skip the baseline and let the team name any number it likes | De beste week ooit van een depot was er een in december met extra uitzendkrachten. De manager wil die als vertrekpunt voor het doel van komend kwartaal. Wat is het beste antwoord? *Begin bij gewone recente weken en kijk wat die week anders had / (close) Neem die recordweek, want die laat zien wat het team echt kan / Neem het gemiddelde van vorig jaar en tel er tien procent bij op / Sla de nulmeting over en laat het team zelf een getal noemen |
| n4 | 2 targets | match | Match: a team that does not believe the number / a team that lacks the skill / a team that never sees its score. With: acceptance missing / ability missing / feedback missing | Koppel: een team dat niet in het getal gelooft / een team dat het werk nog niet kan / een team dat zijn stand nooit ziet. Aan: acceptatie ontbreekt / vaardigheid ontbreekt / feedback ontbreekt |
| n5 | 3 stretch | best | A lab starts a new test method and nobody knows the settings yet. What is the best goal for the first month? *Find and record settings that give a repeatable result / (close) Keep the same number of tests per day as with the old method / Raise the number of tests per day by a fifth from the first week / No goal until the supplier has handed over the right settings | Een lab start een nieuwe testmethode en niemand kent de instellingen. Wat is het beste doel voor de eerste maand? *Instellingen vinden en vastleggen die steeds hetzelfde geven / (close) Evenveel testen per dag blijven halen als met de oude methode / Vanaf de eerste week een vijfde meer testen per dag afronden / Geen doel tot de leverancier de juiste instellingen heeft gegeven |
| n7 | 3 stretch | mc | A call centre sets both "shortest possible calls" and "solve it first time". Agents start cutting calls off. What do you advise first? *Choose which goal leads and make the other a floor / Add a third goal for friendliness and score it on every call / Raise both targets, so that agents have to work more sharply / Rank agents on call length and discuss the slowest each week | Een callcentre stelt zowel "zo kort mogelijke gesprekken" als "in één keer oplossen". Medewerkers breken gesprekken af. Wat raad je eerst aan? *Kies welk doel voorgaat en maak het andere een ondergrens / Voeg een derde doel voor vriendelijkheid toe en scoor elk gesprek / Verhoog beide doelen, zodat medewerkers scherper moeten werken / Zet medewerkers op een ranglijst en bespreek wekelijks de traagste |
| n8 | 3 stretch | best | A crew knows its job well, but its pace has slowly sagged over some months. What is the best goal now? *A specific, tough output goal with weekly feedback / (close) A learning goal to find and test three new ways of working / A stretch goal at double the best week the crew has ever had / A general request to do their best and keep an eye on it | Een ploeg kent het werk goed, maar het tempo is in een paar maanden langzaam gezakt. Wat is het beste doel nu? *Een duidelijk, lastig productiedoel met wekelijkse feedback / (close) Een leerdoel om drie nieuwe werkwijzen te vinden en te testen / Een stretchdoel op het dubbele van de beste week die ze ooit hadden / De vraag om hun best te doen en het zelf in de gaten te houden |
| n9 | 4 deming | mc | A depot's monthly damage figure has been stable for years. A manager turns every month above the average red and asks for an explanation. What happens most likely? *Staff find causes for what is ordinary variation / Damage falls a little further with every red month on the board / The damage figure gets more accurate because each month is checked / The process turns unstable because each month gets discussed | Het maandcijfer voor schade bij een depot is al jaren stabiel. Een manager kleurt elke maand boven het gemiddelde rood en vraagt uitleg. Wat gebeurt het waarschijnlijkst? *Mensen zoeken oorzaken voor gewone schommeling / De schade daalt met elke rode maand op het bord weer een stukje / Het schadecijfer wordt nauwkeuriger doordat elke maand wordt nagekeken / Het proces wordt instabiel doordat elke maand wordt besproken |
| n10 | 4 deming | best | A director wants 20% less waste next year and names no method. What is the best first reply? *Which way of working will change to get there? / (close) Is 20% enough, given what we managed last year? / Which team gets the 20% target first, and by what date? / Can we put the figure on the board and review it each week? | Een directeur wil volgend jaar 20% minder afval en noemt geen methode. Wat is het beste eerste antwoord? *Welke werkwijze verandert om daar te komen? / (close) Is 20% genoeg, gezien wat vorig jaar is gelukt? / Welk team krijgt het doel van 20% als eerste, en wanneer? / Zetten we het cijfer op het bord en bespreken we het wekelijks? |

Totals with the moved items: Basis 4, Werkkennis 5, Gevorderd 3, Expert 4 (16; the proposal planned 12, so trim if wanted). No calculation items among the new ones.

## Fix round 1 (22 Dec, after the opus review)

- `stretch` part `fit`: any "no" now rules out the stretch goal.
- `stretch` part `many`: the speed and quality sentence now reports the one experiment (quantity against quality).
- `stretch` part `team`: Kleingeld reworded (own-score goals hurt the group, contribution goals helped).
- Longest-key pattern removed from `stretch` pre (nl), `#r0`, `#r3` and from the new bank items; `#r3` has two new distractors.
- Bank: n3 and n8 replaced with new questions. The reviewer's n3 idea (range below the best weeks) was not used because moved item b13 already asks it; n3 now asks about a record week as baseline. n6 dropped (mirror of `stretch#c1`).
- Minors: README sources updated; `#r1`, `#r2`, `#c1` paraphrased; cross-links, nl wording, situation quotes and "u" fixed. The smart part 4 title is "Stronger goals and what goes wrong" (the suggested one has 7 words; the limit is 6).
- Not changed: carried live texts with a longest key (nl `smart#r0`, en `targets#r3`, nl `deming` pre); no extra cross-reference between `deming` "known method" and the `stretch` learning goal.

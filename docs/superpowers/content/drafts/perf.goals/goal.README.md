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
| Not every objective has to be quantified (smart) | Doran 1981 | C | [check] wording |
| Specific, difficult goals beat "do your best", given acceptance, skills, feedback (targets) | Locke and Latham 2002, Am. Psychologist 57(9) | A | carried |
| "Some 400 studies ... summed up in their 2002 review" (targets) | Locke and Latham 1990 / 2006 give about 400 | B | [check] figure is in the 2002 text |
| Near-misses overstate results (targets) | Schweitzer, Ordóñez and Douma 2004, AMJ 47(3) | A (lab) | carried |
| Learning goal when the task is new or complex (stretch) | Seijts and Latham 2005, AME 19(1) | A/B | [check] search only showed the overview: learning goals suit certain tasks; confirm "new or complex, approach unknown" |
| Stretch goal paradox: best placed use them least, strugglers most (stretch) | Sitkin et al. 2011, AMR 36(3) | B | [check] abstract seen only in part (seductive for those who can least afford the risk) |
| The three conditions to ask before a stretch goal (stretch) | our translation of Sitkin's slack and recent performance, plus room to miss | C | [check] not a list from the paper |
| With many goals people choose one, often the easiest to count; speed beats quality (stretch) | Ordóñez et al. 2009, AMP 23(1) | B | [check] in the text; the speed and quality example goes back to Gilliland and Landis 1992 |
| Individual goals aimed at one's own share can hurt group results (stretch) | Kleingeld, van Mierlo and Arends 2011, J. Applied Psych. 96(6) | A | [check] from memory, not opened |
| Deming point 11, stable process, "by what method?" (deming) | Deming 1986, Out of the Crisis | B | carried; [check] "by what method" as his wording |
| About half the values below the average in a stable process (deming) | arithmetic, roughly symmetric spread assumed | B | carried |
| Three ways to meet a target (deming) | Joiner 1994, Fourth Generation Management | C | [check] wording |
| "Goals gone wild" and the reply (deming) | Ordóñez et al. 2009; Locke and Latham 2009 | B | carried; [check] the reply's title and pages |
| Reconciliation: control over means, known method (deming) | our synthesis | C | [check] keep as "a workable reconciliation", not a finding |

All cases (parts plant, grid operator, maintenance crew, order pickers, software, the numbers in them) are made up.

## Bank items

Moved from the `pm.perform` bank with their lessons (ids become `<lesson>#b<n>` at wiring): b11, b12 (Basis), b13, b14, b15 (Werkkennis), b19, b20 (Expert). Their source quotes are still literally in the new texts (checked, nl and en).

New items below (10). `*` marks a correct answer, `(close)` the runner-up of a best item; match sides are listed in pairing order. Shuffle at wiring.

| # | Level, lesson | Kind | EN | NL |
|---|---|---|---|---|
| n1 | 1 smart | all | A canteen manager writes: "Shorten the queue at lunch, soon." What must be added to make it SMART? *A number for how much shorter / *A named person / *A date / A bonus / The group's approval | Een kantinebeheerder schrijft: "De rij bij de lunch korter maken, binnenkort." Wat moet erbij om het SMART te maken? *Een getal voor hoeveel korter / *Een aangewezen persoon / *Een datum / Een bonus / Instemming van de directie |
| n2 | 1 smart | mc | A helpdesk hits "answer every mail within 2 hours" with automatic replies; customers wait as long as before. What does this show? *The goal was well formed but not the right goal / The goal was not measurable / The goal had no deadline / The goal had no owner | Een helpdesk haalt "elke mail binnen 2 uur beantwoorden" met automatische antwoorden; klanten wachten even lang. Wat laat dit zien? *Het doel was goed van vorm maar niet het juiste doel / Het doel was niet meetbaar / Het doel had geen deadline / Het doel had geen eigenaar |
| n3 | 2 targets | best | A bakery packs 88 to 93% of orders on time and wants a target for next quarter; nothing changes. What is the best target? *A range of 91 to 93%, aim 92 / (close) A single point of 93% / 99% to stretch the team / "Do your best" | Een bakkerij levert 88 tot 93% van de orders op tijd en wil een doel voor het komende kwartaal; er verandert niets. Wat is het beste doel? *Een bandbreedte van 91 tot 93%, mikpunt 92 / (close) Eén punt van 93% / 99% om het team op te rekken / "Doe je best" |
| n4 | 2 targets | match | Match: a team that does not believe the number / a team that lacks the skill / a team that never sees its score. With: acceptance missing / ability missing / feedback missing | Koppel: een team dat niet in het getal gelooft / een team dat het werk nog niet kan / een team dat zijn stand nooit ziet. Aan: acceptatie ontbreekt / vaardigheid ontbreekt / feedback ontbreekt |
| n5 | 3 stretch | best | A lab starts a new test method and nobody knows the settings yet. What is the best goal for the first month? *Find and record settings that give a repeatable result / (close) Keep the old output per day / Raise output by a fifth / No goal | Een lab start een nieuwe testmethode en niemand kent de instellingen. Wat is het beste doel voor de eerste maand? *Instellingen vinden en vastleggen die een herhaalbaar resultaat geven / (close) De oude productie per dag vasthouden / De productie met een vijfde verhogen / Geen doel |
| n6 | 3 stretch | all | Which facts argue against a stretch goal for a depot? *No spare hours / *The last three projects failed / *Missing a target is punished / A profitable recent year / A free improvement budget | Welke feiten pleiten tegen een stretchdoel voor een depot? *Geen vrije uren / *De laatste drie projecten zijn mislukt / *Een doel missen wordt afgestraft / Een winstgevend afgelopen jaar / Een vrij verbeterbudget |
| n7 | 3 stretch | mc | A call centre sets both "shortest possible calls" and "solve it first time". Agents start cutting calls off. What do you advise first? *Agree which goal comes first and make the other a floor / Add a third goal for politeness / Raise both targets / Rank agents on call length | Een callcentre stelt zowel "zo kort mogelijke gesprekken" als "in één keer oplossen". Medewerkers breken gesprekken af. Wat raad je eerst aan? *Spreek af welk doel voorgaat en maak het andere een ondergrens / Voeg een derde doel voor vriendelijkheid toe / Verhoog beide doelen / Zet medewerkers op een ranglijst op gesprekduur |
| n8 | 3 stretch | match | Match: new system, unknown way / stable known work / crew repairs together. With: learning goal / performance goal / team goal | Koppel: nieuw systeem, onbekende aanpak / stabiel bekend werk / ploeg repareert samen. Aan: leerdoel / prestatiedoel / teamdoel |
| n9 | 4 deming | mc | A depot's monthly damage figure has been stable for years. A manager turns every month above the average red and asks for an explanation. What happens most likely? *Staff explain ordinary variation as if it had a cause / Damage falls steadily / Every month turns green / The process becomes unstable by itself | Het maandcijfer voor schade bij een depot is al jaren stabiel. Een manager kleurt elke maand boven het gemiddelde rood en vraagt uitleg. Wat gebeurt het waarschijnlijkst? *Mensen verklaren gewone schommeling alsof er een oorzaak is / De schade daalt gestaag / Elke maand wordt groen / Het proces wordt vanzelf instabiel |
| n10 | 4 deming | best | A director wants 20% less waste next year and names no method. What is the best first reply? *"Which way of working will change to get there?" / (close) "Is 20% enough, given last year?" / "Who gets the bonus?" / "Can we review it weekly?" | Een directeur wil volgend jaar 20% minder afval en noemt geen methode. Wat is het beste eerste antwoord? *"Welke werkwijze verandert om daar te komen?" / (close) "Is 20% genoeg, gezien vorig jaar?" / "Wie krijgt de bonus?" / "Kunnen we het wekelijks bespreken?" |

Totals with the moved items: Basis 4, Werkkennis 5, Gevorderd 4, Expert 4 (17; the proposal planned 12, so trim if wanted). No calculation items among the new ones.

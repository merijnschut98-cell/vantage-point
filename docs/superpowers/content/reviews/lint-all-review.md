# Review of lint-all: the question checker and the rewritten pm questions (23 Dec)

Branch `lint-all`, commits 67c4eb45f to 7dd52d546, compared with 50c13ce7e. Reviewer: a different agent than the builder.

**Verdict: merge after the fixes in the diff below.** The checker is right per kind and safe behind the AI gate. One rewritten question has a second defensible answer (`pm.stuck.facts#c0`), one says something odd in Dutch (`pm.stuck.reset#r0`), and one hint and one explanation no longer fit their new options. Every question the checker newly flags is a real tell, most of them small; all are repaired in the diff.

## A. The checker

**1. Right per kind.** On all 16,364 shipped questions (nl and en) the old and new versions differ only on `all` and on gaps with a word bank; mc, best, order, match and num give the same findings as before. 30,000 random and damaged items: the old version never crashed; the new one crashed on 636 of them (`pairs: [null]`, `accept: 5`) when called directly. The AI route is safe, because `checkLocal` runs the schema check first: 8,000 of the same items through `localFilter`, no crash. Speed: no text of 600 characters took over 3 ms; a stem and options of 100,000 spaces took 5 ms.

**2. Effect on generated questions.** No generated items are stored, so the bank items stand in for them (3,972, nl and en):

| Kind | Items | Rejected, old | Rejected, new | Freed | Newly caught |
|---|---|---|---|---|---|
| all | 534 | 38 | 37 | 10 | 9 |
| gap | 160 | 0 | 5 | 0 | 5 |
| mc | 1618 | 2 | 2 | 0 | 0 |
| best | 1046 | 5 | 5 | 0 | 0 |
| order, match | 614 | 0 | 0 | 0 | 0 |

The freed ones were good questions, rejected because a right option was read as a wrong one. Nothing bad is let through that was stopped before for a good reason. The fixtures in `tests/testgen.test.js` pass unchanged.

**3. Thresholds.** Keep 1.8 and 2.5 for now: all that they flag is a real tell. For a whole right set they are lenient: "tick the long ones" already works when every right option is longer than every wrong one. Of 1,810 select-all questions (nl and en counted apart) the right set stands apart by more than 1.8 in 3 (longer) and by more than 2.5 in 2 (shorter); at 1.5 both ways it is 27 and 22, at 1.3 it is 47 and 53. Suggested follow-up, not in the diff: 1.5 both ways for the whole set, and repair those 49. "All right options echo" is a sensible limit: if only some do, picking by echo does not give the set.

**The 23 newly raised findings (17 questions).** All 17 need a repair; exact texts are in section D.

| Question | Finding | Judgement |
|---|---|---|
| eng.quality.tolerance#r4 nl, en | length | small: "Afkeuren" beside sentences |
| eng.quality.eightd#r1 en | echo | real: only the right ones say "problem" |
| eng.mechanics.designation#r4 en | length | real: both wrong ones are stubs |
| eng.maintenance.pmreview#r4 en | length | real: vague should not mean short |
| eng.spc.uncertainty#r4 nl, en | length | small: "Afkeuren" |
| eng.gridplanning.execution#r5 nl | length | real: one word is right, a sentence is wrong |
| pm.formats.workshop#r5 nl | length | small; its explanation also names a "length" that is no option |
| pm.run.replan#c0 nl | echo | real: only the right ones name the steering group |
| pm.close.retro#c1 nl | length | real: long is right |
| eng.flow.changeover#b33 nl, en | absolute | small: "alles" is easy to drop |
| eng.process.types#b2 nl, en | absolute | small: "net zo lang" says the same without an absolute |
| eng.machining.millfeeds#b11 nl | length | real: only the wrong ones give a reason |
| eng.lines.linebasics#b2 nl, en | length | real: the short one is right |
| pm.formats.workshop#b11 nl | length | real, and a copy of lesson question #r5 (see B) |
| pm.formats.legitimacy#b29 nl | echo | real: only the right ones name the owner |
| pm.run.scope#b12 en | echo | real: "request for a scope change" gives "change request" |
| pm.consult.resistance#b17 nl, en | echo | real: both right ones are the director, no wrong one is |

## B. Findings by severity

**Important**

1. `pm.stuck.facts#c0` (pm/stuck.nl.js, .en.js): "Het laatste rapport aan de stuurgroep" is defensible. The lesson's first source is "wat er op papier staat", and it never says a report is no source. The writer's doubt is right. New: "Je eigen gevoel over wat er misgaat" (the lesson opens with why a feeling convinces nobody).
2. `pm.stuck.reset#r0`: "Na het gesprek houdt de sponsor je eerder aan". "Iemand aanhouden" reads as arresting someone, nl and en differ ("eerder"), and the lesson says that some experts find that the honest leader has earned trust, so it is half right. New: "Zo kun je de andere oorzaken in het gesprek overslaan".
3. `pm.formats.workshop#b11` (older than this branch): the three right options are word for word those of lesson question `#r5`. A lesson question may not appear in a test; the validator compares only stems. New question on the same source sentence.

**Medium**

4. `pm.portfolio.assurance#r1`: the hint "kan het projectteam dat net zo goed zelf doen?" now also points to the new wrong option (a team cannot rate its own programme manager). New hint.
5. `pm.portfolio.benefitsmap#b33`: the explanation still says "Nachtelijk bestellen"; the option is now evenings and weekends.
6. `pm.outside.phasequestions#r2` (older than this branch): "Experts praten liever niet in groepen over risico's" is close to what the explanation itself says. New wrong option.
7. `questionlint.js`: crashes on `pairs: [null]` and a non-list `accept` when called without the schema check. Guarded, with a test.

**Small**

8. `pm.agile.flowsteer#p0`: "stijgt recht mee" is not Dutch; "stijgt evenredig". The writer's doubt is right.
9. `pm.stuck.reset#r0`: "Dan kan niemand je dat later nog verwijten" is a good wrong option; "niemand" is an absolute and the word order is stiff. Now about the sponsor.
10. `pm.stuck.reset#p0`: "verder niets anders" is clumsy.
11. `pm.outside.keep#r2`: "rekent die regie later als meerwerk" is jargon and differs from the English.
12. `questionlint.js`: the same step twice in an order question was missed when only a full stop or a double space differed. Fixed, with a test.
13. Not fixed, older than this branch: the `duplicate` rule reads "vóór de ingreep" and "na de ingreep" as the same option, so the AI gate can reject a good question with such a pair.

Good as they are: `pm.analyse.constraint#b38`, `pm.stuck.healthcheck#r3`, `pm.stuck.askhelp#r2`, `pm.stuck.pressure#r2`, `pm.portfolio.benefitsmap#c0`, `pm.agile.forecast#r4`.

## C. The sample of 25 from the 85 kept questions

The 98 are the questions in the four modules (lessons and banks) that the new checker flags at 50c13ce7e; 13 were changed. Drawn from the sorted ids of the other 85 with mulberry32, seed 20261223, Fisher-Yates, first 25. All are `offtopic` findings.

**23 of 25 are rightly kept; 2 need another option:**

- `pm.stuck.pressure#r1`: "Wie heeft dit zo bedacht?" is a snide question no consultant asks a client. New: "Hoeveel mensen heb je hiervoor?"
- `pm.agile.scrumbasics#r2`: "Notuleert en plant de vergaderingen" is not a serious idea of a Product Owner. New: "Bewaakt het proces en neemt obstakels weg" (the Scrum Master, a real mix-up).

Rightly kept: pm.stuck.blocker#r3, experiment#r3, pressure#r0, smallwins#p0, hidden#r1, buytime#r1; pm.agile.refine#r0, #r2, #r3, whyagile#r2, flowsteer#r4, flowmetrics#b37; pm.outside.stakeholders#b37, progress#r2, jargon#r1, estimates#r3, director#r2, disagree#r2 (the weakest: "Wie de spreadsheet bouwt"), disagree#r3, credibility#r3; pm.portfolio.gates#r2, msp#p0, benefits#r0.

For the other 60: 8 percent gives about 5 weak options; with a sample this small it can be anywhere from 1 to 15. They are weak options, not wrong answers, so this does not hold the merge; one reading pass over the 60 is enough.

## D. Exact old and new text (27 questions)

Where only one language was flagged, both are changed, so that nl and en stay the same.

**eng.flow.changeover#b33**

- `banks/eng.flow.nl.js`: "alles" -> "driekwart"
- `banks/eng.flow.en.js`: "all" -> "three quarters"

**eng.gridplanning.execution#r5**

- `eng/gridplanning.nl.js`: "Het sluiten van een nieuw raamcontract per klus" -> "Raamcontract per klus"
- `eng/gridplanning.nl.js`: "Het vaststellen van de tarieven van de aannemers" -> "Tarieven van aannemers"
- `eng/gridplanning.en.js`: "Signing a new framework agreement per job" -> "Framework agreement per job"
- `eng/gridplanning.en.js`: "Setting the contractors’ rates" -> "Contractors’ rates"

**eng.lines.linebasics#b2**

- `banks/eng.lines.nl.js`: "De takt wordt korter" -> "De takt wordt korter, omdat er minder tijd per product overblijft"
- `banks/eng.lines.en.js`: "The takt gets shorter" -> "The takt gets shorter, because less time is left per product"

**eng.machining.millfeeds#b11**

- `banks/eng.machining.nl.js`: "De tafelvoeding F blijft zoals hij was, want de voeding per tand is niet veranderd" -> "De tafelvoeding F blijft zoals hij was"
- `banks/eng.machining.nl.js`: "Het toerental gaat omhoog, want een grotere frees heeft meer snijkant te overbruggen" -> "Het toerental gaat omhoog"
- `banks/eng.machining.en.js`: "The table feed F stays as it was, because the feed per tooth did not change" -> "The table feed F stays as it was"
- `banks/eng.machining.en.js`: "The spindle speed goes up, because a bigger cutter has more edge to cover" -> "The spindle speed goes up"

**eng.maintenance.pmreview#r4**

- `eng/maintenance.nl.js`: "Pomp inspecteren" -> "Pomp inspecteren en bijzonderheden melden bij de ploegleider"
- `eng/maintenance.nl.js`: "Tandwielkast regelmatig controleren" -> "Tandwielkast regelmatig controleren op slijtage en lekkage"
- `eng/maintenance.nl.js`: "Naar de transportband kijken" -> "Transportband nalopen en zo nodig bijstellen"
- `eng/maintenance.nl.js`: "Een goede taak noemt wat je meet, waar, met welk gereedschap en de waarde die zegt dat je moet handelen. “Pomp inspecteren” en de andere vage regels laten dat alles open." -> "Een goede taak noemt wat je meet, waar, met welk gereedschap en de waarde die zegt dat je moet handelen. “Bijzonderheden melden” en de andere vage regels laten dat alles open."
- `eng/maintenance.en.js`: "Inspect pump" -> "Inspect the pump and report oddities to the shift lead"
- `eng/maintenance.en.js`: "Check the gearbox regularly" -> "Check the gearbox regularly for wear and leaks"
- `eng/maintenance.en.js`: "Look at the conveyor task" -> "Walk along the conveyor and adjust it if needed"
- `eng/maintenance.en.js`: "A good task names what to measure, where, with which tool and the value that tells you to act. “Inspect pump” and the other vague lines leave all of that open." -> "A good task names what to measure, where, with which tool and the value that tells you to act. “Report oddities” and the other vague lines leave all of that open."

**eng.mechanics.designation#r4**

- `eng/mechanics.nl.js`: "T6 betekent gegloeid en zacht" -> "T6 is de zachte toestand: gegloeid en langzaam afgekoeld"
- `eng/mechanics.nl.js`: "AW staat voor een gietlegering" -> "AW staat voor een gietlegering, in een vorm gegoten"
- `eng/mechanics.en.js`: "T6 means annealed and soft" -> "T6 is the soft temper: annealed and cooled slowly"
- `eng/mechanics.en.js`: "AW stands for a casting alloy" -> "AW stands for a casting alloy, poured into a mould"

**eng.process.types#b2**

- `banks/eng.process.nl.js`: "precies" -> "net"
- `banks/eng.process.en.js`: "exactly" -> "just"

**eng.quality.eightd#r1**

- `eng/quality.nl.js`: "Wie er de schuld aan heeft" -> "Wie er schuld heeft aan het probleem"
- `eng/quality.en.js`: "Who is to blame for it" -> "Who is to blame for the problem"

**eng.quality.tolerance#r4**

- `eng/quality.nl.js`: "Afkeuren" -> "Het deel afkeuren"
- `eng/quality.en.js`: "Scrap it" -> "Scrap the part"

**eng.spc.uncertainty#r4**

- `eng/spc.nl.js`: "Afkeuren" -> "Het onderdeel afkeuren"
- `eng/spc.en.js`: "Scrap it" -> "Scrap the part"

**pm.agile.flowsteer#p0**

- `pm/agile.nl.js`: "Die stijgt recht mee: 10% drukker is 10% langer" -> "Die stijgt evenredig: 10% drukker is 10% langer wachten"
- `pm/agile.en.js`: "It rises in step: 10% busier is 10% longer" -> "It rises in proportion: 10% busier is 10% longer"

**pm.agile.scrumbasics#r2**

- `pm/agile.nl.js`: "Notuleert en plant de vergaderingen" -> "Bewaakt het proces en neemt obstakels weg"
- `pm/agile.en.js`: "Takes the minutes and books the meetings" -> "Guards the process and removes obstacles"

**pm.close.retro#c1**

- `pm/close.nl.js`: "De communicatie moet de volgende keer beter" -> "De communicatie met de klant moet de volgende keer een stuk beter en vooral sneller"
- `pm/close.nl.js`: "Er moet meer aandacht komen voor de planners" -> "Er moet meer aandacht komen voor de planners, want die hoorden het vaak te laat"
- `pm/close.en.js`: "Communication must be better next time" -> "Communication with the client must be a good deal better and much quicker next time"
- `pm/close.en.js`: "There should be more attention for the planners" -> "There should be more attention for the planners, because they often heard things too late"

**pm.consult.resistance#b17**

- `banks/pm.consult.nl.js`: "Een planner vraagt of de nieuwe regel ook geldt voor spoedorders van de grootste klant" -> "De directeur vraagt of de nieuwe regel ook geldt voor spoedorders van de grootste klant"
- `banks/pm.consult.en.js`: "A planner asks whether the new rule also applies to rush orders of the largest customer" -> "The director asks whether the new rule also applies to rush orders of the largest customer"

**pm.formats.legitimacy#b29**

- `banks/pm.formats.nl.js`: "De facilitator bepaalt welke ideeën worden gebruikt" -> "De facilitator bepaalt namens de eigenaar welke ideeën worden gebruikt"
- `banks/pm.formats.en.js`: "The facilitator decides which ideas will be used" -> "The facilitator decides on the owner’s behalf which ideas will be used"

**pm.formats.workshop#b11**

- `banks/pm.formats.nl.js`: "Op welke punten verschilt een werksessie van een overleg?" -> "Een teamleider noemt zijn bijeenkomst een werksessie. Welke signalen wijzen erop dat het eigenlijk een overleg was? Kies alles wat past."
- `banks/pm.formats.nl.js`: "Ze heeft één doel" -> "Er deden zes mensen mee"
- `banks/pm.formats.nl.js`: "Ze levert een zichtbare uitkomst op die je kunt fotograferen" -> "Na afloop lag er niets wat je kunt fotograferen"
- `banks/pm.formats.nl.js`: "Ze deelt de voortgang en de problemen van het team" -> "De facilitator hield zich buiten de inhoud"
- `banks/pm.formats.nl.js`: "Ze haalt de mensen erbij die de kennis hebben" -> "Er stonden vier onderwerpen op de agenda, elk met een eigen doel"
- `banks/pm.formats.nl.js`: "Ze heeft dezelfde vaste deelnemers als het weekoverleg" -> "De eigenaar van de uitkomst kwam bij de opening en het slot"
- `banks/pm.formats.nl.js`: "Een werksessie heeft één doel, levert een zichtbare uitkomst op en haalt de mensen erbij die de kennis hebben. Ligt er na afloop niets zichtbaars, dan was het een overleg." -> "Een werksessie heeft één doel en levert een zichtbare uitkomst op. Dat er zes mensen waren, zegt niets. Een facilitator die niet op de inhoud stuurt en een eigenaar bij opening en slot horen juist bij een werksessie."
- `banks/pm.formats.en.js`: "On which points does a workshop differ from a meeting?" -> "A team lead calls his gathering a workshop. Which signs suggest that it was really a meeting? Select all that apply."
- `banks/pm.formats.en.js`: "It has one purpose" -> "Six people took part"
- `banks/pm.formats.en.js`: "It delivers a visible output you can photograph" -> "Afterwards there was nothing you could photograph"
- `banks/pm.formats.en.js`: "It shares the team’s progress and problems" -> "The facilitator stayed out of the content"
- `banks/pm.formats.en.js`: "It brings in the people who hold the knowledge" -> "There were four subjects on the agenda, each with its own purpose"
- `banks/pm.formats.en.js`: "It has the same fixed participants as the weekly" -> "The outcome owner was there for the opening and the close"
- `banks/pm.formats.en.js`: "A workshop has one purpose, delivers a visible output and brings in the people who hold the knowledge. If nothing visible is left afterwards, it was a meeting." -> "A workshop has one purpose and delivers a visible output. That six people took part says nothing. A facilitator who does not steer the content and an owner at the opening and the close are exactly what belongs in a workshop."

**pm.formats.workshop#r5**

- `pm/formats.nl.js`: "Ze heeft één doel" -> "Ze heeft één duidelijk doel"
- `pm/formats.nl.js`: "Een zichtbare uitkomst, de mensen met de kennis en één doel zijn de drie kenmerken. Voortgang delen is een overleg, en de duur zegt niets." -> "Een zichtbare uitkomst, de mensen met de kennis en één doel zijn de drie kenmerken. Voortgang delen en een agenda voor de volgende keer horen bij een overleg."
- `pm/formats.en.js`: "It has one purpose" -> "It has one clear purpose"
- `pm/formats.en.js`: "A visible output, the people with the knowledge and one purpose are the three traits. Sharing progress is a meeting, and the length says nothing." -> "A visible output, the people with the knowledge and one purpose are the three traits. Sharing progress and an agenda for the next time belong to a meeting."

**pm.outside.keep#r2**

- `pm/outside.nl.js`: "De leverancier rekent die regie later als meerwerk" -> "De leverancier brengt dat later als meerwerk in rekening"
- `pm/outside.en.js`: "The supplier will later bill that work as extra" -> "The supplier will later charge for that as extra work"

**pm.outside.phasequestions#r2**

- `pm/outside.nl.js`: "Experts praten liever niet in groepen over risico’s" -> "In een groep noemen experts te veel kleine risico’s"
- `pm/outside.en.js`: "Experts prefer not to talk about risks in groups" -> "In a group, experts name too many small risks"

**pm.portfolio.assurance#r1**

- `pm/portfolio.nl.js`: "Vraag bij elke optie of het projectteam dat net zo goed zelf kan doen." -> "Kijk in het voorbeeld wat er na de review gebeurt."
- `pm/portfolio.en.js`: "For each option, ask whether the project team could just as well do it itself." -> "Look in the example at what happens after the review."

**pm.portfolio.benefitsmap#b33**

- `banks/pm.portfolio.nl.js`: "Een negatieve baat is een nadeel dat iemand voelt. Verloren commissie, een tweede tool en tragere telefonische antwoorden doen allemaal iemand pijn. Nachtelijk bestellen en minder fouten zijn baten. Een eigenaar geven aan elke negatieve baat maakt van weerstand iets wat gestuurd wordt." -> "Een negatieve baat is een nadeel dat iemand voelt. Verloren commissie, een tweede tool en tragere telefonische antwoorden doen allemaal iemand pijn. Ruimere besteltijden en minder fouten zijn baten. Een eigenaar geven aan elke negatieve baat maakt van weerstand iets wat gestuurd wordt."
- `banks/pm.portfolio.en.js`: "A dis-benefit is a negative effect that someone feels. Lost commission, a second tool and slower phone answers all hurt someone. Night ordering and fewer errors are benefits. Giving each dis-benefit an owner turns it from resistance into something that is managed." -> "A dis-benefit is a negative effect that someone feels. Lost commission, a second tool and slower phone answers all hurt someone. Longer ordering hours and fewer errors are benefits. Giving each dis-benefit an owner turns it from resistance into something that is managed."

**pm.run.replan#c0**

- `pm/run.nl.js`: "Een leverancier is een week te laat, maar het team haalt dat in zonder besluit" -> "Een leverancier is een week te laat, maar het team haalt dat in zonder besluit van de stuurgroep"
- `pm/run.en.js`: "A supplier is a week late, but the team makes it up without a decision" -> "A supplier is a week late, but the team makes it up without a decision by the steering group"

**pm.run.scope#b12**

- `banks/pm.run.nl.js`: "Een schriftelijk verzoek tot scopewijziging met de impact, waar de sponsor over beslist, heet een ___." -> "Een schriftelijk voorstel om de scope aan te passen, met de impact, waar de sponsor over beslist, heet een ___."
- `banks/pm.run.en.js`: "A written request for a scope change, with its impact, that the sponsor decides on is called a ___." -> "A written proposal to alter the scope, with its impact, that the sponsor decides on is called a ___."

**pm.stuck.facts#c0**

- `pm/stuck.nl.js`: "Het laatste rapport aan de stuurgroep" -> "Je eigen gevoel over wat er misgaat"
- `pm/stuck.nl.js`: "Papier, de vloer en gesprekken onder vier ogen vullen elkaar aan. In een groep zeggen mensen minder, en een rapport aan de stuurgroep is al een samenvatting." -> "Papier, de vloer en gesprekken onder vier ogen vullen elkaar aan. In een groep zeggen mensen minder, en een gevoel overtuigt pas als er feiten onder liggen."
- `pm/stuck.en.js`: "The latest report to the steering group" -> "Your own feeling about what goes wrong"
- `pm/stuck.en.js`: "Paper, the floor and one-on-one talks complement each other. People say less in a group, and a report to the steering group is already a summary." -> "Paper, the floor and one-on-one talks complement each other. People say less in a group, and a feeling only convinces once there are facts beneath it."

**pm.stuck.pressure#r1**

- `pm/stuck.nl.js`: "“Wie heeft dit zo bedacht?”" -> "“Hoeveel mensen heb je hiervoor?”"
- `pm/stuck.en.js`: "“Who came up with this?”" -> "“How many people do you have for this?”"

**pm.stuck.reset#p0**

- `pm/stuck.nl.js`: "Een nieuwe einddatum, verder niets anders" -> "Een latere einddatum bij dezelfde afspraken"
- `pm/stuck.en.js`: "A new end date, with nothing else changed" -> "A later end date under the same agreements"

**pm.stuck.reset#r0**

- `pm/stuck.nl.js`: "Dan kan niemand je dat later nog verwijten" -> "Dan kan de sponsor het je later niet meer verwijten"
- `pm/stuck.nl.js`: "Na het gesprek houdt de sponsor je eerder aan" -> "Zo kun je de andere oorzaken in het gesprek overslaan"
- `pm/stuck.en.js`: "Nobody can then hold it against you later" -> "The sponsor can then not hold it against you later"
- `pm/stuck.en.js`: "After the conversation the sponsor keeps you on" -> "The conversation can then skip the other causes"

## E. Tests, on a copy with the diff applied

- `npm test`: 2,648 tests, 2,646 pass, 0 fail, 2 skipped (before the diff: 2,646 tests, 2,644 pass, 2 skipped).
- `node src/content/courses/validate.js`: all content checks passed.
- `node scripts/lintquestions.js`: 464 findings before, 440 after; all 440 are `offtopic`, every other rule is at zero.
- `git apply --check` on the worktree at 7dd52d546: clean.

Not checked: the browser suites, a real AI generation run, the 60 kept questions outside the sample, and the `offtopic` findings of the other modules.

## F. The diff (code, tests, questions, lowered baselines)

```diff
diff --git a/src/content/courses/banks/eng.flow.en.js b/src/content/courses/banks/eng.flow.en.js
index bdd998aa8..c20617bed 100644
--- a/src/content/courses/banks/eng.flow.en.js
+++ b/src/content/courses/banks/eng.flow.en.js
@@ -358,7 +358,7 @@ export default {
       q: "Fill in the missing word.",
       text: "Trial parts and tweaking at the end of a changeover often take up about ___ of the changeover time.",
       accept: ["half","50%","50 percent"],
-      choices: ["half","a tenth","a twentieth","all"],
+      choices: ["half","a tenth","a twentieth","three quarters"],
       why: "Adjustment is the killer: trial and tweak is often half of a changeover. That is why the clock runs to the first good part at full speed, and why fixed locators, pins and setting sheets, which make the setting right the first time, are where the big gains sit.",
     },
     {
diff --git a/src/content/courses/banks/eng.flow.nl.js b/src/content/courses/banks/eng.flow.nl.js
index 6ec479f71..c0ec34b85 100644
--- a/src/content/courses/banks/eng.flow.nl.js
+++ b/src/content/courses/banks/eng.flow.nl.js
@@ -358,7 +358,7 @@ export default {
       q: "Vul het ontbrekende woord in.",
       text: "Proefstukken en bijstellen aan het eind van een omstelling nemen vaak zo’n ___ van de omsteltijd in.",
       accept: ["de helft","helft","50%","50 procent"],
-      choices: ["de helft","een tiende","een twintigste","alles"],
+      choices: ["de helft","een tiende","een twintigste","driekwart"],
       why: "Afstellen is de grootste tijdvreter: proberen en bijstellen is vaak de helft van een omstelling. Daarom loopt de klok tot het eerste goede stuk op volle snelheid, en daarom zitten de grote winsten in vaste aanslagen, pennen en instelkaarten, die de instelling de eerste keer goed maken.",
     },
     {
diff --git a/src/content/courses/banks/eng.lines.en.js b/src/content/courses/banks/eng.lines.en.js
index f341ad945..2fb228413 100644
--- a/src/content/courses/banks/eng.lines.en.js
+++ b/src/content/courses/banks/eng.lines.en.js
@@ -23,8 +23,8 @@ export default {
       source: { lesson: "eng.lines.linebasics", quote: "The station with the longest cycle time sets the output of the line, and every cycle time must stay at or below takt." },
       kind: "all",
       q: "Customer demand rises by a quarter while the working time per shift stays the same. Which statements are correct? Select all that apply.",
-      options: ["The takt stays the same, because cycle times belong to the stations and not to demand","The cycle times of the stations get shorter by themselves, because the line runs more products","A station that was just under the old takt may now be over the new one","The takt gets shorter","The takt gets longer, because more products share the same shift"],
-      answers: ["The takt gets shorter","A station that was just under the old takt may now be over the new one"],
+      options: ["The takt stays the same, because cycle times belong to the stations and not to demand","The cycle times of the stations get shorter by themselves, because the line runs more products","A station that was just under the old takt may now be over the new one","The takt gets shorter, because less time is left per product","The takt gets longer, because more products share the same shift"],
+      answers: ["The takt gets shorter, because less time is left per product","A station that was just under the old takt may now be over the new one"],
       why: "More products in the same working time leave less time per product, so the takt gets shorter. The cycle times do not change by themselves, so a station with little margin under the old takt can now fall behind. Takt follows from demand and working time, not from the stations.",
     },
     {
diff --git a/src/content/courses/banks/eng.lines.nl.js b/src/content/courses/banks/eng.lines.nl.js
index c784b8297..028245276 100644
--- a/src/content/courses/banks/eng.lines.nl.js
+++ b/src/content/courses/banks/eng.lines.nl.js
@@ -23,8 +23,8 @@ export default {
       source: { lesson: "eng.lines.linebasics", quote: "Het station met de langste cyclustijd bepaalt de output van de lijn, en elke cyclustijd moet op of onder de takt blijven." },
       kind: "all",
       q: "De vraag van de klant stijgt met een kwart en de werktijd per dienst blijft gelijk. Welke uitspraken kloppen? Kies alles wat van toepassing is.",
-      options: ["De takt blijft gelijk, want cyclustijden horen bij de stations en niet bij de vraag","De cyclustijden van de stations worden vanzelf korter, omdat de lijn meer producten draait","Een station dat net onder de oude takt zat, kan nu boven de nieuwe zitten","De takt wordt korter","De takt wordt langer, omdat meer producten dezelfde dienst delen"],
-      answers: ["De takt wordt korter","Een station dat net onder de oude takt zat, kan nu boven de nieuwe zitten"],
+      options: ["De takt blijft gelijk, want cyclustijden horen bij de stations en niet bij de vraag","De cyclustijden van de stations worden vanzelf korter, omdat de lijn meer producten draait","Een station dat net onder de oude takt zat, kan nu boven de nieuwe zitten","De takt wordt korter, omdat er minder tijd per product overblijft","De takt wordt langer, omdat meer producten dezelfde dienst delen"],
+      answers: ["De takt wordt korter, omdat er minder tijd per product overblijft","Een station dat net onder de oude takt zat, kan nu boven de nieuwe zitten"],
       why: "Meer producten in dezelfde werktijd laten minder tijd per product over, dus de takt wordt korter. De cyclustijden veranderen niet vanzelf, dus een station met weinig marge onder de oude takt kan nu achterop raken. De takt volgt uit vraag en werktijd, niet uit de stations.",
     },
     {
diff --git a/src/content/courses/banks/eng.machining.en.js b/src/content/courses/banks/eng.machining.en.js
index 3a9b2a376..38d58f857 100644
--- a/src/content/courses/banks/eng.machining.en.js
+++ b/src/content/courses/banks/eng.machining.en.js
@@ -122,7 +122,7 @@ export default {
       source: { lesson: "eng.machining.millfeeds", quote: "In milling the tool spins, so the spindle speed follows from the cutter’s diameter: n = Vc × 1,000 / (π × D), the same formula as in turning." },
       kind: "all",
       q: "A programmer moves a pocket program from a Ø16 to a Ø20 end mill, both with three teeth. The catalogue cutting speed and the feed per tooth stay the same. Which of these follow? Select all that apply.",
-      options: ["The spindle speed goes down","The table feed F goes down","The bite per tooth stays the same","The table feed F stays as it was, because the feed per tooth did not change","The spindle speed goes up, because a bigger cutter has more edge to cover"],
+      options: ["The spindle speed goes down","The table feed F goes down","The bite per tooth stays the same","The table feed F stays as it was","The spindle speed goes up"],
       answers: ["The spindle speed goes down","The table feed F goes down","The bite per tooth stays the same"],
       why: "At the same cutting speed a bigger diameter needs fewer revolutions: n = Vc × 1,000 / (π × D), so Ø20 runs a fifth slower than Ø16. The table feed is the feed per tooth times the number of teeth times the spindle speed, so with the same feed per tooth and the same three teeth it falls with the spindle speed. The bite per tooth is the catalogue value and does not change.",
     },
diff --git a/src/content/courses/banks/eng.machining.nl.js b/src/content/courses/banks/eng.machining.nl.js
index 5008c576f..cf5a524c1 100644
--- a/src/content/courses/banks/eng.machining.nl.js
+++ b/src/content/courses/banks/eng.machining.nl.js
@@ -122,7 +122,7 @@ export default {
       source: { lesson: "eng.machining.millfeeds", quote: "Bij frezen draait het gereedschap, dus het toerental volgt uit de diameter van de frees: n = Vc × 1.000 / (π × D), dezelfde formule als bij draaien." },
       kind: "all",
       q: "Een programmeur verplaatst een kamerprogramma van een vingerfrees Ø16 naar een Ø20, allebei met drie tanden. De cataloguswaarde voor de snijsnelheid en de voeding per tand blijven gelijk. Welke van deze dingen volgen daaruit? Kies alles wat van toepassing is.",
-      options: ["Het toerental gaat omlaag","De tafelvoeding F gaat omlaag","De hap per tand blijft gelijk","De tafelvoeding F blijft zoals hij was, want de voeding per tand is niet veranderd","Het toerental gaat omhoog, want een grotere frees heeft meer snijkant te overbruggen"],
+      options: ["Het toerental gaat omlaag","De tafelvoeding F gaat omlaag","De hap per tand blijft gelijk","De tafelvoeding F blijft zoals hij was","Het toerental gaat omhoog"],
       answers: ["Het toerental gaat omlaag","De tafelvoeding F gaat omlaag","De hap per tand blijft gelijk"],
       why: "Bij dezelfde snijsnelheid heeft een grotere diameter minder omwentelingen nodig: n = Vc × 1.000 / (π × D), dus Ø20 draait een vijfde langzamer dan Ø16. De tafelvoeding is de voeding per tand maal het aantal tanden maal het toerental, dus bij dezelfde voeding per tand en dezelfde drie tanden daalt hij mee met het toerental. De hap per tand is de cataloguswaarde en verandert niet.",
     },
diff --git a/src/content/courses/banks/eng.process.en.js b/src/content/courses/banks/eng.process.en.js
index 24c107817..e547866c2 100644
--- a/src/content/courses/banks/eng.process.en.js
+++ b/src/content/courses/banks/eng.process.en.js
@@ -22,7 +22,7 @@ export default {
       q: "Fill in the missing word.",
       text: "A fermenter is built for a flow of 10 m³ per hour. The plant halves the flow and changes nothing else. The residence time in the vessel is now ___ as long as before.",
       accept: ["twice","double"],
-      choices: ["twice","half","exactly","four times"],
+      choices: ["twice","half","just","four times"],
       why: "Residence time is the volume of the vessel divided by the flow. Halve the flow through the same vessel and every litre stays twice as long. It is the mirror image of the usual worry that more flow shortens the time.",
     },
     {
diff --git a/src/content/courses/banks/eng.process.nl.js b/src/content/courses/banks/eng.process.nl.js
index 37dc2e02f..a46301d1a 100644
--- a/src/content/courses/banks/eng.process.nl.js
+++ b/src/content/courses/banks/eng.process.nl.js
@@ -22,7 +22,7 @@ export default {
       q: "Vul het ontbrekende woord in.",
       text: "Een fermentor is gebouwd voor een debiet van 10 m³ per uur. De fabriek halveert het debiet en verandert verder niets. De verblijftijd in het vat is nu ___ zo lang als eerst.",
       accept: ["twee keer","dubbel","tweemaal"],
-      choices: ["twee keer","half","precies","vier keer"],
+      choices: ["twee keer","half","net","vier keer"],
       why: "Verblijftijd is het volume van het vat gedeeld door het debiet. Halveer je het debiet door hetzelfde vat, dan blijft elke liter twee keer zo lang zitten. Dat is het spiegelbeeld van de gebruikelijke zorg dat meer debiet de tijd verkort.",
     },
     {
diff --git a/src/content/courses/banks/pm.consult.en.js b/src/content/courses/banks/pm.consult.en.js
index 13ab4a052..b6c5c7fc2 100644
--- a/src/content/courses/banks/pm.consult.en.js
+++ b/src/content/courses/banks/pm.consult.en.js
@@ -296,7 +296,7 @@ export default {
         'A dispatcher points out that the proposed cut-off time clashes with the last ferry to the island depot, and they are right',
         'The director asks for the same figures by weekday, then by customer, then by driver, while the conclusion does not change',
         'The finance controller says the saving is overstated because you counted overtime at the full rate, and she is right',
-        'A planner asks whether the new rule also applies to rush orders of the largest customer',
+        'The director asks whether the new rule also applies to rush orders of the largest customer',
         'Shown the data, the director says: “That is a matter of attitude. If everyone wanted it, deliveries would be on time.”'
       ],
       answers: [
diff --git a/src/content/courses/banks/pm.consult.nl.js b/src/content/courses/banks/pm.consult.nl.js
index 19a28cc6a..2b54a945c 100644
--- a/src/content/courses/banks/pm.consult.nl.js
+++ b/src/content/courses/banks/pm.consult.nl.js
@@ -287,7 +287,7 @@ export default {
         'Een planner wijst erop dat de voorgestelde cut-off-tijd botst met de laatste veerboot naar het depot op het eiland, en hij heeft gelijk',
         'De directeur vraagt dezelfde cijfers per weekdag, dan per klant, dan per chauffeur, terwijl de conclusie niet verandert',
         'De controller zegt dat de besparing te hoog is, omdat je overwerk tegen het volle tarief rekende, en ze heeft gelijk',
-        'Een planner vraagt of de nieuwe regel ook geldt voor spoedorders van de grootste klant',
+        'De directeur vraagt of de nieuwe regel ook geldt voor spoedorders van de grootste klant',
         'Als hij de data ziet, zegt de directeur: “Dat is een kwestie van houding. Als iedereen het wilde, waren de leveringen op tijd.”'
       ],
       answers: [
diff --git a/src/content/courses/banks/pm.formats.en.js b/src/content/courses/banks/pm.formats.en.js
index 5d5b88325..cbf48cef7 100644
--- a/src/content/courses/banks/pm.formats.en.js
+++ b/src/content/courses/banks/pm.formats.en.js
@@ -117,10 +117,10 @@ export default {
       level: 1,
       source: { lesson: 'pm.formats.workshop', quote: 'It has one purpose, it delivers a visible output you can photograph, and it brings in the people who hold the knowledge.' },
       kind: 'all',
-      q: 'On which points does a workshop differ from a meeting?',
-      options: ['It has one purpose', 'It delivers a visible output you can photograph', 'It shares the team’s progress and problems', 'It brings in the people who hold the knowledge', 'It has the same fixed participants as the weekly'],
-      answers: ['It has one purpose', 'It delivers a visible output you can photograph', 'It brings in the people who hold the knowledge'],
-      why: 'A workshop has one purpose, delivers a visible output and brings in the people who hold the knowledge. If nothing visible is left afterwards, it was a meeting.',
+      q: 'A team lead calls his gathering a workshop. Which signs suggest that it was really a meeting? Select all that apply.',
+      options: ['Six people took part', 'Afterwards there was nothing you could photograph', 'The facilitator stayed out of the content', 'There were four subjects on the agenda, each with its own purpose', 'The outcome owner was there for the opening and the close'],
+      answers: ['Afterwards there was nothing you could photograph', 'There were four subjects on the agenda, each with its own purpose'],
+      why: 'A workshop has one purpose and delivers a visible output. That six people took part says nothing. A facilitator who does not steer the content and an owner at the opening and the close are exactly what belongs in a workshop.',
     },
     {
       id: 'b12',
@@ -323,7 +323,7 @@ export default {
       source: { lesson: 'pm.formats.legitimacy', quote: 'Make sure of closing the loop: the output reaches the owner within an agreed time and the owner comes back with an answer within, say, two weeks.' },
       kind: 'all',
       q: 'Which of these belong to closing the loop on the output of a session?',
-      options: ['The output reaches the owner within an agreed time', 'The participants get a thank-you and the list of adopted ideas', 'The owner says what was adopted, what not and why', 'The ideas of the group are adopted, because input must count', 'The facilitator decides which ideas will be used'],
+      options: ['The output reaches the owner within an agreed time', 'The participants get a thank-you and the list of adopted ideas', 'The owner says what was adopted, what not and why', 'The ideas of the group are adopted, because input must count', 'The facilitator decides on the owner’s behalf which ideas will be used'],
       answers: ['The output reaches the owner within an agreed time', 'The owner says what was adopted, what not and why'],
       why: 'Closing the loop means the output reaches the owner within an agreed time and the owner comes back with an answer: what was adopted, what not and why. Not adopting is allowed, if explained.',
     },
diff --git a/src/content/courses/banks/pm.formats.nl.js b/src/content/courses/banks/pm.formats.nl.js
index 9e6f11343..78475556b 100644
--- a/src/content/courses/banks/pm.formats.nl.js
+++ b/src/content/courses/banks/pm.formats.nl.js
@@ -117,10 +117,10 @@ export default {
       level: 1,
       source: { lesson: 'pm.formats.workshop', quote: 'Ze heeft één doel, ze levert een zichtbare uitkomst op die je kunt fotograferen, en ze haalt de mensen erbij die de kennis hebben.' },
       kind: 'all',
-      q: 'Op welke punten verschilt een werksessie van een overleg?',
-      options: ['Ze heeft één doel', 'Ze levert een zichtbare uitkomst op die je kunt fotograferen', 'Ze deelt de voortgang en de problemen van het team', 'Ze haalt de mensen erbij die de kennis hebben', 'Ze heeft dezelfde vaste deelnemers als het weekoverleg'],
-      answers: ['Ze heeft één doel', 'Ze levert een zichtbare uitkomst op die je kunt fotograferen', 'Ze haalt de mensen erbij die de kennis hebben'],
-      why: 'Een werksessie heeft één doel, levert een zichtbare uitkomst op en haalt de mensen erbij die de kennis hebben. Ligt er na afloop niets zichtbaars, dan was het een overleg.',
+      q: 'Een teamleider noemt zijn bijeenkomst een werksessie. Welke signalen wijzen erop dat het eigenlijk een overleg was? Kies alles wat past.',
+      options: ['Er deden zes mensen mee', 'Na afloop lag er niets wat je kunt fotograferen', 'De facilitator hield zich buiten de inhoud', 'Er stonden vier onderwerpen op de agenda, elk met een eigen doel', 'De eigenaar van de uitkomst kwam bij de opening en het slot'],
+      answers: ['Na afloop lag er niets wat je kunt fotograferen', 'Er stonden vier onderwerpen op de agenda, elk met een eigen doel'],
+      why: 'Een werksessie heeft één doel en levert een zichtbare uitkomst op. Dat er zes mensen waren, zegt niets. Een facilitator die niet op de inhoud stuurt en een eigenaar bij opening en slot horen juist bij een werksessie.',
     },
     {
       id: 'b12',
@@ -323,7 +323,7 @@ export default {
       source: { lesson: 'pm.formats.legitimacy', quote: 'Zorg voor terugkoppeling (closing the loop): de uitkomst bereikt de eigenaar binnen een afgesproken tijd en die komt binnen bijvoorbeeld twee weken terug met een antwoord.' },
       kind: 'all',
       q: 'Welke van deze dingen horen bij de terugkoppeling van de uitkomst van een sessie aan de eigenaar?',
-      options: ['De uitkomst bereikt de eigenaar binnen een afgesproken tijd', 'De deelnemers krijgen een bedankje en de lijst met overgenomen ideeën', 'De eigenaar zegt wat is overgenomen, wat niet en waarom', 'De ideeën van de groep worden overgenomen, want inbreng moet tellen', 'De facilitator bepaalt welke ideeën worden gebruikt'],
+      options: ['De uitkomst bereikt de eigenaar binnen een afgesproken tijd', 'De deelnemers krijgen een bedankje en de lijst met overgenomen ideeën', 'De eigenaar zegt wat is overgenomen, wat niet en waarom', 'De ideeën van de groep worden overgenomen, want inbreng moet tellen', 'De facilitator bepaalt namens de eigenaar welke ideeën worden gebruikt'],
       answers: ['De uitkomst bereikt de eigenaar binnen een afgesproken tijd', 'De eigenaar zegt wat is overgenomen, wat niet en waarom'],
       why: 'Terugkoppeling betekent dat de uitkomst de eigenaar binnen een afgesproken tijd bereikt en dat die terugkomt met een antwoord: wat is overgenomen, wat niet en waarom. Niet overnemen mag, mits uitgelegd.',
     },
diff --git a/src/content/courses/banks/pm.portfolio.en.js b/src/content/courses/banks/pm.portfolio.en.js
index 4cb9a9591..1520d2345 100644
--- a/src/content/courses/banks/pm.portfolio.en.js
+++ b/src/content/courses/banks/pm.portfolio.en.js
@@ -544,7 +544,7 @@ export default {
         'Account managers must check customer data in a second tool',
         'Customers who order by phone get a slower answer during the roll-out',
       ],
-      why: 'A dis-benefit is a negative effect that someone feels. Lost commission, a second tool and slower phone answers all hurt someone. Night ordering and fewer errors are benefits. Giving each dis-benefit an owner turns it from resistance into something that is managed.',
+      why: 'A dis-benefit is a negative effect that someone feels. Lost commission, a second tool and slower phone answers all hurt someone. Longer ordering hours and fewer errors are benefits. Giving each dis-benefit an owner turns it from resistance into something that is managed.',
     },
     {
       id: 'b34',
diff --git a/src/content/courses/banks/pm.portfolio.nl.js b/src/content/courses/banks/pm.portfolio.nl.js
index e57c862e7..83fc92428 100644
--- a/src/content/courses/banks/pm.portfolio.nl.js
+++ b/src/content/courses/banks/pm.portfolio.nl.js
@@ -544,7 +544,7 @@ export default {
         'Accountmanagers moeten klantgegevens in een tweede tool controleren',
         'Klanten die telefonisch bestellen krijgen tijdens de uitrol een trager antwoord',
       ],
-      why: 'Een negatieve baat is een nadeel dat iemand voelt. Verloren commissie, een tweede tool en tragere telefonische antwoorden doen allemaal iemand pijn. Nachtelijk bestellen en minder fouten zijn baten. Een eigenaar geven aan elke negatieve baat maakt van weerstand iets wat gestuurd wordt.',
+      why: 'Een negatieve baat is een nadeel dat iemand voelt. Verloren commissie, een tweede tool en tragere telefonische antwoorden doen allemaal iemand pijn. Ruimere besteltijden en minder fouten zijn baten. Een eigenaar geven aan elke negatieve baat maakt van weerstand iets wat gestuurd wordt.',
     },
     {
       id: 'b34',
diff --git a/src/content/courses/banks/pm.run.en.js b/src/content/courses/banks/pm.run.en.js
index 799f9f938..a06efc91b 100644
--- a/src/content/courses/banks/pm.run.en.js
+++ b/src/content/courses/banks/pm.run.en.js
@@ -124,7 +124,7 @@ export default {
       source: { lesson: 'pm.run.scope', quote: 'A written request for a scope change with its impact, decided by the sponsor' },
       kind: 'gap',
       q: 'Fill in the missing word.',
-      text: 'A written request for a scope change, with its impact, that the sponsor decides on is called a ___.',
+      text: 'A written proposal to alter the scope, with its impact, that the sponsor decides on is called a ___.',
       accept: ['change request', 'change requests'],
       choices: ['change request', 'goal sentence', 'trade-off', 'milestone'],
       why: 'A change request is written, with the impact, and the sponsor decides. The goal sentence is the line you test against, the trade-off is what you give up and a milestone is a checkpoint.',
diff --git a/src/content/courses/banks/pm.run.nl.js b/src/content/courses/banks/pm.run.nl.js
index 3dc8aeb0a..2be904ac5 100644
--- a/src/content/courses/banks/pm.run.nl.js
+++ b/src/content/courses/banks/pm.run.nl.js
@@ -124,7 +124,7 @@ export default {
       source: { lesson: 'pm.run.scope', quote: 'Grotere worden een wijzigingsverzoek: een schriftelijk verzoek met de impact, waar de sponsor over beslist' },
       kind: 'gap',
       q: 'Vul het ontbrekende woord in.',
-      text: 'Een schriftelijk verzoek tot scopewijziging met de impact, waar de sponsor over beslist, heet een ___.',
+      text: 'Een schriftelijk voorstel om de scope aan te passen, met de impact, waar de sponsor over beslist, heet een ___.',
       accept: ['wijzigingsverzoek', 'wijzigingsverzoeken'],
       choices: ['wijzigingsverzoek', 'doelzin', 'afweging', 'mijlpaal'],
       why: 'Een wijzigingsverzoek is schriftelijk, met de impact, en de sponsor beslist. De doelzin is de regel waaraan je toetst, de afweging is wat je opgeeft en een mijlpaal is een controlepunt.',
diff --git a/src/content/courses/eng/gridplanning.en.js b/src/content/courses/eng/gridplanning.en.js
index 415da5beb..b2721135d 100644
--- a/src/content/courses/eng/gridplanning.en.js
+++ b/src/content/courses/eng/gridplanning.en.js
@@ -1959,7 +1959,7 @@ export default {
         {
           q: 'Which steps belong in the chain from design to a built grid? Select all that apply.',
           kind: 'all',
-          options: ['Signing a new framework agreement per job', 'Work preparation', 'Permits', 'Setting the contractors’ rates', 'Commissioning'],
+          options: ['Framework agreement per job', 'Work preparation', 'Permits', 'Contractors’ rates', 'Commissioning'],
           answers: ['Work preparation', 'Permits', 'Commissioning'],
           why: 'The chain runs from design and work preparation via permits, material, switching and crews to commissioning. A framework agreement per job and the contractors’ rates do not belong in it.',
         },
diff --git a/src/content/courses/eng/gridplanning.nl.js b/src/content/courses/eng/gridplanning.nl.js
index 6c41ab181..5ba856966 100644
--- a/src/content/courses/eng/gridplanning.nl.js
+++ b/src/content/courses/eng/gridplanning.nl.js
@@ -1959,7 +1959,7 @@ export default {
         {
           q: 'Welke stappen horen in de keten van ontwerp tot een gebouwd net? Kies alle juiste.',
           kind: 'all',
-          options: ['Het sluiten van een nieuw raamcontract per klus', 'Werkvoorbereiding', 'Vergunningen', 'Het vaststellen van de tarieven van de aannemers', 'Inbedrijfname'],
+          options: ['Raamcontract per klus', 'Werkvoorbereiding', 'Vergunningen', 'Tarieven van aannemers', 'Inbedrijfname'],
           answers: ['Werkvoorbereiding', 'Vergunningen', 'Inbedrijfname'],
           why: 'De keten loopt van ontwerp en werkvoorbereiding via vergunningen, materiaal, schakelen en ploegen naar inbedrijfname. Een raamcontract per klus en de tarieven van aannemers horen er niet in.',
         },
diff --git a/src/content/courses/eng/maintenance.en.js b/src/content/courses/eng/maintenance.en.js
index 8378f3608..b9014d1a0 100644
--- a/src/content/courses/eng/maintenance.en.js
+++ b/src/content/courses/eng/maintenance.en.js
@@ -559,9 +559,9 @@ export default {
         {
           q: 'Which of these task lines are specific enough to carry out and to judge? Select all that apply.',
           kind: 'all',
-          options: ['Inspect pump', 'Measure vibration on both motor bearings, act above 4.5 mm/s', 'Check the gearbox regularly', 'Measure bearing temperature with a thermal camera on both motor ends, act above 80 °C', 'Look at the conveyor task'],
+          options: ['Inspect the pump and report oddities to the shift lead', 'Measure vibration on both motor bearings, act above 4.5 mm/s', 'Check the gearbox regularly for wear and leaks', 'Measure bearing temperature with a thermal camera on both motor ends, act above 80 °C', 'Walk along the conveyor and adjust it if needed'],
           answers: ['Measure vibration on both motor bearings, act above 4.5 mm/s', 'Measure bearing temperature with a thermal camera on both motor ends, act above 80 °C'],
-          why: 'A good task names what to measure, where, with which tool and the value that tells you to act. “Inspect pump” and the other vague lines leave all of that open.',
+          why: 'A good task names what to measure, where, with which tool and the value that tells you to act. “Report oddities” and the other vague lines leave all of that open.',
         },
         {
           q: 'A review has deleted a block of PM tasks. What keeps the change safe?',
diff --git a/src/content/courses/eng/maintenance.nl.js b/src/content/courses/eng/maintenance.nl.js
index e5e56845a..2719b84b4 100644
--- a/src/content/courses/eng/maintenance.nl.js
+++ b/src/content/courses/eng/maintenance.nl.js
@@ -567,9 +567,9 @@ export default {
         {
           q: 'Welke van deze taakregels zijn specifiek genoeg om uit te voeren en te beoordelen? Selecteer alles wat past.',
           kind: 'all',
-          options: ['Pomp inspecteren', 'Trilling meten op beide motorlagers, actie boven 4,5 mm/s', 'Tandwielkast regelmatig controleren', 'Lagertemperatuur meten met een warmtebeeldcamera op beide motorkanten, actie boven 80 °C', 'Naar de transportband kijken'],
+          options: ['Pomp inspecteren en bijzonderheden melden bij de ploegleider', 'Trilling meten op beide motorlagers, actie boven 4,5 mm/s', 'Tandwielkast regelmatig controleren op slijtage en lekkage', 'Lagertemperatuur meten met een warmtebeeldcamera op beide motorkanten, actie boven 80 °C', 'Transportband nalopen en zo nodig bijstellen'],
           answers: ['Trilling meten op beide motorlagers, actie boven 4,5 mm/s', 'Lagertemperatuur meten met een warmtebeeldcamera op beide motorkanten, actie boven 80 °C'],
-          why: 'Een goede taak noemt wat je meet, waar, met welk gereedschap en de waarde die zegt dat je moet handelen. “Pomp inspecteren” en de andere vage regels laten dat alles open.',
+          why: 'Een goede taak noemt wat je meet, waar, met welk gereedschap en de waarde die zegt dat je moet handelen. “Bijzonderheden melden” en de andere vage regels laten dat alles open.',
         },
         {
           q: 'Een doorlichting heeft een stuk PM-taken geschrapt. Wat houdt de verandering veilig?',
diff --git a/src/content/courses/eng/mechanics.en.js b/src/content/courses/eng/mechanics.en.js
index 15635fbd3..5d444e3e7 100644
--- a/src/content/courses/eng/mechanics.en.js
+++ b/src/content/courses/eng/mechanics.en.js
@@ -3235,9 +3235,9 @@ export default {
           q: 'A designer chooses EN AW-6082-T6 for a welded aluminium frame. What is true about the name and the welding? Select all that apply.',
           kind: 'all',
           options: [
-            'T6 means annealed and soft',
+            'T6 is the soft temper: annealed and cooled slowly',
             'It is a wrought alloy from the 6000 series with magnesium and silicon',
-            'AW stands for a casting alloy',
+            'AW stands for a casting alloy, poured into a mould',
             'T6 is the strong temper: solution treated and artificially aged',
             'Welding can strongly lower the strength next to the weld',
           ],
diff --git a/src/content/courses/eng/mechanics.nl.js b/src/content/courses/eng/mechanics.nl.js
index b0bc18e6e..ab1ea6396 100644
--- a/src/content/courses/eng/mechanics.nl.js
+++ b/src/content/courses/eng/mechanics.nl.js
@@ -3240,9 +3240,9 @@ export default {
           q: 'Een ontwerper kiest EN AW-6082-T6 voor een gelast aluminium frame. Wat klopt er over de naam en het lassen? Kies alle juiste antwoorden.',
           kind: 'all',
           options: [
-            'T6 betekent gegloeid en zacht',
+            'T6 is de zachte toestand: gegloeid en langzaam afgekoeld',
             'Het is een kneedlegering uit de 6000-serie met magnesium en silicium',
-            'AW staat voor een gietlegering',
+            'AW staat voor een gietlegering, in een vorm gegoten',
             'T6 is de sterke toestand: oplosgegloeid en kunstmatig verouderd',
             'Lassen kan de sterkte naast de las flink verlagen',
           ],
diff --git a/src/content/courses/eng/quality.en.js b/src/content/courses/eng/quality.en.js
index 1cead9eb7..4f6e2c83d 100644
--- a/src/content/courses/eng/quality.en.js
+++ b/src/content/courses/eng/quality.en.js
@@ -157,14 +157,14 @@ export default {
           q: "A part measures outside the spec limits. Which decisions can follow? Select all that apply.",
           kind: "all",
           options: [
-            "Scrap it",
+            "Scrap the part",
             "Widen the lower limit on the drawing itself",
             "Rework it until it fits again",
             "Ship the part anyway without saying anything",
             "Use it as is, with a written deviation from the customer",
           ],
           answers: [
-            "Scrap it",
+            "Scrap the part",
             "Rework it until it fits again",
             "Use it as is, with a written deviation from the customer",
           ],
@@ -3483,7 +3483,7 @@ export default {
           kind: "all",
           options: [
             "Where and when the problem occurs",
-            "Who is to blame for it",
+            "Who is to blame for the problem",
             "What the problem is not, under equal circumstances",
             "Which action has already been chosen",
             "How many parts the problem affects",
diff --git a/src/content/courses/eng/quality.nl.js b/src/content/courses/eng/quality.nl.js
index 936b51eee..46ca81b77 100644
--- a/src/content/courses/eng/quality.nl.js
+++ b/src/content/courses/eng/quality.nl.js
@@ -157,14 +157,14 @@ export default {
           q: "Een deel meet buiten de specgrenzen. Welke beslissingen kunnen daarna volgen? Kies alle juiste antwoorden.",
           kind: "all",
           options: [
-            "Afkeuren",
+            "Het deel afkeuren",
             "De ondergrens op de tekening zelf ruimer maken",
             "Nabewerken tot het weer past",
             "Het deel zonder iets te zeggen toch leveren",
             "Gebruiken zoals het is, met schriftelijke deviatie van de klant",
           ],
           answers: [
-            "Afkeuren",
+            "Het deel afkeuren",
             "Nabewerken tot het weer past",
             "Gebruiken zoals het is, met schriftelijke deviatie van de klant",
           ],
@@ -3478,7 +3478,7 @@ export default {
           kind: "all",
           options: [
             "Waar en wanneer het probleem optreedt",
-            "Wie er de schuld aan heeft",
+            "Wie er schuld heeft aan het probleem",
             "Wat het probleem niet is, bij gelijke omstandigheden",
             "Welke maatregel al is gekozen",
             "Hoeveel delen het probleem treft",
diff --git a/src/content/courses/eng/spc.en.js b/src/content/courses/eng/spc.en.js
index 21431a171..109a946bf 100644
--- a/src/content/courses/eng/spc.en.js
+++ b/src/content/courses/eng/spc.en.js
@@ -810,13 +810,13 @@ export default {
           "options": [
             "Re-measure it on a better gauge",
             "Ship it and say nothing about the guard band",
-            "Scrap it",
+            "Scrap the part",
             "Agree a rule for such parts with the customer",
             "Widen the limit on the drawing"
           ],
           "answers": [
             "Re-measure it on a better gauge",
-            "Scrap it",
+            "Scrap the part",
             "Agree a rule for such parts with the customer"
           ],
           "why": "Inside the guard band the part is undecided: scrap it, measure it better, or follow a rule agreed with the customer. Shipping silently or moving the limit settles nothing."
diff --git a/src/content/courses/eng/spc.nl.js b/src/content/courses/eng/spc.nl.js
index 6472617e8..73f33cfb0 100644
--- a/src/content/courses/eng/spc.nl.js
+++ b/src/content/courses/eng/spc.nl.js
@@ -810,13 +810,13 @@ export default {
           "options": [
             "Opnieuw meten op een beter meetmiddel",
             "Leveren en niets zeggen over de veiligheidsband",
-            "Afkeuren",
+            "Het onderdeel afkeuren",
             "Met de klant een regel voor zulke stuks afspreken",
             "De grens op de tekening verruimen"
           ],
           "answers": [
             "Opnieuw meten op een beter meetmiddel",
-            "Afkeuren",
+            "Het onderdeel afkeuren",
             "Met de klant een regel voor zulke stuks afspreken"
           ],
           "why": "Binnen de veiligheidsband is het onderdeel onbeslist: afkeuren, beter meten of een met de klant afgesproken regel volgen. Stilzwijgend leveren of de grens verschuiven beslist niets."
diff --git a/src/content/courses/pm/agile.en.js b/src/content/courses/pm/agile.en.js
index 9a5b61a4e..2e151d3b2 100644
--- a/src/content/courses/pm/agile.en.js
+++ b/src/content/courses/pm/agile.en.js
@@ -1046,7 +1046,7 @@ export default {
             'Looks after value: what comes first and why',
             'Writes code with the Developers',
             'Assigns the tasks to the Developers daily',
-            'Takes the minutes and books the meetings',
+            'Guards the process and removes obstacles',
           ],
           answer: 'Looks after value: what comes first and why',
           why: 'The Product Owner is one person who decides what has the most value and explains it.',
@@ -3514,7 +3514,7 @@ export default {
             'It gets shorter, because nobody is ever idle',
             'It rises sharply, faster the closer to 100%',
             'It stays the same, since capacity is fully used',
-            'It rises in step: 10% busier is 10% longer',
+            'It rises in proportion: 10% busier is 10% longer',
           ],
           answer: 'It rises sharply, faster the closer to 100%',
           why: 'With variation in arrivals and work, waiting time grows faster and faster as utilisation approaches 100%.',
diff --git a/src/content/courses/pm/agile.nl.js b/src/content/courses/pm/agile.nl.js
index c67d280d2..e5f3c8e41 100644
--- a/src/content/courses/pm/agile.nl.js
+++ b/src/content/courses/pm/agile.nl.js
@@ -1046,7 +1046,7 @@ export default {
             'Bewaakt de waarde: wat eerst komt en waarom',
             'Schrijft mee aan de code',
             'Verdeelt dagelijks de taken over de Developers',
-            'Notuleert en plant de vergaderingen',
+            'Bewaakt het proces en neemt obstakels weg',
           ],
           answer: 'Bewaakt de waarde: wat eerst komt en waarom',
           why: 'De Product Owner is één persoon die bepaalt wat de meeste waarde heeft en dat uitlegt.',
@@ -3514,7 +3514,7 @@ export default {
             'Die wordt korter, want niemand staat ooit stil',
             'Die stijgt sterk, harder naarmate je dichter bij 100% komt',
             'Die blijft gelijk, want de capaciteit wordt volledig benut',
-            'Die stijgt recht mee: 10% drukker is 10% langer',
+            'Die stijgt evenredig: 10% drukker is 10% langer wachten',
           ],
           answer: 'Die stijgt sterk, harder naarmate je dichter bij 100% komt',
           why: 'Bij variatie in aankomst en werk groeit de wachttijd steeds sneller naarmate de bezetting richting 100% gaat.',
diff --git a/src/content/courses/pm/close.en.js b/src/content/courses/pm/close.en.js
index 4fee10e4c..c067e7531 100644
--- a/src/content/courses/pm/close.en.js
+++ b/src/content/courses/pm/close.en.js
@@ -2269,10 +2269,10 @@ export default {
           "q": "Which actions are well formulated? Select all that apply.",
           "kind": "all",
           "options": [
-            "Communication must be better next time",
+            "Communication with the client must be a good deal better and much quicker next time",
             "Before the kick-off of a project the team gets a short onboarding document; owner: the project manager",
             "The risk list is reviewed with the client fortnightly; owner: the project manager",
-            "There should be more attention for the planners",
+            "There should be more attention for the planners, because they often heard things too late",
             "We really ought to do this more often"
           ],
           "answers": [
diff --git a/src/content/courses/pm/close.nl.js b/src/content/courses/pm/close.nl.js
index 04fd610ff..98649717e 100644
--- a/src/content/courses/pm/close.nl.js
+++ b/src/content/courses/pm/close.nl.js
@@ -2269,10 +2269,10 @@ export default {
           "q": "Welke acties zijn goed geformuleerd? Kies alle juiste antwoorden.",
           "kind": "all",
           "options": [
-            "De communicatie moet de volgende keer beter",
+            "De communicatie met de klant moet de volgende keer een stuk beter en vooral sneller",
             "Vóór de kick-off van een project krijgt het team een kort inwerkdocument; eigenaar: de projectleider",
             "De risicolijst wordt om de twee weken met de klant doorgenomen; eigenaar: de projectleider",
-            "Er moet meer aandacht komen voor de planners",
+            "Er moet meer aandacht komen voor de planners, want die hoorden het vaak te laat",
             "We zouden dit eigenlijk vaker moeten doen"
           ],
           "answers": [
diff --git a/src/content/courses/pm/formats.en.js b/src/content/courses/pm/formats.en.js
index 35f29cfbe..5ace1173c 100644
--- a/src/content/courses/pm/formats.en.js
+++ b/src/content/courses/pm/formats.en.js
@@ -1249,14 +1249,14 @@ export default {
             'It delivers a visible output you can photograph',
             'It brings in the people who hold the knowledge',
             'It ends with an agenda for the next meeting',
-            'It has one purpose',
+            'It has one clear purpose',
           ],
           answers: [
             'It delivers a visible output you can photograph',
             'It brings in the people who hold the knowledge',
-            'It has one purpose',
+            'It has one clear purpose',
           ],
-          why: 'A visible output, the people with the knowledge and one purpose are the three traits. Sharing progress is a meeting, and the length says nothing.',
+          why: 'A visible output, the people with the knowledge and one purpose are the three traits. Sharing progress and an agenda for the next time belong to a meeting.',
         },
       ],
       practice: [
diff --git a/src/content/courses/pm/formats.nl.js b/src/content/courses/pm/formats.nl.js
index 9daabed1f..ea186c07a 100644
--- a/src/content/courses/pm/formats.nl.js
+++ b/src/content/courses/pm/formats.nl.js
@@ -1249,14 +1249,14 @@ export default {
             'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
             'Ze haalt de mensen erbij die de kennis hebben',
             'Ze eindigt met een agenda voor het volgende overleg',
-            'Ze heeft één doel',
+            'Ze heeft één duidelijk doel',
           ],
           answers: [
             'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
             'Ze haalt de mensen erbij die de kennis hebben',
-            'Ze heeft één doel',
+            'Ze heeft één duidelijk doel',
           ],
-          why: 'Een zichtbare uitkomst, de mensen met de kennis en één doel zijn de drie kenmerken. Voortgang delen is een overleg, en de duur zegt niets.',
+          why: 'Een zichtbare uitkomst, de mensen met de kennis en één doel zijn de drie kenmerken. Voortgang delen en een agenda voor de volgende keer horen bij een overleg.',
         },
       ],
       practice: [
diff --git a/src/content/courses/pm/outside.en.js b/src/content/courses/pm/outside.en.js
index 5dc8cfdab..7bf18dacb 100644
--- a/src/content/courses/pm/outside.en.js
+++ b/src/content/courses/pm/outside.en.js
@@ -888,7 +888,7 @@ export default {
           "options": [
             "Suppliers rarely know enough about the risks of the client",
             "The client loses its right to a warranty that way",
-            "The supplier will later bill that work as extra",
+            "The supplier will later charge for that as extra work",
             "The risks then get managed against the supplier’s goals"
           ],
           "answer": "The risks then get managed against the supplier’s goals",
@@ -1138,7 +1138,7 @@ export default {
           "options": [
             "That way you learn who will own which risk",
             "In a group the most senior voice sets the tone",
-            "Experts prefer not to talk about risks in groups",
+            "In a group, experts name too many small risks",
             "It keeps the risk register confidential"
           ],
           "answer": "In a group the most senior voice sets the tone",
diff --git a/src/content/courses/pm/outside.nl.js b/src/content/courses/pm/outside.nl.js
index 9786ce78e..7f64e61d1 100644
--- a/src/content/courses/pm/outside.nl.js
+++ b/src/content/courses/pm/outside.nl.js
@@ -888,7 +888,7 @@ export default {
           "options": [
             "Leveranciers weten zelden genoeg van de risico’s van de klant",
             "De klant verliest daardoor het recht op garantie",
-            "De leverancier rekent die regie later als meerwerk",
+            "De leverancier brengt dat later als meerwerk in rekening",
             "Dan worden de risico’s beheerst tegen de doelen van de leverancier"
           ],
           "answer": "Dan worden de risico’s beheerst tegen de doelen van de leverancier",
@@ -1138,7 +1138,7 @@ export default {
           "options": [
             "Zo weet je wie welk risico op zijn naam krijgt",
             "In een groep zet de meest senior stem de toon",
-            "Experts praten liever niet in groepen over risico’s",
+            "In een groep noemen experts te veel kleine risico’s",
             "Zo blijft het risicoregister vertrouwelijk"
           ],
           "answer": "In een groep zet de meest senior stem de toon",
diff --git a/src/content/courses/pm/portfolio.en.js b/src/content/courses/pm/portfolio.en.js
index 25d1ea7e6..9b9c0b588 100644
--- a/src/content/courses/pm/portfolio.en.js
+++ b/src/content/courses/pm/portfolio.en.js
@@ -1712,7 +1712,7 @@ export default {
         },
         {
           q: 'What is the main purpose of a gateway review or health check?',
-          hint: 'For each option, ask whether the project team could just as well do it itself.',
+          hint: 'Look in the example at what happens after the review.',
           options: ['To rate how well the programme manager is doing the job', 'To give decision makers an independent view before a key decision', 'To audit the supplier’s invoices and hours against the signed contract', 'To prepare the programme’s monthly progress report'],
           answer: 'To give decision makers an independent view before a key decision',
           why: 'It tests readiness and confidence from outside, at the moment it matters.',
diff --git a/src/content/courses/pm/portfolio.nl.js b/src/content/courses/pm/portfolio.nl.js
index 259166a67..8720b8b8b 100644
--- a/src/content/courses/pm/portfolio.nl.js
+++ b/src/content/courses/pm/portfolio.nl.js
@@ -1712,7 +1712,7 @@ export default {
         },
         {
           q: 'Wat is het belangrijkste doel van een Gateway-review of gezondheidscheck?',
-          hint: 'Vraag bij elke optie of het projectteam dat net zo goed zelf kan doen.',
+          hint: 'Kijk in het voorbeeld wat er na de review gebeurt.',
           options: ['Beoordelen hoe goed de programmamanager zijn werk doet', 'Beslissers een onafhankelijke blik geven vóór een sleutelbesluit', 'De facturen en uren van de leverancier tegen het contract controleren', 'De maandelijkse voortgangsrapportage van het programma opstellen'],
           answer: 'Beslissers een onafhankelijke blik geven vóór een sleutelbesluit',
           why: 'Het toetst gereedheid en vertrouwen van buitenaf, op het moment dat het ertoe doet.',
diff --git a/src/content/courses/pm/run.en.js b/src/content/courses/pm/run.en.js
index d40223a78..afd7218bc 100644
--- a/src/content/courses/pm/run.en.js
+++ b/src/content/courses/pm/run.en.js
@@ -1270,7 +1270,7 @@ export default {
             'The deviation is structural and the steering group chooses a new course after an exception report',
             'The project manager wants the colours in the report to turn green again',
             'The project has taken a new course that the steering group has approved',
-            'A supplier is a week late, but the team makes it up without a decision',
+            'A supplier is a week late, but the team makes it up without a decision by the steering group',
           ],
           answers: [
             'The deviation is structural and the steering group chooses a new course after an exception report',
diff --git a/src/content/courses/pm/run.nl.js b/src/content/courses/pm/run.nl.js
index 94c4ef1a0..3f7ff6be8 100644
--- a/src/content/courses/pm/run.nl.js
+++ b/src/content/courses/pm/run.nl.js
@@ -1270,7 +1270,7 @@ export default {
             'De afwijking is structureel en de stuurgroep kiest na een uitzonderingsrapport een nieuwe koers',
             'De projectleider wil dat de kleuren in het rapport weer groen worden',
             'Het project is een nieuwe koers ingeslagen die de stuurgroep heeft goedgekeurd',
-            'Een leverancier is een week te laat, maar het team haalt dat in zonder besluit',
+            'Een leverancier is een week te laat, maar het team haalt dat in zonder besluit van de stuurgroep',
           ],
           answers: [
             'De afwijking is structureel en de stuurgroep kiest na een uitzonderingsrapport een nieuwe koers',
diff --git a/src/content/courses/pm/stuck.en.js b/src/content/courses/pm/stuck.en.js
index b49151a0f..4087d0c92 100644
--- a/src/content/courses/pm/stuck.en.js
+++ b/src/content/courses/pm/stuck.en.js
@@ -406,7 +406,7 @@ export default {
             "The action list with what is really done",
             "A group talk with the whole team",
             "What you see at the place where the work happens",
-            "The latest report to the steering group",
+            "Your own feeling about what goes wrong",
             "What people tell you one-on-one"
           ],
           "answers": [
@@ -414,7 +414,7 @@ export default {
             "What you see at the place where the work happens",
             "What people tell you one-on-one"
           ],
-          "why": "Paper, the floor and one-on-one talks complement each other. People say less in a group, and a report to the steering group is already a summary."
+          "why": "Paper, the floor and one-on-one talks complement each other. People say less in a group, and a feeling only convinces once there are facts beneath it."
         },
         {
           "q": "Match each source to what it shows.",
@@ -2338,7 +2338,7 @@ export default {
             "“What do you need to show on Monday?”",
             "“Why didn’t you tell me about this earlier?”",
             "“Who else has a view on this?”",
-            "“Who came up with this?”"
+            "“How many people do you have for this?”"
           ],
           "answer": "“What do you need to show on Monday?”",
           "why": "Behind a deadline demand there is often a specific thing to show someone."
@@ -3488,7 +3488,7 @@ export default {
           "options": [
             "Stopping the project",
             "Continuing the project on the original plan",
-            "A new end date, with nothing else changed",
+            "A later end date under the same agreements",
             "Putting the decision off for a quarter"
           ],
           "answer": "Stopping the project",
@@ -3591,10 +3591,10 @@ export default {
         {
           "q": "In a reset conversation you also name your own part in the honest assessment. Why?",
           "options": [
-            "Nobody can then hold it against you later",
+            "The sponsor can then not hold it against you later",
             "It makes the rest of the assessment credible",
             "It protects the client from questions of blame",
-            "After the conversation the sponsor keeps you on"
+            "The conversation can then skip the other causes"
           ],
           "answer": "It makes the rest of the assessment credible",
           "why": "When you name your own mistakes, the sponsor trusts your view of the rest."
diff --git a/src/content/courses/pm/stuck.nl.js b/src/content/courses/pm/stuck.nl.js
index bc65816a3..e8b3ed701 100644
--- a/src/content/courses/pm/stuck.nl.js
+++ b/src/content/courses/pm/stuck.nl.js
@@ -406,7 +406,7 @@ export default {
             "De actielijst met wat echt af is",
             "Een groepsgesprek met het hele team",
             "Wat je ziet op de plek van het werk",
-            "Het laatste rapport aan de stuurgroep",
+            "Je eigen gevoel over wat er misgaat",
             "Wat mensen je onder vier ogen vertellen"
           ],
           "answers": [
@@ -414,7 +414,7 @@ export default {
             "Wat je ziet op de plek van het werk",
             "Wat mensen je onder vier ogen vertellen"
           ],
-          "why": "Papier, de vloer en gesprekken onder vier ogen vullen elkaar aan. In een groep zeggen mensen minder, en een rapport aan de stuurgroep is al een samenvatting."
+          "why": "Papier, de vloer en gesprekken onder vier ogen vullen elkaar aan. In een groep zeggen mensen minder, en een gevoel overtuigt pas als er feiten onder liggen."
         },
         {
           "q": "Koppel elke bron aan wat hij laat zien.",
@@ -2338,7 +2338,7 @@ export default {
             "“Wat moet je maandag kunnen laten zien?”",
             "“Waarom heb je me dit niet eerder gezegd?”",
             "“Wie heeft hier nog meer zicht op?”",
-            "“Wie heeft dit zo bedacht?”"
+            "“Hoeveel mensen heb je hiervoor?”"
           ],
           "answer": "“Wat moet je maandag kunnen laten zien?”",
           "why": "Achter een eis met een deadline zit vaak iets concreets dat iemand moet zien."
@@ -3488,7 +3488,7 @@ export default {
           "options": [
             "Het project stoppen",
             "Het project met het oorspronkelijke plan voortzetten",
-            "Een nieuwe einddatum, verder niets anders",
+            "Een latere einddatum bij dezelfde afspraken",
             "Het besluit een kwartaal uitstellen"
           ],
           "answer": "Het project stoppen",
@@ -3591,10 +3591,10 @@ export default {
         {
           "q": "In een herstartgesprek benoem je ook je eigen aandeel in de eerlijke analyse. Waarom?",
           "options": [
-            "Dan kan niemand je dat later nog verwijten",
+            "Dan kan de sponsor het je later niet meer verwijten",
             "Het maakt de rest van de analyse geloofwaardig",
             "Het beschermt de klant tegen schuldvragen",
-            "Na het gesprek houdt de sponsor je eerder aan"
+            "Zo kun je de andere oorzaken in het gesprek overslaan"
           ],
           "answer": "Het maakt de rest van de analyse geloofwaardig",
           "why": "Als jij je eigen fouten noemt, vertrouwt de sponsor je kijk op de rest."
diff --git a/src/core/questionlint.js b/src/core/questionlint.js
index 6b0fe8b0f..4a54942eb 100644
--- a/src/core/questionlint.js
+++ b/src/core/questionlint.js
@@ -52,7 +52,7 @@ function choiceSet(qn) {
   const options = isGap ? qn.choices : qn.options;
   if (!Array.isArray(options)) return null;
   const right = isGap ? qn.accept : Array.isArray(qn.answers) ? qn.answers : [qn.answer];
-  const set = new Set(right || []);
+  const set = new Set(Array.isArray(right) ? right : []);
   return { options, keys: options.filter((o) => set.has(o)), wrong: options.filter((o) => !set.has(o)) };
 }
 
@@ -60,13 +60,14 @@ function choiceSet(qn) {
 // which leaves two places for it. Only the same text counts: steps and pairs are often opposites one short word
 // apart ("before" and "after", "goes up" and "goes down"), which the word comparison of the options drops.
 const sameText = (list) => {
-  const key = (o) => String(o).trim().toLowerCase(); // not tokens: "+20 °C" and "−20 °C" differ
+  // not tokens: "+20 °C" and "−20 °C" differ; spacing and a full stop at the end do not make another text
+  const key = (o) => String(o).trim().replace(/\s+/g, ' ').replace(/[.;]$/, '').toLowerCase();
   const twice = list.find((o, i) => list.findIndex((p) => key(p) === key(o)) < i);
   return twice === undefined ? null : finding('duplicate', `"${twice}" twice`);
 };
 function listsOf(qn) {
   if (Array.isArray(qn.items)) return [qn.items];
-  if (Array.isArray(qn.pairs)) return [qn.pairs.map((p) => p[0]), qn.pairs.map((p) => p[1])];
+  if (Array.isArray(qn.pairs)) { const pairs = qn.pairs.filter(Array.isArray); return [pairs.map((p) => p[0]), pairs.map((p) => p[1])]; }
   return [];
 }
 
diff --git a/tests/fixtures/v18-bank-lint-baseline.json b/tests/fixtures/v18-bank-lint-baseline.json
index d59b642aa..de7db96ed 100644
--- a/tests/fixtures/v18-bank-lint-baseline.json
+++ b/tests/fixtures/v18-bank-lint-baseline.json
@@ -3,8 +3,7 @@
     "offtopic": 4
   },
   "pm.consult": {
-    "offtopic": 6,
-    "echo": 2
+    "offtopic": 6
   },
   "pm.devops": {
     "offtopic": 1
@@ -29,24 +28,5 @@
   },
   "pm.stuck": {
     "offtopic": 3
-  },
-  "eng.flow": {
-    "absolute": 2
-  },
-  "eng.process": {
-    "absolute": 2
-  },
-  "eng.machining": {
-    "length": 1
-  },
-  "eng.lines": {
-    "length": 2
-  },
-  "pm.formats": {
-    "length": 1,
-    "echo": 1
-  },
-  "pm.run": {
-    "echo": 1
   }
 }
diff --git a/tests/fixtures/v18-lint-baseline.json b/tests/fixtures/v18-lint-baseline.json
index c2ef0e5f4..041f3dc91 100644
--- a/tests/fixtures/v18-lint-baseline.json
+++ b/tests/fixtures/v18-lint-baseline.json
@@ -1,16 +1,11 @@
 {
   "eng.flow": {},
-  "eng.quality": {
-    "length": 2,
-    "echo": 1
-  },
+  "eng.quality": {},
   "eng.mechanics": {
-    "offtopic": 25,
-    "length": 1
+    "offtopic": 25
   },
   "eng.maintenance": {
-    "offtopic": 17,
-    "length": 1
+    "offtopic": 17
   },
   "eng.drawings": {},
   "eng.safety": {
@@ -19,9 +14,7 @@
   "eng.power": {
     "offtopic": 13
   },
-  "eng.spc": {
-    "length": 2
-  },
+  "eng.spc": {},
   "eng.reliability": {},
   "eng.machining": {
     "offtopic": 38
@@ -53,8 +46,7 @@
     "offtopic": 23
   },
   "eng.gridplanning": {
-    "offtopic": 17,
-    "length": 1
+    "offtopic": 17
   },
   "pm.stuck": {
     "offtopic": 31
@@ -74,7 +66,7 @@
     "offtopic": 1
   },
   "pm.agile": {
-    "offtopic": 32
+    "offtopic": 31
   },
   "pm.devops": {
     "offtopic": 1
@@ -86,14 +78,5 @@
     "shortstem": 0,
     "echo": 0,
     "nobody": 0
-  },
-  "pm.formats": {
-    "length": 1
-  },
-  "pm.run": {
-    "echo": 1
-  },
-  "pm.close": {
-    "length": 1
   }
 }
diff --git a/tests/questionlint.test.js b/tests/questionlint.test.js
index 3274f38fd..b56e32b94 100644
--- a/tests/questionlint.test.js
+++ b/tests/questionlint.test.js
@@ -212,3 +212,19 @@ test('gap with choices: the accepted words are right, the other choices are wron
   assert.ok(!bank.some((f) => f.rule === 'offtopic'), 'words in a word bank need not come from the lesson');
   assert.deepEqual(rules({ kind: 'gap', q: 'Vul in.', text: '___', accept: ['nooit'], why: 'x' }, { tier: 4 }), [], 'a typed gap has no options');
 });
+
+test('a malformed item gives findings or none, never a crash', () => {
+  const odd = [
+    { kind: 'match', q: 'x', pairs: [null, ['a', 'b'], 5] },
+    { kind: 'gap', q: 'x', text: '___', choices: ['a', 'b', 'c', 'd'], accept: 5 },
+    { kind: 'all', q: null, options: [null, undefined, {}, 3], answers: null },
+    { kind: 'order', q: 'x', items: [null, null, ''] },
+  ];
+  for (const qn of odd) assert.doesNotThrow(() => rules(qn), JSON.stringify(qn));
+});
+
+test('order: the same step twice is found with another end mark or spacing', () => {
+  const qn = (items) => ({ kind: 'order', q: 'Zet in volgorde.', items, why: 'x' });
+  assert.deepEqual(rules(qn(['Meet het verschil', 'Kies de oorzaak', 'Meet  het verschil.'])), ['duplicate']);
+  assert.deepEqual(rules(qn(['Meet het verschil', 'Kies de oorzaak', 'Meet het verschil opnieuw'])), []);
+});
```

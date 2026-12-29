# Review: bank-copies (912439b97..bank-copies)

Reviewed: 40 rewritten practice-test items (nl and en), the four near copies left unrepaired, and the validator rule `sameAnswer` with its tests.

**Verdict: fix first, then merge.** All 40 keys matched a blind solve. The problems are in premises, giveaways, one two-answer gap and the validator. The diff at the bottom fixes them and applies with `git apply` in the worktree.

## Important

### I1. pm.formats b27: the premise is wrong
A shift roster is subject to works council consent in the Netherlands (the pm.intake lesson teaches this), so "you have the mandate" does not hold. The case is now a split into fixed teams.

- nl q old: "Een nieuw ploegenrooster voor veertig mensen ligt drie jaar vast en raakt hun leven thuis. Jij hebt als manager het mandaat. Wat is de beste manier om te besluiten?"
- nl q new: "Een nieuwe indeling van veertig mensen in vaste teams ligt drie jaar vast en bepaalt met wie ze elke dag werken. Jij hebt als manager het mandaat. Wat is de beste manier om te besluiten?"
- en q old: "A new shift roster for forty people is fixed for three years and affects their life at home. As the manager you have the mandate. What is the best way to decide?"
- en q new: "A new split of forty people into fixed teams is set for three years and decides whom they work with every day. As the manager you have the mandate. What is the best way to decide?"
- Options: "ploegapp" to "teamapp"; "In de ploegstart met stippen stemmen en het rooster met de meeste stippen invoeren" to "Bij de dagstart met stippen stemmen en de indeling met de meeste stippen invoeren"; "... over het beste rooster" to "... over de beste indeling"; en the same changes. Exact strings are in the diff.

### I2. pm.analyse b1 (en): more than one defensible word
- old: "... can arrange that charger. The missing charger is the ___ cause." choices root, possible, likely, verified, hidden
- new: "... can arrange a charger themselves. The missing charger is the ___ cause." choices root, immediate, surface, visible, passing; why rewritten to match.
- nl old: "Dieper komt het team niet en die lader kan het regelen." (reads as "the charger can fix it"). New: "Dieper komt het team niet, en een lader ophangen kunnen ze zelf regelen."

### I3. pm.stuck b27: why still speaks of the plant manager
- nl old "en wat de plantmanager nodig heeft", new "en wat dat afdelingshoofd nodig heeft"
- en old "what the plant manager needs", new "what that head of department needs"

### I4. pm.land b23 (writer's doubt): solvable from the job titles alone
The job title gave the match. The pair about the manager and a yearly outside report is replaced by a second team leader pair, so the pace decides.
- nl old: "De manager krijgt eens per jaar een auditrapport van een extern bureau" / "Te zeldzaam om iets vast te houden"
- en old: "The manager receives an audit report from an outside firm once a year" / "Too rare to hold anything in place"
- nl new left: "De teamleider kijkt alleen op de eerste maandag van de maand bij een wissel mee", right: "Te zelden voor de eerste laag"
- en new: "The team leader watches a changeover only on the first Monday of the month" / "Too rare for the first layer"
- why rewritten in both.

### I5. The key stood out or could be found without the lesson
| Item | Problem | Old | New (nl / en) |
|---|---|---|---|
| pm.approach b13 | only option that rejects the premise | "De ICB is de Europese versie van PRINCE2, dus je neemt de thema’s en rollen zo over" / "The ICB is the European version of PRINCE2, so you can take over its themes and roles as they are" | "Dat gaat niet: de ICB is het examen van IPMA, en een examen pas je in een project niet toe" / "You cannot: the ICB is IPMA’s exam, and an exam is not something you apply in a project" |
| pm.approach b26 | key did not say where your tasks go | "Bij hun IT een gastaccount voor het bord aanvragen en nagaan welke data je mag zien" / "Ask their IT for a guest account on the board and check which data you may see" | "Bij hun IT een gastaccount vragen, je rechten nagaan en je taken op hun bord zetten" / "Ask their IT for a guest account, check your rights and put your tasks on their board" |
| pm.close b17 | stem gave the key away | "Je weet niet welke gangen daar al om zijn." / "You do not know which aisles there have already changed." | "De ombouw daar liep al twee weken." / "The change there had been under way for two weeks." |
| pm.close b30 | only key tells people, the rest were documents | "De regel in de planning uitbreiden met een halve pagina toelichting en het projectnummer" / "Extend the rule in the plan with half a page of explanation and the project number" | "In de kennissessie de aangepaste standaardplanning met de collega’s regel voor regel doornemen" / "Go through the updated standard plan line by line with colleagues at a knowledge session" (why updated) |
| pm.scaled b9 | only key echoed "verhuizing/klant" | "Welke van de twee afdelingen is nu het drukst, zodat we de eerste trein daar het beste kunnen starten?" / "Which of the two departments is busiest now, so that we can best start the first train there?" | "Welke van de twee afdelingen krijgt nu de meeste klachten van verhuizende klanten, zodat de eerste trein daar kan starten?" / "Which of the two departments now gets most complaints from customers who move, so that the first train can start there?" (why updated) |
| pm.scaled b35 | wrong step eliminated by "after the sprint" nonsense | "Na de sprint bespreken we in Sprint Planning One welk team welke items krijgt" / "After the sprint we discuss in Sprint Planning One which team gets which items" | "Bij de start kiezen afgevaardigden in Sprint Planning One welk team welke items oppakt" / "At the start delegates choose in Sprint Planning One which team picks up which items" |
| pm.plan b35 (en) | "an ___" ruled out two choices | "From this moment it is an ___." | "From this moment you handle it as a(n) ___." |
| pm.land b1 (nl) | "op de klaslokaal" ruled itself out | klaslokaal | cursusruimte |

### I6. The four near copies, rewritten (full text in the diff)
- pm.intake b17: matched the lesson's meetings to their content. Now four concrete matters at a print shop, matched to stand-up, weekly check, steering group, kick-off.
- pm.analyse b8: listed the lesson's own terms. Now a hospital pharmacy moving to a new ordering system, with concrete jobs; first three are the key as before.
- pm.formats b8: repeated the lesson's recall (one person remote). Now "Een team van vijf overweegt vier opstellingen voor het weekoverleg. Welke gaat tegen de regel voor hybride overleg in?" / "... Which one breaks the rule for hybrid meetings?" Key: four on the room screen, fifth from home.
- speak.voice b13: now a colleague's two recordings, one pushed low and one at her ordinary higher pitch. Key: the higher one, it comes without effort.

### I7. Validator `sameAnswer`
- It crashed on broken shapes (a null pair, `pairs` not a list); this runs before shape checks. Lists that are not lists now count as empty.
- Too strict: an `all` item whose short answers are terms that are also pair sides or order steps ("Sponsor", "Users") was reported as a copy. Short answers now count only against another `all` question.
- Three broken versions of the rule passed the tests (`COPY_ANSWER` 1, `COPY_STEP` 0.95, `COPY_GAP` 1). One test with reworded copies added, plus tests for the two points above.

## Minor (fixed in the diff)
- pm.close b6 (nl): "Nagaan of de nieuwe weken een reeks of uitschieter tegen die lijn vormen" to "Kijken of de nieuwe weken tegen die lijn een reeks of een uitschieter laten zien".
- pm.close b25 (nl): "... aannemen zonder uitleg terug" to "... aannemen, zonder uit te leggen waarom het zo ging"; "Vragen bij welk moment hij dat zag" to "Vragen op welk moment hij dat merkte".
- pm.formats b6: stem now says "Kies alle juiste." / "Tick all that apply." and drops the double "vast".
- pm.formats b14: "hoe het hoort te gaan" to "hoe het echt gaat" (en "really goes"), so the key is not the only option with "echt".
- pm.intake b20: one option repeated the lesson sentence; now "“Wat hoopt u van mij te krijgen, en wat moet ik vooral niet doen?”" / "“What are you hoping to get from me, and what should I above all not do?”".
- pm.land b35: repacking and spare-day lines made unambiguous.
- pm.measure b22: "“Van elke tien hoeven er zes nooit terug of over”" to "“Van elke tien kan ik er zes zo doorsturen, zonder iets na te vragen”" (en "“Six out of every ten I can pass straight on, without chasing anything”").
- pm.measure b31: choice "klanten/customers" arguably fitted; now "gemiddelden/averages".

## Looked at, not changed
- pm.measure b21 (writer's doubt): keep. Only throughput is defensible: takt is demand, and lead time and work in progress cannot be inferred from "levert er veertig per week af".
- pm.close b6 is still close to the lesson's order question (same four steps). Consider a new set of steps later.
- pm.close b17, b27, b30, pm.formats b36, pm.stuck b27, pm.scaled b25, pm.run b26, pm.approach b26 are close applications of lesson scenes. Acceptable.

## Tests after the fixes (in a copy, since removed)
- `npm test`: 2656 tests, 2654 pass, 0 fail, 2 skipped.
- `node src/content/courses/validate.js`: all content checks passed.
- `node scripts/lintquestions.js`: 440 findings, all offtopic, no other rule; the ratchet test passes without a baseline change.
- Mutation check: 18 deliberately broken versions of `sameAnswer`, each one makes `tests/bank.test.js` fail.

## Not checked
- No browser suites, so no layout check of the longer options on a phone.
- The English lesson texts were not read in full; lessons were checked mainly in Dutch.
- The other bank items in these modules.

## Fixes

```diff
diff --git a/src/content/courses/banks/pm.analyse.en.js b/src/content/courses/banks/pm.analyse.en.js
index 89d3048..d024859 100644
--- a/src/content/courses/banks/pm.analyse.en.js
+++ b/src/content/courses/banks/pm.analyse.en.js
@@ -8,10 +8,10 @@ export default {
       source: { lesson: 'pm.analyse.funnel', quote: 'A root cause is the deepest cause you can still act on.' },
       kind: 'gap',
       q: 'Fill in the missing word.',
-      text: 'Orders leave late because the scanner cuts out: its battery is flat, because there is no charger at the packing table. The team can get no deeper and can arrange that charger. The missing charger is the ___ cause.',
+      text: 'Orders leave late because the scanner cuts out: its battery is flat, because there is no charger at the packing table. The team can get no deeper and can arrange a charger themselves. The missing charger is the ___ cause.',
       accept: ['root'],
-      choices: ['root', 'possible', 'likely', 'verified', 'hidden'],
-      why: 'The deepest cause you can still act on is the root cause. A countermeasure is the action against it and belongs to Improve, a symptom is what you see.',
+      choices: ['root', 'immediate', 'surface', 'visible', 'passing'],
+      why: 'The deepest cause you can still act on is the root cause. An immediate or visible cause sits higher up, like the empty battery or the scanner cutting out; the team can still ask why there.',
     },
     {
       "id": "b2",
@@ -144,20 +144,20 @@ export default {
         "quote": "In a fit-gap you lay the new solution next to the requirements and the current process from Measure."
       },
       "kind": "all",
-      "q": "Which things do you analyse in a delivery project? Tick all that apply.",
+      "q": "A hospital pharmacy moves to a new ordering system in three months. Which jobs belong to your Analyse? Tick all that apply.",
       "options": [
-        "Risks with probability times impact and an owner",
-        "The chain of dependencies that sets the date",
-        "A fit-gap of the solution against the requirements",
-        "The move-day schedule to the hour",
-        "The test report after go-live"
+        "Work out what it costs if the link with the wholesaler is late, and who watches it",
+        "Draw what has to be finished before the first order can go through the new system",
+        "Check for each of the pharmacists’ requirements whether the system meets it as delivered",
+        "Write out hour by hour who does what in the system on the switch day",
+        "Test after go-live whether the link with the wholesaler works, and report that"
       ],
       "answers": [
-        "Risks with probability times impact and an owner",
-        "The chain of dependencies that sets the date",
-        "A fit-gap of the solution against the requirements"
+        "Work out what it costs if the link with the wholesaler is late, and who watches it",
+        "Draw what has to be finished before the first order can go through the new system",
+        "Check for each of the pharmacists’ requirements whether the system meets it as delivered"
       ],
-      "why": "Risks, dependencies and fit-gap belong to Analyse. The schedule belongs to Improve and the report after go-live to Control."
+      "why": "A risk with an owner, the chain of dependencies and the fit-gap against the requirements belong to Analyse. The schedule for the switch day belongs to Improve and testing after go-live to Control."
     },
     {
       "id": "b9",
diff --git a/src/content/courses/banks/pm.analyse.nl.js b/src/content/courses/banks/pm.analyse.nl.js
index 0560c13..ce3a66b 100644
--- a/src/content/courses/banks/pm.analyse.nl.js
+++ b/src/content/courses/banks/pm.analyse.nl.js
@@ -8,7 +8,7 @@ export default {
       source: { lesson: 'pm.analyse.funnel', quote: 'Een grondoorzaak is de diepste oorzaak waar je nog iets aan kunt doen.' },
       kind: 'gap',
       q: 'Vul het ontbrekende woord in.',
-      text: 'Orders gaan te laat weg doordat de scanner uitvalt: de accu is leeg, omdat er bij de inpaktafel geen lader hangt. Dieper komt het team niet en die lader kan het regelen. De ontbrekende lader is de ___.',
+      text: 'Orders gaan te laat weg doordat de scanner uitvalt: de accu is leeg, omdat er bij de inpaktafel geen lader hangt. Dieper komt het team niet, en een lader ophangen kunnen ze zelf regelen. De ontbrekende lader is de ___.',
       accept: ['grondoorzaak'],
       choices: ['grondoorzaak', 'tegenmaatregel', 'symptoom', 'hypothese', 'nulmeting'],
       why: 'De diepste oorzaak waar je iets aan kunt doen is de grondoorzaak. Een tegenmaatregel is de actie ertegen en hoort bij Improve, een symptoom is wat je ziet.',
@@ -144,20 +144,20 @@ export default {
         "quote": "Bij fit-gap leg je de nieuwe oplossing naast de eisen en het huidige proces uit Measure."
       },
       "kind": "all",
-      "q": "Welke dingen analyseer je bij een opleverproject, zoals een systeemovergang of verhuizing? Kies alle juiste.",
+      "q": "Een ziekenhuisapotheek stapt over drie maanden over op een nieuw bestelsysteem. Welke klussen horen bij jouw Analyse? Kies alle juiste.",
       "options": [
-        "Risico’s met kans maal gevolg en een eigenaar",
-        "De keten van afhankelijkheden die de datum bepaalt",
-        "Een fit-gap van de oplossing tegen de eisen",
-        "Het draaiboek van de verhuisdag, met een risico per uur",
-        "Het testrapport na go-live"
+        "Nagaan wat het kost als de koppeling met de groothandel te laat klaar is, en wie daarop let",
+        "Uittekenen wat af moet zijn voordat de eerste bestelling door het nieuwe systeem kan",
+        "Per eis van de apothekers kijken of het systeem die aankan zoals het geleverd wordt",
+        "Per uur uitschrijven wie op de overstapdag welke handeling in het systeem doet",
+        "Na de livegang testen of de koppeling met de groothandel werkt, en dat rapporteren"
       ],
       "answers": [
-        "Risico’s met kans maal gevolg en een eigenaar",
-        "De keten van afhankelijkheden die de datum bepaalt",
-        "Een fit-gap van de oplossing tegen de eisen"
+        "Nagaan wat het kost als de koppeling met de groothandel te laat klaar is, en wie daarop let",
+        "Uittekenen wat af moet zijn voordat de eerste bestelling door het nieuwe systeem kan",
+        "Per eis van de apothekers kijken of het systeem die aankan zoals het geleverd wordt"
       ],
-      "why": "Risico’s, afhankelijkheden en fit-gap horen bij Analyse. Het draaiboek hoort bij Improve en het rapport na go-live bij Control."
+      "why": "Een risico met een eigenaar, de keten van afhankelijkheden en de fit-gap tegen de eisen horen bij Analyse. Het draaiboek van de overstapdag hoort bij Improve en het testen na de livegang bij Control."
     },
     {
       "id": "b9",
diff --git a/src/content/courses/banks/pm.approach.en.js b/src/content/courses/banks/pm.approach.en.js
index f2cc31b..d093cb1 100644
--- a/src/content/courses/banks/pm.approach.en.js
+++ b/src/content/courses/banks/pm.approach.en.js
@@ -151,7 +151,7 @@ export default {
       level: 1,
       source: { lesson: 'pm.approach.families', quote: 'The PMBOK Guide of PMI and the ICB of IPMA are not a method but a body of knowledge' },
       q: 'A job advert asks for “experience with the ICB method”. A colleague asks how to apply that method in his project. What do you answer?',
-      options: ['The ICB describes what a project manager must be able to do; it is not a step plan for your project', 'You go through the phases of the ICB in order and ask the sponsor to agree between the phases', 'You get the IPMA certificate first, because after that you may use the ICB in a project', 'The ICB is the European version of PRINCE2, so you can take over its themes and roles as they are'],
+      options: ['The ICB describes what a project manager must be able to do; it is not a step plan for your project', 'You go through the phases of the ICB in order and ask the sponsor to agree between the phases', 'You get the IPMA certificate first, because after that you may use the ICB in a project', 'You cannot: the ICB is IPMA’s exam, and an exam is not something you apply in a project'],
       answer: 'The ICB describes what a project manager must be able to do; it is not a step plan for your project',
       why: 'The ICB of IPMA is, like the PMBOK Guide, a body of knowledge and not a method. Phases, themes and roles belong to a method such as PRINCE2. A certificate proves an exam, not a way of working.',
     },
@@ -303,8 +303,8 @@ export default {
       source: { lesson: 'pm.approach.toolchoice', quote: 'C: the client’s Jira as a guest; data rules and the existing way of working decide, and a board of your own would be a second source' },
       kind: 'best',
       q: 'For a maintenance shutdown at a chemical company the technicians plan their work on their own task board. Your firm has a more extensive tool. You do not have an account at the client yet. What is the best way to handle your tasks?',
-      options: ['Set up your own tool and mail the technicians a weekly export of the tasks on Friday', 'Ask for read access to their board and keep your tasks in your firm’s tool', 'Ask their IT for a guest account on the board and check which data you may see', 'Ask the technicians to work in your firm’s tool for this shutdown, because it can do more'],
-      answer: 'Ask their IT for a guest account on the board and check which data you may see',
+      options: ['Set up your own tool and mail the technicians a weekly export of the tasks on Friday', 'Ask for read access to their board and keep your tasks in your firm’s tool', 'Ask their IT for a guest account, check your rights and put your tasks on their board', 'Ask the technicians to work in your firm’s tool for this shutdown, because it can do more'],
+      answer: 'Ask their IT for a guest account, check your rights and put your tasks on their board',
       close: 'Ask for read access to their board and keep your tasks in your firm’s tool',
       why: 'Work in what the client already uses, and arrange your guest access and rights first. With read access and a list of your own, the facts sit in two places and one soon falls behind.',
     },
diff --git a/src/content/courses/banks/pm.approach.nl.js b/src/content/courses/banks/pm.approach.nl.js
index 87c5bbc..4215ef5 100644
--- a/src/content/courses/banks/pm.approach.nl.js
+++ b/src/content/courses/banks/pm.approach.nl.js
@@ -151,7 +151,7 @@ export default {
       level: 1,
       source: { lesson: 'pm.approach.families', quote: 'De PMBOK Guide van PMI en de ICB van IPMA zijn geen methode maar een kennisraamwerk' },
       q: 'In een vacature staat “ervaring met de ICB-methode”. Een collega vraagt hoe hij die methode in zijn project toepast. Wat antwoord je?',
-      options: ['De ICB beschrijft wat een projectleider moet kunnen; een stappenplan voor je project is het niet', 'Je loopt de fasen van de ICB in volgorde door en vraagt tussen de fasen akkoord aan de sponsor', 'Je haalt eerst het certificaat van IPMA, want daarna mag je de ICB in een project gebruiken', 'De ICB is de Europese versie van PRINCE2, dus je neemt de thema’s en rollen zo over'],
+      options: ['De ICB beschrijft wat een projectleider moet kunnen; een stappenplan voor je project is het niet', 'Je loopt de fasen van de ICB in volgorde door en vraagt tussen de fasen akkoord aan de sponsor', 'Je haalt eerst het certificaat van IPMA, want daarna mag je de ICB in een project gebruiken', 'Dat gaat niet: de ICB is het examen van IPMA, en een examen pas je in een project niet toe'],
       answer: 'De ICB beschrijft wat een projectleider moet kunnen; een stappenplan voor je project is het niet',
       why: 'De ICB van IPMA is, net als de PMBOK Guide, een kennisraamwerk en geen methode. Fasen, thema’s en rollen horen bij een methode zoals PRINCE2. Een certificaat bewijst een examen, geen werkwijze.',
     },
@@ -303,8 +303,8 @@ export default {
       source: { lesson: 'pm.approach.toolchoice', quote: 'C: de Jira van de klant als gast; dataregels en de bestaande werkwijze beslissen, en jouw eigen bord zou een tweede bron maken' },
       kind: 'best',
       q: 'Voor een onderhoudsstop bij een chemiebedrijf plannen de technici hun werk op een eigen takenbord. Jouw bureau heeft een uitgebreidere tool. Je hebt nog geen account bij de klant. Wat is de beste aanpak voor jouw taken?',
-      options: ['Je eigen tool inrichten en de technici wekelijks op vrijdag een export van de taken mailen', 'Om leestoegang tot hun bord vragen en je taken in de tool van je bureau bijhouden', 'Bij hun IT een gastaccount voor het bord aanvragen en nagaan welke data je mag zien', 'De technici vragen voor deze stop in de tool van je bureau te werken, omdat die meer kan'],
-      answer: 'Bij hun IT een gastaccount voor het bord aanvragen en nagaan welke data je mag zien',
+      options: ['Je eigen tool inrichten en de technici wekelijks op vrijdag een export van de taken mailen', 'Om leestoegang tot hun bord vragen en je taken in de tool van je bureau bijhouden', 'Bij hun IT een gastaccount vragen, je rechten nagaan en je taken op hun bord zetten', 'De technici vragen voor deze stop in de tool van je bureau te werken, omdat die meer kan'],
+      answer: 'Bij hun IT een gastaccount vragen, je rechten nagaan en je taken op hun bord zetten',
       close: 'Om leestoegang tot hun bord vragen en je taken in de tool van je bureau bijhouden',
       why: 'Werk in wat de klant al gebruikt, en regel eerst je gasttoegang en rechten. Met leestoegang en een eigen lijst staan de feiten op twee plekken en loopt de ene snel achter.',
     },
diff --git a/src/content/courses/banks/pm.close.en.js b/src/content/courses/banks/pm.close.en.js
index 8f319a8..737b526 100644
--- a/src/content/courses/banks/pm.close.en.js
+++ b/src/content/courses/banks/pm.close.en.js
@@ -176,7 +176,7 @@ export default {
       level: 3,
       source: { lesson: 'pm.close.stop', quote: 'First take stock of all the work: what is finished, what is half done, what never started?' },
       kind: 'best',
-      q: 'The steering group has stopped the new warehouse layout at two sites. The manager mails: “Just turn site two back tomorrow.” You do not know which aisles there have already changed. What is the best first step?',
+      q: 'The steering group has stopped the new warehouse layout at two sites. The manager mails: “Just turn site two back tomorrow.” The change there had been under way for two weeks. What is the best first step?',
       options: ['First go through it aisle by aisle: which have changed, which half and which not at all', 'Agree one layout for both sites with the manager and put it down in writing', 'Turn site two back tomorrow, so the order pickers know where they stand at once', 'Finish the change at site two after all, because the new racking has been paid for'],
       answer: 'First go through it aisle by aisle: which have changed, which half and which not at all',
       close: 'Agree one layout for both sites with the manager and put it down in writing',
@@ -316,9 +316,9 @@ export default {
       level: 4,
       source: { lesson: 'pm.close.lessonbank', quote: 'Tell such a story briefly at the next kick-off.' },
       q: 'At a hospital a medication robot stood still for two weeks because nobody had arranged the fault service. The rule is now in the standard plan. What else helps colleagues most to remember it?',
-      options: ['Attach the hospital’s lessons report as an appendix to new project briefs', 'At a coming kick-off, tell in one minute how that robot stood still for two weeks', 'Extend the rule in the plan with half a page of explanation and the project number', 'Record the details of the fault at length in the knowledge base under the hospital’s name'],
+      options: ['Attach the hospital’s lessons report as an appendix to new project briefs', 'At a coming kick-off, tell in one minute how that robot stood still for two weeks', 'Go through the updated standard plan line by line with colleagues at a knowledge session', 'Record the details of the fault at length in the knowledge base under the hospital’s name'],
       answer: 'At a coming kick-off, tell in one minute how that robot stood still for two weeks',
-      why: 'Stories travel better than rules: a colleague remembers the story sooner than a text. E-mail, a knowledge base and a newsletter are places where lessons are rarely looked up under time pressure.',
+      why: 'Stories travel better than rules: a colleague remembers the story sooner than a text. An appendix or a knowledge base is rarely looked up under time pressure, and reading a plan line by line does not stick.',
     },
     {
       id: 'b31',
diff --git a/src/content/courses/banks/pm.close.nl.js b/src/content/courses/banks/pm.close.nl.js
index 0790bd4..14076f0 100644
--- a/src/content/courses/banks/pm.close.nl.js
+++ b/src/content/courses/banks/pm.close.nl.js
@@ -60,7 +60,7 @@ export default {
       source: { lesson: 'pm.close.runchart', quote: 'Teken de mediaan van de nulmeting (baseline) en trek hem door naar de weken na de verandering.' },
       kind: 'order',
       q: 'In je eindrapport wil je met een run chart laten zien of een nieuwe sorteerband het aantal verkeerd gesorteerde pakketten heeft verlaagd. In welke volgorde werk je?',
-      items: ['Uit de weken vóór de nieuwe band de middelste waarde halen en als lijn tekenen', 'Die lijn horizontaal verlengen langs de weken met de nieuwe band', 'Nagaan of de nieuwe weken een reeks of uitschieter tegen die lijn vormen', 'Onder de grafiek schrijven: “sinds mei liggen alle acht weken eronder”'],
+      items: ['Uit de weken vóór de nieuwe band de middelste waarde halen en als lijn tekenen', 'Die lijn horizontaal verlengen langs de weken met de nieuwe band', 'Kijken of de nieuwe weken tegen die lijn een reeks of een uitschieter laten zien', 'Onder de grafiek schrijven: “sinds mei liggen alle acht weken eronder”'],
       why: 'Eerst de mediaan van de nulmeting, dan doortrekken zodat je de nieuwe punten ertegen ziet, dan de patronen zoeken en pas dan benoemen welke regel je in het rapport laat zien.',
     },
     {
@@ -176,7 +176,7 @@ export default {
       level: 3,
       source: { lesson: 'pm.close.stop', quote: 'Maak eerst de balans op van al het werk: wat is af, wat is half af, waar is nooit aan begonnen?' },
       kind: 'best',
-      q: 'De stuurgroep heeft de nieuwe magazijnindeling op twee vestigingen stopgezet. De manager mailt: “Draai vestiging twee morgen maar terug.” Je weet niet welke gangen daar al om zijn. Wat is de beste eerste stap?',
+      q: 'De stuurgroep heeft de nieuwe magazijnindeling op twee vestigingen stopgezet. De manager mailt: “Draai vestiging twee morgen maar terug.” De ombouw daar liep al twee weken. Wat is de beste eerste stap?',
       options: ['Eerst per gang nalopen welke om zijn, welke half en welke nog niet zijn aangeraakt', 'Met de manager één indeling voor beide vestigingen afspreken en die vastleggen', 'Vestiging twee morgen terugdraaien, zodat de orderpickers meteen weten waar ze aan toe zijn', 'De ombouw van vestiging twee toch afmaken, omdat de nieuwe stellingen al betaald zijn'],
       answer: 'Eerst per gang nalopen welke om zijn, welke half en welke nog niet zijn aangeraakt',
       close: 'Met de manager één indeling voor beide vestigingen afspreken en die vastleggen',
@@ -263,8 +263,8 @@ export default {
       kind: 'match',
       q: 'Koppel elke situatie aan wat je doet.',
       pairs: [
-        ['Een klant zegt dat je in overleggen te snel praat, en je snapt wat hij bedoelt', 'Bedanken en het aannemen zonder uitleg terug'],
-        ['Een collega noemt je presentatie verwarrend, en je hebt geen idee waar', 'Vragen bij welk moment hij dat zag'],
+        ['Een klant zegt dat je in overleggen te snel praat, en je snapt wat hij bedoelt', 'Bedanken en het aannemen, zonder uit te leggen waarom het zo ging'],
+        ['Een collega noemt je presentatie verwarrend, en je hebt geen idee waar', 'Vragen op welk moment hij dat merkte'],
         ['Niemand had iets op te merken, en zelf zie je ook niet wat beter kan', 'Een ervaren collega die erbij was vragen wat je effectiever maakt'],
       ],
       why: 'Verdedigen stopt de feedback, een voorbeeld maakt het concreet en een senior collega die je aan het werk zag kan zeggen wat je effectiever maakt.',
@@ -316,9 +316,9 @@ export default {
       level: 4,
       source: { lesson: 'pm.close.lessonbank', quote: 'Vertel zo’n verhaal kort bij de volgende kick-off.' },
       q: 'Bij een ziekenhuis stond een medicijnrobot twee weken stil omdat niemand de storingsdienst had geregeld. De regel staat nu in de standaardplanning. Wat helpt collega’s daarnaast het best om hem te onthouden?',
-      options: ['Het lessenrapport van het ziekenhuis als bijlage bij nieuwe projectopdrachten voegen', 'Bij een volgende kick-off in een minuut vertellen hoe die robot twee weken stilstond', 'De regel in de planning uitbreiden met een halve pagina toelichting en het projectnummer', 'In de kennisbank onder de naam van het ziekenhuis de details van de storing uitgebreid vastleggen'],
+      options: ['Het lessenrapport van het ziekenhuis als bijlage bij nieuwe projectopdrachten voegen', 'Bij een volgende kick-off in een minuut vertellen hoe die robot twee weken stilstond', 'In de kennissessie de aangepaste standaardplanning met de collega’s regel voor regel doornemen', 'In de kennisbank onder de naam van het ziekenhuis de details van de storing uitgebreid vastleggen'],
       answer: 'Bij een volgende kick-off in een minuut vertellen hoe die robot twee weken stilstond',
-      why: 'Verhalen reizen beter dan regels: een collega onthoudt het verhaal sneller dan een tekst. Mail, kennisbank en nieuwsbrief zijn plekken waar lessen onder tijdsdruk zelden worden opgezocht.',
+      why: 'Verhalen reizen beter dan regels: een collega onthoudt het verhaal sneller dan een tekst. Een bijlage of kennisbank wordt onder tijdsdruk zelden opgezocht, en een planning regel voor regel doornemen blijft niet hangen.',
     },
     {
       id: 'b31',
diff --git a/src/content/courses/banks/pm.formats.en.js b/src/content/courses/banks/pm.formats.en.js
index 097e41e..1896281 100644
--- a/src/content/courses/banks/pm.formats.en.js
+++ b/src/content/courses/banks/pm.formats.en.js
@@ -65,7 +65,7 @@ export default {
       level: 2,
       source: { lesson: 'pm.formats.kickoff', quote: 'At the end five things are fixed. A goal sentence everyone agrees with. The roles. The meeting rhythm.' },
       kind: 'all',
-      q: 'The day after the kick-off of a project on returns you write the report. Which lines record something that has to be fixed at the end of a kick-off?',
+      q: 'The day after the kick-off of a project on returns you write the report. Which lines belong to what a kick-off fixes at its end? Tick all that apply.',
       options: ['“Before the summer a return is processed within three days”, which the group agreed to', '“The costs of the project per month, split over the departments”', '“The causes of the slow returns, with the solution for each cause”', '“Every Tuesday morning we meet for half an hour about progress”', '“We answer questions within a day and decisions go in one list”', '“Fatima asks for last year’s return figures before Friday”'],
       answers: ['“Before the summer a return is processed within three days”, which the group agreed to', '“Every Tuesday morning we meet for half an hour about progress”', '“We answer questions within a day and decisions go in one list”', '“Fatima asks for last year’s return figures before Friday”'],
       why: 'A goal sentence, the meeting rhythm, the working agreements and a first action with an owner and a date are fixed at the end, as are the roles. Monthly costs and causes with solutions are work for later.',
@@ -85,10 +85,10 @@ export default {
       topic: 'meetings',
       level: 3,
       source: { lesson: 'pm.formats.system', quote: 'if one person is remote, everyone joins on their own screen, even when they sit together in a room.' },
-      q: 'Three colleagues sit in one room and one joins from home. What do you do to run this hybrid meeting well?',
-      options: ['The three in the room share a screen and a room microphone', 'The one at home follows by phone and receives the notes', 'The meeting moves to the room; the one at home gets the notes', 'Everyone joins on their own screen, also those in the room'],
-      answer: 'Everyone joins on their own screen, also those in the room',
-      why: 'With one person remote, everyone joins on their own screen. Then nobody is second class, and the room microphone does not make the difference.',
+      q: 'A team of five is considering four set-ups for the weekly meeting. Which one breaks the rule for hybrid meetings?',
+      options: ['The five work from home that day and join on their own laptops', 'Four sit in the room, with their own laptops open, the fifth at home', 'Four watch the room screen together and the fifth joins from home', 'The five sit together at the table in the room and the laptops stay shut'],
+      answer: 'Four watch the room screen together and the fifth joins from home',
+      why: 'If one person is remote, everyone joins on their own screen. Four in front of one room screen makes the fifth second class. With everyone at home or everyone in the room it does not arise.',
     },
     {
       id: 'b9',
@@ -154,7 +154,7 @@ export default {
       level: 2,
       source: { lesson: 'pm.formats.brownpaper', quote: 'First the current situation (as-is), only later the desired situation (to-be).' },
       q: 'In a brown paper session a planner says: “Just put up how the procedure says it goes, in real life we muddle through.” What do you do?',
-      options: ['Ask what really happened the last time and put up those steps, detours and all', 'Put up the step from the procedure and solve the difference later in the desired situation', 'Put both versions one under the other, so the group can choose between them at once', 'Leave the space empty and ask the team leader afterwards how it is supposed to go'],
+      options: ['Ask what really happened the last time and put up those steps, detours and all', 'Put up the step from the procedure and solve the difference later in the desired situation', 'Put both versions one under the other, so the group can choose between them at once', 'Leave the space empty and ask the team leader afterwards how it really goes'],
       answer: 'Ask what really happened the last time and put up those steps, detours and all',
       why: 'First the current situation (as-is), only later the desired situation (to-be). The group draws how it really goes, not how the procedure says it should.',
     },
@@ -300,10 +300,10 @@ export default {
       level: 3,
       source: { lesson: 'pm.formats.decide', quote: 'Hard to reverse and affecting many people: consent from those affected, or an advice process with real input.' },
       kind: 'best',
-      q: 'A new shift roster for forty people is fixed for three years and affects their life at home. As the manager you have the mandate. What is the best way to decide?',
-      options: ['Let those affected raise objections and only fix it when no serious objection remains', 'Choose yourself after a quick question in the team app, since you hold the mandate', 'Vote with dots at the start of the shift and bring in the roster with the most dots', 'Hold off until the forty people agree on which roster is best'],
+      q: 'A new split of forty people into fixed teams is set for three years and decides whom they work with every day. As the manager you have the mandate. What is the best way to decide?',
+      options: ['Let those affected raise objections and only fix it when no serious objection remains', 'Choose yourself after a quick question in the team app, since you hold the mandate', 'Vote with dots at the start of the day and bring in the split with the most dots', 'Hold off until the forty people agree on which split is best'],
       answer: 'Let those affected raise objections and only fix it when no serious objection remains',
-      close: 'Hold off until the forty people agree on which roster is best',
+      close: 'Hold off until the forty people agree on which split is best',
       why: 'It is hard to reverse and affects many people, so it calls for consent from those affected or an advice process with real input. Waiting until everyone prefers the same one is the slowest route and not needed here.',
     },
     {
diff --git a/src/content/courses/banks/pm.formats.nl.js b/src/content/courses/banks/pm.formats.nl.js
index 5e68ca9..7965438 100644
--- a/src/content/courses/banks/pm.formats.nl.js
+++ b/src/content/courses/banks/pm.formats.nl.js
@@ -65,7 +65,7 @@ export default {
       level: 2,
       source: { lesson: 'pm.formats.kickoff', quote: 'Aan het eind liggen er vijf dingen vast. Een doelzin waar iedereen het mee eens is. De rollen. Het overlegritme.' },
       kind: 'all',
-      q: 'De dag na de kick-off van een project over retouren schrijf je het verslag. Welke regels leggen iets vast wat aan het eind van een kick-off vast moet liggen?',
+      q: 'De dag na de kick-off van een project over retouren schrijf je het verslag. Welke regels horen bij wat een kick-off aan het eind vastlegt? Kies alle juiste.',
       options: ['“Voor de zomer is een retour binnen drie dagen verwerkt”, waar de groep ja op zei', '“De kosten van het project, per maand uitgesplitst over de afdelingen”', '“De oorzaken van de trage retouren, met bij elke oorzaak de oplossing”', '“Elke dinsdagochtend overleggen we een half uur over de voortgang”', '“Vragen beantwoorden we binnen een dag en besluiten staan in één lijst”', '“Fatima vraagt vóór vrijdag de retourcijfers van vorig jaar op”'],
       answers: ['“Voor de zomer is een retour binnen drie dagen verwerkt”, waar de groep ja op zei', '“Elke dinsdagochtend overleggen we een half uur over de voortgang”', '“Vragen beantwoorden we binnen een dag en besluiten staan in één lijst”', '“Fatima vraagt vóór vrijdag de retourcijfers van vorig jaar op”'],
       why: 'Een doelzin, het overlegritme, de werkafspraken en een eerste actie met eigenaar en datum liggen aan het eind vast, net als de rollen. Kosten per maand en oorzaken met oplossingen zijn werk voor daarna.',
@@ -85,10 +85,10 @@ export default {
       topic: 'meetings',
       level: 3,
       source: { lesson: 'pm.formats.system', quote: 'als één persoon op afstand zit, gaat iedereen op een eigen scherm in het gesprek, ook als ze samen in een zaal zitten.' },
-      q: 'Drie collega’s zitten in één zaal en één collega sluit aan vanuit huis. Wat doe je om dit hybride overleg goed te voeren?',
-      options: ['De drie in de zaal delen een scherm en een kamermicrofoon', 'De collega thuis volgt per telefoon en krijgt de notities', 'Het overleg verhuist naar de zaal; de collega thuis krijgt achteraf de notulen', 'Iedereen gaat op een eigen scherm in het gesprek, ook wie in de zaal zit'],
-      answer: 'Iedereen gaat op een eigen scherm in het gesprek, ook wie in de zaal zit',
-      why: 'Zit één persoon op afstand, dan gaat iedereen op een eigen scherm in het gesprek. Dan is niemand tweederangs, en de kamermicrofoon maakt geen onderscheid.',
+      q: 'Een team van vijf overweegt vier opstellingen voor het weekoverleg. Welke gaat tegen de regel voor hybride overleg in?',
+      options: ['De vijf werken die dag thuis en bellen op hun eigen laptop in', 'Vier zitten in de zaal met een eigen laptop open, de vijfde thuis', 'Vier kijken samen naar het zaalscherm en de vijfde belt van thuis in', 'De vijf zitten samen aan tafel in de zaal en de laptops blijven dicht'],
+      answer: 'Vier kijken samen naar het zaalscherm en de vijfde belt van thuis in',
+      why: 'Zit één persoon op afstand, dan gaat iedereen op een eigen scherm in het gesprek. Vier voor één zaalscherm maakt de vijfde tweederangs. Zit iedereen thuis of iedereen in de zaal, dan speelt dat niet.',
     },
     {
       id: 'b9',
@@ -154,7 +154,7 @@ export default {
       level: 2,
       source: { lesson: 'pm.formats.brownpaper', quote: 'Eerst de huidige situatie (as-is), later pas de gewenste situatie (to-be).' },
       q: 'In een brown-papersessie zegt een planner: “Plak maar hoe het volgens de procedure moet, in het echt rommelen we maar wat.” Wat doe je?',
-      options: ['Vragen wat er de laatste keer echt gebeurde en die stappen plakken, omwegen en al', 'De stap uit de procedure plakken en het verschil later in de gewenste situatie oplossen', 'Beide versies onder elkaar plakken, zodat de groep meteen kan kiezen welke het wordt', 'De plek leeg laten en na afloop aan de teamleider vragen hoe het hoort te gaan'],
+      options: ['Vragen wat er de laatste keer echt gebeurde en die stappen plakken, omwegen en al', 'De stap uit de procedure plakken en het verschil later in de gewenste situatie oplossen', 'Beide versies onder elkaar plakken, zodat de groep meteen kan kiezen welke het wordt', 'De plek leeg laten en na afloop aan de teamleider vragen hoe het echt gaat'],
       answer: 'Vragen wat er de laatste keer echt gebeurde en die stappen plakken, omwegen en al',
       why: 'Eerst de huidige situatie (as-is), later pas de gewenste situatie (to-be). De groep tekent hoe het echt gaat, niet hoe het volgens de procedure hoort.',
     },
@@ -300,10 +300,10 @@ export default {
       level: 3,
       source: { lesson: 'pm.formats.decide', quote: 'Moeilijk terug te draaien en raakt veel mensen: consent van wie het raakt, of een adviesbesluit met echte inbreng.' },
       kind: 'best',
-      q: 'Een nieuw ploegenrooster voor veertig mensen ligt drie jaar vast en raakt hun leven thuis. Jij hebt als manager het mandaat. Wat is de beste manier om te besluiten?',
-      options: ['De betrokkenen hun bezwaren laten geven en pas vaststellen als er geen zwaar bezwaar meer ligt', 'Zelf kiezen na een korte vraag in de ploegapp, omdat jij het mandaat ervoor hebt', 'In de ploegstart met stippen stemmen en het rooster met de meeste stippen invoeren', 'Wachten met vaststellen tot de veertig mensen het eens zijn over het beste rooster'],
+      q: 'Een nieuwe indeling van veertig mensen in vaste teams ligt drie jaar vast en bepaalt met wie ze elke dag werken. Jij hebt als manager het mandaat. Wat is de beste manier om te besluiten?',
+      options: ['De betrokkenen hun bezwaren laten geven en pas vaststellen als er geen zwaar bezwaar meer ligt', 'Zelf kiezen na een korte vraag in de teamapp, omdat jij het mandaat ervoor hebt', 'Bij de dagstart met stippen stemmen en de indeling met de meeste stippen invoeren', 'Wachten met vaststellen tot de veertig mensen het eens zijn over de beste indeling'],
       answer: 'De betrokkenen hun bezwaren laten geven en pas vaststellen als er geen zwaar bezwaar meer ligt',
-      close: 'Wachten met vaststellen tot de veertig mensen het eens zijn over het beste rooster',
+      close: 'Wachten met vaststellen tot de veertig mensen het eens zijn over de beste indeling',
       why: 'Het is moeilijk terug te draaien en raakt veel mensen, dus vraagt het consent van wie het raakt of een adviesbesluit met echte inbreng. Wachten tot iedereen hetzelfde het beste vindt is het traagst en hier niet nodig.',
     },
     {
diff --git a/src/content/courses/banks/pm.intake.en.js b/src/content/courses/banks/pm.intake.en.js
index 3e037fb..bc28ab6 100644
--- a/src/content/courses/banks/pm.intake.en.js
+++ b/src/content/courses/banks/pm.intake.en.js
@@ -199,14 +199,14 @@ export default {
       level: 2,
       source: { lesson: 'pm.intake.start', quote: 'A weekly 30-minute check with the process owner' },
       kind: 'match',
-      q: 'Match each meeting to what happens in it.',
+      q: 'A project at a print shop has three fixed meetings and still has to start with a kick-off. Match each matter to the place where you bring it.',
       pairs: [
-        ['Weekly check of 30 minutes', 'With the process owner: progress, what is stuck, which decisions'],
-        ['Stand-up of fifteen minutes', 'With the team, standing: what is done and what is stuck'],
-        ['Monthly steering group', 'The sponsor checks progress and takes decisions'],
-        ['Kick-off of an hour', 'The project officially starts: goal, scope, roles and first steps'],
+        ['A team member is waiting for a file today and is looking for a colleague who can help', 'Stand-up of fifteen minutes'],
+        ['The manager who runs the printing process has to choose this week which press joins first', 'Weekly check of 30 minutes'],
+        ['The sponsor has to decide whether there is money for a second cutting table', 'Monthly steering group'],
+        ['Three departments hear the goal, the scope and their role for the first time', 'Kick-off of an hour'],
       ],
-      why: 'Fixed day, fixed time, fixed agenda per meeting. That way you see problems in week three, not month four.',
+      why: 'What is stuck today belongs in the stand-up with the team. What the process owner has to know or choose belongs in the weekly check, and what the sponsor has to decide in the steering group. The kick-off is the start.',
     },
     {
       id: 'b18',
@@ -238,8 +238,8 @@ export default {
       source: { lesson: 'pm.intake.contracting', quote: 'Discuss the awkward things up front too: what do we do if an agreement isn’t kept' },
       kind: 'all',
       q: 'In week one you hold the contracting talk with the sponsor of a project in a hospital pharmacy. According to Block, which sentences belong in this talk? Tick all that apply.',
-      options: ['“If I get stuck in the department, may I call you the same day?”', '“Every Friday you will get half a page from me, also when things go badly.”', '“What do you expect from me, and how do you want me to work with you?”', '“After this assignment I can help with purchasing too, shall we plan that now?”', '“I need two pharmacy assistants, for three hours a week each.”', '“Your people are busy, so I will arrange everything and show it at handover.”'],
-      answers: ['“If I get stuck in the department, may I call you the same day?”', '“Every Friday you will get half a page from me, also when things go badly.”', '“What do you expect from me, and how do you want me to work with you?”', '“I need two pharmacy assistants, for three hours a week each.”'],
+      options: ['“If I get stuck in the department, may I call you the same day?”', '“Every Friday you will get half a page from me, also when things go badly.”', '“What are you hoping to get from me, and what should I above all not do?”', '“After this assignment I can help with purchasing too, shall we plan that now?”', '“I need two pharmacy assistants, for three hours a week each.”', '“Your people are busy, so I will arrange everything and show it at handover.”'],
+      answers: ['“If I get stuck in the department, may I call you the same day?”', '“Every Friday you will get half a page from me, also when things go badly.”', '“What are you hoping to get from me, and what should I above all not do?”', '“I need two pharmacy assistants, for three hours a week each.”'],
       why: 'You say what you need and what you offer, ask what the sponsor wants from you, and agree up front what happens when you get stuck. A next assignment does not belong here, and doing everything yourself takes the change away from their people.',
     },
     {
diff --git a/src/content/courses/banks/pm.intake.nl.js b/src/content/courses/banks/pm.intake.nl.js
index 3221879..890b1b0 100644
--- a/src/content/courses/banks/pm.intake.nl.js
+++ b/src/content/courses/banks/pm.intake.nl.js
@@ -199,14 +199,14 @@ export default {
       level: 2,
       source: { lesson: 'pm.intake.start', quote: 'Een wekelijkse check van 30 minuten met de proceseigenaar' },
       kind: 'match',
-      q: 'Koppel elk overleg aan wat er gebeurt.',
+      q: 'Een project bij een drukkerij heeft drie vaste overleggen en moet nog van start met een kick-off. Koppel elke zaak aan de plek waar je haar brengt.',
       pairs: [
-        ['Wekelijkse check van 30 minuten', 'Met de proceseigenaar: voortgang, wat zit vast, welke besluiten'],
-        ['Stand-up van een kwartier', 'Met het team, staand: wat is af en wat zit vast'],
-        ['Maandelijkse stuurgroep', 'De sponsor checkt de voortgang en neemt besluiten'],
-        ['Kick-off van een uur', 'Het project start officieel: doel, scope, rollen en eerste stappen'],
+        ['Een teamlid wacht vandaag op een bestand en zoekt een collega die kan helpen', 'Stand-up van een kwartier'],
+        ['De chef die het drukproces runt, moet deze week kiezen welke pers eerst meedoet', 'Wekelijkse check van 30 minuten'],
+        ['De sponsor moet besluiten of er geld komt voor een tweede snijtafel', 'Maandelijkse stuurgroep'],
+        ['Drie afdelingen horen voor het eerst het doel, de scope en hun rol', 'Kick-off van een uur'],
       ],
-      why: 'Vaste dag, vaste tijd, vaste agenda per overleg. Zo zie je problemen in week drie, niet in maand vier.',
+      why: 'Wat vandaag vastzit, hoort in de stand-up met het team. Wat de proceseigenaar moet weten of kiezen, hoort in de wekelijkse check, en wat de sponsor moet besluiten in de stuurgroep. De kick-off is de start.',
     },
     {
       id: 'b18',
@@ -238,8 +238,8 @@ export default {
       source: { lesson: 'pm.intake.contracting', quote: 'Bespreek ook de lastige dingen vooraf: wat doen we als een afspraak niet nagekomen wordt' },
       kind: 'all',
       q: 'Je voert in week één het contractgesprek met de sponsor van een project in een ziekenhuisapotheek. Welke zinnen horen volgens Block in dit gesprek? Vink alle juiste aan.',
-      options: ['“Als ik op de afdeling vastloop, mag ik u dan dezelfde dag bellen?”', '“Elke vrijdag krijgt u van mij een halve pagina, ook als het tegenzit.”', '“Wat verwacht u van mij, en hoe wilt u dat ik met u samenwerk?”', '“Na deze opdracht help ik ook graag bij de inkoop, zullen we die alvast plannen?”', '“Ik heb twee apothekersassistenten nodig, elk drie uur per week.”', '“Uw mensen hebben het druk, dus ik regel alles en laat het bij de oplevering zien.”'],
-      answers: ['“Als ik op de afdeling vastloop, mag ik u dan dezelfde dag bellen?”', '“Elke vrijdag krijgt u van mij een halve pagina, ook als het tegenzit.”', '“Wat verwacht u van mij, en hoe wilt u dat ik met u samenwerk?”', '“Ik heb twee apothekersassistenten nodig, elk drie uur per week.”'],
+      options: ['“Als ik op de afdeling vastloop, mag ik u dan dezelfde dag bellen?”', '“Elke vrijdag krijgt u van mij een halve pagina, ook als het tegenzit.”', '“Wat hoopt u van mij te krijgen, en wat moet ik vooral niet doen?”', '“Na deze opdracht help ik ook graag bij de inkoop, zullen we die alvast plannen?”', '“Ik heb twee apothekersassistenten nodig, elk drie uur per week.”', '“Uw mensen hebben het druk, dus ik regel alles en laat het bij de oplevering zien.”'],
+      answers: ['“Als ik op de afdeling vastloop, mag ik u dan dezelfde dag bellen?”', '“Elke vrijdag krijgt u van mij een halve pagina, ook als het tegenzit.”', '“Wat hoopt u van mij te krijgen, en wat moet ik vooral niet doen?”', '“Ik heb twee apothekersassistenten nodig, elk drie uur per week.”'],
       why: 'Je zegt wat je nodig hebt en wat je biedt, vraagt wat de sponsor van jou wil en bespreekt vooraf wat je doet als het vastloopt. Een volgende opdracht hoort hier niet, en alles zelf doen haalt de verandering bij zijn mensen weg.',
     },
     {
diff --git a/src/content/courses/banks/pm.land.en.js b/src/content/courses/banks/pm.land.en.js
index 28502c0..b98225a 100644
--- a/src/content/courses/banks/pm.land.en.js
+++ b/src/content/courses/banks/pm.land.en.js
@@ -262,10 +262,10 @@ export default {
       q: 'A biscuit factory wants to hold on to a new cleaning changeover with a layered process audit. Match each proposal to the verdict on it.',
       pairs: [
         ['The team leader checks at a changeover every working day that the steps are followed', 'Fits the first layer'],
-        ['The manager receives an audit report from an outside firm once a year', 'Too rare to hold anything in place'],
+        ['The team leader watches a changeover only on the first Monday of the month', 'Too rare for the first layer'],
         ['The plant manager comes every month to see that the checks still happen', 'Fits the highest layer'],
       ],
-      why: 'In a layered process audit every layer checks briefly and regularly at its own pace: most often at the bottom, least often at the top. A yearly report is not a regular check.',
+      why: 'In a layered process audit every layer checks briefly and regularly at its own pace: team leaders daily, managers weekly, the plant manager monthly. Once a month is therefore right for the plant manager and too rare for the team leader.',
     },
     {
       id: 'b24',
@@ -395,9 +395,9 @@ export default {
       kind: 'match',
       q: 'Match each example to the kind of saving a controller would call it.',
       pairs: [
-        ['No more temporary workers have to be hired for repacking', 'Hard saving'],
+        ['Temporary workers were paid every week for repacking; they no longer come', 'Hard saving'],
         ['The planned extension of the cooling plant can be dropped', 'Cost avoidance'],
-        ['With less searching the order team has a day a week left, with no other work for it', 'Freed capacity'],
+        ['With less searching the order team has a day a week left, with no other work for it yet', 'Freed capacity'],
         ['A saving that starts in October, expressed as twelve full months', 'Run rate'],
       ],
       why: 'Hard savings are money no longer spent and visible in the profit and loss account. Cost avoidance is money you do not have to spend. Freed capacity only becomes money when you use it. The run rate is the full-year amount from the day a saving starts.',
diff --git a/src/content/courses/banks/pm.land.nl.js b/src/content/courses/banks/pm.land.nl.js
index f22aca6..22d80a2 100644
--- a/src/content/courses/banks/pm.land.nl.js
+++ b/src/content/courses/banks/pm.land.nl.js
@@ -10,8 +10,8 @@ export default {
       q: 'Vul het ontbrekende woord in.',
       text: 'Een magazijnmedewerker heeft de uitleg over de nieuwe scanner gehoord, maar er nog nooit een vastgehouden. Wat nog ontbreekt, is oefenen op de ___ terwijl iemand meekijkt.',
       accept: ['werkplek', 'werkvloer'],
-      choices: ['werkplek', 'klaslokaal', 'e-learning', 'schriftelijke toets', 'groepssessie'],
-      why: 'Een vaardigheid vraagt oefening op het echte werk, met feedback. Een klaslokaal is goed voor het waarom en het grote plaatje, in 30 tot 60 minuten.',
+      choices: ['werkplek', 'cursusruimte', 'e-learning', 'schriftelijke toets', 'groepssessie'],
+      why: 'Een vaardigheid vraagt oefening op het echte werk, met feedback. Een cursusruimte is goed voor het waarom en het grote plaatje, in 30 tot 60 minuten.',
     },
     {
       id: 'b2',
@@ -262,10 +262,10 @@ export default {
       q: 'Een koekjesfabriek wil met een gelaagde procesaudit een nieuwe schoonmaakwissel vasthouden. Koppel elk voorstel aan het oordeel erover.',
       pairs: [
         ['De teamleider kijkt op elke werkdag bij een wissel of de stappen worden gevolgd', 'Past bij de eerste laag'],
-        ['De manager krijgt eens per jaar een auditrapport van een extern bureau', 'Te zeldzaam om iets vast te houden'],
+        ['De teamleider kijkt alleen op de eerste maandag van de maand bij een wissel mee', 'Te zelden voor de eerste laag'],
         ['De plantmanager komt elke maand zelf zien of de checks nog gebeuren', 'Past bij de hoogste laag'],
       ],
-      why: 'In een gelaagde procesaudit checkt elke laag kort en regelmatig in een eigen tempo: onderaan het vaakst, bovenaan het minst vaak. Een jaarlijks rapport is geen regelmatige check.',
+      why: 'In een gelaagde procesaudit checkt elke laag kort en regelmatig in een eigen tempo: teamleiders dagelijks, managers wekelijks, de plantmanager maandelijks. Eens per maand is dus goed voor de plantmanager en te zelden voor de teamleider.',
     },
     {
       id: 'b24',
@@ -395,9 +395,9 @@ export default {
       kind: 'match',
       q: 'Koppel elk voorbeeld aan de soort besparing waar een controller het onder zou rekenen.',
       pairs: [
-        ['Voor het overpakken hoeven geen uitzendkrachten meer te worden ingehuurd', 'Harde besparing'],
+        ['Voor het overpakken werden elke week uitzendkrachten betaald; die komen nu niet meer', 'Harde besparing'],
         ['De geplande uitbreiding van de koelinstallatie kan van tafel', 'Vermeden kosten'],
-        ['Het orderteam houdt door minder zoekwerk elke week een dag over, zonder ander werk ervoor', 'Vrijgespeelde capaciteit'],
+        ['Het orderteam houdt door minder zoekwerk elke week een dag over, en daar is nog geen ander werk voor', 'Vrijgespeelde capaciteit'],
         ['Een besparing die in oktober start, omgerekend naar twaalf volle maanden', 'Run rate'],
       ],
       why: 'Een harde besparing is geld dat niet meer wordt uitgegeven en zichtbaar is in de winst-en-verliesrekening. Vermeden kosten zijn geld dat je niet hoeft uit te geven. Vrijgespeelde capaciteit wordt pas geld als je haar gebruikt. De run rate is het volle jaarbedrag vanaf de dag dat een besparing ingaat.',
diff --git a/src/content/courses/banks/pm.measure.en.js b/src/content/courses/banks/pm.measure.en.js
index 20186e1..016a2fc 100644
--- a/src/content/courses/banks/pm.measure.en.js
+++ b/src/content/courses/banks/pm.measure.en.js
@@ -540,7 +540,7 @@ export default {
         ['“Applied on 2 May, answer sent on 30 May”', 'Lead time'],
         ['“On a file like that I am really working for three quarters of an hour”', 'Process time'],
         ['“This morning 64 of them are started but not finished”', 'Work in progress'],
-        ['“Six out of every ten never come back or get redone”', 'First pass yield'],
+        ['“Six out of every ten I can pass straight on, without chasing anything”', 'First pass yield'],
       ],
       why: 'Lead time runs from entering to leaving, waiting included; process time is only the real work. Work in progress counts the pile, and first pass yield counts how much is done right the first time.',
     },
@@ -708,7 +708,7 @@ export default {
       q: 'Fill in the missing word.',
       text: 'A manager wants to have the waiting times in the system cleaned for a week first. You suggest taking ten ___ out of it and asking the case handlers how it really went.',
       accept: ['records', 'items'],
-      choices: ['records', 'suppliers', 'planners', 'systems', 'customers'],
+      choices: ['records', 'suppliers', 'planners', 'systems', 'averages'],
       why: 'You take ten records from the data and trace them to the people or documents. That tells you more than a week of cleaning data.',
     },
     {
diff --git a/src/content/courses/banks/pm.measure.nl.js b/src/content/courses/banks/pm.measure.nl.js
index 831fbc2..d0b2654 100644
--- a/src/content/courses/banks/pm.measure.nl.js
+++ b/src/content/courses/banks/pm.measure.nl.js
@@ -540,7 +540,7 @@ export default {
         ['“Aangevraagd op 2 mei, antwoord verstuurd op 30 mei”', 'Doorlooptijd'],
         ['“Met zo’n dossier zit ik drie kwartier echt te werken”', 'Bewerkingstijd'],
         ['“Er liggen er vanochtend 64 begonnen maar niet af”', 'Onderhanden werk'],
-        ['“Van elke tien hoeven er zes nooit terug of over”', 'First pass yield'],
+        ['“Van elke tien kan ik er zes zo doorsturen, zonder iets na te vragen”', 'First pass yield'],
       ],
       why: 'Doorlooptijd is van binnenkomst tot vertrek, wachten inbegrepen; bewerkingstijd alleen het echte werk. Onderhanden werk telt de stapel en first pass yield telt hoeveel de eerste keer goed gaat.',
     },
@@ -708,7 +708,7 @@ export default {
       q: 'Vul het ontbrekende woord in.',
       text: 'Een leidinggevende wil de wachttijden uit het systeem eerst een week laten opschonen. Jij stelt voor er tien ___ uit te pakken en bij de behandelaars na te vragen hoe het ging.',
       accept: ['records', 'items'],
-      choices: ['records', 'leveranciers', 'planners', 'systemen', 'klanten'],
+      choices: ['records', 'leveranciers', 'planners', 'systemen', 'gemiddelden'],
       why: 'Je neemt tien records uit de data en volgt ze terug naar de mensen of de documenten. Dat vertelt je meer dan een week data opschonen.',
     },
     {
diff --git a/src/content/courses/banks/pm.plan.en.js b/src/content/courses/banks/pm.plan.en.js
index e6a8189..6a885ab 100644
--- a/src/content/courses/banks/pm.plan.en.js
+++ b/src/content/courses/banks/pm.plan.en.js
@@ -403,7 +403,7 @@ export default {
       source: { lesson: 'pm.plan.risk', quote: 'Risks that came true become issues: problems that are happening now and need handling' },
       kind: 'gap',
       q: 'Fill in the missing word.',
-      text: '“Late delivery” was already on your risk list. Now the supplier calls: the packing machine will arrive six weeks late. From this moment it is an ___.',
+      text: '“Late delivery” was already on your risk list. Now the supplier calls: the packing machine will arrive six weeks late. From this moment you handle it as a(n) ___.',
       accept: ['issue', 'problem'],
       choices: ['issue', 'milestone', 'assumption', 'tolerance'],
       why: 'Risks that come true become issues: problems that are happening now and need handling, not just watching.',
diff --git a/src/content/courses/banks/pm.scaled.en.js b/src/content/courses/banks/pm.scaled.en.js
index 20f43cb..9b82ed1 100644
--- a/src/content/courses/banks/pm.scaled.en.js
+++ b/src/content/courses/banks/pm.scaled.en.js
@@ -95,10 +95,10 @@ export default {
       source: { lesson: 'pm.scaled.configs', quote: 'The best question: which teams must deliver together to give a user something working?' },
       kind: 'best',
       q: 'A water company wants two trains: one for the screens and one for the systems behind them. A customer who moves house touches both. What is the best first question to the management team?',
-      options: ['Is money now handed out per project, so that a portfolio layer is needed above the two trains first?', 'Which of the two departments is busiest now, so that we can best start the first train there?', 'Which technical knowledge do people already share, so that specialists can stay together?', 'Whom do you need together to make such a house move work for the customer from start to finish?'],
+      options: ['Is money now handed out per project, so that a portfolio layer is needed above the two trains first?', 'Which of the two departments now gets most complaints from customers who move, so that the first train can start there?', 'Which technical knowledge do people already share, so that specialists can stay together?', 'Whom do you need together to make such a house move work for the customer from start to finish?'],
       answer: 'Whom do you need together to make such a house move work for the customer from start to finish?',
       close: 'Is money now handed out per project, so that a portfolio layer is needed above the two trains first?',
-      why: 'First you decide who together delivers something that works for the user; those people belong in one train. The question about money is good and wins once the trains are already cut that way. Workload and shared knowledge lead back to a split along the org chart.',
+      why: 'First you decide who together delivers something that works for the user; those people belong in one train. The question about money is good and wins once the trains are already cut that way. Complaints per department and shared knowledge lead back to a split along the org chart.',
     },
     {
       id: 'b10',
@@ -371,7 +371,7 @@ export default {
       source: { lesson: 'pm.scaled.less', quote: 'Nexus keeps the teams more separate and adds events.' },
       kind: 'all',
       q: 'You are checking the sprint agenda a colleague has made for three teams in Nexus. Which lines can stay? Select all that apply.',
-      options: ['Before the sprint the teams work out in Cross-Team Refinement who has to wait for whom', 'After the sprint we discuss in Sprint Planning One which team gets which items', 'At the start we align the work of the three teams in Nexus Sprint Planning', 'Bottlenecks between teams come up once a sprint in the Overall Retrospective', 'In the Nexus Daily Scrum delegates check whether everything still works together', 'Stakeholders see the whole in one joint Nexus Sprint Review'],
+      options: ['Before the sprint the teams work out in Cross-Team Refinement who has to wait for whom', 'At the start delegates choose in Sprint Planning One which team picks up which items', 'At the start we align the work of the three teams in Nexus Sprint Planning', 'Bottlenecks between teams come up once a sprint in the Overall Retrospective', 'In the Nexus Daily Scrum delegates check whether everything still works together', 'Stakeholders see the whole in one joint Nexus Sprint Review'],
       answers: ['Before the sprint the teams work out in Cross-Team Refinement who has to wait for whom', 'At the start we align the work of the three teams in Nexus Sprint Planning', 'In the Nexus Daily Scrum delegates check whether everything still works together', 'Stakeholders see the whole in one joint Nexus Sprint Review'],
       why: 'Nexus has Cross-Team Refinement, Nexus Sprint Planning, the Nexus Daily Scrum and one Nexus Sprint Review. Sprint Planning One and the Overall Retrospective are LeSS’s own events.',
     },
diff --git a/src/content/courses/banks/pm.scaled.nl.js b/src/content/courses/banks/pm.scaled.nl.js
index 3b0257d..5c31fff 100644
--- a/src/content/courses/banks/pm.scaled.nl.js
+++ b/src/content/courses/banks/pm.scaled.nl.js
@@ -95,10 +95,10 @@ export default {
       source: { lesson: 'pm.scaled.configs', quote: 'De beste vraag: welke teams moeten samen opleveren om een gebruiker iets werkends te geven?' },
       kind: 'best',
       q: 'Een waterbedrijf wil twee treinen: een voor de schermen en een voor de systemen erachter. Een klant die verhuist, raakt beide. Wat is de beste eerste vraag aan het managementteam?',
-      options: ['Loopt het geld nu per project, zodat er eerst een portfoliolaag boven de twee treinen moet komen?', 'Welke van de twee afdelingen is nu het drukst, zodat we de eerste trein daar het beste kunnen starten?', 'Welke technische kennis delen de mensen al, zodat specialisten bij elkaar kunnen blijven zitten?', 'Wie heb je samen nodig om zo’n verhuizing voor de klant van begin tot eind te laten werken?'],
+      options: ['Loopt het geld nu per project, zodat er eerst een portfoliolaag boven de twee treinen moet komen?', 'Welke van de twee afdelingen krijgt nu de meeste klachten van verhuizende klanten, zodat de eerste trein daar kan starten?', 'Welke technische kennis delen de mensen al, zodat specialisten bij elkaar kunnen blijven zitten?', 'Wie heb je samen nodig om zo’n verhuizing voor de klant van begin tot eind te laten werken?'],
       answer: 'Wie heb je samen nodig om zo’n verhuizing voor de klant van begin tot eind te laten werken?',
       close: 'Loopt het geld nu per project, zodat er eerst een portfoliolaag boven de twee treinen moet komen?',
-      why: 'Eerst bepaal je wie samen iets werkends voor de gebruiker oplevert; die mensen horen in één trein. De vraag naar het geld is goed en wint zodra de treinen al zo zijn ingedeeld. Drukte en gedeelde kennis leiden weer naar een indeling langs het organigram.',
+      why: 'Eerst bepaal je wie samen iets werkends voor de gebruiker oplevert; die mensen horen in één trein. De vraag naar het geld is goed en wint zodra de treinen al zo zijn ingedeeld. Klachten per afdeling en gedeelde kennis leiden weer naar een indeling langs het organigram.',
     },
     {
       id: 'b10',
@@ -371,7 +371,7 @@ export default {
       source: { lesson: 'pm.scaled.less', quote: 'Nexus houdt de teams meer los van elkaar en voegt events toe.' },
       kind: 'all',
       q: 'Je controleert de sprintagenda die een collega voor drie teams in Nexus heeft gemaakt. Welke regels kunnen blijven staan? Vink alle juiste aan.',
-      options: ['Vóór de sprint zoeken de teams in Cross-Team Refinement uit wie op wie moet wachten', 'Na de sprint bespreken we in Sprint Planning One welk team welke items krijgt', 'Bij de start stemmen we het werk van de drie teams af in Nexus Sprint Planning', 'De knelpunten tussen teams komen per sprint aan bod in de Overall Retrospective', 'In de Nexus Daily Scrum kijken afgevaardigden of alles samen nog werkt', 'Belanghebbenden zien het geheel in één gezamenlijke Nexus Sprint Review'],
+      options: ['Vóór de sprint zoeken de teams in Cross-Team Refinement uit wie op wie moet wachten', 'Bij de start kiezen afgevaardigden in Sprint Planning One welk team welke items oppakt', 'Bij de start stemmen we het werk van de drie teams af in Nexus Sprint Planning', 'De knelpunten tussen teams komen per sprint aan bod in de Overall Retrospective', 'In de Nexus Daily Scrum kijken afgevaardigden of alles samen nog werkt', 'Belanghebbenden zien het geheel in één gezamenlijke Nexus Sprint Review'],
       answers: ['Vóór de sprint zoeken de teams in Cross-Team Refinement uit wie op wie moet wachten', 'Bij de start stemmen we het werk van de drie teams af in Nexus Sprint Planning', 'In de Nexus Daily Scrum kijken afgevaardigden of alles samen nog werkt', 'Belanghebbenden zien het geheel in één gezamenlijke Nexus Sprint Review'],
       why: 'Nexus kent Cross-Team Refinement, Nexus Sprint Planning, de Nexus Daily Scrum en één Nexus Sprint Review. Sprint Planning One en de Overall Retrospective zijn de eigen events van LeSS.',
     },
diff --git a/src/content/courses/banks/pm.stuck.en.js b/src/content/courses/banks/pm.stuck.en.js
index e2e4354..a8410b5 100644
--- a/src/content/courses/banks/pm.stuck.en.js
+++ b/src/content/courses/banks/pm.stuck.en.js
@@ -291,7 +291,7 @@ export default {
       options: ['Report the unscheduled test days as a fact at the next steering group, with the consequence', 'Work out together who decides on that trade-off and what that person needs to say yes', 'Mail the head of department yourself with the minutes and ask them to correct the team leader', 'Agree one and a half test days with the team leader and this time record them with a date'],
       answer: 'Work out together who decides on that trade-off and what that person needs to say yes',
       close: 'Report the unscheduled test days as a fact at the next steering group, with the consequence',
-      why: 'Their boss thinks differently, so the real decision sits above the table: find out who else must be behind it and what the plant manager needs before you push. Going back to the steering group comes when that conversation has not worked. Going over their head or settling for less leaves the actual decision uncarried.',
+      why: 'Their head of department thinks differently, so the real decision sits higher up: find out who else must be behind it and what that head of department needs before you push. Going back to the steering group comes when that conversation has not worked. Going over their head or settling for less leaves the actual decision uncarried.',
     },
     {
       id: 'b28',
diff --git a/src/content/courses/banks/pm.stuck.nl.js b/src/content/courses/banks/pm.stuck.nl.js
index 039740a..7b8a715 100644
--- a/src/content/courses/banks/pm.stuck.nl.js
+++ b/src/content/courses/banks/pm.stuck.nl.js
@@ -291,7 +291,7 @@ export default {
       options: ['De niet ingeplande testdagen als feit in de eerstvolgende stuurgroep melden, met het gevolg', 'Samen nagaan wie over die afweging gaat en wat die persoon nodig heeft om ja te zeggen', 'Het afdelingshoofd zelf mailen met de notulen erbij en vragen de teamleider te corrigeren', 'Met de teamleider anderhalve testdag afspreken en die nu wel met datum vastleggen'],
       answer: 'Samen nagaan wie over die afweging gaat en wat die persoon nodig heeft om ja te zeggen',
       close: 'De niet ingeplande testdagen als feit in de eerstvolgende stuurgroep melden, met het gevolg',
-      why: 'Zijn baas denkt er anders over, dus de echte beslissing ligt boven tafel: zoek uit wie er nog meer achter moet staan en wat de plantmanager nodig heeft voor je doorduwt. Terug naar de stuurgroep komt pas als dat gesprek niet werkt. Over zijn hoofd heen gaan of genoegen nemen met minder laat het eigenlijke besluit ongedragen.',
+      why: 'Zijn afdelingshoofd denkt er anders over, dus de echte beslissing ligt hoger: zoek uit wie er nog meer achter moet staan en wat dat afdelingshoofd nodig heeft voor je doorduwt. Terug naar de stuurgroep komt pas als dat gesprek niet werkt. Over zijn hoofd heen gaan of genoegen nemen met minder laat het eigenlijke besluit ongedragen.',
     },
     {
       id: 'b28',
diff --git a/src/content/courses/banks/speak.voice.en.js b/src/content/courses/banks/speak.voice.en.js
index 1b14341..533bdd4 100644
--- a/src/content/courses/banks/speak.voice.en.js
+++ b/src/content/courses/banks/speak.voice.en.js
@@ -146,10 +146,10 @@ export default {
       level: 1,
       source: {"lesson":"speak.voice.pitch","quote":"A low voice is not better than a high one."},
       kind: "mc",
-      q: "A colleague is told their voice is rather low, and wants to speak higher in meetings to sound more convincing. What does the lesson say about this?",
-      options: ["A higher voice carries better, so it is worth training towards your highest comfortable note","The right note is the one in the middle of the range your siren shows","A low voice sounds calmer, so lower is the note to aim for","No note is the right one; start from the pitch where your voice works without effort"],
-      answer: "No note is the right one; start from the pitch where your voice works without effort",
-      why: "There is no right note. Your comfortable pitch is where your voice works without effort, and a low voice is not better or worse than a high one. It is your own starting point. What helps to be convincing is a voice that moves on what matters, not a different average note.",
+      q: "A colleague records one sentence twice: once low, where you can hear her pushing, and once at her ordinary, higher pitch. She asks which to keep. What do you say?",
+      options: ["The low one, because a low voice sounds calmer and so more convincing","The low one, if she practises it daily until the pushing goes away","The higher one, because a high voice carries better in a large meeting room","The higher one, because it comes without effort; low is not better in itself"],
+      answer: "The higher one, because it comes without effort; low is not better in itself",
+      why: "Your comfortable pitch is where your voice works without effort. A low voice is not better than a high one, so pushing to sound lower gains nothing. What convinces more is a voice that moves on what matters.",
     },
     {
       id: "b14",
diff --git a/src/content/courses/banks/speak.voice.nl.js b/src/content/courses/banks/speak.voice.nl.js
index 36d90d5..6971623 100644
--- a/src/content/courses/banks/speak.voice.nl.js
+++ b/src/content/courses/banks/speak.voice.nl.js
@@ -146,10 +146,10 @@ export default {
       level: 1,
       source: {"lesson":"speak.voice.pitch","quote":"Een lage stem is niet beter dan een hoge."},
       kind: "mc",
-      q: "Een collega hoort dat de stem nogal laag is en wil in vergaderingen hoger gaan praten om overtuigender te klinken. Wat zegt de les hierover?",
-      options: ["Een hogere stem draagt beter, dus het loont om te trainen naar je hoogste comfortabele toon","De goede toon is die in het midden van het bereik dat je sirene laat zien","Een lage stem klinkt rustiger, dus lager is de toon om naar te streven","Geen toon is de goede; begin bij de toonhoogte waar je stem zonder inspanning werkt"],
-      answer: "Geen toon is de goede; begin bij de toonhoogte waar je stem zonder inspanning werkt",
-      why: "Er is geen goede toon. Je comfortabele toonhoogte is waar je stem zonder inspanning werkt, en een lage stem is niet beter of slechter dan een hoge. Het is je eigen uitgangspunt. Wat helpt om overtuigend te zijn, is een stem die beweegt op wat telt, niet een andere gemiddelde toon.",
+      q: "Een collega neemt een zin twee keer op: een keer laag, waarbij ze hoorbaar moet drukken, en een keer op haar gewone, hogere toon. Ze vraagt welke ze moet aanhouden. Wat zeg je?",
+      options: ["De lage, want een lage stem klinkt rustiger en daardoor overtuigender","De lage, als ze die dagelijks oefent tot het drukken vanzelf verdwijnt","De hogere, want een hoge stem draagt verder door een grote vergaderzaal","De hogere, omdat die zonder moeite komt; laag is op zich niet beter"],
+      answer: "De hogere, omdat die zonder moeite komt; laag is op zich niet beter",
+      why: "Je comfortabele toonhoogte is waar je stem zonder inspanning werkt. Een lage stem is niet beter dan een hoge, dus drukken om lager te klinken levert niets op. Overtuigen doe je meer met een stem die beweegt op wat telt.",
     },
     {
       id: "b14",
diff --git a/src/content/courses/validatebank.js b/src/content/courses/validatebank.js
index f7814b7..edb17a8 100644
--- a/src/content/courses/validatebank.js
+++ b/src/content/courses/validatebank.js
@@ -126,15 +126,18 @@ const partners = (a, b, min) => {
   }
   return used.size;
 };
-const joined = (q) => (q.pairs || []).map(([l, r]) => `${l} ${r}`);
+// Bank items reach this before anyone has checked their shape, so a list that is not a list counts as empty.
+const list = (x) => (Array.isArray(x) ? x : []);
+const pairsOf = (q) => list(q.pairs).filter(Array.isArray);
+const joined = (q) => pairsOf(q).map(([l, r]) => `${l} ${r}`);
 const filled = (q) => String(q.text || '').replace('___', (q.accept || [])[0] || '');
 const isChoiceKind = (q) => kindOf(q) === 'mc' || kindOf(q) === 'best';
 // The right answers of a lesson question, one entry each; a pair may be matched whole or on either half.
 const rightEntries = (q) => {
   switch (kindOf(q)) {
-    case 'all': return q.answers || [];
-    case 'order': return q.items || [];
-    case 'match': return (q.pairs || []).map(([l, r]) => [`${l} ${r}`, l, r]);
+    case 'all': return list(q.answers);
+    case 'order': return list(q.items);
+    case 'match': return pairsOf(q).map(([l, r]) => [`${l} ${r}`, l, r]);
     case 'mc': case 'best': return [q.answer];
     case 'gap': return [filled(q)];
     default: return [];
@@ -147,12 +150,14 @@ export function sameAnswer(it, q) {
   const long = (x, n) => wordSet(x).size >= n;
   if (isChoiceKind(it) && kindOf(q) !== 'gap' && long(it.answer, COPY_WORDS) && partners([it.answer], rightEntries(q), COPY_ANSWER)) return 'the right answer';
   if (kind === 'all' && ['all', 'order', 'match'].includes(kindOf(q))) {
-    const n = partners(it.answers || [], rightEntries(q), COPY_ANSWER);
-    if (n >= 2 && n * 2 >= (it.answers || []).length) return 'the right answers';
+    // A short answer that is also a side of a pair or a step is a shared term; in another set question it is the set again.
+    const own = list(it.answers).filter((a) => kindOf(q) === 'all' || long(a, COPY_OPTION_WORDS));
+    const n = partners(own, rightEntries(q), COPY_ANSWER);
+    if (n >= 2 && n * 2 >= list(it.answers).length) return 'the right answers';
   }
   if (kind === 'order' && kindOf(q) === 'order') {
-    const n = partners(it.items || [], q.items || [], COPY_STEP);
-    if (n >= 3 && n >= (it.items || []).length * COPY_ANSWER) return 'the steps';
+    const n = partners(list(it.items), list(q.items), COPY_STEP);
+    if (n >= 3 && n >= list(it.items).length * COPY_ANSWER) return 'the steps';
   }
   if (kind === 'match' && kindOf(q) === 'match' && partners(joined(it), joined(q), COPY_STEP) >= 2) return 'two or more pairs';
   if (kind === 'gap') {
@@ -163,7 +168,7 @@ export function sameAnswer(it, q) {
     const hit = entries.some((e) => { const E = wordSet(e); return E.size >= COPY_WORDS && [...word].every((w) => E.has(w) || wordSet(q.q).has(w)) && shared(E, sentence) >= E.size * COPY_GAP; });
     if (hit) return 'the sentence and its word';
   }
-  const options = (x) => (x.options || []).filter((o) => long(o, COPY_OPTION_WORDS));
+  const options = (x) => list(x.options).filter((o) => long(o, COPY_OPTION_WORDS));
   if (partners(options(it), options(q), COPY_STEP) >= 3) return 'the options';
   return null;
 }
diff --git a/tests/bank.test.js b/tests/bank.test.js
index 8c51c36..21e3b9f 100644
--- a/tests/bank.test.js
+++ b/tests/bank.test.js
@@ -739,3 +739,25 @@ test('a variant with its numbers changed is not checked on its answer', () => {
   const errs = run(withItem2(bankEn, { ...mc('Booked 85 percent. Say it how?', 'It has 85 percent booked and 15 percent free'), variant: V, number: undefined }), bankNl, blueprint, rls).errors;
   assert.deepEqual(errs.filter((e) => /copy:/.test(e)), []);
 });
+
+test('a term that is also a pair side or a step is not a copied set', () => {
+  const terms = all('Who counts here?', ['Sponsor', 'Users'], ['Supplier']);
+  assert.equal(answerHit(terms, match('Match.', [['Pays', 'Sponsor'], ['Works with it', 'Users']])), null);
+  assert.equal(answerHit(terms, all('Who counts there?', ['Sponsor', 'Users'])), 'the right answers');
+});
+
+test('the copy check does not crash on an item with a broken shape', () => {
+  assert.equal(answerHit({ kind: 'match', q: 'New.', pairs: [null] }, match('Old.', [['a', 'b']])), null);
+  assert.equal(answerHit(mc('New?', KEY), { kind: 'match', q: 'Old.', pairs: 'no' }), null);
+  assert.equal(answerHit({ kind: 'order', q: 'New.', items: 5 }, { kind: 'order', q: 'Old.', items: ['a'] }), null);
+  assert.equal(answerHit({ q: 'New?', options: 'no', answer: 'no' }, mc('Old?', KEY)), null);
+});
+test('a copy with a word or two changed is still a copy: answer, step and gap sentence', () => {
+  assert.equal(answerHit(mc('New?', KEY.replace('can photograph', 'can really photograph')), mc('Old?', KEY)), 'the right answer');
+  const order = (items) => ({ kind: 'order', q: 'Order.', items });
+  const old = ['Say what you saw today', 'Name the effect it had', 'Ask them for their view', 'Agree on the next step'];
+  const reworded = ['Say what you saw there', 'Name the effect it caused', 'Ask them for their side', 'Agree on the next move'];
+  assert.equal(answerHit(order(reworded), order(old)), 'the steps');
+  const gap = { kind: 'gap', q: 'Fill in.', text: 'The deepest cause that you can still act on is the ___.', accept: ['root cause'] };
+  assert.equal(answerHit(gap, mc('Which fits a root cause best?', 'The deepest cause that you can still act upon')), 'the sentence and its word');
+});
```

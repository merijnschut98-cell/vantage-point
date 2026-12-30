# Review: pm-terms (glossary terms and term hints, 19 live modules)

Tip reviewed: 8aa007c20, against merge base c60d8100b.

## Verdict

Merge after the replacements below. The structure is safe and no changed definition makes two options fit. The faults are in the hints (too many still state the answer) and in a few definitions.

## Checks

| Check | Tip | Tip + diff |
|---|---|---|
| `node src/content/courses/validate.js` | passed | passed |
| `scripts/lintquestions.js` total | 460 | 460 |
| Content, lesson, micro, hint, film, picture and SHELL tests (654) | not run | 653 pass, 1 skipped, 0 fail |
| `containsAnswer` on all 632 own hints in pm | | 0 |
| `git apply --check` on the tip | | applies |

## 1. Structure and stored progress: no fault

- Script compare of every changed module: no id, part, topic, question, kind, order or option count added or removed. The only non-hint question changes are three stems, one distractor in analyse.outside, one distractor in land.savings, one match pair in land.savings, and one option plus its `answers` entry in consult.independence. All keep their position.
- Progress is keyed by lesson id, part id and `lessonId#rN` / `#cN` (course.js, storage.js). No term name, option text or question text is a key.
- One small effect: "Snap ik niet" marks are keyed by a hash of the teach block (`unclear.js`). Marks on a rewritten block no longer show as tapped. Nothing is lost that matters.
- The new definitions of Throughput, Director and Default (en) contain the term itself, so `lessonQuiz` can no longer build a term question from them. All three lessons have parts and use `partQuiz`, so no learner sees a difference.

## 2. Definitions

No two options fit in any "which term fits" case. Findings:

- Important, truth/parity: `outside.director` en dropped "or judging"; nl still says it. The lesson's point is that the leader does not judge the technical content.
- Important, truth: `run.decisions` Default, "being in default means being legally late" is too narrow. It is failing to do what you owe.
- Important, teaching: `devops.incident` and `intake.ask` Problem now open with "Something that goes wrong". That is what an incident (devops) and a symptom (intake) are, which these lessons separate. The diff puts the lesson meaning first and the everyday meaning last.
- Minor, parity: `approach.board` Eigenaar lost "one" in nl; en keeps it.
- Minor, Dutch: `run.issues` Eigenaar, "ergens voor instaat, zoals een issue dat opgelost moet worden" reads badly.
- ITIL Change, Shift, System, Position, Options, Commitment: true and distinct.
- "The minutes": fine in en. The nl course will now show "Notulen (The minutes)", because `withEnglish` takes the English term name. No replacement; it needs code to change.

## 3. Rewritten sentences

Claims unchanged and bank quotes match. Minor: "makes links between ERP and MES"; "a next project that you would carry out yourself" (Dutch-English; "further" would trip the lint, so "later"); "promise a smaller amount next PI".

## 4. Hints

Serious: the hint states the answer, paraphrases it, or uses a word only the key has (25, nl and en): agile epic, forecast, Kanban ("strategy"); analyse Juran; approach control; close 4Ls, double-loop; consult data minimisation; intake sponsor; itproject Must, go-live; lead persuade, coalition, candor, listen; measure baseline; negotiate BATNA, value proposition, balcony, rate integrity; portfolio programme, dependency, SRO, capacity; stuck recovery.

Important: the same fault, softer (11): close report; consult value fee, adaptive move, mess; devops rework; formats workshop, interview round; negotiate ZOPA, assertiveness; plan critical chain; portfolio saturation.

Important: misleading or beside the question (4):
- devops artefact: "after the first step"; the lesson stores the artefact at step 3.
- formats brown paper: "what will otherwise not be followed up" points at actions; the answer is walk through and photograph.
- land model line: the hint answers "why one line", the question asks "when is it ready".
- portfolio Three Lines: "which part looks on independently" points at the third line; the answer is the second.

Minor, Dutch (2): land hansei "Wie kijk je dan als eerste aan?"; land SDCA "Welke kant van de twee cycli".

Note: an own hint also replaces the struck-out option of multiple choice. That is as designed, but it makes a vague hint cost more than before.

## 5. Places left alone (formats, measure, analyse, close, outside, consult, land, negotiate)

Sampled 90 random term openings, then up to four places for each of about 70 common-word terms, then a script for term hints whose definition overlaps the key.

- Important: consult en "a mistake in your accounts" and "sign annual accounts" open Account (a client organisation).
- Important: consult.walkaway pre question, the Terugtreden definition gives the key in nl. The diff adds an own hint.
- Nothing else wrong found.

## Replacements

```diff
diff --git a/src/content/courses/pm/agile.en.js b/src/content/courses/pm/agile.en.js
index 3e255901d..7cc6fed57 100644
--- a/src/content/courses/pm/agile.en.js
+++ b/src/content/courses/pm/agile.en.js
@@ -1992,7 +1992,7 @@ export default {
         },
         {
           q: 'What is an epic?',
-          hint: 'Compare it with a tale too long to tell in one sitting.',
+          hint: 'The word comes from a long heroic tale. Think about the size of the work, not its status or priority.',
           options: [
             'A story that is done and has been shown in the review',
             'A story too big for one sprint, cut up later',
@@ -2658,7 +2658,7 @@ export default {
         },
         {
           q: 'A steering committee asks for a probabilistic forecast of the delivery date. Which answer is that?',
-          hint: 'Probabilistic comes from probability. Which answer shows how certain it is?',
+          hint: 'Think of a weather forecast: what does it tell you about tomorrow besides whether it will rain?',
           options: [
             'A date with a chance attached, such as 85% by 1 March',
             'A date the team will certainly hit, because it is based on data',
@@ -2900,7 +2900,7 @@ export default {
         },
         {
           q: 'How does the Kanban Guide define Kanban?',
-          hint: 'The guide calls it a strategy, not just a board. What is the strategy for?',
+          hint: 'Kanban prescribes no fixed roles or sprints. What does it try to make go better?',
           options: [
             'As a method with fixed roles, two-week sprints and a planning meeting',
             'As a software package for managing tasks and tickets on screen',
diff --git a/src/content/courses/pm/agile.nl.js b/src/content/courses/pm/agile.nl.js
index 205d643d7..e02e43bdf 100644
--- a/src/content/courses/pm/agile.nl.js
+++ b/src/content/courses/pm/agile.nl.js
@@ -1992,7 +1992,7 @@ export default {
         },
         {
           q: 'Wat is een epic?',
-          hint: 'Vergelijk met een verhaal dat te lang is om in één keer te vertellen.',
+          hint: 'Het woord komt van een lang heldenverhaal. Denk aan de omvang van het werk, niet aan de status of de prioriteit.',
           options: [
             'Een story die af is en in de review is getoond',
             'Een story te groot voor één sprint, die je later knipt',
@@ -2658,7 +2658,7 @@ export default {
         },
         {
           q: 'Een stuurgroep vraagt om een probabilistische voorspelling van de opleverdatum. Welk antwoord is dat?',
-          hint: 'Probabilistisch komt van kans. Welk antwoord laat zien hoe zeker het is?',
+          hint: 'Denk aan een weerbericht: wat vertelt het over morgen, behalve of het gaat regenen?',
           options: [
             'Een datum met een kans erbij, zoals 85% vóór 1 maart',
             'Een datum die het team zeker haalt, omdat hij op data rust',
@@ -2900,7 +2900,7 @@ export default {
         },
         {
           q: 'Hoe definieert de Kanban Guide Kanban?',
-          hint: 'De gids noemt het een strategie, niet alleen een bord. Waarvoor is die strategie?',
+          hint: 'Kanban schrijft geen vaste rollen of sprints voor. Wat wil het dan beter laten gaan?',
           options: [
             'Als methode met vaste rollen, sprints van twee weken en een planningsoverleg',
             'Als softwarepakket om taken en tickets op een scherm te beheren',
diff --git a/src/content/courses/pm/analyse.en.js b/src/content/courses/pm/analyse.en.js
index 14392410d..87fd16355 100644
--- a/src/content/courses/pm/analyse.en.js
+++ b/src/content/courses/pm/analyse.en.js
@@ -1047,7 +1047,7 @@ export default {
         },
         {
           "q": "What did Juran mean by “the vital few” in a pareto chart?",
-          "hint": "Juran set this against the “useful many”. Which group is then small but heavy?",
+          "hint": "Picture a pareto chart: what stands out about the bars at the far left?",
           "options": [
             "The first few categories that together cause most of the loss",
             "The categories that are cheapest to fix",
diff --git a/src/content/courses/pm/analyse.nl.js b/src/content/courses/pm/analyse.nl.js
index 5a60fca40..84a1bb201 100644
--- a/src/content/courses/pm/analyse.nl.js
+++ b/src/content/courses/pm/analyse.nl.js
@@ -1047,7 +1047,7 @@ export default {
         },
         {
           "q": "Wat bedoelde Juran met “de vitale weinigen” in een paretodiagram?",
-          "hint": "Juran zette dit tegenover de “nuttige velen”. Welke groep is dan klein maar zwaar?",
+          "hint": "Kijk in gedachten naar een paretodiagram: wat valt op aan de staven helemaal links?",
           "options": [
             "De weinige eerste categorieën die samen het grootste deel van het verlies veroorzaken",
             "De categorieën die het goedkoopst op te lossen zijn, ongeacht hun aandeel in het verlies",
diff --git a/src/content/courses/pm/approach.en.js b/src/content/courses/pm/approach.en.js
index 75c1d1d02..27ca2e4b0 100644
--- a/src/content/courses/pm/approach.en.js
+++ b/src/content/courses/pm/approach.en.js
@@ -1222,7 +1222,7 @@ export default {
         },
         {
           q: 'A team has brought the quote time from 6 to 3.4 days and wants to close. The team leader says: “It works, control is unnecessary.” What is your answer?',
-          hint: 'Think of what happens when the team’s attention is gone and nobody looks at the number any more.',
+          hint: 'Think of an improvement that had vanished six months later. What was missing there?',
           options: [
             'Without an owner and a fixed measurement the figure slides back once attention fades',
             'The three-week test is too short; control is extra time to really prove the solution',
diff --git a/src/content/courses/pm/approach.nl.js b/src/content/courses/pm/approach.nl.js
index 3de3a4083..da1c4c636 100644
--- a/src/content/courses/pm/approach.nl.js
+++ b/src/content/courses/pm/approach.nl.js
@@ -1226,7 +1226,7 @@ export default {
         },
         {
           q: 'Een team heeft de offertetijd van 6 naar 3,4 dagen gebracht en wil sluiten. De teamleider zegt: “Het werkt, borgen is overbodig.” Wat is je antwoord?',
-          hint: 'Denk aan wat er gebeurt als de aandacht van het team weg is en niemand meer naar het cijfer kijkt.',
+          hint: 'Denk aan een verbetering die je een half jaar later nergens meer terugzag. Wat ontbrak daar?',
           options: [
             'Zonder eigenaar, vaste meting en afspraken zakt het getal terug zodra de aandacht weg is',
             'De test van drie weken is te kort; borgen is extra tijd om de oplossing echt te bewijzen',
@@ -2200,7 +2200,7 @@ export default {
         },
         {
           term: 'Eigenaar',
-          def: 'Degene die ergens verantwoordelijk voor is, zoals dat een kaart af komt.',
+          def: 'De ene persoon of partij die ergens verantwoordelijk voor is, zoals dat een kaart af komt.',
         },
         {
           term: 'Klaar-criterium',
diff --git a/src/content/courses/pm/close.en.js b/src/content/courses/pm/close.en.js
index 7948cbdc2..ab52854f7 100644
--- a/src/content/courses/pm/close.en.js
+++ b/src/content/courses/pm/close.en.js
@@ -2722,7 +2722,7 @@ export default {
         },
         {
           "q": "For a short project you choose the 4Ls as the format for collecting data. Which four questions do you ask the group?",
-          "hint": "The four Ls stand for four verbs about enjoying, learning, missing and wishing.",
+          "hint": "Two of the Ls are “liked” and “learned”. What could the other two be?",
           "options": [
             "What went well, what went wrong, what do we change and who does it",
             "What do you want to keep, stop, start and speed up",
@@ -2935,7 +2935,7 @@ export default {
       "recall": [
         {
           "q": "A firm starts with a full value stream map at every client. Which reaction from a consultant is double-loop learning?",
-          "hint": "Look for the reaction that not only improves the doing but also questions the habit itself.",
+          "hint": "Ask of each reaction: is the same work done better afterwards, or could different work come out of it?",
           "options": [
             "Questioning whether a full value stream map is really needed for a small client with one line",
             "Making the value stream map faster by requesting the client’s data beforehand",
@@ -3181,7 +3181,7 @@ export default {
       "recall": [
         {
           "q": "You write the final report of a project. What must be on the one page?",
-          "hint": "A reader has one minute. What did you want, what came out, and what is still to be done?",
+          "hint": "A reader has one minute and must then be able to act. What do they need for that, and what can wait?",
           "options": [
             "The project history week by week, so the reader can follow the whole route and check it",
             "Goal, result in numbers, what has changed, open items with owners and the next step",
diff --git a/src/content/courses/pm/close.nl.js b/src/content/courses/pm/close.nl.js
index 283cee6ac..a8e6fc188 100644
--- a/src/content/courses/pm/close.nl.js
+++ b/src/content/courses/pm/close.nl.js
@@ -2722,7 +2722,7 @@ export default {
         },
         {
           "q": "Je kiest voor een kort project de 4L als format om gegevens te verzamelen. Welke vier vragen stel je de groep?",
-          "hint": "De vier L’en staan voor vier Engelse werkwoorden over goed, leren, missen en verlangen.",
+          "hint": "Denk aan de Engelse woorden. Twee van de L’en zijn “liked” en “learned”; wat zouden de andere twee kunnen zijn?",
           "options": [
             "Wat ging goed, wat ging fout, wat veranderen we en wie doet dat",
             "Wat wil je houden, wat wil je stoppen, wat wil je beginnen en wat versnellen",
@@ -2935,7 +2935,7 @@ export default {
       "recall": [
         {
           "q": "Een bureau begint bij elke klant met een volledige waardestroomkaart. Welke reactie van een consultant is dubbele-lusleren?",
-          "hint": "Kijk welke reactie niet alleen de uitvoering verbetert, maar ook de vaste gewoonte zelf bevraagt.",
+          "hint": "Vraag bij elke reactie: gaat hetzelfde werk hierna beter, of kan er ook ander werk uit komen?",
           "options": [
             "Bevragen of een volledige waardestroomkaart bij een kleine klant met één lijn echt nodig is",
             "De waardestroomkaart sneller maken door vooraf de data van de klant op te vragen",
@@ -3181,7 +3181,7 @@ export default {
       "recall": [
         {
           "q": "Je schrijft het eindrapport van een project. Wat moet er op het A4 staan?",
-          "hint": "Een lezer heeft één minuut. Wat wilde je, wat kwam eruit, en wat moet hij nog doen?",
+          "hint": "Een lezer heeft één minuut en moet daarna iets kunnen doen. Wat heeft hij daarvoor nodig, en wat kan wachten?",
           "options": [
             "De projectgeschiedenis week voor week, zodat de lezer de hele route kan volgen en nalopen",
             "Doel, resultaat in cijfers, wat veranderd is, open punten met eigenaren en de volgende stap",
diff --git a/src/content/courses/pm/consult.en.js b/src/content/courses/pm/consult.en.js
index 673b15bf0..a70556619 100644
--- a/src/content/courses/pm/consult.en.js
+++ b/src/content/courses/pm/consult.en.js
@@ -495,7 +495,7 @@ export default {
         },
         {
           q: 'In the value conversation, what do you agree with the client before you name a fee?',
-          hint: 'You can only name a fee once you know what the client measures it against. What must be fixed?',
+          hint: 'The fee does not hang on days here. What must you agree on first, then?',
           options: ['Your day rate, the number of days and travel costs', 'The objectives, how they are measured, and their worth', 'What the client paid consultants in the past', 'How the fee is invoiced and when it is paid'],
           answer: 'The objectives, how they are measured, and their worth',
           why: 'The fee is anchored in an agreed value; without that, it is just a high price.',
@@ -1379,14 +1379,14 @@ export default {
         },
         {
           q: 'A change is too messy to plan fully in advance. What is an adaptive move in that situation?',
-          hint: 'If you cannot see the end, how big do you make the first move?',
+          hint: 'If you cannot see the end, how do you find out what works?',
           options: ['A full change plan adapted to the client’s budget', 'A sudden change of consultant halfway through the work', 'Adapting your slides to the client’s own house style', 'A small joint step whose effect you watch together'],
           answer: 'A small joint step whose effect you watch together',
           why: 'In a mess you can’t plan everything, so each step also teaches you what the next should be.',
         },
         {
           q: 'Your client calls his problem “complicated”. What makes it a mess rather than a puzzle?',
-          hint: 'A puzzle has one solution you can find. What differs when the problem keeps moving?',
+          hint: 'Think of the difference between a jigsaw and rush-hour traffic.',
           options: ['It has one clear root cause that an expert can find and fix', 'It keeps changing, with many causes and no single fix', 'It involves more than three departments at the same time', 'It costs more than the client’s yearly budget'],
           answer: 'It keeps changing, with many causes and no single fix',
           why: 'A puzzle has an answer; a mess has only better and worse next steps.',
@@ -1520,7 +1520,7 @@ export default {
           id: 'conflict',
           title: 'Recognising conflicts of interest',
           teach: [
-            'A conflict of interest is a situation in which your own gain can bend your advice. It also comes in quieter forms. Working for two competing manufacturers on the same subject. Being hired to “confirm” a decision already made. Advising on a next project that you would carry out yourself.\n\nThe test: would you be fine with the client putting your reasoning and your invoice side by side? If not, disclose it or step back.',
+            'A conflict of interest is a situation in which your own gain can bend your advice. It also comes in quieter forms. Working for two competing manufacturers on the same subject. Being hired to “confirm” a decision already made. Advising on a later project that you would carry out yourself.\n\nThe test: would you be fine with the client putting your reasoning and your invoice side by side? If not, disclose it or step back.',
             'Professional bodies put this on paper. The Ooa, the Dutch professional association of organisation consultants, has a code of conduct on independence and confidentiality, and large clients put their own rules in the contract.\n\nWhere consultants differ: one will not work for a client’s competitor for a year; another does, with separate teams and clear walls. A sharp question: “Would I advise the same if it earned me nothing?”',
           ],
           why: [
@@ -1596,12 +1596,12 @@ export default {
             'Charging a fixed fee for your advice',
             'Being hired to confirm a decision already made',
             'Advising a client in a sector you know a lot about',
-            'Advising on a next project that you would carry out yourself',
+            'Advising on a later project that you would carry out yourself',
           ],
           answers: [
             'Working for two competing manufacturers on the same subject',
             'Being hired to confirm a decision already made',
-            'Advising on a next project that you would carry out yourself',
+            'Advising on a later project that you would carry out yourself',
           ],
           why: 'Working for two competitors on the same subject, being hired to confirm a decision and advising on a project you carry out yourself all bend your advice. A fixed fee or a client in their own sector do not.',
         },
@@ -1742,7 +1742,7 @@ export default {
         },
         {
           q: 'What does data minimisation mean in practice?',
-          hint: 'Start from your question, not from everything that is in the system.',
+          hint: 'The word says minimal. Minimal measured against what?',
           options: ['Ask only for the data your question needs', 'Replace names with codes so nobody recognises the people', 'Ask for all available data, so nothing is missing later', 'Keep the data as long as possible, for later projects'],
           answer: 'Ask only for the data your question needs',
           why: 'Less personal data means less risk and fewer rules to meet.',
@@ -1880,7 +1880,7 @@ export default {
           ],
           simpler: [
             'A teacher who accepts a present from a pupil just before the grade is no longer unbiased, even if they say they are. So they decline or waits until after the assessment. A consultant does the same with tickets or a dinner.',
-            'A quiet mistake in your accounts gets bigger if you hide it and smaller if you report it at once. Interests work the same: name them early and the client decides along. Whoever waits lets the client find out afterwards that there was something.',
+            'A quiet mistake in your bookkeeping gets bigger if you hide it and smaller if you report it at once. Interests work the same: name them early and the client decides along. Whoever waits lets the client find out afterwards that there was something.',
           ],
           ask: ['r1', 'r3'],
         },
@@ -1986,6 +1986,7 @@ export default {
           options: ['When you are asked to stand behind something untrue', 'When the sponsor disagrees with a finding', 'When a more interesting assignment comes along', 'When the project falls one week behind plan'],
           answer: 'When you are asked to stand behind something untrue',
           why: 'Disagreement is normal; being asked to put your name to something false is the line.',
+          hint: 'Think of the moment your name goes under the result.',
         },
       ],
       parts: [
@@ -1999,7 +2000,7 @@ export default {
             'Your name and your judgement are what a client buys. If you have to vouch for something that is not true, you damage that for all clients, and leaving costs less than staying.',
           ],
           simpler: [
-            'An accountant who must sign annual accounts that are not right refuses. Their signature is their worth. A consultant puts their name under a report. If they have to defend something the data contradicts, they would rather step out of the assignment.',
+            'An accountant who must sign financial statements that are not right refuses. Their signature is their worth. A consultant puts their name under a report. If they have to defend something the data contradicts, they would rather step out of the assignment.',
           ],
           ask: ['r4'],
         },
diff --git a/src/content/courses/pm/consult.nl.js b/src/content/courses/pm/consult.nl.js
index 12031211f..4a1c8e10c 100644
--- a/src/content/courses/pm/consult.nl.js
+++ b/src/content/courses/pm/consult.nl.js
@@ -490,7 +490,7 @@ export default {
         },
         {
           q: 'Wat spreek je in het waardegesprek met de klant af voordat je een fee noemt?',
-          hint: 'Een fee kun je pas noemen als je weet waar de klant het aan afmeet. Wat moet dus vastliggen?',
+          hint: 'De fee hangt hier niet aan dagen. Waar moet je het dan eerst over eens worden?',
           options: ['Je dagtarief, het aantal dagen en de reiskosten', 'De doelen, hoe ze gemeten worden, en wat ze waard zijn', 'Wat de klant in het verleden aan adviseurs betaalde', 'Hoe de fee wordt gefactureerd en wanneer die betaald wordt'],
           answer: 'De doelen, hoe ze gemeten worden, en wat ze waard zijn',
           why: 'De fee is verankerd in een afgesproken waarde; zonder dat is het gewoon een hoge prijs.',
@@ -1403,7 +1403,7 @@ export default {
         },
         {
           q: 'Een verandering is te rommelig om vooraf helemaal uit te plannen. Wat is in die situatie een adaptieve stap?',
-          hint: 'Als je het eind niet kunt overzien, hoe groot maak je dan de eerste zet?',
+          hint: 'Als je het eind niet kunt overzien, hoe kom je er dan achter wat werkt?',
           options: [
             'Een volledig veranderplan, aangepast aan het budget van de klant',
             'Een plotselinge wissel van adviseur halverwege',
@@ -1415,7 +1415,7 @@ export default {
         },
         {
           q: 'Je klant noemt zijn probleem “ingewikkeld”. Welk kenmerk maakt het een warboel in plaats van een puzzel?',
-          hint: 'Een puzzel heeft één oplossing die je kunt vinden. Wat is er anders als het probleem blijft bewegen?',
+          hint: 'Denk aan het verschil tussen een legpuzzel en de drukte in de spits.',
           options: ['Het heeft één duidelijke oorzaak die experts kunnen vinden', 'Steeds anders, veel oorzaken, geen pasklare oplossing', 'Er zijn meer dan drie afdelingen tegelijk bij betrokken', 'Het kost meer dan het jaarbudget van de klant'],
           answer: 'Steeds anders, veel oorzaken, geen pasklare oplossing',
           why: 'Een puzzel heeft een antwoord; een warboel heeft alleen betere en slechtere volgende stappen.',
@@ -1770,7 +1770,7 @@ export default {
         },
         {
           q: 'Wat betekent dataminimalisatie in de praktijk?',
-          hint: 'Begin bij je vraag, niet bij wat er allemaal in het systeem staat.',
+          hint: 'Het woord zegt minimaal. Minimaal afgemeten aan wat?',
           options: [
             'Alleen de data vragen die je vraag nodig heeft',
             'Namen vervangen door codes zodat niemand de personen herkent',
@@ -2044,6 +2044,7 @@ export default {
           options: ['Als je moet instaan voor iets wat niet klopt', 'Als de sponsor het oneens is met een van je bevindingen', 'Als er een interessantere opdracht voorbijkomt', 'Als het project een week achterloopt op schema'],
           answer: 'Als je moet instaan voor iets wat niet klopt',
           why: 'Onenigheid is normaal; gevraagd worden je naam onder iets onwaars te zetten is de grens.',
+          hint: 'Denk aan het moment dat jouw naam onder het resultaat komt te staan.',
         },
       ],
       parts: [
diff --git a/src/content/courses/pm/devops.en.js b/src/content/courses/pm/devops.en.js
index af429acba..081efac9c 100644
--- a/src/content/courses/pm/devops.en.js
+++ b/src/content/courses/pm/devops.en.js
@@ -128,7 +128,7 @@ export default {
         },
         {
           q: 'What is an artefact in a pipeline?',
-          hint: 'Think about what is ready after the first step, and whether the test environment gets something different from the real one.',
+          hint: 'Think about what the build produces, and whether the test environment gets something different from the real one.',
           options: [
             'The fixed package of built software that no longer changes',
             'The report with the test results and the findings for that version',
@@ -1037,7 +1037,7 @@ export default {
           ],
           example: {
             kind: 'worked',
-            text: 'The IT team of a confectionery plant makes links between ERP and MES. You collect the numbers for the last 4 weeks.\n\nDeployment frequency: 8 deployments in 4 weeks, so 8 / 4 = 2 per week.\nChange lead time: a typical change is in production 6 working days after the commit, mainly because it waits for a weekly test slot.\nChange fail rate: 2 of the 8 deployments had to be rolled back at once. 2 / 8 = 25%.\nRecovery time: the two failed deployments were recovered after 1 hour and after 3 hours.\n\nConclusion: the team delivers fairly often, but one in four deployments goes wrong. That is where the first improvement lies.',
+            text: 'The IT team of a confectionery plant connects ERP and MES. You collect the numbers for the last 4 weeks.\n\nDeployment frequency: 8 deployments in 4 weeks, so 8 / 4 = 2 per week.\nChange lead time: a typical change is in production 6 working days after the commit, mainly because it waits for a weekly test slot.\nChange fail rate: 2 of the 8 deployments had to be rolled back at once. 2 / 8 = 25%.\nRecovery time: the two failed deployments were recovered after 1 hour and after 3 hours.\n\nConclusion: the team delivers fairly often, but one in four deployments goes wrong. That is where the first improvement lies.',
           },
           pictures: [
             {
@@ -1316,7 +1316,7 @@ export default {
         },
         {
           q: 'What does the rework rate, the metric DORA added in 2024, measure?',
-          hint: 'Rework is work you did not plan. Which deployments are those, and why do they happen?',
+          hint: 'Rework means having to do something again. What gets done again with deployments, and what forces it?',
           options: [
             'The share of code rewritten within a month',
             'The share of unplanned deployments to fix an incident',
@@ -3058,7 +3058,7 @@ export default {
         },
         {
           term: 'Problem',
-          def: 'Something that goes wrong. In ITIL: the cause or potential cause of one or more incidents; goal: preventing it from coming back.',
+          def: 'In ITIL: the cause or potential cause of one or more incidents; goal: preventing it from coming back. In everyday talk also: something that goes wrong.',
         },
         {
           term: 'Change',
diff --git a/src/content/courses/pm/devops.nl.js b/src/content/courses/pm/devops.nl.js
index b98547000..de791d321 100644
--- a/src/content/courses/pm/devops.nl.js
+++ b/src/content/courses/pm/devops.nl.js
@@ -128,7 +128,7 @@ export default {
         },
         {
           q: 'Wat is een artefact in een pipeline?',
-          hint: 'Denk aan wat er na de eerste stap klaarligt, en of de testomgeving iets anders krijgt dan de echte.',
+          hint: 'Denk aan wat de build oplevert, en of de testomgeving iets anders krijgt dan de echte.',
           options: [
             'Het vaste pakket gebouwde software dat niet meer verandert',
             'Het verslag met de uitkomsten en bevindingen van de tests bij die versie',
@@ -1316,7 +1316,7 @@ export default {
         },
         {
           q: 'Wat meet het herwerkpercentage (deployment rework rate), de meting die DORA in 2024 toevoegde?',
-          hint: 'Herwerk is werk dat je niet van plan was. Welke deploys zijn dat, en waarom gebeuren ze?',
+          hint: 'Herwerk is iets opnieuw moeten doen. Wat moet er bij deploys opnieuw, en wat dwingt daartoe?',
           options: [
             'Het aandeel code dat binnen een maand opnieuw is geschreven',
             'Het aandeel ongeplande deploys om een storing op te lossen',
@@ -3058,7 +3058,7 @@ export default {
         },
         {
           term: 'Probleem',
-          def: 'Iets wat misgaat. In ITIL: de oorzaak of mogelijke oorzaak van een of meer incidenten; doel: voorkomen dat het terugkomt.',
+          def: 'In ITIL: de oorzaak of mogelijke oorzaak van een of meer incidenten; doel: voorkomen dat het terugkomt. In gewone taal ook: iets wat misgaat.',
         },
         {
           term: 'Wijziging',
diff --git a/src/content/courses/pm/formats.en.js b/src/content/courses/pm/formats.en.js
index 3e807e97b..2caa81c7b 100644
--- a/src/content/courses/pm/formats.en.js
+++ b/src/content/courses/pm/formats.en.js
@@ -122,7 +122,7 @@ export default {
       recall: [
         {
           q: 'A colleague calls an afternoon with the planners “a workshop”. How can you tell it really is one?',
-          hint: 'Ask yourself what lies on the table at the end of the afternoon, and who worked on it.',
+          hint: 'Compare it with a presentation or a progress meeting: what do the people in a workshop do differently?',
           options: [
             'The sponsor takes the decisions about the planning in the room',
             'The group makes something together that is visible afterwards',
@@ -1448,7 +1448,7 @@ export default {
         },
         {
           q: 'Your three-hour brown paper session is ending and the as-is hangs on the wall. What do you do last, still in the session itself?',
-          hint: 'The map is up, but soon everyone leaves. What will otherwise not be followed up?',
+          hint: 'Soon everyone leaves and the paper comes off the wall. What do you want to be sure of by then?',
           options: [
             'Walk through the map from left to right together once more and photograph it',
             'Draw the to-be straight away, while everyone is still there',
@@ -3202,7 +3202,7 @@ export default {
         },
         {
           q: 'You start on a department you do not know and you do not yet know what the people think. When do you schedule the interview round?',
-          hint: 'What you hear from people steers your later choices. So when do you want to know it?',
+          hint: 'Think about what you want to use the answers for.',
           options: [
             'After the demo, to collect the users’ reactions',
             'At the end, to test whether the result has landed',
diff --git a/src/content/courses/pm/formats.nl.js b/src/content/courses/pm/formats.nl.js
index c1da5223e..b4759cc09 100644
--- a/src/content/courses/pm/formats.nl.js
+++ b/src/content/courses/pm/formats.nl.js
@@ -122,7 +122,7 @@ export default {
       recall: [
         {
           q: 'Een collega noemt een middag met de planners “een werksessie”. Waaraan merk je dat het er echt een is?',
-          hint: 'Vraag je af wat er aan het eind van de middag op tafel ligt, en wie daaraan gewerkt heeft.',
+          hint: 'Vergelijk met een presentatie of een voortgangsoverleg: wat doen de deelnemers in een werksessie anders?',
           options: [
             'De sponsor neemt in de zaal de besluiten over de planning',
             'De groep maakt samen iets dat na afloop zichtbaar is',
@@ -1448,7 +1448,7 @@ export default {
         },
         {
           q: 'Je brown-papersessie van drie uur loopt af en de huidige situatie hangt op de muur. Wat doe je als laatste, nog in de sessie zelf?',
-          hint: 'De plaat hangt er, maar straks gaat iedereen weg. Wat wordt anders niet opgevolgd?',
+          hint: 'Straks gaat iedereen weg en het papier gaat van de muur. Waar wil je dan zeker van zijn?',
           options: [
             'De kaart van links naar rechts samen nog eens doorlopen en daarna fotograferen',
             'Meteen de gewenste situatie tekenen, terwijl iedereen er nog is',
@@ -3202,7 +3202,7 @@ export default {
         },
         {
           q: 'Je start op een afdeling die je niet kent en je weet nog niet wat de mensen vinden. Wanneer plan je de interviewronde?',
-          hint: 'Wat je van mensen hoort, stuurt je latere keuzes. Wanneer wil je dat dus weten?',
+          hint: 'Denk aan wat je met de antwoorden wilt gaan doen.',
           options: [
             'Na de demo, om de reacties van de gebruikers te verzamelen',
             'Aan het eind, om te toetsen of het resultaat is overgekomen',
diff --git a/src/content/courses/pm/intake.en.js b/src/content/courses/pm/intake.en.js
index b9a86d5c4..6fee97fe9 100644
--- a/src/content/courses/pm/intake.en.js
+++ b/src/content/courses/pm/intake.en.js
@@ -222,7 +222,7 @@ export default {
         },
         {
           term: 'Problem',
-          def: 'Something that goes wrong. In an intake: the cause underneath the symptom that a project can change.',
+          def: 'In an intake: the cause underneath the symptom that a project can change. In everyday talk also: something that goes wrong.',
         },
         {
           term: 'Goal',
@@ -1032,7 +1032,7 @@ export default {
       recall: [
         {
           q: 'At a grid operator the project has to shorten connection lead times. Which of these people is the sponsor?',
-          hint: 'Do not look for who knows the work best, but for who holds the money and the result.',
+          hint: 'Think about whom you need when the project needs extra money or gets stuck.',
           options: [
             'The head of work preparation, who runs the process daily and has to live with the change',
             'The planner who first raised the project with management',
diff --git a/src/content/courses/pm/intake.nl.js b/src/content/courses/pm/intake.nl.js
index 015edb3be..a2f37d77e 100644
--- a/src/content/courses/pm/intake.nl.js
+++ b/src/content/courses/pm/intake.nl.js
@@ -221,7 +221,7 @@ export default {
         },
         {
           term: 'Probleem',
-          def: 'Iets wat misgaat. Bij een intake: de oorzaak onder het symptoom, waar een project iets aan kan veranderen.',
+          def: 'Bij een intake: de oorzaak onder het symptoom, waar een project iets aan kan veranderen. In gewone taal ook: iets wat misgaat.',
         },
         {
           term: 'Doel',
@@ -1027,7 +1027,7 @@ export default {
       recall: [
         {
           q: 'Bij een netbeheerder moet het project de doorlooptijd van aansluitingen verkorten. Welke van deze personen is de sponsor?',
-          hint: 'Kijk niet wie het meest van het werk weet, maar wie over geld en resultaat gaat.',
+          hint: 'Denk aan wie je nodig hebt als het project extra geld vraagt of vastloopt.',
           options: [
             'Het hoofd werkvoorbereiding, dat het proces dagelijks runt en met de verandering moet leven',
             'De werkvoorbereider die het project als eerste aankaartte bij de directie',
diff --git a/src/content/courses/pm/itproject.en.js b/src/content/courses/pm/itproject.en.js
index 78c4c75f5..d6aa78e1b 100644
--- a/src/content/courses/pm/itproject.en.js
+++ b/src/content/courses/pm/itproject.en.js
@@ -336,7 +336,7 @@ export default {
         },
         {
           q: 'What is the test question for a Must have?',
-          hint: 'Must means you cannot do without. Turn that into a question about the start day.',
+          hint: 'Ask of each answer: could something that scores yes here still be left out?',
           options: [
             'If it is missing, do we postpone go-live?',
             'Did a senior manager ask for it in the workshop?',
@@ -2041,7 +2041,7 @@ export default {
         },
         {
           q: 'What does go-live mean?',
-          hint: 'Think of the moment the old system no longer counts for new work.',
+          hint: 'It is not about delivering, testing or signing. What changes for the people who do the work?',
           options: [
             'The day the vendor delivers the software and the first licences',
             'The day the first test starts in the new test environment',
diff --git a/src/content/courses/pm/itproject.nl.js b/src/content/courses/pm/itproject.nl.js
index 80c6df4ed..f95252bf8 100644
--- a/src/content/courses/pm/itproject.nl.js
+++ b/src/content/courses/pm/itproject.nl.js
@@ -336,7 +336,7 @@ export default {
         },
         {
           q: 'Wat is de toetsvraag voor een Must have?',
-          hint: 'Must betekent dat je niet zonder kunt. Zet dat om in een vraag over de startdag.',
+          hint: 'Vraag bij elk antwoord: kan iets dat hierop ja scoort toch gemist worden?',
           options: [
             'Als dit ontbreekt, stellen we de go-live dan uit?',
             'Heeft een senior manager er in de workshop om gevraagd?',
@@ -2041,7 +2041,7 @@ export default {
         },
         {
           q: 'Wat betekent go-live?',
-          hint: 'Denk aan het moment dat het oude systeem niet meer telt voor nieuw werk.',
+          hint: 'Het gaat niet om leveren, testen of tekenen. Wat verandert er voor de mensen die het werk doen?',
           options: [
             'De dag dat de leverancier de software en de eerste licenties levert',
             'De dag dat de eerste test begint in de nieuwe testomgeving',
diff --git a/src/content/courses/pm/land.en.js b/src/content/courses/pm/land.en.js
index 100678ffb..096d19f43 100644
--- a/src/content/courses/pm/land.en.js
+++ b/src/content/courses/pm/land.en.js
@@ -2652,7 +2652,7 @@ export default {
       pre: [
         {
           q: 'The project nearly reached its goal and the client is satisfied. The sponsor wants to close without a review. What still belongs to it according to hansei?',
-          hint: 'Almost succeeding is information too. Whom do you look at first then?',
+          hint: 'Almost succeeding is information too. What would you yourself do with it next time?',
           options: [
             'Nothing more, because reflecting is for projects that failed',
             'Honestly looking at what could have been better, even if it went well',
@@ -2919,7 +2919,7 @@ export default {
         },
         {
           q: 'The director wants to roll out from line 1 next quarter, which has had green figures for two weeks. When is line 1 ready as a model line?',
-          hint: 'Starting everywhere at once is tempting. Where do you learn most cheaply what goes wrong?',
+          hint: 'Two green weeks can also come from the extra attention. What do you want to see before others copy this line?',
           options: [
             'Once the first good weeks are over and the figures stay green',
             'When management has seen the results in a presentation',
diff --git a/src/content/courses/pm/land.nl.js b/src/content/courses/pm/land.nl.js
index f2d52803f..731966e65 100644
--- a/src/content/courses/pm/land.nl.js
+++ b/src/content/courses/pm/land.nl.js
@@ -693,7 +693,7 @@ export default {
       recall: [
         {
           q: 'Een project bracht met PDCA de omsteltijd van 40 naar 30 minuten. Drie maanden later is die weer 38 minuten, omdat ploegen terugvallen op hun eigen manier. Welke stap is na de verbetering overgeslagen?',
-          hint: 'De verbetering is gehaald. Welke kant van de twee cycli zorgt dat ze blijft?',
+          hint: 'De verbetering is gehaald. Welke van de twee cycli zorgt dat ze blijft?',
           options: [
             'PDCA nog een keer doorlopen, nu met een scherper doel voor de omsteltijd',
             'Een nieuwe nulmeting en een nieuw projectplan voor de lijn',
@@ -2673,7 +2673,7 @@ export default {
       pre: [
         {
           q: 'Het project haalde bijna zijn doel en de klant is tevreden. De sponsor wil de afsluiting zonder terugblik doen. Wat hoort er volgens hansei toch bij?',
-          hint: 'Bijna geslaagd is ook informatie. Wie kijk je dan als eerste aan?',
+          hint: 'Bijna geslaagd is ook informatie. Wat zou je er zelf een volgende keer mee doen?',
           options: [
             'Niets meer, want reflecteren is voor projecten die mislukt zijn',
             'Eerlijk kijken wat beter had gekund, ook al ging het goed',
@@ -2939,7 +2939,7 @@ export default {
         },
         {
           q: 'De directeur wil volgend kwartaal vanaf lijn 1 uitrollen, die sinds twee weken groene cijfers heeft. Wanneer is lijn 1 klaar als modellijn?',
-          hint: 'Overal tegelijk beginnen is verleidelijk. Waar leer je het goedkoopst wat er misgaat?',
+          hint: 'Twee weken groen kan ook door de extra aandacht komen. Wat wil je zien voordat anderen deze lijn kopiëren?',
           options: [
             'Zodra de eerste goede weken voorbij zijn en de cijfers groen blijven',
             'Als de directie de resultaten in een presentatie heeft gezien',
diff --git a/src/content/courses/pm/lead.en.js b/src/content/courses/pm/lead.en.js
index ba60b895f..118b5fcac 100644
--- a/src/content/courses/pm/lead.en.js
+++ b/src/content/courses/pm/lead.en.js
@@ -395,7 +395,7 @@ export default {
         },
         {
           q: 'Which check separates persuasion from manipulation?',
-          hint: 'Ask yourself what the other person would do if they knew everything you know.',
+          hint: 'Speed and past success say nothing about fairness. What does?',
           options: [
             'Is it true, and would they agree if they knew what you were doing?',
             'Does it get a yes faster than an argument based on data would?',
@@ -898,7 +898,7 @@ export default {
         },
         {
           q: 'Why build a coalition instead of relying on one strong sponsor?',
-          hint: 'What happens to your change if that one person gets another job next year?',
+          hint: 'Think of a table with one leg.',
           options: [
             'So the change doesn’t depend on one person who may move or lose interest',
             'Because sponsors are usually not allowed to back a project alone',
@@ -1374,7 +1374,7 @@ export default {
       recall: [
         {
           q: 'What are the two axes of Radical Candor?',
-          hint: 'There are two sides: what you feel for someone, and what you dare to say.',
+          hint: 'Think of someone you could take hard feedback from. What did they do that made you accept it?',
           options: [
             'How quickly and how often you give feedback',
             'Care personally and challenge directly',
@@ -2129,7 +2129,7 @@ export default {
       recall: [
         {
           q: 'What is the difference between reflecting and paraphrasing?',
-          hint: 'One is about what you hear beneath the words, the other about the words themselves.',
+          hint: '“Paraphrase” contains “phrase”. Start there.',
           options: [
             'Reflecting is for the content, paraphrasing for the feeling',
             'Reflecting is a question, paraphrasing is a statement',
diff --git a/src/content/courses/pm/lead.nl.js b/src/content/courses/pm/lead.nl.js
index 460bb4b47..6316b9041 100644
--- a/src/content/courses/pm/lead.nl.js
+++ b/src/content/courses/pm/lead.nl.js
@@ -395,7 +395,7 @@ export default {
         },
         {
           q: 'Welke toets scheidt overtuigen van manipulatie?',
-          hint: 'Vraag je af wat de ander zou doen als hij alles wist wat jij weet.',
+          hint: 'Snelheid en eerder succes zeggen niets over eerlijkheid. Wat wel?',
           options: [
             'Is het waar, en zou hij instemmen als hij wist wat je deed?',
             'Levert het sneller een ja op dan een argument met data?',
@@ -898,7 +898,7 @@ export default {
         },
         {
           q: 'Waarom bouw je een coalitie in plaats van te leunen op één sterke sponsor?',
-          hint: 'Wat gebeurt er met je verandering als die ene persoon volgend jaar ander werk krijgt?',
+          hint: 'Denk aan een tafel op één poot.',
           options: [
             'Zodat de verandering niet hangt aan één persoon die kan vertrekken of afhaken',
             'Omdat sponsors een project meestal niet in hun eentje mogen steunen',
@@ -1374,7 +1374,7 @@ export default {
       recall: [
         {
           q: 'Wat zijn de twee assen van Radical Candor?',
-          hint: 'De naam heeft twee kanten: wat je voor iemand voelt, en wat je durft te zeggen.',
+          hint: 'Denk aan iemand van wie je harde feedback kon hebben. Wat deed die, waardoor je het aannam?',
           options: [
             'Hoe snel en hoe vaak je feedback geeft',
             'Persoonlijk betrokken zijn en direct uitdagen',
@@ -2129,7 +2129,7 @@ export default {
       recall: [
         {
           q: 'Wat is het verschil tussen reflecteren en parafraseren?',
-          hint: 'Het ene gaat over wat je voelt klinken, het andere over wat er gezegd werd.',
+          hint: 'In parafraseren zit het woord frase, een zin. Begin daar.',
           options: [
             'Reflecteren is voor de inhoud, parafraseren voor het gevoel',
             'Reflecteren is een vraag, parafraseren een stelling',
diff --git a/src/content/courses/pm/measure.en.js b/src/content/courses/pm/measure.en.js
index fe9d2e0d9..846cab0a9 100644
--- a/src/content/courses/pm/measure.en.js
+++ b/src/content/courses/pm/measure.en.js
@@ -569,7 +569,7 @@ export default {
         },
         {
           q: 'A colleague wants to take the baseline after the first quick fixes, “because the numbers are cleaner then”. What is wrong with that?',
-          hint: 'After the first fixes the process is already different. What will you compare with later?',
+          hint: 'Picture the comparison at the end of the project. What is the baseline for then?',
           options: ['Nothing, as long as the quick fixes are listed with the baseline', 'You would measure a process that has already changed, so the starting line is better than the real one', 'The baseline would be measured by someone else than the people who do the work, so nobody in the team would trust it', 'Quick fixes are not allowed during Measure, so the numbers would be rejected'],
           answer: 'You would measure a process that has already changed, so the starting line is better than the real one',
           why: 'A baseline describes the process before any change. Listing the fixes does not undo them, and they are not forbidden, they only come after the baseline.',
diff --git a/src/content/courses/pm/measure.nl.js b/src/content/courses/pm/measure.nl.js
index 65693e70d..b80887638 100644
--- a/src/content/courses/pm/measure.nl.js
+++ b/src/content/courses/pm/measure.nl.js
@@ -569,7 +569,7 @@ export default {
         },
         {
           q: 'Een collega wil de nulmeting nemen na de eerste snelle verbeteringen, “want dan zijn de getallen schoner”. Wat is daar mis mee?',
-          hint: 'Na de eerste verbeteringen is het proces al anders. Waarmee vergelijk je dan straks?',
+          hint: 'Stel je de vergelijking aan het eind van het project voor. Waar is de nulmeting dan voor?',
           options: ['Niets, zolang de snelle verbeteringen bij de nulmeting worden genoemd', 'Je meet een proces dat al veranderd is, dus de startlijn is beter dan de echte', 'De nulmeting zou gedaan worden door iemand anders dan de mensen die het werk doen', 'Snelle verbeteringen zijn niet toegestaan tijdens Measure, dus de getallen worden afgewezen'],
           answer: 'Je meet een proces dat al veranderd is, dus de startlijn is beter dan de echte',
           why: 'Een nulmeting beschrijft het proces voor elke verandering. De verbeteringen opsommen maakt ze niet ongedaan, en ze zijn niet verboden, ze komen alleen na de nulmeting.',
diff --git a/src/content/courses/pm/negotiate.en.js b/src/content/courses/pm/negotiate.en.js
index 974e4e712..b4543a822 100644
--- a/src/content/courses/pm/negotiate.en.js
+++ b/src/content/courses/pm/negotiate.en.js
@@ -229,7 +229,7 @@ export default {
       "pre": [
         {
           "q": "Your colleague asks: “What is your BATNA for this meeting?” What does he mean?",
-          "hint": "Suppose the talk fails tomorrow. What do you do then, and why does knowing that help?",
+          "hint": "It is what lets you say no. What do you need to know for that?",
           "options": [
             "Your opening offer, the first number you put on the table",
             "What you will actually do if you can’t reach a deal",
@@ -320,7 +320,7 @@ export default {
       "recall": [
         {
           "q": "What is the ZOPA?",
-          "hint": "Draw your limit and theirs on one line. Which stretch is acceptable to both?",
+          "hint": "The A in ZOPA stands for agreement. Where is an agreement still possible?",
           "options": [
             "Your opening offer minus your own walk-away point, in euros",
             "The range between your own walk-away point and the other side’s",
@@ -782,7 +782,7 @@ export default {
       "recall": [
         {
           "q": "A client says: “You are 15% more expensive than the competition.” What is your value proposition in this talk?",
-          "hint": "Think about what the client gets from you and not elsewhere, in their own words.",
+          "hint": "A discount does not answer the question. Why would he pay more for you?",
           "options": [
             "What you offer that he can’t easily get elsewhere, in his own terms",
             "The lowest price at which your firm can still deliver the work well",
@@ -1719,7 +1719,7 @@ export default {
         },
         {
           "q": "Midway through, the client suddenly raises his demand and you feel yourself getting angry. What do you do when you “go to the balcony”?",
-          "hint": "You feel the urge to answer at once. What does a moment of distance buy you?",
+          "hint": "From a balcony you see the whole stage. What do you want to see before you answer?",
           "options": [
             "You step back in your mind, so you don’t react on impulse",
             "You lift the talk straight up to a higher level in the organisation",
@@ -2165,7 +2165,7 @@ export default {
         },
         {
           "q": "What does rate integrity mean?",
-          "hint": "Clients talk to each other. What happens to your credibility if prices differ?",
+          "hint": "Integrity here means holding firm. Holding firm against whom or what?",
           "options": [
             "Your rate is checked yearly by an independent auditor of your choice",
             "Your rate rises automatically with inflation in January, for your whole client base",
@@ -3045,7 +3045,7 @@ export default {
       "recall": [
         {
           "q": "What is assertiveness?",
-          "hint": "It sits between being walked over and walking over the other person.",
+          "hint": "Think of someone who says no clearly without starting a fight. What do they do?",
           "options": [
             "Getting your own way while keeping the other side calm and friendly",
             "Giving way politely to avoid friction with more senior people",
diff --git a/src/content/courses/pm/negotiate.nl.js b/src/content/courses/pm/negotiate.nl.js
index 49ec97618..dbbde12d8 100644
--- a/src/content/courses/pm/negotiate.nl.js
+++ b/src/content/courses/pm/negotiate.nl.js
@@ -229,7 +229,7 @@ export default {
       "pre": [
         {
           "q": "Je collega vraagt: “Wat is je BATNA voor dit gesprek?” Wat bedoelt hij?",
-          "hint": "Stel dat het gesprek morgen mislukt. Wat doe je dan, en waarom helpt het dat te weten?",
+          "hint": "Het geeft je de ruimte om nee te zeggen. Wat moet je daarvoor weten?",
           "options": [
             "Je openingsbod, het eerste getal dat je op tafel legt",
             "Wat je echt gaat doen als jullie er niet uitkomen",
@@ -320,7 +320,7 @@ export default {
       "recall": [
         {
           "q": "Wat is de ZOPA?",
-          "hint": "Teken jouw grens en die van de ander op één lijn. Welk stuk is voor allebei aanvaardbaar?",
+          "hint": "De A in ZOPA staat voor agreement. Waar is een akkoord dan nog mogelijk?",
           "options": [
             "Je openingsbod min je eigen ondergrens, uitgedrukt in euro’s",
             "Het bereik tussen jouw ondergrens en die van de andere partij",
@@ -782,7 +782,7 @@ export default {
       "recall": [
         {
           "q": "Een klant zegt: “Jullie zijn 15% duurder dan de concurrent.” Wat is jouw waardepropositie in dit gesprek?",
-          "hint": "Denk aan wat de klant bij jou krijgt en niet elders, in zijn eigen woorden.",
+          "hint": "Korting beantwoordt de vraag niet. Waarom zou hij voor jou meer betalen?",
           "options": [
             "Wat jij biedt dat hij niet makkelijk elders krijgt, in zijn eigen termen",
             "De laagste prijs waarvoor je bureau het werk nog goed kan leveren",
@@ -1719,7 +1719,7 @@ export default {
         },
         {
           "q": "De klant verhoogt midden in het gesprek ineens zijn eis en je voelt je boos worden. Wat doe je als je “naar het balkon gaat”?",
-          "hint": "Je voelt de neiging om meteen te reageren. Wat koopt even afstand nemen je?",
+          "hint": "Vanaf een balkon zie je het hele toneel. Wat wil je zien voordat je antwoordt?",
           "options": [
             "Je neemt in gedachten afstand, zodat je niet impulsief reageert",
             "Je tilt het gesprek meteen naar een hoger niveau in de organisatie",
@@ -2165,7 +2165,7 @@ export default {
         },
         {
           "q": "Wat betekent tariefvastheid?",
-          "hint": "Klanten praten met elkaar. Wat gebeurt er met je geloofwaardigheid als prijzen verschillen?",
+          "hint": "Integriteit is hier: vasthouden. Vasthouden tegenover wie of wat?",
           "options": [
             "Je tarief wordt ieder jaar gecontroleerd door een onafhankelijke accountant naar keuze",
             "Je tarief stijgt in januari automatisch mee met de inflatie, voor al je klanten",
@@ -3045,7 +3045,7 @@ export default {
       "recall": [
         {
           "q": "Wat is assertiviteit?",
-          "hint": "Het zit tussen over je heen laten lopen en over de ander heen lopen.",
+          "hint": "Denk aan iemand die duidelijk nee zegt zonder dat het ruzie wordt. Wat doet die?",
           "options": [
             "Je eigen zin krijgen en tegelijk de ander rustig en vriendelijk houden",
             "Beleefd toegeven om wrijving met mensen die hoger staan te vermijden",
diff --git a/src/content/courses/pm/outside.en.js b/src/content/courses/pm/outside.en.js
index a3cffd48d..87afb99b8 100644
--- a/src/content/courses/pm/outside.en.js
+++ b/src/content/courses/pm/outside.en.js
@@ -228,7 +228,7 @@ export default {
       "terms": [
         {
           "term": "Director",
-          "def": "Like a film director: the project leader who decides what the work is for and steers the process, without doing the technical work. In a job title, a senior manager."
+          "def": "Like a film director: the project leader who decides what the work is for and steers the process, without doing or judging the technical work. In a job title, a senior manager."
         },
         {
           "term": "Subject matter expert",
diff --git a/src/content/courses/pm/plan.en.js b/src/content/courses/pm/plan.en.js
index 82db62829..9e81c21ca 100644
--- a/src/content/courses/pm/plan.en.js
+++ b/src/content/courses/pm/plan.en.js
@@ -3040,7 +3040,7 @@ export default {
         },
         {
           q: 'A colleague says: “The critical chain is just the critical path under another name.” What is the best counter?',
-          hint: 'Think of two tasks that do not depend on each other but need the same person.',
+          hint: 'Why can a plan that is right on paper still slip, even if nobody starts late?',
           options: [
             'The chain also takes shared people and machines into account, and works with one shared buffer',
             'The chain contains the tasks that depend on one another in content',
diff --git a/src/content/courses/pm/plan.nl.js b/src/content/courses/pm/plan.nl.js
index c349f41f7..a31a9e3b4 100644
--- a/src/content/courses/pm/plan.nl.js
+++ b/src/content/courses/pm/plan.nl.js
@@ -3040,7 +3040,7 @@ export default {
         },
         {
           q: 'Een collega zegt: “De kritieke keten is gewoon het kritieke pad onder een andere naam.” Wat is hier het best tegenin te brengen?',
-          hint: 'Denk aan twee taken die niet van elkaar afhangen maar wel dezelfde persoon nodig hebben.',
+          hint: 'Waarom kan een planning die op papier klopt toch uitlopen, ook als niemand te laat begint?',
           options: [
             'De keten houdt ook rekening met gedeelde mensen en machines, en werkt met één gedeelde buffer',
             'De keten bevat de taken die inhoudelijk van elkaar afhankelijk zijn',
diff --git a/src/content/courses/pm/portfolio.en.js b/src/content/courses/pm/portfolio.en.js
index 02620b04a..8fa32f74f 100644
--- a/src/content/courses/pm/portfolio.en.js
+++ b/src/content/courses/pm/portfolio.en.js
@@ -9,7 +9,7 @@ export default {
       pre: [
         {
           q: 'What turns a set of projects into a programme, rather than just a list of projects?',
-          hint: 'Look at what the projects have to do with each other: the goal, not the plan or the boss.',
+          hint: 'Ask yourself what you lose if you drop one of the projects.',
           options: ['They share one budget, approved once by the board for all of them', 'They share one sponsor who signs off all of them', 'Together they deliver an outcome none of them achieves alone', 'They are similar in content and use the same method'],
           answer: 'Together they deliver an outcome none of them achieves alone',
           why: 'A shared budget or sponsor is administration. A programme exists because the goal needs the projects together.',
@@ -94,7 +94,7 @@ export default {
         },
         {
           q: 'What does each line of a dependency list need?',
-          hint: 'Imagine the receiver asks tomorrow: who arranges this, by when, and what if not?',
+          hint: 'Think of the last time you waited on another team. What would you have liked to know beforehand?',
           options: ['An owner, a date, and what happens if it slips', 'Mainly the items on the critical path (the chain of tasks that sets the end date)', 'A risk score from the programme’s standard matrix', 'The names of both teams and their project leads'],
           answer: 'An owner, a date, and what happens if it slips',
           why: 'Without an owner and a consequence, a dependency is just an observation.',
@@ -153,7 +153,7 @@ export default {
       pre: [
         {
           q: 'In MSP, the British programme method, who is accountable for the programme delivering its benefits?',
-          hint: 'Think of the one business person above the programme, not of who runs it day to day.',
+          hint: 'Benefits arise in the business, also after the projects end. Who can make things happen there?',
           options: ['The Senior Responsible Owner, a senior manager from the business', 'The programme manager, who runs the day-to-day work and the plan', 'The project managers jointly, per project for their own share of it', 'The programme office, which collects the reports and figures'],
           answer: 'The Senior Responsible Owner, a senior manager from the business',
           why: 'MSP puts accountability with one senior person from the business, because benefits only appear when the business changes how it works.',
@@ -528,7 +528,7 @@ export default {
       recall: [
         {
           q: 'Four projects land on the same shift leads in one quarter. Which description fits change saturation?',
-          hint: 'Look at who wants something from the same people at the same time.',
+          hint: 'Think of a sponge: what happens if you keep pouring?',
           options: ['More change hitting one group than it can absorb while running production', 'More projects in the portfolio than this year’s capex budget can pay for', 'The point at which a project has fully realised its benefits', 'A workforce that resists change on principle'],
           answer: 'More change hitting one group than it can absorb while running production',
           why: 'Saturation is about one group’s absorption limit, not about budget or attitude.',
@@ -829,7 +829,7 @@ export default {
         },
         {
           q: 'What do you put in a capacity matrix?',
-          hint: 'A matrix has rows, columns and cells. What do you want to see in it for scarce people?',
+          hint: 'A matrix has rows, columns and cells. What do you want to see at a glance before you say yes to one more project?',
           options: ['The total headcount of the departments involved in the projects', 'The scarce people, their days per project and their real availability', 'The budget per project and how much of it has already been spent so far', 'The hours booked on projects last year, per person per month'],
           answer: 'The scarce people, their days per project and their real availability',
           why: 'Conflicts live in a few named people, not in the totals.',
@@ -1705,7 +1705,7 @@ export default {
       recall: [
         {
           q: 'In the Three Lines Model, where does a PMO that checks and challenges project reports usually sit?',
-          hint: 'A PMO helps management. Which part of the model looks on independently, from a distance?',
+          hint: 'Separate three things: doing the work, helping and looking over it, and checking it independently. Where does this PMO belong?',
           options: ['First line, because it runs the projects itself', 'Third line, because it reports to the board directly', 'Outside the model, because it is a temporary unit', 'Second line, supporting and challenging management'],
           answer: 'Second line, supporting and challenging management',
           why: 'Support and challenge is the second line; independent assurance is internal audit’s role.',
diff --git a/src/content/courses/pm/portfolio.nl.js b/src/content/courses/pm/portfolio.nl.js
index fabbac6cb..249fd507d 100644
--- a/src/content/courses/pm/portfolio.nl.js
+++ b/src/content/courses/pm/portfolio.nl.js
@@ -9,7 +9,7 @@ export default {
       pre: [
         {
           q: 'Wat maakt van een setje projecten een programma, en niet gewoon een lijstje projecten?',
-          hint: 'Kijk wat de projecten met elkaar te maken hebben: het doel, niet de planning of de baas.',
+          hint: 'Vraag je af wat je verliest als je één van de projecten schrapt.',
           options: ['Ze delen één budget, in één keer goedgekeurd door de directie', 'Ze hebben één sponsor die ze allemaal aftekent', 'Samen leveren ze een uitkomst die geen van hen alleen haalt', 'Ze lijken inhoudelijk op elkaar en gebruiken dezelfde methode'],
           answer: 'Samen leveren ze een uitkomst die geen van hen alleen haalt',
           why: 'Een gedeeld budget of een gedeelde sponsor is administratie. Een programma bestaat omdat het doel de projecten samen nodig heeft.',
@@ -94,7 +94,7 @@ export default {
         },
         {
           q: 'Wat moet er in elke regel van een afhankelijkhedenlijst staan?',
-          hint: 'Stel dat de ontvanger morgen vraagt: wie regelt dit, wanneer, en wat als niet?',
+          hint: 'Denk aan de laatste keer dat je op een ander team wachtte. Wat had je vooraf willen weten?',
           options: ['Een eigenaar, een datum, en wat er gebeurt als het uitloopt', 'Vooral de punten op het kritieke pad (de keten taken die de einddatum bepaalt)', 'Een risicoscore volgens de standaardmatrix van het programma', 'De namen van beide teams en hun projectleiders'],
           answer: 'Een eigenaar, een datum, en wat er gebeurt als het uitloopt',
           why: 'Zonder eigenaar en gevolg is een afhankelijkheid alleen een observatie.',
@@ -153,7 +153,7 @@ export default {
       pre: [
         {
           q: 'Wie is in MSP, de Britse programmamethode, eindverantwoordelijk voor de baten van een programma?',
-          hint: 'Denk aan de ene persoon uit de business boven het programma, niet aan wie het dagelijks leidt.',
+          hint: 'Baten ontstaan in de business, ook na de projecten. Wie kan daar iets afdwingen?',
           options: ['De Senior Responsible Owner, een senior manager uit de business', 'De programmamanager, die het dagelijkse werk en de planning draait', 'De projectmanagers samen, per project voor zijn eigen deel ervan', 'Het programmabureau, dat de rapportages en cijfers verzamelt'],
           answer: 'De Senior Responsible Owner, een senior manager uit de business',
           why: 'MSP legt de eindverantwoordelijkheid bij één senior persoon uit de business, omdat baten pas ontstaan als de business anders gaat werken.',
@@ -528,7 +528,7 @@ export default {
       recall: [
         {
           q: 'Vier projecten landen in één kwartaal bij dezelfde ploegleiders. Welke omschrijving past bij veranderverzadiging?',
-          hint: 'Kijk naar wie er allemaal tegelijk iets van dezelfde mensen wil.',
+          hint: 'Denk aan een spons: wat gebeurt er als je blijft gieten?',
           options: ['Meer verandering op één groep dan die naast de productie kan opnemen', 'Meer projecten in het portfolio dan het capexbudget van dit jaar kan betalen', 'Het punt waarop een project zijn baten volledig heeft gerealiseerd', 'Medewerkers die uit principe tegen verandering zijn'],
           answer: 'Meer verandering op één groep dan die naast de productie kan opnemen',
           why: 'Verzadiging gaat over wat één groep kan opnemen, niet over budget of houding.',
@@ -829,7 +829,7 @@ export default {
         },
         {
           q: 'Wat zet je in een capaciteitsmatrix?',
-          hint: 'Een matrix heeft rijen, kolommen en vakjes. Wat wil je er bij schaarse mensen in zien?',
+          hint: 'Een matrix heeft rijen, kolommen en vakjes. Wat wil je in één oogopslag zien voordat je ja zegt tegen nog een project?',
           options: ['De totale headcount van de afdelingen die bij de projecten horen', 'De schaarse mensen, hun dagen per project en hun echte beschikbaarheid', 'Het budget per project en hoeveel daarvan tot nu toe al is uitgegeven', 'De uren die per persoon vorig jaar per maand op projecten geboekt zijn'],
           answer: 'De schaarse mensen, hun dagen per project en hun echte beschikbaarheid',
           why: 'Conflicten zitten bij een paar mensen met een naam, niet in de totalen.',
@@ -1705,7 +1705,7 @@ export default {
       recall: [
         {
           q: 'Waar zit in het Three Lines Model meestal een PMO dat projectrapportages checkt en kritisch bevraagt?',
-          hint: 'Een PMO helpt het management. Wie in het model kijkt juist onafhankelijk van een afstand?',
+          hint: 'Scheid drie dingen: zelf het werk doen, helpen en meekijken, en onafhankelijk controleren. Waar hoort dit PMO?',
           options: ['Eerste lijn, omdat het de projecten zelf draait', 'Derde lijn, omdat het direct aan de directie rapporteert', 'Buiten het model, omdat het een tijdelijke eenheid is', 'Tweede lijn, ondersteunen en uitdagen van het management'],
           answer: 'Tweede lijn, ondersteunen en uitdagen van het management',
           why: 'Ondersteunen en uitdagen is de tweede lijn; onafhankelijke zekerheid is de rol van interne audit.',
diff --git a/src/content/courses/pm/run.en.js b/src/content/courses/pm/run.en.js
index 5f6518825..8f7b4f899 100644
--- a/src/content/courses/pm/run.en.js
+++ b/src/content/courses/pm/run.en.js
@@ -2552,7 +2552,7 @@ export default {
         { term: 'Decision criteria', def: 'What the options are judged on: cost, time, risk, impact on people.' },
         { term: 'Decision log', def: 'A list of decisions with date, who, why and rejected options.' },
         { term: 'Escalation path', def: 'Agreed levels and time limits for decisions the team can’t take.' },
-        { term: 'Default', def: 'What happens if no decision is taken by the deadline. In a contract, being in default means being legally late.' },
+        { term: 'Default', def: 'What happens if no decision is taken by the deadline. In a contract, being in default means failing to do what you owe, for example to deliver on time.' },
       ],
     },
     {
diff --git a/src/content/courses/pm/run.nl.js b/src/content/courses/pm/run.nl.js
index 48b79ad4f..8bb973fe2 100644
--- a/src/content/courses/pm/run.nl.js
+++ b/src/content/courses/pm/run.nl.js
@@ -2370,7 +2370,7 @@ export default {
         { term: 'Issue', def: 'Een probleem dat nu speelt en actie vraagt.' },
         { term: 'Risico', def: 'Iets dat misschien gaat gebeuren en het project zou raken.' },
         { term: 'Issuelog', def: 'De lijst van open problemen met gevolg, prioriteit, eigenaar, volgende actie en datum.' },
-        { term: 'Eigenaar', def: 'De ene persoon met naam die ergens voor instaat, zoals een issue dat opgelost moet worden.' },
+        { term: 'Eigenaar', def: 'De ene persoon met naam die ergens verantwoordelijk voor is, zoals het oplossen van een issue.' },
         { term: 'Prioriteit', def: 'Hoe dringend iets is, zoals een issue, op basis van gevolg en urgentie.' },
       ],
     },
diff --git a/src/content/courses/pm/scaled.en.js b/src/content/courses/pm/scaled.en.js
index c8d318fc1..36717a427 100644
--- a/src/content/courses/pm/scaled.en.js
+++ b/src/content/courses/pm/scaled.en.js
@@ -578,7 +578,7 @@ export default {
           ],
           example: {
             kind: 'faded',
-            text: 'At the end of a PI at Digitaal Net the committed objectives together had 90 points of value from the Business Owners. 70 points were achieved. Sanne works out 70 / 90 = 78%.\n\nThe two missed objectives both depended on the capacity API from the Interfaces team, which already proved too slow in the System Demo of iteration 2. In Inspect and Adapt Kees asks: “This is below 80%. Should the teams promise a smaller amount next PI?”',
+            text: 'At the end of a PI at Digitaal Net the committed objectives together had 90 points of value from the Business Owners. 70 points were achieved. Sanne works out 70 / 90 = 78%.\n\nThe two missed objectives both depended on the capacity API from the Interfaces team, which already proved too slow in the System Demo of iteration 2. In Inspect and Adapt Kees asks: “This is below 80%. Should the teams take on a smaller plan next PI?”',
             ask: 'What do you say, and what do you have the train do in the workshop?',
             reveal: 'The number alone says little: 78% is just under the 80 to 100% counted as healthy, but two failed objectives with one cause is a signal. A smaller promise does not remove the cause. Use the workshop to find the root: why did the capacity API stay behind after the System Demo of iteration 2, and why did nobody escalate? Possible measures: plan the API earlier, give Interfaces more room, or discuss the dependency as a risk at PI Planning. Prevent the train from steering on the number instead of on the work.',
           },
diff --git a/src/content/courses/pm/stuck.en.js b/src/content/courses/pm/stuck.en.js
index 5614b90ae..2350ab90d 100644
--- a/src/content/courses/pm/stuck.en.js
+++ b/src/content/courses/pm/stuck.en.js
@@ -3857,7 +3857,7 @@ export default {
         },
         {
           "q": "The project has stalled and you are writing a recovery plan. What goes into a good recovery plan?",
-          "hint": "A stalled team wants to see soon that it works again. What should be on paper for each week?",
+          "hint": "A stalled team needs to feel soon that something works. How far ahead should the plan look?",
           "options": [
             "A new vision for the next two years",
             "A list of what went wrong",
diff --git a/src/content/courses/pm/stuck.nl.js b/src/content/courses/pm/stuck.nl.js
index a060a1aeb..febd873a5 100644
--- a/src/content/courses/pm/stuck.nl.js
+++ b/src/content/courses/pm/stuck.nl.js
@@ -3857,7 +3857,7 @@ export default {
         },
         {
           "q": "Het project is vastgelopen en je schrijft een herstelplan. Wat staat er in een goed herstelplan?",
-          "hint": "Een vastgelopen team wil snel zien of het weer lukt. Wat hoort er dan per week op papier?",
+          "hint": "Een vastgelopen team moet snel weer merken dat iets lukt. Hoe ver vooruit plan je dan?",
           "options": [
             "Een nieuwe visie voor de komende twee jaar",
             "Een lijst met wat er misging",
```

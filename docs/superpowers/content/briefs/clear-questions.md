# Brief: make the lesson questions of one module clear

Merijn, 24 December, about two questions he met outside their lesson: "Als ik heeeeeeel goed lees begrijp ik misschien wat er bedoeld is, maar het is zo vaag dat je er amper van leert." You take one module, find the questions a reader does not understand in one reading, and rewrite those in Dutch and English. Only the lesson questions (`pre`, `recall`, `practice`), not the banks, not the cards.

The standard is "Clear in one reading" in `docs/superpowers/content/writing-checklist.md`. Read that first, with its three examples.

## Your files

`src/content/courses/<subject>/<module>.nl.js` and `.en.js`. Nothing else, except the state table below. Scratch files stay outside the repository (`$S` below). No push, no `CACHE` or `VERSION`.

## Step 1. Read cold, before you see anything else

Do not open the lesson or the module file yet. Knowing the story makes every question look clear.

```
node scripts/cold-questions.mjs pm.measure --seed k1 --out $S/k1 > $S/k1.txt
```

Read `k1.txt` from top to bottom. Do not open `key.json`. Mark each question at your first reading:

- **C** clear at once: you know the situation, what is asked, and what each option means. Not knowing the answer is fine.
- **S** you had to read it again, or guess what a word, "it" or an option points to.
- **V** vague: you still do not know what is meant, or you need the lesson for it.

**C is not "the sentences are easy".** Merijn, 24 December, 22:00, on pm.run.scope#r3 ("Je project staat op groen, maar je werkt ’s avonds door. Welk teken wijst het sterkst op scope creep?", key "Nieuwe mensen aan tafel en een doelzin die verschuift"), which two readers had marked clear: "Snap jij zelf deze vraag en het antwoord?" So before you write C, do these four checks:

1. **Link.** Say in one sentence what the scene has to do with what is asked. A fact that does nothing, or whose link you have to fill in yourself, makes it S.
2. **Picture.** For the right answer and every other option: can you say what you would see or hear happen? A label, a shorthand or an image from the lesson ("doelzin", "aan tafel", "op groen") makes it S.
3. **Term.** Is every professional word on the card explained there, unless the word itself is what is asked? You know the jargon; the reader does not have to. If not: S.
4. **Why.** Cover the feedback and explain in one sentence why the right answer follows from the scene. If you need the lesson for that, or if the feedback itself does not explain it, it is S.

**Write the proof down.** For every question: your answer and one sentence why it follows from this card. "I know that" is not a proof. In the second round of five Projects modules (24 December) this found 227 of 649 questions, after a first reader had marked most of them clear. Three things hide behind a card that reads easily:

- **The fact is missing.** The answer rests on something the scene does not say. Put that fact on the card, as something you see or hear, not as the conclusion.
- **The name does the work.** "Welke zone is dit volgens Edmondson?" with four names as options tests a list. Give every option its meaning ("De angstzone: er wordt veel gevraagd en mensen durven niet te praten"); the reader then decides by reasoning and learns the name.
- **The feedback states a rule.** "Een sponsor die vroeg een duidelijke vraag krijgt, kan het project los krijgen" repeats the answer. Say what happens if you do it, and what goes wrong with the most tempting other option.

An example (pm.lead.difficult#r2):

- Before: "Een opmerking van een collega heeft je project geschaad en je gaat met hem praten. Waarover vertel je, en waarnaar vraag je?" Right: "Je praat over jouw impact, je vraagt naar zijn bedoeling".
- After: "Een collega zei in de stuurgroep dat jouw cijfers niet klopten. Daardoor ligt je project stil. Je gaat met hem praten en wilt geen ruzie. Wat is de beste opening?" Right: "“Door je opmerking ligt mijn project stil. Wat wilde je bereiken?”"

In doubt between C and S: S. Write `$S/k1/marks.json`: `{ "1": "C", "2": "S", ... }`, every number once. Then:

```
node scripts/cold-questions.mjs --score $S/k1/marks.json --key $S/k1/key.json     # the counts, for the table
node scripts/show-questions.mjs  $S/k1/marks.json  $S/k1/key.json                 # the S and V questions, with everything
```

## Step 2. Rewrite every S and V

What goes wrong most, and what to do:

| Fault | Repair |
|---|---|
| It leans on the lesson's story: "uit het voorbeeld", "familie C", "de route", "de vier vaste dingen", "in een ander project" | Put the two facts you need on the card, drop the name |
| A term only the lesson explains: SIPOC, SCQ, %C&A, "bevriezen", "tak", "fasepoort" | Say what it is in a few words, or use the ordinary words and name the term in the feedback |
| "Volgens Block", "volgens de stakeholdermap" as the whole question | Describe the situation and ask what you do; the name goes in the feedback |
| "Welke uitspraken over X kloppen?" without a reason to ask | Say in one sentence what X is or who is asking |
| A match or order question that is only "Koppel elk begrip aan zijn omschrijving" | Say what the things are part of, and ask a real question: "Welke tool past bij welk project?" |
| Note style: colons, bare figures, labels as options | Whole sentences; say what each figure counts |
| The last sentence does not say what to give ("Wat vertelt dat je?", "Wat stel je vast?") | Ask for one thing: a cause, a next step, a sentence to say |

These rules hold for every change:

1. The same question in the same place. Never move, add or remove a question or an option: people's progress hangs on the place.
2. The right answer keeps its meaning and the fact stays true. The other options stay wrong, for the same reason as before. If a question is wrong or has two right answers, do not repair it silently: put it in your report.
3. The scene does not give the answer away.
4. The right option is not the longest or shortest by more than 15 percent.
5. A wrong option has no absolute word when no right one has: altijd, nooit, alle, alles, alleen, precies, elke, elk, steeds, uitsluitend, enkel; always, never, all, every, each, only, exactly, solely, none.
6. A best-answer question (`best`) has "beste" (en: "best") in the question. The feedback says why the best one wins, and when the runner-up would be right.
7. A select-all question ends with "Kies alle juiste antwoorden." ("Select all that apply.").
8. Question about 45 words at most, feedback at most 60. The feedback does not name an option by its letter or place; options are shuffled.
9. English says the same as the Dutch. Write it as English, not word for word.
10. A figure stays the same figure. Reckon a calculation again after you change its text.
11. Not the same scene as a question in `src/content/courses/banks/<module>.nl.js`.

Order questions: never put the order in the stem ("kijk eerst naar X, dan naar Y"). Make each step use the result of the one before ("Deel die uren door 168: dat is de kalenderbezetting"), and merge two steps that can be swapped.
Only when no such chain exists, change the kind (match, select all) at the same place, after checking that progress and the tests do not depend on the kind.

Engineering, questions about a term (goed-in-één-keer, extern werk, DPMO):
- The question asks what the term means or which example fits it: say only what it belongs to ("SMED, een aanpak om sneller om te bouwen, splitst het werk in intern en extern werk"), and give the meaning in the feedback.
- The question asks what you do or conclude with it: say on the card what the term means in a few words ("throughput (prijs min materiaal)").
- Every other term, also in an option, goes into ordinary words; the feedback may name it.

An example with everything (pm.approach.toolchoice#r5):

- Before: "Je legt je keuzematrix voor aan de IT van de klant. Waar gaat het gesprek over?" Right: "Welke eis de keuze heeft beslist".
- After: "Je vergeleek een paar tools in een tabel met eisen en scores, en koos er één. Nu leg je die keuze voor aan de IT-afdeling van de klant. Waar moet het gesprek over gaan?" Right: "Welke eis bij deze keuze de doorslag gaf". Feedback: "Als IT weet welke eis de doorslag gaf, kan ze zeggen of die eis klopt. Over een totaalscore of een aantal tools valt weinig te zeggen, en de voorkeur van je team is voor IT geen argument."

Write the changes in one file and let the script put them in. Do not edit the module by hand.

```js
// $S/changes.mjs   letters: the order in the file, as show-questions prints them; leave out what stays the same
export default {
  'pm.measure.agree#r2': { nl: { q: '...', why: '...', o: { a: '...', d: '...' } }, en: { q: '...', why: '...', o: { a: '...', d: '...' } } },
  'pm.measure.map#c0':   { nl: { q: '...', l: { a: '...' }, r: { a: '...' } }, en: { /* the same fields */ } },   // match: left and right
};
```

```
node scripts/apply-questions.mjs $S/changes.mjs --dry
node scripts/apply-questions.mjs $S/changes.mjs
```

Look at every "look again" line.

## Step 3. Check

```
node scripts/lintquestions.js --list          # must print nothing
node src/content/courses/validate.js          # "all content checks passed"
node --test tests/filmcontent.test.js         # texts a film uses are unchanged
```

If `filmcontent` fails, put that text back as it was and list the question in your report.

## Step 4. Read cold again

```
node scripts/cold-questions.mjs pm.measure --ids $S/ids.json --seed second --out $S/k2 > $S/k2.txt     # ids.json: a list of the changed ids
```

Preferably another agent does this one: the writer knows what was meant. It gets only `k2.txt` and the C, S, V rules above. Everything must be C. Repair what is not, and read those again.

## Step 5. Commit and hand over

`npm test`, then one commit per module: "pm.measure: 70 of 116 questions rewritten so that each stands on its own". Update the table below in the same commit. Report: the counts per level, three before/after examples in Dutch, and the questions you doubt.

A review agent then checks ten changed questions against the old text: same meaning, still true, Dutch and English equal.

## State

Measured 24 December, by one reader, in Dutch. "To repair" is S plus V.

| Module | Questions | To repair | Of which vague | State |
|---|---|---|---|---|
| pm.analyse | 112 | 81 | 23 | done |
| pm.approach | 124 | 42 (another marking of the same sheet: 34) | 12 | done, 40 rewritten |
| pm.intake | 118 | 31 | 2 | done |
| pm.measure | 116 | 70 | 8 | done, 70 rewritten |
| pm.plan | 131 | 53 | 5 | done, 53 rewritten |
| pm.formats | 134 | 30 | 5 | done, 30 rewritten |
| pm.run | 127 | 20 | 0 | done, 20 rewritten |
| pm.land | 114 | 36 | 4 | done, 36 rewritten |
| pm.close | 131 | 26 | 3 | done, 28 rewritten |
| pm.stuck | 138 | 28 | 4 | done, 32 rewritten |
| pm.lead | 135 | 33 | 6 | done, 34 rewritten |

First round, lesson questions: done for all modules (Projects, Speaking, Engineering, Performance data, World money), each with a fresh reader.

First round, practice-test banks: Projects analyse, measure, intake, approach, plan, run, formats, land and close done. The others are being written or read.

**Second round, stricter (24 December, evening).** Merijn met a question that two readers had marked clear and did not understand it (see step 1). The first round judged easy sentences too much. So every module and bank gets a second reading in which the reader writes, per question, one sentence why the answer follows from the card alone. Order: pm.run, intake, plan, stuck, lead; then the other Projects modules, Speaking, Engineering, Performance and World. Until a module has had it, do not call it clear.

Second round, with the four checks and a written proof per question (24 December). "Explanation only" is feedback that did not say why.

| Module | Questions | Not clear | Rewritten | Explanation only |
|---|---|---|---|---|
| pm.run | 127 | 47 | 47 | 17 |
| pm.intake | 118 | 30 | 30 | 8 |
| pm.plan | 131 | 55 | 55 | 7 |
| pm.stuck | 138 | 39 | 39 | 7 |
| pm.lead | 135 | 56 | 56 | 6 |
| pm.consult | 118 | 38 | 40 | 16 |
| pm.negotiate | 118 | 24 | 24 | 11 |
| pm.outside | 128 | 29 | 29 | 25 |
| pm.perform | 80 | 25 | 25 | 12 |
| pm.portfolio | 112 | 30 | 32 | 23 |
| pm.analyse | 112 | 26 | 26 | 0 |
| pm.approach | 124 | 50 | 50 | 8 |
| pm.measure | 116 | 23 | 23 | 1 |
| pm.formats | 134 | 26 | 26 | 6 |
| pm.land | 114 | 18 | 18 | 5 |
| speak.words | 115 | 21 | 21 | 4 |
| speak.structure | 122 | 17 | 17 | 5 |
| speak.talk | 136 | 13 | 13 | 1 |
| speak.pressure | 128 | 30 | 30 | 7 |
| speak.voice | 120 | 14 | 14 | 7 |
| pm.close | 131 | 28 | 38 | 5 |
| pm.agile | 112 | 59 | 75 | 21 |
| pm.scaled | 119 | 109 | 114 | 6 |
| pm.devops | 112 | 95 | 112 | 7 |
| pm.itproject | 116 | 89 | 116 | 7 |
| eng.safety | 138 | 60 | 64 | 21 |
| eng.quality | 133 | 52 | 67 | 21 |
| eng.flow | 133 | 65 | 74 | 10 |
| eng.maintenance | 133 | 53 | 64 | 19 |
| eng.improve | 116 | 72 | 80 | 16 |
| eng.process | 117 | 34 | 43 | 36 |
| eng.spc | 114 | 48 | 63 | 53 |
| eng.reliability | 131 | 42 | 74 | 42 |
| eng.machining | 202 | 61 | 91 | 52 |
| eng.joining | 197 | 45 | 70 | 69 |
| eng.moulding | 211 | 38 | 59 | 42 |
| eng.lines | 201 | 27 | 51 | 40 |
| eng.cost | 115 | 30 | 39 | 15 |
| eng.drawings | 129 | 60 | 76 | 51 |
| eng.mechanics | 126 | 48 | 59 | 38 |
| perf.data | 128 | 24 | 41 | 18 |
| perf.goals (with its bank of 48) | 211 | 134 | 134 | - |
| world.money | 146 | 29 | 39 | 33 |
| eng.fluids | 128 | 33 | - | 46 |
| eng.power | 117 | 26 | - | 43 |
| eng.industry40 | 122 | 22 | - | 36 |
| eng.ot | 122 | 18 | - | 22 |
| eng.cyber | 114 | 13 | - | 26 |
| eng.itbasics | 113 | 15 | - | 31 |
| perf.kpis (29 Dec, lesson questions) | 142 | 67 | 67 | - |
| perf.kpis bank (29 Dec) | 45 | 13 | 13 | - |

After that a fresh reader read all of these again and repaired 64 (first five), 153 (consult to portfolio, of which 99 only the explanation), 62 (analyse to land) and 80 (Speaking). Weakest point in that reading: explanations that repeat the answer.

### The sample

150 questions, drawn at random over all subjects: 102 clear, 37 second reading, 11 vague.

| Subject | Read | Clear | Second reading | Vague |
|---|---|---|---|---|
| Engineering | 55 | 40 | 14 | 1 |
| Projects | 45 | 30 | 10 | 5 |
| Speaking | 20 | 12 | 6 | 2 |
| World | 18 | 12 | 4 | 2 |
| Performance | 12 | 8 | 3 | 1 |

| Level | Read | Clear | Second reading | Vague |
|---|---|---|---|---|
| 1 | 34 | 22 | 9 | 3 |
| 2 | 46 | 32 | 13 | 1 |
| 3 | 39 | 26 | 11 | 2 |
| 4 | 31 | 22 | 4 | 5 |

Questions asked before a lesson (`pre`) are clear in 23 of 25 cases, those asked after it (`recall`) in 67 of 104, practice in 12 of 21. They were written with the lesson's story in mind.

### How many are left

About 2,000 to 2,300 of the roughly 6,500 questions outside the three modules that are done. Projects: 670 to 960 (33 percent in the sample, 47 percent in the four modules read in full). Engineering about 970, Speaking about 235, World and Performance about 45 each. The numbers for Speaking, World and Performance rest on 12 to 20 questions each, so expect them to be off by half. Modules differ a lot: 26 percent in pm.intake, 72 percent in pm.analyse. The banks are not measured.

### pm.measure: the ids to repair

Vague: challenge#c1, capability#r2, vsm#r3, exposes#c1, delivery#r1, agree#r2, vsm#c1, vsm#r2.

Second reading: metrics#p0 #r2 #r3 #c0, agree#r0 #r1 #r3 #r4 #c0 #c1, map#r2 #r3 #c0 #c1, trust#r1 #r3 #c1, capability#p0 #r1 #r3 #r4 #r5 #c0, money#p0 #r1 #r2 #c0 #c1, delivery#r0 #r2 #r3 #c0 #c1, challenge#p0 #r0 #r2 #r3 #c0, little#r1 #r3 #c1, vsm#p0 #r0 #r1 #c0, people#r0 #r1 #r2 #r3 #c0 #c1, exposes#p0 #r0 #r1 #r2 #r3 #c0, plan#r1 #c0 #c1, flowbasics#r2, walk#r2.

With this list you skip step 1 for pm.measure and give the ids to `show-questions.mjs`.

## Not to do

- No automatic check instead of the reading. One on the known words was tried on 262 marked questions: it found 22 of the 129 unclear ones, with 11 false alarms.
- Do not take questions off `STORY_QUESTIONS` in `src/core/levelcheck.js`. The questions on it that now stand on their own (pm.analyse.delivery#r3, pm.analyse.rescope#r3) are for the integrator.


### The cold sample of 25 December

200 questions (seed 20261225) from all modules but the last six: 177 clear, 16 on a second reading, 7 vague. Lesson questions 13 percent not clear, test banks 6 percent. What is left: short questions without a scene, "Wat zeg je?" without a goal, options with a word the question never introduced. Round three goes after those.

### Rounds three and four, and the samples after them (25 and 26 December)

| Sample | Lessons not clear | Banks not clear | All 200 clear |
|---|---|---|---|
| 1, after round two (seed 20261225) | 13% | 6% | 88% |
| 2, after round three (seed 20261226) | 11% | 18% | 87% |
| 3, after round four (seed 20261227) | 6% | 34% | 87% |

Fifty bank questions per sample is few, and each sample has another reader, so read the bank column as "clearly behind", not as a trend.

- Round three read broadly and gave no measurable gain. Round four went only where sample 2 pointed: the five grid modules (one in three not clear, then 5 of 60) and 1,120 very short questions (287 rewritten).
- So: measure first, find the weak group, repair that group, measure again. Do not read everything once more.
- What is left sits in the banks. Their cards hold 85 to 105 words on average, against 50 to 65 in the banks that read well. Rewriting sentences does not help there; the card has to become smaller. A pilot with five banks (power, reliability, fluids, joining, machining) is compared blind with the old version before the others follow.
- Replacing a technical term by a plain word goes too far for a learner who works with engineers. The term stays, with the plain meaning beside it once.

## Sample 5, 26 December: the ruler moved, not the questions

189 of 200 clear against 175 in sample 4, but the same reader also finds 95 percent of sample 4 clear. So no gain can be shown. From now on every measuring reader first marks the fixed sheet in `clear-yardstick.md`, and samples are compared only between readers with about the same count there.

The larger fault now is a question that gives itself away: 18 of 100 lesson questions, 11 of 32 in Projects. The method against it: read the options without the question first; if the right one can be picked, better wrong options are needed.

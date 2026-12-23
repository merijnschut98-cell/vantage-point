# Review of the four new frames (branch sw-frames, 270b983fe)

Reviewed 23 December 2026. Reviewer did not build it. Paths are relative to the worktree.

**Verdict: merge after the diff below.** Stored progress and sync are safe. The pick step is not: it can offer two structures that both fit. That is repaired here, with a test.

## Important

**I1. The pick step marks a defensible answer as wrong.** `src/core/lesson.js:128` draws the two wrong options from all eleven structures. Share of rounds on 270b983fe with at least one wrong option that also fits (500 seeds per prompt; "also fits" is my judgement, listed in `RIVALS`):

| Right structure | Rounds with a second fitting option |
|---|---|
| scqa | 93% |
| loaded | 83% |
| answer | 66% |
| compare | 60% |
| badnews | 58% |
| wsn | 49% |
| prep | 42% |
| ppf | 36% |
| psb | 18% |
| star, story3 | 0% |

Old prompts are affected too:
- f12 "Waar betalen we jou eigenlijk precies voor?" (answer) against the loaded question.
- f25 "een paar goede vrienden of heel veel kennissen" and f07 (prep) against Compare.
- f27, f33 and f21 (what, so what, now what) against bad news and the management update.
- f48 (scqa) against bad news and Compare; the management team asks something in f46 and f50, so "Answer first" fits as well.
- f57 to f62 (bad news) against "Answer first" and what, so what, now what.

Repair: a short list `RIVALS`; two rivals are never offered together. Every structure keeps at least three possible wrong options. The choice for someone with fewer than five frame prompts does not change, because no two of the basic seven are on the list.

**I2. "Bad news" contradicts the lesson.** `speak.words.badnews` allows one short warning sentence before the news. The step label (`src/i18n.js:389` and `:1094`) said "your first sentence", and the coach (`src/core/coach.js:65`) was told "in the first sentence with no run-up", so it would mark down what the lesson teaches.

| | Old | New |
|---|---|---|
| nl step | Nieuws: je eerste zin | Nieuws: voorop, zonder aanloop |
| en step | News: your first sentence | News: up front, no run-up |
| coach | the news itself in the first sentence with no run-up | the news itself in the first sentence, or straight after one short warning sentence such as "I have bad news about the planning", with no other run-up |

## Minor

**M1. "Vraag met een addertje"** (`src/i18n.js:1091`). Dutch knows "er zit een addertje onder het gras"; as the name of a kind of question it is not what a trainer says. A question that carries a judgement or an assumption is a "suggestieve vraag". "Strikvraag" is something else: a question meant to make you give a wrong answer. New: **Suggestieve vraag**. English "Loaded question" is right and stays. The planned lesson `speak.pressure.loaded` is called "Een vraag met een addertje" in the proposal; give it the same name when it is written. This is a judgement on usage, not something I looked up.

**M2. Prompts** (`src/content/prompts.nl.js` and `prompts.en.js`, lines 549 to 572)

| Id | Why | Old | New |
|---|---|---|---|
| f46 | lines and shifts mixed up | nl: twee van de drie lijnen houden het vol, de nachtdienst niet<br>en: two of the three lines keep it up, the night shift does not | nl: twee van de drie diensten houden het vol, de nachtdienst niet<br>en: two of the three shifts keep it up, the night shift does not |
| f47 | fourteen says nothing without the number before | nl: drie maanden daalden ze, maar vorige maand kwamen er veertien binnen, vooral door verkeerde labels<br>en: they fell for three months, but last month fourteen came in, mostly about wrong labels | nl: drie maanden daalden ze, tot vijf, maar vorige maand waren het er veertien, vooral door verkeerde labels<br>en: they fell for three months, down to five, but last month there were fourteen, mostly about wrong labels |
| f48 | promises one minute; the drill gives 30 to 90 seconds by level | nl: Je hebt een minuut bij het MT over de magazijnverhuizing:<br>en: You have one minute with the management team about the warehouse move: | nl: Praat het MT bij over de magazijnverhuizing:<br>en: Update the management team on the warehouse move: |
| f50 | can be read as one mechanic for a whole week | nl: Jij stelt voor om één monteur per week vrij te houden voor gepland werk.<br>en: You propose keeping one mechanic a week free for planned work. | nl: Jij wilt elke week één monteur vrijhouden voor gepland werk.<br>en: You want to keep one mechanic free every week for planned work. |
| f54 | no fact to base the choice on | nl: of de uitval op lijn 4?<br>en: or the scrap on line 4? | nl: of de uitval op lijn 4? Lijn 2 is de bottleneck.<br>en: or the scrap on line 4? Line 2 is the bottleneck. |
| f62 | the first thing operators ask is why, and the prompt does not say | nl: dit kwartaal niet wordt besteld.<br>en: will not be ordered this quarter. | nl: dit kwartaal niet wordt besteld, omdat het budget op is.<br>en: will not be ordered this quarter, because the budget is spent. |
| f64 | nl only | op een administratie | op de administratie |
| f63 to f68 | nl only: quotation marks as in the rest of the Dutch app | ‘ ’ | “ ” |

**M3. "Voor hen"** (`src/i18n.js:1094`): four of the six bad-news prompts are about one person. Old "Gevolg: wat het voor hen betekent", new "Gevolg: wat het voor de ander betekent". English "them" is fine.

**M4. A beginner can still see a new name in a review or a shared link.** `src/core/share.js:47` counts every other prompt as seen, so with fewer than five frame prompts the pick step of a review can offer "MT-update (SCQA)" as a wrong option. Harmless: the prompt itself is one of his own, and after his pick he gets the right structure. Not repaired: it needs `seen` passed through every caller. The builder's test title "a beginner gets only the basic seven, also as wrong options" holds for new prompts only.

**M5. The gate could be changed without a red test.** Setting `NEW_FRAMES_AFTER` to 20 left everything green. One assertion added.

## Checked and right

- **Stored progress.** Old code (bd7cf1981) and new code gave exactly the same state on the same rounds: level, streak, bests, reviews, medals, quests, seen, history. Mastery and the list of due reviews were the same too.
- **The moment they appear.** Five different frame prompts in `seen`, in either language. The four never disappeared again during play or after a merge, because the merge keeps every `seen` key. After a full reset without sync the count starts again, as it should.
- **An older version on the other phone.** It keeps rounds, reviews and `seen` with the new ids, writes them back complete, does not offer them, and "today" and the daily session keep working. A shared link to a new prompt gives no prompt there.
- **Score, daily session, "today".** Unchanged code; "today" gives the same prompt when asked again with the same state.
- **Coach.** Each of the four has a description; a pause is not counted as missing. Nothing new is sent: the same fields, a new value in `frame`.
- **Security.** No innerHTML with stored text on this path (prompt, names and steps go in as text nodes), no new sync field.
- **Steps and order** of the four are right. nl and en ask the same.

## Tests: do they fail when the rule is broken?

Nine deliberate mistakes in a copy: eight were caught, one was not (M5). With the diff all nine are caught, and so are three more: rivals not applied, one rival pair removed, the warning sentence removed from the coach text.

## On screen (360 x 740, Chromium, nl and en, light and dark)

Four structures, each in the pick step, thinking time, recording and result: 64 screens on 270b983fe and 64 with the fixes. Measured on every screen: no sideways scroll, nothing outside the screen, no cut text; every pick button is 44 px high. I looked at 24 of the 128 screenshots myself.

**M6. On the recording screen the Done button can fall below the fold.** With a prompt of five lines or more plus four steps (management update, bad news, most loaded questions) he has to scroll to stop early; the round also stops by itself when the time is up. Not repaired: moving the button changes every drill. The new f50 is short for this reason.

## What was run

- `npm test`: 270b983fe 2646 tests, 2644 pass, 0 fail, 2 skipped. With the diff 2647 tests, 2645 pass, 0 fail, 2 skipped.
- `validate.js` with the diff: all content checks passed.
- Random histories, old code against new, 45 seconds each: 231 histories with 6123 rounds on 270b983fe, 141 histories with 3790 rounds with the code of the diff. Each with two devices (one old, one new) that play on and merge in both directions. No difference and no loss.
- The nine and twelve deliberate mistakes above.
- After the screenshots only f50 was shortened (one sentence, nl and en); tests and validator were run again after that, the screenshots were not.

## Not checked

- A real phone, real speech recognition, a real answer from the coach.
- The live site, Supabase, and the update of the service worker. `CACHE` and `VERSION` are not raised in this commit; that belongs to the push.
- `scripts/shellcheck.sh` and the full browser suites.
- Two basic structures that fit the same prompt (PREP against "Answer first"): that was so before this commit.

## The fixes

```diff
diff --git a/src/content/prompts.en.js b/src/content/prompts.en.js
index 4edc896..d17f0ba 100644
--- a/src/content/prompts.en.js
+++ b/src/content/prompts.en.js
@@ -547,15 +547,15 @@ export default {
     { id: "f43", text: "At the club bar, the parent of a youth player asks how Sunday's match went.", frame: "story3" },
     { id: "f44", text: "Over lunch, a client asks what you'd be doing if you weren't a consultant.", frame: "story3" },
     { id: "f45", text: "Update the management team: lead time went from 12 days to 9, but since the new ERP link it is creeping up again. You want two weeks to fix order entry.", frame: "scqa" },
-    { id: "f46", text: "The management team wants to know how the 5S pilot is going: two of the three lines keep it up, the night shift does not. You want a team leader to walk a weekly round there.", frame: "scqa" },
-    { id: "f47", text: "Brief the management team on complaints: they fell for three months, but last month fourteen came in, mostly about wrong labels. You want to try a scan check.", frame: "scqa" },
-    { id: "f48", text: "You have one minute with the management team about the warehouse move: the plan was on track, but the racking arrives three weeks late. They must choose: postpone, or move in two parts.", frame: "scqa" },
+    { id: "f46", text: "The management team wants to know how the 5S pilot is going: two of the three shifts keep it up, the night shift does not. You want a team leader to walk a weekly round there.", frame: "scqa" },
+    { id: "f47", text: "Brief the management team on complaints: they fell for three months, down to five, but last month there were fourteen, mostly about wrong labels. You want to try a scan check.", frame: "scqa" },
+    { id: "f48", text: "Update the management team on the warehouse move: the plan was on track, but the racking arrives three weeks late. They must choose: postpone, or move in two parts.", frame: "scqa" },
     { id: "f49", text: "Update the management team on the sales office: since two colleagues left, overtime is up by a quarter. You want to simplify quoting first, before anyone is hired.", frame: "scqa" },
-    { id: "f50", text: "The management team asks about maintenance: planned jobs keep slipping, because breakdowns come first. You propose keeping one mechanic a week free for planned work.", frame: "scqa" },
+    { id: "f50", text: "The management team asks about maintenance: planned jobs keep slipping, because breakdowns come first. You want to keep one mechanic free every week for planned work.", frame: "scqa" },
     { id: "f51", text: "The plant manager asks: an extra shift, or a buffer stock before the slowest machine? What do you advise?", frame: "compare" },
     { id: "f52", text: "A team leader is in doubt: the daily start board on paper at the line, or digital on a screen?", frame: "compare" },
     { id: "f53", text: "Your manager asks: do you train all thirty operators at once, or in groups of six at the line?", frame: "compare" },
-    { id: "f54", text: "The client asks: tackle the changeovers on line 2 first, or the scrap on line 4?", frame: "compare" },
+    { id: "f54", text: "The client asks: tackle the changeovers on line 2 first, or the scrap on line 4? Line 2 is the bottleneck.", frame: "compare" },
     { id: "f55", text: "The head of accounts asks: process invoices in one weekly batch, or every day as they arrive?", frame: "compare" },
     { id: "f56", text: "A buyer asks: everything from one cheap supplier, or split between two slightly dearer ones?", frame: "compare" },
     { id: "f57", text: "Tell the project sponsor that the new planning board will go live two weeks late, because the data from the MES is wrong.", frame: "badnews" },
@@ -563,7 +563,7 @@ export default {
     { id: "f59", text: "Tell the head of logistics that the saving in the warehouse will be about half of what your proposal said.", frame: "badnews" },
     { id: "f60", text: "Tell a team leader that Thursday's training is off, because you did not book the room.", frame: "badnews" },
     { id: "f61", text: "Tell the client that last week's analysis of yours is wrong: you left out the night shift.", frame: "badnews" },
-    { id: "f62", text: "Tell the operators that the tool trolley they designed themselves will not be ordered this quarter.", frame: "badnews" },
+    { id: "f62", text: "Tell the operators that the tool trolley they designed themselves will not be ordered this quarter, because the budget is spent.", frame: "badnews" },
     { id: "f63", text: "An operator asks in front of everyone: “So you stand there with a stopwatch to see who can go?” You are timing how long they wait for tools.", frame: "loaded" },
     { id: "f64", text: "A manager says: “Lean is only for car factories, isn't it? So what are you doing in an admin office?”", frame: "loaded" },
     { id: "f65", text: "An engineer asks: “You have never run this machine, so why do you think you know better?” You are there to ask and to measure.", frame: "loaded" },
diff --git a/src/content/prompts.nl.js b/src/content/prompts.nl.js
index b4c9c66..38a9ab3 100644
--- a/src/content/prompts.nl.js
+++ b/src/content/prompts.nl.js
@@ -547,15 +547,15 @@ export default {
     { id: "f43", text: "In de kantine vraagt een ouder van een jeugdspeler hoe de wedstrijd van zondag ging.", frame: "story3" },
     { id: "f44", text: "Tijdens de lunch vraagt een klant wat je zou doen als je geen consultant was.", frame: "story3" },
     { id: "f45", text: "Praat het MT bij: de doorlooptijd ging van 12 naar 9 dagen, maar sinds de nieuwe ERP-koppeling loopt hij weer op. Jij wilt twee weken om de orderinvoer te herstellen.", frame: "scqa" },
-    { id: "f46", text: "Het MT wil weten hoe de 5S-proef loopt: twee van de drie lijnen houden het vol, de nachtdienst niet. Jij wilt dat daar elke week een teamleider een ronde loopt.", frame: "scqa" },
-    { id: "f47", text: "Praat het MT bij over de klachten: drie maanden daalden ze, maar vorige maand kwamen er veertien binnen, vooral door verkeerde labels. Jij wilt een proef met een scancontrole.", frame: "scqa" },
-    { id: "f48", text: "Je hebt een minuut bij het MT over de magazijnverhuizing: de planning was haalbaar, maar de stellingen komen drie weken later. Zij moeten kiezen: uitstellen of in twee delen verhuizen.", frame: "scqa" },
+    { id: "f46", text: "Het MT wil weten hoe de 5S-proef loopt: twee van de drie diensten houden het vol, de nachtdienst niet. Jij wilt dat daar elke week een teamleider een ronde loopt.", frame: "scqa" },
+    { id: "f47", text: "Praat het MT bij over de klachten: drie maanden daalden ze, tot vijf, maar vorige maand waren het er veertien, vooral door verkeerde labels. Jij wilt een proef met een scancontrole.", frame: "scqa" },
+    { id: "f48", text: "Praat het MT bij over de magazijnverhuizing: de planning was haalbaar, maar de stellingen komen drie weken later. Zij moeten kiezen: uitstellen of in twee delen verhuizen.", frame: "scqa" },
     { id: "f49", text: "Praat het MT bij over de binnendienst: sinds twee collega's weg zijn, zijn de overuren met een kwart gestegen. Jij wilt eerst de offertes eenvoudiger maken, voordat er iemand bij komt.", frame: "scqa" },
-    { id: "f50", text: "Het MT vraagt hoe het met onderhoud gaat: geplande beurten schuiven steeds door, omdat storingen voorgaan. Jij stelt voor om één monteur per week vrij te houden voor gepland werk.", frame: "scqa" },
+    { id: "f50", text: "Het MT vraagt hoe het met onderhoud gaat: geplande beurten schuiven steeds door, omdat storingen voorgaan. Jij wilt elke week één monteur vrijhouden voor gepland werk.", frame: "scqa" },
     { id: "f51", text: "De plantmanager vraagt: een extra dienst of een buffervoorraad vóór de traagste machine? Wat raad je aan?", frame: "compare" },
     { id: "f52", text: "Een teamleider twijfelt: het dagstartbord op papier bij de lijn, of digitaal op een scherm?", frame: "compare" },
     { id: "f53", text: "Je manager vraagt: geef je de training aan alle dertig operators tegelijk, of in groepjes van zes aan de lijn?", frame: "compare" },
-    { id: "f54", text: "De klant vraagt: eerst de omstellingen op lijn 2 aanpakken, of de uitval op lijn 4?", frame: "compare" },
+    { id: "f54", text: "De klant vraagt: eerst de omstellingen op lijn 2 aanpakken, of de uitval op lijn 4? Lijn 2 is de bottleneck.", frame: "compare" },
     { id: "f55", text: "Het hoofd administratie vraagt: facturen één keer per week in een blok verwerken, of elke dag meteen?", frame: "compare" },
     { id: "f56", text: "Een inkoper vraagt: alles bij één goedkope leverancier, of verdeeld over twee die iets duurder zijn?", frame: "compare" },
     { id: "f57", text: "Vertel de projectsponsor dat het nieuwe planbord twee weken later live gaat, omdat de gegevens uit het MES niet kloppen.", frame: "badnews" },
@@ -563,13 +563,13 @@ export default {
     { id: "f59", text: "Vertel het hoofd logistiek dat de besparing in het magazijn ongeveer half zo groot wordt als in jullie voorstel stond.", frame: "badnews" },
     { id: "f60", text: "Vertel een teamleider dat de training van donderdag niet doorgaat, omdat jij de zaal niet hebt gereserveerd.", frame: "badnews" },
     { id: "f61", text: "Vertel de klant dat je analyse van vorige week niet klopt: je hebt de nachtdienst niet meegeteld.", frame: "badnews" },
-    { id: "f62", text: "Vertel de operators dat de gereedschapskar die ze zelf hebben bedacht dit kwartaal niet wordt besteld.", frame: "badnews" },
-    { id: "f63", text: "Een operator vraagt waar iedereen bij staat: ‘Dus jij staat met een stopwatch te kijken wie eruit kan?’ Je meet hoe lang ze op gereedschap wachten.", frame: "loaded" },
-    { id: "f64", text: "Een manager zegt: ‘Lean is toch alleen iets voor autofabrieken? Wat moet jij dan op een administratie?’", frame: "loaded" },
-    { id: "f65", text: "Een engineer vraagt: ‘Jij hebt nooit aan deze machine gestaan, dus waarom denk je dat je het beter weet?’ Je komt juist vragen en meten.", frame: "loaded" },
-    { id: "f66", text: "Een teamleider zegt: ‘Het vorige project is mislukt, dus dit is ook weggegooid geld?’ Dat project stopte halverwege, maar de borden uit die tijd worden nog gebruikt.", frame: "loaded" },
-    { id: "f67", text: "Een directeur vraagt: ‘Drie weken rondlopen en nog geen euro bespaard. Doen jullie eigenlijk wel iets?’ Je hebt net de nulmeting af.", frame: "loaded" },
-    { id: "f68", text: "Iemand van planning zegt: ‘Met dat nieuwe bord willen jullie ons zeker de hele dag controleren?’ Het bord laat vastgelopen orders zien, geen namen.", frame: "loaded" },
+    { id: "f62", text: "Vertel de operators dat de gereedschapskar die ze zelf hebben bedacht dit kwartaal niet wordt besteld, omdat het budget op is.", frame: "badnews" },
+    { id: "f63", text: "Een operator vraagt waar iedereen bij staat: “Dus jij staat met een stopwatch te kijken wie eruit kan?” Je meet hoe lang ze op gereedschap wachten.", frame: "loaded" },
+    { id: "f64", text: "Een manager zegt: “Lean is toch alleen iets voor autofabrieken? Wat moet jij dan op de administratie?”", frame: "loaded" },
+    { id: "f65", text: "Een engineer vraagt: “Jij hebt nooit aan deze machine gestaan, dus waarom denk je dat je het beter weet?” Je komt juist vragen en meten.", frame: "loaded" },
+    { id: "f66", text: "Een teamleider zegt: “Het vorige project is mislukt, dus dit is ook weggegooid geld?” Dat project stopte halverwege, maar de borden uit die tijd worden nog gebruikt.", frame: "loaded" },
+    { id: "f67", text: "Een directeur vraagt: “Drie weken rondlopen en nog geen euro bespaard. Doen jullie eigenlijk wel iets?” Je hebt net de nulmeting af.", frame: "loaded" },
+    { id: "f68", text: "Iemand van planning zegt: “Met dat nieuwe bord willen jullie ons zeker de hele dag controleren?” Het bord laat vastgelopen orders zien, geen namen.", frame: "loaded" },
   ],
   captain: [
     { id: "c01", text: "Je linksback is drie weken op rij te laat voor de warming-up en komt binnen als iedereen al aan het rekken is.", constraint: "sbi" },
diff --git a/src/core/coach.js b/src/core/coach.js
index c6edd05..cfcddfa 100644
--- a/src/core/coach.js
+++ b/src/core/coach.js
@@ -62,7 +62,7 @@ const FRAME_EN = {
   story3: 'Hook, Detail, Question back (a short anecdote that ends by inviting the other person in)',
   scqa: 'Situation, Complication, Question, Answer: an update to the management team (a short situation they already accept; what changed; the question or decision that follows; then his advice, stated outright)',
   compare: 'Compare, Contrast, Choose between two options (what both have in common; the difference that decides it; then pick one and give the reason)',
-  badnews: 'Bad news: the news itself in the first sentence with no run-up; a pause; what it means for the listener; what happens next and by when. The news must not be buried or softened away. A pause cannot be seen in a transcript: do not count it as a missing step',
+  badnews: 'Bad news: the news itself in the first sentence, or straight after one short warning sentence such as "I have bad news about the planning", with no other run-up; a pause; what it means for the listener; what happens next and by when. The news must not be buried or softened away. A pause cannot be seen in a transcript: do not count it as a missing step',
   loaded: 'Loaded question: acknowledge what is fair in it; set the false premise straight without repeating the attack; then answer the real question. The listener must hear an answer: dodging, changing the subject or only correcting the premise counts against structure and clarity',
 };
 
diff --git a/src/core/lesson.js b/src/core/lesson.js
index 164b732..8a85de6 100644
--- a/src/core/lesson.js
+++ b/src/core/lesson.js
@@ -22,6 +22,15 @@ export const FRAME_IDS = [...BASIC_FRAMES, 'scqa', 'compare', 'badnews', 'loaded
 export const NEW_FRAMES_AFTER = 5;
 const framesFor = (seen) => (Object.keys(seen).filter((k) => k.startsWith('frame:')).length >= NEW_FRAMES_AFTER ? FRAME_IDS : BASIC_FRAMES);
 
+// Two structures that can both be defended for the same prompt never stand next to each other in the pick step.
+const RIVALS = {
+  scqa: ['wsn', 'psb', 'ppf', 'answer', 'compare', 'badnews', 'loaded'],
+  compare: ['prep', 'answer'],
+  badnews: ['wsn', 'answer'],
+  loaded: ['prep', 'wsn', 'ppf', 'answer'],
+};
+export const rivals = (a, b) => (RIVALS[a] || []).includes(b) || (RIVALS[b] || []).includes(a);
+
 const pickOne = (arr, rng) => arr[Math.floor(rng() * arr.length)];
 
 function shuffle(arr, rng) {
@@ -125,7 +134,7 @@ export function makePrompt(drill, content, rng, seen = {}) {
     case 'frame': {
       const open = framesFor(seen);
       const [f] = pickFresh(content.frames.filter((p) => open.includes(p.frame)), 'frame', seen, rng);
-      const others = shuffle(open.filter((x) => x !== f.item.frame), rng).slice(0, 2);
+      const others = shuffle(open.filter((x) => x !== f.item.frame && !rivals(x, f.item.frame)), rng).slice(0, 2);
       return {
         id: f.seenId, drill, body: f.item.text,
         extra: { frame: f.item.frame, options: shuffle([f.item.frame, ...others], rng) }, seenIds: [f.seenId],
diff --git a/src/i18n.js b/src/i18n.js
index 8b799de..22f8a1a 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -386,7 +386,7 @@ const STRINGS = {
     frameName_badnews: 'Bad news', frameName_loaded: 'Loaded question',
     frameSteps_scqa: ['Situation: what they know', 'Complication: what changed', 'Question: what to decide', 'Answer: your advice'],
     frameSteps_compare: ['Alike: what both do', 'Different: what tips it', 'Choice: which one and why'],
-    frameSteps_badnews: ['News: your first sentence', 'Pause: let it land', 'Impact: what it means for them', 'Next: what you do, by when'],
+    frameSteps_badnews: ['News: up front, no run-up', 'Pause: let it land', 'Impact: what it means for them', 'Next: what you do, by when'],
     frameSteps_loaded: ['Fair: what is right in it', 'Premise: set it straight', 'Answer: say it plainly'],
     drill_yesAnd: 'Yes, and…', drill_listen: 'Listen and respond', drill_expert: 'Expert interview',
     how_yesAnd: 'You’ll hear three ideas. Start every reply with “Yes, and…” and build on the idea. Never block it. 15 seconds each.',
@@ -1088,10 +1088,10 @@ const STRINGS = {
     frameSteps_answer: ['Het antwoord', 'Reden 1', 'Reden 2'],
     frameName_story3: 'Haak, Detail, Vraag terug', frameSteps_story3: ['Haak', 'Eén levendig detail', 'Vraag terug'],
     frameName_scqa: 'MT-update (SCQA)', frameName_compare: 'Overeenkomst, Verschil, Keuze',
-    frameName_badnews: 'Slecht nieuws', frameName_loaded: 'Vraag met een addertje',
+    frameName_badnews: 'Slecht nieuws', frameName_loaded: 'Suggestieve vraag',
     frameSteps_scqa: ['Situatie: wat ze al weten', 'Complicatie: wat er veranderde', 'Vraag: wat er besloten moet worden', 'Antwoord: jouw advies'],
     frameSteps_compare: ['Overeenkomst: wat beide doen', 'Verschil: wat de doorslag geeft', 'Keuze: welke en waarom'],
-    frameSteps_badnews: ['Nieuws: je eerste zin', 'Stilte: laat het landen', 'Gevolg: wat het voor hen betekent', 'Vervolg: wat jij doet, en wanneer'],
+    frameSteps_badnews: ['Nieuws: voorop, zonder aanloop', 'Stilte: laat het landen', 'Gevolg: wat het voor de ander betekent', 'Vervolg: wat jij doet, en wanneer'],
     frameSteps_loaded: ['Terecht: wat er klopt', 'Aanname: zet die recht', 'Antwoord: zeg het gewoon'],
     drill_yesAnd: 'Ja, en…', drill_listen: 'Luister en antwoord', drill_expert: 'Expertinterview',
     how_yesAnd: 'Je hoort drie ideeën. Begin elk antwoord met “Ja, en…” en bouw erop voort. Nooit afkappen. 15 seconden per idee.',
diff --git a/tests/frames.test.js b/tests/frames.test.js
index d366f96..d183366 100644
--- a/tests/frames.test.js
+++ b/tests/frames.test.js
@@ -5,7 +5,7 @@ import assert from 'node:assert/strict';
 import en from '../src/content/prompts.en.js';
 import nl from '../src/content/prompts.nl.js';
 import { STRINGS } from '../src/i18n.js';
-import { FRAME_IDS, BASIC_FRAMES, NEW_FRAMES_AFTER, makePrompt, seededRng } from '../src/core/lesson.js';
+import { FRAME_IDS, BASIC_FRAMES, NEW_FRAMES_AFTER, rivals, makePrompt, seededRng } from '../src/core/lesson.js';
 import { challengePrompt } from '../src/core/share.js';
 import { dueReviews } from '../src/core/spaced.js';
 import { buildCoachRequest } from '../src/core/coach.js';
@@ -21,6 +21,7 @@ const seenFirst = (n) => Object.fromEntries(nl.frames.slice(0, n).map((f, i) =>
 const frameOf = (p) => p.extra.frame;
 
 test('eleven frames: the seven basics and the four added', () => {
+  assert.equal(NEW_FRAMES_AFTER, 5);
   assert.deepEqual(BASIC_FRAMES, BASIC);
   assert.deepEqual(FRAME_IDS, [...BASIC, ...ADDED]);
 });
@@ -47,6 +48,22 @@ test('a beginner gets only the basic seven, also as wrong options, until he has
   }
 });
 
+test('the pick step never offers a second structure that also fits', () => {
+  const RIVAL = { scqa: ['wsn', 'psb', 'ppf', 'answer', 'compare', 'badnews', 'loaded'], compare: ['prep', 'answer'], badnews: ['wsn', 'answer'], loaded: ['prep', 'wsn', 'ppf', 'answer'] };
+  for (const [a, bs] of Object.entries(RIVAL)) for (const b of bs) assert.ok(rivals(a, b) && rivals(b, a), `${a} ${b}`);
+  for (const f of nl.frames) {
+    // Only this prompt is unseen, so it is the one picked.
+    const seen = Object.fromEntries(nl.frames.filter((x) => x !== f).map((x) => [`frame:${x.id}`, 1]));
+    for (let seed = 1; seed <= 40; seed++) {
+      const { options, frame } = makePrompt('frame', nl, seededRng(seed), seen).extra;
+      assert.equal(frame, f.frame);
+      assert.equal(new Set(options).size, 3, f.id);
+      assert.ok(options.includes(frame), f.id);
+      for (const o of options) assert.ok(!rivals(o, frame), `${f.id}: ${o} also fits`);
+    }
+  }
+});
+
 test('after that many frame rounds the four join, also for someone who practised before', () => {
   for (const n of [NEW_FRAMES_AFTER, 44]) {
     const got = new Set();
@@ -107,6 +124,8 @@ test('the coach is told what each added frame asks', () => {
   assert.match(coachText('scqa'), /Situation, Complication, Question, Answer/);
   assert.match(coachText('compare'), /pick one/);
   assert.match(coachText('badnews'), /first sentence/);
+  // The lesson on bad news allows one warning sentence; the coach must not mark it down.
+  assert.match(coachText('badnews'), /or straight after one short warning sentence/);
   assert.match(coachText('badnews'), /pause cannot be seen/);
   assert.match(coachText('loaded'), /must hear an answer/);
 });
```

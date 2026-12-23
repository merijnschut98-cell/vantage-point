# Review: speak.voice, the last ten typed questions turned into taps (commit 8e3c3fce6)

Reviewer: not the writer. Date: 23 December 2026.

**Verdict: send back. Apply the diff below, then it can merge.** One factual error (volume), one key with unnatural Dutch that can read as the opposite (breath), one question too close to an earlier recall (stress), and several that can be answered from the tone or shape of the options.

Limit of this review: I read `git show` first, so I saw the keys before solving. "Solved blind" is therefore not true; I judged each option against the lesson instead.

## Per question

1. **pace: fix.** One defensible key, facts right, explanation teaches. Three distractors said "nothing is lost" and only the key was negative, so it could be picked by tone. The hint's "what do they still have to do" pointed at the only "still busy" option. Overlap with r2, asked just before (the writer's doubt): acceptable. It is the same idea applied to a new case, as the old gap was, and no replacement is needed once the distractors have some pull.
2. **silence: keep, small fix.** The three keys follow from the card (repeat, soften); the other two are right not to count. Overlap with r3 and bank b12 (writer's doubt): acceptable. r3 asks what silence does and b12 matches situations; this one asks the learner to recognise softening in three new wordings. The hint spoke of "the director", who is not in the stem (she comes from the situation below it).
3. **pitch: fix.** Right key. All three distractors said the tone moves, so each contradicted the stem and only the key was left. Two now use "stays" with a movement after it.
4. **stress: replace.** The writer's doubt is justified. r1 (two parts earlier) has the key "a slight rise in pitch and hold the word a little longer"; this question asked for the same two things plus "keep the rest calm", with the card sentence and the voice exercise's own line as the stem. The replacement asks which two words get stress in a new sentence (part "meaning": new or set against; part "bold": at most two). It tests which word rather than how; the how stays in r1.
5. **breath: fix.** Fact right: the diaphragm moves down, the air is in the lungs. But "je buik wijkt" is unnatural and can read as "your belly moves back". Only the key began with the diaphragm dropping, which r1 (asked just before) had just given; one distractor now begins the same way. "Opzij geduwd" in the why is wrong in direction: down and forward.
6. **breathpoints: fix.** Right key, taught. It was the only option that was not negative or odd ("takes no time").
7. **calm: keep, small fix.** Answerable without counting being taught: it only needs "out longer than in" and comparing two numbers; holding does not lengthen the exhale. The overlap with the pre question and r2 (writer's doubt) is acceptable: they give the rule, this one makes him apply it to numbers. It is easy. "Bij wie zit de lange uitademing erin?" is not good Dutch.
8. **volume: fix (fact).** t and k are not made with the lips: t is the tongue tip behind the upper teeth, k the back of the tongue against the palate. "Work on your lips and tongue, as they are what make these sounds" is wrong for exactly these two letters. The key and why now say tongue and loose jaw. The runner-up (breath) may stay as `close`.
9. **finish: keep.** Two of the four pairs can be matched by wording alone (consonant, bar), but the one that matters, tone may fall and volume stays, is what the old gap tested. Close to r3 and b37; acceptable.
10. **presence: fix.** Right idea and a new case against r2 (a good result instead of a shocking number). The options mixed speaking to Marcel ("je") with speaking about him ("zijn einden"), and "zijn opname" for the colleague read as Marcel's own.

The writer's four: calm acceptable, stress too close (replaced), silence acceptable, pace acceptable.

## Stored progress

The claim holds. Practice questions have the ids `<lessonId>#c0`, unchanged. No answer value of a `#c` question is stored: `scheduleRecall` (src/core/course.js) keeps only `#r`, the lesson record keeps `parts[id] = { ts, ok }` and `again = { q, got, lost }` with ids only (src/core/micro.js, `AGAIN_ID` allows `c`). A part already done stays done. A `#c0` waiting in `again.q` comes back in the repeat series as the new question; `seriesOf` matches by id and `flashquiz.js` picks the body from the current `kind`, with no stored `prev` (only pre guesses have one). One already in `got` or `lost` stays settled. Practice tests use the bank, not `#c`. The only effect: someone who had missed the typed question gets 1 XP for the new one in the repeat series, which is as intended.

Note that an own `hint` replaces the automatic hint of `all` (how many are right) and `match` (one pair fixed).

## Checks on a copy with the diff applied

- `git apply --check` on the worktree: applies.
- `node src/content/courses/validate.js`: all content checks passed.
- `node scripts/lintquestions.js`: total 460, speak.voice 0.
- `npm test`: 2636 pass, 0 fail, 2 skipped.

`CACHE` and `VERSION` are not bumped in the commit; that is for the push.

## Fixes (exact old and new text, nl and en)

```diff
diff --git a/src/content/courses/speak/voice.en.js b/src/content/courses/speak/voice.en.js
index 0f198c8..4915b09 100644
--- a/src/content/courses/speak/voice.en.js
+++ b/src/content/courses/speak/voice.en.js
@@ -141,16 +141,16 @@ export default {
       ],
       practice: [
         {
-          hint: 'Sit in your listener’s chair: what do they still have to do at the moment you carry on?',
+          hint: 'Picture yourself listening, wanting to put the new time in your diary.',
           q: 'In an update you give a new start time and go straight on to the next point. What is likely to happen for your listener?',
           options: [
-            'They remember the time better, because your story flows on',
-            'They are still busy with the time while you have moved on',
-            'They take the time in anyway, as long as you speak clearly',
-            'They miss nothing, since they can ask you about it afterwards',
+            'They remember the time better, as it is linked to your next point at once',
+            'They are still busy with that time at the moment you have already moved on',
+            'They miss the time mainly if you do not say it louder than the rest',
+            'They hear the time and will work it out by themselves once you finish',
           ],
-          answer: 'They are still busy with the time while you have moved on',
-          why: 'Hearing is not yet processing. Without a pause the listener has to work on the time while you are already saying the next thing, and speaking clearly does not change that.',
+          answer: 'They are still busy with that time at the moment you have already moved on',
+          why: 'Hearing is not yet processing. Without a pause the listener has to work on the time while you are already saying the next thing. Speaking louder or thinking it over later does not solve that.',
         },
       ],
       situation: {
@@ -631,7 +631,7 @@ export default {
       ],
       practice: [
         {
-          hint: 'Imagine the director hearing each reaction. What would she then think about what you asked for?',
+          hint: 'Imagine you are the one who has to decide. After each reaction, what would you think about what was asked?',
           q: 'You have just made a proposal and nobody says anything. Which reactions make your own proposal smaller? Choose all that apply.',
           kind: 'all',
           options: [
@@ -821,12 +821,12 @@ export default {
           hint: 'For each colleague, separate what is about loud or soft, about fast or slow and about the tone.',
           q: 'Four colleagues give the same update. Which of them speaks in a flat voice?',
           options: [
-            'Rob speaks softly, and his tone moves up and down',
-            'Ilse speaks slowly, and goes higher on what is new',
-            'Daan speaks low, and drops lower where a point is done',
-            'Noor speaks loudly, and stays on almost the same note',
+            'Rob speaks softly; his tone stays the same until the news, then jumps up',
+            'Ilse speaks slowly, with long pauses, and her tone moves up and down',
+            'Daan speaks low and stays low, but drops even lower where a point is done',
+            'Noor speaks loudly and varies her speed, but stays on almost one note',
           ],
-          answer: 'Noor speaks loudly, and stays on almost the same note',
+          answer: 'Noor speaks loudly and varies her speed, but stays on almost one note',
           why: 'Flat is about how little the pitch moves. A soft, slow or low voice can be very lively, and a loud voice can be flat.',
         },
       ],
@@ -995,22 +995,12 @@ export default {
       ],
       practice: [
         {
-          hint: 'Say the sentence aloud and notice what happens before, on and after the bold word.',
-          q: 'In your text, only the word “first” is bold in the sentence “The first is the sensor”. What do you do when you read it aloud? Choose all that apply.',
+          hint: 'First look at what your team already knows before you start to speak.',
+          q: 'Your team knows that a trial was running and that a delivery was planned. You read out: “The trial worked, but the delivery will be later.” You may make at most two words bold. Which ones? Choose all that apply.',
           kind: 'all',
-          options: [
-            'Make a small jump in pitch on “first”',
-            'Read the whole sentence louder than the one before',
-            'Give the word “first” a little more time',
-            'Stress “sensor” just as much, to be on the safe side',
-            'Keep the other words in the sentence calm',
-          ],
-          answers: [
-            'Make a small jump in pitch on “first”',
-            'Give the word “first” a little more time',
-            'Keep the other words in the sentence calm',
-          ],
-          why: 'A bold word gets a small jump in pitch and a little more time. If the rest stays calm, the listener hears the difference.',
+          options: ['“trial”', '“worked”', '“delivery”', '“later”', '“but”'],
+          answers: ['“worked”', '“later”'],
+          why: 'Stress belongs on what is new: that it worked and that it will be later. They already knew about the trial and the delivery. Bold those too and the news stands out less.',
         },
       ],
       situation: {
@@ -1543,12 +1533,12 @@ export default {
           q: 'In low breathing your belly comes out. A colleague says: “So the air goes into your belly.” What really happens?',
           options: [
             'Your diaphragm drops and your belly moves; the air is in your lungs',
-            'Some of the air sinks past your diaphragm and into your belly',
-            'Your belly muscles push forward and in that way draw the air in',
+            'Your diaphragm drops and some of the air sinks with it into your belly',
+            'Your belly muscles push forward and so draw air into your lungs',
             'Your lungs slide down below your ribs and so fill your belly',
           ],
           answer: 'Your diaphragm drops and your belly moves; the air is in your lungs',
-          why: 'The diaphragm is the large muscle under your lungs. When it goes down, your lungs get room and what lies below is pushed aside: that is why your belly comes out.',
+          why: 'The diaphragm is the large muscle under your lungs. When it goes down, your lungs get room and what lies below is pushed down and forward: that is why your belly comes out.',
         },
       ],
       situation: {
@@ -1735,10 +1725,10 @@ export default {
           hint: 'Think about where in the text the silence falls, and what the listener expects at that point.',
           q: 'You marked your breathing places beforehand, each at the end of an idea, and you breathe in calmly there. What does your listener most likely hear?',
           options: [
-            'Doubt, because a stop sounds like searching for your words',
-            'Gasping, because a breath can be clearly heard in a room',
+            'Nothing special: your sentence runs on as if you had not breathed',
+            'A long silence that sounds as if you lost your thread for a moment',
             'A short pause that sounds as if you meant it to be there',
-            'Nothing, because a planned breath does not take any time',
+            'A short pause that mainly shows that you had run out of air',
           ],
           answer: 'A short pause that sounds as if you meant it to be there',
           why: 'A breath where an idea ends sounds like a deliberate pause. It is mainly a breath in the middle of a group that sounds like searching or being out of breath.',
@@ -1917,7 +1907,7 @@ export default {
       practice: [
         {
           hint: 'For each colleague, check which number belongs to which part of the breath.',
-          q: 'Colleagues count their breaths before a meeting. Whose breathing has the long exhale? Choose all that apply.',
+          q: 'Colleagues count their breaths before a meeting. Who is doing the long exhale? Choose all that apply.',
           kind: 'all',
           options: [
             'Sam: in for three counts and out for five',
@@ -2314,11 +2304,11 @@ export default {
             'Work on your throat, as that is where these letters get their shape',
             'Work on your breath, as more air makes a t and k sharp by itself',
             'Work on your nose, as that is where your sound moves forward',
-            'Work on your lips and tongue, as they are what make these sounds',
+            'Work on your tongue and a loose jaw, as your tongue makes these sounds',
           ],
-          answer: 'Work on your lips and tongue, as they are what make these sounds',
+          answer: 'Work on your tongue and a loose jaw, as your tongue makes these sounds',
           close: 'Work on your breath, as more air makes a t and k sharp by itself',
-          why: 'Lips and tongue make the consonants, and a loose jaw gives them room. Throat and nose give the voice its sound, and more air does not sharpen a slack t.',
+          why: 'You make a t with the tip of your tongue just behind your upper teeth and a k with the back of your tongue against the roof of your mouth, and a loose jaw gives the tongue room. Throat and nose give the voice its sound, and more air does not sharpen a slack t.',
         },
       ],
       situation: {
@@ -2906,13 +2896,13 @@ export default {
           kind: 'best',
           options: [
             'Hold on: see whether you keep hearing this over the coming weeks',
-            'Great: his endings are stronger now, so the habit is in place',
-            'Great: a week of daily practice is enough to make this stick',
-            'Hold on: ask a colleague for their recording and compare the two',
+            'Great: your endings are stronger now, so you have the habit',
+            'Great: a week of practice is enough to make this stick',
+            'Hold on: put your recording next to a colleague’s and compare them',
           ],
           answer: 'Hold on: see whether you keep hearing this over the coming weeks',
-          close: 'Hold on: ask a colleague for their recording and compare the two',
-          why: 'One recording depends on the day, the room and the phone. Only when strong endings keep coming back over several weeks do you know that something has changed.',
+          close: 'Hold on: put your recording next to a colleague’s and compare them',
+          why: 'One recording depends on the day, the room and the phone. Only when strong endings keep coming back over several weeks do you know that something has changed. Comparing with a colleague tells you nothing about that.',
         },
       ],
       situation: {
diff --git a/src/content/courses/speak/voice.nl.js b/src/content/courses/speak/voice.nl.js
index ef301a4..8851712 100644
--- a/src/content/courses/speak/voice.nl.js
+++ b/src/content/courses/speak/voice.nl.js
@@ -145,16 +145,16 @@ export default {
       ],
       practice: [
         {
-          hint: 'Kijk vanaf de stoel van je luisteraar: wat moet die nog doen op het moment dat jij doorgaat?',
+          hint: 'Stel je voor dat jij luistert en de nieuwe tijd in je agenda wilt zetten.',
           q: 'Je noemt in een update een nieuwe begintijd en praat meteen door over het volgende punt. Wat gebeurt er waarschijnlijk bij je luisteraar?',
           options: [
-            'Hij onthoudt de tijd beter, omdat je verhaal lekker doorloopt',
-            'Hij is nog met de tijd bezig terwijl jij al verder bent',
-            'Hij neemt de tijd vanzelf op, zolang je maar duidelijk praat',
-            'Hij mist niets, want hij kan het je na afloop even vragen',
+            'Hij onthoudt de tijd beter, omdat je hem meteen aan het volgende koppelt',
+            'Hij is nog met die tijd bezig op het moment dat jij al verder bent',
+            'Hij mist de tijd vooral als je die niet luider zegt dan de rest',
+            'Hij hoort de tijd wel, en verwerkt die later vanzelf als je klaar bent',
           ],
-          answer: 'Hij is nog met de tijd bezig terwijl jij al verder bent',
-          why: 'Horen is nog niet verwerken. Zonder pauze moet de luisteraar de tijd verwerken terwijl jij al het volgende zegt, en duidelijk praten verandert daar niets aan.',
+          answer: 'Hij is nog met die tijd bezig op het moment dat jij al verder bent',
+          why: 'Horen is nog niet verwerken. Zonder pauze moet de luisteraar de tijd verwerken terwijl jij al het volgende zegt. Luider praten of later nadenken lost dat niet op.',
         },
       ],
       situation: {
@@ -643,7 +643,7 @@ export default {
       ],
       practice: [
         {
-          hint: 'Stel je voor dat de directeur elke reactie hoort. Wat denkt zij daarna over wat je vroeg?',
+          hint: 'Stel je voor dat jij degene bent die moet beslissen. Wat denk je na elke reactie over wat er gevraagd werd?',
           q: 'Je hebt net een voorstel gedaan en niemand zegt iets. Met welke reacties maak je je eigen voorstel kleiner? Kies alle juiste antwoorden.',
           kind: 'all',
           options: [
@@ -833,12 +833,12 @@ export default {
           hint: 'Haal bij elke collega uit elkaar wat over hard of zacht, over snel of traag en over de toon gaat.',
           q: 'Vier collega’s geven dezelfde update. Wie van hen praat met een vlakke stem?',
           options: [
-            'Rob praat zacht, en zijn toon gaat op en neer',
-            'Ilse praat traag, en gaat omhoog bij wat nieuw is',
-            'Daan praat laag, en zakt lager waar een punt af is',
-            'Noor praat hard, en blijft bijna op dezelfde toon',
+            'Rob praat zacht: zijn toon blijft eerst gelijk en springt bij nieuws omhoog',
+            'Ilse praat traag, met lange pauzes, en haar toon gaat op en neer',
+            'Daan praat laag en blijft laag klinken, maar zakt nog verder waar iets af is',
+            'Noor praat hard en wisselt van tempo, maar blijft bijna op dezelfde toon',
           ],
-          answer: 'Noor praat hard, en blijft bijna op dezelfde toon',
+          answer: 'Noor praat hard en wisselt van tempo, maar blijft bijna op dezelfde toon',
           why: 'Vlak gaat over hoe weinig de toonhoogte beweegt. Een zachte, trage of lage stem kan heel levendig zijn, en een harde stem kan vlak zijn.',
         },
       ],
@@ -1007,22 +1007,12 @@ export default {
       ],
       practice: [
         {
-          hint: 'Zeg de zin hardop en let op wat er vóór, op en na het vette woord gebeurt.',
-          q: 'In je tekst is in de zin “Het eerste is de sensor” alleen het woord “eerste” vet. Wat doe je als je de zin voorleest? Kies alle juiste antwoorden.',
+          hint: 'Kijk eerst wat je team al weet voordat jij begint te praten.',
+          q: 'Je team weet dat er een proef liep en dat er een levering gepland stond. Jij leest voor: “De proef is gelukt, maar de levering komt later.” Je mag hoogstens twee woorden vet maken. Welke? Kies alle juiste antwoorden.',
           kind: 'all',
-          options: [
-            'Op “eerste” een kleine sprong in toon maken',
-            'De hele zin luider lezen dan de zin ervoor',
-            'Het woord “eerste” iets meer tijd geven',
-            'Voor de zekerheid “sensor” net zoveel nadruk geven',
-            'De andere woorden in de zin rustig houden',
-          ],
-          answers: [
-            'Op “eerste” een kleine sprong in toon maken',
-            'Het woord “eerste” iets meer tijd geven',
-            'De andere woorden in de zin rustig houden',
-          ],
-          why: 'Een vet woord krijgt een kleine sprong in toon en iets meer tijd. Blijft de rest rustig, dan hoort de luisteraar het verschil.',
+          options: ['“proef”', '“gelukt”', '“levering”', '“later”', '“maar”'],
+          answers: ['“gelukt”', '“later”'],
+          why: 'Klemtoon hoort op wat nieuw is: dat het gelukt is en dat het later wordt. Van de proef en de levering wisten ze al. Maak je die ook vet, dan valt het nieuws minder op.',
         },
       ],
       situation: {
@@ -1554,13 +1544,13 @@ export default {
           hint: 'Volg de lucht vanaf je neus. Waar kan ze heen, en wat beweegt er ondertussen?',
           q: 'Bij laag ademen komt je buik naar buiten. Een collega zegt: “Dus de lucht gaat je buik in.” Wat gebeurt er echt?',
           options: [
-            'Je middenrif zakt en je buik wijkt; de lucht komt in je longen',
-            'Een deel van de lucht zakt langs je middenrif tot in je buik',
-            'Je buikspieren duwen naar voren en zuigen zo de lucht aan',
+            'Je middenrif zakt en je buik geeft mee; de lucht komt in je longen',
+            'Je middenrif zakt en een deel van de lucht zakt mee tot in je buik',
+            'Je buikspieren duwen naar voren en zuigen zo lucht in je longen',
             'Je longen zakken onder je ribben uit en vullen zo je buik',
           ],
-          answer: 'Je middenrif zakt en je buik wijkt; de lucht komt in je longen',
-          why: 'Het middenrif is de grote spier onder je longen. Gaat het omlaag, dan krijgen je longen ruimte en wordt wat eronder zit opzij geduwd: daarom komt je buik naar buiten.',
+          answer: 'Je middenrif zakt en je buik geeft mee; de lucht komt in je longen',
+          why: 'Het middenrif is de grote spier onder je longen. Gaat het omlaag, dan krijgen je longen ruimte en wordt wat eronder zit naar beneden en naar voren geduwd: daarom komt je buik naar buiten.',
         },
       ],
       situation: {
@@ -1747,10 +1737,10 @@ export default {
           hint: 'Bedenk waar in de tekst de stilte valt, en wat de luisteraar op dat punt verwacht.',
           q: 'Je hebt vooraf je ademplekken gemarkeerd, steeds aan het eind van een idee, en ademt daar rustig in. Wat hoort je luisteraar dan het meest waarschijnlijk?',
           options: [
-            'Aarzeling, omdat een stop klinkt als zoeken naar je woorden',
-            'Hijgen, omdat een adem in een zaal duidelijk te horen is',
+            'Niets bijzonders: je tekst loopt door alsof je geen adem neemt',
+            'Een lange stilte die klinkt alsof je je tekst even kwijt bent',
             'Een korte pauze die klinkt alsof je die zo bedoeld hebt',
-            'Niets, omdat een geplande adem geen tijd in beslag neemt',
+            'Een korte pauze die vooral laat horen dat je lucht op was',
           ],
           answer: 'Een korte pauze die klinkt alsof je die zo bedoeld hebt',
           why: 'Een adem op de grens van een idee klinkt als een bewuste pauze. Als zoeken of buiten adem zijn klinkt vooral een adem midden in een groep.',
@@ -1929,7 +1919,7 @@ export default {
       practice: [
         {
           hint: 'Kijk per collega welke getallen over welk deel van de adem gaan.',
-          q: 'Collega’s tellen hun adem voor een overleg. Bij wie zit de lange uitademing erin? Kies alle juiste antwoorden.',
+          q: 'Collega’s tellen hun adem voor een overleg. Wie doet de lange uitademing? Kies alle juiste antwoorden.',
           kind: 'all',
           options: [
             'Sam: drie tellen in en vijf tellen uit',
@@ -2326,11 +2316,11 @@ export default {
             'Oefen met je keel, want daar krijgen die letters hun vorm',
             'Oefen met je adem, want meer lucht maakt een t en k vanzelf scherp',
             'Oefen met je neus, want daar gaat je klank naar voren',
-            'Oefen met lippen en tong, want daarmee maak je deze klanken',
+            'Oefen met je tong en een losse kaak, want je tong maakt deze klanken',
           ],
-          answer: 'Oefen met lippen en tong, want daarmee maak je deze klanken',
+          answer: 'Oefen met je tong en een losse kaak, want je tong maakt deze klanken',
           close: 'Oefen met je adem, want meer lucht maakt een t en k vanzelf scherp',
-          why: 'Lippen en tong maken de medeklinkers, en een losse kaak geeft ze ruimte. Keel en neus geven klank, en meer lucht maakt een slappe t niet scherp.',
+          why: 'De t maak je met je tongpunt net achter je boventanden, de k met je achtertong tegen je gehemelte, en een losse kaak geeft de tong ruimte. Keel en neus geven klank, en meer lucht maakt een slappe t niet scherp.',
         },
       ],
       situation: {
@@ -2918,13 +2908,13 @@ export default {
           kind: 'best',
           options: [
             'Wacht even: kijk of je dit de komende weken terug blijft horen',
-            'Mooi: zijn einden zijn nu sterker, dus die gewoonte heeft hij',
-            'Mooi: een week dagelijks oefenen is genoeg om dit vast te houden',
-            'Wacht even: vraag een collega om zijn opname en vergelijk die twee',
+            'Mooi: je einden zijn nu sterker, dus die gewoonte heb je te pakken',
+            'Mooi: een week oefenen is genoeg om dit zo vast te houden',
+            'Wacht even: leg je opname naast die van een collega en vergelijk ze',
           ],
           answer: 'Wacht even: kijk of je dit de komende weken terug blijft horen',
-          close: 'Wacht even: vraag een collega om zijn opname en vergelijk die twee',
-          why: 'Eén opname hangt af van de dag, de kamer en de telefoon. Pas als sterke einden over weken terugkomen, weet je dat er iets veranderd is.',
+          close: 'Wacht even: leg je opname naast die van een collega en vergelijk ze',
+          why: 'Eén opname hangt af van de dag, de kamer en de telefoon. Pas als sterke einden over weken terugkomen, weet je dat er iets veranderd is. Vergelijken met een collega zegt daar niets over.',
         },
       ],
       situation: {
```

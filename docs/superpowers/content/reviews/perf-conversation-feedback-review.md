# Review: perf.conversation C2 `feedback` (task, teamnumbers, nohelp, coach)

22 Dec 2026. Drafts at commit 336a638, nl and en. Read in Dutch as the learner first, then against the proposal, the shared block, the old lesson `pm.perform.coach` and the checklist (rules 1 to 15).

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `task` | **Changes needed** | Clear and useful. One spoken key sounds cold, and one question gives itself away. |
| `teamnumbers` | **Changes needed** | Good route. The chart shows no signal, two questions point at single weeks, the team lead is missing and the captain reads too much into a small count. |
| `nohelp` | **Changes needed** | The strongest idea. The model answer takes a decision that is the manager's. |
| `coach` | **Changes needed** | One carried answer is no longer taught, and two questions come before their teaching. |

All repairs are text, `ask` lists and chart values. No lesson, part, id or slot changes. In the edits, "twice" means the text is both option and answer.

**Checked by script:** the question, teach and `ask` edits below, with the captain scene and pushback model, applied to a copy: `checkParts` has no errors and `lintQuestion` has zero findings on every question in nl and en. The other model and reveal texts and the chart values were not run. The sentences b29 and b30 quote are not touched. The chart was not rendered. Carried `r0` to `r2` of `coach` are identical to the live lesson.

## The seven points

1. **Useful tomorrow?** Yes. The weak sentences are T1, N2 and C5.
2. **Levels.** As proposed, each adds something. The feedback model is linked and not taught. `nohelp` allows stopping.
3. **Law and care, and the line manager.** HR before counting per name is right. The line manager is respected in `task` and `coach`; not in `teamnumbers` (N4) and `nohelp` (H1).
4. **Slots.** `coach`: same four slots, same right answers, nothing appended. Four parts is right: there are four recall slots and the proposal's fifth part adds nothing new. Dropping the term is fine. Dropping the link to leader standard work is not (proposal section 3 says it stays; C6). The two shortest Dutch keys: fix both (C4, C7).
5. **Questions.** Key positions are spread (8, 6, 8, 8 in nl). T1, T2, N2, N3, N5, C1, C2.
6. **Rule for red, chart, pictures.** N1, N2, N3, C3.
7. **nl and en, "Snap ik niet".** Same content except T5. The simpler texts are good.

## Evidence

- **Edmondson (1996).** Not read in the original. Read through a fetch tool that returns extracts: the AHRQ PSNet summary (units with better direction, coaching and relationships had higher medication error rates; detected rates depend "partly" on actual errors and on reporting), and an [AAMC interview with Edmondson](https://www.aamc.org/news/amy-edmondson-psychological-safety-critically-important-medicine): "Maybe better teams don't make more mistakes. Maybe they're more willing and able to talk about them." So it is a suspicion, not a finding (C4).
- **High safety with high standards.** Verified in extracts of Edmondson's own words: the same AAMC interview ("There is no trade-off between high standards and psychological safety") and her [article in strategy+business](https://www.strategy-business.com/article/How-Fearless-Organizations-Succeed) (safety is not a place where people are not expected to keep high standards; leaders "must set high standards"). The lesson sentence can stay. In the README replace `[check]` with these two links.
- **Ivers et al. (2025).** The Cochrane summary page, extracts, confirms individual over team, comparison with top peers or a benchmark, and specific advice.
- **Kluger and DeNisi (1996).** Not reopened.

## The chart and the captain

**Chart: change the values, and keep it without lines.** With limits over these 12 points (71 to 82) the limits are about 67 to 83 and the run is six below and six above. By the module's own rules (a point outside, or eight in a row) that is **no signal**, while the example says it was checked as real (N1). Limit lines would only show that. With new values the step is a signal and the text stays true.

**Captain:** no, it does not teach the right lesson (N2).

---

## `task`

### T1. Important. Practice 1 (Ahmed): "Over jou zeg ik niets" sounds like a refusal
Twice.
- nl: “Kijk even naar het werk: vier van de vijf klussen pasten. Hoe koos je die?”
- en: “Look at the work: four of the five jobs fitted. How did you pick them?”

### T2. Important. Recall 1: only the key uses the stem's numbers
Replace option 3.
- nl: “Twee van de vijf zijn leeg gelaten. Papierwerk is niet echt jouw ding, hè?”
- en: “Two of the five are blank. Paperwork is not really your thing, is it?”

### T3. Minor. Recall 0: the key is the only answer that is not absolute
Replace option 2.
- nl: “Laat het zitten: het schaadt vaker dan het helpt, dus het risico is te groot.”
- en: “Leave it: it does harm more often than good, so it is not worth the risk.”

### T4. Minor. Model answer lectures the team lead ("Jij bent hun teamleider, dus jij zegt het ze")
Model:
- nl: “Zullen we het niet slordig noemen? Daar gaan ze tegenin. Vanochtend lagen er in drie van de acht bakken verkeerde onderdelen. Wil jij ze dat zelf vertellen en vragen hoe het komt? Dan sta ik erbij.” Zo gaat het over de bakken en blijft het van haar.
- en: “Shall we not call it sloppy? They will push back on that. This morning three of the eight bins held wrong parts. Would you tell them that yourself and ask how it happens? I’ll stand with you.” That keeps it about the bins, and it stays hers.

### T5. Minor. nl language
- Pre: "telden veel metingen bij elkaar op" -> "legden veel metingen bij elkaar". Same in teach `harm`: "telden veel onderzoek bij elkaar op" -> "legden veel onderzoek bij elkaar".
- Recall 2 stem: "haalde drie weken na elkaar minder afkeur" -> "had drie weken na elkaar minder afkeur".
- Recall 3, option 3 (twice), to match en: “Bij station 4 lag het gereedschap voor de spoedorder op de vloer.”

## `teamnumbers`

### N1. Important. The chart shows no signal
`feedback.pictures.js`, values:
`[71, 70, 72, 70, 71, 71, 80, 81, 79, 81, 80, 80]`
Averages stay about 71 and 80, so text and alt stay. Over all 12 points the limits are about 70.4 to 80.6, with points outside on both sides.

### N2. Important. Captain scene: a cause is asked for a small count that may be chance
- Scene nl: Nu ben je niet de consultant: je bent aanvoerder van je hockeyteam. Jij telt de tegendoelpunten uit strafcorners. In de laatste zes wedstrijden waren het er 3, in de zes ervoor 7. Een grafiek met grenzen heb je niet. Na de training heb je tien minuten.
- Scene en: Now you are not the consultant: you captain your hockey team. You count the goals conceded from penalty corners. There were 3 in the last six matches and 7 in the six before. You have no chart with limits. After training you have ten minutes.
- Model nl: “Ik tel onze tegengoals uit strafcorners: 3 in de laatste zes wedstrijden, 7 in de zes ervoor. Dat zijn er weinig, dus het kan toeval zijn. Is jullie bij de corner iets opgevallen?” Ik wacht en laat de verdedigers eerst. Dan zeg ik: “Ik blijf tellen, en na de volgende zes wedstrijden kijken we weer.”
- Model en: “I count the goals we concede from penalty corners: 3 in the last six matches, 7 in the six before. Those are small numbers, so it may be chance. Have you noticed anything at the corner?” I wait and let the defenders go first. Then I say: “I’ll keep counting, and after the next six matches we look again.”
- Rubric nl: Vergelijkt met het eigen verleden / Zegt dat het nog te vroeg is om van een verbetering te spreken / Spreekt af wie telt en wanneer jullie weer kijken
- Rubric en: Compares with the team’s own past / Says it is too early to call it an improvement / Agrees who counts and when you look again
- Pushback line 2 nl: Zes wedstrijden zegt niks, we hadden makkelijke tegenstanders.  (unchanged, en too)
- Pushback model nl: Daar heb je een punt: zes is weinig en de tegenstanders kunnen meespelen. Daarom noem ik het nog geen verbetering. Het kost niemand iets dat ik blijf tellen, en over zes wedstrijden weten we meer. Wat voelen jullie zelf bij de corner?
- Pushback model en: You have a point: six is not many and the opponents may play a part. That is why I don’t call it an improvement yet. It costs nobody anything if I keep counting, and in six matches we know more. What do you feel at the corner?
- Pushback rubric nl: Houdt het klein en eerlijk / Geeft toe dat het toeval kan zijn / Vraagt terug naar wat het team zelf merkt
- Pushback rubric en: Keeps it small and honest / Admits it may be chance / Asks back for what the team itself notices

Also add to part `past`, teach block 2 (the rule for red has this case and the lesson does not):
- nl: Heb je geen grafiek met grenzen, of minder dan ongeveer tien weken, dan is het te vroeg om iets te zeggen: spreek af wie de grafiek regelt en wanneer je kijkt.
- en: With no chart with limits, or fewer than about ten weeks, it is too early to tell: agree who arranges the chart and when you look.

### N3. Important. Recall 2 and practice 4 send the crew to single weeks
"Welke week valt jullie het meest op?" asks for a story about one point, against recall 1 and the rule for red.
- Recall 2 key, twice. nl: “Neem even de tijd. Wat zien jullie in deze weken gebeuren?” en: “Take a moment. What do you see happening here?”
- Recall 2 why. nl: Leg je het uit, dan knikken ze. Aandringen voelt als een overhoring en ophangen zegt dat het niet telt. Een open vraag en even wachten geeft hun de eerste zin. en: Explain it and they nod. Pressing feels like a quiz, and pinning it up says it does not count. An open question and a short wait give them the first word.
- Practice 4, option 2 (also in `answers`). nl: “Wat zien jullie over al deze weken heen?” en: “What do you see across these weeks as a whole?”

### N4. Important. The team lead drops out: the consultant agrees actions with his crew
Part `chart`, teach block 2, after "en wie erbij is." / "and who will be there.":
- nl: Vraag hem erbij: het is zijn ploeg, en wat ze willen proberen, moet hij goedvinden.
- en: Ask him to join: it is his crew, and what they want to try needs his yes.

### N5. Important. Practice 1 is asked before it is taught
"What to keep and when to look again" is taught in `try`. Swap: part `doubt` `ask: ['r3', 'c2']`, part `try` `ask: ['r4', 'c1', 'c3']`.

### N6. Minor. The healthcare result is tied to this ten-minute form; "mensen in de zorg" reads as patients
Part `chart`, teach block 2, replace the last paragraph:
- nl: In onderzoek bij zorgverleners hielp cijfers teruggeven meestal een beetje tot matig. Verwacht geen wonder.
- en: In research with healthcare staff, giving people their own figures back usually helped a little to moderately. Do not expect a miracle.

### N7. Minor. Language
- Recall 1 key, twice ("er iets achter zoeken" means suspecting a motive). nl: “Dit is een gewone week voor jullie. We zoeken er geen oorzaak bij.” en: “This is a normal week for you. We don’t need to find a cause for it.”
- Part `try`, teach block 2, nl: "dan hoeft dat niet geforceerd" -> "dwing dan niets af".

## `nohelp`

### H1. Important. The learner takes the number off the board himself
Situation model, twice the manager's call:
- nl: “Ik stel voor het niet vaker te tonen. De meeste late orders komen na drie uur bij de ploeg aan, daar kunnen ze niets aan doen. Mijn voorstel is om het met productie erbij te bespreken en van dit bord te halen. Wilt u dat zo doen? Dan houd ik bij wanneer de orders binnenkomen en laat ik u dat over vier weken zien.”
- en: “I suggest not showing it more often. Most late orders reach the crew after three, and they can do nothing about that. My proposal is to discuss it with production there and to take it off this board. Is that what you want? Then I will track when the orders come in and show you in four weeks.”

Part `stop`, teach block 2:
- nl: Stoppen is een goed antwoord als de ploeg er niet bij kan of het al weet. Zeg dat tegen wie over het bord gaat: “Dit cijfer bespreken helpt niet. Mijn voorstel: van het bord halen en de overdracht veranderen.” Hij beslist. Spreek af wie het doet en wanneer jullie kijken. Beloof er niet meer van dan je weet.
- en: Stopping is a good answer when the crew cannot reach it or knows it already. Tell whoever runs the board: “Discussing this number does not help. I propose we take it off and change the handover.” He decides. Agree who does it and when you look. Do not promise more than you know.

Faded reveal, replace the last sentence:
- nl: Dat stel je voor aan de plantmanager; die beslist.
- en: You propose this to the plant manager, who decides.

### H2. Minor. The improvement project is missing (rule for red, level not good enough)
Part `stop`, add to teach block 1:
- nl: Blijft het niveau te laag en lukt het niet in het gewone werk, dan hoort het in een verbeterproject.
- en: If the level stays too low and daily work cannot fix it, it belongs in an improvement project.

### H3. Minor. Practice 2 has two nonsense options
Replace options 2 and 5:
- nl: Er staat nog geen beloning tegenover / De grafiek van de ploeg hangt te klein aan de muur
- en: There is no reward for the crew yet / The crew’s chart on the wall is too small
- why nl: Een beloning of een groter vel verandert niet wat iemand kan, weet of nog herinnert. De andere drie wel.
- why en: A reward or a bigger sheet does not change what someone can do, knows or still remembers. The other three do.

### H4. Minor. Practice 1: awkward key and a why that does not parse
- Key, twice. nl: “Met namen erbij moet HR eerst meekijken. Wat wil je dat er verandert?” en: “With names on it, HR needs a look first. What do you want to change?”
- why nl: Meewerken of verzachten houdt de namen op de lijst. “Daar worden mensen verdrietig van” wuift hij weg. HR noemen en naar het doel vragen houdt het gesprek open.
- why en: Going along or softening it keeps the names on the list. He can wave off “people will get upset”. Naming HR and asking about the aim keeps the talk open.

### H5. Minor. nl
- Pre key: "en weten wat dan" -> "en weten wat" (twice).
- Recall 3 stem: "Welke ploeg wat doet, verschilt sterk." -> "Het werk van de drie ploegen verschilt sterk."

## `coach`

### C1. Important. The answer of recall 3 is taught nowhere
The old teach text and reveal gave "Wat weten we tot nu toe?"; both lost it. Solved by the teach block in C3.

### C2. Important. Practice 0 and 4 are asked before their teaching
`look` `ask: ['r1']`, `count` `['r0', 'c0']`, `private` `['r2', 'c1', 'c4']`, `try` unchanged `['r3', 'c2', 'c3']`. `c0` still comes before `c1`.

### C3. Important. "No signal, no further questions" leaves out the serious case and the agreed line
Part `try`, teach block 1:
- nl: Spreek één gedrag af, niet vijf. Vaak is dat de eerste vraag bij rood: “Wat weten we tot nu toe?” haalt meer op dan “Wie had er dienst?”. Is er geen signaal, dan is de notitie “binnen de gewone schommeling, deze week geen actie” genoeg. Een ernstig geval of een overschreden afgesproken grens bespreek je wel. Spreek een klein teken af dat jij mag geven en kijk na twee weken samen terug.
- en: Agree one behaviour, not five. Often it is the first question at red: “What do we know so far?” brings in more than “Who was on that shift?”. With no signal, the note “within normal variation, no action this week” is enough. A serious case or a crossed action line is still discussed. Agree a small sign you may give and look back together after two weeks.

### C4. Important. The carried `pre` states Edmondson's explanation as fact
The right option's position stays.
- q nl: In de studie van Amy Edmondson naar verpleegteams in ziekenhuizen meldden de betere teams meer medicatiefouten. Wat vermoedde zij als verklaring?
- q en: In Amy Edmondson’s study of hospital nursing teams, the better teams reported more medication errors. What did she suspect was behind it?
- key, twice. nl: Ze praatten er eerder over, dus kwamen er meer in beeld. en: They were readier to talk about them, so more showed up
- why nl: Het aantal gevonden fouten hangt af van hoeveel er misgaat en van hoeveel er gemeld wordt. Ze vermoedde dat betere teams niet meer fouten maken, maar er eerder over praten. Bewezen is dat niet.
- why en: The number of errors found depends on how many happen and on how many get reported. She suspected that better teams do not make more mistakes but talk about them more readily. It is not proven.

### C5. Minor. Practice 2: filler Dutch ("nog een beetje goed overzichtelijk")
Option 2.
- nl: “Laten we er drie doen, dan blijft het voor jou goed te overzien en mis je niets.”
- en: “Let’s do three, so you can still manage them in the meeting and miss nothing.”

### C6. Minor. The link to leader standard work must stay
Part `try`, add to teach block 2:
- nl: Zet het overleg in zijn vaste rondes: zie Landen (Leiderstandaardwerk en de gembawalk).
- en: Put the review in his fixed rounds: see Land (Leader standard work and the gemba walk).

### C7. Minor. nl recall 3: the key is the shortest
Option 1 only: “Wie had er dienst?” en needs no change.

### C8. Minor. The model answer describes the talk instead of holding it
- nl: Eerlijk? Je maakte duidelijk dat het dringend is. Na die opmerking zei niemand meer iets, ook de teamleider niet, en hij weet misschien waarom de uitval omhoog is. Wat wilde je bereiken? Mijn voorstel: open volgende maand de rode regel met “Wat heb je tot nu toe gevonden?”, en praat deze week onder vier ogen met hem over wat hij nodig heeft.
- en: Honestly? You made it clear this is urgent. After that remark nobody said anything else, the team leader included, and he may know why scrap is up. What did you want to happen? My suggestion: next month, open the red row with “What have you found so far?”, and talk to him one-to-one this week about what he needs.

## Re-review 1 (22 Dec, diff 336a638..b8cbd80)

Scope: the fixes and what they could have broken. Rerun on b8cbd80: `checkParts` has no errors, `lintQuestion` zero findings (nl, en), the b29 and b30 sentences are literal. Chart not rendered.

Verdicts: `task` Approve, `teamnumbers` Approve, `nohelp` Approve, `coach` Approve. Nothing Important is open; the items below are Minor.

**Checked.**
- All findings are applied.
- Numbers: chart values, "around 71%" and "around 80%", the alt text, "week 7", "70 in week 4" and the README sum (906, limits 70.4 and 80.6) agree. No 68 is left.
- `nohelp` recall 4: the proposing answer is still clearly the best one. Practice 1 nl and en: the quoted words are a literal part of the option.
- `coach`: recall 3 is taught, `c0` and `c4` come after their teaching, the link is back. `r0` to `r2` are identical to the live lesson; `pre` and `r3` keep slot, position and right answer.
- The consultant now proposes and the team lead or manager decides, apart from the gist (O5).

### Open (all Minor)

O1. `nohelp` recall 4: only the key "proposes", and the English says "propose" twice.
- Option 2. nl: Voorstellen dat de ploeg wekelijks toch een actie verzint. en: Propose that the crew comes up with a weekly action regardless
- Key, twice, en only: Propose stopping here, with the reason, and changing the work

O2. `teamnumbers` part `chart`, teach block 2: "Vraag ... Vraag hem erbij" (my own text). Replace the first two sentences with one:
- nl: Vraag de teamleider vooraf of het uitkomt, wie erbij is en of hij zelf meedoet: het is zijn ploeg, en wat ze willen proberen, moet hij goedvinden.
- en: Ask the team lead beforehand whether the moment suits, who will be there and whether he will join: it is his crew, and what they want to try needs his yes.

O3. `nohelp` faded reveal says "you propose" twice (my own text). Whole reveal:
- nl: De ploeg kan er niet bij: de orders komen te laat bij hen aan. Vaker tonen helpt niet. Je stelt de plantmanager voor het cijfer te bespreken met productie erbij, of de ploeg een cijfer te geven dat zij wel raken, zoals de tijd van binnenkomst tot vertrek. De plantmanager beslist.
- en: The crew cannot reach it: the orders arrive too late. Showing it more often will not help. You propose to the plant manager that the number is discussed with production present, or that the crew gets a number it does affect, such as the time from arrival to departure. The plant manager decides.

O4. `coach` model answer: "met hem" / "to him" is unclear when said to the plant manager (my own text).
- nl: "onder vier ogen met hem" -> "onder vier ogen met je teamleider"
- en: "talk to him one-to-one" -> "talk to your team leader one-to-one"

O5. `nohelp` gist still has the learner stop and change the work.
- nl: Verandert er niets, zoek dan eerst waarom, en durf voor te stellen te stoppen of het werk te veranderen.
- en: If nothing changes, find out why first, and dare to propose stopping or changing the work.

O6. `coach` part `try`, teach block 2: the leader standard work sentence hangs on the Edmondson paragraph. Put `\n\n` before "Zet het overleg" / "Put the review".

O7. README, Edmondson (1996) row: "the reviewer read an AAMC interview" -> "the reviewer read extracts of an AAMC interview".

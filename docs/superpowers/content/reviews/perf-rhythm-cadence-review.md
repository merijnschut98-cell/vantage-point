# Review: perf.rhythm R1 `cadence` drafts (commit 2360ffa), 22 Dec

| Lesson | Verdict |
|---|---|
| perf.rhythm.meetings | Approve (minors) |
| perf.rhythm.cadence | Changes needed |
| perf.rhythm.followup | Changes needed |
| perf.rhythm.calendar | Changes needed |

What holds: each level adds to the one below; `checkParts` is clean; picture labels occur in the text; no new calculation and no typed answer; nl and en say the same; the "Snap ik niet" texts are simpler. Carried slots: recall 0 to 3 of `cadence` keep their slot, question and key (line manager, cost per connection, actions first, 10 person-hours), so progress still tests the same thing. Border with `pm.formats.governance`: respected (`calendar` names the question and links). Working hours: names HR, no legal claim, and the HR question has no wrong-but-defensible option. "Not proven" is said where it applies.

Replacement questions were run through `lintQuestion`: zero findings. Text replacements in blocks were applied to a scratch copy: `checkParts` stays clean.

## meetings (all Minor)

### M1 pre option 4 is a straw man
- nl: "Het overleg duurt zo lang dat de managers afhaken"
- en: "The meeting runs so long that the managers stop coming"

### M2 recall 4 key is not natural ("Morgen redden", "Save tomorrow"). Option 3 and `answer`
- nl: "De levering van morgen naar de dag, de herhaling naar de week"
- en: "Tomorrow’s delivery to the daily, the repeat to the weekly"

### M3 situation pushback model: a rare serious outage would wait for the month
- nl: "Je hoort het wel: wat vaak terugkomt, zie je in de maand." -> "Je hoort het wel: iets ernstigs meldt de ploeg je dezelfde dag, en wat terugkomt zie je in de maand."
- en: "You will hear it: what keeps coming back shows up in the month." -> "You will hear it: the team tells you anything serious the same day, and what keeps coming back shows up in the month."

## cadence

### I1 (Important) practice 0 is bank item b34 in another coat
b34 (which moves into this module's test) asks about satisfaction from a twice-yearly survey discussed daily; c0 asks about satisfaction measured quarterly discussed every morning, with the same key. No lesson question may appear in a test. New c0, testing the other direction:

nl:
- q: "Een maakbedrijf bekijkt ongeplande stilstand alleen in het maandoverleg. Stilstand komt elke dag voor en de ploeg kan er meestal zelf iets aan doen. Wat stel je voor?"
- options: "In het maandoverleg houden, want daar zit het management erbij" / "Elke dag aan het bord bekijken, en per maand de trend" (key) / "Eens per week in het afdelingsoverleg, als gulden middenweg" / "In het maandrapport alle stilstanden per dag laten uitsplitsen"
- why: "Een cijfer bekijk je ongeveer zo vaak als het verandert en iemand erop kan handelen. Elke dag kan de ploeg iets doen; de maand laat zien of het beter wordt. Een uitgebreider rapport komt nog steeds weken te laat."

en:
- q: "A manufacturer looks at unplanned stops only in the monthly review. Stops happen every day and the team can usually do something about them itself. What do you propose?"
- options: "Keep it in the monthly review, because management sits there" / "Look at it daily at the board, and at the trend monthly" (key) / "Once a week in the department meeting, as a middle way" / "Have the monthly report split the stops out by day"
- why: "You look at a number about as often as it changes and someone can act on it. Every day the team can do something; the month shows whether it gets better. A fuller report still comes weeks too late."

### M4 (Minor) the three key-length cues (keys unchanged)
- nl recall 0, option 3: "De hoogste manager die er iedere week zonder uitzondering bij kan zijn"
- nl recall 2, option 2: "De nieuwe cijfers van de periode sinds het vorige overleg"
- en pre, option 2: "The dashboard licence runs out and nobody renews it"
The nl/en pairs still say the same.

### M5 (Minor) the worked example interrupts itself
It tells one story only if it opens as a repair; the inserted sentence sits between two facts. Replace the first paragraph (the rest stays). The example carries no progress and no bank quote.
- nl: "Verzonnen voorbeeld van herstellen. Bij een onderdelenfabrikant heb je een wekelijks KPI-overleg opgezet. Je zit het zelf al acht weken voor en werkt elke maandagochtend de spreadsheet bij. Zo hoort het niet: de productiemanager had vanaf het begin moeten voorzitten. Hij is erbij en vindt het wel goed zo. Over vier weken loopt je opdracht af."
- en: "Made-up example of putting things right. At a parts manufacturer you set up a weekly KPI review. You have chaired it yourself for eight weeks and you update the spreadsheet every Monday morning. That is not how it should be: the production manager should have chaired from the start. He attends and is happy as it is. Your contract ends in four weeks."

### M6 (Minor) the card in part `stops` now gives recall 3 away
As a micro part the question follows the card that states 15 minutes, eight people, 10 hours. Replace that sentence:
- nl: "Reken de kosten eerlijk uit: minuten, mensen en keren per week. Het overleg moet meer opleveren dan die tijd waard is."
- en: "Count the cost honestly: minutes, people and times a week. The meeting must bring more than that time is worth."

### M7 (Minor) situation model describes the answer instead of giving it (carried text, no progress tied)
- nl: "Dank je, fijn om te horen. Alleen: als de analyse van mij komt, hangt het overleg van mij af. Kan een van je analisten het nu overnemen, terwijl ik er nog ben? De komende twee maandanalyses doen we samen, daarna doet zij het alleen en kijk ik mee. De afdelingshoofden blijven hun eigen overleg voorzitten, en wij tweeën praten over drie maanden even bij."
- en: "Thank you, good to hear. Only, if the analysis comes from me, the routine depends on me. Could one of your analysts take it over now, while I am still here? We do the next two monthly analyses together, then she does it alone and I review. The department heads keep chairing their own reviews, and you and I check in three months from now."

### M8 (Minor) recall 4 is appended although the old lesson taught it
Checklist rule 7. Learners who passed get no review box for r4. Keep the question as practice instead and merge parts `chair` and `exit`: move it to `practice` as the fifth question (c4); part `chair` gets teach = [the two present `chair` blocks joined with "\n\n", the `exit` block], why = [the first `chair` why, the `exit` why], simpler = [the `chair` simpler, the `exit` simpler], the `exit` example, ask ['r0','c2','c4']; remove part `exit`; index count of recall questions 4. No new text.

Outside this draft: `pm.formats.governance` says to hand over the chair after two or three meetings, this lesson says a line manager chairs from the start. One is about project meetings, one about operations; worth one sentence when the module is wired.

## followup

### I2 (Important) part `done`, why[1] is a note about the lesson, not a reason
- nl: "Zonder die stap weet je niet of het idee klopte, en leer je niets voor de volgende actie."
- en: "Without that step you do not know whether the idea was right, and you learn nothing for the next action."

### M9 (Minor) recall 0: only the two keys contain numbers. Options 1 and 5
- nl: "“De nieuwe instructie hangt sinds 3 mei bij vijf machines.”" / "“Twaalf monteurs hebben de uitleg gehad en ervoor getekend.”"
- en: "“Since 3 May the new instruction hangs at five machines.”" / "“Twelve fitters have had the explanation and signed for it.”"

### M10 (Minor) practice 1: the key is the only option with the card phrase. Option 4
- nl: "Nog niet te zeggen, dus open laten tot iemand erover begint"
- en: "Cannot tell yet, so leave it open until someone brings it up"
- why, add: nl "Open laten zonder naam en datum komt niet terug." / en "Leaving it open without a name and date does not come back."

## calendar

### I3 (Important) part `proposal`, why[1] is the writer's own note
"Zo houd je deze les bij het ene besluit..." speaks about the lesson.
- nl: "Wil je meteen ook overleggen schrappen, dan krijg je discussie over alles en blijft het ene besluit liggen."
- en: "If you also try to cut meetings straight away, you get an argument about everything and the one decision stays put."

### I4 (Important) recall 3 rests on a Thursday meeting the learner has not heard of
It first appears in the example of the next part. Stem only; options unchanged:
- nl: "Elke donderdag, een dag nadat de cijfers klaar zijn, is er al een planningsoverleg met de manager. Toch wil hij voor extra diensten een nieuw wekelijks overleg. Wat stel je voor?"
- en: "Every Thursday, a day after the numbers are ready, there is already a planning meeting with the manager. Still he wants a new weekly meeting for extra shifts. What do you propose?"

### I5 (Important) situation rubric line 1 cannot be understood, and the learner scores himself on it
"Benoemt dat het besluit na de drukke week begint te tellen" / "Names that the decision starts to count after the busy week".
- nl: "Benoemt dat er pas besloten wordt als de drukke week al loopt"
- en: "Says that the decision is only made once the busy week is running"

### M11 (Minor) sales and operations planning: there is a better source
Peer reviewed, read in the accepted manuscript: Dreyer, Kiil, Dukovska-Popovska and Kaipia (2018), IJPDLM 48(2):114-138, https://doi.org/10.1108/IJPDLM-01-2017-0018. It describes five activities, a pre-meeting and an executive S&OP meeting, and states that monthly is the most common frequency (citing Lapide 2005, Grimson and Pyke 2007, Ivert et al. 2015). It supports the description, not an effect on results. So "onderzoek is het niet" can go. Part `fixed`, teach[1], second paragraph:
- nl: "Sommige bedrijven hebben ook een vaste cyclus, meestal per maand, om vraag en productie op elkaar af te stemmen, met aan het eind een overleg van de directie. Dat heet sales- en operationsplanning. Zo beschrijft de vakliteratuur het; bedrijven richten het verschillend in."
- en: "Some companies also have a fixed cycle, usually monthly, to match demand and production, ending in a meeting of senior management. It is called sales and operations planning. That is how the research literature describes it; companies set it up differently."
Update the S&OP row in the README (and proposal section 5) to this source, strength B for the description.

### M12 (Minor) recall 1: "Wanneer laat je het besluit vallen?" can read as dropping it
- nl stem, last sentence: "Wanneer moet het besluit genomen worden?" (en fine)

### M13 (Minor) recall 0 key: "diensten" alone reads as services, and "by whom" from the card is missing
- nl option 4 and `answer`: "“Extra diensten voor mei besluit jij nu in mei; dat moet in april.”"
- en: "“You now decide May’s extra shifts in May; that has to be April.”"

### M14 (Minor) language
- part `agree`, teach[1]: nl "Extra diensten raken ook werktijden. HR, de personeelsafdeling, weet of daar regels of inspraak bij horen. Vraag het na, maar geef er zelf geen oordeel over." / en "Extra shifts also touch working hours. HR, the personnel department, knows whether rules apply or staff have a say. Ask them, and give no judgement of your own."
- part `month`: "Het groepsrapport gaat naar de groep waar het bedrijf bij hoort." -> "Het groepsrapport gaat naar het moederbedrijf." / "The group report goes to the parent company." (term `Groepsrapport`: "Het rapport dat een bedrijf aan zijn moederbedrijf stuurt." / "The report a company sends to its parent company.")

## Re-review 1 (diff 2360ffa..4459fda)

Scope: the fixes and what they could have broken. Rerun on 4459fda: checkParts clean for all four lessons (nl, en), lintQuestion zero findings on every question. I did not render pictures; cadence.pictures.js is unchanged and has no key for the removed part.

Verdicts: meetings Approve, cadence Approve, followup Approve, calendar Changes needed.

### Fixes checked
I1 to I5 and M1 to M14 are applied. cadence: 4 parts, 4 recall, 5 practice. Each question is taught in or before its part (often: r1, c0; agenda: r2, c1; chair: r0, c2, c4; stops: r3, c3). The merge of `exit` into `chair` still reads as one story: how often, what agenda, who chairs and how you hand over, when it stops. Recall 0 to 3 keep slot, question, right answer and position; only the wrong options named in the README changed.

Practice 0 against the bank: no item in banks/pm.perform (b34 to b39 included) or the other pm banks asks about a daily number stuck in a monthly review. b34 is the reverse case (slow number, asked daily) with another scene.

Sales and operations planning: I read only parts of Dreyer et al. (accepted manuscript): title, the start of the abstract, the start of the theoretical framework, and the sections on the S&OP process and its setup parameters, plus keyword hits. Not the whole paper, and not the sources it cites for "monthly". The text claims no more than those parts say: a process ending in an executive meeting, most often monthly, adapted by some (food producers). It describes practice; it shows no effect on results.

### Open

O1 (Important, calendar recall 3; caused by my own I4 text). Only the key repeats the stem's "planningsoverleg" and "donderdag", so it can be picked without thinking. Replace options, close and why (key unchanged; lint zero findings).

nl options
- “Start het nieuwe overleg op donderdag, als proef van drie maanden.” (also `close`)
- “Laat dat overleg zoals het is en beslis dit in de maandreview.”
- “Zet het als vast punt in het planningsoverleg van de donderdag.” (key)
- “Laat de planner dit donderdags zelf beslissen.”

nl why: Een proef met een eindpunt is netjes, maar kost elke week extra tijd terwijl er al een overleg op het goede moment is. De maandreview helpt niet: die valt pas als de maand al loopt.

en options
- “Start the new meeting on Thursdays, as a three-month trial.” (also `close`)
- “Leave that meeting as it is and decide this in the monthly review.”
- “Put it as a fixed point in the planning meeting on Thursday.” (key)
- “Let the planner decide this on Thursdays.”

en why: A trial with an end point is neat, but costs extra time every week while a meeting at the right moment already exists. The monthly review does not help: it comes when the month is already running.

O2 (Minor, proposal.md, evidence table). "Accepted manuscript read by the reviewer" overstates it. Write: "Parts of the accepted manuscript read by the reviewer (process description and setup parameters)". The README line "Source as read by the reviewer" gets the same words.

O3 (Minor, cadence practice 0, nl; my own text). The key is the shortest (53 against 62, 59, 62). A weak cue. Option 1 becomes: "In het maandoverleg houden, daar zit het management" (lengths 51/53/59/62). en needs no change.

O4 (Minor, meetings part `decides`, nl; missed in my first review). The lesson title in perf.goals is "Met één team door 4DX". Write: "Die staan in Doelen en targets (Met één team door 4DX en Een kleine OKR-set schrijven)."

O5 (outside the draft, pm.formats.governance, part `chair`). A real contradiction for a learner: that lesson hands over a weekly meeting after two or three times; `cadence` calls chairing a weekly KPI review yourself wrong. Change the live lesson, which states its rule without a scope; its questions stay valid. Add to teach block 1, after "met jou als coach." / "with you as coach.":
- nl: Dit geldt voor een overleg dat jij zelf leidt, zoals in een project; een prestatieoverleg van de lijn zit de lijnmanager vanaf de eerste keer voor.
- en: This is for a meeting you lead yourself, as in a project; the line manager chairs a performance review of the line from the first time.

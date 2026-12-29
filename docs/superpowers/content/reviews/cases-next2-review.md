# Review of hard cases, second round (24 December 2026)

New: `pm.case.overdracht`, `eng.case.proefje` (nl and en), full review. Earlier: `eng.case.ovenlager` steps 3 and 4 and `pm.case.golive` steps 1, 3 and 4, a blind look at the eight options the first reviewer rewrote. All four hold after the fixes below, which are in the files.

## 1. Blind tier check

Tiers were written down before the tiers, reasons and endings were opened.

| Case | Options | Same | How blind |
|---|---|---|---|
| Friday you leave (overdracht) | 20 | 20 | partly |
| Their idea or your figures (proefje) | 19 | 19 | partly |
| Oven bearing, steps 3 and 4 | 8 | 8 | fully |
| Go-live, steps 1, 3 and 4 | 12 | 12 | fully |

**Partly blind, a mistake of the reviewer.** For the two new cases the script also printed the debrief, which says per step what was wise, and the option letters. The best option has the letter a (or a and b) in all four cases. So 39 of 39 is weak evidence. For the other two cases the script was repaired first: no debrief, no letters, shuffled. There 20 of 20 counts, the eight rewritten options included; no option there was changed.

## 2. The cloth test (proefje, step 3)

The writer's doubt was right. A cloth is an accepted check for oil or water in air used for coating (ASTM D4285), but not the way the draft did it. The method says: blow the condensate out first, test after the separators and close to the use point, fix the cloth to something rigid, at least one minute, nobody in the air stream. Straight at start-up the cloth only shows the weekend's condensate.

The test stays and is now fair: it asks whether water gets past the filter. Water in the bowl is water the filter caught. Jelle's bet had no outcome in the draft; it now has one at step 4 (first blast wet, dry after blowing through, not everyone convinced), by a flag with a line and no ending.

Source for the method: the full text of the 1983 edition (reapproved 1999). A 2024 edition exists and was not opened. The case names no standard.

## 3. Other findings, all fixed

### Proefje

1. "Wet paint" in a powder coating shop: powder melts. And no source opened names water by itself as a cause of craters; they name oil. The opening and step 1 now claim only that.
2. Step 4: after "both at once" the text said Rob gave two Mondays and then that he gave a second one. One sentence now fits every path.
3. Step 5: the reasons said Jelle's test "ruled out" the water and that the explanation of the bath "is right", while step 4 teaches that one Monday proves nothing. The reason now gives the fact: water in the bowl and still 3 percent.
4. The debrief said that the hour and the water separate the two ideas. The answers show the opposite (settled in section 7).
5. Language: "op de rek", "wat het bad is"; English "the board" for the directors, "hanging hooks", "think along".

### Overdracht

6. Ending `klaar` had 85 percent in the quarterly figures, also after the dip was solved at step 5. Thomas now sees the weeks of 88 percent.
7. The default ending named the planning sheet, which is gone for whoever replaced it with a list.
8. Step 4 spoke of a final presentation that exists on one path only, and of an afternoon for work that starts at 10:00.
9. Step 3: the reason leaned on Marieke's lack of time, which you know only if you asked at step 2.
10. Step 5: the paid hour had the agreement of Joris only; Thomas pays.
11. Language: "Marieke krijgt een agenda", a binder that "fills" something.

### Oven bearing

12. Step 3, one reading a day: "you agree no stop value" was untrue for whoever agreed one at step 1. The reason is now that one reading a day is too few, also with a limit.

## 4. Why the best one is best

Where best and ok are close, both stay. The reason of the best option (in some steps of the ok one) now says why it wins here and when the other would be right: overdracht steps 1, 3, 4, 5; proefje steps 1, 3, 4, 5; oven steps 3, 4; go-live steps 1, 3, 4.

## 5. The six rules

- Every path was walked by script (1920 and 1440): which lines and endings come together. Nothing harmful is right on an earlier path.
- Safety: the cloth is fixed and hands stay out of the air stream.
- Numbers: 8 percent lies inside 6 to 12, 3 below it. Four half days in six weeks fit one day per two weeks.
- The cap of two endings hides one in 10 percent (overdracht) and 8 percent (proefje) of the paths.
- Always the longest or shortest option: 70 at most; random picking gives 60 to 63.

## 6. Facts

Opened on 24 December 2026: Gema and PCI (rag over the outlet, for oil only), Schoff (craters), ASTM D4285 scope page and the older full text, Powder Coated Tough (bath temperature; compressed air and craters), ChemQuest (craters, pretreatment), IHI (predict, test small), APM (an owner who is not ready lowers the benefits), and the lessons named in sources.md. All support the claim beside them after the changes.

## 7. Second round: a truly blind reader (24 December)

Another reader judged both new cases without tiers, letters or debrief. All eight best answers in the steps with one pick matched. Both steps with two picks did not, and the reader was right:

- **Proefje step 2.** Best are now the water (b) and the bath log (d); the hour (a) is ok. Each best question can sink one idea. The hour cannot choose: a cold bath and water that stood all weekend both give a bad start.
- **Overdracht step 2.** Best are now what only you do (a) and her time (c); whether she ever chaired the review (b) is ok. The opening already says you chaired it. Nobody has seen her lack of time, and Thomas can solve it the next day.

Also changed, nl and en:

- Overdracht step 5: the best option itself now goes through Joris and Thomas. Flag `nazorg` says at step 5 that the four sessions are used up.
- Overdracht: the target is 92 percent. Thomas pays the four half days from his department budget, and the reason says why that is possible when the project budget is gone.
- Overdracht step 4: coaching won in steps 1, 4 and 5 and could be guessed. The runner-up now builds the simple list together with Yasmin, so it also hands over. The best one still wins: no calculation is lost and nothing is rebuilt a day before you leave.
- Proefje: what is counted, over six weeks; today's doors; the bath at temperature at the start; concentration and rinsing already checked; Jelle names water and oil. The filter "did not help", which does not prove clean air, and neither does a dry cloth.
- Dutch: the listed sentences, and "productietijd".

The lists after the opening have headings in the app (`caseKnown`, `caseUnknown` in `src/ui/casescreen.js`).

## 8. Still open

- Another blind look: proefje step 5, "Jelle tells what his test showed" and "use your chart to show why the bath was suspect". Reworded by this reviewer; the choice itself is the same.
- Overdracht step 4, the list built with Yasmin: changed in meaning, not yet judged blind. The new tiers at step 2 of both cases follow the blind reader.
- A powder coater has not read proefje. An hour of extra heating for the bath and Monday condensate in the tank are believable story data without a source.

## For the next writer and reviewer

1. Give the best option a different letter in each step.
2. A blind script prints the opening, the cast, the scenes and the options, and nothing else.
3. A bet or test inside a story needs an outcome on the screen.

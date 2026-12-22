# perf.conversation C2 drafts (22 Dec): "Feedback op resultaat / Feedback on results" (`feedback`)

Draft only, not registered in the app. Files: `feedback.nl.js`, `feedback.en.js` (same shape), `feedback.pictures.js`. No bank items.

| Level | Lesson | From | Parts | Recall / practice | Teaches that the level below does not |
|---|---|---|---|---|---|
| Basis | `perf.conversation.task` | new | 4 | 4 / 3 | feedback can harm; work against person, for praise too |
| Werkkennis | `perf.conversation.teamnumbers` | new | 5 | 5 / 5 | ten minutes with a team and its own chart |
| Gevorderd | `perf.conversation.nohelp` | new | 5 | 5 / 4 | four reasons nothing changes, and stopping |
| Expert | `perf.conversation.coach` | `pm.perform.coach` | 4 | 4 / 5 | the leader whose reaction decides whether red is reported |

## Choices

- Learner: junior Lean consultant in the first line of every lesson. The one captain scene is the situation of `teamnumbers` (hockey, penalty corners).
- Picture: one line chart on `teamnumbers` (part 2), 12 weeks, one series, no reference lines, as the proposal asks. The calculation behind it is below.
- Linked conversation questions: `teamnumbers` `c0` then `c1`; `coach` `c0` then `c1`. Each stem also reads on its own.
- All names and numbers are made up and marked so in each example.

## The chart gives a signal

Values: 71, 70, 72, 70, 71, 71, 80, 81, 79, 81, 80, 80. The module's rules (`perf.variation`): a point outside the average plus or minus 2.66 times the average moving range, or eight weeks in a row on one side of the average.

- Sum 906, so the average is 906 / 12 = 75.5.
- Moving ranges: 1, 2, 2, 1, 0, 9, 1, 2, 2, 1, 0. Sum 21, average 21 / 11 = 1.91.
- Limits: 75.5 +/- 2.66 x 1.91 = 75.5 +/- 5.08, so 70.4 and 80.6.
- Outside: 70 in weeks 2 and 4 (below), 81 in weeks 8 and 10 (above). That is a signal. The run rule does not fire (six below, then six above).
- With only 12 weeks these limits are provisional (the module asks for about 20 when they exist). The limits are not drawn and the lesson does not teach the sum.
- The text says "around 71%" (70.8) and "around 80%" (80.2). The question about week 4 uses 70, the value in the chart.

## Border with the feedback model

The speaking subject in the app holds only voice lessons. The feedback model (situation, behaviour, impact) is in Projects, `pm.lead.feedback`, with `pm.lead.candor` next to it (concrete praise). `task` and `coach` link to `pm.lead.feedback` by its title and do not teach the model. Praise is taught here only as "check a result and name it"; how to build the sentence stays there.

## What changes in the old lesson

For the wave's alias block: `pm.perform.coach` -> `perf.conversation.coach`, `r0` to `r3` at the same index, nothing appended, seeded or retyped.

- Level 4 stays. Split into 4 parts, not the proposal's 5: there are four old recall slots and each part needs one, and the fifth part ("what goes wrong") teaches nothing the old lesson did not. It is in part 4.
- `r0` to `r2`: unchanged. `r3`: one wrong option gains the word "probleem" / "problem" (lint), and in Dutch "Wie stond er op die dienst?" is now "Wie had er dienst?". Same right answer.
- `pre`: the question, the right option (same position) and the explanation now call Edmondson's explanation a suspicion, after the review.
- Situation: the scene names the role and the model answer is now spoken text. Pushback, `said`, `sayIt` unchanged. Practice is new (5 questions).
- New in the teach text: praise for a good moment, and "no signal, no further questions" at red. The old list of the leader's habits to watch is shorter.
- The term "Leiderstandaardwerk" is dropped; the link to the lesson on it is kept (part 4).
- The quotes of bank items b29 and b30 are still literally in the teach text, in both languages. b30 needs new wording at wiring (proposal, section 6).

## Sources, and how far each was read (22 Dec)

| Claim in the lesson | Source | Read |
|---|---|---|
| Better on average, worse in over a third; praise or criticism did not explain it; less effect as attention moves to the self | Kluger and DeNisi (1996), *Psychological Bulletin* 119(2):254-284, [copy](https://mrbartonmaths.com/resourcesnew/8.%20Research/Marking%20and%20Feedback/The%20effects%20of%20feedback%20interventions.pdf) | Abstract, from the article PDF (607 effects, d = .41) |
| In healthcare, giving figures back usually brought a small to moderate gain; own work and comparison with the best or a norm, with advice, seemed to work better | Ivers et al. (2025), [Cochrane CD000259](https://www.cochrane.org/evidence/CD000259_audit-and-feedback-effects-professional-practice) | Cochrane summary page, not the full review. No numbers are in the lesson. The same page reports smaller effects with repeated feedback; the lesson does not use that |
| Definition of psychological safety | Edmondson (1999), *ASQ* 44(2):350-383 | From the article PDF |
| Better units had higher detected error rates; her reading that reporting plays a part | Edmondson (1996) | Not read in the original (the article page refused access). The [AHRQ PSNet summary](https://psnet.ahrq.gov/issue/learning-mistakes-easier-said-done-group-and-organizational-influences-detection-and), and the reviewer read extracts of an [AAMC interview](https://www.aamc.org/news/amy-edmondson-psychological-safety-critically-important-medicine). The lesson calls it a suspicion |
| Safety together with high standards | Edmondson, later work | Extracts of her own words, read by the reviewer: the [AAMC interview](https://www.aamc.org/news/amy-edmondson-psychological-safety-critically-important-medicine) and her [article in strategy+business](https://www.strategy-business.com/article/How-Fearless-Organizations-Succeed) |

## Notes for wiring

- `feedback.pictures.js` uses `kind: 'chart'`, which is built on branch `chart-stage1` and not on the main line. It passes that branch's `checkModulePictures` with no errors.
- Links to `perf.variation.signals` ("Signaal en ruis in het overleg") point to a lesson that is not built yet.
- `teamnumbers`, `nohelp` and `coach` have 5, 4 and 5 practice questions.

## Review (22 Dec)

All Important and Minor findings of the review are applied. Beyond its text: the team lead or manager decides also in the `nohelp` pushback model, block 1 of part 5, one stem ("What do you propose?") and one right answer (the learner proposes stopping).

## Departures from the proposal

- `coach` has 4 parts instead of 5 (above).
- `nohelp` gives "per person or per team" from healthcare research and sends per-name measuring to HR first; the proposal only asks the question.

## Doubts

- Craft, not evidence: the four reasons, the ten-minute form, "their own past first", "in their words". The lessons say so for the four reasons and the own past.
- The sentence that a number per name is data about a person with legal rules is the same border as in `person`; a reviewer should read `nohelp` part 3 with it.
- The chart has no limit lines, so the learner takes the signal from the text; the calculation is above.

# Review of the two pilot hard cases (23 December 2026)

Cases: `eng.case.pomphuis`, `pm.case.omstellen` (nl and en). Both can go to Merijn's phone test after the fixes below. All fixes are in the files; truth.md, sources.md and plays.md are in step.

## 1. Blind tier check

Tiers were given to every option from the story text alone, before truth.md, plays.md, the tiers and the reasons were opened. One limit: part of the design's draft of step 6 of the pump case (options a and b, with their tiers) came on screen before the blind round, so those two are not truly blind.

| Case | Options | Same | One tier apart | Two or more apart |
|---|---|---|---|---|
| Pump housings | 25 | 21 | 4 | 0 |
| Changeover | 21 | 19 | 2 | 0 |

Differences, and who is right:

| Option | Writer | Blind | Decision |
|---|---|---|---|
| pump s2 b, what changed on our side | best | ok | Writer is right. It covers three of the four suspects in the opening. |
| pump s2 c, which deliveries | ok | best | Blind is right. The writer's reason was "too coarse here, but you could not know that": that rates on hindsight, which design rule 3.3.1 forbids. Now best. |
| pump s1 b, one retest with rules | harm | risky to harm | Stays harm. Nobody knows why half pass, and the pumps go to the customer. |
| pump s3 c, threaten with a second supplier | risky | risky to harm | Stays risky. Relations suffer, but nothing is lost that cannot be traded. |
| changeover s5 c, time times machine rate | risky | risky to harm | Stays risky. A common mistake, corrected on the spot by Peter. |
| changeover s4 c, let Dennis explain | ok | ok to best | Stays ok, now named as a split in the debrief. |

Changed after comparing, although the blind round agreed with the writer:

- **pump s4 c, ship first-time passes: ok to risky.** The plant knows some faces are outside the drawing. Shipping them "as is" needs approval (lesson eng.quality.nonconform, ISO 9001 8.7.1). One step later the case calls silence about the same faces harmful; it cannot be defensible on Wednesday and harmful on Thursday.
- **pump s4 d is a new option (ok).** "Call the second supplier" did nothing for Friday and contradicted "the only one who makes this housing". It is now "ship nothing until Mark is back".

## 2. Findings

### High (fixed)

1. Pump s3: Piotr said "our process has not changed", which is false, while the debrief said "Piotr said nothing that was untrue" and quoted a different sentence. The core lesson of the case hung on that. He now says "our casting process", and an attentive player can hear it.
2. Pump s1: three of the four options led to the retest ending, one of them defensible. Only the option that allows retesting leads there now.
3. Pump s4 c: see above. It now has its own line in s5 and its own ending.
4. Pump s4 a: sorting "every housing before assembly" said nothing about pumps already built, and cost only 40 pumps. About half of the 900 now goes out. The best choice hurts, as it would.
5. Changeover: the endings `omheen` and `charter` could appear together and contradicted each other (Hans asks another firm; Hans at your next proposal). Rewritten.

### Medium (fixed)

6. Pump s2 e asked for the number shipped, which the best option of s1 was already finding out. It now asks how many shipped pumps were retested, and gives a fact that matters in s5.
7. Pump s6 d stopped all orders to the only supplier, which would stop the plant. Now: do not renew the contract.
8. The harmful options announced themselves ("do not bring up the tested pumps", "email Marloes to save it", "promise a couple of hundred thousand"). Each is now what a decent person might say. Pump s5 c is now true in every word and still misleading.
9. The best option stood first in every choice step of the pump case. Order is now spread; the option letters did not change.
10. Changeover s1 a gave away the answer to s2 a. Fixed.
11. The Saturday answer put other people's shift on the table without warning Hans. The reason and the debrief now say to discuss it with him first.
12. English: many lines rewritten where they followed the Dutch sentence ("rate the complaint", "the most swaps", "with a red dot").

### Low (fixed)

13. The default ending of the changeover case fell nine months later; now autumn. Second and third split added to the debriefs.

## 3. Could someone score well without knowing the subject?

Share of points per blind strategy, after the fixes (random picking gives 55 to 56 percent):

| Strategy | Pump nl / en | Changeover nl / en |
|---|---|---|
| always the longest option | 58 / 56 | 57 / 43 |
| always the shortest | 44 / 39 | 47 / 53 |
| the most commas and full stops | 61 / 67 | 37 / 30 |

No strategy reaches 85 percent. What remains: a reader with good sense and no subject knowledge will avoid most harmful options. That is acceptable in the changeover case, which is about sense. In the pump case s1, s3 and s4 still need knowledge.

Random picking lands just under the 60 percent line, so "Verdedigbaar" is cheap: with one harmful choice a player can still reach 80. The builder could show the harmful mark clearly next to the word. That is for Merijn to feel on his phone.

## 4. Believable, exciting, useful

- The rooms and the roles fit: the learner advises, Sandra and Hans act. The Dutch sounds like speech. Ruud and Bas are the strongest voices.
- The pump case pulls harder: a deadline, a clue, a temptation at every step. The changeover case is quieter; Bas and the management meeting carry it.
- The "work" line at the end of both debriefs can be used the next day.

## 5. Facts

Opened again: Siemens and Minitab (8D, containment), ISO 9001 8.4.1 and 8.7.1 as quoted by Auditor Training Online, Cincinnati Test Systems (false pass on a retest; leak standard), Parker O-Ring Handbook section 4.1, both Prosci pages, leanproduction.com (SMED), the HBS article on capacity. New: Graco asks for a containment plan within 24 hours; that is a customer demand, not a law, as the lessons say. The IATF 16949 rule on telling the customer at once was only found second-hand and is not in the case. The PPAP page gave no text any more; the case does not need it.

## 6. The writer's doubts, decided

| Doubt | Decision |
|---|---|
| Is s4 c (first-time passes) defensible? | No, risky. |
| Is s6 c (trade the claim) as good as a? | Stays ok, named as a split. The debrief says experts agree on the complaint and differ on the money. |
| `herkeur` after an ok option is harsh | Right. Removed, and the checker now refuses it. |
| Two endings at most hides some consequences | Keep two. After the fix a given ending is hidden in 2 to 9 percent of all paths. For the builder: show a hidden ending in the debrief, under the step that caused it. |
| Did Piotr know? | Leave it open. The debrief only says he answered what he was asked. |
| s3 pump and s4 changeover without a harmful option | Good. They read as real choices. |

## 7. check.mjs

Fifteen deliberate breaks. The old checker missed seven: harmful endings after milder ones, a different number in nl and en, an option left in the other language, an ok option with a bad ending, one flag set by most options, the best option always first, no split in the debrief. The new one catches all fifteen, and it reports how often the cap hides an ending. What no script sees: a quote that contradicts the debrief, two endings that contradict each other, a tier based on hindsight. Those need a reader.

## 8. Still doubtful

- The cases open after one module, but lean on others (pump: `eng.quality` and `eng.improve`). The takeaways may link to lessons the learner has not opened. The builder should decide how such a link looks.
- The heading "Drie maanden later" does not fit every ending (half a year, spring). "Later" is safer.
- The options must be shuffled on screen, as the design says; the file order is only a second safety.

## For the next seven cases

Do:

1. Write the truth table and the timeline first, with every number that must add up (per day, shipped, rejected, left).
2. Rate each option only on what is on the screen at that step. If your reason needs "it turned out", the tier is wrong.
3. Play each harmful option in good faith: write the sentence a decent colleague would say. The best trap is true in every word.
4. Let the best choice cost something the learner sees at once.
5. Make every option of a step an answer to the same question. An option about something else is filler.
6. Compare values across steps. The same act has the same weight on Wednesday and on Thursday.
7. Check quotes: what the debrief says someone said must be, word for word, what he said.
8. Give a flag to a choice that deserves its ending, so to risky and harm only. One flag, one or two options.
9. Read every pair of endings that can appear together, aloud, one after the other.
10. Play eight paths: all best, all worst, all ok, one single mistake early, one late, and three mixed. Note them in plays.md.
11. Name in the debrief every option a sensible expert would rate differently.
12. Write the English from the scene, after the Dutch is final.

Avoid:

1. The best option as the only one that lists three or four actions.
2. The best option first in the file.
3. Tell-tale words in the harmful option: "leave out", "to save it", "promise".
4. An `ask` option that a strong earlier choice has already answered.
5. A reaction that gives away what a later question should bring up.
6. An option the plant could not carry out.
7. More than six ending variants. The pump case has seven, and the cap already hides some.

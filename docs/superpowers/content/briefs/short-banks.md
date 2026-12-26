# Test banks on short cards

Why: Merijn learns on his phone and sent questions back: "Als ik heeeeeeel goed lees begrijp ik misschien wat er bedoeld is, maar het is zo vaag dat je er amper van leert." In three samples the test banks were the least clear part, because a card held 85 to 105 words.

Pilot of 26 December (power, reliability, fluids, joining, machining), judged blind by two readers who each saw half of the old and half of the new version, 120 questions:

| | Old | New |
|---|---|---|
| Clear in one reading | 62% | 87% |
| Wording gives the answer away | 25 | 6 |
| Thinking (1 to 5) | 2.6 | 2.2 |
| Tempting wrong options | 1.45 | 1.3 |

So the form works, and it lost some difficulty. Both rules count: short AND something to think about.

## The card

- One problem: who, where, what is wrong, one thing asked. 20 to 35 words, never above 40. Only facts and numbers that are needed to answer.
- Options at most about 10 words, one thought each, different at first sight. A reason of about five words after a colon keeps the thinking in ("Langer: een dikkere las wordt ook breder").
- Whole card at most about 75 words; 90 for match, order and "select all" with six options.
- Feedback at most 60 words: why, and only facts from the question or explained there. Here the name of a thing can come back ("het vertaalprogramma (de postprocessor)").
- At most one term per card that the reader has to know; give its plain meaning. He works with engineers, so the real term stays. If explaining it gives the answer away, explain it in the feedback.

## Something to think about

- At least two wrong options tempt someone who half knows it: the usual mistake, the right rule in the wrong case, the good step at the wrong moment. Not: the absurd, the opposite, "it makes no difference" as filler.
- Level 1: apply one idea to a scene. Level 2: choose between two causes or steps. Level 3 and 4: weigh, with a fact in the scene that turns the balance. No question at level 3 or 4 is answered by recall.
- Give the measured values, not the culprit ("6,8 bar vóór het filter, 5,6 bar erachter"): the reader draws the conclusion.
- Never one recent change that is also the cause. Name two changes, and one fact that rules one of them out.
- A good wrong option is sensible advice in general that one fact in the scene excludes. The feedback names that fact.
- The stem does not list the ingredients of the right answer. Read stem and right option next to each other: the same noun in both, and only there, gives it away.
- The right option is not the longest more often than chance, and not the only one with a reason.
- Best-answer: a truly defensible runner-up (never unsafe); the feedback says why the best wins and when the runner-up would be right.
- "Select all": each option clearly right or clearly wrong; not on one word such as "helemaal".

## What made short questions unclear in the pilot

- Something left out: which process, which valve, which problem must be solved, what the advice should achieve. Short means no superfluous words, not a missing fact.
- A double or negative question ("Wat klopt er niet?" with a true statement as answer, "wint het minst").
- A spatial situation in words only: name something you can point at, or choose another scene.
- Two things with the same name (two "vernieuwingen"), or one thing with two names (voorboor, geleidegat).
- Vague verbs and references: "vangt op", "hem", "laten staan", "een waarschuwing zoeken".
- Options that are mirror images of each other.
- A match with questions and facts mixed on the left.

## Fixed

Ids, topic, level, kind, number of items, place of the right answer, no lesson question in the bank, at most two one-step sums per Engineering bank, safety exact, true to the lesson. The source quote occurs in the lesson. Dutch and English side by side, same facts.

## Way of working

1. Per bank: read cold, then rewrite, then read again shuffled without key.
2. Checks per bank: `node src/content/courses/validate.js`, `node scripts/lintquestions.js --list`, `node --test tests/bank.test.js` (stricter on the length of the right option than the validator). Short options often miss a word from the lesson (`offtopic`): reuse one word from the question. After sharpening the wrong options the right one can become the longest again: count that once more. In English, `each` and `further` count as absolute words too.
3. `npm test` once at the end. One commit per bank.
4. A fresh reader who did not write them reads the questions without key before merge.

## Not too short either (26 December, second group)

Five Projects banks came back at 45 to 49 words per card, and part of them read like telegrams: "12 uur data-specialist in drie rondes; na elke ronde verwerk je eerst zijn antwoorden. Nu krijg je alleen snippers van tien minuten. Wat is het beste verzoek?" That is vague again. So:

- Whole sentences with a subject and a verb, as you would tell it to a colleague. No telegram style, no colon in place of a verb, no semicolon to glue two facts.
- Say who "hij" is, what he wants and what you want to reach.
- 55 to 75 words per card is the target, not a ceiling to stay far under. Most of what goes out is a superfluous number or half an option, never the sentence that makes the scene clear.
- Options are phrases someone could say or do ("Vraag om drie vaste dagdelen, één per week"), not headlines ("Drie vaste dagdelen").
- No theory word (Cynefin, BATNA) that the question needs and does not explain.

## From the fresh reading of the first five banks (96% clear, thinking 2.6)

- Order: each step follows from the one before. "Roughly in this order" in the lesson is not enough.
- Gap: all choices fit the sentence grammatically (de/het).
- Best-answer between waiting and checking: put a time in the scene that decides it.
- No "hem" or "it" when the question has two things.
- Read for a double meaning: "het hele jaar door een klep".
- A mechanism in the feedback ("want ...") comes from the lesson or a source, not from general knowledge.

# Review: speak.structure, the whole module (24 December 2026)

Drafts: `docs/superpowers/content/drafts/speak.structure/`, four topics, 16 lessons, nl and en. The fixes are in the files.

**Verdict: ready to wire in, once the app has `endPoint` and `decisionSaid`.** Each level adds something to the one below. The examples follow their own rule. The Dutch sounds like a meeting, not like a book.

## Per lesson

| Lesson | Verdict |
|---|---|
| `first` | Good, unchanged |
| `prep` | Good, unchanged |
| `pick` | Good; points to `star` for STAR and no longer teaches it |
| `mt` | Good after fixes: the Reply carries its own facts, two questions replaced |
| `picture` | Good after fixes: one question repeated its card |
| `floor` | Good, small wording |
| `check` | Needed the most work: an explanation called the right answer wrong, and the lesson contradicted `first` |
| `tradeoff` | Good after fixes: one question gave itself away |
| `turn` | Good; one explanation quoted an option that no longer existed |
| `star` | Good; now introduces STAR, and the round names its subject |
| `detail` | Good after fixes: two questions repeated the card and the example |
| `move` | Good after fixes: `repair`, the drill part and three questions |
| `shape` | Good, small wording |
| `bridge` | Good; the round now gives a sentence to copy |
| `pitch` | Good, small wording |
| `cut` | Good after fixes: no counter, and one clear rule for the order |

## Serious, fixed

1. **`check` p0, nl and en.** The explanation spoke of "the third and fourth sentence"; the third was the right answer. Five other explanations pointed to an option by its place or quoted an old option text (`check` r0 and r3, `tradeoff` r4, `turn` r4, `bridge` r0). All now quote the option itself.
2. **`check` against `first`.** One says "answer in sentence one", the other "ask first". The card now says when: she wants an answer, give it; she wants to understand it, ask first. The question says which of the two it is.
3. **STAR came twice, in the wrong order.** `star` (level 2) introduces the term; `pick` (level 3) refers. Contract corrected.
4. **`cut` had two orders.** Question r1 put the request first, r5 last. Both hold, and the stems now say why: not asked yet, then ask first; already in your first sentence, then it is your close.
5. **`move` `repair`.** Dennis said two halves himself, and then he had to be corrected in front of the team for it. Now it is your own mistake, in a story at work.
6. **`move` r1.** The story was about being late, the right answer about counting balls. The story now fits.

## Out loud

| Part | Was | Now |
|---|---|---|
| `move` `say` (c36) | A pep talk in a lesson on stories | The "why" of the talk is a story of his own: his first training session |
| `star` `say` (f02) | Choosing a frame right after STAR | The card names the subject and says the choice is known here. `pick` is where he really chooses |
| `bridge` `round` | Three loose words | Says that it is not a real talk yet, and gives an example sentence |
| `mt` `reply`, `check` `reply` | Facts on a card he no longer sees | The other person says the facts; he remembers one thing |
| `cut` `short` | Watch the counter | The cue is his own third sentence |

## Questions

All 102 choice questions (Dutch) were answered from question and options alone, before the lessons were read: **102 of 102 right.** So nothing is ambiguous, but the questions are easy for someone who knows the subject. That is a high score, and Merijn's complaint about easy questions applies.

A second blind score is not possible: the reviewer now knows the answers. A fresh reader has to do it.

What was repaired: questions that repeated their card or example (`mt` r5, `picture` r1, `check` c0, `detail` r0 and r4), options nobody would choose (`mt` r4, `check` r1 and r3, `cut` r3), and one right answer that was the only complete one (`tradeoff` r0). In `move` r3 the stem now gives the facts, so the wrong options are real exaggerations.

Not repaired: many wrong options are still recognisable because they are vague or evasive, mainly at levels 1 and 2. Good enough for a lesson, too easy for the practice test.

`lintOk`: 16 marks with one general reason. Twelve are gone: the options are rewritten. Two questions keep one, each with its own reason, in both languages: `picture` r3 (the jargon is the point) and `check` r4 (hockey rules).

## Sources, opened again on 24 December 2026

| Claim | Result |
|---|---|
| Mar and colleagues (2021): stories understood and recalled better than essays | Correct. Only four studies had a delay, as the card says |
| Zebregs and colleagues (2015): figures on beliefs and attitude, stories on intention | Correct, health campaigns; abstract only |
| Newton (1990): 3 of 120 songs, about half expected | Correct through Temple University; the dissertation was not opened |
| Micciche, Pryor and Butler (2000) on Monroe | Correct, abstract only. The group that read something else did not differ either, so the test says little about the sequence. Added to the proposed card line |
| NHS Scotland on teach-back | Correct |
| Penalty corner: FIH 2026, rule 13.3 e, g, k and l; IFAB Law 17 | Correct |
| Long and Spooner (2010); DDI on STAR | Correct |

Not opened again: Abrahams, Borton, Minto, the control chart sources. No claim is stronger than its study. Three "this is not research" remarks are gone; they had become a tic.

## Repetition

- With `speak.words`: `cut` and `trim` are near each other, but `trim` shortens at home and `cut` in the middle of a talk. No situation is used twice.
- With Projects: every reference has the exact title in both languages.
- Inside the module: "Klopt" plus one difference plus the request comes in both `pitch` `objection` and `mt` `drop`. That is one skill used twice, at levels 3 and 4. The practice test should ask it once.

## What the app needs

1. `endPoint` and `decisionSaid`, as in the contract. Without them the validator rejects seven parts.
2. Useful, not needed: let a `reply` or `free` voice part carry a short `text`. `src/ui/voicepart.js` already draws it; `checkVoice` in `validate.js` refuses it. Then the facts can stay on screen.
3. Useful, not needed: a lesson that starts a `frame` round could skip the choice of frame. From drill level 3 that choice gives nothing right after `star`.

## For the writer of the practice test

- Wrong options must be good sentences that break one rule of the lesson: right content in the wrong order, a true reason for another listener, an example that shows another reason. Not vague or rude ones.
- `first` and `check` meet: always say whether the listener wants an answer or wants to understand.
- For "decision first or last", say what the listeners already know. For "wrap up", say whether the request has been made.
- News with a proposal in it fits two frames; say what the listener has to do next.
- Do not reuse the new cases in the lessons: help desk intern, pit stop, fitter at the empty house, visitor without a sign, order that lay for a day.
- STAR belongs to `star`, choosing between frames to `pick`.
- At most one question on his team, and none on a named study.

## Not checked

The spoken parts on a real phone, and the lessons in the app itself.

## Second pass, after the sharper wrong options (24 December 2026)

A fresh reader answered all 102 choice questions (Dutch, shuffled, no keys, before reading a lesson): 97 right.

| Level | Right |
|---|---|
| 1 Basis | 21 of 23 |
| 2 Werkkennis | 25 of 25 |
| 3 Gevorderd | 26 of 26 |
| 4 Expert | 25 of 28 |

One thing was not blind: the first dump showed the `close` field of ten questions, which names the nearest wrong option. The reader saw those lines before the dump was made again without them.

Three misses were the reader's own (`first` r3, `picture` r3, `tradeoff` r3): the key holds. Five questions had a second option that could be defended. All are repaired, in both languages:

| Question | Second option | Repair |
|---|---|---|
| `tradeoff` p0 | "how much cheaper and how much faster": one crew cheaper already means two dearer, so the amounts were what was missing | The stem gives a cost for one option and a time for the other; that wrong option is now about how certain they are |
| `mt` r3 | leaving out "since September": the management team knows it | The stem says they heard nothing since they approved it |
| `prep` r2 | the half day | The colleague asks whether it happens more often |
| `pick` r3 | "that depends": the reason in the key was not in the stem | The stem says what was seen |
| `mt` r4 | a range of costs | The stem says one quote is all there is |

The writer's five doubts: `mt` r4 repaired as above. `shape` r2, `pitch` r4 and `star` r4 stand: the other options miss what the lesson before them asks (who does what and when; no new long explanation; no guess about a person). `check` r4 stands: the three wrong options are true of football too; the hockey rule was checked in the first pass, and the explanation teaches it.

The English of all 102 was read with the key marked; six small wording fixes. Basis does not read as a trick exam: most of its questions were plain to answer, and its two misses were careless reading.

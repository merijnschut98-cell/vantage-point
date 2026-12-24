# speak.talk, topic `ask` (Doorvragen)

Draft in `ask.nl.js` and `ask.en.js`, 24 December 2026. Reviewed and repaired (`docs/superpowers/content/reviews/speak-talk-review.md`), not wired in. It follows `listen` and the contract `docs/superpowers/content/briefs/speak-talk-contract.md`.

## For the integrator

| Lesson | Level | Parts | Recall | Practice | Out loud |
|---|---|---|---|---|---|
| `speak.talk.open` | 1 | closed, make, fake, one, say | 6 | 1 | free take, 30 s |
| `speak.talk.hook` | 2 | list, word, which, round, reply | 6 | 1 | drill `followUp` (`followUp:u02`); reply, 2 lines, 45 s |
| `speak.talk.funnel` | 3 | broad, precise, aim, start, round, coach | 6 | 1 | drill `real` (`work:w05`); free take, 30 s |
| `speak.talk.upward` | 4 | reason, place, quiet, noanswer, reply | 6 | 1 | reply, 2 lines, 45 s |

- Needs from the app: `oneOpen`, `noFix`, `hisWord` (self-check items), and `text` on a Reply and on a free take (`open`, `funnel`, `upward`), which is on the branch `struct-app`. `speakcheck.mjs` strips them first.
- Situations: a scaffold hire firm (Bilal, `open`), a sewing workshop (Vera, `hook`), a zoo kitchen (Stefan, `funnel`), a housing association (Margriet, `upward`). No team situation.
- Links by title to "Luisteren onder druk", "Vragen of zeggen", "Een interviewronde houden", "Coachen, instrueren of delegeren", "Nederig adviseren: een relatie op niveau 2" and "Stilte als instrument" (EN: "Listening under pressure", "Ask or tell", "Running an interview round", "Coach, direct or delegate", "Humble consulting: a Level 2 relationship", "Silence as an instrument"). The cards name the drills as the app does ("Doorvragen", "Echte situaties"; "Follow-up question", "Real life").
- Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.talk ask`.

## Sources opened on 24 December 2026

| Source | Used for | Limits |
|---|---|---|
| A communication textbook, scanned page, title and author not shown, https://files.library.nung.edu.ua/chytalnya/6688/files/basic-html/page60.html (and page61.html) | The funnel: "the interviewer begins with broad questions and gradually makes them more specific (Kahn and Cannell, 1968)" | Second hand. It credits Robert Kahn and Charles Cannell for the sequence |
| Course handout "Questionnaire construction", University of Utah, https://content.csbs.utah.edu/~cashdan/fieldmeth/question_design.pdf | "Funnel sequence": open questions first, then more restricted ones; narrow ones first can colour the broad answers | Names no maker |
| Nielsen Norman Group, https://www.nngroup.com/articles/the-funnel-technique-in-qualitative-user-research/ (read through a page reader) | The same order in user interviews | Names no maker |
| Cannell and Kahn, "Interviewing", International Encyclopedia of the Social Sciences (1968), https://www.encyclopedia.com/social-sciences/applied-and-social-sciences-magazines/interviewing | Checked for the word "funnel" | It is not in the text, so do not cite this article for the funnel |

Not opened: Kahn and Cannell, *The Dynamics of Interviewing* (1957), which other pages give as the origin (archive.org only lends it). The lessons name no maker; they say only that interviewers call it a funnel.

Not used: Huang and others (2017) on follow-up questions, as the contract asks.

## Model cards for later

- **Funnel** (`funnel`): wide, narrow, check as a funnel shape, our own drawing. Maker line: "An interviewing idea; often credited to Kahn and Cannell". Say "often credited", because the original was not opened. The third step, the check, is our own addition.
- **No card:** `open`, `hook`, `upward` (a habit or a choice; `noModel`). GROW has its place in `pm.lead.situational`.

## Craft, not research

Everything else: the closed question that starts with a verb, the fake question, one at a time, the hook word and which to pick, the thinking question against the question with your answer in it, starting narrow in danger or a hurry, reason first, private or meeting, silence after the question, asking once smaller, handing back a half answer. No lesson claims a study.

## Playful touches

The uncle's 1978 caravan (`hook`), the penguin that only eats from the left tub (`funnel`) and the mother-in-law's dry turkey (`upward`).

## Still unsure

- Settled in the review: `oneOpen` now asks "one question at a time", which fits the three questions in `open` and `funnel`.
- `work:w05` already states what to ask, so the funnel round practises the order more than finding the question.
- `followUp:u02` allows 20 seconds and checks whether a detail word comes back ("job", "wind"); that fits `hook`, but the drill judges it, not the lesson.
- `upward` uses `text` on a Reply; without it he does not know what he just asked, though the card says it too.
- Not tried on a phone and not read out loud by a person.

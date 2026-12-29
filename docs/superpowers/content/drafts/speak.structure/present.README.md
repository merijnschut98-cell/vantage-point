# speak.structure, topic `present` (Een korte presentatie)

Draft in `present.nl.js` and `present.en.js`, 24 December 2026. Reviewed on 24 December 2026 (`docs/superpowers/content/reviews/speak-structure-review.md`), not wired in. Follows `briefs/speak-structure-contract.md` and the pattern of `answer`.

## For the integrator

| Lesson | Level | Parts | Recall | Practice | Out loud |
|---|---|---|---|---|---|
| `speak.structure.shape` | 1 | open, three, close, read | 5 | 1 | read a marked text, 45 s |
| `speak.structure.bridge` | 2 | sentence, why, round, say | 5 | 2 | drill `bridge` (`topic:t13`), free take, 90 s |
| `speak.structure.pitch` | 3 | problem, benefit, step, objection, say | 5 | 2 | drill `frame` (`frame:f10`) |
| `speak.structure.cut` | 4 | stays, say, slot, long, short | 6 | 1 | free take 90 s, then free take 30 s |

- `cut` uses `endPoint`, which the app does not have yet (see the contract).
- The live cut (`short`): he starts the long version again in a 30-second take and wraps up in his third sentence. The cue is in his own talk, so he does not have to watch the counter.
- The `frame` round in `pitch` has f10; no card before it names that frame or mentions looking for tools.
- Terms: opening, slot, brugzin, rode draad, voordeel voor hem, volgende stap, kernversie, uitloop (EN: opening, close, bridge sentence, thread, benefit for him, next step, core version, run over).
- No film, figure or picture. Practice test and set piece follow when all four topics are there.
- Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.structure present`.

## Model cards, later

| Model | Card on | Note |
|---|---|---|
| Problem, solution, benefit | `pitch` | Maker unknown; described by Matt Abrahams, Stanford (opened, below). One line on the back about Monroe |

Suggested back line, nl: “Een langere versie in vijf stappen (aandacht, behoefte, oplossing, voorstelling, actie) komt van Alan Monroe, Purdue University, 1935. Een proef met geschreven boodschappen vond geen verschil in meningsverandering, ook niet met een groep die iets anders las (Micciche, Pryor en Butler, 2000).”
en: “A longer version in five steps (attention, need, satisfaction, visualisation, action) comes from Alan Monroe, Purdue University, 1935. A test with written messages found no difference in attitude change, not even with a group that read something else (Micciche, Pryor and Butler, 2000).”

The lessons themselves name neither Monroe nor the card's maker. No other model is introduced here; the shape of a talk (opening, three points, close) and the bridge sentence are craft, so a card would be our own drawing or none (`noModel`).

## Sources opened on 24 December 2026

| Source | Used for | Limits |
|---|---|---|
| Saylor, *Stand up, Speak out*, https://saylordotorg.github.io/text_stand-up-speak-out-the-practice-and-ethics-of-public-speaking/s20-03-organizing-persuasive-speeches.html | Monroe (1935), the five steps | A textbook; Monroe's own book was not opened |
| Lumen Learning, https://courses.lumenlearning.com/wm-publicspeaking/chapter/monroes-motivated-sequence/ | Monroe at Purdue | Calls him a psychology professor and the book "Monroe's Principles of Speech"; neither is used |
| https://en.wikipedia.org/wiki/Monroe%27s_motivated_sequence | Cross-check: Purdue, 1930s | Parts marked "citation needed" |
| https://stars.library.ucf.edu/facultybib2000/2701 (summary of the abstract) | Micciche, Pryor and Butler (2000), *Psychological Reports* 86(3): no difference in attitude change; clearer on one of four comparisons | Abstract only, read as a summary; written messages, not talks |
| Stanford GSB, https://www.gsb.stanford.edu/insights/be-better-spontaneous-speaking | Problem, solution, benefit | His advice, not a test |

The Purdue archive page refused the request (403), so it is not used. No research was found or used for the rest.

## Craft, not research

At most three points; the close asks something and comes after questions; the bridge sentence; start with the listener's problem; one next step; keep request, reason and one number; don't speed up; ask for a new moment. The cards say "from practice" where it could sound like a finding.

## Choices

- `cut` teaches more than `speak.words.trim` ("De helft eraf"): that one shortens at home; this one prepares a core version, switches halfway through a talk, hands over the rest and asks for a new moment.
- The request goes in the first sentence of the long version, so a cut anywhere loses nothing (`coreFirst`, `endPoint`).
- Playful: the house tour in `bridge`, the phone on 3 per cent in `cut`.
- No situation is about his team.

## Still unsure

- `bridge` uses the Word bridge drill: three unrelated words standing in for three points. It practises the sentence between two things, not a real talk; the 90-second take does that.
- No self-check item asks about bridges or about an opening; the takes use `wholePhrases`, `fewFillers`, `clearEnd`, and the card says what to listen for.
- Whether the third sentence is the right place to stop within 30 seconds; try it once aloud.
- The read text in `shape` is a safety toolbox (reversing and cyclists); it is made up.

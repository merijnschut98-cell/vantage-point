# speak.pressure, topic `nerves` (Zenuwen en kalmte)

Draft in `nerves.nl.js` and `nerves.en.js`, 24 December 2026. Not reviewed yet, not wired in. It is the pattern for `quick`, `hard` and `defend`; the shared rules are in `docs/superpowers/content/briefs/speak-pressure-contract.md`.

## For the integrator

| Lesson | Level | Parts | Recall | Practice | Out loud |
|---|---|---|---|---|---|
| `speak.pressure.visible` | 1 | inside, wait, them, excuse, say | 5 | 1 | free take, 30 s |
| `speak.pressure.start` | 2 | sentence, stand, wobble, round, say | 6 | 1 | drill `pause` (`topic:t22`), reply, 2 lines, 60 s |
| `speak.pressure.blank` | 3 | back, core, open, choose, reply | 6 | 2 | reply, 3 lines, 90 s |
| `speak.pressure.longday` | 4 | weigh, fixed, close, repair, switch, three | 6 | 2 | reply, 2 lines, 60 s; free take, 60 s |

- Needs from the app: the self-check items `calmerThanFelt` (`visible`) and `cameBack` (`blank`), which are new, and `decisionSaid` (`blank`) and `text` on the speaking screen (all four), which are on the branch `struct-app`. The texts are in the contract. Until then the validator rejects those parts; `speakcheck.mjs` strips them first.
- Wanted, not needed: `cutIn` on the Reply of `blank`.
- Model cards later: the fixed start (`start`) and the three ways back (`blank`), both our own drawing. None for `visible` and `longday`.
- Link by title to "Adem onder spanning", "Je kernzin" and "Jezelf leiden". If one of those titles changes, change it here.
- No film. The practice test and the set piece follow when all four topics are there.
- Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.pressure nerves`.

## Sources opened on 24 December 2026

| Source | Used for | Limits |
|---|---|---|
| MacInnis, Mackinnon and MacIntyre (2010), full text, https://crisp.org.uiowa.edu/sites/crisp.org.uiowa.edu/files/2020-04/15.4.pdf | `visible`, why of `inside`: 93 students thought the audience found them more nervous (23.3) than the audience did (17.3, scale 6 to 42) | Fellow students, averages; 17.3 is not zero. The lesson says so |
| Behnke, interview in TCU Magazine, spring 1999, https://magazine.tcu.edu/spring-1999/scared-speechless/ | `start`, why of `sentence`: bodily tension is highest when you begin | An interview, not a paper. The lesson says "according to him" and "interview" |
| Abrahams (2014), Stanford Graduate School of Business, https://www.gsb.stanford.edu/insights/matt-abrahams-presentations-art-graceful-recovery | `blank`, why of `back`: look at what you just said | Advice, not a test. The lesson says so |
| Leroy and Glomb (2018), abstract, https://ideas.repec.org/a/inm/ororsc/v29y2018i3p380-397.html, and the university's report, https://www.washington.edu/news/2018/01/16/task-interrupted-a-plan-for-returning-helps-you-move-on/ | `longday`, why of `close`: a short plan for returning helped with the next task | Lab tests with 66 and 44 students, desk work. Full paper not opened. Our closing note is for a moment that is over, not for interrupted work; the lesson only says it was desk work |

Not opened (blocked), so not named: Savitsky and Gilovich (2003).

## Craft, not research

Start while your heart pounds; one person in the room; no confession as an opening; the four steps of the fixed start and their order; say the first sentence again after a disturbance; the core sentence and the emergency sentence as ways back; which way suits which room; the heaviest moment is the one you cannot do over; two sentences word for word; put right today what others act on today.

## Choices

- **No cure.** Nothing promises that nerves go away. Breath is one line and the title of the lesson that teaches it. No medical advice.
- **Honest when asked, not as an opening.** `excuse` advises against opening with your nerves, and also against denying them when somebody asks.
- **`blank` has a Reply, not a take.** He stops in the middle of his second sentence on purpose, and the other person pulls him out.
- **`longday` and "Jezelf leiden".** That lesson has the evaluation within 24 hours. This one only decides what cannot wait that long.
- Playful: the uncle's speech, the sister's speech, the penguin, the waiter with the soup.

## Still unsure

- With a tap he chooses the moment of his own interruption in `blank`. That is milder than real life.
- In `visible` he judges himself. That is not an audience; the card says so.
- Two exercises in a row at the end of `longday` make it the longest lesson of the four.
- The best option of `start` r5 has a close second. A fresh reader should answer all questions without the key; that has not been done.
- Not tried on a phone and not read out loud by a person.

# speak.talk, topic `listen` (Actief luisteren)

Draft in `listen.nl.js` and `listen.en.js`, 24 December 2026. Reviewed and repaired (`docs/superpowers/content/reviews/speak-talk-review.md`), not wired in. It is the pattern for `ask`, `contact` and `tension`; the shared rules are in `docs/superpowers/content/briefs/speak-talk-contract.md`.

## For the integrator

| Lesson | Level | Parts | Recall | Practice | Out loud |
|---|---|---|---|---|---|
| `speak.talk.summary` | 1 | wait, back, wrong, round, reply | 6 | 1 | drill `listen` (`listen:l03`); reply, 2 lines, 45 s |
| `speak.talk.feeling` | 2 | two, name, size, sense, reply | 6 | 1 | reply, 2 lines, 45 s |
| `speak.talk.worry` | 3 | mood, choose, under, leave, reply | 6 | 2 | reply, 3 lines, 75 s |
| `speak.talk.room` | 4 | who, unsaid, invite, bridge, reply | 6 | 2 | reply, 2 lines, 60 s |

- Needs from the app: the self-check items `gaveBack` (all four), `noFix` (`feeling`, `worry`) and `oneOpen` (`room`), which are new, and `text` on a Reply (`worry`, `room`), which is on the branch `struct-app`. The texts are in the contract. Until then the validator rejects those parts; `speakcheck.mjs` strips them first.
- Wanted, not needed: `earFirst` and `after` on a Reply. Until then the cards ask him to tap "Laat horen" / "Hear it" and look away. If that button gets another name, change it in the last part of `summary` and `feeling`.
- Model cards later: LSD (`summary`), one message with two halves (`feeling`), three layers (`worry`). None for `room`.
- Link by title to "Luisteren onder druk", "Stilte als instrument" and "Als de klant zich verzet tegen je advies". If one of those titles changes, change it here.
- No film. The practice test and the set piece follow when all four topics are there.
- Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.talk listen`.

## Sources opened on 24 December 2026

| Source | Used for | Limits |
|---|---|---|
| Collins, Minson, Kristal and Brooks (2023), abstract, https://www.hks.harvard.edu/publications/conveying-and-detecting-listening-during-live-conversation | `summary`, why of `back`: speakers could hardly tell who was listening and thought it was more than it was | About noticing attention. That a summary shows it is our own step |
| Rogers and Farson (1957), excerpt, https://www.gordontraining.com/wp-content/uploads/Active_Listening.pdf | `feeling`, `two`: content and feeling, the lathe | An essay, not a test. Gerrit's slicer is our own version |
| Weger and others (2014), abstract, https://stars.library.ucf.edu/scopus2010/9657/ | `feeling`, why of `name`: 115 people felt more understood after active listening than after advice, and were not more satisfied | One short talk with a trained stranger |
| Yu, Berg and Zlatev (2021), abstract, https://ideas.repec.org/a/eee/jobhdp/v164y2021icp116-135.html, and https://www.gsb.stanford.edu/insights/all-feels-why-it-pays-notice-emotions-workplace | `feeling`, why of `size`: naming a feeling gave more trust than silence; a bad feeling taken for a good one did not | Mostly videos with actors; the lesson says so. Full paper not opened |
| Mehrabian, his own page, http://www.kaaj.com/psych/smorder.html | `worry`, why of `mood`: the 93 percent is a half-truth | Named here once, nowhere else in the module |
| Eyal, Steffel and Epley (2018), full text, https://static1.squarespace.com/static/55917f64e4b0cd3b4705b68c/t/5cbe54fb71c10bbdc16e0dbc/1555977471661/eyal.steffel.epley.2018.pdf | `worry`, why of `under`: imagining the other's view did not help guessing, asking did | Couples in the last experiment, not colleagues; the lesson says so |
| LSD in two handouts, https://ditzijnwij.umcutrecht.nl/wp-content/uploads/2023/07/LSD-Techniek-NL.pdf and Scouting Nederland's "Actief luisteren" | `summary`, `back` | No maker named, so none given |

Not opened: the book *Order Out of Chaos*. The letters follow "Luisteren onder druk", which already says that other lists exist.

## Craft, not research

Two counts after the first full stop; "Klopt dat?" as a check; a correction is a gain; a word as big as what you hear; no solution yet; the choice between content, feeling and worry; when to leave a worry alone; an invitation with a reason and a way out; one sentence of your own.

## Choices

- **Understanding is not agreeing.** `sense` says so, and a question tests it.
- **Not every question hides a worry.** `choose` starts with the plain answer, and the Reply of `worry` opens with a plain question.
- **A no is a no.** `leave` and `invite` both say so. Nothing told in confidence goes on without asking.
- **`room` has a Reply, not a take.** You cannot practise listening on an empty room.
- **The second line starts with half a yes**, so that it fits any answer.
- Playful: the baker's till, the ice cream, the beach, Grandma's soup.

## Still unsure

- Without `earFirst` the text is on screen and he can read instead of listen.
- He judges himself on `gaveBack`. Nobody else checks his summary.
- Settled in the review: the second line of `worry` now fits any answer to the first.
- Not tried on a phone and not read out loud by a person.

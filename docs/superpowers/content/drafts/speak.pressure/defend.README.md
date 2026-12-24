# speak.pressure, topic `defend` (Je standpunt verdedigen)

Draft in `defend.nl.js` and `defend.en.js`, 24 December 2026. Not reviewed, not wired in. Pattern: `nerves`; shared rules: `docs/superpowers/content/briefs/speak-pressure-contract.md`.

## For the integrator

| Lesson | Level | Parts | Recall | Practice | Out loud |
|---|---|---|---|---|---|
| `speak.pressure.claim` | 1 | three, proof, listener, say | 5 | 1 | free take, 30 s |
| `speak.pressure.both` | 2 | nod, strong, weak, round | 6 | 1 | drill `debate` (`opinion:o28`) |
| `speak.pressure.concede` | 3 | which, grant, answer, keep, reply | 6 | 1 | reply, 2 lines, 60 s |
| `speak.pressure.yield` | 4 | before, public, bend, truth, reply | 7 | 1 | reply, 3 lines, 90 s |

- Needs from the app: `text` on the speaking screen (`claim`, `concede`, `yield`; branch `struct-app`). No new self-check item.
- Links by title: "Dertig seconden met PREP" (`speak.structure.prep`, not live yet), "Eerst erkennen, dan jouw kijk" (`speak.words.differ`), "Het oneens zijn met iemand die hoger staat" (`pm.negotiate.senior`).
- The speaker names are Arjan and Mirjam. Mirjam is a planner (`claim`), head of a hospital kitchen (`concede`) and regional manager (`yield`); Arjan is a foreman, shift lead or team lead. If one person per name is wanted, the roles need other names.
- Check: `node docs/superpowers/content/validcheck/speakcheck.mjs . speak.pressure defend`.

## Sources opened on 24 December 2026

| Source | Used for | Limits |
|---|---|---|
| Wikipedia, Stephen Toulmin, https://en.wikipedia.org/wiki/Stephen_Toulmin (first 100,000 characters), and Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/entries/argument/ | `claim`, why of `three`: *The Uses of Argument*, 1958, claim, grounds, warrant, backing, rebuttal, qualifier | The lesson says ours is a simple version. The book itself not opened |
| Purdue OWL, https://owl.purdue.edu/owl/general_writing/academic_writing/historical_perspectives_on_argumentation/toulmin_argument.html | Background to the same | none |
| The Marginalian (2014), https://www.themarginalian.org/2014/03/28/daniel-dennett-rapoport-rules-criticism/ | `both`, why of `nod`: Rapoport's rules as quoted from Dennett, *Intuition Pumps* | Second hand. The year 2013 of the book comes from the contract and a search result, not from this page |
| O'Keefe (1999), abstract rebuilt from the OpenAlex index, https://api.openalex.org/works/doi:10.1080/23808985.1999.11678963 | `concede`, why of `answer`: outside advertising, naming and answering the counterargument persuades better than one side; naming without answer persuades less | Abstract only, rebuilt from a word index; full text not opened. Averages. The lesson says "compared many studies" and "on average" |

## Craft, not research

Claim, reason, evidence as three spoken sentences; evidence the other can check; evidence per listener; "until he nods"; the strongest objection; the weak spot; the four choices (concede, rebut, change, check); ending on your own point; the tipping point set beforehand; face saving; a true finding stays in; take it to your own project lead.

## Model cards for later

- `claim`: Claim, reason, evidence. Toulmin, 1958; ours is the simple version.
- `both`: The other side at its strongest. Rapoport's rules as told by Dennett.
- `concede` and `yield`: none (a decision, not a model; `noModel`). The four choices in `concede` could be a small tree if a card is wanted after all.

## Choices

- `yield` r5: the client who pays does not decide what is true. The lesson sends him to his own project lead and does not say who decides in the end.
- The finding in `yield` is about waste in cardboard containers: no danger and no suspicion of fraud, so the other rules for those do not apply.
- Playful: the washing-up rota (`claim`), pineapple on pizza (`both`), grandad and the dyke road (`yield`).

## Still unsure

- `debate` flips halfway by itself; the lesson says "no some people say". The drill's own screen text is not changed.
- `claim` p0 and `both` p0 may still be easy for someone who has not read the lesson.
- Line 2 of the `yield` Reply ("Dat staat er dus in.") is meant as near silence; on a tap it may feel like an ordinary line.
- Not tried on a phone, not read out loud by a person, not answered blind by a fresh reader.

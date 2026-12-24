# speak.structure practice test draft (24 Dec)

Draft only, not wired into the app (not in `banklist.js`, the module has no `topics` in `index.js` yet). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`. 40 items, no variants, no sums, no typing. No outside facts: every item rests on a sentence of its lesson (`source.quote`).

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `answer` | b1-b3 | b4-b5 | b6-b8 | b9-b10 | 3/2/3/2 |
| `explain` | b11-b12 | b13-b15 | b16-b17 | b18-b20 | 2/3/2/3 |
| `story` | b21-b23 | b24-b25 | b26-b28 | b29-b30 | 3/2/3/2 |
| `present` | b31-b32 | b33-b35 | b36-b37 | b38-b40 | 2/3/2/3 |

Kinds: 21 mc, 10 best (b2, b4, b10, b13, b17, b22, b33, b36, b37, b38), 7 select-all (b8, b12, b14, b25, b28, b31, b35), 1 match (b7), 1 order (b30). No gap or num item (the checker warns).

## For the wiring

`meta.topics` needs, per topic, the four lessons in level order: `answer` first, prep, pick, mt; `explain` picture, floor, check, tradeoff; `story` turn, star, detail, move; `present` shape, bridge, pitch, cut.

## Checks

By script outside the repo, on the drafts with the sixteen draft lessons (flattened with `flatLesson`): `checkBank` (with the copy check) and `lintBank`, nl and en: 0 errors, 0 lint findings, the 2 warnings above, no `lintOk`. Right answer positions 1-4 (mc and best): 7, 8, 8, 8. No right answer is more than about 12 percent longer than the longest other option or shorter than the shortest. No option longer than 25 characters occurs word for word in a lesson. Word overlap with lesson questions is at most 0.33 (b7). `validate.js` does not read drafts.

## Choices and doubts

- Four items are about the hockey team (b4, b11, b23, b38), one in ten; the module review asked for at most one.
- "Klopt, one difference, ask again" is tested once (b37), not also for the management team.
- No item reuses the new cases of the lessons (help desk intern, pit stop, fitter at the empty house, visitor without a sign, order that lay for a day).
- b7, b8, b28 and b30 are the easiest to guess: matching, short-answer questions and the order of permission, story, request.

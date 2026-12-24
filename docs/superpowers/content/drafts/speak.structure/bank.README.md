# speak.structure practice test draft (24 Dec)

Draft only, not wired into the app (not in `banklist.js`, the module has no `topics` in `index.js` yet). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`. 40 items, no variants, no sums, no typing. No outside facts: every item rests on a sentence of its lesson (`source.quote`).

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `answer` | b1-b3 | b4-b5 | b6-b8 | b9-b10 | 3/2/3/2 |
| `explain` | b11-b12 | b13-b15 | b16-b17 | b18-b20 | 2/3/2/3 |
| `story` | b21-b23 | b24-b25 | b26-b28 | b29-b30 | 3/2/3/2 |
| `present` | b31-b32 | b33-b35 | b36-b37 | b38-b40 | 2/3/2/3 |

Kinds after the review: 18 mc, 15 best (b2, b4, b6, b7, b10, b13, b17, b20, b28, b30, b33, b36, b37, b38, b40), 6 select-all (b8, b12, b14, b25, b31, b35), 1 match (b22). No order, gap or num item (the checker warns).

## For the wiring

`meta.topics` needs, per topic, the four lessons in level order: `answer` first, prep, pick, mt; `explain` picture, floor, check, tradeoff; `story` turn, star, detail, move; `present` shape, bridge, pitch, cut.

## Checks

By script outside the repo, against the lessons on this branch and against the sharpened lesson questions of branch `struct-sharp` (flattened with `flatLesson`): `checkBank` (with the copy check) and `lintBank`, nl and en: 0 errors, 0 lint findings, 3 warnings (no num, gap or order item), no `lintOk`. Right answer positions 1-4 (mc and best): 9, 10, 7, 7. No right answer is more than about 12 percent longer than the longest other option or shorter than the shortest. Explanations at most 60 words. `validate.js` does not read drafts.

## Choices

- Four items are about the hockey team (b4, b11, b23, b38), one in ten, as he asked.
- No item reuses the new cases of the lessons (help desk intern, pit stop, fitter at the empty house, visitor without a sign, order that lay for a day).
- Review: `docs/superpowers/content/reviews/speak-structure-bank-review.md`.

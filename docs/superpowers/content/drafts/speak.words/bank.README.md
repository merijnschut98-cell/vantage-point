# speak.words practice test draft (23 Dec)

> Superseded: the module is in the app. The text that counts is in `src/content/courses/speak/words.{nl,en}.js` and `src/content/courses/banks/speak.words.*`; the drafts here are not kept in step.

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`. 40 items, no variants, no sums, no typing.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `short` | b1-b3 | b4-b5 | b6-b8 | b9-b10 | 3/2/3/2 |
| `assert` | b11-b12 | b13-b15 | b16-b17 | b18-b20 | 2/3/2/3 |
| `hedges` | b21-b23 | b24-b25 | b26-b28 | b29-b30 | 3/2/3/2 |
| `disagree` | b31-b32 | b33-b35 | b36-b37 | b38-b40 | 2/3/2/3 |

Ten items per level and per topic. Kinds: 25 mc, 10 best (b5, b10, b17, b19, b20, b27, b30, b35, b37, b40), 4 select-all (b3, b12, b22, b39), 1 match (b7). Team as captain: b18, b19, b26, b33. No `order` item: the orders these lessons teach are already asked in the lessons. The validator therefore warns "no order item", "no gap item" and "no num item".

## Checks

By script outside the repo, on the drafts with the sixteen draft lessons (flattened with `flatLesson`): `checkBank` and `lintBank`, nl and en: 0 errors, 0 lint findings, the 2 warnings above, no `lintOk`. Right answer positions 1-4 (mc and best): 9, 9, 8, 8. No right answer is more than about 12 percent longer than the longest other option or shorter than the shortest; in en it is the longest a little more often than chance (about 11 of 34). No option occurs word for word in a lesson. Word overlap with lesson questions and the `speak.voice` bank is at most 0.36 (b39, b22: mostly the shared "choose all that apply" wording). `npm test` not run; `validate.js` does not read drafts.

## Choices and doubts

- `disagree` was still in review when this was written: b31-b40 rest on its ideas. Run the source-quote check again after the repair.
- b34 was replaced after review: it now tests "ask why first" (part `four` of `feedback`). b16 and b20 were replaced too (they retold a lesson question and the worked example).
- b2 uses "u" towards a team lead on purpose; the other items use "je".
- Source quotes are the nearest sentence in the lesson; for some items the point sits partly in the lesson's `why`.

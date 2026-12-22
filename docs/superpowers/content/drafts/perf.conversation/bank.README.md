# perf.conversation practice test draft (22 Dec)

Draft only, not wired into the app (not in `banklist.js`). Files: `bank.blueprint.js`, `bank.nl.js`, `bank.en.js`. 36 items, no variants.

## Split

| Topic | Basis | Werkkennis | Gevorderd | Expert | Total |
|---|---|---|---|---|---|
| `talk` | b1-b3 | b4-b7 | b8-b10 | b11-b12 | 3/4/3/2 |
| `feedback` | b13-b15 | b16-b18 | b19-b21 | b22-b24 | 3/3/3/3 |
| `hold` | b25-b28 | b29-b31 | b32-b34 | b35-b36 | 4/3/3/2 |

Kinds: 26 mc, 3 best, 4 select-all, 1 gap with a word bank (b3), 1 order (b21), 1 match (b36). No `num` item (tap answers only, no sums), so the validator warns "no num item in the bank".

## The five old items

They are still in `banks/pm.perform.*` on this branch; there is no waiting folder yet. At wiring they leave it under these new ids.

| Old | New | Change |
|---|---|---|
| b21 open questions | b4, `talk` Werkkennis | Same stem. Wrong options now sound open but can be answered with yes or no; first key reworded. |
| b22 412 or 389 | b5 | Rewritten as a spoken reply. |
| b23 catering pattern | b6 | New counts. The one-off now causes the most late orders, so counting orders is not enough. |
| b29 phone in the review | b22, `feedback` Expert | Options shortened. Same scene and key. |
| b30 red is safe | b23 | New wording: the director speaks, you answer. Owner and date are for what has been red for months, not for one red week. |

## Chart questions left out (charts inside questions are still being built)

Both are for C2. When they can be built they replace an item of the same level.

**A. Werkkennis, "Which chart do you show the crew?"** Key: the crew's own 16 weeks as one line. Wrong: the last week next to another crew as two bars; the last four weeks only; three crews as three lines.
Data, orders packed without a fault (%), weeks 1-16: 88, 90, 89, 91, 88, 90, 89, 90, 93, 94, 93, 95, 94, 93, 95, 94. Average 91.6; eight weeks below, then eight above.
Alt text nl: "Lijngrafiek van één ploeg over 16 weken: zonder fout ingepakte orders in procenten. De eerste acht weken liggen rond 89, de laatste acht rond 94."
Alt text en: "Line chart of one crew over 16 weeks: orders packed without a fault, in percent. The first eight weeks sit around 89, the last eight around 94."

**B. Gevorderd, "The director wants one picture of three crews with different work."** Key: three small lines, each crew against its own past. Wrong: a ranking of this month as bars; one total line; a table with colours from best to worst.
Data, jobs done as planned (%), six months. Crew A (breakdowns): 62, 64, 63, 66, 65, 67. Crew B (planned services): 91, 90, 92, 91, 90, 91. Crew C (installations): 74, 76, 78, 80, 81, 83.
Alt text nl: "Drie lijnen over zes maanden, elk in een eigen vak: ploeg A tussen 62 en 67 procent, ploeg B rond 91, ploeg C loopt op van 74 naar 83."
Alt text en: "Three lines over six months, each in its own panel: crew A between 62 and 67 percent, crew B around 91, crew C rising from 74 to 83."

## Checks

Script (outside the repo): `checkBank` on the drafts with the twelve draft lessons, `lintBank` and the select-all order check, nl and en: 0 errors, 0 lint findings, 1 warning (`num`, above). No near duplicate of 280 lesson and neighbour-bank questions per language. Right answer positions 1-4: 7, 7, 8, 7. No right answer is more than 15 percent longer than the longest other option or shorter than the shortest. `npm test` not run; `validate.js` does not read drafts.

## Closest pairs, with a judgement

Word overlap by script (at most 0.26), then by reading.

| Bank | Near to | Judgement |
|---|---|---|
| b4 | `person#r1`, `teamnumbers#c4`; `pm.lead` b23 | The closest in kind: all ask to tick open questions. This is the returning old item with another scene. `pm.lead` b23 already stood beside it. Reviewer to judge. |
| b8 | `stuck#r0` | Same move (stop and set a time). b8 adds that looking cannot happen now. Fair. |
| b9 | `stuck#r2`, `c1` | The lesson asks for the example or sends it to purchasing; here the example points to the own team. Fair. |
| b10 | `stuck#r4` | The second step, after the first try failed. Fair, though the worked example names it. |
| b11 | `person#c0`, `c1` | Same stance (no verdict). b11 adds a gap that remains on the same work. |
| b16 | `teamnumbers#r0` | r0 asks what you bring; b16 what you arrange beforehand. |
| b21 | `nohelp#p0`, `c3` | Order of the steps; no lesson question asks an order here. |
| b25 | `owner#r2` | Both about doing versus owning. r2: may he be owner; b25: the owner has handed it on and lost sight. |
| b28 | `owner#p0`, `c0` | New: an objection to asking for names. |
| b32 | `promise#p0`, `r0` | Starts after the first sentence: the misunderstanding. |
| b35 | `peers#r4`, `c1` | r4: the lead skips his question; b35: something is left and he wants you back. |
| b36 | `peers#c2`, `promise#c4` | Another set of pairs; the danger pair repeats the module's rule on purpose. |
| `pm.run`, `pm.stuck`, `pm.negotiate` | none | No item shares a scene. `pm.run` b25 (missed commitment, tick the steps) is near the subject of b32-b34, not the questions. |

## Doubts

- b4 (above).
- b19 rests on two sentences of `nohelp` part 3 (a number he tracks himself; data about a person). A reviewer should read its explanation on that point.
- b22 keeps options of 21 to 23 words, over the lessons' 20.
- Names are new, except where a source quote from a lesson carries one (quotes are not shown as questions).

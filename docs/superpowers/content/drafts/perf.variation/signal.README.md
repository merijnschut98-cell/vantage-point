# perf.variation V1 `signal` (Signaal en ruis / Signal and noise): draft

Four lessons, one per level: `normal` (Basis), `readchart` (Werkkennis), `signals` (Gevorderd, alias of `pm.perform.signals`), `culture` (Expert). Files: `signal.nl.js`, `signal.en.js`, `signal.pictures.js`. Not wired, no bank items. All examples are made up.

## The series behind the charts

Average and limits: average, plus and minus 2.66 times the average moving range (mR). URL is the upper range limit, 3.268 times mR. Signals by the module's rules: a point outside the limits, or eight in a row on one side of the average (a jump above the URL counts too, taught in `signals` only). The charts draw rounded lines.

| Series | Where | Average | mR | Limits (drawn) | URL, largest jump | Longest run | Verdict |
|---|---|---|---|---|---|---|---|
| b12: 86 83 87 84 86 82 85 88 84 86 83 84 | base of the limits below | 84.8 | 2.91 | 77.1 to 92.6 (77, 93, average 85) | 9.5, 4 | | |
| b12 + 87 84 82 86 85 88 86 83 | `normal.row`, `readchart.noise` | | | as b12 | 9.5, 4 | 4 (2 against the drawn 85) | no signal |
| b12 + 85 87 84 86 **74** 85 83 86 | `readchart.signals`, top | | | as b12 | 9.5, 12 | 2 | signal: week 17 outside |
| b12 + 87 86 88 87 89 86 87 88 | `readchart.signals`, bottom | | | as b12 | 9.5, 4 | 8 (weeks 13 to 20, above) | signal: run |
| 86 82 88 84 85 90 83 87 84 81 | `signals.ten` | 85.0 | 4.11 | 74.1 to 95.9 (74, 96) | 13.4, 7 | 2 | no signal |
| 84 82 80 85 86 82 83 81 85 84 80 84 | `culture.red` | 83.0 | 2.73 | 75.7 to 90.3 (76, 90) | 8.9, 5 | 2 | no signal; 9 of 12 below the target of 85 |

`normal`: the twenty weeks lie between 82 and 88; weeks 2, 6, 11 and 15 were 83 or lower ("four earlier weeks").

## Choices for the reviewer

- **The rule for red** is taught in full in `signals` (two parts), not in `perf.dashboards.board`, which is not written yet. Four other modules refer to it; `perf.dashboards.board` part 2 should use the same words. No link to that lesson for now.
- **`signals`** keeps the pre-question and recall 0 to 3 word for word, and its terms. Recall 0 is no longer the old sum but a tap question on the same concept (two plants, small and large jumps), so the module has no calculation; at wiring, add `pm.perform.signals#r0` to `tests/fixtures/micro-retyped-slots.json` (reason in proposal, section 3). Recall 3 in Dutch has a key that is clearly the shortest; it is the live text, left as it is.
- **`readchart`** has four parts, not five: "a point outside" and "eight in a row" are one part, so that the picture of both signals is on the screen where each rule is taught.
- **Pictures:** `readchart` has two (noise; the two signals) instead of one with three panels.
- **Evidence:** The reviewer read the abstract of Schmidtke 2017 and the full article of the 2024 trial; both claims hold. Of Khakifirooz et al. (2021) only an extract of the abstract could be read, so the lesson claims no more than that.

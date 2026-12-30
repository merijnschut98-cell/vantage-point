# perf.dashboards B3 `notation` (Eén beeldtaal / One visual language): draft

Four lessons, one per level: `samelook` (Basis), `variance` (Werkkennis), `standard` (Gevorderd), `convert` (Expert). Files: `notation.nl.js`, `notation.en.js`, `notation.pictures.js`. Not wired, no bank items. All cases and figures are made up and marked as such.

Pictures: `samelook.four` and `samelook.pages` (columns), `variance.months` (columns), `variance.diff` (bars, two panels), `standard.choices` (table), `convert.oldnew` (bars, two panels). Two practice questions have their own chart: `samelook.quiz`, `variance.quiz`.

## Sources, opened on 23 Dec

| Used in | Claim | Source | Read |
|---|---|---|---|
| `samelook` | actual solid dark, earlier period lighter in a scenario comparison, plan outlined, forecast hatched (not named in the lesson, only "a common choice") | IBCS Standards 1.2, UN 3.2 (ibcs.com/wp-content/uploads/2026/06/IBCS_v1-2_2024-05-16.pdf). Version 2.0 is the current one; its PDF is for members and was not read | the rule text |
| `variance`, `standard` | variance colour follows positive or negative impact, not the sign; positive variances carry a plus | the same PDF, UN 4.1 | the rule text. Red-green and grey fallback are in it; the lessons teach no IBCS detail |
| `variance` | about 8 percent of men of European descent have a red-green deficiency | Birch (2012), as in the proposal | not opened again |
| `standard` | ISO 24896, *Notation for business reporting*, June 2026, based on IBCS | search result of the ISO catalogue page (iso.org/standard/88366 refused the fetch) and the IBCS press release | listing and press release, not the standard. The lessons say nothing about its content |
| `standard`, `convert` | 12 employees of one company; a dashboard rebuilt to IBCS against the old one; faster on average (11 of 12 people), 51 of 60 right on both; looking up one article (SKU) slower (58.5 against 47 s) and less often right (6 against 10 of 12; that difference is not significant, p = 0.219, the time difference is); the old one rated easier | Siba, Németh, Katona (2026), *Statisztikai Szemle* 104(8), 711-732 (real.mtak.hu/245069) | the Hungarian PDF: method, results table, summary |
| `standard` | lab study, 90 students, reports faster and better | blueforte management summary (2019, ibcs.com) | the summary. It is by a consultancy that sells this design; its numbers are left out |

Not sourced, craft or experience (the lesson says "from experience" for the second): which report goes first, old and new side by side, a few weeks before judging, who allows an exception, the defaults of a tool colouring by series order.

## Choices

- The fixed looks are the component's four: `solid` actual, `light` last year, `outline` plan, `hatched` forecast.
- `samelook.four` shows Q3 (over) and Q4 (to come), so actual and forecast each have an empty place (`null`). That is on purpose and is said in the text.
- The one basic sum of `variance` is actual minus plan (56 - 50, 34 - 30). `samelook` r4 has one too (60 - 52). The percentage (6 of 50 = 12 percent) is given as the software's work.
- IBCS is named first at Gevorderd. No detailed rules (proposal 8.2).
- Whom to go to: the project lead; the department head or their appointee decides an exception.
- Links by title: "Een grafiek met grenzen lezen", "Een prestatiebord dat stuurt", "Grafieken die misleiden". The last two are not written or not wired yet.
- Terms defined here: werkelijk, plan, verwachting, vorig jaar, afwijking, spreiding, gunstige afwijking, gelijke schaal, IBCS, ISO 24896, huisregel, standaardinstelling, omzetten, uitzondering, proefperiode. Topic `charts` must not define them again.

## Recalculated numbers

- `samelook.pages`: page 1 actual 72, 78, 66 and plan 80; page 2 actual 44, 52, 47 and plan 50.
- Teach and questions: 200 - 188 = 12; 60 - 52 = 8.
- `variance.months` against `variance.diff` (costs): 53, 48, 56, 47 minus 50 = +3, -2, +6, -3. Sales differences +4, -2, +3, -5: plus is good.
- `variance.quiz`: scrap -4 (good), output -6 (bad), overtime +8 (bad), complaints -2 (good).
- Worked example: 56 - 50 = 6; 6 / 50 = 12 percent.

## Missing drawings and how the lessons do without

| Missing | Now | Later |
|---|---|---|
| Green and red (good or bad) on variance bars | every bar has one look; "goed" or "slecht" stands in the row label and the sign by the value. The text says which colour a report would use | a tone per value, with the word kept |
| Good or bad under upright columns | the difference panels are lying bars with month rows | |
| Overlapped bars for scenario comparison (IBCS) | bars and columns side by side | not needed for these lessons |
| A table with coloured variance cells | not used | |

No code was changed.

## For the reviewer

- Dark mode: the `light` look is closer to the background than the full bar, so on a dark card it is darker, not lighter. The fold (`chartLook_light` in `src/i18n.js`) and the lessons therefore say "vaag/faint"; `samelook` adds that on white paper it is lighter.
- Replaced after the review, so new: `samelook` r2 and r5; `variance` r1, r3, r4 and c1; `standard` r0 and c1; `convert` r0, r2, c1 and c2. The bank must not reuse the cases of these or of the questions they replaced.
- The bank proposal asks for chart questions on notation; these two practice charts must not be reused there.

# perf.data D1 drafts (22 Dec): "Kun je het cijfer vertrouwen? / Can you trust the number?" (`trust`)

Draft only, not registered in the app. Files: `trust.nl.js`, `trust.en.js` (same keys and structure), `trust.pictures.js`.

| Level | Lesson | Parts | Pre / recall / practice | Teaches that the level below does not |
|---|---|---|---|---|
| Basis | `perf.data.error` | 3 (ways, more, spots) | 1 / 4 / 3 | bias and noise; more data does not repair bias; forget, guess, choose |
| Werkkennis | `perf.data.twoway` | 4 (back, missing, lean, again) | 1 / 4 / 3 | finding errors in both directions, and which way they lean |
| Gevorderd | `perf.data.goodenough` | 5 (beside, choices, note, engineer, five) | 1 / 5 / 4 | what an error means for the decision |
| Expert | `perf.data.ratings` | 4 (judged, scorer, silent, talk) | 1 / 5 / 3 | numbers that are judgements, and how much weight they get |

All questions are tap answers; no `num`, no `gap`, no sums for the learner. All cases, names and numbers are made up.

## Pictures

`perf.data.error.dots` (two dot panels with the true value as a line) and `perf.data.ratings.scorers` (paired bars) use the chart format of branch `chart-stage1` and need it merged. `perf.data.twoway.directions` and `perf.data.goodenough.range` are tables. The true-value line has the role `target`, because the format has no role for a true value.

## Sources per claim

| Claim (lesson) | Source | What was seen |
|---|---|---|
| Bias is the difference between the average of measurements and the true value (error) | NIST/SEMATECH e-Handbook, section 2.1.1.3 | page opened. That more data does not remove it follows from this definition; the page does not say it in those words |
| Checking both ways: a line back to the event, an event forward to the record (twoway) | ACCA, "The audit of assertions" | page opened (occurrence and completeness). Using it for shop-floor numbers is our own step, and the lesson says so |
| Good enough means fit for the use (goodenough) | UK Government Data Quality Framework | page opened. The lesson names it as the British framework |
| 20 random records without an error still allow about 14 in 100 wrong, 95 percent (goodenough) | rule of three, Hanley and Lippman-Hand 1983 | the paper was not opened (reference and rule seen in Wikipedia and a search summary); 14 percent is the exact binomial value 1 - 0.05^(1/20). The lesson names no author |
| A low response rate need not mean bias, a high one does not rule it out (ratings) | Groves 2006, Public Opinion Quarterly 70(5) | abstract and first part opened on the publisher's page; household surveys in the US. Using it for staff and customer surveys is our own step, and the lesson says so |
| Two scorers can differ (ratings) | none | the 5S audit theses named in the proposal refused access (403), so no study is claimed; the lesson says to test it in your own plant |
| Forget, guess, choose; the four choices; the five questions | practice | the five questions are labelled as practice, not tested |

## Departures and doubts

- `twoway` does not use Redman's "last 100 units" (optional in the proposal).
- `goodenough` uses a table instead of two points with a range, as the proposal allows.
- `goodenough` practice 1 shows ranges for the true value, so that the learner reads and does not add.
- The chart in `error` shows made-up values; in the first panel rounding down is shown as 9 to 11 for a true 12.
- `goodenough` links to `eng.improve.data`, `eng.spc.msa` and `perf.kpis.dictionary` by lesson title; `ratings` links to `pm.measure.agree` and to the gaming lesson of `perf.behaviour` (branch `perf-behaviour-red`), which is not registered yet.

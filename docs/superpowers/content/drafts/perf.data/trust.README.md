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

| Claim (lesson) | Source |
|---|---|
| Bias is the difference between the average of measurements and the true value (error) | NIST/SEMATECH e-Handbook, section 2.1.1.3. That more data does not remove it follows from this definition |
| Checking both ways: a line back to the event, an event forward to the record (twoway) | ACCA, "The audit of assertions". Using it for shop-floor numbers is our own step, and the lesson says so |
| 20 random records without an error still allow up to about 15 in 100 wrong (goodenough) | rule of three, Hanley and Lippman-Hand 1983, the same rule as in `eng.improve.data`. The exact binomial value is 14 (1 - 0.05^(1/20)); the lesson gives only the rule of thumb and names no author |
| A low response rate need not mean bias, a high one does not rule it out, and bias is often there (ratings) | Groves 2006, Public Opinion Quarterly 70(5); household surveys in the US. Using it for staff and customer surveys is our own step, and the lesson says so |
| Unrecorded short stops count in performance, not in availability (goodenough situation) | the app's Engineering lesson on the six big losses |
| Two scorers can differ (ratings) | none; the lesson says to test it on site |
| Forget, guess, choose; the four choices; the five questions; talk or target (all) | practice. The five questions and talk or target are labelled as practice, not tested |

### What was really read (from the review)

| Claim | What I could read | Holds? |
|---|---|---|
| Bias: difference between the average of measurements and the true value (NIST 2.1.1.3) | The page (definition and how to reduce bias), through a fetch summary | Yes. The page does not say in those words that more data leaves it; that follows from the definition |
| Checking both ways (ACCA, "The audit of assertions") | The page: occurrence starts at the ledger, completeness at the source document | Yes, and the lesson labels the move to the floor as its own |
| Fit for use (UK Government Data Quality Framework) | The page | Yes. The lesson names no source |
| 20 clean records, up to about 14 in 100 (rule of three, Hanley and Lippman-Hand 1983) | Only the reference record in PubMed (no abstract); **the paper was not read**. Arithmetic recalculated myself | The arithmetic holds; the lesson names no author |
| Low response need not mean bias (Groves 2006, POQ 70(5)) | The abstract only | Yes: nonresponse "can, but need not" cause bias; the abstract adds that bias is often present |
| Two scorers differ | No study claimed | Fine: the lesson says to test on site |
| Microstops count in performance | The app's own Engineering text | Used for G2 |
| Forget, guess, choose; four choices; five questions; talk or target | Craft | Five questions are labelled; m14 labels talk or target too |

While drafting, the Groves abstract and first part were opened on the publisher's page. The 5S audit theses named in the proposal refused access (403), so no study is claimed for them.

## Departures and doubts

- `twoway` does not use Redman's "last 100 units" (optional in the proposal).
- `goodenough` uses a table instead of two points with a range, as the proposal allows.
- `goodenough` practice 1 shows ranges for the true value, so that the learner reads and does not add.
- The chart in `error` shows made-up values; the panels contrast "always too low" with "sometimes high, sometimes low".
- `goodenough` links to `eng.improve.data`, `eng.spc.msa` and `perf.kpis.dictionary` by lesson title; `ratings` links to `pm.measure.agree` and to the gaming lesson of `perf.behaviour` (branch `perf-behaviour-red`), which is not registered yet.

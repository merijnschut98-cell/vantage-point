# perf.variation, topic V2 `compare` (Eerlijk vergelijken / Fair comparisons), draft

Files: `compare.nl.js`, `compare.en.js`, `compare.pictures.js`. Not wired; no practice-test items.

| Lesson | Level | Parts | pre / recall / practice |
|---|---|---|---|
| `perf.variation.fair` | Basis | last, same, weeks | 1 / 4 / 2 |
| `perf.variation.regress` | Werkkennis | extreme, blame, action, checks | 1 / 4 / 2 |
| `perf.variation.smallcounts` | Gevorderd | small, count, group, funnel | 1 / 4 / 2 |
| `perf.variation.boardcompare` | Expert | lastyear, budget, ytd, better, polite | 1 / 5 / 2 |

All plants, teams and figures are made up.

## Sources, opened by the writer

- Barnett, van der Pols, Dobson (2005), "Regression to the mean: what it is and how to deal with it", International Journal of Epidemiology 34:215-220. Read the PDF (typeset.io copy): definition, natural variation, random allocation to comparison groups. A later correction concerns a formula on p. 217; no formula is used here.
- Tversky and Kahneman, "Judgment under uncertainty", read in the Cambridge University Press excerpt of the book chapter (pp. 10-11 region): flight instructors, praise after smooth landings, criticism after rough ones; observation from a discussion, not an experiment. The lesson says so. The Science 1974 page itself refused the download.
- Wainer (2007), "The Most Dangerous Equation", American Scientist 95, read in the PDF hosted by the University of Washington: kidney cancer by county (lowest and highest rates in thinly populated counties); larger high schools did better in one data set, hence "size itself can matter".
- Funnel plots (Spiegelhalter 2005): not opened in full, so no claim in the lesson rests on it.
- Comparisons with last year, budget and year to date, and disagreeing politely: no research found; reasoning and practice. The lesson says so for disagreeing.

## Chart calculations

- `fair.six`: (90+88+86+84+82+80)/6 = 85.
- `fair.two`: team A 86 82 88 84 81 87 85 83 89 84 86 85; team B 83 85 84 87 85 82 88 86 84 88 83 85. A is above B in weeks 1, 3, 6, 9, 11 (5), below in weeks 2, 4, 5, 7, 8, 10 (6), level in week 12.
- `regress.three`: each week sums to 510, average 85. Lowest: week 1 B (78), week 2 D (76), week 3 F (78). B returns to 88, D to 85.
- `regress.blame`: both teams 72 in week 6; week 7: C 85, D 86. Usual level 85.
- `smallcounts.sites`: A 5/5 = 100, B 176/200 = 88, C 258/300 = 86, D 126/150 = 84, E 205/250 = 82, F 3/5 = 60.
- `boardcompare.years`: months 1-11 and 13-24 between 83 and 87; month 12 is 96; month 24 is 85; 96 - 85 = 11 points.
- `boardcompare.ytd` (equal orders each month): Jan-Mar 95; April (285+83)/4 = 92; May 450/5 = 90; June 534/6 = 89. Target 88.
- Worked and faded examples: 1/4 = 25%, 45/300 = 15%, 80/320 = 25%, 2/6 = 33%; 73 to 85 and 72 to 84 are both 12 points.

## Funnel plot for `smallcounts`, part `funnel` (chart form does not exist yet)

The lesson is complete without it. Data: 12 sites, orders and orders on time.

| Orders | On time | % | lower limit | upper limit |
|---|---|---|---|---|
| 20 | 18 | 90.0 | 57.6 | above 100 |
| 30 | 24 | 80.0 | 62.3 | above 100 |
| 40 | 35 | 87.5 | 65.2 | above 100 |
| 60 | 51 | 85.0 | 68.5 | 98.2 |
| 80 | 66 | 82.5 | 70.5 | 96.2 |
| 100 | 87 | 87.0 | 71.8 | 94.9 |
| 140 | 118 | 84.3 | 73.6 | 93.1 |
| 180 | 155 | 86.1 | 74.8 | 91.9 |
| 220 | 186 | 84.5 | 75.6 | 91.1 |
| 260 | 224 | 86.2 | 76.2 | 90.5 |
| 320 | 234 | 73.1 | 76.9 | 89.8 |
| 400 | 344 | 86.0 | 77.6 | 89.1 |

Average: 1542/1850 = 83.4%. Limits: p ± 3.09 × √(p(1−p)/n), a choice of this draft (about 99.8%, normal approximation); cap the upper limit at 100 when drawing. One site is outside: 320 orders, 73.1%.

Alt (nl): "Trechterplot van twaalf vestigingen: het aantal orders naar rechts, het percentage op tijd omhoog. Eén grote vestiging ligt onder de grens."
Alt (en): "Funnel plot of twelve sites: number of orders to the right, share on time upwards. One large site lies below the limit."

## Departures and open points

- The worked example of `fair` compares team North and South (a text example, no chart).
- In `regress`, part `blame`, the prediction is asked in the text above a picture that is on the same card, so a learner can look before predicting.
- `smallcounts.sites` axis runs 0-100, so the gaps between the large sites look small; that is the honest scale for bars.
- The links to other lessons are by title: "Een definitie veranderen" (Fabrieken vergelijken), "Als het totaal iets anders zegt dan de delen", "Een grafiek met grenzen lezen" (V1, matched against its draft), "Als het cijfer het doel wordt" (perf.behaviour draft), "De juiste regelkaart kiezen", "Veiligheidsindicatoren".

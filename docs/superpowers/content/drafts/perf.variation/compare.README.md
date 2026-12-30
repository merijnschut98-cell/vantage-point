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
- Tversky and Kahneman (1974), "Judgment under uncertainty: heuristics and biases", Science 185:1124-1131. Read by the reviewer in a scan of the article: the flight instructors, and the conclusion called unwarranted because of regression toward the mean.
- Wainer (2007), "The Most Dangerous Equation", American Scientist 95, read in the PDF hosted by the University of Washington: kidney cancer by county (lowest and highest rates in thinly populated counties); larger high schools did better in one data set, hence "size itself can matter".
- Funnel plots: see "Content check of the funnel plot" below. Spiegelhalter (2005) itself could not be opened; the lesson does not name it.
- Comparisons with last year, budget and year to date, and disagreeing politely: no research found; reasoning and practice. The lesson says so for disagreeing.

## Chart calculations

- `fair.six`: (90+88+86+84+82+80)/6 = 85. It fits six teams with 50 orders each and the same chance (45, 44, 43, 42, 41, 40 of 50).
- `fair.two`: team A 86 82 88 84 81 87 85 83 89 84 86 85; team B 83 85 84 87 85 82 88 86 84 88 83 85. Both average 85.0. A is above B in weeks 1, 3, 6, 9, 11 (5), below in weeks 2, 4, 5, 7, 8, 10 (6), level in week 12.
- `regress.three`: each week sums to 510, average 85. Week 3 is 86 89 84 85 88 78. Lowest: week 1 B (78), week 2 D (76), week 3 F (78). B returns to 88, D to 85.
- `regress.blame`: team C 88 80 86 91 83 74 87 82 90 84; team D 82 89 84 79 88 74 86 91 81 87. Both 74 in week 6; week 7: C 87, D 86. Usual level 85. The bad week is inside the limits from all ten weeks (about 64 to 105 for C, 63 to 106 for D), and also inside those from weeks 1 to 5 (68 to 104 and 67 to 102).
- `smallcounts.sites`: A 5/5 = 100, B 176/200 = 88, C 258/300 = 86, D 126/150 = 84, E 205/250 = 82, F 3/5 = 60.
- `smallcounts` part `funnel`, the four sizes in the text, average 85, exact binomial limits, 0.1 percent on each side: 5 orders 20 to 100, 20 orders 55 to 100, 100 orders 73 to 95, 400 orders 79 to 90 percent (rounded).
- `boardcompare.years`: months 1-11 and 13-24 between 83 and 87; month 12 is 96; month 24 is 85; 96 - 85 = 11 points.
- `boardcompare.ytd` (equal orders each month): Jan-Mar 95; April (285+83)/4 = 92; May 450/5 = 90; June 534/6 = 89. Target 88.
- Worked and faded examples: 1/4 = 25%, 45/300 = 15%, 80/320 = 25%, 2/6 = 33%; in the worked example of `regress` 74 to 84 and 75 to 85 are both 10 points, months of the past year 74 to 94, average 85; in the scene March 74, April 86.

## Funnel plot for `smallcounts`, part `funnel` (`smallcounts.funnel`)

Data: 12 sites, orders and orders on time, with the lowest and highest percentage still inside. The limits are exact binomial limits around 85 percent, 0.1 percent on each side. The chart computes them, and the average, from the orders and the orders on time; this table is the check.

| Orders | On time | % | Lowest inside | Highest inside |
|---|---|---|---|---|
| 20 | 18 | 90.0 | 55.0 | 100 |
| 30 | 24 | 80.0 | 63.3 | 100 |
| 40 | 35 | 87.5 | 65.0 | 100 |
| 60 | 51 | 85.0 | 70.0 | 96.7 |
| 80 | 66 | 82.5 | 71.3 | 96.3 |
| 100 | 87 | 87.0 | 73.0 | 95.0 |
| 140 | 122 | 87.1 | 75.0 | 93.6 |
| 180 | 122 | 67.8 | 76.1 | 92.8 |
| 220 | 193 | 87.7 | 77.3 | 91.8 |
| 260 | 228 | 87.7 | 77.7 | 91.5 |
| 320 | 278 | 86.9 | 78.4 | 90.9 |
| 400 | 348 | 87.0 | 79.3 | 90.3 |

Average: 1572/1850 = 85.0%. One site is outside: 180 orders, 67.8%, about 8 points below its limit.

Without that site the average is 1450/1670 = 86.8% and the verdict on every site is the same, so it may count in the average.

The chart replaced the table (a lesson has at most two pictures) and the second paragraph of block 2. A dot on a line counts as inside.

## Content check of the funnel plot (30 December 2026)

Verdict: what the lesson says is right; no text changed. Opened and read:

- Seaton and Manktelow (2012), BMC Medical Research Methodology 12:98, https://bmcmedresmethodol.biomedcentral.com/articles/10.1186/1471-2288-12-98: usual limits 95 and 99.8 percent; outside is a possible outlier whose cause should be investigated; limits differ a little by method.
- Forni and Gini (2011), slides on funnel plots for institutions, https://www.stata.com/meeting/italy11/abstracts/italy11_forni_gini.pdf: size to the right, the rate up, a line at the average, limits that narrow with size; a league table suggests differences that may be chance; Spiegelhalter's exact binomial limit is the smallest count with a tail above the chosen share (the rule in `src/core/chart.js`, without his smoothing).
- A paper on funnel plots for universities (arXiv 1810.12719), https://arxiv.org/pdf/1810.12719: small units end at both extremes of a ranking; inside the bands there is no evidence of a real difference, so a ranking misleads; attention goes to those outside.

Recalculated apart from the app's code, 0.1 percent on each side (99.8 percent together): the four sizes in the text and all twelve sites in the picture agree with the tables above, and only the site with 180 orders is outside. "Check the count first, then look in the work" is the module's own rule, not from these sources.

## Departures and open points

- The worked example of `fair` compares team North and South (a text example, no chart).
- In `regress`, part `blame`, the prediction is asked on the first card; the picture follows the second.
- `smallcounts.sites` axis runs 0-100, so the gaps between the large sites look small; that is the honest scale for bars.
- The links to other lessons are by title: "Een definitie veranderen" (Fabrieken vergelijken), "Als het totaal iets anders zegt dan de delen", "Een grafiek met grenzen lezen" (V1, matched against its draft), "Als het cijfer het doel wordt" (perf.behaviour draft), "De juiste regelkaart kiezen", "Veiligheidsindicatoren".

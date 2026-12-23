# world.money, topic "Rente, schuld en de staat" (draft, not yet reviewed)

Files: `debt.nl.js`, `debt.en.js`, `debt.openers.js` (levels 2 to 4). When wired, the lessons are appended to `src/content/courses/world/money.nl.js` and `money.en.js`, the openers go into `openers.world.js`.

## Lessons

| Id | Level | Title | Parts |
|---|---|---|---|
| world.money.loan | Basis | Rente en lenen | price, compound, repay, mortgage, compare |
| world.money.budget | Werkkennis | De begroting van de staat | income, gap, ratio, loans, interest |
| world.money.bonds | Gevorderd | Staatsleningen en Europa | bond, price, spread, panic, ecb, rules |
| world.money.burden | Expert | Wat kan een land dragen | growth, cheap, limit, print, wtp, debate |

## Index entry

```js
topics: [..., { id: 'debt', title: { en: 'Interest, debt and the state', nl: 'Rente, schuld en de staat' }, levels: ['world.money.loan', 'world.money.budget', 'world.money.bonds', 'world.money.burden'] }],
lessons: [..., 'world.money.loan', 'world.money.budget', 'world.money.bonds', 'world.money.burden'],
parts: {
  'world.money.loan': ['price', 'compound', 'repay', 'mortgage', 'compare'],
  'world.money.budget': ['income', 'gap', 'ratio', 'loans', 'interest'],
  'world.money.bonds': ['bond', 'price', 'spread', 'panic', 'ecb', 'rules'],
  'world.money.burden': ['growth', 'cheap', 'limit', 'print', 'wtp', 'debate'],
},
questions: { 'world.money.loan': 6, 'world.money.budget': 6, 'world.money.bonds': 6, 'world.money.burden': 6 },
```

`checkBy` 1 March 2027 is enough for this topic too: the only figure that is not a closed period is the Wtp deadline ("stand december 2026").

## Sources (opened on 23 December 2026)

| Claim | Lesson | Source |
|---|---|---|
| Interest on student debt: based on what the state pays on its bonds; fixed five years after study; 2.57% for 2025 under the 35-year rules | loan | DUO press release, https://duo.nl/organisatie/pers/rentepercentages-studiefinanciering-voor-2025-bekend.jsp ; https://duo.nl/particulier/rente.jsp |
| Mortgage interest relief for new mortgages: annuity or linear within 30 years | loan | Rijksoverheid, https://www.rijksoverheid.nl/vraag-en-antwoord/huis-kopen/hypotheekrenteaftrek |
| 2025: revenue 510.2 bn, mostly taxes and contributions; spending 529.1 bn, almost half social benefits; deficit 18.9 bn (1.6%); debt 524 bn (+32), ratio 44.7%, first rise since 2020; interest 8.5 bn, rising since 2022; 12 bn lent to TenneT, counts in debt and not in deficit | budget | CBS, "Overheidstekort en -schuld toegenomen in 2025" (1 Sept 2026), https://www.cbs.nl/nl-nl/longread/diversen/2026/overheidstekort-en-schuld-toegenomen-in-2025?onepage=true |
| Debt 2010: 379 bn and 58.9% of GDP; interest 0.7% of GDP in 2025 | budget | Eurostat gov_10dd_edpt1 (update 21 Oct 2026), https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1 |
| Dutch state loans, coupon, maturity, AAA | bonds | DSTA, https://english.dsta.nl/subjects/c/capital-markets |
| Ten-year rates, annual averages: NL 2020 -0.38, 2025 2.80; DE 2020 -0.51, 2011 2.61, 2025 2.59; IT 2011 5.42, 2025 3.59; EL 2012 22.5 | bonds, burden | Eurostat irt_lt_mcby_a, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a |
| End 2025 debt IT 136.7%, DE 62.8%; interest IT 3.8%, DE 1.1% of GDP | bonds | Eurostat gov_10dd_edpt1, as above |
| Spreads 2010-11: large part not explained by debt figures, self-fulfilling | bonds | De Grauwe and Ji (2013), https://eprints.lse.ac.uk/49648/ |
| Spreads: fundamentals, with markets more sensitive to them in the crisis | bonds | ECB Working Paper 1781 (2015), https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1781.en.pdf |
| "Whatever it takes", within the mandate | bonds | ECB, 26 July 2012, https://www.ecb.europa.eu/press/key/date/2012/html/sp120726.en.html |
| TPI and its conditions, secondary market | bonds | ECB, 21 July 2022, https://www.ecb.europa.eu/press/pr/date/2022/html/ecb.pr220721~973e6e7273.en.html |
| 3% and 60% | bonds | Protocol 12 to the EU Treaty, https://publications.europa.eu/resource/celex/12016M%2FPRO%2F12 |
| Adjustment period four years, up to seven; net expenditure without interest; 1 point a year above 90%, 0.5 between 60 and 90 | bonds | Regulation (EU) 2024/1263, https://publications.europa.eu/resource/celex/32024R1263 |
| 26 July 2024: excessive deficit decisions for seven countries, with Italy and France | bonds | Council, CM 3736/24, https://data.consilium.europa.eu/doc/document/CM-3736-2024-INIT/en/pdf |
| Greek debt 209.4% (2020) to 145.4% (2025); 351 to 363 bn euro; GDP 168 to 250 bn | burden | Eurostat gov_10dd_edpt1 and nama_10_gdp |
| Blanchard: debt may have little cost if safe rates stay below growth; warns of risk premia; no plea for more debt | burden | Blanchard, PIIE WP 19-4, https://www.piie.com/sites/default/files/documents/wp19-4.pdf |
| 90% threshold, errors found: 2.2% instead of -0.1% | burden | Pollin (co-author of the critique), Jan 2014, https://peri.umass.edu/images/publication/Pollin--Response_to_RR_critiques---January_2014.pdf |
| After the correction: still a link, no threshold at 90% | burden | Foreign Policy, 9 May 2013, https://foreignpolicy.com/2013/05/09/reinhart-and-rogoff-issue-correction/ |
| Central banks may not buy debt directly from governments | burden | Article 123 TFEU, https://publications.europa.eu/resource/celex/12016E123 |
| ECB bought government bonds on the market (asset purchase programme) | burden | ECB, https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/app.en.html |
| Friedman 1970 quote; velocity swings | burden | St. Louis Fed (Nov 2026), https://www.stlouisfed.org/on-the-economy/2026/nov/does-money-supply-growth-predict-us-inflation |
| Money growth and inflation: strong link at high inflation, nearly absent at low; lost significance after 2022 | burden | BIS Bulletin 67, https://www.bis.org/publ/bisbull67.htm ; BIS, January 2024, https://www.bis.org/speeches/sp240124.htm |
| Wtp in force 1 July 2023; own pension capital; risk by age | burden | DNB, https://www.dnb.nl/algemeen-nieuws/achtergrond-2025/vijf-vragen-over-de-overgang-naar-het-nieuwe-pensioenstelsel/ |
| Deadline 1 January 2028; same premium for everyone; conversion; about 40 to 55 may lose, compensation possible; rises and falls faster | burden | Rijksoverheid, https://www.rijksoverheid.nl/onderwerpen/pensioen/overgang-naar-nieuwe-pensioenstelsel and .../vraag-en-antwoord/wat-verandert-er-met-het-nieuwe-pensioenstelsel-voor-mij |
| Old system: young partly paid for old; after 2008 little indexation and some cuts | burden | Explanatory memorandum, https://zoek.officielebekendmakingen.nl/kst-36067-3.html |
| 20 May 2025: individual right to object rejected 73 to 72; arguments of both sides | burden | NOS, https://nos.nl/l/2568048 and https://nos.nl/l/2564552 |

Textbook ideas without a source of their own, kept because no economist disputes them: interest as a price, compound interest, annuity and linear loan, collateral, APR, deficit and debt, price and yield of a bond move opposite ways, self-fulfilling runs, Prinsjesdag. The example sums are invented and say so or are plainly examples.

## Where the money-and-inflation view went

In the Expert lesson, part `print`: Friedman, the BIS study for it, and against it the absent link at low inflation, the fading after 2022 and swings in velocity. No verdict.

## Glossary terms

Basis: rente, aflossen, annuïteit, onderpand, JKP. Werkkennis: begroting, tekort, overheidsschuld, bbp, schuldquote. Gevorderd: obligatie, koers, coupon, spread, TPI. Expert: houdbaarheid, monetaire financiering, geldgroei, invaren, pensioenvermogen. English in the en file, same order.

## Model cards (a card that turns around)

| Lesson, part | Model | Front and back | Known picture, author and year |
|---|---|---|---|
| loan, compound | The snowball (compound interest) | a ball growing downhill; back: €100 at 5% after 1, 14, 28 years | own drawing; textbook |
| loan, repay | Annuity against linear | two stacks of monthly bars, interest and repayment; back: which pays more interest | textbook graph, own drawing |
| budget, gap | The bathtub: flow and stock | tap, drain, water level; back: deficit, surplus, debt | yes, the stock-and-flow bathtub from system dynamics (author and year to be looked up) |
| budget, ratio | The debt ratio | a fraction, debt over GDP; back: two ways it falls | own drawing |
| bonds, price | Price and yield seesaw | seesaw: price down, yield up; back: the €95 example | textbook, own drawing |
| bonds, panic | The self-feeding loop | circle doubt, higher rate, dearer borrowing, more doubt; back: where a lender of last resort cuts it | De Grauwe 2011, own drawing |
| bonds, rules | 3 and 60 | two gauges; back: 2024 spending path | Maastricht Treaty (year to be checked), own drawing |
| burden, growth | r against g | two arrows on the fraction; back: the snowball up or down the hill | textbook (r - g), own drawing |
| burden, print | Quantity equation M x V = P x Y | four boxes; back: if V moves, the link loosens | known formula, usually credited to Irving Fisher (year to be looked up; the letters are not in the lesson yet) |
| burden, wtp | One big pot to own pots | before and after; back: age and risk | own drawing |

First: snowball, bathtub, price-yield seesaw, self-feeding loop, one pot to own pots.

## Chart requests (not in the lesson files)

| Where | Chart | Data |
|---|---|---|
| budget, ratio | Two panels on one time axis: columns debt in euro, line debt ratio | NL 2010: 379 bn, 58.9; 2015: 446 bn, 63.8; 2020 53.4; 2025: 524 bn, 44.7 (ratios per year in gov_10dd_edpt1: 2009 56.3, 2010 58.9, 2011 61.2, 2012 65.7, 2013 67.2, 2014 67.2, 2015 63.8, 2016 60.9, 2017 56.0, 2018 51.6, 2019 47.7, 2020 53.4, 2021 50.5, 2022 48.4, 2023 45.9, 2024 44.0, 2025 44.7; fetch the euro series for the other years) |
| bonds, panic | Lines: ten-year rate DE and IT, 2007 to 2025 | IT 4.49 4.68 4.31 4.04 5.42 5.49 4.32 2.89 1.71 1.49 2.11 2.61 1.95 1.17 0.81 3.16 4.28 3.71 3.59; DE 4.22 3.98 3.22 2.74 2.61 1.50 1.57 1.16 0.50 0.09 0.32 0.40 -0.25 -0.51 -0.37 1.14 2.43 2.32 2.59 (irt_lt_mcby_a). Zero line drawn and named |
| bonds, spread | Bars: debt ratio end 2025 next to ten-year rate 2025 | DE 62.8 and 2.59; NL 44.7 and 2.80; IT 136.7 and 3.59. Note that NL has less debt than DE and a higher rate: say so or leave NL out |
| burden, growth | Two panels: Greek debt in euro (flat) and ratio (falling), 2020 to 2025 | 351, 364, 368, 369, 365, 363 bn; 209.4, 197.3, 177.8, 164.0, 153.5, 145.4 % |

## Painting requests (not sent to Merijn yet)

Style and first line as under "Lesson paintings" in `briefs/gemini-image-kit.md` (no Ken, 3:2, no people, no legible text or numbers).

| Request | Scene |
|---|---|
| Scene – world.money.loan | A small snowball rolling down a gentle snowy hill, leaving a widening track, a wooden house with warm windows at the foot. |
| Scene – world.money.budget | An old white bathtub standing in a meadow, the tap running and the drain open, evening light on the water. |
| Scene – world.money.bonds | A harbour quay with two sailing boats of the same size, one riding high and calm, one low with a heavy load, a lighthouse behind. |
| Scene – world.money.burden | A mountain path with a hiker's large backpack leaning on a rock, the path climbing on to a clear summit. |

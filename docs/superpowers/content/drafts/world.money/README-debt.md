# world.money, topic "Rente, schuld en de staat" (reviewed 23 December)

> After the final review (23 December 2026) the live files lead: `src/content/courses/world/money.nl.js` and `money.en.js`. The draft lesson files in this folder were not updated; what changed is in `docs/superpowers/content/reviews/world.money-final-review.md`.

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
  'world.money.burden': ['growth', 'cheap', 'limit', 'print', 'money', 'wtp', 'switch', 'debate'],
},
questions: { 'world.money.loan': 6, 'world.money.budget': 6, 'world.money.bonds': 6, 'world.money.burden': 8 },
```

`checkBy` 1 March 2027 is enough for this topic too: the only figure that is not a closed period is the Wtp deadline ("stand december 2026").

## Sources (opened on 23 December 2026, in full text in the review)

| Claim | Lesson | Source |
|---|---|---|
| Interest on student debt: based on what the state pays on its bonds; fixed five years after study; 2.57% for 2025 under the 35-year rules | loan | DUO press release, https://duo.nl/organisatie/pers/rentepercentages-studiefinanciering-voor-2025-bekend.jsp ; https://duo.nl/particulier/rente.jsp |
| Mortgage interest relief for new mortgages: annuity or linear within 30 years | loan | Rijksoverheid, https://www.rijksoverheid.nl/vraag-en-antwoord/huis-kopen/hypotheekrenteaftrek |
| Linear and annuity; with inflation around 3% or higher the annuity comes out slightly ahead | loan | Consumentenbond, https://www.consumentenbond.nl/hypotheek/starter/hypotheek-voor-starters-annuiteiten-of-lineaire-hypotheek |
| Secured loans often carry a lower rate | loan | Bankrate, https://www.bankrate.com/loans/personal-loans/what-is-a-secured-loan/ |
| APR covers rate and fees | loan | CFPB, https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/ |
| Compound interest | loan | SEC, https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest |
| Prinsjesdag, Miljoenennota; both houses approve the budget | budget | Tweede Kamer, https://www.tweedekamer.nl/zo-werkt-de-kamer/prinsjesdag-en-rijksbegroting ; https://www.rijksoverheid.nl/vraag-en-antwoord/overheidsfinancien/wat-is-de-rijksbegroting |
| Bond prices and market rates move in opposite directions | bonds | SEC investor bulletin, https://www.investor.gov/news-alerts/investor-bulletins/investor-bulletin-fixed-income-investments-when-interest-rates-go-pri |
| Central bank as lender of last resort in bond markets (a plea, by De Grauwe) | bonds | https://researchonline.lse.ac.uk/id/eprint/52533/ |
| 2015 warning that bond buying lowers the pressure on governments | bonds | Bundesbank, https://www.bundesbank.de/en/tasks/topics/-purchase-of-government-bonds-harbours-risks--666698 |
| 2025: revenue 510.2 bn, mostly taxes and contributions; spending 529.1 bn, almost half social benefits; deficit 18.9 bn (1.6%); debt 524 bn (+32), ratio 44.7%, first rise since 2020; interest 8.5 bn, rising since 2022; 12 bn lent to TenneT, counts in debt and not in deficit | budget | CBS, "Overheidstekort en -schuld toegenomen in 2025" (1 Sept 2026), https://www.cbs.nl/nl-nl/longread/diversen/2026/overheidstekort-en-schuld-toegenomen-in-2025?onepage=true |
| Debt 2010: 379 bn and 58.9% of GDP; interest 0.7% of GDP in 2025 | budget | Eurostat gov_10dd_edpt1 (update 21 Oct 2026), https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1 |
| Dutch state loans, coupon, maturity, AAA | bonds | DSTA, https://english.dsta.nl/subjects/c/capital-markets |
| Ten-year rates, annual averages: NL 2020 -0.38, 2025 2.80; DE 2020 -0.51, 2011 2.61, 2025 2.59; IT 2011 5.42, 2025 3.59; EL 2012 22.5 | bonds, burden | Eurostat irt_lt_mcby_a, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a |
| End 2025 debt IT 136.7%, DE 62.8%; interest IT 3.8%, DE 1.1% of GDP | bonds | Eurostat gov_10dd_edpt1, as above |
| Spreads 2010-11: large part not explained by debt figures, self-fulfilling | bonds | De Grauwe and Ji (2013), https://eprints.lse.ac.uk/49648/ |
| Spreads: fundamentals, with markets more sensitive to them in the crisis; liquidity counts too (euro area in general, not said of NL) | bonds | ECB Working Paper 1781 (2015), https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1781.en.pdf |
| "Whatever it takes", within the mandate | bonds | ECB, 26 July 2012, https://www.ecb.europa.eu/press/key/date/2012/html/sp120726.en.html |
| TPI and its conditions, secondary market | bonds | ECB, 21 July 2022, https://www.ecb.europa.eu/press/pr/date/2022/html/ecb.pr220721~973e6e7273.en.html |
| 3% and 60% | bonds | Protocol 12 to the EU Treaty, https://publications.europa.eu/resource/celex/12016M%2FPRO%2F12 |
| Adjustment period four years, up to seven; net expenditure without interest; 1 point a year above 90%, 0.5 between 60 and 90 | bonds | Regulation (EU) 2024/1263, https://publications.europa.eu/resource/celex/32024R1263 |
| 26 July 2024: excessive deficit decisions for seven countries, with Italy and France | bonds | Council, CM 3736/24, https://data.consilium.europa.eu/doc/document/CM-3736-2024-INIT/en/pdf |
| Greek debt 209.4% (2020) to 145.4% (2025); 351 to 363 bn euro; GDP 168 to 250 bn | burden | Eurostat gov_10dd_edpt1 and nama_10_gdp |
| Blanchard: debt may have little cost if safe rates stay below growth; warns of risk premia; no plea for more debt | burden | Blanchard, PIIE WP 19-4, https://www.piie.com/sites/default/files/documents/wp19-4.pdf |
| 90% threshold, the original finding (median about 1% lower above 90%), the errors admitted, corrected figures still lowest above 90% but without the drop; the authors' 2010 note that 89 against 91 is no cliff | burden | Reinhart and Rogoff, Errata, 5 May 2013, https://carmenreinhart.com/wp-content/uploads/2020/04/36_data.pdf |
| 2.2% instead of -0.1%; critics find modestly lower growth | burden | Herndon, Ash and Pollin, PERI WP 322, https://peri.umass.edu/wp-content/uploads/joomla/images/WP322.pdf |
| The Excel formula left out five of the twenty countries | burden | The Conversation, 22 April 2013, https://theconversation.com/the-reinhart-rogoff-error-or-how-not-to-excel-at-economics-13646 (final review, 23 December 2026; the PERI page could not be opened again then) |
| Germany 2025: GDP in money +3.3% (4,386.9 to 4,529.7 billion) against a ten-year rate of 2.6% | burden | Eurostat nama_10_gdp and irt_lt_mcby_a, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp (final review, 23 December 2026) |
| Central banks may not buy debt directly from governments | burden | Article 123 TFEU, https://publications.europa.eu/resource/celex/12016E123 |
| ECB bought government bonds on the market (asset purchase programme) | burden | ECB, https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/app.en.html |
| Friedman 1970 quote; velocity swings | burden | St. Louis Fed (Nov 2026), https://www.stlouisfed.org/on-the-economy/2026/nov/does-money-supply-growth-predict-us-inflation |
| Money growth and inflation: strong link at high inflation, nearly absent at low; lost significance after 2022 | burden | BIS Bulletin 67, https://www.bis.org/publ/bisbull67.htm ; BIS, January 2024, https://www.bis.org/speeches/sp240124.htm |
| Wtp in force 1 July 2023 | burden | https://www.accountant.nl/nieuws/2023/6/overgang-naar-nieuw-pensioenstelsel-start-op-1-juli/ |
| Deadline 1 January 2028; same premium for everyone; conversion; about 40 to 55 may lose, compensation possible; rises and falls faster | burden | Rijksoverheid, https://www.rijksoverheid.nl/onderwerpen/pensioen/overgang-naar-nieuwe-pensioenstelsel and .../vraag-en-antwoord/wat-verandert-er-met-het-nieuwe-pensioenstelsel-voor-mij |
| The pension fund or insurer invests the contribution ("Een pensioenfonds of verzekeraar belegt de premie die je voor je pensioen afdraagt"); in some schemes the member may choose a profile, hence "in most schemes" | burden | Rijksoverheid, questions and answers on the new pension act, 4 July 2023, https://www.rijksoverheid.nl/binaries/rijksoverheid/documenten/publicaties/2023/05/30/antwoorden-op-vragen-over-nieuw-pensioenstelsel/vragen+nieuwe+pensioenwet++4+juli+2023.pdf (opened 26 December 2026) |
| Old system: young partly paid for old; risk by age; after 2008 little indexation and some cuts | burden | Explanatory memorandum, https://zoek.officielebekendmakingen.nl/kst-36067-3.html |
| 20 May 2025: individual right to object rejected 73 to 72; arguments of both sides | burden | NOS, https://nos.nl/l/2568048 and https://nos.nl/l/2564552 |

Textbook ideas without a source of their own, kept because no economist disputes them: interest as a price, deficit and debt, refinancing, the bank run as a self-fulfilling story. The example sums are invented and say so or are plainly examples.

## Where the money-and-inflation view went

In the Expert lesson, part `print`: Friedman, the BIS study for it, and against it the absent link at low inflation, the fading after 2022 and swings in velocity. No verdict.

## Glossary terms

Basis: rente, aflossen, annuïteit, onderpand, JKP. Werkkennis: begroting, tekort, overheidsschuld, bbp, schuldquote. Gevorderd: obligatie, koers, coupon, spread, TPI. Expert: houdbaarheid, monetaire financiering, geldgroei, invaren, pensioenvermogen. English in the en file, same order.

## Model cards (a card that turns around)

| Lesson, part | Model | Front and back | Known picture, author and year |
|---|---|---|---|
| loan, compound | The snowball (compound interest) | a ball growing downhill; back: €100 at 5% after 1, 14, 28 years | own drawing; textbook |
| loan, repay | Annuity against linear | two stacks of monthly bars, interest and repayment; back: which pays more interest | textbook graph, own drawing |
| budget, gap | The bathtub: flow and stock | tap, drain, water level; back: deficit, surplus, debt | the stock-and-flow bathtub of system dynamics; Booth Sweeney and Sterman, "Bathtub dynamics", 2000 (https://proceedings.systemdynamics.org/2000/PDFs/sweeney4.pdf) |
| budget, ratio | The debt ratio | a fraction, debt over GDP; back: two ways it falls | own drawing |
| bonds, price | Price and yield seesaw | seesaw: price down, yield up; back: the €95 example | textbook, own drawing |
| bonds, panic | The self-feeding loop | circle doubt, higher rate, dearer borrowing, more doubt; back: where a buyer standing by cuts it | De Grauwe and Ji 2013, own drawing |
| bonds, rules | 3 and 60 | two gauges; back: 2024 spending path | Protocol 12 to the EU Treaty, own drawing |
| burden, growth | r against g | two arrows on the fraction; back: the snowball up or down the hill | textbook (r - g), own drawing |
| burden, money | Quantity equation M x V = P x Y | four boxes; back: if V moves, the link loosens | Irving Fisher, The Purchasing Power of Money, 1911 (he writes T for trade; MV = PY as in the St. Louis Fed article). The card must explain the letters |
| burden, switch | One big pot to own pots | before and after; back: age and risk | own drawing |

First: snowball, bathtub, price-yield seesaw, self-feeding loop, one pot to own pots.

## Chart requests (not in the lesson files)

| Where | Chart | Data |
|---|---|---|
| budget, ratio | Two panels on one time axis: columns debt in euro, line debt ratio | NL 2009 to 2025, debt in bn euro: 355, 379, 402, 433, 447, 456, 446, 438, 420, 406, 395, 436, 450, 481, 482, 491, 524; ratio: 56.3, 58.9, 61.2, 65.7, 67.2, 67.2, 63.8, 60.9, 56.0, 51.6, 47.7, 53.4, 50.5, 48.4, 45.9, 44.0, 44.7 (gov_10dd_edpt1) |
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

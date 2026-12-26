# world.money, topic "Geld en inflatie" (draft)

> After the final review (23 December 2026) the live files lead: `src/content/courses/world/money.nl.js` and `money.en.js`. The draft lesson files in this folder were not updated; what changed is in `docs/superpowers/content/reviews/world.money-final-review.md`.

> Fact check 25 December 2026 (dated figures, sources reopened): two lines changed in the live files.
> Student debt rate, lesson loan: 2.70% for 2027 under the 35-year rules (was 2.57% for 2025), DUO, 7 October 2026, https://duo.nl/organisatie/pers/rentepercentages-studiefinanciering-voor-2027-zijn-bekend.jsp
> Suez share, lesson shocks: now in the past tense (about 12% in 2021), MFAT, 18 April 2021 (link in README-trade.md).

First topic of Wereldkennis (spec `docs/superpowers/specs/2026-12-18-the-world-design.md`, pilot D3). Four lessons, each split into parts, nl and en with the same shape and key positions.

Files: `inflation.nl.js`, `inflation.en.js`, `openers.world.js` (levels 2 to 4). When wired, the two lesson files become `src/content/courses/world/money.nl.js` and `money.en.js`; later topics are appended to the same files.

## Lessons

| Id | Level | Title | Parts |
|---|---|---|---|
| world.money.money | Basis | Geld en prijzen | use, bank, basket, slower, power |
| world.money.measure | Werkkennis | Hoe het cijfer ontstaat | weights, home, yours, causes, index |
| world.money.ecb | Gevorderd | De ECB en de rente | goal, lever, chain, pace, shock |
| world.money.tradeoffs | Expert | Waar economen over twisten | who, two, target, cause, limits, wage |

## Index entry to add (subject plumbing is not built)

```js
{ id: 'world.money', subject: 'world', level: 1, checkBy: '2027-03-01', /* track, title, blurb as the plumbing decides */
  topics: [{ id: 'inflation', title: { en: 'Money and inflation', nl: 'Geld en inflatie' }, levels: ['world.money.money', 'world.money.measure', 'world.money.ecb', 'world.money.tradeoffs'] }],
  comingTopics: [ /* debt, growth, trade, titles from spec 2.3 */ ],
  lessons: ['world.money.money', 'world.money.measure', 'world.money.ecb', 'world.money.tradeoffs'],
  parts: {
    'world.money.money': ['use', 'bank', 'basket', 'slower', 'power'],
    'world.money.measure': ['weights', 'home', 'yours', 'causes', 'index'],
    'world.money.ecb': ['goal', 'lever', 'chain', 'pace', 'shock'],
    'world.money.tradeoffs': ['who', 'two', 'target', 'cause', 'limits', 'wage'],
  },
  questions: { 'world.money.money': 6, 'world.money.measure': 6, 'world.money.ecb': 6, 'world.money.tradeoffs': 6 } },
```

`checkBy` is 1 March 2027: the only figures that age are the 2026 CPI weights (lesson measure: 11, 12 and just over 3 percent); CBS publishes the new ones in February. All other figures are closed periods.

## Sources (all opened on 23 December 2026, by the writer or in the review)

| Claim | Lesson | Source |
|---|---|---|
| October 2023: all prices -0.4%, food (CPI011000, without drinks) +7.9%, energy -58.1%, against a year earlier | money pre | CBS StatLine 86141NED, https://opendata.cbs.nl/ODataApi/odata/86141NED |
| Weights 2026: food 10,558, imputed rent 12,222, energy 3,459 (gas, electricity, district heating), motor fuels 2,497 (of 100,000) | measure | same table |
| Annual inflation 2022 10.0, 2023 3.8, 2025 3.3 | money, measure, tradeoffs | CBS StatLine 70936ned, https://opendata.cbs.nl/ODataApi/odata/70936ned |
| Note: the new series 86141NED (2025 = 100) gives 3.2 for 2025, the published 2015 = 100 series 3.3. The lessons use the published 3.3 | money, tradeoffs | CBS StatLine 86141NED and 83131NED (final review, 23 December 2026) |
| 2022: CPI 10.0, HICP 11.6; the HICP leaves out the owned home | measure | CBS, "Inflatie 10 procent in 2022", https://www.cbs.nl/item?amp=&sc_itemid=5f0fc8ae-c18a-4bbf-bfac-3f3a19250f93&sc_lang=nl-nl |
| In the Dutch HICP energy weighs more than in the CPI; the CPI holds imputed rent | measure | IMF, Netherlands Selected Issues 2023/021, https://www.imf.org/-/media/files/publications/selected-issues-papers/2023/english/sipea2023021.pdf.md (opened 24 December 2026) |
| Rents +3.0% in July 2022 (against energy) | measure (why) | CBS, https://www.cbs.nl/nl-nl/nieuws/2022/31/inflatie-stijgt-naar-10-3-procent-in-juli |
| Sept 2022 14.5%, without energy and motor fuels 6.5% | measure | CBS, https://www.cbs.nl/nl-nl/nieuws/2022/40/inflatie-stijgt-naar-14-5-procent-in-september |
| CPI method: shop files, web scrapers, no price collectors in shops since 2020, imputed rent, house purchase and loan interest excluded, yearly weights, indexation | measure | CBS, CPI long description 2026, https://www.cbs.nl/nl-nl/longread/diversen/2026/cpi-lange-onderzoeksbeschrijving?onepage=true |
| 2021-22 in the euro area: supply first, demand more later; energy important, not predominant | measure, tradeoffs | ECB blog, 1 Sept 2026, https://www.ecb.europa.eu/press/blog/date/2026/html/ecb.blog20260901~8d48e51f14.en.html |
| Money: mostly bank money, created by lending, gone on repayment; three functions | money | ECB, "What is money?", https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html |
| Banks need not collect savings first; buffers limit lending | money | DNB, https://www.dnb.nl/algemeen-nieuws/achtergrond-2026/econoom-niels-gilbert-over-waarom-een-centrale-bank-niet-zomaar-even-geld-kan-bijdrukken/ (writer; not reopened in the review) |
| Inflation is a broad rise, weighted basket | money | ECB, "What is inflation?", https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.en.html (writer) |
| 2% medium-term symmetric target, HICP, reasons; the Treaty gives no number | ecb, tradeoffs | ECB, https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.en.html |
| Patience with temporary shocks | ecb | ECB, medium-term orientation, https://www.ecb.europa.eu/mopo/strategy/medium-term-orientation/html/index.en.html |
| First country with inflation targeting, Act in force February 1990, target 0 to 2 | tradeoffs | RBNZ speech in the RBA conference volume 2018, https://www.rba.gov.au/publications/confs/2018/mcdermott-williams.html |
| Unexpected inflation moves wealth from savers to borrowers; low incomes hit harder, limited investment options | tradeoffs | ECB, https://www.ecb.europa.eu/mopo/intro/benefits/html/index.en.html |
| Transmission channels, long and uncertain lags, exchange rate, expectations | ecb | ECB, https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html |
| Peak effect on inflation on average in the second year | ecb pre | ECB speech, 11 Oct 2022, https://www.ecb.europa.eu/press/key/date/2022/html/ecb.sp221011~5062b44330.en.html |
| Deposit rate: below zero 11 June 2014 to 27 July 2022, -0.50 to 4.00 on 20 Sept 2023 | ecb | ECB, https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html |
| 8 Sept 2022: +0.75, inflation 9.1% in August, "dampen demand and guard against" higher expectations, slowdown expected | ecb | ECB, https://www.ecb.europa.eu/press/pr/date/2022/html/ecb.mp220908~c1b6839378.en.html |
| Mortgage rates rose more than savings rates 2022-23, and why | ecb | DNB, https://www.dnb.nl/algemeen-nieuws/achtergrond-2023/lenen-is-duurder-wat-zijn-de-gevolgen/ |
| Agreed wages 2025 +5.0; 2020 to 2025 wages +25.1, prices +25.0 | tradeoffs | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/01/cao-lonen-stijgen-in-2025-met-5-0-procent |
| 2022 agreed wages +3.2 against inflation 10.0; made up after three years | tradeoffs | CBS, https://longreads.cbs.nl/dearbeidsmarktincijfers-2025/lonen-en-loonkosten/ |
| Research series against official: Sept 2022 7.8 and 14.5, Jan 2023 11.6 and 7.6; lower until, higher after November 2022; same level at the end; running contracts since June 2023 | tradeoffs | CBS, https://www.cbs.nl/en-gb/background/2023/26/cbs-switches-to-new-method-for-calculating-energy-prices-in-the-cpi |
| Supply shocks primary, mostly energy and food | tradeoffs | ECB Occasional Paper 343 (2024), https://www.ecb.europa.eu/pub/pdf/scpops/ecb.op343~ab3e870d21.en.pdf |
| Demand primary, also in the euro area | tradeoffs | Paper for the ECB Forum in Sintra (2024), https://www.ecb.europa.eu/pub/pdf/sintra/ecb.forumcentbankpub2024_Primiceri_paper.en.pdf |
| Euro area since early 2022: profits 45%, import costs about 40%, labour 25%, taxes slightly negative | tradeoffs (in words) | IMF blog (June 2023), https://www.imf.org/en/Blogs/Articles/2023/06/26/europes-inflation-outlook-depends-on-how-corporate-profits-absorb-wage-gains |
| Debate 2% versus 3% or a range | tradeoffs | OFCE blog (April 2024), https://www.ofce.sciences-po.fr/blog2024/en/2024/20240404_CBFS/index.html |
| Blanchard argues that 3% may be the right target | tradeoffs | PIIE, https://www.piie.com/blogs/realtime-economics/piies-most-read-content-2022 (opened in the final review, 23 December 2026) |

Views and their holders: for 3% "among others a former IMF chief economist" (Blanchard, named in the OFCE text and, since the final review, in the lesson); the credibility objection and the range are as OFCE reports them. Textbook ideas without a source of their own, kept because no economist disputes them: disinflation and deflation, purchasing power, one currency has one rate, demand against supply shock, wage-price spiral. "People delay purchases when prices fall" is softened to "may".

Do not use beside each other: agreed wages after inflation for 2023 (-1.6, CBS, which uses the research series for energy) and official inflation for 2023 (3.8). They rest on two methods and seem to contradict each other.

## Glossary terms

Basis: inflatie, desinflatie, deflatie, koopkracht, giraal geld. Werkkennis: consumentenprijsindex, weging, toegerekende huur, HICP, indexeren. Gevorderd: ECB, depositorente, transmissie, wisselkoers. Expert: tweederonde-effect, loon-prijsspiraal, bandbreedte, inflatieverwachting. English equivalents are in the en file, in the same order.

## Picture requests (not sent to Merijn yet)

Style and first line as under "Lesson paintings" in `briefs/gemini-image-kit.md` (no Ken, 3:2, no people, no legible text or numbers).

| Request | Scene |
|---|---|
| Scene – world.money.money | A shopping basket with bread, coffee and vegetables on a shop counter, a few coins and a blank bank card beside it, soft morning light. |
| Scene – world.money.measure | A kitchen table with a long blank till receipt, a set of old brass balance scales holding a loaf on one side and a small house model on the other. |
| Scene – world.money.ecb | The hallway of a block of flats in the evening, one large round thermostat dial without numbers on the wall, warm light under some doors and cold blue light under others. |
| Scene – world.money.tradeoffs | A wooden seesaw in an empty park, a piggy bank on one end and a small brick house on the other, long evening shadows. |

## Chart requests (not in the lesson files)

| Where | Chart | Data and source |
|---|---|---|
| money, part slower | Two panels on one time axis: columns with yearly inflation, line with the price level (2020 = 100). The point: columns shrink, the line keeps rising. | inflation 2021 to 2025: 2.7, 10.0, 3.8, 3.3, 3.3 (CBS 70936ned); level worked out from it: 102.7, 113.0, 117.3, 121.1, 125.1 |
| measure, part weights | Bars: weight in the CPI 2026, percent | own home (imputed) 12.2; food 10.6; rent 6.3; gas, electricity, heating 3.5; motor fuels 2.5 (CBS 86141NED). Replace with `checkBy`. |
| ecb, part lever | Step line: deposit rate, 2014 to June 2025 (closed; no "today" point) | 11 Jun 2014 -0.10; 10 Sep 2014 -0.20; 9 Dec 2015 -0.30; 16 Mar 2016 -0.40; 18 Sep 2019 -0.50; 27 Jul 2022 0.00; 14 Sep 0.75; 2 Nov 1.50; 21 Dec 2.00; 8 Feb 2023 2.50; 22 Mar 3.00; 10 May 3.25; 21 Jun 3.50; 2 Aug 3.75; 20 Sep 2023 4.00; 12 Jun 2024 3.75; 18 Sep 3.50; 23 Oct 3.25; 18 Dec 3.00; 5 Feb 2025 2.75; 12 Mar 2.50; 23 Apr 2.25; 11 Jun 2025 2.00 (ECB key rates page). Zero line drawn and named. |
| tradeoffs, part limits | Two lines that cross: official inflation and research series, Jan 2021 to May 2023 | monthly table in the CBS English article of 2023 (above). Build this one first: the crossing is the point of the card. |

## Model cards (a card that turns around)

| Lesson, part | Model | Front and back | Known picture? |
|---|---|---|---|
| money, use | Three jobs of money | three icons; back: one example each | textbook trio, own drawing |
| money, bank | Money made by a loan | the bank's page with two lines (loan, balance); back: both crossed out after repayment | own drawing |
| measure, weights | The weighted basket | basket with parts drawn to size; back: how a price rise times weight moves the figure | own drawing |
| measure, causes | Demand or supply shock | supply and demand cross, demand shifts right; back: supply shifts left; both times the price rises | yes, the textbook cross (author and year still to be looked up) |
| measure, yours | CPI and HICP | two overlapping circles, imputed rent only in the CPI | own drawing |
| ecb, chain | From rate to price (transmission) | the ECB's own scheme, cut to four steps; back: the side roads, expectations and the exchange rate | yes, ECB transmission page |
| tradeoffs, target | 2, 3 or a range | a ruler with three marks; back: who argues what | own drawing |
| tradeoffs, cause | Wage-price spiral | the circle prices, wage demands, costs, prices; back: where it can stop | yes, textbook |

First: demand or supply shock, transmission, wage-price spiral, three jobs of money. A Phillips curve card (trade-off with jobs) only if a lesson introduces it; it does not now.

## Pattern for the other topics

See "For the other topics" in `docs/superpowers/content/reviews/world.money-inflation-review.md`; it replaces the list that stood here.

## Charts in the app (`src/content/courses/pictures/world.money.js`)

All sources opened 23 December 2026. The bank's five charts are listed in README-bank.md.

| Chart | Source | Period |
|---|---|---|
| prices | CBS StatLine 70936ned, https://opendata.cbs.nl/ODataApi/odata/70936ned | 2021-2025 |
| weights | CBS StatLine 86141NED (CPI weights), https://opendata.cbs.nl/ODataApi/odata/86141NED | 2026 |
| rate | ECB data portal, https://data-api.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.DFR.LEV | end of 2014-2025 |
| research | CBS, https://www.cbs.nl/en-gb/background/2023/26/cbs-switches-to-new-method-for-calculating-energy-prices-in-the-cpi | June 2021 to May 2023 |
| ratio | Eurostat gov_10dd_edpt1, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1?geo=NL | 2009-2025 |
| spread | Eurostat gov_10dd_edpt1 (debt) and irt_lt_mcby_a, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a; NL rate as in README-debt.md | 2025 |
| yields | Eurostat irt_lt_mcby_a, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a?geo=IT&geo=DE | 2007-2025 |
| greece | Eurostat gov_10dd_edpt1, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1?geo=EL | 2020-2025 |
| volume, years | CBS StatLine 85879NED, https://opendata.cbs.nl/ODataApi/odata/85879NED | 2024; 2019-2024 |
| share | CBS StatLine 85891NED (market sector), https://opendata.cbs.nl/ODataApi/odata/85891NED | 2000-2023 (2024 and 2025 provisional, left out) |
| tight | CBS, https://www.cbs.nl/nl-nl/longread/de-nederlandse-economie/2026/de-nederlandse-economie-in-2025?onepage=true | second quarter 2016-2025 |
| cents, exportgdp | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/45/export-van-diensten-levert-meer-op-en-creeert-meer-banen | 2025; 2010-2025 |

Left out for lack of complete data: the swap chart of trade by partner country (only Germany, Belgium and France given) and the geo chart of chip-machine exports by destination (no values).

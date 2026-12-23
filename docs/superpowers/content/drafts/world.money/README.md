# world.money, topic "Geld en inflatie" (draft)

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
{ id: 'world.money', subject: 'world', level: 1, checkBy: '2027-02-15', /* track, title, blurb as the plumbing decides */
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

`checkBy` is 15 February 2027: CBS new weights (January), the next ECB decision (4 February 2027, date from a search result, not from the ECB page) and newer inflation figures.

## Sources (all opened on 23 December 2026)

| Claim | Lesson | Source |
|---|---|---|
| CPI inflation Nov 2026 3.4%, Oct 3.7% | money, measure | CBS, "Inflatie daalt naar 3,4 procent in november", https://www.cbs.nl/nl-nl/nieuws/2026/50/inflatie-daalt-naar-3-4-procent-in-november |
| Food (CPI011000) 1.6% cheaper y/y in Nov 2026; weights 2026: food 10,558, actual rent 6,348, imputed rent 12,222, energy 3,459, motor fuels 2,497 (of 100,000) | money pre, measure | CBS StatLine 86141NED, https://opendata.cbs.nl/ODataApi/odata/86141NED |
| Annual inflation 2022 10.0, 2023 3.8 | money | CBS StatLine 70936ned, https://opendata.cbs.nl/ODataApi/odata/70936ned |
| Sept 2022 14.5%, without energy and motor fuels 6.5% | measure | CBS, https://www.cbs.nl/nl-nl/nieuws/2022/40/inflatie-stijgt-naar-14-5-procent-in-september |
| CPI method: transaction data, web scrapers, no shop price collectors since 2020, imputed rent, house purchase and loan interest excluded, yearly weights, CPI versus HICP, indexation use | measure | CBS, CPI long description 2026, https://www.cbs.nl/nl-nl/longread/diversen/2026/cpi-lange-onderzoeksbeschrijving?onepage=true |
| HICP Nov 2026 NL 2.9, euro area 3.7 | measure | CBS November release (above); the figures were read through a search summary of that release, the reviewer should check them on the page |
| Money is mostly bank money, created by lending, gone on repayment; three functions | money | ECB, "What is money?", https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html |
| Banks need not collect savings first; buffers limit lending | money | DNB, https://www.dnb.nl/algemeen-nieuws/achtergrond-2026/econoom-niels-gilbert-over-waarom-een-centrale-bank-niet-zomaar-even-geld-kan-bijdrukken/ |
| Inflation is a broad rise, weighted basket | money | ECB, "What is inflation?", https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_inflation.en.html |
| 2% medium-term symmetric target, HICP, reasons (deflation margin, lower bound, country differences, wage rigidity, measurement bias); Treaty gives no number | ecb, tradeoffs | ECB, https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.en.html |
| Price stability: transfer from savers to borrowers, low incomes hit harder | tradeoffs | ECB, https://www.ecb.europa.eu/mopo/intro/benefits/html/index.en.html |
| Transmission channels; long, variable, uncertain lags | ecb | ECB, https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html |
| Deposit rate history and 2.75% from 23 Dec 2026 | ecb | ECB, https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html |
| 17 Dec 2026 decision and reasons | ecb | ECB, https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html |
| March 2026: war in the Middle East, rates held | measure, ecb | ECB, https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp260319~3057739775.en.html |
| Trade-offs unavoidable with a negative energy supply shock | ecb | ECB speech, May 2026, https://www.ecb.europa.eu/press/key/date/2026/html/ecb.sp260506~1bbd4ed780.en.html |
| Mortgage rates rose more than savings rates 2022-23, and why | ecb | DNB, "Lenen is duurder. Wat zijn de gevolgen?" (2023), https://www.dnb.nl/algemeen-nieuws/achtergrond-2023/lenen-is-duurder-wat-zijn-de-gevolgen/ |
| Cao wages 2025 +5.0, inflation 3.3, 2023 real -1.6; 2020 to 2025 wages +25.1, prices +25.0 | tradeoffs | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/01/cao-lonen-stijgen-in-2025-met-5-0-procent |
| 2022 cao wages +3.2 against inflation 10 | tradeoffs (why of pre) | CBS, https://longreads.cbs.nl/dearbeidsmarktincijfers-2025/lonen-en-loonkosten/ |
| Sept 2022 research series 7.8 against 14.5; new method since June 2023; no significant difference over the whole period | tradeoffs | CBS, https://www.cbs.nl/en-gb/background/2023/26/cbs-switches-to-new-method-for-calculating-energy-prices-in-the-cpi ; contracts of over 80% of households from the CPI long description |
| US 2021-22: mostly price shocks, labour market later | tradeoffs | Brookings summary of Bernanke and Blanchard (2023), https://www.brookings.edu/articles/what-caused-the-u-s-pandemic-era-inflation/ |
| Europe since early 2022: profits 45%, import costs 40%, labour 25% (taxes negative) | tradeoffs | IMF blog (June 2023), https://www.imf.org/en/Blogs/Articles/2023/06/26/europes-inflation-outlook-depends-on-how-corporate-profits-absorb-wage-gains |
| Debate 2% versus 3% or a range | tradeoffs | OFCE blog (April 2024), https://www.ofce.sciences-po.fr/blog2024/en/2024/20240404_CBFS/index.html |

Views and their holders: for 3% "among others a former IMF chief economist" (Blanchard, named in the OFCE text; not named in the lesson); the credibility objection and the range are as OFCE reports them. Textbook ideas without a source of their own: disinflation and deflation, purchasing power, one currency has one rate, demand against supply shock, wage-price spiral, people delaying purchases when prices fall.

Left out because it could not be confirmed or was not needed: CPB forecasts (seen only in a search summary), the share of energy in euro area inflation in 2022, market expectations for the February 2027 decision.

## Glossary terms

Basis: inflatie, desinflatie, deflatie, koopkracht, giraal geld. Werkkennis: consumentenprijsindex, weging, toegerekende huur, HICP, indexeren. Gevorderd: ECB, depositorente, transmissie, wisselkoers. Expert: tweederonde-effect, loon-prijsspiraal, bandbreedte, inflatieverwachting. English equivalents are in the en file, in the same order.

## Picture requests (not sent to Merijn yet)

Style and first line as under "Lesson paintings" in `briefs/gemini-image-kit.md` (no Ken, 3:2, no people, no legible text or numbers).

| Request | Scene |
|---|---|
| Scene – world.money.money | A shopping basket with bread, coffee and vegetables on a shop counter, a few coins and a blank bank card beside it, soft morning light. |
| Scene – world.money.measure | A kitchen table with a long blank till receipt, a set of old brass balance scales holding a loaf on one side and a small house model on the other. |
| Scene – world.money.ecb | A tall glass bank tower beside a wide river at dusk, a lock with its gates half closed in the foreground. |
| Scene – world.money.tradeoffs | A wooden seesaw in an empty park, a piggy bank on one end and a small brick house on the other, long evening shadows. |

## Chart requests (not in the lesson files)

| Where | Chart | Data and source |
|---|---|---|
| money, part slower | Columns: yearly inflation 2019 to 2025, to show "lower but still up" | 2.6, 1.3, 2.7, 10.0, 3.8, 3.3, 3.3 (CBS 70936ned) |
| measure, part weights | Bars: weight in the CPI 2026, percent | own home (imputed) 12.2; food 10.6; rent 6.3; gas, power, heating fuel 3.5; motor fuels 2.5 (CBS 86141NED) |
| ecb, part lever | Step line: deposit rate | 18 Sep 2019 -0.50; 27 Jul 2022 0.00; 14 Sep 2022 0.75; 2 Nov 2022 1.50; 21 Dec 2022 2.00; 8 Feb 2023 2.50; 22 Mar 3.00; 10 May 3.25; 21 Jun 3.50; 2 Aug 3.75; 20 Sep 2023 4.00; 12 Jun 2024 3.75; 18 Sep 3.50; 23 Oct 3.25; 18 Dec 3.00; 5 Feb 2025 2.75; 12 Mar 2.50; 23 Apr 2.25; 11 Jun 2025 2.00; 17 Jun 2026 2.25; 16 Sep 2.50; 23 Dec 2026 2.75 (ECB key rates page). Zero line drawn and named. |
| tradeoffs, part limits | Two lines: official inflation and research series, Jan 2021 to May 2023 | monthly table in the CBS English article of 2023 (above) |

## Pattern for the other topics

What worked:
- One "Raad eens" pre question per lesson with a surprising true figure (food cheaper while inflation is 3.4; homeowners' own rent weighs more than food; wages and prices level over five years). The surprise teaches the concept of the lesson.
- Opening each part with something he does (paying at the till, his mortgage, a client's contract), then the mechanism, then the number with its period.
- A "said" line that is the common misunderstanding; the situation answers it.
- Level split: what it is, how it is measured, who steers it and how, what is disputed and what the figure cannot tell.
- StatLine OData, ECB and CBS pages give exact figures; a search summary alone is not enough.
- Contested points as positions with their argument (match question), and the `best` question for "strongest counter-argument".

What to avoid:
- Too many figures. Each number in a card must be needed to understand something; it also goes stale.
- Current events as the backbone of a lasting lesson. The 2026 rate rises are used here as the example of a supply shock; keep such use dated and in the example, so that it stays true later.
- The words "altijd, alleen, alle, elke, geen enkele" in wrong options (lint).
- Keys on position 2 and 3: count the positions after writing (here now 6, 6, 6, 5).
- Editing options by searching the question text: a card often repeats it. Count `options:` per lesson instead.

## For the reviewer

- Current facts in lasting lessons: the 2026 energy shock, the deposit rate and the 2026 weights are dated in the text; decide whether the war belongs in the lasting lesson or in "Wereld nu".
- "Geen bank leent aan een ander voor minder dan wat ze veilig bij de centrale bank krijgt" is a simplification (holds for banks with access to the deposit facility).
- "2022 was vooral het tweede" (supply): supported for the US by Bernanke and Blanchard; for the euro area by the CBS figures only in part.
- The ECB faded example gives the ECB's own reason; the objection is in step 1 and 2 and in the situation. Check that this reads as two views, not a verdict.
- Food in the pre question of lesson 1 means food without drinks (with non-alcoholic drinks: 1.7% cheaper).

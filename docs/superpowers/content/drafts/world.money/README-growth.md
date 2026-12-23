# world.money, topic "Groei en werk" / "Growth and work" (draft)

> After the final review (23 December 2026) the live files lead: `src/content/courses/world/money.nl.js` and `money.en.js`. The draft lesson files in this folder were not updated; what changed is in `docs/superpowers/content/reviews/world.money-final-review.md`.

Third topic of the level proposal in the spec (2.3). Four lessons, 4 opening guesses, 24 recall and 8 practice questions per language.

Files: `growth.nl.js`, `growth.en.js`, `growth.openers.js` (levels 2 to 4). When wired, the lessons are appended to `src/content/courses/world/money.nl.js` and `money.en.js`.

## Lessons

| Id | Level | Title | Parts |
|---|---|---|---|
| world.money.gdp | Basis | Wat het bbp meet | value, total, real, outside, head |
| world.money.cycle | Werkkennis | Krimp, werk en per uur | recession, revise, jobless, hour, growth |
| world.money.wages | Gevorderd | Loon, productiviteit en krapte | room, share, dispute, barber, tight |
| world.money.broad | Expert | De grenzen van het bbp | blind, broad, picture, one, client |

## Index entry to add

```js
topics: { id: 'growth', title: { en: 'Growth and work', nl: 'Groei en werk' }, levels: ['world.money.gdp', 'world.money.cycle', 'world.money.wages', 'world.money.broad'] }
parts: {
  'world.money.gdp': ['value', 'total', 'real', 'outside', 'head'],
  'world.money.cycle': ['recession', 'revise', 'jobless', 'hour', 'growth'],
  'world.money.wages': ['room', 'share', 'dispute', 'barber', 'tight'],
  'world.money.broad': ['blind', 'broad', 'picture', 'one', 'client'],
},
questions: { 'world.money.gdp': 6, 'world.money.cycle': 6, 'world.money.wages': 6, 'world.money.broad': 6 },
```

Links, not repeated: inflation (lesson `world.money.money` for purchasing power, `world.money.tradeoffs` for wages against prices), `eng.cost` (making a saving credible to a controller), `eng.flow` (units per hour, bottleneck).

Dated facts: closed periods only, and final years where CBS has them (GDP and debt 2024, labour share and productivity 2023, unemployment 2025, vacancies to 2025, the 2026 monitor on 2025). No `checkBy`.

## Sources (all opened on 23 December 2026)

| Claim | Lesson | Source |
|---|---|---|
| GDP 2024 €1,115,252 million and 2023 €1,050,133 million in current prices; in 2021 prices 940,544 and 930,593 (+1.1); 2024 and 2023 final | gdp | CBS StatLine 85879NED, https://opendata.cbs.nl/ODataApi/odata/85879NED |
| 2024 growth final at 1.1 percent | gdp | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/27/economie-groeit-met-0-2-procent-in-eerste-kwartaal-2026 |
| GDP = gross value added plus taxes minus subsidies on products | gdp | Eurostat glossary, https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:Gross_domestic_product_(GDP) |
| Government debt 43.8 percent of GDP at the end of 2024 | gdp | CBS, "De Nederlandse economie in 2025", https://www.cbs.nl/nl-nl/longread/de-nederlandse-economie/2026/de-nederlandse-economie-in-2025?onepage=true |
| Household services for own use not counted, imputed rent counted | gdp | Stiglitz, Sen, Fitoussi report (2009), par. 107, https://ec.europa.eu/eurostat/documents/8131721/8131772/Stiglitz-Sen-Fitoussi-Commission-report.pdf |
| Recession: CBS description; the two-quarter rule is common in media and disputed among economists | cycle | CBS, https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/recessie |
| 2023: three falling quarters, year first +0.1 | cycle | CBS, https://www.cbs.nl/nl-nl/longread/de-nederlandse-economie/2024/de-nederlandse-economie-in-2023?onepage=true |
| 2023 now -0.6 | cycle | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/27/export-goed-voor-meer-dan-helft-economische-groei (growth table) |
| Unemployed: no paid work, recently looked, available; paid work of any number of hours | cycle | CBS, https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/werkloze-beroepsbevolking |
| 2025 unemployment 3.9 percent; marked final | cycle | CBS economy 2025 article (above); status in StatLine 85224NED |
| Productivity = GDP per hour worked | cycle | CBS, https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/arbeidsproductiviteit |
| Output per hour: 0.31 percent a year 2013 to 2023, 0.86 from 2003 to 2013 (own calculation from final figures) | cycle | CBS StatLine 85879NED (volume) and 85918NED (hours), https://opendata.cbs.nl/ODataApi/odata/85918NED |
| AIQ market sector 81.4 (1995), 70.0 (2023, final), falling trend; definition | wages | CBS, https://www.cbs.nl/nl-nl/nieuws/2026/28/beloning-van-arbeid-steeg-in-2025-sneller-dan-winsten-van-bedrijven |
| AIQ status per year | wages | CBS StatLine 85891NED (2024 and 2025 still provisional) |
| Low productivity growth main reason for low real wage growth | wages | CPB Policy Brief 2018/12, https://www.cpb.nl/sites/default/files/omnidownload/CPB-Policy-Brief-2018-12-Vertraagde-loonontwikkeling-in-nederland-ontrafeld.pdf |
| SEO (May 2023, for VNO-NCW and MKB-Nederland): labour cost per employee in step with productivity since the 1990s; data to 2022 | wages | https://www.vno-ncw.nl/sites/default/files/rapport-seo-loonontwikkeling-en-aiq-in-nederland.pdf |
| Agreed wages lag 6.2 percent 2000-2025, roughly in line 2009-2025; tables 1 and 2: total labour costs also below the room over 2000-2025; 2009-2019 figures revised | wages | Harteveld, ESB, 8 Oct 2026, https://esb.nu/het-is-geen-mythe-dat-de-cao-lonen-achterblijven/ |
| US: link between productivity and median pay (0.7 to 1 point), and divergence since 1973 | wages | Stansbury and Summers, NBER WP 24165 (2017), abstract, PIIE working paper 18-5 (2018), https://www.piie.com/sites/default/files/documents/wp18-5.pdf (NBER refused the request in review) |
| Baumol and Bowen, string quartet; pay rises without productivity gains | wages | https://www.chicagobooth.edu/review/diagnosing-william-baumols-cost-disease ; book year 1966: https://iml.esm.rochester.edu/polyphonic-archive/article/symphony-orchestra-economics-the-fundamental-challenge/index.html | Booth also reports the disagreement on how much it explains.
| Hairdresser and violinist as jobs with little productivity gain (not used by name in the lesson) | wages | CBS definition of productivity (above) |
| Vacancies per 100 unemployed: 22 (Q1 2016), 142 (Q2 2022) | wages | CBS economy 2025 article, figure 5.4 |
| DNB: most who can and want to work already do (named as a key reason), ageing adds to it, almost half part-time, hours hard to raise | wages | https://www.dnb.nl/en/current-economic-issues/labour-market |
| GDP gaps: traffic jams, air pollution, inequality; GDP most widely used measure with international standards | broad | Stiglitz report (above), summary and points 22 onwards |
| Broad prosperity: definition, here and now, later, elsewhere; 2026 edition: almost 85 percent satisfied, incomes among EU highest, largest nitrogen surplus, less contact, less trust | broad | CBS, 20 May 2026, https://www.cbs.nl/nl-nl/nieuws/2026/21/nederlanders-rijk-en-tevreden-maar-minder-met-elkaar-verbonden |
| HDI: life expectancy, education, income | broad | UNDP, https://hdr.undp.org/data-center/human-development-index |
| Open online survey, May 2021, spread through newsletters and organisations, 327 respondents: 48.7 dashboard, 5.9 one number, 45.4 both | broad | ESB, 25 Aug 2021, https://esb.nu/economen-vinden-sturen-op-welvaart-in-praktijk-nog-lastig/ |
| A single headline figure draws attention and compares easily; large dashboards are heterogeneous (par. 135); shifting emphasis does not mean dismissing GDP | broad | Stiglitz report (above) |
| Van den Bergh: alternatives do not repair GDP's gaps; no need for an aggregate progress figure in rich countries | broad | ESB, 11 April 2019, https://esb.nu/het-bbp-vervangen-door-een-brede-welvaartsmaat-is-moeilijk-en-onnodig/ |
| GDP is also a sum of incomes: pay, taxes on production less subsidies, operating surplus and mixed income | gdp | Eurostat glossary, https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:Income_approach (final review, 23 December 2026) |
| Ireland 2015: +26%, assets (mainly intellectual property) moved there, “leprechaun economics” (Krugman), extra measure | broad | Irish Times, https://www.irishtimes.com/business/economy/cso-to-remove-leprechaun-from-economic-statistics-1.2962243 (final review; the figure was revised later, the lesson says “26 percent” for the first reports) |

Textbook ideas without a source of their own: added value avoids double counting; volume against price; GDP per head; more hours or more per hour; a share can fall while the amount rises.

Invented examples (say so by their form, "een klant"): the baker, the pumps, the team of 500 units, the €600,000 company, the factory score.

Left out on purpose: CBS monitor line "per hour worked employees earned about as much after inflation in 2024 as in 2009" (a third method next to SEO and ESB); 2025 productivity +2.4 (based on the unrevised 1.8); the EPI reply to Stansbury and Summers (site refused the request).

## Glossary terms

Basis: bbp, toegevoegde waarde, volumegroei, bbp per inwoner. Werkkennis: recessie, beroepsbevolking, werkloze, arbeidsproductiviteit. Gevorderd: arbeidsinkomensquote, krapte, Baumol-effect, cao-loon. Expert: brede welvaart, monitor, samengestelde indicator, dashboard. English equivalents in the en file, same order.

## Model cards (a card that turns around)

| Lesson, part | Model | Front and back | Known picture, author and year |
|---|---|---|---|
| gdp, value | Added value through a chain | flour, bread, shop as stacked blocks; back: only the new piece of each block counts | own drawing |
| gdp, real | Value against volume | two price tags on the same loaf; back: euros up, loaves the same | own drawing |
| gdp, head | The pie and the table | GDP as a pie; back: more guests, same slice | own drawing |
| cycle, recession | The business cycle | wave around a rising trend line; back: the two-quarter rule marked on a dip | textbook wave, own drawing |
| cycle, jobless | Who is where | three boxes: working, unemployed, outside the labour force; back: the three tests | ILO framework used by CBS, own drawing |
| cycle, hour | The productivity division | added value over hours; back: the three ways the figure can move | own drawing; bridge to units per hour |
| cycle, growth | Two dials | hours and per hour; back: 0.9 and 0.3 percent a year | own drawing |
| wages, share | Labour income share | pie of market-sector income; back: 1995 and 2023 | own drawing (CBS data) |
| wages, barber | Baumol's cost disease | quartet and factory with two pay lines; back: the haircut gets relatively dearer | Baumol and Bowen, 1966 |
| wages, tight | Tightness | chairs and players; back: vacancies per 100 unemployed | own drawing |
| broad, broad | Three views of broad prosperity | here and now, later, elsewhere; back: one example each | CBS monitor's three dimensions (year of first monitor not looked up) |
| broad, one | HDI against a dashboard | one dial against several gauges; back: the three parts of the HDI | UNDP, Human Development Report 1990 |
| broad, one | The car dashboard | a speed gauge and a fuel gauge; back: one mix of the two would tell the driver nothing | Stiglitz, Sen and Fitoussi, 2009 |

First: Baumol, two dials, the three boxes, three views of broad prosperity.

## Chart requests (not in the lesson files)

| Where | Chart | Data and source |
|---|---|---|
| gdp, part real | Two bars for 2024: growth in euros against growth in volume | 6.2 and 1.1 percent (CBS 85879NED) |
| cycle, part revise | Columns: yearly GDP volume growth 2016 to 2024, 2023 marked, zero line named | 2.42, 2.78, 2.26, 2.30, -3.87, 6.28, 5.01, -0.60, 1.07 (CBS, export news item) |
| wages, part share | Line: AIQ market sector 1995 to 2023; the axis does not start at zero, the text says so | 81.4 81.2 79.3 77.9 78.9 79.7 78.1 78.1 79.0 77.3 75.2 73.7 72.5 74.2 77.7 76.9 77.1 78.2 78.0 77.7 74.8 74.5 73.7 74.3 73.5 74.4 70.5 69.8 70.0 (CBS 85891NED) |
| wages, part tight | Line: vacancies per 100 unemployed, Q1 2016 to Q4 2025, line at 100 named | 22 23 26 28 32 36 40 45 50 54 57 60 66 68 66 67 56 43 41 45 56 78 93 106 134 142 120 122 121 121 113 114 110 108 106 108 101 101 97 93 (CBS economy 2025, figure 5.4) |

## Painting requests (not sent to Merijn yet)

Style and first line as under "Lesson paintings" in `briefs/gemini-image-kit.md` (no Ken, 3:2, no people, no legible text or numbers).

| Request | Scene |
|---|---|
| Scene – world.money.gdp | A village bakery at dawn, a sack of flour by the door, loaves on wooden shelves, a windmill visible through the window. |
| Scene – world.money.cycle | A quiet factory hall in morning light, a large blank wall clock, two workbenches, one tidy and busy with parts, one empty. |
| Scene – world.money.wages | A barber's shop next to a factory gate on one street, a violin case leaning against the barber's window, evening light. |
| Scene – world.money.broad | A wide Dutch landscape seen from a dike: houses, a motorway with a line of cars, meadows, a heron in a ditch, hazy air over a far chimney. |

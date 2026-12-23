# world.money, topic "Handel" / "Trade" (draft)

> After the final review (23 December 2026) the live files lead: `src/content/courses/world/money.nl.js` and `money.en.js`. The draft lesson files in this folder were not updated; what changed is in `docs/superpowers/content/reviews/world.money-final-review.md`.

Fourth topic of Wereldkennis / World knowledge (spec `docs/superpowers/specs/2026-12-18-the-world-design.md`, 2.3). Four lessons in parts, nl and en with the same shape and key positions.

Files: `trade.nl.js`, `trade.en.js`, `trade.openers.js` (levels 2 to 4). When wired, the lessons are appended to `src/content/courses/world/money.{nl,en}.js` and the openers to `openers.world.js`.

## Lessons

| Id | Level | Title | Parts |
|---|---|---|---|
| world.money.swap | Basis | Waarom landen handelen | flows, why, compare, near, winners |
| world.money.tariffs | Werkkennis | Tarieven en de draaischijf | duty, block, reason, hub, reexport, price |
| world.money.shocks | Gevorderd | Als de keten breekt | shock, buffer, kraljic, reshore, sanctions, judge |
| world.money.geo | Expert | Chips, afhankelijkheid en macht | chokepoint, controls, china, depend, jobs, weigh |

## Index entry to add (next to inflation; subject plumbing is not built)

```js
topics: [ /* inflation, debt, growth, */ { id: 'trade', title: { en: 'Trade', nl: 'Handel' }, levels: ['world.money.swap', 'world.money.tariffs', 'world.money.shocks', 'world.money.geo'] } ],
parts: {
  'world.money.swap': ['flows', 'why', 'compare', 'near', 'winners'],
  'world.money.tariffs': ['duty', 'block', 'reason', 'hub', 'reexport', 'price'],
  'world.money.shocks': ['shock', 'buffer', 'kraljic', 'reshore', 'sanctions', 'judge'],
  'world.money.geo': ['chokepoint', 'controls', 'china', 'depend', 'jobs', 'weigh'],
},
questions: { 'world.money.swap': 6, 'world.money.tariffs': 6, 'world.money.shocks': 6, 'world.money.geo': 6 },
```

`checkBy` 2027-12-01: the one sentence that can age is "ASML is the only supplier of EUV machines" (lesson geo, with "stand december 2026"). Everything else is a dated, closed period. The 2025 CBS figures are provisional; a later revision may move a decimal.

Links, not repeated: make-or-buy and total cost of a supplier are in `eng.cost`; money, prices and the ECB are in the inflation topic.

## Sources (all opened on 23 December 2026)

| Claim | Lesson | Source |
|---|---|---|
| Goods exports 2025 €653.7 bn, imports €582.9 bn; Germany 22.2% of exports, then Belgium, France, UK, US; re-export 48.8% of goods exports; cocoa from Côte d'Ivoire and Ghana; chip machines, China still the largest buyer in 2025 | swap, tariffs, geo | CBS, Nederland Handelsland 2026, https://www.cbs.nl/-/media/_pdf/2026/37/nederland-handelsland-2026.pdf |
| Re-export example (phones from China to Germany) | tariffs | same publication |
| Earnings per euro of export 2025: re-export 13 cents, Dutch make 53, services 64 | tariffs | CBS, 4 Nov 2026, https://www.cbs.nl/nl-nl/nieuws/2026/45/export-van-diensten-levert-meer-op-en-creeert-meer-banen |
| Rotterdam 2025: 14.2 million TEU | tariffs | Port of Rotterdam, annual figures 2025, https://www.portofrotterdam.com/en/news-and-press-releases/throughput-port-rotterdam-shows-slight-decline |
| Comparative advantage, Ricardo 1817; Samuelson's "true and not obvious" | swap | Econlib, https://www.econlib.org/library/Enc/ComparativeAdvantage.html |
| Gravity model, Tinbergen 1962 (size and distance is the textbook statement) | swap | Springer, SN Business & Economics 2023, https://link.springer.com/content/pdf/10.1007/s43546-023-00461-0.pdf |
| Tinbergen, Nobel Prize 1969 | swap | https://www.nobelprize.org/prizes/economic-sciences/1969/summary/ |
| Customs union since 1968, same tariff outwards | tariffs | European Commission, https://commission.europa.eu/topics/customs_en |
| Member states keep 25% of customs duties (2021-2027) | tariffs | European Commission, https://commission.europa.eu/strategy-and-policy/eu-budget/long-term-eu-budget/2021-2027/revenue/own-resources/customs-duties_en |
| 2018 US washer tariffs: washers nearly +12%, dryers the same | tariffs pre | Flaaen, Hortaçsu, Tintelnot, https://bfi.uchicago.edu/working-paper/the-production-relocation-and-price-effects-of-us-trade-policy-the-case-of-washing-machines/ |
| 2018 tariffs borne mainly by US buyers and firms | tariffs | Amiti, Redding, Weinstein, CEPR DP13564, https://www.princeton.edu/~reddings/papers/CEPR-DP13564.pdf |
| Border pass-through almost full, shop prices mixed (margins) | tariffs | Cavallo, Gopinath, Neiman, Tang (2019), https://bfi.uchicago.edu/wp-content/uploads/BFI_WP_2019124-1.pdf |
| EU duties on Chinese electric cars, October 2024, up to 35.3% on top of 10%, anti-subsidy | tariffs | European Commission IP/24/5589, https://ec.europa.eu/commission/presscorner/api/documents?reference=IP/24/5589&language=en |
| China: not WTO-conform, "protectionist move under the guise of fair competition" | tariffs | MOFCOM spokesperson, 30 and 31 Oct 2024, https://english.news.cn/20241030/89665fcfb3684a9abc1585c2c856e24f/c.html and https://english.mofcom.gov.cn/News/PressConference/art/2024/art_62d85e8c78c644daa2a990ff445baa3e.html |
| Ever Given, six days, March 2021; Suez about 12% of world trade | shocks | New Zealand MFAT, 18 Apr 2021, https://www.mfat.govt.nz/assets/Trade/MFAT-Market-reports/The-Importance-of-the-Suez-Canal-to-Global-Trade-18-April-2021.pdf |
| Kraljic 1983, two axes, four groups | shocks | HBR Sept 1983 (title, author, date only; the text is behind a paywall), https://hbr.org/1983/09/purchasing-must-become-supply-management ; the four names in https://en.wikipedia.org/wiki/Kraljic_matrix |
| Relocalisation: trade -18% or more, GDP -5% or more, no more resilient, GDP less stable in over half of economies; scenario is a 25% tariff on all imports plus subsidies and sourcing limits | shocks | OECD Supply Chain Resilience Review, June 2025, https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/06/oecd-supply-chain-resilience-review_9930d256/94e3a8ea-en.pdf |
| Chips Act: more own production, fewer dependencies | shocks | European Commission, https://digital-strategy.ec.europa.eu/en/policies/european-chips-act |
| Sanctions contributed to the goal in about one third, often partly; observations First World War to 2000 | shocks | Hufbauer, Schott, Elliott, Oegg, PIIE slides 2008, https://www.piie.com/sites/default/files/publications/papers/hufbauer0708ppt.pdf |
| Pape challenged that in 1997; Elliott, co-author, replied that the study asked whether sanctions contributed, not whether they caused | shocks | Belfer Center abstract, https://www.belfercenter.org/publication/why-economic-sanctions-still-do-not-work ; year of the first article https://cpost.uchicago.edu/publications/why_economic_sanctions_do_not_work/ |
| EUV "unique to ASML" | geo | ASML, https://www.asml.com/en/products/euv-lithography-systems |
| Weaponised interdependence, chokepoint and panopticon | geo | Farrell, Newman, 2019, abstract, https://cyberlaw.stanford.edu/publications/weaponized-interdependence-how-global-economic-networks-shape-state-coercion/ |
| US controls 7 Oct 2022 and their stated reason | geo | BIS, https://www.bis.gov/press-release/commerce-implements-new-export-controls-advanced-computing-semiconductor-manufacturing-items-peoples |
| Dutch licence from 1 Sept 2023, national security, country-neutral, "unique position" | geo | Rijksoverheid, 30 June 2023, https://www.rijksoverheid.nl/actueel/nieuws/2023/06/30/aanvullende-exportmaatregelen-kabinet-voor-geavanceerde-productieapparatuur-halfgeleiders |
| China: US stretches national security, pressures allies, breaks the chain; asks NL not to abuse export controls | geo | MOFCOM spokesperson, 1 July 2023 (Xinhua), https://english.news.cn/20230701/48491b8bf819433fb107bc80b20e9a9c/c.html |
| Gallium and germanium licences from 1 Aug 2023; national security, no country targeted, not a ban | geo | MOFCOM press conference 6 July 2023, https://english.mofcom.gov.cn/News/PressConference/art/2023/art_36fb2d80e4b4453891bb8fc83e2b3c4e.html |
| "Widely seen as a countermeasure" | geo | Xinhua commentary 7 July 2023, https://english.news.cn/20230707/529797c1514240538b6d7d73e5d4a84c/c.html |
| Ban on exports to the US, Dec 2024; suspended Nov 2025 | geo | https://english.news.cn/20241203/ffe0f7adcb4c4e2ea54e7516cc63604b/c.html and https://english.news.cn/20251109/5edd761a05be48a0b369f12cdea0e78c/c.html |
| 98% of EU rare earths from China; de-risk, not decouple | geo | Von der Leyen, speech 30 Mar 2023, https://ec.europa.eu/commission/presscorner/api/documents?reference=SPEECH/23/2063&language=en |
| At most 65% of a strategic raw material from one third country, benchmark 2030 | geo | European Commission, https://single-market-economy.ec.europa.eu/sectors/raw-materials/areas-specific-interest/critical-raw-materials/critical-raw-materials-act_en |
| China shock: local wages and work down, one quarter of the fall in US manufacturing employment, 1990-2007 | geo | Autor, Dorn, Hanson 2013, https://www.ddorn.net/papers/Autor-Dorn-Hanson-ChinaSyndrome.pdf |
| Against all US exports: net -0.2 to -0.3 million jobs 1991-2007, roughly balanced to 2011 | geo | Feenstra, Ma, Xu, 2017, https://conference.nber.org/conf_papers/f100632.pdf |
| 25% US duty on light trucks since 1964, after European duties on chicken | tariffs | https://en.wikipedia.org/wiki/Chicken_tax and https://fee.org/articles/how-a-chicken-tax-has-protected-the-big-three-automakers-from-competition-for-decades/ (final review, 23 December 2026; secondary sources) |
| Ford, vans from Turkey with temporary rear seats, 2.5% instead of 25%, settled for $365 million in March 2024, admits no liability | tariffs | https://www.carscoops.com/2024/03/ford-pays-u-s-365-million-to-settle-chicken-tax-dispute-on-turkish-made-transit-vans/ and https://www.clickondetroit.com/news/local/2024/03/11/ford-to-pay-365m-after-putting-fake-seats-in-vans-to-get-lower-duty-rate-during-import/ (final review; the justice.gov page would not open here) |
| 80 countries and customs territories restricted exports because of COVID-19, mostly medical supplies | shocks | WTO, 23 April 2020, https://www.wto.org/english/news_e/news20_e/rese_23apr20_e.htm (final review) |
| New US chip rules on 2 December 2024, the day before the Chinese ban | geo | BIS, https://www.bis.gov/press-release/commerce-strengthens-export-controls-restrict-chinas-capability-produce-advanced-semiconductors-military (final review) |

Textbook ideas without their own source: trade balance, export and import of services, economies of scale, free trade area against customs union, rules of origin, single market, gains and losses unevenly spread, buffer and second supplier.

Weakest sources after review: the Kraljic quadrant names (encyclopaedia) and Pape's own wording (only the abstract of the 1998 exchange was opened).

Removed in review: "on top of the usual 10 percent" for car duties (not confirmed).

All CBS figures for 2025 are provisional; the card says so once.

Invented numbers, marked as such in the lesson: the bracket (€200, €212, 10%), the €300 part with 4%, Priya and Tom, you and Sam.

## Glossary terms

Basis: uitvoer, invoer, handelsbalans, comparatief voordeel, zwaartekrachtmodel. Werkkennis: invoerrecht, douane-unie, vrijhandelszone, wederuitvoer, doorvoer. Gevorderd: toeleveringsketen, reshoring, friendshoring, Kraljic-matrix, sanctie. Expert: exportcontrole, chokepoint, de-risking, ontkoppeling, zeldzame aardmetalen. English equivalents are in the en file, in the same order.

## Model cards (a card that turns around)

| Lesson, part | Model | Front and back (author, year) | Known picture? |
|---|---|---|---|
| swap, flows | Trade balance | two piles, sold and bought; back: surplus or deficit | own drawing |
| swap, compare | Comparative advantage | the 2x2 table of hours; back: what each task costs in the other (Ricardo, 1817) | table, own drawing |
| swap, near | Gravity model | two circles sized by economy, a line for distance; back: bigger pulls, further weakens (Tinbergen, 1962) | own drawing |
| swap, winners | Spread gain, concentrated loss | many small coins against one closed gate; back: why the loss is louder | own drawing |
| tariffs, duty | Who pays a tariff | a price tag at the border; back: seller, importer, buyer (who carries what) | own drawing |
| tariffs, block | Free trade area, customs union, single market | three steps; back: what each step adds | own drawing |
| tariffs, hub | Transit against re-export | a box passing through; back: the owner changes | own drawing |
| tariffs, reexport | What stays per euro | three bars 13, 53, 64 cents (CBS, 2025) | own drawing |
| shocks, buffer | Three insurances | stock, second supplier, closer; back: what each costs | own drawing |
| shocks, kraljic | Kraljic matrix | four boxes; back: what to do in each (Kraljic, 1983) | yes, the known matrix |
| shocks, sanctions | Did the sanction work | goal, damage, other causes; back: the one third (Hufbauer and others), Pape's attack (1997) and the reply | own drawing |
| geo, chokepoint | Weaponised interdependence | a network with one hub; back: cut off and watch (Farrell and Newman, 2019) | own drawing |
| geo, depend | De-risking against decoupling | thinner line against cut line (European Commission, 2023) | own drawing |
| geo, jobs | The China shock | one town against the whole country (Autor, Dorn, Hanson, 2013) | own drawing |

First: comparative advantage, Kraljic, gravity, weaponised interdependence, customs union steps.

## Chart requests (not in the lesson files)

| Where | Chart | Data and source |
|---|---|---|
| tariffs, reexport | Three bars, earnings per euro of export 2025. Build first. | re-export 0.13, Dutch make 0.53, services 0.64 (CBS news 4 Nov 2026) |
| tariffs, reexport | Two lines or columns, export earnings as share of GDP, 2010 to 2025 | Dutch-make goods 15.6 to 14.3; re-export 3.0 to 3.7; services 10.4 to 16.1 (same article, full table there) |
| swap, near | Bar: Germany 22.2% of goods exports 2025; the other countries only after their shares are taken from the CBS table | CBS Handelsland 2026 |
| geo, chokepoint | Stacked columns: chip machine exports by destination 2022 to 2025 | CBS Handelsland 2026, figure 3.3.2; the values per bar still have to be taken from StatLine |

## Painting requests (not sent to Merijn yet)

Style and first line as under "Lesson paintings" in `briefs/gemini-image-kit.md` (no Ken, 3:2, no people, no legible text or numbers).

| Request | Scene |
|---|---|
| Scene – world.money.swap | A market stall table where two plain wooden crates have been swapped halfway, one with fish and one with bananas, a calm sea behind. |
| Scene – world.money.tariffs | A wide river harbour in morning mist, stacked containers in muted colours, a single striped barrier arm half raised on the quay. |
| Scene – world.money.shocks | A very large container ship lying crosswise in a narrow desert canal, small boats waiting behind it, warm evening light. |
| Scene – world.money.geo | One narrow stone bridge as the only way between two cliffs, a lit workshop with a round silver wafer on a bench in the foreground. |

## Checks (scratch copy with the module added)

Module validator, openers, dangling references, select-all order and question lint: 0 findings in both languages; no item carries a `lintOk`. Recall and practice and pre keys by position: 5, 6, 7, 7. Longest card 394 characters.

# world.money: final review of the whole module

Date: 23 December 2026. Read as one module for the first time: 16 lessons in the order of the app, in Dutch and then in English, openers, glossary, 19 charts, the bank of 44. The four topic reviews and the bank review came before this one.

## Verdict

Ready to be opened to Merijn, once the subject itself opens. The four levels grow in every topic: Basis gives the word, Werkkennis how the figure is made, Gevorderd how the parts push each other, Expert what is disputed and by whom. The weak spots were places where four writers did not know of each other: the same baker, the same point twice, a word used one lesson before it was explained.

## Changed per topic

**Inflation**
- measure: "indexeren" moved from the first part, where it stood unexplained, to the part about the client's price list, with its own card on what a contract must name.
- ecb: "middellange termijn" explained; De Nederlandsche Bank written out where the short name came too early.
- tradeoffs: Olivier Blanchard is named, as in burden. The opening guess no longer gives the pair 3.2 and 10.0 that the last part needs. The shrinking loaf became two cinema tickets.

**Debt**
- budget and bonds: "vordering", "rendement", AAA, "de Raad" and "herfinancieren" explained or replaced by plain words. The bond as a concert ticket became a gift voucher, which has a fixed value, as a bond does.
- burden (weak): the Blanchard part ended with a rise in the rate, which read as a refutation. It now says that in 2025 the German rate was still below growth in money, and that nobody knows for how long. The Excel formula that skipped five of twenty countries is in, with the lesson a consultant takes from it. The pension pot is explained at its first mention.
- English: "percent" and "Take a guess" as in the other topics, "contribution" for pension money.

**Growth**
- gdp (weak): the second part repeated the debt lesson. It now teaches something new: every euro of added value is someone's income, with a new question. That also prepares the wages lesson.
- cycle: a double "Het CBS zelf" gone; an English sentence repaired.
- wages: the opening guess says what the market sector is.
- broad (weak): Ireland in 2015, 26 percent growth on paper, with a question. It replaces a second question about the same monitor.

**Trade**
- swap: goalkeeper and striker, and a sports shop, in place of two bakers.
- tariffs: the festival fence became an amusement park, the village baker a club canteen. New: the "chicken tax" and the vans with a rear seat.
- shocks: the lesson leaned against bringing production home. Supporters now have their strongest argument (80 countries restricted exports in 2020), the why and the comparison weigh both dangers, and one practice question asks for the supporter's best argument.
- geo: the Chinese ban of December 2024 now stands beside the American rules of the day before.

The baker stays where he is told best: added value (gdp) and the wage-price spiral (tradeoffs). The festival stays in lesson 1 only, where the second mention refers back to the first.

## Would he use it

Yes for most: indexing in a contract, debt against deficit, "is this a recession", re-export against own goods, the Kraljic question. The three weakest lessons were burden, gdp and broad; see above. burden is still the longest, with eight parts, because it also carries the pension change.

## Neutrality

Read for each contested point: would each side recognise itself, and who has the last word. Tariffs, chip controls, the German central bank on bond buying, the pay dispute, the pension vote and the China shock were fair. Changed: reshoring, Blanchard, the December 2024 order of events.

## Bank

Solved once in Dutch without the key, answers fixed before the key was opened: 44 of 44. The English versions were not solved separately. b12, b16 and b22 are sound.
- b11 and b33 could be passed by picking the measured answer. All options are now equally measured; in b33 the near miss is true but forgets the areas that lost.
- b37 said "no" where the lesson calls the rule disputed. It now says "not yet, the common rule takes two shrinking quarters in a row".

## Charts

A scratch copy with the subject opened, 360 px wide. Thirteen lesson charts were seen on their real card in the app: Dutch in light and dark, English in light. The second chart of the re-export card (export earnings as a share of GDP) and the five bank charts were drawn by the app's own chart code on a plain card, the first in light only. Nothing runs off the card or overlaps, and each chart shows what its text says.

Corrected: two titles did not say what the line was ("Marktsector 2000 tot 2023", "2e kwartaal 2016 tot 2025"); they now name the labour income share, and vacancies and unemployed. The price-level axis starts at 100, and the text now says so. No figure was wrong. After that change these two were drawn again on a plain card, not on the lesson card.

Compared with the source, all equal: the five CPI weights for 2026 (CBS 86141NED), inflation 2021 to 2025 (CBS 83131NED), the ECB deposit rate at year ends, Dutch debt and debt ratio 2009 to 2025, the Dutch balance 2020 to 2025, Greek debt and ratio, ten-year rates of Germany, Italy and the Netherlands, Dutch volume growth, Dutch GDP in euros, HICP of the Netherlands and Germany 2019 to 2025 (Eurostat prc_hicp_aind). Not compared again, only with the figures in the READMEs: the research series, the labour income share, vacancies per 100 unemployed, cents per euro of exports, export earnings as a share of GDP.

## Hidden subject

`checkOpen` let world.money through; it now refuses every subject that is not in `SUBJECT_BAR`, with a test in `tests/worldsubject.test.js` that failed first. In the browser, on the unchanged subject bar, with an empty state and with a state that already holds World progress, due questions, a medal and hard cases: 128 screens read for World names. Two hits, both a Projects term ("prijsindexatie"). The practice round and feedback screens (16 openings) need a running round and did not open that way; they were judged from the code. Calling `app.go('known')` for world.money by hand still shows the module name above "nothing to check now"; no button leads there.

## Doubtful

- The 25 percent on light trucks and the Ford settlement rest on secondary sources; the page of the US Department of Justice would not open here.
- The first Irish figure of 26 percent was revised later. The lesson says "by the figures of the time".
- For 2025 the new CBS series gives 3.2 percent inflation and the published series 3.3. The lessons use 3.3.
- Dated facts to look at by `checkBy` (1 March 2027): the pension deadline, EUV and ASML, the suspended Chinese ban, the weights for 2027.

## Lessons for the next World module

1. Give the writers one shared list of examples, one owner per example, before they start.
2. Give them one shared list of terms: which lesson explains it, and nobody uses it earlier.
3. One reader reads the whole module in the order of the app before the bank is written.
4. Each part must answer "what is new here compared with the other topics", not only within its own topic.
5. On a contested point, write each side's strongest argument first and the outcome of a study after it.
6. Watch the last sentence of a card: that is where a verdict slips in.
7. Give all options of an Expert question the same degree of care, or the careful one is the key.
8. One true, odd story per topic (Excel, Ireland, the vans) does more than three comparisons.
9. Agree on "percent", "Take a guess" and names of institutions in English on day one.

# Practice-test bank world.money (draft)

Files: `bank.nl.js`, `bank.en.js`, `bank.blueprint.js`, `bank.charts.js` (goes to `src/content/courses/pictures/world.money.js`). No variants. Ids are stable.

Still to do when wiring: copy the files to `banks/`, add `world.money` to `banklist.js`, add the files to the SHELL list.

Facts in an item rest on the lesson sentence named in the table (sources of the lessons: README.md, README-debt.md, README-trade.md, README-growth.md). Situations, names and amounts are invented for practice.

## Chart sources (all opened 23 December 2026, closed years)

1. HICP annual average rate of change, NL and DE, 2019-2025 (dataset updated 6 Feb 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_aind?geo=NL&geo=DE&unit=RCH_A_AVG&coicop=CP00&sinceTimePeriod=2016&untilTimePeriod=2025
2. Net lending (+) or borrowing (-) of general government, NL, million euro, 2020-2025 (updated 21 Oct 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1?geo=NL&unit=MIO_EUR&sector=S13&na_item=B9&sinceTimePeriod=2015&untilTimePeriod=2025
3. Long-term government bond yields (Maastricht criterion), IT and DE, 2019-2025, rounded to one decimal (updated 25 Feb 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a?geo=IT&geo=DE&sinceTimePeriod=2019&untilTimePeriod=2025
4. Real GDP and real GDP per head, NL, percentage change, 2022-2025 (updated 23 Dec 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?geo=NL&unit=CLV_PCH_PRE&na_item=B1GQ and .../nama_10_pc?geo=NL&unit=CLV_PCH_PRE_HAB&na_item=B1GQ

Reviewed 23 December 2026 (`reviews/world.money-bank-review.md`): chart values compared again with the four Eurostat series, all equal.

Final review, 23 December 2026: the options of b11 and b33 are all measured now (before, only the right one was), and b37 says “not yet, the common rule” instead of a flat “no”. The bank files here equal the live ones.

Fresh reading, 26 December 2026: b22 now gives the two growth figures (2.2 percent above 90 percent debt, 3.2 percent for 60 to 90 percent). Source, opened 26 December 2026: Herndon, Ash and Pollin, Cambridge Journal of Economics version, https://content.csbs.utah.edu/~mli/Economics%207004/Does_High_Public_Debt_Consistently_Stifle_Economic_Growth__CJE_version.pdf. b27 splits the duty over three parties (invented amounts). b33 has a speaker from a factory town, so that the regional answer wins.

## Items

| Id | Topic | Level | Kind | Idea tested | Source |
|---|---|---|---|---|---|
| b1 | inflation | 1 | mc, playful | spaarmiddel verliest waarde door inflatie (speels) | lesson money: “Vooral dat laatste gaat minder goed als de prijzen stijgen.” |
| b2 | inflation | 1 | gap | giraal geld herkennen | lesson money: “Het meeste geld is geen munt of biljet, maar een getal op een bankrekening.” |
| b3 | inflation | 1 | match | inflatie, desinflatie, deflatie en een losse prijs uit elkaar houden | lesson money: “Inflatie is dat prijzen over de hele linie stijgen: eten, huur, kapper, energie.” |
| b4 | inflation | 2 | mc | toegerekende huur: eigen woning telt als wonen | lesson measure: “Woon je in een koophuis, dan rekent het CBS met een 'toegerekende huur': wat een vergelijkbare huurwoning zou kosten.” |
| b5 | inflation | 2 | mc | eigen inflatie wijkt af door eigen uitgavenpatroon | lesson measure: “De CPI gaat over een gemiddeld huishouden.” |
| b6 | inflation | 2 | all | wat een indexatieclausule moet vastleggen | lesson measure: “Het verschil van €250 zit in één woord in het contract.” |
| b7 | inflation | 3 | mc, chart | grafiek: inflatie verschilt per euroland terwijl de rente gelijk is | Chart: Eurostat prc_hicp_aind (1) |
| b8 | inflation | 3 | mc | aflopende rentevaste periode na renteverhogingen | lesson ecb: “Nieuwe hypotheken worden wel snel duurder, soms al vóór het besluit, omdat banken het zien aankomen.” |
| b9 | inflation | 3 | best | renteverhoging raakt ook een bedrijf zonder leningen, via klanten | lesson ecb: “Huishoudens en bedrijven kopen en investeren minder, en verkopers kunnen hun prijzen moeilijker verhogen.” |
| b10 | inflation | 4 | all | wie betaalt voor een hogere rente, ook via verloren tijdelijk werk | lesson tradeoffs: “Lenen wordt duurder voor bedrijven, voor huiskopers en voor de staat.” |
| b11 | inflation | 4 | mc | betwiste oorzaak van 2021-2022 eerlijk weergeven | lesson tradeoffs: “Over 2021 en 2022 zijn economen het niet eens.” |
| b12 | debt | 1 | mc, sum | rente-op-rente: verdubbeltijd (simpele som) | lesson loan: “Bij 5 procent per jaar is een bedrag na ongeveer veertien jaar verdubbeld.” |
| b13 | debt | 1 | gap | JKP om leningen te vergelijken | lesson loan: “Het jaarlijks kostenpercentage, JKP, telt rente en kosten samen.” |
| b14 | debt | 1 | mc | rentevaste periode geeft zekerheid over de maandlast | lesson loan: “Zo lang verandert je rente niet.” |
| b15 | debt | 2 | mc, sum | schuld aan het eind van het jaar = schuld plus tekort (simpele som) | lesson budget: “Geef je meer uit dan je ontvangt, dan is er een tekort.” |
| b16 | debt | 2 | mc, chart | grafiek: een kleiner tekort laat de schuld nog steeds groeien | Chart: Eurostat gov_10dd_edpt1 (2) |
| b17 | debt | 2 | order | hoe een hogere marktrente langzaam in de rentenota komt | lesson budget: “Dat komt niet ineens: oude leningen met lage rente lopen af en worden vervangen door nieuwe.” |
| b18 | debt | 3 | mc, chart | grafiek: rente omhoog is nog geen grotere spread | Chart: Eurostat irt_lt_mcby_a (3) |
| b19 | debt | 3 | mc | marktrente omhoog, koers van bestaande obligatie omlaag | lesson bonds: “Koers omlaag betekent rendement omhoog; het nieuws noemt dat 'de rente stijgt'.” |
| b20 | debt | 3 | best | wat voorstanders van obligaties kopen door de ECB zouden zeggen | lesson bonds: “Anderen, zoals De Grauwe en Ji, vonden dat een flink deel van de sprong door paniek kwam, en ook dat beleggers ineens wel op hoge schulden gingen letten.” |
| b21 | debt | 4 | best | wat ontbreekt: rente naast groei | lesson burden: “Een vuistregel: kijk naar de rente naast de groei.” |
| b22 | debt | 4 | mc | Reinhart en Rogoff na de rekenfout: niet alles weg | lesson burden: “In hun herstelde cijfers groeiden die landen nog steeds het traagst, maar de diepe val was weg.” |
| b23 | trade | 1 | mc, playful | comparatief voordeel op kantoor (speels) | lesson swap: “Het draait om het comparatieve voordeel: niet wie het snelst is, maar wie voor een taak het minst andere werk laat liggen.” |
| b24 | trade | 1 | gap | zwaartekrachtmodel herkennen | lesson swap: “Jan Tinbergen beschreef in 1962 een patroon dat het zwaartekrachtmodel is gaan heten: twee landen handelen meer naarmate hun economieën groter zijn, en minder naarmate ze verder van elkaar liggen.” |
| b25 | trade | 1 | all | uitvoer van goederen en diensten herkennen | lesson swap: “Uitvoer is wat een land aan het buitenland verkoopt, invoer wat het daar koopt.” |
| b26 | trade | 2 | mc, chart | grafiek: doorverkoop geeft omzet, eigen product geeft meer verdiensten | Chart: invented practice data, no outside fact |
| b27 | trade | 2 | mc, sum | wie draagt de heffing bij gedeeltelijk doorberekenen (simpele som) | lesson tariffs: “Daarna is de vraag wie het echt draagt: de buitenlandse verkoper die zijn prijs verlaagt, de importeur of de koper in de winkel.” |
| b28 | trade | 2 | mc | vrijhandelszone: eigen buitentarief vraagt controle op herkomst | lesson tariffs: “Een vrijhandelszone is losser: de leden heffen onderling niets, maar ieder kiest zelf zijn tarief voor de rest.” |
| b29 | trade | 3 | best | overbruggen met voorraad terwijl een tweede bron wordt gekeurd | lesson shocks: “Je kunt een schok opvangen met meer voorraad, met een tweede leverancier of door dichterbij te kopen.” |
| b30 | trade | 3 | match | Kraljic-vakken toepassen | lesson shocks: “Peter Kraljic stelde in 1983 voor inkoop in te delen op twee assen: hoeveel het voor je winst betekent en hoe groot het leveringsrisico is.” |
| b31 | trade | 3 | mc | wat een voorstander van de Chips Act over het OESO-model zou zeggen | lesson shocks: “Gericht een paar kritieke producten beschermen is daarmee niet getest.” |
| b32 | trade | 4 | all | wat maakt een schakel tot chokepoint | lesson geo: “Zo'n schakel heet een chokepoint: wie hem beheerst, kan anderen de toegang ontzeggen.” |
| b33 | trade | 4 | best | China-schok: periode en landsaldo verbergen verlies op plekken | lesson geo: “Per saldo: 0,2 tot 0,3 miljoen banen minder tot 2007, en tot 2011 ongeveer in evenwicht.” |
| b34 | growth | 1 | mc, sum, playful | toegevoegde waarde bij een brouwer (simpele som, speels) | lesson gdp: “Het telt alleen wat ieder bedrijf toevoegt.” |
| b35 | growth | 1 | all | wat wel en niet in het bbp telt | lesson gdp: “Het bbp meet vooral wat via een markt loopt en een prijs in geld heeft.” |
| b36 | growth | 1 | mc, chart | grafiek: groei per inwoner naast groei van het geheel | Chart: Eurostat nama_10_gdp and nama_10_pc (4) |
| b37 | growth | 2 | mc | één krimpkwartaal en een eerste raming zijn geen recessie | lesson cycle: “Een eerste cijfer is een snelle raming, en het CBS stelt het later bij.” |
| b38 | growth | 2 | match | werkend, werkloos of buiten de beroepsbevolking | lesson cycle: “De beroepsbevolking is iedereen die werkt of werkloos is.” |
| b39 | growth | 2 | mc, sum | productiviteit per uur vergelijken (simpele som) | lesson cycle: “Arbeidsproductiviteit is wat er per gewerkt uur wordt gemaakt.” |
| b40 | growth | 3 | mc | arbeidsinkomensquote gaat over de marktsector | lesson wages: “Overheid, zorg en onderwijs horen niet bij de marktsector.” |
| b41 | growth | 3 | mc | krapte aflezen uit vacatures per honderd werklozen | lesson wages: “Krapte betekent veel vacatures tegenover weinig mensen die zoeken.” |
| b42 | growth | 3 | order | de stappen van het Baumol-effect | lesson wages: “Stijgen de lonen waar de productiviteit groeit, dan moet de rest mee, anders vertrekt het personeel.” |
| b43 | growth | 4 | all | brede welvaart (hier, elders, later) naast bbp per inwoner bij een nieuwe fabriek | lesson broad: “Vervuilde lucht zit er niet in.” |
| b44 | growth | 4 | best | dashboard dat niemand leest: minder delen, niet optellen | lesson broad: “Een dashboard houdt de onderdelen apart: je ziet wat beter en slechter gaat, al leest een groot dashboard lastig.” |

# Practice-test bank world.money (draft)

Files: `bank.nl.js`, `bank.en.js`, `bank.charts.js` (goes to `src/content/courses/pictures/world.money.js`). No variants. Ids are stable.

Still to do when wiring: `banks/world.money.blueprint.js` (the validator asks for it; not part of this draft), `banklist.js`, the SHELL list.

Facts in an item rest on the lesson sentence named in the table (sources of the lessons: README.md, README-debt.md, README-trade.md, README-growth.md). Situations, names and amounts are invented for practice.

## Chart sources (all opened 23 December 2026, closed years)

1. HICP annual average rate of change, NL and DE, 2019-2025 (dataset updated 6 Feb 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_aind?geo=NL&geo=DE&unit=RCH_A_AVG&coicop=CP00&sinceTimePeriod=2016&untilTimePeriod=2025
2. Net lending (+) or borrowing (-) of general government, NL, million euro, 2020-2025 (updated 21 Oct 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1?geo=NL&unit=MIO_EUR&sector=S13&na_item=B9&sinceTimePeriod=2015&untilTimePeriod=2025
3. Long-term government bond yields (Maastricht criterion), IT and DE, 2019-2025, rounded to one decimal (updated 25 Feb 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/irt_lt_mcby_a?geo=IT&geo=DE&sinceTimePeriod=2019&untilTimePeriod=2025
4. Real GDP and real GDP per head, NL, percentage change, 2022-2025 (updated 23 Dec 2026): https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?geo=NL&unit=CLV_PCH_PRE&na_item=B1GQ and .../nama_10_pc?geo=NL&unit=CLV_PCH_PRE_HAB&na_item=B1GQ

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
| b10 | inflation | 4 | all | wie betaalt voor een hogere rente | lesson tradeoffs: “Lenen wordt duurder voor bedrijven, voor huiskopers en voor de staat.” |
| b11 | inflation | 4 | mc | betwiste oorzaak van 2021-2022 eerlijk weergeven | lesson tradeoffs: “Over 2021 en 2022 zijn economen het niet eens.” |

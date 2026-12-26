# world.earth, onderwerp map: De kaart / The map (concept)

Bestanden: `map.nl.js`, `map.en.js`, `map.openers.js`. Nog niet aangesloten in `src/`.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.globe (Basis) | Waar alles ligt / Where everything lies | water en oceanen, werelddelen als afspraak, grote landen, Nederland en het Koninkrijk, breedtegraad; uitgewerkt voorbeeld | 5 | 1 + 6 + 3 |
| world.earth.projection (Werkkennis) | Waarom Groenland zo groot lijkt / Why Greenland looks so big | de kaart zelf is een keuze: projectie, Mercator, Equal Earth, tijdzones, rechte grenzen | 5 | 1 + 6 + 3 |
| world.earth.chokepoints (Gevorderd) | Smalle doorgangen / Narrow passages | gevolgen redeneren: doorgang, omweg, duur, voorraad, prijs; twee best-vragen | 4 | 1 + 6 + 3 |
| world.earth.lens (Expert) | Aardrijkskunde als bril / Geography as a lens | ligging als verklaring en de grenzen ervan (instituties, critici); twee best-vragen | 5 | 1 + 6 + 3 |

## Bij het aansluiten

- `index.js`, world.earth: `coming` eraf, `topics: [{ id: 'map', title: { en: 'The map', nl: 'De kaart' }, levels: [...4 ids] }]`, `lessons`, `questions: 6` per les, `parts` uit de bestanden. De validator eist minstens 2 onderwerpen per module: klimaat (of een ander) moet tegelijk live, of de module blijft `coming`.
- Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- Voorstel `checkBy: '2027-12-01'` (inwonertallen, aantal landen zonder kust).
- Geen practice-testbank: die is nog niet geschreven.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Inwoners India en China ruim 1,4 miljard; India net voor | 2025 | 2027-12 |
| 32 ontwikkelingslanden zonder kust, ruim 2x vervoerskosten | stand van de VN-pagina op 26-12-2026 | 2027-12 |
| Frankrijk 12 tijdzones, China 1 | idem | 2028-12 |
| Panama 36 -> 22 doorvaarten per dag | 2023, afgesloten | geen |
| Hormuz circa een vijfde van het wereldolieverbruik; Malakka meeste olie | 2024, eerste helft 2025 | geen |
| Brent 61 dollar (begin 2026) en 118 (eind maart 2026); Hormuz bijna dicht begin maart 2026 | afgesloten | geen |
| VN-stemming kaarten: 164 voor, 1 tegen, 6 onthoudingen | 4-9-2026, afgesloten | geen |

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| Oceanen, 71 procent, Stille Oceaan | https://oceanservice.noaa.gov/facts/howmanyoceans.html , https://oceanservice.noaa.gov/facts/biggestocean.html |
| Oppervlakte (2024) en inwoners (2025) | https://api.worldbank.org/v2/country/all/indicator/AG.SRF.TOTL.K2 , .../SP.POP.TOTL (per land) |
| Olympische ringen: Amerika als een, geen Antarctica (tweedehands, zie twijfels) | https://en.wikipedia.org/wiki/Olympic_symbols |
| Koninkrijk | https://www.rijksoverheid.nl/vraag-en-antwoord/caribische-deel-van-het-koninkrijk/waaruit-bestaat-het-koninkrijk-der-nederlanden |
| Grens Sint Maarten / Saint-Martin | https://nos.nl/l/2476688 |
| Breedtegraden Amsterdam 52, Calgary 51, New York 40, Madrid 40; UTC+1/+2 | https://www.timeanddate.com/worldclock/ (per stad) |
| VN-resolutie, Mercator 1569, Equal Earth 2018, Afrika circa 14x Groenland | https://news.un.org/en/story/2026/09/1168284 |
| Tijdzones | https://www.timeanddate.com/time/country-with-the-most-time-zones.html , https://www.timeanddate.com/time/china/one-time-zone.html |
| Grenzen in Afrika, Berlijn | https://www.aehnetwork.org/blog/african-borders-neither-random-nor-decided-at-the-berlin-conference/ , https://www.aljazeera.com/news/2025/2/26/colonising-africa-what-happened-at-the-berlin-conference-of-1884-1885 |
| 49e breedtegraad (1818, 1846; zigzag) | https://www.thecanadianencyclopedia.ca/en/article/forty-ninth-parallel-feature , https://www.cbsnews.com/news/almanac-the-49th-parallel |
| Doorgangen, oliestromen, Turkse zeestraten onder een halve zeemijl, Suez-omweg circa 15 dagen, Rode Zee 2024 | https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/ |
| Hormuz 2024 | https://www.eia.gov/todayinenergy/detail.php?id=65504 |
| Hormuz 2026, Brent | https://www.eia.gov/todayinenergy/detail.php?id=67424 |
| Ruim 80 procent goederen over zee | https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/03/the-ocean-economy-to-2050_e3f6a132/a9096fb1-en.pdf |
| Suezkanaal 1869, circa 193 km, geen sluizen | https://www.history.com/topics/landmarks/suez-canal |
| Panamakanaal 1914, droogte 2023, zoet water | https://pancanal.com/en/end-of-the-construction/ , https://pancanal.com/en/panama-canal-to-increase-daily-transits-to-24-starting-in-january/ , https://pancanal.com/en/how-the-panama-canal-is-addressing-the-issue-of-water-head-on/ |
| Montreux 1936, Bosporus door Istanbul | https://mfa.gov.tr/implementation-of-the-montreux-convention.en.mfa , https://mfa.gov.tr/the-turkish-straits.en.mfa |
| Zeerecht: toegang tot zee (art. 125), 12 zeemijl (art. 3) | https://www.un.org/Depts/los/convention_agreements/texts/unclos/part10.htm , .../part2.htm |
| Landen zonder kust | https://www.un.org/ohrlls/content/about-landlocked-developing-countries |
| Oezbekistan dubbel ingesloten | https://www.guinnessworldrecords.com/world-records/largest-double-landlocked-country |
| Mahan 1890 | https://history.state.gov/milestones/1866-1898/mahan |
| Wakhan 1895 | https://www.aljazeera.com/economy/2008/1/7/fallout-of-the-great-game |
| Uruguay 1828 | https://countrystudies.us/uruguay/4.htm |
| Nogales, instituties (2024) | https://www.nobelprize.org/prizes/economic-sciences/2024/popular-information/ |
| Gallup, Sachs, Mellinger | https://www.nber.org/papers/w6849 |
| O Tuathail, Critical Geopolitics (1996); Megoran | https://www.routledge.com/Critical-Geopolitics/Tuathail/p/book/9780415157018 , https://www.staff.ncl.ac.uk/nick.megoran/pdf/Critical%20Geopolitics%20@25.pdf |
| Zwitserland: BBP per hoofd 2024 circa 108.000 dollar, wereld circa 14.000 | https://api.worldbank.org/v2/country/CHE/indicator/NY.GDP.PCAP.CD?date=2024 |

Eigen redenering (geen bron): 15 graden per uur (360/24), het sinaasappelbeeld, de keten omweg -> minder reizen -> hoger tarief -> doorberekening, wat Mercator opblaast per breedte (Indonesie, Spanje, Noorwegen, Groenland), de vragen om de bril mee te toetsen. Algemene kennis zonder geopende bron: Rijn en Maas, buurlanden van Nederland, Chili en de Andes, Sunda en Lombok als namen staan wel bij de EIA.

## Termen per niveau

Basis: werelddeel, evenaar, breedtegraad. Werkkennis: projectie, tijdzone, UTC. Gevorderd: chokepoint, vrachttarief, Brent. Expert: bufferzone, doorvoerland, geopolitiek.

## Gewenste modelkaarten (niet getekend)

1. **Groenland twee keer** (Werkkennis, deel `mercator`/`choose`). Vorm: twee panelen naast elkaar, zelfde silhouetten van Afrika en Groenland, links Mercator (ongeveer even groot), rechts oppervlaktegetrouw (1 : 14). Waarom: dit is met woorden niet te zien. Data: verhouding 14 (VN); Mercator 1569, Equal Earth 2018.
2. **Vijf doorgangen als wereldlijn** (Gevorderd, deel `narrow`). Vorm: schematische vaarroute met knopen (Panama, Bosporus, Suez, Hormuz, Malakka), per knoop: welke twee wateren en de omweg. Waarom: plek en alternatief in een beeld. Data: EIA 1e helft 2025, miljoen vaten per dag: Malakka 23,2, Hormuz 20,9, Suez+SUMED 4,9, Turkse zeestraten 3,7, Panama 2,3.
3. **Van dichte doorgang naar prijs** (Gevorderd, deel `price`). Vorm: keten van vier stappen met drie knoppen eraan (duur, andere weg, voorraad). Waarom: de redenering die de leerling moet kunnen navertellen.
4. **Eén klok in een breed land** (Werkkennis, deel `time`). Vorm: strook van west tot oost met de zon op haar hoogste punt per plek tegenover de ene klok. Waarom: tijdzones als keuze. Data: Kashgar zon op zijn hoogst tot 15.10 (timeanddate).

## Schilderingen op verzoek (ontbreken blokkeert niets)

Stijl van de lesschilderingen (gouache, 3:2, geen Ken, geen mensen, geen leesbare tekst of cijfers).

1. Basis: een aardbol op een houten tafel bij een raam, vooral blauwe zee.
2. Werkkennis: een half gepelde sinaasappel naast de platgedrukte schil op een oude zeekaart.
3. Gevorderd: een smalle vaargeul tussen twee oevers met een rij vrachtschepen, avondlicht.
4. Expert: een berglandschap met een smalle pas tussen twee grote dalen.

## Controles

Scratchkopie van de repo met het concept aangesloten: `validate.js` (alleen de verwachte melding "needs 2-8 topics"), `lintquestions.js` (niets open), kaartlengtes, vraaglengte (max 40 woorden), sleutelpositie 7/7/6/7, koude lezing geschud in NL en EN. Enkele Engelse opties zijn 11 woorden.

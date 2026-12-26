# world.earth, onderwerp people: Mensen en steden / People and cities (concept)

Bestanden: `people.nl.js`, `people.en.js`, `people.openers.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-26, nog niet door een ander nagekeken.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.population (Basis) | Hoeveel mensen, en waar / How many people, and where | wereldtotaal en verwachte top, grote landen, groei naast krimp, grootste steden, wat een stad is (meetlat VN 2025) | 5 | 1 + 6 + 3 |
| world.earth.ageing (Werkkennis) | Waarom er minder kinderen komen / Why fewer children are born | het mechanisme: demografische transitie, vervangingsniveau, oorzaken, momentum, vergrijzing | 5 | 1 + 6 + 3 |
| world.earth.migration (Gevorderd) | Wie komt en wie gaat / Who comes and who goes | wegen: push en pull, ontwikkelingsparadox, saldo, soorten, wat wel en niet geteld wordt, beide kanten; twee best-vragen | 6 | 1 + 6 + 3 |
| world.earth.demography (Expert) | Wat achter het cijfer zit / What is behind the number | gevolgen (werk, AOW, wonen), grenzen van migratie als antwoord, periodecijfer tegen cohort, prognose met marge; twee best-vragen | 6 | 1 + 6 + 3 |

## Bij het aansluiten

- `index.js`, world.earth: topic `{ id: 'people', title: { en: 'People and cities', nl: 'Mensen en steden' }, levels: ['world.earth.population', 'world.earth.ageing', 'world.earth.migration', 'world.earth.demography'] }`, `questions: 6` per les, `parts` uit de bestanden. Met map erbij heeft de module twee onderwerpen.
- Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- Voorstel `checkBy: '2027-07-01'` voor de module (eerste cijfer dat verloopt: CBS-migratiemotieven over 2025).
- Geen practice-testbank: die is nog niet geschreven.
- Niet herhaald, wel verwezen: krapte op de arbeidsmarkt (world.money.wages) en het eigen pensioen (Wtp) staan in Geld en economie; de AOW stond daar niet en staat nu hier. India en China bovenaan stond al in map; hier alleen als opstap.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Wereld 8,2 mld, top circa 10,3 mld in de jaren 2080, 80 procent kans vóór 2100; 63 landen over de top; 2,25 kind (3,31 in 1990) | WPP 2024 | 2027-07 (volgende WPP) |
| Landen: VS 345, Indonesië 282, Pakistan 249, Nigeria 230, Brazilië 212, Bangladesh 173 mln | 2024 | 2027-07 |
| Nederland circa 18,1 mln | eind 2025 (voorlopig) | 2027-07 |
| Jakarta bijna 42, Dhaka 37, Tokio 33 mln; 33 megasteden; 12.000 steden, 96 procent onder 1 mln; 45/36/19; 58 tegen 81 procent | WUP 2025 (november 2025) | 2028-12 |
| Tokio 37 mln bovenaan | WUP 2018, afgesloten | geen |
| Vrouwen uit 1935: 2,5 kind; uit 1975: 1,8 | CBS StatLine 71870NED | geen |
| 1980: 4,4 mln onder 20, 1,6 mln 65+; 2025: 3,72 en 3,76 mln | 1 januari | geen |
| 20-65 circa 10,6 mln tot 2040, aandeel 58,2 (2027) naar 55,4 procent (2040); 65+ 3,9 naar 4,8 mln | CBS-prognose 16-12-2026 (StatLine 86491NED) | 2027-12 |
| 2050: 19,6 mln, 95 procent tussen 18,1 en 20,9 mln | idem | 2027-12 |
| veel meer 80-plussers (0,9 naar 2,1 mln, in de les zonder getal) | CBS-prognose december 2025 | 2027-12 |
| 2024: 316.000 erin, 209.000 eruit, saldo 108.000, 43.000 Nederlanders; gezin 68.000, werk 61.000, studie 38.000, asiel 38.800 (waarvan 11.800 nareis), Oekraïne circa 30.000 | 2024, afgesloten | 2027-07 (dan staat 2025 met alle motieven er; beslis of de les een jaar opschuift) |
| 304 mln mensen, 3,7 procent, buiten geboorteland (les zegt 3,7) | VN, 2024 | 2027-12 |
| Moeders van 25 tot 30: 30 naar 20 procent; uiteindelijk ruim 80 procent | begin 2025 tegenover tien jaar eerder | 2027-12 |
| AOW: in 2024 voor het eerst meer dan de helft uit algemene middelen | 2024 (voorlopig) | 2027-07 |
| AOW-leeftijd 67 in 2026, 67 en 3 maanden in 2028 | stand 26-12-2026 | 2027-12 |
| Staatscommissie: gematigde groei, 19 tot 20 mln in 2050 | januari 2024, advies | geen |

De prognosecijfers komen uit de nieuwe CBS-prognose van 16-12-2026; die van december 2025 is alleen nog gebruikt voor de standen op 1 januari 1980 en 2025 en voor de 80-plussers.

## Besluiten over neutraliteit en houdbaarheid

- Migratie: vier soorten plus Oekraïne apart, met CBS-aandelen voor 2024 (het jongste jaar met alle motieven; voor 2025 ontbreken de EU-motieven). Aankomst én vertrek, wat geteld wordt en wat niet.
- Beide kanten staan in één kaart, even lang, zonder partij en zonder oordeel. De les zegt dat de weging politiek is; geen vraag vraagt een mening.
- Geen vluchtelingen of armoede in een grapje. Geen beeld van stroom of golf.
- De Staatscommissie staat er als advies, met wie het zegt, inclusief de zin dat de politiek kiest. Ze is de enige instantie met een advies in de les: dat is een keuze om te toetsen.
- "Migratie lost vergrijzing niet op" staat alleen als uitspraak van de commissie. De vraag recall r4 (Expert) rekent daarnaast op de eigen redenering dat wie jong komt ouder wordt.
- Geen VN-definitie van stad zonder jaartal; de ranglijst is genoemd als gevolg van de meetlat.

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| WPP 2024, samenvatting | https://population.un.org/wpp/assets/Files/WPP2024_Summary-of-Results.pdf |
| WUP 2025, kernboodschappen | https://population.un.org/wup/assets/Publications/undesa_pd_2024_key_messages_wup_2025.pdf |
| WUP 2018 (Tokio 37 mln) | https://population.un.org/wup/assets/WUP2018-KeyFacts.pdf |
| Jakarta en de nieuwe definitie | https://www.aljazeera.com/news/2025/11/26/indonesias-jakarta-now-the-worlds-largest-city-tokyo-falls-to-third-un |
| Degree of Urbanisation, handboek | https://ec.europa.eu/eurostat/documents/4031688/12519961/KS-04-20-676-EN-N.pdf |
| Bevolking 2025 | https://www.cbs.nl/nl-nl/nieuws/2026/06/bevolking-groeit-voor-derde-jaar-op-rij-minder-snel |
| Prognose, leeftijdsgroepen | https://www.cbs.nl/nl-nl/nieuws/2025/51/bevolkingsprognose-vanaf-nu-meer-ouderen-dan-jongeren |
| Prognose 16-12-2026 | https://www.cbs.nl/nl-nl/nieuws/2026/51/prognose-20-6-miljoen-inwoners-in-2070-nederland-grijzer-en-internationaler , https://opendata.cbs.nl/ODataApi/odata/86491NED/TypedDataSet |
| Onbekende oorzaak van minder kinderen (kernprognose 2025) | https://www.cbs.nl/nl-nl/longread/statistische-trends/2025/kernprognose-2025-2070-20-6-miljoen-inwoners-verwacht-in-2070?onepage=true |
| Moeders, eerste kind | https://www.cbs.nl/nl-nl/nieuws/2025/19/moeders-iets-ouder-bij-geboorte-eerste-kind |
| Kinderen per geboortejaar | https://opendata.cbs.nl/ODataApi/odata/71870NED/TypedDataSet |
| Immigratie 2025 en motieven 2024 | https://www.cbs.nl/nl-nl/nieuws/2026/27/minder-immigratie-in-2025-vooral-minder-asiel-en-kennismigranten |
| Aankomst, vertrek, saldo 2024 | https://www.cbs.nl/nl-nl/dossier/dossier-asiel-migratie-en-integratie/hoeveel-immigranten-komen-naar-nederland |
| Vertrek na aankomst | https://www.cbs.nl/nl-nl/nieuws/2024/44/meeste-gezinsmigranten-blijven-in-nederland-wonen |
| Wanneer iemand telt | https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/immigratie , https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/emigratie |
| Push en pull (Lee, Demography 1966) | https://api.crossref.org/works/10.2307/2060063 |
| Ontwikkeling en vertrek (de Haas 2021) | https://pure.uva.nl/ws/files/68703166/s40878_020_00210_4.pdf |
| Internationale migranten 2024 (kopie van VN-DESA) | https://www.developmentaid.org/api/frontend/cms/file/2025/07/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf |
| Oorzaken dalende geboorte | https://ourworldindata.org/global-decline-fertility-rate |
| Transitiemodel (Thompson 1929, Notestein 1945) | https://en.wikipedia.org/wiki/Demographic_transition , https://users.pop.umn.edu/~ruggl001/hist3797/demographic%20transition.pdf |
| Staatscommissie 2050 | https://www.rijksoverheid.nl/documenten/2024/01/15/gematigde-groei-rapport-van-de-staatscommissie-demografische-ontwikkleingen-2050 , https://www.leiden-delft-erasmus.nl/uploads/default/attachments/rapport-sdo-2050.pdf |
| AOW-financiering | https://www.cbs.nl/nl-nl/nieuws/2025/29/aow-voor-het-eerst-meer-dan-de-helft-bekostigd-uit-belastinggeld |
| AOW-leeftijd | https://www.rijksoverheid.nl/onderwerpen/algemene-ouderdomswet-aow/aow-leeftijd |

Eigen redenering (geen bron): de beelden bij "simpler", de badkuip en de bus, "schoon water en medicijnen" als reden voor dalende sterfte, de verhoudingen 20-65 per 65-plusser (10,569/3,756 = 2,8; 8,044/1,615 = 5,0), "een woning per huishouden", de klantsituaties in de vragen.

## Termen per niveau

Basis: megastad, town, prognose. Werkkennis: demografische transitie, vervangingsniveau, bevolkingsmomentum, vergrijzing. Gevorderd: migratiesaldo, nareis, tijdelijke bescherming. Expert: AOW, levensverwachting, huishouden, marge.

## Gewenste modelkaarten (niet getekend)

Alle in eigen tekening.

1. **Demografische transitie in vier periodes** (`world.earth.ageing.first`, na blok 0). Thompson (1929), Notestein (1945). Twee lijnen over de tijd, geboorten en sterfte, met de ruimte ertussen gearceerd als "groei". Periodes: (1) beide hoog, weinig groei; (2) sterfte daalt, geboorten hoog, snelle groei; (3) geboorten dalen, groei neemt af; (4) beide laag, weinig groei. Geen getallen op de assen. Voorkant: de twee lijnen en vier vakken zonder namen; achterkant: de namen en de zin dat niet elk land hetzelfde tempo volgt. Let op: practice "order" vraagt deze volgorde, dus de kaart pas na het beantwoorden of zonder de volgorde op de voorkant.
2. **Nederland in 1980 en 2025, drie leeftijdsgroepen** (`world.earth.ageing.ageing`). Eigen tekening, bron CBS. Twee gestapelde blokken (miljoenen): 1980: 0-19: 4,43; 20-64: 8,04; 65+: 1,62. 2025: 3,72; 10,57; 3,76. Onderaan jong, bovenaan oud. Achterkant: 20-64 per 65-plusser 5,0 en 2,8. Een echte piramide per leeftijdsjaar kan uit CBS StatLine, maar die data heb ik niet opgehaald.
3. **Push, pull en hindernissen** (`world.earth.migration.pushpull`). Lee (1966). Twee vlakken (herkomst, bestemming) met plussen en minnen in elk, daartussen een heuvel "hindernissen" (afstand, geld, regels), en een figuurtje met "persoonlijke factoren". Geen land, geen groep, geen pijl als stroom.
4. **Verwachting met waaier** (`world.earth.demography.forecast`). Eigen tekening, bron CBS. Van 2026 (18,1 mln) naar 2050: middenlijn 19,6, waaier 95 procent 18,1 tot 20,9 (67 procent: 18,8 tot 20,2). Voorkant: alleen de lijn; achterkant: de waaier. Let op: recall r1 vraagt naar de marge, dus kaart pas na die vraag.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm als bij map. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.population. Landscape 3:2. A large, dense city at blue hour seen from a low hill: rooftops and small warm windows stretching far, one river curving through the middle, fields just beginning at one side. The subject sits in the lower two thirds, the top third is calm, deep evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and soft amber. No people, no landmarks, no flags, no legible text, no signature, no frame."

> "Scene - world.earth.ageing. Landscape 3:2. A quiet Dutch kitchen table by a window in morning light: an old photo frame turned slightly away, a child's small wooden chair beside a worn armchair, two cups. The subject sits in the lower two thirds, the top third is a calm, pale wall so text can sit near it. Opaque gouache on warm paper, a muted palette of warm grey, soft green and dull orange. No people, no faces in the frame, no legible text, no signature, no frame."

> "Scene - world.earth.migration. Landscape 3:2. A small station platform in early light with two tracks running in opposite directions; a few suitcases and a bicycle stand on the platform, one train arriving on the left and one leaving on the right. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, sand and warm grey. No crowds, no boats, no fences, no flags, no legible text or signs, no signature, no frame."

> "Scene - world.earth.demography. Landscape 3:2. A builder's table outdoors at the edge of a Dutch town: a rolled-out plan with only faint lines, a wooden model of a few houses, a measuring tape; behind it real houses and one crane. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, warm grey and brick red. No people, no legible text or numbers, no signature, no frame."

Nakijken voor het uploaden: geen leesbare tekst, ook niet op het plan of op borden; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig.

## Controles

Scratchscript met map en people samen in een verzonnen index: `validateModule` (0 fouten), `checkOpeners`, `selectAllOrderFindings` en `lintModule` nl en en op de people-lessen (niets open), kaartlengtes, vraaglengte (hooguit 40 woorden), feedback hooguit 60, sleutellengte en de getallen van nl naast en. Sleutelpositie over de mc- en best-vragen 5/6/10/6 (positie 3 wat vaak). Koude lezing: de vragen zijn geschud en zonder sleutel herlezen door de schrijver zelf; een lezing door iemand die ze niet kent staat nog open.

# world.earth, onderwerp people: Mensen en steden / People and cities (concept)

Bestanden: `people.nl.js`, `people.en.js`, `people.openers.js`. Nog niet aangesloten in `src/`.

Status: geschreven op 2026-12-26, nagekeken en hersteld op 2026-12-26 door een andere lezer dan de schrijver, daarna koud gelezen en hersteld door een derde lezer.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.population (Basis) | Hoeveel mensen, en waar / How many people, and where | wereldtotaal en verwachte top, grote landen, groei naast krimp, grootste steden, wat een stad is (meetlat VN 2025) | 5 | 1 + 6 + 3 |
| world.earth.ageing (Werkkennis) | Waarom er minder kinderen komen / Why fewer children are born | het mechanisme: demografische transitie, vervangingsniveau, oorzaken, momentum, vergrijzing | 5 | 1 + 6 + 3 |
| world.earth.migration (Gevorderd) | Wie komt en wie gaat / Who comes and who goes | wegen: push en pull, omstreden onderzoek naar inkomen en vertrek, saldo, soorten, wat wel en niet geteld wordt, beide kanten; drie best-vragen | 6 | 1 + 6 + 3 |
| world.earth.demography (Expert) | Wat achter het cijfer zit / What is behind the number | gevolgen (werk, AOW, wonen), wat migratie wel en niet verandert aan de vergrijzing, jaarcijfer tegen heel leven, prognose met marge; drie best-vragen | 6 | 1 + 6 + 3 |

## Bij het aansluiten

- `index.js`, world.earth: topic `{ id: 'people', title: { en: 'People and cities', nl: 'Mensen en steden' }, levels: ['world.earth.population', 'world.earth.ageing', 'world.earth.migration', 'world.earth.demography'] }`, `questions: 6` per les, `parts` uit de bestanden. Met map erbij heeft de module twee onderwerpen.
- Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- Voorstel `checkBy: '2027-07-01'` voor de module (eerste cijfer dat verloopt: CBS-migratiemotieven over 2025).
- De practice-testbank voor alle vier de onderwerpen staat in `bank.{nl,en,blueprint}.js`; zie `README-bank.md`.
- Niet herhaald, wel verwezen: krapte op de arbeidsmarkt (world.money.wages) en het eigen pensioen (Wtp) staan in Geld en economie; de AOW stond daar niet en staat nu hier. India en China bovenaan stond al in map; hier alleen als opstap.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Wereld 8,2 mld, top circa 10,3 mld in de jaren 2080, 80 procent kans vóór 2100 (tien jaar eerder 30); 63 landen over de top; 2,25 kind (3,31 in 1990) | WPP 2024 | 2027-07 (volgende WPP) |
| Landen: Indonesië 282, Pakistan 249, Nigeria 230, Brazilië 212, Bangladesh 173 mln | 2024 | 2027-07 |
| Nederland circa 18,1 mln | eind 2025 | 2027-07 |
| Jakarta bijna 42, Dhaka 37, Tokio 33 mln; 33 megasteden; 12.000 steden, 96 procent onder 1 mln; 45/36/19; 58 tegen 81 procent | WUP 2025 (november 2025) | 2028-12 |
| Tokio 37 mln bovenaan | WUP 2018, afgesloten | geen |
| Vrouwen uit 1935: 2,5 kind; uit 1975: 1,8 | CBS StatLine 71870NED | geen |
| 1980: 4,4 mln onder 20, 1,6 mln 65+; 2025: 3,72 en 3,76 mln | 1 januari | geen |
| 20-65 circa 10,6 mln tot 2040; 65+ 3,9 (2027) naar 4,8 mln (2040); 2,7 en 2,2 per 65-plusser | CBS-prognose 16-12-2026 (StatLine 86491NED) | 2027-12 |
| 2040 circa 19 mln; 2050: 19,6 mln, 95 procent tussen 18,1 en 20,9 mln | idem | 2027-12 |
| 2024: 316.000 erin, 209.000 eruit, saldo 108.000 (afronding); gezin 68.000, werk 61.000, asiel 39.000 (waarvan 12.000 nareis), studie 38.000, Oekraïne 30.000, Nederlanders 43.000, rest circa 37.000 (zelf berekend) | 2024, afgesloten | 2027-07 (dan staat 2025 met alle motieven er; beslis of de les een jaar opschuift) |
| 2025 voorlopig: 307.000 erin, 212.000 eruit, saldo 95.000, groei 87.000; later 309.000 erin | 2025 | 2027-07 |
| Vertrokken na vijf jaar: werk 70, studie 72, gezin 28, asiel 27 procent (buiten EU/EFTA, aankomst 2005-2010) | afgesloten groep | geen |
| 3,7 procent van de mensen buiten het geboorteland (304 mln) | VN, 2024 | 2027-12 |
| Moeders van 25 tot 30: 30 naar 20 procent | 2015 tegenover begin 2025 | 2027-12 |
| 1,4 kinderen per vrouw (1,42) | 2025 | 2027-07 |
| Migratievarianten 2050: saldo -20.000: 43 AOW'ers per 100, 16,6 mln; saldo 150.000: 31 en 22,8 mln (kern toen: 68.200, 36 en 19,8 mln) | CBS-berekening 2023, op verzoek van de Staatscommissie | 2028-12 |
| Huishoudens 8,5 mln, 3,4 mln van één persoon; 2040: 9,2 en 3,95 mln | CBS, prognose december 2024 (StatLine 86030NED) | 2027-12 |
| AOW: in 2024 voor het eerst meer dan de helft uit algemene middelen | 2024 (voorlopig) | 2027-07 |
| AOW-leeftijd 67 in 2026, 67 en 3 maanden in 2028 | stand 26-12-2026 | 2027-12 |

Alle leeftijdscijfers over de toekomst komen uit één uitgave, de CBS-prognose van 16-12-2026. De 80-plussers (alleen in de uitgave van december 2025) zijn daarom uit de les.

## Besluiten over neutraliteit en houdbaarheid

- **Staatscommissie eruit.** Haar advies was de enige stem met een aanbeveling. Er zijn critici die geen groei willen (Kamerdebat 4 december 2024), maar voor een criticus uit de andere richting vond ik geen goede bron. In les en vraag staan nu twee uitersten van dezelfde CBS-berekening, met bij elk hetzelfde rijtje: AOW'ers per 100 en inwoners. De berekening staat in het rapport van de commissie; de les noemt het CBS, dat haar maakte.
- **Recall r4 (Expert)** vraagt wat uit de cijfers volgt. "Veel" en "weinig" migratie staan er allebei als mening in, met een even goede reden, en geen van beide is het antwoord.
- **Laatste lezing:** in `views` stond "de tijd die samenleven kost", vaag naast de concrete punten van de andere kant; nu "de tijd die taal leren en inburgeren kost". In vraag r5 (migratie) staat het personeelstekort nu eerst, omdat de kaart met de woningen begint. In r4 (Expert) stond "remt de vergrijzing" in het goede antwoord; nu alleen wat de cijfers zeggen: naar verhouding minder AOW’ers en meer inwoners. Bij `measure` is "stilletjes" weg over wie niet ingeschreven staat.
- **Beide kanten in één kaart** (`views`): elk drie punten, even lang, zonder partij. De kaart eindigt met de keuze, niet met een van de kanten.
- **Rijker land, meer of minder vertrek** is omstreden. De eerste versie gaf het als feit; nu staan beide uitkomsten er, met namen en jaar. "Dan kunnen ze de reis betalen" is weg: Clemens twijfelt juist aan die verklaring.
- **Aantallen van 2024 tellen op.** Vier redenen, Oekraïne en Nederlanders zijn samen 279.000. De rest van 37.000 staat er nu bij, zodat niemand denkt dat er iets verzwegen wordt.
- **Nareis hoort bij asiel**, andere gezinsleden bij gezin, ook die van asielmigranten met een gewone vergunning.
- **Woorden:** mensen zijn mensen; geen stroom, golf of toestroom. Geen grapje over vluchten of armoede. In vragen zijn nieuwkomers een lasser, een ingenieur, een student, niet alleen asielzoekers.
- **Vrouwen en kinderen:** geen oordeel over grote of kleine gezinnen; dat jonge vrouwen "het later inhalen" staat er niet meer als feit, want het CBS noemt dat moeilijk te voorspellen.
- **Verenigde Staten zonder getal:** map noemt circa 340 mln (Wereldbank), de VN 345. Eén module, één getal.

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
| Later of geen kinderen, moeilijk te voorspellen (CBS 2026, hoofdstuk 3) | https://www.cbs.nl/nl-nl/longread/statistische-trends/2026/bevolkingsprognose-2026-2070-tot-2070-minder-geboorten-dan-sterfgevallen/3-veronderstellingen-per-component |
| Moeders, eerste kind | https://www.cbs.nl/nl-nl/nieuws/2025/19/moeders-iets-ouder-bij-geboorte-eerste-kind |
| Kinderen per geboortejaar | https://opendata.cbs.nl/ODataApi/odata/71870NED/TypedDataSet |
| Immigratie 2025 en motieven 2024 | https://www.cbs.nl/nl-nl/nieuws/2026/27/minder-immigratie-in-2025-vooral-minder-asiel-en-kennismigranten |
| Aankomst, vertrek, saldo 2024 | https://www.cbs.nl/nl-nl/dossier/dossier-asiel-migratie-en-integratie/hoeveel-immigranten-komen-naar-nederland |
| Vertrek na aankomst | https://www.cbs.nl/nl-nl/nieuws/2024/44/meeste-gezinsmigranten-blijven-in-nederland-wonen |
| Wanneer iemand telt | https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/immigratie , https://www.cbs.nl/nl-nl/onze-diensten/methoden/begrippen/emigratie |
| Push en pull (Lee, Demography 1966) | https://api.crossref.org/works/10.2307/2060063 |
| Ontwikkeling en vertrek (de Haas 2021) | https://pure.uva.nl/ws/files/68703166/s40878_020_00210_4.pdf |
| Idem (Clemens 2020) | https://docs.iza.org/dp13614.pdf |
| Idem, andere uitkomst (Benček en Schneiderheinze 2024) | https://www.ifw-kiel.de/publications/higher-economic-growth-in-poor-countries-lower-migration-flows-to-the-oecd-revisiting-the-migration-hump-with-panel-data-31453/ |
| Dalende kindersterfte | https://ourworldindata.org/child-mortality |
| Huishoudens | https://opendata.cbs.nl/ODataApi/odata/86030NED/TypedDataSet |
| Internationale migranten 2024 (kopie van VN-DESA) | https://www.developmentaid.org/api/frontend/cms/file/2025/07/undesa_pd_2025_intlmigstock_2024_key_facts_and_figures_advance-unedited.pdf |
| Oorzaken dalende geboorte | https://ourworldindata.org/global-decline-fertility-rate |
| Transitiemodel (Thompson 1929, Notestein 1945) | https://users.pop.umn.edu/~ruggl001/hist3797/demographic%20transition.pdf |
| Migratievarianten 2050 (figuur 3.11, blz. 126-127) | https://www.leiden-delft-erasmus.nl/uploads/default/attachments/rapport-sdo-2050.pdf |
| AOW-financiering | https://www.cbs.nl/nl-nl/nieuws/2025/29/aow-voor-het-eerst-meer-dan-de-helft-bekostigd-uit-belastinggeld |
| AOW-leeftijd | https://www.rijksoverheid.nl/onderwerpen/algemene-ouderdomswet-aow/aow-leeftijd |

Eigen redenering (geen bron): de beelden bij "simpler"; de verhoudingen 20-65 per 65-plusser (8,044/1,615 = 5,0; 10,569/3,756 = 2,8; 10,59/3,92 = 2,7; 10,56/4,76 = 2,2); de rest van circa 37.000 aankomsten; "een woning per huishouden"; het stadje van 40.000 naast de grote stad; de twee tellingen van 3 en 14 miljoen (verzonnen); de klantsituaties in de vragen.

## Termen per niveau

Basis: megastad, town, prognose. Werkkennis: demografische transitie, vervangingsniveau, bevolkingsmomentum, vergrijzing. Gevorderd: migratiesaldo, asiel, nareis, tijdelijke bescherming. Expert: AOW, huishouden, marge.

## Gewenste modelkaarten (niet getekend)

Negen kaarten, alle in eigen tekening. Kaart 2, 4, 5, 6 en 8 zijn met de data hieronder direct te tekenen.

1. **Demografische transitie in vier periodes** (`world.earth.ageing.first`, na blok 0; pas na practice c0, of met de periodes op de achterkant). Thompson (1929), Notestein (1945). Twee lijnen over de tijd, de ruimte ertussen gearceerd als "groei". Hoogtes om na te tekenen (schaal 0 tot 10, schematisch, geen meetwaarden, dus geen getallen op de as):

   | Punt in de tijd | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|---|
   | Geboorten | 9 | 9 | 9 | 9 | 8 | 6 | 4 | 2,5 | 2 |
   | Sterfte | 8,7 | 8,7 | 7 | 5 | 3,5 | 2,7 | 2,2 | 2 | 2 |

   Vakken: 0-1, 1-4, 4-7, 7-8. Voorkant: de lijnen en vier lege vakken. Achterkant: "Beide hoog", "Sterfte daalt", "Geboorten dalen", "Beide laag", en: elk land heeft zijn eigen tempo.
2. **Nederland in 1980 en 2025** (`world.earth.ageing.ageing`, na recall r4). Bron CBS, 1 januari, miljoenen. Twee stapels, jong onder, oud boven; de breedte van een laag is het aantal.

   | | 0-19 | 20-64 | 65+ | 20-64 per 65-plusser |
   |---|---|---|---|---|
   | 1980 | 4,43 | 8,04 | 1,62 | 5,0 |
   | 2025 | 3,72 | 10,57 | 3,76 | 2,8 |

   Voorkant: de twee stapels. Achterkant: vijf poppetjes naast één, bijna drie naast één (die kant pas na de pre-vraag van Expert).
3. **Push, pull en hindernissen** (`world.earth.migration.pushpull`, na recall r1). Lee (1966). Twee vlakken, "hier" en "daar", met in elk vlak plussen en minnen; ertussen drie drempels: afstand, geld, regels. Onderaan een weegschaal: "iedereen weegt anders". Voorbeeld achterkant, de ingenieur uit Spanje: hier + vader, + vrienden, - lager loon; daar + hoger loon, - niemand kennen; drempel regels: geen. Uitkomst: ze blijft. Geen landkaart, geen pijl als stroom, geen groep.
4. **Verwachting met waaier** (`world.earth.demography.forecast`, na recall r1). Bron CBS 16-12-2026, miljoenen inwoners. Y-as van 14 tot 22, met een breukteken onderaan.

   Geteld: 1980 14,09; 2000 15,86; 2010 16,58; 2020 17,41; 2025 18,04; 2026 18,13.

   | Jaar | Midden | 67 procent | 95 procent |
   |---|---|---|---|
   | 2027 | 18,20 | 18,18-18,22 | 18,16-18,24 |
   | 2030 | 18,40 | 18,29-18,49 | 18,18-18,59 |
   | 2035 | 18,72 | 18,46-18,94 | 18,19-19,19 |
   | 2040 | 19,05 | 18,64-19,39 | 18,21-19,81 |
   | 2045 | 19,33 | 18,77-19,82 | 18,13-20,36 |
   | 2050 | 19,57 | 18,85-20,21 | 18,11-20,90 |

   Voorkant: dichte lijn (geteld) en streepjeslijn (verwacht). Achterkant: de waaier komt erbij.
5. **Waar de 316.000 van 2024 uit bestaan** (`world.earth.migration.kinds`, na de pre-vraag). Bron CBS. Eén balk van 100 procent, of 316 blokjes van 1.000: gezin 68, werk 61, Nederlanders 43, asiel 39 (gedeeld in 27 en 12 nareis), studie 38, andere of onbekende reden 37, Oekraïne 30. Zelfde kleurkracht voor elke groep, van groot naar klein. Achterkant: 209 vertrekken, 108 blijft over (afgerond). De verdeling 27 en 12 pas na recall r4.
6. **Wie is na vijf jaar weer weg?** (`world.earth.migration.both`, na blok 0). Bron CBS 2024, aankomst 2005-2010 van buiten EU/EFTA. Vier balken: studie 72, werk 70, gezin 28, asiel 27 procent. Achterkant na 13 jaar: 88, 83, 42, 48. Bijschrift: over wie toen kwam; wie nu komt, kan anders doen.
7. **Stad, town, platteland in vakjes** (`world.earth.population.define`, na practice c0). Raster van 8 bij 6 vakjes van 1 km². Links tien donkere vakjes aan elkaar, elk 6.000 mensen: samen 60.000, stad, met een gemeentegrens er dwars doorheen. Midden vier halfdonkere vakjes van 2.000: samen 8.000, town. Rechts losse stippen: platteland. Achterkant: 45, 36 en 19 procent van de mensen. De drie namen pas na practice c2.
8. **Evenveel mensen, meer voordeuren** (`world.earth.demography.places`, na recall r5). Voorkant: vier mensen in één huis naast vier huizen met elk één persoon. Achterkant, CBS: 2025 8,47 mln huishoudens, waarvan 3,42 mln van één persoon; 2040 9,21 en 3,95.
9. **Twee uitersten voor 2050** (`world.earth.demography.migration`, na recall r4). Bron CBS 2023. Drie kolommen even breed, twee rijen even hoog: saldo per jaar -20.000, 68.200, 150.000; AOW'ers per 100 mensen van 20 tot AOW-leeftijd 43, 36, 31; inwoners in miljoenen 16,6, 19,8, 22,8. Geen groen of rood, geen pijl "beter". Achterkant: na 2050 worden ook nieuwkomers ouder; welke kolom je kiest, is politiek.

Geen kaart bij "Twee kanten, even sterk": een tekening zou al snel een kant laten winnen.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm als bij map. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.population. Landscape 3:2. A large, dense city at blue hour seen from a low hill: rooftops and small warm windows stretching far, one river curving through the middle, fields just beginning at one side. The subject sits in the lower two thirds, the top third is calm, deep evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and soft amber. No people, no landmarks, no flags, no legible text, no signature, no frame."

> "Scene - world.earth.ageing. Landscape 3:2. A quiet Dutch kitchen table by a window in morning light: an old photo frame turned slightly away, a child's small wooden chair beside a worn armchair, two cups. The subject sits in the lower two thirds, the top third is a calm, pale wall so text can sit near it. Opaque gouache on warm paper, a muted palette of warm grey, soft green and dull orange. No people, no faces in the frame, no legible text, no signature, no frame."

> "Scene - world.earth.migration. Landscape 3:2. A quiet street of ordinary brick houses in early light. Near the centre two front doors stand open side by side: moving boxes, a rolled-up rug and a potted plant wait on the step of one, an empty hallway shows behind the other. A small moving van is parked between them with its back open. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, sand and warm grey. No people, no flags, no fences, no legible text on the van or the boxes, no signature, no frame."

> "Scene - world.earth.demography. Landscape 3:2. A builder's table outdoors at the edge of a Dutch town: a rolled-out plan with only faint lines, a wooden model of a few houses, a measuring tape; behind it real houses and one crane. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, warm grey and brick red. No people, no legible text or numbers, no signature, no frame."

De scène bij migratie was een perron met koffers; dat beeld hoort te snel bij vluchten. Een verhuizing past bij iedereen die komt of gaat.

Nakijken voor het uploaden: geen leesbare tekst, ook niet op het plan of op borden; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig.

## Controles

Scratchscript met map en people samen in een verzonnen index: `validateModule` (0 fouten), `checkOpeners`, `selectAllOrderFindings` en `lintModule` nl en en op de people-lessen (niets open), kaartlengtes, vraaglengte (hooguit 45 woorden), feedback hooguit 60, sleutellengte (binnen 15 procent) en de getallen van nl naast en: schoon. Enige verschil: "miljoenenstad" heeft geen Engels woord, dus daar staat een andere afleider. Sleutelpositie over de mc- en best-vragen 7/6/7/7.

Eerste koude lezing (nl, geschud, zonder sleutel): 40 vragen, 37 duidelijk, 3 een tweede keer lezen, 0 vaag; alle 40 goed beantwoord, 11 gaven zich weg, 3 hadden een tweede goed antwoord. De herstelde vragen zijn daarna geschud en zonder sleutel herlezen, maar door de nakijker zelf.

Laatste koude lezing (2026-12-26, lezer die ze niet kende, beide onderwerpen door elkaar): 40 vragen, 39 duidelijk, 1 een tweede keer lezen, 0 vaag; alle 40 goed beantwoord, 2 gaven zich weg. Hersteld: migration r1 (citaat niet te volgen), population r4 en migration r2 (gaven zich weg), migration r3 (316 min 209 is geen 108: het verschil heet nu afgerond), demography r4 (verhouding tegenover totaal) en population c0 (stappen grijpen in elkaar). Tien zinnen in de kaarten herschreven. De eigen herstelde vragen zijn geschud en zonder sleutel herlezen.

Daarna (2026-12-26): "Megastad"/"Megacity" en "Vergrijzing"/"Ageing" staan nu letterlijk in de lestekst van `population` en `ageing`; daarvoor waren die twee termen in beide talen niet aantikbaar.

## Modelkaarten: extra bronnen (geopend 2026-12-26)

- Demografische transitie (Thompson 1929, Notestein 1945): https://users.pop.umn.edu/~ruggl001/hist3797/demographic%20transition.pdf
- Push en pull: Lee 1966, https://api.crossref.org/works/10.2307/2060063
- Vertrek na 5 en 13 jaar: https://www.cbs.nl/nl-nl/nieuws/2024/44/meeste-gezinsmigranten-blijven-in-nederland-wonen
- Bevolking en prognose: CBS StatLine 37296ned, 03759ned en 86491NED (bijgewerkt 2026-12-18); huishoudens 86030NED. 2010 is 16,57 miljoen (niet 16,58).
- Saldo -20.000 / 68.200 / 150.000 (2050): Staatscommissie Demografische Ontwikkelingen 2050, figuur 3.11, https://www.leiden-delft-erasmus.nl/uploads/default/attachments/rapport-sdo-2050.pdf

## Eindreview, 26 december 2026 (de tekst in `src/` is leidend, dit concept is niet bijgewerkt)

- `migration`, titel "Twee kanten, even sterk" was zelf een oordeel. Nu: "Twee kanten, elk op hun sterkst".

Nagekeken bij de review van de kaarten (alles geopend 2026-12-26):

- Middelste kolom van "Twee uitersten voor 2050": de CBS-prognose van 2022 (19,8 miljoen, 36 AOW'ers per 100); de uitersten rekende het CBS in 2023 door voor de Staatscommissie (zelfde rapport, p. 102-103 en 126-127). De waaier is de prognose van december 2026 (19,6 miljoen, 86491NED). Beide kaarten noemen nu het jaar.
- 1990: 14,89 miljoen inwoners, CBS StatLine 37296ned.
- Grenzen voor stad (1.500 per km², samen 50.000) en town (300 per km², samen 5.000): handboek Degree of Urbanisation, https://ec.europa.eu/eurostat/web/products-manuals-and-guidelines/-/ks-02-20-499
- EFTA: IJsland, Liechtenstein, Noorwegen, Zwitserland, https://en.wikipedia.org/wiki/European_Free_Trade_Association
- 316.000 is het aantal aankomsten (bruto), 209.000 vertrok, saldo afgerond 108.000: CBS-dossier migratie.

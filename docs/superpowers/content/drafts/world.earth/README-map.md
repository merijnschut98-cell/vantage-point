# world.earth, onderwerp map: De kaart / The map (concept)

Bestanden: `map.nl.js`, `map.en.js`, `map.openers.js`. Nog niet aangesloten in `src/`.

Status: nagekeken en hersteld op 2026-12-26 door een andere lezer dan de schrijver, daarna koud gelezen en hersteld door een derde lezer.

## Lessen

| Les | Titel | Voegt toe | Delen (micro) | Vragen (pre + recall + practice) |
|---|---|---|---|---|
| world.earth.globe (Basis) | Waar alles ligt / Where everything lies | water en oceanen, werelddelen als afspraak, grote landen, Nederland en het Koninkrijk, breedtegraad; uitgewerkt voorbeeld | 5 | 1 + 6 + 3 |
| world.earth.projection (Werkkennis) | Waarom Groenland zo groot lijkt / Why Greenland looks so big | de kaart zelf is een keuze: projectie, Mercator, Equal Earth, tijdzones, rechte grenzen | 5 | 1 + 6 + 3 |
| world.earth.chokepoints (Gevorderd) | Smalle doorgangen / Narrow passages | gevolgen redeneren: doorgang, omweg, duur, voorraad, prijs; twee best-vragen | 4 | 1 + 6 + 3 |
| world.earth.lens (Expert) | Ligging als bril / Location as a lens | ligging als verklaring en de grenzen ervan (instituties, critici, wat één vergelijking wel en niet bewijst); twee best-vragen | 5 | 1 + 6 + 3 |

## Bij het aansluiten

- `index.js`, world.earth: `coming` eraf, `topics: [{ id: 'map', title: { en: 'The map', nl: 'De kaart' }, levels: [...4 ids] }]`, `lessons`, `questions: 6` per les, `parts` uit de bestanden. De validator eist minstens 2 onderwerpen per module: klimaat (of een ander) moet tegelijk live, of de module blijft `coming`.
- Openers in `openers.world.js`; `SHELL`, `tests/fixtures/micro-parts-pins.json`, `SIMPLER_MODULES`.
- Voorstel `checkBy: '2027-12-01'` (inwonertallen, aantal landen zonder kust).
- De practice-testbank voor alle vier de onderwerpen staat in `bank.{nl,en,blueprint}.js`; zie `README-bank.md`.

## Gedateerde cijfers

| Cijfer | Periode | checkBy |
|---|---|---|
| Inwoners India en China ruim 1,4 miljard, India bovenaan; VS circa 340 miljoen | 2025 | 2027-12 |
| 32 ontwikkelingslanden zonder kust | stand van de VN-pagina op 26-12-2026 | 2027-12 |
| Container uitvoeren: 3.204 dollar zonder kust, 1.268 in het doorvoerland (Wereldbank) | 2014, afgesloten | geen |
| Frankrijk 12 tijdzones, China officieel 1 | stand 26-12-2026 | 2028-12 |
| Panama 36 (normaal in het regenseizoen) en 22 doorvaarten per dag | december 2023, afgesloten | geen |
| Hormuz 20,7 en Malakka 22,5 miljoen vaten per dag; wereld 103,3 | 2024, afgesloten | geen |
| Pijpleidingen om Hormuz heen: 4,7 miljoen vaten per dag, dus "hooguit een kwart" | EIA, 3-3-2026 | 2027-12 (er komt een leiding bij) |
| Container Shanghai naar Rotterdam (40 voet, Drewry): 1.442 en 4.855 dollar | 14-12-2023 en 12-12-2024, afgesloten | geen |
| VN-stemming kaarten: 164 voor, 1 tegen, 6 onthoudingen | 4-9-2026, afgesloten | geen |
| Inkomen (bbp) per persoon: Botswana 7.650, Zuid-Afrika 6.567, Mozambique 658, wereld 13.747 dollar | 2024, afgesloten | geen |

## Besluiten over neutraliteit en houdbaarheid

- **Hormuz in maart 2026 en de olieprijs: eruit.** Een lopend conflict hoort in "Wereld nu". In de plaats kwamen drie afgesloten gevallen van dezelfde route: Suez dicht van 1967 tot 1975, bijna een week dicht in maart 2021, en de omweg om Afrika in 2024 met de prijs van een container. De aanvallen in de Rode Zee staan er zonder partij, want de les gaat over de omweg.
- **VN-stemming over de wereldkaart: blijft.** Eén afgesloten besluit met datum, geen lopend conflict. De reden van het voorstel en die van de Verenigde Staten staan er allebei in, elk in één zin met wie het zegt.
- **Bufferzone:** Uruguay en Wakhan, allebei afgesloten. De twee kanten (afstand houdt vrede, een land beslist zelf) staan er elk met hun sterkste reden. De vraag erbij laat samenvatten en kiest geen partij. Geen land van nu.
- **Critici met naam:** Acemoglu, Johnson en Robinson; Sachs; Ó Tuathail.
- **Berlijn 1884-1885:** alleen wat het onderzoek van Paine, Qiu en Ricart-Huguet (2025) draagt.

## Bronnen (geopend 2026-12-26)

| Onderwerp | URL |
|---|---|
| Oceanen, 71 procent, Stille Oceaan | https://oceanservice.noaa.gov/facts/howmanyoceans.html , https://oceanservice.noaa.gov/facts/biggestocean.html |
| Oppervlakte (2024) en inwoners (2025) | https://api.worldbank.org/v2/country/all/indicator/AG.SRF.TOTL.K2 , .../SP.POP.TOTL (per land) |
| Olympische ringen: Afrika, Azië, Australië, de Amerika’s en Europa | https://www.today.com/news/olympic-rings-meaning-t224424 (de IOC-pagina gaf een storing, 503) |
| Rijn en Maas naar de Noordzee, via Duitsland en België | https://www.rijkswaterstaat.nl/water/waterbeheer/beheer-en-ontwikkeling-rijkswateren/rivieren |
| Chili: tussen Argentinië en Peru, Stille Oceaan, Andes | https://theodora.com/wfbcurrent/chile/chile_geography.html (kopie van het CIA World Factbook, dat zelf is gestopt) |
| Koninkrijk | https://www.rijksoverheid.nl/vraag-en-antwoord/caribische-deel-van-het-koninkrijk/waaruit-bestaat-het-koninkrijk-der-nederlanden |
| Grens Sint Maarten / Saint-Martin | https://nos.nl/l/2476688 |
| Breedtegraden Amsterdam 52, Calgary 51, New York 40, Madrid 40; UTC+1/+2 | https://www.timeanddate.com/worldclock/ (per stad) |
| VN-resolutie, Mercator 1569, Equal Earth 2018, Afrika circa 14x Groenland | https://news.un.org/en/story/2026/09/1168284 |
| Tijdzones | https://www.timeanddate.com/time/country-with-the-most-time-zones.html , https://www.timeanddate.com/time/china/one-time-zone.html |
| Grenzen in Afrika: 37 procent vooral recht, 63 procent water, 62 procent langs een oud rijk of andere bestaande grens, helft pas vanaf 1891, Berlijn | https://www.cambridge.org/core/product/132D6CBDE92946D14CCC64E59A94D3D2/core-reader (Paine, Qiu en Ricart-Huguet, APSR 2025) , https://www.aehnetwork.org/blog/african-borders-neither-random-nor-decided-at-the-berlin-conference/ |
| 49e breedtegraad: 1818, 1846, rechte stukken van paal naar paal sinds 1925 | https://www.internationalboundarycommission.org/en/about/history.php |
| Palen tot een kwart mijl (400 meter) ernaast | https://clui.org/projects/united-divide/49th-parallel |
| Doorgangen, oliestromen, Turkse zeestraten onder een halve zeemijl, Suez-omweg circa 15 dagen, Rode Zee 2024 | https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/ |
| Ruim 80 procent goederen over zee | https://news.un.org/en/story/2025/09/1165939 (UNCTAD, 2025) |
| Suezkanaal 1869, 120 mijl (193 km), geen sluizen (de twee zeeën staan even hoog; ook voor vraag r2) | https://www.history.com/articles/suez-canal (de site van de kanaalautoriteit weigert, 403) |
| Suez dicht 1967-1975 | https://archive.aramcoworld.com/issue/197505/suez-the.reopening.htm (1975) , https://www.nber.org/papers/w15557 (Feyrer) |
| Suez geblokkeerd in maart 2021 (UNCTAD: zeven dagen; 23 tot 29 maart, dus "bijna een week") | https://resilientmaritimelogistics.unctad.org/es/node/298 |
| Container Shanghai naar Rotterdam | https://cyprusshippingnews.com/2023/12/19/world-container-index-up-by-4-according-to-drewry/ , https://www.hellenicshippingnews.com/drewry-world-container-index-stable-last-week-4/ |
| Omweg om Afrika in 2024 als oorzaak van hogere tarieven | https://www.freightwaves.com/news/red-sea-driven-surge-in-container-shipping-rates-loses-momentum , https://gcaptain.com/container-rates-sink-to-lowest-since-start-of-red-sea-diversions/ |
| Panamakanaal 1914, droogte 2023, zoet water | https://pancanal.com/en/end-of-the-construction/ , https://pancanal.com/en/panama-canal-to-increase-daily-transits-to-24-starting-in-january/ , https://pancanal.com/en/how-the-panama-canal-is-addressing-the-issue-of-water-head-on/ |
| Montreux 1936, Bosporus door Istanbul | https://mfa.gov.tr/implementation-of-the-montreux-convention.en.mfa , https://mfa.gov.tr/the-turkish-straits.en.mfa |
| Zeerecht: toegang tot zee (art. 125) | https://www.un.org/Depts/los/convention_agreements/texts/unclos/part10.htm |
| Landen zonder kust, kosten van een container in 2014 | https://www.un.org/ohrlls/content/about-landlocked-developing-countries |
| Oezbekistan dubbel ingesloten | https://www.worldbank.org/ext/en/country/uzbekistan |
| Mahan 1890 | https://history.state.gov/milestones/1866-1898/mahan |
| Wakhan 1895 | https://specialcollections.exeter.ac.uk/2025/11/21/the-pamir-commission-eul-ms-152/ (de commissie) , https://www.aljazeera.com/economy/2008/1/7/fallout-of-the-great-game (het doel) |
| Uruguay 1825 en 1828 | https://countrystudies.us/uruguay/4.htm (Library of Congress) |
| Gelijkheid van de leden (art. 2) | https://www.un.org/en/about-us/un-charter/full-text |
| Botswana: groei, diamanten, regels volgens Acemoglu en collega’s | https://www.cfr.org/backgrounder/botswana-african-success-story-shows-strains (2007) |
| Nogales, instituties (2024) | https://www.nobelprize.org/prizes/economic-sciences/2024/popular-information/ |
| Gallup, Sachs, Mellinger | https://www.nber.org/papers/w6849 |
| O Tuathail, Critical Geopolitics (1996); Megoran | https://www.routledge.com/Critical-Geopolitics/Tuathail/p/book/9780415157018 , https://www.staff.ncl.ac.uk/nick.megoran/pdf/Critical%20Geopolitics%20@25.pdf |
| Bbp per persoon 2024: Zwitserland, Botswana, Zuid-Afrika, Mozambique, wereld | https://api.worldbank.org/v2/country/CHE;BWA;ZAF;MOZ;WLD/indicator/NY.GDP.PCAP.CD?date=2024 |
| Mozambique heeft een containerhaven | https://api.worldbank.org/v2/country/MOZ/indicator/IS.SHP.GOOD.TU |
| Zwitserland tussen rijke markten | de VN-pagina over landen zonder kust hierboven |

Eigen redenering (geen bron): 15 graden per uur (360/24), het sinaasappelbeeld, de keten omweg -> minder reizen -> hoger tarief -> doorberekening, wat Mercator opblaast per breedte (Indonesie, Spanje, Noorwegen, Groenland), het rekenvoorbeeld met 10.000 T-shirts ((4.855 - 1.442) / 10.000 = 0,34 dollar), de vier producten in vraag r1 en de vier sluitingen in r5 van Gevorderd (verzonnen), het koleneiland en zijn gouverneur (verzonnen), de vragen om de bril mee te toetsen.

## Termen per niveau

Basis: werelddeel, evenaar, breedtegraad. Werkkennis: projectie, tijdzone, UTC. Gevorderd: chokepoint, vrachttarief, zeestraat. Expert: bufferzone, doorvoerland, geopolitiek.

## Gewenste modelkaarten (niet getekend)

Alle zes in eigen tekening. Kaart 3 en 5 gaan met een gedeelde vorm, de andere vragen een eigen tekening. Namen op de kaart zijn de woorden van de les.

1. **Groenland en Afrika op twee kaarten** (`world.earth.projection.mercator`, na blok 0; op zijn vroegst na `choose` als Equal Earth op de voorkant staat). Twee vakken naast elkaar, zelfde twee silhouetten. Links "Mercator, 1569": Groenland en Afrika ongeveer even hoog. Rechts "Equal Earth, 2018": oppervlakte 1 op 14, dus Afrika is 3,7 keer zo breed en zo hoog. Oppervlakte (vergroting op Mercator is 1 gedeeld door cosinus van de breedte, in het kwadraat): evenaar 1 keer, 40 graden (Madrid) 1,7, 52 graden (Amsterdam) 2,6, 60 graden 4, 72 graden (midden van Groenland) ruim 10. Teken die vijf als een ladder langs de linkerkaart. Achterkant: wat Mercator goed houdt (de koers), wat hij opblaast (het noorden), wat Equal Earth goed houdt (de oppervlakte), wanneer je welke kiest. Voorbeeld: een dia met verkoop per land.
2. **Vijf smalle doorgangen** (`world.earth.chokepoints.gulf`, na blok 1). Eén wereldstrook van west naar oost, sterk vereenvoudigd, met vijf knopen en de omweg gestippeld.

   | Doorgang | Verbindt | Omweg | Olie, 1e helft 2025, miljoen vaten per dag |
   |---|---|---|---|
   | Panamakanaal | Atlantische en Stille Oceaan | om Zuid-Amerika heen | 2,3 (boekjaar) |
   | Bosporus en Dardanellen | Zwarte Zee en Middellandse Zee | geen, over zee | 3,7 |
   | Suezkanaal | Middellandse Zee en Rode Zee | om Afrika heen, circa 15 dagen | 4,9 (met pijpleiding) |
   | Straat van Hormuz | Perzische Golf en open zee | geen, over zee | 20,9 |
   | Straat van Malakka | Indische en Stille Oceaan | andere straten in Indonesië | 23,2 |

   Dikte van de lijn naar de laatste kolom; een doorgang zonder omweg krijgt een dichte rand. Voorkant: de vijf namen en twee tekens in de legenda. Achterkant: drukte is iets anders dan kwetsbaar.
3. **Van dichte doorgang naar prijs** (`world.earth.chokepoints.price`, na blok 0). Vorm `fork`: "Is er een omweg?" Ja: langere reis, minder reizen per schip, hoger vrachttarief, iets hogere prijs. Nee: niets komt aan, voorraad loopt leeg, kopers bieden tegen elkaar op, scherpe piek. Eronder twee knoppen: hoe lang dicht, hoeveel voorraad. Voorbeeld op de achterkant: Suez 2024, van 1.442 naar 4.855 dollar per container, 34 cent per T-shirt.
4. **Eén klok in een breed land** (`world.earth.projection.time`, na blok 0). Strook van China met drie plekken en steeds een wijzerplaat op 12.00 uur; daarboven de zon. Hoogste stand van de zon, gemiddeld over het jaar, op de klok (12.00 uur plus 4 minuten per graad ten westen van 120 graden oost): Kashgar (76 graden oost) 14.56, Peking (116 graden) 12.14, het verste oosten (135 graden) 11.00. Loopt in Kashgar op tot 15.10 (timeanddate). Achterkant: 15 graden is een uur; een land kiest; Frankrijk twaalf, China officieel één.
5. **Vier vragen bij één kaart** (`world.earth.lens.use`, na blok 0; bij `limits` gaf de kaart de koppelvraag c0 weg). Vorm `quad` of `blocks`: Zee en macht (Mahan, 1890: wie beheerst de routes?), Regels en rechten (Acemoglu, Johnson en Robinson: is bezit er veilig?), Ligging en klimaat (Gallup, Sachs en Mellinger, 1998: hoe duur is de route?), Het verhaal (Ó Tuathail, 1996: wie tekende de kaart?). Voorbeeld: niet het arme land uit vraag c0, wel een stad die leegloopt.
6. **De breedtegraad als ladder** (`world.earth.globe.latitude`, na blok 0). Halve bol met lijnen op 0, 40, 51, 52 en 90 graden: evenaar, New York en Madrid, Calgary, Amsterdam, noordpool. Links Amerika, rechts Europa, zodat je de paren op één lijn ziet. Let op: Calgary en Amsterdam op de voorkant geeft het antwoord op vraag r4; zet Calgary daarom op de achterkant.

Geen kaart bij de bufferzone: een tekening zou een van de twee kanten laten winnen. De Wakhan-strook kan wel een gewone figuur worden.

## Schilderingen op verzoek (ontbreken blokkeert niets)

Vorm van `briefs/world-paintings.md`. Eerst de vaste regel in de chat: "From now on until I say otherwise: no Ken. A scene, not a portrait. Same style rules as before; no legible text or numbers anywhere." Formaat 3:2 liggend, opgeslagen als 960x640, onder 120 kB, `brand/scenes/<id>.webp`.

> "Scene - world.earth.globe. Landscape 3:2. The rounded edge of the Earth seen from very high up at first light: deep, calm ocean fills most of the picture, with one low coastline and a few islands near the centre under thin cloud. The coast stays in the middle so it survives when the sides are cut off. The subject sits in the lower two thirds, the top third is quiet, dim sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, grey-green and warm grey. No borders, no people, no legible text, no signature, no frame."

> "Scene - world.earth.projection. Landscape 3:2. A plain wooden desk by a window in soft afternoon light. In the centre an orange, half peeled, its skin pressed flat beside it and torn into ragged petals. Behind it a small globe and the corner of a rolled-up sea chart with only faint lines. The subject sits in the lower two thirds, the top third is a calm, pale wall so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, warm grey and dull orange. No people, no legible text, no place names, no signature, no frame."

> "Scene - world.earth.chokepoints. Landscape 3:2. A narrow sea passage between two dry, rocky shores, seen from a high cliff at dusk. One large container ship is in the narrowest part near the centre; three or four more ships wait in a loose line behind it, small lights on. Beyond the passage the water opens wide. The subject sits in the lower two thirds, the top third is calm evening sky so text can sit near it. Opaque gouache on warm paper, a muted palette of slate, sand and warm grey. No warships, no flags, no people, no legible text on ships or containers, no signature, no frame."

> "Scene - world.earth.lens. Landscape 3:2. A wide, green upland valley with high mountains on both sides, no sea in sight. A single railway line with a short freight train runs from a small town near the centre towards a far pass in the mountains, where the light is brighter. The subject sits in the lower two thirds, the top third is calm, pale sky so text can sit near it. Opaque gouache on warm paper, a muted palette of grey-green, slate and warm grey. No people, no flags, no border posts, no legible text, no signature, no frame."

Nakijken voor het uploaden: geen leesbare tekst, ook niet op containers, kaart of globe; het onderwerp staat nog in beeld als links en rechts een kwart wegvalt; bovenste derde rustig, licht en donker.

## Controles

Scratchscript met een verzonnen index voor dit ene onderwerp: `validateModule` (alleen "needs 2-8 topics"), `checkOpeners`, `selectAllOrderFindings`, `lintModule` nl en en (niets open), kaartlengtes, vraaglengte (hooguit 45 woorden), sleutellengte (binnen 15 procent) en de getallen van nl naast en: schoon. Sleutelpositie 5/7/8/7. Eerste koude lezing (nl, geschud, zonder sleutel): 40 vragen, 37 duidelijk, 3 een tweede keer lezen, 0 vaag; 13 gaven zich weg. Herschreven: 19 vragen helemaal (projection 4, chokepoints 6, lens 9), 4 deels; bij 2 andere alleen de hint. De herstelde vragen zijn daarna geschud en zonder sleutel herlezen, maar door de nakijker zelf.

Laatste koude lezing (2026-12-26, lezer die ze niet kende, beide onderwerpen door elkaar): 40 vragen, 37 duidelijk, 3 een tweede keer lezen, 0 vaag; alle 40 goed beantwoord. Hersteld: projection r5, lens r3 en c2 (niet in één keer duidelijk), chokepoints r2 (nu Panama naast Suez: waar hangt een doorgang van af?) en lens r5 (nu een plan toetsen), die te makkelijk waren voor hun niveau. Negen zinnen in de kaarten herschreven. De eigen herstelde vragen zijn geschud en zonder sleutel herlezen.

Daarna (2026-12-26): in `globe` staat "werelddeel" nu ook in het enkelvoud, zodat de term aantikbaar is.

## Nagekeken bij de review van de kaarten

- Olie per zeestraat, heel 2024 (Panama 2,0 per boekjaar, Turkse zeestraten 3,6, Suez met SUMED 4,8, Hormuz 20,7, Malakka 22,5): https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints/ , tabel 1, geopend 2026-12-26. De kaart gebruikte eerst begin 2025; de les gebruikt 2024.

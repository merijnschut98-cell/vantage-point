// eng.safety (Nederlands): veilig werken op de vloer en in het station, in vier onderwerpen van vier niveaus: risico’s en maatregelen (RI&E, LMRA, barrières, wijzigingsbeheer), scheiden en elektrisch werk (vergrendelen, rollen volgens NEN 3140, werkvergunningen, vlambogen), machineveiligheid (afschermingen, ISO 12100, veiligheidsfuncties, de Machineverordening) en veiligheidscultuur (incidenten, onderzoek, indicatoren, Safety-II).
export default {
  lessons: [
    {
      id: 'eng.safety.risk',
      gist: 'Pak risico’s aan bij de bron: weghalen, vervangen en technische maatregelen gaan vóór procedures en PBM, en een risicoscore rangschikt maar bewijst geen veiligheid.',
      title: 'Gevaar, risico en de arbeidshygiënische strategie',
      pre: [
        {
          q: 'Wat is het verschil tussen een gevaar en een risico?',
          hint: 'Denk aan een hete oven waar niemand bij kan. Wat is er dan wel, en wat is er bijna niet?',
          options: ['Niets: beide woorden betekenen wat je pijn kan doen', 'Een risico is een gevaar dat al eens een ongeval gaf', 'Een gevaar is een overtreden regel; een risico de boete erop', 'Gevaar kan schade doen; risico is kans en ernst'],
          answer: 'Gevaar kan schade doen; risico is kans en ernst',
          why: 'Hetzelfde gevaar, zoals 400 volt, is weinig risico achter een gesloten kap en veel risico tijdens onderhoud, met de kap eraf.',
        },
        {
          q: 'Operators krijgen hoofdpijn van een oplosmiddel (een vloeistof die vet oplost en dampen afgeeft) waarmee ze een machine schoonmaken. Welke maatregel is het sterkst?',
          options: ['Overstappen op een reiniger zonder schadelijke dampen', 'Adembescherming (een masker) voor de operators die schoonmaken', 'Een bord bij de tank dat waarschuwt voor de dampen', 'Kortere schoonmaakdiensten, zodat de blootstelling kort blijft'],
          answer: 'Overstappen op een reiniger zonder schadelijke dampen',
          why: 'Vervangen door iets minder schadelijks haalt het gevaar weg bij de bron. Borden, roosters en maskers werken alleen zolang mensen ze goed gebruiken.',
        },
      ],
      parts: [
        {
          id: 'hazard',
          title: 'Gevaar, risico en RI&E',
          teach: [
            'Een gevaar (hazard) is alles wat schade kan doen: een draaiende as, 400 volt, een heftruck, een oplosmiddel (een vloeistof die vet oplost en dampen afgeeft), een ladder. Risico combineert hoe waarschijnlijk schade is met hoe erg die zou zijn.\n\nHetzelfde gevaar kan weinig of veel risico geven. 400 volt achter een gesloten kap die niemand opent: weinig. Dezelfde 400 volt tijdens onderhoud, met de kap eraf: veel.',
            'Elke werkgever met personeel moet een risico-inventarisatie en -evaluatie hebben, de RI&E (Arbowet, artikel 5). Daarin staan de risico’s beoordeeld, met een plan van aanpak: welke maatregel, wie, wanneer.\n\nDe meeste werkgevers moeten hem laten toetsen door een gecertificeerde deskundige (artikel 14). Bedrijven met maximaal 25 werknemers die een erkende branche-RI&E gebruiken, een kant-en-klare versie voor hun sector, hoeven dat niet. Vraag er als consultant naar: je ziet erin wat de locatie zelf als grootste risico’s ziet.',
          ],
          why: [
            'Schade ontstaat pas als een gevaar en een mens elkaar echt raken. Daarom hangt het risico af van hoe dichtbij en hoe vaak dat gebeurt, niet alleen van hoe groot het gevaar is.',
            'Een risico dat niemand heeft opgeschreven, krijgt geen eigenaar en geen datum. Een plan van aanpak met wie, wat en wanneer maakt van een lijst zorgen een lijst afspraken.',
          ],
          simpler: [
            'Denk aan een diepe sloot langs een weiland. De sloot is het gevaar. Staat er een stevig hek omheen en komt niemand in de buurt, dan is het risico klein. Haal het hek weg en laat kinderen spelen, dan wordt datzelfde gevaar een groot risico.',
            'Denk aan een lijst voor de verbouwing van een huis. Op de lijst staat wat er mis kan gaan, zoals een lekkend dak, en bij elk punt wie het regelt en voor wanneer. Zonder die namen en data blijft de lijst papier waar niemand iets mee doet.',
          ],
          ask: ['r2'],
        },
        {
          id: 'strategy',
          title: 'De arbeidshygiënische strategie',
          teach: [
            'De arbeidshygiënische strategie (hierarchy of controls) zet maatregelen op volgorde, sterkste eerst. Weghalen: het gevaar verdwijnt. Vervangen: iets minder gevaarlijks gebruiken. Een technische maatregel: iets fysieks, zoals een afscherming (guard), een beveiliging die de machine stopt als je de afscherming opent (interlock), of afzuiging. Organisatorisch: procedures, training, borden. Als laatste PBM: persoonlijke beschermingsmiddelen zoals handschoenen, brillen en maskers.\n\nArtikel 3 van de Arbowet legt dezelfde volgorde vast: eerst de bron, dan collectief, dan individueel.',
          ],
          why: ['Een maatregel bij de bron werkt ook als mensen moe of gehaast zijn. Hoe meer een maatregel op gedrag leunt, hoe vaker de maatregel faalt, en daarom staan procedures en PBM onderaan.'],
          simpler: ['Denk aan een lekkende kraan in de badkamer. Het sterkst is de watertoevoer dichtdraaien of de kraan vervangen. Een lekbak eronder helpt ook. Een briefje op de vloer of laarzen aantrekken verzacht het hooguit. Hoe verder van het lek, hoe zwakker de oplossing.'],
          model: { id: 'eng.safety.risk.strategy', after: 0 },
          ask: ['r0', 'c0'],
        },
        {
          id: 'ranking',
          title: 'Risico’s rangschikken',
          teach: [
            'Veel Nederlandse bedrijven scoren risico’s met de methode van Fine en Kinney: risicoscore = waarschijnlijkheid × blootstelling (hoe vaak mensen bij het gevaar zijn) × effect (hoe erg de schade zou zijn), elk uit een vaste tabel. In veel tabellen valt alles boven ongeveer 400 in de hoogste klasse: “overweeg het werk te stoppen”; veel bedrijven gebruiken eigen klassen.\n\nDeskundigen discussiëren over die scores. Ze lijken exact, maar twee mensen scoren dezelfde taak vaak ver uit elkaar. Gebruik ze om te rangschikken, nooit als bewijs dat iets veilig is.',
          ],
          why: ['Een score telt waarschijnlijkheid, blootstelling en effect samen tot één getal, zodat risico’s naast elkaar gelegd kunnen worden. De tabelwaarden zijn door mensen gekozen, dus de uitkomst is een mening in cijfers.'],
          simpler: ['Denk aan de spoedeisende hulp. Daar kijkt een verpleegkundige snel hoe ernstig en hoe dringend elke patiënt is en zet iedereen op volgorde. Die volgorde zegt wie vooraan staat, niet wie gezond is. Een risicoscore doet hetzelfde met risico’s.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'floor',
          title: 'Wat je op de vloer ziet',
          teach: [
            'Wat je op de vloer ziet: afschermingen die met tiewraps openstaan, beveiligingen die met een draadje of een reservesleutel zijn overbrugd om tijd te winnen, en een bord of een training waar een afscherming hoort. Bedrijven leunen op de onderkant van de strategie, omdat die goedkoop en snel is.\n\nEen scherpe vraag: “Welke maatregelen voor de vijf grootste risico’s uit de RI&E staan bovenaan de strategie, en welke leunen alleen op voorzichtige mensen?”',
          ],
          why: ['Onderaan de strategie is het goedkoop en snel, maar het werkt alleen zolang mensen er elke keer aan denken. Een afscherming die openstaat, beschermt niemand.'],
          simpler: ['Denk aan een losse tree in een trap. Een briefje met let op erbij is snel gedaan, maar de tree blijft los en iedereen moet er elke dag zelf aan denken. De tree vastzetten haalt het gevaar echt weg.'],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'Een mengtank schoonmaken',
          example: {
            kind: 'worked',
            text: 'Een onderdelenfabrikant. Operators maken elke dag met de hand een mengtank schoon met een oplosmiddel, van buiten de tank, en klagen over hoofdpijn.\n\nHet team loopt de strategie af. Weghalen: hoeft de tank minder vaak schoon? Deels: een schraper op de menger halveert de aanslag, de laag die op de tankwand achterblijft.\n\nVervangen: een reiniger op waterbasis werkt voor het meeste vuil. Technisch: afzuiging met een afzuigkap bij de tankopening. Organisatorisch: een korte instructie voor de klussen waar nog oplosmiddel nodig is.\n\nPBM: adembescherming alleen bij die laatste klussen. Resultaat: het gevaar is grotendeels weg bij de bron, en het masker is de laatste verdedigingslinie, niet de eerste.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Begin niet met handschoenen en een bordje. Kunnen we het weghalen, of er een kap op zetten?”',
      recall: [
        {
          q: 'De arbeidshygiënische strategie zegt in welke volgorde je maatregelen tegen een gevaar kiest. Hoe loopt die volgorde van sterk naar zwak?',
          hint: 'Sterk betekent: werkt ook als iemand niet oplet. Zet de maatregelen in die volgorde.',
          options: [
            'PBM, organisatorische maatregelen, technische maatregelen, vervangen, weghalen',
            'Weghalen, vervangen, technische maatregelen, organisatorische maatregelen, PBM',
            'Technische maatregelen, weghalen, vervangen, organisatorische maatregelen, PBM',
            'Vervangen, weghalen, technische maatregelen, organisatorische maatregelen, PBM',
          ],
          answer: 'Weghalen, vervangen, technische maatregelen, organisatorische maatregelen, PBM',
          why: 'Maatregelen bij de bron werken zonder dat iemand het goede hoeft te doen. PBM hangen af van iedereen, elke keer.',
        },
        {
          q: 'Welke van deze is een technische maatregel?',
          hint: 'Zoek de maatregel die blijft werken als niemand een regel leest of iets opzet.',
          options: ['Een training veilig werken aan de machine', 'Een waarschuwingsbord op de kap van de machine', 'Een afscherming met beveiliging die de machine stopt', 'Een veiligheidsbril voor iedereen die bij de machine staat'],
          answer: 'Een afscherming met beveiliging die de machine stopt',
          why: 'Die werkt op de machine zelf, wat de operator ook doet. Training en borden zijn organisatorisch; een bril is een PBM.',
        },
        {
          lintOk: 'An inspection or inspectorate report is what a colleague may take the RI&E to be: all options are safety documents or checks.', q: 'Wat is de RI&E?',
          hint: 'Denk aan de werkgever: wat moet die van het werk weten, en wat doet hij met wat hij vindt?',
          options: ['Het VCA-certificaat dat aannemers nodig hebben bij klanten', 'De verplichte risicobeoordeling, met een plan van aanpak', 'De jaarlijkse keuring van machines door een erkende instantie', 'Het rapport dat de inspectie na een ongeval schrijft'],
          answer: 'De verplichte risicobeoordeling, met een plan van aanpak',
          why: 'Volgens artikel 5 van de Arbowet moet elke werkgever met personeel er een hebben, met een plan van wie wat wanneer doet.',
        },
        {
          q: 'Een transportband is even gevaarlijk als eerst, maar na een nieuwe indeling komen mensen er één keer per dienst langs in plaats van uren ernaast te werken. De kans op een ongeval tijdens één bezoek en het letsel dat daarbij hoort, blijven gelijk. Welk onderdeel van de score van Fine en Kinney heeft de wijziging verlaagd?',
          options: [
            'De waarschijnlijkheid, want die factor telt hoe vaak mensen bij de band zijn',
            'De blootstelling, want mensen brengen nu veel minder tijd bij de band door',
            'Het effect, want wie er één keer langskomt raakt minder erg gewond',
            'Geen van de drie, want de band zelf is niet aangepast of vervangen',
          ],
          answer: 'De blootstelling, want mensen brengen nu veel minder tijd bij de band door',
          hint: 'Kijk naar wat in het verhaal gelijk blijft en naar wat er verandert.',
          why: 'Blootstelling is hoe vaak mensen bij het gevaar zijn. Het verhaal houdt de kans per bezoek en het letsel gelijk, dus alleen het aantal bezoeken is veranderd. Het gevaar is er nog: de score daalt, het risico verdwijnt niet, en de score rangschikt nog steeds alleen.',
        },
        {
          q: 'In een houtbewerkingsbedrijf hangt veel zaagstof in de zaagruimte. De directeur wil snel iets doen en overweegt stofmaskers voor iedereen. Welke verbetering is sterker dan die maskers?',
          options: ['Een bord bij de ingang dat stof schadelijk is', 'Een training stofbewust werken voor de zagers', 'Een afzuiging bij de zaag die het stof direct wegzuigt', 'Maskers van een beter merk met een dubbel filter'],
          answer: 'Een afzuiging bij de zaag die het stof direct wegzuigt',
          why: 'Afzuiging pakt het stof bij de bron aan, dus het werkt ook als iemand het masker vergeet. Bord, training en masker leunen op mensen.',
        },
      ],
      practice: [
        {
          q: 'Je kiest maatregelen tegen gevaren op het werk. Welke plek in de arbeidshygiënische strategie, de rangorde van maatregelen, hoort bij elke maatregel?',
          kind: 'match',
          pairs: [
            ['De ladder schrappen: de klus gaat vanaf de grond', 'Weghalen'],
            ['Een minder giftige verf gebruiken', 'Vervangen'],
            ['Een geluiddempende kap over de machine', 'Technische maatregel'],
            ['Gehoorbescherming voor wie dichtbij werkt', 'PBM'],
          ],
          why: 'Het gevaar zelf verdwijnen of verzwakken staat bovenaan. Een kap werkt op de bron van het geluid, gehoorbescherming alleen op de drager.',
        },
        {
          q: 'Veel bedrijven rangschikken risico’s met de score van Fine en Kinney: kans × blootstelling × effect. Welke uitspraken daarover kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een lage score bewijst dat de taak veilig is', 'Hij zet risico’s op volgorde, zodat je de zwaarste kunt aanpakken', 'De klassen zijn overal hetzelfde', 'Twee mensen kunnen dezelfde taak ver uit elkaar scoren', 'Hij vervangt de verplichte risicobeoordeling (RI&E)'],
          answers: ['Hij zet risico’s op volgorde, zodat je de zwaarste kunt aanpakken', 'Twee mensen kunnen dezelfde taak ver uit elkaar scoren'],
          why: 'De score is een hulpmiddel om te rangschikken. Hij bewijst geen veiligheid, de klassen verschillen per bedrijf en hij hoort bij de RI&E, niet ervoor in de plaats.',
        },
      ],
      situation: {
        scene: 'Je zit op een productiviteitsproject bij een onderdelenfabrikant. Een chef stelt voor om bij het omstellen, het ombouwen van de pers naar een ander product, de afscherming van een pers af te halen: “Dat kost elke keer vijf minuten, en onze operators zijn voorzichtig.”',
        ask: 'Hoe reageer je?',
        model: 'Ik zou nee zeggen tegen het weghalen van de afscherming: dat is een technische maatregel, en “voorzichtig zijn” is de zwakste soort maatregel. Die vijf minuten zijn wel echt, dus laten we kijken waarom de afscherming traag is. Misschien helpt een snelsluiting met beveiliging, of meer van de omstelling voorbereiden terwijl de pers nog draait. Ik zou de veiligheidskundige en onderhoud vragen er met ons naar te kijken.',
        rubric: ['Weigert de afscherming in te ruilen voor tijd', 'Legt uit waarom voorzichtigheid zwakker is dan een afscherming', 'Zoekt de tijdwinst ergens anders, met de juiste deskundigen'],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden de arbeidshygiënische strategie uit, met één voorbeeld uit een fabriek.',
      terms: [
        {
          term: 'Gevaar',
          def: 'Alles wat schade kan doen, zoals bewegende delen, elektriciteit, een voertuig of een chemische stof.',
        },
        {
          term: 'Risico',
          def: 'Hoe waarschijnlijk schade is, gecombineerd met hoe erg die zou zijn.',
        },
        {
          term: 'RI&E',
          def: 'Risico-inventarisatie en -evaluatie: de risicobeoordeling die elke werkgever moet hebben, met een plan van aanpak (Arbowet artikel 5).',
        },
        {
          term: 'Arbeidshygiënische strategie',
          def: 'Weghalen, vervangen, technisch, organisatorisch, PBM: de sterkste maatregel eerst.',
        },
        {
          term: 'Technische maatregel',
          def: 'Iets fysieks aan de machine of werkplek, zoals een afscherming, een beveiliging of afzuiging, dat werkt wat mensen ook doen.',
        },
        {
          term: 'PBM',
          def: 'Persoonlijke beschermingsmiddelen, zoals handschoenen, brillen, gehoorbescherming en maskers: de laatste verdedigingslinie.',
        },
      ],
    },
    {
      id: 'eng.safety.lmra',
      gist: 'Check vlak voor de start op de werkplek wat er sinds de planning veranderd is; bij een nee of onduidelijk antwoord begin je niet.',
      title: 'De LMRA en werk stilleggen',
      pre: [
        {
          lintOk: 'A team leader’s safety round is the neighbouring routine: also a short safety check, at the wrong moment and by the wrong person.', q: 'Wat is een LMRA?',
          hint: 'De L en de M staan voor laatste minuut. Waar ben je dan, en wie is daar?',
          options: ['Een korte check door de ploeg vlak voor de start', 'Een veiligheidsronde van de teamleider aan het einde van de dienst', 'Een formulier dat de veiligheidskundige wekelijks invult', 'De risicobeoordeling voor een nieuw gebouw'],
          answer: 'Een korte check door de ploeg vlak voor de start',
          why: 'LMRA staat voor laatste minuut risicoanalyse: de laatste check die vangt wat er veranderd is sinds de klus werd gepland.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een LMRA is',
          teach: [
            'De LMRA, de laatste minuut risicoanalyse, is een korte check op de werkplek, vlak voor de start, door de mensen die het werk gaan doen. Hij komt uit de VCA, de Nederlandse veiligheidschecklist en het certificaat voor elke aannemer (contractor): een bedrijf dat je inhuurt om op jouw terrein te werken.\n\nPlannen en vergunningen worden op kantoor gemaakt. De LMRA vangt wat er sindsdien veranderd is: een lekkende afsluiter, iemand die boven je werkt, een andere machine dan op de werkorder, het blad waarop staat welke klus waar moet gebeuren.',
          ],
          why: ['Een plan wordt op kantoor gemaakt, op basis van hoe de plek er eerder uitzag. Alleen de mensen die er vlak voor de start staan, zien wat er sindsdien is veranderd.'],
          simpler: ['Denk aan iemand die de auto van de oprit wil rijden. Voor het wegrijden loopt die persoon even om de auto heen: ligt er speelgoed, staat er een kind? Het kost nauwelijks tijd en het vangt wat het plan van vanochtend niet kon weten.'],
          ask: ['r0'],
        },
        {
          id: 'questions',
          title: 'De vaste vragen',
          teach: [
            'Vaste vragen: Weet ik wat ik moet doen en hoe? Wat kan hier en nu misgaan? Zijn de maatregelen uit de werkorder en de vergunning genomen?\n\nHeb ik het goede gereedschap en de goede PBM? Hebben anderen om mij heen er last van? Is een antwoord nee of onduidelijk, dan begin je niet.\n\nEen goede LMRA duurt meestal één tot drie minuten en gaat hardop. Veel bedrijven gebruiken een zakkaartje met de vragen als geheugensteun.',
          ],
          why: ['Vaste vragen dwingen je langs dezelfde punten, ook als je haast hebt. Een nee of onduidelijk antwoord betekent dat een maatregel ontbreekt of dat je iets niet weet, en daar begint een ongeval.'],
          simpler: ['Denk aan een piloot met een checklist voor de start. Elke regel wordt hardop langs gelopen, ook op een vlucht die al vaak is gevlogen. Staat een regel op rood, dan gaat het toestel niet de baan op.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'stop',
          title: 'Het recht om te stoppen',
          teach: [
            'Leg het werk stil als het onveilig is. Volgens artikel 29 van de Arbowet heeft een werknemer recht op werkonderbreking als er naar zijn redelijk oordeel ernstig gevaar is dat zo direct dreigt dat er geen tijd is om op de inspectie te wachten.\n\nWas zijn oordeel redelijk, dan houdt hij zijn loon. Hij moet zijn leidinggevende meteen inlichten, en de onderbreking wordt gemeld bij de Nederlandse Arbeidsinspectie. Veel bedrijven geven iedereen een stopregel, ook bezoekers en aannemers. Stoppen is niet falen; doorgaan terwijl je twijfelt wel.',
          ],
          why: ['Wie het werk doet, ziet het gevaar het snelst en kan direct ingrijpen. Het recht om te stoppen met behoud van loon haalt de angst weg om door te werken terwijl het niet veilig voelt.'],
          simpler: ['Denk aan een strandwacht. Ziet die gevaarlijke stroming, dan gaat de rode vlag omhoog, zonder dat iemand toestemming hoeft te geven. Ook als het loos alarm blijkt, krijgt de wacht daar geen straf voor.'],
          ask: ['r2'],
        },
        {
          id: 'ritual',
          title: 'Als de LMRA een ritueel wordt',
          teach: [
            'De valkuil is dat de LMRA een afvinklijstje wordt. Een kaartje dat in twee seconden is getekend, checkt niks.\n\nGoede teams benoemen de risico’s hardop samen, en een leidinggevende vraagt af en toe: “Wat kwamen jullie tegen?” Een stop waarvoor iemand wordt bedankt in plaats van gestraft, is wat ervoor zorgt dat mensen blijven stoppen.\n\nWat je hoort als het werkt: “Wacht even, die afsluiter stond vanochtend niet open.”',
            'Deskundigen discussiëren over het kaartje. Sommige bedrijven houden het als bewijs voor audits; andere schaffen het af, omdat een getekend kaartje het gesprek kan vervangen dat het juist moest uitlokken. Hoe dan ook: de toets is of er na een LMRA ooit een klus wordt stilgelegd.\n\nLet ook op tijdsdruk: ploegen die per klus worden gemeten of betaald, slaan de LMRA als eerste over.\n\nEen scherpe vraag: “Wanneer heeft iemand voor het laatst een klus stilgelegd na de LMRA, en wat gebeurde er toen met hem?”',
          ],
          why: [
            'Een check werkt alleen als hij het denken op gang brengt. Een kaartje dat in seconden is getekend, vervangt het gesprek, en dan staat er een handtekening op de plek van de controle.',
            'Wie per klus wordt gemeten, verliest tijd bij elke stop en leert dat de check iets kost. Daarom verdwijnt de LMRA het eerst waar de druk het hoogst is.',
          ],
          simpler: [
            'Denk aan een wekker die je uit gewoonte meteen snoozet. De wekker gaat elke ochtend af, maar je wordt er niet echt wakker van. Een kaartje dat in seconden is getekend, doet hetzelfde: het gebeurt, maar er wordt niets mee gecheckt.',
            'Denk aan een tegelzetter die per vierkante meter wordt betaald. Elke minuut meten of de ondergrond vlak is, kost verdiensten, dus dat slaat de tegelzetter snel over. Zo gaat het ook met een check op een klus waar tijd geld is.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'Een nat dak',
          example: {
            kind: 'worked',
            text: 'Twee onderhoudsmonteurs moeten een motor van een dakventilator vervangen. Op de werkorder staat: via de vaste ladder naar boven. Bij de ladder doen ze hun LMRA.\n\nHet heeft geregend, dus het dak is nat en glad. En ze horen een aannemer lassen op hetzelfde dak, wat niet op hun werkorder stond. Ze beginnen niet.\n\nZe bellen de leidinggevende van de aannemer en degene die de lasvergunning heeft afgegeven, spreken af wie waar en wanneer werkt, en checken dat de dakrand bij de ventilator een leuning heeft. Een uur later beginnen ze, met de lasser aan de andere kant van het dak.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we beginnen: wat is hier anders dan wat op de werkorder staat?”',
      recall: [
        {
          lintOk: 'The safety specialist at planning is the common answer of someone who sees safety as the specialist’s job.', q: 'Een LMRA is een korte veiligheidscheck bij een klus. Wie doet die?',
          hint: 'Vraag je af wie ziet hoe het er op dat moment echt uitziet, en wie gevaar loopt.',
          options: ['De veiligheidskundige, bij de weekplanning van de klussen', 'De ploeg die de klus doet, ter plaatse, vlak ervoor', 'De planner, bij het opstellen van de werkorder', 'De klant, bij de overdracht als de hele klus klaar is'],
          answer: 'De ploeg die de klus doet, ter plaatse, vlak ervoor',
          why: 'Alleen de ploeg ziet de echte situatie op dat moment.',
        },
        {
          q: 'Vlak voor een klus loopt de ploeg de vragen van de LMRA langs, een korte veiligheidscheck. Op één vraag is het antwoord onduidelijk. Wat doe je?',
          options: ['Beginnen en het in de gaten houden', 'Niet beginnen tot het duidelijk is', 'Het op het kaartje schrijven en beginnen', 'Een collega vragen eerst te beginnen'],
          answer: 'Niet beginnen tot het duidelijk is',
          why: 'Een onduidelijk antwoord is een reden om te stoppen en het uit te zoeken, niet om het risico te nemen.',
        },
        {
          q: 'Wat geeft artikel 29 van de Arbowet werknemers?',
          options: ['Werk weigeren dat buiten hun functieomschrijving valt', 'Stilleggen bij ernstig, direct gevaar, met loon', 'Extra pauzes bij werk onder hoge werkdruk', 'Een vergoeding voor de tijd die ze aan veiligheidsoverleg besteden'],
          answer: 'Stilleggen bij ernstig, direct gevaar, met loon',
          why: 'Het geldt als het gevaar naar hun redelijk oordeel ernstig en direct is; ze moeten hun leidinggevende meteen inlichten.',
        },
        {
          q: 'Een ploeg doet voor elke klus een LMRA, een korte veiligheidscheck op de werkplek. Welk teken laat zien dat die check een ritueel is geworden?',
          hint: 'Een check is er om na te denken. Aan welk teken zie je dat niemand dat deed?',
          options: ['Het team bespreekt de risico’s samen, hardop, bij de klus', 'Kaartjes in seconden getekend, zonder risicogesprek', 'Een leidinggevende vraagt wat ze tegenkwamen', 'Na de LMRA wordt het werk soms stilgelegd'],
          answer: 'Kaartjes in seconden getekend, zonder risicogesprek',
          why: 'Een handtekening zonder nadenken checkt niks. De andere drie zijn tekenen dat het werkt.',
        },
        {
          q: 'Een ploeg gaat een pomp vervangen. Bij de LMRA ziet iemand dat de werkorder een andere pomp noemt dan de pomp die er staat. De klant wacht al. Wat doet de ploeg?',
          options: ['Beginnen met de pomp die er staat en de werkorder later aanpassen', 'Beginnen en de leidinggevende na afloop inlichten', 'De werkorder zelf aanpassen en meteen doorwerken', 'Niet beginnen en met de planner uitzoeken welke pomp bedoeld is'],
          answer: 'Niet beginnen en met de planner uitzoeken welke pomp bedoeld is',
          why: 'Een afwijking tussen werkorder en werkplek is precies wat de LMRA moet vangen. Een onduidelijk antwoord betekent stoppen en uitzoeken, ook als de klant wacht.',
        },
      ],
      practice: [
        {
          q: 'Vóór je aan een klus begint, doe je een LMRA, een korte check op de werkplek. Welke vragen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wat kost deze klus, en wie betaalt een nieuwe werkorder?', 'Wat kan hier en nu misgaan?', 'Zijn de maatregelen uit de werkorder en de vergunning genomen?', 'Wie heeft de planning gemaakt?', 'Heb ik het goede gereedschap en de goede beschermingsmiddelen?'],
          answers: ['Wat kan hier en nu misgaan?', 'Zijn de maatregelen uit de werkorder en de vergunning genomen?', 'Heb ik het goede gereedschap en de goede beschermingsmiddelen?'],
          why: 'De LMRA gaat over de situatie op de plek: wat kan misgaan, zijn de maatregelen genomen en heb je het goede gereedschap. Kosten en planning horen er niet bij.',
        },
        {
          q: 'Je kijkt hoe het stoppen van werk in een ploeg gaat, ook bij de LMRA (de korte veiligheidscheck voor een klus). Wat volgt er uit elke situatie?',
          kind: 'match',
          pairs: [
            ['Een antwoord op een LMRA-vraag is onduidelijk', 'Niet beginnen tot het duidelijk is'],
            ['Er dreigt ernstig en direct gevaar', 'Het werk stilleggen en de leidinggevende inlichten'],
            ['Een stop wordt bedankt in plaats van gestraft', 'Mensen blijven stoppen'],
            ['Ploegen worden per klus betaald', 'De LMRA wordt als eerste overgeslagen'],
          ],
          why: 'Is iets onduidelijk, dan zoek je dat eerst uit. Ernstig gevaar geeft het recht om het werk stil te leggen, bedanken houdt het stoppen levend, en tijdsdruk zet de LMRA onder druk.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder, het bedrijf dat het regionale stroomnet beheert, meet je hoeveel tijd ploegen per klus kwijt zijn. Je ziet dat een ploeg bij de deur van een station de LMRA overslaat.\n\nDe ploegleider knipoogt: “Scheelt vijf minuten. Je zit ons toch te meten?”',
        ask: 'Wat doe je?',
        model: 'Ik zou hem meteen zeggen dat ik niet wil dat iemand door mijn metingen de LMRA overslaat: die hoort bij de klus, en zo neem ik hem ook mee. Ik zou vragen hem nu te doen, voordat ze naar binnen gaan. Achteraf zou ik het bij mijn sponsor, de manager die mij heeft ingehuurd, melden en de manier aanpassen waarop ik de meting presenteer, zodat geen ploeg het gevoel krijgt dat veiligheidsstappen hen traag laten lijken.',
        rubric: ['Vraagt de ploeg de LMRA te doen voordat ze verdergaan', 'Maakt duidelijk dat de LMRA bij de klus hoort', 'Past de meting aan zodat die mensen niet aanzet tot het overslaan van veiligheidsstappen'],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit wat een LMRA is en waarom iedereen onveilig werk mag stilleggen.',
      terms: [
        {
          term: 'LMRA',
          def: 'Laatste minuut risicoanalyse: een korte, hardop gedane check op de werkplek door de mensen die het werk doen, vlak voor de start.',
        },
        {
          term: 'VCA',
          def: 'Veiligheid, Gezondheid en Milieu Checklist Aannemers: de Nederlandse checklist en certificering voor aannemers.',
        },
        {
          term: 'Aannemer',
          def: 'Een bedrijf, of iemand die daar werkt, dat is ingehuurd om een klus op het terrein van een ander te doen.',
        },
        {
          term: 'Werkorder',
          def: 'Het document waarin staat welke klus waar moet gebeuren, met welke maatregelen.',
        },
        {
          term: 'Werkonderbreking',
          def: 'Het recht om het werk stil te leggen bij ernstig, direct gevaar (Arbowet artikel 29); veel bedrijven geven dat aan iedereen.',
        },
      ],
    },
    {
      id: 'eng.safety.bowtie',
      gist: 'Een goede barrière is onder meer onafhankelijk, te testen en heeft een eigenaar; een bowtie legt per oorzaak en gevolg vast welke barrières er staan.',
      title: 'Barrières, de bowtie en het gatenkaasmodel',
      pre: [
        {
          q: 'Een fabriek noemt “training van de operator” als een van drie barrières tegen een pers die op een hand sluit. Wat is het belangrijkste probleem?',
          hint: 'Stel dat de operator alles weet en toch een fout maakt. Wat houdt dan de pers tegen?',
          options: ['Het ondersteunt een barrière, maar houdt zelf niks tegen', 'Training is te duur om als echte barrière te tellen', 'Drie barrières is veel te veel voor één risico', 'Barrières horen fysieke hardware op de machine te zijn'],
          answer: 'Het ondersteunt een barrière, maar houdt zelf niks tegen',
          why: 'Training helpt mensen een barrière te bedienen, zoals reageren op een alarm. Op zichzelf stopt het geen pers. Procedures met een geteste reactie kunnen wel barrières zijn, dus “alleen hardware” klopt ook niet.',
        },
      ],
      parts: [
        {
          id: 'bowtie',
          title: 'Barrières en de bowtie',
          teach: [
            'Een barrière is alles wat voorkomt dat een gevaar tot schade leidt, of de schade beperkt als het toch gebeurt: een afscherming, een beveiliging, een overdrukventiel, een alarm met een getrainde reactie. Tot nu toe ging het om welke maatregel het sterkst is; nu gaat het erom of elke barrière echt werkt, en hoe vaak hij faalt.\n\nHet gatenkaasmodel (Swiss cheese model) van James Reason (1990) tekent barrières als plakken kaas met gaten. Een ongeval gebeurt als de gaten in meerdere plakken op één lijn komen.',
            'Een bowtie tekent één risico op één blad. In het midden staat het top event: het moment dat je de controle verliest, zoals “stoter zakt terwijl er iemand onder staat”. Links staan de oorzaken (threats) die het kunnen veroorzaken, elk met preventieve barrières. Rechts staan de gevolgen, elk met herstelbarrières (recovery barriers) die de schade beperken.\n\nDe methode verspreidde zich in de jaren negentig door de olie- en gasindustrie; veel procesbedrijven gebruiken hem nu voor hun grootste risico’s.',
          ],
          why: [
            'Een enkele barrière heeft altijd gaten: slijtage, vergissingen, uitval. Pas als er meerdere staan en hun gaten niet gelijk liggen, komt een gevaar er niet meer doorheen.',
            'Eén blad met oorzaken links en gevolgen rechts laat zien waar je een gebeurtenis kunt voorkomen en waar je alleen de schade kunt beperken. Het top event in het midden is het scharnierpunt.',
          ],
          simpler: [
            'Denk aan een stapel gordijnen voor een raam. In elk gordijn zit een gaatje, maar licht komt er pas doorheen als de gaatjes recht achter elkaar liggen. Hoe meer gordijnen en hoe verder de gaatjes uit elkaar, hoe donkerder de kamer blijft.',
            'Denk aan een sluis. Links komen alle boten aanvaren en rechts varen ze weg. De sluisdeur in het midden is het moment waar alles om draait: vóór de deur voorkom je problemen, erachter beperk je de schade.',
          ],
          ask: ['r0'],
        },
        {
          id: 'barrier',
          title: 'Wat een echte barrière is',
          teach: [
            'Niet elke lijn op een bowtie is een echte barrière. Een goede barrière is gericht op één oorzaak of één gevolg, staat los van de andere barrières, is te testen en heeft een eigenaar. “Training” en “bewustzijn” ondersteunen barrières; op zichzelf zijn het zelden barrières.\n\nEen escalatiefactor is een omstandigheid waardoor een barrière faalt: een overbrugde beveiliging, een sensor die niet gekalibreerd is, een nachtdienst met één persoon. Die krijgt eigen barrières, zoals een register van overbruggingen met een einddatum.',
          ],
          why: ['Een barrière die van een andere afhangt of aan niemand toebehoort, faalt ongemerkt. Onafhankelijk, testbaar en met een eigenaar maakt een barrière betrouwbaar.'],
          simpler: ['Denk aan een reservesleutel onder de bloempot. Is niet afgesproken dat iemand de sleutel bijhoudt en uitprobeert, dan merk je pas bij de dichte deur dat hij niet past. Een echte barrière heeft zo iemand en kan worden getest.'],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'numbers',
          title: 'Ruwe getallen en gedeelde zwakte',
          teach: [
            'Ruwe getallen helpen vergelijken. Treedt een oorzaak ongeveer twee keer per jaar op en faalt elk van twee onafhankelijke barrières bij ongeveer één op de tien keer, dan volgt het top event ongeveer 2 × 0,1 × 0,1 = 0,02 keer per jaar: eens in ongeveer 50 jaar. Procesbedrijven doen dit formeel met LOPA (layer of protection analysis).\n\nHet addertje zit in het woord onafhankelijk. Twee barrières met één gedeelde sensor, één voeding of één vermoeide operator falen samen, en dan is het veel slechter dan de vermenigvuldiging zegt.',
          ],
          why: ['Kleine faalkansen vermenigvuldigen geeft een veel kleinere kans, maar alleen als de barrières niet samen uitvallen. Eén gedeeld onderdeel maakt de som te optimistisch.'],
          simpler: ['Denk aan een regenjas en een paraplu. Soms vergeet je de jas, soms de paraplu, maar zelden laat je ze samen thuis, dus je wordt zelden nat. Hangen ze aan dezelfde haak achter de deur, dan blijven ze op dezelfde dag samen hangen.'],
          ask: ['r1'],
        },
        {
          id: 'field',
          title: 'De bowtie in de praktijk',
          teach: [
            'In goede fabrieken zie je bowties voor de grootste risico’s en een barrière-overzicht: welke barrières zijn vandaag niet in orde, en wat vangt dat op?\n\nWat vaak misgaat: een bowtie die één keer voor de audit is gemaakt en nooit meer gebruikt, tien barrières per lijn waarvan er twee te testen zijn, overbruggingen die maanden blijven. Deskundigen discussiëren over de getallen: faalkansen zijn vaak schattingen, dus gebruik ze om opties te vergelijken, niet om veiligheid te bewijzen.\n\nEen scherpe vraag: “Welke barrières op deze bowtie zijn nu niet in orde?”',
          ],
          why: ['Een bowtie die alleen voor de audit is gemaakt, wordt niet bijgehouden en dus niet geloofd. Pas als iemand regelmatig vraagt welke barrières nu niet in orde zijn, blijft het blad in contact met de vloer.'],
          simpler: ['Denk aan een routekaart van een wandeling die lang niet is bijgewerkt. De paden zijn verlegd en een brug is weg, maar de kaart beweert iets anders. Een bowtie die niet wordt bijgehouden, geeft dezelfde valse zekerheid.'],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Heftruck en looppad',
          example: {
            kind: 'faded',
            text: 'Een heftruckroute bij een onderdelenfabrikant kruist een looppad dat orderpickers ongeveer 200 keer per dienst oversteken. Top event: heftruck en voetganger op dezelfde plek. Oorzaken: een blinde hoek, een afgeleide chauffeur, voetgangers die afsnijden.\n\nPreventieve barrières op de conceptbowtie: een spiegel, een snelheidslimiet van 6 km/u, een training. Gevolg: iemand wordt geraakt. Herstelbarrières: een blauw waarschuwingslicht op de heftruck, EHBO. De veiligheidskundige zegt: “De helft hiervan is geen barrière.”',
            ask: 'Welke punten zijn echte barrières, welke hooguit ondersteuning, en wat is de sterkste barrière die je zou kunnen toevoegen?',
            reveal: 'De snelheidslimiet telt alleen als hij wordt afgedwongen, bijvoorbeeld met een snelheidsbegrenzer op de truck; dan beperkt hij ook de schade, omdat lagere snelheid een minder harde klap geeft. De spiegel helpt, maar hangt ervan af dat iemand kijkt. De training ondersteunt barrières; het is er geen. Het waarschuwingslicht waarschuwt vóór de klap, dus het is een zwakke preventieve maatregel, en EHBO werkt pas na de schade. De sterkste toevoeging is fysieke scheiding: een hekwerk met een oversteek met poortje, zodat truck en voetganger niet tegelijk op dezelfde plek kunnen zijn.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Laat me de barrière zien, wie de eigenaar is en wanneer hij voor het laatst is getest. Anders is het een wens.”',
      recall: [
        {
          q: 'Wat staat er in een bowtie in het midden, tussen de oorzaken links en de gevolgen rechts?',
          hint: 'Links staat hoe het kan beginnen, rechts wat er daarna kan gebeuren. Welk omslagpunt ligt daartussen?',
          options: ['De volledige lijst van mensen die aan het risico staan bloot', 'Het ergste gevolg dat het risico kan hebben', 'De barrière die de auditor het sterkst vond', 'Het top event: het moment dat de controle weg is'],
          answer: 'Het top event: het moment dat de controle weg is',
          why: 'Links ervan staan de oorzaken en preventieve barrières, rechts de gevolgen en herstelbarrières.',
        },
        {
          q: 'Een oorzaak van een ongeluk komt regelmatig voor, en elke barrière, iets wat het ongeluk tegenhoudt, faalt soms. Je voegt nog een barrière toe die echt los staat van de rest. Wat gebeurt er per jaar met het aantal keren dat het misgaat?',
          options: ['Het gaat even vaak mis, maar de schade erna wordt kleiner', 'Het gaat vaker mis, want een extra barrière is een extra onderdeel dat kan falen', 'Het gaat veel minder vaak mis, want de faalkansen worden vermenigvuldigd', 'Niets verandert, zolang de eerste barrière goed blijft werken'],
          answer: 'Het gaat veel minder vaak mis, want de faalkansen worden vermenigvuldigd',
          why: 'Alleen als de barrières onafhankelijk zijn, vermenigvuldig je hun faalkansen en wordt de kans veel kleiner. Delen ze een sensor, dan geldt die som niet.',
        },
        {
          q: 'Twee “onafhankelijke” barrières leunen allebei op dezelfde niveausensor. Wat betekent dat?',
          options: ['De barrières zijn sterker, omdat de sensor twee keer wordt gecontroleerd', 'De sensor telt als derde barrière op de bowtie', 'Eén defecte sensor schakelt beide barrières uit', 'Niks, zolang de sensor goed wordt gekalibreerd'],
          answer: 'Eén defecte sensor schakelt beide barrières uit',
          why: 'Gedeelde onderdelen laten barrières samen falen, dus het vermenigvuldigen van faalkansen klopt dan niet meer.',
        },
        {
          q: 'Een bowtie tekent één risico met de maatregelen (barrières) die een ongeval of de gevolgen ervan moeten tegenhouden. Welke situatie op de vloer is daarin een escalatiefactor?',
          hint: 'Een escalatiefactor tast een barrière zelf aan. In welke situatie doet iets wat je beschermt het niet meer?',
          options: ['Een beveiliging die maanden is overbrugd', 'Een overdrukventiel dat jaarlijks wordt getest', 'Een afscherming met een geteste beveiliging', 'Een alarm met een getrainde reactie van de operator'],
          answer: 'Een beveiliging die maanden is overbrugd',
          why: 'Een escalatiefactor is een omstandigheid waardoor een barrière faalt. De andere drie zijn barrières die werken.',
        },
        {
          q: 'Op de bowtie voor het overvullen van een tank staat als barrière: “operator kijkt naar het peil”. Welke toevoeging maakt er een echte barrière van?',
          hint: 'Toets elke toevoeging: houdt ze zelf iets tegen, of steunt ze alleen de persoon die kijkt?',
          options: ['Een training over overvullen voor de operators, ieder jaar herhaald', 'Een tweede operator die het peil ook afleest en roept als het hoog wordt', 'Een bord bij de tank waarop het hoogste toegestane peil groot staat aangegeven', 'Een hoogpeilschakelaar die de pomp stopt, met een eigenaar die hem test'],
          answer: 'Een hoogpeilschakelaar die de pomp stopt, met een eigenaar die hem test',
          why: 'Een schakelaar werkt onafhankelijk van de aandacht van de operator, is te testen en heeft een eigenaar. Training, bord en een tweede kijker blijven leunen op aandacht.',
        },
      ],
      practice: [
        {
          q: 'Een bowtie tekent één risico op één blad. Waar staat of wat doet elk onderdeel?',
          kind: 'match',
          pairs: [
            ['Oorzaak', 'Links, met preventieve barrières'],
            ['Top event', 'Het midden: de controle is weg'],
            ['Gevolg', 'Rechts, met herstelbarrières'],
            ['Escalatiefactor', 'Omstandigheid waardoor een barrière faalt'],
          ],
          why: 'Links van het top event voorkom je, rechts beperk je. Een escalatiefactor ligt niet op de lijn zelf, maar ondermijnt een barrière erop.',
        },
        {
          q: 'Een bowtie tekent één risico: oorzaken, gevolgen en daartussen maatregelen. Wanneer is zo’n maatregel een echte barrière, en niet alleen ondersteuning? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij staat in de procedure', 'Hij is gericht op één oorzaak of één gevolg', 'De ploeg is erop getraind', 'Hij staat los van de andere barrières', 'Hij is te testen', 'Hij heeft een eigenaar'],
          answers: ['Hij is gericht op één oorzaak of één gevolg', 'Hij staat los van de andere barrières', 'Hij is te testen', 'Hij heeft een eigenaar'],
          why: 'Een echte barrière houdt één oorzaak tegen of beperkt één gevolg, staat los van de andere, is te testen en heeft een eigenaar. Een procedure of training ondersteunt hooguit.',
        },
      ],
      situation: {
        scene: 'Bij een levensmiddelenbedrijf moet je een vullijn versnellen. De bowtie voor “ammoniaklek uit de koelinstallatie” toont zes barrières. De onderhoudschef vertelt terloops dat er twee buiten werking zijn: een gasdetector die op een onderdeel wacht, en een afsluiter die sinds het voorjaar “tijdelijk” openstaat.',
        ask: 'Wat kaart je aan, en bij wie?',
        model: 'Ik zou het vandaag bij de plantmanager en de veiligheidskundige neerleggen, niet in mijn projectrapport: twee van de zes barrières zijn niet in orde, een ervan al maanden. Ik zou vragen wat dat nu opvangt, zoals een draagbare detector of extra rondes, en wanneer het onderdeel komt. En ik zou een eenvoudig register voorstellen van barrières die niet in orde zijn, dat in het dagelijkse overleg langskomt, zodat “tijdelijk” een einddatum krijgt.',
        rubric: ['Escaleert de defecte barrières snel naar de juiste mensen', 'Vraagt wat de ontbrekende barrières intussen opvangt', 'Stelt een routine voor die defecte barrières zichtbaar houdt'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat een bowtie laat zien en waarom onafhankelijke barrières ertoe doen.',
      terms: [
        {
          term: 'Barrière',
          def: 'Alles wat voorkomt dat een gevaar tot schade leidt, of de schade beperkt; hoort specifiek, onafhankelijk en testbaar te zijn.',
        },
        {
          term: 'Bowtie',
          def: 'Eén risico op één blad: oorzaken en preventieve barrières links, het top event in het midden, gevolgen en herstelbarrières rechts.',
        },
        {
          term: 'Top event',
          def: 'Het moment dat de controle over een gevaar verloren gaat, in het midden van een bowtie.',
        },
        {
          term: 'Gatenkaasmodel',
          def: 'Reasons beeld van barrières als plakken met gaten; een ongeval gebeurt als de gaten op één lijn komen.',
        },
        {
          term: 'Escalatiefactor',
          def: 'Een omstandigheid waardoor een barrière faalt, zoals een overbrugging, een niet-gekalibreerde sensor of iemand die ontbreekt.',
        },
      ],
    },
    {
      id: 'eng.safety.change',
      gist: 'Elke verbetering verandert de risico’s, dus beoordeel een wijziging vóór de livegang; tijdelijke wijzigingen zijn de gevaarlijkste.',
      title: 'Lean-veranderingen en veiligheid: wijzigingsbeheer',
      pre: [
        {
          lintOk: 'An external ISO audit is a real check that might spot the blocked exit, only long after the move.', q: 'Een leanteam verplaatst een kanbanrek om een looproute te verkorten. Het rek blokkeert nu deels een nooduitgang. Welke routine had dit vóór de verplaatsing moeten vangen?',
          options: ['De vluchtwegcontrole die facilitair twee keer per jaar doet', 'De volgende externe ISO-audit', 'Een wijzigingstoets vooraf (MOC)', 'De dagelijkse 5S-ronde van de teamleider'],
          answer: 'Een wijzigingstoets vooraf (MOC)',
          why: 'Een oefening, audit of 5S-ronde ziet het misschien achteraf. Een wijzigingstoets vraagt vóór de verplaatsing of layout, verkeer of vluchtwegen veranderen.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Waarom elke wijziging telt',
          teach: [
            'Elke verbetering verandert de risico’s. Een nieuwe layout verplaatst looppaden, een snellere omstelling zet twee mensen tegelijk bij een pers, een kleinere buffer betekent meer heftruckritten, en kanbanrekken kunnen een vluchtweg blokkeren. Leanprojecten maken precies de veranderingen die een RI&E van twee jaar geleden niet voorzag.\n\nArtikel 5 van de Arbowet eist dat de RI&E wordt bijgewerkt als veranderde werkmethoden of arbeidsomstandigheden daar aanleiding toe geven. Wijzigingsbeheer (management of change, MOC) zorgt dat dat vóór de verandering gebeurt, niet erna.',
          ],
          why: ['Elke verbetering verschuift hoe mensen, voertuigen en energie zich door de fabriek bewegen. Een RI&E van vóór de verandering beschrijft dus een situatie die niet meer bestaat.'],
          simpler: ['Denk aan een kast die in huis wordt verschoven. Nu staat hij voor de deur van de bijkeuken en niemand dacht eraan dat je daar dagelijks langs moet. Vooraf kijken wat de verplaatsing raakt, voorkomt dat.'],
          ask: ['r0'],
        },
        {
          id: 'routine',
          title: 'De routine van wijzigingsbeheer',
          teach: [
            'Een gangbare routine: beschrijf de wijziging en waarom; toets hem met een korte checklist (raakt het energie, layout, verkeer, chemicaliën, afschermingen, bezetting, software?); zo ja, een risicobespreking met operators, onderhoud en de veiligheidskundige; acties; goedkeuring; en een opstartcontrole (pre-startup review, op veel locaties PSSR), een rondgang vlak voor de livegang om te checken dat de acties zijn gedaan.\n\nISO 45001, de internationale norm voor managementsystemen voor gezond en veilig werken (2018), vraagt om een proces voor geplande wijzigingen. Ook een wijziging in de besturingssoftware van een machine telt als wijziging.',
          ],
          why: ['Een korte toets vooraf kost weinig, en alleen wijzigingen die iets raken krijgen een volledige beoordeling. De opstartcontrole bewijst dat afgesproken acties echt zijn gedaan, niet alleen zijn opgeschreven.'],
          simpler: ['Denk aan een nieuwe keuken. Vooraf meet de monteur of alles past en overleg je over de aansluitingen. Vlak voor de oplevering loop je samen langs kranen en kasten om te zien of alles is gedaan zoals afgesproken.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'temporary',
          title: 'Tijdelijke wijzigingen',
          teach: [
            'Tijdelijke wijzigingen zijn de gevaarlijkste. Een bypassslang, een geleende pomp of een handmatige omweg “voor twee weken” slaat de beoordeling over omdat hij niet bedoeld is om te blijven, en dan blijft hij toch.\n\nHet klassieke voorbeeld is Flixborough, Engeland, 1974. Een tijdelijke leiding werd aangelegd om een reactor te omzeilen die voor reparatie was weggehaald, zonder goed ontwerp of beoordeling. Hij bezweek, het ontsnapte cyclohexaan explodeerde, en 28 mensen kwamen om. Geef elke tijdelijke wijziging een einddatum en een eigenaar.',
          ],
          why: ['Een tijdelijke aanpassing voelt als niets, dus niemand beoordeelt haar. Zolang de oplossing werkt, is er geen reden om haar op te ruimen, en zo wordt tijdelijk blijvend.'],
          simpler: ['Denk aan een stuk tuinslang met een klem als noodreparatie. Het was voor een weekend bedoeld, maar het lekt niet meer, dus blijft het jaren zitten, tot de klem het begeeft.'],
          ask: ['r1'],
        },
        {
          id: 'people',
          title: 'Mensen en valkuilen',
          teach: [
            'Voor een consultant is dit praktisch. Zet de wijzigingstoets in je kaizensjabloon, nodig de veiligheidskundige uit voor de workshop die de nieuwe layout ontwerpt, en plan de opstartcontrole in de livedatum.\n\nOok veranderingen in mensen tellen. Minder operators per lijn, een nieuw ploegenrooster, of een leidinggevende rol die in een slankere organisatie verdwijnt, kan een barrière weghalen die nergens stond, zoals de ervaren collega die altijd de vergrendeling controleerde.',
            'Wat vaak misgaat: het MOC-formulier wordt ná de wijziging ingevuld, toetsvragen worden uit gewoonte met “nee” beantwoord, en kleine wijzigingen stapelen zich op. Deskundigen discussiëren over de drempel: alles toetsen en mensen verdrinken in papier; te weinig toetsen en de riskante wijziging glipt erdoor. Veel bedrijven gebruiken een toets van één blad voor elke wijziging en een volledige beoordeling alleen als de toets daar aanleiding toe geeft.\n\nEen scherpe vraag: “Welke van onze verbeteringen dit jaar gingen door wijzigingsbeheer, en wat veranderde de beoordeling?”',
          ],
          why: [
            'Veel veiligheid zit in mensen die nergens als maatregel staan beschreven. Haal zo iemand weg of verschuif een taak, en de beveiliging verdwijnt zonder dat een tekening verandert.',
            'Een formulier na de wijziging toetst niets meer, want het werk is al gedaan. Een korte toets voor alles en een volledige beoordeling alleen waar het nodig is, houdt de last draaglijk en de aandacht scherp.',
          ],
          simpler: [
            'Denk aan de portier van een kantoor die altijd merkt als iemand zonder pas binnenkomt. Het staat in geen enkel handboek. Verdwijnt de portier bij een reorganisatie, dan let niemand meer op de deur.',
            'Denk aan een bouwtekening die pas na het metselen wordt getekend. Dan klopt het papier met de muur, maar de fouten zitten er al in. Een wijzigingstoets achteraf doet hetzelfde.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'Twee persen verplaatsen',
          example: {
            kind: 'faded',
            text: 'Een kaizenteam bij een onderdelenfabrikant zet twee persen dichter bij elkaar om lopen te besparen: 40 meter minder per cyclus. De wijzigingstoets vraagt naar energie, layout, verkeer, chemicaliën, afschermingen, bezetting en software. Het team zet bij layout en verkeer “ja”.',
            ask: 'Naar welke risico’s moet de beoordeling kijken, en wat moet de opstartcontrole nagaan voordat de persen weer draaien?',
            reveal: 'Layout: is er nog ruimte om de afschermingen helemaal te openen en vergrendeld aan de persen te werken, zijn de scheidingspunten nog bereikbaar en gelabeld, is de vluchtweg nog vrij en breed genoeg? Verkeer: kan de heftruck die de coils brengt nog draaien zonder het pad van de operator te kruisen? De opstartcontrole loopt de cel met een operator, onderhoud en de veiligheidskundige, test de beveiligingen en noodstoppen, controleert de bijgewerkte LOTO-bladen, en pas dan wordt de livegang getekend. In de RI&E komt een notitie dat de cel is veranderd.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Voordat we iets verplaatsen: is dit door wijzigingsbeheer gegaan, en wanneer is de opstartcontrole?”',
      recall: [
        {
          lintOk: 'Reporting to the Labour Authority is a real legal duty after serious accidents, easily carried over to changes.', q: 'Volgens artikel 5 van de Arbowet kan een verandering in de manier van werken een werkgever tot iets verplichten. Tot wat?',
          options: ['Een nieuwe werkinstructie voor de betrokken operators', 'Een nieuw ISO 45001-certificaat', 'Een melding bij de Arbeidsinspectie', 'Een bijgewerkte risicobeoordeling (RI&E)'],
          answer: 'Een bijgewerkte risicobeoordeling (RI&E)',
          why: 'De RI&E moet bij het werk blijven passen. Wijzigingsbeheer is de routine die dat vóór de verandering regelt.',
        },
        {
          q: 'Waarom zijn tijdelijke wijzigingen in een fabriek extra riskant, vergeleken met blijvende?',
          hint: 'Een noodoplossing voelt klein en tijdelijk. Wat doet dat gevoel met hoe zorgvuldig mensen ermee omgaan?',
          options: ['Ze slaan vaak de beoordeling over en blijven dan', 'Ze zijn meestal groter dan blijvende wijzigingen', 'De wet verbiedt tijdelijke wijzigingen', 'Ze worden strenger gecontroleerd dan blijvende wijzigingen'],
          answer: 'Ze slaan vaak de beoordeling over en blijven dan',
          why: 'De tijdelijke bypassleiding van Flixborough is het klassieke voorbeeld. Een einddatum en een eigenaar houden “tijdelijk” eerlijk.',
        },
        {
          q: 'Een fabriek heeft een vaste routine om wijzigingen te beoordelen. Een onderdeel daarvan is de opstartcontrole. Wat houdt die in?',
          hint: 'Kijk naar de naam: vlak voor de start. Wat kun je juist dan nog zelf zien, op de plek?',
          options: ['De goedkeuring van het budget voordat een project start', 'De kick-off waarin het kaizenteam elkaar ontmoet', 'Een proefrun van de nieuwe layout zonder mensen erbij', 'Een rondgang die nakijkt of de acties klaar zijn'],
          answer: 'Een rondgang die nakijkt of de acties klaar zijn',
          why: 'Die rondgang bewijst vlak voor de start dat de acties uit de risicobespreking klaar zijn, voordat mensen in de nieuwe situatie werken.',
        },
        {
          lintOk: 'The permit signature is a barrier that is on paper, the near miss of the question.', q: 'Welke verandering in een slankere organisatie kan een barrière weghalen die nooit op papier stond?',
          options: ['De tweede handtekening op de werkvergunning schrappen', 'De controleronde uit het onderhoudsplan halen', 'De chef schrappen die de vergrendelingen controleerde', 'Het gereedschap op schaduwborden aan de lijn hangen'],
          answer: 'De chef schrappen die de vergrendelingen controleerde',
          why: 'Mensen werken vaak als barrière zonder dat het ergens staat, dus niemand mist die als de rol verdwijnt. Een handtekening of ronde staat wel op papier. Toets beide soorten wijzigingen vooraf.',
        },
        {
          q: 'Een teamleider wil een gehuurde pomp voor een proef met een tijdelijke slang aansluiten, “maar twee weken”. Wat vraag je?',
          options: ['Niets bijzonders: na twee weken is de slang toch weer weg', 'Een nieuw label op de gehuurde pomp met de naam van de verhuurder', 'Of de slang een CE-markering en een gegevensblad van de leverancier heeft', 'Een korte toets vooraf, een einddatum en een eigenaar voor de slang'],
          answer: 'Een korte toets vooraf, een einddatum en een eigenaar voor de slang',
          why: 'Tijdelijke wijzigingen slaan de beoordeling over en blijven vaak. Een toets vooraf, een einddatum en een eigenaar houden “tijdelijk” eerlijk.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil iets aan een lijn veranderen en volgt haar routine voor wijzigingen. In welke volgorde gaat dat?',
          kind: 'order',
          items: ['Beschrijf wat er verandert en waarom', 'Toets die beschrijving met een korte checklist', 'Bespreek de risico’s van wat de checklist raakt met operators, onderhoud en veiligheidskundige', 'Keur de wijziging goed, met de acties uit die bespreking', 'Loop vlak voor de start na of die acties zijn gedaan'],
          why: 'Beschrijven en toetsen komen voor de bespreking, goedkeuring pas als de acties bekend zijn, en de opstartcontrole bewijst vlak voor de start dat ze gedaan zijn.',
        },
        {
          q: 'Welke van deze veranderingen in een fabriek horen vooraf door een wijzigingstoets?',
          kind: 'all',
          options: ['Een lamp vervangen door dezelfde lamp', 'Minder operators per lijn', 'Een nieuwe layout met kortere looppaden', 'Een nieuw afdelingsbord naast de werkplek', 'Een nieuw ploegenrooster'],
          answers: ['Minder operators per lijn', 'Een nieuwe layout met kortere looppaden', 'Een nieuw ploegenrooster'],
          why: 'Layout, bezetting en roosters kunnen risico’s en onzichtbare barrières veranderen. Een lamp vervangen door dezelfde verandert niets aan het risico.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder leid je een project om de reistijd van storingsploegen te verkorten: één monteur in plaats van twee doet het routineschakelwerk in netstations. De business case ziet er goed uit: 18% meer klussen per dag.',
        ask: 'Wat doe je voordat dit naar de directie gaat?',
        model: 'Ik zou het eerst door wijzigingsbeheer halen, met de IV, de veiligheidskundige en de ploegen. De tweede persoon bij schakelwerk is vaak een barrière: die controleert het schakelprogramma, kan hulp halen en kan handelen na een vlamboog. De beoordeling kan laten zien welke klussen één persoon veilig kan doen en welke niet, en wat er moet veranderen, zoals schakelen op afstand of een controle per telefoon. Die 18% telt alleen voor de klussen die erdoor komen.',
        rubric: ['Haalt de bezettingswijziging door wijzigingsbeheer met de juiste rollen', 'Ziet de tweede persoon als mogelijke barrière', 'Beperkt de business case tot wat door de beoordeling komt'],
      },
      sayIt: 'Leg een kaizenteam in 60 seconden uit waarom elke verbetering een korte wijzigingstoets nodig heeft.',
      terms: [
        {
          term: 'Wijzigingsbeheer',
          def: 'Management of change (MOC): de vaste manier om een wijziging aan te vragen, te beoordelen, uit te voeren en vast te leggen.',
        },
        {
          term: 'Opstartcontrole',
          def: 'Een rondgang vlak voor een wijziging live gaat, om te checken dat de acties uit de risicobespreking zijn gedaan.',
        },
        {
          term: 'Tijdelijke wijziging',
          def: 'Een wijziging die kort bedoeld is, zoals een bypass of een omweg; vraagt een einddatum, een eigenaar en dezelfde beoordeling.',
        },
        {
          term: 'ISO 45001',
          def: 'De internationale norm (2018) voor managementsystemen voor gezond en veilig werken; certificering is vrijwillig.',
        },
      ],
    },
    {
      id: 'eng.safety.loto',
      gist: 'Stoppen is geen scheiden: sluit elke energiebron af met je eigen slot, ontlaad opgeslagen energie en controleer dat alles energieloos is voor je begint.',
      title: 'Vergrendelen en labelen: energie scheiden',
      pre: [
        {
          q: 'Een verpakkingsmachine staat stil en de noodstop (de rode paddenstoelknop) is ingedrukt. Kan een monteur nu veilig naar binnen grijpen om een opstopping weg te halen?',
          options: ['Ja: de noodstop haalt de energie van de machine', 'Ja, zolang een collega de hele tijd bij de knop blijft staan', 'Nee: stoppen is geen scheiden; eerst vergrendelen en meten', 'Ja, als de machine eerst is afgekoeld'],
          answer: 'Nee: stoppen is geen scheiden; eerst vergrendelen en meten',
          why: 'Een noodstop kan door iemand anders worden teruggezet of falen, en hij haalt opgeslagen energie zoals luchtdruk of een opgeheven last er niet af.',
        },
      ],
      parts: [
        {
          id: 'stop',
          title: 'Stoppen is geen scheiden',
          teach: [
            'Veel ernstige ongevallen bij onderhoud gebeuren doordat een machine onverwacht start, of opgeslagen energie vrijkomt, terwijl iemand er met zijn handen in zit. Vergrendelen en labelen, ook wel LOTO (lockout-tagout), voorkomt dat: je sluit elke energiebron af, hangt er je eigen hangslot op en een label met je naam.\n\nStoppen is iets anders dan scheiden. Een stopknop, een noodstop of de PLC (de computer die de machine bestuurt) kan worden teruggezet, overbrugd of falen. De Europese norm hiervoor is NEN-EN-ISO 14118.',
          ],
          why: ['Een stopknop is gemaakt om te bedienen, niet om te beveiligen: een ander kan hem terugzetten, overbruggen of hij kan falen. Pas een eigen fysiek slot houdt de energie echt buiten bereik.'],
          simpler: ['Denk aan de deur van een toilet. Een bezet-bordje kan iemand wegdraaien. Wil je zeker weten dat niemand binnenkomt, dan sluit je zelf de deur af en neem je de sleutel mee. Alleen een slot dat jij beheert, geeft die zekerheid.'],
          ask: ['r0'],
        },
        {
          id: 'sources',
          title: 'Alle energiebronnen',
          teach: [
            'Denk aan alle energie, niet alleen elektriciteit: elektrisch, pneumatisch (perslucht), hydraulisch (olie onder druk), mechanisch (veren, vliegwielen, lasten die kunnen vallen), thermisch (warmte), chemisch, en druk in leidingen. Eén machine heeft er vaak drie of vier.\n\nElke bron heeft een scheidingspunt (isolation point): de schakelaar of afsluiter waar je hem afsluit en een slot op kunt hangen. Een goed bedrijf heeft per machine een LOTO-procedure, vaak één blad met een foto van elk scheidingspunt.',
          ],
          why: ['Een machine kan op meer kanalen tegelijk in beweging komen: stroom, lucht, olie, een veer, een zwaar gewicht. Zolang een bron aanstaat of vol zit, kan de machine bewegen.'],
          simpler: ['Denk aan een bad dat leegloopt. Je sluit de kraan, maar het water in de boiler en in de leidingen blijft hangen en kan nog uit de douche komen. Alle bronnen, ook wat is opgespaard, moet je kennen.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'steps',
          title: 'De volgorde van vergrendelen',
          teach: [
            'De volgorde: laat de betrokkenen weten wat je gaat doen; stop de machine normaal; scheid elke bron op zijn scheidingspunt; vergrendel, iedereen met zijn eigen slot en label. Met veel mensen gaan de sleutels in een groepsslotkast en hangt elke werker een persoonlijk slot op de kast.\n\nOntlaad of blokkeer dan de opgeslagen energie: lucht- en oliedruk aflaten, opgeheven delen ondersteunen. Controleer daarna of alles energieloos is: proberen te starten, meten, manometers aflezen. Pas dan begin je.',
          ],
          why: ['De volgorde zorgt dat niets kan starten terwijl je werkt. Eerst scheiden en vergrendelen, dan de opgeslagen energie weghalen, en dan met een meting bewijzen dat alles echt dood is.'],
          simpler: ['Denk aan een lamp vervangen in de huiskamer. Je zegt het aan het huishouden, zet de groep in de meterkast uit en houdt de sleutel van de kast zelf in je zak. Je test de schakelaar en controleert de fitting met een spanningszoeker. Pas als die spanningsloos aangeeft, pak je hem aan.'],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'owner',
          title: 'Slot en valkuilen in de praktijk',
          teach: [
            'Alleen wie een slot heeft gehangen, haalt het eraf. Voor het opnieuw starten: gereedschap eruit, afschermingen terug, iedereen vrij.\n\nIs iemand naar huis met zijn slot er nog op, dan gaat dat slot er alleen af volgens een strenge, schriftelijke procedure: die persoon proberen te bereiken, controleren dat de machine veilig is, en een leidinggevende laten beslissen. Nooit zomaar doorknippen.\n\nVoor werk aan elektrische installaties zelf gelden daarnaast de vijf veiligheidsregels uit NEN 3140 en NEN-EN 50110.',
            'Wat vaak misgaat: een verkeerd gelabelde schakelaar, zodat de verkeerde machine wordt gescheiden; een tweede bron die niemand had genoteerd, zoals een luchtketel; een frequentieregelaar (de toerenregeling van de motor) die na het uitschakelen nog minutenlang gevaarlijke spanning houdt; een label zonder slot.\n\nDeskundigen discussiëren over korte klussen zoals opstoppingen weghalen. Sommige bedrijven staan een ontworpen veilige methode toe in plaats van volledig vergrendelen, maar alleen als de risicobeoordeling laat zien dat die even goed beschermt. Een noodstop alleen telt nooit. Vraag: “Mag ik de LOTO-procedure van deze machine zien?”',
          ],
          why: [
            'Het slot is een persoonlijke zekerheid: alleen jij weet dat je klaar bent en veilig staat. Mag een ander het eraf halen, dan kan de machine starten terwijl jij er nog in zit.',
            'Fouten bij vergrendelen zitten meestal in de voorbereiding: een verkeerde schakelaar, een vergeten bron, restspanning. Daarom controleer je zelf of de machine energieloos is, in plaats van op het label te vertrouwen.',
          ],
          simpler: [
            'Denk aan een kluisje in het zwembad met jouw eigen sleutel. Omdat alleen jij die sleutel hebt, weet je zeker dat niemand erbij kan terwijl jij zwemt. Kon iedereen het kluisje openen, dan had het slot geen waarde.',
            'Denk aan een stekkerdoos met losse labels. Staat er koffiezetter op en zit de verwarming er toch aan, dan klopt het label niet. Je probeert dus zelf of het apparaat echt uit is voordat je eraan gaat schroeven.',
          ],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Een matrijswissel op een pers',
          example: {
            kind: 'worked',
            text: 'Een matrijswissel op een hydraulische pers bij een onderdelenfabrikant: het gereedschap dat de delen vormt wordt gewisseld. De monteur laat het de operators weten en stopt de pers met de stoter, het zware deel dat naar beneden komt, bovenin.\n\nHij zet de hoofdschakelaar uit en draait de persluchtkraan dicht, en hangt op allebei zijn eigen slot en label. Nu de pers voor de matrijswissel uit en op slot is, zet de monteur een mechanisch veiligheidsblok onder de opgeheven stoter, zodat die niet kan zakken, en laat pas daarna de hydraulische accumulator, een vat dat olie onder druk opslaat, leeglopen tot de manometer 0 bar aangeeft.\n\nHij drukt op de startknop: er gebeurt niks. Hij zet de bediening terug op uit. Pas dan grijpt hij naar binnen. Na afloop: gereedschap eruit, afschermingen dicht, iedereen vrij, en hij haalt zijn eigen sloten eraf.',
            split: 'Nu de pers voor de matrijswissel uit en op slot is, zet de monteur een mechanisch veiligheidsblok onder',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Noodstop is geen vergrendeling. Slot erop, druk eraf, proberen te starten, dan pas erin.”',
      recall: [
        {
          q: 'Waarom is de noodstop indrukken niet genoeg voordat je in een machine grijpt?',
          hint: 'Een knop zegt tegen de machine dat hij moet stoppen. Wat gebeurt er met de energie, en wie kan bij de knop?',
          options: ['Hij is te traag voor een machine die op volle snelheid draait', 'Hij kan worden teruggezet of falen; opgeslagen energie blijft', 'Hij geldt niet voor machines met een tweede bedieningspaneel', 'Bij een kleine machine is de noodstop wel genoeg'],
          answer: 'Hij kan worden teruggezet of falen; opgeslagen energie blijft',
          why: 'Scheiden, een persoonlijk slot en opgeslagen energie ontladen maken de machine veilig om aan te werken.',
        },
        {
          q: 'Welke van deze is opgeslagen energie die je bij vergrendelen moet ontladen of blokkeren?',
          hint: 'De stroom is eraf en vergrendeld. Wat kan er dan nog uit zichzelf gaan bewegen?',
          options: ['De snelheid die de operator op het paneel heeft ingesteld', 'Een stoter die door oliedruk omhoog blijft', 'De productieplanning die in de machine staat', 'De verlichting boven de machine in de productiehal'],
          answer: 'Een stoter die door oliedruk omhoog blijft',
          why: 'Als de druk wegvalt of een klep verschuift, valt de stoter. Die moet je mechanisch blokkeren en drukloos maken.',
        },
        {
          q: 'Je hebt de energie gescheiden, vergrendeld en gelabeld, en de opgeslagen energie ontladen. Wat is de volgende stap?',
          options: ['Beginnen met het werk, want de bronnen zitten op slot', 'Energieloos controleren: starten proberen en meters lezen', 'De sleutel van je slot aan de teamleider geven', 'Het logboek tekenen, zodat de volgende ploeg het ook weet'],
          answer: 'Energieloos controleren: starten proberen en meters lezen',
          why: 'Je bewijst dat hij dood is in plaats van het aan te nemen. Een verkeerde schakelaar of een tweede bron komt hier boven, ook als er sloten hangen. De sleutel van je eigen slot houd je zelf.',
        },
        {
          lintOk: '"The team leader is responsible, so he locks" is the real misconception that personal locks are meant to prevent.', q: 'Vier mensen werken aan een lijn die met een groepsslotkast is vergrendeld. Wie hangt er een persoonlijk slot op de slotkast?',
          hint: 'Stel dat één van de vier nog binnen is als de anderen klaar zijn. Wat moet hem dan beschermen?',
          options: ['De teamleider, die verantwoordelijk is voor de hele ploeg', 'Alleen degene die de lijn heeft gescheiden', 'Elk van de vier, met een eigen slot', 'Niemand: de afgesloten slotkast is genoeg'],
          answer: 'Elk van de vier, met een eigen slot',
          why: 'Dan kan de lijn pas weer aan als de laatste zijn eigen slot eraf heeft gehaald.',
        },
        {
          q: 'Een monteur is om 14.00 uur naar huis gegaan, met zijn slot nog op de machine. De ploeg wil weer draaien. Wat is de juiste route?',
          options: [
            'Het slot meteen doorknippen, want de leidinggevende is verantwoordelijk voor de machine en de ploeg',
            'Een collega hangt een eigen slot over het slot heen en begint dan met het werk aan de machine',
            'De schriftelijke procedure: de monteur proberen te bereiken, de machine controleren, de leidinggevende beslist',
            'De machine weer aanzetten zodra iemand de reservesleutel van dat slot heeft gevonden en het slot opent',
          ],
          answer: 'De schriftelijke procedure: de monteur proberen te bereiken, de machine controleren, de leidinggevende beslist',
          why: 'Alleen de eigenaar haalt een slot eraf. Is die weg, dan volgt een strenge procedure: bereiken, controleren dat de machine veilig is en een leidinggevende laten beslissen.',
        },
        {
          q: 'Een monteur vergrendelt de hoofdschakelaar van een extruder met zijn eigen slot, maar laat de persluchtkraan open: “die heeft niks met de motor te maken”. Wat klopt hier niet?',
          options: ['Perslucht is een aparte energiebron die ook gescheiden en vergrendeld moet worden', 'Een slot op de hoofdschakelaar volstaat zodra de motor stilstaat', 'De persluchtkraan hoort pas na afloop dicht', 'Perslucht is ongevaarlijk zolang de motor uit is'],
          answer: 'Perslucht is een aparte energiebron die ook gescheiden en vergrendeld moet worden',
          why: 'Een luchtcilinder kan bewegen terwijl de motor stil is. Elke bron heeft een eigen scheidingspunt, en je vergrendelt ze allemaal.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van vergrendelen in de juiste volgorde.',
          kind: 'order',
          items: ['Stop de machine normaal', 'Scheid elke bron op zijn scheidingspunt', 'Vergrendel met je eigen slot en label', 'Ontlaad of blokkeer de opgeslagen energie', 'Controleer dat alles energieloos is'],
          why: 'Eerst normaal stoppen, dan scheiden en vergrendelen, daarna de opgeslagen energie weghalen en pas dan met een meting bewijzen dat het energieloos is.',
        },
        {
          q: 'Koppel elke energiebron aan een voorbeeld.',
          kind: 'match',
          pairs: [
            ['Pneumatisch', 'Perslucht in een luchtketel'],
            ['Hydraulisch', 'Olie onder druk in een vat'],
            ['Mechanisch', 'Een gespannen veer of een opgeheven last'],
            ['Elektrisch', 'Een kabel naar de hoofdschakelaar'],
          ],
          why: 'Elke bron heeft een eigen vorm van opgeslagen of toegevoerde energie, en dus een eigen scheidingspunt of blokkade.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk (een rondgang over de vloer om het werk te zien waar het gebeurt) bij een levensmiddelenbedrijf zie je een monteur de noodstop van een transportband indrukken en naar binnen grijpen om een vastgelopen product eruit te trekken. “Is maar een seconde,” zegt hij. Deze opstopping gebeurt een paar keer per dienst.',
        ask: 'Wat doe je als consultant?',
        model: 'Ik zou meteen, rustig, iets zeggen: “Wacht even, kunnen we heel even stoppen?” Zelf zou ik nergens aankomen. Achteraf zou ik het bij zijn leidinggevende neerleggen als observatie, niet als klacht. De echte vraag is waarom de band zo vaak vastloopt en waarom vergrendelen te traag voelt, dus zoeken we een oplossing bij de bron, zoals een geleiderail of een ontworpen, veilige manier om opstoppingen weg te halen.',
        rubric: ['Zegt meteen iets zonder zelf iets aan te raken', 'Legt het bij de leidinggevende neer als observatie, niet als schuld', 'Zoekt waarom de opstopping en de shortcut ontstaan'],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit waarom een noodstop geen vergrendeling is.',
      terms: [
        {
          term: 'Vergrendelen en labelen',
          def: 'LOTO: elke energiebron afsluiten en vastzetten met een slot en een label met je naam, zodat een machine niet kan starten.',
        },
        {
          term: 'Noodstop',
          def: 'De rode knop op een gele achtergrond die een machine stopt en ingedrukt blijft tot hij bewust gereset wordt.',
        },
        {
          term: 'Scheidingspunt',
          def: 'De schakelaar of afsluiter waar een energiebron wordt afgesloten en vergrendeld.',
        },
        {
          term: 'Opgeslagen energie',
          def: 'Energie die na het scheiden achterblijft, zoals druk, veren, geladen elektronica of een opgeheven last.',
        },
        {
          term: 'Energieloos',
          def: 'De bewezen toestand voordat het werk begint: een startpoging doet niks, metingen en manometers staan op nul.',
        },
        {
          term: 'Groepsslotkast',
          def: 'Een kast met de sleutels van de scheidingssloten, waar elke werker een persoonlijk slot op hangt.',
        },
      ],
    },
    {
      id: 'eng.safety.nen3140',
      gist: 'Spanning zie je niet: alleen wie schriftelijk is aangewezen werkt aan een installatie, en als consultant ben je leek en raak je niets aan.',
      title: 'Elektrisch werk: rollen, en waarom jij nergens aankomt',
      pre: [
        {
          q: 'Tijdens een bezoek nodigt een engineer je uit om een kast in een laagspanningsinstallatie (tot 1.000 V wisselspanning) open te doen en naar de bedrading te kijken. Wat doe je?',
          options: ['Hem zelf opendoen, de engineer staat er immers bij', 'Hem opendoen, met isolerende handschoenen aan', 'Hem opendoen zodra de hoofdschakelaar uit staat', 'Bedanken: een aangewezen persoon opent hem, jij kijkt'],
          answer: 'Bedanken: een aangewezen persoon opent hem, jij kijkt',
          why: 'Handschoenen of een uitgeschakelde hoofdschakelaar maken je niet vakbekwaam of aangewezen. Jouw werk is kijken en vragen, niet aanraken.',
        },
      ],
      parts: [
        {
          id: 'norms',
          title: 'De normen en waarom',
          teach: [
            'Je ziet, hoort en ruikt niet of een geleider onder spanning staat. NEN 3140 is de Nederlandse norm voor veilige bedrijfsvoering van en werken aan laagspanningsinstallaties: tot 1.000 V wisselspanning (zoals uit het stopcontact) of 1.500 V gelijkspanning. NEN 3840 doet hetzelfde daarboven, voor hoogspanning.\n\nBeide bouwen op de Europese NEN-EN 50110. De wettelijke plicht komt uit het Arbobesluit; deze normen volgen is de geaccepteerde manier om daaraan te voldoen.',
          ],
          why: ['Elektriciteit geeft geen waarschuwing: een geleider onder spanning ziet er hetzelfde uit als een spanningsloze. Daarom regelt een norm wie wat mag doen, in plaats van het aan ieders inschatting te laten.'],
          simpler: ['Denk aan een rustige rivier met een sterke stroming onder het oppervlak. Vanaf de kant zie je de trek niet, dus een regel houdt mensen uit het water tot iemand die de rivier kent heeft gekeken. Zo is het met elektriciteit: je ziet niets, dus regels bepalen wie erbij mag.'],
          ask: ['r0'],
        },
        {
          id: 'roles',
          title: 'De vier rollen',
          teach: [
            'De rollen. De installatieverantwoordelijke (IV) is verantwoordelijk voor de veilige bedrijfsvoering van de installatie en geeft toestemming voordat er gewerkt wordt. De werkverantwoordelijke (WV) leidt één bepaalde klus ter plaatse.\n\nEen vakbekwaam persoon (VP) heeft de opleiding en ervaring om de elektrische risico’s van het werk te beoordelen. Een voldoende onderricht persoon (VOP) heeft genoeg instructie gehad voor bepaalde, afgebakende taken. Alle anderen zijn leek (layperson; in EN 50110: ordinary person).',
          ],
          why: ['Een rol koppelt verantwoordelijkheid aan een plek: wie de hele installatie overziet, wie de klus leidt en wie het werk doet. Zo weet iedereen bij een probleem bij wie je moet zijn.'],
          simpler: [
            'Denk aan een theaterproductie. Het theater beslist of er gespeeld mag worden, de regisseur leidt de avond ter plekke, de lichttechnicus mag aan de lichtinstallatie werken en een figurant staat alleen op het podium. Iedereen heeft een eigen taak en toestemming.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'appointment',
          title: 'De schriftelijke aanwijzing',
          teach: [
            'De aanwijzing (written appointment) telt. De werkgever wijst iedereen schriftelijk aan, voor een rol en een reikwijdte. Kunde alleen geeft je niet het recht om aan een installatie te werken; de schriftelijke aanwijzing wel.\n\nIn de aanwijzing staat wat iemand mag doen, en aan welke installaties. Vraag vóór elk werk in de buurt van een installatie: wie is hier de IV, en wie is de WV voor deze klus?',
          ],
          why: ['Kunde is van buiten moeilijk te beoordelen. Een schriftelijke aanwijzing legt vast wie wat mag, zodat niemand op een gevoel of ervaring aan een installatie begint.'],
          simpler: ['Denk aan duiken. Je kunt goed zwemmen, maar zonder brevet krijg je geen fles gevuld. Het brevet zegt tot welke diepte je mag. Een aanwijzing doet hetzelfde voor installaties: wat je kunt, staat los van wat je mag.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'layperson',
          title: 'Jij als leek',
          teach: [
            'Als consultant ben je een leek. Je gaat alleen een schakelruimte of station in met een aangewezen persoon, je staat waar hij zegt, en je komt nergens aan: geen deuren, geen schakelaars, geen kappen, geen uitgeschakelde automaat (de schakelaar die bij een fout vanzelf afslaat) terugzetten.\n\nDat is geen bescheidenheid; zo voorkom je elektrocutie en vlambogen. Een vlamboog (arc flash) is een explosie van gloeiend hete lucht als stroom door de lucht overspringt. Je waarde zit in je vragen, niet in je handen.',
            'In de praktijk zie je de naam van de IV op de deur, afgesloten schakelruimtes, isolerende matten en vlamboogwerende kleding.\n\nWat vaak misgaat: een aanwijzing die verlopen is of nooit bestond, een VOP die storingen zoekt waar een VP voor nodig is, en een automaat die wordt teruggezet zonder te vragen waarom hij afsloeg. Deskundigen discussiëren over hoe ver een VOP mag gaan en hoe vaak je bijschoolt; veel bedrijven herzien aanwijzingen om de paar jaar.\n\nEen scherpe vraag: “Wie is hiervoor aangewezen, en voor welke installatie?”',
          ],
          why: [
            'Een leek kan de gevaren niet inschatten, en spanning of een vlamboog kan ook treffen wie niets aanraakt. Je veiligheid zit dus in afstand en een begeleider, niet in voorzichtigheid.',
            'Papier en praktijk lopen uiteen: aanwijzingen verlopen, taken groeien, en niemand merkt het tot er iets misgaat. Daarom vraag je bij elk werk wie nu echt is aangewezen.',
          ],
          simpler: [
            'Denk aan een bezoek aan een glasblazerij. Je staat achter de lijn die de glasblazer aanwijst, raakt niets aan en stelt vragen als de oven dicht is. Je bent er om te leren, niet om mee te blazen.',
            'Denk aan een sportschoolpas die vorig jaar is verlopen. De pas zit nog in je portemonnee en de poort gaat misschien nog open, maar je hebt er eigenlijk geen recht meer op. Een verlopen aanwijzing werkt hetzelfde.',
          ],
          ask: ['r4', 'c1'],
        },
        {
          id: 'example',
          title: 'Meelopen bij een kabelreparatie',
          example: {
            kind: 'worked',
            text: 'Een consultant bij een netbeheerder wil de tijd opnemen van een kabelreparatie bij een netstation, een klein gebouwtje waar het middenspanningsnet wordt geschakeld en omlaag getransformeerd. Een dag van tevoren vraagt ze de planner wie de WV van de klus is en belt ze hem: mag ze meekijken, en wat heeft ze nodig?\n\nOp de dag zelf, bij het netstation, geeft de WV de consultant haar instructie: ze blijft buiten het afgezette gebied, draagt de helm en de vlamboogwerende kleding die hij haar geeft, en komt nergens aan. De ploeg schakelt de kabel vrij, vergrendelt hem, meet dat hij spanningsloos is en aardt hem (verbindt hem met aarde, zodat spanning die per ongeluk terugkomt naar de aarde wegvloeit en niet door iemand heen) volgens een schakelprogramma dat de IV heeft goedgekeurd. Zij noteert tijden en stelt haar vragen in de pauzes, niet tijdens het schakelen.',
            split: 'Op de dag zelf, bij het netstation, geeft de WV de consultant haar instructie:',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Wie is de WV op deze klus? Dan vraag ik hem waar jij kunt staan.”',
      recall: [
        {
          q: 'Welke norm gaat in Nederland over de veilige bedrijfsvoering van hoogspanningsinstallaties, boven 1.000 V wisselspanning?',
          options: ['NEN 3140', 'NEN 3840', 'NEN 1010', 'VCA'],
          answer: 'NEN 3840',
          why: 'NEN 3140 gaat over laagspanning tot 1.000 V wisselspanning; NEN 3840 over hoogspanning daarboven. NEN 1010 gaat over het ontwerpen en aanleggen van laagspanningsinstallaties.',
        },
        {
          q: 'Wie leidt een bepaalde elektrotechnische klus ter plaatse?',
          options: ['De installatieverantwoordelijke (IV)', 'De werkverantwoordelijke (WV)', 'De voldoende onderricht persoon (VOP)', 'De veiligheidskundige'],
          answer: 'De werkverantwoordelijke (WV)',
          why: 'De IV is verantwoordelijk voor de installatie als geheel; de WV leidt het werk op de plek waar het gebeurt.',
        },
        {
          lintOk: 'VCA is the safety certificate most contractors hold, so it is easily taken for an electrical appointment.', q: 'Een monteur is vakkundig, maar heeft geen schriftelijke aanwijzing van de werkgever voor deze installatie. Mag hij er als VP, vakbekwaam persoon, aan werken?',
          hint: 'Vakkundig zijn en een rol hebben zijn twee dingen. Wie geeft de rol, en hoe leg je die vast?',
          options: ['Ja: kunde en ervaring zijn wat uiteindelijk telt', 'Nee: hij heeft de schriftelijke aanwijzing nodig', 'Ja, als een collega schriftelijk bevestigt dat hij vakkundig is', 'Ja, als hij een geldig VCA-diploma heeft'],
          answer: 'Nee: hij heeft de schriftelijke aanwijzing nodig',
          why: 'De aanwijzing maakt hem VP voor dat werk, niet zijn kunde alleen.',
        },
        {
          q: 'Bij elektrotechnisch werk kan iemand VP (vakbekwaam persoon) of VOP (voldoende onderricht persoon) zijn. Wat is het verschil?',
          hint: 'V staat voor vakbekwaam of voor voldoende onderricht. Wat verwacht je van een vakman, en wat van iemand met alleen instructie?',
          options: ['Een VOP heeft meer ervaring dan een VP en mag meer', 'Een VP beoordeelt de risico’s; een VOP doet vaste taken', 'Het zijn twee namen voor dezelfde rol in een andere norm', 'Een VP werkt aan hoogspanning, een VOP aan laagspanning'],
          answer: 'Een VP beoordeelt de risico’s; een VOP doet vaste taken',
          why: 'Een VOP doet een vaste taak goed; een VP kan een situatie beoordelen die niet standaard is.',
        },
        {
          q: 'Je bent bij een netstation, een gebouwtje waar stroom wordt geschakeld, om schakeltijden op te nemen. In de pauze is de schakelruimte leeg en de deur staat open. Wat doe je?',
          options: ['Even naar binnen kijken, er wordt nu toch niet geschakeld', 'Met je helm op naar binnen lopen om een paar foto’s te maken', 'Buiten blijven en je vragen aan de werkverantwoordelijke stellen', 'De deur van de schakelruimte dichtdoen, zodat niemand naar binnen kan'],
          answer: 'Buiten blijven en je vragen aan de werkverantwoordelijke stellen',
          why: 'Als leek kom je niets aan en ga je alleen met een aangewezen persoon naar binnen. Ook een deur sluiten is aanraken: meld de werkverantwoordelijke dat hij openstaat. Jouw waarde zit in je vragen.',
        },
        {
          q: 'Een ploeg wil aan een verdeelkast beginnen. De werkverantwoordelijke (WV), die de klus leidt, is er. Niemand heeft aan de installatieverantwoordelijke (IV) gevraagd of de installatie is vrijgegeven. Wat klopt?',
          options: ['Dat is in orde: de WV leidt het werk en dat is voldoende', 'De IV geeft toestemming voordat er gewerkt wordt, dus die vraag ontbreekt', 'De VOP uit de ploeg kan zelf besluiten dat de installatie vrij is', 'Een leek in de ploeg kan de toestemming geven'],
          answer: 'De IV geeft toestemming voordat er gewerkt wordt, dus die vraag ontbreekt',
          why: 'De IV is verantwoordelijk voor de installatie en geeft toestemming. De WV leidt de klus ter plaatse, maar beslist niet of de installatie vrij is.',
        },
      ],
      practice: [
        {
          q: 'NEN 3140 regelt wie wat mag bij elektrotechnisch werk, met vier rollen. Wat doet elke rol?',
          kind: 'match',
          pairs: [
            ['IV', 'Verantwoordelijk voor de veilige bedrijfsvoering van de installatie'],
            ['WV', 'Leidt één bepaalde klus ter plaatse'],
            ['VP', 'Beoordeelt zelf de elektrische risico’s van het werk'],
            ['VOP', 'Doet afgebakende taken na instructie'],
          ],
          why: 'IV is de installatieverantwoordelijke, WV de werkverantwoordelijke, VP de vakbekwame en VOP de voldoende onderrichte persoon. De IV kijkt naar de installatie, de WV naar één klus, een VP beoordeelt zelf, een VOP werkt binnen een afgebakende taak.',
        },
        {
          q: 'Wat mag je als consultant en leek in een schakelruimte doen?',
          kind: 'all',
          options: ['Een uitgeslagen automaat terugzetten', 'Staan waar de aangewezen persoon zegt', 'Meelopen met een aangewezen persoon', 'Een kast openen als de hoofdschakelaar uit staat', 'Vragen stellen in de pauzes'],
          answers: ['Staan waar de aangewezen persoon zegt', 'Meelopen met een aangewezen persoon', 'Vragen stellen in de pauzes'],
          why: 'Een leek komt nergens aan: geen deuren, schakelaars, kappen of automaten. Meelopen, op de aangewezen plek staan en vragen stellen mag wel.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant valt een lijn stil omdat een automaat in een verdeelkast, de kast die de stroom over de machines verdeelt, is afgeslagen. De productiemanager heeft haast en zegt tegen jou: “Jij staat ernaast. Zet hem even terug, dat doet iedereen.”',
        ask: 'Wat doe je?',
        model: 'Ik zou er niet aankomen. Ik zou zeggen: “Daar ben ik niet voor aangewezen, en een automaat slaat niet voor niks af. Wie is de elektricien van dienst?” Dan help ik die persoon zo snel mogelijk te vinden. Achteraf zou ik voorstellen te kijken waarom de automaat afslaat en wie er per dienst voor is aangewezen, zodat de productie de volgende keer niet zo lang hoeft te wachten.',
        rubric: ['Weigert de kast aan te raken', 'Benoemt dat een afgeslagen automaat een oorzaak heeft en een aangewezen persoon vraagt', 'Helpt de juiste persoon te vinden en stelt een structurele oplossing voor'],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit wie wat doet bij elektrisch werk volgens NEN 3140, en wat een leek mag.',
      terms: [
        {
          term: 'IV',
          def: 'Installatieverantwoordelijke: verantwoordelijk voor de veilige bedrijfsvoering van de installatie en geeft toestemming voor werk eraan.',
        },
        {
          term: 'WV',
          def: 'Werkverantwoordelijke: leidt één bepaalde klus ter plaatse.',
        },
        {
          term: 'VP',
          def: 'Vakbekwaam persoon: heeft de opleiding en ervaring om de elektrische risico’s van het werk te beoordelen.',
        },
        {
          term: 'VOP',
          def: 'Voldoende onderricht persoon: genoeg geïnstrueerd om bepaalde, afgebakende elektrische taken veilig te doen.',
        },
        {
          term: 'Leek',
          def: 'Iedereen zonder elektrotechnische aanwijzing: gaat alleen mee met een aangewezen persoon en komt nergens aan.',
        },
        {
          term: 'Aanwijzing',
          def: 'De schriftelijke aanwijzing door de werkgever voor een rol, zoals VP of WV, voor bepaalde werkzaamheden en installaties.',
        },
      ],
    },
    {
      id: 'eng.safety.permit',
      gist: 'Een werkvergunning legt het plan voor risicovol, niet-routinematig werk vast; fouten ontstaan bij overdracht en afsluiten, en hij vervangt de LMRA niet.',
      title: 'De werkvergunning',
      pre: [
        {
          lintOk: 'A heavy mould change is risky but routine work: it tests that a permit is for non-routine work.', q: 'Voor welke klus in een fabriek is het meest waarschijnlijk een schriftelijke werkvergunning nodig?',
          options: ['Lassen naast een tank waar brandbare vloeistof in zat', 'Een zware matrijs wisselen volgens de vaste werkwijze', 'Een vastloper op de band verhelpen met slot en label', 'Een pallet verplaatsen met de reachtruck op de vaste route'],
          answer: 'Lassen naast een tank waar brandbare vloeistof in zat',
          why: 'Heet werk bij brandbare resten is niet-routinematig en kan brand of een explosie veroorzaken, en daar zijn vergunningen precies voor. Een vaste wissel en een vastloper zijn ook niet zonder risico, maar hebben een eigen vaste procedure.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Wat een werkvergunning is',
          teach: [
            'Een werkvergunning is een schriftelijk systeem voor niet-routinematig werk met een hoog risico. Heet werk: lassen, slijpen, snijden, alles wat vonken of vuur geeft. Een besloten ruimte: een afgesloten ruimte met een smalle toegang, zoals een tank of een put, waar de lucht dodelijk kan worden. Ook werken op hoogte, leidingen of vaten met procesvloeistof openen, en graven bij kabels.\n\nHij zorgt dat de gevaren bekend zijn, het gebied klaar is, en iedereen weet wie de leiding heeft.',
            'Wat er op een werkvergunning staat: de precieze klus en plek; de gevaren; de scheidingen, met verwijzing naar de vergrendeling; metingen die moeten gebeuren, zoals een gasmeting voordat iemand een tank in gaat; de PBM; hoe lang hij geldig is; en handtekeningen.\n\nDe afgever, vaak van de operatie, gaat over het gebied en bevestigt dat het klaar is. De houder, meestal de ploegleider, neemt de vergunning aan, geeft zijn ploeg instructie en houdt de vergunning bij de klus.',
          ],
          why: [
            'Niet-routinematig werk met een hoog risico kent geen vaste gewoonte die fouten vangt. Een vergunning dwingt iemand om vooraf alle gevaren op te schrijven.',
            'Een vergunning legt twee kanten vast: wie over het gebied gaat en wie het werk doet. Omdat beiden tekenen, controleert de afgever de plek en kent de houder de grenzen.',
          ],
          simpler: [
            'Denk aan een schaatsbaan op natuurijs. Voor dagelijks gebruik weet iedereen wat kan. Voor een evenement op een nieuwe plek is een vergunning nodig waarop staat waar het ijs sterk genoeg is en wie toezicht houdt.',
            'Denk aan het huren van een feestzaal. De eigenaar laat zien welke ruimte klaar is en wat niet mag, en de huurder tekent voor het gebruik en neemt de afspraken door met de gasten.',
          ],
          ask: ['r0', 'r3'],
        },
        {
          id: 'handover',
          title: 'Overdracht en afsluiten',
          teach: [
            'Bij overdracht en afsluiten gaat het mis. Bij een dienstwissel wordt de vergunning persoonlijk overgedragen. Is het werk klaar, dan geeft de houder hem terug, controleert de afgever het gebied, en pas dan gaan de scheidingen eraf.\n\nOp Piper Alpha, een olieplatform in de Noordzee, kwamen in 1988 167 mensen om. Een pomp werd gestart terwijl zijn veiligheidsklep voor onderhoud was verwijderd en de opening alleen met een losse blindflens, een platte afdekplaat, was dicht; de vergunning daarvoor was bij de dienstwissel niet doorgegeven.',
          ],
          why: ['Informatie gaat verloren op het moment dat de ene persoon weggaat en de andere nog niet alles weet. Een vergunning die niet persoonlijk wordt overgedragen, laat een open gevaar achter zonder dat de nieuwe ploeg het ziet.'],
          simpler: ['Denk aan een estafette. Het stokje wordt in de hand van de volgende loper gelegd en niet op de grond gegooid. Valt het ertussen, dan weet niemand meer wie de race loopt. Zo hoort ook een vergunning te worden overgegeven.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'watch',
          title: 'Naast de LMRA, brandwacht en afstemming',
          teach: [
            'Een werkvergunning vervangt de LMRA niet: de vergunning legt het plan vast, de LMRA checkt het ter plaatse.\n\nNa heet werk blijft een brandwacht, iemand die alleen op brand let, tijdens het werk en een vastgestelde tijd erna, omdat vonken onzichtbaar kunnen smeulen en later opvlammen. De bedrijfsregel bepaalt hoe lang.\n\nKlussen in hetzelfde gebied moeten op elkaar worden afgestemd. Twee vergunningen die elk kloppen, kunnen samen een gevaar opleveren, zoals lassen naast een tank die iemand anders opent.',
          ],
          why: ['Een vergunning is een plan op papier, de LMRA de laatste check op de plek. Vonken kunnen onzichtbaar smeulen, en twee op zichzelf goede vergunningen kunnen samen een gevaar vormen.'],
          simpler: ['Denk aan een kampvuur dat is uitgemaakt. De vlammen zijn weg, maar onder de as kan de gloed nog zitten. Daarom blijft iemand kijken en gaat er water overheen. Na heet werk hoort iemand ook nog een tijd te kijken.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'floor',
          title: 'Waar het in de praktijk misgaat',
          teach: [
            'Wat je ziet: een vergunningenbord of -scherm in de controlekamer, een kort dagelijks vergunningenoverleg, een kopie van elke vergunning bij de klus.\n\nWat vaak misgaat: tekenen zonder het gebied te lopen, gekopieerde tekst die niet bij de klus past, en zoveel vergunningen dat niemand ze nog leest. Deskundigen discussiëren over digitale vergunningen: sneller en beter te volgen, maar de rondgang kan krimpen tot een klik.\n\nEen scherpe vraag: “Wie heeft het gebied gelopen voordat hij tekende, en welke vergunningen staan nu open?”',
          ],
          why: ['Een handtekening zonder rondgang is een belofte zonder bewijs. Het systeem faalt dus waar tekenen makkelijker wordt dan kijken, bijvoorbeeld bij gekopieerde tekst of een klik.'],
          simpler: ['Denk aan een huis kopen waarvan je alleen foto’s hebt gezien. De koopakte is getekend, maar niemand heeft naar het dak gekeken. Een vergunning die is getekend zonder rondgang geeft dezelfde schijn.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Lassen boven een aggregaat',
          example: {
            kind: 'faded',
            text: 'Heet werk bij een onderdelenfabrikant: een beugel lassen aan een stalen bordes boven een hydraulisch aggregaat, de pomp en olietank die de persen aandrijven. De afgever van productie en de ploegleider van de lassers lopen samen het gebied door.\n\nOp de vergunning staat: brandbaar materiaal weggehaald of afgedekt binnen de afstand uit de bedrijfsregel; het aggregaat afgedekt met een blusdeken; een blusser binnen handbereik; een brandwacht tijdens het werk; geldig vandaag van 8.00 tot 16.00 uur. Allebei tekenen. Om 14.30 uur is het lassen klaar en wil de ploegleider de vergunning teruggeven.',
            ask: 'Wat moet er nog gebeuren voordat de afgever de vergunning afsluit en de scheidingen op het aggregaat eraf gaan?',
            reveal: 'De brandwacht blijft de vastgestelde tijd na het lassen, omdat smeulend materiaal later kan opvlammen. De ploegleider geeft de vergunning persoonlijk terug; de afgever loopt het gebied door en controleert het, ook onder het bordes en rond het aggregaat. Pas dan sluit de afgever de vergunning af, en pas daarna gaan de scheidingen eraf en wordt het aggregaat weer gestart. Liep de klus na 16.00 uur door of over in de volgende dienst, dan wordt de vergunning verlengd of persoonlijk overgedragen, niet gewoon open gelaten.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Is de vergunning getekend, en wie is de afgever als er iets verandert?”',
      recall: [
        {
          lintOk: 'The safety specialist is the obvious but wrong person to release the area: that is the issuer.', q: 'Wie bevestigt op een werkvergunning dat het gebied klaar is voor de klus?',
          options: ['De houder, meestal de ploegleider', 'De afgever, vaak van de operatie', 'De veiligheidskundige, bij de dienststart', 'Iedereen uit de ploeg die tekent'],
          answer: 'De afgever, vaak van de operatie',
          why: 'De afgever gaat over het gebied en de scheidingen; de houder neemt de vergunning aan en geeft de ploeg instructie.',
        },
        {
          q: 'Op welke momenten gaan vergunningsystemen in een fabriek met meerdere ploegen het vaakst mis?',
          options: ['Als de vergunning wordt geprint en gekopieerd', 'Bij de dienstwissel en bij het teruggeven', 'Bij het uitdelen van de PBM aan de hele ploeg', 'In de lunchpauze, als het gebied leeg is'],
          answer: 'Bij de dienstwissel en bij het teruggeven',
          why: 'Informatie raakt kwijt tussen mensen. Piper Alpha is het klassieke voorbeeld van een vergunning die bij de dienstwissel niet werd doorgegeven.',
        },
        {
          q: 'Waarom blijft een brandwacht na heet werk nog een vastgestelde tijd?',
          options: ['Om het gebied op te ruimen voor de volgende klus', 'Omdat smeulend materiaal later kan opvlammen', 'Om de vergunning in te vullen en af te sluiten', 'Omdat de lasser na de klus even pauze nodig heeft'],
          answer: 'Omdat smeulend materiaal later kan opvlammen',
          why: 'Vonken kunnen op verborgen plekken terechtkomen en pas later een brand veroorzaken.',
        },
        {
          q: 'Welke meting staat meestal op de vergunning voordat iemand een tank in gaat?',
          options: ['Een wanddiktemeting', 'Een gasmeting', 'Een trillingsmeting', 'Een drukproef'],
          answer: 'Een gasmeting',
          why: 'In een besloten ruimte kan te weinig zuurstof zijn, of brandbaar of giftig gas, en dat zie of ruik je niet betrouwbaar.',
        },
        {
          q: 'Een afgever tekent om 7.55 uur de vergunning voor het lassen zonder het gebied te lopen: “het is dezelfde klus als gisteren”. Wat is het probleem?',
          options: [
            'De vergunning van gisteren hoeft vandaag niet te kloppen en het gebied is niet gezien',
            'De afgever moet de vergunning eerst laten medetekenen door de veiligheidskundige',
            'Een vergunning is hoogstens een dag geldig, dus die van gisteren is nu verlopen',
            'De houder, en niet de afgever, had de tekst van de vergunning moeten uitschrijven',
          ],
          answer: 'De vergunning van gisteren hoeft vandaag niet te kloppen en het gebied is niet gezien',
          why: 'Wat gisteren veilig was, kan door andere klussen of spullen vandaag anders zijn. De rondgang is wat de handtekening waarde geeft.',
        },
        {
          q: 'Twee klussen hebben elk een geldige vergunning: lassen in de hal en het openen van een leiding met oplosmiddel in dezelfde hal. Wat is het risico?',
          options: ['Niets, want beide vergunningen zijn in orde', 'De twee vergunningen moeten op één formulier worden samengevoegd', 'De brandwacht kan niet bij beide klussen tegelijk zijn', 'Samen kunnen ze een gevaar geven dat in geen van beide staat'],
          answer: 'Samen kunnen ze een gevaar geven dat in geen van beide staat',
          why: 'Klussen in hetzelfde gebied moeten op elkaar worden afgestemd. Twee vergunningen die elk kloppen, kunnen samen een nieuw gevaar vormen.',
        },
      ],
      practice: [
        {
          q: 'Bij een werkvergunning, bijvoorbeeld voor lassen of het betreden van een tank, heeft iedereen een taak. Wat doet elke rol of maatregel?',
          kind: 'match',
          pairs: [
            ['Afgever', 'Gaat over het gebied en bevestigt dat het klaar is'],
            ['Houder', 'Neemt de vergunning aan en instrueert de ploeg'],
            ['Brandwacht', 'Let alleen op brand, tijdens en na het heet werk'],
            ['Gasmeting', 'Controleert de lucht voordat iemand een tank in gaat'],
          ],
          why: 'De afgever gaat over de plek, de houder over de ploeg. De brandwacht en de gasmeting vangen gevaren die je niet ziet.',
        },
        {
          q: 'Een klus met een werkvergunning loopt ten einde. In welke volgorde gaat het afsluiten?',
          kind: 'order',
          items: ['Het werk is klaar', 'De houder brengt de vergunning persoonlijk terug', 'De afgever loopt het gebied van die vergunning na', 'De afgever sluit de vergunning, nu het gebied in orde is', 'De scheidingen (kleppen dicht, stroom eraf) gaan eraf, nu de vergunning gesloten is'],
          why: 'Pas als het gebied is gecontroleerd en de vergunning is gesloten, gaan de scheidingen eraf. Zo staat nergens iets onder spanning of druk terwijl iemand nog bezig is.',
        },
      ],
      situation: {
        scene: 'Je kijkt mee met een onderhoudsploeg bij een onderdelenfabrikant. Om 14.50 uur zegt de ploegleider: “De vergunning loopt om 15.00 uur af, maar we zijn bijna klaar. We maken het gewoon af.”',
        ask: 'Wat zeg je?',
        model: 'Het is niet aan mij om het toe te staan of te verbieden, maar ik zou hem vragen: “Zullen we de afgever bellen om hem te verlengen? Dat is een telefoontje van twee minuten.” Gaat hij toch door, dan meld ik het bij zijn leidinggevende. Een verlopen vergunning betekent dat niemand meer heeft bevestigd dat het gebied veilig is, bijvoorbeeld of er ondertussen in de buurt een andere klus is begonnen.',
        rubric: ['Accepteert niet dat er op een verlopen vergunning wordt doorgewerkt', 'Stelt de snelle, juiste route voor: de afgever verlengt hem', 'Legt uit wat een verlopen vergunning niet meer garandeert'],
      },
      sayIt: 'Leg een nieuwe consultant in 60 seconden uit wat een werkvergunning is en waar het meestal misgaat.',
      terms: [
        {
          term: 'Werkvergunning',
          def: 'Schriftelijke toestemming voor niet-routinematig werk met een hoog risico, met gevaren, scheidingen, metingen, geldigheid en handtekeningen.',
        },
        {
          term: 'Heet werk',
          def: 'Lassen, slijpen of snijden: werk dat vonken of vuur geeft en brand kan veroorzaken.',
        },
        {
          term: 'Besloten ruimte',
          def: 'Een afgesloten ruimte met een smalle toegang, zoals een tank, waar te weinig zuurstof of giftig of brandbaar gas kan zijn.',
        },
        {
          term: 'Afgever',
          def: 'Degene, vaak van de operatie, die over het gebied gaat, bevestigt dat het klaar is en de vergunning afsluit.',
        },
        {
          term: 'Houder',
          def: 'Degene, meestal de ploegleider, die de vergunning aanneemt, de ploeg instructie geeft en hem na afloop teruggeeft.',
        },
        {
          term: 'Brandwacht',
          def: 'Iemand die tijdens heet werk en een vastgestelde tijd erna alleen op brand let.',
        },
      ],
    },
    {
      id: 'eng.safety.arcflash',
      gist: 'Volgens het model van IEEE 1584 is vlamboogenergie ruwweg evenredig met de boogduur, dus snellere beveiliging helpt; spanningsloos werken gaat vóór vlamboogkleding (PBM).',
      title: 'Vlambogen en werken bij spanningvoerende delen in het station',
      pre: [
        {
          lintOk: 'A thicker suit is the measure most people reach for; it protects the person and leaves the energy unchanged.', q: 'Welke verandering verlaagt de invallende energie van een mogelijke vlamboog bij een veld het meest?',
          options: ['Een dikker brandwerend pak voor de bediener', 'Een isolerende mat voor de bediener', 'Een kortere klus bij het open veld', 'Snellere beveiliging die eerder afschakelt'],
          answer: 'Snellere beveiliging die eerder afschakelt',
          why: 'Een pak beschermt de persoon, maar laat de energie zoals hij is. Een mat helpt tegen een schok, en een kortere klus verkleint alleen de kans. Een kortere boogduur betekent minder vrijkomende energie.',
        },
      ],
      parts: [
        {
          id: 'energy',
          title: 'Invallende energie en boogduur',
          teach: [
            'Een vlamboog (arc flash) is stroom die door de lucht overspringt. In een fractie van een seconde geeft hij hitte, licht, druk en gesmolten metaal af. Het gevaar meet je als invallende energie (incident energy): de hitte die op een bepaalde werkafstand bij iemand aankomt, in calorieën per vierkante centimeter (cal/cm²).\n\nOngeveer 1,2 cal/cm² op de blote huid geldt als de drempel voor het begin van een tweedegraads brandwond. Vlamboogstudies volgen vaak de Amerikaanse IEEE 1584 en NFPA 70E, als onderdeel van de risicobeoordeling.',
            'Twee dingen bepalen de invallende energie: de kortsluitstroom die de boog voedt, en hoe lang hij duurt tot de beveiliging afschakelt. In het model van IEEE 1584 groeit de energie ruwweg evenredig met de boogduur: halveer de afschakeltijd en je halveert ruwweg de energie.\n\nDaarom werkt snellere beveiliging zo goed: een vlamboogrelais dat het licht ziet, of een onderhoudsinstelling die de beveiliging sneller maakt zolang er mensen werken. De vlambooggrens (arc flash boundary) is de afstand waarop de energie tot 1,2 cal/cm² is gezakt.',
          ],
          why: [
            'Een vlamboog stuurt in een fractie van een seconde veel energie als hitte de ruimte in. Hoeveel een persoon ervan ontvangt, hangt af van de afstand, daarom wordt het gevaar op werkafstand gemeten.',
            'De boog geeft warmte zolang de stroom door de lucht loopt. Hoe sneller de beveiliging afschakelt, hoe minder energie er vrijkomt.',
          ],
          simpler: [
            'Denk aan een kachel waar je dichtbij of verder weg zit. Zit je dichtbij, dan voel je de warmte op je huid en kun je verbranden. Op afstand merk je het nauwelijks. Bij een vlamboog wordt de hitte daarom gemeten op de plek van de werker.',
            'Denk aan zonnebrand. Hoe langer je in de zon ligt, hoe meer straling je ontvangt. Een parasol of snel naar binnen gaan verkleint de dosis. Een snelle beveiliging werkt zo bij een vlamboog.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'clothing',
          title: 'Kleding is de laatste lijn',
          teach: [
            'Vlamboogwerende kleding (arc-rated clothing) heeft een waarde in cal/cm², uit stoftesten. Die moet minstens de berekende invallende energie voor de taak zijn; gewoon katoen of polyester kan vlam vatten of smelten en brandwonden erger maken. Gelaatsschermen en handschoenen hebben ook een waarde.\n\nMaar kleding is PBM, de onderkant van de strategie. Daarboven: spanningsloos werken volgens de vijf veiligheidsregels (vrijschakelen, vergrendelen, meten, aarden, afschermen), op afstand schakelen van buiten de ruimte, en installaties die een interne vlamboog binnen houden.',
          ],
          why: ['Kleding vangt energie op bij de persoon, maar de boog blijft even heftig. Maatregelen die het gevaar wegnemen of de boog voorkomen werken voor iedereen, ook voor wie geen pak draagt.'],
          simpler: ['Denk aan een helm bij een rotswand waar steentjes afbreken. De helm vangt een steen op, maar het steenvallen gaat door. Beter is de wand vastzetten met een net. De helm is wat overblijft als dat niet kan.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'zones',
          title: 'Zones rond spanning',
          teach: [
            'NEN-EN 50110 tekent zones rond spanningvoerende delen. De zone voor werken onder spanning (live working zone) ligt zo dichtbij dat je het spanningvoerende deel zou kunnen aanraken; wie erin komt, werkt onder spanning, en dat doen alleen speciaal opgeleide ploegen met speciaal gereedschap en eigen procedures. Daaromheen ligt de nabijheidszone (vicinity zone): werk daar vraagt maatregelen zoals afschermen, afstand en toezicht door een vakbekwaam persoon. De afstanden hangen af van de spanning en staan in de norm.\n\nNetbeheerders hebben daarbovenop eigen sectorregels, de BEI (Bedrijfsvoering Elektrische Installaties).',
          ],
          why: ['Hoe dichter je bij een spanningvoerend deel komt, hoe groter de kans dat je het raakt of dat er een boog ontstaat. Daarom zijn er zones met eigen regels, en alleen opgeleide mensen mogen in de binnenste.'],
          simpler: ['Denk aan een weiland met een stier. Alleen de boer, die het dier kent, stapt binnen het hek. Buiten langs het hek houd je afstand en let iemand op. Zo werken de zones om onderdelen onder spanning: binnenin de getrainde ploeg, daaromheen afstand en toezicht.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'labels',
          title: 'Labels in de praktijk',
          teach: [
            'Bij een netbeheerder zie je labels met de invallende energie op de installatie, bedienpanelen op afstand buiten de schakelruimte, en ploegen die naast de deur staan als ze schakelen. Wat vaak misgaat: een studie die niet is overgedaan na nieuwe beveiligingsinstellingen, kleding met een lagere waarde dan het label, een onderhoudsinstelling die nooit wordt aangezet. Deskundigen discussiëren over hoeveel je op de berekeningen kunt bouwen: de modellen hebben echte onzekerheid.\n\nEen scherpe vraag: “Wanneer zijn deze labels voor het laatst herberekend, en wat is er sindsdien aan de beveiliging veranderd?”',
          ],
          why: ['Een vlamboogstudie hoort bij de installatie zoals die was op het moment van de berekening. Verandert de beveiliging, dan klopt het label niet meer, en is een nieuwe berekening nodig.'],
          simpler: ['Denk aan een bagagelabel met het gewicht van je koffer. Is er sindsdien iets bijgepakt, dan klopt het label niet meer. Een vlambooglabel is net zo betrouwbaar als de berekening erachter, en die moet bij elke verandering opnieuw.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Een onderhoudsinstelling',
          example: {
            kind: 'faded',
            text: 'Een netbeheerder plant werk in een oudere 10 kV-schakelruimte. De vlamboogstudie geeft 16 cal/cm² op werkafstand met de normale beveiliging, die een fout na 0,8 s afschakelt. De ploegen hebben vlamboogwerende pakken van 12 cal/cm². Een engineer stelt een onderhoudsinstelling voor die in 0,2 s afschakelt zolang er mensen in de ruimte zijn.',
            ask: 'Hoeveel invallende energie blijft er ruwweg over met de onderhoudsinstelling, is het pak dan genoeg, en wat zou je toch eerst proberen?',
            reveal: 'De energie schaalt ruwweg met de boogduur: 16 × 0,2 ÷ 0,8 = 4 cal/cm², ruim onder de 12 cal/cm² van de pakken, al hoort een echte studie het na te rekenen. Toch is het pak de laatste verdedigingslinie. Eerste keuzes: op afstand schakelen van buiten de ruimte, of het deel spanningsloos maken volgens de vijf veiligheidsregels waar de klus dat toelaat. En de onderhoudsinstelling vraagt een procedure, zodat hij vóór het werk aan gaat en daarna terug op normaal.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Wat is de invallende energie op dit veld, en kunnen we het van buiten schakelen?”',
      recall: [
        {
          lintOk: 'A line marked for visitors is a real boundary on a switchgear floor, easily taken for the arc flash boundary.', q: 'Een ploeg werkt bij een schakelveld en wil weten tot waar een vlamboog nog een brandwond kan geven. Wat is de vlambooggrens?',
          hint: 'Het is een afstand, geen kleding en geen label. Wat moet er op die afstand nog net kunnen gebeuren met de huid?',
          options: ['Waar de energie tot zo’n 1,2 cal/cm² zakt', 'De afstand waarop de beveiliging de boog afschakelt', 'De afstand die een ploeg houdt van een spanningsloze kabel', 'De lijn op de vloer die de IV heeft aangegeven voor bezoekers'],
          answer: 'Waar de energie tot zo’n 1,2 cal/cm² zakt',
          why: 'Binnen die afstand kan iemand zonder bescherming een tweedegraads brandwond oplopen door een vlamboog.',
        },
        {
          q: 'De hitte van een vlamboog bij een schakelkast (de invallende energie) loopt ruwweg op met hoe lang de boog brandt. Een tijdelijke instelling van de beveiliging voor onderhoud schakelt een fout in een kwart van de tijd af. Wat gebeurt er met die hitte?',
          options: ['Ze wordt ruwweg een kwart van wat ze was', 'Ze blijft gelijk, want de stroom blijft gelijk', 'Ze wordt ruwweg vier keer zo groot', 'Ze verdwijnt, want de boog is korter'],
          answer: 'Ze wordt ruwweg een kwart van wat ze was',
          why: 'De energie groeit ruwweg evenredig met de boogduur, dus een kwart van de tijd geeft ruwweg een kwart van de energie. Een echte studie rekent het na.',
        },
        {
          lintOk: 'A short visit with the IV’s permission is the realistic temptation in the live working zone.', q: 'Een ploeg is niet opgeleid voor werken onder spanning. Wat mag die ploeg in de zone voor werken onder spanning, vlak bij de delen waar spanning op staat?',
          hint: 'Deze zone ligt het dichtst bij de delen. Wat zegt haar naam over het werk daar, en wat vraagt dat van mensen?',
          options: ['Er werken, zolang ze vlamboogwerende kleding dragen', 'Er werken als een vakbekwaam persoon meekijkt', 'Er even in voor een controle, als de IV het goedvindt', 'Niks: alleen opgeleide ploegen gaan erin'],
          answer: 'Niks: alleen opgeleide ploegen gaan erin',
          why: 'Wie in die zone komt, werkt onder spanning, en dat vraagt speciale opleiding, gereedschap en procedures.',
        },
        {
          q: 'Een bedrijf koopt vlamboogwerende kleding voor de ploeg bij een schakelkast. Waar hoort die kleding thuis in de arbeidshygiënische strategie, de rangorde van maatregelen?',
          options: ['Technische maatregel, want hij is getest', 'Weghalen, want hij voorkomt de brandwond', 'PBM, want het is de laatste verdedigingslinie', 'Organisatorisch, want de ploeg krijgt een instructie'],
          answer: 'PBM, want het is de laatste verdedigingslinie',
          why: 'Hij beschermt één persoon, en alleen als hij gedragen wordt en de juiste waarde heeft. Spanningsloos werken of op afstand schakelen komt eerst.',
        },
        {
          q: 'Op het label van een schakelveld staat hoeveel hitte een vlamboog daar geeft (de invallende energie), vorig jaar berekend. Sindsdien is de beveiliging anders ingesteld. Wat is nodig?',
          options: ['Niks: een label hoort jaren mee te gaan', 'Het label is voor bezoekers bedoeld, niet voor de ploeg', 'Een herberekening, want het label klopt mogelijk niet meer', 'Het pak met de hoogste waarde dragen en verder doorwerken'],
          answer: 'Een herberekening, want het label klopt mogelijk niet meer',
          why: 'De boogduur hangt van de beveiliging af. Verandert die, dan verandert de invallende energie en moet de studie opnieuw.',
        },
        {
          q: 'Een ploeg moet in de nabijheidszone van een spanningvoerend deel werken. Welke maatregelen horen daarbij?',
          hint: 'Je raakt niets aan, maar één misstap is genoeg. Wat moet er dan al geregeld zijn voordat je begint?',
          options: ['Gewoon in de zone werken, zolang je er maar op let niets aan te raken', 'Afschermen, afstand houden en toezicht door een vakbekwaam persoon', 'Vlamboogwerende kleding dragen en dan met het werk beginnen zoals gepland', 'Een bord en lint ophangen die de rand van de zone aangeven'],
          answer: 'Afschermen, afstand houden en toezicht door een vakbekwaam persoon',
          why: 'In de nabijheidszone vraagt werk om afschermen, afstand en toezicht. Alleen kleding of een bord beschermt niet tegen aanraking of een boog.',
        },
      ],
      practice: [
        {
          q: 'Bij elektrisch werk aan een schakelkast gelden een paar begrippen rond de vlamboog en de afstand. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Invallende energie', 'De hitte die op werkafstand bij iemand aankomt'],
            ['Vlambooggrens', 'De afstand waarop de energie tot 1,2 cal/cm² is gezakt'],
            ['Zone voor werken onder spanning', 'Alleen speciaal opgeleide ploegen werken hier'],
            ['Nabijheidszone', 'Werk met afschermen, afstand en toezicht'],
          ],
          why: 'De energie meet het gevaar, de vlambooggrens zegt hoe ver het reikt. De zones regelen wie waar mag werken en onder welke voorwaarden.',
        },
        {
          q: 'Een bedrijf wil mensen beschermen tegen een vlamboog en koopt vlamboogwerende kleding. Welke maatregelen zijn sterker dan die kleding? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een gelaatsscherm met een hogere waarde', 'Spanningsloos werken volgens de vijf veiligheidsregels', 'Op afstand schakelen van buiten de ruimte', 'Handschoenen met een hogere waarde', 'Installaties die een interne vlamboog binnen houden'],
          answers: ['Spanningsloos werken volgens de vijf veiligheidsregels', 'Op afstand schakelen van buiten de ruimte', 'Installaties die een interne vlamboog binnen houden'],
          why: 'Die maatregelen halen het gevaar weg of houden mensen uit de buurt. Een scherm of handschoenen horen bij de kleding en dus onderaan.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder vraagt men je de geplande onderbrekingen voor klanten korter te maken. Een idee van een teamleider: meer schakelwerk en kleine klussen in de middenspanningsruimtes doen zonder het deel spanningsloos te maken, “met onze pakken aan”. De pakken hebben een waarde van 8 cal/cm²; op sommige velden staat 25.',
        ask: 'Hoe reageer je?',
        model: 'Ik zou zeggen dat het idee zo niet kan: op de velden met 25 dekken de pakken de energie niet, en kleding is sowieso de laatste linie. Ik zou de asset- en veiligheidsengineers vragen wat de energie verlaagt of mensen op afstand houdt: schakelen op afstand, onderhoudsinstellingen, vlamboogbestendige installaties. Daarna kijken we welke klussen de onderbreking veilig korter kunnen maken, en tellen we de winst alleen voor die klussen.',
        rubric: ['Benoemt het verschil tussen de waarde van het pak en het label', 'Ziet kleding als laatste linie, niet als het plan', 'Zoekt technische opties met de juiste specialisten'],
      },
      sayIt: 'Leg een projectleider in 60 seconden uit wat invallende energie is en waarom snellere beveiliging beter is dan een dikker pak.',
      terms: [
        {
          term: 'Invallende energie',
          def: 'De hitte die een vlamboog op een bepaalde werkafstand afgeeft, in cal/cm².',
        },
        {
          term: 'Vlambooggrens',
          def: 'De afstand tot een mogelijke vlamboog waarop de invallende energie tot ongeveer 1,2 cal/cm² is gezakt.',
        },
        {
          term: 'Vlamboogwerende kleding',
          def: 'Kleding die getest is en een waarde in cal/cm² heeft tegen vlambogen; PBM, de laatste verdedigingslinie.',
        },
        {
          term: 'Werken onder spanning',
          def: 'Werk in de zone waar je spanningvoerende delen aanraakt of kunt aanraken; alleen voor speciaal opgeleide ploegen met speciaal gereedschap en eigen procedures.',
        },
        {
          term: 'Nabijheidszone',
          def: 'De zone rond de zone voor werken onder spanning, waar werk maatregelen vraagt zoals afschermen, afstand of toezicht.',
        },
      ],
    },
    {
      id: 'eng.safety.guarding',
      gist: 'Gebruik een vaste afscherming waar niemand in hoeft en een beveiligde waar mensen er regelmatig in moeten; omzeilen is niet alleen een kwestie van discipline.',
      title: 'Afschermingen en beveiligingen op machines',
      pre: [
        {
          q: 'Operators hoeven bij normaal werk nooit bij een tandwielkast te komen. Welke afscherming past het best?',
          options: ['Een vaste kap die alleen met gereedschap los kan', 'Een beveiligde deur die ze op elk moment kunnen openen', 'Een bord met “niet in de machine grijpen”', 'Tweehandenbediening op de startknop van de machine'],
          answer: 'Een vaste kap die alleen met gereedschap los kan',
          why: 'Waar niemand bij hoeft, is een vaste afscherming eenvoudig, goedkoop en lastig te omzeilen. Een bord is de zwakste maatregel.',
        },
      ],
      parts: [
        {
          id: 'guards',
          title: 'Vaste en beveiligde afscherming',
          teach: [
            'De meeste ongevallen met machines gebeuren in de gevarenzone (danger zone): waar delen bewegen, snijden, persen, intrekken of knellen. Afscherming houdt mensen eruit, of stopt de beweging voordat ze er zijn.\n\nEen vaste afscherming (fixed guard) zit zo vast dat je hem alleen met gereedschap los krijgt: een kap, een hekwerk, een gaaspaneel. Gebruik die waar niemand er bij normaal werk in hoeft. Hij is eenvoudig, goedkoop en lastig te omzeilen, en daarom de eerste keus.',
            'Waar mensen er regelmatig in moeten, gebruik je een beveiligde afscherming (interlocked guard): een deur of kap met een veiligheidsschakelaar die de gevaarlijke beweging stopt als hij opengaat, en opnieuw starten blokkeert zolang hij open is. Sommige houden de deur ook dicht tot de beweging stilstaat, voor machines die uitlopen.\n\nEen lichtscherm (light curtain), een rij lichtstralen die de machine stopt als een hand of lichaam ze onderbreekt, beveiligt een opening zonder deur. Het werkt alleen als het ver genoeg weg staat, zodat de machine op tijd stilstaat.',
          ],
          why: [
            'Een beweging die je niet ziet aankomen verwondt in een fractie van een seconde. Een vaste afscherming zorgt dat er niets te bereiken valt, zonder dat iemand eraan hoeft te denken.',
            'Waar mensen regelmatig binnen moeten, is een vaste kap in de weg en gaat hij eraf. Een schakelaar die de beweging stopt bij openen houdt de toegang vrij en de bescherming intact.',
          ],
          simpler: [
            'Denk aan het vaste gaas om de ventilator in een kantoor. Het zit met schroeven vast, je steekt er niet zomaar een vinger in en niemand hoeft eraan te denken als de ventilator draait. Zo werkt een vaste afscherming.',
            'Denk aan een wasmachine met een vergrendelde deur. Zolang de trommel draait, gaat de deur niet open, en pas als het wassen is gestopt kun je erin. Zo werkt een deur met veiligheidsschakelaar.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'twohand',
          title: 'Tweehandenbediening en de wet',
          teach: [
            'Tweehandenbediening (two-hand control) laat de operator twee knoppen tegelijk indrukken, op een vaste afstand van elkaar, om een slag te starten, dus beide handen zitten op de knoppen, niet in de pers. Het beschermt alleen wie drukt, niet een collega aan de overkant.\n\nHet Arbobesluit (hoofdstuk 7, arbeidsmiddelen) eist dat de werkgever machines veilig houdt zolang ze in gebruik zijn. Een beveiliging of noodstop scheidt de machine niet van haar energie: voor reparatie binnenin vergrendel je hem met je eigen slot en label.',
          ],
          why: ['Beide knoppen indrukken houdt beide handen van de drukker buiten de gevarenzone. Een collega aan de andere kant staat er niet bij, dus voor die blijft het gevaar bestaan.'],
          simpler: ['Denk aan een speelgoedtrein die alleen rijdt zolang je de knop op de besturing indrukt. Je eigen hand is veilig bij de besturing, maar een kind dat bij de rails staat wordt daar niet door beschermd.'],
          ask: ['r1'],
        },
        {
          id: 'defeat',
          title: 'Beveiligingen omzeilen',
          teach: [
            'Een beveiliging omzeilen (defeating; ook wel overbruggen of manipuleren) is haar buiten werking zetten: een schakelaar met tape, een reservebediening in een deurschakelaar geprikt, een overbrugd lichtscherm, een afscherming die eraf blijft. In een enquête voor de Duitse ongevallenverzekeraars (HVBG-rapport, 2006) schatten zo’n 1.000 arbeidsveiligheidsdeskundigen dat ongeveer een derde van de beveiligingen op machines werd omzeild, blijvend of af en toe.\n\nOmzeilen vertelt je bijna altijd iets: de afscherming zit het werk in de weg. Dat oplossen is een ontwerpvraag, niet alleen een kwestie van discipline.',
          ],
          why: ['Mensen omzeilen een beveiliging omdat die het werk in de weg zit, niet omdat veiligheid ze niets zegt. Zolang de reden blijft, komt de omzeiling terug, hoe vaak je ook waarschuwt.'],
          simpler: ['Denk aan een tuinhekje dat steeds openstaat omdat niemand met een kruiwagen er doorheen past. Een bordje dat het hek dicht moet, helpt niet. Een breder hek dat vanzelf dichtvalt lost het op.'],
          ask: ['r2', 'r3', 'c1'],
        },
        {
          id: 'floor',
          title: 'Wat je op de vloer ziet',
          teach: [
            'Wat je ziet: gaashekken, deuren met veiligheidsschakelaars, lichtschermen met aan elke kant een paal, en op slechte dagen een tiewrap aan een deur of een sleutel die in een schakelaar blijft zitten. Wat vaak misgaat: een afscherming die er bij elke omstelling af moet, een lichtscherm dat dichterbij is gezet om vloerruimte te winnen, een kap die met de helft van de bouten terug is gezet.\n\nEen scherpe vraag: “Hoe vaak moet deze afscherming per dienst open, en waarvoor?”',
          ],
          why: ['Een afscherming die bij elke omstelling opnieuw gedemonteerd moet worden, kost tijd en blijft dus uit. De vraag hoe vaak en waarvoor hij open moet, laat zien waar het ontwerp het werk tegenwerkt.'],
          simpler: ['Denk aan een tas waarvan de rits elke dag klemt. Een tas die openhangt deugt niet, maar bij een lastige rits geven mensen het op. Maak je de rits soepel, dan gaat hij vanzelf dicht. Een afscherming die lastig terug te plaatsen is, blijft op dezelfde manier af, dus verbeter de afscherming.'],
          ask: ['r4'],
        },
        {
          id: 'example',
          title: 'Een verpakkingsmachine',
          example: {
            kind: 'worked',
            text: 'Een verpakkingsmachine bij een levensmiddelenbedrijf. Operators halen ongeveer 12 keer per dienst een opstopping weg door een vaste kap met vier bouten te openen; om tijd te winnen ontbreken er nu twee bouten en wordt de kap met de hand eraf getild.\n\nHet team loopt de opties af. Eerst de bron: waarom loopt hij vast? Een versleten geleider veroorzaakt de meeste opstoppingen; vervangen halveert ze. Dan de afscherming: de kap wordt een beveiligde deur met scharnieren, zodat openen de machine stopt; herstarten kan pas na sluiten en resetten.\n\nResultaat: van 12 naar ongeveer 6 opstoppingen per dienst, elk in 20 seconden opgelost in plaats van twee minuten, en niemand tilt nog een kap van een draaiende machine.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Als ze de kap er steeds af halen, zit de kap in de weg. Laten we de reden oplossen.”',
      recall: [
        {
          q: 'Wat doet een beveiligde afscherming?',
          hint: 'Het is meer dan een deur: er zit een schakelaar op. Wat moet er gebeuren bij openen, en daarna?',
          options: ['Hij houdt mensen op afstand, maar de machine blijft doorlopen als hij opengaat', 'Hij waarschuwt met een zoemer als iemand dichtbij de machine komt', 'Hij stopt de beweging bij openen en blokkeert herstart', 'Hij vraagt een code in voordat de machine kan starten'],
          answer: 'Hij stopt de beweging bij openen en blokkeert herstart',
          why: 'De veiligheidsschakelaar werkt op de machine zelf, wat de operator ook doet.',
        },
        {
          q: 'Wie beschermt tweehandenbediening?',
          hint: 'Denk aan waar de handen zijn van degene die drukt, en waar die van een collega kunnen zijn.',
          options: ['Iedereen die rond de machine staat', 'De collega aan de andere kant van de pers', 'Alleen mensen met de juiste opleiding', 'Alleen de operator die de knoppen indrukt'],
          answer: 'Alleen de operator die de knoppen indrukt',
          why: 'Beide handen van die persoon zitten op de knoppen. Iedereen anders bij de pers heeft andere afscherming nodig.',
        },
        {
          lintOk: 'Muting is the permitted pause that is easily taken for a bridge; the why explains the difference.', q: 'Een lichtscherm slaat steeds aan, en iemand zet een brug in de kast zodat het de machine niet meer stopt. Hoe heet dit?',
          options: ['Een beveiliging omzeilen', 'Een storing tijdelijk repareren', 'Muting volgens ontwerp', 'Resetten na een stop'],
          answer: 'Een beveiliging omzeilen',
          why: 'Muting is een ontworpen, gecontroleerde pauze van een lichtscherm voor een vaste situatie. Een brug in de kast is omzeilen, geen reparatie: de oorzaak blijft, en de machine stopt niet meer voor een hand.',
        },
        {
          q: 'Wat vertelt een omzeilde afscherming je meestal?',
          options: ['De operators geven niks om veiligheid', 'De afscherming is te oud en moet worden vervangen', 'De afscherming zit het werk in de weg', 'De operators kennen de werking van de afscherming niet'],
          answer: 'De afscherming zit het werk in de weg',
          why: 'Mensen omzeilen afschermingen om het werk gedaan te krijgen. Los de reden op, en houd de afscherming.',
        },
        {
          q: 'Bij elke ombouw van een machine halen operators een afscherming weg, en iemand wil hen allemaal nog een keer waarschuwen. Welke vraag brengt je verder?',
          options: ['Welke operator haalt de afscherming het vaakst weg, en in welke dienst?', 'Hoe vaak moet de afscherming per dienst open, en waarvoor?', 'Wanneer zijn de operators voor het laatst getraind in het gebruik van afschermingen?', 'Hoeveel borden en waarschuwingslabels hangen er bij de machine?'],
          answer: 'Hoe vaak moet de afscherming per dienst open, en waarvoor?',
          why: 'Omzeilen vertelt dat de afscherming het werk in de weg zit. Wie dat ontwerpprobleem vindt, kan het oplossen, en dat werkt beter dan opnieuw waarschuwen. Tot die tijd geldt: afscherming eraf is machine uit.',
        },
        {
          q: 'Na een layoutwijziging is een lichtscherm bij een pers dichterbij gezet om vloerruimte te winnen. Wat is het risico?',
          options: ['De afscherming gaat sneller stuk', 'De pers stopt mogelijk te laat bij een onderbreking', 'De machine heeft meer onderhoud nodig', 'De operators moeten een langere route lopen'],
          answer: 'De pers stopt mogelijk te laat bij een onderbreking',
          why: 'Een lichtscherm werkt alleen als het ver genoeg weg staat dat de machine op tijd stilstaat. Dichterbij zetten kan de bescherming laten vervallen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke afscherming of beveiliging aan wanneer je hem kiest of wat hij doet.',
          kind: 'match',
          pairs: [
            ['Vaste afscherming', 'Waar niemand bij normaal werk in hoeft'],
            ['Beveiligde afscherming', 'Waar mensen er regelmatig in moeten'],
            ['Lichtscherm', 'Beveiligt een opening zonder deur'],
            ['Tweehandenbediening', 'Beschermt alleen wie de knoppen indrukt'],
          ],
          why: 'De keuze volgt uit hoe vaak mensen erin moeten. Een lichtscherm beveiligt een opening, tweehandenbediening beschermt alleen de drukker.',
        },
        {
          q: 'Wat zijn voorbeelden van het omzeilen van een beveiliging?',
          kind: 'all',
          options: ['Een schakelaar met tape vastzetten', 'Een lichtscherm op de berekende afstand zetten', 'Een reservesleutel in een deurschakelaar prikken', 'Een deurschakelaar volgens plan testen', 'Een lichtscherm overbruggen'],
          answers: ['Een schakelaar met tape vastzetten', 'Een reservesleutel in een deurschakelaar prikken', 'Een lichtscherm overbruggen'],
          why: 'Omzeilen is een beveiliging buiten werking zetten. Testen en op de berekende afstand plaatsen houdt haar juist werkend.',
        },
      ],
      situation: {
        scene: 'Bij een metaalbedrijf neem je de omsteltijden op van een kantbank, een machine die plaatmetaal buigt. De operator haalt bij elke omstelling, zo’n 8 keer per dienst, een zijafscherming weg en zet die terug met één bout in plaats van vier. “Die andere drie houden me alleen maar op.”',
        ask: 'Wat doe je en wat stel je voor?',
        model: 'Ik zou hem en de teamleider meteen zeggen dat de afscherming helemaal vast moet zitten voor de volgende run. Daarna zou ik de bouten als omstelprobleem behandelen: waarom moet de afscherming er überhaupt af, en kan de gereedschapswissel van voren? Is toegang echt nodig, dan kunnen onderhoud en de veiligheidskundige kijken naar een scharnierende, beveiligde afscherming. Dat lost veiligheid en omsteltijd samen op.',
        rubric: ['Laat de afscherming goed terugzetten voordat de kantbank weer draait', 'Vraagt waarom de afscherming er überhaupt af moet', 'Stelt met de juiste mensen een beveiligde of herontworpen afscherming voor'],
      },
      sayIt: 'Leg een operator in 60 seconden het verschil uit tussen een vaste afscherming, een beveiligde afscherming en een lichtscherm.',
      terms: [
        {
          term: 'Vaste afscherming',
          def: 'Een afscherming die zo vastzit dat hij alleen met gereedschap los kan, zoals een kap of een hekwerk.',
        },
        {
          term: 'Beveiligde afscherming',
          def: 'Een deur of kap met een veiligheidsschakelaar die de gevaarlijke beweging stopt als hij opengaat en herstarten blokkeert zolang hij open is.',
        },
        {
          term: 'Lichtscherm',
          def: 'Een rij lichtstralen die de machine stopt als een hand of lichaam ze onderbreekt.',
        },
        {
          term: 'Tweehandenbediening',
          def: 'Een start waarvoor twee knoppen tegelijk ingedrukt moeten worden, op een vaste afstand van elkaar; beschermt alleen wie drukt.',
        },
        {
          term: 'Beveiliging omzeilen',
          def: 'Een beveiliging buiten werking zetten, zoals een schakelaar aftapen of een afscherming eraf laten.',
        },
      ],
    },
    {
      id: 'eng.safety.machinerisk',
      gist: 'Beoordeel een machine per levensfase en per taak, en plaats een beveiliging op een gemeten stoptijd, want die ligt niet vast.',
      title: 'Risicobeoordeling van machines: ISO 12100 en stoptijden',
      pre: [
        {
          q: 'Een machine is veilig in productie, met alle afschermingen dicht. Wanneer zijn de risico’s meestal het grootst?',
          options: ['Tijdens normale productie op volle snelheid', 'Bij de overdracht tussen twee ploegen', 'In de eerste week nadat de machine is geplaatst', 'Bij instellen, schoonmaken en storingzoeken'],
          answer: 'Bij instellen, schoonmaken en storingzoeken',
          why: 'Dan staan afschermingen open, zijn mensen binnen, en staat er soms nog energie op.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'ISO 12100 en de driestappenmethode',
          teach: [
            'Voor machines is de basisnorm voor risicobeoordeling ISO 12100 (NEN-EN-ISO 12100:2010). Die legt de stappen vast: bepaal de grenzen van de machine (waarvoor, wie gebruikt hem, waar, en in welke levensfasen (phases of life)), zoek de gevaren, schat het risico, beoordeel of het aanvaardbaar is, en verlaag het.\n\nDezelfde stappen werken voor een bestaande machine op een locatie, bijvoorbeeld als een leanverandering de manier verandert waarop mensen hem gebruiken.',
            'De driestappenmethode (three-step method) van ISO 12100 zet risicoverlaging op volgorde. Eerst inherent veilig ontwerp: het gevaar weghalen of kleiner maken, zoals minder kracht, lagere snelheid, geen knelpunten. Dan beveiligen: afschermingen en beveiligingen, plus aanvullende maatregelen zoals een noodstop. Dan informatie voor gebruik: waarschuwingen, instructies en training.\n\nHet spiegelt de arbeidshygiënische strategie. Wat na alle drie overblijft is restrisico, dat de gebruiksaanwijzing moet beschrijven.',
          ],
          why: [
            'Zonder vaste stappen beoordeelt iedereen anders en blijft er iets liggen. De stappen dwingen je te bepalen waar de machine voor dient, voordat je gevaren zoekt.',
            'Een gevaar dat je wegontwerpt is weg voor iedereen en voor altijd. Een afscherming of waarschuwing werkt pas als iemand ze goed gebruikt, en blijft dus afhankelijk van gedrag.',
          ],
          simpler: [
            'Denk aan een reis plannen. Je bepaalt waar je heen gaat en met wie, zoekt wat er mis kan gaan, zoals een gesloten pas of een staking, weegt hoe erg dat is en regelt een alternatief.',
            'Denk aan een speeltuin. Het sterkst is de glijbaan lager te bouwen, zodat een val klein blijft. Daarna komt een hek rond de rand. Een bordje met oppassen is het zwakst. Wat na al die maatregelen overblijft, is het restrisico.',
          ],
          ask: ['r0', 'r1', 'c0'],
        },
        {
          id: 'phases',
          title: 'Levensfasen en taken',
          teach: [
            'In de levensfasen zit het risico verstopt: bouwen, instellen, produceren, schoonmaken, storingzoeken, onderhoud, slopen. Een machine die in productie veilig is, kan bij instellen of schoonmaken gevaarlijk zijn, met afschermingen open en mensen binnen.\n\nEen goede beoordeling vraagt per taak: wie doet het, hoe vaak, met welke afschermingen open, en met welke energie er nog op? Operators kennen die taken het best; een beoordeling die alleen aan een bureau is geschreven, mist ze.',
          ],
          why: ['Een machine is niet in elke fase hetzelfde: bij instellen en schoonmaken staan afschermingen open en zijn mensen binnen. Operators kennen die taken, dus met hen is de beoordeling pas compleet.'],
          simpler: ['Denk aan een grasmaaier. Het maaien zelf is bekend en veilig. Maar het mes vrijmaken van takken of afstellen gebeurt met de kap open en de handen vlakbij, en daar zit het gevaar. Dat doe je alleen met de motor uit en de stekker los.'],
          ask: ['r4'],
        },
        {
          id: 'stoptime',
          title: 'Stoptijd en veiligheidsafstand',
          teach: [
            'Waar een beveiliging de machine op tijd moet stoppen, volgt haar plek uit de veiligheidsafstand van ISO 13855, S = K × T + C, waarin S de afstand is, K de naderingssnelheid van een hand, T de totale stoptijd en C een toeslag. Het punt voor een beoordeling: T, de totale stoptijd (stopping time), ligt niet vast.\n\nRemmen slijten, lasten en snelheden veranderen. Voor een hand die met de 2.000 mm/s uit de norm beweegt, vraagt elke 0,1 s extra stoptijd 200 mm meer afstand.',
          ],
          why: ['Een rem remt met de tijd minder goed, dus dezelfde machine heeft later meer afstand nodig om te stoppen. Een scherm op een catalogusgetal beschermt dan op papier, niet in de praktijk.'],
          simpler: ['Denk aan een slee op een besneeuwde helling. Op verse sneeuw stop je snel, maar wordt de baan gladder, dan schuif je verder door. De afstand die vorige week genoeg was, geldt vandaag niet meer.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'measure',
          title: 'Meten in plaats van aannemen',
          teach: [
            'Wat vaak misgaat: een lichtscherm dat na een layoutwijziging dichterbij is gezet, terwijl de stoptijd groeide omdat de rem sleet. Meet de stoptijd, haal hem niet uit de catalogus; veel bedrijven controleren hem jaarlijks met een stoptijdmeter.\n\nDeskundigen discussiëren over scoremethoden voor machinerisico: er bestaan meerdere grafieken en tabellen, en die geven verschillende antwoorden. Waar het om gaat is dat de beoordeling per taak gebeurt, met de mensen die het werk doen.\n\nEen scherpe vraag: “Wanneer is deze stoptijd voor het laatst gemeten?”',
          ],
          why: ['Een afstand die ooit klopte, blijft alleen kloppen als de stoptijd even kort blijft. Meten laat zien of dat zo is; een catalogus of een oud rapport doet dat niet.'],
          simpler: ['Denk aan een badkamerweegschaal die nooit wordt geijkt. De weegschaal gaf ooit het juiste gewicht, maar na jaren wijkt ze misschien duidelijk af. Alleen opnieuw wegen met een gekeurd gewicht laat het zien.'],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Een lichtscherm en een versleten rem',
          example: {
            kind: 'worked',
            text: 'Een lichtscherm met een resolutie van 14 mm (het ziet een vinger, dus C = 0) beveiligt een kleine pers. Bij de installatie reageerde het scherm in 0,02 s en stond de pers in 0,15 s stil: samen 0,17 s. Daar hoort een afstand van 340 mm bij, en daar werd het scherm gezet.\n\nBij de jaarlijkse controle meet onderhoud een persstop van 0,22 s: de rem is versleten. De totale stoptijd is nu 0,24 s, en daar hoort 480 mm bij. Dat is nog onder 500 mm, dus de naderingssnelheid blijft gelijk.\n\nHet scherm staat nu 140 mm te dichtbij. De oplossing is de rem, niet snel het scherm verzetten: repareren, opnieuw meten, en pas dan draaien.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Gemeten stoptijd graag. De catalogus weet niks van onze rem.”',
      recall: [
        {
          q: 'ISO 12100, de norm voor veilige machines, verlaagt risico’s in drie stappen. In welke volgorde komen die?',
          options: ['Inherent veilig ontwerp, beveiligen, informatie voor gebruik', 'Beveiligen, informatie voor gebruik, inherent veilig ontwerp', 'Informatie voor gebruik, inherent veilig ontwerp, beveiligen', 'Inherent veilig ontwerp, informatie voor gebruik, beveiligen'],
          answer: 'Inherent veilig ontwerp, beveiligen, informatie voor gebruik',
          why: 'Eerst het gevaar wegontwerpen, dan afschermen wat overblijft, en pas dan waarschuwen en instrueren.',
        },
        {
          q: 'Wat is restrisico?',
          hint: 'Rest betekent wat overblijft. Waarna blijft er iets over, als je de stappen van een risicobeoordeling volgt?',
          options: ['Het risico voordat er een maatregel is genomen', 'Het risico dat de operator met een handtekening accepteert', 'Het risico van een uitgeschakelde machine', 'Het risico na de maatregelen'],
          answer: 'Het risico na de maatregelen',
          why: 'Geen machine is zonder risico. Wat overblijft, moet in de gebruiksaanwijzing staan.',
        },
        {
          q: 'Een pers krijgt een zwaardere matrijs en een hogere slagsnelheid. De rem en de plaats van het lichtscherm blijven zoals ze waren. Wat betekent dit voor de afstand van het lichtscherm?',
          options: [
            'De afstand moet opnieuw worden gecontroleerd, want dezelfde rem heeft nu langer nodig om de pers te stoppen',
            'De afstand blijft geldig, want een rem waar niets aan is gedaan stopt de pers in dezelfde tijd',
            'De afstand moet opnieuw worden gecontroleerd, want een zwaardere matrijs laat het lichtscherm trager reageren',
            'De afstand moet opnieuw worden gecontroleerd, want de hand nadert nu sneller dan de norm veronderstelt',
          ],
          answer: 'De afstand moet opnieuw worden gecontroleerd, want dezelfde rem heeft nu langer nodig om de pers te stoppen',
          hint: 'Wat heeft de wijziging met de machine gedaan, en waar is niets aan veranderd?',
          why: 'De veiligheidsafstand volgt uit de totale stoptijd, en die hangt van massa en snelheid af, niet alleen van de rem. Een zwaardere, snellere pers doet er met dezelfde rem langer over, dus de oude afstand kan te kort zijn. De handsnelheid uit de norm verandert niet met de pers; de reactietijd hangt af van het lichtscherm, niet van de matrijs.',
        },
        {
          q: 'Een lichtscherm bij een pers moet zo ver staan dat de pers stilstaat voordat een hand erbij is. Waarom meet je de stoptijd van de pers zelf, en neem je die niet uit de catalogus?',
          options: ['De catalogus geeft een gemiddelde over de machinetypen van de maker', 'De wet eist dat de leverancier hem meet', 'Remmen slijten, dus de echte tijd kan groeien', 'De catalogus noemt de reactietijd van de beveiliging, niet de stoptijd'],
          answer: 'Remmen slijten, dus de echte tijd kan groeien',
          why: 'Een langere stoptijd betekent dat de beveiliging te dichtbij kan staan om de machine op tijd te stoppen.',
        },
        {
          q: 'Een veiligheidskundige maakt de risicobeoordeling van een machine alleen aan zijn bureau. Wat mist hij waarschijnlijk?',
          options: ['Taken als instellen en schoonmaken, die operators kennen', 'Het bouwjaar en het type van de machine', 'De afmetingen van de hal waarin de machine staat', 'De leveringsvoorwaarden van de machine'],
          answer: 'Taken als instellen en schoonmaken, die operators kennen',
          why: 'Het risico zit in de taken, vooral als afschermingen open staan. Dat weet je pas als je met de mensen praat die het werk doen.',
        },
        {
          q: 'Een afdeling wil een lichtscherm bij een pers dichterbij zetten, want de vloer is krap. Wat is de eerste vraag?',
          options: ['Of de operators het met de nieuwe plek eens zijn', 'Of het scherm nog niet te oud is voor de pers', 'Wat de gemeten stoptijd is en of de afstand nog past', 'Of de nieuwe plek makkelijk schoon te houden is'],
          answer: 'Wat de gemeten stoptijd is en of de afstand nog past',
          why: 'De afstand volgt uit de echte stoptijd van nu. Zonder meting weet je niet of het scherm de pers nog op tijd kan stoppen.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van de risicobeoordeling volgens ISO 12100 in de juiste volgorde.',
          kind: 'order',
          items: ['Bepaal de grenzen van de machine', 'Zoek de gevaren', 'Schat het risico', 'Beoordeel of het aanvaardbaar is', 'Verlaag het risico'],
          why: 'Je moet eerst weten waarvoor de machine dient, dan kun je gevaren zoeken, het risico schatten, beoordelen en pas dan verlagen.',
        },
        {
          q: 'ISO 12100, de norm voor veilige machines, verlaagt risico’s in drie stappen, en er blijft iets over. Wat hoort bij elk begrip?',
          kind: 'match',
          pairs: [
            ['Inherent veilig ontwerp', 'Het gevaar wegontwerpen of kleiner maken'],
            ['Beveiligen', 'Afschermingen, beveiligingen en een noodstop'],
            ['Informatie voor gebruik', 'Waarschuwingen, instructies en training'],
            ['Restrisico', 'Wat na alle stappen overblijft'],
          ],
          why: 'De volgorde loopt van sterk naar zwak: eerst het gevaar zelf, dan beveiligen, dan informeren. Wat overblijft, beschrijft de gebruiksaanwijzing.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant wil een kaizenteam een lichtscherm op een pers 200 mm dichterbij zetten, om vloerruimte vrij te maken voor een nieuw rek. De teamleider vraagt jou de layout goed te keuren.',
        ask: 'Wat zeg je?',
        model: 'Ik zou hem nog niet goedkeuren. De plek van het scherm komt uit de veiligheidsafstand: stoptijd maal naderingssnelheid. Dichterbij kan alleen als de pers ook sneller stopt. Ik zou onderhoud vragen de stoptijd te meten en de veiligheidskundige om het na te rekenen. Past het niet, dan zoeken we de vloerruimte ergens anders, of krijgt de pers eerst een snellere rem.',
        rubric: ['Keurt het verzetten van de beveiliging niet goed zonder controle', 'Koppelt de plek aan de gemeten stoptijd', 'Haalt onderhoud en de veiligheidskundige erbij, met alternatieven'],
      },
      sayIt: 'Leg een kaizenteam in 60 seconden uit waarom je een lichtscherm niet zomaar dichterbij kunt zetten.',
      terms: [
        {
          term: 'ISO 12100',
          def: 'De basisnorm voor risicobeoordeling en risicoverlaging van machines (NEN-EN-ISO 12100:2010).',
        },
        {
          term: 'Driestappenmethode',
          def: 'De volgorde van risicoverlaging in ISO 12100: inherent veilig ontwerp, beveiligen, informatie voor gebruik.',
        },
        {
          term: 'Restrisico',
          def: 'Het risico dat overblijft nadat de maatregelen zijn genomen.',
        },
        {
          term: 'Levensfasen',
          def: 'De fasen in het leven van een machine, van bouwen en instellen tot schoonmaken, onderhoud en slopen; elke fase vraagt een eigen blik op risico.',
        },
        {
          term: 'Veiligheidsafstand',
          def: 'De minimale afstand tussen een beveiliging en het gevaarlijke punt, volgens ISO 13855: S = K × T + C.',
        },
      ],
    },
    {
      id: 'eng.safety.safetyfunction',
      gist: 'Het vereiste PL is niet genoeg: het behaalde PL volgt uit categorie, MTTFd, diagnostische dekking en maatregelen tegen gemeenschappelijke oorzaken, en validatie toont het aan.',
      title: 'Veiligheidsfuncties die houden: categorieën, PL en validatie',
      pre: [
        {
          q: 'Een deurschakelaar van een robotcel is aangesloten op de gewone PLC die ook de productie stuurt. Wat is het belangrijkste probleem?',
          options: ['De PLC is te traag om een deurschakelaar te lezen', 'Een deurschakelaar hoort op een aparte voeding te zitten', 'De PLC is niet gebouwd en getest voor veiligheid', 'Niks, zolang de PLC zelf regelmatig wordt getest'],
          answer: 'De PLC is niet gebouwd en getest voor veiligheid',
          why: 'Een veiligheidsfunctie draait op een veiligheidsrelais of veiligheids-PLC, ontworpen en getest om veilig te falen.',
        },
      ],
      parts: [
        {
          id: 'pl',
          title: 'Veiligheidsfunctie en PL',
          teach: [
            'Een veiligheidsfunctie is wat het veiligheidssysteem doet als een risico optreedt, zoals “deur open, robot stopt”. De risicograaf van ISO 13849-1 bepaalt het vereiste performance level (PLr), van PL a tot PL e, onder meer uit de ernst van het letsel. Hier gaat het om het bewijs dat wat gebouwd is dat niveau haalt.\n\nElk PL hoort bij een band voor de kans op een gevaarlijk falen per uur. PL d betekent tussen één op de tien miljoen en één op de miljoen per uur.',
          ],
          why: ['Een band voor de kans op gevaarlijk falen per uur zet het ene ontwerp naast het andere. Hoe hoger het PL, hoe kleiner die kans mag zijn, dus hoe beter de functie bij falen veilig moet blijven.'],
          simpler: ['Denk aan rookmelders. Sommige typen falen zeer zelden, andere vaker. Voor de slaapzaal van een hotel kies je het type dat het zeldzaamst faalt. Een performance level geeft dat verschil weer in een letter.'],
          ask: ['r3'],
        },
        {
          id: 'four',
          title: 'Waar het behaalde PL uit komt',
          teach: [
            'Het behaalde PL komt uit vier dingen. De categorie is de structuur: B en 1 zijn één kanaal; 2 voegt een periodieke test toe; 3 en 4 gebruiken twee kanalen, zodat één fout de functie niet wegneemt. MTTFd is de gemiddelde tijd tot een gevaarlijk falen van elk kanaal, in jaren. Diagnostische dekking (diagnostic coverage, DC) is het deel van de gevaarlijke fouten dat het systeem ontdekt. En maatregelen tegen falen door een gemeenschappelijke oorzaak (common cause failure).\n\nDe norm combineert ze in een grafiek; SISTEMA rekent het uit.',
          ],
          why: ['Een veiligheidsfunctie is zo sterk als haar zwakste kant: structuur, betrouwbaarheid, het ontdekken van fouten en bescherming tegen één oorzaak voor alles. Pas samen bepalen ze het behaalde niveau.'],
          simpler: ['Denk aan een slot op een voordeur. Hoe goed het beschermt, hangt af van de stevigheid van het slot, de kwaliteit van de scharnieren, of je merkt dat iemand heeft geprobeerd in te breken en of een kapot raam de deur ook opent.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'cat3',
          title: 'Categorie 3 en een deur',
          teach: [
            'Categorie 3 is gangbaar voor PL d: twee kanalen, en een enkele fout wordt bij of vóór de volgende vraag ontdekt waar dat redelijkerwijs kan, al kunnen sommige fouten zich ongemerkt opstapelen. Categorie 4 ontdekt fouten zo goed dat ze zich niet kunnen opstapelen.\n\nEen gangbare deur: twee schakelaars, een die opent en een die sluit als de deur opengaat, aangesloten op een veiligheidsrelais dat controleert of ze het eens zijn. Blijft één schakelaar hangen, dan ziet het relais het verschil en weigert het een herstart.',
          ],
          why: ['Met twee kanalen valt de functie niet weg als een kanaal uitvalt, en het relais ziet dat ze het niet eens zijn. Zo wordt een enkele fout opgemerkt voordat een tweede de functie echt breekt.'],
          simpler: ['Denk aan een rechtszaak waarin getuigen naast elkaar worden gehoord. Zeggen ze hetzelfde, dan gaat de zaak door. Verschillen de verhalen, dan weet de rechter dat er iets niet klopt en gaat de zaak niet verder.'],
          ask: ['r0'],
        },
        {
          id: 'validate',
          title: 'Validatie en wijzigingen',
          teach: [
            'Validatie controleert het resultaat, volgens ISO 13849-2: de veiligheidsfunctie doet wat de specificatie zegt, en het PL wordt gehaald. Daar horen fouttesten bij, bewust en gecontroleerd uitgevoerd door de validator: een draad lostrekken, een contact overbruggen, en kijken of het systeem naar een veilige toestand gaat.\n\nIEC 62061 is een alternatieve norm, met SIL (safety integrity level) in plaats van PL. Fabrieken kom je met allebei tegen; een leverancier hoort te zeggen welke hij gebruikte en de berekening te laten zien.',
            'Wat je ziet: een veiligheidsrelais of veiligheids-PLC in een eigen deel van de kast, en een validatierapport in het technisch dossier. Wat vaak misgaat: een veiligheidsfunctie die in de software is aangepast zonder nieuwe validatie, twee kanalen door één kabel die bekneld kan raken, een onderdeel vervangen door een type dat niet voor veiligheid is.\n\nDeskundigen discussiëren over de betrouwbaarheidsdata: MTTFd-waarden komen vaak uit algemene tabellen, niet uit praktijkdata.\n\nEen scherpe vraag: “Waar is het validatierapport van deze veiligheidsfunctie, en is er sindsdien iets veranderd?”',
          ],
          why: [
            'Een berekening zegt wat een ontwerp zou moeten halen; alleen een test laat zien of het zo werkt. Door fouten te veroorzaken zie je of het systeem echt in een veilige toestand valt.',
            'Een kleine aanpassing in software of kabelroute kan kanalen weer aan elkaar koppelen of een test weghalen. Het validatierapport hoort daarom bij de versie van de functie die nu draait.',
          ],
          simpler: [
            'Denk aan een brandoefening op school. Op papier is de vluchtroute in orde, maar pas als de bel echt afgaat zie je of iedereen de goede kant op loopt. Validatie is de oefening voor een veiligheidsfunctie.',
            'Denk aan een reisverzekering die gold voor de oorspronkelijke reis. Verleng je de reis of ga je naar een ander land, dan dekt de polis niet meer wat je doet. Een validatierapport geldt zo voor de versie die is getest.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'Een robotcel-deur',
          example: {
            kind: 'faded',
            text: 'Een deur van een robotcel heeft PL d nodig, volgens de risicograaf. De integrator bouwde: twee deurschakelaars, allebei op een veiligheidsrelais dat ze vergelijkt; MTTFd hoog op beide kanalen; diagnostische dekking laag (ongeveer 70%); maatregelen tegen falen door een gemeenschappelijke oorzaak als voldoende gescoord.',
            ask: 'Welke categorie is dit, haalt het waarschijnlijk PL d, en wat hoort er bij de validatie?',
            reveal: 'Twee kanalen, met een relais dat een enkele fout ontdekt, is categorie 3. In de grafiek van ISO 13849-1 haalt categorie 3 met lage DC en hoge MTTFd PL d, dus het voldoet aan het vereiste niveau, mits de maatregelen tegen een gemeenschappelijke oorzaak echt kloppen. De validatie volgens ISO 13849-2 controleert de specificatie, rekent het PL na en test fouten: één schakelaar loskoppelen, één kanaal kortsluiten, en controleren dat de robot stopt en niet herstart.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Vereist PL d, prima. Laat me nu het behaalde PL en het validatierapport zien.”',
      recall: [
        {
          q: 'Een veiligheidsfunctie stopt bijvoorbeeld een robot als de deur opengaat. De norm ISO 13849-1 deelt zulke ontwerpen in categorieën in. Welk ontwerp is categorie 3, en wat doet een enkele fout daarin?',
          options: ['Eén kanaal van beproefde onderdelen', 'Eén kanaal met een periodieke test', 'Twee kanalen; één fout neemt de functie niet weg', 'Twee kanalen waarin fouten zich niet kunnen opstapelen'],
          answer: 'Twee kanalen; één fout neemt de functie niet weg',
          why: 'Categorie 4 is die waarin fouten zich niet kunnen opstapelen; categorieën B, 1 en 2 hebben één kanaal.',
        },
        {
          q: 'Een veiligheidsfunctie, zoals een hek dat bij openen de machine stopt, heeft volgens de ontwerper een hoge diagnostische dekking. Wat is die dekking?',
          hint: 'Het woord diagnose gaat over ontdekken. Wat moet het systeem ontdekken, en bij wie?',
          options: ['Het deel van de gevaarlijke fouten dat ze zelf ontdekt', 'Het aantal veiligheidsfuncties dat op één machine draait', 'De tijd tot er een gevaarlijk falen optreedt, in jaren', 'Het deel van de machine dat achter afschermingen zit'],
          answer: 'Het deel van de gevaarlijke fouten dat ze zelf ontdekt',
          why: 'De tijd tot een gevaarlijk falen is MTTFd; diagnostische dekking gaat over fouten ontdekken.',
        },
        {
          q: 'Een aannemer past de software van een veiligheidsfunctie aan. Wat moet er gebeuren voordat de machine weer draait?',
          options: ['Een nieuwe CE-markering voor de machine', 'Een notitie in het onderhoudslogboek van de machine', 'Validatie van de aangepaste veiligheidsfunctie', 'Een proefrun van de machine onder toezicht van de veiligheidskundige'],
          answer: 'Validatie van de aangepaste veiligheidsfunctie',
          why: 'Een wijziging kan de functie of haar PL breken. Alleen een nieuwe validatie laat zien dat ze nog klopt.',
        },
        {
          q: 'Een veiligheidsfunctie krijgt een prestatieniveau (PL, van a tot e). Elk niveau hoort bij een kans per uur dat de functie gevaarlijk faalt. Welke kans hoort bij PL d?',
          options: ['Tussen één op de tienduizend en één op de honderdduizend', 'Tussen één op de honderdduizend en één op de miljoen', 'Onder één op de honderd miljoen', 'Tussen één op de tien miljoen en één op de miljoen'],
          answer: 'Tussen één op de tien miljoen en één op de miljoen',
          why: 'PL d loopt van 10⁻⁷ tot 10⁻⁶ per uur; PL e is de band daaronder, PL a de hoogste band.',
        },
        {
          q: 'Een ontwerper bewaakt een deur met één schakelaar op een veiligheidsrelais. De schakelaar faalt zelden (hoge MTTFd). Wat ontbreekt er nog voor een hoog veiligheidsniveau?',
          options: ['Een tweede kanaal met diagnostiek tegen enkele fouten', 'Een grotere kast voor het veiligheidsrelais en de bedrading', 'Een tweede deur met een zwaarder veiligheidsslot erop', 'Een extra training over veiligheidsfuncties voor de ploeg'],
          answer: 'Een tweede kanaal met diagnostiek tegen enkele fouten',
          why: 'Met één kanaal kan één fout de functie wegnemen, hoe betrouwbaar het onderdeel ook is. Twee kanalen met een controle vangen dat op.',
        },
      ],
      practice: [
        {
          q: 'Of een veiligheidsfunctie betrouwbaar genoeg is, hangt van vier dingen af. Wat betekent elk van deze begrippen?',
          kind: 'match',
          pairs: [
            ['Categorie', 'De structuur van de functie: kanalen en tests'],
            ['MTTFd', 'Gemiddelde tijd tot een gevaarlijk falen van een kanaal, in jaren'],
            ['Diagnostische dekking', 'Het deel van de gevaarlijke fouten dat het systeem ontdekt'],
            ['Gemeenschappelijke oorzaak', 'Een oorzaak die meerdere kanalen tegelijk laat falen'],
          ],
          why: 'Elk begrip is een van de vier bouwstenen van het behaalde PL. Samen bepalen ze hoe sterk de functie is.',
        },
        {
          q: 'Een veiligheidsfunctie, zoals ‘deur open, robot stopt’, moet je valideren: aantonen dat ze werkt. Welke handelingen horen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De catalogusgegevens van de leverancier overnemen', 'In de test expres een draad lostrekken', 'De machine een week zonder storing laten draaien', 'In de test expres een contact overbruggen', 'Controleren dat het systeem naar een veilige toestand gaat'],
          answers: ['In de test expres een draad lostrekken', 'In de test expres een contact overbruggen', 'Controleren dat het systeem naar een veilige toestand gaat'],
          why: 'Validatie veroorzaakt fouten en kijkt wat het systeem doet. Een catalogus of een week storingsvrij draaien bewijst niet dat de functie bij een fout veilig blijft.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsbedrijf levert de integrator van een nieuwe robotcel een dik technisch dossier op. De projectleider vraagt jou op de opleverlijst “veiligheid OK” af te vinken, want “hij heeft een CE-markering”.',
        ask: 'Wat controleer of vraag je eerst?',
        model: 'Ik ben niet degene die het veiligheidsontwerp beoordeelt, maar ik kan de goede vragen stellen. Per veiligheidsfunctie: welk PL was vereist, welk PL is behaald, en waar is het validatierapport met de fouttesten? Zijn de stoptijden ter plaatse gemeten? Ik zou onze veiligheidsengineer vragen die bladzijden te bekijken voordat iemand iets afvinkt. Een CE-markering is de verklaring van de maker, geen bewijs dat onze cel, zoals hij hier staat, is gevalideerd.',
        rubric: ['Vinkt niet af op basis van alleen de CE-markering', 'Vraagt per veiligheidsfunctie naar vereist en behaald PL en de validatie', 'Haalt een bevoegde engineer erbij om het te beoordelen'],
      },
      sayIt: 'Leg een projectleider in 60 seconden uit wat categorie, MTTFd en diagnostische dekking zeggen over een veiligheidsfunctie.',
      terms: [
        {
          term: 'Veiligheidsfunctie',
          def: 'Wat het veiligheidssysteem doet als een risico optreedt, zoals de robot stoppen als de deur opengaat.',
        },
        {
          term: 'Performance level',
          def: 'De betrouwbaarheid van een veiligheidsfunctie volgens ISO 13849-1, van PL a (laagst) tot PL e (hoogst).',
        },
        {
          term: 'Categorie',
          def: 'De structuur van een veiligheidsfunctie in ISO 13849-1, van B en 1 (één kanaal) tot 3 en 4 (twee kanalen).',
        },
        {
          term: 'MTTFd',
          def: 'Mean time to dangerous failure: de gemiddelde tijd tot een gevaarlijk falen van één kanaal, in jaren.',
        },
        {
          term: 'Diagnostische dekking',
          def: 'Het deel van de gevaarlijke fouten dat een veiligheidssysteem zelf ontdekt.',
        },
        {
          term: 'Validatie',
          def: 'Volgens ISO 13849-2, met fouttesten, nagaan dat een veiligheidsfunctie doet wat gespecificeerd is en haar PL haalt.',
        },
      ],
    },
    {
      id: 'eng.safety.modify',
      gist: 'Volgens de Machineverordening kan wie een machine substantieel wijzigt of machines tot een samenstel koppelt zelf fabrikant worden, met alle plichten van dien.',
      title: 'Oude machines, nieuwe lijnen en de Machineverordening van 2027',
      pre: [
        {
          q: 'Een fabriek koppelt twee machines met CE-markering via een transportband en één gedeelde besturing. Wat klopt?',
          options: ['De twee CE-markeringen dekken de lijn automatisch', 'De transportband heeft nu een eigen CE-markering nodig', 'De lijn heeft misschien een eigen conformiteitsbeoordeling nodig', 'CE-markering doet er niet meer toe zodra machines in gebruik zijn'],
          answer: 'De lijn heeft misschien een eigen conformiteitsbeoordeling nodig',
          why: 'Machines die gekoppeld zijn en samen worden bestuurd, kunnen een nieuw samenstel vormen, met eigen risico’s op de koppelpunten.',
        },
      ],
      parts: [
        {
          id: 'regulation',
          title: 'De Machineverordening',
          teach: [
            'Nieuwe machines die in de EU op de markt komen, hebben een CE-markering: de verklaring van de maker dat ze aan de EU-veiligheidsregels voldoen. Vanaf 20 januari 2027 vervangt de Machineverordening (EU) 2023/1230 de Machinerichtlijn 2006/42/EG; machines die daarvoor onder de richtlijn op de markt kwamen, mogen in gebruik blijven.\n\nEen verordening geldt direct, met dezelfde tekst in elke lidstaat. Ze voegt uitdrukkelijke regels toe voor software, bescherming tegen corruptie (corruption) inclusief cyberaanvallen, en machines waarvan het gedrag zich ontwikkelt, zoals met AI.',
          ],
          why: ['Een verordening geldt rechtstreeks, zonder dat elke lidstaat eigen wetgeving maakt. Daardoor gelden dezelfde eisen overal, ook voor software en cyberbeveiliging.'],
          simpler: ['Denk aan een verkeersbord dat in elk land hetzelfde betekent. Een verordening is zo’n gelijke regel voor iedereen, zonder dat elk land een eigen versie schrijft. Machines van vóór de nieuwe regel blijven onder de oude.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'oldmachines',
          title: 'Oude machines in gebruik',
          teach: [
            'Machines die al in gebruik zijn, vallen onder andere regels. De Europese richtlijn arbeidsmiddelen (2009/104/EG), in Nederland hoofdstuk 7 van het Arbobesluit, eist dat de werkgever elk arbeidsmiddel veilig houdt, hoe oud ook. Een oude pers zonder CE-markering moet toch aan de minimumeisen voldoen, vaak na een retrofit (ombouw): nieuwe afschermingen, een veiligheidsrelais, tweehandenbediening.\n\nDe vraag bij een oude machine is dus niet “heeft hij CE?”, maar “is hij veilig genoeg voor hoe we hem nu gebruiken?”',
          ],
          why: ['De werkgever is verantwoordelijk voor wat er op de vloer draait, ook als een machine oud is. Daarom telt niet of er een CE-markering op zit, maar of de machine veilig is voor het gebruik van nu.'],
          simpler: ['Denk aan een oude ladder in de schuur. Niemand vraagt of er nog een sticker op zit; je kijkt of de sporten heel zijn en de voeten grip hebben. Zo kijkt de wet naar een oude machine: is het veilig genoeg zoals je de machine nu gebruikt?'],
          ask: ['r2'],
        },
        {
          id: 'substantial',
          title: 'Substantiële wijziging',
          teach: [
            'De verordening definieert een substantiële wijziging (substantial modification): een wijziging, fysiek of digitaal, die de maker niet voorzag, die een nieuw gevaar geeft of een risico vergroot, en die nieuwe beschermende maatregelen vraagt. Wie hem uitvoert, geldt als fabrikant van de gewijzigde machine, met alle plichten: risicobeoordeling, technisch dossier, verklaring en CE-markering.\n\nDe snelheid van een robot verhogen, een functie aan een pers toevoegen of veiligheidssoftware herschrijven kan eronder vallen; een onderdeel één op één vervangen meestal niet.',
          ],
          why: ['Wie een machine verandert op een manier die de maker niet voorzag, brengt nieuwe gevaren in die de maker nooit heeft beoordeeld. Daarom neemt de uitvoerder de plichten van de maker over voor het gewijzigde deel.'],
          simpler: ['Denk aan iemand die een keukenkastje ombouwt tot trapje om op te klimmen. De timmerman die het kastje maakte, dacht niet aan klimmen. Wie het kastje zo omvormt, moet nu zelf zorgen dat het veilig is.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'assembly',
          title: 'Samenstel van machines',
          teach: [
            'Machines koppelen tot een lijn kan een samenstel van machines (assembly of machinery) opleveren: machines die zo zijn opgesteld en bestuurd dat ze samen als geheel werken. Het samenstel heeft dan een eigen conformiteitsbeoordeling nodig, meestal door wie het ontwerpt en integreert: de fabriek of haar integrator.\n\nVoor een leanconsultant is dat direct relevant. Twee machines verbinden met een transportband, een gedeelde noodstop toevoegen of er een robot tussen zetten kan losse machines met CE-markering veranderen in een nieuw samenstel dat een eigen CE-markering nodig heeft.',
            'Wat vaak misgaat: een lijn die intern is omgebouwd zonder dat iemand de rol van fabrikant neemt, de CE-verklaring van één leverancier die wordt gezien als dekking voor de hele lijn, en veiligheidssoftware die een aannemer aanpast zonder dat het wordt vastgelegd. Deskundigen en aangemelde instanties (notified bodies) discussiëren nog over waar “substantieel” precies begint; verwacht dat richtsnoeren en rechtspraak het scherper maken.\n\nEen scherpe vraag: “Wie is de fabrikant van deze lijn zoals hij er nu staat?”',
          ],
          why: [
            'Machines die samen worden bestuurd, beïnvloeden elkaar op de koppelpunten, en dat risico stond in geen van de handleidingen. Daarom heeft het geheel een eigen beoordeling nodig.',
            'Een CE-verklaring van een leverancier gaat over wat de leverancier zelf leverde. Wat de fabriek eromheen bouwt, zit daar niet in, en dus heeft niemand het geheel beoordeeld.',
          ],
          simpler: [
            'Denk aan losse legoblokken die je aan elkaar klikt tot een brug. Elk blok is stevig, maar of de brug draagt, hangt af van hoe ze samen zijn gebouwd. Wie de brug bouwt, moet de brug beoordelen.',
            'Denk aan een garantiebewijs voor een nieuwe stofzuiger. Het geldt voor het apparaat, niet voor de verkeerde slang die later is aangesloten. Een CE-verklaring van een leverancier dekt zo alleen wat die leverancier zelf maakte.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'example',
          title: 'Twee persen en een robot',
          example: {
            kind: 'faded',
            text: 'Een onderdelenfabrikant koppelt twee persen met CE-markering met een nieuwe robot die de delen ertussen verplaatst. Eén nieuwe lijn-PLC bestuurt alle drie, met één gedeeld noodstopcircuit. Het project start in 2026; de lijn gaat in maart 2027 live.',
            ask: 'Welke regels gelden bij de livegang, wie is de fabrikant, en wat moet er zijn voordat de lijn draait?',
            reveal: 'Bij de livegang in maart 2027 geldt waarschijnlijk de Machineverordening, omdat het samenstel na 20 januari 2027 in bedrijf wordt gesteld. De persen en de robot werken nu samen onder één besturing, dus de lijn is een samenstel van machines. Wie het integreert, de fabriek of de integrator zoals contractueel afgesproken, wordt de fabrikant: een risicobeoordeling van de hele lijn inclusief de overdrachtszones, een technisch dossier, een EU-conformiteitsverklaring en CE-markering voor het samenstel. Leg in het contract vast wie die rol neemt voordat het project start.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Zodra we ze koppelen, wordt iemand de fabrikant. Laten we op papier zetten wie.”',
      recall: [
        {
          q: 'Vanaf welke datum geldt de Machineverordening (EU) 2023/1230 in plaats van de Machinerichtlijn?',
          options: ['19 juli 2023', '20 januari 2024', '1 januari 2026', '20 januari 2027'],
          answer: '20 januari 2027',
          why: 'Ze trad in 2023 in werking, met een overgangstermijn tot 20 januari 2027.',
        },
        {
          q: 'Een bedrijf bouwt een machine substantieel om voor eigen gebruik. Wie geldt daarna als fabrikant van de gewijzigde machine?',
          options: ['Wie de wijziging uitvoerde', 'De oorspronkelijke maker, want die zette de CE-markering', 'De aangemelde instantie die de wijziging beoordeelt', 'De leverancier van de onderdelen die zijn vervangen'],
          answer: 'Wie de wijziging uitvoerde',
          why: 'Die persoon of dat bedrijf krijgt alle plichten van een fabrikant voor de gewijzigde machine.',
        },
        {
          q: 'Een oude pers uit 1990 heeft geen CE-markering. Wat geldt er vandaag voor in een Nederlandse fabriek?',
          options: ['Niks: een oude machine is beschermd door zijn leeftijd', 'Hij moet binnen een jaar na de audit een CE-markering krijgen', 'Hij moet vóór januari 2027 worden vervangen', 'De regels voor arbeidsmiddelen uit het Arbobesluit'],
          answer: 'De regels voor arbeidsmiddelen uit het Arbobesluit',
          why: 'Elke machine in gebruik moet aan de minimumeisen voor arbeidsmiddelen voldoen, hoe oud ook.',
        },
        {
          q: 'Een fabriek past een machine aan. Welke wijziging telt het meest waarschijnlijk als substantiële wijziging?',
          hint: 'Vergelijk per optie: ontstaat er iets gevaarlijks dat de maker niet had voorzien?',
          options: [
            'Een robot sneller zetten zodat er nieuwe afschermingen nodig zijn',
            'Een versleten motor vervangen door een identieke van dezelfde maker',
            'Een slijtdeel vervangen door een gelijkwaardig deel van een ander merk',
            'Een extra sensor plaatsen die meetwaarden van de machine logt',
          ],
          answer: 'Een robot sneller zetten zodat er nieuwe afschermingen nodig zijn',
          why: 'Dat geeft een hoger risico dat nieuwe beschermende maatregelen vraagt. Eén-op-één vervangen doet dat niet.',
        },
        {
          q: 'Een leverancier levert een robot met CE-markering en een eigen besturing aan een bestaande lijn. De fabriek vertrouwt op de CE-verklaring van de leverancier voor de hele lijn. Wat is het risico?',
          options: ['De CE-verklaring is te kort geldig voor de lijn', 'De leverancier mag geen CE-markering voeren', 'De verklaring dekt de robot, niet de hele lijn', 'De fabriek moet de robot opnieuw laten keuren'],
          answer: 'De verklaring dekt de robot, niet de hele lijn',
          why: 'Een verklaring dekt wat de leverancier zelf maakte. De koppeling met bestaande machines kan een samenstel vormen dat een eigen beoordeling nodig heeft.',
        },
        {
          q: 'Een aannemer past de veiligheidssoftware van een bestaande machine aan; aan de hardware verandert niets. Kan dit toch een substantiële wijziging zijn?',
          options: ['Nee: een wijziging telt mee zodra er iets fysieks, zoals metaal, verandert', 'Nee, software valt volledig buiten het bereik van de verordening', 'Ja, maar dan moet de aannemer zelf eerst als bedrijf CE-gemarkeerd zijn', 'Ja: ook een digitale wijziging die een nieuw gevaar geeft of een risico vergroot telt'],
          answer: 'Ja: ook een digitale wijziging die een nieuw gevaar geeft of een risico vergroot telt',
          why: 'De verordening noemt wijzigingen, fysiek of digitaal. Telt het als substantieel, dan wordt de uitvoerder fabrikant van de gewijzigde machine.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt uit welke regels gelden voor de machines in een fabriek. Wat betekent elk van deze begrippen?',
          kind: 'match',
          pairs: [
            ['Machineverordening (EU) 2023/1230', 'Vervangt de Machinerichtlijn vanaf 20 januari 2027'],
            ['Arbobesluit hoofdstuk 7', 'Houdt arbeidsmiddelen in gebruik veilig, ook oude'],
            ['Substantiële wijziging', 'Maakt de uitvoerder tot fabrikant van de gewijzigde machine'],
            ['Samenstel van machines', 'Machines die als geheel samenwerken en een eigen beoordeling vragen'],
          ],
          why: 'De verordening is de nieuwe regel voor nieuwe machines, het Arbobesluit geldt voor wat al draait, en wijzigen of koppelen kan je tot fabrikant maken.',
        },
        {
          q: 'Vanaf januari 2027 geldt de Machineverordening (EU) 2023/1230. Welke uitspraken daarover kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze verbiedt oude machines zonder CE-markering',
            'Ze geldt direct, met dezelfde tekst in de hele EU',
            'Ze is een richtlijn waaraan lidstaten eigen invulling geven',
            'Ze voegt regels toe voor software en cyberaanvallen',
            'Machines die eerder onder de richtlijn op de markt kwamen, mogen in gebruik blijven',
          ],
          answers: ['Ze geldt direct, met dezelfde tekst in de hele EU', 'Ze voegt regels toe voor software en cyberaanvallen', 'Machines die eerder onder de richtlijn op de markt kwamen, mogen in gebruik blijven'],
          why: 'Een verordening geldt rechtstreeks en voegt eisen voor software toe. Eerder verhandelde machines mogen blijven draaien, maar moeten als arbeidsmiddel veilig blijven.',
        },
      ],
      situation: {
        scene: 'Bij een levensmiddelenbedrijf biedt een leverancier aan om de snelheid van een palletiseerrobot met 30% te verhogen via een software-update, “geen hardware nodig”. Productie wil het vóór kerst live hebben.',
        ask: 'Wat vraag je voordat het live gaat?',
        model: 'Ik zou vragen of de hogere snelheid het risico verandert: stopafstanden groeien, dus het lichtscherm en de veiligheidsafstanden passen misschien niet meer. Zijn er nieuwe beschermende maatregelen nodig, dan kan het een substantiële wijziging zijn, en dan wordt iemand fabrikant met alle plichten. Ik wil dat de leverancier en onze veiligheidsengineer schriftelijk zeggen wie dat is, de afstanden narekenen en de veiligheidsfuncties valideren vóór de livegang. Kerst komt daarna.',
        rubric: ['Ziet dat een software-wijziging het risico kan veranderen', 'Brengt substantiële wijziging ter sprake en wie fabrikant wordt', 'Vraagt om narekenen en validatie vóór de livegang'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom machines koppelen of sneller zetten de fabriek tot fabrikant kan maken.',
      terms: [
        {
          term: 'CE-markering',
          def: 'De verklaring van de maker dat een machine aan de EU-veiligheidsregels voldoet.',
        },
        {
          term: 'Machineverordening',
          def: 'EU-Verordening 2023/1230, die de Machinerichtlijn vervangt vanaf 20 januari 2027.',
        },
        {
          term: 'Arbeidsmiddel',
          def: 'Elke machine, elk gereedschap of elke installatie die op het werk wordt gebruikt; de werkgever moet die veilig houden volgens hoofdstuk 7 van het Arbobesluit.',
        },
        {
          term: 'Substantiële wijziging',
          def: 'Een wijziging aan een machine, fysiek of digitaal, die de maker niet voorzag, die een nieuw gevaar geeft of een risico vergroot en nieuwe beschermende maatregelen vraagt; wie hem uitvoert, wordt fabrikant.',
        },
        {
          term: 'Samenstel van machines',
          def: 'Machines die zo zijn opgesteld en bestuurd dat ze samen als geheel werken; heeft een eigen conformiteitsbeoordeling en CE-markering nodig.',
        },
      ],
    },
    {
      id: 'eng.safety.incidents',
      gist: 'Meld bijna-ongevallen en reageer zonder schuldvraag, want straf stopt de meldingen; kijk apart naar ernstig letsel, want cijfers over licht letsel zeggen daar weinig over.',
      title: 'Bijna-ongevallen en leren zonder schuld',
      pre: [
        {
          q: 'De piramide van Heinrich uit 1931 suggereert een vaste verhouding tussen kleine en ernstige ongevallen. Wat heeft later onderzoek laten zien?',
          options: ['De verhouding klopt overal, dus minder snijwonden is minder doden', 'Kleine letsels doen er niet meer toe als je gecertificeerd bent', 'Minder kleine letsels betekent niet minder ernstige', 'Ernstige ongevallen zijn puur toeval en niet te onderzoeken'],
          answer: 'Minder kleine letsels betekent niet minder ernstige',
          why: 'Snijwonden en verstuikingen komen uit andere situaties dan vallen, beknelling of explosies. Naar de ernstige moet je apart kijken.',
        },
      ],
      parts: [
        {
          id: 'nearmiss',
          title: 'Wat een bijna-ongeval is',
          teach: [
            'Een bijna-ongeval is een gebeurtenis die schade had kunnen doen maar dat niet deed: een pallet die valt waar toevallig niemand stond. Bijna-ongevallen melden levert je gratis lessen op.\n\nDe piramide van Heinrich (1931): op elk ernstig letsel 29 lichte en 300 voorvallen zonder letsel. Bird publiceerde later 1 : 10 : 30 : 600: één ernstig letsel, 10 lichte, 30 met alleen materiële schade, 600 bijna-ongevallen.',
          ],
          why: ['Een bijna-ongeval heeft dezelfde oorzaken als een ongeval, maar kost niemand iets. Wie het meldt, krijgt de les zonder de schade.'],
          simpler: ['Denk aan een dakpan die tijdens een storm van het dak waait en naast de stoep valt. Niemand raakt gewond, maar nu weet je dat de pannen los zitten. Je krijgt de les gratis, voordat de volgende pan wel iemand treft.'],
          ask: ['r0'],
        },
        {
          id: 'sif',
          title: 'Ernstig letsel en de grenzen',
          teach: [
            'De grenzen: de verhoudingen verschillen enorm, en ernstige en dodelijke ongevallen hebben vaak andere oorzaken dan snijwonden en verstuikingen. Veiligheidsmensen noemen die SIF: serious injuries and fatalities, ernstig letsel en dodelijke ongevallen.\n\nDe BP-raffinaderij in Texas City, waar in 2005 15 mensen omkwamen bij een explosie, had goede cijfers voor persoonlijk letsel. Kijk dus apart naar wat ernstige schade kan doen: vrijkomende energie, werken op hoogte, voertuigen, falende scheidingen.',
          ],
          why: ['Licht letsel en ernstig letsel komen uit verschillende situaties, zoals snijden tegenover vallen of een explosie. Daarom zegt een laag aantal sneden niets over het risico op doden, en moet je daar apart naar kijken.'],
          simpler: ['Denk aan een huis waar zelden een glas sneuvelt. Dat zegt niets over de gasleiding in de kelder, want een lekkende leiding heeft andere oorzaken dan een glas dat uit je hand glipt. Zo’n leiding moet je apart laten keuren.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'blame',
          title: 'Leren zonder schuld',
          teach: [
            'Leren zonder schuld. Bij de meeste incidenten zijn gewone mensen betrokken in een systeem dat de fout makkelijk maakte: slecht ontwerp, tijdsdruk, onduidelijke procedures.\n\nEen just culture (James Reason, Sidney Dekker) maakt onderscheid tussen eerlijke fouten, waar je van leert, en roekeloos gedrag, dat gevolgen heeft. Straf je mensen voor melden, dan stoppen de meldingen, en blijven de risico’s.',
          ],
          why: ['Mensen die voor melden worden gestraft, houden hun mond. Dan verdwijnen de signalen waarmee je het systeem had kunnen verbeteren, terwijl de risico’s blijven.'],
          simpler: ['Denk aan een kind dat melk morst. Wordt het uitgescholden, dan veegt het de volgende plas stiekem onder de kast. Zegt de ouder bedankt en pakt een doek, dan meldt het kind de volgende plas meteen. Melk met opzet door de kamer gooien krijgt wel een gevolg.'],
          ask: ['r3'],
        },
        {
          id: 'duty',
          title: 'Meldplicht en verzuimcijfers',
          teach: [
            'De wet kent een meldplicht: de werkgever moet een arbeidsongeval met dodelijke afloop, blijvend letsel of een ziekenhuisopname direct melden bij de Nederlandse Arbeidsinspectie (Arbowet, artikel 9).\n\nDaarnaast houdt hij een lijst bij van die ongevallen en van ongevallen die tot meer dan drie werkdagen verzuim leidden. Binnen het bedrijf: maak eerst de plek veilig, ook voor jezelf, help wie gewond is, onderzoek het samen met de betrokkenen, pas het systeem aan, en deel wat je hebt geleerd.',
            'Het klassieke veiligheidscijfer is het verzuimongeval (lost-time injury): letsel waardoor iemand na de dag van het ongeval niet kan werken. Het telt schade achteraf, en je kunt het mooier maken door gewonde mensen licht werk te geven.\n\nDeskundigen pleiten ervoor ook te tellen wat schade voorkomt: gemelde bijna-ongevallen, afgeronde acties, aangepakte ernstige risico’s.\n\nEen scherpe vraag: “Welke van onze incidenten vorig jaar hadden iemand het leven kunnen kosten, en wat hebben we na elk ervan veranderd?”',
          ],
          why: [
            'De wet wil dat zware ongevallen direct bij de toezichthouder komen, zodat er snel onderzocht kan worden. Een lijst bij het bedrijf zelf houdt ook de lichtere ongevallen zichtbaar.',
            'Een cijfer dat alleen letsel achteraf telt, kan mooier worden door gewonden licht werk te geven. Tel je ook wat schade voorkomt, dan zie je het werk dat bescherming oplevert.',
          ],
          simpler: [
            'Denk aan het logboek van een schip. Elke bijzonderheid komt erin, en bij een ernstige ramp wordt de kustwacht meteen gebeld. De lichtere voorvallen blijven in het eigen boek staan, zodat de reder later kan terugzien wat er gebeurde.',
            'Denk aan een rijschool die alleen telt hoeveel leerlingen zakken. Dat meet de schade achteraf. De uren oefenen en de lessen over voorrang, die zakken juist voorkomen, staan nergens in het overzicht.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'Heftruck bij de hoek',
          example: {
            kind: 'worked',
            text: 'Bij een onderdelenfabrikant raakt een achteruitrijdende heftruck bijna een planner op de hoek van een magazijnpad. Zij meldt het. De veiligheidskundige vraagt niet “wie lette er niet op?”, maar loopt met haar en de chauffeur naar de plek.\n\nZe zien een blinde hoek; de stellingen zijn vorige maand verplaatst; en het gemarkeerde looppad gaat met een grote omweg, dus mensen nemen de kortste route. De oplossingen: een fysieke afscheiding, een gemarkeerde oversteek op de hoek, een spiegel, en het looppad langs de kortste route. De planner hoort wat er veranderd is, en de week erna komen er nog twee meldingen van bijna-ongevallen binnen.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat engineers zeggen: “Goed dat je het meldt. Laten we gaan kijken waar het gebeurde.”',
      recall: [
        {
          lintOk: 'A breakdown that stops production is the other unwanted event people report, mixed up with a near miss.', q: 'Wat is een bijna-ongeval?',
          hint: 'Kijk naar het woord bijna. Wat is er wel gebeurd, en wat net niet?',
          options: ['Een ongeval met licht letsel, zoals een snijwond', 'Iets wat schade had kunnen doen, maar dat niet deed', 'Een ongeval met schade aan spullen, maar zonder letsel', 'Een storing die de productie een uur stilzette'],
          answer: 'Iets wat schade had kunnen doen, maar dat niet deed',
          why: 'Het bevat dezelfde lessen als een ongeval, zonder dat er iemand gewond raakt. Bij een bijna-ongeval liep het net goed af; schade aan spullen telt in deze les ook als schade.',
        },
        {
          q: 'Waarom bewijzen lage cijfers voor licht letsel niet dat er geen ernstige ongevallen gaan gebeuren?',
          options: ['Omdat licht letsel per afdeling telt, ernstig letsel per site', 'Omdat ernstige ongevallen vaak andere oorzaken hebben', 'Omdat letselcijfers pas na een jaar worden bekeken', 'Omdat ernstige ongevallen niet te voorkomen zijn'],
          answer: 'Omdat ernstige ongevallen vaak andere oorzaken hebben',
          why: 'De raffinaderij in Texas City had goede cijfers voor persoonlijk letsel, en toch kwam er in 2005 een zware explosie. Ernstige risico’s vragen hun eigen aandacht.',
        },
        {
          q: 'Welk arbeidsongeval moet een werkgever in Nederland direct melden bij de Nederlandse Arbeidsinspectie?',
          options: ['Een ongeval waarbij de bedrijfshulpverlener moest helpen', 'Dood, blijvend letsel of een ziekenhuisopname', 'Een ongeval waarbij iemand een dag of langer verzuimt', 'Een ongeval met dodelijke afloop; de rest hoeft niet gemeld'],
          answer: 'Dood, blijvend letsel of een ziekenhuisopname',
          why: 'Dat is de meldplicht uit artikel 9 van de Arbowet.',
        },
        {
          q: 'Een fabriek zegt een just culture te hebben. Wat doet zo’n cultuur met fouten?',
          hint: 'Just betekent rechtvaardig. Is elke fout hetzelfde, of maakt het uit hoe iemand handelde?',
          options: ['Fouten vergeven zodat niemand zich verantwoordelijk hoeft te voelen', 'Leren van eerlijke fouten en optreden tegen roekeloosheid', 'Fouten straffen als voorbeeld voor de rest van de ploeg', 'Incidenten overlaten aan HR, die over de gevolgen beslist'],
          answer: 'Leren van eerlijke fouten en optreden tegen roekeloosheid',
          why: 'Mensen blijven melden als eerlijke fouten niet worden gestraft, terwijl roekeloos gedrag wel wordt aangepakt.',
        },
        {
          q: 'Een monteur meldt dat vorige week een gasfles bijna van een karretje viel, op een plek waar niemand stond. De ploeg wil de melding afdoen omdat er niets gebeurde. Wat is de beste reactie?',
          options: ['De melding noteren en afwachten of dit nog een keer gebeurt', 'De monteur aanspreken op waarom de fles niet beter was vastgezet', 'Samen naar het karretje lopen en kijken waarom de fles kon vallen', 'Een bericht over voorzichtig werken met gasflessen rondsturen'],
          answer: 'Samen naar het karretje lopen en kijken waarom de fles kon vallen',
          why: 'Een bijna-ongeval is een gratis les. Samen naar de plek kijken laat zien wat in het systeem de val mogelijk maakte, zonder schuldvraag.',
        },
      ],
      practice: [
        {
          q: 'Je leest over veiligheid en ongevallen. Wat hoort bij elk van deze begrippen?',
          kind: 'match',
          pairs: [
            ['Bijna-ongeval', 'Pallet valt waar niemand stond'],
            ['Piramide van Heinrich', 'Vaste verhouding uit 1931, geen natuurwet'],
            ['SIF', 'Ernstig letsel en dodelijke ongevallen'],
            ['De raffinaderij in Texas City (2005)', 'Goede letselcijfers vóór een zware explosie'],
          ],
          why: 'Een bijna-ongeval is een gratis les, de piramide is een verhouding, SIF vraagt eigen aandacht, en Texas City liet zien dat goede letselcijfers niet genoeg zeggen.',
        },
        {
          q: 'Er is in het bedrijf een incident geweest. In welke volgorde pak je het aan?',
          kind: 'order',
          items: ['Maak de plek veilig, ook voor jezelf, en help wie gewond is', 'Onderzoek met de betrokkenen wat er gebeurde', 'Pas het systeem aan op wat dat onderzoek laat zien', 'Vertel anderen wat er is aangepast en waarom'],
          why: 'Eerst de plek veilig (machine uit, stroom eraf), anders vallen er meer slachtoffers; dan meteen de gewonden. Het onderzoek doe je met wie erbij waren, want daaruit volgt wat er aan het systeem moet veranderen. Daarna deel je de les.',
        },
      ],
      situation: {
        scene: 'De plantmanager van een onderdelenfabrikant wil bij de ingang een groot scherm met “dagen zonder verzuimongeval”, en een teambonus bij 100 dagen. Hij vraagt wat jij ervan vindt.',
        ask: 'Wat adviseer je?',
        model: 'Ik zou zeggen dat ik het goed vind dat hij veiligheid zichtbaar wil maken, maar dat een bonus op dagen zonder ongeval ertoe kan leiden dat mensen niet meer melden, of gewond aan het werk blijven. Ik zou op het scherm zetten wat actief veiligheidswerk laat zien: gemelde bijna-ongevallen, afgeronde acties, en de voortgang op de ernstige risico’s zoals heftrucks en vergrendelen. En ik zou een beloning nooit aan het aantal ongevallen zelf koppelen.',
        rubric: ['Waardeert de bedoeling om veiligheid zichtbaar te maken', 'Legt uit hoe een bonus op dagen zonder ongeval incidenten kan verbergen', 'Stelt maatstaven voor die leren en ernstige risico’s laten zien'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom bijna-ongevallen ertoe doen en waarom mensen de schuld geven een bedrijf minder veilig maakt.',
      terms: [
        {
          term: 'Bijna-ongeval',
          def: 'Een voorval waarbij iemand gewond had kunnen raken maar dat niet gebeurde; een vroege waarschuwing die je gemeld wilt zien.',
        },
        {
          term: 'Piramide van Heinrich',
          def: 'Heinrichs verhouding uit 1931: 1 ernstig letsel, 29 lichte, 300 voorvallen zonder letsel; een reden om bijna-ongevallen te melden, geen natuurwet.',
        },
        {
          term: 'SIF',
          def: 'Serious injuries and fatalities: ernstig letsel en dodelijke ongevallen, die een eigen analyse vragen omdat hun oorzaken vaak anders zijn.',
        },
        {
          term: 'Just culture',
          def: 'Leren van eerlijke fouten, terwijl roekeloos gedrag wel gevolgen heeft.',
        },
        {
          term: 'Meldplicht',
          def: 'Volgens Arbowet artikel 9: dodelijk ongeval, blijvend letsel of ziekenhuisopname direct melden bij de Nederlandse Arbeidsinspectie.',
        },
        {
          term: 'Verzuimongeval',
          def: 'Een arbeidsongeval waardoor iemand na de dag van het ongeval niet kan werken; een cijfer dat schade achteraf telt.',
        },
      ],
    },
    {
      id: 'eng.safety.investigate',
      gist: 'Vraag niet wie schuld heeft maar waarom het voor de betrokkenen logisch was; “menselijke fout” is waar een onderzoek begint, niet waar het eindigt.',
      title: 'Een incident onderzoeken: verder dan “menselijke fout”',
      pre: [
        {
          q: 'Een operator raakt met zijn hand bekneld als hij een opstopping weghaalt. In het conceptrapport staat: “Oorzaak: menselijke fout. Actie: opnieuw trainen.” Wat is de grootste zwakte?',
          options: ['Het noemt geen datum waarop de actie klaar moet zijn', 'Het noemt de operator in plaats van het machinetype', 'Het is te snel na het incident geschreven', 'Het stopt bij de persoon, met de zwakste oplossing'],
          answer: 'Het stopt bij de persoon, met de zwakste oplossing',
          why: 'Waarom was erin grijpen logisch, en waarom kon een hand er überhaupt bekneld raken? Opnieuw trainen staat onderaan de arbeidshygiënische strategie.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Snel beginnen',
          teach: [
            'Een incidentonderzoek vraagt wat er gebeurde, waarom het voor de betrokkenen op dat moment logisch was, en wat er in het systeem moet veranderen. Het vraagt niet wie de schuld krijgt.\n\nBegin snel: maak de plek veilig, ook voor jezelf, help de gewonden, bewaar bewijs zoals foto’s, machine-instellingen en logboeken, en praat met de betrokkenen, liefst binnen een dag, voordat herinneringen vervagen. Na een ernstig ongeval kan ook de Nederlandse Arbeidsinspectie onderzoeken; kom tot die tijd zo min mogelijk aan de plek. Je eigen onderzoek loopt daarnaast.',
          ],
          why: ['Wie na een incident naar schuld zoekt, krijgt zwijgende mensen. Door snel bewijs vast te leggen en te praten voordat herinneringen vervagen, blijft het verhaal dicht bij wat er echt gebeurde.'],
          simpler: ['Denk aan een kelder die onder water is gelopen. Wie meteen foto’s maakt van het waterpeil, de natte muren en de afvoer, kan later laten zien wat er gebeurde. Wacht je een week, dan is alles opgeruimd en weet niemand het nog goed.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'timeline',
          title: 'Tijdlijn en factoren',
          teach: [
            'Maak een tijdlijn: wat gebeurde er, in welke volgorde, met wat elke persoon op elk moment zag en wist. Zoek dan bijdragende factoren op meerdere niveaus: de taak, de machine, de werkomgeving en de organisatie, zoals bezetting, planning, druk en procedures.\n\nDe 5 keer waarom (steeds opnieuw “waarom?” vragen) en het visgraatdiagram (fishbone diagram), waarin je oorzaken in groepen ordent, helpen hierbij. Wie bij de eerste “waarom” stopt, komt meestal bij een persoon uit. Blijf vragen waarom wat die persoon deed logisch was.',
          ],
          why: ['Een tijdlijn zet gebeurtenissen op volgorde naast wat mensen op dat moment zagen en wisten. Pas dan zie je welke factoren in taak, machine, omgeving en organisatie meespeelden, in plaats van te stoppen bij de persoon.'],
          simpler: ['Denk aan een fotoalbum van een reis. De foto’s staan op volgorde van de dag, met erbij wat je toen zag en dacht. Pas door het album van voor naar achter te bekijken, begrijp je waarom je die dag een verkeerde afslag nam.'],
          ask: ['r3'],
        },
        {
          id: 'reason',
          title: 'Waarom het logisch was',
          teach: [
            'Die vraag rust op lokale rationaliteit (local rationality): mensen doen wat voor hen logisch is, gegeven hun doelen, kennis en aandacht op dat moment. Sidney Dekker bouwt zijn aanpak van onderzoek daarop.\n\nDe valkuil is wijsheid achteraf (hindsight bias): zodra je de afloop kent, lijken de waarschuwingssignalen duidelijk en de betrokkenen slordig. Zij wisten niet wat jij nu weet. Vraag liever: “Wat zag je, wat verwachtte je, waardoor was dit de normale manier van werken?”',
          ],
          why: ['Mensen handelen naar wat hen op dat moment logisch lijkt. Wie de afloop kent, ziet de waarschuwingen scherper dan de betrokkenen en oordeelt te streng, dus je mist wat hen die kant op duwde.'],
          simpler: ['Denk aan een thriller waarvan je de ontknoping al kent. Alle aanwijzingen lijken opeens overduidelijk en de personages nemen domme besluiten. Maar die personages kenden het einde niet, dus hun keuzes leken op dat moment gewoon logisch.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'actions',
          title: 'Acties en wat misgaat',
          teach: [
            '“Menselijke fout” is waar een onderzoek begint, niet waar het eindigt. Acties volgen de arbeidshygiënische strategie: eerst het ontwerp of de machine veranderen, procedures en training als laatste. “Operator opnieuw trainen” en “iedereen herinneren aan voorzichtigheid” zijn de zwakste acties, en de meest voorkomende.\n\nMaak de cirkel rond: elke actie krijgt een eigenaar en een datum, de betrokkenen horen wat er veranderd is, en iemand controleert maanden later of de verandering nog werkt.',
            'Wat vaak misgaat: het rapport noemt een persoon en een training als oplossing, het onderzoek sleept zo lang dat niemand het zich nog herinnert, en acties zijn op papier afgerond maar niet op de vloer. Deskundigen discussiëren of er wel één grondoorzaak bestaat; velen noemen liever meerdere bijdragende factoren.\n\nEen scherpe vraag: “Hoeveel acties uit onze laatste tien onderzoeken veranderden de machine of het ontwerp, en hoeveel waren een training of een waarschuwing?”',
          ],
          why: [
            'Een actie die de machine of het ontwerp verandert, werkt ook als iemand moe of gehaast is. Training en waarschuwingen vragen telkens opnieuw aandacht en vallen als eerste weg onder druk.',
            'Een rapport dat bij een persoon eindigt, verandert niets aan de plek waar de volgende persoon staat. Een actie die alleen op papier is afgerond, laat de situatie op de vloer hetzelfde.',
          ],
          simpler: [
            'Denk aan een tafel met een scherpe hoek in de gang. Een bordje met “pas op” helpt een tijdje, maar mensen vergeten het als ze haast hebben. Hoekbeschermers op de tafel werken ook als niemand eraan denkt.',
            'Denk aan een vereniging die na de ledenvergadering actiepunten noteert. Vraagt niemand de volgende keer wat ervan terecht kwam, dan staat alles netjes in de notulen en verandert er niets in de kantine.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          title: 'Het mes wisselen',
          example: {
            kind: 'worked',
            text: 'Bij een onderdelenfabrikant snijdt een monteur zich aan een mes bij het wisselen ervan op een langssnijmachine, die brede coils in stroken snijdt. Eerste conceptrapport: “Droeg geen snijbestendige handschoenen. Actie: opnieuw trainen.”\n\nDe onderzoeker maakt met hem een tijdlijn. Het was de derde omstelling die dienst; de handschoenen in de kast waren de verkeerde maat; het mes wisselen vraagt twee handen en een haak, en die haak was al weken weg; de nachtdienst doet het precies zo.\n\nBijdragende factoren: ontbrekend gereedschap, verkeerde handschoenen, tijdsdruk door drie omstellingen. Acties: een hoes die het mes afdekt tijdens het wisselen, de haak op een schaduwbord, handschoenen in alle maten, en uitzoeken waarom er drie omstellingen zijn. Opnieuw trainen valt van de lijst.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Vraag niet waarom hij iets doms deed. Vraag waarom het voor hem op dat moment logisch was.”',
      recall: [
        {
          q: 'Bij een onderzoek naar een ongeval valt het begrip lokale rationaliteit. Wat betekent het?',
          hint: 'Achteraf lijkt de keuze vreemd. Wat wist en wilde de persoon zelf op dat moment?',
          options: ['Mensen doen wat op dat moment voor hen logisch is', 'Een afdeling stelt eigen veiligheidsregels en doelen op', 'Regels worden aangepast aan de lokale en landelijke wet', 'Onderzoek wordt gedaan door lokaal personeel'],
          answer: 'Mensen doen wat op dat moment voor hen logisch is',
          why: 'Begrijpen waarom iets logisch was, laat zien wat in het systeem mensen die kant op duwde.',
        },
        {
          q: 'Wat is wijsheid achteraf in een onderzoek?',
          hint: 'Let op het woord achteraf. Vergelijk wat jij nu op tafel hebt met wat de mensen toen hadden.',
          options: ['Kijken naar wat er in het laatste uur gebeurde', 'De getuigen in een andere volgorde ondervragen', 'Signalen duidelijk vinden als je de afloop kent', 'Het rapport schrijven voordat de tijdlijn af is'],
          answer: 'Signalen duidelijk vinden als je de afloop kent',
          why: 'De betrokkenen kenden de afloop niet. Wie hen beoordeelt met wat je nu weet, mist de echte oorzaken.',
        },
        {
          q: 'Een monteur sneed zich bij het wisselen van een mes. Het onderzoek levert vier mogelijke acties op. Welke is het sterkst?',
          options: ['Een vaste houder die het mes afgedekt houdt', 'Iedereen opnieuw trainen op de veilige werkwijze voor de taak', 'Een poster die mensen aan voorzichtigheid herinnert', 'Een gesprek met de monteur over zijn aandacht'],
          answer: 'Een vaste houder die het mes afgedekt houdt',
          why: 'Die verandert de machine, dus hij werkt wat mensen ook doen. Training en posters zijn zwakker; schuld is geen oplossing.',
        },
        {
          lintOk: 'Looking for who left the procedure is the blame reflex the lesson warns about.', q: 'Waarom maak je een tijdlijn voordat je naar oorzaken zoekt?',
          hint: 'Een oorzaak moet passen bij wat er wanneer gebeurde. Wat heb je nodig om dat te zien?',
          options: ['De inspectie eist een vast sjabloon voor het rapport', 'Het wijst de laatste gebeurtenis aan als de oorzaak', 'Het laat zien wie van de procedure afweek, en wanneer', 'Het toont wat mensen zagen en wisten, op volgorde'],
          answer: 'Het toont wat mensen zagen en wisten, op volgorde',
          why: 'Oorzaken snap je pas tegen wat mensen op elk moment wisten, niet tegen wat jij nu weet. Zoek je wie er afweek of stop je bij de laatste gebeurtenis, dan mis je waarom het logisch leek.',
        },
        {
          q: 'Na een ernstig ongeval heeft de Arbeidsinspectie de plek vrijgegeven. De fabriek wil opruimen en weer produceren. Wat moet er voor je eigen onderzoek eerst geregeld zijn?',
          options: ['De betrokkenen hebben het conceptrapport al ondertekend', 'De verzekeraar heeft de schade van het incident vastgesteld', 'De Arbeidsinspectie heeft haar eigen rapport afgerond', 'Foto’s, machine-instellingen en logboeken zijn vastgelegd'],
          answer: 'Foto’s, machine-instellingen en logboeken zijn vastgelegd',
          why: 'Bewijs verdwijnt zodra de plek wordt opgeruimd. Je eigen onderzoek loopt naast dat van de inspectie, dus wacht niet op haar rapport. Tot de inspecteur is geweest, kom je zo min mogelijk aan de plek.',
        },
        {
          q: 'Een schoonmaker werd ’s nachts geraakt door een sluitende rolpoort. In het concept staat “zonder te kijken doorgelopen”. Welke vraag brengt het onderzoek verder?',
          options: [
            'Hoe vaak is deze schoonmaker eerder herinnerd aan goed kijken bij het doorlopen?',
            'Waarom was lopen onder die poort de normale route, en waarom sloot hij dan?',
            'Welke sanctie past bij het letsel dat de schoonmaker opliep?',
            'Wie heeft de regel over kijken voor het doorlopen van de poort opgesteld?',
          ],
          answer: 'Waarom was lopen onder die poort de normale route, en waarom sloot hij dan?',
          why: 'Het onderzoek zoekt waarom de handeling op dat moment logisch was. Dat wijst naar de route, de timing van de poort en de druk in het systeem, niet naar een waarschuwing of sanctie.',
        },
      ],
      practice: [
        {
          q: 'Er is een ernstig ongeval geweest en jij helpt het onderzoeken. In welke volgorde gaat dat?',
          kind: 'order',
          items: ['Maak de plek veilig, ook voor jezelf, en help de gewonden', 'Bewaar het bewijs en hoor de betrokkenen, liefst binnen een dag', 'Zet wat je zag en hoorde op een tijdlijn', 'Zoek in die tijdlijn wat in taak, machine en organisatie meespeelde'],
          why: 'Eerst de plek veilig (machine uit, stroom eraf), anders vallen er meer slachtoffers; dan meteen de gewonden. Daarna leg je bewijs vast en praat je, voordat herinneringen vervagen. Daarmee maak je een tijdlijn, en die laat zien welke factoren meespeelden.',
        },
        {
          q: 'Het onderzoek naar een ongeval is bijna klaar. Welke punten horen bij het goed afronden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een poster die aan voorzichtigheid herinnert, geldt als sterke actie',
            'Een actie krijgt een eigenaar en een datum',
            'Het rapport benoemt de persoon die de handeling deed als oorzaak',
            'De betrokkenen horen wat er veranderd is',
            'Maanden later controleert iemand of de verandering nog werkt',
          ],
          answers: ['Een actie krijgt een eigenaar en een datum', 'De betrokkenen horen wat er veranderd is', 'Maanden later controleert iemand of de verandering nog werkt'],
          why: 'De cirkel is rond met een eigenaar en datum, terugkoppeling aan de betrokkenen en een controle later. Posters en een persoon als oorzaak zijn de zwakste uitkomsten.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder raakte een kabelmonteur een kabel aan die volgens hem spanningsloos was. Hij stond onder spanning: de monteur had de verkeerde kabel gemeten, omdat het schakelprogramma het verkeerde kabelnummer noemde. Zijn handschoenen redden hem. De manager wil een kort rapport “zodat we verder kunnen”: verkeerde kabel, opnieuw trainen.',
        ask: 'Wat adviseer je?',
        model: 'Ik zou zeggen dat dit een bijna-ongeval was dat iemand het leven had kunnen kosten, dus het verdient een echt onderzoek, geen oneliner. De vragen zijn hoe een verkeerd nummer in het schakelprogramma en langs de controles kwam, en waarom de kabel ter plaatse niet zeker te herkennen was. Ik zou de IV, de monteur en de planner vragen samen de tijdlijn te maken, en oplossingen in het systeem zoeken, zoals kabelmarkering en een tweede controle van het programma.',
        rubric: ['Behandelt het als ernstig bijna-ongeval, niet als afgesloten zaak', 'Vraagt hoe de fout langs de controles van het systeem kwam', 'Stelt een gezamenlijke tijdlijn en oplossingen in het systeem voor'],
      },
      sayIt: 'Leg een leidinggevende in 60 seconden uit waarom “menselijke fout” het begin van een onderzoek is, niet het eind.',
      terms: [
        {
          term: 'Incidentonderzoek',
          def: 'Het gestructureerd zoeken naar wat er gebeurde, waarom het op dat moment logisch was en wat er in het systeem moet veranderen.',
        },
        {
          term: 'Tijdlijn',
          def: 'De volgorde van gebeurtenissen, moment voor moment, met wat elke persoon zag en wist.',
        },
        {
          term: 'Bijdragende factor',
          def: 'Een omstandigheid in de taak, machine, omgeving of organisatie die het incident hielp ontstaan.',
        },
        {
          term: 'Lokale rationaliteit',
          def: 'Mensen doen wat voor hen logisch is, gegeven hun doelen, kennis en aandacht op dat moment.',
        },
        {
          term: 'Wijsheid achteraf',
          def: 'Waarschuwingssignalen duidelijk vinden zodra je de afloop kent.',
        },
      ],
    },
    {
      id: 'eng.safety.indicators',
      gist: 'De LTIF meet achteraf en springt bij kleine aantallen; kijk naar voorlopende indicatoren bij ernstige risico’s en koppel geen bonus aan de LTIF.',
      title: 'Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell',
      pre: [
        {
          q: 'Een bedrijf betaalt een teambonus voor elke maand zonder verzuimongeval. Wat is het grootste risico?',
          options: ['Letsel en bijna-ongevallen blijven ongemeld', 'De bonus kost uiteindelijk meer dan de ongevallen', 'Teams concurreren te hard op productie', 'Het bonusbedrag is te laag om het gedrag te sturen'],
          answer: 'Letsel en bijna-ongevallen blijven ongemeld',
          why: 'Het cijfer verbetert terwijl de risico’s blijven. De fabriek verliest haar vroege waarschuwingen.',
        },
      ],
      parts: [
        {
          id: 'lagging',
          title: 'Achterlopende cijfers',
          teach: [
            'Het meest genoemde veiligheidscijfer is de LTIF (lost-time injury frequency): verzuimongevallen per miljoen gewerkte uren. LTIF = verzuimongevallen × 1.000.000 ÷ gewerkte uren. Amerikaanse bedrijven gebruiken vaak de TRIR (total recordable incident rate): registreerbare letsels, die meer dan EHBO vragen, met of zonder verzuim, × 200.000 ÷ gewerkte uren; 200.000 uur is ongeveer 100 voltijders gedurende een jaar.\n\nAllebei zijn het achterlopende indicatoren: ze meten het resultaat achteraf.',
          ],
          why: ['Een cijfer per gewerkt uur maakt fabrieken van verschillende grootte vergelijkbaar. Het telt alleen wat al is gebeurd, dus het meet het resultaat en niet wat je eraan kunt doen.'],
          simpler: ['Denk aan een rapport aan het eind van het schooljaar. De cijfers laten zien hoe het jaar ging, maar je kunt er niets meer aan veranderen. Ze zeggen niet wat je volgende maand moet doen.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'shaky',
          title: 'Waarom ze wankel zijn',
          teach: [
            'Op fabrieksniveau zijn deze cijfers wankel. Een locatie met 250 mensen werkt ruwweg 400.000 uur per jaar; één ongeval meer of minder verschuift de LTIF met 2,5. Kleine aantallen springen heen en weer, dus een recordjaar kan geluk zijn.\n\nEn ze tellen vooral licht letsel. Een lage LTIF zegt daarom weinig over het risico op ernstig letsel en dodelijke ongevallen, de SIF. Texas City had goede cijfers.',
          ],
          why: ['Bij weinig uren en weinig ongevallen schuift de uitkomst met elk ongeval flink op. Een goed jaar kan dus toeval zijn, en letsel dat licht is zegt weinig over zwaar letsel.'],
          simpler: ['Denk aan het weer op een willekeurige dag. Een regenachtige dag in een droge maand zegt niets over het klimaat. Met weinig metingen springt het gemiddelde alle kanten op, en een zonnig weekend kan puur geluk zijn.'],
          ask: ['r4'],
        },
        {
          id: 'leading',
          title: 'Voorlopende indicatoren',
          teach: [
            'Een voorlopende indicator beweegt vóór het resultaat en laat zien wat je moet doen. In veiligheid: gemelde bijna-ongevallen, LMRA’s waarna het werk werd stilgelegd, gelopen veiligheidsrondes en wat ze vonden, onderzoeksacties die op tijd af zijn, defecte barrières die binnen een week zijn hersteld, geteste beveiligingen.\n\nGoede voorlopende indicatoren horen bij de ernstige risico’s en meten kwaliteit, niet alleen aantallen: “beveiligingen getest en in orde” is beter dan “toolboxmeetings gehouden”.',
          ],
          why: ['Een voorlopende indicator meet wat je doet voordat er iets misgaat, zoals geteste beveiligingen. Zo zie je of de bescherming bij ernstige risico’s werkt, terwijl het nog niemand kost.'],
          simpler: ['Denk aan je tanden. Het aantal gaatjes zie je pas als het mis is, maar of je dagelijks poetst en tussen je tanden schoonmaakt, zie je vooraf. Daar kun je op sturen voordat de tandarts iets hoeft te doen.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'gaming',
          title: 'De wet van Campbell',
          teach: [
            'De wet van Campbell bijt hard in veiligheid. Koppel een bonus aan de LTIF en mensen verzwijgen letsel of sturen gewonden terug op licht werk. In een memo uit 2012 waarschuwde OSHA, de Amerikaanse toezichthouder op arbeidsveiligheid, dat beloningen waarvan het verlies een redelijke werknemer ervan weerhoudt een ongeval te melden, onder de Amerikaanse wet onrechtmatige discriminatie kunnen zijn.\n\nOok voorlopende indicatoren worden bespeeld: een doel voor bijna-ongevallen levert triviale meldingen op, een doel voor rondes levert rondes zonder gesprek. Beloon het leren, niet het cijfer.',
            'Wat je ziet: een LTIF-grafiek bij de ingang, een veiligheidskruis op het teambord (een kalender in de vorm van een kruis, elke dag groen of rood), en in betere fabrieken een korte set voorlopende indicatoren die wekelijks langskomt. Deskundigen discussiëren of de LTIF op locatieniveau moet verdwijnen; velen houden hem om te vergelijken, maar zetten er geen doel meer op.\n\nEen scherpe vraag: “Welke van onze veiligheidsindicatoren zou ons waarschuwen voordat iemand ernstig gewond raakt?”',
          ],
          why: [
            'Zodra een cijfer over beloning beslist, is het slimmer het cijfer te verbeteren dan het werk. Daarom verdwijnen meldingen of worden ze triviaal, en blijft de vraag wat je leert onbeantwoord.',
            'Een grafiek bij de ingang laat vooral het verleden zien. Een korte set voorlopende indicatoren die wekelijks langskomt, geeft de ploeg een kans om bij te sturen voordat het cijfer verslechtert.',
          ],
          simpler: [
            'Denk aan een callcenter waar medewerkers worden beloond op korte gesprekken. Al snel leggen ze de hoorn neer terwijl de klant nog vragen heeft. Het cijfer ziet er prachtig uit, maar het werk is slechter geworden.',
            'Denk aan het dashboard van een motorboot. De brandstofmeter laat zien hoeveel er nog komt, het logboek van de vorige reis alleen wat geweest is. Wie vooruit wil varen, kijkt vooral naar de meters.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'example',
          title: 'Een bonus en dalende meldingen',
          example: {
            kind: 'faded',
            text: 'Een fabriek met 180 mensen werkte vorig jaar 300.000 uur en had 3 verzuimongevallen. Dit jaar, met evenveel uren, had ze er 1. Het management wil aankondigen dat de veiligheid met twee derde is verbeterd en de veiligheidsbonus uitbetalen. Intussen daalden de meldingen van bijna-ongevallen van 140 naar 60.',
            ask: 'De LTIF daalt van ongeveer 10 naar ongeveer 3,3. Wat zou je het management vertellen?',
            reveal: 'Het verschil is drie ongevallen tegen één. Met zulke kleine aantallen kan de daling toeval zijn. De daling in meldingen van bijna-ongevallen is het waarschuwingssignaal: het kan betekenen dat mensen zijn gestopt met melden, misschien door de bonus. Ik zou de aankondiging uitstellen, uitzoeken waarom het melden daalde, en een eventuele beloning loskoppelen van ongevalscijfers, richting voorlopende indicatoren op de ernstige risico’s.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat veiligheidsmanagers zeggen: “De LTIF vertelt me hoe vorig jaar ging. Ik wil weten wat er straks misgaat.”',
      recall: [
        {
          q: 'In een groepsrapport staan twee fabrieken op volgorde van hun aantal verzuimongevallen. De grote fabriek scoort slechter dan een kleine werkplaats. Hoe vergelijk je de twee eerlijk?',
          options: [
            'Per gewerkt uur, want dat laat zien hoe lang mensen aan risico bloot stonden',
            'Per openingsuur, want een bedrijf dat langer open is heeft meer kans op letsel',
            'Per euro omzet, want inkomsten zijn het doel waarvoor beide fabrieken werken',
            'Per fabriek, want een telling van echt letsel is een feit en een frequentie is een schatting',
          ],
          answer: 'Per gewerkt uur, want dat laat zien hoe lang mensen aan risico bloot stonden',
          hint: 'Bedenk wat de twee bedrijven verschilt, behalve het letsel.',
          why: 'Een frequentie zet het letsel af tegen de uren die mensen werkten, zodat een grote en een kleine ploeg te vergelijken zijn. De ruwe telling zegt meer over de grootte van de ploeg dan over hoe veilig het werk is. Openingsuren en omzet meten niet hoe lang mensen aan het gevaar bloot stonden.',
        },
        {
          q: 'TRIR en LTIF zijn twee cijfers over letsel per gewerkt uur. Wat telt de TRIR anders dan de LTIF?',
          hint: 'Kijk naar de letters: de R in TRIR en LT in LTIF. Welke letsels vallen onder elk?',
          options: ['De TRIR telt bijna-ongevallen in plaats van letsel', 'De TRIR telt letsel per jaar, de LTIF per kwartaal', 'De TRIR telt ook letsel mee dat geen verzuim geeft', 'De TRIR telt de uren van de ploeg die gewond raakte'],
          answer: 'De TRIR telt ook letsel mee dat geen verzuim geeft',
          why: 'De TRIR telt registreerbare letsels die meer dan EHBO vragen, met of zonder verzuim. De LTIF telt alleen letsel dat verzuim geeft.',
        },
        {
          q: 'Wat is de beste voorlopende indicator voor het risico dat een pers iemand verplettert?',
          options: ['De LTIF van de persafdeling', 'Het aantal toolboxmeetings over persveiligheid dit jaar', 'Aandeel persbeveiligingen getest en in orde', 'Dagen sinds het laatste ongeval'],
          answer: 'Aandeel persbeveiligingen getest en in orde',
          why: 'Dat meet of de barrière tegen dat ernstige risico werkt, voordat iemand gewond raakt.',
        },
        {
          q: 'Het managementteam geeft locatiedirecteuren een bonus als het aantal verzuimongevallen per gewerkt uur (de LTIF) daalt. Wat gebeurt er dan het meest waarschijnlijk?',
          options: ['De LTIF wordt met de tijd een nauwkeuriger maat', 'Ernstige ongevallen dalen sneller', 'Locaties gaan eerlijker melden, omdat de LTIF nu telt', 'Letsel wordt verzwegen, want dat houdt het cijfer laag'],
          answer: 'Letsel wordt verzwegen, want dat houdt het cijfer laag',
          why: 'Hoe meer een cijfer over beloning beslist, hoe meer het wordt vervalst en hoe meer het het werk verbuigt dat het volgt. Dit heet de wet van Campbell.',
        },
        {
          q: 'Een locatie heeft al jaren weinig verzuimongevallen per gewerkt uur: een lage LTIF. Wat zegt dat over het risico op dodelijke ongevallen daar?',
          options: ['Weinig, want de LTIF telt vooral licht letsel', 'Dat risico is klein, want de cijfers zijn goed', 'Dat risico is even klein als bij een locatie met meer ongevallen', 'Dat risico daalt vanzelf zolang de LTIF blijft dalen'],
          answer: 'Weinig, want de LTIF telt vooral licht letsel',
          why: 'De raffinaderij in Texas City had goede cijfers voor persoonlijk letsel en toch in 2005 een zware explosie. Ernstige risico’s vragen hun eigen indicatoren.',
        },
        {
          q: 'Een afdeling van dertig mensen had twee jaar lang nul verzuimongevallen. Wat is de verstandigste conclusie?',
          options: [
            'De afdeling werkt aantoonbaar veiliger dan de rest van de fabriek',
            'De afdeling kan het veiligheidsbudget aan andere afdelingen geven',
            'Nul kan hier geluk zijn, dus kijk ook naar wat vooraf waarschuwt',
            'Er is geen reden om bijna-ongevallen daar nog te laten melden',
          ],
          answer: 'Nul kan hier geluk zijn, dus kijk ook naar wat vooraf waarschuwt',
          why: 'Kleine aantallen springen heen en weer, dus nul zegt weinig. Voorlopende indicatoren, cijfers die vooraf waarschuwen, laten zien of de bescherming echt werkt.',
        },
      ],
      practice: [
        {
          q: 'Voorlopende indicatoren zijn een soort veiligheidscijfers voor een fabriek. Welke van deze zijn dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Verzuimongevallen per gewerkt uur op de afdeling', 'Gemelde bijna-ongevallen', 'Letsels die meer dan EHBO vragen, per gewerkt uur', 'Beveiligingen getest en in orde', 'Onderzoeksacties die op tijd af zijn'],
          answers: ['Gemelde bijna-ongevallen', 'Beveiligingen getest en in orde', 'Onderzoeksacties die op tijd af zijn'],
          why: 'Voorlopende indicatoren bewegen vóór het resultaat en laten zien wat je doet. LTIF en TRIR tellen het letsel achteraf.',
        },
        {
          q: 'Een bedrijf beloont mensen op veiligheidscijfers. Welk gevolg hoort bij welk doel of welke bonus?',
          kind: 'match',
          pairs: [
            ['Bonus op weinig verzuimongevallen', 'Letsel wordt verzwegen of licht werk'],
            ['Doel op het aantal gemelde bijna-ongevallen', 'Meldingen van kleinigheden'],
            ['Doel op het aantal veiligheidsrondes', 'Rondes zonder echt gesprek'],
          ],
          why: 'Hoe meer een cijfer over beloning beslist, hoe meer het wordt bespeeld. Ook voorlopende indicatoren worden zo vervormd, dus beloon het leren.',
        },
      ],
      situation: {
        scene: 'De plantmanager van een onderdelenfabrikant vraagt jou een veiligheidsdashboard te ontwerpen voor het maandoverleg. Zijn concept heeft drie tegels: LTIF, TRIR en “dagen zonder ongeval”.',
        ask: 'Wat stel je voor?',
        model: 'Ik zou de LTIF houden als één achterlopend cijfer, zonder doel of bonus erop, en “dagen zonder ongeval” schrappen, want dat beloont vooral zwijgen. Ernaast zou ik drie of vier voorlopende indicatoren zetten die bij onze ernstige risico’s horen: geslaagde LOTO-audits, beveiligingen getest en in orde, defecte barrières binnen een week hersteld, onderzoeksacties op tijd af. Plus één kwaliteitscheck: een steekproef van meldingen van bijna-ongevallen en wat er daarna veranderde.',
        rubric: ['Houdt een achterlopend cijfer, maar zonder doelen of bonus', 'Voegt voorlopende indicatoren toe die bij de ernstige risico’s horen', 'Meet de kwaliteit van het leren, niet alleen aantallen'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een lage LTIF niet bewijst dat de fabriek veilig is.',
      terms: [
        {
          term: 'LTIF',
          def: 'Lost-time injury frequency: verzuimongevallen × 1.000.000 ÷ gewerkte uren.',
        },
        {
          term: 'TRIR',
          def: 'Total recordable incident rate: registreerbare letsels × 200.000 ÷ gewerkte uren; de gangbare Amerikaanse maat.',
        },
        {
          term: 'Achterlopende indicator',
          def: 'Meet het resultaat achteraf, zoals de leverbetrouwbaarheid van vorige maand.',
        },
        {
          term: 'Voorlopende indicator',
          def: 'Beweegt vóór het resultaat en laat zien wat je moet doen, zoals materiaal dat voor de start klaarligt.',
        },
        {
          term: 'Wet van Campbell',
          def: 'Hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het wordt vervalst en hoe meer het het werk verstoort dat het volgt (Campbell, 1979).',
        },
      ],
    },
    {
      id: 'eng.safety.culture',
      gist: 'Safety-II bestudeert hoe normaal werk meestal slaagt, naast Safety-I; leer van het verschil tussen de procedure en hoe de klus echt gaat.',
      title: 'Veiligheidscultuur: Safety-II, werk zoals het gaat en de cultuurladder',
      pre: [
        {
          q: 'Safety-II is een manier van kijken naar veiligheid, van Erik Hollnagel. Wat bestudeert die vooral?',
          hint: 'Safety-I kijkt naar wat misgaat. Wat zie je op een gewone werkdag nog meer gebeuren dat je zou kunnen bestuderen?',
          options: ['De ongevallen met de ernstigste afloop', 'De verschillen tussen de procedures van twee afdelingen', 'Hoe normaal werk goed gaat bij wisselende omstandigheden', 'De karaktertrekken van werknemers die voorzichtig zijn'],
          answer: 'Hoe normaal werk goed gaat bij wisselende omstandigheden',
          why: 'Safety-II kijkt naar alledaags werk en hoe mensen zich aanpassen om het te laten lukken, naast leren van wat misgaat.',
        },
      ],
      parts: [
        {
          id: 'safety2',
          title: 'Safety-I en Safety-II',
          teach: [
            'Traditionele veiligheid, door Erik Hollnagel Safety-I genoemd, ziet veiligheid als zo weinig mogelijk dat misgaat: ongevallen tellen, oorzaken zoeken, barrières en regels toevoegen. In Safety-I and Safety-II (2014) voegt hij Safety-II toe: veiligheid als het vermogen om onder wisselende omstandigheden te slagen, zodat zoveel mogelijk goed gaat.\n\nSafety-II bestudeert normaal werk: hoe mensen zich elke dag aanpassen aan ontbrekende onderdelen, tijdsdruk en vreemde storingen, en meestal slagen. Het komt bovenop Safety-I; het vervangt het niet.',
          ],
          why: ['Alleen leren van wat misgaat laat de vele keren buiten beeld waarop het werk wel slaagde. Kijk je ook naar hoe mensen dagelijks aanpassen en slagen, dan leer je wat de veiligheid in stand houdt.'],
          simpler: ['Denk aan een voetbalwedstrijd. Je kunt de doelpunten tegen tellen, maar je kunt ook bestuderen hoe de verdediging aanvallen meestal tegenhoudt. De manieren van kijken vullen elkaar aan, en je stuurt de keeper niet weg omdat de verdediging goed speelt.'],
          ask: ['r3'],
        },
        {
          id: 'gap',
          title: 'Het werk zoals het gaat',
          teach: [
            'Het verschil tussen work-as-imagined, hoe planners, managers en procedures denken dat het werk gaat, en work-as-done, hoe het echt gaat, is normaal. Een procedure die niemand in een nachtdienst kan volgen, is geen disciplineprobleem; het is een ontwerpprobleem. Overslaan van een veiligheidsstap blijft onacceptabel: zoek uit welk risico die stap beheerste, en verbeter die stap.\n\nLeerteams (learning teams) vragen ploegen hoe een klus echt gaat, voordat er iets misgaat. Voor een leanconsultant is dit bekend terrein: het is de gemba, toegepast op veiligheid.',
          ],
          why: ['Een procedure beschrijft werk zoals het bedacht is, terwijl de praktijk wisselt met gereedschap, tijd en storingen. Het verschil is daarom normaal en wijst vaak op een ontwerpprobleem dat je met de ploeg kunt oplossen.'],
          simpler: ['Denk aan een grasveld met een betegeld pad langs de rand en een kaal spoor dwars door het gras. Het spoor laat zien waar mensen echt lopen, dus het pad past niet bij hun route. Verbeter het ontwerp in plaats van de wandelaars te beschuldigen. Loopt de sluiproute langs een gevaar, zet dat stuk dan eerst af.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'ladder',
          title: 'De cultuurladder',
          teach: [
            'De veiligheidscultuurladder (safety culture ladder) van Patrick Hudson, ontstaan in de olie- en gasindustrie, heeft vijf treden: pathologisch (maakt niet uit, zolang we niet gepakt worden), reactief (veiligheid telt na een ongeval), calculatief (systemen, audits en veel cijfers), proactief (problemen aanpakken voordat ze ontstaan) en generatief (veiligheid is hoe we werken).\n\nHet is een goed gespreksinstrument; de Nederlandse Safety Culture Ladder kent vergelijkbare treden. Deskundigen waarschuwen dat het geen gevalideerde meting is: de ene afdeling kan calculatief zijn en de volgende reactief.',
          ],
          why: ['Een ladder met treden maakt het gesprek over cultuur concreet: waar staan we, en wat is de volgende trede? Het is geen meting, want afdelingen kunnen op verschillende treden staan.'],
          simpler: ['Denk aan het leren van een vreemde taal. Je begint zonder woorden, dan reageer je op wat je overkomt, later leg je het uit met regels, en uiteindelijk denk je erin. Die trap is handig om over te praten, maar geen precieze toets.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'repair',
          title: 'Herstel, vertrouwen en leiders',
          teach: [
            'Sidney Dekker zet vergeldende tegenover herstelgerichte just culture. Vergeldend vraagt: welke regel is overtreden, door wie, en wat is de consequentie? Herstelgericht vraagt: wie is er geraakt, wat hebben ze nodig, en wiens taak is het om daarin te voorzien? Wie de fout maakte, hoort vaak zelf bij de geraakten.\n\nNiets hiervan werkt zonder psychologische veiligheid, het gedeelde gevoel dat je fouten kunt toegeven en het oneens kunt zijn zonder gestraft te worden. Die bouw je op door slecht nieuws te bedanken in plaats van te straffen.',
            'ISO 45001 vraagt de top om leiding te geven aan veiligheid en werknemers te raadplegen en te betrekken, wat hier allemaal bij past; een certificaat alleen maakt geen cultuur. Wat vaak misgaat: een cultuuronderzoek om de twee jaar zonder vervolg, Safety-II als excuus om barrières te schrappen, en leiders die “leg het werk stil” zeggen maar de ploeg prijzen die doorwerkte.\n\nDeskundigen discussiëren hoe nieuw Safety-II echt is. Een scherpe vraag: “Wat hebben we deze maand geleerd van werk dat goed ging?”',
          ],
          why: [
            'Wie na een fout vraagt wie is geraakt en wat nodig is, houdt de betrokkenen in het gesprek. Zonder het gevoel dat je het mag zeggen, melden mensen fouten niet en zie je de problemen niet.',
            'Een certificaat toont dat een systeem bestaat, maar niet hoe mensen onder druk kiezen. Leiders die iets zeggen en het tegenovergestelde belonen, leren de vloer wat echt telt.',
          ],
          simpler: [
            'Denk aan een kapotte ruit in het clubhuis. Je kunt vragen wie de bal schopte, maar je kunt ook vragen wie nu in de kou zit en wat nodig is om de ruit te herstellen. Die vraag houdt de schopper in het gesprek.',
            'Denk aan een hotel met veel sterren op de gevel. De sterren zeggen dat er voorzieningen zijn, niet of het ontbijt vanochtend goed was. Kijk je alleen naar het bordje, dan mis je wat de gasten echt meemaken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Veertien stappen, elf gedaan',
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder heeft de procedure voor het vervangen van een zekering in een netstation 14 stappen. Ploegen vertellen een leerteam dat ze er 11 doen: drie stappen vragen gereedschap dat maar één bus aan boord heeft, dus slaan ze die over en compenseren met extra voorzichtigheid. Er is al jaren niemand gewond geraakt. De eerste reactie van het management: een campagne over procedures volgen.',
            ask: 'Welke aanpak zou je in plaats daarvan voorstellen, en hoe ziet een herstelgerichte reactie op het verschil eruit?',
            reveal: 'Behandel het verschil als informatie over work-as-done: zoek uit welke drie stappen worden overgeslagen, welk risico elke stap beheerst, en wat ze uitvoerbaar maakt, zoals het gereedschap in elke bus of een anders ontworpen stap. Herschrijf de procedure met de ploegen, zodat de papieren versie klopt met wat veilig kan. Geen schuld voor de ploegen die het vertelden; bedank ze, want zij maakten het verschil zichtbaar. Een campagne alleen duwt het verschil uit het zicht.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat veiligheidsleiders zeggen: “Vertel me hoe de klus echt gaat. Ik ken liever het verschil dan dat we doen alsof het er niet is.”',
      recall: [
        {
          q: 'Een auditor leest de procedure en ziet de operator anders werken. Wat is dan work-as-done?',
          hint: 'Vertaal het woord done. Aan welk van de twee dingen die de auditor bekijkt denk je dan?',
          options: ['Hoe het werk echt gaat op de vloer', 'Hoe de procedure zegt dat het werk moet gaan', 'Hoe de planner het werk in uren schatte', 'Hoe de auditor het werk vorig jaar scoorde'],
          answer: 'Hoe het werk echt gaat op de vloer',
          why: 'Work-as-imagined is de procedure en de planning; in het verschil tussen de twee begint het leren.',
        },
        {
          q: 'Hudsons ladder beschrijft vijf niveaus van veiligheidscultuur in een bedrijf. Op welke trede verzamelt een bedrijf veel cijfers en audits, zonder altijd het effect te bewijzen?',
          options: ['Reactief', 'Generatief', 'Calculatief', 'Pathologisch'],
          answer: 'Calculatief',
          why: 'Reactief handelt na ongevallen; proactief en generatief werken vooruit; pathologisch maakt het niet uit.',
        },
        {
          q: 'Na een incident met schade wil een fabriek herstelgericht reageren (restorative just culture). Welke vraag hoort daarbij?',
          hint: 'Restorative komt van herstellen. Waar richt de vraag zich dan op?',
          options: ['Welke regel is overtreden, en door wie?', 'Welke straf past bij de ernst van de schade?', 'Welke afdeling betaalt de schade?', 'Wie is geraakt, en wat hebben ze nodig?'],
          answer: 'Wie is geraakt, en wat hebben ze nodig?',
          why: 'Overtreden regels en sancties zijn vergeldende vragen. Herstelgericht kijkt naar schade, behoeften en verplichtingen.',
        },
        {
          q: 'Een manager wil een paar barrières, maatregelen die een ongeluk tegenhouden, schrappen. “Safety-II zegt dat mensen zich toch aanpassen.” Wat klopt daar niet aan?',
          hint: 'Mensen die zich aanpassen vangen veel op. Vraag je af wat er gebeurt op de dag dat dat niet lukt.',
          options: ['Safety-II komt erbij, en de barrières blijven nodig', 'Niks: mensen die zich aanpassen maken barrières overbodig', 'Safety-II is bedoeld voor luchtvaart en ziekenhuizen', 'Barrières mogen pas na een ISO-audit weg'],
          answer: 'Safety-II komt erbij, en de barrières blijven nodig',
          why: 'Hollnagel ziet de twee als aanvullend. Leren van wat goed gaat is geen reden om bescherming weg te halen.',
        },
        {
          q: 'Een fabriek heeft een ISO 45001-certificaat voor veilig werken. De leiding zegt: stop bij gevaar. Maar ze prijst telkens de ploeg die toch doorwerkt. Wat zegt dat?',
          options: ['De cultuur is in orde, want het certificaat is er', 'Een certificaat alleen maakt nog geen cultuur; de praktijk telt', 'De ploegen hebben de oproep te letterlijk genomen', 'Het certificaat moet vaker door een auditor worden bekeken'],
          answer: 'Een certificaat alleen maakt nog geen cultuur; de praktijk telt',
          why: 'Leiders die stilleggen vragen maar doorwerken prijzen, leren de ploeg wat echt telt. Het systeem op papier verandert dat niet.',
        },
      ],
      practice: [
        {
          q: 'Welke uitspraken over het verschil tussen de procedure en de praktijk op de vloer kloppen?',
          kind: 'all',
          options: [
            'Het verschil laat zien welke mensen slordig werken',
            'Het verschil is normaal',
            'Een procedure die niemand in de nachtdienst kan volgen, is een ontwerpprobleem',
            'Een campagne om de procedure te volgen lost het verschil op',
            'Leerteams vragen ploegen hoe een klus echt gaat, voordat er iets misgaat',
          ],
          answers: ['Het verschil is normaal', 'Een procedure die niemand in de nachtdienst kan volgen, is een ontwerpprobleem', 'Leerteams vragen ploegen hoe een klus echt gaat, voordat er iets misgaat'],
          why: 'Work-as-done wijkt normaal af van work-as-imagined. Zo’n verschil is een ontwerpprobleem en een bron om van te leren, geen reden tot straf of een campagne.',
        },
        {
          q: 'Hudsons ladder is een model voor veiligheidscultuur in een bedrijf. Welke houding of werkwijze hoort bij elke trede?',
          kind: 'match',
          pairs: [
            ['Pathologisch', 'Maakt niet uit, zolang we niet gepakt worden'],
            ['Reactief', 'Veiligheid telt na een ongeval'],
            ['Calculatief', 'Systemen, audits en veel cijfers'],
            ['Proactief', 'Problemen aanpakken voordat ze ontstaan'],
          ],
          why: 'Elke trede heeft een eigen houding: van weinig om geven, via reageren en meten, tot vooruitkijken. Generatief, waar veiligheid is hoe we werken, komt daarboven.',
        },
      ],
      situation: {
        scene: 'Je leidt een leanprogramma bij een onderdelenfabrikant. Tijdens een gemba walk vertelt een operator je zachtjes dat het officiële LOTO-blad van zijn machine een luchtketel mist, en dat iedereen die “op zijn eigen manier” leeg laat lopen. Hij vraagt je zijn naam niet te noemen: vorig jaar kreeg een collega een waarschuwing nadat hij een probleem had gemeld.',
        ask: 'Wat doe je?',
        model: 'Ik zou hem bedanken en zijn naam erbuiten houden. De ontbrekende luchtketel is een serieus gat, dus ik zou het vandaag bij de onderhoudschef neerleggen als iets wat ik op mijn ronde zag, en vragen het blad te controleren en te verbeteren vóór de volgende vergrendeling. Los daarvan is de angst die hij beschrijft de grotere bevinding: ik zou de plantmanager, zonder namen, vertellen dat mensen zich niet veilig voelen om te melden, en als eerste stap voorstellen hoe leiders op slecht nieuws reageren.',
        rubric: ['Beschermt de melder en laat het gevaar toch snel oplossen', 'Ziet de angst om te melden als bevinding op zich', 'Brengt het naar de leiding met een concrete eerste stap'],
      },
      sayIt: 'Leg een managementteam in 60 seconden uit wat Safety-II toevoegt aan traditionele veiligheid, zonder barrières te schrappen.',
      terms: [
        {
          term: 'Safety-II',
          def: 'Hollnagels kijk op veiligheid als het vermogen om onder wisselende omstandigheden te slagen, met de vraag waarom normaal werk goed gaat; komt bovenop Safety-I.',
        },
        {
          term: 'Work-as-done',
          def: 'Hoe het werk echt gaat, tegenover work-as-imagined in plannen en procedures.',
        },
        {
          term: 'Veiligheidscultuurladder',
          def: 'Hudsons vijf treden: pathologisch, reactief, calculatief, proactief, generatief; een gespreksinstrument, geen precieze meting.',
        },
        {
          term: 'Herstelgerichte just culture',
          def: 'Dekkers versie van just culture die vraagt wie geraakt is, wat ze nodig hebben en wiens taak het is daarin te voorzien.',
        },
        {
          term: 'Psychologische veiligheid',
          def: 'Het gedeelde gevoel dat je fouten kunt toegeven en het oneens kunt zijn zonder daarvoor gestraft te worden (Edmondson).',
        },
      ],
    },
  ],
};

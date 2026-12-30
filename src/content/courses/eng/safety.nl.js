// eng.safety (Nederlands): veilig werken op de vloer en in het station, in vier onderwerpen van vier niveaus: risico’s en maatregelen (RI&E, LMRA, barrières, wijzigingsbeheer), scheiden en elektrisch werk (vergrendelen, rollen volgens NEN 3140, werkvergunningen, vlambogen), machineveiligheid (afschermingen, ISO 12100, veiligheidsfuncties, de Machineverordening) en veiligheidscultuur (incidenten, onderzoek, indicatoren, Safety-II).
export default {
  lessons: [
    {
      id: 'eng.safety.risk',
      gist: 'Pak risico’s aan bij de bron: weghalen, vervangen en technische maatregelen gaan vóór procedures en PBM, en een risicoscore rangschikt maar bewijst geen veiligheid.',
      title: 'Gevaar, risico en de arbeidshygiënische strategie',
      pre: [
        {
          q: 'Achter een gesloten kap staat 400 volt. Iemand haalt de kap eraf terwijl de spanning er nog op staat. Wat verandert er dan: het gevaar of het risico?',
          hint: 'Wat was er al, en wat kan er nu opeens gebeuren?',
          options: ['Geen van beide, want de spanning verandert niet', 'Het gevaar wordt groter, het risico blijft gelijk', 'Ze worden allebei groter, want het zijn twee woorden voor hetzelfde', 'Het risico wordt groter, het gevaar blijft gelijk'],
          answer: 'Het risico wordt groter, het gevaar blijft gelijk',
          why: 'Een gevaar is iets wat schade kan doen: die 400 volt was er al. Risico gaat over hoe groot de kans is en hoe erg het afloopt. Zonder kap kan iemand de spanning aanraken, dus de kans stijgt. Daarom gaat de spanning er eerst af, met een slot erop, en dan pas de kap.',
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
          why: ['Een score vermenigvuldigt waarschijnlijkheid, blootstelling en effect tot één getal, zodat risico’s naast elkaar gelegd kunnen worden. De tabelwaarden zijn door mensen gekozen, dus de uitkomst is een mening in cijfers.'],
          simpler: ['Denk aan de spoedeisende hulp. Daar kijkt een verpleegkundige snel hoe ernstig en hoe dringend elke patiënt is en zet iedereen op volgorde. Die volgorde zegt wie vooraan staat, niet wie gezond is. Een risicoscore doet hetzelfde met risico’s.'],
          model: { id: 'eng.safety.risk.ranking', after: 0 },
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
          q: 'Op je werk is een gevaar. Je kunt er op vijf manieren iets aan doen, van sterk naar zwak. Wat is de goede volgorde?',
          hint: 'Sterk betekent: werkt ook als iemand niet oplet. Zet de maatregelen in die volgorde.',
          options: [
            'Bescherming dragen, regels en uitleg, afschermen, vervangen, weghalen',
            'Weghalen, vervangen, afschermen, regels en uitleg, bescherming dragen',
            'Afschermen, weghalen, vervangen, regels en uitleg, bescherming dragen',
            'Vervangen, weghalen, afschermen, regels en uitleg, bescherming dragen',
          ],
          answer: 'Weghalen, vervangen, afschermen, regels en uitleg, bescherming dragen',
          why: 'Een gevaar dat weg is, kan niemand raken. Iets minder gevaarlijks is er nog wel, en een kap kan opengaan. Regels en een masker werken alleen als mensen er iedere keer aan denken. Deze volgorde heet de arbeidshygiënische strategie.',
        },
        {
          q: 'Tegen een gevaar bij een machine kun je iets doen met techniek, met regels en uitleg, of met bescherming die mensen dragen. Welke van deze maatregelen is techniek?',
          hint: 'Zoek de maatregel die blijft werken als niemand een regel leest of iets opzet.',
          options: ['Een training veilig werken aan de machine', 'Een waarschuwingsbord op de kap van de machine', 'Een deur in het hek die de machine stopt als hij opengaat', 'Een veiligheidsbril voor iedereen die bij de machine staat'],
          answer: 'Een deur in het hek die de machine stopt als hij opengaat',
          why: 'De deur stopt de machine zelf, ook als de operator haast heeft of niet oplet. Een bord en een training werken alleen als mensen eraan denken. Een bril houdt splinters tegen, maar alleen bij wie hem opzet. Daarom is een technische maatregel sterker.',
        },
        {
          lintOk: 'An inspection or inspectorate report is what a colleague may take the RI&E to be: all options are safety documents or checks.', q: 'Een ondernemer neemt zijn eerste werknemer aan. Een kennis zegt: “Dan moet je ook een RI&E hebben.” Wat is dat?',
          hint: 'Denk aan de werkgever: wat moet die van het werk weten, en wat doet hij met wat hij vindt?',
          options: ['Een veiligheidscertificaat dat klanten van aannemers vragen', 'Een overzicht van de risico’s op het werk, met een plan van aanpak', 'De jaarlijkse keuring van machines door een erkende instantie', 'Een rapport dat de inspectie na een ongeval schrijft'],
          answer: 'Een overzicht van de risico’s op het werk, met een plan van aanpak',
          why: 'RI&E staat voor risico-inventarisatie en -evaluatie. Een werkgever moet weten waardoor zijn mensen gewond of ziek kunnen raken, en wat hij daaraan doet: wie, wat en wanneer. Dat staat in artikel 5 van de Arbowet. De inspectie kan ernaar vragen, maar schrijft hem niet.',
        },
        {
          q: 'Een risicoscore is waarschijnlijkheid × blootstelling × effect. Mensen werkten de hele dag naast een transportband; nu lopen ze er één keer per dienst langs. De band zelf is niet aangepast. Welk deel van de score daalt?',
          options: [
            'De waarschijnlijkheid, want ze letten nu vast beter op',
            'De blootstelling, want ze zijn er veel korter bij',
            'Het effect, want wie langsloopt raakt minder gewond',
            'Geen van de drie, want de band is niet veiliger geworden',
          ],
          answer: 'De blootstelling, want ze zijn er veel korter bij',
          hint: 'Kijk naar wat in het verhaal gelijk blijft en naar wat er verandert.',
          why: 'Blootstelling is hoe vaak of hoe lang mensen bij het gevaar zijn. Waarschijnlijkheid is de kans dat het misgaat als je er bent, en het effect is hoe erg dat is; die blijven gelijk. De band is even gevaarlijk gebleven: de score is lager, maar het risico is niet weg.',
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
          q: 'Maatregelen tegen een gevaar kun je in soorten verdelen. Welke soort is elk voorbeeld?',
          kind: 'match',
          pairs: [
            ['De ladder schrappen: de klus gaat vanaf de grond', 'Het gevaar weghalen'],
            ['Een minder giftige verf gebruiken', 'Vervangen door iets veiligers'],
            ['Een geluiddempende kap over de machine', 'Een technische maatregel'],
            ['Gehoorbescherming voor wie dichtbij werkt', 'Persoonlijke bescherming'],
          ],
          why: 'Zonder ladder kan niemand eraf vallen: het gevaar is weg. Andere verf is er nog wel, maar doet minder kwaad. Een kap dempt het geluid voor iedereen. Gehoorbescherming helpt alleen wie haar draagt, dus dat is de zwakste soort.',
        },
        {
          q: 'Twee collega’s geven dezelfde klus een risicoscore: kans × blootstelling × effect (Fine en Kinney). De een komt op 60 uit, de ander op 240. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Volgens de laagste score is bewezen dat de klus veilig is', 'De score helpt kiezen welk risico je het eerst aanpakt', 'Een van de twee heeft vast een rekenfout gemaakt', 'Zulke verschillen komen vaker voor, want het zijn schattingen', 'Met deze score is de verplichte RI&E niet meer nodig'],
          answers: ['De score helpt kiezen welk risico je het eerst aanpakt', 'Zulke verschillen komen vaker voor, want het zijn schattingen'],
          why: 'Ieder schat kans, blootstelling en effect zelf in, en dan lopen de uitkomsten snel uiteen. Praat dus over het verschil: wat zag de ander? Een lage score als bewijs van veiligheid gebruiken is gevaarlijk. En de RI&E, de verplichte risicobeoordeling, blijft gewoon nodig.',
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
          lintOk: 'A team leader’s safety round is the neighbouring routine: also a short safety check, at the wrong moment and by the wrong person.', q: 'Een ploeg staat bij een klep die vervangen moet worden. De voorman zegt: “Eerst de LMRA.” Wat gaat de ploeg doen?',
          hint: 'De L en de M staan voor laatste minuut. Waar ben je dan, en wie is daar?',
          options: ['Kort samen nagaan wat er hier en nu mis kan gaan', 'Met de teamleider een veiligheidsronde door de hal lopen', 'Het weekformulier van de veiligheidskundige invullen', 'De risicobeoordeling van het hele gebouw doorlezen'],
          answer: 'Kort samen nagaan wat er hier en nu mis kan gaan',
          why: 'LMRA staat voor laatste minuut risicoanalyse. De klus is dagen eerder gepland, en sindsdien kan er iets veranderd zijn: een natte vloer, een andere ploeg ernaast. Dat zie je pas als je er staat, vlak voor je begint.',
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
          why: 'Alleen de ploeg ziet hoe het er op dat moment echt uitziet: een natte vloer, een open luik, ander werk ernaast. En de ploeg loopt zelf het gevaar. Een check achter een bureau, dagen eerder, ziet dat niet.',
        },
        {
          q: 'Vlak voor een klus loopt de ploeg de vragen van de LMRA langs, een korte veiligheidscheck. Op één vraag is het antwoord onduidelijk. Wat doe je?',
          options: ['Beginnen en het in de gaten houden', 'Niet beginnen tot het duidelijk is', 'Het op het kaartje schrijven en beginnen', 'Een collega vragen eerst te beginnen'],
          answer: 'Niet beginnen tot het duidelijk is',
          why: 'Wat je niet weet, kan net het gevaar zijn: staat die leiding nog onder druk, is de stroom eraf? Uitzoeken kost een paar minuten. Laat een collega ook niet vast beginnen, want dan loopt hij het risico in plaats van jij.',
        },
        {
          q: 'Een operator ziet dat iemand elk moment zwaargewond kan raken. Artikel 29 van de Arbowet geeft hem dan een recht. Welk recht is dat?',
          options: ['Hij mag werk weigeren dat niet in zijn functieomschrijving staat', 'Hij mag het werk stilleggen en krijgt zijn loon doorbetaald', 'Hij mag een extra pauze nemen bij werk onder hoge werkdruk', 'Hij krijgt een vergoeding voor overleg over veiligheid'],
          answer: 'Hij mag het werk stilleggen en krijgt zijn loon doorbetaald',
          why: 'Niemand hoeft te kiezen tussen veilig zijn en betaald krijgen. Het gevaar moet wel ernstig zijn en meteen dreigen, naar zijn redelijk oordeel, en hij vertelt het direct aan zijn leidinggevende. Hoge werkdruk of een taak buiten je functie valt hier niet onder.',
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
          why: 'De check gaat over jou, deze plek en dit moment. Een maatregel die op papier staat, kan vergeten zijn, en het gereedschap in je hand kan verkeerd zijn. Wie de klus plande en wat hij kost, verandert niets aan het gevaar.',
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
          q: 'Een pers kan dichtgaan terwijl er nog een hand onder zit. Een fabriek noemt drie barrières: dingen die dat ongeluk moeten tegenhouden. Eén daarvan is “training van de operator”. Wat is daar mis mee?',
          hint: 'Stel dat de operator alles weet en toch een fout maakt. Wat houdt dan de pers tegen?',
          options: ['Een training helpt mensen, maar stopt zelf geen pers', 'Training is te duur om als echte barrière te tellen', 'Drie barrières is veel te veel voor één risico', 'Barrières horen fysieke hardware op de machine te zijn'],
          answer: 'Een training helpt mensen, maar stopt zelf geen pers',
          why: 'Ook een getrainde operator maakt weleens een fout, en dan is er niets dat de pers stopt. Training steunt een barrière, zoals weten wat je doet bij een alarm. Een barrière hoeft geen hardware te zijn: een geteste handeling van mensen kan ook tellen.',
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
          model: { id: 'eng.safety.bowtie.bowtie', after: 1 },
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
          model: { id: 'eng.safety.bowtie.barrier', after: 0 },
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
          model: { id: 'eng.safety.bowtie.numbers', after: 0 },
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
          q: 'Een bowtie is een tekening van één risico. Links staan de oorzaken, rechts de gevolgen. Wat staat er in het midden?',
          hint: 'Links staat hoe het kan beginnen, rechts wat er daarna kan gebeuren. Welk omslagpunt ligt daartussen?',
          options: ['De volledige lijst van mensen die aan het risico staan bloot', 'Het ergste gevolg dat het risico kan hebben', 'De barrière die de auditor het sterkst vond', 'Het top event: het moment dat de controle weg is'],
          answer: 'Het top event: het moment dat de controle weg is',
          why: 'In het midden zit het omslagpunt, bijvoorbeeld: er lekt gas uit de leiding. Links zie je hoe het zover kan komen en wat dat voorkomt. Rechts zie je wat er daarna kan gebeuren, zoals brand, en wat de schade beperkt. Het ergste gevolg staat dus rechts, niet in het midden.',
        },
        {
          q: 'Een oorzaak van een ongeluk komt regelmatig voor, en elke barrière, iets wat het ongeluk tegenhoudt, faalt soms. Je voegt nog een barrière toe die echt los staat van de rest. Wat gebeurt er per jaar met het aantal keren dat het misgaat?',
          options: ['Het gaat even vaak mis, maar de schade erna wordt kleiner', 'Het gaat vaker mis, want een extra barrière is een extra onderdeel dat kan falen', 'Het gaat veel minder vaak mis, want de faalkansen worden vermenigvuldigd', 'Niets verandert, zolang de eerste barrière goed blijft werken'],
          answer: 'Het gaat veel minder vaak mis, want de faalkansen worden vermenigvuldigd',
          why: 'Alleen als de barrières onafhankelijk zijn, vermenigvuldig je hun faalkansen en wordt de kans veel kleiner. Delen ze een sensor, dan geldt die som niet.',
        },
        {
          q: 'Bij een te hoog peil in een tank gaat er een alarm af én stopt de pomp vanzelf. Op papier zijn dat twee losse beveiligingen. Ze krijgen allebei hun meting van dezelfde sensor. Wat betekent dat?',
          options: ['Ze zijn sterker, want de sensor wordt twee keer uitgelezen', 'De sensor telt mee als een derde beveiliging', 'Als de sensor faalt, doen ze het allebei niet', 'Niets, zolang de sensor goed is afgesteld'],
          answer: 'Als de sensor faalt, doen ze het allebei niet',
          why: 'Zonder goede meting weet het alarm niets en de pomp ook niet. Op papier heb je twee kansen om het overlopen te stoppen, in het echt maar één. Ook een goed afgestelde sensor kan stukgaan. Met twee aparte sensoren zijn ze wel los van elkaar.',
        },
        {
          q: 'Een bowtie tekent één risico met de maatregelen (barrières) die een ongeval of de gevolgen ervan moeten tegenhouden. Welke situatie op de vloer is daarin een escalatiefactor?',
          hint: 'Een escalatiefactor tast een barrière zelf aan. In welke situatie doet iets wat je beschermt het niet meer?',
          options: ['Een deurbeveiliging die al maanden is uitgeschakeld', 'Een overdrukventiel dat jaarlijks wordt getest', 'Een afscherming met een geteste beveiliging', 'Een alarm met een getrainde reactie van de operator'],
          answer: 'Een deurbeveiliging die al maanden is uitgeschakeld',
          why: 'Een escalatiefactor is iets waardoor een maatregel het niet meer doet. De uitgeschakelde deurbeveiliging staat nog op de tekening, maar houdt niemand meer tegen. Zo lijkt het risico kleiner dan het is. De andere drie worden getest of geoefend en doen dus wat de tekening belooft.',
        },
        {
          q: 'Een tank mag niet overlopen. Nu kijkt één operator tijdens het vullen naar het peil, en meer is er niet. Welke toevoeging geeft de meeste zekerheid?',
          hint: 'Toets elke toevoeging: houdt ze zelf iets tegen, of steunt ze alleen de persoon die kijkt?',
          options: ['Een training over overlopen, die de operators ieder jaar herhalen', 'Een tweede operator die meekijkt en roept als het peil hoog wordt', 'Een bord bij de tank waarop het hoogste peil groot staat aangegeven', 'Een schakelaar die de pomp bij hoog peil stopt en die iemand vaak test'],
          answer: 'Een schakelaar die de pomp bij hoog peil stopt en die iemand vaak test',
          why: 'Training, een bord en een tweede kijker leunen allemaal op mensen die opletten. Worden die afgeleid, dan loopt de tank toch over. De schakelaar stopt de pomp ook dan. Door hem te testen weet je dat hij het doet als het nodig is.',
        },
      ],
      practice: [
        {
          q: 'Een bowtie is een tekening van één risico. Je maakt er een voor een tank die te vol kan raken. Welk voorbeeld hoort bij welk onderdeel van de tekening?',
          kind: 'match',
          pairs: [
            ['Oorzaak', 'De vulpomp stopt niet op tijd'],
            ['Top event', 'De vloeistof loopt over de rand van de tank'],
            ['Gevolg', 'De gemorste vloeistof vat vlam'],
            ['Escalatiefactor', 'De schakelaar die de pomp moet stoppen, is al maanden kapot'],
          ],
          why: 'In het midden staat het top event: het moment waarop je de controle kwijt bent. Links staan de oorzaken, rechts wat erop kan volgen. Een escalatiefactor is geen oorzaak van het overlopen zelf, maar iets waardoor een beveiliging het niet meer doet.',
        },
        {
          q: 'Op een tekening van een risico staan maatregelen tegen een ongeval. Sommige houden echt iets tegen: dat zijn barrières. Andere helpen er hooguit bij. Waaraan herken je een echte barrière? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij staat beschreven in de procedure', 'Hij houdt één oorzaak tegen of beperkt één gevolg', 'De ploeg heeft er een training over gehad', 'Hij werkt ook als een andere maatregel uitvalt', 'Je kunt testen of hij het doet', 'Er is iemand die hem onderhoudt, zodat hij blijft werken'],
          answers: ['Hij houdt één oorzaak tegen of beperkt één gevolg', 'Hij werkt ook als een andere maatregel uitvalt', 'Je kunt testen of hij het doet', 'Er is iemand die hem onderhoudt, zodat hij blijft werken'],
          why: 'Een barrière moet het doen op het moment dat het misgaat. Dat weet je pas als je hem kunt testen, als iemand hem onderhoudt en als hij niet samen met een andere uitvalt. Papier en training helpen mensen, maar stoppen zelf niets.',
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
      sober: true,
      gist: 'Elke verbetering verandert de risico’s, dus beoordeel een wijziging vóór de livegang; tijdelijke wijzigingen zijn de gevaarlijkste.',
      title: 'Lean-veranderingen en veiligheid: wijzigingsbeheer',
      pre: [
        {
          lintOk: 'An external ISO audit is a real check that might spot the blocked exit, only long after the move.', q: 'Een leanteam verplaatst een kanbanrek om een looproute te verkorten. Pas daarna ziet iemand dat het rek een nooduitgang half blokkeert. Welke routine had dit al bij het plan moeten vinden?',
          options: ['De vluchtwegcontrole, die facilitair twee keer per jaar doet', 'De opstartcontrole, een ronde langs de plek vlak voor gebruik', 'De wijzigingstoets, een korte vaste vragenlijst over risico’s', 'De 5S-ronde, die de teamleider iedere ochtend loopt'],
          answer: 'De wijzigingstoets, een korte vaste vragenlijst over risico’s',
          why: 'De wijzigingstoets (MOC) stelt bij het plan al vaste vragen, ook of er iets aan de vluchtwegen verandert. De opstartcontrole kijkt pas als alles er staat, of de afgesproken acties klaar zijn. De andere rondes komen later, en tot die tijd kunnen mensen bij brand niet goed weg.',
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
          model: { id: 'eng.safety.change.routine', after: 0 },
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
          lintOk: 'Reporting to the Labour Authority is a real legal duty after serious accidents, easily carried over to changes.', q: 'Een fabriek gaat op een andere manier werken, met andere risico’s. In artikel 5 van de Arbowet staat welk document de werkgever dan moet bijwerken. Welk document is dat?',
          options: ['De werkinstructies van de operators', 'Het opleidingsplan van de fabriek', 'Het noodplan van de fabriek', 'De risicobeoordeling van de fabriek'],
          answer: 'De risicobeoordeling van de fabriek',
          why: 'Ander werk geeft andere risico’s, en dan klopt de oude beoordeling (de RI&E) niet meer. Uit de nieuwe beoordeling volgt vaak dat ook instructies, opleiding of het noodplan anders moeten, maar daar gaat dit artikel niet over. Begin vóór de verandering: dan kun je een nieuw gevaar nog voorkomen.',
        },
        {
          q: 'Een kapotte leiding krijgt een omleiding, “voor een paar weken”. Waarom is zo’n tijdelijke wijziging vaak gevaarlijker dan een blijvende?',
          hint: 'Een noodoplossing voelt klein en tijdelijk. Wat doet dat gevoel met hoe zorgvuldig mensen ermee omgaan?',
          options: ['Niemand rekent hem goed na, en daarna blijft hij zitten', 'Een tijdelijke wijziging is meestal groter dan een blijvende', 'Een tijdelijke wijziging is in een fabriek verboden', 'Er is minder tijd en geld voor dan voor een blijvende'],
          answer: 'Niemand rekent hem goed na, en daarna blijft hij zitten',
          why: 'In Flixborough (1974) bezweek zo’n tijdelijke leiding, en kwamen 28 mensen om. “Het is maar voor even” voelt klein, dus de controle schiet erbij in. Spreek daarom vooraf een toets, een einddatum en een eigenaar af.',
        },
        {
          q: 'Een lijn is verbouwd en gaat morgen weer draaien. Vooraf waren een nieuw hek en een extra noodstop afgesproken. Op de actielijst staan die als klaar. Nu volgt de opstartcontrole (pre-startup review). Wat doe je?',
          hint: 'Kijk naar de naam: vlak voor de start. Wat is er op dat moment al gedaan, en wat weet je nog niet zeker?',
          options: ['Je loopt de actielijst nog eens door met het projectteam', 'Je vraagt bij de leverancier de papieren van de noodstop op', 'Je bespreekt met de ploeg welke risico’s de verbouwing geeft', 'Je kijkt bij de lijn of het hek er staat en de noodstop werkt'],
          answer: 'Je kijkt bij de lijn of het hek er staat en de noodstop werkt',
          why: 'Op papier is een punt snel afgevinkt. Bij de lijn zie je of het echt klaar is. Ontbreekt er iets, dan start de lijn niet: iemand kan anders bij bewegende delen komen. De risico’s bespreek je eerder, vóór de verbouwing. Papieren zijn nodig, maar tonen niet dat deze noodstop is aangesloten.',
        },
        {
          lintOk: 'The permit signature is a barrier that is on paper, the near miss of the question.', q: 'Een fabriek wil met minder mensen en minder papier werken. Bij welke verandering verdwijnt er veiligheid zonder dat iemand het in een document kan terugzien?',
          options: ['De tweede handtekening op de werkvergunning vervalt', 'De controleronde gaat uit het onderhoudsplan', 'De chef die uit gewoonte de sloten nakeek, vertrekt', 'Het gereedschap komt op borden aan de lijn te hangen'],
          answer: 'De chef die uit gewoonte de sloten nakeek, vertrekt',
          why: 'Dat de chef de sloten nakeek, had niemand opgeschreven. Als hij weg is, mist dus niemand het, tot het misgaat. Een handtekening en een ronde staan wel op papier; daar valt het schrappen op. Vraag daarom vooraf wat iemand allemaal ongemerkt doet.',
        },
        {
          q: 'Een teamleider wil een gehuurde pomp voor een proef met een tijdelijke slang aansluiten, “maar twee weken”. Wat vraag je?',
          options: ['Niets bijzonders: na twee weken is de slang toch weer weg', 'Een nieuw label op de gehuurde pomp met de naam van de verhuurder', 'Of de slang een CE-markering en een gegevensblad van de leverancier heeft', 'Een korte toets vooraf, een einddatum en een eigenaar voor de slang'],
          answer: 'Een korte toets vooraf, een einddatum en een eigenaar voor de slang',
          why: 'Ook in twee weken kan een slang losschieten. Kan hij tegen de druk en de vloeistof? Dat is de toets. Zonder einddatum hangt hij er volgend jaar nog, en zonder eigenaar haalt niemand hem weg. Een CE-markering zegt niets over deze plek.',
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
          q: 'Een fabriek kijkt vooraf of een verandering nieuwe risico’s geeft. Bij welke van deze veranderingen is dat nodig? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een lamp vervangen door dezelfde lamp', 'Minder operators per lijn', 'Een nieuwe layout met kortere looppaden', 'Een nieuw naambord op de productielijn', 'Een nieuw ploegenrooster'],
          answers: ['Minder operators per lijn', 'Een nieuwe layout met kortere looppaden', 'Een nieuw ploegenrooster'],
          why: 'Met minder mensen, een ander rooster of een andere route verandert wie er helpt, wie er moe is en waar mensen lopen. Zo ontstaan nieuwe risico’s, ook als de machine gelijk blijft. Dezelfde lamp of een naambord verandert niets aan het werk.',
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
          options: ['Ja: de noodstop haalt de energie van de machine', 'Ja: zolang een collega bij de knop blijft staan', 'Nee: eerst de energie eraf, op slot en nameten', 'Nee: hij moet wachten tot de machine is afgekoeld'],
          answer: 'Nee: eerst de energie eraf, op slot en nameten',
          why: 'Een noodstop kan falen of door iemand anders worden teruggezet. Hij haalt ook opgeslagen energie er niet af, zoals luchtdruk of een opgeheven last. Afkoelen alleen helpt daar niet tegen. Stoppen is dus nog geen veilig scheiden van de energie.',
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
          model: { id: 'eng.safety.loto.sources', after: 0 },
          ask: ['r1', 'c1'],
        },
        {
          id: 'steps',
          title: 'De volgorde van vergrendelen',
          teach: [
            'De volgorde: laat de betrokkenen weten wat je gaat doen; stop de machine normaal; scheid elke bron op zijn scheidingspunt; vergrendel, iedereen met zijn eigen slot en label. Met veel mensen gaan de sleutels in een groepsslotkast en hangt elke werker een persoonlijk slot op de kast.\n\nOntlaad of blokkeer dan de opgeslagen energie: lucht- en oliedruk aflaten, opgeheven delen ondersteunen. Controleer daarna of alles energieloos is: iedereen weg van de machine, proberen te starten, meten, manometers aflezen. Zet de bediening daarna terug op uit. Pas dan begin je.',
          ],
          why: ['De volgorde zorgt dat niets kan starten terwijl je werkt. Eerst scheiden en vergrendelen, dan de opgeslagen energie weghalen, en dan met een meting bewijzen dat alles echt dood is.'],
          simpler: ['Denk aan een lamp vervangen in de huiskamer. Je zegt het aan het huishouden, zet de groep in de meterkast uit en houdt de sleutel van de kast zelf in je zak. Je test de schakelaar en controleert de fitting met een spanningszoeker. Pas als die spanningsloos aangeeft, pak je hem aan.'],
          model: { id: 'eng.safety.loto.steps', after: 0 },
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
          q: 'Je moet met je handen in een machine. Waarom is het niet genoeg om eerst de noodstop in te drukken?',
          hint: 'Een knop zegt tegen de machine dat hij moet stoppen. Wat gebeurt er met de energie, en wie kan bij de knop?',
          options: ['Hij is te traag voor een machine die op volle snelheid draait', 'Iemand kan hem weer vrijgeven, en er kan nog druk of spanning op staan', 'Hij geldt niet voor machines met een tweede bedieningspaneel', 'Bij een kleine machine is de noodstop wel genoeg'],
          answer: 'Iemand kan hem weer vrijgeven, en er kan nog druk of spanning op staan',
          why: 'Een noodstop is bedoeld om snel te stoppen, niet om veilig te werken. Een collega die van niets weet, zet de machine zo weer aan. En een zware stempel kan nog zakken. Daarom gaat de energie eraf, hangt je eigen slot erop en controleer je of er niets meer beweegt.',
        },
        {
          q: 'Je moet in een hydraulische pers werken. De stroom is eraf en er hangt een slot op de schakelaar. Wat kan je dan nog verwonden?',
          hint: 'De elektriciteit is weg. Welke andere energie zit er nog in een pers?',
          options: ['De besturing van de pers, die de laatste slag nog afmaakt', 'De stoter, die nog boven in de pers hangt', 'De startknop, die een collega per ongeluk indrukt', 'De noodstop, die vanzelf terugveert'],
          answer: 'De stoter, die nog boven in de pers hangt',
          why: 'De stoter blijft door oliedruk omhoog, ook zonder stroom. Valt de druk weg of schuift er een klep, dan komt hij omlaag. Zet er een steunblok onder en laat de druk eraf voordat je erin werkt. De knoppen en de besturing doen niets meer zolang de stroom eraf en vergrendeld is.',
        },
        {
          q: 'Je hebt de energie gescheiden, vergrendeld en gelabeld, en de opgeslagen energie ontladen. Wat is de volgende stap?',
          options: ['Beginnen met het werk, want de bronnen zitten op slot', 'Energieloos controleren: starten proberen en meters lezen', 'De sleutel van je slot aan de teamleider geven', 'Het logboek tekenen, zodat de volgende ploeg het ook weet'],
          answer: 'Energieloos controleren: starten proberen en meters lezen',
          why: 'Misschien heb je de verkeerde schakelaar op slot gezet, of is er nog een tweede bron. Dat zie je niet aan de sloten. Probeer dus te starten, zet de bediening daarna weer op uit en meet of alles op nul staat. Pas dan begin je. De sleutel van je slot houd je zelf.',
        },
        {
          lintOk: '"The team leader is responsible, so he locks" is the real misconception that personal locks are meant to prevent.', q: 'Vier monteurs werken in een lijn. De stroom is met een slot uitgezet. De sleutel daarvan ligt in een kastje, waar mensen hun eigen slot op kunnen hangen. Wie hangt er een slot op dat kastje?',
          hint: 'Stel dat één van de vier nog binnen is als de anderen klaar zijn. Wat moet hem dan beschermen?',
          options: ['De teamleider, die verantwoordelijk is voor de hele ploeg', 'De monteur die de stroom heeft uitgezet', 'De vier monteurs, met ieder een eigen slot', 'Niemand: de sleutel ligt al veilig in het kastje'],
          answer: 'De vier monteurs, met ieder een eigen slot',
          why: 'Het kastje gaat pas open als het laatste slot eraf is. Zolang één monteur nog in de lijn zit, kan dus niemand bij de sleutel en blijft de stroom eraf. Hangt er maar één slot, dan kan die ene persoon zich vergissen in wie er nog binnen is.',
        },
        {
          q: 'Een monteur is om 14.00 uur naar huis gegaan, met zijn slot nog op de machine. De ploeg wil weer draaien. Wat is de juiste route?',
          options: [
            'Het slot doorknippen, nadat een collega in de machine heeft gekeken',
            'Een eigen slot ernaast hangen, de machine controleren en dan starten',
            'De vaste procedure: hem bellen, controleren, leidinggevende beslist',
            'De reservesleutel halen bij de leidinggevende en het slot openen',
          ],
          answer: 'De vaste procedure: hem bellen, controleren, leidinggevende beslist',
          why: 'Dat slot betekent: er kan iemand in de machine zijn. Misschien is hij terug, of ligt zijn werk half open. Alleen de eigenaar haalt zijn slot weg. Lukt dat niet, dan geldt een strenge procedure: hem bereiken, de machine controleren, en de leidinggevende laten beslissen. Knippen, een reservesleutel of starten met zijn slot er nog op is levensgevaarlijk.',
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
          q: 'Een monteur moet in een machine werken. Eerst zorgt hij dat ze niet onverwacht kan bewegen. In welke volgorde doet hij dat?',
          kind: 'order',
          items: ['Stop de machine op de normale manier', 'Sluit bij de stilstaande machine iedere energiebron af', 'Hang je eigen slot en label op die afsluiters', 'Haal de energie weg die er achter de sloten nog in zit', 'Bewijs nu door starten en meten dat er geen energie meer is'],
          why: 'Een slot past pas op een bron die al is afgesloten. Daarna kan er geen energie meer bij, dus haal je weg wat er nog in zit, zoals luchtdruk. Meten doe je als laatste: wat je daarvoor meet, kan nog veranderen. Dit heet vergrendelen.',
        },
        {
          q: 'Vóór onderhoud moet alle energie van een machine eraf. Je zoekt dus eerst welke soorten energie erin zitten. Welk voorbeeld hoort bij welke soort?',
          kind: 'match',
          pairs: [
            ['Pneumatisch', 'Perslucht in een luchtketel'],
            ['Hydraulisch', 'Olie onder druk in een vat'],
            ['Mechanisch', 'Een gespannen veer of een opgeheven last'],
            ['Elektrisch', 'Een kabel naar de hoofdschakelaar'],
          ],
          why: 'Een stekker eruit is niet genoeg: samengeperste lucht, olie onder druk of een gespannen veer kan daarna nog steeds iets laten bewegen. Elke soort sluit je daarom op een eigen manier af, bijvoorbeeld met een schakelaar, een kraan of een blok onder de last.',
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
          model: { id: 'eng.safety.nen3140.roles', after: 0 },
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
            text: 'Een consultant bij een netbeheerder wil de tijd opnemen van een kabelreparatie bij een netstation, een klein gebouwtje waar het middenspanningsnet wordt geschakeld en omlaag getransformeerd. Een dag van tevoren vraagt ze de planner wie de WV van de klus is en belt ze hem: mag ze meekijken, en wat heeft ze nodig?\n\nOp de dag zelf, bij het netstation, geeft de WV de consultant haar instructie: ze blijft buiten het afgezette gebied, draagt de helm en de vlamboogwerende kleding die hij haar geeft, en komt nergens aan. De ploeg schakelt de kabel vrij, vergrendelt hem, meet dat hij spanningsloos is en aardt hem en sluit hem kort (verbindt de aders met elkaar en met aarde, zodat spanning die per ongeluk terugkomt naar de aarde wegvloeit en niet door iemand heen) volgens een schakelprogramma dat de IV heeft goedgekeurd. Zij noteert tijden en stelt haar vragen in de pauzes, niet tijdens het schakelen.',
            split: 'Op de dag zelf, bij het netstation, geeft de WV de consultant haar instructie:',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Wie is de WV op deze klus? Dan vraag ik hem waar jij kunt staan.”',
      recall: [
        {
          q: 'Een ploeg werkt volgens NEN 3140, de norm voor veilig werken aan elektrische installaties tot 1.000 volt wisselspanning. Nu krijgt ze een klus aan een installatie van 10.000 volt. Welke norm hoort daarbij?',
          options: ['NEN 3140, met extra toezicht op de installatie', 'NEN 3840, voor werken aan hoogspanning', 'NEN 1010, voor het aanleggen van installaties', 'VCA, voor algemene veiligheid op het werk'],
          answer: 'NEN 3840, voor werken aan hoogspanning',
          why: '10.000 volt is hoogspanning en vraagt strengere afspraken: de stroom kan al overspringen als je te dichtbij komt. Daarvoor is er NEN 3840. NEN 1010 gaat over het aanleggen van installaties, niet over eraan werken. VCA is een certificaat over algemene veiligheid.',
        },
        {
          q: 'Tijdens een klus aan een schakelkast loopt het anders dan gepland. De ploeg wil weten hoe ze nu verder moet. Bij wie moet ze op de werkplek als eerste zijn?',
          options: ['De installatieverantwoordelijke (IV), want die gaat over de hele installatie', 'De werkverantwoordelijke (WV), want die heeft de leiding over deze klus', 'De voldoende onderricht persoon (VOP), want die doet het werk zelf', 'De veiligheidskundige, want die gaat over de risico’s in het bedrijf'],
          answer: 'De werkverantwoordelijke (WV), want die heeft de leiding over deze klus',
          why: 'De werkverantwoordelijke leidt één klus en is op de plek. Hij weet wat er is afgesproken en kan het werk stoppen of aanpassen. De installatieverantwoordelijke gaat over de installatie als geheel en geeft vooraf toestemming. Een VOP mag een afgebakende taak doen, maar niet over de klus beslissen.',
        },
        {
          lintOk: 'VCA is the safety certificate most contractors hold, so it is easily taken for an electrical appointment.', q: 'Een ervaren elektromonteur van een ander bedrijf springt een dag bij in jullie fabriek. Hij kent dit type schakelkast goed en heeft een VCA-diploma. Mag hij eraan werken?',
          hint: 'Iets kunnen en iets mogen zijn twee dingen. Wie gaat er over het mogen?',
          options: ['Ja, want zijn ervaring en diploma zijn genoeg', 'Nee, eerst moet hij schriftelijk zijn aangewezen', 'Ja, zolang een collega van jullie met hem meekijkt', 'Nee, eerst moet hij een cursus over deze kast volgen'],
          answer: 'Nee, eerst moet hij schriftelijk zijn aangewezen',
          why: 'De werkgever gaat vooraf na of iemand deze installatie kent en legt vast wat hij mag. Een vakman kent hier misschien de gevaren niet, dus zomaar beginnen is gevaarlijk, ook met een collega erbij. Een VCA-diploma gaat over algemene veiligheid. Een cursus is niet altijd nodig, de aanwijzing wel.',
        },
        {
          q: 'Bij elektrotechnisch werk kan iemand VP (vakbekwaam persoon) of VOP (voldoende onderricht persoon) zijn. Wat is het verschil?',
          hint: 'V staat voor vakbekwaam of voor voldoende onderricht. Wat verwacht je van een vakman, en wat van iemand met alleen instructie?',
          options: ['Een VOP heeft meer ervaring dan een VP en mag meer', 'Een VP beoordeelt de risico’s; een VOP doet vaste taken', 'Het zijn twee namen voor dezelfde rol in een andere norm', 'Een VP werkt aan hoogspanning, een VOP aan laagspanning'],
          answer: 'Een VP beoordeelt de risico’s; een VOP doet vaste taken',
          why: 'Een VOP heeft uitleg gekregen over een paar taken en blijft daarbij. Ziet het er anders uit dan uitgelegd, dan stopt hij en vraagt hij het. Een VP heeft genoeg opleiding en ervaring om zelf te bepalen of en hoe het veilig kan.',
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
          q: 'NEN 3140 is de Nederlandse norm voor veilig werken aan elektrische installaties. Die norm kent vier rollen. Wat doet elke rol?',
          kind: 'match',
          pairs: [
            ['Installatieverantwoordelijke (IV)', 'Zorgt dat het geheel veilig blijft en geeft toestemming'],
            ['Werkverantwoordelijke (WV)', 'Heeft ter plaatse de leiding over één klus'],
            ['Vakbekwaam persoon (VP)', 'Beoordeelt zelf de elektrische risico’s van een klus'],
            ['Voldoende onderricht persoon (VOP)', 'Doet een afgebakende taak na uitleg'],
          ],
          why: 'Zo is altijd duidelijk wie waarover beslist. De IV kijkt naar het geheel, de WV naar één klus. Een VP heeft genoeg kennis om zelf een nieuwe situatie te beoordelen. Een VOP heeft die kennis niet en blijft dus bij de taak die is uitgelegd.',
        },
        {
          q: 'Je bent consultant en hebt geen opleiding in elektriciteit. Je bezoekt een ruimte met schakelkasten. Iemand die daar bevoegd is, begeleidt je. Wat mag je doen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een schakelaar terugzetten die is uitgevallen', 'Staan op de plek die je begeleider aanwijst', 'Met je begeleider meelopen door de ruimte', 'Een kast openen als de hoofdschakelaar uit staat', 'In een pauze vragen stellen over het werk'],
          answers: ['Staan op de plek die je begeleider aanwijst', 'Met je begeleider meelopen door de ruimte', 'In een pauze vragen stellen over het werk'],
          why: 'Een leek ziet niet waar nog spanning op staat, ook niet als de hoofdschakelaar uit is. Daarom raak je niets aan: geen deur, kap of schakelaar. Kijken, meelopen en vragen stellen mag, zolang je begeleider zegt waar je veilig staat.',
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
      sober: true,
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
            ask: 'Wat moet er nog gebeuren voordat de scheidingen op het aggregaat eraf mogen?',
            reveal: 'De brandwacht blijft de vastgestelde tijd na het lassen, omdat smeulend materiaal later kan opvlammen. De ploegleider geeft de vergunning persoonlijk terug; de afgever loopt het gebied door en controleert het, ook onder het bordes en rond het aggregaat. Pas als hij tekent dat het veilig is, gaan de scheidingen eraf en start het aggregaat weer. Sommige bedrijven sluiten de vergunning bij die handtekening, andere pas als er getest is. Liep de klus na 16.00 uur door of over in de volgende dienst, dan wordt de vergunning verlengd of persoonlijk overgedragen, niet gewoon open gelaten.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Is de vergunning getekend, en wie is de afgever als er iets verandert?”',
      recall: [
        {
          lintOk: 'The safety specialist is the obvious but wrong person to release the area: that is the issuer.', q: 'Een ploeg wil een leiding openen. Op de werkvergunning moet iemand verklaren dat het daar veilig genoeg is om te beginnen. Wie doet dat?',
          options: ['De ploegleider, die de vergunning aanneemt', 'Wie de vergunning uitgeeft, vaak iemand van productie', 'De veiligheidskundige, bij het begin van de dienst', 'Iemand uit de ploeg, na het lezen van de vergunning'],
          answer: 'Wie de vergunning uitgeeft, vaak iemand van productie',
          why: 'Wie de vergunning uitgeeft (de afgever) gaat over het gebied. Hij weet wat daar draait en of de kleppen dicht zijn. De ploegleider kent dat gebied niet; hij neemt de vergunning aan (de houder) en legt de ploeg uit wat de afspraken zijn.',
        },
        {
          q: 'In een fabriek met ploegendienst staat op een werkvergunning welke klus waar mag, en met welke maatregelen. Op welke momenten gaat het met zo’n vergunning het vaakst mis?',
          options: ['Als de vergunning wordt geprint en gekopieerd', 'Bij de ploegwissel en bij het teruggeven na de klus', 'Als de ploeg de beschermingsmiddelen krijgt', 'In de lunchpauze, als er niemand aan het werk is'],
          answer: 'Bij de ploegwissel en bij het teruggeven na de klus',
          why: 'Dan neemt iemand het over die er niet bij was. Op het olieplatform Piper Alpha wist de nachtploeg niet dat van een pomp een veiligheidsklep was weggehaald. Ze startte hem, en 167 mensen kwamen om. Praat elkaar dus bij op de plek zelf.',
        },
        {
          q: 'Een lasser is klaar met zijn klus. Naast hem stond een brandwacht: iemand die op beginnend vuur let. Die blijft na het lassen nog een vastgestelde tijd staan. Waarom?',
          options: ['Om het gebied op te ruimen voor de volgende klus', 'Omdat smeulend materiaal later kan opvlammen', 'Om de vergunning in te vullen en af te sluiten', 'Omdat de lasser na de klus even pauze nodig heeft'],
          answer: 'Omdat smeulend materiaal later kan opvlammen',
          why: 'Vonken springen ver weg en komen in kieren of stof terecht. Daar kan het lang smeulen voordat je vlammen ziet. Als de brandwacht meteen vertrekt, merkt niemand het op tijd. Opruimen en papierwerk horen bij de lasser en de vergunning.',
        },
        {
          q: 'Iemand moet een lege tank in om die schoon te maken. Daar hoort een werkvergunning bij: een formulier met de maatregelen voor deze klus. Welke meting staat daar meestal op, voordat hij naar binnen gaat?',
          options: ['Een wanddiktemeting', 'Een gasmeting', 'Een trillingsmeting', 'Een drukproef'],
          answer: 'Een gasmeting',
          why: 'In een gesloten tank kan te weinig zuurstof zitten, of gas dat giftig is of kan ontploffen. Dat zie of ruik je niet betrouwbaar, en iemand kan binnen seconden bewusteloos raken. De andere metingen zeggen iets over de tank, niet over de lucht erin.',
        },
        {
          q: 'Een afgever tekent om 7.55 uur de vergunning voor het lassen zonder ter plaatse te gaan kijken: “het is dezelfde klus als gisteren”. Wat is het probleem?',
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
          items: ['Het werk is klaar', 'De houder brengt de vergunning persoonlijk terug', 'De afgever loopt het gebied van die vergunning na', 'De afgever tekent dat er in dat gebied veilig weer stroom en druk op mag', 'De kleppen gaan na die handtekening weer open en de stroom gaat erop'],
          why: 'De afgever kijkt eerst of iedereen weg is en alles weer vastzit. Pas na zijn handtekening komt er weer stroom of druk op. Anders kan een leiding vollopen terwijl iemand er nog aan werkt. In sommige fabrieken blijft de vergunning daarna nog open tot de installatie is getest.',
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
          lintOk: 'A thicker suit is the measure most people reach for; it protects the person and leaves the energy unchanged.', q: 'In een schakelkast kan een vlamboog ontstaan, een soort elektrische explosie die veel hitte geeft. Welke verandering zorgt dat er bij zo’n explosie minder hitte vrijkomt?',
          options: ['Een dikker pak voor wie aan de kast werkt', 'Een isolerende mat voor wie aan de kast werkt', 'Een kortere klus bij de open kast', 'Een beveiliging die de stroom sneller uitschakelt'],
          answer: 'Een beveiliging die de stroom sneller uitschakelt',
          why: 'Een vlamboog brandt zolang er stroom is. Gaat de stroom sneller uit, dan brandt hij korter en geeft hij minder hitte. Een pak houdt hitte tegen, maar maakt die niet kleiner. Een mat helpt tegen een schok. Een kortere klus maakt alleen de kans kleiner.',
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
            'Vlamboogwerende kleding (arc-rated clothing) heeft een waarde in cal/cm², uit stoftesten. Die moet minstens de berekende invallende energie voor de taak zijn; gewoon katoen of polyester kan vlam vatten of smelten en brandwonden erger maken. Gelaatsschermen en handschoenen hebben ook een waarde.\n\nMaar kleding is PBM, de onderkant van de strategie. Daarboven: spanningsloos werken volgens de vijf veiligheidsregels (vrijschakelen, vergrendelen, meten, aarden en kortsluiten, afschermen), op afstand schakelen van buiten de ruimte, en installaties die een interne vlamboog binnen houden.',
          ],
          why: ['Kleding vangt energie op bij de persoon, maar de boog blijft even heftig. Maatregelen die het gevaar wegnemen of de boog voorkomen werken voor iedereen, ook voor wie geen pak draagt.'],
          simpler: ['Denk aan een helm bij een rotswand waar steentjes afbreken. De helm vangt een steen op, maar het steenvallen gaat door. Beter is de wand vastzetten met een net. De helm is wat overblijft als dat niet kan.'],
          ask: ['r3', 'c1'],
        },
        {
          id: 'zones',
          title: 'Zones rond spanning',
          teach: [
            'NEN-EN 50110 tekent zones rond delen onder spanning. De zone voor werken onder spanning (live working zone) ligt zo dichtbij dat je het deel kunt aanraken, of dat de stroom kan overspringen. Wie erin komt, werkt onder spanning. Dat doen alleen speciaal opgeleide ploegen met speciaal gereedschap en eigen procedures. Daaromheen ligt de nabijheidszone (vicinity zone): je raakt niets aan, maar bent wel dichtbij.\n\nDe afstanden hangen af van de spanning en staan in de norm. Netbeheerders hebben daarbovenop eigen sectorregels, de BEI (Bedrijfsvoering Elektrische Installaties).',
            'Moet je werken vlak bij een deel onder spanning? De regel is: eerst uitschakelen. Alleen als dat aantoonbaar niet kan, is er een andere manier.\n\nLiefst een scherm of isolerende kap voor het deel. Dan mogen mensen met elektrische instructie er werken. Mensen zonder die instructie mogen het alleen als een vakbekwaam persoon steeds toekijkt.\n\nKan een scherm niet? Dan houd je een veilige afstand. Dat mogen alleen mensen met elektrische instructie. Vooraf hoort iedereen waar de grens ligt, en iemand let op dat niemand te dichtbij komt.',
          ],
          why: [
            'Hoe dichter je bij een spanningvoerend deel komt, hoe groter de kans dat je het raakt of dat er een boog ontstaat. Daarom zijn er zones met eigen regels, en alleen opgeleide mensen mogen in de binnenste.',
            'Is de spanning eraf, dan kan een misstap geen schok geven. Een scherm houdt je ook tegen als je struikelt. Afstand werkt alleen als je weet waar het gevaar zit en blijft opletten.',
          ],
          simpler: [
            'Denk aan een weiland met een stier. Alleen de boer, die het dier kent, stapt binnen het hek. Ook vlak langs het hek loop je niet zomaar. Zo werken de zones om onderdelen onder spanning: binnenin de getrainde ploeg, daaromheen alleen met maatregelen.',
            'Denk aan een diepe put op een bouwplaats. Het beste is de put dichtgooien. Kan dat niet, dan zet je er een hek omheen, en een bezoeker loopt mee met een begeleider. Kan ook een hek niet, dan komen er alleen mensen die de put kennen, en die blijven ruim van de rand.',
          ],
          model: { id: 'eng.safety.arcflash.zones', after: 1 },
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
          lintOk: 'A line marked for visitors is a real boundary on a switchgear floor, easily taken for the arc flash boundary.', q: 'Bij een vlamboog, een soort elektrische explosie, komt veel hitte vrij. Rond een schakelkast horen verschillende denkbeeldige grenzen. Eén daarvan is de vlambooggrens. Wat geeft die aan?',
          hint: 'Rond een kast kun je op verschillende manieren gewond raken. Welke daarvan hoort bij het woord vlamboog?',
          options: ['Tot waar je blote huid nog een ernstige brandwond kan oplopen', 'Tot waar je zo dichtbij bent dat je onder spanning werkt', 'Tot waar een scherm je tegen aanraken moet beschermen', 'Tot waar je nog geraakt kunt worden door rondvliegend metaal'],
          answer: 'Tot waar je blote huid nog een ernstige brandwond kan oplopen',
          why: 'Op deze grens is de hitte gezakt tot 1,2 cal/cm²: blote huid kan daar nog net een tweedegraads brandwond krijgen. Dichterbij heb je dus beschermende kleding nodig. De andere afstanden gaan over aanraken: de zone voor werken onder spanning en de nabijheidszone daaromheen.',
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
          q: 'Een bedrijf koopt kleding die een ploeg beschermt tegen een vlamboog, een soort elektrische explosie. Maatregelen tegen gevaar zijn te ordenen van sterk naar zwak. Waar hoort deze kleding?',
          options: ['Hoog, bij de techniek, want de kleding is getest', 'Bovenaan, want zo wordt een brandwond voorkomen', 'Onderaan, want de explosie kan nog steeds komen', 'In het midden, want de ploeg krijgt er uitleg bij'],
          answer: 'Onderaan, want de explosie kan nog steeds komen',
          why: 'De kleding haalt het gevaar niet weg. Ze helpt één persoon, en alleen als die haar draagt en ze dik genoeg is. De spanning eraf halen of op afstand schakelen is sterker. Daarna pas komt persoonlijke bescherming (PBM).',
        },
        {
          q: 'Op een schakelkast staat hoeveel hitte er vrijkomt bij een vlamboog, een soort elektrische explosie. Dat is vorig jaar berekend. Sindsdien is de tijd veranderd waarna de beveiliging de stroom uitschakelt. Wat moet er met het label gebeuren?',
          options: ['Laten hangen, want aan de kast zelf is niets veranderd', 'De datum vernieuwen, want het label is al een jaar oud', 'De hitte opnieuw berekenen, want de boog kan nu langer branden', 'Laten hangen, en voor de zekerheid dikkere kleding dragen'],
          answer: 'De hitte opnieuw berekenen, want de boog kan nu langer branden',
          why: 'Hoe langer een vlamboog brandt, hoe meer hitte. Schakelt de beveiliging later uit, dan komt er meer hitte vrij dan op het label staat, en kiest een ploeg te lichte bescherming. Een dik pak op goed geluk helpt niet: je weet niet of het genoeg is.',
        },
        {
          q: 'Schilders zonder elektrische opleiding moeten werken vlak bij een deel dat onder spanning staat. Eerst uitschakelen is de regel, maar dat kan hier aantoonbaar niet. Ze hoeven het deel niet aan te raken. Wat moet er minstens geregeld zijn?',
          hint: 'Je raakt niets aan, maar één misstap is genoeg. Wat moet er dan al geregeld zijn voordat je begint?',
          options: ['Vlamboogkleding, een gelaatsscherm en handschoenen voor de ploeg', 'Een scherm voor het deel, en steeds een vakman die toeziet', 'Geïsoleerd gereedschap en een ploeg voor werk onder spanning', 'Een lint, een waarschuwingsbord bij het deel en een bespreking'],
          answer: 'Een scherm voor het deel, en steeds een vakman die toeziet',
          why: 'Eén misstap of een lange ladder raakt het deel, en dat kan dodelijk zijn. Een scherm voorkomt dat, en de vakman ziet gevaar dat schilders niet zien. Kleding of een lint houdt niemand tegen. Geïsoleerd gereedschap is voor een ploeg die het deel zelf aanraakt. Kan de spanning er toch af, schakel dan altijd eerst uit.',
        },
      ],
      practice: [
        {
          q: 'Bij werk aan een schakelkast kan een vlamboog ontstaan, een soort elektrische explosie. Daarom zijn er begrippen voor hitte en afstand. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Invallende energie', 'Hoeveel hitte er aankomt bij wie aan de kast werkt'],
            ['Vlambooggrens', 'Tot waar je zonder bescherming een ernstige brandwond kunt krijgen'],
            ['Zone voor werken onder spanning', 'Vlak bij de spanning, waar speciaal opgeleide ploegen mogen komen'],
            ['Nabijheidszone', 'Iets verder weg, waar een scherm of veilige afstand nodig is'],
          ],
          why: 'De hitte bepaalt welke kleding iemand nodig heeft. De vlambooggrens (waar de hitte tot 1,2 cal/cm² is gezakt) zegt wie op afstand moet blijven. De twee zones gaan over iets anders: het gevaar dat je een deel onder spanning raakt.',
        },
        {
          q: 'In een schakelkast kan een vlamboog ontstaan, een soort elektrische explosie. Een bedrijf koopt daarom kleding die tegen de hitte beschermt. Welke maatregelen zijn sterker dan die kleding? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een gelaatsscherm dat meer hitte aankan', 'De spanning eraf halen en meten dat die eraf is', 'De schakelaar bedienen van buiten de ruimte', 'Handschoenen die meer hitte aankunnen', 'Kasten plaatsen die de explosie binnen houden'],
          answers: ['De spanning eraf halen en meten dat die eraf is', 'De schakelaar bedienen van buiten de ruimte', 'Kasten plaatsen die de explosie binnen houden'],
          why: 'Kleding, scherm en handschoenen werken pas als het al misgaat, en alleen voor wie ze goed draagt. Zonder spanning is er geen vlamboog. Wie buiten staat of voor een kast die de explosie binnen houdt, wordt niet geraakt.',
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
          def: 'De zone rond de zone voor werken onder spanning. Kan de spanning er niet af, dan is hier een scherm of een veilige afstand nodig.',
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
          model: { id: 'eng.safety.guarding.guards', after: 1 },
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
          model: { id: 'eng.safety.guarding.twohand', after: 0 },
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
          q: 'Om een machine staat een hek met een deur, en op die deur zit een veiligheidsschakelaar. Wat hoort er te gebeuren als iemand de deur opent terwijl de machine draait?',
          hint: 'Het is meer dan een deur: er zit een schakelaar op. Wat moet er gebeuren bij openen, en daarna?',
          options: ['De machine draait door, want het hek houdt mensen op afstand', 'Er klinkt een zoemer, zodat de operator de machine kan stoppen', 'De machine stopt, en start niet zolang de deur openstaat', 'De machine vraagt een code voordat iemand verder mag'],
          answer: 'De machine stopt, en start niet zolang de deur openstaat',
          why: 'Wie door de deur gaat, kan bij de bewegende delen. De schakelaar stopt die zelf, zonder dat iemand eraan hoeft te denken. En hij voorkomt dat een collega start terwijl er nog iemand binnen is. Dit heet een beveiligde afscherming.',
        },
        {
          q: 'Een pers gaat pas dicht als de operator met elke hand een knop vasthoudt. Een collega staat ernaast en geeft plaatjes aan. Wie is door die twee knoppen beschermd?',
          hint: 'Denk aan waar de handen zijn van degene die drukt, en waar die van een collega kunnen zijn.',
          options: ['Allebei, want zonder de knoppen gaat de pers niet dicht', 'De collega, want die hoeft geen knop vast te houden', 'Iedereen die een opleiding voor deze pers heeft gehad', 'Alleen de operator, want zijn handen zijn bij de knoppen'],
          answer: 'Alleen de operator, want zijn handen zijn bij de knoppen',
          why: 'De collega heeft zijn handen vrij. Drukt de operator terwijl hij een plaatje aangeeft, dan kan zijn hand onder de pers zitten. Dat is levensgevaarlijk. Voor hem is een andere bescherming nodig, zoals een hek of een lichtscherm. Een opleiding houdt een pers niet tegen.',
        },
        {
          lintOk: 'Muting is the permitted pause that is easily taken for a bridge; the why explains the difference.', q: 'Een lichtscherm stopt een machine steeds zonder dat er iemand staat. Een monteur legt een draadje in de schakelkast, zodat het scherm de machine niet meer kan stoppen. Wat heeft hij gedaan?',
          options: ['Een beveiliging omzeild, dus het gevaar is terug', 'De storing verholpen tot er een nieuw scherm is', 'Het scherm een pauze gegeven die in het ontwerp zit', 'Het scherm gereset na een stop zonder reden'],
          answer: 'Een beveiliging omzeild, dus het gevaar is terug',
          why: 'De machine draait weer, maar stopt ook niet meer voor een hand. Dat is geen reparatie: de oorzaak van de onterechte stops is er nog. Sommige schermen hebben wel een ingebouwde pauze (muting), maar die geldt voor een vaste situatie en is getest.',
        },
        {
          q: 'Operators hebben de afscherming van hun machine buiten werking gezet. Wat zegt dat je meestal?',
          options: ['De operators geven niks om veiligheid', 'De afscherming is te oud en moet worden vervangen', 'De afscherming zit het werk in de weg', 'De operators kennen de werking van de afscherming niet'],
          answer: 'De afscherming zit het werk in de weg',
          why: 'Moet iemand tien keer per dag een kap losschroeven voor een vastloper, dan blijft die kap een keer open. Laat de machine pas weer draaien als de afscherming terug zit, en zoek uit wat er in de weg zat. Boos worden alleen lost dat niet op.',
        },
        {
          q: 'Bij elke ombouw van een machine halen operators een afscherming weg, en iemand wil hen allemaal nog een keer waarschuwen. Welke vraag brengt je verder?',
          options: ['Welke operator haalt de afscherming het vaakst weg, en in welke dienst?', 'Hoe vaak moet de afscherming per dienst open, en waarvoor?', 'Wanneer zijn de operators voor het laatst getraind in het gebruik van afschermingen?', 'Hoeveel borden en waarschuwingslabels hangen er bij de machine?'],
          answer: 'Hoe vaak moet de afscherming per dienst open, en waarvoor?',
          why: 'Omzeilen vertelt dat de afscherming het werk in de weg zit. Wie dat ontwerpprobleem vindt, kan het oplossen, en dat werkt beter dan opnieuw waarschuwen. Tot die tijd geldt: afscherming eraf is machine uit.',
        },
        {
          q: 'Een lichtscherm stopt een pers zodra een hand door de lichtstralen gaat. Om vloerruimte te winnen is het scherm dichter bij de pers gezet. Wat is het risico?',
          options: ['De afscherming gaat sneller stuk', 'Een hand is bij de pers voordat die stilstaat', 'De machine heeft meer onderhoud nodig', 'De operators moeten een langere route lopen'],
          answer: 'Een hand is bij de pers voordat die stilstaat',
          why: 'Een pers staat niet meteen stil: het remmen kost tijd. Daarom staat het scherm zo ver weg dat je hand er in die tijd niet bij kan. Zet je het dichterbij, dan ziet het scherm je hand nog wel, maar komt de stop te laat.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek kiest per plek hoe mensen veilig blijven bij een draaiende machine. Wat past bij elke beveiliging?',
          kind: 'match',
          pairs: [
            ['Een vaste kap', 'Een plek waar bij normaal werk niemand hoeft te komen'],
            ['Een deur die bij openen de machine stopt', 'Een plek waar mensen regelmatig in moeten'],
            ['Een lichtscherm', 'Een opening die open moet blijven, zonder deur'],
            ['Twee knoppen die je met beide handen vasthoudt', 'Beschermt wie de machine bedient, maar niet wie ernaast staat'],
          ],
          why: 'De keuze hangt af van hoe vaak iemand erbij moet. Een kap die iedere dag los moet, blijft al snel af. Daar past een deur die de machine stopt beter. Een lichtscherm ziet een hand in een opening. Twee knoppen houden alleen de handen van de bediener weg.',
        },
        {
          q: 'Je loopt met een monteur langs de machines. Hij zoekt beveiligingen die iemand buiten werking heeft gezet. Welke van deze horen op zijn lijst? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een deurschakelaar die met tape is vastgeplakt', 'Een lichtscherm dat op de berekende afstand staat', 'Een reservesleutel in de schakelaar van een deur die openstaat', 'Een deurschakelaar die volgens plan wordt getest', 'Een lichtscherm dat met een draadje is overbrugd, zodat het niets meer stopt'],
          answers: ['Een deurschakelaar die met tape is vastgeplakt', 'Een reservesleutel in de schakelaar van een deur die openstaat', 'Een lichtscherm dat met een draadje is overbrugd, zodat het niets meer stopt'],
          why: 'Tape, een losse sleutel en een draadje doen alle drie hetzelfde: de machine denkt dat alles dicht is, terwijl iemand erbij kan. Dat heet omzeilen. Een test en een goede afstand zorgen er juist voor dat de beveiliging blijft werken.',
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
          model: { id: 'eng.safety.machinerisk.steps', after: 1 },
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
            'Waar een beveiliging de machine op tijd moet stoppen, volgt haar plek uit de veiligheidsafstand van ISO 13855, S = K × T + C (uitgave 2010; de nieuwere splitst C op), waarin S de afstand is, K de naderingssnelheid van een hand, T de totale stoptijd en C een toeslag. Let op: T, de totale stoptijd (stopping time), ligt niet vast.\n\nRemmen slijten, lasten en snelheden veranderen. Voor een hand die met de 2.000 mm/s uit de norm beweegt, vraagt elke 0,1 s extra stoptijd 200 mm meer afstand.',
          ],
          why: ['Een rem remt met de tijd minder goed, dus dezelfde machine heeft later meer afstand nodig om te stoppen. Een scherm op een catalogusgetal beschermt dan op papier, niet in de praktijk.'],
          simpler: ['Denk aan een slee op een besneeuwde helling. Op verse sneeuw stop je snel, maar wordt de baan gladder, dan schuif je verder door. De afstand die vorige week genoeg was, geldt vandaag niet meer.'],
          model: { id: 'eng.safety.machinerisk.stoptime', after: 0 },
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
          q: 'Een ontwerper wil een machine veilig maken. De norm ISO 12100 geeft daarvoor drie stappen. In welke volgorde zet hij die?',
          options: ['Het gevaar wegontwerpen, dan afschermen, dan waarschuwen', 'Afschermen, dan waarschuwen, dan het gevaar wegontwerpen', 'Waarschuwen, dan het gevaar wegontwerpen, dan afschermen', 'Het gevaar wegontwerpen, dan waarschuwen, dan afschermen'],
          answer: 'Het gevaar wegontwerpen, dan afschermen, dan waarschuwen',
          why: 'Een gevaar dat er niet is, kan niemand verwonden. Wat overblijft, scherm je af: een kap werkt ook als iemand niet oplet. Een waarschuwing werkt pas als mensen die lezen en volgen, dus die komt als laatste.',
        },
        {
          q: 'Een fabrikant heeft een machine veilig ontworpen, er een kap op gezet en waarschuwingen aangebracht. In de gebruiksaanwijzing beschrijft hij ook het restrisico. Wat is dat?',
          hint: 'Rest betekent wat overblijft. Waarna blijft er iets over, als je de stappen van een risicobeoordeling volgt?',
          options: ['Het risico dat er was voordat hij begon', 'Het risico waarvoor de operator tekent', 'Het risico als de machine is uitgeschakeld', 'Het risico dat er na die maatregelen nog is'],
          answer: 'Het risico dat er na die maatregelen nog is',
          why: 'Geen machine is helemaal zonder risico. Een mes moet scherp blijven, ook achter een kap. De gebruiker moet weten wat er nog kan gebeuren, zodat hij er zelf rekening mee houdt. Daarom staat het in de gebruiksaanwijzing.',
        },
        {
          q: 'Een lichtscherm staat zo ver van een pers dat die stilstaat voordat je hand er is. Nu krijgt de pers een zwaardere matrijs en gaat ze sneller. De rem blijft hetzelfde. Klopt de afstand nog?',
          options: [
            'Controleer opnieuw: de pers staat nu later stil',
            'Die klopt nog: aan de rem is niets veranderd',
            'Controleer opnieuw: het lichtscherm reageert nu trager',
            'Die klopt nog: je hand gaat niet sneller naar de pers',
          ],
          answer: 'Controleer opnieuw: de pers staat nu later stil',
          hint: 'Wat heeft de wijziging met de machine gedaan, en waar is niets aan veranderd?',
          why: 'Denk aan een volle vrachtwagen: met dezelfde remmen staat die later stil dan een lege. Zo ook de pers, dus de oude afstand kan te kort zijn. Dan is je hand er voordat de pers stilstaat. Doorwerken omdat de rem of je hand hetzelfde is, is dus gevaarlijk. Het scherm zelf reageert nog even snel.',
        },
        {
          q: 'Een lichtscherm bij een pers moet zo ver staan dat de pers stilstaat voordat een hand erbij is. Waarom meet je de stoptijd van de pers zelf, en neem je die niet uit de catalogus?',
          options: ['De catalogus geeft een gemiddelde over de machinetypen van de maker', 'De wet eist dat de leverancier hem meet', 'Remmen slijten, dus de echte tijd kan groeien', 'De catalogus noemt de reactietijd van de beveiliging, niet de stoptijd'],
          answer: 'Remmen slijten, dus de echte tijd kan groeien',
          why: 'Een langere stoptijd betekent dat de beveiliging te dichtbij kan staan om de machine op tijd te stoppen.',
        },
        {
          q: 'Een veiligheidskundige beoordeelt de risico’s van een machine aan zijn bureau, met de handleiding erbij. Wat mist hij waarschijnlijk?',
          options: ['Hoe operators de machine schoonmaken en instellen', 'Hoe hard de machine volgens de fabrikant kan draaien', 'Welke afschermingen er bij de levering op zaten', 'Welke waarschuwingen de fabrikant zelf geeft'],
          answer: 'Hoe operators de machine schoonmaken en instellen',
          why: 'De andere drie staan in de handleiding. Maar het gevaar zit vaak in de klussen tussendoor, met de afscherming open. Hoe dat in het echt gaat, weten de mensen die het doen. Loop dus met hen mee.',
        },
        {
          q: 'Een lichtscherm stopt een pers als er een hand doorheen gaat. De afdeling heeft weinig vloer en wil het scherm een stuk dichter bij de pers zetten. Wat vraag je als eerste?',
          options: ['Wanneer het lichtscherm voor het laatst is gekeurd', 'Of de operators er dan nog makkelijk bij kunnen', 'Hoelang de pers nog doorloopt na het stopsignaal', 'Hoeveel ruimte op de vloer de afdeling ermee wint'],
          answer: 'Hoelang de pers nog doorloopt na het stopsignaal',
          why: 'De pers staat niet meteen stil. Hoe langer hij doorloopt, hoe verder het scherm weg moet staan; anders is een hand er eerder dan de stop, en dat is levensgevaarlijk. Remmen slijten, dus je meet het vandaag. Een goedgekeurd scherm op de verkeerde plek helpt niet.',
        },
      ],
      practice: [
        {
          q: 'Een team beoordeelt hoe gevaarlijk een nieuwe machine is, volgens de norm ISO 12100. In welke volgorde gaat dat?',
          kind: 'order',
          items: ['Leg vast waarvoor de machine wordt gebruikt, en door wie', 'Zoek welke gevaren er bij dat gebruik zijn', 'Schat hoe groot het risico van die gevaren is', 'Beslis of je dat risico zo kunt laten', 'Maak het risico kleiner als dat niet kan'],
          why: 'Zonder te weten wie de machine waarvoor gebruikt, mis je gevaren, zoals bij het schoonmaken. Een risico schatten kan alleen bij een gevaar dat je kent. En pas als je weet hoe groot het is, kun je beslissen of er iets moet gebeuren.',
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
          def: 'De minimale afstand tussen een beveiliging en het gevaarlijke punt, volgens ISO 13855 (uitgave 2010): S = K × T + C.',
        },
      ],
    },
    {
      id: 'eng.safety.safetyfunction',
      gist: 'Het vereiste PL is niet genoeg: het behaalde PL volgt uit categorie, MTTFd, diagnostische dekking en maatregelen tegen gemeenschappelijke oorzaken, en validatie toont het aan.',
      title: 'Veiligheidsfuncties die houden: categorieën, PL en validatie',
      pre: [
        {
          q: 'Een robot moet stoppen als de deur van zijn hek opengaat. De deurschakelaar zit op de gewone besturingscomputer (PLC), die ook de productie regelt. Wat is daar het grootste probleem?',
          options: ['De PLC is te traag om een deurschakelaar te lezen', 'Een deurschakelaar hoort een eigen stroomvoorziening te hebben', 'De PLC is niet gebouwd en getest om bij een fout veilig te stoppen', 'Niks, zolang de PLC zelf regelmatig wordt getest'],
          answer: 'De PLC is niet gebouwd en getest om bij een fout veilig te stoppen',
          why: 'Een gewone PLC kan vastlopen of een fout signaal lezen, en dan draait de robot door terwijl iemand naar binnen gaat. Voor veiligheid is er een aparte veiligheids-PLC of een veiligheidsrelais. Die controleert zichzelf en stopt de robot als er iets niet klopt.',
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
          model: { id: 'eng.safety.safetyfunction.four', after: 0 },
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
          model: { id: 'eng.safety.safetyfunction.cat3', after: 0 },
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
          q: 'Een robot stopt als de deur van zijn hek opengaat. Dat signaal kan via één of twee aparte routes lopen. De norm ISO 13849-1 kent vijf categorieën, van laag naar hoog: B, 1, 2, 3 en 4. Wat is categorie 3?',
          options: ['Eén route, gebouwd met onderdelen die zich hebben bewezen', 'Eén route, die regelmatig automatisch wordt getest', 'Twee routes: gaat er iets stuk in één ervan, dan stopt de robot toch', 'Twee routes: ook na meerdere onopgemerkte fouten stopt de robot'],
          answer: 'Twee routes: gaat er iets stuk in één ervan, dan stopt de robot toch',
          why: 'Met één route is één kapot deel genoeg om de stop te verliezen. Daarom hebben categorie 3 en 4 er twee. In categorie 3 kunnen onopgemerkte fouten zich nog opstapelen, tot ook de tweede route uitvalt. Categorie 4 is ook daartegen bestand.',
        },
        {
          q: 'Een veiligheidsfunctie, zoals een hek dat bij openen de machine stopt, heeft volgens de ontwerper een hoge diagnostische dekking. Wat is die dekking?',
          hint: 'Het woord diagnose gaat over ontdekken. Wat moet het systeem ontdekken, en bij wie?',
          options: ['Het deel van de gevaarlijke fouten dat ze zelf ontdekt', 'Het aantal veiligheidsfuncties dat op één machine draait', 'De tijd tot er een gevaarlijk falen optreedt, in jaren', 'Het deel van de machine dat achter afschermingen zit'],
          answer: 'Het deel van de gevaarlijke fouten dat ze zelf ontdekt',
          why: 'Stel dat een schakelaar op het hek blijft hangen. Een systeem dat zichzelf controleert, merkt dat en stopt de machine. Zonder die controle merk je het pas als iemand het hek opent en de machine doordraait. Hoe meer van zulke fouten het zelf vindt, hoe hoger de dekking.',
        },
        {
          q: 'Een robot stopt zodra iemand de deur van zijn hek opent. Een aannemer heeft iets in die software aangepast. Wat moet er gebeuren voordat de robot weer gaat draaien?',
          options: ['De aannemer verklaart op papier dat de stop nog goed werkt', 'Iemand schrijft de wijziging op en licht de operators in', 'Iemand test de stop opnieuw, ook met een nagebootste storing', 'Iemand opent de deur een keer en kijkt of de robot stopt'],
          answer: 'Iemand test de stop opnieuw, ook met een nagebootste storing',
          why: 'Een kleine wijziging kan de stop laten uitvallen zonder dat je het merkt. De deur één keer openen is te weinig: de stop moet ook werken als er een draad los zit of een contact blijft hangen. Alleen op papier vertrouwen is gevaarlijk. Zo’n test heet valideren.',
        },
        {
          q: 'Hoe zeker een robot stopt als zijn hek opengaat, heeft een niveau: a is het laagst, e het hoogst. Bij e is de kans op gevaarlijk falen kleiner dan één op de tien miljoen per uur. Welke kans hoort bij het niveau eronder, d?',
          options: ['Tussen één op de tienduizend en één op de honderdduizend', 'Tussen één op de honderdduizend en één op de miljoen', 'Onder één op de honderd miljoen', 'Tussen één op de tien miljoen en één op de miljoen'],
          answer: 'Tussen één op de tien miljoen en één op de miljoen',
          why: 'Niveau d sluit aan op e: tot tien keer zoveel kans, dus van één op de tien miljoen tot één op de miljoen per uur. Hoe hoger het niveau, hoe kleiner de kans dat de stop het niet doet. Zo’n niveau heet een prestatieniveau (PL).',
        },
        {
          q: 'Een robot stopt als de deur van zijn hek opengaat. Dat loopt via één goede schakelaar, die zelden kapotgaat. Wat ontbreekt er nog voor een hoog veiligheidsniveau?',
          options: ['Een tweede schakelaar en een controle die fouten ontdekt', 'Een grotere kast voor de schakelaar en de bedrading', 'Een tweede deur met een zwaarder slot erop', 'Een training over veiligheidsfuncties voor de hele ploeg'],
          answer: 'Een tweede schakelaar en een controle die fouten ontdekt',
          why: 'Zelden is niet nooit. Gaat die ene schakelaar stuk, dan stopt de robot niet meer en merkt niemand het. Met twee schakelaars vangt de ander het op, en de controle meldt dat er één kapot is voordat ook de tweede uitvalt.',
        },
      ],
      practice: [
        {
          q: 'Een robot stopt als de deur van zijn hek opengaat. Dat signaal loopt via één of twee aparte routes, kanalen. Hoe betrouwbaar de stop is, hangt van vier dingen af. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Categorie', 'Hoe de stop is opgebouwd: één of twee kanalen, met of zonder test'],
            ['MTTFd', 'Hoeveel jaar een kanaal gemiddeld werkt tot het gevaarlijk faalt'],
            ['Diagnostische dekking', 'Welk deel van de gevaarlijke fouten het systeem zelf ontdekt'],
            ['Gemeenschappelijke oorzaak', 'Iets waardoor beide kanalen tegelijk uitvallen, zoals water in de kast'],
          ],
          why: 'Een tweede kanaal helpt pas als het niet samen met het eerste uitvalt en als het systeem merkt dat er een kapot is. Daarom tel je alle vier mee. Samen geven ze het prestatieniveau (PL): hoe zeker je op de stop kunt rekenen.',
        },
        {
          q: 'Een robot moet stoppen als de deur van zijn hek opengaat. Voor het eerste gebruik moet je bewijzen dat dat ook lukt als er iets kapot is. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De gegevens uit de catalogus van de leverancier overnemen', 'In een test met opzet een draad losmaken', 'De robot een week zonder storing laten draaien', 'In een test nabootsen dat een schakelaar blijft hangen', 'Nagaan dat de robot bij zo’n fout veilig stilstaat'],
          answers: ['In een test met opzet een draad losmaken', 'In een test nabootsen dat een schakelaar blijft hangen', 'Nagaan dat de robot bij zo’n fout veilig stilstaat'],
          why: 'Dit heet valideren. Je maakt met opzet een fout en kijkt of de robot dan toch veilig stopt. Een week zonder storing bewijst dat niet: er ging niets kapot. En een catalogus beschrijft losse onderdelen, niet hoe ze hier samenwerken.',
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
          q: 'Twee machines hebben elk een CE-markering: de maker verklaart dat ze aan de Europese veiligheidseisen voldoen. Een fabriek verbindt ze met een transportband en één besturing, zodat ze samen als één geheel werken. Wat klopt?',
          options: ['De twee CE-markeringen gelden nu samen voor de hele lijn', 'De transportband heeft een eigen CE-markering nodig, de lijn niet', 'De lijn heeft nu als geheel een eigen beoordeling nodig', 'De twee machines moeten allebei opnieuw worden beoordeeld'],
          answer: 'De lijn heeft nu als geheel een eigen beoordeling nodig',
          why: 'Iedere maker keek naar zijn eigen machine. Waar ze samenkomen kan een nieuw gevaar ontstaan, bijvoorbeeld dat de ene start terwijl iemand in de andere werkt. Dan is de lijn een nieuw geheel (een samenstel) met een eigen beoordeling. Zonder koppeling hield elke machine gewoon haar eigen CE-markering.',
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
            'De verordening definieert een substantiële wijziging (substantial modification): een wijziging, fysiek of digitaal, die de maker niet voorzag, die een nieuw gevaar geeft of een risico vergroot, en die daarom vraagt om afschermingen of beveiligingen waarvoor de veiligheidsbesturing moet veranderen, of om extra maatregelen voor stabiliteit of sterkte. Wie hem uitvoert, geldt als fabrikant, met alle plichten: risicobeoordeling, technisch dossier, verklaring en CE-markering.\n\nDe snelheid van een robot verhogen, een functie aan een pers toevoegen of veiligheidssoftware herschrijven kan eronder vallen; een onderdeel één op één vervangen meestal niet.',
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
          q: 'Een machinebouwer verkoopt nieuwe machines in de EU. Hij wil weten vanaf wanneer die aan de nieuwe Machineverordening moeten voldoen in plaats van aan de oude Machinerichtlijn. Welke datum noem je?',
          options: ['19 juli 2023', '20 januari 2024', '1 januari 2026', '20 januari 2027'],
          answer: '20 januari 2027',
          why: 'De verordening is in 2023 van kracht geworden, maar bouwers kregen ruim drie jaar om zich aan te passen. Tot 20 januari 2027 geldt voor nieuwe machines de oude richtlijn, daarna de verordening.',
        },
        {
          q: 'Een bedrijf past een machine ingrijpend aan voor eigen gebruik. Wie moet daarna als fabrikant instaan voor de veiligheid van die machine?',
          options: ['Degene die de ombouw zelf heeft uitgevoerd', 'De oorspronkelijke maker, want die zette de CE-markering', 'De aangemelde instantie die de wijziging beoordeelt', 'De leverancier van de onderdelen die zijn vervangen'],
          answer: 'Degene die de ombouw zelf heeft uitgevoerd',
          why: 'De maker van de oude machine weet niets van de ombouw en kan er dus niet voor instaan. Wie de machine ingrijpend verandert, wel. Die moet nu nagaan of ze veilig is en dat vastleggen, ook als het voor eigen gebruik is.',
        },
        {
          q: 'Een oude pers uit 1990 heeft geen CE-markering, want die was toen nog niet verplicht. De fabriek gebruikt hem nog steeds. Wat geldt er vandaag voor deze pers?',
          options: ['Niks: door zijn leeftijd valt hij buiten de regels', 'Hij moet binnen een jaar alsnog een CE-markering krijgen', 'Hij moet worden vervangen door een pers met CE-markering', 'Hij moet voldoen aan de regels uit het Arbobesluit'],
          answer: 'Hij moet voldoen aan de regels uit het Arbobesluit',
          why: 'De CE-markering gaat over machines die nieuw op de markt komen. Voor een machine die al draait, geldt het Arbobesluit: wie ermee werkt, moet dat veilig kunnen doen, bijvoorbeeld met een goede afscherming en een noodstop. Dat geldt voor iedere machine, hoe oud ook.',
        },
        {
          q: 'Soms verandert een fabriek een machine zo ingrijpend dat de veiligheid helemaal opnieuw beoordeeld moet worden. Dat heet een substantiële wijziging. Bij welke van deze wijzigingen is dat het meest waarschijnlijk?',
          hint: 'Vergelijk per optie: ontstaat er iets gevaarlijks dat de maker niet had voorzien?',
          options: [
            'Een robot sneller zetten zodat er nieuwe afschermingen nodig zijn',
            'Een versleten motor vervangen door een identieke van dezelfde maker',
            'Een slijtdeel vervangen door een gelijkwaardig deel van een ander merk',
            'Een extra sensor plaatsen die meetwaarden van de machine logt',
          ],
          answer: 'Een robot sneller zetten zodat er nieuwe afschermingen nodig zijn',
          why: 'Een snellere robot slaat harder en reikt eerder bij iemand. Daar had de maker niet op gerekend, en de oude afscherming is niet meer genoeg. Een gelijk of gelijkwaardig onderdeel maakt de machine niet gevaarlijker, en een sensor die alleen meet ook niet.',
        },
        {
          q: 'Een fabriek zet een nieuwe robot in een bestaande lijn. De leverancier levert er een CE-verklaring bij: daarmee staat hij in voor de veiligheid van zijn product. De fabriek vindt dat genoeg voor de hele lijn. Wat klopt daar niet aan?',
          options: ['De CE-verklaring is te kort geldig voor de lijn', 'De leverancier mag geen CE-markering voeren', 'De verklaring dekt de robot, niet de hele lijn', 'De fabriek moet de robot opnieuw laten keuren'],
          answer: 'De verklaring dekt de robot, niet de hele lijn',
          why: 'De leverancier kent alleen zijn eigen robot. Een nieuw gevaar kan juist ontstaan waar de robot en de lijn samenkomen, bijvoorbeeld als de lijn stopt en de robot doordraait. Daar heeft niemand voor getekend. De fabriek moet die combinatie dus zelf laten beoordelen.',
        },
        {
          q: 'Na een ingrijpende wijziging moet de veiligheid van een machine opnieuw worden beoordeeld: een substantiële wijziging. Een aannemer past alleen de veiligheidssoftware aan, geen onderdelen. Kan dat er ook een zijn?',
          options: ['Nee, zolang er aan de machine zelf niets wordt veranderd', 'Nee, zolang de aannemer de nieuwe software eerst goed test', 'Ja, zodra een ander dan de maker de software aanpast', 'Ja, als er een nieuw gevaar ontstaat dat extra bescherming vraagt'],
          answer: 'Ja, als er een nieuw gevaar ontstaat dat extra bescherming vraagt',
          why: 'De software bepaalt bijvoorbeeld of de machine stopt als het hek opengaat. De Europese machineverordening noemt daarom ook digitale wijzigingen. Wie het doet, beslist niet: het gaat om een nieuw gevaar of groter risico dat nieuwe bescherming vraagt. Testen is nodig, maar verandert daar niets aan. Wie zo’n wijziging uitvoert, geldt voortaan als fabrikant.',
        },
      ],
      practice: [
        {
          q: 'Je zoekt uit welke regels gelden voor de machines in een fabriek. Wat betekent elk van deze begrippen?',
          kind: 'match',
          pairs: [
            ['Machineverordening (EU) 2023/1230', 'Europese regels voor nieuwe machines, vanaf 20 januari 2027'],
            ['Arbobesluit hoofdstuk 7', 'Nederlandse regels om machines in gebruik veilig te houden, ook oude'],
            ['Substantiële wijziging', 'Een aanpassing die nieuw gevaar geeft; wie die doet, geldt als fabrikant'],
            ['Samenstel van machines', 'Machines die als één geheel werken en samen beoordeeld worden'],
          ],
          why: 'Welke regel geldt, hangt af van het moment. Een nieuwe machine valt onder de verordening, een machine die al draait onder het Arbobesluit. Ga je een machine ingrijpend aanpassen of aan een andere koppelen, dan kun jij zelf de plichten van een fabrikant krijgen.',
        },
        {
          q: 'Vanaf januari 2027 gelden er in de EU nieuwe regels voor machines: de Machineverordening. Die vervangt de oude Machinerichtlijn. Welke uitspraken over de nieuwe regels kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze verbieden oude machines zonder CE-markering',
            'Ze gelden direct, met dezelfde tekst in de hele EU',
            'Landen zetten ze eerst om in hun eigen wetten',
            'Ze stellen ook eisen aan software en aan bescherming tegen cyberaanvallen',
            'Machines die eerder volgens de oude regels zijn verkocht, mogen blijven draaien',
          ],
          answers: ['Ze gelden direct, met dezelfde tekst in de hele EU', 'Ze stellen ook eisen aan software en aan bescherming tegen cyberaanvallen', 'Machines die eerder volgens de oude regels zijn verkocht, mogen blijven draaien'],
          why: 'Een verordening geldt meteen in elk EU-land; een richtlijn moest ieder land eerst in een eigen wet zetten. Machines hebben nu veel software, dus daar kwamen eisen voor. Eerder verkochte machines mogen blijven, maar de werkgever moet ze wel veilig houden.',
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
          def: 'Een wijziging aan een machine, fysiek of digitaal, die de maker niet voorzag, die een nieuw gevaar geeft of een risico vergroot, zodat de veiligheidsbesturing moet veranderen voor nieuwe beveiligingen, of extra maatregelen voor stabiliteit of sterkte nodig zijn; wie hem uitvoert, wordt fabrikant.',
        },
        {
          term: 'Samenstel van machines',
          def: 'Machines die zo zijn opgesteld en bestuurd dat ze samen als geheel werken; heeft een eigen conformiteitsbeoordeling en CE-markering nodig.',
        },
      ],
    },
    {
      id: 'eng.safety.incidents',
      sober: true,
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
          model: { id: 'eng.safety.incidents.nearmiss', after: 0 },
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
          lintOk: 'A breakdown that stops production is the other unwanted event people report, mixed up with a near miss.', q: 'Welke van deze vier gebeurtenissen is een bijna-ongeval?',
          hint: 'Kijk naar het woord bijna. Wat is er wel gebeurd, en wat net niet?',
          options: ['Iemand snijdt zich aan een plaat en plakt een pleister', 'Een sleutel valt van een steiger, net naast een collega', 'Een heftruck rijdt een stelling kapot, niemand is gewond', 'Een pomp stopt en de productie ligt een uur stil'],
          answer: 'Een sleutel valt van een steiger, net naast een collega',
          why: 'Er had iemand gewond kunnen raken, maar het liep goed af. Je leert er evenveel van als van een ongeval, dus meld het. Een snee is letsel. Een kapotte stelling is schade, dus daar ging het echt mis. Een gestopte pomp bracht niemand in gevaar.',
        },
        {
          q: 'Een fabriek telt al jaren weinig sneetjes en blauwe plekken. De directeur zegt: “Dan gebeurt hier ook niets ergs.” Waarom klopt dat niet?',
          options: ['Omdat licht letsel vaak per afdeling wordt geteld', 'Omdat ernstige ongevallen vaak andere oorzaken hebben', 'Omdat zulke cijfers pas na een jaar worden bekeken', 'Omdat ernstige ongevallen niet te voorkomen zijn'],
          answer: 'Omdat ernstige ongevallen vaak andere oorzaken hebben',
          why: 'De raffinaderij in Texas City had goede cijfers voor persoonlijk letsel, en toch kwam er in 2005 een zware explosie. Handschoenen houden een sneetje tegen, maar geen te vol vat. Kijk daarom apart naar wat iemand het leven kan kosten.',
        },
        {
          q: 'Welk arbeidsongeval moet een werkgever in Nederland direct melden bij de Nederlandse Arbeidsinspectie?',
          options: ['Een ongeval waarbij de bedrijfshulpverlener moest helpen', 'Een ongeval met dood, blijvend letsel of een ziekenhuisopname', 'Een ongeval waarbij iemand een dag of langer verzuimt', 'Een ongeval met dodelijke afloop; de rest hoeft niet gemeld'],
          answer: 'Een ongeval met dood, blijvend letsel of een ziekenhuisopname',
          why: 'De inspectie wil zware ongevallen snel kunnen onderzoeken, zolang de plek nog vers is. Daarom geldt de meldplicht (artikel 9 van de Arbowet) voor dood, blijvend letsel en een ziekenhuisopname. Een dag verzuim of hulp van de bhv’er is daarvoor niet genoeg.',
        },
        {
          q: 'Een fabriek zegt een just culture te hebben. Wat doet zo’n cultuur met fouten?',
          hint: 'Just betekent rechtvaardig. Is elke fout hetzelfde, of maakt het uit hoe iemand handelde?',
          options: ['Fouten vergeven zodat niemand zich verantwoordelijk hoeft te voelen', 'Leren van eerlijke fouten en optreden tegen roekeloosheid', 'Fouten straffen als voorbeeld voor de rest van de ploeg', 'Incidenten overlaten aan HR, die over de gevolgen beslist'],
          answer: 'Leren van eerlijke fouten en optreden tegen roekeloosheid',
          why: 'Mensen blijven melden als eerlijke fouten niet worden gestraft, terwijl roekeloos gedrag wel wordt aangepakt.',
        },
        {
          q: 'Een monteur meldt dat er een gasfles bijna van een karretje viel. Er stond niemand in de buurt. De ploegleider wil de melding afsluiten: “Er is niets gebeurd.” Wat is de beste reactie?',
          options: ['De melding bewaren, voor als het nog een keer gebeurt', 'Uitzoeken wie de gasfles had vastgezet, en hem aanspreken', 'Samen bij het karretje gaan kijken hoe dit kon gebeuren', 'De ploeg een bericht sturen om voorzichtig te doen'],
          answer: 'Samen bij het karretje gaan kijken hoe dit kon gebeuren',
          why: 'De volgende keer staat er misschien wel iemand. Bij het karretje zie je wat er niet deugt, zoals een kapotte riem. Dat los je op voordat het echt misgaat. Zoek je een schuldige, dan meldt niemand meer iets. Een bericht verandert het karretje niet, en afwachten is gevaarlijk.',
        },
      ],
      practice: [
        {
          q: 'In gesprekken over ongevallen op het werk hoor je vier begrippen vaak. Welke omschrijving hoort bij elk?',
          kind: 'match',
          pairs: [
            ['Bijna-ongeval', 'Er valt een pallet op een plek waar niemand staat'],
            ['Piramide van Heinrich', 'Een idee uit 1931: lichte en zware ongevallen staan in vaste verhouding'],
            ['SIF', 'Zwaar letsel en ongevallen met een dode'],
            ['Texas City (2005)', 'Een raffinaderij met goede letselcijfers die toch ontplofte'],
          ],
          why: 'Van een bijna-ongeval leer je zonder dat iemand gewond is. Heinrichs vaste verhouding klopte later niet: zware ongevallen (SIF, serious injuries and fatalities) hebben vaak andere oorzaken dan lichte. Texas City liet dat zien, want weinig licht letsel hield de explosie niet tegen.',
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
          model: { id: 'eng.safety.investigate.timeline', after: 0 },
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
          model: { id: 'eng.safety.investigate.reason', after: 0 },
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
          q: 'Een operator haalde een kap weg en raakte gewond. De onderzoeker gaat uit van lokale rationaliteit. Waar begint hij dan mee?',
          hint: 'Achteraf lijkt de keuze vreemd. Wat wist en wilde de persoon zelf op dat moment?',
          options: ['Begrijpen waarom dat op dat moment logisch leek', 'Nagaan welke regels er voor die operator gelden', 'De kap vergelijken met wat de landelijke wet vraagt', 'De collega’s van die ploeg het onderzoek laten doen'],
          answer: 'Begrijpen waarom dat op dat moment logisch leek',
          why: 'Mensen doen wat voor hen op dat moment zinnig is: de lijn liep vast, de haast was groot, het ging altijd goed. Wie dat snapt, ziet wat er in het werk moet veranderen. Anders staat er morgen een ander voor dezelfde keuze.',
        },
        {
          q: 'Na een ongeval zegt een onderzoeker: “Die trilling hadden ze toch moeten opmerken.” Zijn collega noemt dat wijsheid achteraf. Wat bedoelt die collega?',
          hint: 'Let op het woord achteraf. Vergelijk wat jij nu op tafel hebt met wat de mensen toen hadden.',
          options: ['De onderzoeker let te veel op het laatste uur', 'De onderzoeker had de getuigen eerst moeten horen', 'Het signaal valt op omdat je nu weet hoe het afliep', 'De onderzoeker concludeert iets voordat de tijdlijn af is'],
          answer: 'Het signaal valt op omdat je nu weet hoe het afliep',
          why: 'Nu weet je dat juist die trilling belangrijk was. De mensen toen hoorden iedere dag allerlei trillingen en kenden de afloop niet. Als je ze daarop afrekent, kom je er niet achter waarom het signaal toen gewoon leek.',
        },
        {
          q: 'Een monteur sneed zich bij het wisselen van een mes. Het onderzoek levert vier mogelijke acties op. Welke is het sterkst?',
          options: ['Een vaste houder die het mes afgedekt houdt', 'Iedereen opnieuw trainen op de veilige werkwijze voor de taak', 'Een poster die mensen aan voorzichtigheid herinnert', 'Een gesprek met de monteur over zijn aandacht'],
          answer: 'Een vaste houder die het mes afgedekt houdt',
          why: 'Die verandert de machine, dus hij werkt wat mensen ook doen. Training en posters zijn zwakker; schuld is geen oplossing.',
        },
        {
          lintOk: 'Looking for who left the procedure is the blame reflex the lesson warns about.', q: 'Je onderzoekt een ongeval in de fabriek. Waarom maak je een tijdlijn voordat je naar oorzaken zoekt?',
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
          why: 'Zonder naam en datum blijft een actie liggen. Horen mensen niets terug, dan melden ze de volgende keer minder. En pas na maanden zie je of de verandering is gebleven. Wijs je één persoon aan, dan blijft de situatie die tot het ongeval leidde gewoon bestaan.',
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
          model: { id: 'eng.safety.indicators.leading', after: 0 },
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
          q: 'Een grote fabriek had meer ongevallen waardoor iemand thuisbleef dan een kleine werkplaats. In de werkplaats werken de meeste mensen parttime. Hoe vergelijk je de twee eerlijk?',
          options: [
            'Per gewerkt uur, want zo lang liepen mensen risico',
            'Per uur dat de fabriek open is, want langer geeft meer kans',
            'Per werknemer, want dan telt de grootte van de ploeg mee',
            'Per gemaakt product, want dat zegt hoe druk de fabriek is',
          ],
          answer: 'Per gewerkt uur, want zo lang liepen mensen risico',
          hint: 'Bedenk wat de twee bedrijven verschilt, behalve het letsel.',
          why: 'Een frequentie zet het letsel af tegen de uren die mensen werkten. Per werknemer lijkt eerlijk, maar iemand die parttime werkt, loopt minder uren risico en telt dan toch even zwaar. Openingsuren en producten meten niet hoe lang mensen aan het gevaar bloot stonden.',
        },
        {
          q: 'TRIR en LTIF zijn twee cijfers over letsel per gewerkt uur. Wat telt de TRIR anders dan de LTIF?',
          hint: 'Kijk naar de letters: de R in TRIR en LT in LTIF. Welke letsels vallen onder elk?',
          options: ['De TRIR telt bijna-ongevallen in plaats van letsel', 'De TRIR telt letsel per jaar, de LTIF per kwartaal', 'De TRIR telt ook letsel mee dat geen verzuim geeft', 'De TRIR telt de uren van de ploeg die gewond raakte'],
          answer: 'De TRIR telt ook letsel mee dat geen verzuim geeft',
          why: 'Een snee die gehecht moet worden, telt voor de TRIR, ook als iemand de volgende dag gewoon werkt. Voor de LTIF telt hij dan niet: daarvoor moet iemand thuisblijven. Een pleister is EHBO en telt bij geen van beide.',
        },
        {
          q: 'Bij een pers kan iemand zwaar bekneld raken. Je zoekt een cijfer dat je waarschuwt voordat er iets gebeurt. Welk cijfer is daarvoor het beste?',
          options: ['Het aantal verzuimongevallen op de persafdeling dit jaar', 'Het aantal bijeenkomsten over veilig persen dit jaar', 'Het deel van de persbeveiligingen dat is getest en werkt', 'Het aantal dagen sinds het laatste ongeval bij een pers'],
          answer: 'Het deel van de persbeveiligingen dat is getest en werkt',
          why: 'De beveiliging moet de pers stoppen. Daalt dit cijfer, dan weet je dat het risico groeit, ook als er nog niemand gewond is. Ongevallen en dagen tel je pas achteraf. Een bijeenkomst laat zien dat er is gepraat, niet dat de pers stopt. Dit heet een voorlopende indicator.',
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
          options: ['Hoe ernstige ongevallen stap voor stap ontstaan', 'Hoe barrières samen een ongeval tegenhouden', 'Hoe normaal werk onder wisselende omstandigheden goed gaat', 'Hoe mensen na een ongeval weer veilig aan het werk gaan'],
          answer: 'Hoe normaal werk onder wisselende omstandigheden goed gaat',
          why: 'Bijna elke dag gaat het goed, ook als er iemand ziek is of materiaal te laat komt. Mensen lossen dat onderweg op. Weet je hoe, dan kun je dat makkelijker maken. Ongevallen en barrières horen bij Safety-I. Dat blijft nodig, maar ongevallen zijn zeldzaam.',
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
          model: { id: 'eng.safety.culture.safety2', after: 0 },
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
          model: { id: 'eng.safety.culture.gap', after: 0 },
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
          model: { id: 'eng.safety.culture.ladder', after: 0 },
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
          q: 'Een auditor leest de procedure, vraagt een operator hoe hij werkt en kijkt daarna een nachtdienst mee. Hij vindt drie verschillende versies van hetzelfde werk. Welke daarvan heet work-as-done?',
          hint: 'Vertaal het woord done. Welke bron laat dat zien zonder dat iemand het hoeft uit te leggen?',
          options: ['De versie die hij in de nachtdienst ziet gebeuren', 'De versie die in de procedure beschreven staat', 'De versie die de operator in het gesprek vertelt', 'De versie waar de drie het over eens zijn'],
          answer: 'De versie die hij in de nachtdienst ziet gebeuren',
          why: 'Work-as-done is het werk zoals het echt gaat, en dat zie je pas als je erbij staat. De procedure is work-as-imagined: hoe men denkt dat het gaat. Wat iemand vertelt, komt vaak dichterbij, maar mensen laten kleine omwegen makkelijk weg. Vraag bij een verschil eerst waarom.',
        },
        {
          q: 'Een bedrijf doet veel audits en maakt iedere maand een dik veiligheidsrapport. Of het werk daar veiliger van wordt, weet niemand. Op welke trede van Hudsons ladder, vijf niveaus van veiligheidscultuur, staat het bedrijf?',
          options: ['Reactief: in actie komen als er iets is gebeurd', 'Generatief: veiligheid hoort vanzelf bij het werk', 'Calculatief: vertrouwen op systemen en cijfers', 'Pathologisch: zorgen dat niemand je betrapt'],
          answer: 'Calculatief: vertrouwen op systemen en cijfers',
          why: 'Dit bedrijf meet en controleert veel, maar vraagt niet wat het oplevert. Het is verder dan reactief, want het wacht niet op een ongeval. Het is nog niet generatief, want veiligheid zit in rapporten en niet in hoe mensen werken.',
        },
        {
          q: 'Na een incident met schade wil een fabriek herstelgericht reageren (restorative just culture). Welke vraag hoort daarbij?',
          hint: 'Restorative komt van herstellen. Waar richt de vraag zich dan op?',
          options: ['Welke regel is overtreden, en door wie?', 'Welke barrière faalde, en hoe komt dat?', 'Welke instructie ontbrak bij het incident, en voor wie?', 'Wie is geraakt, en wat hebben ze nodig?'],
          answer: 'Wie is geraakt, en wat hebben ze nodig?',
          why: 'Herstelgericht begint bij de mensen die er last van hebben, ook bij wie de fout maakte. De vraag naar de regel en de dader hoort bij de vergeldende aanpak. Vragen naar een barrière of instructie is nuttig in het onderzoek, maar daarmee is nog niemand geholpen.',
        },
        {
          q: 'Een manager wil een paar barrières, maatregelen die een ongeluk tegenhouden, schrappen. “Safety-II zegt dat mensen zich toch aanpassen.” Wat klopt daar niet aan?',
          hint: 'Mensen die zich aanpassen vangen veel op. Vraag je af wat er gebeurt op de dag dat dat niet lukt.',
          options: ['Safety-II komt naast de barrières, niet ervoor in de plaats', 'Safety-II gaat over ongevallen, niet over hoe mensen werken', 'Safety-II ziet aanpassen als een fout, niet als iets goeds', 'Safety-II vraagt eerst betere procedures, dan minder barrières'],
          answer: 'Safety-II komt naast de barrières, niet ervoor in de plaats',
          why: 'Hollnagel ziet leren van wat goed gaat als aanvulling. Mensen passen zich inderdaad vaak goed aan, daar heeft de manager gelijk in. Maar op de dag dat het niet lukt, houdt een barrière het ongeluk tegen. Haal je die weg, dan kan iemand gewond raken.',
        },
        {
          q: 'Een fabriek heeft een certificaat voor veilig werken. De directie zegt: “Stop bij gevaar.” Maar ze prijst steeds de ploeg die dan toch doorgaat. Wat zeg je over de veiligheidscultuur?',
          options: ['Die is in orde, want een auditor heeft het certificaat zelf afgegeven', 'Die is zwak: ploegen volgen wat wordt beloond, niet wat op papier staat', 'Die is te streng: de ploegen nemen de oproep om te stoppen te letterlijk', 'Die is pas te beoordelen als er vaker een auditor komt kijken'],
          answer: 'Die is zwak: ploegen volgen wat wordt beloond, niet wat op papier staat',
          why: 'Mensen letten op waar de baas blij van wordt. Wie complimenten krijgt voor doorgaan, stopt de volgende keer ook niet. Een certificaat laat zien dat de regels op papier kloppen. Of mensen zich eraan houden, zie je op de vloer.',
        },
      ],
      practice: [
        {
          q: 'Monteurs doen een klus vaak een beetje anders dan in de procedure staat. Ze vertellen het je eerlijk. De fabrieksmanager vraagt wat hij ermee moet. Wat adviseer je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Zoek uit wie er slordig werkt en spreek die mensen aan',
            'Zie het als een teken dat procedure en werk niet goed passen',
            'Kan de nachtdienst de procedure niet volgen, pas die dan veilig aan',
            'Start een campagne: “Volg de procedure”',
            'Vraag hoe de klus echt gaat, ook als er niets misging',
          ],
          answers: ['Zie het als een teken dat procedure en werk niet goed passen', 'Kan de nachtdienst de procedure niet volgen, pas die dan veilig aan', 'Vraag hoe de klus echt gaat, ook als er niets misging'],
          why: 'Wie de procedure schreef, kende niet iedere situatie. Straf of een campagne verandert die niet; je hoort er alleen minder over. Vraag je ernaar, dan ontdek je wat er beter moet. Slaan ze een veiligheidsstap over, dan stopt dat wel meteen: dat is gevaarlijk. Zoek uit welk risico die stap beheerst en maak hem uitvoerbaar.',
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

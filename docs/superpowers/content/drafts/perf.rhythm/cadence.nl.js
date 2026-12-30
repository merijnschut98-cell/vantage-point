// perf.rhythm (Nederlands, concept): onderwerp R1 Het ritme van overleggen, vier niveaus: welk overleg waarvoor, een ritme dat blijft draaien, acties die echt dicht gaan, passen in de agenda van het bedrijf.
// Niveaus: Basis (meetings) leert wat dag, week, maand en kwartaal beslissen. Werkkennis (cadence) is de oude les pm.perform.rhythm in delen. Gevorderd (followup) leert een actielijst beoordelen. Expert (calendar) leert één besluit verplaatsen in de maand van de klant. Alle voorbeelden zijn verzonnen.
export default {
  lessons: [
    {
      id: 'perf.rhythm.meetings',
      gist: 'Dag, week, maand en kwartaal beslissen elk iets anders; zet een probleem in het overleg waar het besloten kan worden.',
      title: 'Welk overleg waarvoor?',
      pre: [
        {
          q: 'Een bedrijf bespreekt alles in één maandoverleg, ook de storingen van gisteren. Wat gaat daar het eerst mis?',
          options: [
            'Wat vandaag dringend is, wacht tot de maand voorbij is',
            'Het management hoort per maand te weinig details',
            'De cijfers worden door de lange wachttijd minder nauwkeurig',
            'Het overleg duurt zo lang dat de managers afhaken',
          ],
          answer: 'Wat vandaag dringend is, wacht tot de maand voorbij is',
          why: 'Een storing vraagt actie op dezelfde dag. In een maandoverleg komt die weken te laat.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier ritmes',
          teach: [
            'Een fabriek of dienst overlegt meestal in vier ritmes: per dag, per week, per maand en per kwartaal. Een kwartaal is drie maanden.\n\nHet dagoverleg heet vaak dagstart. Het maandoverleg en het kwartaaloverleg heten ook wel maandreview en kwartaalreview.\n\nElk ritme beslist iets anders. Dat is een gangbare verdeling uit de praktijk, geen regel uit onderzoek. Bedrijven delen het soms anders in.',
            'Dit is de kern:\n• Dag: wat vandaag anders moet. Voorbeeld: deze order vandaag redden.\n• Week: welke oorzaak terugkomt. Voorbeeld: waarom onderdelen te laat komen.\n• Maand: of de trend over maanden goed genoeg is. Voorbeeld: op tijd leveren per maand.\n• Kwartaal: grotere keuzes met geld of mensen. Voorbeeld: een tweede leverancier kiezen.\n\nDe trend is de richting van een cijfer over langere tijd.',
          ],
          why: [
            'Moet alles in één overleg, dan wacht het dringende te lang en komt het grote niet aan bod.',
            'Hoe verder vooruit een keuze werkt, hoe meer tijd en gegevens ze vraagt voordat iemand kan kiezen.',
          ],
          simpler: [
            'Denk aan thuis: vanavond wat we eten, deze week de boodschappen, deze maand de rekeningen, dit jaar een verbouwing. Elke vraag heeft een eigen moment, en niemand verbouwt tussen het koken door.',
            null,
          ],
          pictures: [
            { id: 'perf.rhythm.meetings.rhythms', alt: 'Tabel met dag, week, maand en kwartaal, wat elk beslist en een voorbeeld.' },
          ],
          ask: ['r0'],
        },
        {
          id: 'decides',
          title: 'Wat elk overleg beslist',
          teach: [
            'Vraag per overleg om één zin: wie beslist hier wat? Bijvoorbeeld: “In het weekoverleg beslist de productiechef welke oorzaak we aanpakken.”\n\nKan niemand die zin afmaken, dan is onduidelijk waar dat overleg voor is.',
            'Ook andere methodes werken met vaste momenten, zoals de wekelijkse sessie van 4DX en de check-in van OKR. Die staan in Doelen en targets (Met één team door 4DX en Een kleine OKR-set schrijven).',
          ],
          why: ['Met die zin weet iedereen waar hij met een vraag terechtkan en wie de knoop doorhakt.', 'Kom je die woorden bij een klant tegen, dan weet je dat het om een vast ritme gaat.'],
          simpler: ['Denk aan een sportclub. De aanvoerder wisselt tijdens de wedstrijd, de trainer plant de trainingen en het bestuur koopt nieuwe doelen. Vraag bij ieder: wat beslis jij?', null],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'wrong',
          model: { id: 'perf.rhythm.meetings.wrong', after: 1 },
          title: 'In het verkeerde overleg',
          teach: [
            'Een probleem in het verkeerde overleg loopt op twee manieren mis. Komt het tekort van vandaag pas in het maandoverleg, dan is de order al te laat. Komt een grote keuze aan het bord, dan praat de ploeg over iets wat ze niet kan beslissen.',
            'Verplaats het dan met één zin: “Dit is groter dan vandaag. Anja neemt het donderdag mee naar het weekoverleg.” Zo staat er een naam en een moment bij, en raakt het niet kwijt.',
          ],
          why: [
            'In beide gevallen kost het overleg tijd van mensen en blijft het probleem toch liggen.',
            'Wie alleen zegt dat iets hier niet hoort, laat de vraag zweven. Dan komt hij morgen terug.',
          ],
          simpler: [
            'Denk aan een lekkende kraan en een nieuwe keuken. De kraan draai je nu dicht. Over de keuken praat je niet terwijl het water op de vloer loopt, maar op een rustige avond.',
            null,
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'example',
          title: 'Een voorbeeld: late orders',
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een fabrikant van pomponderdelen levert orders te laat. Vier momenten, elk met een eigen vraag.\n\nDag: order 214 moet vrijdag weg en een lager ontbreekt. De ploegleider belt de leverancier en verandert de volgorde van het werk van vandaag.\n\nWeek: de lagers kwamen al drie keer te laat. Het weekoverleg zoekt waarom.\n\nMaand: op tijd leveren lag vier maanden onder de 90 procent. De manager vindt dat niet goed genoeg en start een verbeterproject.\n\nKwartaal: de directie kiest of er een tweede leverancier voor lagers komt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort op de vloer: “Dat is niet iets voor vandaag. Neem het mee naar het weekoverleg, dan zoeken we de oorzaak.”',
      recall: [
        {
          kind: 'match',
          q: 'Bij een werkplaats komen vier vragen binnen. Koppel elke vraag aan het overleg waar hij thuishoort.',
          pairs: [
            ['“De lasser is ziek, wie neemt zijn klus over?”', 'Dagoverleg'],
            ['“Waarom is de verf nu drie keer te laat?”', 'Weekoverleg'],
            ['“Daalt de afkeur snel genoeg?”', 'Maandoverleg'],
            ['“Kopen we een tweede oven?”', 'Kwartaaloverleg'],
          ],
          why: 'Een zieke collega raakt vandaag. Een oorzaak die terugkomt, is voor de week. Een trend bekijk je per maand en een grote aankoop per kwartaal.',
        },
        {
          q: 'In de dagstart vraagt een monteur: “Moeten we volgend jaar met een tweede ploeg gaan werken?” Wat zeg je?',
          options: [
            '“Goede vraag, we stemmen er nu over, dan weet de ploeg het meteen.”',
            '“Zet het bij de cijfers van deze week, dan zien we of het nodig is.”',
            '“Daar moet je de chef zelf over aanspreken, dat hoort niet in een overleg.”',
            '“Dat is een keuze met geld en mensen; die hoort in het kwartaaloverleg.”',
          ],
          answer: '“Dat is een keuze met geld en mensen; die hoort in het kwartaaloverleg.”',
          why: 'De ploeg kan dit niet aan het bord beslissen, en een weekcijfer zegt er te weinig over. Het kwartaaloverleg is de plek voor keuzes met geld en mensen.',
        },
        {
          kind: 'all',
          q: 'Welke punten horen in het weekoverleg van een werkplaats? Kies alle juiste antwoorden.',
          options: [
            'Waarom dezelfde mal al drie keer is gebroken',
            'Of we voor veel geld een nieuwe spuitcabine kopen',
            'Wat de oorzaak is van het wachten op verf',
            'Wie uitzoekt waarom labels vaak fout zijn',
            'Wie vandaag de zieke schilder vervangt',
          ],
          answers: ['Waarom dezelfde mal al drie keer is gebroken', 'Wat de oorzaak is van het wachten op verf', 'Wie uitzoekt waarom labels vaak fout zijn'],
          why: 'De week is voor oorzaken die terugkomen. Een nieuwe cabine is een grote keuze, en de zieke schilder moet vandaag geregeld.',
        },
        {
          q: 'Het maandoverleg praat twintig minuten over één pallet die gisteren ontbrak. Wat is er vooral mis?',
          options: [
            'Zoiets moet dezelfde dag worden opgepakt, niet weken later',
            'De maandcijfers van de afdeling hadden eerst op het scherm moeten staan',
            'Het overleg mist een tweede voorzitter voor zulke zaken',
            'Twintig minuten is te weinig om de oorzaak echt te vinden',
          ],
          answer: 'Zoiets moet dezelfde dag worden opgepakt, niet weken later',
          why: 'Een ontbrekende pallet vraagt actie op de dag zelf. Meer tijd of een tweede voorzitter lost niet op dat het te laat komt.',
        },
        {
          q: 'Morgen lukt een levering aan een klant niet. Het is de derde keer deze maand dat een levering misgaat. In welk overleg bespreek je wat?',
          options: [
            'Beide in het weekoverleg, want daar is tijd voor de oorzaak',
            'Beide in het dagoverleg, want de klant wil niet langer wachten',
            'De levering van morgen in het dagoverleg, de herhaling in het weekoverleg',
            'Morgen aan de chef melden en de herhaling bewaren voor het kwartaaloverleg',
          ],
          answer: 'De levering van morgen in het dagoverleg, de herhaling in het weekoverleg',
          why: 'Er zijn twee vragen: deze levering redden en uitzoeken waarom het terugkomt. Elk hoort in zijn eigen overleg.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een plantmanager zegt: “Alle besluiten gaan in mijn maandoverleg, dan houd ik overzicht.” Wat is het beste antwoord?',
          options: [
            '“Prima, plan dan een extra uur per maand in voor de dringende zaken.”',
            '“Schaf het maandoverleg af en beslis het voortaan ’s ochtends aan het bord.”',
            '“Dat klopt, met één overleg weet iedereen waar hij met vragen terechtkan.”',
            '“Dan wacht het werk van vandaag weken. Welke besluiten kunnen eerder?”',
          ],
          answer: '“Dan wacht het werk van vandaag weken. Welke besluiten kunnen eerder?”',
          close: '“Prima, plan dan een extra uur per maand in voor de dringende zaken.”',
          why: 'Een extra uur geeft meer tijd, maar het dringende wacht nog steeds op het eind van de maand. Vragen welke besluiten eerder kunnen, houdt zijn overzicht en haalt de vertraging weg.',
        },
        {
          q: 'Je vraagt: “Wat beslist het weekoverleg?” De chef zegt: “Daar praten we over kwaliteit.” Wat vraag je door?',
          options: [
            '“Welk besluit valt daar over kwaliteit, en wie neemt het?”',
            '“Wie maakt de notulen van dat overleg en wanneer?”',
            '“Hoe lang duurt dat gesprek over kwaliteit gewoonlijk?”',
            '“Welke grafiek over kwaliteit krijgt de ploeg dan meestal te zien?”',
          ],
          answer: '“Welk besluit valt daar over kwaliteit, en wie neemt het?”',
          why: '“Praten over kwaliteit” zegt niet wat er uitkomt. Met de vraag naar het besluit en de persoon krijg je de ene zin.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de manager: “Ik wil alles in het maandoverleg, ook de storingen van gisteren. Dan zie ik het geheel en mis ik niets.”',
        ask: 'Wat zeg je?',
        model: 'Dat snap ik, je wilt het geheel zien. Maar een storing van gisteren kan geen drie weken wachten. Zullen we per overleg opschrijven wie wat beslist? De storing van gisteren gaat dan naar de ochtend, en per maand kijk je of het er te veel worden.',
        rubric: ['Erkent dat de manager het overzicht wil houden', 'Zegt dat een storing van gisteren niet tot de maand kan wachten', 'Stelt voor per overleg op te schrijven wie wat beslist'],
        pushback: {
          lines: ['Als het niet in mijn overleg komt, hoor ik het niet.', 'Nog meer overleggen, daar heb ik geen tijd voor.'],
          model: 'Je hoort het wel: iets ernstigs meldt de ploeg je dezelfde dag, en wat terugkomt zie je in de maand. En ik vraag niet om nieuwe overleggen. We kijken eerst welke je al hebt en wat daar beslist wordt. Alleen de storing van gisteren verhuist naar de ochtend.',
          rubric: ['Laat zien hoe de manager het toch te horen krijgt', 'Zegt dat er geen nieuwe overleggen nodig zijn om te beginnen', 'Houdt vast aan de dagelijkse afhandeling van storingen'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat het dag-, week-, maand- en kwartaaloverleg beslissen, met bij elk één voorbeeld.',
      terms: [
        { term: 'Ritme', def: 'Hoe vaak een overleg terugkomt, zoals elke dag of elk kwartaal.' },
        { term: 'Kwartaal', def: 'Een periode van drie maanden.' },
        { term: 'Trend', def: 'De richting van een cijfer over langere tijd.' },
        { term: 'Oorzaak', def: 'Wat ervoor zorgt dat een probleem ontstaat of steeds terugkomt.' },
      ],
    },
    {
      id: 'perf.rhythm.cadence',
      gist: 'Bouw een keten van korte overleggen, dagelijks tot maandelijks, met dezelfde definities; kies de frequentie naar hoe vaak het cijfer echt kan veranderen.',
      title: 'Een ritme dat blijft draaien',
      pre: [
        {
          q: 'Een consultant zette bij een klant een wekelijks overleg over de cijfers op. Een half jaar na zijn vertrek komt niemand meer. Wat is de waarschijnlijkste oorzaak?',
          options: ['De cijfers bleken de verkeerde te zijn toen hij weg was', 'De licentie van de dashboardsoftware verliep en niemand verlengde hem', 'Geen manager van de klant voelde zich eigenaar van het overleg', 'De doelen waren te laag, dus het team verloor zijn interesse'],
          answer: 'Geen manager van de klant voelde zich eigenaar van het overleg',
          why: 'Liep het overleg op de consultant, dan is er daarna niemand die de mensen bij elkaar roept. Eerst valt het een keer uit, en dan steeds. Laat dus een manager uit de lijn het leiden terwijl je er nog bent.',
        },
      ],
      parts: [
        {
          id: 'often',
          model: { id: 'perf.rhythm.cadence.often', after: 0 },
          title: 'Hoe vaak?',
          teach: [
            'Bouw een overlegstructuur (review cascade): een keten van korte overleggen die elkaar voeden.\n• Dagelijks of wekelijks op teamniveau, zo’n 15 minuten staand aan het bord\n• Wekelijks of tweewekelijks op afdelingsniveau\n• Maandelijks voor het management.\nDezelfde definities van onder tot boven.\n\nEscaleren verbindt de niveaus: een probleem dat een team niet kan oplossen gaat een niveau omhoog, met een datum waarop er een besluit terugkomt. De dagelijkse ladder in een fabriek staat in Landen (Getrapt overleg en escaleren).',
            'Laat de frequentie passen bij het cijfer.\n\nDagelijks voor wat dagelijks verandert, zoals gestarte klussen of storingen. Maandelijks voor trage cijfers, zoals kosten per aansluiting of klanttevredenheid. Een traag cijfer elke dag bekijken levert alleen ruis en frustratie op.\n\nEen vuistregel: bekijk een cijfer ongeveer zo vaak als het echt kan veranderen en iemand erop kan handelen.',
          ],
          why: [
            'Elk niveau ziet andere problemen. Zonder verbinding blijft een probleem liggen op de plek waar niemand het kan oplossen.',
            'Een overleg zonder nieuws en zonder iets te doen voelt als tijdverlies, en dan haken mensen af.',
          ],
          simpler: [
            'Denk aan een school: de leraar praat elke dag met de klas, het team een keer per week, de directie een keer per maand. Wat de leraar niet kan oplossen, gaat een trede hoger en komt terug.',
            'Denk aan op de weegschaal staan. Elk uur wegen zegt niets, want zo snel verandert je gewicht niet. Eens per week zie je wel iets en kun je er wat aan doen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'agenda',
          title: 'Vaste agenda, één actielijst',
          teach: [
            'Werk met een vaste agenda, elke keer dezelfde korte volgorde: acties van de vorige keer, de cijfers tegen het doel, een of twee problemen in de diepte, nieuwe acties. Zelfde tijd, zelfde plek.\n\nHoud één actielijst bij: wie doet wat voor wanneer. Maak het zichtbaar, zodat iedereen die langsloopt ziet waar het team staat. Een actielijst waar de volgende keer niemand naar kijkt, is hoe een ritme doodgaat.',
            'Onderzoek naar overleggen in het algemeen noemt een duidelijk doel en een agenda vooraf als dingen die helpen. Dat een ritme van overleggen de resultaten van een fabriek verbetert, is niet aangetoond. Het is een werkwijze die veel in de praktijk wordt gebruikt.',
          ],
          why: [
            'Een vaste volgorde hoeft niemand elke keer te bedenken. Dan gaat de tijd naar het werk en niet naar het overleg zelf.',
            'Zo beloof je een klant niet meer dan je kunt waarmaken, en kijk je zelf of het ritme iets oplevert.',
          ],
          simpler: ['Denk aan koken met een vast recept en een boodschappenlijst op de koelkast. Je weet wat er eerst moet, en iedereen ziet wat nog gehaald moet worden.', null],
          ask: ['r2', 'c1'],
        },
        {
          id: 'chair',
          model: { id: 'perf.rhythm.cadence.chair', after: 1 },
          title: 'Wie zit voor?',
          teach: [
            'Ontwerp vanaf dag één voor je vertrek. Een lijnmanager zit zo vroeg mogelijk voor, liefst vanaf het eerste overleg; jij opent hooguit de eerste keren. Je coacht vanaf de zijlijn en stapt dan terug. Die geleidelijke overdracht aan de mensen die het werk draaien, is het echte resultaat.\n\nEen lijnmanager stuurt het dagelijkse werk aan, zoals een productiechef. Coachen is meekijken en na afloop bespreken wat beter kan.',
            'De data ververst zonder jou: geen spreadsheet die alleen jij kunt bijwerken. Laat een beschrijving van één pagina achter: wie, wanneer, welke cijfers en hoe problemen omhoog gaan. Check na je vertrek of de overleggen nog plaatsvinden.',
          ],
          why: [
            'Wat mensen zelf leiden, voelt als van henzelf. Wat de adviseur leidt, voelt als van de adviseur.',
            'Alles wat in jouw hoofd of jouw bestand zit, verdwijnt op de dag dat je opdracht stopt.',
          ],
          simpler: [
            'Denk aan leren fietsen. De ouder houdt niet het stuur vast, maar loopt ernaast en laat los zodra het kan. Anders kan het kind het na een maand nog niet alleen.',
            'Denk aan op vakantie gaan als jij altijd de planten water geeft. Je schrijft op welke plant wat nodig heeft, iemand anders doet het, en na een week bel je even.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld van herstellen. Bij een onderdelenfabrikant heb je een wekelijks KPI-overleg opgezet. Je zit het zelf al acht weken voor en werkt elke maandagochtend de spreadsheet bij. Zo hoort het niet: de productiemanager had vanaf het begin moeten voorzitten. Hij is erbij en vindt het wel goed zo. Over vier weken loopt je opdracht af.\n\nJe draagt in stappen over.\n• Week 1: de productiemanager zit voor en jij zit naast hem.\n• Week 2: je bent er alleen bij.\n• Week 3 en 4: je blijft weg en vraagt achteraf hoe het ging.\n\nVoor je vertrek regel je ook de data van het KPI-overleg. Je legt het verversen bij een automatische export, of bij de planner die eigenaar is van de bron, en test dat terwijl je er nog bent. Je schrijft de beschrijving van één pagina. En je spreekt met de sponsor een check af vier en twaalf weken na je vertrek. Hoe je resultaten na een project vasthoudt, staat in Landen (Resultaten vasthouden).',
            split: 'Voor je vertrek regel je',
          },
          ask: ['r0', 'c2', 'c4'],
        },
        {
          id: 'stops',
          model: { id: 'perf.rhythm.cadence.stops', after: 0 },
          title: 'Waaraan je ziet dat het stopt',
          teach: [
            'Wat je ziet als het misgaat:\n• Overleggen die in drukke weken “één keertje” vervallen, en dan voorgoed\n• Dezelfde actie die zes weken wordt doorgeschoven\n• Een bord dat één enthousiasteling bijhoudt, die dan op vakantie gaat.\n\nReken de kosten eerlijk uit: minuten, mensen en keren per week. Het overleg moet meer opleveren dan die tijd waard is.\n\nEen scherpe vraag aan de eigenaar: “Als ik volgende week niet kom, gaat dit overleg dan door?”',
          ],
          why: ['Deze tekenen komen eerder dan het echte stoppen. Zie je ze op tijd, dan kun je met de eigenaar nog bijsturen.'],
          simpler: ['Denk aan een sportgroepje. Eerst slaat iemand een keer over, dan de helft, en op een dag komt niemand meer. Wie het eerste overslaan ziet, kan nog iets doen.'],
          ask: ['r3', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als dit overleg alleen doorgaat als de consultant er is, hebben we niks opgebouwd.”',
      recall: [
        {
          q: 'Volgende week start bij je klant een nieuw overleg over de cijfers. Jij vertrekt over drie maanden. Wie laat je het vanaf de eerste keer voorzitten?',
          options: ['Jijzelf, tot het overleg vanzelf soepel loopt', 'De manager van de afdeling, die het ook na jou blijft doen', 'De hoogste in rang die iedere week aanwezig kan zijn', 'Wie er in het team die week het meeste tijd heeft'],
          answer: 'De manager van de afdeling, die het ook na jou blijft doen',
          why: 'Leidt de consultant het overleg, dan stopt het als hij weggaat. Een lijnmanager is er volgend jaar ook nog en kan beslissen over zijn eigen mensen. Laat hem dus vanaf week één zelf voorzitten, dan kun jij hem nog helpen zolang je er bent.',
        },
        {
          q: 'Een netbeheerder heeft een kort dagelijks overleg en een maandoverleg. De manager wil vier cijfers in het dagelijkse overleg. Welk cijfer verplaats je naar het maandoverleg?',
          options: ['Klussen die vandaag gestart zijn', 'Storingen op de bottleneck in de laatste dienst', 'Kosten per opgeleverde aansluiting', 'Beschikbare mensen in de ploegen van morgen'],
          answer: 'Kosten per opgeleverde aansluiting',
          why: 'Eén dure aansluiting zegt nog niets; over een maand zie je of de kosten echt stijgen. Een storing van vannacht of een ploeg die morgen ontbreekt, moet je vandaag weten. Na een maand kun je daar niets meer aan doen.',
        },
        {
          q: 'Een team bespreekt elke week de cijfers en bedenkt nieuwe acties. Na twee maanden staan er dertig acties op de lijst, en zijn de cijfers nog hetzelfde. Waar begin je het volgende overleg mee?',
          options: ['Met de acties van de vorige keer: zijn ze gedaan?', 'Met de nieuwe cijfers: zijn ze beter dan vorige week?', 'Met het slechtste cijfer: waardoor komt dat?', 'Met een rondje: wie heeft een idee voor een nieuwe actie?'],
          answer: 'Met de acties van de vorige keer: zijn ze gedaan?',
          why: 'Dertig acties en geen verandering: waarschijnlijk worden ze niet uitgevoerd. Weten mensen dat je er als eerste naar vraagt, dan doen ze het vaker. Begin je met de cijfers, dan bedenkt het team er weer een paar acties bij en is de tijd op.',
        },
        {
          q: 'Een team houdt elke werkdag een overleg van 15 minuten, 5 dagen per week. Alle 8 teamleden zijn bij elk overleg aanwezig. Hoeveel manuren per week kost het overleg?',
          number: 10,
          tolerance: 0.1,
          unit: 'manuren per week',
          hint: 'Reken eerst de minuten per persoon per week uit, vermenigvuldig met het aantal mensen en reken om naar uren.',
          why: '15 minuten × 5 dagen = 75 minuten = 1,25 uur per persoon; 1,25 × 8 mensen = 10 manuren per week.',
        },
      ],
      practice: [
        {
          q: 'Een maakbedrijf bekijkt ongeplande stilstand alleen in het maandoverleg. Stilstand komt elke dag voor en de ploeg kan er meestal zelf iets aan doen. Wat stel je voor?',
          options: [
            'In het maandoverleg houden, daar zit het management',
            'Elke dag aan het bord bekijken, en per maand de trend',
            'Eens per week in het afdelingsoverleg, als gulden middenweg',
            'In het maandrapport alle stilstanden per dag laten uitsplitsen',
          ],
          answer: 'Elke dag aan het bord bekijken, en per maand de trend',
          why: 'Een cijfer bekijk je ongeveer zo vaak als het verandert en iemand erop kan handelen. Elke dag kan de ploeg iets doen; de maand laat zien of het beter wordt. Een uitgebreider rapport komt nog steeds weken te laat.',
        },
        {
          kind: 'order',
          q: 'Vier zinnen uit een weekoverleg met een vaste agenda. Zet ze in de volgorde waarin ze vallen.',
          items: [
            '“De actie van Noor van vorige week is klaar.”',
            '“Toch is de doorlooptijd nog 12 dagen, en het doel is 10.”',
            '“Waarom duurt de eindcontrole dit keer zo lang?”',
            '“Tom kijkt vrijdag naar de planning van de controle.”',
          ],
          why: 'Eerst de acties van de vorige keer, dan de cijfers tegen het doel, dan een probleem in de diepte en als laatste de nieuwe actie.',
        },
        {
          kind: 'best',
          q: 'De directeur vraagt of jij het nieuwe weekoverleg de eerste drie maanden voorzit. Wat is het beste antwoord?',
          options: [
            '“Liever niet: een chef zit vanaf de eerste week voor en ik coach hem.”',
            '“Goed, na drie maanden draag ik het in één keer over aan een teamchef.”',
            '“Prima, want zo staat de kwaliteit van het overleg de eerste tijd vast.”',
            '“Laten we de voorzitter wekelijks wisselen, dan leert iedereen het.”',
          ],
          answer: '“Liever niet: een chef zit vanaf de eerste week voor en ik coach hem.”',
          close: '“Goed, na drie maanden draag ik het in één keer over aan een teamchef.”',
          why: 'Later overdragen klinkt netjes, maar dan is het ritme gewend aan jou. Een chef die vanaf het begin voorzit, leert terwijl jij er nog bent.',
        },
        {
          kind: 'all',
          q: 'Een team heeft vaste overleggen over cijfers en acties. Je wilt vroeg zien of die aan het doodbloeden zijn. Welke dingen wijzen daarop? Kies alle juiste antwoorden.',
          options: [
            '“Deze week even niet, te druk”, voor de derde week op rij',
            'Dezelfde actie staat al zes weken op het bord',
            'Het overleg was deze week vijf minuten korter',
            'Kim is de enige die het bord bijwerkt, en zij gaat met vakantie',
            'De productiechef heeft zelf het voorzitten overgenomen',
          ],
          answers: ['“Deze week even niet, te druk”, voor de derde week op rij', 'Dezelfde actie staat al zes weken op het bord', 'Kim is de enige die het bord bijwerkt, en zij gaat met vakantie'],
          why: 'Afzeggen, doorschuiven en hangen aan één persoon zijn de vroege tekenen. Een kort overleg of een chef die voorzit, zijn goed nieuws.',
        },
        {
          q: 'Na je vertrek staat het bord stil: de cijfers kwamen uit een bestand dat alleen jij bijwerkte. Wat had je eerder moeten regelen?',
          options: [
            'Dat het bestand werd beveiligd met een sterk wachtwoord',
            'Dat de manager het bestand maandelijks van jou kreeg',
            'Dat het bord minder cijfers kreeg dan in het begin',
            'Dat iemand in de lijn de cijfers zelf kan verversen',
          ],
          answer: 'Dat iemand in de lijn de cijfers zelf kan verversen',
          why: 'Het probleem is dat alleen jij het kon. Een wachtwoord, een maandelijkse kopie of minder cijfers veranderen daar niets aan.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder zegt de operationeel directeur drie maanden voor je vertrek: “Dit werkt goed. Als jij weg bent, gaan we gewoon door. Stuur ons de maandanalyse maar vanuit jullie kant, zoals je nu ook doet.”',
        ask: 'Wat antwoord je?',
        model: 'Dank je, fijn om te horen. Alleen: als de analyse van mij komt, hangt het overleg van mij af. Kan een van je analisten het nu overnemen, terwijl ik er nog ben? De komende twee maandanalyses doen we samen, daarna doet zij het alleen en kijk ik mee. De afdelingshoofden blijven hun eigen overleg voorzitten, en een maand na mijn vertrek praten wij tweeën even bij.',
        rubric: [
          'Benoemt de afhankelijkheid van de consultant',
          'Stelt voor het werk naar iemand in de lijn te verplaatsen terwijl de consultant er nog is',
          'Spreekt een check na het vertrek af',
        ],
        pushback: {
          lines: [
            'Mijn analisten zitten helemaal vol. Jij kent de analyse het best, dus het is efficiënter als jij het blijft doen.',
            'Eerlijk gezegd klinkt het alsof je gewoon geen zin hebt in het werk.',
          ],
          model: 'Ik snap het: je analisten hebben het druk, en op korte termijn is het sneller als ik het doe. Maar dan stopt het overleg op de dag dat mijn opdracht stopt, en heb je betaald voor iets wat niet blijft. Het kost ongeveer vier uur per maand. Zullen we nu één analist kiezen, de komende twee maanden samen doen, en dan draait zij het zelf?',
          rubric: [
            'Erkent het capaciteitsprobleem en de efficiëntie op korte termijn',
            'Herhaalt dat het overleg niet van de consultant mag afhangen',
            'Stelt een concrete overdracht voor, met één persoon en een termijn',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een overlegritme opzet dat blijft draaien als de consultant weg is.',
      terms: [
        { term: 'Overlegstructuur', def: 'Een keten van korte overleggen op team-, afdelings- en managementniveau die elkaar voeden.' },
        { term: 'Escaleren', def: 'Een probleem dat een team niet kan oplossen een niveau hoger leggen, met een besluit dat terugkomt.' },
        { term: 'Vaste agenda', def: 'Een vast lijstje punten voor elk overleg: acties van vorige keer, cijfers tegen het doel, problemen, nieuwe acties.' },
        { term: 'Actielijst', def: 'Eén zichtbare lijst van wie wat voor wanneer doet, die elk overleg als eerste opengaat.' },
        { term: 'Overdracht', def: 'Het eigenaarschap van een overleg in stappen naar de lijn brengen, terwijl de consultant nog kan coachen.' },
      ],
    },
    {
      id: 'perf.rhythm.followup',
      gist: 'Klaar is niet hetzelfde als gelukt: kijk terug op het cijfer, houd de lijst kort en kies per actie wat ermee gebeurt.',
      title: 'Acties die echt dicht gaan',
      pre: [
        {
          q: 'Op een actielijst staan negen van de tien acties op klaar. Wat weet je daarmee nog niet?',
          options: [
            'Wie de acties oorspronkelijk op de lijst heeft gezet',
            'Hoeveel minuten het overleg over de lijst duurt',
            'Of de problemen waarvoor ze dienden kleiner zijn',
            'Of de lijst op papier of in een tabel staat',
          ],
          answer: 'Of de problemen waarvoor ze dienden kleiner zijn',
          why: 'Klaar zegt dat het werk gedaan is. Of het geholpen heeft, zie je pas aan het probleem zelf.',
        },
      ],
      parts: [
        {
          id: 'done',
          model: { id: 'perf.rhythm.followup.done', after: 0 },
          title: 'Klaar is niet gelukt',
          teach: [
            'Een actie is klaar als het werk gedaan is: de instructie is geschreven, de onderdelen zijn besteld. Gelukt is iets anders: het probleem waarvoor je het deed, is kleiner geworden.\n\nSchrijf daarom bij elke actie welk cijfer of welke klacht moet veranderen, en wanneer je kijkt.',
            'Dat is de controlestap van PDCA, een verbetercyclus, toegepast op een actielijst. De cyclus zelf staat in Technisch probleemoplossen (PDCA: verbeteren als experiment).',
          ],
          why: [
            'Anders tel je gedaan werk, terwijl de klant of de ploeg nog steeds hetzelfde probleem heeft.',
            'Zonder die stap weet je niet of het idee klopte, en leer je niets voor de volgende actie.',
          ],
          simpler: ['Denk aan medicijnen slikken. Dat je de kuur hebt afgemaakt, is klaar. Of de koorts weg is, is gelukt. Het ene zegt nog niets over het andere.', null],
          ask: ['r0', 'c0'],
        },
        {
          id: 'look',
          title: 'Terugkijken op het cijfer',
          teach: [
            'Kijk eerst wat een gewoon niveau was: wat het cijfer in de weken voor de actie meestal deed. Vergelijk het cijfer na de actie daarmee. Vergelijk niet met de slechte week die de actie startte, want daarna komt vaak vanzelf een betere.\n\nWaarom dat zo is, staat in Spreiding en besluiten (Na een slechte week komt een betere).',
            'Weet je het nog niet, schrijf dan “nog niet te zeggen”, met een naam en een datum. Dat is een eerlijk antwoord. Een actie op klaar zetten en nooit terugkijken is dat niet.',
          ],
          why: [
            'Meet je vanaf de slechtste week, dan lijkt bijna elke actie een succes, ook een actie die niets deed.',
            'Zonder datum vergeet iedereen de vraag, en blijft een actie die niet werkt gewoon bestaan.',
          ],
          simpler: ['Denk aan een kind dat een keer een heel slecht cijfer haalt. De volgende toets is meestal beter, met of zonder straf. Kijk dus naar wat het kind gewoonlijk haalt.', null],
          ask: ['r1', 'c1'],
        },
        {
          id: 'many',
          title: 'Te veel open acties',
          teach: [
            'Een lijst met veertig open acties gebruikt niemand meer. Niemand weet wat eerst komt, en nieuwe acties verdwijnen tussen de oude. Dat is ervaring uit de praktijk, geen uitkomst van onderzoek.',
            'Voortgang nakijken helpt mensen wel een doel te halen, vooral als het wordt opgeschreven of aan anderen wordt gemeld. Dat komt uit een overzicht van veel studies, vooral over persoonlijke doelen zoals gezondheid. Dat het ook voor een actielijst op het werk geldt, is onze eigen stap.',
          ],
          why: ['Een lijst moet laten zien wat nu telt. Staat alles erop, dan staat niets vooraan.', 'Zo weet je wat je een klant kunt beloven: nakijken is zinvol, een vast resultaat niet.'],
          simpler: ['Denk aan een koelkast vol briefjes. Na een tijdje kijk je er niet meer naar, ook niet naar het ene briefje over de tandarts morgen.', null],
          ask: ['r2'],
        },
        {
          id: 'choose',
          model: { id: 'perf.rhythm.followup.choose', after: 0 },
          title: 'Houden, vernieuwen, schrappen of overdragen',
          teach: [
            'Loop de lijst na en kies per actie één van vier:\n• Houden: nog nodig, met eigenaar en datum.\n• Vernieuwen: het probleem staat er nog, maar deze stap werkt niet. Nieuwe stap, nieuwe datum.\n• Schrappen: niet meer nodig. Schrijf waarom.\n• Overdragen: te groot voor een actielijst, dus naar een project met een eigenaar.',
            'Komt iemand zijn afspraak steeds niet na, dan is dat een ander gesprek. Hoe je dat voert als de afspraak met jou was, staat in de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties. Hier beoordeel je de lijst, niet de mens.',
          ],
          why: [
            'Met vier vaste keuzes hoeft niets te blijven hangen omdat niemand erover durft te beslissen.',
            'Gaat het over de persoon, dan wordt iedereen voorzichtig en komt er geen eerlijke lijst meer op tafel.',
          ],
          simpler: ['Denk aan de kledingkast. Een trui houd je, een kapotte rits laat je vervangen, een trui die niet meer past gaat weg, en een verbouwing van de kast plan je apart.', null],
          ask: ['r3'],
        },
        {
          id: 'hours',
          model: { id: 'perf.rhythm.followup.hours', after: 1 },
          title: 'Hoeveel past er in een week?',
          teach: [
            'Tel voor je een actie toevoegt hoeveel uur mensen er naast hun gewone werk voor hebben. Stel: vijf mensen met elk twee uur per week. Dat is tien uur. Staan er al acties voor veertig uur open, dan duurt alleen dat al vier weken.',
            'Past er niets meer bij, zeg dat hardop: “Welke van deze laten we los of schuiven we op?” Zo kiest de manager, in plaats van dat de lijst stilletjes groeit.',
          ],
          why: [
            'Een actie zonder uren wordt niet gedaan, hoe duidelijk de naam er ook bij staat.',
            'Een open keuze is beter dan een belofte die niemand kan waarmaken. De manager mag kiezen wat voorgaat.',
          ],
          simpler: ['Denk aan een weekend. Je hebt tien vrije uren. Zet je er klussen voor veertig uur in, dan ben je niet lui als het niet lukt. Het paste gewoon niet.', null],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De actielijst van een onderhoudsploeg heeft twaalf open acties. De ploeg heeft samen acht uur per week. Vijf ervan:\n1. De instructie voor filters vervangen hangt op. De storingen door verstopte filters zijn niet nagekeken.\n2. Een nieuwe indeling van het magazijn, met verbouwing en tientallen uren werk, staat al drie maanden open.\n3. Een nieuwe sticker voor een kraan die inmiddels is afgevoerd.\n4. Wekelijks smeren, ingevoerd na drie breuken. De breuken gaan gewoon door.\n5. Een reservepomp is besteld en komt over twee weken.\nDe andere zeven zijn klein of dubbel.',
            ask: 'Wat doe je met de eerste vijf, en wat met de andere zeven?',
            reveal: '1: de instructie is klaar, gelukt weet je nog niet: zet er de storingen en een datum bij. 2: overdragen aan een project. 3: schrappen, de kraan is weg. 4: vernieuwen: smeren helpt niet, zoek de oorzaak. 5: houden, met de leverdatum erbij. De zeven: dubbele samenvoegen en tellen of de rest in acht uur per week past.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Hij staat op klaar, maar wie heeft gekeken of het probleem weg is?”',
      recall: [
        {
          kind: 'all',
          q: 'Een ploeg meldt dat een actie af is. Welke meldingen zeggen ook iets over of hij gelukt is? Kies alle juiste antwoorden.',
          options: [
            '“De nieuwe instructie hangt sinds 3 mei bij vijf machines.”',
            '“De afkeur door die fout ging van gemiddeld acht naar drie per week.”',
            '“De onderdelen zijn gisteren binnengekomen en opgeruimd.”',
            '“Die storing kwam hiervoor wekelijks voor, in zes weken nu één keer.”',
            '“Twaalf monteurs hebben de uitleg gehad en ervoor getekend.”',
          ],
          answers: ['“De afkeur door die fout ging van gemiddeld acht naar drie per week.”', '“Die storing kwam hiervoor wekelijks voor, in zes weken nu één keer.”'],
          why: 'Alleen die twee zeggen iets over het probleem zelf, vergeleken met wat gewoon was. De andere drie zeggen dat het werk is gedaan.',
        },
        {
          q: 'Na de slechtste week van het jaar stelde de chef een extra controle in. De week erna ging het veel beter. Wat zeg je?',
          options: [
            '“Mooi, de controle werkt duidelijk, dus die houden we voorgoed aan.”',
            '“Vergelijk het met de slechtste week van vorig jaar, dat is eerlijker.”',
            '“Het was vast puur toeval, dus de controle kan meteen weer weg.”',
            '“Mooi, maar vergelijk het met een gewone week, niet met die slechtste.”',
          ],
          answer: '“Mooi, maar vergelijk het met een gewone week, niet met die slechtste.”',
          why: 'Na een heel slechte week komt vaak vanzelf herstel. Of de controle iets deed, zie je pas naast wat gewoon was. Weggooien kan ook nog niet, want dat weet je evenmin.',
        },
        {
          q: 'Op een actielijst staan 43 open acties, waarvan sommige een jaar oud zijn. Waarom is dat een probleem?',
          options: [
            'Niemand ziet meer wat nu eerst moet, dus de lijst helpt niet',
            'De oudste acties zijn vanzelf de belangrijkste geworden',
            'Het aantal acties laat zien hoeveel problemen de afdeling echt heeft',
            'De eigenaren moeten dan eerst hun oude acties netjes herschrijven',
          ],
          answer: 'Niemand ziet meer wat nu eerst moet, dus de lijst helpt niet',
          why: 'Een lijst is er om te kiezen wat nu aandacht krijgt. Leeftijd of aantal zegt niet wat belangrijk is, en herschrijven maakt de lijst niet korter.',
        },
        {
          kind: 'match',
          q: 'Een verpakkingsafdeling loopt vier open acties na. Wat doe je met elk?',
          pairs: [
            ['Nieuwe slang is besteld en komt volgende week', 'Houden: laten staan zoals ze is'],
            ['Extra controle ingevoerd, de fout komt even vaak voor', 'Vernieuwen: een andere stap bedenken'],
            ['Klus voor een inpaklijn die inmiddels is gesloten', 'Schrappen: van de lijst halen'],
            ['Magazijn opnieuw indelen, met een verbouwing', 'Overdragen: als project oppakken'],
          ],
          why: 'Wat loopt en nog nodig is, houd je. Wat niet werkt, krijgt een nieuwe stap. Wat niet meer speelt, gaat eraf. Wat te groot is, wordt een project.',
        },
        {
          q: 'Een ploeg heeft zes uur per week voor acties en er staan acties voor achttien uur open. De manager wil er een van vier uur bij. Wat zeg je?',
          options: [
            '“Prima, we zetten hem erbij, de ploeg ziet zelf wel wanneer het lukt.”',
            '“Dan moet er iets af of later. Wat schuiven we voor deze actie opzij?”',
            '“Dan verdelen we de vier uur over de mensen, dat merkt niemand.”',
            '“Dan schrijven we hem op en tellen we de uren aan het eind van het kwartaal.”',
          ],
          answer: '“Dan moet er iets af of later. Wat schuiven we voor deze actie opzij?”',
          why: 'Er staat al drie weken werk. Meer erbij zetten zonder keuze schuift ongemerkt alles op. De manager mag kiezen wat voorgaat.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Bestellingen gaan vaak te laat de deur uit. De actie “nieuw bestelformulier invoeren” is uitgevoerd. Wat is het beste om nu te doen?',
          options: [
            'Als gedaan afvinken, omdat het formulier volgens de afspraak nu in gebruik is',
            'Schrappen en meteen een tweede, uitgebreider bestelformulier maken',
            'Open laten staan tot het formulier een heel jaar lang is gebruikt',
            'Als gedaan noteren en over vier weken kijken of bestellingen op tijd gaan',
          ],
          answer: 'Als gedaan noteren en over vier weken kijken of bestellingen op tijd gaan',
          close: 'Als gedaan afvinken, omdat het formulier volgens de afspraak nu in gebruik is',
          why: 'Het formulier is er, dus dat werk is klaar. Het doel was op tijd bestellen, en dat controleer je op een vaste datum.',
        },
        {
          q: 'Een actie is twee weken geleden uitgevoerd, maar de fout komt maar een keer per maand voor. Wat schrijf je op de lijst?',
          options: [
            'Gelukt, want de ploeg is tevreden en de fout is niet meer gezien',
            'Mislukt, omdat er na twee weken nog geen verschil te bewijzen is',
            'Nog niet te zeggen, met een naam en de datum waarop je kijkt',
            'Nog niet te zeggen, dus open laten tot iemand erover begint',
          ],
          answer: 'Nog niet te zeggen, met een naam en de datum waarop je kijkt',
          why: 'In twee weken kun je bij een maandelijkse fout niets zien. Een naam en een datum zorgen dat de vraag terugkomt. Open laten zonder naam en datum komt niet terug.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zegt de productiechef trots: “We hebben dit kwartaal 31 acties gesloten. Ons beste kwartaal tot nu toe.”',
        ask: 'Wat zeg je?',
        model: 'Dat is veel werk, goed dat het gedaan is. Weet je ook bij welke het probleem echt kleiner werd? Zullen we er vijf uitkiezen en kijken wat het cijfer deed, vergeleken met de weken ervoor? Waar we het nog niet weten, zetten we een datum.',
        rubric: ['Erkent het gedane werk', 'Vraagt of de problemen kleiner zijn geworden', 'Stelt een haalbare controle voor, met een vergelijking met wat gewoon was'],
        pushback: {
          lines: ['Je maakt mijn mooie cijfer nu kapot.', 'Als we alles moeten controleren, sluit niemand meer iets.'],
          model: 'Dat wil ik niet, die 31 blijven gewoon gedaan werk. Ik vraag niet om alles te controleren. Vijf acties die het meest kosten of het meest ergeren is genoeg om te zien wat werkt. Dan kun je dat ook aan je eigen chef laten zien.',
          rubric: ['Neemt de zorg over het cijfer serieus', 'Beperkt de controle tot een paar belangrijke acties', 'Laat zien wat de chef er zelf aan heeft'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een gesloten actie nog niet hetzelfde is als een gelukte actie, en wat je ermee doet.',
      terms: [
        { term: 'Klaar', def: 'Het afgesproken werk is gedaan.' },
        { term: 'Gelukt', def: 'Het probleem waarvoor het werk was, is kleiner geworden.' },
        { term: 'Gewoon niveau', def: 'Wat een cijfer in de weken ervoor meestal deed.' },
      ],
    },
    {
      id: 'perf.rhythm.calendar',
      gist: 'Zet de maand van de klant in weken, vind het besluit dat te laat valt en stel één verschuiving voor aan wie beslist.',
      title: 'Passen in de agenda van het bedrijf',
      pre: [
        {
          q: 'Bij een klant wordt over extra diensten voor een maand pas besloten als die maand al loopt. Je wilt dat er eerder besloten wordt. Wat wil je als eerste weten?',
          options: [
            'Welk overleg in het hele bedrijf op dit moment het langst duurt',
            'Wanneer er uiterlijk besloten moet zijn en wanneer de cijfers er zijn',
            'Of de manager bij het vorige overleg op tijd binnen was',
            'Hoeveel mensen de vorige extra dienst hebben gedraaid',
          ],
          answer: 'Wanneer er uiterlijk besloten moet zijn en wanneer de cijfers er zijn',
          why: 'Met die twee dagen zie je tussen welke data besloten kan worden. De rest helpt later, of helemaal niet.',
        },
      ],
      parts: [
        {
          id: 'late',
          title: 'Een besluit dat te laat komt',
          teach: [
            'Soms valt een besluit steeds na het moment waarop het nog iets uithaalt. Over extra diensten voor een maand wordt gepraat als die maand al loopt. Dan kost het duur overwerk, of een order schuift op.',
            'Noem eerst het besluit in één zin: wat, voor wanneer en door wie. Deze aanpak komt uit de praktijk; onderzoek heeft hem niet getest.',
          ],
          why: [
            'Een besluit na het uiterste moment is geen keuze meer. Dan lossen mensen het op met haast.',
            'Zonder die zin praat iedereen over een vaag gevoel van haast en kan niemand iets verplaatsen.',
          ],
          simpler: ['Denk aan een vakantie boeken als de koffers al klaarstaan. De beste vluchten zijn weg en je betaalt meer. Niet de keuze was slecht, ze kwam alleen te laat.', null],
          ask: ['r0'],
        },
        {
          id: 'month',
          title: 'De maand op één pagina',
          teach: [
            'Teken de maand van de klant in weken en zet erin wat vast terugkomt. Een verzonnen voorbeeld:\n• Week 1: maandafsluiting, dan de maandreview. Nu: extra diensten, te laat.\n• Week 2: groepsrapport.\n• Week 3: orderplan voor volgende maand, klaar op woensdag. Voorstel: hier beslissen.\n• Week 4: rooster voor volgende maand vast.',
            'Nu valt het besluit in week 1, voor de maand die dan al loopt. Bij de maandafsluiting sluit de boekhouding de vorige maand af. Het groepsrapport gaat naar het moederbedrijf.\n\nZet bij het besluit twee dagen: de uiterste dag waarop het kan vallen, hier vrijdag in week 3, en de dag waarop de cijfers er zijn, hier woensdag in week 3.',
          ],
          why: [
            'Op één pagina zie je de volgorde, en waar het besluit nu staat ten opzichte van de cijfers.',
            'Zonder die twee dagen kies je een moment dat te vroeg is voor cijfers of te laat voor actie.',
          ],
          simpler: [null, 'Denk aan een feest plannen. Je moet weten wie er komt voordat je eten bestelt, en bestellen voordat de winkel dicht is. Tussen die twee momenten beslis je.'],
          pictures: [
            { id: 'perf.rhythm.calendar.month', alt: 'Tabel met vier weken van een maand: vaste momenten en het besluit dat verschuift.' },
          ],
          ask: ['r1'],
        },
        {
          id: 'fixed',
          title: 'Wat vaststaat',
          teach: [
            'Sommige momenten verschuif je niet. De maandafsluiting en het groepsrapport volgen het schema van het bedrijf of de groep. Een overleg waarin de manager zelf beslist, kan vaak wel schuiven of een punt erbij krijgen.',
            'Vraag bij elk moment: wie bepaalt dit, en kan het bewegen?\n\nSommige bedrijven hebben ook een vaste cyclus, meestal per maand, om vraag en productie op elkaar af te stemmen, met aan het eind een overleg van de directie. Dat heet sales- en operationsplanning. Zo beschrijft de vakliteratuur het; bedrijven richten het verschillend in.',
          ],
          why: ['Wie aan een vast moment trekt, verliest tijd en krijgt een nee van iemand die hij niet kent.', 'Zo vind je het ene punt waar je klant zelf iets over te zeggen heeft.'],
          simpler: ['Denk aan de schooltijden van je kinderen. Die verschuif je niet. Het uur waarop jij boodschappen doet wel, en daar zit je ruimte.', null],
          ask: ['r2'],
        },
        {
          id: 'proposal',
          model: { id: 'perf.rhythm.calendar.proposal', after: 0 },
          title: 'Eén voorstel',
          teach: [
            'Stel één verandering voor, niet vijf. Er zijn twee vormen:\n• Verplaats een overleg naar na het moment dat de cijfers er zijn.\n• Neem het besluit in een overleg dat al bestaat, op de goede dag.\n\nDe tweede vorm vraagt meestal de minste extra tijd, dus kijk daar eerst.',
            'Welke overleggen weg kunnen, is een andere vraag. Die staat in Werkvormen en overleggen (Het overleg als governance).',
          ],
          why: [
            'Eén kleine verandering kan iemand proberen en terugdraaien. Vijf tegelijk roepen vooral weerstand op.',
            'Wil je meteen ook overleggen schrappen, dan krijg je discussie over alles en blijft het ene besluit liggen.',
          ],
          simpler: ['Denk aan een vriendengroep die niet op zaterdag kan. Je plant geen nieuwe avond erbij, je zet het onderwerp op de borrel die er al is.', null],
          ask: ['r3'],
        },
        {
          id: 'agree',
          title: 'Wie moet ja zeggen?',
          teach: [
            'Spreek vóór je het hardop zegt met wie het overleg voorzit, wie de cijfers levert en wie het besluit neemt. Vraag elk wat er voor hem verandert. Dat heet voorsorteren, en staat in Werkvormen en overleggen (Het overleg als governance).',
            'Extra diensten raken ook werktijden. HR, de personeelsafdeling, weet of daar regels of inspraak bij horen. Vraag het na, maar geef er zelf geen oordeel over.',
          ],
          why: [
            'Wie het voor het eerst in de groep hoort, verdedigt eerder wat hij had dan dat hij meedenkt.',
            'Een fout antwoord over werktijden kan mensen benadelen en jou als adviseur je vertrouwen kosten.',
          ],
          simpler: ['Denk aan een verbouwing in een gedeeld trappenhuis. Je praat eerst met de buren en de beheerder, en dan pas hang je het briefje op.', null],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een fabriek van kunststof kratten besluit over extra diensten in de maandreview, in week 1 van de maand zelf. Het orderplan voor die maand is al klaar op woensdag in week 3 van de maand ervoor. Elke donderdag is er een planningsoverleg met de manager. Het rooster ligt in week 4 vast.',
            ask: 'Welke datum verschuift, en met wie praat je eerst?',
            reveal: 'Het besluit gaat van week 1 van de maand zelf naar het planningsoverleg op donderdag in week 3 ervoor. Dat is na woensdag, als de cijfers er zijn, en vóór het rooster vastligt. Praat eerst met de manager, de voorzitter van dat overleg en de planner die het orderplan levert, en laat HR naar de werktijden kijken.',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Tegen de tijd dat we dit bespreken, is de maand al begonnen.”',
      recall: [
        {
          q: 'Je wilt de manager een voorstel doen. Welke beschrijving van het probleem is daarvoor het bruikbaarst?',
          options: [
            '“De planning loopt niet lekker en iedereen merkt dat pas erg laat.”',
            '“De ploeg is moe van het overwerk en wil dat er iets verandert.”',
            '“Er zijn hier te veel overleggen, daardoor komt niets op tijd aan bod.”',
            '“Extra diensten voor mei besluit jij nu in mei; dat moet in april.”',
          ],
          answer: '“Extra diensten voor mei besluit jij nu in mei; dat moet in april.”',
          why: 'Die zin noemt wat, voor wanneer en hoe het nu gaat. Daar kun je een verschuiving op bouwen. De andere drie klagen zonder besluit.',
        },
        {
          q: 'Voor volgende maand moet worden besloten hoeveel uitzendkrachten er komen. Het verkoopplan is op de 18e klaar, en bestellen kan tot uiterlijk de 24e. Wanneer neem je dat besluit?',
          options: [
            'Vóór de 18e, zodat er ruim tijd is tot de uiterste dag',
            'Tussen de 18e en de 24e, in een overleg dat er al is',
            'Na de 24e, als de maandafsluiting de cijfers heeft',
            'In de eerste week van de volgende maand, bij de review',
          ],
          answer: 'Tussen de 18e en de 24e, in een overleg dat er al is',
          why: 'Vóór de 18e heb je het plan niet, na de 24e is de bestelling te laat. Daartussen past het.',
        },
        {
          kind: 'all',
          q: 'Bij een klant neemt de manager een besluit steeds te laat. Je bekijkt welke vaste momenten in zijn maand kunnen schuiven. Welke kan hij meestal zelf verschuiven? Kies alle juiste antwoorden.',
          options: [
            'Het punt op de agenda van het wekelijkse planningsoverleg',
            'De dag van de maandafsluiting bij de boekhouding',
            'De deadline van het groepsrapport aan de groep',
            'De dag waarop hij zelf over extra diensten beslist',
          ],
          answers: ['Het punt op de agenda van het wekelijkse planningsoverleg', 'De dag waarop hij zelf over extra diensten beslist'],
          why: 'De eigen agenda en het eigen besluitmoment zijn van de manager. De afsluiting en het groepsrapport volgen een schema van anderen.',
        },
        {
          kind: 'best',
          q: 'Elke donderdag, een dag nadat de cijfers klaar zijn, is er al een planningsoverleg met de manager. Toch wil hij voor extra diensten een nieuw wekelijks overleg. Wat is het beste voorstel?',
          options: [
            '“Start het nieuwe overleg op donderdag, als proef van drie maanden.”',
            '“Laat dat overleg zoals het is en beslis dit in de maandreview.”',
            '“Zet het als vast punt in het planningsoverleg van de donderdag.”',
            '“Laat de planner dit donderdags zelf beslissen.”',
          ],
          answer: '“Zet het als vast punt in het planningsoverleg van de donderdag.”',
          close: '“Start het nieuwe overleg op donderdag, als proef van drie maanden.”',
          why: 'Een proef met een eindpunt is netjes, maar kost elke week extra tijd terwijl er al een overleg op het goede moment is. De maandreview helpt niet: die valt pas als de maand al loopt.',
        },
        {
          q: 'Bij een klant valt het besluit over extra diensten te laat. Je wilt het voortaan op donderdag in de derde week van de maand laten vallen. Wat doe je voordat je dat in een overleg voorstelt?',
          options: [
            'Apart praten met de voorzitter, de planner en de manager',
            'De uitnodiging voor donderdag alvast aanpassen voor de hele groep',
            'Een mail aan de directie sturen met de nieuwe datum als vaststaand feit',
            'Het voorstel eerst in de maandreview tonen',
          ],
          answer: 'Apart praten met de voorzitter, de planner en de manager',
          why: 'Die drie moeten er iets voor veranderen. Hoor je hun bezwaren vooraf, dan kun je het voorstel nog aanpassen.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een klant neemt een besluit steeds te laat en vraagt je het naar een beter moment in de maand te verplaatsen. Zet je stappen in volgorde.',
          items: [
            'Zeg in één zin welk besluit het is en wie het neemt',
            'Teken de maand van dat besluit, met de dag van de cijfers en de uiterste dag',
            'Kijk in die tekening welke momenten niet kunnen schuiven',
            'Kies in de ruimte die overblijft één verandering',
            'Praat over die verandering met wie ja moet zeggen en stel die dan voor',
          ],
          why: 'Zonder besluit weet je niet wat je tekent, zonder tekening niet wat vaststaat. Pas dan kun je kiezen, en daarna haal je het ja.',
        },
        {
          q: 'De manager vraagt jou of hij de werktijden voor de extra dienst zomaar mag wijzigen. Wat zeg je?',
          options: [
            '“Dat mag wel, het gaat maar om een extra dienst per maand.”',
            '“Dat regelt de ploeg zelf wel als jij het vriendelijk vraagt.”',
            '“Dat mag niet zonder instemming van het personeel, dus laat het zitten.”',
            '“Dat weet ik niet zeker; vraag het aan HR voor je het vastlegt.”',
          ],
          answer: '“Dat weet ik niet zeker; vraag het aan HR voor je het vastlegt.”',
          why: 'Regels over werktijden zijn niet jouw vak. Een stellig ja of nee kan verkeerd zijn; HR weet wat hier geldt.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een administratiekantoor komt tijdelijke hulp voor de drukke eerste week steeds te laat. De manager: “Dat beslissen we in de maandreview, daar hoort het.” De review valt in die eerste week.',
        ask: 'Wat stel je voor?',
        model: 'Ik snap dat het in de review overzichtelijk is. Alleen is de drukke week dan al begonnen. Zullen we dit als vast punt in het weekoverleg van de week ervoor zetten? Dan is er ook een verwachting van de hoeveelheid werk. Ik vraag eerst de voorzitter en degene die de verwachting maakt of dat kan.',
        rubric: ['Benoemt dat er pas besloten wordt als de drukke week al loopt', 'Stelt één verschuiving voor naar een bestaand overleg', 'Zegt met wie hij eerst praat'],
        pushback: {
          lines: ['Dan beslis ik op een verwachting in plaats van op cijfers.', 'Nog een punt erbij, dat overleg loopt al uit.'],
          model: 'Klopt, je beslist op een verwachting. Wacht je op harde cijfers, dan is de drukte al voorbij. En het is één punt met een ja of nee, dat ik in een halve pagina voorbereid. Past het toch niet, dan kijken we samen wat eraf kan.',
          rubric: ['Geeft toe dat het een verwachting is', 'Legt uit waarom wachten op cijfers te laat is', 'Maakt het punt klein en biedt een uitweg bij tijdgebrek'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een besluit dat te laat valt in de maand van de klant op zijn plek zet.',
      terms: [
        { term: 'Maandafsluiting', def: 'Het moment waarop de boekhouding de vorige maand afsluit.' },
        { term: 'Groepsrapport', def: 'Het rapport dat een bedrijf aan zijn moederbedrijf stuurt.' },
        { term: 'Uiterste dag', def: 'De laatste dag waarop een besluit nog iets uithaalt.' },
        { term: 'Voorsorteren', def: 'Vooraf met sleutelfiguren praten over een voorstel.' },
      ],
    },
  ],
};

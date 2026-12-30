// pm.plan (Nederlands): plannen in vier onderwerpen, elk in vier niveaus: opdeling en scope, planning en kritiek pad, schatten en buffers, risico’s en mensen.
export default {
  lessons: [
    {
      id: 'pm.plan.wbs',
      gist: 'Begin bij controleerbare resultaten, niet bij activiteiten; houd werkpakketten tussen 8 en 80 uur en maak de opdeling samen met het team.',
      title: 'Het werk opdelen',
      pre: [
        {
          q: 'Je begint met je team een boom te tekenen van al het werk in je project: een werkverdeling (WBS). Je wilt eerst een lijst voor de bovenste takken. Welke vraag stel je?',
          options: [
            '“Welke taken moeten we de komende week uitvoeren?”',
            '“Hoeveel uur kan iedereen per week aan het werk besteden?”',
            '“Als dit klaar is, wat ligt er dan wat er nu niet is?”',
            '“Wie in het team heeft ervaring met zulk werk?”',
          ],
          answer: '“Als dit klaar is, wat ligt er dan wat er nu niet is?”',
          why: 'Een WBS begint bij resultaten: wat er aan het eind is en wat je kunt controleren. De andere vragen gaan over taken en mensen; die komen eronder.',
        },
      ],
      parts: [
        {
          id: 'result',
          title: 'Eerst resultaten, dan taken',
          teach: [
            'Stel, je krijgt het project om het aantal afgezegde klussen bij een netbeheerder (het bedrijf dat het stroomnet beheert) omlaag te brengen. Waar begin je? Niet bij wat je gaat doen, maar bij wat er straks is. Zo’n ding heet een resultaat (deliverable): iets wat er aan het eind is en wat iemand kan controleren. Bijvoorbeeld een nulmeting van afzeggingen per oorzaak, of een pilot, een kleine proef van zes weken in één regio.',
            'Stel jezelf daarom één vraag: “Als dit project klaar is, wat is er dan wat er nu niet is?” Schrijf er vier tot zeven op. Activiteiten komen later, eronder. “Afzeggingen onderzoeken” is een activiteit; “een overzicht van afzeggingen per oorzaak” is een resultaat.',
          ],
          why: [
            'Een resultaat heeft een eindpunt dat iedereen kan zien. Bij een activiteit als onderzoeken is niet duidelijk wanneer het genoeg is, en dan denkt de een dat het af is en de ander niet.',
            'Wie bij het eindresultaat begint, kan terugredeneren welk werk nodig is. Begin je bij activiteiten, dan blijf je werk optellen zonder te weten wanneer het genoeg is.',
          ],
          simpler: [
            'Denk aan een verhuizing. “Dozen inpakken” voelt nooit echt af; “de keuken is leeg en schoon” kun je aanwijzen en afvinken. Zo werkt het ook bij een project: het eindpunt moet je kunnen zien.',
            'Denk aan een reis plannen. Je begint niet met alles wat je moet doen, maar met waar je wilt aankomen. Vanaf dat punt zie je welke stappen nodig zijn.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'tree',
          title: 'Een boom van het werk',
          model: { id: 'pm.plan.wbs.tree', after: 1 },
          teach: [
            'Je hangt de resultaten in een boom: het project bovenaan, de resultaten daaronder, en onderaan de werkpakketten, de kleine stukken werk waarmee je ze maakt. Zo’n boom heet een WBS (work breakdown structure, een werkopdeling). Hij is geen planning: er staat nog geen volgorde of datum in.',
            'Eén regel helpt om te checken of de boom compleet is: de 100%-regel van het PMI (het Project Management Institute, de grote beroepsvereniging van projectleiders). Samen dekken de takken al het werk, en niets buiten het project. Moet iets gebeuren en staat het niet in de boom, dan doet niemand het.',
          ],
          why: [
            'Een boom dwingt je om grote dingen in kleinere te splitsen, tot je werk hebt dat iemand kan oppakken. Zo zie je meteen waar nog iets niet is uitgewerkt.',
            'Wat niet in de boom hangt, heeft geen eigenaar en geen uren. Het valt daardoor pas op als het werk al vastloopt. Een controle vooraf, of de takken samen alles dekken, vangt dat op.',
          ],
          simpler: [
            'Denk aan een stamboom, maar dan van werk. Bovenaan staat het hele project, daaronder de grote delen, en helemaal onderaan de stukjes die één persoon kan doen.',
            'Denk aan het draaiboek van een schoolsportdag: wat erin staat, wordt geregeld. Staat de EHBO-post er niet in, dan regelt niemand hem, ook al nam iedereen aan dat hij er zou zijn.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'package',
          title: 'Werkpakketten en klaar-als',
          teach: [
            'Een werkpakket is een stuk werk dat één persoon of een klein team kan doen en afmaken. Hoe groot? De 8–80-regel, een gangbare vuistregel: een pakket kleiner dan ongeveer 8 uur is micromanagement, groter dan ongeveer 80 uur verbergt verrassingen en kun je niet volgen.',
            'Elk pakket krijgt een werkwoord, een eigenaar en een definition of done, de check die zegt dat het af is: “3 maanden afzeggingen indelen per oorzaak, klaar als de planningsmanager akkoord is met de categorieën.”',
          ],
          why: [
            'In een pakket van weken werk kan lang iets misgaan zonder dat iemand het merkt. Een pakket van een uur bijhouden kost meer tijd dan het zelf te doen.',
            'Een eigenaar weet dat het zijn werk is, en een “klaar als” laat hem zelf zien wanneer hij mag stoppen. Zonder die twee wijst iedereen naar een ander of werkt hij door.',
          ],
          simpler: [
            'Denk aan een boodschappenlijst. Een boodschap van een paar minuten hoeft er niet op, en “de hele verhuizing” is te groot om af te vinken. Daartussen zit het stuk dat je in één keer afmaakt.',
            'Denk aan een klus voor de buurman: “schilder de schutting, klaar als de verf er egaal op zit”. Hij weet dat het van hem is en wanneer hij mag stoppen. “Kijk eens naar die schutting” laat dat open.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder worden klussen aan het middenspanningsnet (de leidingen tussen het hoofdnet en de wijk) vaak in de laatste week voor de datum afgezegd, door klanten of planners. Het doel: de afzeggingen in zes maanden van 18% naar onder de 8%. Met twee planners en een teamleider zet je vier resultaten op de muur: (1) een nulmeting van afzeggingen per oorzaak, (2) een gereedheidscheck op vergunning, materiaal en ploeg, afgestemd met planning en het bedrijfsvoeringscentrum (de meldkamer die het net op afstand bedient), (3) een pilot van zes weken in één regio, (4) overdracht aan alle regionale planners.\n\nOnder resultaat (1), de nulmeting van afzeggingen, hangen werkpakketten: “3 maanden afzeggingen uit het planningssysteem halen” (16 uur, de data-analist), “indelen per oorzaak met twee planners” (12 uur), “bespreken met de planningsmanager” (4 uur: onder de 8, maar de 8–80-regel is een vuistregel; je kunt het ook bij het indelen voegen). Onder (3), de pilot, voegt iemand “schakelmonteurs briefen” toe, de monteurs die het net veilig uit- en inschakelen. Die was je vergeten.',
            split: 'Onder resultaat (1)',
          },
          ask: [
            'r1',
            'r6',
          ],
        },
        {
          id: 'team',
          title: 'Samen opdelen',
          teach: [
            'Maak de opdeling samen met de mensen die het werk gaan doen, niet alleen achter je laptop. Zet post-its op de muur, één resultaat per kolom, en reken op 60 minuten. Mensen committeren zich aan wat ze zelf hebben helpen opdelen.',
            'Ze zien bovendien de pakketten die jij vergat: toegang tot data, de ondernemingsraad (de groep werknemers die meebeslist, works council) of het trainen van de nachtploeg. Vaak vergeten: toestemmingen regelen, training, en de overdracht aan de lijnorganisatie die het daarna draait.',
          ],
          why: [
            'Wie zelf meebedenkt, ziet het plan als het zijne. Een plan dat je krijgt opgelegd voelt als dat van een ander, en daar zet je je minder voor in.',
            'Jij kent het project van boven, het team kent het werk van dichtbij. Alleen wie het dagelijks doet, ziet de stappen die op papier niet opvallen, zoals wachten op toegang.',
          ],
          simpler: [
            'Denk aan een receptie die je samen met collega’s organiseert. Wie zelf kiest wat hij regelt, komt ook echt opdagen. Een lijst die iemand je opdraagt, schuif je makkelijker door.',
            'Denk aan een jeugdkamp: de leiding weet wat er op papier moet, maar de kok van vorig jaar weet dat de keuken geen oven heeft. Door samen te kijken vind je zulke dingen voordat je er staat.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'push',
          title: 'Als ze liever meteen beginnen',
          teach: [
            'Weerstand klinkt als: “Al dat plannen hebben we niet nodig, laten we gewoon beginnen.” Antwoord: “Eens, we beginnen deze week. Geef me één uur om te zien waar we ja tegen zeggen, zodat we in maand twee niet verrast worden.”',
            'Experts verschillen over hoeveel detail je op dag één nodig hebt: sommigen delen alles op, anderen alleen de komende zes weken en de rest grof. Snap je het technische werk niet, vraag de expert: “Wat moet er af zijn voordat jij hieraan kunt beginnen?”',
          ],
          why: [
            'Wie wil beginnen, hoort “plannen” als “wachten”. Als je zijn drang erkent en maar één uur vraagt, hoeft hij niet te kiezen tussen jou en doorwerken.',
            'Wat ver weg ligt, weet je nog weinig van, dus daar is een detailplan vooral gokwerk. Wat dichtbij ligt kun je al goed zien. Daarom plannen sommigen dichtbij precies en ver weg grof.',
          ],
          simpler: [
            'Denk aan een kind dat meteen wil beginnen met een bouwdoos. Zeg je “nee, eerst lezen”, dan haakt het af. Zeg je “ja, laten we eerst even kijken welke stukken erin zitten”, dan gaat het mee.',
            'Denk aan rijden in de mist: de eerste meters zie je scherp, verder weg niet. Je kiest dus je eerstvolgende afslag precies en de rest van de route globaal.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Moet er echt een hele opdeling komen? We weten toch wat er moet gebeuren.”',
      recall: [
        {
          q: 'Een voedselfabriek wil minder onverwachte stilstand van de afvullijnen. Je maakt een boom van het werk (WBS) en wilt bovenin resultaten, geen activiteiten. Welke regel is een resultaat?',
          options: [
            'Een overzicht van stilstand per lijn',
            'De afvullijnen een week lang observeren',
            'Storingen met de ploegleiders bespreken',
            'Het onderhoudsteam laten meedenken',
          ],
          answer: 'Een overzicht van stilstand per lijn',
          why: 'Een overzicht kun je aanwijzen en controleren. Observeren, bespreken en meedenken zijn werk om er te komen; ze worden pas een resultaat als je opschrijft wat ze opleveren.',
        },
        {
          q: 'In de werkverdeling van je project staat een pakket “Storingsdata analyseren”: één analist, 200 uur. Een vuistregel zegt dat een pakket 8 tot 80 uur werk is. Wat doe je?',
          options: [
            'Het laten staan: één analist kan het pakket afmaken',
            'Er een tweede analist bij zetten en de uren verdelen',
            'Het opknippen in minstens drie kleinere pakketten',
            'Het samenvoegen met het pakket “Oorzaken bespreken”',
          ],
          answer: 'Het opknippen in minstens drie kleinere pakketten',
          why: 'Bij 200 uur hoor je na vijf weken pas dat het tegenzit. Knip je het op, dan zie je elke week of twee iets afkomen: 200 gedeeld door 80 is 2,5, dus minstens drie stukken. Met een tweede analist blijft het één groot blok.',
        },
        {
          kind: 'best',
          q: 'Je deelt het werk van je project op in pakketten, samen met je team in plaats van alleen. Wat is daarvan de beste reden?',
          options: [
            'De opdeling is sneller klaar, want het team schrijft de pakketten uit',
            'Het team schat de uren zelf, dus de schattingen worden realistischer',
            'De sponsor hoeft de resultaten daarna niet meer goed te keuren',
            'Mensen voelen zich eraan gebonden en zien werk dat jij vergat',
          ],
          answer: 'Mensen voelen zich eraan gebonden en zien werk dat jij vergat',
          close: 'Het team schat de uren zelf, dus de schattingen worden realistischer',
          why: 'Wie zelf meedacht, voelt zich verantwoordelijk. En een monteur weet dat de nachtploeg ook training nodig heeft, iets wat jij misschien vergat. Beter schatten is ook winst. Dat is de beste reden als de opdeling al klaar is en je alleen nog om uren vraagt.',
        },
        {
          kind: 'best',
          q: 'Een engineer in je team zegt: “Al dat plannen is tijdverlies, laten we gewoon beginnen.” Wat is de beste reactie?',
          options: [
            '“De methode vraagt een volledige opdeling voordat we mogen beginnen met het werk.”',
            '“Eens, we beginnen deze week. Eerst één uur om te zien waar we ja tegen zeggen.”',
            '“Prima, begin met wat je het zekerst weet; de opdeling maken we later.”',
            '“Zonder opdeling kan ik de uren niet goedkeuren die je gaat maken.”',
          ],
          answer: '“Eens, we beginnen deze week. Eerst één uur om te zien waar we ja tegen zeggen.”',
          close: '“Prima, begin met wat je het zekerst weet; de opdeling maken we later.”',
          why: 'Hij wil aan de slag, en dat mag. Het ene uur voorkomt dat jullie volgende maand iets groots tegenkomen. Meteen beginnen met wat hij zeker weet is beter bij klein werk dat je zo weer terugdraait. Bij een heel project wil je eerst het geheel zien.',
        },
        {
          kind: 'all',
          q: 'Je project moet zorgen dat klussen minder vaak worden afgezegd. Je maakt een lijst van resultaten: dingen die er straks zijn en die je kunt controleren. Welke regels horen daarop? Kies alle juiste antwoorden.',
          options: [
            'Afzeggingen bespreken met de planners',
            'Een overzicht van het aantal afzeggingen nu, per oorzaak',
            'Gegevens uit het planningssysteem halen',
            'Een afgeronde pilot van zes weken in één regio',
            'Een checklist voor elke klus, waar de planners mee akkoord zijn',
          ],
          answers: [
            'Een overzicht van het aantal afzeggingen nu, per oorzaak',
            'Een afgeronde pilot van zes weken in één regio',
            'Een checklist voor elke klus, waar de planners mee akkoord zijn',
          ],
          why: 'Een overzicht, een afgeronde pilot en een checklist kun je laten zien. Bespreken en gegevens ophalen is werk dat je daarvoor doet. Zet je dat op de lijst, dan kun je druk zijn geweest zonder dat er iets ligt.',
        },
        {
          q: 'Je hebt al het werk van je project in een boom gezet. Een teamlid zegt: “De toestemming van de ondernemingsraad moet ook geregeld worden, maar die staat nergens.” De 100%-regel zegt dat de boom al het werk dekt. Wat doe je?',
          hint: 'Vraag je af waar de 100 in de regel op slaat: 100% waarvan?',
          options: [
            'Die toestemming in de planning zetten in plaats van in de boom, want de boom toont resultaten',
            'Die toestemming als werk onder een resultaat in de boom zetten, anders doet niemand het',
            'De boom zo laten: 100% betekent dat de pakketten ongeveer even groot zijn',
            'Die toestemming buiten de boom houden, want de ondernemingsraad hoort niet bij het project',
          ],
          answer: 'Die toestemming als werk onder een resultaat in de boom zetten, anders doet niemand het',
          why: 'De takken moeten samen al het werk dekken. Wat gebeuren moet en niet in de boom staat, heeft geen eigenaar en geen uren. De planning komt pas na de boom. Werk buiten de boom verdwijnt niet. Het wacht netjes tot de laatste week.',
        },
        {
          q: 'Je wilt al het werk van een project in een boom zetten, zodat niets wordt vergeten. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Schrijf op wat er aan het eind is: de resultaten',
            'Hang de resultaten in een boom onder het project',
            'Deel elk resultaat op in werkpakketten',
            'Geef elk pakket een eigenaar en een “klaar als”',
          ],
          why: 'In de boom zie je of er een resultaat ontbreekt; daarna heeft opdelen pas zin. Een heel resultaat is te groot voor één eigenaar en één controle. Een werkpakket is klein genoeg, dus daar zet je de naam bij.',
        },
      ],
      situation: {
        scene: 'Je zit bij een levensmiddelenfabrikant. De plantmanager geeft je een project: “Breng de ongeplande stilstand (uren dat de lijn onverwacht stilstaat, unplanned downtime) op de afvullijnen met 30% omlaag.” Je team is een onderhoudsengineer, een ploegleider en een planner. Ze willen meteen dingen gaan repareren, te beginnen met de doppenzetter (de machine die de doppen erop draait).',
        ask: 'Hoe kom je tot een opdeling zonder hun energie te doden?',
        model: '“Mooi dat jullie willen beginnen. Laten we morgen één uur besteden aan wat dit project moet opleveren, zodat we allemaal op hetzelfde mikken.” Dan met post-its: wat is er aan het eind, zoals een nulmeting van stilstand per lijn, de grootste oorzaken, oplossingen die draaien, een manier om het vast te houden. Onder elk resultaat pakketten met een eigenaar en een “klaar als”.',
        rubric: [
          'Houdt de energie vast door het plannen kort te houden',
          'Begint bij resultaten, niet bij activiteiten',
          'Geeft elk pakket een eigenaar en een “klaar als”',
        ],
        pushback: {
          lines: [
            '“We weten wat er stuk is. Waarom een week bezig met hokjes en lijstjes als we vandaag de doppenzetter kunnen fixen?”',
            '“Vorig project hadden we een prachtig plan en er gebeurde niks. De jongens haken af als ze geen actie zien.”',
          ],
          model: '“Snap ik, en de doppenzetter pakken we deze week aan. Geef me daarnaast donderdag één uur om op te schrijven wat er verder stilstand vreet, zodat we niet eerst de verkeerde dingen oplossen. Jouw doppenzetter staat dan als eerste op die lijst, al in uitvoering.”',
          rubric: [
            'Erkent hun energie en de slechte ervaring',
            'Houdt vast aan een korte uitsplitsing voor de grote aanpak',
            'Stelt voor allebei te doen: nu een snelle fix en een korte planningssessie',
          ],
        },
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit hoe je een project opdeelt, van resultaten naar werkpakketten.',
      terms: [
        {
          term: 'Deliverable',
          def: 'Iets wat er aan het eind van het project is en wat je kunt controleren; in het Nederlands vaak “resultaat”.',
        },
        {
          term: 'WBS',
          def: 'Work breakdown structure: een boom van project naar deliverables naar werkpakketten, die al het werk dekt.',
        },
        {
          term: 'Werkpakket',
          def: 'Een stuk werk dat één persoon of klein team kan doen en afmaken, met een eigenaar en een “klaar als”.',
        },
        {
          term: '8–80-regel',
          def: 'Vuistregel: werkpakketten tussen ongeveer 8 en 80 uur werk.',
        },
        {
          term: 'Definition of done',
          def: 'De afgesproken check die zegt dat een pakket of deliverable af is.',
        },
      ],
    },
    {
      id: 'pm.plan.scope',
      gist: 'Leg op één A4 vast wat er wel en niet bij hoort, met een controleerbaar acceptatiecriterium en uitgeschreven uitsluitingen en aannames.',
      title: 'Scope vastleggen: wat wel en wat niet',
      pre: [
        {
          q: 'Op één A4 zet je de grenzen van je project. Het project moet de doorlooptijd van de CNC-afdeling verkorten. Welke regel op dat blad is goed geformuleerd?',
          options: [
            '“Doel: de doorlooptijd van de afdeling flink verbeteren”',
            '“Buiten scope: de lakstraat, het magazijn en nieuwe machines”',
            '“Aanname: de ploegleiders hebben tijd voor het project”',
            '“Acceptatie: de operations manager is tevreden met het resultaat”',
          ],
          answer: '“Buiten scope: de lakstraat, het magazijn en nieuwe machines”',
          why: 'Een uitsluiting met namen is eenduidig. De andere regels zijn te vaag om te controleren: “flink”, “tijd” en “tevreden” zeggen niet wanneer iets klopt.',
        },
      ],
      parts: [
        {
          id: 'a4',
          title: 'Eén A4 met de scope',
          model: { id: 'pm.plan.scope.a4', after: 1 },
          teach: [
            'Een directeur hoort dat je de doorlooptijd gaat verkorten en denkt aan de hele fabriek. Jij bedoelde alleen de CNC-afdeling, waar computergestuurde machines metaal bewerken. Zolang dat niet op papier staat, praten jullie over twee verschillende projecten.',
            'De scope is wat het project oplevert en wat het daarvoor doet. Alles wat daar niet in staat, hoort er niet bij. Een scopeomschrijving (scope statement) zet dat op één A4: het doel, de deliverables, wat buiten scope valt, de aannames en hoe je weet dat het af is. De werkopdeling met de werkpakketten, kleine stukken werk, volgt daarna.',
          ],
          why: [
            'Hetzelfde woord roept bij ieder een ander beeld op. Pas als je het zwart op wit zet, merkt iemand dat zijn beeld groter of kleiner is dan dat van een ander.',
            'Eén pagina dwingt tot kiezen: wat niet past, blijft weg. Wat erop staat kan iemand in een minuut lezen en tekenen, zonder in een lang document te zoeken.',
          ],
          simpler: [
            'Denk aan twee mensen die zeggen dat ze “even de tuin doen”. De een bedoelt maaien, de ander de hele tuin opnieuw inrichten. Pas als je opschrijft wat je bedoelt, zie je dat verschil.',
            'Denk aan een bestelformulier met vaste vakjes: wat je koopt, wat je niet koopt, wat je aanneemt en hoe je weet dat het goed is. Eén blad, snel te lezen en te tekenen.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'out',
          title: 'Wat buiten scope valt',
          teach: [
            'Buiten scope is de krachtigste regel op die A4. Schrijf op wat je niet doet: “de lakstraat valt buiten scope”, “we kopen geen nieuwe machines”, “het ERP-systeem (het centrale bedrijfssysteem voor orders en voorraad) passen we niet aan”.',
            'Wat niet is uitgesloten, gaat iemand vroeg of laat verwachten. Komen er later toch verzoeken bij, dan groeit het project ongemerkt: dat heet scope creep. Een uitsluiting op papier geeft je dan iets om naar te wijzen.',
          ],
          why: [
            'Mensen vullen wat niemand zegt zelf in, en meestal ruim. Een uitsluiting haalt het meest voor de hand liggende “misschien ook” weg voordat iemand het vraagt.',
            'Elk klein verzoek lijkt redelijk. Zonder grens stapelen ze zich op, tot het project veel groter is dan afgesproken, terwijl niemand ooit één groot besluit nam.',
          ],
          simpler: [
            'Denk aan een buurman die vraagt: “let je even op het huis?” Zonder afspraak denkt hij dat hij ook de planten moet water geven, de post moet doorsturen en de hond moet uitlaten. Een regel “alleen de post” voorkomt dat.',
            'Denk aan een gastenlijst voor een feest waar elke gast “nog een vriend” meebrengt. Elk extra gezicht lijkt niks, maar uiteindelijk is de zaal te vol. Een afgesproken maximum is de rem.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'accept',
          title: 'Wanneer is het af?',
          teach: [
            'Een acceptatiecriterium (acceptance criterion) is een controleerbare eis waaraan een deliverable moet voldoen om geaccepteerd te worden. Niet “betere planning”, maar “de weekplanning staat elke vrijdag om 12.00 uur vast en wordt drie weken achter elkaar door de ploegleiders gebruikt”.',
            'Spreek ook af wie accepteert. Zonder criteria en een naam wordt “af” een gevoel, en dat gevoel verschuift als het project bijna klaar is.',
          ],
          why: [
            '“Beter” is een mening, en meningen verschillen. Een tijdstip en een aantal weken kan iedereen nalopen, dus daar valt niet over te twisten.',
            'Een gevoel van “af” verandert met wie er kijkt en hoe moe iedereen is. Eén naam en een lijstje maken er één besluit van, door één persoon.',
          ],
          simpler: [
            'Denk aan een bakker die zegt: “het brood is klaar als de bodem hol klinkt”. Dat kun je horen en nalopen. “Het ziet er goed uit” is een mening.',
            'Denk aan een voetbalwedstrijd met een scheidsrechter die zegt dat het afgelopen is. Zonder hem noemt elke ploeg een eigen eindtijd, en dan kun je blijven praten.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'assume',
          title: 'Aannames en randvoorwaarden',
          teach: [
            'Een aanname is iets wat je voor waar aanneemt zonder dat het bewezen is: “de data uit het MES (het systeem dat registreert wat de machines maken) klopt vanaf januari”, “de ploegleiders hebben 4 uur per week”. Een randvoorwaarde (constraint) is een grens die vaststaat: budget, einddatum, de zomerstop.',
            'Schrijf aannames op en zet de belangrijkste op de risicolijst, de lijst van dingen die mis kunnen gaan. Een aanname die niet klopt, is een risico dat al is uitgekomen.',
          ],
          why: [
            'Aannames voelen vanzelfsprekend, dus niemand zegt ze hardop. Een randvoorwaarde ligt al vast door iemand buiten het team; een aanname moet jij zelf nog toetsen.',
            'Je plan staat op je aannames. Klopt er één niet, dan wankelt het plan eronder, en dat merk je pas als het te laat is, tenzij je het vooraf opschrijft en volgt.',
          ],
          simpler: [
            'Denk aan een picknick. “Het wordt mooi weer” is een aanname: je hoopt het. “Het begint om twaalf uur” staat vast. Dat verschil bepaalt wat je nog kunt checken en wat niet.',
            'Denk aan een voetbalclub die ervan uitgaat dat het veld zaterdag vrij is. Schrijft de secretaris dat op, dan belt hij donderdag de gemeente. Doet hij dat niet, dan merkt hij het pas als het veld bezet blijkt.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'sign',
          title: 'De A4 compleet en getekend',
          teach: [
            'Experts verschillen over hoe vast scope moet zijn. Klassieke methodes leggen haar vast en sturen op afwijkingen; anderen houden tijd en budget vast en laten de inhoud meebewegen. In verbeterprojecten werkt vaak een middenweg: het doel en wat buiten scope valt staan vast, de oplossingen niet.',
            'Laat de sponsor, de manager die het project betaalt en erover beslist, de A4 tekenen. Scherpe vraag in dat gesprek: “Wat zou je teleurstellen, ook als we alles op deze lijst halen?”',
          ],
          why: [
            'Een vast doel geeft richting. Vaste oplossingen sluiten kansen uit die je pas tijdens het werk ziet. Een middenweg houdt het doel stevig en laat de weg ernaartoe vrij.',
            'Met een handtekening neemt de sponsor het besluit dat hij het eens is. De vraag naar teleurstelling haalt verwachtingen boven die op geen enkele lijst staan.',
          ],
          simpler: [
            'Denk aan een roadtrip. De bestemming staat vast, de route niet: een afgesloten brug of een mooie omweg verandert het pad, niet het doel.',
            'Denk aan een contract dat je tekent: achteraf kun je niet zeggen dat je het niet wist. En vraag je vooraf wat iemand zou tegenvallen, dan hoor je wat er niet in staat.',
          ],
          example: {
            kind: 'worked',
            text: 'Een metaalbewerker met 120 mensen wil kortere levertijden. Samen met de operations manager schrijf je de A4.\n\nDoel: de doorlooptijd van orderrelease tot gereed product in de CNC-afdeling van gemiddeld 15 naar 8 werkdagen, binnen vier maanden. Deliverables: nulmeting, waardestroomkaart (value stream map, een tekening van de stroom van materiaal en informatie), nieuwe planningsregels, getrainde planners. Buiten scope: lakstraat, magazijn, nieuwe machines. Aannames: MES-data bruikbaar vanaf januari; de planner heeft één dag per week. Acceptatie: gemiddeld hooguit 8 werkdagen, vier weken achter elkaar, gemeten in het MES, geaccepteerd door de operations manager.\n\nIn week 5 vraagt de directeur: “En de lakstraat?” Je wijst naar de regel en noteert hem als vervolg.',
          },
          ask: [
            'r2',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat zat er toch gewoon bij? Dat had ik wel verwacht.”',
      recall: [
        {
          q: 'Welk acceptatiecriterium voor de deliverable “een nieuwe weekplanning” kun je na afloop echt controleren?',
          options: [
            '“De planners en ploegleiders vinden de nieuwe weekplanning duidelijk en werkbaar”',
            '“De weekplanning is volgens de Lean-principes opgezet en in het MT besproken”',
            '“De weekplanning gaat na de kick-off zo snel mogelijk in gebruik”',
            '“De weekplanning staat vrijdag 12.00 uur vast, drie weken achter elkaar gebruikt”',
          ],
          answer: '“De weekplanning staat vrijdag 12.00 uur vast, drie weken achter elkaar gebruikt”',
          why: 'Vrijdag om 12.00 uur kijk je of de planning vaststaat: ja of nee. Doe je dat drie weken, dan is het klaar. Of iets “duidelijk” is, vindt iedereen anders, en over “zo snel mogelijk” kun je blijven praten.',
        },
        {
          kind: 'best',
          q: 'Op één A4 staat waar je aan werkt: de doorlooptijd van de CNC-afdeling verkorten. In week 5 vraagt de directeur wanneer je aan de lakstraat begint. Dat was nooit de bedoeling. Welke regel op het A4 had deze vraag het beste voorkomen?',
          options: [
            'Een scherper doel, met een getal en een datum',
            'Een uitsluiting: wat het project niet doet',
            'Een acceptatiecriterium met een datum',
            'Een aanname over de beschikbare tijd',
          ],
          answer: 'Een uitsluiting: wat het project niet doet',
          close: 'Een scherper doel, met een getal en een datum',
          why: 'Had er gestaan dat de lakstraat niet meedoet, dan had de directeur dat bij de start gelezen. Een scherper doel is het beste als mensen niet weten wat je precies wilt bereiken. Maar dan moet hij nog zelf bedenken wat er allemaal buiten valt.',
        },
        {
          q: 'Je sponsor tekende voor een doel (hooguit 5% van de orders te laat) en voor wat niet bij het project hoort. Hoe je daar komt, bleef open. Halverwege weet het team veel meer. Welke wijziging mag het zelf doorvoeren?',
          options: [
            'In plaats van de geplande software de ploegoverdracht anders inrichten: dat werkt beter',
            'Het doel aanscherpen van 5% naar 3% te laat, want de eerste cijfers vallen erg mee',
            'Het magazijn bij het project nemen, want daar blijkt het meeste oponthoud te beginnen',
            'Gemiddeld aantal dagen te laat gaan meten, want daaraan zie je de vooruitgang beter',
          ],
          answer: 'In plaats van de geplande software de ploegoverdracht anders inrichten: dat werkt beter',
          why: 'De sponsor tekende voor het doel en de grenzen, niet voor de software. Daarbinnen mag het team een betere weg kiezen. Een strenger doel, een andere maat of het magazijn erbij veranderen de afspraak zelf, dus daar beslist de sponsor over.',
        },
        {
          q: 'De planner zegt: “De gegevens uit het productiesysteem kloppen vanaf januari, daar reken ik op.” Jij maakt één A4 met wat er bij je project hoort. Hoe zet je dit erop?',
          options: [
            'Als resultaat van je project, met een eigenaar',
            'Als randvoorwaarde, want jij gaat er niet over',
            'Als feit, want de planner kent dat systeem goed',
            'Als aanname, en ook op de lijst met de risico’s',
          ],
          answer: 'Als aanname, en ook op de lijst met de risico’s',
          why: 'De planner rekent erop, maar niemand heeft het nagekeken. Schrijf je dat zo op, dan weet je sponsor dat het nog kan tegenvallen. Een randvoorwaarde staat al vast, zoals het budget of de zomerstop. Ook iemand die het systeem goed kent, kan zich vergissen.',
        },
        {
          q: 'Je zet op een rij waar je project mee te maken heeft. Randvoorwaarden zijn grenzen die al vaststaan. Aannames zijn dingen waar je op rekent, maar die nog mis kunnen gaan. Welke zijn randvoorwaarden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het budget dat de directie heeft vrijgegeven',
            'De data klopt vanaf januari',
            'De zomerstop van de fabriek',
            'De ploegleiders kunnen straks 4 uur per week vrijmaken',
            'De leverancier levert op tijd',
          ],
          answers: [
            'Het budget dat de directie heeft vrijgegeven',
            'De zomerstop van de fabriek',
          ],
          why: 'Het budget is vrijgegeven en de zomerstop staat in de kalender: daar moet je omheen plannen. De data, de ploegleiders en de leverancier kunnen nog tegenvallen. Die schrijf je op als aanname, zodat iemand ze controleert.',
        },
        {
          q: 'Op één A4 zet je de grenzen van je project: wat je niet doet, wat vaststaat, wat je aanneemt en wanneer het goed is. Waar hoort elke regel?',
          kind: 'match',
          pairs: [
            [
              'De lakstraat pakken we niet aan',
              'Buiten scope',
            ],
            [
              'We rekenen erop dat de planner één dag per week vrijmaakt',
              'Aanname',
            ],
            [
              'Orders zijn in gemiddeld hooguit 8 werkdagen klaar, vier weken achter elkaar',
              'Acceptatiecriterium',
            ],
            [
              'De zomerstop van de fabriek begint in week 29',
              'Randvoorwaarde',
            ],
          ],
          why: 'Over de lakstraat kan later niemand verbaasd zijn. Dat de planner tijd heeft, moet nog blijken. Aan de 8 werkdagen zie je straks of het project geslaagd is. En aan de zomerstop kun je niets veranderen, dus daar plan je omheen.',
        },
        {
          q: 'Je zegt tegen een directeur: “We gaan de doorlooptijd verkorten.” Hij is enthousiast en denkt aan de hele fabriek. Jij bedoelt één afdeling, maar dat merken jullie allebei niet. Hoe ontdek je dat het best voor de start?',
          options: [
            'Hem vragen of hij het met het doel eens is',
            'Hem iedere week een bericht over de voortgang sturen',
            'Hem één A4 laten lezen met wat wel en niet meedoet',
            'Hem een volledig projectplan laten goedkeuren',
          ],
          answer: 'Hem één A4 laten lezen met wat wel en niet meedoet',
          why: 'Zodra hij leest welke afdelingen niet meedoen, zegt hij het meteen. Vraag je alleen of hij het met het doel eens is, dan zegt hij ja, en jullie bedoelen nog steeds iets anders. Een dik plan leest hij waarschijnlijk niet, en een weekbericht komt na de start.',
        },
      ],
      situation: {
        scene: 'Je zit bij een metaalbewerker met 120 mensen. De operations manager noemt je opdracht “Lean in de CNC-afdeling”. In het eerste overleg noemt de directeur ook de lakstraat, het magazijn en “de cultuur”.',
        ask: 'Hoe maak je de scope helder zonder de directeur af te wijzen?',
        model: '“Mooi dat u zo breed kijkt. Om in vier maanden echt iets te laten zien, stel ik voor: de doorlooptijd in de CNC-afdeling van 15 naar 8 werkdagen. De lakstraat en het magazijn zet ik bewust buiten scope, met de notitie dat ze een vervolg kunnen zijn. Ik zet het op één A4 met de deliverables en hoe we weten dat het af is, en die loop ik vrijdag graag met u door.”',
        rubric: [
          'Waardeert de brede blik en maakt toch een keuze',
          'Zet uitsluitingen expliciet en noemt een vervolg',
          'Legt het vast op een A4 met een moment om te tekenen',
        ],
        pushback: {
          lines: [
            '“Buiten scope klinkt alsof je de lakstraat niet belangrijk vindt. Daar zit juist de ellende.”',
            '“Een A4 tekenen? We zijn geen gemeente. Laten we gewoon beginnen.”',
          ],
          model: '“De lakstraat is belangrijk, juist daarom wil ik hem niet half doen. Als we de CNC-doorlooptijd halen, weten we hoe het werkt en pakken we de lakstraat daarna sneller aan. De A4 is tien minuten lezen, en hij voorkomt dat we over drie maanden discussie hebben over wat er beloofd was.”',
          rubric: [
            'Erkent het belang van wat buiten scope valt',
            'Legt uit waarom een smalle scope sneller resultaat geeft',
            'Houdt de A4 klein en praktisch in plaats van formeel',
          ],
        },
      },
      sayIt: 'Leg een ploegleider in 60 seconden uit wat er op een scope-A4 staat en waarom “buiten scope” de belangrijkste regel is.',
      terms: [
        {
          term: 'Scope',
          def: 'Wat het project oplevert en wat het daarvoor doet; alles daarbuiten hoort er niet bij.',
        },
        {
          term: 'Scopeomschrijving',
          def: 'Eén A4 met doel, deliverables, wat buiten scope valt, aannames en acceptatiecriteria.',
        },
        {
          term: 'Buiten scope',
          def: 'Wat het project bewust niet doet, expliciet opgeschreven.',
        },
        {
          term: 'Acceptatiecriterium',
          def: 'Een controleerbare eis waaraan een deliverable moet voldoen om geaccepteerd te worden.',
        },
        {
          term: 'Aanname',
          def: 'Iets wat je voor waar aanneemt zonder dat het bewezen is; een risico als het niet klopt.',
        },
      ],
    },
    {
      id: 'pm.plan.products',
      gist: 'Plan vanuit producten: eerst het eindproduct, dan de boom van producten, per product wat goed is, en tot slot de volgorde.',
      title: 'Productgericht plannen (PRINCE2)',
      pre: [
        {
          q: 'Je leidt een project bij een netbeheerder. Je team begint met een weekplanning van taken, maar de stuurgroep vraagt wat het project oplevert. Je kiest ervoor eerst vanuit de producten te plannen. Waar begin je?',
          options: [
            'Bij de taken van het team, gegroepeerd per week',
            'Bij het budget dat de stuurgroep voor het project vrijgeeft',
            'Bij het eindproduct en de acceptatie door de klant',
            'Bij de beschikbaarheid van het team in de komende weken',
          ],
          answer: 'Bij het eindproduct en de acceptatie door de klant',
          why: 'Weet je wanneer de klant het eindproduct goedkeurt, dan weet je ook welk werk ervoor nodig is. Begin je bij taken, budget of mensen, dan plan je werk zonder te weten of de klant er iets aan heeft.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'Eerst producten, dan taken',
          teach: [
            'Stel, een stuurgroep (het overleg dat over het project beslist) vraagt bij een netbeheerder: “Wat levert dit project op?” Jouw team heeft alleen een weekplanning vol taken. PRINCE2, een Britse projectmethode die veel overheden en grote organisaties gebruiken, heeft hier een techniek voor: productgericht plannen (product-based planning).',
            'Je plant eerst vanuit producten, de dingen die het project maakt, zoals een goedgekeurde meetmethode of een getrainde groep. Pas daarna plan je de activiteiten. Het lijkt op een werkopdeling (WBS), een boom van resultaten, maar met vier vaste stappen en strengere eisen aan elk product.',
          ],
          why: [
            'Een weekplanning toont wat mensen doen, niet wat er komt. De stuurgroep beslist over het resultaat, dus ze kan alleen iets met een plan dat bij het resultaat begint.',
            'Een product heeft een eindpunt dat iemand kan beoordelen. Van product naar activiteit redeneren voorkomt dat je werk plant dat niets oplevert.',
          ],
          simpler: [
            'Denk aan een garage: de klant vraagt wat hij na de afspraak heeft. De monteur noemt niet zijn uren, maar het resultaat: een auto met nieuwe remmen. De klant wil weten wat hij krijgt, niet wie wanneer schroeft.',
            'Denk aan een huis bouwen: je tekent eerst het huis, dan pas de werkvolgorde. Met alleen werkvolgorde weet niemand wat er aan het eind staat.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'steps',
          title: 'Eindproduct en productboom',
          teach: [
            'Stap 1: de projectproductbeschrijving, wat het eindproduct is en wanneer de klant het accepteert. Stap 2: de productdecompositiestructuur (product breakdown structure, PBS), een boom van alle producten, ook tussenproducten zoals “goedgekeurde meetmethode”.',
            'Vergeet de managementproducten niet: een stuurgroepbesluit of een projectplan moet er ook komen, en kost ook tijd. Ze zijn niet voor de klant, maar zonder dat besluit gaat het project niet verder.',
          ],
          why: [
            'Een eindproduct met acceptatie legt vast wanneer je klaar bent. De boom splitst dat grote geheel in stukken die je afzonderlijk kunt maken en controleren.',
            'Managementproducten staan niet in het werk van de klant, dus ze vallen weg als je alleen aan het eindproduct denkt. Toch moet iemand ze maken, en dat kost uren.',
          ],
          simpler: [
            'Denk aan een Ikea-kast. Stap 1 is de foto op de doos en hoe je merkt dat hij goed staat: recht en niets wiebelt. Stap 2 is de lijst met onderdelen, ook de tussenstukken zoals het gemonteerde frame.',
            'Denk aan een bruiloft: de bruid en bruidegom zien alleen het feest, maar iemand moet de gastenlijst en het draaiboek maken. Dat zichtbare en onzichtbare werk telt allebei.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'describe',
          title: 'Beschrijving en volgorde',
          teach: [
            'Stap 3: een productbeschrijving (product description) per belangrijk product: doel, samenstelling, kwaliteitscriteria, wie het maakt en wie het goedkeurt. Een groot deel gaat over kwaliteit: hoe weet je dat het goed is?',
            'Stap 4: een productstroomschema (product flow diagram), pijlen die laten zien in welke volgorde producten ontstaan. Een product kan pas beginnen als alle producten waar het van afhangt klaar zijn. Daaruit volgen de afhankelijkheden voor de planning, en vaak ontdek je hier producten die in de boom ontbraken.',
          ],
          why: [
            'Zonder kwaliteitscriterium weet niemand wanneer een product goed genoeg is, en dat leidt tot discussie of herwerk achteraf. Het criterium maakt de beoordeling vooraf bekend.',
            'Een pijl zegt: dit product heeft dat andere product nodig. Teken je alle pijlen, dan zie je vanzelf welk product op welk moment kan beginnen, en welk product nog nergens in de boom staat.',
          ],
          simpler: [
            'Denk aan een bestelling bij een timmerman. Als je zegt hoe de kast eruit moet zien en waaraan je merkt dat hij goed is, kan hij het goed doen en jij hem nakijken.',
            'Denk aan een stroomschema voor het koken van een maaltijd: de saus moet klaar zijn voordat de pasta op het bord ligt. De pijl van saus naar pasta laat zien wat eerst moet.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'external',
          title: 'Producten van buiten',
          model: { id: 'pm.plan.products.external', after: 1 },
          teach: [
            'Een extern product is iets wat het project nodig heeft maar niet zelf maakt: de tekening van de machinebouwer, IT-toegang, het advies van de ondernemingsraad (de groep werknemers die meebeslist, works council). In het schema krijgt het een andere vorm, meestal een ovaal.',
            'Juist die producten van buiten bepalen vaak de planning, en niemand in het team heeft ze in de hand. Zet bij elk een eigenaar en de datum waarop je het uiterlijk nodig hebt.',
          ],
          why: [
            'Wat je niet zelf maakt, staat niet in jouw werkpakketten, dus het ontbreekt makkelijk in de boom. Door het apart te tekenen, zie je dat je op iemand anders wacht.',
            'Wie buiten het team zit, heeft eigen prioriteiten en ziet jouw deadline niet. Alleen met een naam en een datum weet hij dat jij op hem rekent.',
          ],
          simpler: [
            'Denk aan een webwinkel: je pakt zelf alles in, maar het pakket komt pas bij de klant als de bezorger langskomt. Die staat niet op jouw takenlijst, en toch hangt je hele levering aan hem.',
            'Denk aan een schilder die pas kan beginnen als de stukadoor klaar is. De stukadoor heeft ook andere klussen en weet niet dat de schilder wacht. Pas met een naam en een datum weet hij dat jij op hem rekent.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder maak je de productdecompositiestructuur voor het project “gestandaardiseerde werkvoorbereiding van MS-klussen” (klussen aan het middenspanningsnet, de leidingen tussen het hoofdnet en de wijk). Op de muur staan: nulmeting doorlooptijd werkvoorbereiding, nieuwe standaardwerkwijze, getrainde werkvoorbereiders, pilotevaluatie. De standaardwerkwijze kan pas getest worden met een geldig sjabloon voor schakelplannen van het bedrijfsvoeringscentrum (de meldkamer die het net op afstand bedient), en dat sjabloon maakt het project niet zelf.',
            ask: 'Wat ontbreekt er in de boom, en wat zet je als extern product in het productstroomschema?',
            reveal: 'Het sjabloon is een extern product: een ovaal in het schema, met een eigenaar bij het bedrijfsvoeringscentrum en een uiterste datum vóór de pilot. In de boom ontbreken managementproducten, zoals het uitrolbesluit van de stuurgroep en het projectplan.\n\nEn “getrainde werkvoorbereiders” krijgt een productbeschrijving met een kwaliteitscriterium, bijvoorbeeld: alle acht werkvoorbereiders hebben twee klussen volgens de nieuwe werkwijze voorbereid, gecontroleerd door de teamleider.',
          },
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'tailor',
          title: 'Hoe zwaar maak je het?',
          teach: [
            'Experts verschillen over de zwaarte. Volledige beschrijvingen voor elk product voelen in een klein verbeterproject als papierwerk; PRINCE2 vraagt zelf om de methode op maat te maken (tailoring). Een gangbare middenweg: beschrijvingen alleen voor producten die iemand anders moet goedkeuren.',
            'Scherpe vraag bij elk product: “Wie zegt dat dit goed is, en waaraan ziet hij dat?” Heeft een product geen antwoord, dan weet je dat de beschrijving nodig is.',
          ],
          why: [
            'Papierwerk kost tijd die je niet aan het werk besteedt. Het loont alleen waar een tweede persoon moet oordelen: daar voorkomt een beschrijving ruzie over wat goed is.',
            'Als niemand kan zeggen wie het goedkeurt en waarop, dan weet ook niemand wanneer het product af is. Dat gat vul je met de beschrijving.',
          ],
          simpler: [
            'Denk aan een schets op een bierviltje voor jezelf en een bouwtekening voor de gemeente. De bouwtekening werk je pas helemaal uit omdat iemand anders hem moet goedkeuren.',
            'Denk aan een examen zonder beoordelingsmodel: de ene docent geeft een voldoende, de ander een onvoldoende voor hetzelfde antwoord. Eén vraag, “waaraan zie je het?”, ruimt dat op.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Een productbeschrijving voor een training? Die training geven we gewoon, toch?”',
      recall: [
        {
          q: 'Volgens PRINCE2 plan je een project vanuit wat er opgeleverd moet worden, niet vanuit de taken. Zet de vier stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Beschrijf het eindproduct en wanneer de klant het accepteert',
            'Teken de boom van alle producten',
            'Schrijf bij de belangrijkste producten uit die boom een productbeschrijving',
            'Teken in welke volgorde de producten op elkaar volgen',
          ],
          why: 'Eerst weet je wat het eindproduct is, dan welke producten erbij horen, dan wat elk product moet kunnen. Pas als je alle producten kent, kun je ze in een volgorde zetten.',
        },
        {
          q: 'Voor de proef van je project is een nieuw invulformulier nodig. Een andere afdeling maakt dat, niet jouw team. Je houdt een lijst bij van alles wat het project nodig heeft, met een planning. Hoe zet je het formulier daarin?',
          options: [
            'Niet apart, want het staat al in de beschrijving van de proef',
            'Als werk van je team, met uren en een eigenaar uit het team',
            'Als document van de stuurgroep, met een besluitdatum',
            'Als iets van buiten, met een naam daar en een uiterste datum',
          ],
          answer: 'Als iets van buiten, met een naam daar en een uiterste datum',
          why: 'Jij hebt het maken niet in de hand, maar je proef wacht er wel op. Met een naam weet je wie je moet bellen, en met een datum weet die afdeling wanneer het echt nodig is. Zet je het bij je eigen team, dan bewaakt niemand het.',
        },
        {
          kind: 'best',
          q: 'Een van de resultaten van je project is “getrainde werkvoorbereiders”. Je beschrijft vooraf op één blad wat dat product is. Waar steek je het beste extra tijd in?',
          options: [
            'Het doel van het product: waarom we hen trainen',
            'De samenstelling: uit welke onderdelen de training bestaat',
            'Wie de training geeft en wat dat kost',
            'Waaraan de teamleider kan zien dat het goed genoeg is',
          ],
          answer: 'Waaraan de teamleider kan zien dat het goed genoeg is',
          close: 'Het doel van het product: waarom we hen trainen',
          why: 'Zonder controle weet niemand wanneer de training af is. Schrijf op wie dat beoordeelt en waaraan hij kijkt. Het doel beschrijven is de beste tweede: kies dat als niemand meer weet waarom de training nodig is.',
        },
        {
          q: 'De pilot van een nieuwe inpakmethode kan niet starten zonder een testrapport van een extern lab. Je team heeft dat rapport eerst nodig om de inpakmachine in te stellen. Het lab vraagt wanneer je het nodig hebt. Wat antwoord je?',
          options: [
            'De dag waarop de pilot moet beginnen, want dan moet de machine zijn ingesteld',
            'De dag waarop jullie klaar denken te zijn, want die datum halen jullie zeker',
            'De dag waarop het team de machine gaat instellen, want dat werk kan niet zonder',
            'De eerste dag die jullie lukt, want een vroeg rapport geeft ons de meeste ruimte',
          ],
          answer: 'De dag waarop het team de machine gaat instellen, want dat werk kan niet zonder',
          why: 'Op die dag staat je team bij de machine en kan het niet verder zonder het rapport. Komt het pas bij de start van de pilot, dan is de machine nog niet ingesteld. Zeg je “zo vroeg mogelijk”, dan weet het lab niet wat echt nodig is.',
        },
        {
          q: 'Je team schrijft op wat het project oplevert. Een product is iets dat er straks is en dat iemand kan beoordelen. Welke regel is een product?',
          options: [
            'De werkvoorbereiders trainen',
            'Wekelijks overleggen met de stuurgroep',
            'Een goedgekeurde meetmethode',
            'De pilot draaien met de werkvoorbereiders',
          ],
          answer: 'Een goedgekeurde meetmethode',
          why: 'Een product is iets wat er straks is en wat iemand kan beoordelen. Trainen, overleggen en de pilot draaien zijn activiteiten, werk om tot een product te komen.',
        },
        {
          q: 'Je tekent een boom van alle producten die je project moet maken, ook de documenten en besluiten om het project te sturen. Welke regels horen erin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een goedgekeurde meetmethode',
            'De pilot draaien met de werkvoorbereiders',
            'Het besluit van de stuurgroep over de uitrol',
            'Getrainde werkvoorbereiders',
            'Het projectplan',
          ],
          answers: [
            'Een goedgekeurde meetmethode',
            'Het besluit van de stuurgroep over de uitrol',
            'Getrainde werkvoorbereiders',
            'Het projectplan',
          ],
          why: 'Vraag bij elke regel: kun je het straks laten zien? Een methode, getrainde mensen, een besluit en een plan wel. “De pilot draaien” is iets wat je doet. Het product daarvan is bijvoorbeeld een verslag met de uitkomst.',
        },
        {
          q: 'Je verbeterproject levert vier dingen op. Een volledige beschrijving met eisen per product kost tijd. Voor welk product doe je dat in elk geval?',
          options: [
            'Het nieuwe sjabloon voor schakelplannen, dat de meldkamer moet goedkeuren',
            'De agenda van het wekelijkse overleg met het team over de voortgang',
            'De lijst met uren van het team',
            'Een notitie met de uitkomst van de nulmeting',
          ],
          answer: 'Het nieuwe sjabloon voor schakelplannen, dat de meldkamer moet goedkeuren',
          why: 'Een beschrijving loont waar iemand anders moet goedkeuren: dan moet vooraf vaststaan waaraan hij kijkt. De overige drie keurt het team zelf, dus daar volstaat een korte notitie.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder vraagt de sponsor je om voor het werkvoorbereidingsproject “een PRINCE2-plan” te maken. De werkvoorbereiders zuchten: de vorige keer kregen ze een map van 40 pagina’s die niemand las.',
        ask: 'Hoe gebruik je productgericht plannen zonder het team te verliezen?',
        model: '“We doen het licht: één middag met post-its. Eerst wat het eindproduct is en wanneer de sponsor het accepteert. Dan alle producten in een boom, ook het sjabloon dat we van het bedrijfsvoeringscentrum nodig hebben. Alleen producten die iemand anders moet goedkeuren krijgen een korte beschrijving met kwaliteitscriteria. Het stroomschema hangt aan de muur en is meteen onze planning.”',
        rubric: [
          'Past de methode aan op de grootte van het project',
          'Benoemt externe producten met een eigenaar',
          'Koppelt productbeschrijvingen aan wie goedkeurt',
        ],
        pushback: {
          lines: [
            '“PRINCE2 zegt dat elk product een beschrijving krijgt. Als de auditor straks kijkt, wil ik niet dat er iets ontbreekt.”',
            '“Die tekeningen met ovaaltjes snappen mijn mensen niet. Geef ze gewoon een takenlijst.”',
          ],
          model: '“PRINCE2 vraagt zelf om op maat te maken, en die keuze leg ik vast in het projectplan, dus de auditor ziet een bewuste keuze. Voor je mensen maak ik er geen tekenles van: het schema is gewoon de volgorde waarin dingen klaar moeten zijn, en de ovalen zijn wat we van anderen nodig hebben. Hun takenlijst volgt daaruit.”',
          rubric: [
            'Gebruikt maatwerk als onderbouwde keuze',
            'Vertaalt het schema naar de taal van het team',
            'Laat zien dat de takenlijst uit de producten volgt',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit wat de vier stappen van productgericht plannen zijn en wat een extern product is.',
      terms: [
        {
          term: 'PRINCE2',
          def: 'Britse projectmethode (PRojects IN Controlled Environments), sterk in fases, producten en besluitmomenten.',
        },
        {
          term: 'Productdecompositiestructuur',
          def: 'Boom van alle producten van een project, ook tussen- en managementproducten (product breakdown structure, PBS).',
        },
        {
          term: 'Productbeschrijving',
          def: 'Per product: doel, samenstelling, kwaliteitscriteria, maker en goedkeurder.',
        },
        {
          term: 'Productstroomschema',
          def: 'Schema met pijlen dat laat zien in welke volgorde producten ontstaan; levert de afhankelijkheden.',
        },
        {
          term: 'Extern product',
          def: 'Iets wat het project nodig heeft maar niet zelf maakt, zoals een tekening, toegang of een besluit van anderen.',
        },
      ],
    },
    {
      id: 'pm.plan.control',
      gist: 'Met een goedgekeurde basislijn en toleranties stuurt de projectleider binnen de marge; erbuiten meldt hij een uitzondering aan de stuurgroep.',
      title: 'Basislijn, toleranties en rollende planning',
      pre: [
        {
          q: 'Je plant een verbeterprogramma van negen maanden. De stuurgroep wil nu een einddatum, maar de oplossing is nog onduidelijk. Wat is de beste aanpak?',
          options: [
            'Het hele programma op taakniveau uitwerken, zodat de einddatum vaststaat',
            'Mijlpalen noemen en het werk ertussen open laten',
            'Per week plannen wat nodig is, en geen einddatum geven',
            'De komende weken in detail, de rest in blokken met een datum',
          ],
          answer: 'De komende weken in detail, de rest in blokken met een datum',
          why: 'Rolling wave: detail waar je het weet, grove blokken met een datum verder weg. Alles vooraf plant met kennis die je nog niet hebt; alleen mijlpalen of weekplanning geeft de stuurgroep geen controleerbaar plan.',
        },
      ],
      parts: [
        {
          id: 'baseline',
          title: 'De basislijn',
          teach: [
            'Bij een zuivelfabriek tekent de sponsor in week 2 de scope. In week 6 vraagt de productiemanager om een extra lijn. Of dat “extra” is, kun je alleen zien als je weet wat er in week 2 stond.',
            'De scopebasislijn (scope baseline) is de goedgekeurde versie van de scopeomschrijving, de werkopdeling (WBS, een boom van resultaten en werkpakketten) en de definities, met een datum en de handtekening van de sponsor. Vanaf dat moment verander je niet stilletjes: elke wijziging loopt via een besluit.',
          ],
          why: [
            'Zonder vast punt uit het verleden kun je groei niet meten. Niemand weet nog wat de afspraak was, en iedereen herinnert zich een andere versie.',
            'Een handtekening met datum maakt van een plan een afspraak. Wie later iets wil veranderen, moet dat openlijk vragen, dus kleine wijzigingen glippen er niet ongemerkt doorheen.',
          ],
          simpler: [
            'Denk aan een foto van je kamer voordat je gaat verbouwen. Met die foto kun je zeggen: dit stond er vroeger niet. Zonder foto discussieer je over wat er altijd al was.',
            'Denk aan een huurcontract dat beide partijen tekenen. Wil een van de twee iets veranderen, dan moet dat samen. Niemand kan het stilletjes aanpassen.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'tolerance',
          title: 'Toleranties en uitzonderingen',
          teach: [
            'Een tolerantie (tolerance) is de afgesproken marge waarbinnen de projectleider zelf mag bijsturen, per doel: bijvoorbeeld twee weken op de einddatum, 10% op het budget, kleine scopewijzigingen zonder effect op het doel. Zo blijft de stuurgroep, het overleg dat over het project beslist, niet bezig met kruimels.',
            'In PRINCE2, de projectmethode die het woord tolerantie zo gebruikt, geldt: voorspel je dat een tolerantie overschreden wordt, dan meld je dat meteen als uitzondering (exception) aan de stuurgroep, niet pas als het gebeurd is.',
          ],
          why: [
            'Een stuurgroep heeft weinig tijd. Een marge geeft jou ruimte voor kleine zaken en houdt haar tijd over voor de besluiten die er echt toe doen.',
            'Wie pas meldt als het al fout is, laat de stuurgroep niets meer kiezen. Een voorspelling komt eerder, dus er zijn nog opties, zoals meer tijd of minder werk.',
          ],
          simpler: [
            'Denk aan zakgeld: een kind mag zelf beslissen hoe het een bedrag uitgeeft. Gaat het erboven, dan vraagt het eerst aan de ouders. Zo blijven de ouders niet bezig met snoepjes.',
            'Denk aan een stormwaarschuwing: je waarschuwt vooraf, niet pas als de dakpannen waaien. Wie op tijd weet, kan nog kiezen wat hij doet.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'change',
          title: 'Een wijziging doorrekenen',
          teach: [
            'Bij elk wijzigingsverzoek (change request), een opgeschreven vraag om de scope te veranderen, hoort een impactanalyse: wat doet het met tijd, geld, kwaliteit en risico? Zo kan de stuurgroep beslissen met de gevolgen voor ogen.',
            'Voor de planning is de som simpel, met twee begrippen: het kritieke pad is de langste keten van afhankelijk werk, en de buffer is de reservetijd die je apart hebt gezet. Extra werk op het kritieke pad schuift de einddatum, min de buffer die er nog is. Extra werk ernaast kost alleen tijd als het meer is dan de speling van die taak: hoeveel zij mag uitlopen zonder dat het eind verschuift.',
          ],
          why: [
            'Een verzoek lijkt klein zolang je alleen naar het verzoek kijkt. De impactanalyse zet het naast de rest van het plan, zodat je de prijs ziet voordat iemand ja zegt.',
            'Op het kritieke pad hangt elke taak aan de volgende, dus elke extra week schuift alles op. Een buffer vangt dat op tot hij op is. Elders vangt de speling het op, tot ook zij op is.',
          ],
          simpler: [
            'Denk aan een extra bestelling in een restaurant. De ober vraagt eerst: past het in de keuken, hoe laat is het, wat betekent het voor de andere tafels? Dan pas zegt hij ja.',
            'Denk aan een sollicitatiegesprek waar je ruim op tijd voor vertrekt. Een omleiding kost niets zolang ze korter is dan je marge; is ze langer, dan ben je te laat. De marge is de buffer, de omleiding het extra werk.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een zuivelfabriek loopt jouw project om omsteltijden te verkorten met SMED (een methode om omstellen sneller te maken) op lijn 3 en 4. De scopebasislijn is in week 2 getekend: einddatum week 16, projectbuffer nog 2 weken, tolerantie op de einddatum 1 week. In week 6 vraagt de productiemanager om lijn 5 erbij te nemen. De onderhoudsengineer schat lijn 5 op 3 weken extra werk voor hetzelfde team, op het kritieke pad.',
            ask: 'Wat is de impact op de einddatum als de stuurgroep ja zegt zonder iets te schuiven, en wie beslist?',
            reveal: '3 weken extra werk tegen 2 weken buffer: de einddatum schuift een week, naar week 17, en de buffer is op. Dat valt net binnen de tolerantie van 1 week, maar lijn 5 is een scopewijziging, dus de stuurgroep beslist, niet jij.\n\nJe legt drie opties voor: lijn 5 erbij en week 17, zonder buffer voor de rest; lijn 5 als vervolg na week 16; of lijn 4 ruilen voor lijn 5 als die meer oplevert.',
          },
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'rolling',
          title: 'Plannen in golven',
          model: { id: 'pm.plan.control.rolling', after: 1 },
          teach: [
            'Rolling wave planning (letterlijk: plannen in rollende golven) is de tegenhanger van alles vooraf vastleggen: je detailleert alleen wat dichtbij is. De komende zes tot acht weken zijn werkpakketten met eigenaar en schatting; verder weg staan grove blokken.',
            'Zo’n planningspakket (planning package) heeft een doel, ruwe omvang en budget, maar nog geen taken. Bij een vast moment, zoals een faseovergang, werk je de volgende golf uit. Dat is geen scopewijziging: alleen het detail komt later.',
          ],
          why: [
            'Hoe verder weg, hoe minder je weet. Detail over iets dat over een half jaar speelt, is meestal fout en moet je later omgooien. Wat dichtbij is, kun je wel goed schatten.',
            'Doel, omvang en budget lagen al vast; alleen de taken niet. Door ze later in te vullen verandert niets aan wat het project oplevert, dus er is geen wijziging die iemand moet goedkeuren.',
          ],
          simpler: [
            'Denk aan het weerbericht: voor morgen kan het uur voor uur, voor volgende week zegt het alleen “wisselvallig”. Zo plan je ook: dichtbij in detail, ver weg in grote lijnen.',
            'Denk aan een vakantie: je boekt het hotel, maar de dagindeling maak je pas ter plekke. De reis is al afgesproken, alleen de invulling komt later. Niemand noemt dat een nieuwe reis.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'detail',
          title: 'Hoe ver vooruit?',
          teach: [
            'Experts verschillen over hoe ver vooruit je moet detailleren. Wie alles op dag één uitwerkt, plant met kennis die hij nog niet heeft en moet later veel omgooien. Wie alleen de komende weken plant, kan de stuurgroep geen einddatum geven.',
            'Rolling wave combineert een basislijn op hoofdlijnen met detail per golf. Scherpe vraag bij elke faseovergang: “Wat weten we nu dat we bij de start niet wisten, en wat betekent dat voor de rest?”',
          ],
          why: [
            'Een plan is zo goed als de kennis erachter. Op dag één is die klein, maar de stuurgroep wil toch een datum. Het midden is een datum op hoofdlijnen plus detail per golf.',
            'Bij elke faseovergang heb je nieuwe feiten. De vraag dwingt je ze te gebruiken om de rest van het plan bij te stellen, in plaats van het oude plan te blijven volgen.',
          ],
          simpler: [
            'Denk aan een routeplanner: hij geeft je bij vertrek een aankomsttijd, en past die steeds aan terwijl je rijdt. Een datum op hoofdlijnen, onderweg steeds scherper.',
            'Denk aan een kookwedstrijd waarin je halverwege merkt dat de oven kleiner is dan je dacht. De goede kok vraagt zich af wat dat voor de rest van het menu betekent.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik wil nu al weten wat er in maand acht gebeurt. Tot op de week.”',
      recall: [
        {
          q: 'De einddatum mag van de stuurgroep hooguit een week schuiven. Een leverancier is laat, en jij verwacht nu drie weken uitloop. Je reserve is op. Vrijdag weet de leverancier zijn definitieve datum. Wat doe je?',
          options: [
            'Vrijdag de datum afwachten, en het dan met zekerheid melden',
            'De stuurgroep vandaag melden dat je drie weken uitloop verwacht',
            'Vandaag overwerk regelen, en melden wat er dan overblijft',
            'Vandaag een nieuwe planning maken, en die vrijdag voorleggen',
          ],
          answer: 'De stuurgroep vandaag melden dat je drie weken uitloop verwacht',
          why: 'Je verwacht over de afgesproken grens te gaan, en dan is het aan de stuurgroep. Elke dag eerder geeft haar meer keus. De datum en het overwerk zoek je uit terwijl ze het al weet. Eerst afwachten is goed zolang je binnen die ene week denkt te blijven.',
        },
        {
          q: 'De stuurgroep keurt een wijziging goed: 9 weken extra werk aan taken die de einddatum bepalen. Achteraan je planning staat 4 weken reservetijd, de projectbuffer. Die mag je er helemaal voor gebruiken. Hoeveel schuift de einddatum op?',
          options: [
            '4 weken',
            '5 weken',
            '9 weken',
            '13 weken',
          ],
          answer: '5 weken',
          why: 'De eerste 4 weken vangt de reservetijd op. De andere 9 − 4 = 5 weken komen bij de einddatum. Vertel er ook bij dat de reserve nu op is: elke volgende tegenvaller op deze taken schuift het eind verder op.',
          hint: 'Wat vangt de buffer op, en wat blijft er over?',
        },
        {
          q: 'In je goedgekeurde planning staat een grof blok “uitrol naar lijn 4”, met doel en budget. In week 8 werk je dat uit in taken. Een manager zegt: “Dat is een wijziging, dus naar de stuurgroep.” Wat zeg je?',
          options: [
            'Eens: nieuwe taken betekenen dat de afspraak met de stuurgroep is veranderd',
            'Nee, grove blokken vallen buiten de goedgekeurde planning en zijn vrij',
            'Eens, want taken toevoegen vraagt eerst een schatting van de gevolgen',
            'Nee: de inhoud was al afgesproken, alleen het detail komt erbij',
          ],
          answer: 'Nee: de inhoud was al afgesproken, alleen het detail komt erbij',
          why: 'De stuurgroep zei al ja tegen het doel en het geld voor lijn 4. Nu schrijf je alleen op wie wat doet. Wordt het duurder of groter dan afgesproken, dan ga je wel terug. Je mag dus niet alles zelf veranderen.',
        },
        {
          q: 'Een taak in je planning heeft drie weken speling: zoveel kan hij uitlopen voordat het project later klaar is. Een wijziging geeft de taak twee weken extra werk. Ook start hij een week later, door een late leverancier. Wat gebeurt er met de einddatum?',
          options: [
            'Hij schuift 3 weken op: twee weken werk en een week vertraging',
            'Hij schuift 2 weken op: de late start valt weg tegen de speling',
            'Hij blijft gelijk: de speling dekt beide, en is daarna op',
            'Hij schuift 1 week op: de speling dekt twee van de drie weken',
          ],
          answer: 'Hij blijft gelijk: de speling dekt beide, en is daarna op',
          why: 'Twee weken extra werk en een week later beginnen is samen drie weken. Dat past precies. De taak heeft nu geen ruimte meer over: loopt hij nog een dag uit, dan schuift het eind wel. Houd hem dus goed in de gaten.',
        },
        {
          q: 'Een sponsor wil in week 6 een extra onderdeel erbij. Je team zegt: “Dat zat er toch al in?” Wat helpt je het meest om dit te beslechten?',
          options: [
            'De getekende afspraak uit week 2 over wat het project oplevert',
            'De voortgangsrapportage van de afgelopen weken, met het geplande werk',
            'De risicolijst, want daar staan de wijzigingen die kunnen komen',
            'Het gesprek met de sponsor, want hij weet het beste wat hij bedoelde',
          ],
          answer: 'De getekende afspraak uit week 2 over wat het project oplevert',
          why: 'Op papier zie je of het onderdeel is afgesproken. Zo’n getekende versie met een datum heet een scopebasislijn. In een gesprek vertelt iedereen wat hij zich herinnert, en dat is niet altijd hetzelfde.',
        },
        {
          q: 'Met de stuurgroep heb je een tolerantie afgesproken: zoveel mag de einddatum schuiven zonder dat je het haar vraagt. Koppel elke situatie aan wat je doet.',
          kind: 'match',
          pairs: [
            [
              'Je voorspelt dat de einddatum meer dan de tolerantie opschuift',
              'Je meldt het nu als uitzondering aan de stuurgroep',
            ],
            [
              'Een verzoek verandert de inhoud van het project',
              'De stuurgroep beslist, op basis van een impactanalyse',
            ],
            [
              'De einddatum schuift een halve week, binnen de tolerantie',
              'Je stuurt zelf bij en houdt de stuurgroep op de hoogte',
            ],
            [
              'Je werkt een goedgekeurd blok uit de planning uit in taken',
              'Dat is geen scopewijziging: alleen het detail komt erbij',
            ],
          ],
          why: 'Binnen de afgesproken ruimte beslis je zelf. Verwacht je dat je eroverheen gaat, dan wil de stuurgroep dat nu horen, zolang ze nog kan kiezen. Over een andere inhoud beslist zij ook. Alleen details invullen verandert niets aan de afspraak.',
        },
        {
          q: 'Bij je project plan je alleen de komende weken in detail en de rest grof. Een teamlid legt dit aan de stuurgroep uit. Welke uitspraken passen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De komende weken zijn werkpakketten met eigenaar en schatting',
            'De taken tot het eind staan op dag één vast',
            'Verder weg staan grove blokken met doel, omvang en budget',
            'De stuurgroep krijgt een einddatum als het werk klaar is',
            'Aan het begin van een nieuwe fase werk je die uit',
          ],
          answers: [
            'De komende weken zijn werkpakketten met eigenaar en schatting',
            'Verder weg staan grove blokken met doel, omvang en budget',
            'Aan het begin van een nieuwe fase werk je die uit',
          ],
          why: 'Over de komende weken weet je genoeg om taken te plannen. Over later weet je nog te weinig, dus daar werk je met blokken. Dat heet rolling wave. De stuurgroep krijgt wel meteen een einddatum; die wordt gaandeweg nauwkeuriger.',
        },
      ],
      situation: {
        scene: 'Een levensmiddelenfabrikant start een verbeterprogramma van negen maanden over drie fabrieken. De financieel directeur wil in de eerste stuurgroep een planning met alle taken tot en met maand negen. Jij weet alleen van fabriek 1 genoeg om in detail te plannen.',
        ask: 'Hoe stel je rollende planning voor zonder dat het klinkt als “we weten het nog niet”?',
        model: '“U krijgt vandaag een einddatum en een budget voor het hele programma, op hoofdlijnen: per fabriek een blok met doel, omvang en budget. Fabriek 1 plan ik tot op de week uit, want daar weten we genoeg. Bij de overgang naar fabriek 2, in maand drie, werk ik die golf uit met wat we in fabriek 1 leerden, en dan ziet u of we binnen de toleranties blijven.”',
        rubric: [
          'Geeft toch een einddatum en budget op hoofdlijnen',
          'Legt uit waarom alleen het nabije werk in detail gaat',
          'Noemt een vast moment om de volgende golf uit te werken en te toetsen',
        ],
        pushback: {
          lines: [
            '“Dus over fabriek 2 en 3 heb je eigenlijk geen idee?”',
            '“Als je het pas later uitwerkt, sluipt er van alles bij en wordt het duurder.”',
          ],
          model: '“Ik heb een goed beeld van omvang en budget, op basis van fabriek 1 en vergelijkbare trajecten. Wat ik nog niet weet, is welke taken precies, en die zou ik nu verzinnen. Uitwerken verandert de scope niet: elke golf blijft binnen het blok dat u nu goedkeurt, en wat erbuiten valt, komt als wijzigingsverzoek bij u.”',
          rubric: [
            'Scheidt omvang en budget van taakdetail',
            'Legt uit dat detailleren geen scopewijziging is',
            'Houdt wijzigingen bij de sponsor',
          ],
        },
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit hoe rollende planning werkt en waarom je toch een einddatum kunt geven.',
      terms: [
        {
          term: 'Scopebasislijn',
          def: 'De goedgekeurde, gedateerde versie van scope, WBS en definities waartegen je wijzigingen meet.',
        },
        {
          term: 'Tolerantie',
          def: 'De afgesproken marge per doel (tijd, geld, scope) waarbinnen de projectleider zelf mag bijsturen.',
        },
        {
          term: 'Impactanalyse',
          def: 'Uitzoeken wat een wijziging doet met tijd, geld, kwaliteit en risico, voordat iemand beslist.',
        },
        {
          term: 'Rolling wave planning',
          def: 'Alleen het nabije werk in detail plannen en verder weg grof, met vaste momenten om de volgende golf uit te werken.',
        },
        {
          term: 'Planningspakket',
          def: 'Een grof blok verder weg in de planning met doel, omvang en budget, maar nog zonder taken.',
        },
      ],
    },
    {
      id: 'pm.plan.schedule',
      gist: 'Alleen het kritieke pad, de langste keten van afhankelijke taken, bepaalt de einddatum; speling is hoeveel een taak mag uitlopen.',
      film: 'pm.plan.schedule',
      title: 'Kritiek pad en de planning op één A4',
      pre: [
        {
          q: 'Een taak in je planning loopt een week uit. Tussen het eind van deze taak en het werk dat erop wacht zat drie weken ruimte: de speling. Wat betekent dat voor de einddatum van het project?',
          options: [
            'Hij schuift een week op, want het project is zo laat als zijn laatste taak',
            'Hij schuift drie weken op, want de speling vervalt zodra een taak uitloopt',
            'Hij schuift een week op, tenzij de volgende taak het inhaalt',
            'Hij blijft gelijk: de uitloop past binnen de speling van die taak',
          ],
          answer: 'Hij blijft gelijk: de uitloop past binnen de speling van die taak',
          why: 'Van de drie weken ruimte is er nu één op. Het werk dat erna komt, kan nog gewoon op tijd beginnen. Pas als deze taak meer dan drie weken uitloopt, moet het volgende werk wachten.',
        },
      ],
      parts: [
        {
          id: 'depend',
          title: 'Wat waarop wacht',
          teach: [
            'Bij een netbeheerder (het bedrijf dat het stroomnet beheert) staan vijf taken op het bord: de nulmeting, de gereedheidscheck ontwerpen, de planners trainen, systeemtoegang regelen en de pilot. Je kunt de check niet testen voordat de planners ermee akkoord zijn. Dat heet een afhankelijkheid (dependency): een afhankelijkheid betekent dat sommig werk pas kan beginnen als ander werk af is.',
            'Breng ze in kaart door elke eigenaar te vragen: “Wat heb je van een ander nodig voordat je kunt beginnen?” Bij klanten gaan de meeste afhankelijkheden over mensen en besluiten, niet over taken: een handtekening, de ondernemingsraad (de groep werknemers die meebeslist, works council), een productiestop. Zet die net zo goed op het bord.',
          ],
          why: [
            'Een taak die wacht op een andere, kan niet sneller dan die andere. Daarom bepaalt de volgorde hoe snel het geheel kan, niet alleen hoe hard iedereen werkt.',
            'Alleen de eigenaar van een taak weet wat hij nodig heeft om te beginnen. Vraag je het hem, dan komen ook de afhankelijkheden boven die in geen planning of document staan.',
          ],
          simpler: [
            'Denk aan een kopje thee: je kunt pas inschenken als het water kookt. Elke stap wacht op een andere, en zo’n wacht-relatie is een afhankelijkheid.',
            'Denk aan een bouwplaats: de loodgieter vraagt de timmerman wanneer de vloer klaar is. Die ene vraag brengt aan het licht dat hij op een vloer wacht die niemand in zijn planning had.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'path',
          title: 'Het kritieke pad op het bord',
          film: true,
          example: {
            kind: 'worked',
            text: 'Een planningsproject bij een netbeheerder. De nulmeting (A) duurt 3 weken. Dan twee ketens: de gereedheidscheck ontwerpen (B, 4 weken) met daarna de planners trainen (D, 2 weken); en systeemtoegang regelen voor de pilotregio (C, 6 weken). De pilot (E, 6 weken) heeft D en C allebei nodig.\n\nTel elke keten op, van start tot eind. Keten A-B-D-E = 3 + 4 + 2 + 6 = 15 weken. Keten A-C-E = 3 + 6 + 6 = 15 weken. De langste keten bepaalt de einddatum: hier zijn er twee, allebei 15 weken.\n\nJe vraagt IT of de toegangsaanvraag in week 1 kan starten in plaats van na de nulmeting: dan loopt C naast A. De einddatum blijft 15 weken, maar de toegangsketen heeft nu 3 weken speling: zoveel mag hij uitlopen zonder dat het eind verschuift. Vertraging bij IT schuift de einddatum dus niet meer op.',
          },
          ask: [
            'r0',
          ],
        },
        {
          id: 'slack',
          title: 'Kritiek pad en speling',
          teach: [
            'Een kritiek pad (critical path) is de langste keten van afhankelijk werk van start tot eind. Die bepaalt de einddatum. De methode stamt uit 1957, van DuPont en Remington Rand. Taken buiten dat pad hebben speling (slack): ze mogen een beetje uitlopen zonder dat het eind verschuift. Dus je houdt het kritieke pad scherp in de gaten en raakt niet in paniek over de rest.',
            'Moet het sneller, dan helpt alleen het kritieke pad korter maken. Maak je het te kort, dan wordt een andere keten kritiek. Een bekende valkuil: de planning toont alleen taken die het team zelf in de hand heeft, en de trage stappen buiten het team ontbreken, zoals IT-toegang, een leverancier of een vergunning. Juist die blijken vaak het kritieke pad.',
          ],
          why: [
            'De langste keten bepaalt de einddatum omdat alle andere ketens eerder klaar zijn en dan moeten wachten. Een kortere keten kan dus uitlopen tot hij even lang is als de langste, zonder dat iets verandert.',
            'Wat je korter maakt buiten het kritieke pad, wint niets: de langste keten blijft de langste. Maak je die korter, dan haalt een tweede keten hem in en bepaalt die het eind.',
          ],
          simpler: [
            'Denk aan een groep wandelaars die samen aankomt. De tijd wordt bepaald door de traagste wandelaar. De anderen kunnen een bakkie doen zonder dat de groep later is: dat is hun speling.',
            'Denk aan de opbouw van een beurs met een aantal standhouders: de beurs opent pas als de langzaamste stand klaar is. Haast je de stand die al af is, dan opent de beurs niet eerder. Help je de langzaamste, dan wel, tot een andere de langzaamste wordt.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'mile',
          title: 'Mijlpalen en go/no-go',
          teach: [
            'Een mijlpaal is een moment, geen activiteit: “gereedheidscheck vastgesteld”, “pilot start”. De belangrijkste soort is een go/no-go: het besluit om door te gaan of uit te rollen (overal in te voeren), of te stoppen.',
            'Goede mijlpalen zijn besluiten of zichtbare resultaten, ongeveer elke drie tot zes weken. Ze geven de stuurgroep (steering group, het vaste besluitoverleg met de sponsor) iets om te checken en het team iets om op te mikken.',
          ],
          why: [
            'Een moment kun je op één dag afvinken, een activiteit niet: die duurt. Daarom kun je pas van een mijlpaal zeggen “gehaald” of “gemist”, en zie je vooruitgang of achterstand.',
            'Een stuurgroep komt af en toe bij elkaar. Een mijlpaal elke paar weken geeft haar een vast moment om bij te sturen, terwijl het team niet weken blind werkt.',
          ],
          simpler: [
            'Denk aan een hardloper: het bord “halverwege” langs de route is een mijlpaal, je ziet het passeren. “Hardlopen” zelf is de activiteit, die niet voorbij is tot je finisht.',
            'Denk aan een rijschool met een tussentijdse beoordeling door de instructeur. De leerling weet waar hij naartoe werkt en de instructeur ziet of het goed gaat. Zo’n moment geeft beiden iets om te checken.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'gantt',
          title: 'Planning op één A4',
          teach: [
            'Zet de planning op één A4 als Gantt-chart, genoemd naar Henry Gantt, die zulke schema’s in de jaren 1910 tekende: resultaten als rijen, weken als kolommen, balken voor het werk, mijlpalen als ruitjes, een eigenaar per rij. Leg hem naast de kalender van de klant: stops, vakanties, piekseizoen, stuurgroepdatums. Hang hem op waar het team werkt.',
            'Een planning die mensen elke dag zien, wordt gecorrigeerd; een planning in een map wordt vergeten. Over software verschillen experts: grote tools als MS Project (planningssoftware van Microsoft) rekenen de paden voor je uit, maar een planning aan de muur krijgt meer correcties van de vloer. Scherpe vraag bij elke review: “Wat moet er deze maand gebeuren om de einddatum te halen?”',
          ],
          why: [
            'Eén pagina met tijd van links naar rechts laat in één blik zien wat wanneer gebeurt en wat tegelijk loopt. Naast de kalender van de klant zie je meteen wanneer er niemand is.',
            'Wie een planning ziet, ziet ook wat niet klopt, bijvoorbeeld dat een stop is vergeten. Hoe meer ogen, hoe meer correcties, en alleen een zichtbare planning krijgt die ogen.',
          ],
          simpler: [
            'Denk aan een weekrooster op de koelkast met alle gezinsleden. Je ziet in één blik wie wanneer waar is en waar het botst. Hetzelfde doet een planning op één A4 voor een project.',
            'Denk aan een bord bij de bushalte: iedereen die langskomt kan zien dat de bus is gewijzigd en het melden. Een rooster in een la ziet niemand.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Die datum is prima, als IT op tijd levert. Heeft iemand IT eigenlijk al gevraagd?”',
      recall: [
        {
          q: 'Een project heeft twee ketens; elke taak begint als de vorige in de keten af is. Beide beginnen met taak A (5 weken) en eindigen met taak D (1 week). Daartussen heeft de ene keten B (7) en de andere C (11). Hoe lang is het kritieke pad?',
          options: [
            '13 weken',
            '17 weken',
            '24 weken',
            '30 weken',
          ],
          answer: '17 weken',
          why: 'Keten A-B-D duurt 5 + 7 + 1 = 13 weken, keten A-C-D 5 + 11 + 1 = 17 weken. De langste keten is het kritieke pad: 17.',
          hint: 'Tel elke keten op van begin tot eind.',
        },
        {
          q: 'Je zet de mijlpalen van je planning op een rij. Welke regel is een goede mijlpaal?',
          options: [
            '“Wekelijks overleg met de planners”',
            '“Pilot in regio Noord loopt”',
            '“Go/no-go voor de uitrol besloten”',
            '“Analysefase van het project”',
          ],
          answer: '“Go/no-go voor de uitrol besloten”',
          why: 'Op één dag kun je zeggen: het besluit is genomen, ja of nee. “De pilot loopt” kan weken waar zijn, en een overleg is er elke week. Daaraan zie je niet of je op schema ligt. “Bijna klaar” is nog nooit een mijlpaal geweest.',
        },
        {
          q: 'Je project moet twee weken eerder klaar zijn. In de planning lopen twee ketens van taken naast elkaar. De ene is de langste. De andere kan drie weken uitlopen zonder dat het eind verschuift. Waar zoek je eerst winst?',
          options: [
            'In de langste keten, want die bepaalt de einddatum',
            'In de keten met ruimte, want daar kost winst het minst',
            'In de goedkoopste taken, ongeacht de keten',
            'In de keten met de langste taak, want die heeft de meeste rek',
          ],
          answer: 'In de langste keten, want die bepaalt de einddatum',
          why: 'Het project is klaar als de langste keten klaar is. Maak je de andere korter, dan staat die alleen langer te wachten. Ook een goedkope of lange taak helpt alleen als hij in de langste keten zit.',
        },
        {
          q: 'Je wilt bij een klant de afhankelijkheden van een project achterhalen. Welke vraag aan elke eigenaar werkt het best?',
          options: [
            '“Hoeveel dagen kost jouw taak in de planning van het project?”',
            '“Wat heb je van iemand anders nodig voordat je kunt beginnen?”',
            '“Welke taken heb je nog open staan op dit moment?”',
            '“Wie in het team kan jouw taken van je overnemen?”',
          ],
          answer: '“Wat heb je van iemand anders nodig voordat je kunt beginnen?”',
          why: 'Dan zegt iemand bijvoorbeeld: “Ik wacht op de tekening van Ontwerp.” Dat is precies de afhankelijkheid die in de planning moet. Hoe lang iets duurt of wie het kan overnemen, vraag je daarna.',
        },
        {
          q: 'Je maakt een Gantt-chart voor de klant. Wat zet je erop? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Resultaten als rijen, met een eigenaar per rij',
            'Mijlpalen als ruitjes',
            'De weken als kolommen',
            'Het budget per taak in euro’s en de kans dat het misgaat',
            'Balken voor het werk',
          ],
          answers: [
            'Resultaten als rijen, met een eigenaar per rij',
            'Mijlpalen als ruitjes',
            'De weken als kolommen',
            'Balken voor het werk',
          ],
          why: 'De klant wil in één blik zien wat er wanneer klaar is en wie dat doet. Zet je er ook geld en risico’s bij, dan ziet hij door de cijfers de planning niet meer. Die horen in de begroting en de risicolijst.',
        },
        {
          q: 'In een planning schuiven taken soms uit. Het kritieke pad is de langste keten van taken, speling is hoeveel een taak kan uitlopen zonder gevolg. Koppel elke situatie aan het gevolg.',
          kind: 'match',
          pairs: [
            [
              'Een taak op het kritieke pad loopt een week uit',
              'De einddatum schuift een week op',
            ],
            [
              'Een taak met drie weken speling loopt een week uit',
              'De einddatum blijft gelijk',
            ],
            [
              'Twee ketens zijn even lang',
              'Allebei zijn ze kritiek',
            ],
            [
              'Je maakt de langste keten korter dan de op een na langste',
              'Een andere keten wordt kritiek',
            ],
          ],
          why: 'Alleen de langste keten bepaalt het eind, en uitloop binnen de speling verandert niets. Maak je de langste keten korter dan de nummer twee, dan neemt de nummer twee het over.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maker van kunststof onderdelen. Volgens je planning gaat de nieuwe ploegoverdracht (hoe de ene ploeg de stand van de lijn doorgeeft aan de volgende) in week 20 live. Bij de koffie zegt een teamleider dat de fabriek in week 19 en 20 stilligt, en dat de helft van de operators direct daarna op vakantie gaat.',
        ask: 'Wat doe je hiermee?',
        model: 'Hem bedanken, en de planning meteen naast de kalender van de klant leggen: stops, vakanties, piekseizoen. Live gaan in week 20 kan niet: dan ligt de fabriek stil, en direct daarna is de helft van de operators weg. Dus ik zou week 17 of na de vakantie voorstellen, en dat met de reden aan de sponsor voorleggen. En ik hang de planning op één A4 op waar het team hem ziet, zodat zoiets eerder boven komt.',
        rubric: [
          'Legt de planning naast de kalender van de klant',
          'Stelt de sponsor een concrete andere datum voor, met de reden',
          'Maakt de planning zichtbaar zodat anderen hem kunnen corrigeren',
        ],
        pushback: {
          lines: [
            '“Week 20 staat in het plan dat de directie heeft goedgekeurd. Als we dat nu verschuiven, lijkt het alsof we niet hebben nagedacht.”',
            '“Kun je niet gewoon live gaan tijdens de stop? Dan is het rustig, ideaal voor iets nieuws.”',
          ],
          model: '“Snap ik, een verschoven datum voelt slecht. Maar live gaan tijdens de stop betekent dat niemand het wekenlang gebruikt, en de helft van de operators leert het dan pas na de vakantie. Beter om het nu te zeggen: week 23, met iedereen erbij. Ik schrijf vandaag twee regels uitleg voor de directie.”',
          rubric: [
            'Erkent wat het verschuiven kost',
            'Houdt vast aan een datum die op de vloer werkt',
            'Stelt een concrete nieuwe datum voor en hoe de directie het hoort',
          ],
        },
      },
      sayIt: 'Leg een klantteam in 60 seconden uit wat het kritieke pad is en waarom het telt voor de einddatum.',
      terms: [
        {
          term: 'Afhankelijkheid',
          def: 'Een koppeling waarbij het ene werk pas kan beginnen als ander werk af of besloten is.',
        },
        {
          term: 'Kritiek pad',
          def: 'De langste keten van afhankelijk werk; die bepaalt de einddatum.',
        },
        {
          term: 'Speling',
          def: 'Hoeveel een taak kan uitlopen zonder dat de einddatum verschuift (slack).',
        },
        {
          term: 'Mijlpaal',
          def: 'Een moment met een besluit of zichtbaar resultaat, geen activiteit.',
        },
        {
          term: 'Go/no-go',
          def: 'Een mijlpaal waarop iemand besluit door te gaan of uit te rollen, of te stoppen.',
        },
        {
          term: 'Gantt-chart',
          def: 'Een planning met het werk als balken langs een tijdlijn, mijlpalen als ruitjes, één rij per resultaat.',
        },
      ],
    },
    {
      id: 'pm.plan.method',
      gist: 'Kies de werkwijze naar de onzekerheid: bekend werk past bij een plan op volgorde, een onbekende oplossing bij korte rondes met feedback.',
      title: 'Een werkwijze kiezen',
      pre: [
        {
          q: 'Je verbetert hoe een fabriek zijn onderhoud plant. Niemand weet nog hoe het nieuwe proces eruit moet zien, en de plantmanager wil zekerheid over de einddatum. Welke aanpak past het best?',
          options: [
            'Waterval: eerst volledig ontwerpen, dan invoeren',
            'Korte rondes met het team, met vaste mijlpalen erboven',
            'Puur agile in sprints, zonder einddatum vooraf',
            'Eerst een pilot op één lijn, en pas daarna de planning maken',
          ],
          answer: 'Korte rondes met het team, met vaste mijlpalen erboven',
          why: 'De oplossing is onbekend, dus korte rondes; de plantmanager wil zekerheid, dus mijlpalen en een einddatum: hybride. Waterval ontwerpt met kennis die je nog niet hebt; puur agile geeft de plantmanager geen datum, en een pilot vóór de planning stelt de datum juist uit.',
        },
      ],
      parts: [
        {
          id: 'plan',
          title: 'Werk dat vooraf vastligt',
          teach: [
            'Een netbeheerder vervangt een MS-station (middenspanningsstation): het gebouwtje in de wijk dat het hogere spanningsnet omzet naar de spanning voor huizen. Het ontwerp ligt vast en wijzigen na de bouw is duur. Zo’n klus pak je aan met waterval (waterfall): fases op volgorde, analyseren, ontwerpen, bouwen, invoeren, met een vaste scope, wat het project omvat.',
            'Je plant één keer in detail en stuurt op afwijkingen. Elke fase wordt afgetekend voordat de volgende begint. Dat past bij werk dat voorspelbaar is en later moeilijk te veranderen, zoals ook een productielijn verhuizen.',
          ],
          why: [
            'Als de uitkomst vooraf vaststaat, kost een plan vooraf weinig en spaart het veel. Wijzigen achteraf is duur omdat al gebouwd werk weer moet worden aangepast.',
            'Elke fase bouwt op de vorige. Een fout in het ontwerp die pas bij de bouw opduikt, kost veel. Daarom tekent iemand elke fase af voordat de volgende begint.',
          ],
          simpler: [
            'Denk aan het gieten van een betonnen vloer: de bekisting moet kloppen voordat het beton erin gaat. Is het eenmaal uitgehard, dan is een fout bijna niet meer te herstellen.',
            'Denk aan een toneelstuk: eerst de tekst, dan de repetities, dan de generale, dan de première. Elke stap wordt goedgekeurd voor de volgende, want met de decors klaar kun je de tekst niet meer veranderen.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'rounds',
          title: 'Werken in korte rondes',
          teach: [
            'Een team bouwt een nieuw dashboard (een scherm met kerncijfers) voor ploegleiders, maar niemand weet precies welke cijfers ze willen zien. Dan werk je agile: in korte rondes die elk eindigen met iets werkends waar gebruikers op reageren. De scope beweegt mee met wat je leert. Dat past bij werk waar de oplossing onduidelijk is en de reactie van gebruikers telt.',
            'Scrum is de bekendste agile methode. De rondes heten sprints: een vaste periode van hooguit een maand, vaak twee weken. Elke sprint begint met een korte planning en eindigt met een review, waarin gebruikers het resultaat zien, en een terugblik op hoe het team werkte (retrospective). In een fabriek is de kern genoeg: korte rondes, aan het eind iets echts, en feedback van de vloer.',
          ],
          why: [
            'Je weet pas wat gebruikers willen als ze iets zien. Korte rondes laten ze vroeg reageren, dus een verkeerde richting kost weken in plaats van maanden.',
            'Elke sprint sluit af met een terugblik, dus het team leert van de eigen werkwijze terwijl het project nog loopt. Dat levert meer op dan een evaluatie achteraf.',
          ],
          simpler: [
            'Denk aan een tuinontwerper die eerst één border aanlegt en de klant laat kijken voordat hij de rest doet. De klant reageert op iets echts, en het vervolg past zich daarop aan.',
            'Denk aan een voetbaltraining in korte oefeningen: na elke oefening kijkt de trainer wat goed ging en past de volgende aan. Het team verbetert tijdens het seizoen, niet pas na afloop.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'hybrid',
          title: 'Vast kader, rondes erbinnen',
          teach: [
            'De meeste verbeterprojecten zijn hybride: vaste mijlpalen (milestones), budget en einddatum voor de stuurgroep, en korte rondes daarbinnen. De stuurgroep, het vaste overleg met de sponsor, ziet “pilot live in week 10”; het team werkt daar in rondes van twee weken naartoe.',
          ],
          why: [
            'Een directie moet kunnen plannen en budget bewaken, dus ze wil vaste punten. Het team kan niet alles vooraf weten, dus het heeft ruimte nodig om te leren. Mijlpalen en rondes geven allebei wat ze nodig hebben.',
          ],
          simpler: [
            'Denk aan een orkest: de concertdatum en het programma staan vast voor de zaal, maar in de repetities probeert de dirigent steeds iets anders uit. De zaal ziet de afspraak, het orkest het oefenen.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij een netbeheerder leid je een project om een gereedheidscheck (controle dat vergunningen, materiaal en ploeg geregeld zijn) in te voeren voordat klussen in de weekplanning komen. Niemand weet precies welke checks ertoe doen.\n\nPlanning voor de stuurgroep: nulmeting klaar week 4, pilot live week 8, go/no-go voor uitrol (het besluit om door te gaan of te stoppen) week 16. Daarbinnen: rondes van twee weken.\n\nRonde 1 van de gereedheidscheck: een papieren checklist met vijf checks, gebruikt door twee planners. Review: “check 4 kost te veel tijd en valt nooit af”, dus die gaat eruit. Ronde 2: de schakelplancheck erbij waar het bedrijfsvoeringscentrum (de meldkamer die het net op afstand bedient) om vroeg.\n\nIn week 8 is de checklist op 60 echte klussen getest, en de planners hebben hem mee vormgegeven, dus ze verdedigen hem.',
            split: 'Ronde 1 van de',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'pilot',
          title: 'Een pilot als proef',
          teach: [
            'Een pilot is een kleine, afgebakende proef op één plek, met een einddatum en een weg terug. Bij de netbeheerder is dat bijvoorbeeld één regio die zes weken met de nieuwe checklist werkt.',
            'Experts twijfelen of pilots veel bewijzen: een pilot met extra aandacht scoort vaak beter dan de uitrol straks. Zet daarom in de pilot dezelfde mensen en omstandigheden als later, of zeg erbij dat de uitkomst waarschijnlijk te mooi is.',
          ],
          why: [
            'Een klein, afgebakend begin houdt de schade van een fout klein, en een weg terug maakt stoppen mogelijk. Zo leer je voordat je alles ervoor inricht.',
            'Een pilotteam krijgt vaak extra begeleiding en is gemotiveerd. Daardoor presteert het beter dan de gewone organisatie straks, en lijkt de uitkomst mooier dan hij in de uitrol zal zijn.',
          ],
          simpler: [
            'Denk aan een proefrit in een auto: kort, op een gekozen route, en je kunt terugkeren. Je huurt hem niet voor een jaar, je voelt eerst even.',
            'Denk aan een proefles bij een sportschool waar de trainer extra zijn best doet. Je vindt het geweldig, maar de gewone les is minder persoonlijk.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'choose',
          title: 'Kiezen en verkopen',
          teach: [
            'Twijfel je of een project in fases of in rondes moet? Vraag: “Hoe zeker zijn we van hoe de oplossing eruitziet?” Is die zeker, dan plan je vooraf. Is die onzeker, dan leer je in rondes.',
            'De mensenkant: verkoop geen jargon. Een plantmanager die “scrum” hoort, denkt misschien aan software en chaos. Zeg: “We werken in rondes van twee weken, en elke ronde zie je iets werken op de vloer.” Wil de directie een volledig plan, geef dan de mijlpalenplanning; de rondes zijn hoe het team erheen werkt.',
          ],
          why: [
            'Hoe minder je weet over de oplossing, hoe minder een plan vooraf waard is, want je moet het later toch omgooien. Zekerheid over de oplossing is dus de graadmeter.',
            'Een woord als scrum roept het beeld op van het vakgebied waar het vandaan komt. Een beschrijving van wat je gaat zien past bij het werk van de luisteraar en maakt de werkwijze vanzelf begrijpelijk.',
          ],
          simpler: [
            'Denk aan een puzzel: heb je het plaatje op de doos, dan werk je volgens plan. Heb je geen doos, dan probeer je stukjes en kijk je steeds wat past.',
            'Denk aan een recept uitleggen aan iemand die niet kookt: zeg niet “julienne”, zeg “in dunne reepjes snijden”. Dan snapt hij het meteen.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Agile? We zijn geen softwarebedrijf. We hebben gewoon een planning met datums nodig.”',
      recall: [
        {
          q: 'Een netbeheerder vervangt een MS-station (middenspanningsstation) volgens een vastliggend ontwerp. Wijzigen na de bouw is duur. Welke werkwijze past het best?',
          options: [
            'Rondes van twee weken, met een ontwerp dat steeds bijstuurt op feedback',
            'Een pilot in één wijk en daarna pas het ontwerp vaststellen',
            'Fases op volgorde: ontwerp, bouw, invoering, elk afgetekend',
            'Hybride: korte rondes in de bouw, met een open ontwerp',
          ],
          answer: 'Fases op volgorde: ontwerp, bouw, invoering, elk afgetekend',
          why: 'Het werk is voorspelbaar en moeilijk te veranderen: waterval, met elke fase afgetekend voor de volgende begint. Rondes en een open ontwerp passen bij een onduidelijke oplossing, niet bij een vast ontwerp.',
        },
        {
          q: 'Een team werkt in rondes van twee weken aan een nieuw dashboard voor ploegleiders. Wat moet elke ronde opleveren?',
          options: [
            'Een kort voortgangsrapport voor de stuurgroep',
            'Iets werkends waar gebruikers op reageren',
            'Een herziene mijlpalenplanning',
            'Een afgetekende fase met vaste eisen',
          ],
          answer: 'Iets werkends waar gebruikers op reageren',
          why: 'Een ploegleider die het dashboard zelf gebruikt, ziet meteen dat een cijfer mist. Dat hoor je dan na twee weken en niet na een half jaar. Een rapport of een planning kan hij niet uitproberen.',
        },
        {
          q: 'De directie van een fabriek wil een volledig plan met datums voor een verbeterproject van vier maanden. Jij wilt in rondes werken omdat de oplossing nog open is. Wat is de beste reactie?',
          options: [
            'Je legt uit waarom agile beter is en weigert een volledig plan',
            'Je plant het hele project vooraf op taakniveau en werkt toch in rondes',
            'Je geeft een einddatum zonder tussenmomenten',
            'Je geeft een mijlpalenplanning, met rondes erbinnen om er te komen',
          ],
          answer: 'Je geeft een mijlpalenplanning, met rondes erbinnen om er te komen',
          why: 'De directie krijgt wat ze nodig heeft: mijlpalen en een einddatum. Het team werkt binnen die kaders in rondes. Weigeren schept een conflict; een plan op taakniveau vooraf is schijnzekerheid.',
        },
        {
          kind: 'best',
          q: 'Je twijfelt of een project beter in fases of in rondes kan. Welke vraag is de beste hulp bij die keuze?',
          options: [
            '“Hoe zeker zijn we van hoe de oplossing eruitziet?”',
            '“Hoeveel mensen werken er straks aan het project mee?”',
            '“Hoe lang duurt het project in totaal?”',
            '“Wat verwacht de sponsor van de aanpak?”',
          ],
          answer: '“Hoe zeker zijn we van hoe de oplossing eruitziet?”',
          close: '“Wat verwacht de sponsor van de aanpak?”',
          why: 'Weet je al wat er moet komen, dan kun je het vooraf plannen. Weet je dat nog niet, dan leer je het in rondes. Wat de sponsor verwacht, is de betere vraag als de aanpak al vaststaat en je wilt weten hoe je hem op de hoogte houdt.',
        },
        {
          q: 'Je wilt een nieuwe checklist eerst uitproberen voordat het hele bedrijf ermee werkt: een pilot. Wat spreek je daarover af? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'We proberen het in één regio',
            'We voeren het na die datum meteen overal in',
            'We spreken een einddatum af',
            'We gaan terug naar het oude als het niet werkt',
          ],
          answers: [
            'We proberen het in één regio',
            'We spreken een einddatum af',
            'We gaan terug naar het oude als het niet werkt',
          ],
          why: 'Je wilt leren zonder dat het hele bedrijf er last van heeft. Daarom houd je het klein, spreek je af wanneer het stopt en kun je terug. Of het daarna overal komt, beslis je pas als je de uitkomst kent. Ligt dat nu al vast, dan is het geen proef meer.',
        },
        {
          q: 'Je kiest per project hoe je gaat werken. Koppel elk project aan de werkwijze die er het best bij past.',
          kind: 'match',
          pairs: [
            [
              'Een middenspanningsstation vervangen volgens een vast ontwerp',
              'Waterval: eerst alles ontwerpen, dan pas bouwen',
            ],
            [
              'Een dashboard voor ploegleiders waarvan de cijfers nog onbekend zijn',
              'Agile: korte rondes, en na elke ronde bijsturen',
            ],
            [
              'Een vaste einddatum voor de stuurgroep en een open oplossing',
              'Hybride: vaste mijlpalen, met korte rondes ertussen',
            ],
            [
              'Eerst proberen op één lijn, met een weg terug',
              'Pilot: een kleine proef op één plek',
            ],
          ],
          why: 'Ligt het ontwerp vast, dan kun je alles vooraf plannen. Weet je nog niet wat er moet komen, dan leer je dat in rondes. Is de datum vast en de oplossing open, dan heb je beide nodig. En wil je terug kunnen, begin dan klein.',
        },
      ],
      situation: {
        scene: 'Je zit bij een maker van stalen deuren. De operationeel directeur zegt: “Ik wil een volledig ontwerp van de nieuwe productieplanning voordat we iets veranderen. Geen experimenten op mijn vloer.”',
        ask: 'Hoe reageer je?',
        model: '“Snap ik, je wilt geen chaos op de vloer. Je krijgt een planning met duidelijke mijlpalen en een go/no-go voordat er overal iets live gaat. Om zeker te weten dat het ontwerp werkt, wil ik het eerst twee weken met één team testen, gecontroleerd. Dan beslis jij over de uitrol op basis van wat we gezien hebben.”',
        rubric: [
          'Erkent de zorg van de directeur over de vloer',
          'Biedt mijlpalen en een go/no-go voor controle',
          'Stelt een kleine, gecontroleerde test voor in plaats van jargon',
        ],
        pushback: {
          lines: [
            '“Ik heb vaker ‘pilots’ gezien. Dan wordt mijn vloer een proeftuin en ruimt niemand achteraf op.”',
            '“Als het ontwerp goed is, waarom zou je het dan moeten testen? Doe het werk gewoon vooraf goed.”',
          ],
          model: '“Terecht, een pilot die een puinhoop achterlaat is erger dan geen pilot. Ik ontwerp het gewoon goed. Het punt is om twee aannames te checken voordat we het overal uitrollen: één cel (een kleine groep machines en mensen), vier weken, met een einddatum en een weg terug. Aan het eind beslis jij of het breder gaat.”',
          rubric: [
            'Erkent zijn slechte ervaring en zijn behoefte aan controle',
            'Houdt vast aan het testen van de kernaannames voor de uitrol',
            'Stelt een afgebakende test voor met einddatum en zijn besluit',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wanneer je een project in één keer plant en wanneer in korte rondes.',
      terms: [
        {
          term: 'Waterval',
          def: 'Fases in een vaste volgorde met een vaste scope, voor voorspelbaar werk.',
        },
        {
          term: 'Agile',
          def: 'Werken in korte rondes die elk eindigen met iets waar gebruikers op reageren, met een scope die meebeweegt.',
        },
        {
          term: 'Scrum',
          def: 'De bekendste agile methode, met vaste sprints, een review met gebruikers en een terugblik van het team.',
        },
        {
          term: 'Sprint',
          def: 'Een korte ronde van één tot vier weken die eindigt met iets waar gebruikers op kunnen reageren.',
        },
        {
          term: 'Hybride',
          def: 'Vaste mijlpalen voor de stuurgroep, korte rondes voor het team.',
        },
        {
          term: 'Pilot',
          def: 'Een kleine, afgebakende proef op één plek, met een einddatum en een weg terug.',
        },
      ],
    },
    {
      id: 'pm.plan.network',
      gist: 'Reken het netwerk heen en terug: totale speling is laatste start min vroegste start, en bij speling 0 ligt een activiteit op het kritieke pad.',
      title: 'Rekenen met het netwerk: vroegst, laatst en speling',
      pre: [
        {
          q: 'In een netwerk heeft activiteit D twee voorgangers: B is op zijn vroegst na 5 weken klaar en C na 7 weken. D duurt 2 weken. Wanneer is D op zijn vroegst klaar?',
          options: [
            'Na 9 weken',
            'Na 7 weken',
            'Na 12 weken',
            'Na 14 weken',
          ],
          answer: 'Na 9 weken',
          why: 'D begint pas als beide voorgangers klaar zijn, dus bij het grootste vroegste einde: 7. Daar komt de duur van D bij: 7 + 2 = 9.',
        },
      ],
      parts: [
        {
          id: 'diagram',
          title: 'Het netwerk tekenen',
          teach: [
            'Een metaalbewerker zet drie machines samen in een cel, een groepje machines waar een order in één stroom doorheen gaat. Zo’n klus teken je als netwerkplanning (network diagram): elke activiteit een blokje, met pijlen voor de afhankelijkheden.',
            'De gewoonste relatie is einde-begin (finish-to-start): B begint als A af is. Er zijn ook begin-begin (B begint als A begint) en einde-einde (B kan pas klaar zijn als A klaar is), en soms een wachttijd ertussen (lag), zoals drie dagen uitharden van beton. Met zo’n netwerk reken je het kritieke pad uit, in plaats van het te raden.',
          ],
          why: [
            'Pijlen leggen de volgorde vast die anders in hoofden zit. Zo kun je geen taak vergeten die op een andere wacht, en reken je de gevolgen van een vertraging na.',
            'Niet elk werk hangt op dezelfde manier aan ander werk: soms mag het gelijk starten, soms moet je op de natuur wachten, zoals bij beton. Met de juiste relatie rekent het netwerk de echte volgorde uit.',
          ],
          simpler: [
            'Denk aan een stappenplan voor een driegangendiner, met pijlen naar wat klaar moet zijn voor het volgende. Je ziet in één blik wat waarop wacht.',
            'Denk aan verf op een muur: je moet wachten tot de laag droog is, ook al staan de kwasten klaar. Zo’n wachttijd tussen twee klussen schrijf je expliciet op.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'forward',
          title: 'Heenrekening: hoe vroeg kan het?',
          teach: [
            'De heenrekening (forward pass) gaat van links naar rechts. De vroegste start van de eerste activiteit is 0; het vroegste einde is de vroegste start plus de duur. Heeft een activiteit meer voorgangers, dan neemt ze het grootste vroegste einde ervan, want ze kan pas beginnen als de laatste klaar is.',
            'Het vroegste einde van de laatste activiteit is de kortst mogelijke projectduur. Rekenen in hele weken vanaf 0 houdt het simpel: “eind 7” betekent na 7 weken werk.',
          ],
          why: [
            'Een activiteit met meer voorgangers wacht op de traagste. Daarom telt het grootste einde, niet het gemiddelde: de snelste voorganger helpt niet als de andere nog bezig is.',
            'Je telt de duren langs elke route op. De langste route is de kortst mogelijke tijd voor het hele project, want niets kan sneller dan zijn afhankelijkheden toelaten.',
          ],
          simpler: [
            'Denk aan een taart die pas op tafel komt als zowel de bodem als de room klaar is. Is de bodem snel klaar maar moet de room nog lang staan, dan staat de taart er pas als de room klaar is.',
            'Denk aan een tuinder met tomaten: zaaien, kiemen, groeien, rijpen. Elke stap wacht op de vorige, dus de kortste tijd tot de eerste tomaat is de som van de stappen, hoeveel mensen je er ook bij haalt.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'backward',
          title: 'Terugrekening en totale speling',
          model: { id: 'pm.plan.network.backward', after: 1 },
          teach: [
            'De terugrekening (backward pass) gaat van rechts naar links. Het laatste einde van de laatste activiteit is de projectduur; de laatste start is het laatste einde min de duur. Heeft een activiteit meer opvolgers, dan neem je de kleinste laatste start.',
            'De totale speling (total float) is de laatste start min de vroegste start: zoveel mag een activiteit uitlopen zonder dat de einddatum schuift. Activiteiten met totale speling 0 vormen het kritieke pad.',
          ],
          why: [
            'Van achter naar voren vraag je: wanneer moet dit uiterlijk klaar zijn, zodat de opvolgers nog op tijd starten? De strengste opvolger bepaalt de grens, dus de kleinste laatste start telt.',
            'Het verschil tussen eerste en laatste moment is de ruimte die je hebt. Is die nul, dan kan er geen dag vertraging bij zonder dat het eind opschuift: dat is precies wat kritiek betekent.',
          ],
          simpler: [
            'Denk aan een vlucht die op een vaste tijd vertrekt. Je rekent terug: wanneer moet ik op het station zijn, wanneer van huis? De laatste tijd waarop je nog kunt vertrekken is de laatste start.',
            'Denk aan de deadline voor een belastingaangifte: je kunt vandaag beginnen of op de laatste dag waarop het nog net op tijd afkomt. Het verschil is je speling. Begin je op de laatste dag, dan is er niets meer over.',
          ],
          example: {
            kind: 'faded',
            text: 'Een metaalbewerker zet drie machines bij elkaar in een cel. Activiteiten: A celontwerp, 2 weken; B machines verplaatsen, 3 weken, na A; C operators trainen, 2 weken, na A; D proefproductie, 1 week, na B en C.\n\nHeenrekening: A van 0 tot 2, B van 2 tot 5, C van 2 tot 4; D begint op 5 en eindigt op 6.',
            ask: 'Wat geeft de terugrekening, wat is de totale speling van C, en wat is het kritieke pad?',
            reveal: 'Terug vanaf 6: D laatste start 5. B laatste einde 5, laatste start 2. C laatste einde 5, laatste start 3. A laatste einde 2, laatste start 0.\n\nTotale speling van C = 3 − 2 = 1 week; de vrije speling is ook 1, want D begint pas op 5. Het kritieke pad is A-B-D, 6 weken. De trainer mag dus een week uitlopen, de verhuizers niet.',
          },
          ask: [
            'r0',
            'r1',
            'r5',
          ],
        },
        {
          id: 'free',
          title: 'Vrije en gedeelde speling',
          teach: [
            'Vrije speling (free float) is strenger: zoveel mag een activiteit uitlopen zonder dat de volgende activiteit later kan beginnen. Totale speling wordt vaak gedeeld door een hele keten; gebruikt de eerste taak hem op, dan heeft de rest niets meer.',
            'Daarom zeg je tegen een eigenaar niet “je hebt drie weken speling” als die drie weken ook van de taak na hem zijn.',
          ],
          why: [
            'Totale speling meet de ruimte tot de einddatum, vrije speling de ruimte tot de buurman. Taken in een keten hebben dezelfde ruimte tot het eind, en wie die gebruikt, laat minder over.',
            'Wie hoort dat hij speling heeft, plant minder zorgvuldig. Een collega verderop in de keten heeft dezelfde weken nodig, en dan heeft de keten opeens geen ruimte meer.',
          ],
          simpler: [
            'Denk aan twee collega’s die één pot reservegeld delen. Pakt de eerste ervan, dan heeft de tweede minder. Zo delen taken in een keten één pot speling.',
            'Denk aan een parkeerplek voor twee auto’s: parkeert de eerste breed, dan past de tweede niet. Wie speling gebruikt, haalt ruimte weg bij de volgende.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'check',
          title: 'De software controleren',
          teach: [
            'In de praktijk rekent software als MS Project (planningssoftware van Microsoft) dit voor je uit. Jouw werk is controleren of de logica klopt: taken zonder voorganger of opvolger (bungelende taken), vaste datums die de logica overschrijven, en vergeten stappen buiten het team.',
            'Experts verschillen over hoeveel detail zinvol is: honderden taken geven schijnprecisie. Scherpe vraag aan de planner: “Welke drie taken buiten het kritieke pad hebben de minste speling?”',
          ],
          why: [
            'Software rekent alleen met wat je invoert. Een taak zonder pijl of met een vaste datum levert een mooi pad op dat niet klopt, en daar waarschuwt het programma niet voor.',
            'Hoe meer taken, hoe meer plekken waar iets kan ontbreken en hoe minder iemand het geheel overziet. Taken die bijna kritiek zijn, schuiven bij een kleine vertraging zo mee in het pad.',
          ],
          simpler: [
            'Denk aan een rekenmachine: hij rekent perfect, maar tik je een verkeerd getal in, dan krijg je netjes een verkeerd antwoord. De som klopt, de invoer niet.',
            'Denk aan een stapel borden op een dienblad: niet alleen het bovenste dreigt te vallen, ook de borden net eronder staan bijna op de rand.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Volgens MS Project hebben we nog twee weken speling. Welke taak eigenlijk?”',
      recall: [
        {
          q: 'Taak A duurt 3 weken. Daarna starten B (9 weken) en C (4 weken) tegelijk. D (6 weken) begint pas als B en C allebei klaar zijn. Hoeveel weken kan C uitlopen zonder dat het project later klaar is, dus hoeveel speling heeft C?',
          options: [
            '5 weken',
            '8 weken',
            '11 weken',
            '13 weken',
          ],
          answer: '5 weken',
          why: 'D wacht op B, en die duurt 9 weken. C is al na 4 weken klaar en kan dus 9 − 4 = 5 weken uitlopen. A en D duren voor beide even lang, dus die maken geen verschil.',
          hint: 'Hoeveel ruimte heeft de keten via C vergeleken met de langste?',
        },
        {
          q: 'Speling is hoeveel een taak kan uitlopen voordat het hele project later klaar is. In je planning heeft taak F een speling van 0. De planner wil F een week later starten, omdat de teamleider vakantie heeft. Wat betekent dat voor het project?',
          hint: 'Stel dat F een week later klaar is. Volg de keten tot het einde: wat gebeurt daar?',
          options: [
            'De einddatum blijft gelijk: speling 0 betekent dat F onafhankelijk is',
            'De einddatum blijft gelijk, tenzij F ook langer duurt dan gepland',
            'De einddatum schuift een week op, tenzij je elders een week wint',
            'Het blijft bij F; de taken na F worden er niet door geraakt',
          ],
          answer: 'De einddatum schuift een week op, tenzij je elders een week wint',
          why: 'Speling 0 betekent dat er geen dag ruimte is: de volgende taak wacht op F, en zo door tot het eind. Begint F een week later, dan is alles een week later. Dat voorkom je alleen door een andere taak in die rij korter te maken.',
        },
        {
          q: 'Twee taken na elkaar mogen samen 3 weken uitlopen voordat het project later klaar is: hun speling. De eerste taak loopt twee weken uit. De eigenaar van de tweede denkt dat hij nog drie weken speling heeft. Wat zeg je?',
          options: [
            'Hij heeft gelijk: speling is een eigenschap van de taak zelf',
            'Hij heeft geen speling meer: de eerste taak heeft die opgebruikt',
            'De einddatum schuift twee weken, want de tweede taak start nu te laat',
            'Hij heeft nog maar één week: de speling deelt hij met de eerste taak',
          ],
          answer: 'Hij heeft nog maar één week: de speling deelt hij met de eerste taak',
          why: 'De drie weken zijn voor de twee taken samen. De eerste gebruikte er twee, dus er is er nog één over. De einddatum schuift nu nog niet, maar wel als de tweede taak meer dan een week uitloopt. Zeg het hem dus op tijd.',
        },
        {
          q: 'Een planner liet MS Project berekenen welke taken de einddatum bepalen: samen 14 weken. Het programma rekent met de koppelingen en datums die hij zelf invoerde. Jij vertrouwt de uitkomst niet. Wat controleer je eerst?',
          options: [
            'Of de taken ongeveer even lang zijn, zodat de 14 weken redelijk zijn',
            'Of er losse taken zijn, met niets ervoor of erna, en datums die vastgezet zijn',
            'Of de duur van de taken met een beste en slechtste geval is geschat',
            'Of de taken met de minste ruimte een eigenaar hebben',
          ],
          answer: 'Of er losse taken zijn, met niets ervoor of erna, en datums die vastgezet zijn',
          why: 'Hangt een taak nergens aan vast, dan ziet het programma niet dat ander werk erop wacht. Zet iemand een datum vast, dan schuift die taak niet mee als het werk ervoor uitloopt. In beide gevallen klopt de uitkomst niet, hoe goed de rest ook geschat is.',
        },
        {
          q: 'In een planning hangt taak B af van taak A. Dat kan op vier manieren. Koppel elke manier aan wat die betekent.',
          kind: 'match',
          pairs: [
            [
              'Einde-begin',
              'B begint als A af is',
            ],
            [
              'Begin-begin',
              'B begint als A begint',
            ],
            [
              'Einde-einde',
              'B kan pas klaar zijn als A klaar is',
            ],
            [
              'Wachttijd (lag)',
              'Tussen A en B moet eerst tijd verstrijken, zoals beton dat uithardt',
            ],
          ],
          why: 'De meeste taken volgen na elkaar: eerst A af, dan B. Soms kan B al meelopen, of moeten ze samen eindigen. Kies je de verkeerde manier, dan klopt de einddatum niet. En vergeet je dat beton moet uitharden, dan staat iedereen te wachten.',
        },
        {
          q: 'De eigenaar van taak C wil twee weken later beginnen. C heeft 3 weken speling: zoveel mag hij uitlopen voordat het hele project later klaar is. Wat antwoord je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Dat kan, de einddatum schuift dan niet”',
            '“Nee, want C ligt op het kritieke pad”',
            '“Je laatste start ligt 3 weken na je vroegste start”',
            '“Had C geen speling, dan zei ik nee”',
            '“Nee, je vroegste en je laatste start zijn gelijk”',
          ],
          answers: [
            '“Dat kan, de einddatum schuift dan niet”',
            '“Je laatste start ligt 3 weken na je vroegste start”',
            '“Had C geen speling, dan zei ik nee”',
          ],
          why: 'C mag tot drie weken later beginnen zonder gevolg voor het eind. Dat is het verschil tussen de vroegste en de laatste start. Taken op het kritieke pad, de langste keten van taken, hebben die ruimte niet: hun speling is 0. Daar hoort C dus niet bij.',
        },
        {
          q: 'Activiteit E heeft twee voorgangers: F is op zijn vroegst na 6 weken klaar en G na 8 weken. E duurt 3 weken. Wanneer is E op zijn vroegst klaar?',
          options: [
            'Na 9 weken',
            'Na 11 weken',
            'Na 14 weken',
            'Na 17 weken',
          ],
          answer: 'Na 11 weken',
          why: 'E begint pas als de laatste voorganger klaar is, na 8 weken, en duurt dan 3 weken: 11. Na 9 weken tel je de kortste voorganger mee, na 14 weken beide voorgangers bij elkaar.',
        },
      ],
      situation: {
        scene: 'Metaalbewerker, celproject. De planner laat in MS Project zien dat het project “nog vier weken speling” heeft en wil dat aan de directeur melden. Jij ziet dat de training van de operators geen opvolger heeft en dat de levering van een nieuwe zaag op een vaste datum staat.',
        ask: 'Wat zeg je tegen de planner?',
        model: '“Mooi dat het netwerk er staat. Twee dingen voordat we het melden: de training hangt los, die moet vóór de proefproductie, en de vaste datum van de zaag overschrijft de logica. Als we die goed koppelen, kan die speling zomaar verdwijnen. Laten we het samen in twintig minuten nalopen, dan melden we een getal waar we achter staan.”',
        rubric: [
          'Waardeert het werk van de planner',
          'Noemt de losse taak en de vaste datum concreet',
          'Stelt voor eerst samen te controleren voordat het naar de directeur gaat',
        ],
        pushback: {
          lines: [
            '“Het pakket rekent het toch uit? Daarvoor hebben we MS Project.”',
            '“De directeur wil vandaag een antwoord. Ik kan niet nog een dag gaan puzzelen.”',
          ],
          model: '“Het pakket rekent goed, maar alleen met de pijlen die wij erin zetten. Een losse taak heeft voor het pakket alle speling van de wereld. Twintig minuten kijken is genoeg; dan meld je vandaag nog, en klopt het volgende week ook.”',
          rubric: [
            'Legt uit dat software alleen de ingevoerde logica rekent',
            'Houdt de controle kort en concreet',
            'Respecteert de deadline van de planner',
          ],
        },
      },
      sayIt: 'Leg een collega in 60 seconden uit hoe de heenrekening en de terugrekening werken en wat totale speling zegt.',
      terms: [
        {
          term: 'Netwerkplanning',
          def: 'Planning met activiteiten als blokjes en pijlen voor de afhankelijkheden, waarmee je het kritieke pad uitrekent.',
        },
        {
          term: 'Heenrekening',
          def: 'Van begin naar eind rekenen: vroegste start en vroegste einde per activiteit.',
        },
        {
          term: 'Terugrekening',
          def: 'Van eind naar begin rekenen: laatste einde en laatste start per activiteit.',
        },
        {
          term: 'Totale speling',
          def: 'Laatste start min vroegste start: hoeveel een activiteit mag uitlopen zonder dat de einddatum schuift.',
        },
        {
          term: 'Vrije speling',
          def: 'Hoeveel een activiteit mag uitlopen zonder dat de volgende activiteit later kan beginnen.',
        },
      ],
    },
    {
      id: 'pm.plan.compress',
      gist: 'Versnel alleen op het kritieke pad: crashing kost geld, fast-tracking kost risico; kies de goedkoopste per gewonnen week en volg de mijlpaaltrend.',
      title: 'Versnellen en de planning bewaken',
      pre: [
        {
          q: 'Je wilt twee weken winnen door de training van de operators te laten beginnen terwijl de machine nog wordt aangepast. Wat betaal je daar vooral voor?',
          options: [
            'Extra geld voor overwerk en extra monteurs aan de machine',
            'Risico op dubbel werk als de machine nog verandert',
            'Een langer kritiek pad, omdat twee taken tegelijk lopen',
            'Niets: de volgorde verandert, de inhoud niet',
          ],
          answer: 'Risico op dubbel werk als de machine nog verandert',
          why: 'Overlappen heet fast-tracking en kost vooral risico: verandert de machine nog, dan moet je de training deels overdoen. Extra geld hoort bij crashing.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee manieren om te versnellen',
          model: { id: 'pm.plan.compress.two', after: 1 },
          teach: [
            'De voorbereiding van een verhuizing van een verpakkingslijn duurt 20 weken, maar de zomerstop begint al over 17. Je moet drie weken winnen. Je hebt dan twee klassieke knoppen, allebei alleen zinvol op het kritieke pad. Crashing: extra mensen, overwerk of geld inzetten om een activiteit korter te maken. Fast-tracking: activiteiten die na elkaar gepland stonden deels tegelijk doen.',
            'Crashing kost vooral geld. Fast-tracking kost vooral risico, want je begint aan iets voordat de input definitief is. Bijvoorbeeld de operators al trainen terwijl de laatste aanpassingen aan de machine nog lopen, of een onderdeel bestellen voordat de tekening vastligt. Vraag daarom altijd: “Wat moet er opnieuw als de input nog verandert, en wat kost dat?”',
          ],
          why: [
            'Winst op het kritieke pad kan op twee manieren: sneller werken of eerder beginnen. Sneller werken kost mensen en geld; eerder beginnen kost zekerheid, omdat je bouwt op iets wat nog kan veranderen.',
            'Verandert de input nadat je begon, dan is het werk dat erop gebouwd is voor niets en moet het opnieuw. Hoe waarschijnlijker een wijziging, hoe groter de kans dat de winst verdwijnt.',
          ],
          simpler: [
            'Denk aan een dak dat voor de winter dicht moet. Extra dakdekkers inhuren kost geld. Of je begint met de dakpannen terwijl de spanten nog worden aangepast: dat kost risico op dubbel werk.',
            'Denk aan schilderen voordat het stucwerk droog is: het kan, maar scheurt het stucwerk, dan doe je alles opnieuw. Eerder beginnen werkt alleen als de ondergrond niet meer verandert.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'cheapest',
          title: 'De goedkoopste week kiezen',
          teach: [
            'Bij crashing kies je de activiteit die per gewonnen week het minst kost, en je let op het moment dat een andere keten kritiek wordt. Daarna moet je op twee ketens tegelijk winnen, dus wordt elke week duurder.',
            'De wet van Brooks (Fred Brooks, The Mythical Man-Month, 1975) waarschuwt: mensen toevoegen aan een softwareproject dat achterloopt, maakt het later, door inwerken en afstemmen. Hij schreef het over software, maar velen zien hetzelfde effect bij ander kenniswerk.',
          ],
          why: [
            'Winst op het kritieke pad maakt andere ketens relatief langer. Zodra een tweede keten even lang wordt, helpt korter maken van één keten niet meer: beide moeten korter.',
            'Een nieuwe collega moet eerst leren hoe het werk loopt en vraagt aandacht van de mensen die al bezig zijn. Dat kost tijd voordat hij iets oplevert, en meer mensen betekent meer afstemming.',
          ],
          simpler: [
            'Denk aan twee schoonmakers die samen een huis opleveren: de oplevering is wanneer de langzaamste klaar is. Help je de langzaamste, dan wordt op een gegeven moment de ander de langzaamste en moet je beiden helpen.',
            'Denk aan een bouwploeg die achterloopt. Haal je er een extra timmerman bij die het project niet kent, dan kost dat de eerste dagen juist tijd: hij moet leren waar alles ligt en loopt de anderen in de weg.',
          ],
          example: {
            kind: 'faded',
            text: 'Een levensmiddelenfabriek verhuist een verpakkingslijn tijdens de zomerstop. Alle voorbereiding (tekeningen, bestellen, voormontage) moet klaar zijn als de stop begint, over 17 weken, maar het kritieke pad van die voorbereiding is 20 weken. Een parallelle keten, de elektra, heeft 2 weken speling.\n\nOpties: de installatieploeg uitbreiden, 2 weken winst voor € 12.000; een extra trainer, 1 week winst voor € 3.000; de transportband bestellen vóór de laatste tekeningrevisie, 2 weken winst zonder extra geld, maar bij een wijziging moet de band worden aangepast.',
            ask: 'Welke combinatie haalt 3 weken, en waar let je op?',
            reveal: 'Eerst de goedkoopste week: de trainer, 1 week voor € 3.000. Dan nog 2 weken: de installatieploeg (€ 12.000) of vooruit bestellen (geen geld, wel risico).\n\nLet op de elektra: die keten duurt 20 − 2 = 18 weken. Is het kritieke pad 17 weken, dan wordt de elektra met 18 weken het nieuwe kritieke pad, dus ook die moet een week korter. Vraag de engineer hoe groot de kans op een tekeningwijziging is voordat je vooruit bestelt.',
          },
          ask: [
            'r1',
            'r2',
            'r6',
          ],
        },
        {
          id: 'baseline',
          title: 'De planning bewaken',
          teach: [
            'De basisplanning (schedule baseline) is de goedgekeurde planning waartegen je afwijkingen meet. Je verschuift haar niet bij elke tegenvaller; je laat het verschil zien en past haar alleen aan na een besluit, zoals een goedgekeurde wijziging.',
            'Een mijlpaaltrendanalyse (milestone trend analysis) maakt het verloop zichtbaar: per rapportagedatum zet je de verwachte datum van elke mijlpaal uit. Een lijn die steeds stijgt, is een vroeg alarm, ook als niemand “rood” meldt.',
          ],
          why: [
            'Zonder vast referentiepunt kun je vertraging wegplannen: schuif je de planning elke keer mee, dan lijkt alles op schema. De basisplanning laat zien hoeveel het echt is geschoven.',
            'Een afwijking van een week lijkt klein, maar vier keer achter elkaar wijst op een oorzaak die niet verdwijnt. De trend toont zo’n patroon, een losse rapportage niet.',
          ],
          simpler: [
            'Denk aan een competitie waarin elke uitgestelde wedstrijd gewoon een nieuwe datum in het schema krijgt. Na een tijd lijkt alles nog op schema. Bewaar je het oorspronkelijke speelschema, dan zie je hoeveel er is opgeschoven.',
            'Denk aan een weegschaal waar het getal elke week wat hoger staat. Een enkele week is ruis; een lijn die steeds stijgt, vertelt je dat er iets structureels speelt.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'scope',
          title: 'De derde knop',
          teach: [
            'Experts verschillen over versnellen. Sommigen zeggen: liever eerlijk de datum verschuiven dan een uitgeput team. Anderen: een vaste datum, zoals een productiestop of het seizoen, rechtvaardigt veel.',
            'De derde knop vergeten mensen: scope verkleinen. Scherpe vraag aan de sponsor: “Wat is belangrijker: de datum, de volledige scope of het budget? Twee kunnen we vasthouden.”',
          ],
          why: [
            'Een uitgeput team maakt meer fouten en gaat vaker weg, dus winst op de planning betaal je later terug. Een datum die niet kan schuiven, zoals een stop, heeft een vaste prijs als je hem mist.',
            'Tijd, scope en budget hangen aan elkaar: zet je er twee vast, dan moet de derde meebewegen. Wie alleen aan tijd en geld denkt, vergeet dat minder werk ook een uitweg is.',
          ],
          simpler: [
            'Denk aan een drukkerij die een verkiezingsfolder voor een vaste verkiezingsdatum moet leveren. Een gemiste dag is daar niets waard, dus nachtwerk is te verdedigen. Zonder vaste datum is het slimmer de datum te schuiven dan het team uit te putten.',
            'Denk aan een koffer met vaste afmetingen: je neemt mee wat erin past. Wil je meer, dan neem je een grotere koffer (budget), pak je langer in (tijd) of laat je iets thuis (scope).',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Zet er gewoon twee man extra op, dan zijn we zo klaar.”',
      recall: [
        {
          q: 'Je bouwt een nieuwe productielijn. De voorbereiding duurt 20 weken, maar over 17 weken begint de zomerstop. Je kunt taken deels tegelijk doen (fast-tracking) of extra mensen en geld inzetten (crashing). Welke maatregel is fast-tracking?',
          options: [
            'De transportband bestellen vóór de laatste tekeningrevisie',
            'Een extra trainer inzetten bij de operators van de nieuwe lijn',
            'De installatieploeg uitbreiden met twee extra monteurs',
            'Overwerk inplannen voor de monteurs op het kritieke pad',
          ],
          answer: 'De transportband bestellen vóór de laatste tekeningrevisie',
          why: 'Fast-tracking is activiteiten deels tegelijk doen: bestellen terwijl de tekening nog wijzigt. Een trainer, extra monteurs en overwerk zijn crashing: ze kosten vooral geld.',
        },
        {
          q: 'Je project moet 1 week korter. Elke optie neem je helemaal of niet: X maakt een taak op de langste keten 3 weken korter voor € 15.000. Y een andere taak daarop 1 week voor € 6.000. Z een taak daarbuiten 1 week voor € 2.000. Wat betaal je minstens?',
          options: [
            '€ 2.000',
            '€ 5.000',
            '€ 6.000',
            '€ 8.000',
          ],
          answer: '€ 6.000',
          why: 'Z ligt niet op de langste keten en verschuift het einde dus niet. Y wint de week voor € 6.000. X lijkt per week goedkoper (€ 5.000), maar kun je alleen helemaal kopen, voor € 15.000.',
          hint: 'Welke opties verschuiven de einddatum eigenlijk?',
        },
        {
          q: 'Een softwareproject loopt twee maanden achter. De manager wil vier ontwikkelaars toevoegen om de datum te halen. Zij kennen het project nog niet. Wat is het meest waarschijnlijke gevolg?',
          hint: 'Bedenk wat er gebeurt in de eerste weken nadat de vier binnenkomen.',
          options: [
            'Een kleiner effect dan verwacht, want de nieuwe mensen werken parallel',
            'Hetzelfde tempo, want de inwerktijd valt weg tegen hun extra uren',
            'Een latere oplevering, door het inwerken en het extra overleg',
            'Een snellere oplevering, als ze aan het kritieke pad werken',
          ],
          answer: 'Een latere oplevering, door het inwerken en het extra overleg',
          why: 'De ervaren mensen moeten de nieuwe inwerken en komen zelf minder aan het werk toe. En met meer mensen is er meer af te stemmen. Dat heet de wet van Brooks: mensen toevoegen aan een laat softwareproject maakt het later.',
        },
        {
          q: 'De start van een pilot is nu vier rapporten op rij een week opgeschoven. Er was telkens een andere reden. Het team meldt “groen”, want de einddatum van het project is nog haalbaar. Wat doe je met het rapport?',
          hint: 'Vraag je af wat vier rapporten op rij zeggen dat één rapport niet kan.',
          options: [
            'Groen laten, en de einddatum goed in de gaten houden',
            'Groen laten, en de pilot twee weken extra ruimte geven',
            'Oranje maken, en het team aan de eerste startdatum houden',
            'Oranje maken, en zoeken naar wat er achter de redenen zit',
          ],
          answer: 'Oranje maken, en zoeken naar wat er achter de redenen zit',
          why: 'Eén keer een week later kan pech zijn. Vier keer op rij heeft een oorzaak die er nog is, wat de reden per keer ook was. Extra ruimte geven past als je die oorzaak kent; nu schuift hij gewoon verder op. Zo’n overzicht van verwachte datums heet een mijlpaaltrendanalyse.',
        },
        {
          q: 'Een sponsor wil een vaste datum én de volledige scope én het oorspronkelijke budget, terwijl de planning drie weken te lang is. Wat is de beste reactie?',
          options: [
            'Je vraagt welke van de drie mag schuiven, want samen past het niet',
            'Je laat het team overwerken en kijkt na een maand of het lukt',
            'Je kiest zelf een latere datum, want kwaliteit gaat voor',
            'Je vraagt geld voor extra mensen, zodat de datum blijft staan',
          ],
          answer: 'Je vraagt welke van de drie mag schuiven, want samen past het niet',
          why: 'Tijd, scope en budget hangen aan elkaar: twee kun je vasthouden, de derde moet bewegen. Welke dat is, kiest de sponsor en niet jij. Extra mensen kosten geld, dus dan schuift het budget. Een maand proberen maakt de keuze alleen later.',
        },
        {
          q: 'Je wilt een week winnen door ergens extra mensen of geld in te zetten. Waar let je op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Dat de activiteit op het kritieke pad ligt',
            'Dat je de goedkoopste week pakt, ook buiten het kritieke pad',
            'Dat je de activiteit kiest die per gewonnen week het minst kost',
            'Dat extra mensen op een achterlopend kenniswerkproject het direct sneller maken',
            'Of een andere keten van taken daardoor de langste wordt',
          ],
          answers: [
            'Dat de activiteit op het kritieke pad ligt',
            'Dat je de activiteit kiest die per gewonnen week het minst kost',
            'Of een andere keten van taken daardoor de langste wordt',
          ],
          why: 'Alleen winst op de langste keten brengt het einde dichterbij, en daar kies je de goedkoopste week. Kijk of een andere keten dan de langste wordt. Meer mensen op kenniswerk dat achterloopt kan juist vertragen.',
        },
        {
          q: 'Je project dreigt te laat klaar te zijn. Drie van deze maatregelen maken het korter, en met één volg je of het de goede kant op gaat. Koppel elke maatregel aan zijn naam.',
          kind: 'match',
          pairs: [
            [
              'Twee extra monteurs zetten op de taken die de einddatum bepalen',
              'Crashing',
            ],
            [
              'De transportband bestellen voordat de tekening definitief is',
              'Fast-tracking',
            ],
            [
              'Een deel van de scope naar een vervolg schuiven',
              'Scope verkleinen',
            ],
            [
              'Bij elke rapportage de verwachte datum van een mijlpaal bijhouden',
              'Trendanalyse',
            ],
          ],
          why: 'Crashing kost geld. Fast-tracking kost risico: verandert de tekening nog, dan heb je de verkeerde transportband besteld. Minder doen kost een deel van het resultaat. Aan de trend zie je of de ingreep genoeg was.',
        },
      ],
      situation: {
        scene: 'Levensmiddelenfabriek, lijnverhuizing in de zomerstop. Het kritieke pad loopt drie weken uit. De plantmanager zegt in de stuurgroep: “Zet er twee extra monteurs op en begin gewoon alvast met bouwen, de tekeningen komen wel.”',
        ask: 'Hoe reageer je?',
        model: '“Ik snap de druk, de zomerstop schuift niet. Twee extra monteurs helpen alleen op het kritieke pad, en pas na een paar dagen inwerken; dat levert misschien twee weken op, voor zo’n € 12.000. Bouwen zonder definitieve tekening kan tijd schelen, maar kost dubbel werk als er nog iets wijzigt. Mijn voorstel: de goedkoopste week eerst, de tekeningen deze week bevriezen, en anders één bouwdeel na de stop.”',
        rubric: [
          'Erkent de vaste datum',
          'Benoemt kosten en risico van crashing en fast-tracking',
          'Biedt een combinatie en een terugvaloptie met minder scope',
        ],
        pushback: {
          lines: [
            '“Ik hoor alleen bezwaren. Ik wil een oplossing, geen lijstje risico’s.”',
            '“Die tekeningen zijn al drie keer ‘bijna klaar’ geweest. Wachten is geen optie.”',
          ],
          model: '“De oplossing ligt er: met de extra trainer en de installatieploeg winnen we drie weken op het kritieke pad, voor € 15.000, plus één week op de elektra, want anders wordt die keten het kritieke pad. Zijn de tekeningen vrijdag niet bevroren, dan bouwen we het eenvoudigste deel alvast en de rest na de stop. Dan kiest u nu tussen twee concrete routes.”',
          rubric: [
            'Komt met een concreet voorstel met getallen',
            'Maakt een harde voorwaarde met een datum',
            'Laat de sponsor kiezen tussen twee routes',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden het verschil uit tussen crashing en fast-tracking, met de prijs van elk.',
      terms: [
        {
          term: 'Crashing',
          def: 'Een activiteit korter maken met extra mensen, overwerk of geld; kost vooral geld.',
        },
        {
          term: 'Fast-tracking',
          def: 'Activiteiten die na elkaar gepland stonden deels tegelijk doen; kost vooral risico op dubbel werk.',
        },
        {
          term: 'Wet van Brooks',
          def: 'Mensen toevoegen aan een achterlopend softwareproject maakt het later, door inwerken en afstemmen (Brooks, 1975).',
        },
        {
          term: 'Basisplanning',
          def: 'De goedgekeurde planning waartegen je afwijkingen meet; alleen aangepast na een besluit.',
        },
        {
          term: 'Mijlpaaltrendanalyse',
          def: 'Grafiek met per rapportagedatum de verwachte datum van elke mijlpaal; een stijgende lijn is een vroeg alarm.',
        },
      ],
    },
    {
      id: 'pm.plan.estimate',
      gist: 'Geef een bandbreedte, geen punt: het PERT-gemiddelde is (O + 4M + P) / 6, en uren inspanning zijn nog geen doorlooptijd.',
      title: 'Eerlijk schatten',
      pre: [
        {
          q: 'Een teamlid zegt dat een taak 5 dagen kost. Hij beschrijft hoe het gaat als alles meezit. Wat is volgens het onderzoek naar de planning fallacy (de neiging om tijd te onderschatten) het meest waarschijnlijk?',
          options: [
            'Het kost ongeveer 5 dagen, want hij kent het werk',
            'Het is sneller klaar, want ervaren mensen schatten voorzichtig',
            'Het duurt merkbaar langer dan 5 dagen',
            'Het hangt vooral af van zijn ervaring met schatten',
          ],
          answer: 'Het duurt merkbaar langer dan 5 dagen',
          why: 'Mensen zien het werk soepel lopen en vergeten het wachten op anderen en hun gewone werk; daardoor duurt het meestal merkbaar langer dan geschat.',
        },
      ],
      parts: [
        {
          id: 'range',
          title: 'Een bandbreedte, geen punt',
          model: { id: 'pm.plan.estimate.range', after: 1 },
          teach: [
            'Een onderhoudsengineer zegt: “Die data-analyse kost drie dagen.” Eén getal klinkt zeker, maar dat is het niet. Geef een bandbreedte (range), geen punt: “zes tot tien weken” is eerlijker dan “acht weken”, en laat zien waar de onzekerheid zit.',
            'Een driepuntsschatting vraagt drie getallen: optimistisch (O, alles zit mee), meest waarschijnlijk (M, een gewone gang van zaken) en pessimistisch (P, het zit tegen). Het PERT-gemiddelde (Program Evaluation and Review Technique), uit 1958, is (O + 4M + P) / 6. Voor O = 4, M = 6, P = 14 dagen geeft dat 7 dagen, meer dan de “meest waarschijnlijke” 6, omdat er veel meer mis kan gaan dan meezitten.',
          ],
          why: [
            'Een punt verbergt hoe breed de onzekerheid is. Twee mensen die allebei “acht weken” zeggen, kunnen er heel anders over denken: de een zeker, de ander hopend. Een bandbreedte maakt dat verschil zichtbaar.',
            'Het pessimistische geval ligt verder van het gewone dan het optimistische: een taak kan niet minder dan niets kosten, maar wel veel langer duren. Die verre P trekt het gemiddelde omhoog.',
          ],
          simpler: [
            'Denk aan een pizzabezorger die zegt: “gauw”. Dat zegt niets. “Als het meezit snel, bij een open brug later” laat zien waar de onzekerheid zit en wat je kunt verwachten.',
            'Denk aan de weg naar je werk: op een goede dag ben je er snel, meestal iets later, op een dag met een ongeluk veel later. Dat late geval trekt je gemiddelde omhoog; de snelle dag kan nooit veel sneller zijn.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'fallacy',
          title: 'Waarom we te laag schatten',
          teach: [
            'In een onderzoek van Buehler, Griffin en Ross uit 1994 dachten studenten hun scriptie in zo’n 34 dagen af te hebben; gemiddeld duurde het 56. Kahneman en Tversky gaven die neiging in 1979 een naam: de planning fallacy, tijd onderschatten door uit te gaan van het beste geval.',
            'Mensen zien het werk soepel lopen, vergeten het wachten op anderen en hun gewone baan. Een remedie: vraag hoe lang vergelijkbare klussen echt duurden, niet hoe lang deze zou moeten duren.\n\nHet bekendste voorbeeld staat in Sydney. Het operahuis zou in 1963 klaar zijn voor zo’n 7 miljoen Australische dollar. Het ging open in oktober 1973 en had toen 102 miljoen gekost.',
          ],
          why: [
            'Bij het schatten stel je je het werk voor als een soepel verhaal. Wachten, storingen en andere taken horen niet in dat verhaal, dus ze ontbreken in je schatting.',
            'Hoe vergelijkbare klussen echt verliepen, bevat alle tegenvallers al: ze zijn gebeurd. Je eigen plan bevat ze nog niet, omdat je ze niet kunt voorzien.',
          ],
          simpler: [
            'Denk aan hoe lang je over een bezoek aan een vriend denkt te doen: je telt alleen de rit, niet het zoeken naar het huisnummer en het koffiedrinken. Zo vergeet een schatting wat rond het werk gebeurt.',
            'Denk aan een kapper die elke klant op de snelste knipbeurt inplant en dan steeds uitloopt. Kijkt hij naar hoe lang klanten vorige week echt zaten, met wassen en praten, dan plant hij eerlijker.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'effort',
          title: 'Uren zijn geen weken',
          teach: [
            'Inspanning (effort) is het aantal uren werk; doorlooptijd (duration) is de kalendertijd tot het af is. Bij klanten zit daar het grote gat: een ploegleider zit “in het project” maar heeft misschien 20% van zijn week vrij.',
            'Vraag: “Hoeveel uur per week kun je hier echt aan besteden?” Reken dan om: 16 uur inspanning bij 4 uur per week is een doorlooptijd van vier weken. Tel vakanties en piekseizoen op bij de doorlooptijd, niet bij de inspanning.',
          ],
          why: [
            'Een uur werk wordt pas een uur kalendertijd als iemand er de hele dag voor vrij is. Heeft hij maar een deel van zijn week, dan spreid je hetzelfde werk over meer weken.',
            'Een vakantie voegt geen uren werk toe, maar haalt wel weken uit de kalender. Daarom hoort ze bij de doorlooptijd: de uren van het werk zelf veranderen niet.',
          ],
          simpler: [
            'Denk aan een boek dat je in een middag zou kunnen lezen. Lees je er maar een paar minuten per avond in, dan ben je er weken mee bezig. Het boek is niet dikker geworden; jouw tijd is kleiner.',
            'Denk aan een opleiding: de lessen zelf duren even lang, maar de schoolvakanties verlengen de tijd tot het diploma. Vakanties voegen geen lesstof toe, ze halen weken uit de kalender.',
          ],
          example: {
            kind: 'worked',
            text: 'Je plant een data-analyse van storingen bij een verpakkingsbedrijf. De onderhoudsengineer zegt: “Drie dagen.” Je vraagt naar het beste en slechtste geval.\n\nBest: 2 dagen, als de export werkt. Slechtst: 10 dagen, want het onderhoudssysteem is gemigreerd (alle data is naar een nieuw systeem overgezet) en de oude data is misschien rommelig.\n\nDe driepuntsschatting voor de data-analyse: (2 + 4 × 3 + 10) / 6 = 4 dagen werk. De engineer kan er naast zijn gewone werk één dag per week aan besteden, dus de doorlooptijd is ongeveer 4 weken, geen 3 dagen. Je zet “data-analyse: 2 tot 10 weken, waarschijnlijk zo’n 4” in de planning en vertelt de sponsor, de manager die het project betaalt, dat je na de eerste export weet aan welke kant het uitkomt.',
            split: 'De driepuntsschatting',
          },
          ask: [
            'r1',
            'r5',
            'c1',
          ],
        },
        {
          id: 'buffer',
          title: 'Eén zichtbare buffer',
          teach: [
            'Een buffer is reservetijd voor wat misgaat. Zet niet stiekem in elke taak wat extra; die ruimte wordt toch opgemaakt. De wet van Parkinson (1955): werk dijt uit tot de beschikbare tijd vol is. Goldratt (1997), een bedrijfskundige, noemde pas vlak voor de deadline beginnen het “studentensyndroom”.',
            'Zet één zichtbare buffer aan het eind van het project of voor een harde mijlpaal (milestone, een vaste datum die ertoe doet), en kijk hoe snel die opraakt. Een buffer die na een kwart van het project half op is, is een vroeg signaal.',
          ],
          why: [
            'Wie meer tijd heeft dan nodig, gebruikt die ook: hij begint later of werkt rustiger. Een verborgen marge in elke taak verdwijnt dus in het werk, ook als het eerder af had gekund.',
            'Een buffer die iedereen ziet, kun je afmeten aan de voortgang. Raakt hij sneller op dan het werk vordert, dan weet je vroeg dat het project achterloopt, terwijl er nog tijd is om bij te sturen.',
          ],
          simpler: [
            'Denk aan een student met een deadline over een paar weken: hij begint in de laatste week, want de ruimte lijkt er. De tijd die je vooraf extra geeft, wordt verbruikt.',
            'Denk aan een regenton op een camping waar iedereen kan zien hoeveel er nog in zit. Loopt hij sneller leeg dan het seizoen vordert, dan weet je dat vroeg, terwijl je nog kunt bijsturen.',
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
        {
          id: 'people',
          title: 'Zo vraag je naar een schatting',
          teach: [
            'De mensenkant. Als een engineer bij de klant zegt “twee weken”, ga dan niet in discussie. Vraag: “Wat is het beste geval? En wat zou het langer kunnen maken?” Dan geeft hij de bandbreedte zelf.',
            'Moet jij iets schatten wat je niet weet, zeg dat en geef een bandbreedte plus wat hem kleiner maakt: “Vier tot acht weken. Na de datacheck in week 2 kan ik het scherper zeggen.” Experts verschillen over bandbreedtes aan een directie; de meesten geven de bandbreedte plus de datum waarvoor ze tekenen.',
          ],
          why: [
            'Wie tegengesproken wordt, gaat zijn getal vaak verdedigen. Wie naar zijn beste en slechtste geval wordt gevraagd, denkt zelf na over wat misgaat en komt zo vanzelf bij een eerlijker getal.',
            'Een bandbreedte met een datum waarop ze smaller wordt, is eerlijk over wat je niet weet en laat zien hoe je het gaat weten. Zo kan een directie plannen zonder dat jij schijnzekerheid belooft.',
          ],
          simpler: [
            'Denk aan een monteur die zegt: “dat is zo gepiept”. Zeg je niet dat dat niet kan, maar vraag je: “en als er een onderdeel ontbreekt?”, dan noemt hij zelf de lange variant.',
            'Denk aan een arts die zegt: “het herstel duurt waarschijnlijk enkele weken; na de scan kan ik preciezer zijn”. Je weet wat je kunt plannen en wanneer je meer weet.',
          ],
          ask: [
            'r3',
            'r7',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat is hooguit twee dagen werk. Doe ik volgende week wel even.”',
      recall: [
        {
          q: 'Je schat het opschonen van leveranciersgegevens: op zijn best 5 dagen, waarschijnlijk 8, op zijn slechtst 23. In het PERT-gemiddelde telt het waarschijnlijke geval vier keer mee en de andere twee één keer. Op hoeveel dagen kom je?',
          options: [
            '6 dagen',
            '8 dagen',
            '10 dagen',
            '12 dagen',
          ],
          answer: '10 dagen',
          why: '(5 + 4 × 8 + 23) / 6 = 60 / 6 = 10 dagen. Dat is meer dan de waarschijnlijke 8, omdat het veel meer kan tegenvallen (15 dagen) dan meevallen (3 dagen).',
          hint: 'Het meest waarschijnlijke getal telt zwaarder dan de andere twee.',
        },
        {
          q: 'Een ploegleider moet 40 uur werk voor je project doen en kan er 5 uur per week aan besteden. In die periode valt één week vakantie. Wat is de doorlooptijd?',
          options: [
            '2 weken',
            '7 weken',
            '8 weken',
            '9 weken',
          ],
          answer: '9 weken',
          why: 'Inspanning gedeeld door de uren per week geeft 40 / 5 = 8 weken werk. De vakantieweek tel je bij de doorlooptijd op, niet bij de inspanning: 9 weken.',
          hint: 'Reken met de uren die iemand per week echt heeft.',
        },
        {
          q: 'Een teamlid wil in elke taak 20% extra tijd opnemen “voor de zekerheid”. Jij wilt liever één zichtbare buffer aan het eind. Wat is je sterkste argument?',
          options: [
            'Reserve in een taak wordt meestal opgemaakt, ook als het eerder kon',
            'Zo kun je de sponsor een kortere einddatum beloven zonder risico',
            'Dan hoeft niemand meer een bandbreedte te schatten voor zijn eigen taak',
            'Een buffer aan het eind telt niet mee in de doorlooptijd',
          ],
          answer: 'Reserve in een taak wordt meestal opgemaakt, ook als het eerder kon',
          why: 'Wie extra tijd heeft, begint vaak later of blijft er langer aan werken. Dan is die tijd op, ook als er niets tegenzat. Een buffer aan het eind ziet iedereen, en je gebruikt hem waar het echt nodig is. Hij telt wel gewoon mee in de doorlooptijd.',
        },
        {
          q: 'De sponsor vraagt op dag één hoe lang de data-analyse duurt. Je weet nog niet hoe goed de data is. Wat is het beste antwoord?',
          options: [
            '“Vier weken.” Een getal geeft hem houvast en je stuurt later bij',
            '“Dat weet ik pas na de analyse, dus ik kan nu niets zeggen”',
            '“Vier tot acht weken; na de datacheck in week 2 weet ik meer”',
            '“Ongeveer zes weken, zoals bij het vorige project”',
          ],
          answer: '“Vier tot acht weken; na de datacheck in week 2 weet ik meer”',
          why: 'Je bent eerlijk over wat je nog niet weet, en hij weet wanneer hij meer hoort. Zeg je “vier weken”, dan onthoudt hij dat als belofte. En “ik weet het niet” helpt hem niet, want hij moet ook plannen.',
        },
        {
          q: 'Studenten dachten hun scriptie in 34 dagen af te hebben; gemiddeld duurde het 56. Wat verklaart dat het best?',
          options: [
            'Studenten kunnen slechter plannen dan ervaren projectleiders',
            'Ze gingen uit van het beste geval en vergaten het wachten en hun gewone werk',
            'De scriptie bleek moeilijker dan gedacht, dus geen schatting kon kloppen',
            'Hun begeleider gaf hen te weinig tijd en aandacht',
          ],
          answer: 'Ze gingen uit van het beste geval en vergaten het wachten en hun gewone werk',
          why: 'Iedereen ziet zichzelf al doorwerken. Aan de week dat je op een antwoord wacht of ziek bent, denk je niet. Ervaren mensen doen dat ook. Dit heet de planning fallacy. Kijk dus hoe lang het de vorige keer echt duurde.',
        },
        {
          q: 'Je maakt van uren werk een planning in weken. Koppel elke situatie aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            [
              '16 uur werk, 4 uur per week beschikbaar',
              'Een doorlooptijd van vier weken',
            ],
            [
              'Een vakantie in de periode van het werk',
              'Tel je bij de doorlooptijd op, niet bij de inspanning',
            ],
            [
              'Een ploegleider zit in het project maar heeft 20% van zijn week vrij',
              'Je rekent met zijn echte uren per week',
            ],
            [
              'Een engineer zegt “twee weken”',
              'Je vraagt naar het beste geval en wat het kan verlengen',
            ],
          ],
          why: 'Zestien uur werk klinkt als twee dagen, maar met 4 uur per week duurt het vier weken. Reken dus met de tijd die iemand echt heeft. En “twee weken” kan werk zijn of wachten: vraag altijd door.',
        },
        {
          q: 'Je project duurt 20 weken. Aan het eind staan vier weken reserve, een buffer. Na vijf weken is daarvan al de helft op. Het team praat erover. Wie heeft gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“In de taken zelf was die tijd ook opgegaan, maar dan ongemerkt”',
            '“Een buffer telt niet mee in de duur, dus dit maakt niet uit”',
            '“Omdat de buffer apart staat, zien we dit op tijd”',
            '“Dit is een vroeg teken dat er iets niet goed loopt”',
            '“Een buffer is er om op te maken, dus we hoeven niets te doen”',
          ],
          answers: [
            '“In de taken zelf was die tijd ook opgegaan, maar dan ongemerkt”',
            '“Omdat de buffer apart staat, zien we dit op tijd”',
            '“Dit is een vroeg teken dat er iets niet goed loopt”',
          ],
          why: 'Een kwart van de tijd is om en de helft van de reserve is op. Gaat dat zo door, dan is de buffer halverwege leeg. Zit reserve verstopt in de taken, dan gebruiken mensen die meestal ook, maar ziet niemand het. Een buffer is gewone tijd en telt dus mee.',
        },
        {
          q: 'De sponsor vraagt hoe lang een taak duurt. Een collega doet het werk. Zet in de goede volgorde wat je doet om hem een eerlijk antwoord te geven.',
          kind: 'order',
          items: [
            'Vraag de eigenaar naar het beste, waarschijnlijke en slechtste geval',
            'Reken uit die drie gevallen het gemiddelde uit',
            'Vraag zijn uren per week en reken het gemiddelde om naar kalenderweken',
            'Noem een bandbreedte, plus wanneer je hem kleiner maakt',
          ],
          why: 'Zonder de drie gevallen heb je niets om te middelen. Dat gemiddelde is werktijd, en je collega werkt niet de hele week aan deze taak. Daarom reken je het om. Dan kun je de sponsor in weken antwoorden, en eerlijk zeggen hoe onzeker het nog is.',
        },
      ],
      practice: [
        {
          q: 'Je schat een taak: op zijn best 3 dagen, waarschijnlijk 4, op zijn slechtst 11. Wat is het PERT-gemiddelde, waarin het waarschijnlijke geval vier keer meetelt?',
          options: [
            '4 dagen',
            '5 dagen',
            '6 dagen',
            '7 dagen',
          ],
          answer: '5 dagen',
          why: '(3 + 4 × 4 + 11) / 6 = 30 / 6 = 5 dagen. Je deelt door 6, omdat je zes getallen hebt opgeteld. De taak kan veel meer tegenvallen dan meevallen, en daarom kom je hoger uit dan 4.',
        },
        {
          q: 'Een analist moet 30 uur werk doen en heeft 10 uur per week voor het project. Hoeveel weken doorlooptijd, zonder vakanties?',
          options: [
            '2 weken',
            '3 weken',
            '4 weken',
            '6 weken',
          ],
          answer: '3 weken',
          why: 'Doorlooptijd is inspanning gedeeld door de uren per week: 30 / 10 = 3 weken. Vakanties komen daar nog bij.',
        },
      ],
      situation: {
        scene: 'Je zit in een stuurgroep (steering group, het vaste overleg waar de sponsor voortgang checkt en beslist) bij een maker van metalen onderdelen. De sponsor vraagt: “Dus wanneer is het nieuwe planningsproces live?” Je hebt nog niet met IT gesproken over de systeemaanpassingen.',
        ask: 'Wat zeg je?',
        model: '“Mijn beste schatting nu is tussen juni en september. De grote onbekende is de systeemaanpassing; ik zit volgende week dinsdag met IT, en daarna kan ik het tot een maand terugbrengen. Woensdag stuur ik je de update.” En dat dan ook echt doen.',
        rubric: [
          'Geeft een bandbreedte in plaats van één datum',
          'Benoemt eerlijk de grootste onbekende',
          'Zegt wanneer en hoe de bandbreedte kleiner wordt',
        ],
        pushback: {
          lines: [
            '“Het hoeft niet exact. Geef me gewoon een datum die ik in de update voor de directie kan zetten.”',
            '“Elke consultant zegt ‘het hangt ervan af’. Als je me geen datum kunt geven, waar heb ik je dan voor?”',
          ],
          model: '“Terecht, je hebt iets nodig voor de directie. Zonder IT zit het ergens tussen juni en september; de systeemaanpassing is de grote onbekende. Ik spreek IT deze week en geef je volgende week woensdag een vaste bandbreedte. Dan is de datum die je doorgeeft er een die we halen.”',
          rubric: [
            'Erkent dat hij een datum nodig heeft',
            'Geeft een eerlijke bandbreedte en benoemt de onbekende',
            'Belooft een stap met datum die de bandbreedte versmalt',
          ],
        },
      },
      sayIt: 'Leg een engineer bij de klant in 60 seconden uit waarom je naar een beste en slechtste geval vraagt in plaats van één getal.',
      terms: [
        {
          term: 'Bandbreedte',
          def: 'Een schatting als onder- en bovengrens, zoals “zes tot tien weken”, in plaats van één getal.',
        },
        {
          term: 'Driepuntsschatting',
          def: 'Optimistisch, meest waarschijnlijk en pessimistisch, vaak gecombineerd als (O + 4M + P) / 6.',
        },
        {
          term: 'Planning fallacy',
          def: 'De neiging om tijd te onderschatten door uit te gaan van het beste geval.',
        },
        {
          term: 'Inspanning',
          def: 'Het aantal uren werk dat een taak kost, los van wanneer die uren vallen.',
        },
        {
          term: 'Doorlooptijd',
          def: 'Kalendertijd van start tot klaar. Bij een taak hangt die ook af van hoeveel uur per week mensen hebben.',
        },
        {
          term: 'Buffer',
          def: 'Eén zichtbaar blok reservetijd voor wat misgaat, dat je volgt in plaats van verstopt in elke taak.',
        },
      ],
    },
    {
      id: 'pm.plan.techniques',
      gist: 'Schat analoog voor een snel eerste getal, parametrisch als normgetal maal aantal, en bottom-up per pakket; leg ze naast elkaar.',
      title: 'Schatmethodes: vergelijken, normen en optellen',
      pre: [
        {
          q: 'Aan het begin van een project heb je nog geen opdeling, maar wel cijfers van hetzelfde soort project bij een zusterfabriek. Welke schatmethode past nu het best?',
          options: [
            'Bottom-up schatten per werkpakket',
            'Parametrisch schatten met een normgetal per werkpakket',
            'Analoog schatten met het project van de zusterfabriek',
            'Wachten tot de opdeling af is en dan bottom-up schatten',
          ],
          answer: 'Analoog schatten met het project van de zusterfabriek',
          why: 'Analoog schatten is snel en goed bruikbaar aan het begin, mits het eerdere project echt lijkt en je weet hoe lang het echt duurde. Bottom-up kan pas als de opdeling er is, en een normgetal per werkpakket vraagt die opdeling ook.',
        },
      ],
      parts: [
        {
          id: 'fast',
          title: 'Vergelijken en normgetallen',
          teach: [
            'Er zijn drie gangbare manieren om te schatten, van snel en grof naar traag en nauwkeurig. De eerste is analoog schatten (analogous estimating): je vergelijkt met een eerder, vergelijkbaar project. “De vorige 5S-uitrol in een hal van deze grootte kostte acht weken.” 5S is een methode om werkplekken op te ruimen en te ordenen. Het werkt alleen als het vorige project echt lijkt, en als iemand weet hoe lang het echt duurde, niet hoe lang het gepland was.',
            'Parametrisch schatten (parametric estimating): een normgetal maal een aantal. “Een waardestroomworkshop kost per productfamilie ongeveer 3 dagen voorbereiding; we hebben 4 families, dus zo’n 12 dagen.” Dat is zo goed als het normgetal. Vraag waar het vandaan komt, en of het werk evenredig groeit: tien keer zoveel werkplekken is niet altijd tien keer zoveel werk, want de eerste is duurder en de laatste gaat sneller.',
          ],
          why: [
            'Een eerder project laat zien wat er echt gebeurde, tegenvallers inbegrepen, zonder dat je het werk eerst helemaal hoeft uit te splitsen. Daardoor is het snel, maar alleen zo goed als de vergelijking.',
            'Een normgetal vat veel eerdere ervaring samen in één getal. Maar de norm geldt voor de situatie waarin hij is bepaald; groeit het werk anders, dan schuift de schatting mee fout.',
          ],
          simpler: [
            'Denk aan een cateraar die voor een receptie een prijs noemt: “net als die van vorig jaar, met ongeveer evenveel gasten”. Dat is snel, en het klopt alleen als dat feest echt leek en hij weet wat het echt kostte, niet wat begroot was.',
            'Denk aan een verfemmer: op het etiket staat hoeveel vierkante meter je met een liter dekt. Voor een groot vlak reken je dat door. Dat klopt tot de muur ruw is of donker moet worden; dan gaat er meer op.',
          ],
          example: {
            kind: 'worked',
            text: 'Je schat de inspanning voor een 5S-uitrol over 15 werkplekclusters bij een kunststofverwerker.\n\nParametrisch: de teamleider gebruikt een normgetal van 2 dagen begeleiding per cluster, dus 15 × 2 = 30 dagen.\n\nAnaloog: bij de zusterfabriek kostte dezelfde uitrol over 10 clusters in werkelijkheid 25 dagen, dus 2,5 dag per cluster; voor 15 clusters is dat 37,5 dagen.\n\nHet verschil is 7,5 dagen. Je vraagt waar het zat bij de zusterfabriek: “De audits na de uitrol stonden niet in de norm.” Je zet 30 tot 38 dagen in de planning en voegt een werkpakket “audits na uitrol” toe.',
          },
          ask: [
            'r0',
            'r3',
          ],
        },
        {
          id: 'bottomup',
          title: 'Bottom-up: alles optellen',
          model: { id: 'pm.plan.techniques.bottomup', after: 1 },
          teach: [
            'Bottom-up schatten: elk werkpakket uit de werkopdeling (de boom van resultaten naar kleine stukken werk) laten schatten door wie het doet, en optellen. Het is het nauwkeurigst, maar kost tijd en kan pas als de opdeling er is.',
            'Valkuil: iedereen stopt stilletjes reserve in zijn eigen pakket, en opgeteld wordt het project te zwaar. Of iedereen schat het beste geval en vergeet het wachten tussen pakketten, en dan wordt het te licht. Vraag daarom per pakket een bandbreedte.',
          ],
          why: [
            'Wie het werk doet, weet het best hoe lang elke stap kost. Door alle stappen apart te schatten kom je geen onderdeel tegen dat je vergeten was, maar het kost wel de tijd van veel mensen.',
            'Elk pakket afzonderlijk schatten mist wat tússen de pakketten gebeurt, zoals wachten op een ander. Iedereen die zich afschermt met reserve laat de som tegelijk te groot uitvallen.',
          ],
          simpler: [
            'Denk aan een verbouwing waarbij de aannemer elk klusje apart prijst en optelt. Dat is nauwkeurig, maar het kost veel rekenwerk en het werkt pas als de tekening klaar is.',
            'Denk aan een schoolreisje waarbij elke ouder zelf berekent hoeveel drinken er nodig is. De een neemt een ruime voorraad, de ander denkt aan het gemiddelde en vergeet de warmte. Tel je alles op, dan klopt het totaal niet.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'outside',
          title: 'Het buitenperspectief',
          teach: [
            'Kahneman en Lovallo (1993) beschreven het verschil tussen binnen- en buitenperspectief. Het binnenperspectief (inside view) redeneert vanuit het plan en zijn stappen. Het buitenperspectief (outside view) vraagt: hoe liep het bij vergelijkbare projecten?',
            'Bent Flyvbjerg werkte dat uit tot een methode, beschreven in een artikel uit 2006: kies een referentieklasse (reference class), een groep vergelijkbare afgeronde projecten, kijk hoeveel die uitliepen, en zet je eigen schatting in die verdeling. Zo toets je ook de schatting van een expert.',
          ],
          why: [
            'Vanuit het plan zie je alleen de stappen die je kent, en die lopen in je hoofd altijd goed. Vergelijkbare projecten bevatten ook de tegenvallers waar niemand aan dacht.',
            'Eén eerder project kan een uitzondering zijn. Een groep geeft een spreiding: je ziet wat gewoon is en wat extreem, en kunt je eigen schatting daar eerlijk in plaatsen.',
          ],
          simpler: [
            'Denk aan een sollicitant die bij zichzelf denkt: “ik ben snel ingewerkt”. Vraag je collega’s die eerder begonnen, dan blijkt het ruim langer te duren. Zij hebben de tegenvallers al meegemaakt.',
            'Denk aan een kredietbeoordelaar die niet alleen het verhaal van de aanvrager beoordeelt, maar ook hoe het ging met eerdere aanvragers die op hem leken. Zo plaatst hij het verhaal in wat er echt gebeurde.',
          ],
          ask: [
            'r2',
            'r5',
          ],
        },
        {
          id: 'mix',
          title: 'Twee methodes naast elkaar',
          teach: [
            'Experts verschillen over welke methode wint. Bottom-up voelt grondig, maar mist vaak het wachten tussen pakketten. Analoog voelt grof, maar heeft het echte verloop al in zich.',
            'Een gangbare aanpak: twee methodes naast elkaar, en het verschil bespreken. Scherpe vraag aan een team dat bottom-up schat: “Als we de laatste drie vergelijkbare projecten ernaast leggen, komen we dan in de buurt?”',
          ],
          why: [
            'Elke methode heeft een eigen blinde vlek: de ene mist wat tussen pakketten gebeurt, de andere de bijzonderheden van dit project. Een verschil tussen de twee wijst naar die blinde vlek.',
            'Een gesprek over het verschil dwingt het team de aanname te noemen waar de ene som op rust, en dat levert vaak het ontbrekende werkpakket op.',
          ],
          simpler: [
            'Denk aan twee thermometers in dezelfde kamer die een ander getal tonen. Je middelt niet blind; je zoekt waarom ze verschillen: staat de ene in de zon?',
            'Denk aan twee mensen die dezelfde som maken en een ander antwoord krijgen. Pas als ze hun tussenstappen naast elkaar leggen, blijkt dat de een een bedrag is vergeten.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat hebben we vorig jaar ook gedaan, dat was in zes weken klaar.” Was het dat echt?',
      recall: [
        {
          q: 'Uit eerdere projecten weet je dat een nieuwe werkwijze ongeveer 6 uur coaching per werkplek vraagt. Er zijn nu 20 werkplekken, en een coach werkt 8 uur per dag. Hoeveel coachingsdagen schat je?',
          options: [
            '5 dagen',
            '15 dagen',
            '27 dagen',
            '120 dagen',
          ],
          answer: '15 dagen',
          why: '6 uur × 20 werkplekken = 120 uur. Gedeeld door 8 uur per dag is dat 15 dagen. Rekenen met een vast getal per stuk heet parametrisch schatten. Het werkt goed als de werkplekken op elkaar lijken.',
          hint: 'Let op de eenheid van de norm en de eenheid die gevraagd wordt.',
        },
        {
          q: 'Je team schat elk werkpakket van een uitrol apart en telt alles op (bottom-up): 120 dagen. Een eerdere, vergelijkbare uitrol kostte 170 dagen. Wat is de meest waarschijnlijke oorzaak van het verschil?',
          options: [
            'De teamleden kennen hun eigen werk nog onvoldoende om het goed te schatten',
            'Bottom-up schatten blijkt bij grotere projecten te optimistisch uit te pakken',
            'Het vorige project had een ander normgetal per werkpakket gebruikt',
            'De som mist het wachten tussen pakketten en iedereen schatte het beste geval',
          ],
          answer: 'De som mist het wachten tussen pakketten en iedereen schatte het beste geval',
          why: 'Tussen twee pakketten ligt werk vaak te wachten, en dat hoort bij geen enkel pakket. En wie één klus schat, denkt aan hoe het gaat als alles meezit. Daarom leg je de som naast een project dat echt is uitgevoerd.',
        },
        {
          q: 'Een ervaren collega schat een ombouw op 10 weken. Je vindt acht vergelijkbare, afgeronde ombouwen: die liepen gemiddeld 40% uit. Wat doe je?',
          options: [
            'Je vraagt hem naar het beste, waarschijnlijke en slechtste geval en middelt die',
            'Je laat hem zijn eigen plan stap voor stap opnieuw uitwerken en toelichten',
            'Je vraagt een externe consultant om een eigen, onafhankelijke schatting te maken',
            'Je kijkt hoeveel die projecten uitliepen en rekent hier ook op uitloop',
          ],
          answer: 'Je kijkt hoeveel die projecten uitliepen en rekent hier ook op uitloop',
          why: 'In zijn eigen plan ziet hij niet wat er onverwacht tegenzit. In acht echte projecten zit dat er wel in. Met 40% uitloop kom je op ongeveer 14 weken. Laat je hem opnieuw rekenen, dan kijkt hij weer naar hetzelfde plan.',
        },
        {
          q: 'Een eerdere uitrol over 8 clusters was gepland op 15 dagen en duurde er in werkelijkheid 20. Nu komt er een uitrol over 12 vergelijkbare clusters. Hoeveel dagen schat je op basis van die eerdere uitrol, als het werk evenredig groeit?',
          options: [
            '22,5 dagen',
            '30 dagen',
            '18 dagen',
            '40 dagen',
          ],
          answer: '30 dagen',
          why: 'Je kijkt naar wat het echt kostte: 20 / 8 = 2,5 dag per cluster, dus 12 × 2,5 = 30 dagen. Met de geplande 15 dagen neem je de fout van de vorige keer mee. Schatten vanuit een eerder project heet analoog schatten.',
        },
        {
          q: 'Een team schat elk werkpakket apart en telt alles op (bottom-up). Wat kan er door die manier van werken misgaan? Het hoeft niet allemaal tegelijk voor te komen. Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Sommigen stoppen stilletjes extra tijd in hun eigen pakket',
            'De schatting is te grof, omdat hij snel klaar is',
            'Het wachten tussen de pakketten wordt vergeten',
            'De schatting leunt op één eerder, vergelijkbaar project',
            'Sommigen rekenen alsof alles meezit',
          ],
          answers: [
            'Sommigen stoppen stilletjes extra tijd in hun eigen pakket',
            'Het wachten tussen de pakketten wordt vergeten',
            'Sommigen rekenen alsof alles meezit',
          ],
          why: 'Ieder kijkt alleen naar zijn eigen pakket. Het wachten ertussen ziet dan niemand. Sommigen rekenen zich rijk, anderen stoppen er stilletjes extra tijd in. Snel gaat het niet, want je schat elk pakket. Op één eerder project leunen hoort bij een andere methode.',
        },
        {
          q: 'Je wilt je eigen schatting toetsen aan hoe eerdere, vergelijkbare projecten echt verliepen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Kies een groep vergelijkbare afgeronde projecten',
            'Kijk hoeveel die projecten uitliepen',
            'Zet je eigen schatting in die verdeling',
            'Plan met de uitloop die daarbij past',
          ],
          why: 'Eerst heb je projecten nodig om mee te vergelijken. Aan hun uitloop zie je wat normaal is. Pas dan weet je of jouw schatting te mooi is, en hoeveel extra tijd je moet inplannen.',
        },
        {
          q: 'Je team schat elk werkpakket van een uitrol apart en telt alles op: 60 dagen. De laatste drie vergelijkbare uitrollen kostten 85, 90 en 95 dagen. Wat is de beste volgende stap?',
          options: [
            'De schatting van 60 dagen houden, want het team kent dit project het best',
            'Het verschil bespreken en zoeken welk werk of welk wachten in de som ontbreekt',
            'Het gemiddelde nemen van de 60 dagen en de drie eerdere uitrollen',
            'De schatting verhogen naar 90 dagen en niet verder zoeken',
          ],
          answer: 'Het verschil bespreken en zoeken welk werk of welk wachten in de som ontbreekt',
          why: 'Drie projecten op rij duurden veel langer, dus er ontbreekt waarschijnlijk iets in de som. Vind je het, dan kun je het inplannen of voorkomen. Neem je alleen een hoger getal, dan weet je nog steeds niet waar die extra dagen zitten.',
        },
      ],
      situation: {
        scene: 'Kunststofverwerker. Het team schat de 5S-uitrol over 15 clusters bottom-up op 22 dagen. Bij de zusterfabriek kostte dezelfde uitrol in werkelijkheid 25 dagen voor 10 clusters: omgerekend naar 15 clusters zo’n 37 dagen. De operations manager wil morgen een getal aan de directie geven.',
        ask: 'Wat doe je met die twee getallen?',
        model: '“Jullie 22 dagen is een goede basis. Omgerekend naar onze 15 clusters kostte hetzelfde bij de zusterfabriek zo’n 37 dagen. Voordat we iets beloven: waar zit het verschil? Ik vermoed in de audits na de uitrol en in het wachten op de technische dienst. Laten we die stappen erbij zetten en dan een bandbreedte geven, bijvoorbeeld 25 tot 37 dagen, met de reden erbij.”',
        rubric: [
          'Gebruikt het buitenperspectief naast de eigen schatting',
          'Zoekt de oorzaak van het verschil in plaats van te middelen',
          'Geeft een bandbreedte met uitleg',
        ],
        pushback: {
          lines: [
            '“Die zusterfabriek is een puinhoop. Daar kun je ons niet mee vergelijken.”',
            '“Als we 37 dagen zeggen, krijgen we het nooit goedgekeurd.”',
          ],
          model: '“Kan kloppen, en dan wil ik weten wat daar tijd kostte wat hier niet gebeurt. Noem het, dan zet ik het als reden bij de bandbreedte. Een getal dat goedgekeurd wordt en daarna breekt, kost ons meer dan een eerlijk getal nu. En we laten zien wat de uitrol oplevert, dan gaat het gesprek over waarde, niet alleen over dagen.”',
          rubric: [
            'Neemt het bezwaar serieus en vraagt naar het concrete verschil',
            'Wijst op de kosten van een te mooi getal',
            'Brengt het gesprek naar de opbrengst',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden de drie schatmethodes uit en wanneer je welke gebruikt.',
      terms: [
        {
          term: 'Analoog schatten',
          def: 'Schatten door te vergelijken met een eerder, vergelijkbaar project en hoe lang dat echt duurde.',
        },
        {
          term: 'Parametrisch schatten',
          def: 'Schatten met een normgetal maal een aantal, zoals dagen per productfamilie.',
        },
        {
          term: 'Bottom-up schatten',
          def: 'Elk werkpakket laten schatten door wie het doet en de schattingen optellen.',
        },
        {
          term: 'Buitenperspectief',
          def: 'Kijken hoe vergelijkbare projecten echt verliepen, in plaats van alleen vanuit het eigen plan te redeneren.',
        },
        {
          term: 'Referentieklasse',
          def: 'Een groep vergelijkbare afgeronde projecten waarvan je de echte uitkomsten als maatstaf gebruikt.',
        },
      ],
    },
    {
      id: 'pm.plan.spread',
      gist: 'Spreiding is (P − O) / 6 per activiteit; over een keten tel je varianties op, zodat je een datum met zekerheid (P80) noemt.',
      title: 'Onzekerheid optellen: spreiding en zekerheid',
      pre: [
        {
          q: 'Een taak duurt op zijn best 3 dagen, waarschijnlijk 5 en op zijn slechtst 15. Je wilt weten hoe ver de duur kan schommelen: de standaarddeviatie. Volgens de PERT-methode is dat het slechtste min het beste geval, gedeeld door 6. Hoeveel dagen is dat?',
          options: [
            '1,7 dagen',
            '4 dagen',
            '6 dagen',
            '2 dagen',
          ],
          answer: '2 dagen',
          why: '(15 − 3) / 6 = 2 dagen. De 5 dagen gebruik je hier niet: het gaat om de afstand tussen het beste en het slechtste geval. Hoe groter die afstand, hoe onzekerder de taak.',
        },
      ],
      parts: [
        {
          id: 'sigma',
          title: 'Spreiding per activiteit',
          teach: [
            'Een driepuntsschatting (optimistisch O, meest waarschijnlijk M, pessimistisch P) geeft ook een maat voor de onzekerheid. In PERT, een planningsmethode uit 1958, is de standaarddeviatie (standard deviation, de gebruikelijke spreiding rond het gemiddelde) van één activiteit (P − O) / 6. Voor O = 4, M = 6 en P = 16 dagen is dat (16 − 4) / 6 = 2 dagen.\n\nDie deling door 6 is een afspraak uit de PERT-methode van 1958, gebaseerd op een aangenomen verdeling, geen meting.',
          ],
          why: [
            'Hoe verder pessimistisch en optimistisch uit elkaar liggen, hoe minder zeker de schatting. Het verschil door zes delen vertaalt die afstand naar één getal waarmee je verder kunt rekenen.',
          ],
          simpler: [
            'Denk aan twee schutters: de een schiet bijna altijd in de roos, de ander verspreid over het hele bord. Beide kunnen gemiddeld hetzelfde midden raken, maar de spreiding zegt hoe breed de schoten liggen. De standaarddeviatie is één getal voor die breedte.',
          ],
          ask: [
            'r0',
            'r4',
          ],
        },
        {
          id: 'variance',
          title: 'Over een keten: varianties',
          teach: [
            'Over een keten tel je niet de spreidingen op, maar de varianties. De variantie (variance) is de standaarddeviatie in het kwadraat. Drie activiteiten op het kritieke pad met elk een standaarddeviatie van 2 dagen: varianties 4 + 4 + 4 = 12, en de wortel daarvan is ongeveer 3,5 dagen.\n\nDat is minder dan 2 + 2 + 2 = 6, omdat niet alles tegelijk tegenzit. Dat geldt alleen als de activiteiten onafhankelijk zijn.',
          ],
          why: [
            'Als de ene activiteit uitloopt, valt een andere vaak mee. Daardoor heffen tegenvallers en meevallers elkaar deels op, en groeit de totale spreiding trager dan de som van de delen.',
          ],
          simpler: [
            'Denk aan het gooien van drie dobbelstenen. Dat alle drie een zes gooien gebeurt zelden; meestal vallen hoge en lage worpen tegen elkaar weg. Zo is de totale schommeling kleiner dan drie keer die van één steen.',
          ],
          ask: [
            'r1',
            'r2',
          ],
        },
        {
          id: 'confidence',
          title: 'Een datum met zekerheid',
          model: { id: 'pm.plan.spread.confidence', after: 0 },
          teach: [
            'Met een gemiddelde en een spreiding kun je een zekerheidsniveau (confidence level) noemen. Neem je aan dat de projectduur ongeveer normaal verdeeld is, dan heb je op het gemiddelde zo’n 50% kans, en op gemiddelde plus één standaarddeviatie ongeveer 84%.\n\nVeel organisaties plannen op P80: de datum die je in ongeveer 80% van de gevallen haalt. Een P50-datum mis je net zo vaak als je hem haalt. Vertrek je zo naar een sollicitatiegesprek, dan kom je de helft van de keren te laat.',
          ],
          why: [
            'Een datum zonder kans zegt niet hoeveel ruimte erin zit. Door te kiezen op welk kansniveau je plant, besluit je bewust hoeveel risico op uitloop je neemt.',
          ],
          simpler: [
            'Denk aan een veerboot die je moet halen. Plan je op de gemiddelde reistijd, dan mis je hem ongeveer de helft van de keren. Plan je ruimer, dan haal je hem bijna altijd. Hoeveel ruimte je neemt, bepaalt hoeveel kans je neemt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een kunststofverwerker voert een nieuwe planningsmethode in. Het kritieke pad heeft drie activiteiten, in weken (O, M, P): nulmeting 2, 5, 14; ontwerp en test 4, 7, 10; uitrol 1, 4, 13. Neem aan dat ze onafhankelijk zijn. De directeur vraagt: “Wanneer is het klaar, en hoe zeker ben je?”',
            ask: 'Wat zijn het verwachte totaal en de standaarddeviatie van het pad, en welke duur geef je met ongeveer 84% zekerheid?',
            reveal: 'Verwacht: (2 + 20 + 14) / 6 = 6, (4 + 28 + 10) / 6 = 7, (1 + 16 + 13) / 6 = 5; samen 18 weken. Standaarddeviaties: 12 / 6 = 2, 6 / 6 = 1, 12 / 6 = 2. Varianties 4 + 1 + 4 = 9, wortel 3 weken.\n\nMet ongeveer 84% zekerheid: 18 + 3 = 21 weken; P80 ligt rond 20,5. Je zegt: “Verwacht 18 weken; 21 weken durf ik toe te zeggen, zolang nulmeting en uitrol niet door dezelfde oorzaak uitlopen.”',
          },
          ask: [
            'r3',
            'r5',
          ],
        },
        {
          id: 'weak',
          title: 'De zwakke plek en simulatie',
          teach: [
            'De zwakke plek: activiteiten zijn vaak niet onafhankelijk. Is de leverancier laat, dan is hij vaak overal laat; is de data slecht, dan raakt dat elke analyse. Dan is de echte spreiding groter dan de formule zegt.\n\nEen monte-carlosimulatie (Monte Carlo simulation) laat de computer de planning duizenden keren doorrekenen met willekeurige duren binnen elke bandbreedte. Je ziet hoe vaak je een datum haalt, ook met parallelle ketens die samenkomen. Trekt ze elke duur los van de andere, dan mist ze dezelfde samenhang.',
          ],
          why: [
            'De regel dat varianties optellen gaat uit van losse activiteiten. Hangen ze aan dezelfde oorzaak, dan lopen ze samen uit en valt er niets tegen elkaar weg.',
          ],
          simpler: [
            'Denk aan auto’s die allemaal naar hetzelfde festival rijden. Loopt de enige toegangsweg vast, dan staan ze allemaal in de file. Hun reistijden vallen niet tegen elkaar weg, ze lopen samen uit.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'enough',
          title: 'Hoeveel rekenwerk is genoeg?',
          teach: [
            'Experts verschillen over hoeveel rekenwerk zinvol is. Voor een verbeterproject van vier maanden is een volledige simulatie vaak overdreven; een driepuntsschatting op het kritieke pad met een P80 is genoeg. Bij grote projecten eisen opdrachtgevers soms een simulatie.\n\nEen datum zonder zekerheid zegt weinig. Scherpe vraag als iemand een datum noemt: “Hoeveel procent kans geef je die datum?”',
          ],
          why: [
            'Rekenwerk kost tijd en suggereert nauwkeurigheid. Het loont pas als de beslissing erdoor beter wordt, en bij een kleiner project verandert een simulatie zelden de uitkomst.',
          ],
          simpler: [
            'Denk aan een tuinpad: voor een plank over een sloot meet je op het oog; voor een brug laat je een ingenieur rekenen. Hoeveel je rekent, hangt af van wat er op het spel staat.',
          ],
          ask: [
            'r7',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Achttien weken. Hoe zeker? Nou ja, gewoon, achttien weken.”',
      recall: [
        {
          q: 'Een taak duurt op zijn best 6 dagen, waarschijnlijk 9 en op zijn slechtst 24. De standaarddeviatie zegt hoe ver de duur kan schommelen. Volgens PERT is dat (P − O) / 6, met P het slechtste en O het beste geval. Hoeveel dagen is dat?',
          options: [
            '6 dagen',
            '18 dagen',
            '4,5 dagen',
            '3 dagen',
          ],
          answer: '3 dagen',
          why: '(24 − 6) / 6 = 18 / 6 = 3 dagen. De waarschijnlijke 9 dagen doen niet mee. Je zegt dus iets over de onzekerheid van de taak, niet over hoe lang hij gemiddeld duurt.',
        },
        {
          q: 'Twee taken na elkaar bepalen de einddatum, en ze hebben verder niets met elkaar te maken. De duur van de ene schommelt met 6 dagen, die van de andere met 8 (de standaarddeviatie). Met hoeveel dagen schommelen ze samen?',
          options: [
            '7 dagen',
            '10 dagen',
            '14 dagen',
            '100 dagen',
          ],
          answer: '10 dagen',
          why: 'Soms valt de ene tegen en de andere mee, dus samen schommelen ze minder dan 6 + 8 = 14 dagen. Je telt de kwadraten op, 36 + 64 = 100, en neemt daar de wortel van: 10 dagen.',
          hint: 'De spreidingen zelf kun je niet zomaar optellen.',
        },
        {
          q: 'Drie taken na elkaar schommelen ieder met 2 dagen (de standaarddeviatie). Ze hebben niets met elkaar te maken. Een collega telt op: het geheel schommelt met 6 dagen. Wat is er mis met die rekensom?',
          options: [
            'Tegenvallers en meevallers heffen elkaar deels op: je komt op ongeveer 3,5 dagen',
            'Niets: de spreidingen van een keten tel je gewoon op, net als de duren zelf',
            'Hij moet de spreidingen met elkaar vermenigvuldigen in plaats van ze bij elkaar op te tellen',
            'Hij moet eerst van iedere standaarddeviatie de wortel nemen en dan optellen',
          ],
          answer: 'Tegenvallers en meevallers heffen elkaar deels op: je komt op ongeveer 3,5 dagen',
          why: 'Het is niet waarschijnlijk dat alle drie de taken tegelijk tegenvallen. Daarom tel je de kwadraten op, 4 + 4 + 4 = 12, en neem je de wortel: ongeveer 3,5 dagen. Dit klopt niet als ze dezelfde oorzaak delen, zoals één leverancier.',
        },
        {
          q: 'Een planning noemt voor het project een P80-datum van 21 weken. Welke uitleg klopt?',
          options: [
            '80% van het team vindt de datum haalbaar voor dit project',
            'Op die datum is 80% van het werk van het project klaar',
            'In ongeveer 80% van de gevallen is het project uiterlijk dan klaar',
            'In ongeveer 80% van de gevallen is het project na die datum nog niet klaar',
          ],
          answer: 'In ongeveer 80% van de gevallen is het project uiterlijk dan klaar',
          why: 'Doe je zo’n project vijf keer, dan ben je vier keer op tijd en één keer te laat. Die ene keer hoort erbij, dus zeg dat ook tegen de sponsor. Het gaat over de kans op die datum, niet over hoeveel werk er af is.',
        },
        {
          q: 'Van een taak schat je het beste en het slechtste geval. Het verschil deel je door 6, en dat noem je de spreiding. Een collega vindt dat heel precies klinken. Waar komt die 6 vandaan?',
          options: [
            'De drie schattingen samen zijn zes keer zo groot als de spreiding',
            'Zes is het gemiddeld aantal taken dat de einddatum van een project bepaalt',
            'Zo krijg je het verschil tussen het slechtste en het waarschijnlijke geval',
            'Het is een afspraak uit de PERT-methode, die op een aanname rust',
          ],
          answer: 'Het is een afspraak uit de PERT-methode, die op een aanname rust',
          why: 'De bedenkers van PERT namen aan hoe uitkomsten meestal rond het midden liggen. Daar hoort delen door 6 bij. De uitkomst helpt je om taken te vergelijken, maar reken er niet op de dag nauwkeurig op.',
        },
        {
          q: 'Niemand weet precies wanneer je project klaar is. Met deze vier begrippen zeg je hoe onzeker dat is. Koppel elk begrip aan de uitleg.',
          kind: 'match',
          pairs: [
            [
              'P50',
              'Je haalt de datum even vaak als je hem mist',
            ],
            [
              'P80',
              'Je haalt de datum in ongeveer vier van de vijf gevallen',
            ],
            [
              'Standaarddeviatie',
              'Gebruikelijke spreiding rond het gemiddelde',
            ],
            [
              'Variantie',
              'De standaarddeviatie in het kwadraat',
            ],
          ],
          why: 'P50 en P80 horen bij een datum: hoe hoger het getal, hoe groter de kans dat je hem haalt. De andere twee zeggen hoe ver de duur kan schommelen. De variantie gebruik je om te rekenen, de standaarddeviatie kun je in dagen vertellen.',
        },
        {
          q: 'Drie taken na elkaar wachten op dezelfde leverancier. Je collega berekent hoeveel het geheel kan uitlopen, maar behandelt de taken als los van elkaar. Wat zeg je tegen hem? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Een tegenvaller bij de ene taak wordt goedgemaakt door de andere”',
            '“Het geheel kan meer uitlopen dan jij berekent”',
            '“Is de leverancier te laat, dan raakt dat de drie taken tegelijk”',
            '“Een simulatie die de taken ook los behandelt, lost dit op”',
            '“De reservetijd die jij zo kiest, is te krap”',
          ],
          answers: [
            '“Het geheel kan meer uitlopen dan jij berekent”',
            '“Is de leverancier te laat, dan raakt dat de drie taken tegelijk”',
            '“De reservetijd die jij zo kiest, is te krap”',
          ],
          why: 'Bij losse taken valt de ene tegen en de andere mee, en dat scheelt. Hier heeft één late leverancier gevolgen voor alle drie. De tegenvallers komen dus samen. Een simulatie die dat niet weet, maakt dezelfde fout.',
        },
        {
          q: 'Een collega zegt over een verbeterproject van vier maanden: “Klaar op 1 juli.” Jij maakt de planning voor de stuurgroep. Wat doe je het best?',
          options: [
            'Hem vragen welke datum hij met 80% zekerheid haalt',
            'Hem eerst een volledige simulatie van het project laten maken',
            'De datum overnemen, want hij kent het werk het best',
            'Er zelf twee weken bij optellen, want projecten lopen uit',
          ],
          answer: 'Hem vragen welke datum hij met 80% zekerheid haalt',
          why: 'Bij 1 juli denkt de een “zeker” en de ander “als alles meezit”. Vraag je naar de datum met 80% zekerheid, dan weet de stuurgroep wat hij belooft. Zelf weken optellen is gokken, en voor vier maanden werk is een simulatie te veel moeite.',
        },
      ],
      situation: {
        scene: 'Kunststofverwerker, stuurgroep. Je hebt het kritieke pad doorgerekend: verwacht 18 weken, standaarddeviatie 3 weken. De directeur wil “één datum, geen statistiek” en kiest zelf 16 weken, omdat de klant dat graag hoort.',
        ask: 'Wat zeg je?',
        model: '“Ik geef u één datum: 21 weken, die durf ik toe te zeggen. Achttien is wat we verwachten, en dat haal je ongeveer de helft van de keren. Zestien weken halen we alleen als bijna alles meezit, ongeveer één keer op vier. Als zestien echt moet, laten we dan kijken wat er uit de scope kan of wat we parallel kunnen doen.”',
        rubric: [
          'Geeft één heldere toezegging met de kans erbij in gewone woorden',
          'Maakt duidelijk wat 16 weken betekent',
          'Biedt scope of versnellen als route naar een eerdere datum',
        ],
        pushback: {
          lines: [
            '“Eenentwintig weken? Daar kan ik niet mee bij de klant aankomen.”',
            '“Jullie consultants rekenen altijd met marges. Mijn mensen moeten gewoon harder werken.”',
          ],
          model: '“Dan zeggen we de klant 18 weken als verwachting en 21 als uiterste, met een tussenstand na de nulmeting. Harder werken helpt op het kritieke pad, maar de grootste onzekerheid zit in de data en de uitrol, niet in de inzet. Die twee wil ik eerst kleiner maken.”',
          rubric: [
            'Biedt een manier om de klant eerlijk te informeren',
            'Scheidt inzet van onzekerheid',
            'Noemt waar de spreiding zit en hoe die kleiner wordt',
          ],
        },
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom je een datum met een kans noemt en wat P80 betekent.',
      terms: [
        {
          term: 'Standaarddeviatie',
          def: 'De gebruikelijke spreiding rond het gemiddelde; in PERT per activiteit (P − O) / 6.',
        },
        {
          term: 'Variantie',
          def: 'De standaarddeviatie in het kwadraat; varianties van onafhankelijke activiteiten mag je optellen.',
        },
        {
          term: 'Zekerheidsniveau',
          def: 'De kans dat je een datum of budget haalt, bijvoorbeeld 80%.',
        },
        {
          term: 'P80',
          def: 'De datum of het bedrag dat je in ongeveer 80% van de gevallen haalt.',
        },
        {
          term: 'Monte-carlosimulatie',
          def: 'De planning duizenden keren doorrekenen met willekeurige duren binnen elke bandbreedte, om te zien hoe vaak je een datum haalt.',
        },
      ],
    },
    {
      id: 'pm.plan.chain',
      gist: 'Haal de reserve uit elke taak en zet een gedeelde buffer achter de kritieke keten; volg hoe snel die buffer verbruikt wordt.',
      title: 'Kritieke keten en buffers beheren',
      pre: [
        {
          q: 'In vier taken na elkaar zit bij iedereen stilletjes twee weken extra tijd. Toch is geen enkele taak eerder klaar dan gepland. Wat is volgens Goldratt, bedenker van de kritieke keten, de meest waarschijnlijke verklaring?',
          options: [
            'Mensen maken de ruimte op, bijvoorbeeld door pas laat te beginnen',
            'De reserves zijn te klein om de uitloop in de taken op te vangen',
            'De taken zijn onafhankelijk van elkaar, dus reserves tellen niet op',
            'De taken liepen tegelijk uit door één gedeelde oorzaak',
          ],
          answer: 'Mensen maken de ruimte op, bijvoorbeeld door pas laat te beginnen',
          why: 'Wie weet dat hij ruim in de tijd zit, begint later of blijft er langer aan werken. Als er dan iets tegenzit, is de extra tijd al op. Daarom haal je die ruimte uit de taken en zet je haar bij elkaar aan het eind, waar iedereen haar ziet.',
        },
      ],
      parts: [
        {
          id: 'chain',
          title: 'De kritieke keten',
          teach: [
            'Eliyahu Goldratt beschreef in Critical Chain (1997) een andere manier om met buffers te werken. De kritieke keten (critical chain) is de langste keten van afhankelijk werk, rekening houdend met de afhankelijkheden én met mensen of machines die maar één ding tegelijk kunnen.\n\nHet verschil met het kritieke pad: als twee taken dezelfde specialist nodig hebben, horen ze in dezelfde keten, ook als ze inhoudelijk los van elkaar staan.',
          ],
          why: [
            'Eén specialist kan niet op twee plekken tegelijk werken. Staan twee taken parallel getekend maar hebben ze dezelfde persoon nodig, dan schuift de tweede op en wordt het werk langer dan het pad zegt.',
          ],
          simpler: [
            'Denk aan twee huisgenoten die allebei vandaag hun was willen draaien, maar er is één wasmachine. Hun wasjes hebben niets met elkaar te maken, toch moet de een wachten op de ander.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'buffer',
          title: 'Eén gedeelde projectbuffer',
          model: { id: 'pm.plan.chain.buffer', after: 1 },
          teach: [
            'Zijn idee: haal de verborgen reserve uit elke taak. Schat elke taak op een duur die je ongeveer de helft van de keren haalt, en zet de weggehaalde reserve gebundeld aan het eind als projectbuffer. Een veelgebruikte vuistregel is de helft van de weggehaalde tijd; anderen rekenen hem statistisch uit.',
            'Gebundelde reserve kan kleiner zijn dan losse reserves samen, om dezelfde reden als bij varianties: niet alles loopt tegelijk uit. Een tegenvaller in de ene taak wordt opgevangen door de gedeelde buffer, terwijl een meevaller elders hem niet leegmaakt.',
          ],
          why: [
            'Reserve in elke taak wordt opgemaakt: wie weet dat er marge is, begint later of werkt langzamer. Haal je die weg en bundel je haar, dan gaat er niets verloren aan taken die toch al vroeg klaar waren.',
            'Een gedeelde buffer wordt alleen gebruikt waar een taak echt uitloopt. Zo dekt een kleinere totale reserve toch dezelfde onzekerheid.',
          ],
          simpler: [
            'Denk aan een zak chips die je in bakjes verdeelt, één per dag van de week. Elk bakje wordt op zijn eigen dag opgegeten, ook zonder trek. Staat alles in één schaal, dan neem je alleen wat je nodig hebt.',
            'Denk aan een verzekering: veel mensen leggen samen een pot bij elkaar. Niet iedereen heeft schade, dus de pot hoeft veel kleiner te zijn dan alles wat ze elk apart zouden sparen.',
          ],
          ask: [
            'r0',
            'r6',
          ],
        },
        {
          id: 'feeding',
          title: 'Aanvoerbuffer en estafette',
          teach: [
            'Waar een zijketen in de kritieke keten uitkomt, zet je een aanvoerbuffer (feeding buffer). Die vangt vertraging in de zijketen op, zodat de kritieke keten niet hoeft te wachten.',
            'Taken worden niet afgerekend op hun eigen datum; mensen geven het werk door zodra het klaar is, als een estafettestokje. Dat bestrijdt twee oude gewoontes: de wet van Parkinson (werk neemt de tijd in beslag die ervoor is) en het studentensyndroom (pas beginnen vlak voor de deadline).',
          ],
          why: [
            'Een zijketen die te laat is, laat de kritieke keten stilstaan. De aanvoerbuffer beschermt de keten op het punt waar vertraging het meeste schade doet.',
            'Als een taak pas op zijn eigen datum wordt beoordeeld, is er geen reden om eerder klaar te zijn. Direct doorgeven laat winst in tijd bij de volgende taak terechtkomen.',
          ],
          simpler: [
            'Denk aan een sluis met een zijkanaal. Komt het water uit het zijkanaal te laat, dan staat het schip te wachten. Een klein bassin bij de samenkomst vangt dat op, zodat het schip door kan varen.',
            'Denk aan een estafette. Rent de eerste loper sneller, dan wint het team alleen tijd als hij de stok meteen overdraagt. Wacht hij op de afgesproken tijd, dan is de winst weg.',
          ],
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'fever',
          title: 'Sturen met de koortsgrafiek',
          model: { id: 'pm.plan.chain.fever', after: 1 },
          teach: [
            'Je stuurt met een koortsgrafiek (fever chart): op de ene as hoeveel procent van de kritieke keten af is, op de andere hoeveel procent van de projectbuffer op is. Groen, oranje en rood zeggen of je niets doet, een plan maakt of ingrijpt.',
            'Een buffer die sneller opraakt dan het werk vordert, is het signaal. Daarnaast houden veel organisaties een managementreserve (management reserve) apart voor onvoorziene zaken, buiten de projectleider om.',
          ],
          why: [
            'Verbruik van de buffer alleen zegt niets: pas naast de voortgang zie je of het sneller gaat dan het werk vordert. Zo zie je een probleem terwijl je er nog iets aan kunt doen.',
            'De managementreserve is bedoeld voor risico’s van buiten het project. Hij staat daarom bij de sponsor, zodat de projectbuffer niet stilletjes aangevuld wordt.',
          ],
          simpler: [
            'Denk aan je benzinemeter en de afgelegde route. Is de tank al ver leeg terwijl je pas een stukje gereden hebt, dan weet je dat je moet bijsturen, ver voordat hij leeg is.',
            'Denk aan een brandweerkazerne met een eigen reserveslang. Voor een grote brand vraagt de commandant extra wagens bij de regio; die houdt ze in beheer, zodat ze niet stilletjes bij kleine klusjes opgaan.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een netbeheerder plan je een keten van vier taken die allemaal dezelfde specialist nodig hebben, de senior werkvoorbereider. De oorspronkelijke schattingen, met ieders eigen reserve: 10, 8, 6 en 12 weken. Op een duur die je ongeveer de helft van de keren haalt: 6, 5, 4 en 7 weken. Je gebruikt de vuistregel van de helft van de weggehaalde tijd.',
            ask: 'Hoe lang zijn de keten en de projectbuffer, en wat zeg je als na de helft van de keten 5 weken buffer op is?',
            reveal: 'Oorspronkelijk 36 weken. De keten is 6 + 5 + 4 + 7 = 22 weken; weggehaald 14 weken, buffer 7 weken, samen 29 weken: 7 weken korter dan 36.\n\nNa de helft van de keten is 5 van de 7 weken buffer op, ruim 70%, tegen 50% voortgang. In een gebruikelijke koortsgrafiek is dat rood: je zoekt nu een oplossing, bijvoorbeeld een tweede werkvoorbereider voor de laatste taak, in plaats van te wachten tot de buffer op is.',
          },
          ask: [
            'r2',
          ],
        },
        {
          id: 'critics',
          title: 'Wat critici zeggen',
          teach: [
            'Experts verschillen over de kritieke keten. Aanhangers melden kortere doorlooptijden; critici zeggen dat krappe schattingen mensen onder druk zetten en dat de vuistregels voor de buffergrootte weinig onderbouwd zijn.\n\nOok zonder de hele methode kun je het hart gebruiken: één zichtbare buffer en een grafiek van verbruik tegen voortgang. Scherpe vraag in elke stuurgroep: “Hoeveel buffer is er op, en hoeveel van het werk is af?”',
          ],
          why: [
            'Een schatting die je maar half de keren haalt, kan voor mensen als falen voelen. En een buffergrootte uit een vuistregel is niet getoetst, dus je kunt het idee gebruiken zonder de cijfers blind te volgen.',
          ],
          simpler: [
            'Denk aan een dieet. Het kernidee, minder eten dan je verbruikt, werkt voor veel mensen. Maar de exacte caloriegetallen van een boek zijn niet voor iedereen juist. Gebruik het idee, controleer de getallen.',
          ],
          ask: [
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben overal een beetje marge ingebouwd, dus het komt wel goed.”',
      recall: [
        {
          q: 'Vier taken na elkaar stonden gepland op 50 weken, omdat iedereen marge inbouwde. Zonder marge zijn het 34 weken. Je zet de helft van de weggehaalde tijd als één buffer achteraan. Hoeveel weken plan je dan in totaal?',
          options: [
            '8 weken',
            '34 weken',
            '42 weken',
            '50 weken',
          ],
          answer: '42 weken',
          why: 'Er ging 50 − 34 = 16 weken uit de taken. De helft, 8 weken, komt als buffer achteraan: 34 + 8 = 42 weken.',
          hint: 'Bereken eerst hoeveel tijd uit de taken is gehaald.',
        },
        {
          q: 'In de langste keten van je project komt na taak 3 een zijtak binnen: een levering van 5 weken. Je wilt dat vertraging daarvan de keten niet ophoudt. Waar zet je reservetijd?',
          options: [
            'Achter het hele project, bij de reserve die je daar al hebt',
            'Aan het eind van de zijtak, waar die in de keten uitkomt',
            'In de bestelling zelf, als extra marge op de vijf weken levertijd',
            'In taak 4, als extra duur voor de taak die op de levering wacht',
          ],
          answer: 'Aan het eind van de zijtak, waar die in de keten uitkomt',
          why: 'Reservetijd waar de zijtak de keten raakt, vangt een late levering op. Extra marge in de bestelling of in taak 4 is verborgen reserve die ongemerkt opgaat, en in taak 4 zit die zelfs in de langste keten.',
        },
        {
          q: 'Je project heeft één gedeelde reserve aan het eind. Daarvan is 60% op, terwijl 30% van het werk klaar is. De teamleider zegt: “Daar is de reserve toch voor?” Wat doe je?',
          options: [
            'Doorgaan, en opnieuw kijken als de reserve op 80% staat',
            'Doorgaan, en de taken die nog komen wat krapper schatten',
            'De sponsor vragen de reserve nu weer aan te vullen',
            'Uitzoeken waar de reserve heen gaat, en daar ingrijpen',
          ],
          answer: 'Uitzoeken waar de reserve heen gaat, en daar ingrijpen',
          why: 'Reserve gebruiken is normaal, en bij 60% van het werk was dit prima geweest. Nu is ze op voordat je halverwege bent. Aanvullen kan later nodig zijn, maar zonder de oorzaak loopt ook dat weer leeg. Krapper schatten maakt de planning mooier, niet het werk sneller.',
        },
        {
          q: 'Twee taken hebben inhoudelijk niets met elkaar te maken en staan in de planning naast elkaar. Ze hebben wel allebei dezelfde ene specialist nodig. Hoe reken je die taken als je ook op mensen let?',
          options: [
            'Als taken naast elkaar, zoals de planning ze nu toont',
            'Als werk van buiten, met reservetijd waar ze de keten raken',
            'Na elkaar in dezelfde keten, want hij kan er maar één tegelijk doen',
            'Als twee losse ketens, met voor iedere keten een eigen reserve aan het eind',
          ],
          answer: 'Na elkaar in dezelfde keten, want hij kan er maar één tegelijk doen',
          why: 'Een planning die alleen naar de inhoud kijkt, mist dat één persoon niet twee dingen tegelijk kan. Daarom horen taken die hem nodig hebben in dezelfde keten. Dat is de kritieke keten.',
        },
        {
          q: 'Het kritieke pad is de langste rij taken die op elkaar wachten. Een collega zegt: “De kritieke keten is gewoon een andere naam daarvoor.” Wat is het beste weerwoord?',
          hint: 'Waarom kan een planning die op papier klopt toch uitlopen, ook als niemand te laat begint?',
          options: [
            'De keten let ook op gedeelde mensen en machines, met één gedeelde buffer',
            'De keten telt de taken waarvan de inhoud van elkaar afhangt',
            'De keten laat reservetijd weg en rekent met het slechtste geval',
            'De keten is korter omdat ze de snelle taken telt',
          ],
          answer: 'De keten let ook op gedeelde mensen en machines, met één gedeelde buffer',
          why: 'Twee taken kunnen inhoudelijk los van elkaar staan en toch op dezelfde specialist wachten. Het kritieke pad ziet dat niet, de kritieke keten wel. Ook zet je bij de keten de reservetijd bij elkaar, als één buffer aan het eind.',
        },
        {
          q: 'Een rij taken bepaalt wanneer je project klaar is. Je haalt de verborgen reserve uit die taken en zet haar als één buffer achteraan: de methode van de kritieke keten. Wat hoort daar nog meer bij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Taken worden geschat op een duur die je ongeveer half de keren haalt',
            'Taken krijgen voortaan een strakke einddatum waarop ze worden beoordeeld',
            'Waar ander werk in de rij uitkomt, zet je ook een kleine buffer',
            'Mensen geven werk direct door als het klaar is, ook als dat eerder is',
            'De projectbuffer wordt per taak verdeeld zodat iedereen marge heeft',
          ],
          answers: [
            'Taken worden geschat op een duur die je ongeveer half de keren haalt',
            'Waar ander werk in de rij uitkomt, zet je ook een kleine buffer',
            'Mensen geven werk direct door als het klaar is, ook als dat eerder is',
          ],
          why: 'Zonder verborgen reserve loopt een taak vaker uit, en dat mag: daar is de buffer voor. Reken je mensen af op hun eigen datum, dan stoppen ze er weer extra tijd in. En een taak die eerder klaar is, helpt alleen als de volgende meteen begint.',
        },
        {
          q: 'Een rij taken bepaalt wanneer je project klaar is. Ieder heeft stilletjes extra tijd in zijn taak gezet. Jij wilt die tijd samenbrengen op een paar zichtbare plekken. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Schat elke taak opnieuw, op een duur die je half de keren haalt',
            'Tel op hoeveel tijd er zo uit de taken komt',
            'Zet een deel van die tijd als projectbuffer aan het eind van de rij',
            'Zet daarna ook reservetijd waar ander werk in de rij uitkomt',
          ],
          why: 'Eerst moet de verborgen tijd uit de taken, anders reken je haar dubbel. Dan weet je hoeveel je te verdelen hebt. De buffer aan het eind beschermt de einddatum. De kleinere buffers zorgen dat een late zijtaak de rij niet ophoudt.',
        },
      ],
      situation: {
        scene: 'Netbeheerder, werkvoorbereidingsproject. Elke teamleider heeft zijn eigen marge in zijn taken gestopt, en toch schuift elke mijlpaal. Jij stelt voor de marges weg te halen en één projectbuffer te maken. De teamleiders zijn bang dat ze straks worden afgerekend op krappe schattingen.',
        ask: 'Hoe stel je het voor?',
        model: '“Jullie marges zijn terecht; ik wil ze niet afpakken maar bundelen. We schatten taken op een duur die je de helft van de keren haalt, en de reserve zetten we samen aan het eind, zichtbaar voor iedereen. Niemand wordt afgerekend op een taakdatum: als je werk klaar is, geef je het door. In de stuurgroep laten we zien hoeveel buffer op is tegen hoeveel werk af is.”',
        rubric: [
          'Erkent dat de marges terecht zijn',
          'Belooft dat niemand op een krappe taakschatting wordt afgerekend',
          'Maakt de buffer en het verbruik zichtbaar',
        ],
        pushback: {
          lines: [
            '“Als ik mijn marge inlever, krijg ik de schuld als het misgaat.”',
            '“De directie ziet die buffer en schrapt hem bij de eerste bezuiniging.”',
          ],
          model: '“Daarom spreken we vooraf af dat te laat zijn op één taak geen fout is; het wordt pas een gesprek als de buffer sneller opgaat dan het werk. En de buffer staat met de reden in het plan: zonder buffer is de einddatum hooguit een gok van vijftig procent, en dat leg ik de directie uit voordat iemand gaat schrappen.”',
          rubric: [
            'Maakt een afspraak die de teamleiders beschermt',
            'Legt de buffer uit als onderdeel van de toezegging',
            'Gebruikt het bufferverbruik als moment voor het gesprek',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit waarom één gezamenlijke buffer beter werkt dan marge in elke taak.',
      terms: [
        {
          term: 'Kritieke keten',
          def: 'De langste keten van afhankelijk werk, rekening houdend met gedeelde mensen of machines (Goldratt, 1997).',
        },
        {
          term: 'Projectbuffer',
          def: 'Gebundelde reserve aan het eind van de kritieke keten, in plaats van marge in elke taak.',
        },
        {
          term: 'Aanvoerbuffer',
          def: 'Reserve waar een zijketen in de kritieke keten uitkomt, zodat die niet hoeft te wachten.',
        },
        {
          term: 'Koortsgrafiek',
          def: 'Grafiek van bufferverbruik tegen voortgang van de kritieke keten, met groen, oranje en rood.',
        },
        {
          term: 'Managementreserve',
          def: 'Reserve voor onvoorziene zaken, beheerd buiten de projectleider om, vaak door de sponsor.',
        },
      ],
    },
    {
      id: 'pm.plan.risk',
      gist: 'Een bruikbare risicolijst noemt een concrete gebeurtenis, een eigenaar met naam en een actie met datum, en wordt kort en regelmatig bekeken.',
      title: 'Een risicolijst die gebruikt wordt',
      pre: [
        {
          q: 'Je start een project en wilt vroeg risico’s vinden. Een collega stelt een premortem voor. Wat doe je in zo’n sessie?',
          hint: 'Vergelijk met een post-mortem en vraag wat er anders moet als je haar aan het begin houdt.',
          options: [
            'Je kijkt met het team terug op wat er in het vorige project misging',
            'Je berekent het budget dat voor risico’s nodig is',
            'Je stelt je voor dat het project is mislukt en schrijft op waarom',
            'Je laat het team stemmen welke risico’s het grootst zijn',
          ],
          answer: 'Je stelt je voor dat het project is mislukt en schrijft op waarom',
          why: 'Vraag je “wat kan er misgaan?”, dan is het vaak stil. Zeg je “het is mislukt, hoe kwam dat?”, dan durven mensen hun twijfel te noemen: dat was de opdracht. Terugkijken op een vorig project is nuttig, maar dat is een evaluatie.',
        },
      ],
      parts: [
        {
          id: 'whatis',
          title: 'Wat staat er in een risicolijst',
          teach: [
            'Een bakkerij start een project om stilstand te verminderen, en alles kan misgaan: de data, de mensen, het geld. Een risico is iets wat kan gebeuren en het project pijn zou doen. Een risicolijst (risk register) zet ze op een rij, elk met een kans, een impact (hoe erg), een risico-eigenaar en een actie met een datum.',
            'De risico-eigenaar is één persoon die het in de gaten houdt en handelt, geen afdeling. “Data kan slecht zijn” helpt niet. “De onderhoudsdata van voor 2023 is na de overstap naar het nieuwe systeem misschien onbruikbaar; eigenaar: Pieter; actie: testexport in week 1” wel.',
          ],
          why: [
            'Een lijst waarin alleen staat wat er mis kan gaan, leidt tot niets. Pas met kans, impact, eigenaar en actie weet je wat het belangrijkste is en wie er morgen iets mee doet.',
            'Wat van een afdeling is, is van niemand: iedereen gaat ervan uit dat een ander het doet. Een naam en een datum maken het risico controleerbaar.',
          ],
          simpler: [
            'Denk aan een bord “let op, gladde vloer” zonder dat iemand wiens taak het is om het weg te halen. Het bord helpt pas als er ook staat wie de vloer droogmaakt en wanneer.',
            'Denk aan een huisgenoot die zegt: “iemand moet de afwas doen”. Er gebeurt niets. Zeg je: “Pieter, vanavond na het eten”, dan weet iedereen wie en wanneer.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'score',
          title: 'Scores en beheersmaatregelen',
          teach: [
            'Veel teams scoren kans en impact van 1 tot 5 en vermenigvuldigen, dus een risico scoort 1 tot 25. Zie die score als sorteerhulp, niet als waarheid: een 12 is niet echt erger dan een 10.\n\nDe actie is de beheersmaatregel (mitigation): wat je nu doet om het risico kleiner of minder schadelijk te maken. “Monitoren” is geen beheersmaatregel. “Testexport in week 1” wel.',
          ],
          why: [
            'Kans en impact zijn meestal gissingen, dus een klein verschil in score zegt weinig. De score helpt je de lijst te ordenen; wat het risico kleiner maakt, is een concrete actie.',
          ],
          simpler: [
            'Denk aan de jury bij kunstschaatsen: twee schaatsers met bijna hetzelfde cijfer zeggen weinig over wie beter was. Het cijfer sorteert grof; je beslist op wat je zag.',
          ],
          ask: [
            'r4',
            'r6',
          ],
        },
        {
          id: 'alive',
          title: 'De lijst levend houden',
          teach: [
            'De meeste risicolijsten sterven na de kick-off, de startbijeenkomst. Houd de jouwe levend: alleen de top vijf komt in elke stuurgroep (de managers die het project bewaken) langs, en de eigenaar vertelt wat er sindsdien gebeurd is.\n\nRisico’s die uitkomen worden issues: problemen die nu spelen en aangepakt moeten worden, niet alleen gevolgd. Voeg nieuwe risico’s toe zodra je ze hoort, vaak bij het koffieapparaat.\n\nDat apparaat heeft soms een actuelere risicolijst dan de projectmap.',
          ],
          why: [
            'Een lijst zonder vast moment om hem te bekijken, raakt ongemerkt verouderd. Door elke keer maar vijf risico’s en hun eigenaren te bespreken, kost het weinig tijd en blijft de lijst actueel.',
          ],
          simpler: [
            'Denk aan een plantje op je bureau. Giet je het elke week een beetje, dan leeft het. Zet je het na de eerste dag in de kast, dan is het binnen korte tijd dood.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'premortem',
          title: 'De premortem',
          teach: [
            'De premortem, beschreven door Gary Klein in 2007: “Stel, het is over zes maanden en dit project is mislukt. Schrijf alleen op waarom.” Haal daarna per ronde één reden per persoon op.',
            'Omdat het mislukken als feit wordt voorgesteld, noemen mensen dingen die ze anders niet zeggen: de sponsor vertrekt misschien, de nachtploeg accepteert het niet, de IT-aanpassing heeft geen budget. Klein haalt Mitchell, Russo en Pennington (1989) aan: volgens hem vergroot deze “prospective hindsight” (terugkijken vanuit een bedachte toekomst) het vermogen om de juiste redenen te noemen met 30%.',
          ],
          why: [
            'Wie vraagt wat er mis kan gaan, krijgt vaak voorzichtige antwoorden, en wat gevoelig ligt blijft onbesproken. Een mislukking als feit maakt het gewoon om te zeggen wat je al dacht.',
            'Terugkijken geeft de geest een concrete uitkomst om te verklaren, en dat levert meer en scherpere redenen op dan vooruitkijken naar iets vaags.',
          ],
          simpler: [
            'Denk aan een vriend die vraagt: “Wat kan er misgaan met mijn nieuwe winkel?” Je zegt voorzichtig “weinig”. Zegt hij: “De winkel is na een jaar failliet, waarom?”, dan noem je meteen de huur, de concurrent en de locatie.',
            'Denk aan een detective die het misdrijf al kent en terug redeneert. Dat gaat makkelijker dan voorspellen wat er zou kunnen gebeuren.',
          ],
          example: {
            kind: 'worked',
            text: 'Bij de kick-off van een stilstandproject bij een bakkerij doe je een premortem van 20 minuten met zes mensen. Redenen die boven komen: “onderhoud had nooit tijd door de zomerpiek” (drie mensen), “operators stopten na twee weken met stops registreren”, “de nieuwe manager blies het af”. De belangrijkste maak je tot regels in de risicolijst.\n\nZomerpiek: kans hoog, impact hoog, eigenaar de onderhoudsmanager, actie: analyse voor juni plannen en per monteur 4 uur per week reserveren. Registreren: eigenaar de ploegleider, actie: registreren met één tik op de lijnterminal (het scherm bij de lijn) voor week 3. Elke stuurgroep begint met de top vijf van de lijst.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'people',
          title: 'Gevoelige risico’s',
          teach: [
            'De mensenkant: sommige risico’s zijn gevoelig, zoals “de plantmanager gelooft er eigenlijk niet in”. Zet dat niet in een lijst die de plantmanager leest. Formuleer het als thema (“sponsorschap en zichtbare steun”) en bespreek het echte punt één op één met wie er iets aan kan doen.',
            'Weet je niet hoe groot de kans is, zeg dat en plan een goedkope test. Scherpe vraag per toprisico: “Wat zien we als eerste als dit begint te gebeuren?”',
          ],
          why: [
            'Staat een gevoelig punt letterlijk in een lijst die de betrokkene leest, dan verlies je zijn steun. Als thema blijft het risico zichtbaar zonder iemand aan te vallen.',
            'Een test geeft een echt antwoord voor weinig geld, terwijl gissen een schijnzeker getal oplevert. De vraag naar het eerste teken maakt een risico opspoorbaar voordat het groot is.',
          ],
          simpler: [
            'Denk aan een collega die jouw presentatie slecht vindt. Zet je dat in de groepsmail, dan krijg je ruzie. Je loopt liever even naar hem toe en vraagt rustig onder vier ogen wat hem stoort.',
            'Denk aan een bergbeklimmer die niet weet of het weer omslaat. Hij stuurt eerst een goedkope verkenner vooruit en let onderweg op de eerste wolken, niet pas op de storm.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “De risicolijst? Staat ergens in de projectmap, denk ik.”',
      recall: [
        {
          q: 'Uit een risicolijst moet je kunnen lezen wat er mis kan gaan, wie erop let en wat hij doet. Welke regel is zo bruikbaar?',
          options: [
            '“Datakwaliteit is mogelijk een probleem; eigenaar: het team; actie: de data blijven monitoren”',
            '“Onderhoudsdata van voor 2023 misschien onbruikbaar; eigenaar: Pieter; testexport in week 1”',
            '“Er kan weerstand zijn op de werkvloer; eigenaar: de afdeling; actie: er goed over communiceren”',
            '“IT-risico’s: middel, impact 3, kans 4, score 12; eigenaar volgt”',
          ],
          answer: '“Onderhoudsdata van voor 2023 misschien onbruikbaar; eigenaar: Pieter; testexport in week 1”',
          why: 'Pieter weet wat hij in week 1 moet doen, en daarna weten jullie of de data deugt. Bij “het team” denkt iedereen dat een ander het doet. En “monitoren” of “communiceren” zegt niet wat er morgen gebeurt.',
        },
        {
          q: 'Je risicolijst is na de kick-off niet meer bekeken. Wat is de beste manier om hem levend te houden?',
          options: [
            'Per kwartaal de hele lijst opnieuw scoren en rondsturen aan de stuurgroep',
            'Aan het begin zo volledig mogelijk maken en bijwerken bij issues',
            'Na een stuurgroep de lijst naar het hele team mailen',
            'De top vijf in de stuurgroep bespreken, met de eigenaren aan het woord',
          ],
          answer: 'De top vijf in de stuurgroep bespreken, met de eigenaren aan het woord',
          why: 'Moet een eigenaar elke keer vertellen wat hij deed, dan doet hij ook iets. En met vijf risico’s is dat in tien minuten klaar. Een lijst in de mail leest bijna niemand, en na drie maanden is er al van alles veranderd.',
        },
        {
          q: 'Een risico op je lijst: de plantmanager gelooft eigenlijk niet in het project. De plantmanager leest de lijst mee. Wat doe je?',
          options: [
            'Je zet het letterlijk in de lijst, want een risicolijst moet eerlijk zijn',
            'Je laat het weg uit de lijst en let er zelf op',
            'Je zet het neutraal in de lijst en bespreekt het echte punt één op één',
            'Je vertelt het de sponsor, zodat hij de plantmanager zelf overtuigt',
          ],
          answer: 'Je zet het neutraal in de lijst en bespreekt het echte punt één op één',
          why: 'Leest hij “plantmanager gelooft er niet in”, dan ben je hem kwijt. Schrijf bijvoorbeeld “steun van het management”, en vraag hem zelf wat hem tegenhoudt. Laat je het weg, dan let niemand erop.',
        },
        {
          q: 'Bij een premortem zeg je: “Stel, het is over zes maanden en dit project is mislukt. Schrijf op waarom.” Waarom levert dat meer op dan vragen wat er mis kan gaan?',
          options: [
            'Als het mislukken een feit is, noemen mensen wat ze anders verzwijgen',
            'Terugkijken gaat sneller, dus de lijst is in twintig minuten klaar',
            'De redenen komen dan meteen met kans en impact op de risicolijst',
            'Mensen noemen dan vooral risico’s die in het vorige project uitkwamen',
          ],
          answer: 'Als het mislukken een feit is, noemen mensen wat ze anders verzwijgen',
          why: 'Omdat het mislukken als feit wordt voorgesteld, noemen mensen dingen die ze anders niet zeggen, zoals een sponsor die misschien vertrekt; volgens Klein noemen ze zo 30% meer juiste redenen. Snelheid is bijzaak, kans en impact scoor je daarna, en een premortem kijkt vooruit naar dit project, niet terug naar het vorige.',
        },
        {
          q: 'Het risico: de machinedata van voor 2023 is misschien onbruikbaar. Welke acties zijn goede beheersmaatregelen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De data blijven monitoren tijdens het project',
            'In week 1 een testexport doen en de uitkomst laten controleren',
            'Het risico in de lijst zetten en erover praten in de stuurgroep',
            'Een tweede bron vastleggen, zoals de logboeken van de ploegleiders',
            'Een terugvalplan met handmatig noteren voor de eerste twee weken',
          ],
          answers: [
            'In week 1 een testexport doen en de uitkomst laten controleren',
            'Een tweede bron vastleggen, zoals de logboeken van de ploegleiders',
            'Een terugvalplan met handmatig noteren voor de eerste twee weken',
          ],
          why: 'Na de testexport weet je of de data klopt, en met een tweede bron of briefjes kun je altijd verder. Blijf je alleen kijken of erover praten, dan is de data in week 5 nog even slecht.',
        },
        {
          q: 'Je team praat elke week over wat er in het project mis kan gaan. Daarbij vallen deze vier woorden. Koppel elk woord aan de uitleg.',
          kind: 'match',
          pairs: [
            [
              'Risico-eigenaar',
              'Eén persoon die het risico in de gaten houdt en handelt',
            ],
            [
              'Beheersmaatregel',
              'Wat je nu doet om het risico kleiner te maken',
            ],
            [
              'Issue',
              'Een risico dat is uitgekomen en nu speelt',
            ],
            [
              'Premortem',
              'Je stelt je voor dat het project is mislukt en schrijft op waarom',
            ],
          ],
          why: 'Een risico zonder eigenaar en maatregel is alleen een zorg op papier. Komt het uit, dan heet het een issue en moet je het nu oplossen. Met een premortem vind je risico’s die mensen anders niet hardop zeggen.',
        },
        {
          q: 'Je geeft elk risico een score: de kans keer het gevolg, allebei geschat van 1 tot 5. Risico A krijgt 3 × 4 = 12 en risico B 2 × 5 = 10. Wat doe je met dat verschil?',
          options: [
            'De score gebruiken om te sorteren, en beide risico’s bespreken',
            'Risico B valt af, want de score is lager en dus is het risico kleiner',
            'Je rekent de scores om naar een percentage voordat je ze bespreekt',
            'Je geeft risico A een eigenaar en laat risico B zonder eigenaar staan',
          ],
          answer: 'De score gebruiken om te sorteren, en beide risico’s bespreken',
          why: 'De cijfers zijn schattingen. Had iemand bij B de kans een punt hoger ingeschat, dan stond B met 15 bovenaan. Gebruik de score dus om te zien wat je eerst bespreekt, en geef beide een eigenaar en een actie.',
        },
      ],
      situation: {
        scene: 'Je zit bij de kick-off van een project bij een netbeheerder om de werkvoorbereiding (vergunningen, materiaal en ploegen klaarzetten voor een klus) te versnellen. De sfeer is beleefd. Niemand noemt zorgen, maar vorige week hoorde je van een planner dat “dit al twee keer eerder geprobeerd is”.',
        ask: 'Hoe krijg je de echte risico’s boven tafel?',
        model: 'Ik zou een korte premortem doen: “Stel, het is over een jaar en dit project is mislukt, net als de vorige twee. Schrijf alleen op waarom.” Daarna per ronde één reden per persoon ophalen. Ook zou ik open vragen: “Wat gebeurde er met de eerdere pogingen?” en de belangrijkste redenen omzetten in risico’s met een eigenaar en een actie.',
        rubric: [
          'Gebruikt een premortem of iets vergelijkbaars om risico’s veilig te laten benoemen',
          'Vraagt open naar de eerdere pogingen',
          'Zet redenen om in risico’s met een eigenaar en een actie',
        ],
        pushback: {
          lines: [
            '“Waarom die oude pogingen erbij halen? Dan wordt iedereen al negatief voordat we begonnen zijn.”',
            '“Die projecten zijn mislukt door de mensen van toen. Dit team is anders.”',
          ],
          model: '“Ik wil er ook niet in blijven hangen. Maar als iets het twee keer heeft tegengehouden, kan het ons ook tegenhouden. Geef me een kwartier in de volgende sessie: wat ging er toen mis, en wat is er nu anders? Wat eruit komt, gaat op de risicolijst met een eigenaar.”',
          rubric: [
            'Erkent de zorg over negativiteit',
            'Houdt leren van eerdere pogingen op tafel',
            'Stelt een korte, concrete sessie voor met eigenaren voor de risico’s',
          ],
        },
      },
      sayIt: 'Leg een teamleider bij de klant in 60 seconden uit hoe een premortem werkt en waarom het helpt.',
      terms: [
        {
          term: 'Risicolijst',
          def: 'Lijst met risico’s met kans, impact, eigenaar en een actie met datum.',
        },
        {
          term: 'Risico-eigenaar',
          def: 'De ene persoon die een risico volgt en zorgt dat de actie gebeurt.',
        },
        {
          term: 'Beheersmaatregel',
          def: 'Een actie die je nu neemt om een risico kleiner of minder schadelijk te maken.',
        },
        {
          term: 'Premortem',
          def: 'Je voorstellen dat het project mislukt is en opschrijven waarom, om risico’s vroeg te vinden.',
        },
        {
          term: 'Issue',
          def: 'Een risico dat is uitgekomen en nu aangepakt moet worden.',
        },
      ],
    },
    {
      id: 'pm.plan.raci',
      gist: 'Een RACI zet per resultaat vast wie het doet, wie eigenaar is (precies één), wie input geeft en wie het hoort.',
      title: 'Rollen en de sponsor',
      pre: [
        {
          q: 'Je begint een verbeterproject bij een klant en maakt afspraken over wie wat doet. Welke afspraak blijft bij zulke projecten het vaakst vaag?',
          options: [
            'Wat de sponsor concreet gaat doen',
            'Wie het werk voor de klant uitvoert',
            'Welke ploegleider de planning bijhoudt',
            'Hoe vaak de stuurgroep bij elkaar komt',
          ],
          answer: 'Wat de sponsor concreet gaat doen',
          why: 'De sponsor wordt vaak genoemd maar zelden uitgeschreven: wat hij doet, binnen welke tijd hij beslist en hoe je hem bereikt. Daarom schrijf je die rol met hem samen op.',
        },
      ],
      parts: [
        {
          id: 'letters',
          title: 'De vier letters van RACI',
          model: { id: 'pm.plan.raci.letters', after: 1 },
          teach: [
            'Bij een kabelfabriek verbeter je de wekelijkse productieplanning. Wie doet wat, en wie beslist? RACI is een tabel met rollen per resultaat (deliverable), met vier letters. In Nederland gebruik je gewoon de Engelse woorden.\n\nResponsible: wie het werk doet. Accountable: wie eigenaar is van het resultaat en zegt “dit is af”, precies één persoon. Consulted: wie vooraf input geeft, in gesprek. Informed: wie het achteraf hoort, eenrichtingsverkeer.',
            'Twee namen onder A betekent dat niemand eigenaar is. Tien namen die allemaal C zijn, betekent trage besluiten.\n\nEn “het team” onder A? Vraag na de training of “het team” de ballen meeneemt, en tel hoeveel er op het veld blijven liggen.',
          ],
          why: [
            'Bij werk dat meerdere mensen raakt, denkt ieder dat een ander beslist of het af is. Vaste letters per resultaat maken zichtbaar wie doet, wie beslist, wie meedenkt en wie het hoort.',
            'Bij twee eigenaren kan elk van hen de ander laten beslissen. En wie bij elk besluit eerst tien mensen hoort, wacht op een rondje meningen.',
          ],
          simpler: [
            'Denk aan een buurtbarbecue. Eén buurman bakt het vlees (doet het werk), de voorzitter van de buurtvereniging zegt “het is geregeld” (eigenaar), een paar buren denken mee over het menu en de rest krijgt een bericht.',
            'Denk aan twee kapiteins op één schip: ze sturen elk een kant op en niemand voelt zich verantwoordelijk. En een bemanning die bij elke bocht stemt, raakt nooit aan de overkant.',
          ],
          ask: [
            'r4',
            'r5',
          ],
        },
        {
          id: 'owner',
          title: 'Eén eigenaar, van de klant',
          teach: [
            'Eén eigenaar per resultaat, waar het kan van de kant van de klant. Jij kunt responsible zijn voor de analyse; de planningsmanager moet accountable zijn voor het nieuwe planningsproces, want hij moet het draaien als jij weg bent.',
            'Wil de klant geen enkel resultaat bezitten, dan heb je een project waar ze naar kijken, niet een project dat ze doen. Dat is een rode vlag (red flag, een waarschuwingssignaal) om in week één te benoemen.',
          ],
          why: [
            'Wie het resultaat bezit, zorgt dat het blijft draaien. Is de consultant eigenaar, dan stopt het zorgen als hij vertrekt en blijft er niets over.',
            'Een klant die niets wil bezitten, laat het werk aan jou en zal het niet overnemen. Door dat in week één te zeggen, is er nog tijd om het te veranderen.',
          ],
          simpler: [
            'Denk aan een oppas die een nieuw bedtijdritueel invoert. Gaan de ouders het zelf niet doen, dan is het weg zodra de oppas vertrekt. Het ritueel moet van de ouders zijn.',
            'Denk aan een leerling die elke fietsles meekijkt maar nooit zelf op de fiets stapt. Dat zie je al in de eerste les, en dan kun je er nog iets aan doen.',
          ],
          ask: [
            'r0',
            'r1',
          ],
        },
        {
          id: 'sponsor',
          title: 'De sponsor expliciet maken',
          teach: [
            'Maak de rol van de sponsor expliciet: de senior persoon bij de klant die het project steunt, beslist en obstakels opruimt. Schrijf het samen met hem op: zit elke vier weken de stuurgroep voor, beslist binnen een week over scopewijzigingen, ruimt obstakels op die jij escaleert, en legt de organisatie uit waarom dit ertoe doet.\n\nVraag: “Waar kan ik op je rekenen, en hoe bereik ik je als iets vastzit?”',
          ],
          why: [
            'Een sponsor die alleen “formeel” sponsor is, is er niet als je hem nodig hebt. Concrete taken met een termijn, door hemzelf toegezegd, maken zijn rol controleerbaar.',
          ],
          simpler: [
            'Denk aan een buurman die zegt “vraag maar als je hulp nodig hebt”. Dat is aardig, maar hij komt niet. Spreek je af: “zaterdagochtend, jij houdt de ladder vast”, dan staat hij er.',
          ],
          example: {
            kind: 'worked',
            text: 'Project om de wekelijkse productieplanning bij een kabelfabriek te verbeteren. Je maakt een eerste RACI voor vier resultaten.\n\nVoor “nieuw wekelijks planningsoverleg”: R de planner, A de operations manager, C de ploegleiders en verkoop, I de plantmanager. Voor “capaciteitsmodel” (een sheet met hoeveel uur elke machine per week kan maken): R jij, A de planner.\n\nDaarna zit je 30 minuten met de sponsor, de plantmanager, en spreek je vier dingen op papier af: hij zit elke vier weken de stuurgroep voor, beslist binnen een week over scope, opent het gesprek met verkoop als je daar vastloopt, en vertelt de ploegleiders in het maandoverleg waarom dit project ertoe doet.',
          },
          ask: [
            'r3',
          ],
        },
        {
          id: 'conflict',
          title: 'Conflicten boven water halen',
          teach: [
            'Het RACI-gesprek brengt conflicten boven. Twee managers denken allebei dat zij over het ploegenrooster beslissen.\n\nLos het niet zelf op: “Ik zie hier twee namen staan. Wie beslist er als jullie het oneens zijn?” Komen ze er niet uit, dan gaat het naar de sponsor. Liever in week 2 ontdekken dan in week 12.',
          ],
          why: [
            'Een onenigheid over wie beslist komt toch boven, alleen later en duurder, als er al werk op gebouwd is. Zelf kiezen neemt de beslissing van de klant over en wekt wrevel.',
          ],
          simpler: [
            'Denk aan twee ouders die allebei denken dat zij bepalen hoe laat het kind naar bed gaat. Beter dat het aan de keukentafel blijkt dan midden in een ruzie op een vrijdagavond.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'pitfalls',
          title: 'Valkuilen en varianten',
          teach: [
            'Bekende valkuilen: een RACI die de consultant alleen maakte en nooit besprak; te veel C’s, zodat elke keuze op een rondje meningen wacht; de tabel opgeborgen en vergeten.',
            'Over varianten verschillen experts. Sommigen voegen een S toe voor Support (RASCI); anderen gebruiken DACI, met een D voor de ene Driver en een A voor de Approver. De letters tellen minder dan het gesprek. Scherpe vraag: “Als dit misgaat, wiens telefoon gaat dan?”',
          ],
          why: [
            'Een tabel die niemand besprak, is van niemand en wordt niet gebruikt. Pas door het gesprek erover nemen de mensen de rol aan die er voor hen staat.',
            'Elke variant lost een eigen probleem op, maar het doel blijft dat iedereen weet wie beslist en wie er gebeld wordt als het misgaat.',
          ],
          simpler: [
            'Denk aan een brandoefening die alleen op papier bestaat. Als niemand de vluchtroute heeft doorgelopen, weet niemand de weg als het er echt op aankomt. Het gesprek erover is de oefening.',
            'Denk aan een lijst met noodnummers op de koelkast. Of er nu een kolom meer of minder op staat, het gaat erom dat je weet wie je belt.',
          ],
          ask: [
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “De sponsor? Formeel is dat de plantmanager, maar die heb ik sinds de kick-off niet meer gezien.”',
      recall: [
        {
          q: 'In je overzicht van rollen staan bij het resultaat “capaciteitsmodel” twee mensen als eindverantwoordelijke: de planner en de ploegleider. Wat is het probleem en wat doe je?',
          options: [
            'Geen probleem: twee eigenaren zorgen voor een back-up',
            'Niemand is echt eigenaar; vraag wie beslist en schrijf één naam op',
            'Te veel: zet de ploegleider zelf op “meedenken” en laat de planner staan',
            'Schrap beiden: eindverantwoordelijk is degene die het werk uitvoert',
          ],
          answer: 'Niemand is echt eigenaar; vraag wie beslist en schrijf één naam op',
          why: 'Zijn de twee het oneens, dan kan niemand de knoop doorhakken. Er hoort één naam te staan, liefst van iemand bij de klant. Komen ze er niet uit, dan beslist de sponsor. Kies je zelf, dan beslis jij iets wat van de klant is.',
        },
        {
          q: 'Als consultant sta jij in het rollenoverzicht als eindverantwoordelijke voor het nieuwe planningsproces van de klant. Wat is daar het grootste risico van?',
          options: [
            'Het resultaat wordt duurder, want de klant betaalt jouw uren langer',
            'Het resultaat komt trager, want jij beslist over de scope',
            'Zodra jij weg bent, is er niemand die het proces draait en bewaakt',
            'De stuurgroep kan jouw resultaat dan niet meer goedkeuren',
          ],
          answer: 'Zodra jij weg bent, is er niemand die het proces draait en bewaakt',
          why: 'De klant moet het straks zelf draaien, dus iemand daar moet er nu al over beslissen. Ben jij de eigenaar, dan leert niemand dat. Langer betalen is ook vervelend, maar een proces dat stilvalt als jij weggaat, is erger.',
        },
        {
          q: 'Je schrijft met de klant op wie over welk onderwerp beslist. Twee managers blijken allebei te denken dat zij over het ploegenrooster gaan. Wat doe je?',
          options: [
            'Zelf beslissen, als neutrale partij met het overzicht van het project',
            'De manager met de hoogste rang opschrijven en de ander laten meedenken',
            'Beiden opschrijven en in de praktijk laten blijken wie het wordt',
            'Hen vragen wie bij onenigheid beslist, en anders de sponsor laten kiezen',
          ],
          answer: 'Hen vragen wie bij onenigheid beslist, en anders de sponsor laten kiezen',
          why: 'Wie over het rooster gaat, is een keuze van de klant en niet van jou. Laat je het open, dan botsen ze zodra het rooster echt verandert. Nu kost het één gesprek, later houdt het je project op.',
        },
        {
          kind: 'best',
          q: 'Je sponsor heeft ja gezegd tegen het project, maar niet tegen wat hij zelf gaat doen. Je wilt zijn rol duidelijk maken. Wat is de beste manier?',
          options: [
            'Met hem opschrijven wat hij doet, zoals binnen een week beslissen over scope',
            'Hem uitnodigen voor de overleggen, zodat hij op de hoogte blijft van de voortgang',
            'De taken van een sponsor uit een handboek overnemen en hem laten lezen',
            'Het team laten opschrijven wat de sponsor moet doen en dat aan hem voorleggen',
          ],
          answer: 'Met hem opschrijven wat hij doet, zoals binnen een week beslissen over scope',
          close: 'Het team laten opschrijven wat de sponsor moet doen en dat aan hem voorleggen',
          why: 'Samen opgeschreven, met een termijn, is de rol te controleren en heeft hij er zelf ja op gezegd. Je team laten opschrijven wat het verwacht is de beste tweede: kies dat als je hem pas over weken spreekt, maar het blijft een wens tot hij toezegt.',
        },
        {
          q: 'In het rollenoverzicht (RACI) van je project staat bij “nieuwe weekplanning”: Kim is Responsible, Bas is Accountable, Jan is Consulted en Els is Informed. Wat mag je dan verwachten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Kim beslist of de weekplanning goed genoeg is',
            'Bas keurt de weekplanning goed als ze af is',
            'Jan geeft advies voordat het besluit valt',
            'Bas maakt de weekplanning, want hij is eindverantwoordelijk',
            'Els hoort wat er is besloten',
          ],
          answers: [
            'Bas keurt de weekplanning goed als ze af is',
            'Jan geeft advies voordat het besluit valt',
            'Els hoort wat er is besloten',
          ],
          why: 'Responsible is wie het werk doet: Kim maakt de planning. Accountable is wie eigenaar is van het resultaat en zegt dat het af is, en dat is één persoon: Bas. Jan denkt vooraf mee in een gesprek, Els krijgt het achteraf te horen.',
        },
        {
          q: 'Het magazijn krijgt een nieuwe indeling. In het rollenoverzicht (RACI) krijgt ieder een letter. Welke letter past bij welke persoon?',
          kind: 'match',
          pairs: [
            ['R', 'Sofie tekent de nieuwe plek van elk schap'],
            ['A', 'Henk, de chef, verklaart de indeling klaar of stuurt haar terug'],
            ['C', 'Ali, op de heftruck, zegt voor de keuze waar het krap wordt'],
            ['I', 'Noor van inkoop krijgt na het besluit de tekening'],
          ],
          why: 'Sofie maakt de tekening, dus zij is Responsible. Henk is eigenaar van het resultaat: Accountable, en dat is er precies één. Ali praat mee voor het besluit valt: Consulted. Noor hoort alleen wat er besloten is: Informed.',
        },
        {
          q: 'In je overzicht van rollen staan bij één resultaat negen mensen die vooraf mogen meedenken. Wat is het waarschijnlijke gevolg?',
          options: [
            'Elke keuze wacht op een rondje meningen, dus besluiten worden traag',
            'Niemand is eigenaar van het resultaat, want negen meedenkers tellen als eigenaar',
            'De sponsor krijgt negen adviezen en moet daar zelf uit kiezen',
            'Het resultaat wordt beter, dus de goedkeuring gaat sneller',
          ],
          answer: 'Elke keuze wacht op een rondje meningen, dus besluiten worden traag',
          why: 'Met negen meedenkers moet je eerst negen mensen horen voordat je kunt beslissen. Houd het aantal klein en laat de rest achteraf weten wat er is besloten.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een netbeheerder. De sponsor, een regiodirecteur, zegt bij de kick-off: “Ik steun dit volledig. Laat het maar weten als je iets nodig hebt.” Daarna vertrekt hij.',
        ask: 'Wat doe je de week erna?',
        model: 'Een half uur bij hem inplannen. “Dank voor je steun. Om het concreet te maken: kan ik erop rekenen dat je elke vier weken de stuurgroep voorzit, binnen een week beslist over scopewijzigingen, en helpt als we vastlopen bij een andere afdeling? En hoe bereik ik je snel als iets blokkeert?” Daarna een korte samenvatting sturen van wat we afspraken.',
        rubric: [
          'Volgt snel op in plaats van algemene steun te accepteren',
          'Stelt concrete taken voor de sponsor voor',
          'Bevestigt de afspraak op papier',
        ],
        pushback: {
          lines: [
            '“Ik zei toch dat ik erachter sta. Ik hoef niet bij elk overleg te zitten. Daar heb ik jou voor ingehuurd.”',
            '“Maandelijks een stuurgroep? Mijn agenda zit tot maart vol. Stuur me gewoon af en toe een update.”',
          ],
          model: '“Fijn dat je me dat vertrouwen geeft, en je hoeft niet bij elk overleg. Ik heb je nodig voor drie besluiten dit kwartaal, en de teams moeten zien dat je erachter staat. Elke vier weken een halfuur is genoeg. Zal ik nu bij je secretariaat het eerste moment vragen?”',
          rubric: [
            'Erkent zijn vertrouwen en zijn volle agenda',
            'Maakt concreet wat de rol van sponsor vraagt',
            'Stelt een klein, vast moment voor en plant het in',
          ],
        },
      },
      sayIt: 'Leg een nieuw projectlid in 60 seconden uit wat RACI betekent en waarom maar één persoon accountable kan zijn.',
      terms: [
        {
          term: 'RACI',
          def: 'Responsible, Accountable, Consulted, Informed: rollen per resultaat.',
        },
        {
          term: 'Responsible',
          def: 'Degene of degenen die het werk aan een resultaat doen.',
        },
        {
          term: 'Accountable',
          def: 'De ene persoon die eigenaar is van het resultaat en zegt dat het af is.',
        },
        {
          term: 'Consulted',
          def: 'Mensen die vooraf om input gevraagd worden, in gesprek over en weer.',
        },
        {
          term: 'Informed',
          def: 'Mensen die achteraf over het resultaat horen, eenrichtingsverkeer.',
        },
        {
          term: 'Sponsor',
          def: 'De senior persoon bij de klant die het project steunt, besluiten neemt en obstakels opruimt.',
        },
      ],
    },
    {
      id: 'pm.plan.capacity',
      gist: 'Plan met de uren die mensen echt vrij hebben, niet met hun contract; overbelasting los je op met leveling, desnoods met een latere einddatum.',
      title: 'Mensen en capaciteit plannen',
      pre: [
        {
          q: 'Een ploegleider staat voor 100% in je project, maar draait ook zijn gewone ploeg. Met hoeveel projecturen per week plan je?',
          options: [
            '40 uur, want zo staat het in de afspraak',
            'Wat hij echt vrij heeft: vaak 4 tot 8 uur',
            '20 uur, de helft van zijn week, als redelijk compromis',
            'Zoveel als het project in die week nodig heeft',
          ],
          answer: 'Wat hij echt vrij heeft: vaak 4 tot 8 uur',
          why: 'Zijn ploeg gaat voor als er een storing is, wat er ook in de afspraak staat. Plan je 40 uur, dan loop je na een week al achter. Vraag hem dus hoeveel uur hij vorige week echt overhad.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Een planning die niet uitvoerbaar is',
          teach: [
            'Een planning die klopt qua afhankelijkheden kan toch onuitvoerbaar zijn, omdat dezelfde mensen op te veel plekken tegelijk staan. Bij klanten is dat eerder regel dan uitzondering: de onderhoudsengineer, de planner en de ploegleider zitten in jouw project naast hun gewone werk.\n\nDaarom kijk je naast de tijdlijn ook naar de belasting per persoon of rol, week voor week.',
          ],
          why: [
            'De volgorde van taken zegt niets over wie ze uitvoert. Heeft één persoon twee taken in dezelfde week, dan kan hij ze niet allebei doen en schuift er iets op.',
          ],
          simpler: [
            'Denk aan een schoonmaakploeg met één medewerker die in twee panden tegelijk moet werken. Elk pand heeft een eigen kloppend schema, maar de medewerker kan maar op één plek zijn.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'histogram',
          title: 'Het resourcehistogram',
          model: { id: 'pm.plan.capacity.histogram', after: 1 },
          teach: [
            'Een resourcehistogram (resource histogram) is een staafdiagram met per week de geplande uren van een persoon of rol, met een lijn voor wat hij beschikbaar is. Staven boven de lijn zijn overbelasting (overallocation): meer werk gepland dan er uren zijn.',
            'Beschikbaarheid is zelden 40 uur per week. Na overleg, storingen en gewoon werk houdt een ploegleider voor het project vaak maar 4 tot 8 uur over. Vraag het, en reken met dat getal.',
          ],
          why: [
            'Een staaf boven de lijn laat in één blik zien in welke week iemand te veel heeft. Zonder dat beeld merk je het pas als het werk vertraagd is.',
            'Het contract zegt hoeveel uur iemand werkt, niet hoeveel hij vrij heeft voor jouw project. Plan je op de volle week, dan plan je uren die er niet zijn.',
          ],
          simpler: [
            'Denk aan een emmer onder een kraan met een streep voor “vol”. Komt het water boven de streep, dan loopt de emmer over. Het histogram is die streep voor iemands week.',
            'Denk aan een abonnement van “onbeperkt” internet dat in de praktijk traag wordt. Wat op papier staat, is niet wat je echt krijgt; vraag naar wat er werkelijk over is.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'leveling',
          title: 'Leveling en smoothing',
          teach: [
            'Resource leveling verschuift taken tot niemand meer overbelast is, ook als de einddatum daardoor later wordt. Het kritieke pad, de langste keten van afhankelijk werk die de einddatum bepaalt, kan veranderen: een taak die op dezelfde engineer moet wachten, wordt ineens kritiek.',
            'Resource smoothing is milder: je schuift alleen binnen de speling (hoeveel een taak mag opschuiven zonder dat het eind verschuift), zodat pieken afvlakken zonder dat de einddatum verandert. Lukt dat niet, dan moet je kiezen: later klaar, meer mensen, of minder werk.',
          ],
          why: [
            'Wie overbelast is, kan niet twee dingen tegelijk. Schuiven tot er ruimte is, lost dat op, maar het werk dat na de verschoven taak komt, schuift mee.',
            'Speling is tijd die een taak mag opschuiven zonder iets te vertragen. Blijf je daarbinnen, dan verandert er niets aan de einddatum; zonder speling kost elke verschuiving tijd, mensen of inhoud.',
          ],
          simpler: [
            'Denk aan een drukke agenda. Je verplaatst een afspraak naar een rustiger dag: dat kan als er geen deadline is. Moet alles voor vrijdag klaar, dan blijft alleen kiezen over: later, hulp of minder.',
            'Denk aan het verspreiden van een klus over meerdere avonden in plaats van één. De avond ervoor is minder druk, maar de klus is nog steeds op tijd klaar zolang je ruimte hebt.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een metaalbewerker heeft de onderhoudsengineer 8 uur per week voor jouw project. Gepland: een SMED-video-analyse (een omstelling filmen en stap voor stap uitpluizen), 16 uur, verdeeld over week 3 en 4; en een storingsanalyse van 12 uur in week 4, met 2 weken totale speling. Het histogram toont week 3: 8 uur, week 4: 20 uur.',
            ask: 'Hoe los je de overbelasting op zonder dat de einddatum schuift?',
            reveal: 'Week 4 is 20 − 8 = 12 uur te veel. De storingsanalyse heeft 2 weken speling, dus met resource smoothing schuif je haar naar week 5 en 6, 6 uur per week. Dan is week 4 8 uur, week 5 en 6 elk 6 uur: niemand boven de 8, einddatum gelijk.\n\nJe bevestigt het met zijn leidinggevende, want in die weken moet hij ook echt vrij zijn.',
          },
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'scarce',
          title: 'Schaarse specialisten',
          teach: [
            'Let op schaarse specialisten. Eén PLC-programmeur (die de besturing van machines programmeert) of één data-analist in drie projecten bepaalt vaak de doorlooptijd van alle drie. Schakelen kost bovendien tijd: Gerald Weinberg (1992) schatte als vuistregel dat iemand met twee projecten zo’n 20% verliest aan het wisselen.',
            'Plan zulke mensen in blokken, en spreek met hun leidinggevende af wanneer ze van jou zijn.',
          ],
          why: [
            'Wat iedereen nodig heeft, maar niemand anders kan, wordt de wachtrij van alle projecten. Bovendien kost het omschakelen tussen projecten tijd waarin niets af komt.',
            'Een aaneengesloten blok laat iemand doorwerken zonder te wisselen, en alleen de leidinggevende kan echt zeggen wat er in die weken blijft liggen.',
          ],
          simpler: [
            'Denk aan een invalkracht die elke dag op een andere school staat. Elke keer dat hij heen en weer reist en zich inleest, gaat tijd verloren, en alle scholen wachten op hem. Liever een hele week op één school.',
            'Denk aan een bibliothecaris die graag een week op een andere vestiging helpt. Het is de directeur die beslist of de eigen balie die week gesloten kan blijven.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'enough',
          title: 'Hoe precies moet het?',
          teach: [
            'Experts verschillen over hoe nauwkeurig dit moet. Uren per persoon per week voelt precies, maar is vaak schijnzekerheid; een grove check per rol per maand vangt de grote botsingen ook.',
            'De echte afspraak maak je met de lijnmanager, niet alleen met de medewerker: die zegt makkelijk ja. Scherpe vraag: “Wat laat hij liggen in de weken dat hij voor het project werkt?”',
          ],
          why: [
            'Schattingen van uren per week zijn zelf onzeker, dus het getal lijkt nauwkeuriger dan het is. Een grove check zoekt alleen de grote botsingen en kost veel minder moeite.',
            'Een medewerker wil graag helpen en zegt ja. Wat hij daarvoor laat liggen, bepaalt zijn manager, dus alleen daar kun je afspreken dat de tijd echt vrij is.',
          ],
          simpler: [
            'Denk aan een kleed kopen: op de centimeter meten is overdreven; een grove maat ziet of het in de kamer past. Dat vangt de grote fouten.',
            'Denk aan een koorlid dat toezegt mee te doen aan een optreden. Of het echt kan, hangt af van de werkgever, dus vraag daar of het vrij krijgt.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Kees doet het wel even. Kees doet alles even.”',
      recall: [
        {
          q: 'Een planner werkt 36 uur per week: 24 uur gaat naar gewoon planningswerk en 5 uur naar overleg en verstoringen. In week 7 staan 18 uur projecttaken op haar naam. Hoeveel uur is ze overbelast?',
          options: [
            '0 uur',
            '6 uur',
            '11 uur',
            '18 uur',
          ],
          answer: '11 uur',
          why: 'Beschikbaar voor het project: 36 − 24 − 5 = 7 uur. Gepland is 18 uur, dus 18 − 7 = 11 uur te veel.',
          hint: 'Bereken eerst wat er echt overblijft voor het project.',
        },
        {
          q: 'In je planning heeft de engineer in week 4 twaalf uur te veel werk. Hij wil wel overwerken, en een collega heeft tijd. De einddatum mag niet schuiven. Eén van zijn taken hoeft pas eind week 6 klaar te zijn. Wat doe je het eerst?',
          options: [
            'De taken van de engineer een week opschuiven',
            'De collega erbij halen en de taken verdelen',
            'Die ene taak later inplannen, in week 5 en 6',
            'Met de engineer twaalf uur overwerk afspreken',
          ],
          answer: 'Die ene taak later inplannen, in week 5 en 6',
          why: 'Die taak heeft ruimte, dus schuiven haalt de piek weg, kost niets en laat de einddatum staan. Overwerk kost geld en loopt via zijn manager, en een collega moet zich eerst inwerken. Bewaar dat voor een week waarin geen taak ruimte heeft. Schuif je al zijn taken op, dan schuift ook het eind.',
        },
        {
          q: 'Een engineer werkt 40 uur per week, verdeeld over twee projecten. Volgens een vuistregel van Weinberg gaat ongeveer 20% van zijn tijd op aan het schakelen daartussen. Hoeveel uur blijft er per week in totaal over voor het werk zelf?',
          options: [
            '32 uur',
            '20 uur',
            '8 uur',
            '16 uur',
          ],
          answer: '32 uur',
          why: '20% van 40 uur is 8 uur, dus er blijft 40 − 8 = 32 uur over voor twee projecten samen. Dat is hooguit 16 uur per project, en geen 20. Na elke wissel moet hij er weer even in komen, en dat zie je in geen enkele planning terug.',
        },
        {
          q: 'Je hebt een schaarse PLC-programmeur zes weken nodig en hij zegt direct ja. Met wie maak je de echte afspraak over zijn tijd?',
          options: [
            'Met de specialist zelf, want die weet het best wat hij aankan',
            'Met de sponsor, want die heeft het budget voor het project',
            'Met HR, want die gaat over zijn uren en contract',
            'Met zijn lijnmanager, die beslist wat er blijft liggen',
          ],
          answer: 'Met zijn lijnmanager, die beslist wat er blijft liggen',
          why: 'Hij wil graag helpen, maar zijn manager geeft hem ook ander werk. Zegt die manager zes weken lang “eerst dit”, dan sta jij stil. Spreek dus met hem af wat er zolang niet gebeurt.',
        },
        {
          q: 'Een engineer heeft in één week drie taken tegelijk. Sommige taken hebben speling: ze mogen wat later. Je gaat schuiven. De sponsor vraagt wat dat met de einddatum doet. Wat antwoord je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Schuif ik binnen de speling, dan blijft de einddatum staan”',
            '“De langste keten van taken blijft hoe dan ook gelijk”',
            '“Schuif ik verder dan de speling, dan kan de einddatum later worden”',
            '“Een taak die op deze engineer wacht, kan de einddatum gaan bepalen”',
            '“Ook zonder speling kan ik schuiven en de einddatum halen”',
          ],
          answers: [
            '“Schuif ik binnen de speling, dan blijft de einddatum staan”',
            '“Schuif ik verder dan de speling, dan kan de einddatum later worden”',
            '“Een taak die op deze engineer wacht, kan de einddatum gaan bepalen”',
          ],
          why: 'Schuiven binnen de speling heet smoothing: de einddatum blijft staan. Verder schuiven tot niemand te veel heeft, heet leveling. Dan kan een taak zo lang op dezelfde persoon wachten dat het hele project meewacht. Zonder speling is er geen ruimte om te schuiven.',
        },
        {
          q: 'Je controleert of niemand in je project te veel werk heeft in dezelfde week. Daarbij hoor je vier begrippen. Koppel elk begrip aan de uitleg.',
          kind: 'match',
          pairs: [
            [
              'Resourcehistogram',
              'Staafdiagram met per week de geplande uren van een persoon of rol',
            ],
            [
              'Overbelasting',
              'Meer werk gepland dan er uren beschikbaar zijn',
            ],
            [
              'Beschikbaarheid',
              'De uren die iemand echt voor het project kan besteden',
            ],
            [
              'Resource leveling',
              'Taken verschuiven tot niemand overbelast is, ook als het eind later komt',
            ],
          ],
          why: 'In het staafdiagram zie je per week of iemands werk boven zijn beschikbare uren uitkomt. Is dat zo, dan is hij overbelast. Je kunt taken dan verschuiven, maar daardoor kan het project later klaar zijn.',
        },
        {
          q: 'Je planning klopt qua afhankelijkheden, maar de uitvoering loopt toch vast. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'De sponsor heeft de einddatum niet bevestigd',
            'De taken zijn te kort geschat, dus de buffer is op',
            'Het kritieke pad is niet in de planning getekend',
            'Dezelfde mensen staan in dezelfde weken op te veel plekken tegelijk',
          ],
          answer: 'Dezelfde mensen staan in dezelfde weken op te veel plekken tegelijk',
          why: 'Afhankelijkheden zeggen niets over wie het werk doet. Heeft één persoon in dezelfde week te veel taken, dan kan het niet allemaal, hoe goed de volgorde ook is.',
        },
      ],
      situation: {
        scene: 'Metaalbewerker. De enige PLC-programmeur, Ahmed, zit in jouw celproject, in een machine-ombouw en in de storingsdienst. Jouw planning gaat ervan uit dat hij in week 5 en 6 elk 24 uur aan de cel werkt. Zijn leidinggevende, de technisch manager, zegt: “Ahmed regelt dat wel.”',
        ask: 'Wat doe je?',
        model: '“Ik wil Ahmed niet klemzetten. Volgens mijn histogram staat hij in week 5 en 6 over drie projecten op ruim 50 uur. Kunnen we samen kiezen welke weken hij van de cel is, en wat er in de ombouw schuift? Als dat niet kan, plan ik het programmeren van de cel na de ombouw en schuift onze proefproductie twee weken; dat meld ik dan aan de sponsor.”',
        rubric: [
          'Laat de overbelasting zien met een getal',
          'Maakt de afspraak met de lijnmanager, niet met Ahmed alleen',
          'Benoemt de gevolgen voor de planning als het niet kan',
        ],
        pushback: {
          lines: [
            '“Ahmed heeft altijd tijd gevonden. Jij maakt het ingewikkelder dan het is.”',
            '“Als ik hem in blokken voor jou vrijmaak, ligt de storingsdienst stil.”',
          ],
          model: '“Hij heeft altijd tijd gevonden, en dat zie je aan zijn overuren en aan de projecten die schuiven. Ik vraag geen hele weken: twee vaste dagen per week, en storingen gaan voor. Dan weten we allebei waar we aan toe zijn, en hoeft Ahmed niet te kiezen wie hij teleurstelt.”',
          rubric: [
            'Benoemt de verborgen kosten van “hij regelt het wel”',
            'Stelt een praktische tussenvorm voor',
            'Beschermt de specialist tegen tegenstrijdige vragen',
          ],
        },
      },
      sayIt: 'Leg een technisch manager in 60 seconden uit wat een resourcehistogram laat zien en waarom je met beschikbare uren rekent.',
      terms: [
        {
          term: 'Resourcehistogram',
          def: 'Staafdiagram met per week de geplande uren van een persoon of rol, met een lijn voor de beschikbaarheid.',
        },
        {
          term: 'Overbelasting',
          def: 'Meer werk gepland voor iemand dan hij in die periode beschikbaar is.',
        },
        {
          term: 'Beschikbaarheid',
          def: 'De uren die iemand echt aan het project kan besteden na overleg, storingen en gewoon werk.',
        },
        {
          term: 'Resource leveling',
          def: 'Taken verschuiven tot niemand overbelast is, ook als de einddatum daardoor later wordt.',
        },
        {
          term: 'Resource smoothing',
          def: 'Taken alleen binnen hun speling verschuiven om pieken af te vlakken, zonder dat de einddatum verandert.',
        },
      ],
    },
    {
      id: 'pm.plan.riskvalue',
      gist: 'Druk risico\'s uit in geld: verwachte waarde is kans maal impact, en de reserve voor bekende risico\'s staat apart van die voor het onvoorziene.',
      title: 'Risico’s in geld en reserves',
      pre: [
        {
          q: 'Je zet een risico in geld: 25% kans op € 40.000 schade. Welke verwachte waarde hoort bij dit risico?',
          options: [
            '€ 4.000',
            '€ 15.000',
            '€ 10.000',
            '€ 25.000',
          ],
          answer: '€ 10.000',
          why: 'Een kwart van € 40.000 is € 10.000. Dat betaal je nooit echt: het gaat goed, of het kost € 40.000. Maar met zo’n bedrag kun je risico’s vergelijken en bedenken hoeveel geld je opzij legt.',
        },
      ],
      parts: [
        {
          id: 'emv',
          title: 'Verwachte waarde in geld',
          teach: [
            'Een score van 1 tot 5 zegt niet hoeveel geld je opzij moet zetten. Daarom druk je de impact uit in geld of tijd. De verwachte waarde (expected monetary value, EMV) is kans maal impact: 20% kans op € 50.000 schade is een verwachte waarde van € 10.000.\n\nDat bedrag raak je niet echt kwijt: het risico gebeurt of het gebeurt niet. Het is een maat om risico’s te vergelijken en een reserve te bepalen.',
          ],
          why: [
            'Een kleine kans op een groot bedrag kan evenveel wegen als een grote kans op een klein bedrag. Door beide in geld te zetten, kun je ze naast elkaar leggen.',
          ],
          simpler: [
            'Denk aan een lot met een kleine kans op een grote prijs. Je krijgt nooit precies de gemiddelde waarde, maar op den duur is dat wat het lot waard is. Zo vergelijk je een lot met kleine kans op veel met een lot met grote kans op weinig.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'respons',
          title: 'Vijf responsen op bedreigingen',
          model: { id: 'pm.plan.riskvalue.respons', after: 1 },
          teach: [
            'Per risico kies je een risicorespons (risk response). Voor bedreigingen noemt de PMBOK Guide van PMI (6e editie, 2017) er vijf: vermijden (het plan zo veranderen dat het risico verdwijnt), overdragen (bijvoorbeeld via een contract of verzekering), verminderen, accepteren en escaleren.',
            'Escaleren betekent dat het risico buiten jouw bevoegdheid valt en naar de sponsor of het programma gaat, omdat alleen zij er iets aan kunnen doen.',
          ],
          why: [
            'Elke respons werkt op een ander punt: de kans wegnemen, de schade bij een ander leggen, kans of schade kleiner maken, of het dragen. Welke past, hangt af van wat jij kunt beïnvloeden.',
            'Wat buiten jouw bevoegdheid valt, kun jij niet oplossen. Alleen wie wel macht heeft, kan er iets aan doen, dus moet het risico daar terechtkomen.',
          ],
          simpler: [
            'Denk aan de kans dat je fiets wordt gestolen. Je kunt hem niet meer buiten laten staan (vermijden), een verzekering nemen (overdragen), een beter slot kopen (verminderen), of het risico dragen (accepteren).',
            'Denk aan een lekkende gemeenschappelijke dakgoot. Jij kunt hem niet repareren; alleen de vereniging van eigenaren kan dat. Je meldt het daar: dat is escaleren.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'positive',
          title: 'Positieve risico’s',
          teach: [
            'Een positief risico (opportunity) is een onzekerheid die het project kan helpen: de leverancier levert misschien eerder, een tweede lijn kan meeliften. De PMBOK geeft daar eigen responsen voor: escaleren, benutten, delen, vergroten en accepteren.',
            'Wie alleen bedreigingen bespreekt, mist de helft. Vraag in de risicosessie ook: “Wat zou er onverwacht mee kunnen zitten, en hoe vergroten we die kans?”',
          ],
          why: [
            'Een meevaller wordt alleen benut als iemand hem ziet en er iets mee doet. Zonder aandacht gaat hij ongemerkt voorbij.',
            'De vraag naar wat mee kan zitten dwingt het team ook die kant te onderzoeken, die bij “wat kan misgaan” snel vergeten wordt.',
          ],
          simpler: [
            'Denk aan een winkelier die alleen let op voorraadtekorten en niet merkt dat er een hete zomer aankomt waarvoor hij meer ijs kan bestellen. Wie alleen op gevaar let, mist de kans.',
            'Denk aan een kapitein die niet alleen op zandbanken let, maar ook op een gunstige wind. Wie gericht naar gunstige wind zoekt, vaart sneller dan wie hem laat voorbijgaan.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'reserve',
          title: 'De risicoreserve',
          teach: [
            'De risicoreserve (contingency reserve) is tijd of geld voor bekende risico’s die je accepteert. Een gangbare manier om haar te bepalen: tel de verwachte waarden van de geaccepteerde risico’s op.',
            'De risicoreserve hoort bij het project. Daarnaast is er de managementreserve (management reserve): een apart bedrag voor onbekende risico’s dat de sponsor beheert. Houd ze apart, anders weet niemand meer waar de marge voor was.',
          ],
          why: [
            'Voor een risico dat je kent, kun je kans en impact schatten en dus een bedrag bepalen. Voor wat je niet kent, kan dat niet, daarom hoort die reserve ergens anders.',
            'Loopt alles door één pot, dan wordt de marge stilletjes opgemaakt voor van alles. Gescheiden potten laten zien welk soort tegenvaller het geld kostte.',
          ],
          simpler: [
            'Denk aan het huishoudboekje: een potje voor de vaste, bekende kosten zoals een jaarlijkse APK, en een apart potje voor wat niemand kan voorspellen. Door elk een eigen doel te geven, weet je waar het geld naartoe ging.',
            'Denk aan een ziekenhuisafdeling met een kleine kas voor kleine uitgaven, terwijl de directie een apart noodfonds houdt voor een grote storing. Door te scheiden zie je welk soort tegenvaller het geld kostte.',
          ],
          example: {
            kind: 'faded',
            text: 'Bij een zuivelfabriek accepteer je drie risico’s in je SMED-project. De leverancier van snelspanners (klemmen waarmee je een formaatdeel snel wisselt) levert te laat: 30% kans, € 20.000 extra kosten. De nachtploeg haakt af en je moet opnieuw trainen: 10% kans, € 40.000. Een storing tijdens de proefweek: 50% kans, € 8.000.',
            ask: 'Hoe groot is de risicoreserve volgens de verwachte waarden, en welk risico zou je liever verminderen of overdragen dan accepteren?',
            reveal: '0,3 × 20.000 = € 6.000; 0,1 × 40.000 = € 4.000; 0,5 × 8.000 = € 4.000; samen € 14.000 risicoreserve.\n\nDe nachtploeg heeft de laagste kans maar de hoogste impact, en is goedkoop te verminderen: betrek twee operators van de nachtploeg bij het ontwerp. De leverancier kun je overdragen of verminderen: een boeteclausule, of een tweede leverancier achter de hand.',
          },
          ask: [
            'r2',
            'r3',
            'r5',
          ],
        },
        {
          id: 'enough',
          title: 'Hoe ver reken je?',
          teach: [
            'Experts verschillen over hoe ver je moet rekenen. Kansen en impacts zijn vaak gissingen, en een precieze EMV wekt schijnzekerheid. Bij grote projecten rekent men kosten en planning samen door met een simulatie.',
            'Een werkbare middenweg: alleen de top vijf in geld uitdrukken en de rest kwalitatief houden. Scherpe vraag aan de sponsor: “Welk bedrag aan risico wil je dragen voordat je het wilt weten?”',
          ],
          why: [
            'Een getal met twee cijfers achter de komma suggereert meer zekerheid dan een gok kan geven. Daarom loont het alleen rekenen waar het geld echt uitmaakt.',
            'Een grens in euro’s van de sponsor geeft je een regel: boven dat bedrag meld je het, eronder beslis je zelf.',
          ],
          simpler: [
            'Denk aan een tuincentrum dat zijn voorraad plant: de dure bomen telt het precies, het zaaigoed rondt het af. Precisie loont alleen waar het geld echt verschil maakt.',
            'Denk aan een rookmelder: hij gaat pas af boven een ingestelde rookgrens. Zonder grens piept hij bij elk broodje, met een grens weet je dat een piep ertoe doet.',
          ],
          ask: [
            'r7',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “De risico’s hebben we in kaart, alles staat op oranje.” Wat kost oranje?',
      recall: [
        {
          q: 'Er is 15% kans dat een vergunning te laat komt, en dat kost dan € 80.000 extra. Je wilt hiervoor de verwachte waarde opzijzetten: de kans keer de schade. Hoeveel is dat?',
          options: [
            '€ 1.200',
            '€ 12.000',
            '€ 68.000',
            '€ 80.000',
          ],
          answer: '€ 12.000',
          why: '0,15 × 80.000 = € 12.000. Met dat bedrag alleen kun je de schade niet betalen als het echt misgaat. Maar heb je meer van zulke risico’s, dan komen ze meestal niet allemaal uit, en dan is de som ongeveer genoeg.',
          hint: 'Het bedrag telt maar mee voor zover het risico waarschijnlijk is.',
        },
        {
          q: 'Je beheert de risicolijst van een uitrolproject bij een netbeheerder. Welk van deze vier risico’s escaleer je naar de sponsor?',
          options: [
            'De toegang die pas na een bestuursbesluit van de klant komt, waar jij niets aan kunt doen',
            'Een leverancier die een week te laat kan zijn, op te vangen met een tweede leverancier achter de hand',
            'Een teamlid dat vaak ziek is, wat je met zijn manager bespreekt en samen oplost',
            'Het risico met de hoogste score op de lijst, ongeacht wie eraan kan werken',
          ],
          answer: 'De toegang die pas na een bestuursbesluit van de klant komt, waar jij niets aan kunt doen',
          why: 'Alleen het bestuur kan die toegang geven, en de sponsor kan daar bellen. Bij de leverancier en het teamlid kun je zelf iets regelen. Breng je hem ook die, dan ziet hij niet meer waar je hem echt voor nodig hebt.',
        },
        {
          q: 'Je accepteert drie risico’s: 30% kans op € 20.000 extra kosten, 10% kans op € 25.000 en 50% kans op € 5.000. Voor elk risico leg je de kans keer het bedrag opzij, de verwachte waarde. Hoe groot wordt je risicoreserve?',
          options: [
            '€ 11.000',
            '€ 50.000',
            '€ 5.500',
            '€ 25.000',
          ],
          answer: '€ 11.000',
          why: '0,3 × 20.000 = 6.000, 0,1 × 25.000 = 2.500 en 0,5 × 5.000 = 2.500. Samen is dat € 11.000. Leg je alle bedragen helemaal opzij (€ 50.000), dan doe je alsof alle drie de risico’s zeker uitkomen.',
        },
        {
          q: 'Een brug gaat onverwacht dicht. Dat kost je project € 8.000 extra vervoer, en niemand had het bedacht. In je risicoreserve zit € 11.000, voor drie open risico’s op je lijst. De sponsor beheert een aparte managementreserve. Waaruit betaal je?',
          options: [
            'Uit de risicoreserve, want er zit genoeg in',
            'Uit de risicoreserve, en je schrijft op waarvoor',
            'Uit het gewone budget, want daar valt vervoer onder',
            'Uit de managementreserve, als de sponsor akkoord is',
          ],
          answer: 'Uit de managementreserve, als de sponsor akkoord is',
          why: 'De risicoreserve is berekend op de drie risico’s van je lijst. Haal je er € 8.000 uit, dan sta je met lege handen als een ervan gebeurt. Had de brug op je lijst gestaan, dan was die reserve juist wel de plek. Voor wat niemand zag aankomen is de managementreserve.',
        },
        {
          q: 'Er zijn verschillende manieren om met een risico om te gaan. Koppel elke manier aan het voorbeeld dat erbij past.',
          kind: 'match',
          pairs: [
            [
              'Vermijden',
              'Je verandert het plan zodat het risico verdwijnt',
            ],
            [
              'Overdragen',
              'Je spreekt met de leverancier een boete af als hij te laat levert',
            ],
            [
              'Verminderen',
              'Je laat operators meedenken, zodat ze het ontwerp minder snel afwijzen',
            ],
            [
              'Escaleren',
              'Alleen de directie van de klant kan toegang geven; je vraagt de sponsor om hulp',
            ],
          ],
          why: 'Kun je om het risico heen plannen, dan is het weg. Met een boete betaalt een ander een deel van de schade. Meedenken maakt de kans op weerstand kleiner. En kun jij er zelf niets aan doen, dan leg je het bij iemand die dat wel kan.',
        },
        {
          q: 'Je maakt de begroting van je project. Sommige risico’s ken je, zoals een late levering. Er kan ook iets misgaan wat niemand ziet aankomen. Hoe regel je het geld voor tegenvallers? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een reserve maken voor risico’s die je kent en accepteert',
            'De reserve voor onbekende risico’s ook zelf beheren',
            'Per bekend risico kans keer bedrag nemen, en dat optellen',
            'Het geld voor bekende risico’s in je projectbudget zetten',
            'Bekende en onbekende risico’s uit dezelfde pot betalen',
          ],
          answers: [
            'Een reserve maken voor risico’s die je kent en accepteert',
            'Per bekend risico kans keer bedrag nemen, en dat optellen',
            'Het geld voor bekende risico’s in je projectbudget zetten',
          ],
          why: 'Een bekend risico kun je inschatten, dus daar neem je geld voor op in je projectbudget: de risicoreserve. Voor wat niemand zag aankomen kan dat niet; daar houdt de sponsor apart geld voor, de managementreserve. In één pot weet niemand meer waar het geld voor was.',
        },
        {
          kind: 'best',
          q: 'In een risicosessie zegt iemand: “Misschien levert de leverancier een week eerder.” Dat zou veel schelen, maar je montageploeg is dan nog met iets anders bezig. Zeker is het niet. Wat is de beste reactie?',
          options: [
            'De planning alvast een week naar voren halen',
            'De leverancier om een schriftelijke datum vragen',
            'De week als extra reserve in de planning zetten',
            'Het op de risicolijst zetten, met wat ervoor nodig is',
          ],
          answer: 'Het op de risicolijst zetten, met wat ervoor nodig is',
          close: 'De leverancier om een schriftelijke datum vragen',
          why: 'Ook een meevaller kun je voorbereiden: is er iemand om te monteren, en kun je de leverancier helpen? Zonder dat staat de levering een week stil. Een schriftelijke datum vragen is het beste als de ploeg al vrij is. Eromheen plannen is te vroeg: het is een kans, geen feit. Dit heet een positief risico.',
        },
        {
          kind: 'best',
          q: 'Op je lijst staan twintig risico’s. De sponsor wil weten hoeveel geld hij opzij moet zetten, en wil morgen een antwoord. De kansen zijn vooral schattingen van je team. Wat is de beste aanpak?',
          options: [
            'De vijf grootste in geld uitdrukken, de rest laag tot hoog noemen',
            'De twintig in geld uitdrukken, met een laag en een hoog bedrag',
            'De twintig laag, midden of hoog noemen, en geen bedrag geven',
            'De vijf grootste in geld uitdrukken, en de rest van de lijst halen',
          ],
          answer: 'De vijf grootste in geld uitdrukken, de rest laag tot hoog noemen',
          close: 'De twintig in geld uitdrukken, met een laag en een hoog bedrag',
          why: 'De grootste vijf bepalen het bedrag, dus daar is goed nadenken de tijd waard. Alle twintig doorrekenen is het beste bij een groot project met echte cijfers; nu reken je vooral met gissingen. Zonder bedrag kan de sponsor niets opzijzetten, en van de lijst halen maakt een risico niet weg.',
        },
      ],
      situation: {
        scene: 'Zuivelfabriek, stuurgroep. Je risicolijst staat vol oranje vakjes. De financieel directeur vraagt: “Wat betekent dit in geld? Moet ik iets reserveren?” De plantmanager wil geen reserve: “Dan wordt hij toch opgemaakt.”',
        ask: 'Wat zeg je?',
        model: '“De drie risico’s die we accepteren heb ik in geld uitgedrukt: samen een verwachte waarde van zo’n € 14.000. Eén kunnen we goedkoop verminderen door de nachtploeg vroeg te betrekken; dan blijft er ongeveer € 10.000 over. Ik stel voor dat als risicoreserve apart te zetten, met per risico een trigger: het signaal waarop we hem mogen gebruiken. Wat niet nodig is, gaat terug. Het team komt er niet zelf aan.”',
        rubric: [
          'Vertaalt risico’s naar een bedrag',
          'Vermindert eerst waar dat goedkoop kan',
          'Maakt de reserve controleerbaar met triggers en de afspraak dat wat over is teruggaat',
        ],
        pushback: {
          lines: [
            '“Die percentages verzin je toch zelf? Dan kan ik ook zelf een getal roepen.”',
            '“Een reserve is gewoon verstopt budget. Dat doen wij hier niet.”',
          ],
          model: '“De percentages zijn schattingen van de mensen die het werk kennen, en ik laat zien hoe ze tot stand kwamen. Ook als ze half kloppen, zie je welk risico het meeste geld waard is. En de reserve is juist niet verstopt: hij staat apart, met per risico wanneer hij gebruikt mag worden, en u ziet elke maand wat er over is.”',
          rubric: [
            'Erkent dat kansen schattingen zijn en legt de herkomst uit',
            'Laat zien dat de volgorde ook bij onzekere getallen helpt',
            'Maakt de reserve open in plaats van verstopt',
          ],
        },
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit hoe je een risicoreserve bepaalt met de verwachte waarde.',
      terms: [
        {
          term: 'Verwachte waarde',
          def: 'Kans maal impact van een risico, in geld of tijd (expected monetary value, EMV); een maat om te vergelijken.',
        },
        {
          term: 'Risicorespons',
          def: 'De gekozen aanpak voor een risico; bij bedreigingen: vermijden, overdragen, verminderen, accepteren of escaleren.',
        },
        {
          term: 'Escaleren',
          def: 'Een risico neerleggen bij de sponsor of het programma omdat het buiten je bevoegdheid valt.',
        },
        {
          term: 'Positief risico',
          def: 'Een onzekerheid die het project kan helpen, met eigen responsen: escaleren, benutten, delen, vergroten, accepteren.',
        },
        {
          term: 'Risicoreserve',
          def: 'Tijd of geld voor bekende, geaccepteerde risico’s, vaak de som van hun verwachte waarden.',
        },
      ],
    },
  ],
};

// eng.lines (NL): Lijnen en automatisering, in zes topics met elk vier niveaus: lijnontwerp, robots, foutvrij maken, varianten en omstellen, besturing en data, businesscase.
export default {
  lessons: [
    {
      id: 'eng.lines.linebasics',
      gist: 'Het station met de langste cyclustijd bepaalt de output van de lijn, en elke cyclustijd moet op of onder de takt blijven.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.linebasics',
      title: 'Een lijn lezen: stations, cyclustijd en transport',
      pre: [
        {
          hint: 'Loop in gedachten met één product mee over de lijn. Wat gebeurt er op de plek waar het even stilhoudt?',
          q: 'Op een assemblagelijn houdt een product zes keer stil, telkens bij een ander station. Wat gebeurt er op zo’n station?',
          options: ['De band brengt het product naar de volgende stop', 'Een lamp laat zien of de lijn nog draait', 'Er wordt één vast deel van het werk gedaan', 'Het product wacht tot de klant het nodig heeft'],
          answer: 'Er wordt één vast deel van het werk gedaan',
          why: 'Op elk station krijgt het product er iets bij: een schroef, een deksel, een test. Daarna gaat het door naar het volgende. De band brengt het product alleen van het ene station naar het andere.',
        },
      ],
      parts: [
        {
        id: 'follow',
        title: 'Volg één product',
        teach: [
          'Een assemblagelijn (assembly line) is een rij stations: werkplekken waar één vast deel van het werk gebeurt, zoals een afdichting plaatsen of vier schroeven aandraaien. Het product gaat van station naar station en is aan het eind af.\n\nLoop je langs een lijn, volg dan één product van begin tot eind. Tel de stations, en vraag bij elk: wat komt hier bij, en doet een mens dat of een machine?',
        ],
        why: [
          'Het werk is in vaste stappen verdeeld, zodat veel producten tegelijk in bewerking staan, elk op een eigen station. Wie één product volgt, ziet elke stap die iets toevoegt en wie of wat die uitvoert.',
        ],
        simpler: [
          'Denk aan een estafetteloop. Elke loper legt een vast stuk van de baan af en geeft dan het stokje door. Pas als elk stuk gelopen is, bereikt het stokje de finish. Op een lijn werkt het net zo: elk station doet zijn eigen deel van het werk.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'slowest',
        title: 'Het langzaamste station',
        teach: [
          'De cyclustijd van een station is de tijd die het nodig heeft voor één product, van beginnen tot klaar zijn voor het volgende. Meet hem met een stopwatch over tien producten en neem de waarde die je meestal ziet.\n\nHet station met de langste cyclustijd is de bottleneck: de hele lijn kan niet sneller dan dat station. Een lijn met stations van 30, 40 en 35 seconden maakt elke 40 seconden een product.',
        ],
        why: [
          'Een product kan een station pas verlaten als het werk daar klaar is, dus het langzaamste station bepaalt het tempo voor alle andere. Een stopwatch over meerdere producten geeft de gewone tijd, geen uitschieter.',
        ],
        simpler: [
          'Denk aan een tuinslang. Zit er ergens een knik in, dan bepaalt die nauwe plek hoeveel water eruit komt, hoe ver de kraan ook openstaat. Op een lijn is het langzaamste station die nauwe plek: alles erachter moet wachten.',
        ],
        ask: ['r1', 'r2'],
      },
        {
        id: 'takt',
        title: 'Takt en transport',
        teach: [
          'Takt is de andere kant: de tijd die je per product hebt om de klantvraag te halen. 480 minuten werktijd voor 960 producten geeft 28.800 / 960 = 30 seconden. Elke cyclustijd moet op of onder de takt blijven, anders loopt de lijn achter.\n\nTransport schuift het product door: met de hand, over een rollenbaan, op een transportband (een bewegende band of ketting), of op pallets: platte dragers die over de band rijden en het product vasthouden.',
        ],
        why: [
          'De takt volgt uit wat de klant vraagt en niet uit de lijn, dus dat is het tempo dat de lijn moet halen. Een station dat trager werkt, levert producten later dan de klant nodig heeft.',
        ],
        simpler: [
          'Denk aan de dienstregeling van een treinstation. De treinen vertrekken in het tempo dat de reizigers nodig hebben, niet in het tempo dat de machinist uitkomt. Duurt het instappen langer dan dat tempo, dan blijft de menigte op het perron groeien.',
        ],
        ask: ['r0'],
      },
        {
        id: 'kinds',
        title: 'Handmatig of automatisch',
        teach: [
          'Stations zijn handmatig (een mens met handgereedschap), halfautomatisch (een mens legt in, een machine zoals een pers of schroefunit doet het werk) of volautomatisch (een robot of machine doet alles).\n\nAutomatische stations herken je aan afscherming (guarding): hekken, of lichtschermen die de machine stoppen als iemand erdoor reikt. En aan een signaalzuil: de lampenpaal die meestal groen laat zien bij draaien, geel bij wachten en rood bij een storing.',
        ],
        why: [
          'Hoeveel een mens doet, bepaalt wat je op de vloer ziet. Hekken, lichtschermen en signaalzuilen laten zien waar een machine alleen werkt, zodat je het soort station van een afstand herkent.',
        ],
        simpler: [
          'Denk aan het maaien van een gazon. Met een duwmaaier moet iemand steeds zelf duwen. Op een zitmaaier stuurt iemand, terwijl de motor het werk doet. Een maairobot maait zonder dat er iemand bij staat. Stations kennen dezelfde soorten.',
        ],
        example: {
          kind: 'worked',
          text: 'Je loopt langs een lijn die waterpompen monteert. Ga ervan uit dat de klant 420 pompen per dienst nodig heeft, en dat een dienst na de pauzes 7 uur werktijd heeft.\n\nTakt: 7 × 3.600 = 25.200 seconden / 420 = 60 seconden per pomp. Je klokt de vier stations: huis 50 seconden (handmatig), waaier 55 seconden (halfautomatische pers), deksel 65 seconden (handmatig, 6 schroeven), test 45 seconden (automatisch).\n\nHet dekselstation is met 65 seconden de bottleneck, en zit boven de takt. De lijn maakt 25.200 / 65 = 387 pompen per dienst, 33 te weinig. Daar kijk je dus als eerste.',
        },
        ask: ['r3', 'c0', 'c1'],
      },
      ],
      said: 'Wat operators zeggen: “Het dekselstation trekt het niet, elke ochtend staan de pallets ervoor opgestapeld.” Producten die zich voor een station ophopen, zijn het eerste teken van een bottleneck.',
      recall: [
        {
          q: 'Elk product moet de lijn elke 45 seconden verlaten om de vraag van de klant te halen (de takt). Het langzaamste station heeft 50 seconden nodig. Wat gebeurt er over een dienst?',
          options: ['Weinig, want 50 seconden zit dicht genoeg bij de takt', 'De snellere stations halen het verschil in door harder te werken', 'De takt loopt vanzelf op naar 50 seconden', 'De lijn maakt minder producten dan de klant nodig heeft'],
          answer: 'De lijn maakt minder producten dan de klant nodig heeft',
          why: 'De takt volgt uit de klant en de cyclustijd uit het station. Het langzaamste station zit boven de takt, dus de lijn raakt met elk product iets verder achter.',
        },
        {
          q: 'Een lijn heeft stations met cyclustijden van 38, 52, 45 en 40 seconden. Welk station bepaalt de output van de lijn?',
          options: ['Het station van 38 seconden', 'Het station van 45 seconden', 'Het station van 52 seconden', 'Het laatste station van de lijn'],
          answer: 'Het station van 52 seconden',
          why: 'Het langzaamste station is de bottleneck; de lijn maakt hooguit elke 52 seconden een product.',
        },
        {
          q: 'Operators maken het station van 38 seconden sneller, op een lijn waarvan het langzaamste station 52 seconden nodig heeft. Wat gebeurt er met de output van de lijn?',
          options: ['Ze stijgt met de tijd die dat station wint', 'Ze stijgt, omdat de hele lijn nu sneller is', 'Ze daalt, omdat de stations daardoor uit de pas gaan lopen', 'Nauwelijks: het station van 52 seconden bepaalt het tempo'],
          answer: 'Nauwelijks: het station van 52 seconden bepaalt het tempo',
          why: 'Het langzaamste station bepaalt de output. Sneller werken op een ander station laat producten alleen langer wachten voor het station van 52 seconden.',
        },
        {
          q: 'Een operator legt een onderdeel in en drukt op twee knoppen, daarna doet een pers het werk. Wat voor station is dit?',
          options: ['Handmatig', 'Halfautomatisch', 'Volledig automatisch', 'Een buffer'],
          answer: 'Halfautomatisch',
          why: 'De mens legt in en start, de machine doet het zware of precieze deel. Zolang de operator er niet is, staat het station dus stil. Volledig automatisch is het pas als ook het inleggen en het starten vanzelf gaan.',
        },
        {
          q: 'Je loopt voor het eerst langs een assemblagelijn. Wat is een verstandige manier om te beginnen?',
          options: ['De operators van de dienst tellen', 'Eén product volgen van begin tot eind, station na station', 'De outputcijfers van de lijn van vorig jaar opvragen bij de planner', 'Het teststation aan het eind opnemen'],
          answer: 'Eén product volgen van begin tot eind, station na station',
          why: 'Als je één product volgt, zie je elke stap, wie of wat die uitvoert en waar het product wacht. Outputcijfers en aantallen mensen zeggen weinig over de stroom zelf.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek wil een station waar deksels worden vastgeschroefd stap voor stap automatiseren. Zet de drie vormen op volgorde, van de minste naar de meeste automatisering.',
          kind: 'order',
          items: ['Een mens legt het deksel neer en schroeft met de hand', 'Een mens legt het deksel neer, een machine schroeft', 'Een robot legt het deksel neer, een machine schroeft'],
          why: 'Kijk wie het deel neerlegt en wie het werk doet. Met de hand doet de mens allebei. Halfautomatisch wacht de machine nog op een mens. Volautomatisch gaat ook het neerleggen vanzelf, en kan het station doordraaien als er even niemand bij staat.',
        },
        {
          q: 'Je loopt met een engineer langs een assemblagelijn. Wat betekenen de woorden die hij gebruikt?',
          kind: 'match',
          pairs: [
            ['Cyclustijd', 'De tijd die een station nodig heeft voor één product'],
            ['Takt', 'De tijd per product om de vraag te halen'],
            ['Bottleneck', 'Het langzaamste station, dat de output bepaalt'],
            ['Signaalzuil', 'De lampenpaal die draaien, wachten of storing toont'],
          ],
          why: 'Cyclustijd hoort bij het station, takt bij de klant. Het langzaamste station is de bottleneck, en de signaalzuil laat in één oogopslag de toestand van een machine zien.',
        },
      ],
      situation: {
        scene: 'Je eerste gemba walk (de vloer op om het werk te zien) bij een maker van tuinpompen. De productiemanager zegt: “De lijn moet 420 per dienst maken, maar we komen nooit boven de 390.”',
        ask: 'Wat vraag je als eerste?',
        model: 'Wat is de cyclustijd van elk station, gemeten op de vloer, en welke is de langste? Als één station 65 seconden doet tegen een takt van 60, dan bepaalt dat station de output en kan de rest van de lijn alleen maar wachten. Is het handwerk of automatisch, en waar stapelen de pallets zich op?',
        rubric: [
          'Vraagt naar de gemeten cyclustijd per station',
          'Legt het langzaamste station naast de takt',
          'Gebruikt de plek waar producten zich ophopen als aanwijzing voor de bottleneck',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit wat station, cyclustijd, takt en bottleneck betekenen op een assemblagelijn.',
      terms: [
        {
          term: 'Station',
          def: 'Een werkplek op een lijn waar één vast deel van het werk gebeurt.',
        },
        {
          term: 'Cyclustijd',
          def: 'De tijd die een station nodig heeft voor één product, van beginnen tot klaar zijn voor het volgende.',
        },
        {
          term: 'Takt',
          def: 'De tijd die je per product hebt om de klantvraag te halen, bijvoorbeeld 60 seconden als er 60 per uur nodig zijn.',
        },
        {
          term: 'Bottleneck',
          def: 'Het langzaamste station, dat de output van de hele lijn bepaalt.',
        },
        {
          term: 'Transportband',
          def: 'Een bewegende band of ketting die producten of pallets van station naar station brengt.',
        },
        {
          term: 'Signaalzuil',
          def: 'De lampenpaal op een machine, meestal groen draait, geel wacht, rood storing; de kleuren kunnen per fabriek verschillen.',
        },
      ],
    },
    {
      id: 'eng.lines.layout',
      gist: 'Een buffer vangt stops op maar kost ruimte en voorraad en verstopt problemen; inspecteer vooral vóór een dure of onomkeerbare stap.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.layout',
      title: 'Lijntypes, buffers en inspectie',
      pre: [
        {
          q: 'Een lijn heeft vijf stations (werkplekken die elk één vast deel van het werk doen) die zonder buffers aan elkaar gekoppeld zijn, dus er is geen plek voor wachtende producten ertussen. Eén station loopt 2 minuten vast. Wat gebeurt er met de andere vier?',
          options: ['Die draaien op volle snelheid door', 'Het station ervoor stopt, de rest draait nog even door', 'Binnen een cyclus of twee staan ze allemaal stil', 'Het station erna stopt, de rest draait door'],
          answer: 'Binnen een cyclus of twee staan ze allemaal stil',
          why: 'Zonder buffers kunnen de stations ervoor hun product niet kwijt (blocked) en krijgen de stations erna niks meer te doen (starved), vrijwel meteen. Een cyclus is de tijd die één station per product nodig heeft.',
        },
      ],
      parts: [
        {
        id: 'types',
        title: 'Getakt, vrij en cellen',
        teach: [
          'Een lijn is een rij stations, werkplekken die elk één vast deel van het werk doen, waar een product op volgorde langs gaat.\n\nIn een getakte lijn beweegt alles op een vast ritme, de takt: de tijd die je per product hebt, bijvoorbeeld 60 seconden als de klant er 60 per uur nodig heeft. Een transportband, een bewegende band of ketting, schuift het product door, en elk station moet op tijd klaar zijn. Zo werkt autoassemblage.',
          'In een vrije, niet-getakte lijn geeft elk station zijn product door als het klaar is, meestal op pallets (platte dragers waar het product op ligt) over een band die doorloopt, met kleine wachtrijen ertussen.\n\nEen cel is een compacte groep machines, vaak in een U-vorm, met één tot een paar operators die met het werk meelopen. Cellen passen bij kleinere aantallen en veel varianten (versies van het product); getakte lijnen bij hoge, stabiele volumes.',
        ],
        why: [
          'Als elk product op de takt verder gaat, blijft de stroom gelijkmatig en volgt de output direct het ritme. De prijs is dat elk station het werk elke keer op tijd af moet hebben.',
          'Zonder vast ritme kan elk station de tijd nemen die het werk vraagt, en kleine wachtrijen vangen de verschillen op. Een cel houdt het werk dicht bij elkaar, zodat operators met het product kunnen meelopen.',
        ],
        simpler: [
          'Denk aan een roltrap. Iedereen stapt in hetzelfde ritme op en gaat even snel omhoog, dus treuzelen op een trede kan niet. Een getakte lijn voert producten op dezelfde manier verder, en elk station moet klaar zijn voordat het product voorbij is.',
          'Denk aan een pottenbakkerij. Het werk gaat in het tempo van de pot: onafgewerkte potten wachten op een plank tussen de draaischijf, de glazuurtafel en de oven. Een cel lijkt meer op een pottenbakker die door een klein atelier loopt en alle stappen na elkaar doet.',
        ],
        ask: ['r3'],
      },
        {
        id: 'buffer',
        title: 'Buffers',
        teach: [
          'Een buffer is een kleine wachtrij van producten tussen twee stations. Valt een station stil, dan vangt de buffer ervoor op wat er nog aankomt, en houdt de buffer erna het volgende station aan de gang.\n\nReken een buffer op de stop die je wilt overbruggen: een stop van 3 minuten bij een cyclus van 30 seconden (elke 30 seconden een product) vraagt plek voor 180 / 30 = 6 stuks. Buffers kosten ruimte en voorraad, en ze verstoppen problemen. Leg ze dus bewust neer.',
        ],
        why: [
          'Een buffer is een voorraad wachtende producten. Staat een station stil, dan kan het volgende alleen doorwerken tot die voorraad op is, dus de grootte volgt uit de stopduur en het tempo erna.',
        ],
        simpler: [
          'Denk aan een watertoren. Valt de pomp uit, dan krijgt het dorp nog water zolang er water in de toren zit. Een grotere toren overbrugt een langere uitval, maar hij neemt grond in beslag en het water staat er werkloos te wachten.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'inspect',
        title: 'Waar inspecteer je',
        teach: [
          'Waar inspecteer je? Direct na de stap die het risico geeft, zodat je snel leert; vóór een dure of onomkeerbare stap, zoals lakken of een behuizing dichtlassen; en vóór de bottleneck, het langzaamste station dat de output van de hele lijn bepaalt, zodat die nooit tijd verspilt aan een fout product.\n\nEen eindtest vangt ook fouten, maar laat: als al het werk er al in zit.',
        ],
        why: [
          'Een fout product wordt duurder met elke stap die er waarde aan toevoegt of het dichtmaakt, dus vroeg stoppen is goedkoop. Direct na de risicovolle stap controleren laat ook snel zien welke stap misging.',
        ],
        simpler: [
          'Denk aan het nalezen van een brief voordat de envelop dichtgaat. Zodra de brief in de brievenbus ligt, valt een tikfout niet meer te herstellen. De controle hoort vlak vóór de stap die je niet kunt terugdraaien.',
        ],
        ask: ['r2'],
      },
        {
        id: 'hard',
        title: 'Star gekoppelde lijnen',
        teach: [
          'Een star gekoppelde lijn heeft stations zonder buffers ertussen. Op de vloer zie je dan één signaalzuil (de paal met gekleurde lampen op een machine) rood worden en de rest geel: wachten.\n\nVraag: “wat gebeurt hier als het station ernaast stilvalt?” Is het antwoord “dan staat alles stil”, dan vermenigvuldigen de beschikbaarheden (het deel van de tijd dat een station kan draaien) zich: acht stations van 95% geven zo’n 66% voor de lijn. Productie wil grote buffers voor output; verbeteraars willen kleine, zodat problemen zichtbaar worden.',
        ],
        why: [
          'Zonder buffers hangt elk station op elk moment van de buren af, dus een stop verspreidt zich meteen langs de lijn. De beschikbaarheden vermenigvuldigen dan, daarom blijft de lijn ver onder elk afzonderlijk station.',
        ],
        simpler: [
          'Denk aan kerstverlichting waarvan de lampjes in serie zijn geschakeld. Valt er een lampje uit, dan wordt de hele slinger donker. Een lijn zonder buffers werkt zo: elk station is een lampje en elke stop zet de andere ook uit.',
        ],
        example: {
          kind: 'worked',
          text: 'Een vrije assemblagelijn heeft vier stations van elk zo’n 40 seconden per product. Station 3 is een inpers-unit: een kleine pers die een lager (een metalen ring waarin een as soepel draait) strak in een behuizing drukt.\n\nHij loopt een paar keer per dienst vast, telkens zo’n 4 minuten. Tussen de stations is plek voor 1 product. Loopt station 3 vast, dan staan station 1 en 2 binnen een minuut of twee stil en staat station 4 te wachten. Het team wil station 1 en 2 sneller maken.\n\nDat helpt niks: ze zijn blocked, ze kunnen hun product niet kwijt aan station 3.\n\nEerst buffers rond station 3: een stop van 4 minuten bij 40 seconden is 240 / 40 = 6 producten, dus plek voor zo’n 6 ervoor en 6 erna houdt de rest draaiende tijdens een gewone storing. Pak daarna de storingen zelf aan, want buffers vangen stops op, ze halen ze niet weg. En check of station 3 ook het langzaamst is, want dan heeft het de meeste bescherming nodig.',
        },
        film: true,
        ask: ['r4', 'c0', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “Hij is star gekoppeld, er zit geen buffer in. Elk hikje bij de pers legt de hele lijn plat.” Star gekoppeld betekent: geen plek voor producten tussen de stations.',
      recall: [
        {
          q: 'Een paar keer per uur staat een lijmstation ongeveer een minuut stil. De lasrobot er vlak voor is duur, en het team wil dat die tijdens zulke stops doorwerkt. Welke buffer zorgt daarvoor?',
          options: ['Een volle buffer tussen de robot en het lijmstation', 'Lege plekken tussen het lijmstation en het volgende', 'Lege plekken tussen de robot en het lijmstation', 'Een volle buffer tussen de robot en het station ervoor'],
          answer: 'Lege plekken tussen de robot en het lijmstation',
          why: 'Zolang het lijmstation stilstaat, kan de robot alleen door als hij zijn producten ergens kwijt kan: lege plekken tussen die twee. Een volle buffer daar laat hem vastzitten, en een buffer ergens anders helpt andere stations.',
        },
        {
          q: 'Tussen de stations van een lijn liggen grote buffers: plekken waar veel producten kunnen wachten. Wat is daar het grootste nadeel van?',
          options: ['Stations gaan er langzamer door draaien en vallen vaker stil', 'Meer voorraad en wachttijd, en ze verstoppen problemen', 'Ze maken de lijn getakt en star', 'Ze maken inspectie onmogelijk'],
          answer: 'Meer voorraad en wachttijd, en ze verstoppen problemen',
          why: 'Een buffer vangt een korte stop op: de rest werkt door. Maar daardoor merkt ook niemand dat er iets stilstaat, en elk product ligt langer te wachten voordat het af is. Al die producten kosten ook geld en ruimte.',
        },
        {
          lintOk: 'Putting inspection where floor space happens to be free is how it often goes in practice.', q: 'Halverwege een lijn wordt een deksel vastgelijmd dat er nooit meer af kan. Waar levert een controle van het binnenwerk het meeste op?',
          options: [
            'Aan het eind van de lijn, als het product af is',
            'Aan het begin, nog voor het eerste station',
            'Vlak voor het station dat het deksel vastlijmt',
            'Vlak na het station dat het deksel vastlijmt',
          ],
          answer: 'Vlak voor het station dat het deksel vastlijmt',
          why: 'Vóór het lijmen kun je een fout nog zien en herstellen. Daarna moet je het hele product weggooien, met al het werk dat erin zit. Aan het begin van de lijn is er nog geen binnenwerk om te controleren.',
        },
        {
          hint: 'Stel je voor dat je aan zo’n lijn werkt. Wat dwingt jou op tijd klaar te zijn, ook al wil je nog even doorwerken?',
          q: 'Op een getakte lijn is de ene operator eerder klaar dan de andere. Wat bepaalt wanneer de producten een station verder gaan?',
          options: ['De transportband, die vanzelf doorschuift', 'De operators, zodra de laatste klaar is', 'De leverancier die het langzaamst is', 'De eindtest, die producten vrijgeeft'],
          answer: 'De transportband, die vanzelf doorschuift',
          why: 'De band schuift steeds door na dezelfde tijd: de takt, de tijd die er per product is. Elk station moet dan klaar zijn, of je nu snel of langzaam werkt. Wie het niet redt, moet hulp krijgen of de lijn stilzetten.',
        },
        {
          q: 'Acht stations die elk 95% van de tijd draaien, zijn zonder enige buffer aan elkaar gekoppeld. Hoe doet de lijn als geheel het?',
          options: ['Ongeveer 95%, want de stations zijn aan elkaar gelijk in tempo', 'Beter dan 95%, want de stations helpen elkaar', 'Dat hangt af van het langzaamste station', 'Duidelijk minder dan 95%, want elke stop legt de lijn stil'],
          answer: 'Duidelijk minder dan 95%, want elke stop legt de lijn stil',
          why: 'Bij een star gekoppelde lijn legt één stop alles stil, dus de beschikbaarheden vermenigvuldigen en de lijn komt duidelijk lager uit, rond twee derde.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek kan de stations van een lijn op verschillende manieren aan elkaar koppelen. Welke beschrijving hoort bij welk soort lijn?',
          kind: 'match',
          pairs: [
            ['Getakte lijn', 'Alle producten schuiven tegelijk door, in een vast ritme'],
            ['Vrije lijn', 'Elk station geeft door als het klaar is'],
            ['Cel', 'Compacte groep machines waar operators met het werk meelopen'],
            ['Star gekoppelde lijn', 'Stations zonder buffers, dus één stop legt alles stil'],
          ],
          why: 'Een getakte lijn beweegt als geheel, een vrije lijn laat elk station zijn eigen tempo en heeft wachtrijen ertussen. Een cel houdt het werk compact, en zonder buffers werkt één stop door op alle stations.',
        },
        {
          q: 'Op sommige lijnen gaat elk product direct naar het volgende station, zonder plek om te wachten. Zo’n lijn heet star gekoppeld. Je loopt langs een lijn. Waaraan zie je dat deze zo gebouwd is? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Valt één station stil, dan staan de buren ook snel stil', 'Er staan lange rijen producten tussen de stations', 'Eén lamp gaat op rood en kort daarna de andere op geel', 'Een station werkt door terwijl zijn buurman stilstaat'],
          answers: ['Eén lamp gaat op rood en kort daarna de andere op geel', 'Valt één station stil, dan staan de buren ook snel stil'],
          why: 'Zonder wachtplekken kan het station ervoor zijn product niet kwijt en krijgt het station erna niets. De gele lampen betekenen: ik ben heel, maar ik wacht. Rijen producten en stations die doorwerken zie je juist op een lijn met buffers.',
        },
      ],
      situation: {
        scene: 'Je bent bij een leverancier van elektromotoren. Ze ontwerpen een nieuwe lijn, en de engineer laat een layout zien met acht stations die direct aan elkaar vastzitten, zonder buffers, “om de voorraad laag te houden”.',
        ask: 'Wat vraag je over de layout?',
        model: 'Welke beschikbaarheid, het deel van de tijd dat hij kan draaien, verwachten jullie per station, en wat gebeurt er met de lijn als er één stilvalt? Met acht star gekoppelde stations van elk 95% kom je voor de lijn rond de 66% uit. Welke stations hebben de langste of vaakste stops, en kan een kleine buffer daaromheen de rest beschermen? En waar inspecteren we: vóór de stap waarin de motor dichtgaat?',
        rubric: [
          'Vraagt wat er met de lijn gebeurt als één station stilvalt',
          'Benoemt dat beschikbaarheden zich vermenigvuldigen in een star gekoppelde lijn',
          'Stelt gerichte buffers voor en een inspectiepunt vóór een onomkeerbare stap',
        ],
      },
      sayIt: 'Leg een projectmanager in 60 seconden uit waarom een paar goed geplaatste buffers de output van een lijn kunnen verhogen.',
      terms: [
        {
          term: 'Getakte lijn',
          def: 'Een lijn die op één vast ritme loopt; elk station moet binnen de takt klaar zijn.',
        },
        {
          term: 'Cel',
          def: 'Een compacte groep machines die bij elkaar horen, vaak in een U met een paar operators die met het werk meelopen. Bij robots: de werkplek van een of meer robots met wat erbij hoort, vaak achter een hek.',
        },
        {
          term: 'Buffer',
          def: 'Een kleine wachtrij van producten tussen stations, zodat één stop de rest niet meteen stillegt.',
        },
        {
          term: 'Star gekoppeld',
          def: 'Stations zonder buffers ertussen, zodat één stop alles stillegt.',
        },
      ],
    },
    {
      id: 'eng.lines.buffers',
      gist: 'Een buffer heeft stopduur gedeeld door cyclustijd aan plekken nodig, genoeg voor de meeste stops, en werkt alleen als hij weer kan vollopen.',
      figure: 'eng.lines.buffer',
      film: 'eng.lines.buffers',
      title: 'Buffers dimensioneren: blocked, starved en bijvullen',
      pre: [
        {
          q: 'Twee stations zijn verbonden door een buffer met plek voor 10 producten. Beide doen precies 30 seconden per product. Na een stop van het tweede station is de buffer vol. Wat gebeurt er daarna met de buffer?',
          options: ['Die blijft vol, want station 1 is niet sneller dan station 2', 'Die loopt binnen een minuut vanzelf weer leeg', 'De buffer loopt over op de vloer', 'Het tweede station draait sneller om hem weer leeg te maken'],
          answer: 'Die blijft vol, want station 1 is niet sneller dan station 2',
          why: 'Een buffer loopt alleen vol of leeg als de ene kant sneller draait dan de andere. Bij gelijke snelheid houdt hij het niveau dat de laatste stop achterliet.',
        },
      ],
      parts: [
        {
        id: 'blocked',
        title: 'Blocked en starved',
        teach: [
          'Twee woorden beschrijven elke stop op een lijn. Een station is blocked als het een product af heeft maar het niet kwijt kan, omdat de plek erna vol is. Het is starved als het klaar is om te werken maar er niks aankomt.\n\nValt station 3 stil, dan raken station 1 en 2 al snel blocked en station 4 starved. Een buffer ontkoppelt (decouples) twee stations: elk kan even doorwerken als de ander stilstaat.',
        ],
        why: [
          'Een station dat het product niet kwijt kan, moet stoppen, en een station dat niets krijgt heeft niets te doen. Een buffer ertussen laat elk station even doorwerken als het andere stilvalt.',
        ],
        simpler: [
          'Denk aan een vaatwasser met een rek aan elke kant. Is het rek voor schone vaat vol, dan stopt het wassen, omdat er nergens plek is. Komen er geen vuile borden aan, dan wacht de machine gewoon. Een buffer is de extra ruimte die die problemen uitstelt.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'size',
        title: 'Hoe groot een buffer',
        teach: [
          'De grootte volgt uit de stop die je wilt overbruggen: stopduur gedeeld door de cyclustijd van het station dat doorwerkt. Een stop van 4 minuten bij een cyclus van 30 seconden vraagt 240 / 30 = 8 plekken.\n\nReken niet op de langste storing. Gebruikelijk is een stopduur waar de meeste stops onder blijven, als vuistregel zo’n 80 tot 90% ervan, uit de machinedata. Een storing van twee uur vraagt om een reparatie, niet om een buffer van 240 stuks.',
        ],
        why: [
          'Het volgende station werkt alleen door zolang de buffer producten bevat, per cyclus één. De benodigde plekken volgen dus uit de stopduur gedeeld door de cyclustijd van het station dat doorwerkt.',
        ],
        simpler: [
          'Denk aan een powerbank voor je telefoon. Hoe lang de telefoon doorloopt als het stopcontact wegvalt, hangt af van wat de powerbank bevat en hoe snel de telefoon er stroom uit haalt. Een langere uitval vraagt om een grotere powerbank.',
        ],
        ask: ['r0', 'r3'],
      },
        {
        id: 'refill',
        title: 'Een buffer vullen',
        teach: [
          'Een buffer werkt alleen als hij weer vol kan lopen. Na een stop moet het station ervoor sneller draaien dan het station erna, anders herstelt de buffer nooit. Dat verschil in output is de overcapaciteit.\n\nVoorbeeld: stroomopwaarts op 25 seconden maakt 144 per uur, stroomafwaarts op 30 seconden 120 per uur. De buffer loopt vol met 24 per uur, dus 12 plekken kosten een half uur. Een tweede stop binnen dat half uur wordt niet helemaal opgevangen.',
        ],
        why: [
          'Een buffer wint alleen producten als het station ervoor meer maakt dan het station erna afneemt. Het verschil tussen die twee snelheden is de snelheid waarmee de buffer weer vol loopt.',
        ],
        simpler: [
          'Denk aan een bad dat vol loopt terwijl de afvoer lekt. Stroomt de kraan maar iets harder dan de afvoer weglaat, dan stijgt het water heel langzaam. Zo herstelt een buffer na een stop: met het verschil tussen aanvoer en afvoer.',
        ],
        ask: ['r1'],
      },
        {
        id: 'protect',
        title: 'Bescherm de bottleneck',
        teach: [
          'Bescherm eerst de bottleneck. Elke minuut dat die stilstaat, is verloren voor de hele lijn. Houd de buffer ervoor dus vol (tegen starved) en de buffer erna bijna leeg (tegen blocked). Een stop van de bottleneck zelf is verloren, wat je ook aan buffers hebt.\n\nDe eerste plekken van een buffer leveren het meest op; elke extra plek geeft minder output maar evenveel vloerruimte en onderhanden werk (WIP, de producten die in de lijn zitten).',
        ],
        why: [
          'Tijd die de bottleneck verliest, is verloren voor de hele lijn, dus de bottleneck mag nooit wachten op een product of op ruimte. De eerste plekken van een buffer halen het meeste wachten weg; latere plekken voegen vooral voorraad toe.',
        ],
        simpler: [
          'Denk aan de smalle poort bij de ingang van een stadion. Valt de rij voor de poort leeg, dan staat de poort stil, en elk moment stilstand is voor de hele menigte verloren. Een volle rij ervoor en vrije ruimte erachter houden de poort bezig.',
        ],
        ask: ['r2'],
      },
        {
        id: 'gearbox',
        title: 'De tandwielkastlijn',
        example: {
          kind: 'faded',
          text: 'Een lijn voor tandwielkasten heeft een pers, station B, op 30 seconden per product, met korte stops: de meeste duren minder dan 3 minuten en ze komen ongeveer elke 20 minuten. Station C erna is de bottleneck, een lektester op 36 seconden.\n\nStap 1, grootte: om C door een stop van 3 minuten van B heen te helpen, moet de buffer 180 / 36 = 5 producten bevatten, en vol zijn als B stopt.',
          ask: 'Hoe lang duurt het voordat die buffer na een stop weer vol is, en is dat snel genoeg?',
          reveal: 'B maakt 3.600 / 30 = 120 per uur, C 3.600 / 36 = 100 per uur. De buffer loopt vol met 20 per uur, dus 5 plekken kosten 5 / 20 = 0,25 uur: 15 minuten.\n\nEen stop elke 20 minuten laat zo’n 17 minuten draaien tussen de stops, dus de buffer is net op tijd weer vol, met zo’n 2 minuten over. Komen de stops elke 10 minuten, dan helpt een grotere buffer weinig, want die raakt nooit vol: pak dan de stops bij B aan.',
        },
        ask: ['r5', 'c0', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “De buffer is er wel, maar hij loopt nooit meer vol voor de volgende stop.” Dan heeft het station ervoor te weinig overcapaciteit.',
      recall: [
        {
          q: 'Vóór een buffer staat een station dat soms stilvalt. Het station erna moet dan kunnen doorwerken. Waaruit volgt hoeveel producten in de buffer moeten passen?',
          options: ['De cyclustijd vóór de buffer, verdubbeld', 'De duur van de stop gedeeld door de cyclustijd na de buffer', 'De kortste stop, want langere stops vragen andere maatregelen', 'Het aantal stations, een plaats per station'],
          answer: 'De duur van de stop gedeeld door de cyclustijd na de buffer',
          why: 'Het station na de buffer verbruikt één product per cyclus, dus de buffer moet de stopduur gedeeld door die cyclustijd bevatten.',
        },
        {
          q: 'Tussen twee stations ligt een buffer: een plek waar producten wachten. Door een lange stop is die leeg geraakt. Het station ervoor werkt maar iets sneller dan het station erna. Wat betekent dat voor de buffer?',
          options: ['Hij loopt meteen vol, want ook een klein verschil in tempo vult de buffer snel', 'Hij loopt niet vol, want de stations moeten even snel zijn', 'Hij loopt maar langzaam vol, dus bij een snelle tweede stop zit er nog weinig in', 'Hoe groter de buffer, hoe sneller hij vol loopt'],
          answer: 'Hij loopt maar langzaam vol, dus bij een snelle tweede stop zit er nog weinig in',
          why: 'Alleen wat het eerste station meer maakt dan het tweede verbruikt, blijft in de buffer liggen. Is dat verschil klein, dan duurt vullen lang. Valt het eerste station kort daarna weer stil, dan heeft het tweede snel niets meer te doen.',
        },
        {
          q: 'Eén station is het langzaamst en bepaalt hoeveel de lijn maakt (de bottleneck). Ervoor en erna ligt een buffer: een plek waar producten kunnen wachten. Hoe vol moeten die zijn, zodat dit station zo min mogelijk stilstaat?',
          options: ['Bijna leeg ervoor en bijna vol erna', 'Beide buffers vol', 'Beide buffers leeg', 'Vol ervoor en bijna leeg erna'],
          answer: 'Vol ervoor en bijna leeg erna',
          why: 'Ligt er ervoor genoeg klaar, dan heeft het station werk als een eerder station stilvalt. Is er erna ruimte, dan kan het zijn producten kwijt als een later station stilvalt. Een volle buffer erna helpt niet: dan loopt het juist vast.',
        },
        {
          q: 'Eén station in een lijn valt telkens zo’n 2 uur stil. Iemand wil dat opvangen met voorraad tussen de stations. Wat raad je aan?',
          options: ['De storingen aanpakken, want een buffer vangt die niet op', 'Een buffer neerzetten voor 2 uur aan producten', 'De hele lijn langzamer zetten om de storingen bij te houden', 'De buffers helemaal uit de lijn halen'],
          answer: 'De storingen aanpakken, want een buffer vangt die niet op',
          why: 'Buffers zijn voor korte, vaak voorkomende stops. Lange storingen vragen om reparatie en onderhoud, niet om uren voorraad. Een buffer voor twee uur stilstand begint verdacht veel op een magazijn te lijken.',
        },
        {
          q: 'Station 3 valt stil. Station 2 heeft een product af maar kan het niet kwijt, en station 4 staat klaar om te werken maar krijgt niets. Hoe heten ze?',
          options: ['Station 2 is starved en station 4 is blocked', 'Station 2 is blocked en station 4 is starved', 'Allebei starved', 'Allebei blocked'],
          answer: 'Station 2 is blocked en station 4 is starved',
          why: 'Een station dat zijn product niet kwijt kan is blocked; een station dat klaarstaat maar niets krijgt is starved.',
        },
        {
          q: 'In een simulatie stijgt de output duidelijk als een buffer groeit van 2 naar 6 plekken, en nauwelijks van 6 naar 12 plekken. Wat suggereert dat?',
          options: ['De simulatie klopt niet, want de extra plekken horen evenveel output te leveren', 'De buffer loopt na 6 plekken niet meer vol', 'De eerste plekken doen het meeste werk, extra plekken geven vooral voorraad', 'De lijn heeft geen bottleneck meer'],
          answer: 'De eerste plekken doen het meeste werk, extra plekken geven vooral voorraad',
          why: 'De eerste plekken leveren het meeste. Elke extra plek geeft minder output, maar kost dezelfde vloerruimte en hetzelfde onderhanden werk.',
        },
      ],
      practice: [
        {
          q: 'Aan een lijn hoor je woorden over wachten en voorraad tussen stations. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Blocked', 'Een station heeft een product af maar kan het niet kwijt'],
            ['Starved', 'Een station staat klaar maar er komt niets aan'],
            ['Overcapaciteit', 'Hoeveel sneller een station kan dan het station erna'],
            ['Onderhanden werk', 'De producten in de lijn, in stations en buffers'],
          ],
          why: 'Blocked en starved zijn de twee soorten wachten, overcapaciteit vult een buffer weer, en onderhanden werk is alles wat in de lijn zit.',
        },
        {
          q: 'Twee stations op een lijn staan vaak op elkaar te wachten. Een engineer wil er plek voor een rijtje producten tussen maken: een buffer. Wat mag je daarvan verwachten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De oorzaak van de stops verdwijnt', 'Een station kan even doorwerken als het andere stilvalt', 'Een storing van twee uur merk je niet meer', 'De buffer loopt vol als het eerste station sneller werkt', 'De eerste paar plekken helpen het meest'],
          answers: ['Een station kan even doorwerken als het andere stilvalt', 'De buffer loopt vol als het eerste station sneller werkt', 'De eerste paar plekken helpen het meest'],
          why: 'De eerste plekken vangen de korte stops op, en die komen het vaakst voor. Elke plek daarna helpt minder. De oorzaak van een stop blijft gewoon bestaan, en voor twee uur storing is geen buffer groot genoeg.',
        },
      ],
      situation: {
        scene: 'Bij een maker van cv-ketels wil de productiemanager elke buffer op een lijn van 7 stations verdubbelen, “want we verliezen output op stops”. De bottleneck is de branderstest.',
        ask: 'Wat vraag je voordat je ja zegt?',
        model: 'Waar zitten de stops die output kosten: vóór de branderstest, erna, of bij de test zelf? Een stop van de bottleneck is verloren, wat je ook aan buffers hebt. Hebben de stations ervoor genoeg overcapaciteit om een grotere buffer weer te vullen? En kunnen we de output naast de buffergrootte zien, want de eerste plekken helpen het meest en de rest geeft vooral voorraad?',
        rubric: [
          'Vraagt waar de stops zitten ten opzichte van de bottleneck',
          'Checkt of er overcapaciteit is om een buffer weer te vullen',
          'Vraagt naar output tegen buffergrootte voordat er plekken bij komen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom een grotere buffer niet helpt als het station ervoor niet sneller is.',
      terms: [
        {
          term: 'Blocked',
          def: 'Een station dat een product af heeft maar het niet kwijt kan, omdat de plek erna vol is.',
        },
        {
          term: 'Starved',
          def: 'Een station dat klaar is om te werken maar geen product krijgt van ervoor.',
        },
        {
          term: 'Overcapaciteit',
          def: 'Hoeveel sneller een station kan dan het station erna; daarmee loopt een buffer na een stop weer vol.',
        },
        {
          term: 'Onderhanden werk',
          def: 'Alle producten die in de lijn zitten, in stations en buffers (WIP).',
        },
      ],
    },
    {
      id: 'eng.lines.simulation',
      gist: 'Onderhanden werk is output maal doorlooptijd (wet van Little); simuleer een gekoppelde lijn bij dure beslissingen en valideer het model eerst.',
      figure: 'eng.lines.buffer',
      title: 'Lijnsimulatie, de wet van Little en opstarten',
      pre: [
        {
          hint: 'Stel dat de lijn nu stopt en jij het WIP moet tellen. Waar loop je dan langs, en waar niet?',
          q: 'Een product dat nu aan een lijn begint, moet wachten op al het werk dat nog voor hem ligt. Om te schatten hoe lang dat duurt, tel je de WIP (work in progress). Wat tel je?',
          options: ['De producten waar een station nu aan werkt', 'De producten in de stations, de buffers en het eindmagazijn', 'De producten die in de buffers op een station wachten', 'De producten in de stations en in de buffers'],
          answer: 'De producten in de stations en in de buffers',
          why: 'WIP is werk dat begonnen is maar nog niet af: in een station én in een buffer ertussen. Tel je de buffers niet mee, dan lijkt de lijn sneller dan hij is. Het eindmagazijn telt pas mee als je alle voorraad wilt weten: daar is het werk al klaar.',
        },
      ],
      parts: [
        {
        id: 'averages',
        title: 'Waarom gemiddelden misleiden',
        teach: [
          'Een spreadsheet met gemiddelde cyclustijden en beschikbaarheden geeft de capaciteit van een lijn als niks elkaar beïnvloedt. Echte lijnen beïnvloeden elkaar wel: een stop hier laat daar een station droogvallen, twee stops overlappen, één robot bedient twee stations. Gemiddelden beloven dan meer dan de lijn maakt.\n\nDiscrete-eventsimulatie speelt elk product, elke stop en elke reparatie af als gebeurtenis in de tijd, met de echte spreiding. Pakketten als Plant Simulation, FlexSim of Arena draaien maanden productie in minuten.',
        ],
        why: [
          'Een stop op het ene station laat de buren droogvallen of verstoppen, en stops op verschillende stations kunnen overlappen. Gemiddelden strijken dat glad; een model dat elke gebeurtenis afspeelt laat zien wat een spreadsheet niet kan.',
        ],
        simpler: [
          'Denk aan de rij bij een skilift. Valt iemand bij de ingang, dan moet iedereen erachter wachten, en de gemiddelde snelheid over de dag verbergt dat. Pas als je elke skiër volgt, zie je waar de rij vastloopt.',
        ],
        ask: ['r4'],
      },
        {
        id: 'when',
        title: 'Wanneer simuleer je',
        teach: [
          'Simuleer als de beslissing duur is en de lijn gekoppeld: een nieuwe lijn, buffers over veel stations, gemengde varianten, robots of AGV’s (zelfrijdende karren) die stations delen. Voor één machine of een gelijkmatige stroom volstaat een spreadsheet.\n\nHet model is zo goed als de stopdata: MTBF, de gemiddelde tijd tussen storingen, en MTTR, de gemiddelde reparatietijd, per station en met spreiding. Vraag waar ze vandaan komen: machinedata van een vergelijkbare lijn, of een gok van de leverancier.',
        ],
        why: [
          'Een simulatie kost tijd en data, dus ze loont alleen waar stations elkaar beïnvloeden en de beslissing duur is. De uitkomst is zo goed als de stopdata die erin gaan, met hun spreiding.',
        ],
        simpler: [
          'Denk aan een weermodel. Het loont om het te draaien voor een storm die over veel streken trekt, maar niemand doet dat om te beslissen of de was buiten droog wordt. De moeite hoort daar waar veel dingen op elkaar inwerken.',
        ],
        ask: ['r2'],
      },
        {
        id: 'validate',
        title: 'Valideren en controleren',
        teach: [
          'Vertrouw het model pas als het het heden nabootst (validatie). Draai het op een afgelopen maand van een vergelijkbare lijn en vergelijk met wat die lijn echt maakte; zit het er ver naast, dan kloppen de stopdata of de logica niet.\n\nDe wet van Little is de snelle check: onderhanden werk = output × doorlooptijd. Een lijn die 100 per uur maakt met 50 producten erin, heeft een doorlooptijd van een half uur. Na de eerste paar plekken geven grotere buffers vaak iets meer output en veel meer doorlooptijd.',
        ],
        why: [
          'Een model dat een bekend verleden niet kan nabootsen, geeft geen reden om de voorspelling te vertrouwen. De wet van Little geldt voor elke stabiele lijn, dus de wet geeft een snelle check of de cijfers bij elkaar passen.',
        ],
        simpler: [
          'Denk aan een navigatie-app die de route van gisteren juist moet laten zien. Pas als die klopt met wat er gebeurde, geloof je het advies voor morgen. De wet van Little is de snelle som die een route ontmaskert die niet kan kloppen.',
        ],
        pictures: [
          {
            id: 'eng.lines.simulation.little',
            alt: 'De wet van Little als snelle check op het voorbeeld: 40 producten erin en 112 per uur eruit zijn zo’n 21 minuten in de lijn, dicht bij de geplande 20.',
          },
        ],
        ask: ['r3', 'r0'],
      },
        {
        id: 'ramp',
        title: 'Opstarten',
        teach: [
          'Een nieuwe lijn start niet op zijn doel. De opstartfase (ramp-up), weken tot maanden van eerste product tot volle output, plan je als een curve met weekdoelen voor output en OEE (het deel van de ideale output dat je echt haalt). De simulatie geeft het eindpunt; de opstartcurve zegt wanneer het geld binnenkomt.\n\nGeloofwaardige vragen: “Welke stopdata hebben jullie gebruikt? Is het model gevalideerd? Waar vlakt de output af bij meer bufferplekken? Bij welk scenario gaat de lijn onderuit?”',
        ],
        why: [
          'Een nieuwe lijn moet worden afgesteld, gerepareerd en aangeleerd voordat ze op ontwerpsnelheid draait, dus de output klimt over weken tot maanden. Een curve met weekdoelen laat zien wanneer het geld binnenkomt.',
        ],
        simpler: [
          'Denk aan een trainingsschema voor een marathon. In de beginweken gaat het tempo traag en vermoeiend, en het wedstrijdtempo komt pas na een lange opbouw. Ook een nieuwe lijn heeft tijd nodig voordat hij op volle snelheid draait.',
        ],
        ask: ['r1'],
      },
        {
        id: 'check',
        title: 'Het model van de integrator',
        pictures: [
          {
            id: 'eng.lines.simulation.stops',
            alt: 'Tabel: het model stopt precies 3 minuten per 2 uur, echte stops duren 30 seconden tot 20 minuten en komen in clusters.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'Een integrator laat een simulatie zien van een nieuwe lijn met zeven stations: 112 producten per uur tegen een doel van 105. In het model stopt elk station precies 3 minuten per 2 uur. De buffers hebben elk 4 plekken, en er zitten zo’n 40 producten in de lijn.\n\nStap 1, de wet van Little: met 40 producten erin en 112 per uur eruit zit een product zo’n 21 minuten in de lijn. Dat ligt dicht bij de geplande 20 minuten, dus de logica lijkt in orde.',
          ask: 'Wat check je hierna voordat je de 112 gelooft?',
          reveal: 'De stops. Echte stops duren niet precies 3 minuten per 2 uur: sommige duren 30 seconden, andere 20 minuten, en ze komen in clusters. Vaste stops laten buffers veel beter lijken dan ze zijn.\n\nVraag om stopverdelingen uit machinedata van een vergelijkbare lijn, een nieuwe run, en een validatie van het model op een bestaande lijn. Zakt de output dan onder de 105, bespreek dan buffers of het slechtste station vóór de bestelling, niet tijdens de opstart.',
        },
        ask: ['r5', 'c0', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “Garbage in, garbage out: met gemiddelde stoptijden ziet elke simulatie er geweldig uit.” Ze bedoelen: de stopdata bepalen de uitkomst.',
      recall: [
        {
          hint: 'Denk aan een rij bij de kassa: hoeveel mensen erin staan hangt samen met twee andere dingen. Welke?',
          q: 'Op een lijn liggen 60 producten die nog niet af zijn. Elke minuut komt er één product klaar. Hoe lang doet een nieuw product er ongeveer over om door de lijn te komen?',
          options: ['Ongeveer 60 minuten, want er zijn er 60 voor hem', 'Ongeveer 1 minuut, want zo vaak komt er één product klaar', 'Dat hangt af van het aantal stations op de lijn', 'Dat hangt af van hoeveel producten er worden afgekeurd'],
          answer: 'Ongeveer 60 minuten, want er zijn er 60 voor hem',
          why: 'Het is net als een rij bij de kassa: hoe langer de rij, hoe langer je wacht. Dit heet de wet van Little: producten in de lijn = output maal tijd in de lijn. Wil je sneller leveren bij dezelfde output, leg dan minder werk op de lijn.',
        },
        {
          hint: 'Het plan heeft al een doel voor de output. Wat kan een tweede cijfer vertellen dat het aantal alleen niet laat zien?',
          q: 'Een nieuwe lijn wordt opgestart. Per week staat er een doel voor het aantal producten en voor de OEE, een percentage. Wat laat dat percentage zien?',
          options: ['Het deel van de geplande tijd dat de lijn draait', 'Het deel van de ideale output dat de lijn echt haalt', 'Het deel van de producten dat in één keer goed is', 'Het deel van het weekdoel dat de lijn haalt'],
          answer: 'Het deel van de ideale output dat de lijn echt haalt',
          why: 'OEE vergelijkt de echte output met wat de lijn in het ideale geval had gemaakt. Draaitijd en goede producten tellen daarin mee, maar zijn elk maar een stuk ervan. Het weekdoel is geen maat: dat ligt tijdens het opstarten expres lager.',
        },
        {
          lintOk: 'An expensive cell sounds worth a simulation, but it stands alone; the lesson says a spreadsheet is enough then.', q: 'Een fabriek kan één van vier plannen vooraf simuleren: elk product en elke stop op de computer naspelen. Voor alle vier is er al een spreadsheet met gemiddelden. Bij welk plan voegt de simulatie het meeste toe?',
          options: ['Het plan met de hoogste prijs: een losstaande robotcel', 'Het plan met het grootste volume: één machine met één product', 'Het plan met de meeste varianten: stations die robots delen', 'Het plan met de kortste takt: één station met handwerk'],
          answer: 'Het plan met de meeste varianten: stations die robots delen',
          why: 'Delen stations een robot, dan laat een stop hier ook daar iets wachten. Dat zie je niet in gemiddelden, wel in een simulatie. Een hoge prijs is een goede reden om te simuleren als de stations elkaar beïnvloeden; bij een losstaande cel volstaat de spreadsheet.',
        },
        {
          q: 'Een leverancier heeft je nieuwe lijn nagebouwd in een computermodel, met stopdata van jullie eigen machines. Volgens het model haalt de lijn het beloofde aantal. Wat vraag je hem het eerst, om te weten of het model klopt?',
          options: ['Reken door wat extra bufferplekken opleveren', 'Reken een week met veel meer storingen door', 'Laat zien welk station de output bepaalt', 'Laat het een maand van een bestaande lijn nadoen'],
          answer: 'Laat het een maand van een bestaande lijn nadoen',
          why: 'Doet het model na wat een bestaande lijn echt maakte, dan kloppen de data en de logica. Pas daarna zeggen de andere vragen iets. Buffers, storingen en het traagste station reken je door om de lijn te verbeteren, en dat kan alleen met een model dat klopt.',
        },
        {
          q: 'Een gekoppelde lijn draait al een jaar. Een spreadsheet met de gemeten gemiddelden van elk station zegt 100 producten per uur, maar de lijn maakt er minder. Wat is de waarschijnlijkste verklaring?',
          options: ['Een stop op één station laat ook de buren wachten', 'De leverancier gaf te gunstige cyclustijden op', 'De lijn zit nog in de opstartfase en leert nog', 'Het traagste station is niet in de sheet meegenomen'],
          answer: 'Een stop op één station laat ook de buren wachten',
          why: 'Staat één station stil, dan krijgt het volgende niets en kan het vorige niets kwijt. Een gemiddelde per station laat dat niet zien. Een gunstige opgave of een opstartfase verklaart zo’n verschil bij een nieuwe lijn, maar hier is gemeten en draait de lijn al een jaar.',
        },
        {
          q: 'In een computermodel van een lijn voer je per station in hoe lang het draait tussen twee storingen en hoe lang een reparatie duurt. Welk station stopt vaak maar is snel weer aan het werk?',
          options: ['Lange tijd tussen storingen en lange reparatietijd', 'Korte tijd tussen storingen en korte reparatietijd', 'Lange tijd tussen storingen en korte reparatietijd', 'Korte tijd tussen storingen en lange reparatietijd'],
          answer: 'Korte tijd tussen storingen en korte reparatietijd',
          why: 'Vaak betekent een korte MTBF, de tijd tussen storingen. Snel hersteld betekent een korte MTTR, de reparatietijd.',
        },
      ],
      practice: [
        {
          q: 'Een computermodel moet voorspellen wat een nieuwe lijn gaat maken. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Stopdata per station verzamelen, met hun spreiding',
            'Met die data een afgelopen maand van een vergelijkbare lijn naspelen',
            'De uitkomst vergelijken met wat die lijn echt maakte',
            'Met het beproefde model buffers en scenario’s testen',
          ],
          why: 'Eerst de data, dan het model draaien op een bekend verleden en vergelijken met wat er echt gebeurde. Alleen een model dat die toets haalt, gebruik je om te voorspellen.',
        },
        {
          q: 'Een engineer bouwt een computermodel van een lijn met stops. Wat betekenen de woorden die ze gebruikt?',
          kind: 'match',
          pairs: [
            ['Discrete-eventsimulatie', 'Een model dat elk product, elke stop en reparatie afspeelt'],
            ['MTBF', 'De gemiddelde draaitijd tussen twee stops'],
            ['MTTR', 'De gemiddelde duur van een stop'],
            ['Wet van Little', 'Onderhanden werk is output maal doorlooptijd'],
          ],
          why: 'Een simulatie speelt gebeurtenissen af, MTBF en MTTR beschrijven de stops die ze nodig heeft, en de wet van Little is de snelle check op het resultaat.',
        },
      ],
      situation: {
        scene: 'Bij een leverancier van autostoelen heeft de operationeel directeur een simulatie van de integrator: de nieuwe lijn maakt 8% meer dan nodig. Volgende week valt de investeringsbeslissing.',
        ask: 'Wat vraag je over de simulatie?',
        model: 'Welke stopdata zitten erin: echte MTBF en MTTR met spreiding van een vergelijkbare lijn, of gemiddelden van de leverancier? Is het model getoetst aan een bestaande lijn? Wat gebeurt er met de output als de stops 50% langer duren? En welke opstartcurve zit in de businesscase, want die 8% telt pas op volle snelheid.',
        rubric: [
          'Vraagt waar de stopdata vandaan komen en of er spreiding in zit',
          'Vraagt om validatie op een echte lijn',
          'Vraagt om een stressscenario en de opstartcurve',
        ],
      },
      sayIt: 'Leg een operationeel directeur in 60 seconden uit wat een lijnsimulatie wel en niet kan vertellen.',
      terms: [
        {
          term: 'Discrete-eventsimulatie',
          def: 'Een computermodel dat elk product, elke stop en elke reparatie als gebeurtenis in de tijd afspeelt, om de output van een lijn te voorspellen.',
        },
        {
          term: 'MTBF',
          def: 'Mean time between failures: de gemiddelde draaitijd tussen twee stops.',
        },
        {
          term: 'MTTR',
          def: 'Mean time to repair: de gemiddelde duur van een stop.',
        },
        {
          term: 'Wet van Little',
          def: 'Onderhanden werk = output × doorlooptijd; geldt voor elke stabiele lijn of wachtrij.',
        },
      ],
    },
    {
      id: 'eng.lines.robotbasics',
      gist: 'Een robotarm heeft meestal zes assen; het gereedschap op de pols bepaalt de klus, en elke ingeleerde positie is een positie van de TCP.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robotbasics',
      title: 'Wat een robot is: assen, grijper en teach pendant',
      pre: [
        {
          q: 'Een industriële robotarm heeft zes gewrichten die elk draaien. Hoe heten die gewrichten?',
          options: ['Stations', 'Grijpers', 'Assen', 'Pallets'],
          answer: 'Assen',
          why: 'Elk gewricht draait om een eigen as, net als je pols en je elleboog. Met zes assen kan de arm bijna elk punt bereiken én zijn hand daar in bijna elke stand houden. Met minder assen kan hij minder standen aan.',
        },
      ],
      parts: [
        {
        id: 'axes',
        title: 'Assen en besturing',
        teach: [
          'Een industriële robot is een arm op een vaste voet, vastgeschroefd aan de vloer. Zijn gewrichten draaien elk, aangedreven door een elektrische servomotor (een motor die naar een exacte positie rijdt en die vasthoudt), en elk gewricht heet een as. De meeste robots op een lijn hebben er zes: de voet draait, schouder en elleboog tillen, en drie polsassen draaien en kantelen de hand.\n\nErnaast staat de besturing (controller): een kast met de computer en de aandrijvingen die de arm bewegen.',
        ],
        why: [
          'Elk gewricht draait met een eigen motor, en de hoeken van alle gewrichten samen bepalen waar de hand uitkomt. Meer gewrichten betekent dat de hand een punt vanuit meer richtingen kan benaderen.',
        ],
        simpler: [
          'Denk aan een bureaulamp met een knikarm. De gewrichten onderaan, in het midden en bij de kop draaien los van elkaar en laten het licht samen over het hele bureau schijnen, onder elke hoek. Een robotarm werkt zo, met motoren in de gewrichten in plaats van veren.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'tool',
        title: 'Het gereedschap maakt de klus',
        teach: [
          'De robot doet niks nuttigs tot er gereedschap op zijn pols zit. Voor hanteren is dat een grijper: twee of drie vingers die om het product sluiten, meestal op perslucht, of zuignappen die een plat product met vacuüm vasthouden. Voor lassen is het een lastoorts, voor lijmen een lijmpistool.\n\nDezelfde robot kan vandaag een machine beladen en morgen lassen: het gereedschap bepaalt de klus.',
        ],
        why: [
          'De arm positioneert alleen een punt in de ruimte; wat daar gebeurt hangt af van wat op de pols zit. Een ander gereedschap geeft een andere klus zonder dat de arm verandert.',
        ],
        simpler: [
          'Denk aan een boormachine met een koffer vol opzetstukken. De machine zelf draait alleen, en het opzetstuk bepaalt of je boort, schroeft of schuurt. Een robotpols werkt zo: de arm beweegt en het gereedschap doet het eigenlijke werk.',
        ],
        ask: ['r3'],
      },
        {
        id: 'tcp',
        title: 'Het tool centre point',
        teach: [
          'Een robotprogramma is een lijst posities van één punt: het tool centre point, de TCP, de werkende punt van het gereedschap. Bij een grijper is dat het punt tussen de vingers, bij een lastoorts het puntje van de draad.\n\nRaakt het gereedschap verbogen bij een botsing, dan verschuift de echte punt en zit elke positie evenveel naast. Daarom controleert een insteller (setter) de TCP na een crash.',
        ],
        why: [
          'Het programma slaat op waar de punt hoort te zitten, niet waar het gereedschap zit. Buigt het gereedschap, dan zit de punt ergens anders terwijl de opgeslagen posities gelijk blijven, dus alles verschuift evenveel.',
        ],
        simpler: [
          'Denk aan schrijven met een pen waarvan de punt is verbogen. Je hand volgt dezelfde lijnen, maar de inkt komt een stukje naast waar je bedoelde. Elke letter staat in dezelfde richting scheef, tot je rekening houdt met de nieuwe punt.',
        ],
        ask: ['r1'],
      },
        {
        id: 'pendant',
        title: 'De teach pendant',
        teach: [
          'Posities leer je in met de teach pendant: een zware tablet aan een kabel met toetsen of een joystick, een noodstop en achterop een vrijgaveknop. De robot beweegt alleen zolang je die knop in de middelste stand houdt; laat je los of knijp je hard, dan stopt hij.\n\nIn de gewone handbediening, op gereduceerde snelheid, beweegt het gereedschap hooguit 250 mm per seconde. In automatisch bedrijf, met niemand in de cel, draait de robot op volle snelheid.',
        ],
        why: [
          'De vrijgaveknop werkt alleen in een vastgehouden middenstand, dus wie loslaat of schrikt zet de robot automatisch stil. De lage snelheid in handbediening geeft iemand naast de arm tijd om te reageren.',
        ],
        simpler: [
          'Denk aan een heggenschaar met een veiligheidsknop. Die snijdt alleen zolang je de knop op de juiste plek ingedrukt houdt, en loslaten stopt de messen. De knop op de pendant beschermt de insteller naast de robot op dezelfde manier.',
        ],
        ask: ['r2', 'r0', 'c1'],
      },
        {
        id: 'teach',
        title: 'Een nieuwe plek inleren',
        example: {
          kind: 'worked',
          text: 'Een insteller moet een nieuwe afzetpositie inleren, 1,5 meter van waar de robot nu staat. In handbediening beweegt het gereedschap hooguit 250 mm per seconde, de grens uit de veiligheidsnormen voor robots (ISO 10218).\n\nDe beweging duurt minstens 1.500 / 250 = 6 seconden, en in de praktijk langer, want de insteller verplaatst in kleine stapjes en checkt de positie met het oog. In automatisch bedrijf duurt dezelfde beweging ruim onder een seconde.\n\nDaarom kan het inleren van een nieuw product uren kosten, terwijl het programma daarna een cyclus in seconden draait.',
        },
        ask: ['r5', 'c0'],
      },
      ],
      said: 'Wat instellers zeggen: “Pak de pendant en corrigeer punt 20 even, sinds de crash zit de TCP er een paar millimeter naast.” Corrigeren (touch up) betekent een ingeleerde positie bijstellen.',
      recall: [
        {
          q: 'Handbediening van de robot is langzaam en begrensd. Wat is de reden?',
          options: ['De motoren leveren in handbediening minder vermogen dan in automatisch', 'Het programma is in handbediening langer en trager', 'Handbediening bespaart energie in de cel', 'Een insteller staat dicht bij de robot, dus blijft de beweging traag'],
          answer: 'Een insteller staat dicht bij de robot, dus blijft de beweging traag',
          why: 'In handbediening staat een persoon naast de robot; een lage snelheid geeft tijd om te reageren.',
        },
        {
          hint: 'Stel je een robot voor die langs een rand last of iets oppakt. Welk plekje moet precies op de juiste plaats komen?',
          q: 'Een robot krijgt de opdracht om naar een bepaald punt te gaan. Welk deel van de robot komt dan precies op dat punt?',
          options: ['De punt van het gereedschap, zoals de lastoorts', 'Het midden van de voet waarop de arm staat', 'Het gewricht waar de arm in het midden buigt', 'De pols waar het gereedschap aan vastzit'],
          answer: 'De punt van het gereedschap, zoals de lastoorts',
          why: 'Dat punt heet het TCP, het tool centre point. Zet je een langere grijper op de arm, dan moet je het TCP opnieuw instellen. Anders denkt de robot dat zijn hand nog op de oude plek zit, en grijpt hij overal net mis.',
        },
        {
          hint: 'Een insteller staat dicht bij de robot en schrikt, en laat de knop los. Wat wil je als maker dat er dan gebeurt?',
          q: 'Een insteller staat bij een robot en laat hem langzaam bewegen met een handtablet. Daarvoor houdt hij een veiligheidsknop half ingedrukt. Hij schrikt en laat de knop los. Wat doet de robot?',
          options: ['Hij beweegt langzaam door tot het einde van zijn beweging', 'Hij stopt direct en blijft stilstaan', 'Hij gaat langzaam terug naar zijn startpositie', 'Hij schakelt over naar automatisch bedrijf'],
          answer: 'Hij stopt direct en blijft stilstaan',
          why: 'Deze knop bewijst dat er iemand bewust stuurt. Schrikt de insteller of valt hij, dan laat hij los en moet de arm meteen stil. Zou de robot nog doorgaan, dan raakt hij juist iemand die in nood is.',
        },
        {
          q: 'Hetzelfde robottype last in de ene cel en belaadt een machine in de andere. Wat maakt het verschil?',
          options: ['Het aantal assen', 'Het aantal robots in de cel', 'Het gereedschap op de pols', 'De besturingskast naast de robot'],
          answer: 'Het gereedschap op de pols',
          why: 'De arm zelf kan alleen bewegen. Zet je er een lastoorts op, dan last hij; met een grijper pakt hij onderdelen. Daarom is de vraag “wat zit er op de pols?” nuttiger dan “welk merk robot is het?”',
        },
        {
          q: 'Een robotarm staat stil. Op het scherm staat dat een aandrijving stuk is: het deel dat een motor in de arm stroom geeft. Waar moet de monteur zijn?',
          options: ['Bij de grijper, aan de pols van de arm', 'Bij de handtablet, aan de lange kabel', 'Bij het hek, in de schakelaar die de robot stopt', 'Bij de besturingskast, naast de arm'],
          answer: 'Bij de besturingskast, naast de arm',
          why: 'In de kast zitten de aandrijvingen en de computer die het programma uitvoert. De motoren zelf zitten in de arm. Voordat de monteur iets aanraakt, zet hij de stroom uit en vergrendelt hij de schakelaar. Dan wacht hij zo lang als de handleiding zegt, want er blijft even gevaarlijke spanning staan, en meet hij of die weg is.',
        },
        {
          q: 'Een robot botst en zijn gereedschap raakt verbogen. Sindsdien zit elke ingeleerde positie er een beetje naast. Wat kijkt de insteller na?',
          options: ['Het werkpunt van het gereedschap (TCP), dat meeschoof', 'De noodstop op de pendant en de kabel van het gereedschap', 'De plek van de robotvoet op de vloer van de cel', 'De servomotor van de as in de robotvoet'],
          answer: 'Het werkpunt van het gereedschap (TCP), dat meeschoof',
          why: 'De werkende punt zit nu ergens anders; elke ingeleerde positie is een positie van de TCP, dus alles schuift evenveel.',
        },
      ],
      practice: [
        {
          q: 'Bij een robotcel legt de insteller je de onderdelen van de robot uit. Wat is wat?',
          kind: 'match',
          pairs: [
            ['As', 'Een draaiend gewricht van de robot'],
            ['Grijper', 'De hand op de pols die het product vasthoudt'],
            ['TCP', 'De werkende punt van het gereedschap'],
            ['Teach pendant', 'De handtablet aan een kabel waarmee je posities inleert'],
          ],
          why: 'Een as is een gewricht, de grijper de hand op de pols, de TCP de punt waar het programma naar verwijst, en de pendant het apparaat om posities in te leren.',
        },
        {
          q: 'Een insteller staat in de robotcel en beweegt de robot met een handtablet. Daarop zit een veiligheidsknop met drie standen: los, half ingedrukt en hard ingedrukt. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Met de handtablet beweegt de robot langzamer dan normaal', 'Laat hij de knop los, dan maakt de robot eerst zijn beweging af', 'Knijpt hij de knop hard in, dan gaat de robot sneller', 'De robot beweegt zolang de knop half ingedrukt is', 'De handtablet heeft zelf geen noodstop nodig'],
          answers: ['De robot beweegt zolang de knop half ingedrukt is', 'Met de handtablet beweegt de robot langzamer dan normaal'],
          why: 'Wie schrikt, laat los of knijpt juist hard. In beide gevallen stopt de robot meteen, en daarom beweegt hij alleen in de middelste stand. Langzaam bewegen geeft de insteller tijd om weg te komen. Ook op de handtablet zit een noodstop.',
        },
      ],
      situation: {
        scene: 'Tijdens een gemba walk bij een metaalwarenbedrijf sta je stil bij een robotcel die een draaibank belaadt. De insteller staat binnen het hek met de teach pendant, en de robot kruipt naar de klauwplaat.',
        ask: 'Wat vraag je de insteller?',
        model: 'Wat leer je nu in, en waarom gaat het zo langzaam? Ik begrijp dat hij in handbediening langzaam beweegt, voor jouw veiligheid. Hoe lang duurt het om een nieuw product in te leren, en welke punten moet je na een botsing corrigeren? Dan weet ik wat een nieuw product aan insteltijd kost.',
        rubric: [
          'Vraagt wat er wordt ingeleerd en waarom het langzaam gaat',
          'Koppelt de lage snelheid aan handbediening en veiligheid',
          'Vraagt hoe lang het inleren van een nieuw product duurt',
        ],
      },
      sayIt: 'Leg een collega in 60 seconden uit wat assen, een grijper, de TCP en de teach pendant zijn.',
      terms: [
        {
          term: 'As',
          def: 'Eén beweging met een eigen motor: bij een robot één draaiend gewricht (de meeste industriële robots hebben er zes), op een machine een aandrijving die iets naar een ingestelde positie beweegt. Een as is ook de ronde staaf die in een lager draait.',
        },
        {
          term: 'Grijper',
          def: 'De hand op de robotpols die het product vasthoudt: vingers of zuignappen.',
        },
        {
          term: 'TCP',
          def: 'Tool centre point: de werkende punt van het gereedschap, waarvan de posities samen het robotprogramma vormen.',
        },
        {
          term: 'Teach pendant',
          def: 'De handtablet aan een kabel waarmee je de robot beweegt en posities inleert.',
        },
        {
          term: 'Vrijgaveknop',
          def: 'Een knop met drie standen op de pendant; de robot beweegt alleen als je hem in het midden houdt.',
        },
      ],
    },
    {
      id: 'eng.lines.robots',
      gist: 'Payload is grijper plus product, de echte cyclus is langer dan de bewegingstijd in de datasheet, en ook een cobot vraagt een risicobeoordeling.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robots',
      title: 'Robots: types, bereik en veiligheid',
      pre: [
        {
          q: 'Een robot heeft een payload van 12 kg (het gewicht dat hij aan zijn pols mag dragen). Zijn grijper, de hand die het product vasthoudt, weegt 3 kg. Wat is het zwaarste product dat hij op volle snelheid kan hanteren?',
          options: ['12 kg, de volle rating van de robot', 'Hooguit 9 kg, minder als het gewicht uit het midden zit', '15 kg, want de grijper telt niet mee', 'Zwaardere producten, op een lagere snelheid dan de volle snelheid'],
          answer: 'Hooguit 9 kg, minder als het gewicht uit het midden zit',
          why: 'De payload is inclusief grijper; een last waarvan het gewicht verder van de pols zit, verlaagt wat de robot kan dragen.',
        },
      ],
      parts: [
        {
        id: 'types',
        title: 'Robottypes',
        teach: [
          'Een knikarmrobot heeft zes assen: zes gewrichten die elk draaien, zoals een mensenarm met schouder, elleboog en pols. Hij komt bij bijna elk punt onder elke hoek binnen zijn bereik, meestal 0,7 tot 3 meter, en tilt van een paar kilo tot meer dan een ton.\n\nTypische klussen: lassen, palletiseren (dozen op een pallet stapelen) en machinebelading: een machine vullen en leeghalen.',
          'Een SCARA-robot heeft vier assen en beweegt heel snel in een horizontaal vlak, als een arm die boven een tafel zwaait, met één op-en-neer beweging aan het eind: kleine onderdelen oppakken en neerzetten, of schroeven. Een deltarobot hangt boven een band aan drie dunne armen en pakt lichte producten, zoals koekjes, razendsnel.\n\nEen cobot, een collaboratieve robot, is gemaakt om naast mensen te werken: hij begrenst kracht en snelheid en stopt bij aanraking. De meeste tillen 3 tot 20 kg, een paar zo’n 30 kg.',
        ],
        why: [
          'Meer draaiende gewrichten geven meer manieren om een punt te bereiken, dus een zesassige arm past bij gevarieerd werk als lassen en stapelen. Bereik en draagvermogen laten zien hoe groot de klus mag worden.',
          'Elk robottype ruilt bewegingsvrijheid in voor snelheid: minder assen in een vast vlak bewegen sneller. Een cobot geeft snelheid en kracht op om veilig naast mensen te werken.',
        ],
        simpler: [
          'Denk aan een havenkraan die draait, hijst en de giek uitschuift. Een container kan vrijwel overal binnen bereik worden neergezet, van bijna elke kant. Een knikarmrobot doet hetzelfde in een kleinere ruimte en met lichtere lasten.',
          'Denk aan de arm van een platenspeler. Die zwaait vlak over de plaat en zakt alleen aan het eind omlaag: snel en precies, maar hij kan niet om hoeken heen. Een SCARA-robot beweegt als die arm.',
        ],
        film: true,
        ask: ['r1', 'c0'],
      },
        {
        id: 'payload',
        title: 'Payload',
        teach: [
          'Payload is alles wat aan de flens hangt, de ronde montageplaat aan het eind van de pols: de grijper, ook wel end-of-arm tooling, plus het product. Dat getal geldt voor gewicht dicht bij de flens. Het payloaddiagram in de datasheet (het technische blad van de fabrikant) laat zien hoe het toegestane gewicht daalt als de last verder naar buiten zit.\n\nEen grijper van 4 kg op een robot van 10 kg laat hooguit 6 kg over voor het product, en minder als het uit het midden hangt.',
        ],
        why: [
          'De rating gaat ervan uit dat de last dicht bij de flens zit. Hoe verder het gewicht naar buiten zit, hoe harder het aan de arm trekt, dus het toegestane gewicht daalt.',
        ],
        simpler: [
          'Denk aan het vasthouden van een hengel. Een visje vlak bij je hand til je makkelijk op, maar dezelfde vis aan het uiteinde van een lange lijn trekt veel harder aan je pols. Bij een robot is dat net zo: hoe verder naar buiten de last hangt, hoe minder hij kan dragen.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'cycle',
        title: 'De echte cyclus',
        teach: [
          'Snelheden in de datasheet zijn topwaarden. Een echte cyclus heeft ook optrekken en afremmen, een langzame laatste nadering om precies te plaatsen, meestal 0,2 tot 0,5 seconde voor elke keer dat de grijper opent of sluit, en wachten op de machine of de band.\n\nOp de vloer hoor je het: een snelle zwiep, een pauze tijdens het plaatsen, de klik van de grijper. Zegt een engineer dat de robot “op de deur wacht”, dan bepaalt de machine het tempo, niet de robot.',
        ],
        why: [
          'De datasheet geeft alleen de bewegingstijd op topsnelheid. Echte cycli voegen alles eromheen toe: optrekken, nauwkeurig plaatsen, grijperacties en wachten, dus het totaal is duidelijk langer.',
        ],
        simpler: [
          'Denk aan een sprinter met een indrukwekkende topsnelheid. Een race bestaat ook uit het afzetten bij de start en het uitlopen na de finish, dus de tijd op de klok is langer dan de topsnelheid doet vermoeden.',
        ],
        ask: ['r3'],
      },
        {
        id: 'guard',
        title: 'Beveiliging en cobots',
        teach: [
          'Industriële robots werken achter afscherming: hekken met beveiligde deuren (deur open is robot stil), lichtschermen (lichtstralen die hem stoppen als je ze onderbreekt) of laserscanners (een laser die hem afremt of stopt als iemand een zone in loopt). Elke cel heeft een risicobeoordeling nodig, een schriftelijke check van hoe hij iemand kan verwonden, en een CE-markering: de Europese verklaring dat hij aan de veiligheidsregels voldoet.\n\n“Collaboratief” gaat over de toepassing, niet de robot: een cobot met een mes is niet veilig. Normen: ISO 10218-1 (robot) en -2 (cel).',
        ],
        why: [
          'Een robot kan iemand raken voordat die de beweging merkt, dus een beveiliging moet de robot stoppen of mensen op afstand houden. Een risicobeoordeling is de schriftelijke check dat de gekozen beveiliging bij de echte klus past.',
        ],
        simpler: [
          'Denk aan een dierenverblijf met een poortje voor de verzorger. Of dat veilig is, hangt af van het dier, het hek en de manier van binnenkomen, niet alleen van hoe tam het dier is. Een robotcel beoordeel je op dezelfde manier: als geheel.',
        ],
        example: {
          kind: 'worked',
          text: 'Een team wil een robot gietstukken van 6 kg (metalen onderdelen, gemaakt door vloeibaar metaal in een mal te gieten) uit een machine laten halen. De integrator, het bedrijf dat de hele cel zou bouwen, stelt een robot van 10 kg voor.\n\nDe grijper met vingers en sensoren weegt 4 kg, en door de vorm van het gietstuk zit het gewicht 150 mm van de flens. De doelcyclus is 12 seconden; volgens de datasheet duurt de beweging 4 seconden.\n\nKijk eerst naar het gewicht. Grijper plus product is 10 kg: 100% van de payload, met de last uit het midden. De robot moet dus langzamer of raakt overbelast. Vraag het payloaddiagram op, en kijk naar een robot uit de 20 kg-klasse of een lichtere grijper.\n\nBouw daarna de echte cyclus op: 4 seconden beweging plus twee grijperacties, de nadering, langzaam plaatsen en wachten op de machinedeur, samen vaak 7 tot 9 seconden. Leg dat naast de 12 seconden, en naast de machinecyclus die de robot echt moet bijhouden.',
          split: 'Kijk eerst',
        },
        ask: ['r2'],
      },
      ],
      said: 'Wat engineers zeggen: “Op papier kan die robot het, maar met die grijper zit je op de rand van de payloadcurve.” De payloadcurve laat zien hoeveel gewicht mag op elke afstand van de pols.',
      recall: [
        {
          q: 'Een robot moet een product van 7 kg oppakken met een grijper van 5 kg. In de folder staat bij elke robot hoeveel gewicht zijn pols aankan. Welke robot kies je?',
          options: [
            'Een robot voor 20 kg, zodat er ruimte overblijft',
            'Een robot voor 7 kg, want dat weegt het product',
            'Een robot voor 5 kg, want dat weegt de grijper',
            'Een robot voor 12 kg, want zo wordt hij goed benut',
          ],
          answer: 'Een robot voor 20 kg, zodat er ruimte overblijft',
          why: 'Aan de pols hangt alles samen: 7 plus 5 is 12 kg. Zit je precies op de grens, dan is er niets over als het product iets zwaarder wordt of verder uitsteekt. Dit gewicht heet de payload.',
        },
        {
          q: 'Een robot moet kleine onderdelen heel snel oppakken en even verderop neerzetten, op dezelfde hoogte. Welk type robot past daar het best bij?',
          options: ['Een zware zesassige robot', 'Een portaalrobot boven de cel', 'Een cobot op een mobiele kar', 'Een SCARA-robot'],
          answer: 'Een SCARA-robot',
          why: 'Een SCARA-robot heeft vier assen en zwaait zijn arm plat heen en weer, een beetje zoals een deur. Daardoor is hij heel snel in het horizontale vlak. Een zware zesassige robot kan meer standen aan, maar dat is hier niet nodig.',
        },
        {
          q: 'Een bedrijf zet een cobot in: een robot die gemaakt is om naast mensen te werken. Wat moet het bedrijf dan toch nog doen?',
          options: [
            'Weinig, want cobots zijn per definitie veilig',
            'Een volledig hek met vergrendelde deuren plaatsen',
            'De risico’s van de hele werkplek beoordelen',
            'Een tweede operator bij de robot laten meekijken',
          ],
          answer: 'De risico’s van de hele werkplek beoordelen',
          why: 'De arm is zacht afgesteld, maar wat erin zit misschien niet: met een scherp mes of een zwaar product kan iemand zich toch bezeren. Kijk dus naar het gereedschap, het product, de snelheid en de taak samen.',
        },
        {
          q: 'In de datasheet van een robot staat hoe lang een beweging duurt. In het echt duurt een hele cyclus meestal langer. Waardoor komt dat?',
          options: ['Robots worden langzamer met de jaren', 'Grijperacties, precies plaatsen en wachten kosten tijd', 'De datasheet rekent met een zwaarder product', 'Robots draaien in de praktijk op halve snelheid door slijtage'],
          answer: 'Grijperacties, precies plaatsen en wachten kosten tijd',
          why: 'De datasheet telt alleen het bewegen van de arm. In een echte cyclus gaat de grijper ook open en dicht, zet de robot het product langzaam en precies neer, en wacht hij vaak op een machine. Reken dus met de hele cyclus.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek bekijkt vier soorten robots. Waar is elke soort goed in?',
          kind: 'match',
          pairs: [
            ['Zesassige robot', 'Komt bijna overal bij, in bijna elke stand'],
            ['SCARA-robot', 'Heel snel in een plat vlak, zoals iets op een plaat zetten'],
            ['Deltarobot', 'Hangt boven een band en pakt snel lichte producten'],
            ['Cobot', 'Werkt naast mensen, met grenzen aan kracht en snelheid'],
          ],
          why: 'De zesassige arm is veelzijdig, de SCARA snel in het vlak, de delta licht en snel boven de band, en de cobot beperkt zichzelf voor de veiligheid van mensen.',
        },
        {
          q: 'Een robot mag aan zijn pols maar een bepaald gewicht dragen: de payload. Een team kiest een robot voor een zwaar product. Wat klopt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het gewicht van de grijper hoef je niet mee te tellen', 'De grijper en het product tellen samen als gewicht', 'Steekt het product ver uit, dan kan de robot minder dragen', 'De folder laat zien hoeveel gewicht op welke afstand mag', 'Met een zwaardere grijper kan de robot een zwaarder product aan'],
          answers: ['De grijper en het product tellen samen als gewicht', 'Steekt het product ver uit, dan kan de robot minder dragen', 'De folder laat zien hoeveel gewicht op welke afstand mag'],
          why: 'Houd een volle emmer maar eens met gestrekte arm: ver weg voelt hij veel zwaarder. Voor de pols van een robot geldt hetzelfde. En elke kilo die de grijper weegt, kan de robot niet meer aan het product besteden.',
        },
      ],
      situation: {
        scene: 'Je bent bij een metaalwarenbedrijf. De operationeel manager heeft op een beurs een cobot gezien, een robot die gemaakt is om naast mensen te werken, en wil er een bij het inpakstation, “zonder hek, dan is het goedkoop en snel”. De dozen wegen 18 kg.',
        ask: 'Wat vraag je?',
        model: 'Wat wegen doos plus grijper samen, vergeleken met de payload van de cobot, en hoe snel moet hij om bij te blijven? Met 18 kg plus grijper zit je boven de meeste cobots, en een zware last die naast mensen beweegt, komt misschien niet zonder afscherming door de risicobeoordeling. Kunnen we eerst de eisen voor cyclus en gewicht op een rij zetten, en dan kijken of een cobot of een afgeschermde industriële robot past?',
        rubric: [
          'Controleert de payload inclusief grijper',
          'Zet via een risicobeoordeling vraagtekens bij “geen hek”',
          'Begint bij de eisen voor cyclus en gewicht, niet bij een type robot',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden het verschil uit tussen een industriële robot en een cobot, en wanneer welke past.',
      terms: [
        {
          term: 'Payload',
          def: 'Het gewicht dat een robot aan zijn pols mag dragen, inclusief de grijper.',
        },
        {
          term: 'Flens',
          def: 'De ronde montageplaat aan het eind van de robotpols, waar de grijper op vastgeschroefd zit.',
        },
        {
          term: 'End-of-arm tooling',
          def: 'De grijper of het gereedschap op de flens van de robot.',
        },
        {
          term: 'SCARA-robot',
          def: 'Een robot met vier assen die heel snel in een horizontaal vlak beweegt, voor oppakken, neerzetten en schroeven.',
        },
        {
          term: 'Cobot',
          def: 'Een robot die gemaakt is om naast mensen te werken, met grenzen aan kracht en snelheid.',
        },
        {
          term: 'Laserscanner',
          def: 'Een lasersensor die de robot afremt of stopt als iemand een zone op de vloer in loopt.',
        },
      ],
    },
    {
      id: 'eng.lines.robotcell',
      gist: 'De machine bepaalt meestal het tempo van een robotcel, en de veiligheidsafstand van een lichtscherm hangt af van de gemeten stoptijd.',
      figure: 'eng.lines.robotcell',
      film: 'eng.lines.robotcell',
      title: 'Een robotcel ontwerpen: cyclus, aanvoer en veiligheidsafstand',
      pre: [
        {
          q: 'Een lichtscherm stopt een robot als een hand de stralen onderbreekt. Waarom kun je het niet vlak bij het gevaarlijke punt hangen?',
          options: ['Lichtschermen werken niet dicht bij metaal of bij bewegende delen', 'Het hek zou dan hoger moeten', 'De robot heeft tijd nodig om te stoppen en de hand beweegt door', 'Lichtschermen zijn bij robots niet toegestaan'],
          answer: 'De robot heeft tijd nodig om te stoppen en de hand beweegt door',
          why: 'De afstand moet zo groot zijn dat de robot stilstaat voordat de hand er is.',
        },
      ],
      parts: [
        {
        id: 'cycle',
        title: 'Ontwerp rond de cyclus',
        teach: [
          'Een cel ontwerp je rond zijn cyclus. Zet elke beweging op een rij: pakken, verplaatsen, neerzetten, grijper open en dicht, wachten op de machinedeur. Meestal bepaalt de machine het tempo, niet de robot. De vraag is dus hoe lang de machine stilstaat terwijl de robot wisselt.\n\nEen dubbele grijper, twee grijpers op één pols, haalt het klare product eruit en zet het nieuwe erin in één bezoek. Dat kan de stilstand van de machine flink verkorten.',
        ],
        why: [
          'Elke beweging en wachttijd telt mee in de cyclus, en het traagste deel bepaalt het tempo. In veel cellen is dat de machine, dus tijdwinst bij de robot levert weinig op tenzij de stilstand van de machine kleiner wordt.',
        ],
        simpler: [
          'Denk aan een pitstop in de autoracerij. De race ligt stil tot de wielen zijn verwisseld, dus een ploeg die tegelijk werkt, wint veel meer dan een coureur die daarna iets harder optrekt.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'swap',
        title: 'Wisselen bij de machine',
        example: {
          kind: 'faded',
          text: 'Een robot belaadt en ontlaadt een draaibank met een cyclus van 40 seconden. Met een enkele grijper opent de robot de deur, haalt het klare product eruit, zet het op de afvoer, pakt een ruw stuk en legt het in. De draaibank staat elke keer 20 seconden stil: samen 60 seconden, dus de cel maakt 3.600 / 60 = 60 stuks per uur.\n\nMet een dubbele grijper komt de robot aan met een ruw stuk in de hand, wisselt in één bezoek, en staat de draaibank 8 seconden stil.',
          ask: 'Wat is de nieuwe cyclus, en de output per uur?',
          reveal: '40 + 8 = 48 seconden per stuk, dus 3.600 / 48 = 75 stuks per uur: 25% meer uit dezelfde draaibank.\n\nDe robot doet de afvoer en het volgende ruwe stuk nu terwijl de draaibank draait, dus check of die bewegingen in de 40 seconden passen. Check daarna de payload: twee grijpers plus een product aan de flens wegen meer dan één grijper.',
        },
        ask: ['r1'],
      },
        {
        id: 'feeding',
        title: 'Aanvoer en grijper',
        teach: [
          'De aanvoer van onderdelen is vaak lastiger dan de robot. De robot moet elk onderdeel op een bekende plek vinden: in trays of laden, op een band met een stopper, of uit een trilpot die kleine onderdelen in één stand schudt. Losse onderdelen in een bak vragen een camera, en die kost tijd en geld.\n\nDe grijper ontwerp je per product: vingervorm, grijpkracht, een sensor die bevestigt dat hij het product vasthoudt. Vraag hoeveel vingersets het assortiment nodig heeft.',
        ],
        why: [
          'Een robot weet niet waar een onderdeel ligt, tenzij iets het op een bekende plek aanbiedt. Trays, aanslagen en trilpotten doen dat goedkoop, terwijl een camera kosten en tijd toevoegt.',
        ],
        simpler: [
          'Denk aan een muntentelmachine. De munten vallen als een hoop naar binnen, maar de machine schudt ze op een baantje waar ze netjes op een rij naar buiten rollen. Daarna is tellen makkelijk. Een trilbak maakt onderdelen op dezelfde manier klaar voor een robot.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'distance',
        title: 'Veiligheidsafstand',
        teach: [
          'Afscherming vraagt een veiligheidsafstand. Wie door een lichtscherm reikt, beweegt door terwijl het systeem reageert en de robot remt. ISO 13855 geeft het minimum: S = K × T + C.\n\nT is de totale stoptijd in seconden, van straal onderbroken tot robot stil, gemeten. K is de naderingssnelheid van een hand: 2.000 mm per seconde. C is een toeslag voor vingers die erdoor reiken: 8 × (d − 14) mm, met d de resolutie: het kleinste voorwerp dat het scherm altijd ziet (deze C geldt tot 40 mm).',
          'Komt S boven de 500 mm uit, reken dan opnieuw met K = 1.600 mm per seconde, maar nooit onder de 500 mm. Een scherm van 14 mm heeft C = 0; een scherm van 30 mm telt 128 mm op.\n\nDe stoptijd groeit met snelheid en payload, dus meet hem op de echte robot met de echte grijper. Robotbesturingen hebben ook veilige zones (safety-rated zones): grenzen voor waar de arm mag komen, bewaakt door gecertificeerde veiligheidssoftware, zodat de cel kleiner kan.',
        ],
        why: [
          'Een hand beweegt door terwijl de robot remt, dus de beveiliging moet ver genoeg weg staan voor de robot stilstaat. Een langere stoptijd en een grovere resolutie vergroten die afstand.',
          'De berekening heeft een ondergrens, dus een korte stoptijd maakt de cel niet onbeperkt kleiner. Veiligheidsgerichte zones beperken de arm in software, waardoor een cel kleiner kan worden waar afstand het probleem is.',
        ],
        simpler: [
          'Denk aan een slee die doorglijdt als je stopt met duwen. Hij kan niet meteen stilstaan, dus alles op zijn route heeft ruimte nodig, en een zwaardere of snellere slee heeft meer nodig. Dezelfde logica bepaalt hoe ver een lichtscherm van het gevaar moet hangen.',
          'Denk aan pionnen bij wegwerkzaamheden. Er blijft een minimale ruimte tot het verkeer, hoe langzaam dat ook rijdt. Is er weinig plek, dan mogen de pionnen dichterbij staan als een versperring een deel van de weg afsluit, zoals een softwaregrens bij een robotarm.',
        ],
        ask: ['r0', 'r2', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “De robot wacht op de deur, dus een snellere robot levert niks op. Zet er een dubbele grijper op.” Een dubbele grijper wisselt de producten in één bezoek.',
      recall: [
        {
          q: 'Een lichtscherm staat op een veiligheidsafstand van 428 mm, berekend met een stoptijd van 0,15 s. Na het monteren van een zwaardere grijper wordt de gemeten stoptijd T langer. Het scherm blijft staan waar het stond. Wat betekent dat voor de veiligheidsafstand?',
          options: ['Die blijft gelijk, want de resolutie van het scherm bepaalt de afstand', 'Die wordt kleiner, want een zwaardere grijper remt de arm harder', 'De afstand geldt voor persen, niet voor robots', 'De afstand is te klein: de hand beweegt verder terwijl de robot stopt'],
          answer: 'De afstand is te klein: de hand beweegt verder terwijl de robot stopt',
          why: 'De hand beweegt door zolang de robot nog niet stilstaat. Duurt het stoppen langer, dan komt de hand verder. Dus moet het scherm verder weg. Meet na elke nieuwe grijper de stoptijd en reken de afstand opnieuw uit voordat de robot weer draait.',
        },
        {
          q: 'Je ontwerpt een robotcel en schrijft uit waar de tijd van één cyclus in gaat zitten. Wat zet je in dat overzicht?',
          options: ['Elke beweging, grijperactie en het wachten op de machine', 'De bewegingstijd van de arm tussen punten, uit de datasheet', 'De aanschafprijs van de robot en de grijper', 'Het aantal assen en de kleur van de robot'],
          answer: 'Elke beweging, grijperactie en het wachten op de machine',
          why: 'Wie de hele cyclus uitschrijft ziet dat wachten op de machine vaak het grootste deel is.',
        },
        {
          q: 'Een lichtscherm stopt een robot als er iemand te dichtbij komt. De robot staat dan niet meteen stil. Waarom meet je die stoptijd op de echte cel, en neem je niet het getal uit de datasheet?',
          options: ['Omdat de datasheet een langere stoptijd geeft dan een robot echt heeft', 'Omdat de stoptijd langer wordt met jouw grijper, last en snelheid', 'Omdat de norm voor lichtschermen één vaste stoptijd voorschrijft', 'Omdat een lichtscherm door de jaren heen trager gaat reageren'],
          answer: 'Omdat de stoptijd langer wordt met jouw grijper, last en snelheid',
          why: 'Een zwaardere of snellere arm heeft meer tijd nodig om te remmen, en intussen beweegt een hand door. Reken je met een te korte tijd, dan hangt het scherm te dichtbij en kan iemand gewond raken.',
        },
        {
          q: 'Kleine onderdelen komen los in een bak. Hoe bied je ze meestal zonder camera aan een robot aan?',
          options: ['Met een snellere robot met meer reikwijdte', 'Met een zwaardere grijper met meer vingers', 'Met een trilpot die ze in één stand zet', 'Met een lichtscherm voor de bak'],
          answer: 'Met een trilpot die ze in één stand zet',
          why: 'De trilpot schudt de onderdelen in één stand, zodat de robot elk onderdeel op een bekende plek vindt.',
        },
        {
          q: 'De robot wacht elke cyclus bij de machinedeur. Waarom levert een snellere robot nauwelijks meer output?',
          options: ['De robot maakt bij hogere snelheid meer fouten bij het plaatsen', 'De grijper wordt zwaarder bij hogere snelheid', 'Het lichtscherm moet dan dichterbij hangen', 'De machine bepaalt het tempo, dus het wachten blijft'],
          answer: 'De machine bepaalt het tempo, dus het wachten blijft',
          why: 'Als de machine het tempo zet, verkort een snellere arm alleen de beweging, niet de stilstand van de machine.',
        },
      ],
      practice: [
        {
          q: 'Je bezoekt een cel waarin een robot kleine onderdelen in een machine legt. Wat doet of betekent elk van deze dingen?',
          kind: 'match',
          pairs: [
            ['Dubbele grijper', 'Pakt het klare deel en legt meteen het nieuwe neer'],
            ['Trilpot', 'Schudt losse onderdelen tot ze goed om liggen'],
            ['Lichtscherm', 'Merkt een hand op en laat de robot stoppen'],
            ['Stoptijd', 'Duurt van het stopsignaal tot de robot echt stilstaat'],
          ],
          why: 'Met twee grijpers hoeft de robot maar één keer naar de machine. De trilpot zorgt dat elk onderdeel op dezelfde manier ligt. De stoptijd bepaalt hoe ver het lichtscherm van de robot moet hangen: hoe langer remmen, hoe meer afstand.',
        },
        {
          q: 'Een lichtscherm stopt een robot als iemand erdoor stapt. De fabriek wil het zo dichtbij zetten als veilig kan. Hoe bepaal je die afstand? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De stoptijd meten met de echte grijper op de robot', 'Een fijner scherm, dat ook vingers ziet, verder weg zetten', 'De stoptijd uit het datablad gebruiken in plaats van te meten', 'Het scherm verder weg zetten als de robot trager stopt', 'Meer stoptijd rekenen bij hoge snelheid of een zware last'],
          answers: ['Het scherm verder weg zetten als de robot trager stopt', 'Meer stoptijd rekenen bij hoge snelheid of een zware last', 'De stoptijd meten met de echte grijper op de robot'],
          why: 'Staat het scherm te dichtbij, dan raakt de robot je voordat hij stilstaat. Dat is levensgevaarlijk. Dus telt hoe lang jouw robot echt nodig heeft, met zijn eigen grijper, last en snelheid; het datablad kent die niet. Een fijner scherm merkt al een vinger op en mag daarom juist dichterbij.',
        },
      ],
      situation: {
        scene: 'Bij een verspaningsbedrijf laat de fabrieksmanager een offerte zien voor een robotcel die twee CNC-machines belaadt. De integrator belooft 30% meer output, maar op de tekening staat een enkele grijper en komen de onderdelen los in een bak.',
        ask: 'Wat vraag je de integrator?',
        model: 'Kun je de cyclus uitsplitsen: hoe lang staat elke machine per stuk stil terwijl de robot wisselt? Zou een dubbele grijper dat verkorten? Hoe komen de losse onderdelen op een bekende plek? En welke stoptijd heb je gebruikt voor de veiligheidsafstand: gemeten, of uit de datasheet?',
        rubric: [
          'Vraagt om de opbouw van de cyclus en de stilstand van de machine',
          'Vraagt hoe de onderdelen op een bekende plek worden aangeboden',
          'Vraagt naar de veiligheidsafstand en een gemeten stoptijd',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit waarom de robot vaak niet het tempo van een robotcel bepaalt.',
      terms: [
        {
          term: 'Dubbele grijper',
          def: 'Twee grijpers op één pols, zodat de robot in één bezoek het klare product eruit haalt en een nieuw erin legt.',
        },
        {
          term: 'Trilpot',
          def: 'Een pot die kleine onderdelen langs een spiraalbaan omhoog schudt, zodat ze er in één stand uitkomen.',
        },
        {
          term: 'Lichtscherm',
          def: 'Een rij lichtstralen die de machine stopt als een hand of lichaam ze onderbreekt.',
        },
        {
          term: 'Veiligheidsafstand',
          def: 'De minimale afstand tussen een beveiliging en het gevaarlijke punt, volgens ISO 13855: S = K × T + C.',
        },
        {
          term: 'Stoptijd',
          def: 'De tijd van het aanspreken van een beveiliging tot de robot stilstaat.',
        },
      ],
    },
    {
      id: 'eng.lines.vision',
      gist: 'Geloof een bin-picking-demo pas met pakpercentage en cyclus op je eigen onderdelen, en reken de cyclus van een cobot op de toegestane snelheid.',
      figure: 'eng.lines.robotcell',
      title: 'Vision, offline programmeren en wanneer een cobot past',
      pre: [
        {
          hint: 'Stel dat de cobot toch tegen iemand aan komt. Wat bepaalt dan of die persoon zich bezeert?',
          q: 'Een cobot werkt zonder hek naast mensen. Wat begrenst meestal zijn snelheid?',
          options: ['Hoe hard hij iemand bij een botsing mag raken', 'Hoe snel zijn camera een mens naast hem herkent', 'Hoe zwaar het product in zijn grijper mag zijn', 'Hoe snel de mensen naast hem kunnen werken'],
          answer: 'Hoe hard hij iemand bij een botsing mag raken',
          why: 'Zonder hek kan de cobot altijd iemand raken. Per lichaamsdeel is er een grens aan hoe hard dat mag. Hoe sneller de arm, hoe harder de klap, dus meestal beweegt hij langzaam. Een camera of een licht product haalt die grens niet weg.',
        },
      ],
      parts: [
        {
        id: 'vision',
        title: 'Vision en bin picking',
        teach: [
          'Met vision kan een robot onderdelen hanteren die niet op een vaste plek liggen. Een 2D-camera boven een band vindt platte producten en vertelt de robot waar hij moet pakken, ook terwijl de band loopt. 3D-vision kijkt in een bak met losse onderdelen en pakt er een: bin picking.\n\nBin picking klinkt als het einde van alle aanvoerproblemen, maar onderdelen haken in elkaar, liggen in hoeken of verstoppen zich. Vraag naar het pakpercentage en de cyclus op je eigen onderdelen, ook de laatste.',
        ],
        why: [
          'Een camera vertelt de robot waar het onderdeel echt ligt, dus het onderdeel hoeft niet op een vaste plek te liggen. Verhaakte of verborgen onderdelen leiden nog steeds tot missers, daarom tellen resultaten op je eigen onderdelen.',
        ],
        simpler: [
          'Denk aan een bagageband op een luchthaven. De koffers komen onder willekeurige hoeken aan, en een camera moet elke koffer vinden voordat die kan worden gepakt. Sommige koffers liggen onder andere koffers, en juist die zijn het moeilijkst te pakken.',
        ],
        ask: ['r4'],
      },
        {
        id: 'offline',
        title: 'Offline programmeren',
        teach: [
          'Offline programmeren betekent het robotprogramma schrijven en testen in een 3D-model van de cel op een pc, met software als ABB RobotStudio of FANUC ROBOGUIDE, terwijl de echte cel doorproduceert. Je checkt bereik, botsingen en cyclustijd voordat er iets gebouwd is.\n\nDe echte cel wijkt altijd iets af van het model, dus de insteller corrigeert ter plekke nog een paar sleutelpunten. Goed gedaan scheelt het veel stilstand bij een nieuw product.',
        ],
        why: [
          'Testen in een model vindt bereikproblemen en botsingen voordat er iets gebouwd is, terwijl de echte cel blijft produceren. Het model klopt nooit helemaal, dus blijft een korte correctie ter plekke nodig.',
        ],
        simpler: [
          'Denk aan een vluchtsimulator. Piloten oefenen routes en vinden fouten op een scherm, lang voordat ze in een echt vliegtuig zitten, en de toestellen blijven intussen vliegen. Een simulator is niet de echte lucht, dus een korte controle op het echte werk blijft nodig.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'collab',
        title: 'Collaboratieve modi',
        teach: [
          'Collaboratief gaat over de toepassing: mens en robot delen de ruimte. Er zijn vier manieren: een bewaakte stop als iemand binnenkomt; handgeleiding; snelheids- en afstandsbewaking, waarbij een scanner de robot afremt als mensen dichterbij komen; en kracht- en vermogensbegrenzing, waarbij contact mag maar onder grenzen per lichaamsdeel uit ISO/TS 15066 blijft, grotendeels overgenomen in de herziening van ISO 10218 uit 2025.\n\nOnder die grenzen blijven betekent meestal langzaam bewegen en licht, rond gereedschap.',
        ],
        why: [
          'Ruimte delen met mensen betekent beperken wat de robot een lichaam kan aandoen, door afstand te houden of door kracht te begrenzen. De vier modi verschillen in hoe ze die bescherming regelen.',
        ],
        simpler: [
          'Denk aan dansers die samen een dansvloer delen. Ze kunnen uit elkaar blijven, afremmen als ze dichtbij komen, elkaar bij de hand leiden of elkaar licht aanraken waar dat geen kwaad doet. Cobotstanden volgen dezelfde ideeën, met sensoren en grenzen in plaats van gevoel.',
        ],
        pictures: [
          {
            id: 'eng.lines.vision.modes',
            alt: 'De collaboratieve manieren: bewaakte stop, snelheids- en afstandsbewaking en kracht- en vermogensbegrenzing.',
          },
        ],
        ask: ['r1'],
      },
        {
        id: 'fit',
        title: 'Wanneer een cobot past',
        teach: [
          'Een cobot past bij lichte onderdelen, gematigde snelheid, vaak wisselende producten en werk naast een mens: schroeven, lijmen, een machine beladen in één of twee ploegen. Hij past minder bij een korte takt, zware lasten of scherp gereedschap; dan is een industriële robot met hek of scanner vaak goedkoper per stuk.\n\nGeloofwaardige vragen: “Welke collaboratieve modus gebruiken jullie? Welke snelheid stond de risicobeoordeling toe? Wat is de cyclus op die snelheid?”',
        ],
        why: [
          'De grenzen aan snelheid en kracht van een cobot passen bij licht, gevarieerd werk naast een persoon. Bij een korte takt of zware lasten kosten die grenzen meer dan een afgeschermde robot.',
        ],
        simpler: [
          'Denk aan een schroevendraaier en een voorhamer. De schroevendraaier is voorzichtig en handig voor kleine, wisselende klussen op de werkbank, terwijl de voorhamer past waar kracht en snelheid nodig zijn. Een cobot is de schroevendraaier onder de robots.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'takt',
        title: 'Een cobot tegen de takt',
        pictures: [
          {
            id: 'eng.lines.vision.takt',
            alt: 'De cobot op halve snelheid: een beweging van 12 seconden plus 4 is 16 seconden, tegen een takt van 14.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'Een inpakstation moet elke 14 seconden een doos af hebben (takt). Een integrator stelt een cobot zonder afscherming voor. Op volle snelheid duurt de beweging 6 seconden, en de rest van de cyclus (pakken, neerzetten, etiket scannen) 4 seconden.\n\nGa ervan uit dat de risicobeoordeling kracht- en vermogensbegrenzing hier alleen op halve snelheid toestaat, omdat er mensen binnen bereik langslopen.\n\nStap 1: op halve snelheid duurt de beweging 12 seconden, dus de cyclus is 12 + 4 = 16 seconden.',
          ask: 'Haalt hij de takt, en wat stel je voor?',
          reveal: 'Nee: 16 seconden tegen een takt van 14.\n\nTwee opties. Snelheids- en afstandsbewaking: een scanner laat de robot op volle snelheid draaien, een cyclus van 10 seconden, zolang er niemand in de buurt is, en remt hem alleen af als iemand dichtbij komt. Of een industriële robot achter een hek, als er zelden iemand hoeft te komen. Vraag hoe vaak er echt iemand de zone in loopt; dat bepaalt wat goedkoper is.',
        },
        ask: ['r2'],
      },
      ],
      said: 'Wat engineers zeggen: “Een cobot is een robot met een snelheidsbegrenzer. Heb je de takt nodig, scan de zone of zet er een hek om.”',
      recall: [
        {
          q: 'Een cobot gaat naast mensen werken. De lijn vraagt elke 30 seconden een product. De verkoper zegt: “Volgens de datasheet maakt de arm die beweging in 12 seconden, dus ruim op tijd.” Wat vraag je hem?',
          options: ['Of die 12 seconden na een jaar gebruik nog kloppen', 'Hoe lang één heel product duurt op de snelheid naast mensen', 'Of de arm op drukke dagen nog iets sneller kan bewegen', 'Hoe lang de langzaamste andere machine in de lijn nodig heeft'],
          answer: 'Hoe lang één heel product duurt op de snelheid naast mensen',
          why: 'De datasheet noemt de volle snelheid, en die mag naast mensen niet. En bewegen is maar een deel: ook grijpen, neerzetten en wachten vullen de 30 seconden. Wie dat vergeet, koopt een cobot die de lijn ophoudt.',
        },
        {
          q: 'Een cobot kan op verschillende manieren veilig naast mensen werken. Bij welke manier remt hij af als iemand dichterbij komt?',
          options: ['Handgeleiding', 'Kracht- en vermogensbegrenzing', 'Snelheids- en afstandsbewaking', 'Offline programmeren'],
          answer: 'Snelheids- en afstandsbewaking',
          why: 'Een scanner meet de afstand, en de robot remt af of stopt als mensen naderen.',
        },
        {
          q: 'In een demo pakt een robot vlot losse onderdelen uit een volle bak. Jullie onderdelen zijn even zwaar, maar haken in elkaar, en de bak moet leeg voordat er een nieuwe komt. Welke proef vraag je?',
          options: ['Hoe vaak hij misgrijpt in een hele dienst met de demo-onderdelen', 'Hoe snel hij de eerste twintig pakt uit een volle bak van jullie', 'Hoe hij jullie onderdelen pakt als ze los op een band liggen', 'Hoe vaak hij misgrijpt in een bak van jullie, tot die leeg is'],
          answer: 'Hoe vaak hij misgrijpt in een bak van jullie, tot die leeg is',
          why: 'Jullie onderdelen kunnen haken, en de laatste liggen in de hoeken. Bovenop een volle bak merk je dat niet, dus de eerste twintig zeggen te weinig. Die korte proef is genoeg als een bak niet leeg hoeft. Uit een bak pakken heet bin picking.',
        },
        {
          q: 'Een fabriek krijgt vaak nieuwe producten. De programmeur schrijft het robotprogramma voortaan op een pc, in een 3D-model van de cel, en niet meer bij de robot zelf. Wat scheelt dat vooral?',
          options: ['De tijd dat de echte cel stilstaat voor het programmeren', 'De tijd dat een insteller in de cel punten corrigeert', 'De tijd die het schrijven van het programma kost', 'De tijd die de robot straks per product nodig heeft'],
          answer: 'De tijd dat de echte cel stilstaat voor het programmeren',
          why: 'Terwijl hij op de pc schrijft en test, produceert de cel door. Het schrijven zelf kost nog steeds tijd. Ook het corrigeren blijft: de echte cel wijkt altijd iets af van het model, dus een insteller past ter plekke nog een paar punten aan.',
        },
        {
          q: 'Platte onderdelen liggen op wisselende plekken op een band. De robot grijpt daardoor vaak mis. De band mag niet stoppen. Wat voeg je toe?',
          options: ['Een aanslag die een onderdeel op een vaste plek stilzet', 'Een 2D-camera boven de band die de pakplek doorgeeft', 'Een 3D-camera die in de diepte naar losse onderdelen zoekt', 'Een sensor langs de band die een onderdeel aankondigt'],
          answer: 'Een 2D-camera boven de band die de pakplek doorgeeft',
          why: 'De robot moet weten waar het onderdeel ligt, terwijl de band loopt: dat vertelt een 2D-camera. Een aanslag is eenvoudiger en werkt goed als onderdelen even mogen stilstaan. Een sensor volstaat als ze steeds op dezelfde plek liggen, en 3D heb je nodig voor een bak vol.',
        },
      ],
      practice: [
        {
          q: 'Een leverancier stelt een robotcel met camera’s voor. Wat betekenen de woorden in zijn verhaal?',
          kind: 'match',
          pairs: [
            ['Vision', 'Camera’s en software die onderdelen vinden'],
            ['Bin picking', 'Losse onderdelen uit een bak pakken met 3D-vision'],
            ['Offline programmeren', 'Het programma bouwen in een model op een pc'],
            ['Cobot', 'Robot voor werk naast mensen, met grenzen aan kracht en snelheid'],
          ],
          why: 'Vision is het zien, bin picking het pakken op basis daarvan. Offline programmeren scheelt stilstand, want de echte cel draait door. Bij een cobot gaat het om werken naast mensen, en daarom beweegt hij langzamer.',
        },
        {
          q: 'Een cobot is een robot die gemaakt is om naast mensen te werken, dus hij beweegt rustig en heeft weinig kracht. Welk werk op een inpakstation past beter bij een cobot dan bij een gewone robot? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Zware dozen stapelen in een hoog tempo', 'Werk aan producten die vaak wisselen', 'Lichte onderdelen verplaatsen in een rustig tempo', 'Snijden met een scherp mes vlak naast een collega', 'Schroeven of lijmen naast een collega'],
          answers: ['Werk aan producten die vaak wisselen', 'Lichte onderdelen verplaatsen in een rustig tempo', 'Schroeven of lijmen naast een collega'],
          why: 'Rustig, licht werk naast mensen kan een cobot aan, en hij is snel anders in te stellen. Voor zwaar en snel werk mist hij kracht en tempo. Een scherp mes blijft gevaarlijk, hoe rustig de arm ook beweegt: daar hoort een afscherming bij.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsbedrijf in de voeding wil de operationeel manager een handmatige inpakstap vervangen door een cobot, “want die hebben geen hek nodig en ze zijn flexibel”. De lijn draait drie ploegen op een takt van 10 seconden.',
        ask: 'Wat vraag je?',
        model: 'Aan welke collaboratieve modus denken jullie, en welke snelheid laat de risicobeoordeling naast mensen toe? Blijft de cyclus op die snelheid onder de 10 seconden? Zo niet, dan past een scanner die de robot alleen afremt als er iemand in de buurt is, of een afgeschermde industriële robot, misschien beter. En hoe vaak wisselt het product, want daar verdient een cobot zich terug.',
        rubric: [
          'Vraagt welke collaboratieve modus en welke snelheid is toegestaan',
          'Legt de cyclus op die snelheid naast de takt',
          'Weegt een scanner of afgeschermde robot af, en hoe vaak het product wisselt',
        ],
      },
      sayIt: 'Leg een operationeel manager in 60 seconden uit wanneer een cobot de goede keuze is en wanneer niet.',
      terms: [
        {
          term: 'Vision',
          def: 'Camera’s met software die onderdelen vinden, controleren of meten, zodat een robot ook met onderdelen op wisselende plekken kan werken.',
        },
        {
          term: 'Bin picking',
          def: 'Een robot die losse, willekeurig liggende onderdelen uit een bak pakt, geleid door 3D-vision.',
        },
        {
          term: 'Offline programmeren',
          def: 'Een robotprogramma schrijven en testen in een 3D-model op een pc, terwijl de echte cel doorproduceert.',
        },
        {
          term: 'Snelheids- en afstandsbewaking',
          def: 'Een collaboratieve modus waarin een scanner de robot afremt of stopt als een mens dichterbij komt.',
        },
        {
          term: 'Kracht- en vermogensbegrenzing',
          def: 'Een collaboratieve modus waarin contact mag, maar kracht en druk onder grenzen per lichaamsdeel blijven (ISO/TS 15066).',
        },
      ],
    },
    {
      id: 'eng.lines.errors',
      gist: 'Poka-yoke vangt een vergissing voordat die een defect wordt; een stop is sterker dan een waarschuwing.',
      figure: 'eng.lines.pokayoke',
      film: 'eng.lines.errors',
      title: 'Waarom mensen zich vergissen, en poka-yoke',
      pre: [
        {
          q: 'Een ervaren operator monteert bij één op de paar duizend producten de verkeerde beugel. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Het maakt de operator niets uit welke beugel het is', 'De operator heeft wekelijks training op de beugels nodig om ze uit elkaar te houden', 'Twee beugels lijken bijna hetzelfde en liggen naast elkaar', 'De lijn loopt te langzaam voor de beugels'],
          answer: 'Twee beugels lijken bijna hetzelfde en liggen naast elkaar',
          why: 'De meeste vergissingen komen uit de situatie: onderdelen die op elkaar lijken, onderbrekingen, onduidelijke signalen. Niet uit onverschilligheid.',
        },
      ],
      parts: [
        {
        id: 'why',
        title: 'Waarom vergissingen gebeuren',
        teach: [
          'Iedereen vergist zich: je vergeet een stap na een onderbreking, pakt het onderdeel dat er bijna hetzelfde uitziet, leest een getal verkeerd, monteert iets ondersteboven. Op een lijn die een handeling honderden keren per dag herhaalt, levert zelfs een heel kleine kans per product elke week foute producten op, geteld in ppm (parts per million, per miljoen stuks).\n\nDe vraag is dus niet “wie heeft het gedaan?” maar “hoe kon het gebeuren?”. Mensen de schuld geven zorgt dat ze fouten verstoppen; het proces aanpassen haalt ze weg.',
        ],
        why: [
          'Een kleine kans per product wordt bij honderden herhalingen per dag een gestage stroom fouten. Omdat de oorzaak meestal in de situatie zit, helpt het proces verbeteren meer dan mensen de schuld geven.',
        ],
        simpler: [
          'Denk aan het volgen van een breipatroon. Na een onderbreking raak je de plek kwijt en laat je een steek vallen, hoe handig je ook bent. Een patroon waarop je de rijen afvinkt, voorkomt dat beter dan jezelf opdragen om op te letten.',
        ],
        film: true,
        ask: ['r0', 'r3'],
      },
        {
        id: 'shingo',
        title: 'Vergissing en defect',
        teach: [
          'Shigeo Shingo, de Japanse engineer die met Toyota aan zijn productiesysteem werkte, maakte onderscheid tussen de vergissing en het defect. Een vergissing is de menselijke handeling: de verkeerde beugel pakken. Een defect is het foute product dat eruit komt. Vergissingen gebeuren; defecten hoeven niet, als je de vergissing vangt voordat het product doorgaat.\n\nZijn antwoord was poka-yoke, Japans voor het vermijden van onbedoelde fouten: simpele middelen die een vergissing onmogelijk maken of meteen vangen.',
        ],
        why: [
          'Een vergissing is een handeling en een defect het resultaat, dus ze kunnen in de tijd uit elkaar liggen. Wordt de vergissing gevangen voordat het product doorgaat, dan ontstaat er nooit een defect.',
        ],
        simpler: [
          'Denk aan een tikfout in een manuscript. Zolang de tekst nog bij de redacteur ligt, verbeter je de fout met een potlood. Na het drukken staat dezelfde fout als defect in alle exemplaren.',
        ],
        ask: ['r1', 'c0'],
      },
        {
        id: 'strength',
        title: 'Waarschuwen of stoppen',
        teach: [
          'Poka-yoke heeft twee sterktes. Een waarschuwing meldt de vergissing met een lampje of een zoemer, en de operator moet reageren. Een stop zet het proces stil: de pers gaat niet dicht, de pallet gaat niet door.\n\nEen stop is sterker, want een waarschuwing mis je in een lawaaiige hal of negeer je na het honderdste vals alarm. Gebruik een waarschuwing alleen waar een stop niet kan of de gevolgen klein zijn.',
        ],
        why: [
          'Een waarschuwing hangt af van iemand die het merkt en handelt, wat faalt bij lawaai of na veel valse alarmen. Een stop hangt van niemand af, dus de vergissing haalt de volgende stap niet.',
        ],
        simpler: [
          'Denk aan een rookmelder en een sprinklerinstallatie. De melder helpt alleen als iemand het signaal hoort en ingrijpt, terwijl de sprinkler uit zichzelf aanspringt en de schade beperkt. Een stop in het proces werkt als de sprinkler.',
        ],
        ask: ['r2', 'c1'],
      },
        {
        id: 'see',
        model: { id: 'eng.lines.errors.see', after: 0 },
        title: 'Poka-yoke in de praktijk',
        teach: [
          'Als je het eenmaal kent, zie je poka-yoke overal. Een stekker die maar op één manier past. Een onderdeel met een nok en een houder met een passende pen. Pick-to-light: bij de goede bak gaat een lampje branden, en een sensor checkt of de hand van de operator in die bak ging.\n\nThuis: een auto die alleen start als je de rem intrapt, of een dieselpistool dat te breed is voor de vulopening van een benzineauto.',
        ],
        why: [
          'Een voorziening in het onderdeel of het station neemt de kans op een fout weg, zodat het resultaat niet meer van aandacht afhangt. Dezelfde vormen komen terug in alledaagse voorwerpen die verkeerd gebruik tegengaan.',
        ],
        simpler: [
          'Denk aan een geheugenkaartje met een afgeschuinde hoek. Het past alleen in de juiste richting in het slot, dus borden of training zijn niet nodig. De vorm doet de controle.',
        ],
        example: {
          kind: 'worked',
          text: 'Een lijn bouwt twee versies van een kachel: één met een beugel van 6 mm, één met een beugel van 8 mm. De beugels lijken op elkaar en liggen in bakken naast elkaar. Ongeveer 1 op de 5.000 kachels krijgt de verkeerde: 1.000.000 / 5.000 = 200 ppm.\n\nOptie 1, een waarschuwing: een bord boven de bakken. Beter dan niks, maar mensen lezen borden na een tijdje niet meer.\n\nOptie 2, pick-to-light met een stop: het systeem weet welke versie eraan komt, laat de goede bak oplichten, checkt of de hand daarin ging, en houdt de pallet anders tegen. Optie 2 pakt de oorzaak aan: de verwarring tussen twee onderdelen die op elkaar lijken.',
        },
        ask: ['r4'],
      },
      ],
      said: 'Wat engineers zeggen: “Niet opnieuw trainen, poka-yoke het. Als het fout kán gaan, gaat het vroeg of laat fout.”',
      recall: [
        {
          q: 'Een ervaren operator plaatst 400 keer per dag een beugel. Eén op de duizend keer gaat het mis. De teamleider vindt dat te weinig om iets aan te doen. Wat antwoord je?',
          options: ['“Klopt, met zijn ervaring wordt die kans vanzelf nul”', '“Operators worden slordig aan het eind van de dienst, let dan op”', '“Hoe meer beugels, hoe groter de kans per beugel wordt”', '“Dat zijn samen zo’n twee foute producten per week”'],
          answer: '“Dat zijn samen zo’n twee foute producten per week”',
          why: 'In een werkweek plaatst hij 2.000 beugels. De kans per keer groeit niet; het aantal keren doet het werk. Beter opletten of meer ervaring maakt de kans nooit nul. Verander dus iets aan het station, zodat de beugel er niet verkeerd in past.',
        },
        {
          hint: 'Denk aan iemand die de verkeerde schroef pakt, en aan de pomp die daarna van de lijn komt. Welk woord past bij wat?',
          q: 'Iemand op de lijn pakt de verkeerde schroef. Later komt er een lekkende pomp van de lijn. Wat is hier de vergissing en wat het defect?',
          options: ['De schroef pakken is de vergissing, de lekkende pomp het defect', 'Het zijn allebei defecten, want er ging twee keer iets fout', 'De pomp is de vergissing, want de machine liet hem door', 'Het is nog geen defect, want de klant heeft hem nog niet'],
          answer: 'De schroef pakken is de vergissing, de lekkende pomp het defect',
          why: 'Vang je de vergissing op tijd, dan komt er geen defect. Dat was het punt van Shingo. Hij noemde zijn hulpmiddelen eerst baka-yoke, zoiets als idiootbestendig. Tot een medewerkster erom in tranen uitbarstte, vertelt hij. Sindsdien heet het poka-yoke.',
        },
        {
          q: 'Op een station wordt soms een onderdeel scheef in de pers gelegd. Je wilt dat zo’n vergissing geen fout product meer kan geven. Welke maatregel is het sterkst?',
          options: ['Een bord bij de pers dat laat zien hoe het hoort', 'Een pers die pas dichtgaat als het onderdeel goed ligt', 'Een zoemer die klinkt als het onderdeel scheef ligt', 'Een extra regel over de pers in de werkinstructie'],
          answer: 'Een pers die pas dichtgaat als het onderdeel goed ligt',
          why: 'Deze pers laat geen keus: ligt het onderdeel scheef, dan gebeurt er niets. Een bord, zoemer of regel helpt alleen als iemand oplet, en na uren hetzelfde werk doet niemand dat perfect. Zo’n voorziening heet een poka-yoke.',
        },
        {
          q: 'Een operator heeft het verkeerde onderdeel gemonteerd. Wat is de beste eerste vraag?',
          options: ['Wie heeft het gedaan?', 'Hoe straffen we dit?', 'Hoe kon deze vergissing hier gebeuren?', 'Kunnen we een controleur bij de pers zetten?'],
          answer: 'Hoe kon deze vergissing hier gebeuren?',
          why: 'Leken twee onderdelen op elkaar, of lag het verkeerde vooraan, dan maakt de volgende operator dezelfde vergissing. Vraag je naar de schuldige, dan blijft die oorzaak liggen en vertellen mensen je de volgende keer minder.',
        },
        {
          q: 'Een zoemer klinkt als het verkeerde onderdeel wordt gepakt, maar de pers gaat toch dicht. Wat is de zwakte?',
          options: ['De zoemer maakt de pers langzamer', 'De zoemer vraagt een tweede operator op de lijn die meeluistert', 'De pers sluit te snel voor een zoemer', 'In een lawaaiige hal of na valse alarmen mis je de waarschuwing'],
          answer: 'In een lawaaiige hal of na valse alarmen mis je de waarschuwing',
          why: 'Een zoemer werkt alleen als iemand hem hoort en erop let. De pers perst het verkeerde onderdeel intussen gewoon vast. Beter is een pers die niet dichtgaat zolang het verkeerde onderdeel erin ligt.',
        },
      ],
      practice: [
        {
          q: 'Een klant klaagt over foute producten en een engineer legt uit hoe je fouten voorkomt. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Vergissing', 'De menselijke handeling die misgaat'],
            ['Defect', 'Het foute product dat eruit komt'],
            ['Poka-yoke', 'Voorziening die een vergissing onmogelijk maakt of direct vangt'],
            ['ppm', 'Foute producten per miljoen gemaakte producten'],
          ],
          why: 'De vergissing is de handeling, het defect het gevolg. Poka-yoke voorkomt de stap tussen die twee, en ppm meet hoeveel defecten er gemaakt worden.',
        },
        {
          q: 'Op een montagelijn wordt weleens het verkeerde onderdeel gepakt of verkeerd om geplaatst. Welke hulpmiddelen maken zo’n vergissing onmogelijk of zetten het werk stil? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een pallet die na een verkeerde greep niet doorgaat', 'Een bord boven de bak', 'Een stekker die op één manier past', 'Een zoemer als het verkeerde onderdeel wordt gepakt', 'Een houder met een kerf en een passende pen'],
          answers: ['Een stekker die op één manier past', 'Een houder met een kerf en een passende pen', 'Een pallet die na een verkeerde greep niet doorgaat'],
          why: 'Stekker, kerf met pen en een pallet die blijft staan werken fysiek. Bord en zoemer waarschuwen alleen en kunnen gemist worden.',
        },
      ],
      situation: {
        scene: 'Bij een maker van verwarmingsproducten zegt de kwaliteitsmanager: “Wéér een klacht over een verkeerde beugel. Ik stuur de operator terug naar de training.”',
        ask: 'Wat vraag je?',
        model: 'Hoe kon de verkeerde beugel überhaupt gepakt worden? Lijken de twee beugels op elkaar, en liggen ze naast elkaar? Training helpt even, maar na een paar weken komt dezelfde verwisseling terug. Kunnen we het onmogelijk maken, met een pen of een ander gatenpatroon, of de pallet in elk geval tegenhouden met pick-to-light als de verkeerde bak wordt gebruikt?',
        rubric: [
          'Vraagt hoe de vergissing kon gebeuren in plaats van wie hem maakte',
          'Benoemt dat training alleen herhaling niet voorkomt',
          'Stelt een poka-yoke voor die het proces stopt, niet alleen waarschuwt',
        ],
      },
      sayIt: 'Leg een teamleider in 60 seconden het verschil uit tussen een vergissing en een defect, en wat poka-yoke doet.',
      terms: [
        {
          term: 'Vergissing',
          def: 'De menselijke handeling die misgaat, zoals het verkeerde onderdeel pakken.',
        },
        {
          term: 'Defect',
          def: 'Een fout product: het gevolg van een vergissing die niet is gevangen.',
        },
        {
          term: 'Poka-yoke',
          def: 'Foutvrij maken: een vergissing onmogelijk maken, of hem meteen vangen en stoppen.',
        },
        {
          term: 'Pick-to-light',
          def: 'Een lampje bij de goede bak laat zien welk onderdeel je pakt; een sensor checkt of de hand daar was.',
        },
        {
          term: 'ppm',
          def: 'Parts per million: hoeveel producten op een miljoen fout zijn.',
        },
      ],
    },
    {
      id: 'eng.lines.pokayoke',
      gist: 'Voorkomen gaat boven detecteren en detecteren boven eindcontrole; een sensor telt pas als een interlock in de PLC de volgende stap blokkeert.',
      figure: 'eng.lines.pokayoke',
      film: 'eng.lines.pokayoke',
      title: 'Foutvrij maken met sensoren en mallen',
      pre: [
        {
          q: 'Ervaren controleurs kijken met het blote oog of er een clip ontbreekt. Welk deel van de foute producten vangen ze volgens de gangbare vuistregel?',
          options: ['Zo’n 80 tot 90%', 'Vrijwel 100% van de fouten', 'Minder dan 10%', 'Ongeveer 50%'],
          answer: 'Zo’n 80 tot 90%',
          why: 'Visuele inspectie mist een flink deel van de fouten, vooral zeldzame fouten in eentonig werk.',
        },
      ],
      parts: [
        {
        id: 'levels',
        title: 'Voorkomen, detecteren, inspecteren',
        teach: [
          'Foutvrij maken, in het Japans poka-yoke, kent twee niveaus. Voorkomen maakt de fout onmogelijk: een mal (een houder die het onderdeel op zijn plek zet) met een pen, zodat het er maar op één manier in past, of een connector (stekker) die maar op één manier in de bus gaat. Detecteren ziet de fout meteen en stopt het proces: een sensor ziet dat de clip ontbreekt en blokkeert de volgende stap.\n\nVoorkomen gaat boven detecteren; detecteren boven controleren aan het eind.',
        ],
        why: [
          'Voorkomen haalt de oorzaak weg, detecteren reageert op de fout en eindcontrole reageert het laatst. Hoe eerder de stap, hoe minder werk en kosten de fout veroorzaakt.',
        ],
        simpler: [
          'Denk aan een traphekje. Een hekje dat een peuter niet open krijgt, voorkomt de val, terwijl een bel die rinkelt als het kind al op de trap staat de val alleen opmerkt. Achteraf de blauwe plekken tellen is de zwakste bescherming.',
        ],
        film: true,
        ask: ['r1'],
      },
        {
        id: 'sensors',
        title: 'Veelgebruikte sensoren',
        teach: [
          'Veelgebruikte sensoren: een inductieve sensor ziet metaal op een paar millimeter zonder het aan te raken; een foto-elektrische sensor stuurt een lichtstraal en merkt het als iets die onderbreekt; een visioncamera controleert aanwezigheid, positie, kleur of een etiket.\n\nEen momentgestuurde schroefmachine controleert elke schroef: het aanhaalmoment (de draaikracht) en de hoek die hij draaide. Ze sturen allemaal een signaal naar de PLC, de kleine industriële computer die de machine aanstuurt.',
        ],
        why: [
          'Elke sensor leest een andere fysieke eigenschap, dus de juiste hangt af van wat goed en fout onderscheidt. Ze leveren alleen een signaal; de PLC beslist wat ermee gebeurt.',
        ],
        simpler: [
          'Denk aan een slim horloge met sensoren voor hartslag, stappen en licht. Elke sensor leest een andere eigenschap van je pols en geeft een signaal door aan de computer binnenin. De computer, niet de sensor, beslist wat er met de waarden gebeurt.',
        ],
        ask: ['r4'],
      },
        {
        id: 'interlock',
        title: 'De interlock',
        teach: [
          'De interlock maakt het af: een regel in de PLC die de volgende stap pas toelaat als alle checks OK zijn. De pers gaat pas omlaag als beide productsensoren het bevestigen; de pallet gaat pas door als alle zes schroeven OK zijn.\n\nZonder interlock is een sensor gewoon een lampje dat mensen leren negeren.',
        ],
        why: [
          'Een signaal dat niemand hoeft te volgen is alleen informatie. Een interlock laat de volgende stap echt wachten op de controles, dus een gemist signaal glipt er niet doorheen.',
        ],
        simpler: [
          'Denk aan een wasmachine met een vergrendeld deksel. De trommel start pas als het deksel dicht is en de grendel dat meldt. Een waarschuwingslampje zou je alleen vragen het deksel te sluiten, terwijl de vergrendeling het afdwingt.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'inspect',
        title: 'Waarom niet gewoon inspecteren',
        teach: [
          'Waarom niet gewoon controleren? Mensen die met het oog keuren, vangen volgens een gangbare vuistregel zo’n 80 tot 90% van de fouten, minder bij zeldzame fouten in saai werk. Een proces dat 400 ppm fout maakt (400 per miljoen stuks), waarvan je 85% vangt, stuurt nog steeds 60 ppm naar de klant.\n\nKijk op de vloer naar een weggebogen sensorhouder, tape over een sensor of een overbruggingssleutel (een sleutelschakelaar die de check uitzet) op het paneel: tekenen dat een check wordt ontweken.',
        ],
        why: [
          'Mensen die naar repetitief werk kijken verliezen aandacht, dus zeldzame defecten glippen in een echt deel van de gevallen langs. Wat de controle mist, groeit mee met hoeveel defecten er gemaakt werden.',
        ],
        simpler: [
          'Denk aan een zoek-de-verschillen-puzzel. Ook met alle tijd is een kleine verandering in een groot plaatje makkelijk te missen, en een moe oog mist meer. Producten met het oog bekijken is dezelfde zoektocht, uur na uur.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'false',
        title: 'Valse afkeur',
        teach: [
          'Let op valse afkeur: goede producten die een check afkeurt. Een camera die 3% goede producten afkeurt, maakt operators boos, en al snel vindt iemand de overbruggingssleutel.\n\nEngineers discussiëren over hoe streng je een check afstelt: te ruim laat fouten door, te streng geeft valse afkeur. Vraag hoe vaak elke check wordt overbrugd en hoe vaak hij vals alarm geeft; dan weet je of hij echt werkt.',
        ],
        why: [
          'Een controle die goede producten afkeurt kost vertrouwen, en wie vertrouwen verliest zoekt een omweg. Het venster instellen betekent afwegen tussen gemiste defecten en valse alarmen.',
        ],
        simpler: [
          'Denk aan een scanner bij een festivalingang die piept bij riemgespen. De rij groeit, personeel en bezoekers raken geïrriteerd en de gevoeligheid moet beter worden ingesteld, zodat gespen erdoor komen en messen niet.',
        ],
        example: {
          kind: 'worked',
          text: 'Op één station draaien operators 8 schroeven in een behuizing (de buitenkast van het product), met een gewone handschroevendraaier. Ongeveer 1 op de 2.000 behuizingen gaat de deur uit met een ontbrekende schroef. De eindcontrole vangt zo’n 85% daarvan.\n\nDe klant heeft dit kwartaal drie keer geklaagd, en de kwaliteitsmanager wil een tweede controleur erbij.\n\nEen tweede controleur vangt een deel van wat de eerste mist, maar nog steeds niet alles, en kost elke dienst geld.\n\nVoorkom liever de ontbrekende schroef. Ga naar de bron: een momentgestuurde schroefmachine die de schroeven telt en moment en hoek controleert, met een interlock in de PLC, zodat de behuizing pas doorgaat als alle 8 schroeven OK zijn. Laat de schroefvolgorde op een scherm zien, zodat de operator ziet welke schroef de volgende is. Volg daarna de eerste weken het overbruggen en de valse alarmen.',
          split: 'Voorkom liever de ontbrekende schroef.',
        },
        ask: ['r3'],
      },
      ],
      said: 'Wat engineers zeggen: “Zet er geen controleur bij, interlock het. Geen acht keer OK, dan gaat hij niet door.” Interlocken betekent: de machine laat het product pas los als de check OK is.',
      recall: [
        {
          q: 'In een korte proef waarbij een derde van de producten de ring miste, haalde een controleur ze er allemaal uit. Op de lijn ontbreekt de ring ongeveer eens per maand. Een planner wil op deze controle vertrouwen. Wat antwoord je?',
          options: ['Eens: de proef laat zien dat deze controleur een ontbrekende ring kan herkennen', 'Eens: met de proef is het oog van de controleur nu getraind op deze soort fout', 'Oneens: bij een fout die zo weinig voorkomt, zakt de aandacht veel verder weg', 'Oneens: na zo’n proef gaat de controleur waarschijnlijk ook goede producten afkeuren'],
          answer: 'Oneens: bij een fout die zo weinig voorkomt, zakt de aandacht veel verder weg',
          why: 'Een proef vol fouten houdt de controleur scherp. Op de lijn komt de fout bijna niet voor, zakt de aandacht weg en glippen er meer langs.',
        },
        {
          q: 'Een fabriek wil minder fouten bij het monteren. Sommige hulpmiddelen zien een fout pas als hij gemaakt is. Welk hulpmiddel zorgt dat de fout niet eens gemaakt kan worden?',
          options: [
            'Een mal die het onderdeel alleen in de goede stand accepteert',
            'Een camera die producten zonder etiket afkeurt',
            'Een controleur aan het eind van de lijn',
            'Een schroefmachine die alarm geeft bij een te laag aanhaalmoment',
          ],
          answer: 'Een mal die het onderdeel alleen in de goede stand accepteert',
          why: 'In de mal past het onderdeel maar op één manier, dus verkeerd om lukt gewoon niet. Een camera, een alarm of een controleur merkt de fout pas als hij er al is. Dan moet je het product nog afkeuren of herstellen.',
        },
        {
          q: 'Een sensor ziet dat een onderdeel verkeerd ligt. Wat is er nodig om de fout ook echt te voorkomen?',
          options: [
            'Een hard alarm naast de pers',
            'Een rood lampje op het machinepaneel',
            'Een duurdere sensor met een hogere nauwkeurigheid en bereik',
            'Een regel in de besturing die de volgende stap blokkeert',
          ],
          answer: 'Een regel in de besturing die de volgende stap blokkeert',
          why: 'Als de volgende stap niet geblokkeerd wordt, kun je het signaal negeren. Zo’n blokkeerregel heet een interlock.',
        },
        {
          q: 'Een camera op een lijn moet foute producten tegenhouden, maar keurt ook veel goede producten af. Wat doen de operators na een tijdje meestal?',
          options: ['Ze maken de producten met meer zorg', 'Ze zoeken een manier om de camera te omzeilen', 'Ze laten de lijn sneller lopen', 'Ze controleren de producten zelf nog een keer'],
          answer: 'Ze zoeken een manier om de camera te omzeilen',
          why: 'Elke valse afkeur kost hun tijd en levert niets op, dus ze geloven de camera niet meer. Ze zetten hem uit of leggen een afgekeurd product er gewoon weer op. Dan glipt ook een echt fout product erdoor. Stel de camera dus eerst goed af.',
        },
        {
          hint: 'Denk aan je eigen lichaam: je ogen zien iets, maar wat laat je hand stoppen? Zoek dezelfde verdeling in het station.',
          q: 'In een montagestation zitten sensoren die kijken of de onderdelen goed liggen. Wat doen ze met wat ze zien?',
          options: ['Ze stoppen de machine zelf zonder besturing', 'Ze sturen een signaal naar de PLC, die beslist', 'Ze bewaren de gegevens tot het eind van de dienst', 'Ze passen de schroefvolgorde op het scherm aan'],
          answer: 'Ze sturen een signaal naar de PLC, die beslist',
          why: 'Een sensor levert alleen een signaal; de PLC beslist wat ermee gebeurt, bijvoorbeeld de volgende stap blokkeren.',
        },
      ],
      practice: [
        {
          q: 'Op een montagestation moet een onderdeel goed liggen voordat de pers dichtgaat. Wat doet elk van deze hulpmiddelen?',
          kind: 'match',
          pairs: [
            ['Mal', 'Houder die het onderdeel op één manier laat passen'],
            ['Inductieve sensor', 'Ziet metaal zonder aan te raken'],
            ['Foto-elektrische sensor', 'Merkt wanneer een lichtstraal wordt onderbroken'],
            ['Interlock', 'PLC-regel die de volgende stap blokkeert tot de checks goed zijn'],
          ],
          why: 'Een mal voorkomt, de sensoren detecteren en de interlock zorgt dat een detectie ook echt iets afdwingt.',
        },
        {
          q: 'Een machine controleert met sensoren of elk onderdeel goed ligt. Je vermoedt dat mensen die controle omzeilen om door te kunnen werken. Waaraan zie je dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een scherm dat de schroefvolgorde laat zien', 'Een sensorhouder die van het product af is gebogen', 'Tape over een sensor', 'Een sleutelschakelaar die op ‘bypass’ (overbruggen) staat', 'Een net schoongemaakte sensor'],
          answers: ['Een sensorhouder die van het product af is gebogen', 'Tape over een sensor', 'Een sleutelschakelaar die op ‘bypass’ (overbruggen) staat'],
          why: 'Met tape of een weggebogen houder ziet de sensor het onderdeel niet meer echt, en met een bypass-sleutel schakel je de controle uit. Vraag dan eerst waarom: vaak keurt de controle goede producten af.',
        },
      ],
      situation: {
        scene: 'Je bent bij een elektronica-assembleur. Een camera controleert op één station of een connector (stekker) erop zit. Het team zegt dat het werkt, maar er blijven klachten komen over ontbrekende connectoren. Op het paneel zie je een sleutelschakelaar met “overbruggen”, die de check uitzet.',
        ask: 'Wat vraag je?',
        model: 'Hoe vaak wordt die overbrugging gebruikt, en wie beslist dat? Als de camera goede producten afkeurt, gaan mensen overbruggen, en dan gaan producten ongecontroleerd door. Kunnen we de valse afkeur zien en een log van het overbruggen? En als overbruggen soms echt nodig is: laat het alleen via een teamleider gaan en markeer die producten voor een extra controle.',
        rubric: [
          'Vraagt naar het gebruik van de overbrugging en de valse afkeur',
          'Legt het verband tussen vals alarm en mensen die de check omzeilen',
          'Stelt voor de overbrugging te beheersen en de producten uit die periode te traceren',
        ],
      },
      sayIt: 'Leg een kwaliteitsmanager in 60 seconden uit waarom een sensor met interlock beter is dan een extra controleur.',
      terms: [
        {
          term: 'Mal',
          def: 'Een houder die het onderdeel op zijn plek zet en vastklemt, zodat het er maar op één manier in kan. Een gietmal is iets anders: de vorm waarin je vloeibaar materiaal giet.',
        },
        {
          term: 'Inductieve sensor',
          def: 'Een sensor die metaal op een paar millimeter ziet zonder het aan te raken.',
        },
        {
          term: 'Foto-elektrische sensor',
          def: 'Een sensor die een lichtstraal uitzendt en schakelt als iets die straal onderbreekt of terugkaatst.',
        },
        {
          term: 'PLC',
          def: 'Programmable logic controller: de kleine industriële computer die de volgorde van een machine aanstuurt.',
        },
        {
          term: 'Interlock',
          def: 'Een blokkade die de volgende stap tegenhoudt tot alles in orde is: een regel in de PLC, of een schakelaar op een hekdeur die de gevaarlijke beweging stopt als de deur opengaat.',
        },
        {
          term: 'Valse afkeur',
          def: 'Een goed product dat door een check wordt afgekeurd.',
        },
      ],
    },
    {
      id: 'eng.lines.sensors',
      gist: 'Kies een sensor naar wat een goed en fout product fysiek onderscheidt, en valideer hem met referentiedelen voor elke faalwijze, ook het grensgeval.',
      figure: 'eng.lines.pokayoke',
      title: 'Sensoren kiezen en valideren voor foutvrij maken',
      pre: [
        {
          q: 'Een sensor moet controleren of er een kunststof dop op een glazen fles zit. Welke sensor is de verkeerde keuze?',
          options: ['Een camera die naar de dop kijkt', 'Een foto-elektrische sensor die de achtergrond negeert', 'Een inductieve sensor', 'Een capacitieve sensor'],
          answer: 'Een inductieve sensor',
          why: 'Een inductieve sensor ziet alleen metaal, dus hij is blind voor een kunststof dop en een glazen fles.',
        },
      ],
      parts: [
        {
        id: 'start',
        title: 'Begin bij het defect',
        teach: [
          'Begin bij het defect, niet bij de catalogus: wat is er fysiek anders aan een goed en een fout product? Metaal wel of niet, kunststof wel of niet, een hoogte, een kleur, een kracht.\n\nEen inductieve sensor ziet alleen metaal, binnen een paar millimeter; zijn opgegeven bereik geldt voor staal en is duidelijk korter bij aluminium, messing of koper. Een capacitieve sensor ziet ook kunststof, hout of vloeistof, zelfs door een kunststof wand, maar reageert ook op vocht en vuil.',
        ],
        why: [
          'Wat een sensor kan zien volgt uit de natuurkunde: inductief leest metaal, capacitief leest elk materiaal dat het elektrische veld verandert. Het fysieke verschil tussen goed en fout kiest dus het type.',
        ],
        simpler: [
          'Denk aan een metaaldetector op het strand. Die piept bij een munt of een ring, maar plastic speelgoed in het zand blijft stil, hoe dichtbij je ook komt. Wat je zoekt moet iets veranderen waar de detector gevoelig voor is.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'light',
        title: 'Licht en camera’s',
        teach: [
          'Een foto-elektrische sensor werkt met licht. Een eenwegsysteem (through-beam), zender en ontvanger tegenover elkaar, is meestal het betrouwbaarst. Een reflectietaster (diffuse sensor) ziet licht dat het product zelf terugkaatst; met achtergrondonderdrukking negeert hij alles voorbij een ingestelde afstand, zodat een glimmende beugel achter de clip hem niet voor de gek houdt.\n\nEen camera checkt aanwezigheid, positie, kleur en codes in één beeld, maar vraagt stabiel licht en een product op een vaste plek. De verlichting bepaalt meer dan de camera.',
        ],
        why: [
          'Een lichtstraal tussen zender en ontvanger is moeilijk te misleiden, want het signaal is een zuivere aan-uit. Teruggekaatst licht en beelden hangen af van oppervlak, achtergrond en belichting, dus die vragen meer zorg.',
        ],
        simpler: [
          'Denk aan een tuinlamp met een bewegingssensor. Die reageert op alles wat warm is en beweegt, dus een kat en een inbreker lijken op elkaar, tenzij de sensor zorgvuldig is gericht en ingesteld. Sensoren die reflecties lezen vragen dezelfde zorg.',
        ],
        pictures: [
          {
            id: 'eng.lines.sensors.table',
            alt: 'Welke sensor wat ziet: inductief alleen metaal, capacitief ook kunststof, foto-elektrisch licht, camera meerdere kenmerken.',
          },
        ],
        ask: ['r4'],
      },
        {
        id: 'force',
        title: 'Kracht- en momentcurves',
        teach: [
          'Bij persen en schroeven registreert kracht-wegbewaking de kracht over de slag en vergelijkt de curve met vensters die zijn ingesteld op goede producten. Een ontbrekend lager, een verkeerd onderdeel of een gescheurd huis geven elk een andere curve. Schroeven gebruikt aanhaalmoment en hoek op dezelfde manier.\n\nDe pers en de schroefmachine beoordelen dan de verbinding zelf, niet alleen of er een onderdeel zit.',
        ],
        why: [
          'De curve over de slag bevat meer dan aanwezigheid: ze laat zien hoe de verbinding is ontstaan. Een andere fout verandert de vorm, dus de bewaking beoordeelt de verbinding zelf.',
        ],
        simpler: [
          'Denk aan het kloppen op een watermeloen op de markt. Het geluid vertelt iets over de binnenkant, niet alleen dat er een meloen ligt. Een dof en een hol geluid zijn verschillende curves, net zoals verschillende fouten andere krachtcurves geven.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'validate',
        title: 'Een check valideren',
        teach: [
          'Een sensor is pas bewezen als hij gevalideerd is. Maak referentiedelen: goede, en één fout deel per faalwijze (failure mode: elke manier waarop het deel fout kan zijn), ook het grensgeval, zoals een clip die half is ingedrukt. Laat elk referentiedeel vaak langskomen, in verschillende standen en met de lijn in bedrijf, en leg vast dat elk fout deel wordt afgekeurd en elk goed deel goedgekeurd.\n\nPas dan gaat de check in het control plan, de lijst met controles per processtap.',
        ],
        why: [
          'Een sensor die op enkele producten lijkt te werken, kan toch een faalwijze missen of in een andere positie falen. Elk fout geval vaak laten draaien is de manier om de marge te kennen.',
        ],
        simpler: [
          'Denk aan het controleren van een personenweegschaal met bekende gewichten. Je vertrouwt de weegschaal niet na een vluchtige blik: je legt er licht, middelzwaar en zwaar gewicht op, en ook een gewicht vlak bij de grens. Pas dan weet je tot waar de uitslag te vertrouwen is.',
        ],
        ask: ['r3', 'c1'],
      },
        {
        id: 'proof',
        title: 'De clipcheck bewijzen',
        pictures: [
          {
            id: 'eng.lines.sensors.validate',
            alt: 'Een sensor bewijzen: referentiedelen maken, vaak laten langskomen, afkeuring vastleggen, dan het control plan in.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'Er moet een kunststof clip op een stalen beugel zitten. Het team zet een inductieve sensor op de plek van de clip. In de proef meldt hij bij elk product “aanwezig”, ook bij producten zonder clip.\n\nStap 1, waarom: de inductieve sensor ziet alleen metaal. De kunststof clip ziet hij helemaal niet; hij ziet de stalen beugel erachter, en die zit er altijd.',
          ask: 'Welke sensor kies je, en hoe bewijs je dat hij werkt?',
          reveal: 'Kies een sensor die de clip zelf ziet: een reflectietaster met achtergrondonderdrukking, ingesteld net vóór de beugel, of een camera als de clip ook onder de goede hoek moet zitten.\n\nValideer daarna met referentiedelen: 5 goede, 5 zonder clip en 5 met een half ingedrukte clip, elk een paar keer. Keur de check pas goed als alle 10 foute delen elke keer worden afgekeurd en de 5 goede doorgaan.',
        },
        ask: ['r5'],
      },
      ],
      said: 'Wat engineers zeggen: “Die sensor controleert de clip niet, hij controleert de beugel.” Een sensor die altijd OK zegt, is de gevaarlijkste soort.',
      recall: [
        {
          q: 'Een inductieve sensor met een bereik opgegeven voor staal wordt verplaatst naar een aluminium onderdeel. Wat gebeurt er met de schakelafstand?',
          options: ['De afstand wordt langer, want aluminium is lichter dan staal', 'De afstand blijft gelijk, want aluminium is ook een metaal', 'De sensor schakelt over op het zien van kunststof', 'De afstand wordt duidelijk korter dan het bereik voor staal'],
          answer: 'De afstand wordt duidelijk korter dan het bereik voor staal',
          why: 'Het opgegeven bereik geldt voor staal; bij aluminium, messing of koper is de schakelafstand duidelijk korter.',
        },
        {
          q: 'Een sensor moet door de wand van een witte kunststof fles heen voelen of er vloeistof in zit. Welke soort kan dat?',
          options: ['Een capacitieve sensor: die reageert op bijna elk materiaal', 'Een inductieve sensor: die reageert op metaal vlakbij', 'Een foto-elektrische sensor: die ziet een lichtstraal onderbroken worden', 'Een momentsensor: die voelt hoe vast een schroef zit'],
          answer: 'Een capacitieve sensor: die reageert op bijna elk materiaal',
          why: 'Water heeft veel meer invloed op zo’n sensor dan de dunne wand, dus hij merkt het verschil tussen vol en leeg. Je kent het van een telefoonscherm, dat op je vinger reageert. Je moet hem wel afstellen op de fles.',
        },
        {
          hint: 'Loop het persen na van begin tot eind. Wat ziet de sensor wel, en wat niet?',
          q: 'Een pers drukt een lager in een huis. Een sensor ziet of beide delen er liggen. Toch scheurt er soms een huis tijdens het persen, en niemand merkt het. Wat voeg je toe?',
          options: ['Een tweede sensor, voor als de eerste het lager mist', 'Een meting van de kracht die de pers onderweg nodig heeft', 'Een camera die de losse delen bekijkt voordat ze erin gaan', 'Een hogere persdruk, zodat het lager er zeker goed in komt'],
          answer: 'Een meting van de kracht die de pers onderweg nodig heeft',
          why: 'Scheurt het huis, dan heeft de pers op dat punt opeens minder kracht nodig dan normaal. Dat zie je aan de meting. Een sensor of camera vooraf ziet alleen dat de delen er liggen en heel zijn. Meer druk geeft juist meer scheuren. Deze meting heet kracht-wegbewaking.',
        },
        {
          lintOk: 'Taking the first 100 passing parts as proof is a real validation mistake: it never tests a bad part.', q: 'Een sensor moet controleren of een clip goed is ingedrukt. Voordat je erop vertrouwt, laat je steeds dezelfde voorbeelddelen langskomen. Welke delen neem je?',
          options: ['Honderd goede delen, om te zien of hij niets onterecht afkeurt', 'Goede delen en delen zonder clip, minstens tien keer', 'Goede delen, delen zonder clip en delen met een half vaste clip', 'Honderd delen zoals ze normaal van de lijn komen'],
          answer: 'Goede delen, delen zonder clip en delen met een half vaste clip',
          why: 'Een ontbrekende clip ziet bijna elke sensor. De half vaste clip is het lastige geval, en juist die laat straks los. Op de gewone lijn komt zo’n fout misschien niet langs in honderd delen. Test dus elke manier waarop het fout kan gaan, naast goede delen.',
        },
        {
          q: 'Een sensor die licht uitstraalt en de weerkaatsing opvangt moet een kunststof clip zien. Erachter zit een glimmende stalen beugel. Wat helpt om die te negeren?',
          options: ['Een helderdere lamp boven de beugel', 'Een tweede beugel achter de eerste', 'Een langere kabel tussen de sensor en de PLC in de besturingskast', 'Achtergrondonderdrukking, ingesteld net vóór de beugel'],
          answer: 'Achtergrondonderdrukking, ingesteld net vóór de beugel',
          why: 'Achtergrondonderdrukking negeert alles voorbij een ingestelde afstand, dus de beugel erachter telt niet mee.',
        },
        {
          q: 'Je test de controle op een clip met voorbeelddelen: goede, delen zonder clip en een deel met een half ingedrukte clip. Waarom dat laatste?',
          options: ['Het laat zien of de check ook het grensgeval afkeurt', 'Het maakt de test met de clip sneller', 'Een half ingedrukte clip telt gewoon als een goed deel', 'De sensor heeft een opwarmdeel nodig'],
          answer: 'Het laat zien of de check ook het grensgeval afkeurt',
          why: 'Het grensgeval is het moeilijkst te zien; alleen als dat ook wordt afgekeurd, is de check echt bewezen.',
        },
      ],
      practice: [
        {
          q: 'Een machine moet weten of onderdelen er zijn en goed vastzitten. Een engineer noemt vier manieren om dat te meten. Wat doet elke manier?',
          kind: 'match',
          pairs: [
            ['Inductieve sensor', 'Voelt metaal van heel dichtbij'],
            ['Capacitieve sensor', 'Voelt ook kunststof, hout of vloeistof'],
            ['Eenwegsysteem', 'Merkt dat iets de lichtstraal tussen twee kastjes onderbreekt'],
            ['Kracht-wegbewaking', 'Meet hoeveel kracht het indrukken op elk punt kost'],
          ],
          why: 'Kies dus op wat je wilt weten. Een metalen ring vind je inductief, een kunststof dop capacitief. Iets dat langskomt op een band onderbreekt een lichtstraal. Of een deel echt goed vastzit, zie je pas aan de kracht tijdens het indrukken.',
        },
        {
          q: 'Een sensor moet foute producten van een lijn halen. Voordat je erop vertrouwt, wil je bewijzen dat hij dat goed doet. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Maak voorbeelden: goede producten en van elke fout een fout product',
            'Laat die voorbeelden vaak langskomen terwijl de lijn draait',
            'Schrijf op of de sensor daarbij alle foute afkeurde en alle goede doorliet',
            'Neem de sensor op in het plan met vaste controles',
          ],
          why: 'Zonder voorbeelden waarvan je de uitkomst kent, weet je niet of de sensor gelijk heeft. Eén keer goed kan toeval zijn, dus je herhaalt het bij een draaiende lijn. Pas met die uitkomst op papier mag de lijn op de sensor vertrouwen.',
        },
      ],
      situation: {
        scene: 'Bij een automotive-toeleverancier noemt de engineer een nieuwe cameracheck op een connector “klaar”: hij keurde de eerste 200 productiedelen goed.',
        ask: 'Wat vraag je?',
        model: 'Hoeveel van die 200 waren fout? Als dat er geen waren, weten we alleen dat hij goede delen goedkeurt. Heb je referentiedelen getest voor elke faalwijze, ook een connector die half is ingestoken, vaak en in verschillende standen? En wat gebeurt er met het licht als ’s middags de haldeur opengaat?',
        rubric: [
          'Benoemt dat alleen goede delen een check niet bewijzen',
          'Vraagt om referentiedelen per faalwijze, ook grensgevallen',
          'Vraagt naar omstandigheden die veranderen, zoals licht',
        ],
      },
      sayIt: 'Leg een kwaliteitsengineer in 60 seconden uit hoe je een sensor kiest voor een foutvrij-check en hoe je bewijst dat hij werkt.',
      terms: [
        {
          term: 'Capacitieve sensor',
          def: 'Een sensor die bijna elk materiaal ziet, ook kunststof of vloeistof, doordat het een elektrisch veld verandert.',
        },
        {
          term: 'Achtergrondonderdrukking',
          def: 'Een instelling van een reflectietaster die alles voorbij een ingestelde afstand negeert.',
        },
        {
          term: 'Kracht-wegbewaking',
          def: 'De kracht over de slag van een pers registreren en de curve toetsen aan vensters van goede producten.',
        },
        {
          term: 'Referentiedeel',
          def: 'Een bekend goed of bekend fout deel waarmee je bewijst dat een check goed goed- en afkeurt.',
        },
      ],
    },
    {
      id: 'eng.lines.detection',
      gist: 'Escapes zijn gemaakte fouten maal het deel dat gemist wordt; een red rabbit bewijst elke dienst dat een check nog werkt.',
      figure: 'eng.lines.pokayoke',
      title: 'Foutvrij maken als strategie: PFMEA, escapes en dagelijkse checks',
      pre: [
        {
          hint: 'Ppm zegt alleen hoe vaak. Het gaat erom waar je telt: volg een fout deel en kijk waar het gevangen kan worden.',
          q: 'Een fabriek controleert al haar producten, maar er glipt soms iets doorheen. Zulke fouten heten escapes. De fabriek meldt “escapes: 5 ppm”. Wat betekent dat?',
          options: ['Van elk miljoen producten zijn er 5 fout gemaakt', 'Van elk miljoen producten zijn er 5 fout bij de klant', 'Van elk miljoen producten keurt de controle er 5 af', 'Van elk miljoen foute producten mist de controle er 5'],
          answer: 'Van elk miljoen producten zijn er 5 fout bij de klant',
          why: 'Ppm betekent parts per million: stuks per miljoen gemaakte producten. Een escape is een fout die de klant bereikt. Wat de controle afkeurt, telt dus niet mee. Hoeveel fouten de controle mist is ook nuttig om te weten, maar dan reken je per foute product, en dat zegt nog niets over wat de klant merkt.',
        },
      ],
      parts: [
        {
        id: 'pfmea',
        title: 'Waar zet je de inspanning in',
        teach: [
          'Een fabriek heeft tientallen mogelijke vergissingen en geld voor een paar poka-yokes. De PFMEA, de procesgerichte faalwijze- en effectenanalyse, bepaalt waar. Elke faalwijze, een manier waarop de stap mis kan gaan, krijgt een score van 1 tot 10 voor ernst, optreden en detectie. Sinds het AIAG-VDA-handboek van 2019 vervangt een tabel voor actieprioriteit (hoog, middel, laag) het oude product van de drie, het RPN (risk priority number).\n\nErnst gaat voor: een veiligheids- of wettelijke fout vraagt om voorkomen of automatische detectie, hoe zeldzaam ook.',
        ],
        why: [
          'Ernst beslist eerst, want een veiligheids- of wetsfout is later niet terug te betalen. Optreden en detectie laten daarna zien waar een maatregel het meeste risico wegneemt.',
        ],
        simpler: [
          'Denk aan de triage op een drukke spoedeisende hulp. De ernstigste verwondingen gaan voor, hoe de rij er ook uitziet, en pas daarna telt hoe waarschijnlijk of hoe makkelijk te zien de andere gevallen zijn. Een PFMEA sorteert vergissingen op dezelfde manier.',
        ],
        ask: ['r2'],
      },
        {
        id: 'order',
        title: 'Volgorde van voorkeur',
        teach: [
          'Detectie scoor je omgekeerd: 10 betekent dat niks het vindt; lage getallen betekenen een bewezen automatische check die het product tegenhoudt. Een visuele controle door mensen scoort hoog; een gevalideerde sensor met interlock scoort laag. Voorkomen, dat de oorzaak weghaalt, verlaagt juist de score voor optreden.\n\nDe volgorde van voorkeur: maak de vergissing onmogelijk; detecteer hem op het station en stop; detecteer hem later; pas als laatste: met het oog keuren.',
        ],
        why: [
          'Elke latere stap laat het defect verder reizen en meer kosten, terwijl het wegnemen van de oorzaak het voorgoed stopt. De volgorde loopt dus van onmogelijk, via gestopt bij het station, naar later gevonden, naar aan het eind gecontroleerd.',
        ],
        simpler: [
          'Denk aan de bescherming tegen een overstroming. De beste bescherming houdt de rivier met een hoge dijk buiten, daarna volgt een gemaal dat het water direct afvoert, en zandzakken als het water al in de straat staat zijn de zwakste verdediging.',
        ],
        pictures: [
          {
            id: 'eng.lines.detection.order',
            alt: 'De volgorde van voorkeur: onmogelijk maken, op het station detecteren en stoppen, later detecteren, met het oog keuren.',
          },
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'escapes',
        model: { id: 'eng.lines.detection.escapes', after: 0 },
        title: 'Escapes en de red rabbit',
        teach: [
          'Meet het resultaat in escapes: fouten die de klant bereiken, in ppm. Escapes = gemaakte fouten × deel dat gemist wordt. 1.000 ppm gemaakt en 99,9% gevangen geeft 1 ppm eruit; met 85% gevangen door het oog is het 150 ppm.\n\nEen check telt alleen zolang hij werkt. Een red rabbit is een bekend fout referentiedeel, vaak rood gespoten, dat aan het begin van elke dienst door de check gaat. Keurt de check hem goed, dan is de check stuk.',
        ],
        why: [
          'Escapes groeien mee met wat er gemaakt wordt én met wat een check mist, dus een automatische check wint van een controle met het oog. Een check kan ongemerkt uitvallen, dus de werking moet elke dienst opnieuw bewezen worden.',
        ],
        simpler: [
          'Denk aan een brandoefening. Niemand neemt aan dat het alarm werkt omdat het vroeger werkte, dus op vaste momenten wordt de testknop ingedrukt en luistert iemand naar de bel. Een red rabbit is die testknop voor een check.',
        ],
        ask: ['r0', 'r3', 'c1'],
      },
        {
        id: 'reaction',
        title: 'Het reactieplan',
        teach: [
          'Dan begint het reactieplan: stoppen, de check repareren en opnieuw verifiëren, en alles blokkeren (containment) wat sinds de laatste goede check is gemaakt, want niks daarvan is echt gecontroleerd. IATF 16949, de kwaliteitsnorm voor automotive, eist zo’n plan voor foutvrij-voorzieningen.\n\nVragen voor een kwaliteitsengineer: “Welke faalwijzen hebben een poka-yoke? Wanneer zijn ze voor het laatst geverifieerd, met welk resultaat? Hoe vaak worden ze overbrugd?”',
        ],
        why: [
          'Blijkt een check kapot, dan is alles sinds het laatste bewezen goede moment ongecontroleerd gemaakt. Het plan stopt dus de productie, herstelt de check, bewijst de werking opnieuw en zet af wat intussen gemaakt is.',
        ],
        simpler: [
          'Denk aan een terugroepactie in de voedselindustrie. Blijkt de oventhermometer fout, dan gaan alle partijen sinds het moment dat de thermometer nog bewezen goed was uit de schappen, ook al waren de meeste in orde. De actie is zo groot als de periode zonder bewijs.',
        ],
        pictures: [
          {
            id: 'eng.lines.detection.reaction',
            alt: 'Het reactieplan: stoppen, de check repareren en opnieuw verifiëren, alles sinds de laatste goede check blokkeren.',
          },
        ],
        ask: ['r1'],
      },
        {
        id: 'rabbit',
        title: 'Een red rabbit faalt',
        example: {
          kind: 'faded',
          text: 'Een inpersstation controleert met kracht-wegbewaking of een lager helemaal op zijn plek zit. Aan het begin van elke dienst van 8 uur gaat er een red rabbit door, een deel zonder lager. De lijn maakt 60 delen per uur.\n\nBij de check van 14:00 keurt het station de red rabbit goed. De check van 06:00 was in orde.\n\nStap 1: elk deel sinds 06:00 is verdacht: dat zijn er 480.',
          ask: 'Wat doe je met die delen, en met de check?',
          reveal: 'Zet de 480 delen in quarantaine, ook wat al in het magazijn staat of onderweg is naar de klant, en controleer ze op een andere manier, bijvoorbeeld door de inpersdiepte te meten. Repareer de bewaking, laat de red rabbit opnieuw langskomen en geef het station pas vrij als die wordt afgekeurd. Zoek daarna uit waarom hij faalde.\n\nVraag bij een veiligheidskritisch kenmerk of één keer per dienst vaak genoeg is: het interval van de check is ook de omvang van elke terugroepactie.',
        },
        ask: ['r5'],
      },
      ],
      said: 'Wat kwaliteitsengineers zeggen: “Is de red rabbit vanochtend gelopen?” Weet niemand het, dan controleert de poka-yoke misschien helemaal niks.',
      recall: [
        {
          hint: 'Neem een rond getal, zoals 100 fouten vorige maand, en reken door wat er bij de klant komt.',
          q: 'Door een versleten mal maakt een lijn deze maand twee keer zoveel foute producten als vorige maand. De controle haalt er nog steeds 90 procent uit. Wat krijgt de klant nu, vergeleken met vorige maand?',
          options: ['Evenveel foute producten, want de controle werkt nog net zo goed', 'Tien procent meer foute producten, want dat deel glipt erdoor', 'Twee keer zoveel foute producten, want hetzelfde deel glipt erdoor', 'Vier keer zoveel foute producten, want ook het gemiste deel verdubbelt'],
          answer: 'Twee keer zoveel foute producten, want hetzelfde deel glipt erdoor',
          why: 'Van elke tien fouten glipt er één door. Waren het er vorige maand 100, dan kreeg de klant er 10. Nu zijn het er 200 en krijgt hij er 20. Een controle houdt een vast deel tegen, geen vast aantal. Wil je minder fouten bij de klant, vervang dan ook de mal. Fouten die de klant bereiken heten escapes.',
        },
        {
          q: 'Een controle keurt aan het eind van de dienst een expres fout deel (red rabbit) goed. Niemand weet sinds wanneer hij faalt. De fout is nog te meten. Wat doe je met de delen sinds de laatste goede test?',
          options: ['Een steekproef meten en de rest vrijgeven als die goed is', 'De delen van het laatste uur apart zetten en opnieuw meten', 'Ze afkeuren en als schroot afvoeren, want ze zijn verdacht', 'Ze apart zetten en stuk voor stuk opnieuw laten meten'],
          answer: 'Ze apart zetten en stuk voor stuk opnieuw laten meten',
          why: 'De controle kan al sinds de vorige test stuk zijn, dus die delen zijn niet echt gecontroleerd. Alleen het laatste uur meten is genoeg als je weet wanneer hij uitviel. Een steekproef kan een zeldzame fout missen, en schroot is pas nodig als je de fout niet meer kunt vinden.',
        },
        {
          q: 'In een PFMEA schat een team per mogelijke fout hoe ernstig hij is, hoe vaak hij voorkomt en hoe goed je hem vindt. Vroeger werden die drie cijfers vermenigvuldigd. Hoe bepaalt het team sinds het handboek van 2019 wat het eerst aanpakt?',
          options: ['Met een tabel die hoog, middel of laag aangeeft (actieprioriteit)', 'Met een getal voor de ruimte tot een fout product (Cpk)', 'Met het deel van de ideale output dat de lijn haalt (OEE)', 'Met de tijd per product die de klant vraagt (takt)'],
          answer: 'Met een tabel die hoog, middel of laag aangeeft (actieprioriteit)',
          why: 'Bij vermenigvuldigen kon een levensgevaarlijke maar zeldzame fout hetzelfde getal krijgen als een onschuldige die vaak voorkomt. In de tabel van AIAG-VDA weegt de ernst het zwaarst, dus zo’n gevaarlijke fout verdwijnt niet onderaan de lijst.',
        },
        {
          q: 'Een camera haalt foute producten van de lijn. Aan het begin van elke dienst wil je weten of hij dat nog doet. Wat laat je erlangs gaan?',
          options: ['Een product waarvan je weet dat het goed is', 'Een product waarvan je weet dat het fout is', 'Het eerste product dat die dag van de lijn komt', 'Een product dat de klant ooit heeft goedgekeurd'],
          answer: 'Een product waarvan je weet dat het fout is',
          why: 'Haalt de camera het foute product eruit, dan werkt hij. Gaat het erdoor, dan zijn de producten sinds de vorige test ook niet goed bekeken. Zo’n expres fout deel heet een red rabbit. Een goed deel bewijst alleen dat goede delen doorgaan.',
        },
        {
          q: 'In een PFMEA (risicoanalyse van een proces) krijgt een mogelijke fout voor detectie de score 10. Wat zegt die score?',
          options: ['Een gevalideerde sensor met interlock stopt het product op tijd', 'De fout komt heel zelden voor', 'Niets in het proces vindt de fout voordat de klant hem ziet', 'De fout krijgt de laagste prioriteit in de tabel'],
          answer: 'Niets in het proces vindt de fout voordat de klant hem ziet',
          why: 'Detectie is achterstevoren geschaald: 10 betekent dat niets de fout vindt, 1 een bewezen automatische check.',
        },
        {
          lintOk: 'Delivery time is a real business priority, the near miss against "severity comes first".', q: 'Een team heeft geld voor één automatische controle. Van vier mogelijke fouten is geschat hoe vaak ze voorkomen en wat het gevolg is. Welke fout krijgt de controle?',
          options: ['Kras op de kap: komt dagelijks voor en geeft veel herstelwerk', 'Verkeerd label: komt wekelijks voor en vertraagt de levering', 'Stroeve deksel: komt maandelijks voor en levert klachten op', 'Losse rembout: komt zelden voor en kan tot letsel leiden'],
          answer: 'Losse rembout: komt zelden voor en kan tot letsel leiden',
          why: 'Een kras of een late levering kun je achteraf goedmaken, letsel niet. Daarom beslist hier eerst hoe erg het gevolg is, ook al komt de fout zelden voor. De kras kost misschien het meeste geld en gaat voor zodra er geen fout met gevaar voor mensen bij zit.',
        },
      ],
      practice: [
        {
          q: 'Een operator kan een onderdeel verkeerd plaatsen. Je kunt dat op vier manieren aanpakken. Zet ze van sterk naar zwak.',
          kind: 'order',
          items: ['Maak de vergissing onmogelijk', 'Merk de fout bij het station op en stop', 'Merk de fout pas bij een later station op', 'Controleer de producten aan het eind'],
          why: 'Kan de vergissing niet, dan is er ook geen fout product. Stop je meteen, dan is het er één. Merk je het pas verderop, dan is er al meer werk in gestoken en zijn er meer gemaakt. Aan het eind glipt er ook nog een deel door de controle.',
        },
        {
          q: 'Een kwaliteitsengineer vertelt hoe goed zijn lijn fouten tegenhoudt. Wat bedoelt hij met elke term?',
          kind: 'match',
          pairs: [
            ['Detectiescore 10', 'Geen enkele controle in de fabriek zou deze fout vinden'],
            ['Voorkomen', 'Zorgen dat een fout minder vaak of niet gemaakt wordt'],
            ['Red rabbit', 'Een expres fout deel waarmee je de controle zelf test'],
            ['Escapes', 'Foute producten die geen controle vindt en de klant krijgt'],
          ],
          why: 'Bij detectie is 10 het slechtste cijfer, niet het beste. Voorkomen pakt het maken van de fout aan, een controle vangt hem pas daarna. De red rabbit laat zien of die controle nog werkt. Wat er toch doorheen glipt, zijn de escapes.',
        },
      ],
      situation: {
        scene: 'Bij een automotive-toeleverancier zit je in het wekelijkse kwaliteitsoverleg. Een klant vond een deel zonder clip, terwijl het station een cameracheck heeft. Niemand weet wanneer de check voor het laatst is geverifieerd.',
        ask: 'Wat vraag je?',
        model: 'Is er een red rabbit voor deze check, en gaat die elke dienst langs en wordt dat vastgelegd? Als de check stuk was, welke delen sinds de laatste goede verificatie lopen risico, en zijn die geblokkeerd? En wat zegt de PFMEA over deze faalwijze: is detectie gescoord alsof de check altijd werkt?',
        rubric: [
          'Vraagt of en hoe vaak de check met een bekend fout deel wordt geverifieerd',
          'Vraagt om blokkeren terug tot de laatste goede verificatie',
          'Koppelt de detectiescore in de PFMEA aan of de check geverifieerd wordt',
        ],
      },
      sayIt: 'Leg een fabrieksmanager in 60 seconden uit waarom een poka-yoke elke dienst geverifieerd moet worden, en wat er gebeurt als hij faalt.',
      terms: [
        {
          term: 'PFMEA',
          def: 'Procesgerichte faalwijze- en effectenanalyse: per processtap scoren wat er mis kan gaan, om te bepalen waar je ingrijpt.',
        },
        {
          term: 'Actieprioriteit',
          def: 'De AIAG-VDA-tabel die ernst, optreden en detectie omzet in een hoge, middelste of lage prioriteit.',
        },
        {
          term: 'Escape',
          def: 'Een fout die langs elke check glipt en bij de klant terechtkomt.',
        },
        {
          term: 'Red rabbit',
          def: 'Een bekend fout deel, vaak rood gespoten, dat elke dienst door een check gaat om te bewijzen dat die nog afkeurt.',
        },
        {
          term: 'Reactieplan',
          def: 'Wat je doet als een check faalt: stoppen, repareren, verifiëren en alles blokkeren sinds de laatste goede check.',
        },
      ],
    },
    {
      id: 'eng.lines.variants',
      gist: 'Omstellen loopt van het laatste goede product tot het eerste goede product op volle snelheid; grotere series kosten minder omsteltijd maar meer voorraad.',
      figure: 'eng.lines.mixed',
      title: 'Meerdere producten op één lijn: varianten en wat ze kosten',
      pre: [
        {
          q: 'Een lijn bouwt twee versies van dezelfde pomp: één met een druksensor, één zonder. Hoe noemen engineers die versies?',
          options: ['Varianten', 'Batches', 'Stations van de lijn', 'Buffers'],
          answer: 'Varianten',
          why: 'De twee pompen zijn hetzelfde product en verschillen in één onderdeel: de druksensor. Dat noem je varianten. Een batch is iets anders: een aantal producten dat je achter elkaar maakt.',
        },
      ],
      parts: [
        {
        id: 'what',
        title: 'Wat een variant is',
        teach: [
          'Een variant is een versie van hetzelfde product die in een paar onderdelen of stappen verschilt: een andere kleur, een grotere motor, een andere stekker voor Engeland. Klanten willen die keuze.\n\nAlle varianten op één lijn bouwen scheelt vloerruimte en investering tegenover een lijn per variant. Een mixed-model lijn gaat een stap verder: die bouwt de varianten in een gemengde volgorde, product voor product.',
        ],
        why: [
          'Varianten delen de meeste onderdelen en stappen, dus op één lijn passen ze allemaal en bespaar je vloeroppervlak en investering. De prijs is dat elk verschil ergens op de lijn afgehandeld moet worden.',
        ],
        simpler: [
          'Denk aan een ijskraam met veel smaken. Alle smaken gebruiken dezelfde hoorntjes, scheppen en vriezers, dus niemand bouwt een aparte kraam per smaak. Alleen de bak waaruit wordt geschept verschilt.',
        ],
        ask: ['r4'],
      },
        {
        id: 'ways',
        title: 'Series, gemengd en omstellen',
        teach: [
          'Er zijn twee manieren om varianten te draaien. In series (batches): een tijd lang één variant, dan omschakelen naar de volgende. Of gemengd, zonder omschakelen, en dat kan alleen als de stations per variant geen andere onderdelen of instellingen nodig hebben.\n\nOmstellen is het wisselen tussen twee varianten: van het laatste goede product van de ene tot het eerste goede product van de volgende op volle snelheid. Onderdelen, gereedschap en instellingen wisselen valt er allemaal onder, en ondertussen maakt de lijn niks.',
        ],
        why: [
          'Series beperken het wisselen maar laten producten wachten; mengen voorkomt wisselen maar vraagt stations die zich vanzelf aanpassen. Omstellen telt tot producten op volle snelheid goed draaien, niet tot de machine opnieuw start.',
        ],
        simpler: [
          'Denk aan wasdag. Je kunt de witte was in een partij wassen en daarna de bonte, met een korte wissel tussen de wasbeurten, of alles door elkaar doen als er geen kleur uitloopt. Wisselen kost tijd, mengen kost risico.',
        ],
        pictures: [
          {
            id: 'eng.lines.variants.ways',
            alt: 'In series of gemengd: een tijd lang één variant en dan omschakelen, of zonder omschakelen als de stations het toelaten.',
          },
        ],
        ask: ['r1', 'r0', 'c0'],
      },
        {
        id: 'batch',
        title: 'Seriegrootte',
        teach: [
          'De seriegrootte is het aantal producten van één variant tussen twee keer omstellen. Grote series kosten minder omsteltijd, maar ze bouwen voorraad op, en een klant die een andere variant wil, wacht langer.\n\nDie afweging staat centraal bij het plannen van een lijn: elke omstelling kost output en elke extra voorraad kost geld.',
        ],
        why: [
          'Elke omstelling verspilt evenveel tijd, wat de serie ook is, dus grotere series spreiden die over meer producten. Grotere series leggen ook geld vast in voorraad en laten klanten van andere varianten wachten.',
        ],
        simpler: [
          'Denk aan boodschappen doen bij een groothandel. Minder ritten betekent minder tijd kwijt aan rijden en wachten, maar de kasten raken vol met een jaarvoorraad en je geld ligt op de plank. Grote series ruilen tijd voor voorraad op dezelfde manier.',
        ],
        ask: ['r2', 'c1'],
      },
        {
        id: 'cost',
        title: 'Wat varianten kosten',
        teach: [
          'Varianten kosten meer dan omsteltijd. Meer verschillende onderdelen aan de lijn, meer kans dat er een verkeerde in gaat, meer werkinstructies, en stations met per variant ander werk, die je daardoor lastiger balanceert.\n\nVraag op een gemba walk drie dingen: hoeveel varianten lopen hier, hoe vaak stellen jullie om, en wat verandert er bij omstellen? Schermen met de volgende variant en bakken met kleurcodes vertellen je dat de lijn met veel varianten leeft.',
        ],
        why: [
          'Elke extra variant voegt onderdeelnummers, instructies en stations met ander werk toe. Elk daarvan geeft extra kans op fouten en maakt balanceren lastiger, ook als omstellen goedkoop is.',
        ],
        simpler: [
          'Denk aan een restaurantmenu met veel gerechten. Meer gerechten betekent meer ingrediënten in voorraad, meer recepten om te onthouden en meer bestellingen die door elkaar raken. De extra keuze bevalt gasten, maar maakt het werk zwaarder.',
        ],
        ask: ['r3'],
      },
        {
        id: 'coffee',
        title: 'De kleurwissels',
        pictures: [
          {
            id: 'eng.lines.variants.batches',
            alt: 'Vier keer omstellen per dienst kost 80 minuten en laat 340 machines over, twee keer kost 40 minuten en laat 380 over.',
          },
        ],
        example: {
          kind: 'worked',
          text: 'Een lijn monteert koffiemachines in vier kleuren. Ga uit van een dienst met 7 uur werktijd (420 minuten) en een cyclustijd van 60 seconden op de bottleneck, dus de lijn maakt één machine per minuut als hij draait.\n\nNu wisselt hij 4 keer per dienst van kleur, en elke keer omstellen duurt 20 minuten, dus 80 minuten zonder output. De lijn maakt 340 machines in plaats van 420, bijna een vijfde minder.\n\nMet 2 keer omstellen per dienst (grotere series) is het verlies 40 minuten en de output 380. De prijs: elke kleur wacht langer, dus er staat meer voorraad klaar.',
        },
        ask: ['r5'],
      },
      ],
      said: 'Wat operators zeggen: “Zes keer omgebouwd vandaag, daar gaat onze output.” Ombouwen is vloertaal voor omstellen naar een andere variant.',
      recall: [
        {
          lintOk: 'Expecting buffers to absorb changeover minutes is the real misconception: buffers cover short stops at one station.', q: 'Een lijn staat een deel van de dienst stil voor omstellen. Wat betekent dat voor de output van de dienst?',
          options: ['Die blijft gelijk, want de buffers vangen de omstelminuten op', 'Die daalt, want in die tijd maakt de lijn niets', 'Die stijgt, want de stations rusten uit', 'Die daalt pas als er meer dan één keer per dienst wordt omgesteld'],
          answer: 'Die daalt, want in die tijd maakt de lijn niets',
          why: 'Staat de lijn 30 minuten stil, dan mis je alle producten van die 30 minuten. Dat geldt ook bij één keer omstellen. Een buffer helpt hoogstens een paar minuten, want die raakt leeg.',
        },
        {
          hint: 'Kijk vanaf de kant van de productie, niet vanaf de kant van de monteur. Welke momenten tellen daar?',
          q: 'Een lijn gaat over op een andere productversie, en jij meet hoe lang dat omstellen duurt. Van wanneer tot wanneer loopt je stopwatch?',
          options: ['Van de lijn stilzetten tot weer op start drukken op het paneel', 'Van het losmaken van het oude gereedschap tot het nieuwe vastzit en is nagekeken', 'Van het laatste goede product van de ene variant tot het eerste goede van de volgende', 'Van het vrijgeven van de order tot de verzending van het product'],
          answer: 'Van het laatste goede product van de ene variant tot het eerste goede van de volgende',
          why: 'Na het wisselen maakt de lijn vaak eerst een paar proefproducten en wordt er bijgesteld. Al die tijd komt er geen goed product af, dus die tijd telt mee. Stop je de klok bij de startknop, dan lijkt het omstellen korter dan het is.',
        },
        {
          q: 'Een lijn bouwt om de beurt verschillende productversies. Vanaf nu maakt hij van elke versie meer stuks achter elkaar. Wat gebeurt er?',
          options: ['De lijn moet vaker per week omstellen', 'Er ligt minder voorraad, want er wordt minder vaak omgesteld', 'De klant krijgt de verschillende versies sneller', 'Er gaat minder tijd naar omstellen, maar er ligt meer voorraad'],
          answer: 'Er gaat minder tijd naar omstellen, maar er ligt meer voorraad',
          why: 'Je wisselt minder vaak, dus dat scheelt tijd. Maar van elke versie maak je nu genoeg tot de volgende beurt, en dat ligt zolang te wachten. Een klant die net een andere versie wil, wacht langer. Net als met een grote pan soep: je kookt minder vaak, maar donderdag wil iemand pasta.',
        },
        {
          q: 'Een lijn maakt vier versies van een product en stelt per dienst vier keer om, telkens een kwartier. Dat kost samen een uur. Welk plan maakt dat verlies kleiner?',
          options: ['Orders van dezelfde versie na elkaar maken', 'De lijn tussen het omstellen door sneller laten lopen', 'Een extra operator zetten op het langzaamste station', 'Grotere buffers maken tussen de stations'],
          answer: 'Orders van dezelfde versie na elkaar maken',
          why: 'Het verlies is hoe vaak je omstelt, keer hoelang het duurt. Zet je dezelfde versies na elkaar, dan stel je minder vaak om. Het omstellen zelf korter maken kan ook. Sneller draaien haalt misschien output in, maar het omstellen kost nog steeds een uur.',
        },
        {
          q: 'Een fabriek maakt een pomp in vier uitvoeringen. Ze kan vier lijnen neerzetten, of één lijn waar de uitvoeringen om de beurt overheen gaan. Wat is het grootste voordeel van één lijn?',
          options: ['Omstellen tussen de varianten is niet meer nodig', 'Er zijn minder ruimte en minder machines nodig', 'Er liggen minder soorten onderdelen langs de lijn', 'De lijn mag langer over een pomp doen'],
          answer: 'Er zijn minder ruimte en minder machines nodig',
          why: 'Vier lijnen vragen vier keer vloer en vier keer machines, en ze staan vaak stil. Eén lijn deelt dat. Daar staat iets tegenover: je moet omstellen, er liggen juist meer soorten onderdelen langs de lijn, en de kans dat iemand de verkeerde pakt wordt groter.',
        },
        {
          q: 'Je loopt langs een lijn. Bij elk station staat op een scherm welke versie er zo aankomt, en de bakken met onderdelen hebben elk een eigen kleur. Wat zegt dat over de lijn?',
          options: ['Er komt een vast product langs, zonder verschillen', 'Er wordt een lange serie van één versie gemaakt', 'Er komen allerlei versies door elkaar langs', 'Er werken op deze lijn geen mensen meer'],
          answer: 'Er komen allerlei versies door elkaar langs',
          why: 'Bij één vast product hoeft niemand te weten wat er hierna komt. Wisselt de versie per product, dan pakt een operator snel het verkeerde onderdeel. Het scherm en de kleuren helpen hem het goede te kiezen.',
        },
      ],
      practice: [
        {
          q: 'Een lijn bouwt meerdere versies van hetzelfde product. Wat betekent elke term daarbij?',
          kind: 'match',
          pairs: [
            ['Variant', 'Een versie van hetzelfde product die in een paar onderdelen of stappen verschilt'],
            ['Mixed-model lijn', 'Bouwt varianten in gemengde volgorde, product voor product'],
            ['Omstellen', 'Van het laatste goede product van de ene variant tot het eerste goede van de volgende'],
            ['Seriegrootte', 'Aantal producten van één variant tussen twee keer omstellen'],
          ],
          why: 'Hoe meer producten van één variant je achter elkaar maakt, hoe minder vaak je omstelt, maar hoe meer er op voorraad ligt. Op een mixed-model lijn is de serie soms maar één stuk. Dat kan alleen als omstellen bijna geen tijd kost.',
        },
        {
          q: 'Een lijn gaat van blauwe naar rode flesjes. Het laatste goede blauwe flesje is klaar en het omstellen begint. Wat hoort daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Proefflesjes draaien tot het eerste goede rode flesje', 'De planning maken voor volgende week', 'De blauwe flesjes naar de klant sturen', 'Gereedschap en onderdelen wisselen', 'Instellingen bijstellen na de wissel'],
          answers: ['Gereedschap en onderdelen wisselen', 'Instellingen bijstellen na de wissel', 'Proefflesjes draaien tot het eerste goede rode flesje'],
          why: 'Omstellen loopt van het laatste goede product van de ene soort tot het eerste goede van de volgende. Ook het proberen en bijstellen telt dus mee, want in die tijd maak je niets wat je kunt verkopen. Plannen en verzenden kan gewoon terwijl de lijn draait.',
        },
      ],
      situation: {
        scene: 'Je eerste gemba walk bij een maker van espressomachines. De productiemanager zucht: “Sales verzint steeds nieuwe kleuren en uitvoeringen, en de lijn haalt nooit zijn aantallen.”',
        ask: 'Wat vraag je?',
        model: 'Hoeveel varianten lopen er nu op deze lijn, en hoe vaak stellen jullie per dienst om? Wat verandert er bij omstellen, en hoe lang duurt het, van de laatste goede machine tot de eerste goede? Dan weten we wat de varianten echt aan output kosten, en of grotere series of korter omstellen het meest helpt.',
        rubric: [
          'Vraagt hoeveel varianten er zijn en hoe vaak de lijn omstelt',
          'Vraagt wat er verandert en hoe lang omstellen duurt',
          'Koppelt de varianten aan verloren output in plaats van sales de schuld te geven',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit wat varianten een assemblagelijn kosten.',
      terms: [
        {
          term: 'Variant',
          def: 'Een versie van hetzelfde product die in een paar onderdelen of stappen verschilt.',
        },
        {
          term: 'Mixed-model lijn',
          def: 'Een lijn die meerdere varianten van een product in een gemengde volgorde bouwt.',
        },
        {
          term: 'Omstellen',
          def: 'Wisselen naar een andere variant, van het laatste goede product van de ene tot het eerste goede van de volgende.',
        },
        {
          term: 'Seriegrootte',
          def: 'Het aantal producten van één variant tussen twee keer omstellen.',
        },
      ],
    },
    {
      id: 'eng.lines.linechange',
      gist: 'Omstellen op een geautomatiseerde lijn heeft een softwarehelft, het recept, en een hardwarehelft, de formaatdelen; SMED haalt extern werk uit de stilstand.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.linechange',
      title: 'Omstellen op een geautomatiseerde lijn: recepten, formaatdelen en SMED',
      pre: [
        {
          hint: 'Volg de stilstand van het laatste goede oude product tot het eerste goede nieuwe. Welk deel laat zich vooraf het slechtst plannen?',
          q: 'Een automatische inpaklijn gaat over van kleine naar grote dozen en staat daarvoor drie kwartier stil. Jij wilt weten waar de meeste tijd in zit. Welk deel duurt vaak het langst?',
          options: ['De nieuwe variant kiezen op het scherm en de order bevestigen', 'De formaatdelen losschroeven en wisselen', 'De lijn leegdraaien van de oude variant', 'Bijstellen en proefproducten maken tot een goed product'],
          answer: 'Bijstellen en proefproducten maken tot een goed product',
          why: 'Proberen en bijstellen kost vaak een groot deel van het omstellen, omdat de instellingen niet in één keer goed zijn.',
        },
      ],
      parts: [
        {
        id: 'recipe',
        title: 'Het recept',
        teach: [
          'Omstellen op een geautomatiseerde lijn heeft een softwarehelft en een hardwarehelft. De softwarehelft is het recept: een opgeslagen set instellingen per variant in de PLC, de besturingscomputer van de machine. Snelheden, posities, robotprogramma’s en camerachecks zitten er allemaal in.\n\nDe operator kiest de variant en de machine laadt het recept. Een verkeerd recept is een klassieke fout, dus goede lijnen koppelen het recept aan de order, bijvoorbeeld door de barcode van de order te scannen.',
        ],
        why: [
          'Een recept slaat alle instellingen per variant op, dus wisselen is een set laden in plaats van alles met de hand bijstellen. Het risico is het verkeerde recept laden, dus koppel het aan de order.',
        ],
        simpler: [
          'Denk aan een thermostaat met opgeslagen programma’s voor werkdagen en weekenden. Met een programma zet je alle temperaturen tegelijk, maar het verkeerde dagprogramma verwarmt lege kamers. Het programma koppelen aan de agenda voorkomt dat.',
        ],
        film: true,
        ask: ['r1', 'r4'],
      },
        {
        id: 'parts',
        title: 'Formaatdelen',
        teach: [
          'De hardwarehelft zijn de formaatdelen. Een formaatdeel is een onderdeel dat per variant verschilt, zoals grijpervingers, geleiders, nesten in een mal of de sterwielen (star wheels) van een bottellijn. Elk deel wordt losgeschroefd, gewisseld en bijgesteld.\n\nGoede formaatdelen zijn per variant genummerd of met een kleur gemerkt, zitten op vaste paspennen (locating pins) zodat ze zonder bijstellen goed zitten, gebruiken snelspanners in plaats van bouten, en staan klaar op een kar naast de lijn.',
        ],
        why: [
          'Onderdelen die per variant verschillen moeten gewisseld worden, en elke wissel geeft kans op fouten en bijstellen. Markering, vaste pennen en snelspanners maken de wissel snel en de positie meteen goed.',
        ],
        simpler: [
          'Denk aan een elektrische tandenborstel met losse opzetborstels. Elke borstel klikt op de juiste plek, heeft een kleur per gebruiker en hoeft niet te worden bijgesteld. Formaatdelen op een lijn horen zo te werken.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'smed',
        title: 'SMED',
        teach: [
          'SMED, single-minute exchange of die, is de methode om omstellen onder de 10 minuten te krijgen (Shingo). Splits eerst intern werk, dat alleen kan als de lijn stilstaat, van extern werk, dat kan terwijl hij nog draait: de kar met formaatdelen halen, gereedschap klaarleggen, het materiaal voor de volgende order checken.\n\nHaal het externe werk uit de stilstand, maak intern werk waar het kan extern, en stroomlijn de rest. De module eng.flow leert de methode zelf.',
        ],
        why: [
          'Werk dat gedaan wordt terwijl de lijn draait kost geen output, dus elke minuut die uit de stop naar buiten gaat is gewonnen. Dat doen vóór het stroomlijnen levert de grootste winst voor het minste geld.',
        ],
        simpler: [
          'Denk aan een decorwissel tussen de bedrijven van een toneelstuk. Het nieuwe decor wordt achter de coulissen gebouwd en de rekwisieten liggen klaar terwijl de acteurs nog spelen, dus het doek blijft alleen dicht voor de uiteindelijke wissel. SMED doet hetzelfde voor een lijn.',
        ],
        ask: ['r0', 'r2', 'c1'],
      },
        {
        id: 'servo',
        title: 'Servo-assen',
        teach: [
          'Automatisering kan formaatdelen helemaal overbodig maken. Een servo-as (servo axis), een as met een motor die naar een positie uit het recept rijdt, zet zelf een geleiderbreedte of een grijperslag.\n\nDat kost vooraf meer en loont als er vaak omgesteld wordt. Omstellen is dan een recept laden plus een check op het eerste product: een paar minuten in plaats van een uur.',
        ],
        why: [
          'Een servo-as beweegt naar een opgeslagen positie, dus het recept vervangt het handmatig bijstellen van een formaatdeel. Het kost meer om te bouwen, dus het verdient zich terug waar vaak wordt omgesteld.',
        ],
        simpler: [
          'Denk aan een autostoel met geheugenknoppen. Een druk op de knop brengt de stoel naar de opgeslagen stand en niemand hoeft aan een hendel te draaien. Een stoel die nooit wordt versteld, rechtvaardigt de motoren niet, maar een stoel die door veel bestuurders wordt gedeeld wel.',
        ],
        example: {
          kind: 'worked',
          text: 'Omstellen op een verpakkingslijn duurt 50 minuten. Je filmt het en splitst het op: 15 minuten zoeken naar formaatdelen en gereedschap, 20 minuten 6 formaatdelen met bouten wisselen, en 15 minuten bijstellen en proefdozen draaien.\n\nStap 1: zoeken naar delen is extern werk. Zet de delen vóór de stop op een kar: 50 − 15 = 35 minuten.\n\nStap 2: paspennen en snelspanners brengen het wisselen terug van 20 naar 10 minuten, en omdat de delen nu in één keer goed zitten, zakt het bijstellen van 15 naar 5. Omstellen duurt nu 10 + 5 = 15 minuten.\n\nBij 2 keer omstellen per dienst wint de lijn 2 × 35 = 70 minuten draaitijd per dienst.',
        },
        ask: ['r5'],
      },
      ],
      said: 'Wat instellers zeggen: “Recept erin, formaatdelen erin, eerste doos goed, we draaien.” Zo hoort omstellen te gaan.',
      recall: [
        {
          q: 'Je hebt het omstellen van een verpakkingslijn gefilmd en kijkt ernaar met SMED, een aanpak voor sneller omstellen. Wat wil je bereiken?',
          options: ['Een kortere stop, door voorbereidend werk eruit te halen', 'Grotere series, zodat er minder vaak hoeft te worden omgesteld', 'Minder varianten op de lijn', 'Meer varianten op de lijn'],
          answer: 'Een kortere stop, door voorbereidend werk eruit te halen',
          why: 'SMED verkort de stop door werk dat bij een draaiende lijn kan, vooraf te doen.',
        },
        {
          hint: 'Denk aan koken: wat moet elke keer hetzelfde zijn zodat een gerecht hetzelfde uitvalt? Vertaal dat naar een machine.',
          q: 'Een lijn vult kleine en grote flessen. De operator kiest op het scherm het recept “groot”. Wat krijgt de lijn dan binnen?',
          options: ['De werkinstructie voor de operator bij de machine', 'De opgeslagen machine-instellingen voor die fles', 'De stuklijst met onderdelen van de grote fles', 'De orderlijst van de dag voor de lijn'],
          answer: 'De opgeslagen machine-instellingen voor die fles',
          why: 'Bij een recept horen bijvoorbeeld de snelheid, de posities en de controles voor één productversie. De operator kiest de versie, en de besturing (PLC) laadt alles in één keer. Zo hoeft niemand instellingen over te tikken.',
        },
        {
          q: 'Een lijn staat stil als hij op een ander product overgaat. Om die stop korter te maken, zoek je werk dat al kan terwijl de lijn nog draait. Welke taak is dat?',
          options: ['Een oud onderdeel van de lijn losschroeven', 'Een geleider op de juiste breedte zetten', 'De kar met de nieuwe onderdelen klaarzetten', 'Proefproducten van het nieuwe type maken'],
          answer: 'De kar met de nieuwe onderdelen klaarzetten',
          why: 'De kar klaarzetten raakt de machine niet, dus de lijn werkt gewoon door. Bij losschroeven, instellen en proefdraaien heb je de lijn zelf nodig, en dan moet hij stilstaan of vrij zijn. Werk dat vooraf kan, heet extern werk.',
        },
        {
          q: 'Formaatdelen zijn de delen van een lijn die je per productversie wisselt. Waarom zet je die op vaste paspennen?',
          options: ['Ze zijn goedkoper', 'Dan is het recept niet meer nodig', 'Dan draait de lijn sneller en met minder stops in de dienst', 'Ze zitten in één keer goed, dus minder bijstellen'],
          answer: 'Ze zitten in één keer goed, dus minder bijstellen',
          why: 'Een paspen past in een gat, dus het deel kan maar op één plek zitten. Anders moet je schuiven, een proefproduct maken en weer schuiven. Dat bijstellen kost bij het omstellen vaak de meeste tijd.',
        },
        {
          q: 'Een recept is de set machine-instellingen voor één productversie. Het verkeerde kiezen is een klassieke fout. Hoe voorkomen goede lijnen dat?',
          options: ['Door het recept aan de order te koppelen, bijvoorbeeld met een barcode', 'Door het recept op papier naast het bedieningsscherm te hangen', 'Door de operators het recept te laten onthouden', 'Door het recept pas na de proefproducten te kiezen'],
          answer: 'Door het recept aan de order te koppelen, bijvoorbeeld met een barcode',
          why: 'Als het recept aan de order hangt, kiest de machine vanzelf het goede en valt de menselijke keuze weg.',
        },
        {
          q: 'Op een verpakkingslijn zet een motor de geleiders (de randen waar het product tussen loopt) zelf op de goede breedte. Dat is duurder dan verstellen met de hand. Bij welke lijn verdient het zich het snelst terug?',
          options: ['Een lijn die één keer per maand wisselt, met de hand in vier uur', 'Een lijn die drie keer per dag wisselt, met de hand in een half uur', 'Een lijn die acht keer per dag wisselt, met de hand in vijf seconden', 'Een lijn die één keer per week wisselt, met de hand in een uur'],
          answer: 'Een lijn die drie keer per dag wisselt, met de hand in een half uur',
          why: 'Tel de tijd die je met de hand kwijt bent. Drie keer een half uur per dag is ruim zeven uur in een werkweek. De andere lijnen zijn hooguit een paar uur per maand of een uur per week kwijt. Vaak wisselen telt dus alleen als elke wissel ook tijd kost. Zo’n motor heet een servo-as.',
        },
      ],
      practice: [
        {
          q: 'Een lijn gaat van de ene productversie over op de andere. Wat betekent elke term bij dat omstellen?',
          kind: 'match',
          pairs: [
            ['Recept', 'Opgeslagen set instellingen per variant in de PLC'],
            ['Formaatdelen', 'Delen die per variant verschillen, zoals grijpervingers'],
            ['Intern werk', 'Kan alleen met de lijn stil'],
            ['Extern werk', 'Kan terwijl de lijn nog draait'],
          ],
          why: 'Het recept is de softwarekant, de formaatdelen de hardwarekant, en SMED draait om intern en extern werk.',
        },
        {
          q: 'Een lijn moet sneller van product wisselen. Met SMED deel je het werk in: extern werk kan terwijl de lijn draait, intern werk alleen als hij stilstaat. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Bepaal van elke taak of hij intern of extern is',
            'Doe de externe taken voortaan vóór de stop',
            'Verander taken die nog intern zijn zo dat ze ook vóór de stop kunnen',
            'Maak de taken die dan nog in de stop zitten sneller',
          ],
          why: 'Zonder indeling weet je niet wat er uit de stop kan. Extern werk verplaatsen kost bijna niets, dus dat komt voor het ombouwen van intern werk. Versnellen komt als laatste, anders steek je tijd in taken die straks niet meer in de stop zitten.',
        },
      ],
      situation: {
        scene: 'Bij een voedingsmiddelenverpakker zeggen de operators dat omstellen “ongeveer een uur” duurt. De engineeringmanager wil een nieuwe, snellere verpakkingsmachine kopen om de verloren output terug te halen.',
        ask: 'Wat stel je voor vóór de aankoop?',
        model: 'Kunnen we één keer omstellen filmen en elke stap indelen in intern en extern werk? Hoeveel van dat uur is zoeken naar delen, en hoeveel is bijstellen? Zijn de formaatdelen per variant gemerkt en staan ze op een kar, en zit het recept aan de order vast? Als we het omstellen halveren, winnen we de output misschien zonder nieuwe machine.',
        rubric: [
          'Stelt voor om omstellen te filmen en te splitsen in intern en extern werk',
          'Vraagt naar bijstellen, formaatdelen en het recept',
          'Zet korter omstellen af tegen capaciteit kopen',
        ],
      },
      sayIt: 'Leg een operator in 60 seconden uit wat SMED betekent op een geautomatiseerde lijn.',
      terms: [
        {
          term: 'Recept',
          def: 'Een opgeslagen set machine-instellingen per variant, die de PLC laadt bij omstellen.',
        },
        {
          term: 'Formaatdeel',
          def: 'Een machineonderdeel dat per variant verschilt en bij omstellen gewisseld wordt.',
        },
        {
          term: 'SMED',
          def: 'Single-minute exchange of die: een methode om omstellen onder de 10 minuten te krijgen.',
        },
        {
          term: 'Intern werk',
          def: 'Omstelwerk dat alleen kan als de lijn stilstaat.',
        },
        {
          term: 'Extern werk',
          def: 'Omstelwerk dat kan terwijl de lijn nog draait.',
        },
      ],
    },
    {
      id: 'eng.lines.mixed',
      gist: 'Een mixed-model lijn balanceer je op het gewogen gemiddelde, maar de zwaarste variant en de volgorde bepalen of het station echt bijblijft.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.mixed',
      title: 'Mixed-model lijnen',
      pre: [
        {
          q: 'Een station heeft een takt (de tijd per product) van 60 seconden. Model A kost daar 50 seconden, model B 70 seconden. De helft is A, de helft B. Kan het station het bijhouden?',
          options: ['Nee, want model B is te langzaam voor de takt van 60', 'Ja, in elke volgorde', 'Ja, zolang er nooit twee B’s achter elkaar komen', 'Nee, tenzij B op een andere lijn wordt gebouwd'],
          answer: 'Ja, zolang er nooit twee B’s achter elkaar komen',
          why: 'Gemiddeld is het 60 seconden, maar twee B’s achter elkaar zetten de operator 20 seconden achter, zonder A ertussen om dat terug te winnen.',
        },
      ],
      parts: [
        {
        id: 'what',
        title: 'Varianten op één takt',
        teach: [
          'Een mixed-model lijn bouwt meerdere varianten, versies van het product zoals een warmtepomp met of zonder extra module, op één lijn in een gemengde volgorde.\n\nElke variant heeft per station een andere werkinhoud: de seconden werk die dat station aan dat product heeft. De lijn draait op één takt, dus sommige cycli lopen uit en andere houden tijd over.',
        ],
        why: [
          'Varianten verschillen in het werk dat ze per station vragen, maar de lijn beweegt voor alle in hetzelfde tempo. Sommige cycli lopen dus over de takt en andere houden tijd over.',
        ],
        simpler: [
          'Denk aan een lunchbalie waar gewone en rijk belegde broodjes in hetzelfde tempo worden verkocht. Bij de gewone broodjes blijft tijd over, de rijk belegde lopen uit, en de rij laat het verschil zien.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'balance',
        title: 'Balanceren op het gemiddelde',
        teach: [
          'Balanceren is het werk zo over de stations verdelen dat elk ongeveer evenveel heeft, net onder de takt. Op een gemengde lijn balanceer je op het gewogen gemiddelde, waarin elke variant meetelt naar zijn aandeel in de mix. Dat is niet genoeg: kijk per station ook naar de zwaarste variant.\n\nZit die ver boven de takt, dan schuift de operator op een getakte lijn het stuk lijn van het volgende station in. Een oplossing: variantwerk naar een voormontage, een zijstation dat een module bouwt die in één keer erin gaat.',
        ],
        why: [
          'Het gewogen gemiddelde zegt of het station op papier past, maar de operator maakt elke cyclus afzonderlijk mee. Een zware variant kan boven de takt komen terwijl het gemiddelde past.',
        ],
        simpler: [
          'Denk aan een wandeling met een gemiddeld tempo dat prima lijkt. De vlakke stukken gaan snel, maar een steile klim kan je toch te laat bij de berghut brengen. Het gemiddelde verbergt de stukken die pijn doen.',
        ],
        ask: ['r0', 'r1', 'c1'],
      },
        {
        id: 'sums',
        title: 'Rekenen per cyclus',
        teach: [
          'Reken per cyclus. Een variant die 40 seconden boven de takt zit, zet de operator 40 seconden achter; een die 20 seconden onder de takt zit, geeft er 20 terug. Twee zware achter elkaar zetten je 80 seconden achter, en dan heb je vier lichte nodig om bij te komen.\n\nDaarom telt de volgorde net zo zwaar als de mix. Een vliegende kracht, een extra operator die bijspringt waar een zware cyclus uitloopt, vangt de pieken op.',
        ],
        why: [
          'Tijd boven de takt telt op en tijd eronder verdient terug, dus zware cycli achter elkaar graven een kuil die lichte langzaam vullen. Een floater vult de kuil direct.',
        ],
        simpler: [
          'Denk aan een spaarrekening met opnames en stortingen. Grote opnames kort na elkaar maken de rekening sneller leeg dan kleine stortingen hem kunnen aanvullen, dus er is hulp van buiten nodig. Een floater is die storting van buiten.',
        ],
        ask: ['r5'],
      },
        {
        id: 'rules',
        title: 'Volgorderegels',
        teach: [
          'Een volgorderegel spreidt zware varianten: “nooit twee B’s achter elkaar” of “hooguit 1 op 3 met optie X”. De planner maakt de volgorde met die regels, zodat de lijn elk uur een voorspelbare mix ziet.\n\nHier botsen engineers en planners: planning wil dezelfde varianten achter elkaar bouwen, voor materiaal of testen, de lijn wil ze gespreid. Een veranderde klantmix kan een mooi gebalanceerde lijn veranderen in een lijn die altijd achterloopt.',
        ],
        why: [
          'Een regel die zware varianten spreidt geeft de operator lichte cycli om bij te komen. Planning en lijn willen vaak andere volgordes, dus de regel is waar ze elkaar ontmoeten.',
        ],
        simpler: [
          'Denk aan de tafelschikking bij een bruiloft. Gasten die moeilijk bij elkaar kunnen zitten, worden over de tafels verdeeld, zodat geen tafel alle lastige gesprekken krijgt. Volgorderegels spreiden zware varianten op dezelfde manier over de dag.',
        ],
        ask: ['r2', 'c0'],
      },
        {
        id: 'supply',
        title: 'Aanvoer van onderdelen',
        teach: [
          'Meer varianten betekent ook meer onderdelen aan de lijn. Met tien varianten van één onderdeel is er geen plek voor tien bakken, dus werken lijnen met kits (een bak met precies de onderdelen voor één product) of met aanvoer in volgorde (sequenced supply): onderdelen komen in dezelfde volgorde als de producten op de lijn.\n\nOp de vloer zie je bij elk station een scherm met de volgende variant. De scherpe vraag: “gebalanceerd bij welke mix?”',
        ],
        why: [
          'Een lijn kan geen bakken voor elke variant van elk onderdeel vasthouden, dus onderdelen moeten in bouwvolgorde aankomen. Kits en aanvoer in volgorde brengen alleen wat het volgende product nodig heeft.',
        ],
        simpler: [
          'Denk aan een maaltijdbox. Die bevat precies wat het gerecht nodig heeft, niets meer, dus het aanrecht blijft leeg, hoeveel recepten je ook afwisselt. Kits bij een lijn werken op dezelfde manier.',
        ],
        example: {
          kind: 'faded',
          text: 'Een lijn voor warmtepompen (een warmtepomp verwarmt een huis met warmte uit de buitenlucht) heeft een takt van 120 seconden. Op station 5 kost variant S 100 seconden, M 120 en L 160. De mix is 50% S, 30% M en 20% L.\n\nHet gewogen gemiddelde is 0,5 × 100 + 0,3 × 120 + 0,2 × 160 = 118 seconden, dus op papier past het. In de praktijk roept de operator een paar keer per dienst om hulp, meestal als planning de L’s in groepjes vrijgeeft.',
          ask: 'Wat zou jij nu doen?',
          reveal: 'Het gemiddelde past, maar L zit 40 seconden boven de takt. Twee L’s achter elkaar zetten de operator 80 seconden achter, en één S haalt dat niet in: die geeft maar 20 terug.\n\nEerst een volgorderegel: na elke L minstens twee S’en, die samen 40 seconden terugwinnen. Vraag daarna aan planning waarom ze L in groepjes vrijgeven; misschien zit er een materiaal- of testreden achter. Op langere termijn: haal een deel van het L-werk naar een voormontage, zodat L dichter bij de takt komt.',
        },
        ask: ['r3'],
      },
      ],
      said: 'Wat engineers zeggen: “Gemiddeld klopt de balans prima. Het zijn die L’s achter elkaar die ons de kop kosten.” Achter elkaar betekent: twee zware varianten direct na elkaar.',
      recall: [
        {
          q: 'Een station bouwt model A, met weinig werk, en model B, met veel werk. De meeste producten zijn A. Waar ligt het gewogen gemiddelde van het werk?',
          why: 'In een gewogen gemiddelde telt elk product mee. Er komen meer lichte A’s langs dan zware B’s, dus de A’s trekken het gemiddelde naar hun kant. Precies in het midden kom je pas uit als er van allebei evenveel zijn. En boven B kan niet: een gemiddelde ligt altijd tussen de laagste en de hoogste waarde.',
          options: [
            'Tussen de twee, dichter bij A want A is het grootste deel',
            'Bij B, want het zwaarste model beslist',
            'In het midden van de twee, omdat beide modellen even zwaar meetellen',
            'Boven B, want de modellen tellen op',
          ],
          answer: 'Tussen de twee, dichter bij A want A is het grootste deel',
        },
        {
          q: 'Een lijn maakt elke 60 seconden een product, in lichte en zware versies door elkaar. Een engineer verdeelt het werk zo dat elk station gemiddeld op 55 seconden komt. Waarom is dat niet genoeg?',
          options: [
            'Het gemiddelde verschilt per dag van de week',
            'Het gemiddelde telt de operator bij het station niet mee',
            'Een zware versie kan op een station langer dan 60 duren',
            'Het gemiddelde ligt te dicht bij de 60 seconden',
          ],
          answer: 'Een zware versie kan op een station langer dan 60 duren',
          why: 'Een operator bouwt nooit een gemiddeld product. Duurt de zware versie bij hem 75 seconden, dan loopt hij uit, ook al klopt het gemiddelde. Je kijkt dus ook naar de zwaarste versie per station en naar de volgorde.',
        },
        {
          hint: 'Kijk wat er op een station gebeurt als een paar auto’s of producten met veel extra werk vlak na elkaar komen.',
          q: 'Op een lijn geldt de regel dat hooguit 1 op de 3 producten optie X mag hebben, die extra montagewerk vraagt. Waar is die regel voor?',
          options: [
            'Hij spreidt zwaar werk, zodat stations kunnen bijkomen',
            'Hij vermindert het aantal varianten op de lijn',
            'Hij maakt de takt korter voor de stations',
            'Hij maakt het balanceren van het werk overbodig voor de lijn',
          ],
          answer: 'Hij spreidt zwaar werk, zodat stations kunnen bijkomen',
          why: 'Lichte cycli na een zware geven de operator tijd om bij te komen.',
        },
        {
          q: 'Een lijn bouwt tien varianten van één onderdeel. Hoe worden die onderdelen meestal aangevoerd?',
          options: [
            'Tien grote bakken aan de lijn, een per variant',
            'Op aanvraag van de variant uit een centraal magazijn',
            'De operator loopt zelf naar het magazijn',
            'In kits of in dezelfde volgorde als de producten',
          ],
          answer: 'In kits of in dezelfde volgorde als de producten',
          why: 'Er is geen plek voor alle varianten aan de lijn, dus de aanvoer volgt de bouwvolgorde.',
        },
        {
          q: 'Op één lijn komen lichte en zware versies van een product door elkaar langs. Het ritme ligt vast: elke 60 seconden een product. Wat merkt een operator daarvan?',
          options: ['De zware en de lichte versie kosten hem op zijn station evenveel tijd', 'Het ritme past zich aan de versie op de lijn aan', 'Hij kan bij de zware versie gewoon rekenen op de gemiddelde tijd', 'Bij een zware versie komt hij tijd tekort, bij een lichte houdt hij over'],
          answer: 'Bij een zware versie komt hij tijd tekort, bij een lichte houdt hij over',
          why: 'De lijn wacht niet op een zware versie. Wat hij daar tekortkomt, moet hij bij een lichte inhalen. Komen er een paar zware achter elkaar, dan lukt dat niet. Het vaste ritme heet de takt.',
        },
        {
          q: 'Een lijn bouwt lichte en zware versies door elkaar. Twee zware komen achter elkaar, en de operator op één station raakt ver achter. Wat helpt hem om weer bij te komen?',
          options: ['Een extra operator die bijspringt bij een zware cyclus', 'Een kortere takt voor de lijn en de stations', 'Meer varianten in de mix van de lijn', 'Een scherm met de volgende variant bij het station van de operator'],
          answer: 'Een extra operator die bijspringt bij een zware cyclus',
          why: 'Zo’n extra operator, een floater, heeft geen vast station en helpt waar het werk uitloopt. Een kortere takt geeft de operator juist nog minder tijd. Een scherm vertelt hem wel wat er komt, maar neemt geen werk weg.',
        },
      ],
      practice: [
        {
          q: 'Een lijn bouwt lichte en zware versies van een product door elkaar. Wat betekent elke term daarbij?',
          kind: 'match',
          pairs: [
            ['Gewogen gemiddelde', 'Elke variant telt mee naar zijn aandeel in de mix'],
            ['Floater', 'Extra operator die bijspringt bij zware cycli'],
            ['Volgorderegel', 'Spreidt zware varianten, zoals nooit twee B’s achter elkaar'],
            ['Kit', 'Bak met precies de onderdelen voor een product'],
          ],
          why: 'Het gewogen gemiddelde telt de mix, de floater vangt pieken, de volgorderegel spreidt zwaar werk en de kit brengt alleen wat nodig is.',
        },
        {
          q: 'Een lijn bouwt lichte en zware versies door elkaar. Gemiddeld past het werk in de tijd per product. Toch loopt één station vaak uit. De planner begrijpt dat niet. Wat leg je uit? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Als het gemiddelde past, ligt het aan het tempo van de operator', 'Een versie die vaak voorkomt, telt zwaarder mee in het gemiddelde', 'De zwaarste versie kan op dat station te lang duren', 'Als het gemiddelde past, doet de volgorde van de versies er niet toe', 'Extra werk vooraf doen, naast de lijn, helpt bij een zware versie'],
          answers: ['Een versie die vaak voorkomt, telt zwaarder mee in het gemiddelde', 'De zwaarste versie kan op dat station te lang duren', 'Extra werk vooraf doen, naast de lijn, helpt bij een zware versie'],
          why: 'Het gemiddelde zegt of er in totaal genoeg tijd is. Maar een operator krijgt de versies één voor één: een zware kan uitlopen, en drie zware achter elkaar zeker. Daarom kijk je ook naar de zwaarste versie en de volgorde, en haal je extra werk van de lijn af.',
        },
      ],
      situation: {
        scene: 'Je bent bij een maker van laadpalen voor elektrische auto’s. Sales heeft een grote order binnengehaald voor het premiummodel, dat op drie stations meer werk heeft. Productie zegt dat de lijn “perfect gebalanceerd” is: elk station heeft ongeveer evenveel werk.',
        ask: 'Wat vraag je?',
        model: 'Gebalanceerd bij welke mix? Als het aandeel premium van 20 naar 50% gaat, stijgt het gemiddelde op die drie stations, en dan kunnen ze boven de takt komen. Kunnen we de balans opnieuw doorrekenen met de nieuwe mix, per station naar de zwaarste variant kijken, en met planning een volgorderegel afspreken voordat de order start?',
        rubric: [
          'Vraagt op welke mix de balans gebaseerd is',
          'Rekent de nieuwe mix door en kijkt naar de zwaarste variant',
          'Betrekt planning bij een volgorderegel',
        ],
      },
      sayIt: 'Leg een planner in 60 seconden uit waarom de volgorde van varianten ertoe doet op een mixed-model lijn.',
      terms: [
        {
          term: 'Werkinhoud',
          def: 'De seconden werk die een station heeft aan één product van een bepaalde variant.',
        },
        {
          term: 'Voormontage',
          def: 'Een zijstation dat een module bouwt, die daarna in één keer op de hoofdlijn wordt gemonteerd.',
        },
        {
          term: 'Vliegende kracht',
          def: 'Een extra operator die bijspringt waar een cyclus uitloopt.',
        },
        {
          term: 'Volgorderegel',
          def: 'Een regel die zware varianten over de bouwvolgorde spreidt.',
        },
        {
          term: 'Aanvoer in volgorde',
          def: 'Onderdelen die in dezelfde volgorde aankomen als de producten op de lijn.',
        },
      ],
    },
    {
      id: 'eng.lines.sequencing',
      gist: 'Heijunka egaliseert mix en volume in een klein herhalend patroon, maar werkt alleen als wisselen weinig of geen omsteltijd kost.',
      figure: 'eng.lines.mixed',
      film: 'eng.lines.sequencing',
      title: 'Volgorde en heijunka: het werk op een lijn egaliseren',
      pre: [
        {
          q: 'Een fabriek bouwt per dag 200 keer versie A en 100 keer versie B op één lijn. Ze wil het werk en de onderdelen zo gelijk mogelijk over de dag spreiden. In welke volgorde bouwt ze?',
          options: ['In de ochtend de A’s, in de middag de B’s', 'A, A, B, de hele dag herhaald', 'Eerst B, dan A', 'Dagelijks een nieuwe willekeurige volgorde'],
          answer: 'A, A, B, de hele dag herhaald',
          why: 'Met steeds twee A’s en één B ziet elk uur er hetzelfde uit, en klopt het totaal: 200 om 100. Bouw je eerst alle A’s, dan heb je ’s ochtends alleen onderdelen voor A nodig en ligt er veel klaar product te wachten.',
        },
      ],
      parts: [
        {
        id: 'level',
        title: 'Wat heijunka is',
        teach: [
          'Heijunka is egaliseren: mix en volume gelijkmatig over de dag bouwen in een klein, herhalend patroon, in plaats van in grote blokken per variant. Het hoort bij het fundament van het Toyota Production System.\n\nDe winst: stations krijgen een rustige mix van zwaar en licht werk, voormontage en leveranciers zien een gelijkmatige vraag, en de voorraad van elke eindvariant blijft klein. De prijs: veel meer wissels tussen varianten, dus heijunka werkt alleen als wisselen weinig of geen omsteltijd kost.',
        ],
        why: [
          'Bouwen in blokken stapelt voorraad op en laat zwaar werk in één keer komen. Een klein herhalend patroon geeft elk station en elke leverancier een gelijkmatig ritme, tegen de prijs van veel meer wissels.',
        ],
        simpler: [
          'Denk aan een playlist voor een feest. Hele albums rustige nummers, gevolgd door hele albums snelle nummers, maken de dansvloer leeg en putten daarna iedereen uit. Korte stukken van elk afwisselen houdt de avond gelijkmatig.',
        ],
        film: true,
        ask: ['r2', 'r5'],
      },
        {
        id: 'pattern',
        title: 'Het patroon vinden',
        teach: [
          'Het patroon maken is rekenwerk. Een dagvraag van 240 A, 120 B en 60 C is een verhouding van 4 : 2 : 1, een patroon van 7 producten zoals A B A C A B A, 60 keer per dag herhaald.\n\nEen heijunka box is een bord met een vakje per tijdsblok; kanbankaarten in de vakjes, die elk een kleine portie werk vrijgeven, leggen het patroon vast. Op een lijn met een volgordesysteem maakt software de volgorde uit het patroon plus stationsregels zoals “nooit twee zware achter elkaar”.',
        ],
        why: [
          'De verhouding van de dagvraag, teruggebracht tot de kleinste hele getallen, geeft het kortste patroon dat de mix klopt houdt. Het bord of de software herhaalt dat, met stationsregels waar nodig.',
        ],
        simpler: [
          'Denk aan een drummer die tijdens een nummer een korte maat herhaalt. Niemand telt slag na slag: de maat is het kleinste patroon met de juiste mix van harde en zachte tellen, en door te herhalen ontstaat de groove.',
        ],
        ask: ['r0', 'r3'],
      },
        {
        id: 'frozen',
        title: 'De bevroren volgorde',
        teach: [
          'Ligt de volgorde vast, dan kunnen leveranciers erin leveren. Dat vraagt een bevroren volgorde: het laatste stuk vóór de lijn waarin de bouwvolgorde niet meer verandert, vaak een aantal uren dat met de leveranciers is afgesproken. Een spoedorder die in dat venster wordt geduwd, breekt de aanvoer in volgorde en geeft ontbrekende onderdelen.\n\nEgaliseren heeft grenzen. Waar wisselen echt tijd kost, zoals een kleurwissel in een spuiterij, groeperen fabrieken varianten in kleine blokken in plaats van elk product te mengen.',
        ],
        why: [
          'Leveranciers kunnen alleen in volgorde leveren als de volgorde tijdig ophoudt te veranderen. Een spoedorder binnen dat venster breekt de keten van leveringen die al lopen.',
        ],
        simpler: [
          'Denk aan een lesrooster op school. Docenten en lokalen kunnen alleen worden ingepland als het rooster ruim voor het begin van de periode niet meer verandert. Een les die op de dag zelf wordt toegevoegd, overvalt iedereen.',
        ],
        ask: ['r1'],
      },
        {
        id: 'flex',
        title: 'Flexibele automatisering',
        teach: [
          'Flexibele automatisering is automatisering die elke variant aankan zonder om te stellen: servo-assen die het recept volgen, grijpers die op alle varianten passen, camera’s die het onderdeel zelf vinden. Het kost vooraf meer, en het maakt een volledig gemengde volgorde mogelijk.\n\nVragen die een operations manager serieus neemt: “Kan elk station elke variant in elke volgorde bouwen, en wat kost dat?”, “Hoe lang is de bevroren volgorde, en hoe vaak wordt hij gebroken?” en “Is het weekplan geëgaliseerd, of in blokken gebouwd?”',
        ],
        why: [
          'Als elk station elke variant kan bouwen zonder iets te veranderen, kost een wissel niets en wordt het gemengde patroon mogelijk. Die flexibiliteit moet vooraf betaald worden.',
        ],
        simpler: [
          'Denk aan een multitool met een tang, een mes en een schroevendraaier. Je wisselt tussen klussen door andere onderdelen uit te klappen, zonder iets te halen of bij te stellen. Flexibele automatisering geeft stations zo’n snelle wissel.',
        ],
        example: {
          kind: 'faded',
          text: 'Een lijn last frames voor e-bikes in één dienst van 420 minuten. Dagvraag: 180 van A, 120 van B en 60 van C, samen 360, dus de takt is 25.200 / 360 = 70 seconden. Op het lasstation kost A 60 seconden, B 70 en C 100. Het gewogen gemiddelde is precies 70 seconden. Nu bouwt planning ’s ochtends A, dan B, en aan het eind van de dag alle C-frames, en de lasser maakt elke dag overuren.\n\nStap 1: de verhouding is 180 : 120 : 60 = 3 : 2 : 1, een patroon van 6 frames.',
          ask: 'Welk patroon stel je voor, en waarom houden de overuren daarmee op?',
          reveal: 'Patroon A B A C A B, 60 keer herhaald. Elke ronde bevat 3 × 60 + 2 × 70 + 100 = 420 seconden laswerk, precies 6 × 70, dus elke ronde eindigt in balans. C loopt 30 seconden uit, en de drie A-frames vóór de volgende C winnen er elk 10 terug.\n\nIn een blok van 60 C-frames raakt de lasser 60 × 30 = 1.800 seconden, 30 minuten, achter: de dagelijkse overuren. Het patroon werkt alleen als wisselen tussen A, B en C geen omsteltijd kost, dus check dat eerst.',
        },
        ask: ['r4', 'c0', 'c1'],
      },
      ],
      said: 'Wat planners zeggen: “We bevriezen de volgorde vier uur vooruit; daarna komt niemand er meer aan.” Bevriezen betekent: de volgorde verandert niet meer, zodat leveranciers erin kunnen leveren.',
      recall: [
        {
          q: 'Een lijn moet per dag 200 stuks van A, 100 van B en 100 van C maken. Ze bouwt de hele dag in een kort patroon dat zich herhaalt. Welk patroon past daarbij?',
          options: ['A A A B C, en dan opnieuw', 'A B C, en dan opnieuw', 'A B A C, en dan opnieuw', 'A A B B C C, en dan opnieuw'],
          answer: 'A B A C, en dan opnieuw',
          why: 'De verhouding is 2 : 1 : 1. In A B A C zit A twee keer en B en C één keer, dus de mix klopt de hele dag. Met A B C maak je van alles evenveel, en dan kom je A tekort.',
        },
        {
          q: 'Een lijn legt de bouwvolgorde vijf dagen van tevoren vast (bevroren volgorde). Verkoop wil er morgen toch een spoedorder tussen schuiven. Waar gaat het dan het eerst mis?',
          options: ['Bij de operators: die kennen de spoedorder nog niet', 'Bij de robots: hun programma ligt vijf dagen vast', 'Bij de kwaliteitschecks: die lopen de volgorde na', 'Bij de leveranciers: hun vrachtwagens zijn al geladen'],
          answer: 'Bij de leveranciers: hun vrachtwagens zijn al geladen',
          why: 'Een leverancier laadt zijn vrachtwagen in de volgorde waarin de lijn bouwt. Verander je de volgorde als hij al onderweg is, dan ligt bij de lijn het verkeerde onderdeel bovenop en mis je het goede.',
        },
        {
          q: 'Een fabriek maakt versie A, B en C de hele dag door elkaar in een klein patroon, in plaats van in grote blokken. Dat heet heijunka. Wat moet ze daarvoor eerst op orde hebben?',
          options: ['Dat wisselen tussen versies bijna geen tijd kost', 'Dat er een grote voorraad van de versies klaarligt', 'Dat klanten van versie A, B en C evenveel bestellen', 'Dat de lijn per product meer tijd krijgt dan eerst'],
          answer: 'Dat wisselen tussen versies bijna geen tijd kost',
          why: 'In een klein patroon wissel je bijna bij elk product. Kost elke wissel tien minuten, dan staat de lijn meer stil dan dat ze draait. De voorraad wordt juist kleiner, want elke versie komt elke dag langs.',
        },
        {
          q: 'Een lijn schuift elke minuut door. Op één station kost een zware productversie 70 seconden werk en een lichte 50. Wat betekent dat voor de volgorde waarin je bouwt?',
          options: ['Zware varianten komen het best achter elkaar', 'Na elke zware moeten genoeg lichte volgen om tijd terug te winnen', 'Lichte varianten horen in het eerste deel van de dag aan de lijn', 'De volgorde maakt dan niets meer uit'],
          answer: 'Na elke zware moeten genoeg lichte volgen om tijd terug te winnen',
          why: 'Na een zwaar product loopt de operator 10 seconden achter. Bij een licht product haalt hij die weer in. Komen er een paar zware achter elkaar, dan loopt hij steeds verder achter en moet de lijn misschien stoppen.',
        },
        {
          hint: 'Als een machine elke variant zonder verlies aankan, welke beperking op de bouwvolgorde valt dan weg?',
          q: 'Een lijn met veel varianten krijgt machines die meteen met elke variant overweg kunnen. Welke bouwvolgorde wordt dan mogelijk?',
          options: ['Grotere series per variant', 'Een langere bevroren volgorde van de varianten in de dienst', 'Een volledig gemengde volgorde, product voor product', 'Minder varianten in de mix'],
          answer: 'Een volledig gemengde volgorde, product voor product',
          why: 'Je bouwt groepen van dezelfde versie omdat wisselen tijd kost. Valt die tijd weg, dan is er geen reden meer om te wachten: na A kan meteen B komen. Zo maak je wat de klant nu vraagt, met weinig voorraad.',
        },
        {
          hint: 'Schrijf een dag in grote blokken op, en daaronder dezelfde aantallen in een klein, herhalend patroon. Loop met één operator door beide dagen.',
          q: 'Een lijn bouwde haar productversies tot nu toe in grote blokken. De planner stapt over op heijunka, een andere manier om de bouwvolgorde te plannen. De takt blijft gelijk. Wat merken de mensen op de stations?',
          options: ['Ze hoeven minder vaak van versie te wisselen', 'Ze krijgen bij zware versies meer tijd per product', 'Ze bouwen iedere versie op een vast dagdeel', 'Ze krijgen zwaar en licht werk door elkaar'],
          answer: 'Ze krijgen zwaar en licht werk door elkaar',
          why: 'Heijunka verdeelt de versies in een klein, herhalend patroon over de dag. Na een zwaar product volgt weer een licht, dus iemand kan bijkomen. Daar staat tegenover dat je juist vaker wisselt. Minder wisselen is het voordeel van grote blokken, en dat weegt zwaar als omstellen veel tijd kost.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek bepaalt de bouwvolgorde van een lijn met veel varianten. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Heijunka', 'Mix en volume gelijkmatig spreiden in een klein herhalend patroon'],
            ['Heijunka-box', 'Bord met een vak per tijdsinterval en kanbankaarten'],
            ['Bevroren volgorde', 'Stuk voor de lijn waarin de bouwvolgorde niet meer verandert'],
            ['Flexibele automatisering', 'Bouwt elke variant zonder omstellen'],
          ],
          why: 'Heijunka is het idee: spreiden in plaats van blokken. Op het bord zie je welke kaart wanneer aan de beurt is. Door de volgorde een tijd vast te zetten, kunnen leveranciers op tijd leveren. En mengen lukt alleen als wisselen geen tijd kost.',
        },
        {
          q: 'Een fabriek maakt versie A, B en C niet meer in grote blokken, maar de hele dag door elkaar in een klein vast patroon. Dat heet heijunka. Wat levert dat op? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Er ligt van elke versie minder klaar product op voorraad', 'De lijn hoeft minder vaak van versie te wisselen', 'Zwaar en licht werk wisselen elkaar op de stations af', 'Leveranciers krijgen elke dag ongeveer dezelfde vraag', 'De fabriek maakt meer producten achter elkaar van één versie'],
          answers: ['Zwaar en licht werk wisselen elkaar op de stations af', 'Leveranciers krijgen elke dag ongeveer dezelfde vraag', 'Er ligt van elke versie minder klaar product op voorraad'],
          why: 'Elke versie komt elke dag langs, dus je hoeft geen grote stapel aan te leggen en leveranciers zien geen pieken. De prijs is dat je juist vaker wisselt. Heijunka lukt dus pas als wisselen bijna geen tijd kost.',
        },
      ],
      situation: {
        scene: 'Bij een maker van keukenapparatuur bouwt de planner de week in blokken: maandag en dinsdag de standaardoven, woensdag de stoomoven, enzovoort. De plantmanager klaagt over overuren aan het eind van de week en een magazijn vol verkeerde modellen.',
        ask: 'Wat vraag je?',
        model: 'Wat kost wisselen tussen modellen nu op de lijn: echt omstellen, of alleen een recept? Als het bijna niks is, kunnen we dan een klein dagpatroon van alle modellen bouwen in plaats van weekblokken? Dat spreidt het zware stoomovenwerk, maakt de vraag aan leveranciers rustiger en verkleint de voorraad per model. Welke stations of leveranciers moeten daarvoor eerst iets veranderen?',
        rubric: [
          'Vraagt wat wisselen tussen modellen kost voordat hij egaliseren voorstelt',
          'Stelt een klein, herhalend dagpatroon voor in plaats van weekblokken',
          'Noemt de winst: rustiger werk, rustiger aanvoer, minder voorraad',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat heijunka is en wat ervoor nodig is om het te laten werken.',
      terms: [
        {
          term: 'Heijunka',
          def: 'Egaliseren: mix en volume gelijkmatig over de dag bouwen in een klein, herhalend patroon.',
        },
        {
          term: 'Heijunka box',
          def: 'Een bord met een vakje per tijdsblok, waarin kanbankaarten het werk in het geëgaliseerde patroon vrijgeven.',
        },
        {
          term: 'Bevroren volgorde',
          def: 'Het laatste stuk vóór de lijn waarin de bouwvolgorde niet meer verandert.',
        },
        {
          term: 'Flexibele automatisering',
          def: 'Automatisering die elke variant aankan zonder om te stellen.',
        },
      ],
    },
    {
      id: 'eng.lines.plc',
      gist: 'Een sensor ziet, de PLC beslist en een actuator doet; staat een machine stil, vraag dan op welke ingang de PLC wachtte.',
      figure: 'eng.lines.plc',
      film: 'eng.lines.plc',
      title: 'PLC, sensoren en actuatoren: hoe een machine denkt',
      pre: [
        {
          hint: 'Het woord heeft met actie te maken. Welke van de vier ontvangt een opdracht in plaats van er een te geven?',
          q: 'Een machine heeft onderdelen die iets melden en onderdelen die iets uitvoeren. Die laatste heten actuatoren. Welke hiervan is een actuator?',
          options: ['Een persluchtcilinder', 'Een foto-elektrische sensor', 'Een drukknop op de machine', 'Een inspectiecamera'],
          answer: 'Een persluchtcilinder',
          why: 'De cilinder duwt iets weg met perslucht: hij doet wat de besturing zegt. Een drukknop, een camera en een sensor doen het omgekeerde: die vertellen de besturing wat er gebeurt.',
        },
      ],
      parts: [
        {
        id: 'three',
        title: 'Sensor, PLC, actuator',
        teach: [
          'Elke geautomatiseerde machine heeft drie delen. Een sensor ziet iets: ligt er een onderdeel, is de deur dicht, is de druk bereikt? De PLC, de programmable logic controller, is de kleine industriële computer in de besturingskast die beslist wat er daarna gebeurt. Een actuator doet iets: een pneumatische cilinder (lucht duwt een zuiger naar buiten), een motor, een ventiel, een grijper.\n\nEen machine werkt dus als een mens: ogen, een brein en handen.',
        ],
        why: [
          'Een machine heeft iets nodig dat de situatie waarneemt, iets dat beslist en iets dat handelt, dus die rollen horen bij aparte onderdelen. De PLC zit ertussen en koppelt wat gezien wordt aan wat er gebeurt.',
        ],
        simpler: [
          'Denk aan een lift. De knoppen en de vloersensoren zien waar mensen heen willen, de besturing beslist welke verdieping volgt, en de motor en de remmen doen het verplaatsen. Geen van die onderdelen kan het werk van de andere doen.',
        ],
        film: true,
        ask: ['r4'],
      },
        {
        id: 'io',
        title: 'Ingangen en uitgangen',
        teach: [
          'Elke sensor zit op een ingang van de PLC, elke actuator op een uitgang: samen de I/O. De meeste ingangen zijn gewoon aan of uit, meestal op 24 volt: onderdeel aanwezig, ja of nee. Sommige zijn analoog en geven een waarde door, zoals een druk of een temperatuur.\n\nAls een machine stilvalt, is de vraag bijna altijd: op welke ingang wachtte de PLC, en kwam die?',
        ],
        why: [
          'Elke sensor en actuator op een genummerde ingang of uitgang aansluiten maakt het programma een reeks vragen over benoemde signalen. Een stilstaande machine los je dan op door te vragen welke ingang nooit kwam.',
        ],
        simpler: [
          'Denk aan een deurbel. De knop geeft ingedrukt of niet ingedrukt door, en de bel reageert. Blijft de bel stil, dan vraag je of de knop zijn signaal gaf, niet of de stroom overal uitgevallen is.',
        ],
        ask: ['r1', 'r3'],
      },
        {
        id: 'scan',
        model: { id: 'eng.lines.plc.scan', after: 0 },
        title: 'De scancyclus',
        teach: [
          'De PLC werkt in een scancyclus: alle ingangen lezen, het programma van boven naar beneden doorlopen, alle uitgangen schrijven, en opnieuw. Eén scan duurt meestal een paar tot enkele tientallen milliseconden, snel genoeg voor de meeste machines.\n\nHet programma is vaak geschreven als ladderdiagram, dat eruitziet als een elektrisch schema met sporten, of als gestructureerde tekst (structured text). De norm IEC 61131-3 legt die talen vast, zodat programma’s van verschillende merken op elkaar lijken, al heeft elk merk zijn eigen software.',
        ],
        why: [
          'De PLC herhaalt dezelfde cyclus zo snel dat de machine direct lijkt te reageren. Standaardtalen zorgen dat technici van verschillende merken elkaars programma’s kunnen lezen.',
        ],
        simpler: [
          'Denk aan de lichtbundel van een vuurtoren die steeds rondgaat. Tussen de passages wordt niets gezien, maar de bundels volgen elkaar zo snel op dat schepen altijd op tijd gewaarschuwd worden. Een PLC-scan werkt als die bundel.',
        ],
        ask: ['r0', 'c1'],
      },
        {
        id: 'steps',
        title: 'HMI en programmastappen',
        teach: [
          'De operator praat met de machine via de HMI, de human-machine interface: het touchscreen met de status, de alarmen en de recepten.\n\nHet programma loopt in stappen: wachten op onderdeel, klemmen, checken, persen, loslaten. Komt de voorwaarde voor de volgende stap nooit, dan wacht de machine. Daarom kan een vuile of verschoven sensor een hele lijn stilleggen. Een interlock, een regel in de PLC die de volgende stap blokkeert tot alle checks OK zijn, werkt net zo.',
        ],
        why: [
          'Een programma in stappen gaat pas door als aan de voorwaarde van de stap voldaan is. Bevestigt een sensor nooit, dan wacht de machine eindeloos, daarom kan een vuile sensor een lijn stilzetten.',
        ],
        simpler: [
          'Denk aan de montagehandleiding van een kast uit een doos. Je begint niet aan de volgende stap voordat het onderdeel van de huidige stap goed zit. Ontbreekt er een schroef, dan wacht je, en niets in de handleiding gaat vanzelf verder.',
        ],
        example: {
          kind: 'worked',
          text: 'Een persstation valt stil en de signaalzuil wordt geel. Op de HMI staat: “Stap 3: wacht op klem dicht”.\n\nLees het zoals de PLC. In stap 2 zette hij de uitgang “klem sluiten” aan; die opent een luchtventiel, zodat een cilinder de klem dichtduwt. Stap 3 wacht op de ingang “klem dicht”, een kleine sensor op de cilinder. Met een scancyclus van 10 milliseconden heeft de PLC die ingang 100 keer per seconde gecheckt; hij is niet traag, hij wacht.\n\nKijk dus naar de klem. Is hij dicht? Dan zit het probleem in de sensor: verschoven, vuil of een kapotte kabel. Staat hij open? Dan zit het in de lucht of het ventiel.',
        },
        ask: ['r2', 'c0'],
      },
      ],
      said: 'Wat monteurs zeggen: “Hij hangt in stap 3, hij krijgt klem-dicht niet binnen.” Ze lezen het stapnummer op de HMI voordat ze iets aanraken.',
      recall: [
        {
          q: 'Een collega zegt dat een machine stilstaat doordat de besturing (PLC) traag is. De PLC doorloopt haar programma in milliseconden, en de machine wacht op een sensorsignaal. Wat antwoord je?',
          options: ['De PLC is te traag voor de machine', 'De PLC is niet traag: het signaal is er nog niet', 'Het programma moet sneller gescand worden door de PLC', 'De actuator is sneller dan de scan'],
          answer: 'De PLC is niet traag: het signaal is er nog niet',
          why: 'De scan is snel; de machine wacht omdat de ingang van de stap niet komt.',
        },
        {
          q: 'De PLC is de computer die een machine bestuurt. Sommige delen van de machine geven hem informatie: dat zijn ingangen. Andere krijgen een opdracht: dat zijn uitgangen. Wat is een ingang?',
          options: ['Een ventiel dat opent of sluit', 'Een motor die een transportband aandrijft', 'Een sensor die het onderdeel ziet', 'Een lamp in de signaalzuil'],
          answer: 'Een sensor die het onderdeel ziet',
          why: 'De sensor vertelt de PLC dat er een onderdeel ligt. Daarna beslist de PLC en stuurt hij een opdracht naar het ventiel, de motor of de lamp. Doet een machine niets, dan is dit een goede eerste vraag: krijgt de PLC het signaal wel?',
        },
        {
          hint: 'HMI staat voor human-machine interface. Wat kun je doen terwijl je voor de machine staat en de kast dicht blijft?', q: 'Op een machine zit een aanraakscherm voor de operator: de HMI. Wat kan hij daarmee?',
          options: ['De draden van de sensoren in de kast anders aansluiten', 'Het programma waarmee de machine werkt herschrijven', 'Met de hand meten of een onderdeel goed ligt', 'Zien wat de machine doet en de juiste instellingen kiezen'],
          answer: 'Zien wat de machine doet en de juiste instellingen kiezen',
          why: 'De HMI is het venster op de besturing: je ziet storingen en kiest het recept, de instellingen voor een product. Het programma zelf pas je er niet mee aan. Dat doet een technicus op een laptop, zodat niemand het per ongeluk verandert.',
        },
        {
          q: 'De besturing van een machine (de PLC) zet een stap pas als een sensor meldt dat het kan. Midden in haar werk staat de machine opeens stil. Welke vraag helpt je het snelst verder?',
          options: ['Op welk signaal wacht de besturing, en waarom komt dat niet?', 'Is de besturing versleten, en moet er een nieuwe komen?', 'Zit er een fout in het programma, en wie kan het herschrijven?', 'Is het tempo van de lijn te hoog, en kan het wat lager?'],
          answer: 'Op welk signaal wacht de besturing, en waarom komt dat niet?',
          why: 'Het programma deed het gisteren nog, dus meestal ontbreekt er een signaal: een onderdeel ligt scheef, een deur staat open, een sensor is vuil. Weet je welk signaal, dan weet je waar je moet kijken. De besturing vervangen lost dat niet op.',
        },
        {
          q: 'Vergelijk een machine met een mens. Welke delen zijn de ogen, de hersenen en de handen, in die volgorde?',
          options: ['PLC, sensor en HMI (het bedieningsscherm)', 'Sensor, PLC en actuator (wat iets beweegt)', 'Actuator, HMI en sensor', 'HMI, actuator en PLC'],
          answer: 'Sensor, PLC en actuator (wat iets beweegt)',
          why: 'De sensor ziet dat er een onderdeel ligt, zoals je ogen. De PLC beslist wat er moet gebeuren, zoals je hersenen. De actuator, bijvoorbeeld een cilinder, doet het, zoals je handen. De HMI is het scherm waarmee een mens meekijkt.',
        },
      ],
      practice: [
        {
          q: 'Een engineer legt uit hoe de besturing (PLC) van een machine werkt. Wat hoort bij elke term?',
          kind: 'match',
          pairs: [
            ['Sensor', 'Aangesloten op een ingang van de PLC'],
            ['Actuator', 'Aangesloten op een uitgang van de PLC'],
            ['HMI', 'Touchscreen met toestand, alarmen en recepten'],
            ['Interlock', 'Regel die de volgende stap blokkeert tot alle checks goed zijn'],
          ],
          why: 'Sensoren geven ingangen, actuatoren krijgen uitgangen, de HMI laat het zien en een interlock houdt de volgende stap tegen.',
        },
        {
          q: 'Een onderdeel komt aan bij een station, en de klem moet dicht. Zet in volgorde wat er gebeurt, vanaf het moment dat het onderdeel er ligt.',
          kind: 'order',
          items: ['De sensor ziet het onderdeel en geeft een signaal', 'De PLC leest dat signaal op een ingang', 'Het programma beslist dat de klem dicht mag', 'De PLC zet de uitgang voor de klem aan', 'De cilinder duwt de klem dicht'],
          why: 'De PLC, de besturing, kan pas iets beslissen na het lezen van het signaal, en de klem beweegt pas als de uitgang aan is. Blijft de klem open, loop dan dit rijtje langs: bij welke stap houdt het op?',
        },
      ],
      situation: {
        scene: 'Op een gemba walk bij een maker van elektrische tandenborstels valt een station om de paar minuten stil. De operator drukt elke keer op reset en hij draait weer. “Dat doet hij de hele dag,” zegt ze.',
        ask: 'Wat vraag je?',
        model: 'Wat staat er op de HMI als hij stilvalt: welke stap, en op welke ingang wacht hij? Is het elke keer dezelfde sensor, dan is die misschien vuil, los of te scherp afgesteld. Houdt iemand bij hoe vaak dit gebeurt? Een reset om de paar minuten is verloren output die niemand ziet.',
        rubric: [
          'Vraagt in welke stap en op welke ingang de machine wacht',
          'Verdenkt de sensor of actuator achter die ingang',
          'Vraagt of de stops geteld worden',
        ],
      },
      sayIt: 'Leg een nieuwe collega in 60 seconden uit hoe sensoren, een PLC en actuatoren op een machine samenwerken.',
      terms: [
        {
          term: 'Sensor',
          def: 'Een component die iets waarneemt, zoals een onderdeel, een positie of een druk, en dat aan de PLC meldt.',
        },
        {
          term: 'Actuator',
          def: 'Een component die iets laat bewegen of gebeuren, zoals een cilinder, motor of ventiel.',
        },
        {
          term: 'I/O',
          def: 'Ingangen en uitgangen: de draden van sensoren naar de PLC en van de PLC naar actuatoren.',
        },
        {
          term: 'Scancyclus',
          def: 'Eén ronde van de PLC: ingangen lezen, programma doorlopen, uitgangen schrijven.',
        },
        {
          term: 'HMI',
          def: 'Human-machine interface: het scherm waarop de operator statussen en alarmen ziet en recepten kiest.',
        },
        {
          term: 'Ladderdiagram',
          def: 'Een PLC-programmeertaal die eruitziet als een elektrisch schema met sporten.',
        },
      ],
    },
    {
      id: 'eng.lines.safety',
      gist: 'Een noodstop is een extra maatregel en vervangt nooit de afscherming; de risicobeoordeling bepaalt het vereiste performance level.',
      figure: 'eng.lines.plc',
      title: 'Machineveiligheid: noodstop, afscherming en de regels',
      pre: [
        {
          hint: 'Stel dat er nog iemand in de machine staat terwijl een ander de knop uittrekt. Wat is dan veilig?',
          q: 'Een operator drukt een noodstop in en trekt de knop daarna weer uit. Wat moet de machine doen?',
          options: ['Vanzelf verdergaan waar hij stopte', 'Na 10 seconden vanzelf weer starten zonder reset', 'Stil blijven tot iemand reset en start', 'Langzaam doordraaien'],
          answer: 'Stil blijven tot iemand reset en start',
          why: 'Wie de knop uittrekt, ziet misschien niet dat er nog een collega in de machine staat. Daarom maakt uittrekken het starten alleen weer mogelijk. Iemand moet eerst kijken en dan bewust resetten en starten. Vanzelf verder of langzaam doordraaien kan die collega verwonden.',
        },
      ],
      parts: [
        {
        id: 'assess',
        title: 'Risicobeoordeling en afscherming',
        teach: [
          'Machineveiligheid begint met een risicobeoordeling (risk assessment): wie kan gewond raken, hoe, hoe erg en hoe vaak? Daarna de volgorde van maatregelen: het gevaar wegontwerpen, dan afschermen, dan waarschuwen en instrueren.\n\nAfscherming (guarding) is vaste hekken, deuren met een interlock (hier een veiligheidsschakelaar die de gevaarlijke beweging stopt als de deur opengaat) en lichtschermen, rijen lichtstralen die de machine stoppen als een hand ze onderbreekt.',
        ],
        why: [
          'Het gevaar wegnemen werkt blijvend, een afscherming werkt zolang ze op de plek blijft, en een waarschuwing hangt van mensen af. De volgorde van maatregelen volgt dus hoeveel elke maatregel van gedrag afhangt.',
        ],
        simpler: [
          'Denk aan een laboratorium. Overstappen op een onschadelijke stof neemt het gevaar weg, een zuurkast schermt ertegen af, en een etiket met “pas op” waarschuwt alleen. Het etiket leunt op mensen die het lezen, de onschadelijke stof niet.',
        ],
        pictures: [
          {
            id: 'eng.lines.safety.order',
            alt: 'De volgorde van maatregelen: het gevaar wegontwerpen, afschermen, waarschuwen en instrueren.',
          },
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'estop',
        title: 'De noodstop',
        teach: [
          'De noodstop is de rode knop op een gele achtergrond. Hij stopt de machine, door de energie meteen weg te nemen of door eerst af te remmen en dan de energie weg te nemen (stopcategorie 0 of 1 in EN 60204-1), hij blijft ingedrukt staan, en resetten mag niets laten starten.\n\nHet is een extra maatregel voor als het misgaat. Hij vervangt nooit de afscherming: een machine die alleen veilig is als iemand op tijd bij de knop komt, is niet veilig.',
        ],
        why: [
          'Een noodstop wordt gebruikt als de normale bescherming heeft gefaald, dus de noodstop moet direct werken en blijven staan tot bewust resetten. Een machine die erop leunt als hoofdbescherming is al onveilig.',
        ],
        simpler: [
          'Denk aan een airbag in een auto. Hij is er voor het moment dat er iets misgaat, niet om veilig te rijden. Een auto die alleen veilig is dankzij de airbag, is slecht ontworpen: goede remmen en een goede besturing gaan voor.',
        ],
        ask: ['r2'],
      },
        {
        id: 'pl',
        model: { id: 'eng.lines.safety.pl', after: 0 },
        title: 'Performance levels',
        teach: [
          'Een veiligheidsfunctie is wat het veiligheidssysteem doet, zoals “deur open, robot stopt”. ISO 13849-1 bepaalt hoe betrouwbaar die moet zijn, als performance level van PL a (laagst) tot PL e (hoogst).\n\nDe risicobeoordeling bepaalt het vereiste niveau met drie vragen: hoe ernstig is het letsel, hoe vaak loopt iemand het risico, en kan diegene nog wegkomen? Om dat niveau te halen, draait de veiligheidsfunctie op een veiligheidsrelais (safety relay) of veiligheids-PLC (safety PLC), daarvoor gebouwd en getest, niet op de gewone PLC.',
        ],
        why: [
          'Hoe ernstiger, vaker en onvermijdelijker het gevaar, hoe betrouwbaarder de veiligheidsfunctie moet werken. Een performance level maakt van die antwoorden een eis aan hardware en ontwerp.',
        ],
        simpler: [
          'Denk aan de bouwvoorschriften voor aardbevingen. Een ziekenhuis in een aardbevingsgebied moet veel meer weerstaan dan een tuinhuisje, omdat de schade groter is en mensen niet makkelijk weg kunnen. De vereiste sterkte volgt het risico.',
        ],
        example: {
          kind: 'worked',
          text: 'Een operator opent de deur van een robotcel zo’n 10 keer per uur om klare onderdelen te pakken. De veiligheidsfunctie: “deur open, robot stopt”. Welk performance level is nodig?\n\nErnst: een robotarm kan ernstig, blijvend letsel geven, dus ernstig. Blootstelling: we gaan ervan uit dat 10 keer per uur als vaak telt; dat is onze lezing, geen getal uit de norm. Ontwijken: in deze zone beweegt de robot langzaam, dus wegkomen is mogelijk.\n\nIn de risicograaf van ISO 13849-1 geeft ernstig, vaak en ontwijken mogelijk PL d. Was de robot snel geweest, dus nauwelijks te ontwijken, dan werd het PL e. De deurschakelaar, het veiligheidsrelais en de stop van de robot moeten dat niveau samen halen.',
        },
        ask: ['r0', 'c1'],
      },
        {
        id: 'ce',
        title: 'CE-markering en de regels',
        teach: [
          'In de EU heeft een machine een CE-markering nodig: de maker verklaart dat hij aan de veiligheidsregels voldoet, onderbouwd met een risicobeoordeling en een technisch dossier. Nu is dat de Machinerichtlijn 2006/42/EG. Vanaf 20 januari 2027 vervangt de Machineverordening (EU) 2023/1230 die; machines die daarvoor onder de richtlijn op de markt kwamen, mogen in gebruik blijven.\n\nLet op: wie machines tot een lijn koppelt, of een machine ingrijpend wijzigt, kan juridisch de maker worden en moet dan zelf voor de CE-markering zorgen.',
        ],
        why: [
          'CE-markering is de eigen verklaring van de maker dat de machine aan de regels voldoet, dus de maker heeft de risicobeoordeling en het dossier nodig. Machines koppelen of er flink aan veranderen kan jou de maker maken.',
        ],
        simpler: [
          'Denk aan het typeplaatje op een huishoudapparaat. Daarop staat dat de maker verantwoordelijk is voor het voldoen aan de regels, en de maker moet de tests daarachter kunnen laten zien. Wie het apparaat ombouwt, neemt die verantwoordelijkheid over.',
        ],
        ask: ['r1', 'r3'],
      },
      ],
      said: 'Wat veiligheidskundigen zeggen: “Welk PL vroeg de risicobeoordeling, en wat hebben jullie gebouwd?” Vereist en gebouwd moeten kloppen.',
      recall: [
        {
          hint: 'PL staat voor performance level. Welke notatie draagt die afkorting, en ligt meer betrouwbaarheid verderop in de reeks of juist vooraan?',
          lintOk: 'Machine safety standards come in types A, B and C, so a range of classes A to C is a real mix-up with performance levels.', q: 'Een hek met een deurschakelaar stopt een robot zodra de deur opengaat. In het rapport staat dat deze beveiliging “PL e” moet halen, volgens ISO 13849-1. De schaal loopt van a tot e. Wat zegt dat?',
          options: ['Het is de laagste eis: de schakelaar mag eenvoudig zijn', 'Het is een soort hek: type e is voor robots', 'Het is de vijfde controle die het hek moet doorstaan', 'Het is de hoogste eis: de schakelaar mag bijna niet falen'],
          answer: 'Het is de hoogste eis: de schakelaar mag bijna niet falen',
          why: 'PL staat voor performance level: hoe zeker een beveiliging moet werken. Kan iemand zwaar gewond raken en is hij er vaak, dan is de eis hoog. Vaak zijn er dan twee schakelaars, zodat de robot ook stopt als er één stuk is.',
        },
        {
          q: 'Een fabriek bestelt een nieuwe machine, die in maart 2027 op de markt komt en wordt geleverd. In het contract staat dat hij aan de oude EU-Machinerichtlijn voldoet. Wat klopt daar niet aan?',
          options: ['Vanaf 20 januari 2027 geldt de nieuwe Machineverordening', 'De Machinerichtlijn geldt voor machines van buiten de EU', 'De Machinerichtlijn gaat pas in vanaf 2030', 'De Machinerichtlijn geldt voor robots, niet voor machines'],
          answer: 'Vanaf 20 januari 2027 geldt de nieuwe Machineverordening',
          why: 'Het gaat om de dag waarop de machine op de markt komt, niet om de dag van bestellen. De richtlijn (2006/42/EG) geldt tot die datum, daarna verordening 2023/1230. Zet de juiste regels dus in het contract, anders krijg je een machine met de verkeerde papieren.',
        },
        {
          q: 'Bij een pers kun je met je hand tussen de bewegende delen komen. De chef zegt: “Er zit een noodstop op, dus het is veilig.” Waarom klopt dat niet?',
          options: ['Een noodstop mag pas na een jaarlijkse keuring worden gebruikt', 'Tegen de tijd dat iemand drukt, kan de hand al bekneld zijn', 'Een noodstop hoort op een robot, bij een pers werkt hij te traag', 'Na een noodstop kan de pers vanzelf weer starten'],
          answer: 'Tegen de tijd dat iemand drukt, kan de hand al bekneld zijn',
          why: 'Een noodstop helpt pas als er al iets misgaat en iemand op tijd bij de knop komt. Vertrouwen op de knop is dus gevaarlijk. Eerst zorg je met een afscherming dat er geen hand bij kan. De noodstop komt erbij, en mag na het resetten niets laten starten.',
        },
        {
          q: 'ISO 13849-1 bepaalt met een beslisboom (de risicograaf) hoe betrouwbaar een veiligheidsfunctie moet zijn. Welke vragen loop je in die boom af?',
          options: ['Hoe duur de machine is, hoe oud en hoe groot', 'Hoeveel operators er zijn, hoe vaak ze trainen en hoe lang de dienst duurt', 'Ernst van het letsel, hoe vaak iemand blootstaat en of die kan ontsnappen', 'Welke PLC er zit, welk merk de relais hebben en welke kleur de kast heeft'],
          answer: 'Ernst van het letsel, hoe vaak iemand blootstaat en of die kan ontsnappen',
          why: 'Hoe erger iemand gewond kan raken, hoe vaker hij erbij staat en hoe slechter hij weg kan, hoe betrouwbaarder de beveiliging moet zijn. De prijs, het merk of de leeftijd van de machine verandert niets aan dat gevaar.',
        },
        {
          q: 'Een bedrijf wil een nieuwe pers veilig maken. Wat stel je als eerste vast?',
          options: ['Welk merk veiligheidsrelais het goedkoopst is', 'Welke kleur de afscherming krijgt', 'Hoeveel operators er aan de pers werken', 'Wie er gewond kan raken en hoe erg'],
          answer: 'Wie er gewond kan raken en hoe erg',
          why: 'Pas als je weet wat er kan gebeuren en hoe erg dat is, kun je de juiste beveiliging kiezen. Begin je met een merk of een hek, dan beveilig je misschien het verkeerde punt. Dit eerste onderzoek heet de risicobeoordeling.',
        },
      ],
      practice: [
        {
          q: 'Een machine heeft een plek waar je hand bekneld kan raken. Zet deze drie maatregelen op volgorde, van sterk naar zwak.',
          kind: 'order',
          items: ['De machine zo ontwerpen dat die plek er niet meer is', 'Een vaste kap om die plek zetten', 'Een waarschuwing plakken en mensen instrueren'],
          why: 'Is de plek er niet meer, dan kan niemand er ooit bekneld raken. Een kap werkt zolang hij erop blijft zitten. Een waarschuwing werkt pas als iedereen hem leest en eraan denkt, ook moe en gehaast.',
        },
        {
          q: 'In het veiligheidsrapport van een machine staan vier codes. De stopcategorie zegt hoe hij stopt, de PL (performance level) hoe betrouwbaar de beveiliging moet zijn. Wat betekent elke code?',
          kind: 'match',
          pairs: [
            ['Stopcategorie 0', 'De stroom gaat er meteen af'],
            ['Stopcategorie 1', 'Eerst remt de machine, dan gaat de stroom eraf'],
            ['PL a', 'De beveiliging hoeft aan de laagste eis te voldoen'],
            ['PL e', 'De beveiliging moet aan de hoogste eis voldoen'],
          ],
          why: 'Een zware arm die snel beweegt, staat sneller stil als hij eerst kan remmen, en daarvoor is stroom nodig. Een kleine motor mag je meteen uitzetten. Hoe erger iemand gewond kan raken, hoe verder de PL naar de e gaat.',
        },
      ],
      situation: {
        scene: 'Bij een metaalwarenbedrijf laat een ervaren operator je een beetje trots zien hoe hij de deurschakelaar van een robotcel heeft dichtgeplakt, “want elke keer dat ik hem open, kost het tien seconden”.',
        ask: 'Wat doe en vraag je?',
        model: 'Eerst: dit moet nu terug, en ik meld het bij de teamleider, want die robot kan hem raken. Dan wil ik snappen waarom: hoe vaak open je de deur, en waarvoor? Een overbrugging vertelt ons dat het ontwerp niet bij het werk past. Misschien kunnen de onderdelen eruit via een lichtscherm of een luik, zodat niemand de deur hoeft te openen.',
        rubric: [
          'Stopt de overbrugging meteen en betrekt de teamleider',
          'Vraagt waarom en hoe vaak de deur opengaat',
          'Behandelt de overbrugging als een ontwerpprobleem om op te lossen',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat een performance level is en waarom de Machineverordening van 2027 ertoe doet.',
      terms: [
        {
          term: 'Noodstop',
          def: 'De rode knop op een gele achtergrond die een machine stopt en ingedrukt blijft tot hij bewust gereset wordt.',
        },
        {
          term: 'Veiligheidsfunctie',
          def: 'Wat het veiligheidssysteem doet als een risico optreedt, zoals de robot stoppen als de deur opengaat.',
        },
        {
          term: 'Performance level',
          def: 'De betrouwbaarheid van een veiligheidsfunctie volgens ISO 13849-1, van PL a (laagst) tot PL e (hoogst).',
        },
        {
          term: 'CE-markering',
          def: 'De verklaring van de maker dat een machine aan de EU-veiligheidsregels voldoet.',
        },
        {
          term: 'Machineverordening',
          def: 'EU-Verordening 2023/1230, die de Machinerichtlijn vervangt vanaf 20 januari 2027.',
        },
      ],
    },
    {
      id: 'eng.lines.oee_auto',
      gist: 'Op geautomatiseerde lijnen zijn microstops het verborgen verlies; alleen PLC-data laat ze zien, en daaruit blijkt ook waar de verborgen bottleneck zit.',
      figure: 'eng.lines.auto',
      film: 'eng.lines.oee_auto',
      title: 'OEE op geautomatiseerde lijnen',
      pre: [
        {
          q: 'Een automatische lijn maakt minder dan gepland. De ploeg noteert storingen vanaf vijf minuten, het onderhoud en het omstellen. Toch blijft er per dienst een uur onverklaard. Waar zit dat uur waarschijnlijk?',
          options: ['In vastlopers van een halve minuut, die snel verholpen zijn', 'In gepland onderhoud dat langer duurde dan was bedacht', 'In een paar lange storingen, die iemand niet goed begreep', 'In het omstellen, dat bij het ene product langer duurt'],
          answer: 'In vastlopers van een halve minuut, die snel verholpen zijn',
          why: 'Onderhoud, omstellen en lange storingen staan op de lijst, ook als ze uitlopen. Een product dat even klemt, tikt de operator los en schrijft hij niet op. Kost dat een halve minuut en gebeurt het 120 keer per dienst, dan ben je een uur kwijt. Zulke korte stops heten microstops.',
        },
      ],
      parts: [
        {
        id: 'oee',
        title: 'OEE en microstops',
        teach: [
          'OEE, overall equipment effectiveness, is het deel van de ideale output dat een lijn echt haalt: beschikbaarheid (draait hij?) × prestatie (op volle snelheid?) × kwaliteit (goede producten?).\n\nOp geautomatiseerde lijnen is het grote verborgen verlies de microstop: een stop van een paar seconden tot een paar minuten, zoals een onderdeel dat vastzit in een toevoer (het apparaat dat onderdelen aanlevert), een sensor die verkeerd leest, een operator die op reset drukt. Ze worden zelden opgeschreven, maar kosten vaak, als grove vuistregel, 10 tot 20% van de output.',
        ],
        why: [
          'Korte stops worden snel gereset en zelden opgeschreven, dus ze ontsnappen aan handmatige registratie maar tellen op over een dienst. OEE vermenigvuldigt beschikbaarheid, prestatie en kwaliteit, dus elk verlies verlaagt het geheel.',
        ],
        simpler: [
          'Denk aan een druppelende kraan. Elke druppel is minuscuul en niemand houdt ze bij, toch loopt de emmer eronder in de loop van de dag vol. Microstops laten output op dezelfde stille manier weglekken.',
        ],
        film: true,
        ask: ['r3'],
      },
        {
        id: 'states',
        title: 'Machinetoestanden',
        teach: [
          'Alleen machinedata laat microstops zien: tel stops per uur, niet alleen uren stilstand.\n\nDe PLC, de besturingscomputer van de machine, kan per station op elk moment de machinestatussen loggen: draaien, storing, starved (wacht op een onderdeel van stroomopwaarts, de stations ervoor) of blocked (kan zijn onderdeel niet kwijt stroomafwaarts, aan de stations erna). Is een station vaak starved, dan wacht het op iets ervoor; vaak blocked, op iets erna.',
        ],
        why: [
          'Alleen een registratie van toestanden per station laat zien waar de tijd heen gaat, want ze scheidt een kapot station van een wachtend station. Starved wijst stroomopwaarts en blocked stroomafwaarts.',
        ],
        simpler: [
          'Denk aan een loket met een rij wachtenden. De medewerker zit stil als er niemand komt, loopt vast als de printer uitvalt en kan niets doorgeven als het volgende loket vol zit. Elke toestand wijst naar een andere oorzaak.',
        ],
        ask: ['r1', 'c0', 'c1'],
      },
        {
        id: 'bottleneck',
        title: 'De verborgen bottleneck',
        teach: [
          'De verborgen bottleneck is het station dat het grootste deel van de tijd draait en zelden starved of blocked is. Dat is niet altijd het station met de langzaamste cyclus op papier: een snel station met veel microstops kan de lijn ophouden.\n\nZoek hem op in de statusdata, en zet daar de verbeterkracht en de bufferbescherming neer. Kijk na elke verbetering opnieuw, want de bottleneck verschuift.',
        ],
        why: [
          'Het station dat altijd bezig is en nooit wacht, beperkt de hele lijn. De rest verbeteren levert niets op, en na elke verbetering kan een ander station de beperking worden.',
        ],
        simpler: [
          'Denk aan een rivier met een smalle brug. Het verkeer voor de brug staat in de file, het verkeer erna rijdt vrij, en wegen elders verbreden verandert niets. Alleen de brug verbreden helpt, en dan wordt het volgende knelpunt zichtbaar.',
        ],
        ask: ['r2'],
      },
        {
        id: 'linked',
        title: 'Beschikbaarheid bij star koppelen',
        teach: [
          'In een star gekoppelde lijn, zonder buffers, vermenigvuldigen beschikbaarheden zich: vier machines van 90% geven 0,9 tot de macht 4, zo’n 66%, en vijf van 95% geven zo’n 77%. Buffers winnen daar een deel van terug.\n\nMeet de lijn-OEE bij de bottleneck of aan het eind van de lijn, tegen de ideale cyclus van de bottleneck: de snelste cyclus waarvoor hij gebouwd is.',
        ],
        why: [
          'Zonder buffers legt een stop ergens alles stil, dus beschikbaarheden vermenigvuldigen en de lijn valt ver onder elke machine. Buffers laten machines doorlopen en winnen een deel terug.',
        ],
        simpler: [
          'Denk aan een ketting waarvan elke schakel af en toe kan breken. De kans dat de hele ketting heel blijft, is lager dan die van elke schakel, en een lange ketting is zwakker. Buffers werken als extra lussen die de andere schakels sparen.',
        ],
        ask: ['r0'],
      },
        {
        id: 'robot',
        title: 'Een robot is niet vanzelf sneller',
        teach: [
          'Een robot is niet vanzelf sneller. Een robotstation met een cyclus van 36 seconden maakt er op papier 100 per uur. Bij 90% beschikbaarheid en 20 microstops per uur van elk 30 seconden (10 van de 60 minuten kwijt, dus hij draait 50/60 = 0,83 van de tijd) haalt hij echt 100 × 0,9 × 0,83 = 75 per uur, minder dan een mens die steeds 45 seconden per product doet en er 80 maakt.\n\nDe scherpe vraag: “hoeveel stops per uur, en hoe lang duurt elke stop?”',
        ],
        why: [
          'Een cyclustijd op papier negeert stops, dus een snel station met veel korte stops kan minder maken dan een gestaag, langzamer station. Stops per uur en hun duur maken van het papieren getal het echte.',
        ],
        simpler: [
          'Denk aan de schildpad en de haas. De haas is op papier veel sneller, maar de dutjes onderweg beslissen de race. Een robot met veel korte stops verliest op dezelfde manier van een gestage werker.',
        ],
        example: {
          kind: 'faded',
          text: 'Een bottellijn heeft zes machines achter elkaar. Op het scherm van elke machine staat een beschikbaarheid boven 90%. De lijn-OEE is 58%. Het team wil de vuller vervangen, de machine die de flessen vult, die op papier de langzaamste is.\n\nDe volgorde is vuller, sluiter (zet de doppen erop), etiketteerder. PLC-data van een week: vuller draait 71%, blocked 22%; sluiter draait 68%, blocked 25%; etiketteerder draait 74%, storing 23%, starved 2%, blocked 1%. De etiketteerder logt zo’n 40 stops per uur, de meeste korter dan een minuut.',
          ask: 'Wat zou jij nu doen?',
          reveal: 'De etiketteerder is de echte bottleneck: hij draait het grootste deel van de tijd, wacht bijna nooit, en de sluiter en vuller ervoor zijn zo’n kwart van de tijd blocked. Een nieuwe vuller zou alleen vaker blocked zijn, dus levert niks op.\n\nDe etiketteerder verliest bijna een kwart van zijn tijd aan 40 microstops per uur, dus focus daar: log een week de stopredenen, los de top twee op, en kijk of een grotere buffer vóór de etiketteerder helpt. Kijk daarna opnieuw naar de statusdata, want de bottleneck kan verschuiven.',
        },
        ask: ['r4'],
      },
      ],
      said: 'Wat engineers zeggen: “Kijk naar de statussen, niet naar de snelheden. De etiketteerder valt nooit droog, dat is je beperking.” Nooit droogvallen betekent: hij wacht nooit op flessen; de beperking is de machine die de lijn begrenst.',
      recall: [
        {
          q: 'De OEE zegt welk deel van de ideale output een lijn echt haalt. Een team telt daarvoor de producten die uit de eerste machine van een lange lijn komen. Die machine loopt vaak vooruit op de rest. Kun je dat cijfer vertrouwen?',
          options: ['Ja, want de producten voor de hele lijn moeten eerst door die ene machine heen komen', 'Ja, want de snelste machine laat zien wat de lijn als geheel kan produceren', 'Nee, want de lijn-OEE hoort het gemiddelde te zijn van de scores van de losse machines', 'Nee, want wat daar geteld is, kan verderop nog blijven hangen of worden afgekeurd'],
          answer: 'Nee, want wat daar geteld is, kan verderop nog blijven hangen of worden afgekeurd',
          why: 'De lijn levert pas iets af als een product aan het eind goedgekeurd is. Wat de eerste machine te veel maakt, wacht verderop of valt af. Tel dus aan het eind van de lijn, of bij het langzaamste station.',
        },
        {
          q: 'Op het scherm van een geautomatiseerde lijn staat bij één station bijna de hele tijd “blocked”. Wat is er met dat station aan de hand?',
          options: ['Het is kapot gegaan en wacht op de monteur van de dienst', 'Het kan zijn producten niet kwijt aan het volgende station', 'Het wacht op producten van het vorige station', 'Het wordt omgesteld naar een ander product'],
          answer: 'Het kan zijn producten niet kwijt aan het volgende station',
          why: 'Blocked betekent dat de plek erna vol is, dus het station houdt zijn product vast en wacht. Zelf mankeert het niets. Zoek de oorzaak dus verderop in de lijn. Wacht een station op het vorige, dan heet dat starved.',
        },
        {
          hint: 'Kijk naar de stations vlak voor en vlak na de echte bottleneck. Wat doen die vaak, en waarin verschilt de bottleneck daarvan?',
          q: 'Een lijn haalt zijn output niet en niemand weet waarom. Per machine zie je wanneer die draaide of wachtte. Welk patroon wijst naar het verborgen knelpunt?',
          options: ['Draait het meest en wacht zelden op andere machines', 'Wacht vaak op onderdelen van de machine ervoor', 'De laagste snelheid volgens de datasheet van de leverancier', 'Veel gepland onderhoud aan de machine'],
          answer: 'Draait het meest en wacht zelden op andere machines',
          why: 'De bottleneck is altijd aan het werk; de rest wacht op hem.',
        },
        {
          hint: 'Volg in gedachten één zo’n stop van begin tot eind. Wie merkt hem op, en wat gebeurt er daarna?',
          lintOk: 'Assuming short stops are booked under another heading, such as changeovers, is a believable data explanation.', q: 'Een geautomatiseerde lijn laat weinig stops zien, maar de output blijft laag. Waarom worden microstops vaak gemist?',
          options: [
            'Operators noteren ze als lange storingen in het storingsboek',
            'Ze worden als omstellen geteld',
            'Ze zijn kort, worden snel gereset en zelden geregistreerd',
            'Ze hebben geen invloed op de output',
          ],
          answer: 'Ze zijn kort, worden snel gereset en zelden geregistreerd',
          why: 'Wie stops met de hand opschrijft, ziet lange storingen, geen vastlopers van 30 seconden.',
        },
        {
          q: 'Een robotstation haalt op papier 100 per uur. Welke vraag laat zien wat het echt maakt?',
          options: ['Hoeveel assen heeft de robot op het station?', 'Hoeveel stops per uur zijn er en hoe lang duurt elke stop?', 'Wat is de merknaam van de robot in de cel?', 'Hoe snel is de cyclus volgens de datasheet van de leverancier?'],
          answer: 'Hoeveel stops per uur zijn er en hoe lang duurt elke stop?',
          why: 'De 100 per uur geldt alleen zolang het station draait. Staat het tien keer per uur een minuut stil, dan ben je een zesde van je tijd kwijt. De snelheid uit de datasheet zegt daar niets over.',
        },
      ],
      practice: [
        {
          q: 'Een systeem houdt van elk station op een lijn bij wat het doet. Op het scherm staan vier woorden. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Running', 'Het station maakt producten'],
            ['Faulted', 'Het station is zelf kapot of vastgelopen'],
            ['Starved', 'Het station werkt, maar krijgt niets van het vorige'],
            ['Blocked', 'Het station werkt, maar kan zijn product niet kwijt'],
          ],
          why: 'Alleen bij faulted moet je bij dit station zelf zijn. Bij starved zoek je ervoor op de lijn, bij blocked erna. Stuur je bij elke stilstand een monteur naar het station dat stilstaat, dan staat hij vaak op de verkeerde plek.',
        },
        {
          q: 'Een automatische lijn staat heel vaak een paar seconden stil. De ploegleider zegt dat dit niets kost. Jij wilt laten zien hoe groot het verlies is en waar het ontstaat. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het verlies laag schatten, want de stops zijn kort', 'Tellen hoe vaak de lijn per uur stopt', 'De gegevens uit de besturing (PLC) bekijken', 'De operator bij iedere stop de reden laten opschrijven', 'Kijken of er onderdelen vastlopen in de toevoer'],
          answers: ['Tellen hoe vaak de lijn per uur stopt', 'De gegevens uit de besturing (PLC) bekijken', 'Kijken of er onderdelen vastlopen in de toevoer'],
          why: 'Dit zijn microstops. Honderd keer tien seconden is ruim een kwartier. De reden opschrijven duurt langer dan de stop zelf, dus dat doet al snel niemand meer. De besturing houdt ze wel bij. Tel daarom hoe vaak de lijn stopt, en kijk dan waar.',
        },
      ],
      situation: {
        scene: 'Je bent bij een voedingsmiddelenfabrikant. De engineeringmanager vraagt € 400.000 voor een snellere verpakkingsmachine, omdat de lijn-OEE laag is. Je hebt nog geen machinestatussen gezien.',
        ask: 'Wat vraag je voordat de investering doorgaat?',
        model: 'Kunnen we twee weken lang per machine de PLC-statussen ophalen: draaien, starved, blocked en storing, en het aantal stops per uur? Als de verpakkingsmachine vaak starved of blocked is, is hij niet de bottleneck, en levert een snellere niks op. Laten we eerst de machine vinden die altijd draait, en kijken of zijn microstops het echte verlies zijn.',
        rubric: [
          'Vraagt om statusdata per machine voor er geïnvesteerd wordt',
          'Gebruikt starved en blocked om te beoordelen of de machine de bottleneck is',
          'Noemt microstops als waarschijnlijk verborgen verlies',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit waarom de langzaamste machine op papier niet altijd is wat een geautomatiseerde lijn begrenst.',
      terms: [
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: beschikbaarheid × prestatie × kwaliteit, het deel van de ideale output dat je echt haalt.',
        },
        {
          term: 'Microstop',
          def: 'Een korte stop van seconden tot een paar minuten, meestal niet opgeschreven.',
        },
        {
          term: 'Machinestatussen',
          def: 'PLC-data die over de tijd laat zien of een station draait, in storing staat, starved of blocked is.',
        },
        {
          term: 'Verborgen bottleneck',
          def: 'Het station dat de lijn echt begrenst: draait het meest, wacht zelden, vaak niet het langzaamste op papier.',
        },
      ],
    },
    {
      id: 'eng.lines.stoppages',
      gist: 'Leg first-out alarmen vast en zet stops in een pareto, op aantal en op verloren minuten; geef elke topstop een eigenaar.',
      figure: 'eng.lines.plc',
      title: 'Microstops en storingsdata: van alarmlog naar actie',
      pre: [
        {
          q: 'Een machine meldt in een week 2.000 storingen, van een paar seconden tot een half uur. Je wilt haar zo veel mogelijk extra draaitijd geven. Welke soort storing pak je het eerst aan?',
          options: ['De soort die in die week het vaakst werd gemeld', 'De soort waarbij één stop het langst duurde', 'De soort die opgeteld de meeste tijd kostte', 'De soort die het snelst is op te lossen'],
          answer: 'De soort die opgeteld de meeste tijd kostte',
          why: 'Honderd stops van vijf seconden kosten acht minuten, één stop van een half uur kost meer. En duizend korte stops kosten weer meer dan die ene lange. Tel dus per soort de verloren tijd op. Hoe vaak of hoe lang alleen zegt te weinig; snel op te lossen telt pas bij een gelijke opbrengst.',
        },
      ],
      parts: [
        {
        id: 'log',
        title: 'De alarmlog',
        teach: [
          'Elke stop laat een spoor achter in de PLC: de alarmlog, een lijst met tijd, alarmcode, tekst en duur. Ruwe logs misleiden, want één vastloper kan vijf alarmen achter elkaar geven.\n\nHet first-out alarm is het eerste alarm in zo’n keten, meestal de oorzaak; de rest volgt eruit. Vraag of de machine first-out vastlegt. Zo niet, dan jagen mensen op symptomen, zoals “deur open”, terwijl de echte oorzaak een vastgelopen toevoer was.',
        ],
        why: [
          'Een storing kan een hele keten alarmen afvuren, dus de log toont veel regels voor één oorzaak. Het eerste alarm in de keten wijst naar de oorzaak; de rest klinkt na als echo’s.',
        ],
        simpler: [
          'Denk aan een rij dominostenen. Valt de beginsteen om, dan volgen de andere binnen seconden, en een camera zou steen na steen zien kletteren. Alleen die beginval vertelt wat het in gang zette.',
        ],
        ask: ['r1', 'r4'],
      },
        {
        id: 'pareto',
        title: 'Pareto op aantal en minuten',
        teach: [
          'Zet de stops in een pareto-diagram: staven van groot naar klein. Maak hem twee keer. Op aantal zie je de microstops (stops van seconden tot een paar minuten): veel, kort en vaak genegeerd. Op verloren minuten zie je de lange storingen.\n\nMeestal pakken een paar oorzaken het grootste deel van het verlies. Gebruik per machine een korte, vaste lijst stopredenen, geen vrije tekst, anders loopt het diagram vol met “overig”.',
        ],
        why: [
          'Sorteren op aantal en op minuten beantwoordt twee vragen: wat stopt het vaakst en wat kost de meeste tijd. Enkele oorzaken domineren meestal beide, dus de top van het diagram is waar inspanning loont.',
        ],
        simpler: [
          'Denk aan een huishoudboekje. Uitgaven van groot naar klein ordenen laat snel zien dat de huur en andere grote posten het meeste geld opslokken, terwijl de vele kleine posten nauwelijks tellen. Stops zo ordenen laat zien waar bezuinigen loont.',
        ],
        pictures: [
          {
            id: 'eng.lines.stoppages.pareto',
            alt: 'Hetzelfde pareto-diagram twee keer: op aantal laat het microstops zien, op verloren minuten de lange storingen.',
          },
        ],
        ask: ['r2', 'r0'],
      },
        {
        id: 'mes',
        title: 'MES en redenen',
        teach: [
          'Een MES, een manufacturing execution system (de softwarelaag boven de PLC’s), haalt statussen en alarmen op uit elke PLC en voegt de order, de variant, de dienst en de reden van de operator toe. Het laat de lijn-OEE live zien.\n\nEen bekende valkuil: bij elke stop van 20 seconden om een reden vragen. Operators kiezen dan het eerste item uit de lijst om door te kunnen, en de data is waardeloos. Gangbaar: korte stops automatisch indelen op de alarmcode, en mensen alleen naar de lange vragen.',
        ],
        why: [
          'Statussen, alarmen, orders en diensten op één plek koppelen toont de hele lijn, niet één machine. Maar bij elke korte stop een reden eisen laat mensen klikken wat dan ook, dus korte stops moeten via de alarmcode worden ingedeeld.',
        ],
        simpler: [
          'Denk aan het vertrekbord op een busstation. Het voegt alle bussen samen tot een live overzicht, maar niemand vraagt de chauffeurs om elke kleine vertraging uit te leggen. Automatische data dekt de kleine dingen, mensen leggen de grote uit.',
        ],
        ask: ['r3', 'c0'],
      },
        {
        id: 'routine',
        title: 'Van data naar actie',
        teach: [
          'Data helpt pas als iemand ermee aan de slag gaat. Een kort dagelijks overleg aan de lijn bekijkt de topstops van gisteren, geeft elke stop een eigenaar en checkt het pareto-diagram opnieuw na een verbetering.\n\nVragen die geloofwaardig klinken: “Leggen jullie first-out alarmen vast? Waar ligt de grens tussen een microstop en een storing? Wie kijkt elke ochtend naar de top drie, en wat is er vorige maand veranderd?”',
        ],
        why: [
          'Een diagram zonder eigenaar verandert niets, want niemand wordt gevraagd te handelen. Dagelijks naar de topstops kijken, met een naam per stop en een controle na de verbetering, maakt van data verbetering.',
        ],
        simpler: [
          'Denk aan een korte teambespreking voor een wedstrijd. Het team kijkt naar wat er gisteren misging, geeft elk probleem aan een speler en controleert de volgende keer of het beter ging.',
        ],
        pictures: [
          {
            id: 'eng.lines.stoppages.routine',
            alt: 'Het dagelijkse overleg: topstops van gisteren, een eigenaar per stop, pareto opnieuw checken.',
          },
        ],
        example: {
          kind: 'faded',
          text: 'De alarmlog van een assemblagelijn over één week van 10 diensten toont drie topalarmen. “Onderdeel niet aanwezig in nest”: 1.200 keer, elk 20 seconden. “Servostoring”: 6 keer, elk 25 minuten. “Deur geopend”: 300 keer, elk 30 seconden.\n\nStap 1, verloren tijd: onderdeel niet aanwezig kost ongeveer 400 minuten; servostoring ongeveer 150 minuten; deur geopend ook ongeveer 150 minuten.',
          ask: 'Welke pak je als eerste aan, en hoe?',
          reveal: '“Onderdeel niet aanwezig” staat bovenaan op aantal én op minuten: 120 microstops per dienst. Waarschijnlijk een toevoerprobleem, dus check eerst de first-out data: is het het eerste alarm, of het gevolg van een vastgelopen toevoer? Kijk dan naar de toevoer, bijvoorbeeld met een slow-motion video.\n\nVraag waarom de deur 300 keer opengaat: waarschijnlijk om diezelfde onderdelen los te halen, dus dat verdwijnt misschien met de eerste oplossing. De servostoring is zeldzaam maar lang; die gaat als aparte zaak naar onderhoud.',
        },
        ask: ['r5', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “Vertrouw niet op het topalarm, vertrouw op de first-out.” Het eerste alarm in een keten is meestal de oorzaak.',
      recall: [
        {
          q: 'Een alarm komt in een week veel keer voor en elke stop duurt maar 15 seconden. Waarom kan het toch meer kosten dan een zeldzame storing van 40 minuten?',
          options: ['Een korte stop kost per keer meer tijd dan een lange storing', 'Een zeldzame storing telt niet mee in de verloren tijd van de OEE zelf', 'Alarmen van korte stops zijn meestal first-out alarmen', 'Korte stops tellen op tot meer verloren tijd dan een zeldzame storing'],
          answer: 'Korte stops tellen op tot meer verloren tijd dan een zeldzame storing',
          why: 'Vaak herhaalde microstops tellen op tot meer verloren tijd dan een zeldzame, lange storing.',
        },
        {
          hint: 'Denk aan een rij vallende dominostenen. Wil je dat het niet weer gebeurt, over welke steen wil je dan meer weten?',
          q: 'Na één storing meldt de besturing tientallen alarmen vlak na elkaar. Een goede besturing bewaart daarbij het first-out alarm. Welk alarm is dat?',
          options: ['Het alarm dat het eerst kwam, meestal de oorzaak', 'Het alarm dat het langst bleef staan, meestal de oorzaak', 'Het alarm dat de operator het eerst wegdrukte', 'Het alarm dat als laatste kwam, vlak voor de stilstand'],
          answer: 'Het alarm dat het eerst kwam, meestal de oorzaak',
          why: 'Loopt er één product vast, dan melden ook de band, de volgende machine en de robot dat er iets mis is. Die alarmen volgen uit het eerste. Het langste of het laatste alarm lijkt belangrijk, maar is vaak zo’n gevolg: los je dat op, dan komt de storing terug.',
        },
        {
          q: 'Je zet de stops van een lijn in een staafdiagram op verloren minuten. Bovenaan staat een motor die één keer lang uitviel. Een collega wil er ook een op aantal stops. Wat voegt dat toe?',
          options: ['Je controleert of de verloren minuten goed zijn opgeteld', 'Je ziet de sensor die telkens even hapert ook bovenaan', 'Je ziet wat de meeste productie kost, want vaak is duur', 'Je ziet welke reparaties te lang duren en korter kunnen'],
          answer: 'Je ziet de sensor die telkens even hapert ook bovenaan',
          why: 'Een hapering van tien seconden die honderd keer komt, valt op minuten weg, maar staat op aantal hoog. Ze vraagt ook een andere oplossing dan de motor. Wat de meeste productie kost, zie je juist op minuten. Kijk dus naar allebei.',
        },
        {
          q: 'Een lijn stopt per dienst tientallen keren een halve minuut. Een manager wil dat de operators na iedere stop een reden aantikken op het scherm. Wat komt daar waarschijnlijk van?',
          options: ['De OEE stijgt doordat stops worden vastgelegd', 'Je krijgt zo de echte oorzaken van de stops in beeld', 'Ze kiezen maar iets om door te kunnen, dus de data klopt niet', 'Na een paar weken wordt de data beter, omdat iedereen de lijst kent'],
          answer: 'Ze kiezen maar iets om door te kunnen, dus de data klopt niet',
          why: 'Operators willen door, dus ook wie de lijst goed kent, tikt het eerste item aan. Korte stops kun je beter automatisch indelen op de alarmcode.',
        },
        {
          q: 'Je zoekt waarom een lijn zo vaak stilstaat. De machine bewaarde gisteren 300 alarmen. Je collega wil het alarm dat het vaakst voorkomt opschrijven als de oorzaak. Waarom kan dat misleiden?',
          options: ['De machine legt grote storingen niet vast als alarm', 'Alarmen komen met een week vertraging in de lijst', 'De lijst bevat alarmen van de operator, niet van de machine', 'Eén storing kan een hele rij alarmen veroorzaken'],
          answer: 'Eén storing kan een hele rij alarmen veroorzaken',
          why: 'Eén vastloper kan vijf alarmen na elkaar geven. De ruwe lijst, de alarmlog, toont dan veel regels voor één oorzaak. Kijk daarom welk alarm in zo’n rij het eerst kwam.',
        },
        {
          q: 'Een lijn houdt al maanden bij waarom hij stilstaat. De cijfers kloppen en iedereen kent de drie grootste stops. Toch verandert er niets. Wat helpt nu het meest?',
          options: ['Een eigenaar per grote stop, en dagelijks kort bespreken', 'Een scherm met de grootste stops, dat live meeloopt', 'Een fijnere indeling van de redenen, per dienst ingevuld', 'Een norm voor de stops, en die maandelijks bespreken'],
          answer: 'Een eigenaar per grote stop, en dagelijks kort bespreken',
          why: 'De stops zijn bekend; er is alleen niemand die ze oplost. Met één naam per stop gebeurt er iets, en dagelijks kijken laat zien of het werkt. Een scherm helpt als mensen de stops niet kennen, fijnere redenen als de cijfers te vaag zijn. Een norm wijst nog niemand aan.',
        },
      ],
      practice: [
        {
          q: 'Een team zoekt uit waarom een lijn zo vaak stilstaat. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['First-out alarm', 'Het eerste alarm in een keten, meestal de oorzaak'],
            ['Microstop', 'Stop van seconden tot een paar minuten'],
            ['Pareto-diagram', 'Staven van groot naar klein'],
            ['MES', 'Verzamelt statussen en alarmen van alle PLC’s'],
          ],
          why: 'Het first-out alarm is de oorzaak, microstops zijn de korte stops, het pareto ordent ze en het MES verzamelt de data.',
        },
        {
          q: 'Aan een lijn bespreekt een team elke dag kort de stops. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De grootste stops van gisteren op een rij zetten', 'Voor elk van die stops iemand aanwijzen die hem oplost', 'Na zijn oplossing kijken of die stop minder vaak voorkomt'],
          why: 'Je kunt pas verdelen als je weet welke stops het meest kosten. Zonder naam erbij doet niemand het. En pas na de oplossing laten de cijfers zien of de stop echt minder vaak komt, of dat je iets anders moet proberen.',
        },
      ],
      situation: {
        scene: 'De plantmanager van een verpakkingsbedrijf laat je trots het nieuwe MES-dashboard zien. De grootste staaf in het stop-pareto is “overig”, en sinds de livegang heeft niemand naar de alarmlogs gekeken.',
        ask: 'Wat vraag je?',
        model: 'Waarom is “overig” de grootste reden: moeten operators bij elke korte stop een reden invoeren? Kunnen we de korte stops automatisch indelen op de alarmcodes, met het first-out alarm, en mensen alleen naar de lange vragen? En wie kijkt elke ochtend naar de top drie stops, en wat is er sinds de livegang opgelost?',
        rubric: [
          'Stelt vragen bij hoe stopredenen worden ingevoerd',
          'Stelt automatische indeling met first-out alarmen voor korte stops voor',
          'Vraagt wie met de data aan de slag gaat en wat er veranderd is',
        ],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe je van alarmdata naar minder microstops komt.',
      terms: [
        {
          term: 'Alarmlog',
          def: 'De lijst van elk alarm dat een machine gaf, met tijd, code, tekst en duur.',
        },
        {
          term: 'First-out alarm',
          def: 'Het eerste alarm in een keten van alarmen, meestal de echte oorzaak.',
        },
        {
          term: 'Pareto-diagram',
          def: 'Een staafdiagram van groot naar klein, om te zien welke paar oorzaken het meeste verlies geven.',
        },
        {
          term: 'MES',
          def: 'Manufacturing execution system: software die machinedata verzamelt en koppelt aan orders, diensten en redenen. Het gewone woord mes, om mee te snijden, is iets anders.',
        },
      ],
    },
    {
      id: 'eng.lines.autobasics',
      gist: 'Of automatiseren zinvol is hangt af van arbeid, volume, variatie en kwaliteit: hoog volume en weinig variatie past bij een machine.',
      figure: 'eng.lines.case',
      title: 'Automatiseren of niet: arbeid, volume, variatie en kwaliteit',
      pre: [
        { q: 'Vier afdelingen vragen om een robot, maar er is geld voor één. Het wordt de eerste robot van de fabriek. Welke klus kiest ze het best?',
          options: ['Een zware machine verplaatsen, één keer per week', 'Dezelfde fles in een doos zetten, de hele dag door', 'Kleine series monteren, met 40 varianten', 'Krassen beoordelen waar operators het vaak over oneens zijn'],
          answer: 'Dezelfde fles in een doos zetten, de hele dag door',
          why: 'Een robot is goed in steeds dezelfde beweging, heel vaak. Een klus van één keer per week verdient hem niet terug. Bij 40 uitvoeringen heb je steeds een ander programma nodig. En waar mensen het niet eens zijn, weet een robot het ook niet.',
        },
      ],
      parts: [
        {
        id: 'four',
        title: 'Vier vragen',
        teach: [
          'Automatisering betekent dat een machine werk doet dat een mens deed, van een pers met automatische toevoer tot een complete robotcel. Of het zinvol is, hangt af van vier vragen: hoeveel arbeid vervangt het, hoeveel producten, hoeveel variatie, en wat doet het voor de kwaliteit?\n\nStel ze in die volgorde op elke gemba walk waar iemand zegt “dit moeten we automatiseren”.',
        ],
        why: [
          'Vier vragen in vaste volgorde voorkomen dat een gesprek over robots meteen naar een machine springt voordat de zaak helder is. Beginnen bij arbeid houdt het gesprek bij geld en mensen, niet bij techniek.',
        ],
        simpler: [
          'Denk aan het intakegesprek bij de huisarts. Voordat er een behandeling wordt gekozen, loopt de arts steeds dezelfde vragen in dezelfde volgorde langs, zodat niets wordt overgeslagen omdat er al een glimmend apparaat in de kamer staat.',
        ],
        ask: ['r4', 'c0'],
      },
        {
        id: 'labour',
        title: 'Arbeid',
        teach: [
          'Eerst arbeid. Loonkosten zijn het loon plus de werkgeverslasten; voor een operator in Nederland is dat zo’n € 50.000 tot € 60.000 per jaar, afhankelijk van sector en cao. Een cel die één operator per dienst vervangt, scheelt één persoon bij één dienst, drie mensen bij drie diensten.\n\nHet gaat niet alleen om geld: zwaar, heet of saai werk dat mensen niet willen, en personeel dat moeilijk te vinden is.',
        ],
        why: [
          'Arbeidsbesparing is in de meeste gevallen het grootste bedrag, en het groeit met het aantal diensten dat wordt vervangen. Zwaar, heet of saai werk en schaarse mensen voegen redenen toe die niet in het loon zitten.',
        ],
        simpler: [
          'Denk aan een foodtruck. De wagen kost evenveel of hij nu alleen lunch serveert of lunch en diner, maar hij verdient meer naarmate het luik langer openstaat.',
        ],
        ask: ['r0'],
      },
        {
        id: 'volvar',
        title: 'Volume en variatie',
        teach: [
          'Dan volume en variatie. Het jaarvolume is het aantal producten per jaar: automatisering houdt van veel gelijke producten. Variatie maakt het lastig: veel varianten, onderdelen die in wisselende posities aankomen, en slappe onderdelen zoals kabels, schuim of stof.\n\nDe vuistregel: hoog volume en weinig variatie, automatiseren; laag volume en veel variatie, laat het aan mensen en help ze met goede mallen en instructies.',
        ],
        why: [
          'Veel gelijke producten verdelen de kosten van een machine over veel output, terwijl variatie van de machine vraagt verschillen aan te kunnen die ze niet opmerkt. Veel volume met weinig variatie is waar machines winnen.',
        ],
        simpler: [
          'Denk aan een drukpers. Identieke posters in grote stapels drukken is goedkoop per poster, maar een pers die voor elke bestelling papier, inkt en formaat moet wisselen, verliest dat voordeel.',
        ],
        ask: ['r1', 'r2'],
      },
        {
        id: 'quality',
        model: { id: 'eng.lines.autobasics.quality', after: 0 },
        title: 'Kwaliteit en de integrator',
        teach: [
          'Kwaliteit: een machine maakt elke keer dezelfde beweging, dus de kwaliteit wordt stabieler, maar alleen als de aangeleverde onderdelen ook stabiel zijn.\n\nDe cel zelf wordt meestal gebouwd door een integrator: het bedrijf dat de complete cel ontwerpt, bouwt en programmeert, met een robot van een robotfabrikant plus grijpers, afscherming, banden en software. Vraag vroeg wie dat wordt, en wie de cel daarna onderhoudt.',
        ],
        why: [
          'Een machine herhaalt de beweging precies, wat de kwaliteit alleen stabiel maakt als ook de aangeleverde onderdelen gelijkmatig blijven. De integrator maakt van losse onderdelen een werkende cel, dus vraag vroeg wie ze bouwt en onderhoudt.',
        ],
        simpler: [
          'Denk aan een rubberstempel. Die drukt elke brief op dezelfde manier af, maar een scheve envelop krijgt toch een scheve afdruk. Gelijkmatige aanvoer telt even zwaar als de stempel.',
        ],
        example: {
          kind: 'worked',
          text: 'Aan het eind van een lijn stapelt een operator dozen van 12 kg op pallets. Ga uit van 2 diensten, één operator per dienst à € 55.000 per jaar, 400 dozen per dienst, 220 werkdagen per jaar en één doosmaat.\n\nArbeid: 2 × € 55.000 = € 110.000 per jaar. Volume: 400 × 2 × 220 = 176.000 dozen per jaar, allemaal gelijk. Variatie: geen. Ergonomie: 400 × 12 = 4.800 kg tillen per operator per dienst.\n\nAlle vier de vragen wijzen dezelfde kant op: een klassieke klus voor een palletiseerrobot. Vergelijk een station dat 30 kabelbomen per dag bouwt in 40 varianten: laag volume, veel variatie en slappe onderdelen. Laat dat aan mensen.',
        },
        ask: ['r3', 'c1'],
      },
      ],
      said: 'Wat engineers zeggen: “Die stapelplek is een schoolvoorbeeld voor een palletiseerder.” Palletiseren, dozen op pallets stapelen, is een van de meest gebruikte eerste robotklussen.',
      recall: [
        {
          q: 'Een cel vervangt één operator per dienst. Waarom bespaart dezelfde cel bij drie diensten drie keer zoveel loonkosten als bij één dienst?',
          options: ['De robot werkt in latere diensten sneller dan in de eerste dienst', 'Het loon van de operator stijgt als er diensten bij de cel komen', 'Elke dienst zou anders een eigen operator nodig hebben', 'De integrator rekent minder per dienst als de cel langer draait'],
          answer: 'Elke dienst zou anders een eigen operator nodig hebben',
          why: 'Elke dienst zou anders een eigen operator nodig hebben, dus de arbeidsbesparing van de cel groeit met het aantal diensten.',
        },
        {
          q: 'Je wilt weten hoeveel producten een lijn in een jaar maakt. Welke gegevens heb je daarvoor nodig?',
          options: ['Het loon van de operator, de aanschafprijs en het stroomverbruik', 'De cyclustijd, het aantal varianten en het afkeurpercentage', 'Het gewicht van de producten en de grootte van de pallet', 'Producten per dienst, diensten per dag en werkdagen per jaar'],
          answer: 'Producten per dienst, diensten per dag en werkdagen per jaar',
          why: 'Vermenigvuldig die drie en je hebt het aantal per jaar. Dat getal zegt of er genoeg werk is voor een machine. De cyclustijd alleen is niet genoeg: dan weet je nog niet hoeveel uren de lijn draait.',
        },
        {
          q: 'Een leverancier bekijkt vier klussen die een robot zou kunnen doen. Welke klus wordt het lastigst?',
          options: ['Rubberen slangen in 30 maten op een pomp schuiven', 'Twee miljoen gelijke doppen per jaar op flessen draaien', 'Zware onderdelen oppakken die op een vaste plek liggen', 'Gelijke kratten op een band zetten, ook ’s avonds en ’s nachts'],
          answer: 'Rubberen slangen in 30 maten op een pomp schuiven',
          why: 'Een robot herhaalt een vaste beweging. Een slappe slang ligt steeds net anders, dus hij grijpt mis. En 30 maten vragen steeds een ander programma of een andere grijper. Zwaar, heel vaak of ’s nachts is voor een robot juist geen probleem.',
        },
        {
          hint: 'Een robotfabrikant levert alleen de arm. Wat moet er allemaal nog gebeuren voordat er een werkende cel staat, en wie doet dat?',
          lintOk: 'Writing the requirements is the customer’s job and easily taken for the integrator’s.', q: 'Een fabriek koopt een robotarm, maar heeft daarmee nog geen werkende cel. Ze huurt een integrator in. Wat doet dat bedrijf?',
          options: ['Het maakt de robotarm en verkoopt die aan de fabriek', 'Het ontwerpt, bouwt en programmeert de hele cel', 'Het schrijft op aan welke eisen de cel moet voldoen', 'Het leent de fabriek het geld voor de cel'],
          answer: 'Het ontwerpt, bouwt en programmeert de hele cel',
          why: 'Een losse arm kan nog niets: er moeten een grijper, een hek, sensoren en een programma bij. De integrator zorgt dat het samen werkt. Wat de cel moet kunnen, schrijf je zelf op, anders bouwt hij iets wat jij niet nodig hebt.',
        },
        {
          hint: 'Denk aan thuis: welk karweitje heb je uit handen gegeven, en waaraan? Kijk daarna naar de aanvoer van de pers.',
          q: 'Een fabriek vervangt het handmatig beladen van een pers door een automatische aanvoer. Is dat automatisering?',
          options: ['Nee, automatisering vraagt echt een robotarm in de cel', 'Nee, een pers is al een machine', 'Ja, een machine doet nu werk dat een persoon deed', 'Dat hangt af van het merk van de pers'],
          answer: 'Ja, een machine doet nu werk dat een persoon deed',
          why: 'Het gaat erom wie het werk doet: eerst legde een mens de onderdelen in de pers, nu doet een machine dat. Daar is geen robotarm voor nodig. Een simpele aanvoer is vaak goedkoper en gaat minder snel stuk.',
        },
      ],
      practice: [
        {
          q: 'Je onderzoekt of een machine werk van mensen kan overnemen. Je stelt vier vragen, en elke vraag bouwt op de vorige. Zet ze in de goede volgorde.',
          kind: 'order',
          items: ['Welk werk zou een machine overnemen, en van hoeveel mensen?', 'Hoeveel producten per jaar komen er langs dat werk?', 'Hoe verschillend zijn die producten van elkaar?', 'Maakt een machine al die soorten ook constanter dan een mens?'],
          why: 'Zonder te weten welk werk de machine overneemt, zegt een aantal producten niets. Het aantal bepaalt of het loont. Dan kijk je of die producten genoeg op elkaar lijken, want bij veel soorten wordt constant werken voor een machine moeilijk.',
        },
        {
          q: 'Een fabriek overweegt een taak te automatiseren. Wat betekenen de woorden in dat gesprek?',
          kind: 'match',
          pairs: [
            ['Automatisering', 'Een machine doet werk dat een mens deed'],
            ['Loonkosten', 'Het loon plus de werkgeverslasten'],
            ['Jaarvolume', 'Het aantal producten per jaar'],
            ['Integrator', 'Het bedrijf dat de complete cel ontwerpt, bouwt en programmeert'],
          ],
          why: 'Loonkosten en jaarvolume bepalen samen of het loont: een machine moet genoeg dure uren vervangen, over genoeg producten. De integrator bouwt de cel. De fabrikant van de robot levert meestal alleen de arm.',
        },
      ],
      situation: {
        scene: 'De eigenaar van een meubelmaker komt net terug van een beurs. “Ik zag een robot die tafelbladen schuurt. Zo een moeten wij ook,” zegt hij op de werkvloer.',
        ask: 'Wat vraag je hem?',
        model: 'Welke taak zou hij overnemen, en hoeveel mensen heeft die taak nu per dienst nodig? Hoeveel tafelbladen per jaar, en hoe verschillend zijn ze in maat, houtsoort en afwerking? Is het volume hoog en lijken de bladen op elkaar, dan is het de moeite waard om verder te kijken; is elke order anders, dan helpt een betere mal misschien meer. Wie zou hem bouwen en onderhouden?',
        rubric: ['Vraagt naar de arbeid die de robot zou vervangen', 'Vraagt naar jaarvolume en variatie', 'Vraagt wie de cel bouwt en onderhoudt'],
      },
      sayIt: 'Leg een ondernemer in 60 seconden uit welke vier vragen bepalen of een taak het automatiseren waard is.',
      terms: [
        {
          term: 'Automatisering',
          def: 'Een machine die werk doet dat eerst een mens deed.',
        },
        {
          term: 'Loonkosten',
          def: 'Wat een medewerker het bedrijf kost: loon plus werkgeverslasten.',
        },
        {
          term: 'Jaarvolume',
          def: 'Het aantal producten dat per jaar gemaakt wordt.',
        },
        {
          term: 'Integrator',
          def: 'Het bedrijf dat de complete geautomatiseerde cel ontwerpt, bouwt en programmeert.',
        },
      ],
    },
    {
      id: 'eng.lines.payback',
      gist: 'Terugverdientijd is investering gedeeld door jaarlijkse netto besparing, en het aantal diensten telt het zwaarst.',
      figure: 'eng.lines.case',
      title: 'Terugverdientijd: investering, jaarlijkse besparing en diensten',
      pre: [
        {
          hint: 'Denk aan de dag van aankoop: de bankrekening zakt in één keer. Wat wil degene die tekende vanaf dat moment weten?',
          q: 'Een robotcel kost € 200.000 en levert elk jaar € 100.000 op. De directeur vraagt naar de terugverdientijd. Wat wil hij weten?',
          options: ['Hoeveel jaar de cel meegaat', 'Wat de cel per jaar kost om te draaien', 'Hoeveel operators de cel vervangt', 'Na hoeveel jaar het geld terug is'],
          answer: 'Na hoeveel jaar het geld terug is',
          why: 'Hier is dat na twee jaar. Over wat er daarna gebeurt, zegt het getal niets. Vraag dus ook hoe lang het product nog wordt gemaakt: stopt dat na anderhalf jaar, dan krijg je het geld nooit terug.',
        },
      ],
      parts: [
        {
        id: 'formula',
        title: 'De formule voor terugverdientijd',
        teach: [
          'Terugverdientijd = investering / jaarlijkse netto besparing. Hij beantwoordt één vraag: na hoeveel jaar heeft de cel zijn kosten terugverdiend? Fabrieken stellen vaak een grens van een paar jaar; 2 tot 3 is gebruikelijk.\n\nDe investering heet capex, capital expenditure: geld dat je één keer uitgeeft aan apparatuur. Tel alles mee: robot, grijpers, afscherming, banden, integratie, training en reserveonderdelen. De robot zelf is daar vaak maar een klein deel van.',
        ],
        why: [
          'Terugverdientijd maakt van een investering de vraag die een manager stelt: hoe lang duurt het voordat het geld terug is. Alle onderdelen van de kosten meetellen houdt het antwoord eerlijk.',
        ],
        simpler: [
          'Denk aan het kopen van naaimachines om gordijnen te verkopen. De vraag is hoeveel maanden verkoop het kost voordat de aanschafprijs is terugverdiend, inclusief garen en reparaties.',
        ],
        ask: ['r2'],
      },
        {
        id: 'net',
        title: 'Netto besparing en lopende kosten',
        teach: [
          'De netto besparing is wat er elk jaar niet meer uitgaat, min de nieuwe lopende kosten. Arbeidsbesparing = operators per dienst × diensten × kosten per operator. Lopende kosten zijn wat de cel zelf elk jaar kost: onderhoud, energie, reserveonderdelen en tijd van een monteur.\n\nVergeet je de lopende kosten, dan ziet de terugverdientijd er beter uit dan hij is.',
        ],
        why: [
          'Besparingen tellen pas na aftrek van de nieuwe lopende kosten, omdat de cel zelf elk jaar geld kost. Ze vergeten laat de terugverdientijd mooier lijken dan het is.',
        ],
        simpler: [
          'Denk aan zonnepanelen op een dak. De stroomrekening daalt, maar de panelen moeten schoon blijven en de omvormer wordt af en toe vervangen, dus de echte jaaropbrengst is kleiner dan de rekening doet vermoeden.',
        ],
        ask: ['r0', 'c0', 'c1'],
      },
        {
        id: 'shifts',
        title: 'Diensten tellen het zwaarst',
        teach: [
          'Diensten tellen het zwaarst. Dezelfde cel bespaart bij één dienst één operator, bij drie diensten drie, voor bijna dezelfde capex. Daarom verdient automatisering zich veel sneller terug in fabrieken die in twee of drie ploegen draaien.\n\nEen besparing telt alleen als er echt geld niet meer uitgaat: iemand vertrekt, een vacature blijft open, of uitzendkrachten of overuren stoppen. “Het maakt een halve operator vrij” bespaart niks tot een van die dingen gebeurt.',
        ],
        why: [
          'Dezelfde machine is een goede of slechte investering naargelang de diensten die ze draait: de investering blijft bijna gelijk, de besparing groeit per dienst. Een besparing telt pas als er echt geen geld meer weggaat.',
        ],
        simpler: [
          'Denk aan een huurfiets. Alleen ’s ochtends verhuurd verdient hij zijn prijs amper terug, maar van zonsopgang tot middernacht verhuurd betaalt hij zich snel terug.',
        ],
        example: {
          kind: 'worked',
          text: 'Een cel die een pers belaadt, kost alles bij elkaar € 280.000. Hij vervangt één operator per dienst à € 55.000 per jaar. De lopende kosten zijn € 12.000 per jaar.\n\nBij 2 diensten: 2 × € 55.000 − € 12.000 = € 98.000 per jaar; € 280.000 / € 98.000 = 2,9 jaar. Net binnen de grens van 2 tot 3 jaar.\n\nBij 3 diensten: 3 × € 55.000 − € 12.000 = € 153.000; terugverdientijd 1,8 jaar.\n\nBij 1 dienst: € 55.000 − € 12.000 = € 43.000; terugverdientijd 6,5 jaar. Dezelfde machine is een goede of een slechte investering, afhankelijk van de diensten waarin hij draait.',
        },
        ask: ['r1', 'r3'],
      },
      ],
      said: 'Wat controllers zeggen: “Laat me de terugverdientijd zien op de diensten die we echt draaien.” Controllers zijn de financiële mensen die investeringsvoorstellen checken.',
      recall: [
        {
          q: 'Een cel vervangt één operator per dienst bij twee diensten, en heeft lopende kosten. Welke berekening geeft de netto besparing per jaar?',
          options: ['Operatorkosten maal twee diensten, min de lopende kosten', 'Operatorkosten min twee keer de lopende kosten van de cel', 'De investering gedeeld door de operatorkosten', 'Operatorkosten plus de lopende kosten'],
          answer: 'Operatorkosten maal twee diensten, min de lopende kosten',
          why: 'De bruto arbeidsbesparing is operators per dienst maal diensten maal kosten per operator; daar gaan de lopende kosten af.',
        },
        {
          q: 'Dezelfde cel draait in drie diensten in plaats van twee, met dezelfde lopende kosten. Waarom wordt de terugverdientijd korter?',
          options: ['De robot werkt sneller in de latere diensten', 'De besparing groeit met de diensten, de investering blijft gelijk', 'De lopende kosten dalen naarmate er diensten bijkomen', 'De integrator betaalt een deel van de investering terug na een jaar'],
          answer: 'De besparing groeit met de diensten, de investering blijft gelijk',
          why: 'In de derde dienst doet de cel ook werk dat anders een operator deed, dus hij bespaart per jaar meer. De cel zelf kost bij de aankoop evenveel. Zo is hetzelfde bedrag eerder terug. Daarom is een cel die maar één dienst draait vaak moeilijk te verdedigen.',
        },
        {
          q: 'In het plan voor een robotcel staan twee soorten kosten: wat je één keer betaalt om hem te kopen (capex) en wat hij elk jaar kost. Wat hoort bij de eerste soort?',
          options: ['Het onderhoud door een monteur', 'De stroom die de robot verbruikt', 'De grijper en het hek om de cel', 'Het loon van de operator die inlegt'],
          answer: 'De grijper en het hek om de cel',
          why: 'De grijper en het hek koop je samen met de robot, en ze gaan jaren mee. Samen zijn die extra’s vaak duurder dan de robot zelf. Onderhoud, stroom en loon komen elk jaar terug en gaan van de besparing af.',
        },
        {
          q: 'Iemand zegt over een nieuwe robotcel: “Die maakt een halve operator vrij.” Wanneer is dat een echte besparing?',
          options: ['Zodra de investering is gedaan', 'Als de robot gloednieuw is', 'Als de terugverdientijd onder 2 jaar ligt voor de cel', 'Als een vacature open blijft of overuren stoppen'],
          answer: 'Als een vacature open blijft of overuren stoppen',
          why: 'Een halve operator kun je niet naar huis sturen: hij krijgt gewoon zijn loon. Pas als je iemand niet hoeft aan te nemen of overwerk stopt, gaat er minder geld uit. Tot die tijd heb je tijd gewonnen, en dat is ook nuttig, maar het is geen geld.',
        },
      ],
      practice: [
        {
          q: 'Je rekent mee aan de vraag of een robotcel zich terugverdient. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['Terugverdientijd', 'De investering gedeeld door de jaarlijkse netto besparing'],
            ['Capex', 'Geld dat eenmalig aan apparatuur wordt uitgegeven'],
            ['Netto besparing', 'Wat er per jaar niet meer uitgaat, min nieuwe lopende kosten'],
            ['Lopende kosten', 'Wat de cel zelf per jaar kost aan onderhoud en energie'],
          ],
          why: 'De terugverdientijd gebruikt de investering en de netto besparing; lopende kosten gaan van de besparing af.',
        },
        {
          q: 'Je wilt weten na hoeveel jaar een robotcel zijn geld heeft opgebracht. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Bepalen wat de hele cel kost om te kopen',
            'Uitrekenen hoeveel arbeidskosten die aankoop per jaar bespaart',
            'Van die besparing de jaarlijkse kosten van de cel aftrekken',
            'De aankoop delen door wat er per jaar overblijft',
          ],
          why: 'Je kunt pas zeggen wat een cel bespaart als vaststaat welke cel je koopt. De cel kost zelf ook stroom en onderhoud, dus dat gaat er eerst af. Vergeet je dat, dan lijkt hij zich sneller terug te verdienen dan echt gebeurt.',
        },
      ],
      situation: {
        scene: 'De engineeringmanager van een kunststofbedrijf laat je een slide zien: een nieuwe cel met een terugverdientijd van 1,5 jaar. Je weet dat de fabriek vooral in dagdienst draait.',
        ask: 'Wat vraag je?',
        model: 'Op hoeveel diensten is die 1,5 jaar gebaseerd? Als hij uitgaat van drie diensten en we draaien er één, zakt de arbeidsbesparing naar een derde, en omdat de lopende kosten blijven, wordt de terugverdientijd meer dan drie keer zo lang. Zitten de lopende kosten erin, en bevat de capex ook grijpers, afscherming en integratie? En welke operators vertrekken echt, of stoppen met overwerken?',
        rubric: [
          'Checkt het aantal diensten achter de besparing',
          'Vraagt naar lopende kosten en de volledige capex',
          'Vraagt of de arbeidsbesparing echt geld wordt',
        ],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit waarom dezelfde robotcel zich in 2 jaar of in 6 jaar kan terugverdienen.',
      terms: [
        {
          term: 'Terugverdientijd',
          def: 'De investering gedeeld door de jaarlijkse netto besparing, in jaren.',
        },
        {
          term: 'Capex',
          def: 'Capital expenditure: geld dat je één keer uitgeeft aan apparatuur, zoals een robotcel.',
        },
        {
          term: 'Netto besparing',
          def: 'Wat er elk jaar niet meer uitgaat, min de nieuwe lopende kosten.',
        },
        {
          term: 'Lopende kosten',
          def: 'Wat de apparatuur zelf elk jaar kost: onderhoud, energie, reserveonderdelen, ondersteuning.',
        },
      ],
    },
    {
      id: 'eng.lines.business',
      gist: 'Een businesscase telt alle kosten van de hele cel; automatiseer geen instabiel proces, want dan automatiseer je de problemen.',
      figure: 'eng.lines.case',
      title: 'De businesscase voor automatisering',
      pre: [
        {
          q: 'Een directeur wil een robotcel. De robot zelf kost 60.000 euro. Daar komen een grijper, een hek, transportbanden, ontwerp en programmeren bij. Hoeveel kost dat andere meestal, bij elkaar?',
          options: ['Meer dan de robot, soms drie keer zoveel', 'Ongeveer een tiende van de prijs van de robot', 'Ongeveer een kwart van de prijs van de robot', 'Ongeveer de helft van de prijs van de robot'],
          answer: 'Meer dan de robot, soms drie keer zoveel',
          why: 'De robot is vaak ruim minder dan de helft van de hele cel, soms maar een kwart. Een robot koop je kant-en-klaar, maar de rest wordt voor jouw product ontworpen, gebouwd en getest. Vraag dus een prijs voor de hele cel, niet voor de arm.',
        },
      ],
      parts: [
        {
        id: 'case',
        title: 'De besparingen in de case',
        teach: [
          'Een businesscase beantwoordt één vraag voor wie tekent: verdient deze cel zijn kosten terug voordat het product stopt? De eerste toets is de terugverdientijd = investering / jaarlijkse netto besparing; fabrieken willen vaak een paar jaar, meestal 2 tot 3.\n\nDe besparing is vooral arbeid: een operator in Nederland kost zo’n € 50.000 tot € 60.000 per jaar, afhankelijk van sector en cao. Trek onderhoud, energie en ondersteuning af en leg het resultaat naast de jaren die het product nog loopt.',
        ],
        why: [
          'Een businesscase zet de jaarlijkse besparing tegen de totale kosten van de cel, dus de eerste stap is uitzoeken welke arbeid echt vervangen wordt. Zonder die koppeling is de terugverdientijd alleen een gok.',
        ],
        simpler: ['Denk aan het kopen van een flat om te verhuren. De huur zegt pas iets als je hem afzet tegen de volledige prijs, de reparaties en de maanden dat de flat leegstaat.'],
        ask: ['r0'],
      },
        {
        id: 'cost',
        title: 'De hele kostprijs en de opstart',
        teach: [
          'De robot is vaak ruim minder dan de helft van de kosten van de cel, soms maar een kwart. Tel grijpers, afscherming, banden, sensoren, programmeren, projectleiding en de integrator op: het bedrijf dat de hele cel ontwerpt, bouwt en programmeert.\n\nDan de opstartfase: een nieuwe cel heeft vaak een paar maanden nodig, soms een half jaar of meer, om zijn doeloutput te halen, en in die tijd zijn de mensen die hij vervangt nog gewoon nodig.',
        ],
        why: [
          'De robotarm is maar klein deel van de rekening: grijpers, afscherming, integratie en programmeren komen er het meest bij. Daarna vertragen de opstartmaanden, waarin de vervangen mensen nog nodig blijven, de besparingen.',
        ],
        simpler: [
          'Denk aan een nieuwe kas. Het glas en het frame zijn een beperkt deel van de rekening; de verwarming, de bewatering, de bekabeling en de vergunningen kosten samen veel meer, en in de beginweken levert de kas nauwelijks oogst op.',
        ],
        ask: ['r2'],
      },
        {
        id: 'flex',
        title: 'Flexibiliteit',
        teach: [
          'Flexibiliteit is het verborgen risico. Heeft het product nog 2 jaar te gaan en is de terugverdientijd 3 jaar, dan moet de cel herbruikbaar zijn, anders klopt de case niet.\n\nVeel varianten, onzekere volumes of vaak ontwerpwijzigingen maken automatiseren lastiger. Vraag wat er met de cel gebeurt als het product stopt, en wat het kost om hem om te bouwen voor het volgende.',
        ],
        why: [
          'Een cel die niet naar het volgende product kan, heeft alleen de resterende jaren van het huidige product om zich terug te verdienen. Hergebruik verlengt die jaren, daarom kan het een case beslissen.',
        ],
        simpler: [
          'Denk aan een pop-upwinkel in een gehuurd pand. Loopt de huur binnenkort af, dan moet de winkel naar een andere plek verhuizen, anders gaat het geld voor de inrichting verloren.',
        ],
        ask: ['r3', 'c1'],
      },
        {
        id: 'notauto',
        title: 'Wanneer niet automatiseren',
        teach: [
          'Wanneer niet automatiseren: als het proces instabiel is, met veel afkeur (producten die weg moeten), want dan automatiseer je de problemen; als het volume laag is en er veel varianten zijn; als de taak beoordeling of voorzichtig hanteren vraagt; of als een simpelere oplossing, zoals een mal of een betere layout, het meeste al oplost.\n\nEen robot zonder toezicht kan niet op een probleem reageren zoals een operator dat doet.',
        ],
        why: [
          'Een instabiel proces automatiseren vermenigvuldigt de problemen, omdat een machine een slecht onderdeel niet kan beoordelen zoals een operator. Een simpelere oplossing zoals een mal geeft vaak het meeste voordeel voor veel minder geld.',
        ],
        simpler: [
          'Denk aan een kopieerapparaat dat steeds vastloopt en nu sneller wordt gezet. De storingen komen alleen eerder, en niemand staat erbij om ze te verhelpen.',
        ],
        ask: ['r1'],
      },
        {
        id: 'benefits',
        title: 'Voordelen en scherpe vragen',
        teach: [
          'Automatisering levert ook meer op dan kosten: betere ergonomie (geen zwaar tilwerk), stabielere kwaliteit en minder afhankelijkheid van schaars personeel. Zet het in de case, maar zeg wat harde euro’s zijn, besparingen die je terugziet in de cijfers, en wat niet.\n\nEngineers en finance discussiëren over de aannames. Scherpe vragen: “wat zit er in de offerte?”, “met welke output per uur heb je gerekend, en is dat na microstops?” en “wie lost het op in de nachtdienst?”',
        ],
        why: [
          'Voordelen zoals ergonomie, stabielere kwaliteit en minder afhankelijkheid van schaars personeel horen in de case, maar alleen wat in de cijfers terugkomt is harde euro. Zeg duidelijk welke welke is.',
        ],
        simpler: [
          'Denk aan muurisolatie. Lagere stookkosten zie je terug in de boeken, terwijl een prettigere woonkamer echt is maar nergens als besparing verschijnt.',
        ],
        example: {
          kind: 'faded',
          text: 'Een cel die een CNC-machine (een computergestuurde machine die metaal verspaant) moet beladen, kost alles bij elkaar € 300.000. Hij vervangt één operator per dienst in twee diensten, à € 55.000 per operator per jaar. Onderhoud en ondersteuning kosten € 10.000 per jaar.\n\nHet onderdeel dat hij inlegt, hoort bij een klantprogramma (het contract van de klant voor dit onderdeel) dat over 2 jaar stopt. De machine is nu instabiel: 6% afkeur en vaak gereedschapsbreuk, dus het snijgereedschap breekt af.',
          ask: 'Wat zou jij nu doen?',
          reveal: 'Besparing: 2 × € 55.000 − € 10.000 = € 100.000 per jaar, dus de terugverdientijd is 3 jaar, langer dan de 2 jaar die het programma nog loopt. Vraag of de cel hergebruikt kan worden voor het volgende onderdeel; dat verandert de case.\n\nMaak daarna eerst het proces stabiel: een robot die een machine met 6% afkeur en gereedschapsbreuk belaadt, staat steeds stil, zonder iemand die reageert. Breng afkeur en breuk omlaag en reken de case daarna opnieuw, met een realistische opstartfase, vaak 3 tot 6 maanden.',
        },
        ask: ['r4', 'c0'],
      },
      ],
      said: 'Wat engineers zeggen: “Ga geen puinhoop automatiseren. Eerst het proces stabiel, dan praten we over robots.” Stabiel betekent: het maakt voorspelbaar goede producten, zonder veel afkeur of storingen.',
      recall: [
        {
          q: 'Een nieuwe machine verdient zich in acht jaar terug. Het product wordt nog heel lang gemaakt. De engineer rekent daarom op een vlot ja van het bedrijf. Wat zeg je haar?',
          options: ['Reken op weerstand: bedrijven willen hun geld eerder terug', 'Reken op een ja: het geld komt terug voordat het product stopt', 'Reken op een ja: de besparing loopt daarna nog jaren door', 'Reken op weerstand: over zo’n lang product weet je te weinig'],
          answer: 'Reken op weerstand: bedrijven willen hun geld eerder terug',
          why: 'Terugverdienen voordat het product stopt, is niet genoeg. Bedrijven willen hun geld vaak binnen een paar jaar terug: in acht jaar kan er veel veranderen, en met hetzelfde geld kunnen ze iets anders doen dat sneller oplevert. De lange looptijd helpt wel, maar neemt dat bezwaar niet weg.',
        },
        {
          lintOk: 'A tight labour market is an argument for automating, the reversal a hasty reader makes with "against".', q: 'Een fabriek overweegt een nieuwe robotcel. Welke situatie pleit het sterkst tegen nu automatiseren?',
          options: ['Operators die bang zijn dat de robot hun werk overneemt', 'Een krappe arbeidsmarkt', 'Een cel die drie keer zoveel kost als de robot zelf', 'Een instabiel proces met veel afkeur'],
          answer: 'Een instabiel proces met veel afkeur',
          why: 'Automatisering vermenigvuldigt de problemen van een instabiel proces, en er is niemand die reageert. Dat de cel een paar keer zoveel kost als de robot is normaal, en zorgen van operators bespreek je vooraf.',
        },
        {
          q: 'Een fabriek zet een nieuwe robotcel neer. In het plan staat de volle besparing vanaf de eerste week. Waarom valt dat in de praktijk meestal tegen?',
          options: ['De besparing telt pas mee als de cel is afbetaald', 'De opstartfase duurt maanden en operators zijn nog nodig', 'De cel verbruikt in het begin veel extra stroom', 'De terugverdientijd wordt met de verkeerde formule berekend'],
          answer: 'De opstartfase duurt maanden en operators zijn nog nodig',
          why: 'In het begin loopt een cel vaak vast en haalt hij de doeloutput nog niet. Operators springen dan bij, dus hun loon loopt door. Reken die maanden mee, anders beloof je een besparing die later komt.',
        },
        {
          q: 'Het product dat een robotcel gaat maken, verdwijnt eerder dan de cel zich heeft terugverdiend. Welke vraag doet er dan het meest toe?',
          options: [
            'Kan de cel straks voor iets anders worden ingezet?',
            'Is de robot het nieuwste model dat er op de markt is?',
            'Kan de lijn op een hoger tempo draaien?',
            'Kunnen we de robot leasen in plaats van kopen?',
          ],
          answer: 'Kan de cel straks voor iets anders worden ingezet?',
          why: 'Stopt het product eerder, dan stopt ook de besparing. Kan de cel daarna ander werk doen, dan gaat het terugverdienen gewoon door. Leasen of sneller draaien verandert niet dat het werk ophoudt.',
        },
        {
          q: 'Een leverancier belooft dat zijn nieuwe robotcel 120 producten per uur maakt. In de praktijk staat zo’n cel vaak even stil. Welke vraag toetst zijn belofte het best?',
          options: ['Hoeveel grijpers zitten er in de cel van deze offerte?', 'Is dat gemeten in een proef, met de korte stops erbij?', 'Hoeveel mensen hebben aan deze offerte meegewerkt?', 'Hoe snel kan de robot volgens de datasheet bewegen?'],
          answer: 'Is dat gemeten in een proef, met de korte stops erbij?',
          why: 'Een cel die 120 haalt zolang alles goed gaat, maakt er minder als er elk uur een paar keer iets vastloopt. Alleen een proef waarin die stops meetellen, laat zien wat je koopt. De snelheid van de arm is maar een deel van het verhaal.',
        },
      ],
      practice: [
        {
          q: 'In een businesscase voor een robotcel staan deze woorden. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Opstartfase', 'De maanden die een nieuwe cel nodig heeft om de doeloutput te halen'],
            ['Afkeur', 'Onderdelen die verkeerd zijn gemaakt en weg moeten'],
            ['Integrator', 'Het bedrijf dat de hele cel ontwerpt, bouwt en programmeert'],
            ['Harde euro', 'Een besparing die je terugziet in de cijfers'],
          ],
          why: 'In de opstartfase maakt de cel nog te weinig en is de afkeur vaak hoog, dus de besparing komt later dan gepland. Een harde euro zie je terug in de boeken. Vrijgekomen tijd waar niemand iets mee doet, is dat niet.',
        },
        {
          q: 'Wat hoort in een eerlijke businesscase voor een robotcel? Kies alles wat past.',
          kind: 'all',
          options: ['Wat er met de cel gebeurt als het product stopt', 'Volle output vanaf de eerste dag zonder opstart', 'De prijs van de robot, zonder grijpers en afscherming', 'Grijpers, afscherming en integratie in de kosten', 'De maanden opstart waarin de vervangen mensen nog nodig zijn'],
          answers: ['Grijpers, afscherming en integratie in de kosten', 'De maanden opstart waarin de vervangen mensen nog nodig zijn', 'Wat er met de cel gebeurt als het product stopt'],
          why: 'De robot zelf is vaak maar een klein deel van de prijs; grijpers en afscherming horen er dus bij. De eerste maanden haalt een cel zijn volle output nog niet. En stopt het product, dan wil je weten of de cel nog iets anders kan maken.',
        },
      ],
      situation: {
        scene: 'Je bent bij een toeleverancier in de metaal. De directeur wil het lasstation automatiseren, “want we kunnen geen lassers vinden”. Het engineeringteam heeft een offerte van € 450.000 van een integrator, en geen businesscase.',
        ask: 'Hoe help je ze beslissen?',
        model: 'Het personeelstekort is een echte reden, dus laten we het in de case opnemen, naast arbeidsbesparing, kwaliteit en ergonomie. Wat zit er in die € 450.000, en hoe ziet de opstartfase eruit? En hoe stabiel zijn het lasproces en de passing (hoe goed de delen op elkaar aansluiten vóór het lassen) nu? Een robot heeft constante onderdelen nodig. Als de delen variëren, gaat het eerste project misschien over mallen en onderdelen, niet over de robot.',
        rubric: [
          'Neemt het personeelstekort serieus als deel van de case',
          'Vraagt naar de volledige kosten en de opstartfase, niet alleen de offerte',
          'Checkt de stabiliteit van proces en onderdelen voor er geautomatiseerd wordt',
        ],
      },
      sayIt: 'Leg een directeur in 60 seconden uit wat er in een goede businesscase voor automatisering hoort.',
      terms: [
        {
          term: 'Opstartfase',
          def: 'De maanden die een nieuwe lijn of cel nodig heeft om zijn doeloutput te halen (ramp-up).',
        },
        {
          term: 'Afkeur',
          def: 'Producten die fout gemaakt zijn en weggegooid of omgesmolten moeten worden.',
        },
      ],
    },
    {
      id: 'eng.lines.risk',
      gist: 'NPV rekent de besparing van elk jaar terug naar vandaag; opstartverlies, restwaarde en een gevoeligheidsanalyse laten zien waar een automatiseringscase echt op rust.',
      figure: 'eng.lines.case',
      title: 'Risico en waarde: NPV, opstartverlies en waarom automatiseringsprojecten mislukken',
      pre: [
        {
          q: 'Een robotcel wordt gebouwd voor één product. Volgens het plan is hij in drie jaar terugverdiend. De directeur noemt dat veilig. Welke vraag raakt het zwakste punt van het plan?',
          options: ['“Hoeveel producten maakt de cel als hij ook ’s nachts draait?”', '“Kunnen we de investering voor de cel in delen betalen?”', '“Hoelang wil de klant dit product nog hebben?”', '“Is er een robot die het product nog sneller maakt?”'],
          answer: '“Hoelang wil de klant dit product nog hebben?”',
          why: 'Drie jaar terugverdienen lukt pas als het product ook drie jaar blijft lopen. Stopt de klant na twee jaar, dan stopt de besparing en is een deel van de cel niet betaald. De andere vragen kunnen de uitkomst beter maken, maar halen dat gevaar niet weg.',
        },
      ],
      parts: [
        {
        id: 'npv',
        title: 'NPV in plaats van terugverdientijd',
        teach: [
          'De terugverdientijd negeert wat er na het terugverdienen gebeurt en wanneer het geld binnenkomt. De NPV, net present value (netto contante waarde), doet dat wel. Die rekent het geld van elk jaar terug naar vandaag met de disconteringsvoet, het geëiste rendement (vaak 6 tot 12%), en trekt de investering eraf. Een euro in een later jaar is vandaag minder waard, en hoe later, hoe minder.\n\nNPV boven nul: het project verdient meer dan geëist. De methode zelf staat in eng.cost; hier passen we hem toe op automatisering.',
        ],
        why: [
          'Terugverdientijd negeert wanneer het geld komt en wat er na het terugverdienen gebeurt, terwijl de NPV beide meeweegt. Een positieve NPV betekent dat het project meer oplevert dan het rendement dat het bedrijf eist.',
        ],
        simpler: [
          'Denk aan een loterijprijs die later wordt uitgekeerd. Het bedrag dat volgende maand komt, is meer waard dan hetzelfde bedrag na een lange wachttijd, want geld in de hand kan meteen gaan werken.',
        ],
        ask: ['r0', 'r1'],
      },
        {
        id: 'numbers',
        title: 'Opstartverlies en restwaarde',
        teach: [
          'Twee getallen maken of breken een automatiseringscase. Het opstartverlies: in de eerste maanden maakt de cel minder dan gepland, terwijl de mensen die hij vervangt nog nodig zijn, dus jaar 1 bespaart vaak veel minder. Neem het mee, bijvoorbeeld als de halve besparing.\n\nDe restwaarde: wat de cel aan het eind nog waard is. Een standaardrobot kun je hergebruiken of verkopen; productspecifieke grijpers en mallen zijn vaak niks meer waard.',
        ],
        why: [
          'Een nieuwe cel maakt in het begin minder dan gepland terwijl de vervangen mensen nog nodig blijven, en productspecifieke tooling is aan het eind vaak niets waard. Beide verschuiven de case sterk.',
        ],
        simpler: [
          'Denk aan een nieuwe tramlijn. Bij de opening rijden de wagens bijna leeg terwijl het hele personeel betaald wordt, en na sluiting vinden de speciale rails geen koper.',
        ],
        ask: ['r2', 'r4'],
      },
        {
        id: 'fail',
        title: 'Waarom projecten mislukken',
        teach: [
          'Waarom automatiseringsprojecten in de praktijk mislukken: het proces was niet stabiel; de onderdelen varieerden meer dan gedacht; de cyclustijd kwam uit een datasheet in plaats van een test; niemand in huis kan de programma’s onderhouden of aanpassen; of de scope bleef groeien.\n\nFlexibiliteit heeft waarde: een cel die het volgende product aankan, verlengt de jaren van besparing, vaak meer dan welke andere aanname ook.',
        ],
        why: [
          'De meeste mislukkingen komen voort uit aannames die niemand testte: een stabiel proces, gelijkmatige onderdelen, een echte cyclustijd, iemand die de cel onderhoudt. Flexibiliteit voegt jaren besparing toe, vaak meer dan elke andere aanname.',
        ],
        simpler: [
          'Denk aan een tuinhuisje dat naar een tekening wordt gebouwd. Is de grond zachter dan aangenomen of heeft niemand het goede gereedschap meegebracht, dan faalt het plan ruim voordat het huisje af is.',
        ],
        ask: ['r5', 'c1'],
      },
        {
        id: 'sens',
        title: 'Gevoeligheidsanalyse',
        teach: [
          'Een gevoeligheidsanalyse verandert één aanname tegelijk en laat zien wat er met de NPV gebeurt: besparing 30% lager, opstartfase 6 maanden langer, productleven 2 jaar korter. Zo zie je op welke aanname de case echt rust.\n\nVragen die een directeur serieus neemt: “Wat is de NPV als het product 2 jaar eerder stopt? Met welke opstartfase heb je gerekend? Wat kunnen we hergebruiken, en wie onderhoudt het ’s nachts?”',
        ],
        why: [
          'Aannames afzonderlijk veranderen laat zien waarop de case echt rust, zodat het gesprek naar het getal gaat dat telt. Een directeur ziet dan hoe kwetsbaar of robuust het plan is.',
        ],
        simpler: [
          'Denk aan het inpakken van een rugzak voor een trektocht. Door lichter eten, minder water of minder kleding los van elkaar te proberen, zie je waar het gewicht echt van afhangt.',
        ],
        example: {
          kind: 'faded',
          text: 'Een cel kost € 300.000. Het plan bespaart netto € 100.000 per jaar, maar in jaar 1 halveert de opstartfase dat tot € 50.000. Het product loopt 4 jaar; de grijpers en de mal hebben geen restwaarde. De disconteringsvoet is 8%.\n\nStap 1: de eenvoudige terugverdientijd is 3,5 jaar: € 250.000 terug na 3 jaar, de laatste € 50.000 in de eerste helft van jaar 4.',
          ask: 'Wat is de NPV, en wat zou de beslissing veranderen?',
          reveal: 'Teruggerekend naar vandaag met 8% zijn de vier jaar samen zo’n € 285.000 waard, minder dan de € 300.000 die erin gaat: een NPV van zo’n −€ 15.000. De case valt om, terwijl 3,5 jaar terugverdientijd acceptabel klonk.\n\nKan de cel nog 2 jaar mee voor het volgende product, dan komt er zo’n € 131.000 aan huidige waarde bij: een NPV van zo’n +€ 116.000. Hergebruik beslist de case, dus ontwerp erop en vraag de integrator wat het kost.',
        },
        ask: ['r3', 'c0'],
      },
      ],
      said: 'Wat financieel directeuren zeggen: “Terugverdientijd is een snelheid, geen waarde. Laat me de NPV zien met een realistische opstartfase.”',
      recall: [
        {
          q: 'Een robotcel levert over een jaar vrijwel zeker een besparing van € 50.000 op. Stel dat de prijzen intussen gelijk blijven. Waarom is dat bedrag vandaag toch minder waard dan € 50.000 die je nu al hebt?',
          options: ['Omdat je voor dat geld straks minder kunt kopen', 'Omdat de besparing alsnog kan tegenvallen', 'Omdat de cel in dat jaar zelf minder waard wordt', 'Omdat geld van nu in dat jaar iets kan opbrengen'],
          answer: 'Omdat geld van nu in dat jaar iets kan opbrengen',
          why: 'Geld dat je nu hebt, kun je een jaar inzetten, op een rekening of in een ander plan. Daarna heb je meer. Bedrijven rekenen later geld daarom terug naar vandaag; het percentage heet de disconteringsvoet. Minder koopkracht en onzekerheid spelen vaak ook mee, maar hier blijven de prijzen gelijk en is de besparing vrijwel zeker.',
        },
        {
          q: 'Een bedrijf wil 10% rendement per jaar op zijn geld. Het rekent alle opbrengsten van een robotcel met die 10% terug naar vandaag en trekt de aankoop eraf. Er blijft € 20.000 over. Wat zegt dat?',
          options: ['De cel brengt meer op dan de 10% die het bedrijf eist', 'Het bedrijf heeft zijn geld binnen twee jaar terug', 'De cel haalt vanaf de eerste maand zijn volle tempo', 'De cel is aan het eind van het project nog € 20.000 waard'],
          answer: 'De cel brengt meer op dan de 10% die het bedrijf eist',
          why: 'In het terugrekenen zit de eis van 10% al verwerkt. Blijft er dan nog geld over, dan doet de cel het beter dan geëist. Zo’n uitkomst heet een positieve NPV. Hoe snel het geld terugkomt, zie je er niet aan.',
        },
        {
          q: 'Een robotcel maakt vijf jaar lang één product, en dan stopt dat product. In het plan staat een restwaarde van € 30.000. Wat betekent dat?',
          options: ['De cel bespaart per jaar € 30.000 aan loon', 'De cel is na die vijf jaar naar schatting nog € 30.000 waard', 'De cel loopt bij het opstarten € 30.000 aan besparing mis', 'De cel kost na die vijf jaar € 30.000 om af te breken'],
          answer: 'De cel is na die vijf jaar naar schatting nog € 30.000 waard',
          why: 'Een cel is na het project zelden waardeloos. Een gewone robotarm kun je verkopen of elders inzetten. Een grijper die voor één product is gemaakt, is dan meestal niets meer waard. De restwaarde telt mee als opbrengst in het laatste jaar.',
        },
        {
          hint: 'Een case rust op schattingen van prijs, volume en draaitijd. Wat wil je over die schattingen weten voordat je tekent?', q: 'Een analist heeft berekend wat een robotcel over de jaren oplevert. Daarna doet hij een gevoeligheidsanalyse. Wat laat die zien?',
          options: ['Hoeveel de cel straks tot op de euro oplevert', 'Hoe groot de kans is dat de cel de besparing haalt', 'Hoeveel de uitkomst verschuift als één schatting anders is', 'Wat de cel bespaart als meerdere schattingen samen tegenvallen'],
          answer: 'Hoeveel de uitkomst verschuift als één schatting anders is',
          why: 'Je verandert één schatting en laat de rest staan. Zo zie je bij welke de uitkomst hard beweegt, en die ga je extra goed uitzoeken. Verander je er meer tegelijk, dan weet je niet welke het verschil maakte. Over kansen zegt de analyse niets.',
        },
        {
          lintOk: 'The robot arm and its warranty look like the big items of the case, but they are fixed in the quote.', q: 'Je rekent uit of een nieuwe robotcel zich terugverdient. De prijs staat vast in de offerte, maar andere getallen zijn schattingen. Welke twee schattingen kunnen de uitkomst het meest veranderen?',
          options: ['Hoe lang de garantie loopt en wat verlengen kost', 'Wat de robot per jaar aan stroom en onderhoud kost', 'Hoeveel ruimte de cel en zijn besturingskast in de hal innemen', 'Hoe lang het opstarten duurt en wat de cel later nog waard is'],
          answer: 'Hoe lang het opstarten duurt en wat de cel later nog waard is',
          why: 'Zolang de cel zijn tempo niet haalt, mis je de besparing waarop je rekent. En kun je de cel na dit product hergebruiken, dan krijg je een deel van het geld terug. Stroom en onderhoud zijn bij een robot kleinere bedragen.',
        },
        {
          q: 'Een leverancier biedt een robotcel aan. De tijd per product heeft hij uit de folder van de robot gehaald, niet gemeten in een proef. Jij rekent met die tijd uit wat de cel oplevert. Wat is het risico?',
          options: ['De cel maakt straks minder producten dan je rekent', 'De cel is bij verkoop later minder waard dan je rekent', 'De cel kost bij de aankoop meer dan je rekent', 'De cel verbruikt per jaar meer stroom dan je rekent'],
          answer: 'De cel maakt straks minder producten dan je rekent',
          why: 'In de folder beweegt de arm op volle snelheid zonder te wachten. In het echt moet hij ook grijpen, precies neerzetten en af en toe stoppen. Dan zijn het minder producten en dus minder besparing. Vraag om een proef met jouw onderdelen.',
        },
      ],
      practice: [
        {
          q: 'Een controller bespreekt met je de risico’s van een automatiseringsplan. Wat betekent elke term?',
          kind: 'match',
          pairs: [
            ['NPV', 'Alle toekomstige geldstromen teruggerekend naar vandaag, min de investering'],
            ['Opstartverlies', 'De besparing die mist terwijl een nieuwe cel onder plan draait'],
            ['Restwaarde', 'Wat de apparatuur aan het eind van het project nog waard is'],
            ['Gevoeligheidsanalyse', 'Eén aanname per keer veranderen om te zien hoeveel het resultaat beweegt'],
          ],
          why: 'De NPV is de uitkomst. Opstartverlies maakt hem lager en restwaarde hoger. De gevoeligheidsanalyse laat zien welke van die schattingen de uitkomst het hardst beweegt, en dus welke je het best moet uitzoeken.',
        },
        {
          q: 'Voordat jullie een robotcel bestellen, praat je met de leverancier en de fabriek. Welke antwoorden zijn een waarschuwing dat het project kan mislukken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“De cyclustijd hebben we gemeten met jullie eigen onderdelen”', '“Dat station heeft nu nog iedere week een ander probleem”', '“De gaten in de platen zitten niet steeds op dezelfde plek”', '“De cyclustijd komt uit de datasheet van de robot”', '“Een ander programma maken, dat kan bij ons niemand”', '“Het volgende product kan ook in de cel, met een nieuwe grijper”'],
          answers: ['“Dat station heeft nu nog iedere week een ander probleem”', '“De gaten in de platen zitten niet steeds op dezelfde plek”', '“De cyclustijd komt uit de datasheet van de robot”', '“Een ander programma maken, dat kan bij ons niemand”'],
          why: 'Een robot doet steeds hetzelfde, dus een onrustig proces of wisselende onderdelen geven stops. Een datasheet belooft vaak meer dan je haalt. Kan niemand het programma aanpassen, dan wacht je bij een kleine storing op de leverancier. Vooraf meten en een cel die je kunt hergebruiken, verkleinen het risico.',
        },
      ],
      situation: {
        scene: 'In een investeringsoverleg bij een automotive toeleverancier presenteert een integrator een lascel met een flink positieve NPV. Je ziet dat hij uitgaat van drie diensten, 8 jaar productleven en volle besparing vanaf de eerste maand.',
        ask: 'Wat vraag je?',
        model: 'Voor welk klantprogramma is dit, en hoeveel jaar heeft dat echt nog? Wat is de NPV met een realistische opstartfase, zeg de halve besparing in jaar 1, en met de diensten die we echt draaien? Wat kunnen we hergebruiken als het programma stopt, en wat is de restwaarde? Kunnen we een gevoeligheidstabel zien op die drie aannames?',
        rubric: [
          'Stelt vragen bij productleven, diensten en opstartfase',
          'Vraagt naar hergebruik en restwaarde',
          'Vraagt om een gevoeligheidsanalyse in plaats van één NPV',
        ],
      },
      sayIt: 'Leg een financieel directeur in 60 seconden uit waarom een automatiseringscase een NPV met opstartfase en hergebruik nodig heeft, niet alleen een terugverdientijd.',
      terms: [
        {
          term: 'NPV',
          def: 'Net present value (netto contante waarde): al het toekomstige geld teruggerekend naar vandaag, min de investering.',
        },
        {
          term: 'Disconteringsvoet',
          def: 'Het jaarlijkse rendement dat het bedrijf eist, waarmee je toekomstig geld naar vandaag terugrekent.',
        },
        {
          term: 'Opstartverlies',
          def: 'De besparing die je misloopt terwijl een nieuwe cel in de eerste maanden onder plan draait.',
        },
        {
          term: 'Restwaarde',
          def: 'Wat apparatuur aan het eind van het project nog waard is.',
        },
        {
          term: 'Gevoeligheidsanalyse',
          def: 'Eén aanname tegelijk veranderen om te zien hoeveel de uitkomst verschuift.',
        },
      ],
    },
  ],
};

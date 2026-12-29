// perf.kpis (Nederlands, concept): onderwerp K2 Voorlopend en achterlopend, vier niveaus: van inzet tot effect, een voorlopend cijfer vinden, voorspelt het echt, activiteit is nog geen voorspeller.
export default {
  lessons: [
    {
      id: 'perf.kpis.chain',
      gist: 'Een keten van input, activiteit, output en outcome; voorlopend en achterlopend zijn een plek in die keten.',
      title: 'Van inzet tot effect',
      pre: [
        {
          q: 'Een netbeheerder meldt: “Onze monteurs hebben deze maand 40 keer bij klanten aan de kabels gewerkt.” Waar in de keten van inzet naar effect zit dat cijfer?',
          options: ['Input, want het is werk dat de ploegen erin steken', 'Output, want het is iets dat je achteraf kunt tellen', 'Activiteit, want het telt wat de ploegen in het veld doen', 'Outcome, want om dat werk hadden de klanten gevraagd'],
          answer: 'Activiteit, want het telt wat de ploegen in het veld doen',
          why: 'Aan de kabels werken is wat mensen doen. Output is wat eruit komt, zoals een aansluiting die in bedrijf is, en outcome is het effect voor de klant.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Vier woorden in een keten',
          teach: [
            'Een netbeheerder wil dat klanten snel een aansluiting krijgen. Tussen inzet en effect zitten vier stappen. Input is wat je erin steekt: ingeplande ploegen en materiaal. Activiteit is wat mensen doen: klussen uitvoeren. Output is wat eruit komt: aansluitingen die in bedrijf zijn. Outcome is het effect voor de klant: klanten die tevreden zijn.',
            'Bij een onderdelenfabrikant loopt dezelfde keten. Input: grondstof en een bezette persenlijn. Activiteit: de pers draait. Output: goede onderdelen, klaar voor verzending. Outcome: de klant krijgt de bestelling op tijd en bestelt opnieuw. Een volle verzendhal is dus nog geen tevreden klant.',
          ],
          why: [
            'Een keten laat zien waar een cijfer in het werk zit. Dan weet je wat het cijfer wel en niet zegt.',
            'Output kun je grotendeels zelf maken, maar outcome hangt ook af van wat de klant ervaart. Daarom kan het eerste goed zijn terwijl het tweede tegenvalt.',
          ],
          simpler: [
            'Denk aan koken voor gasten. De boodschappen zijn de input, het koken is de activiteit en de gedekte tafel met eten is de output. Of de gasten het lekker vonden en terugkomen, is de outcome.',
            'Denk aan een bakker die veel brood bakt. Het brood in de winkel is de output. Of mensen het kopen en terugkomen, is de outcome. Een vol schap zegt nog niet dat de klant blij is.',
          ],
          pictures: [
            {
              id: 'perf.kpis.chain',
              alt: 'Tabel met de vier stappen van boven naar beneden: input, activiteit, output, outcome, met per stap een voorbeeld van een netbeheerder en een onderdelenfabrikant.',
            },
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'place',
          title: 'Voor of achter is een plek',
          teach: [
            'Voorlopend en achterlopend zijn geen eigenschappen van een cijfer, maar een plek in de keten. Een cijfer loopt voor op het cijfer erna en loopt achter op het cijfer ervoor. “Klussen uitgevoerd” loopt voor op “aansluitingen in bedrijf”, maar loopt achter op “ploegen ingepland”.',
            'Daarom wordt er soms ruzie gemaakt over wat voorlopend is. Het hangt af van het cijfer waarmee je vergelijkt. Vraag dus bij elk cijfer: voorlopend voor welk resultaat? Voor het resultaat dat het team wil verbeteren, zoek je een cijfer eerder in de keten.',
          ],
          why: [
            'Een cijfer krijgt zijn rol pas door wat ervoor en erna staat. Op zichzelf is het niet voorlopend of achterlopend.',
            'Zonder een resultaat om naar te wijzen praten twee mensen langs elkaar. De een noemt een cijfer voorlopend, de ander achterlopend, en allebei hebben ze gelijk.',
          ],
          simpler: [
            'Denk aan een trein met wagons. Elke wagon rijdt achter de wagon ervoor en voor de wagon erachter. Of hij voorop of achteraan zit, hangt af van met welke wagon je hem vergelijkt.',
            'Denk aan een rij bij de kassa. Je staat voor de persoon achter je en achter de persoon voor je. Zeg je “ik sta voor”, dan is de vraag meteen: voor wie?',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'story',
          title: 'Een voorbeeld van begin tot eind',
          teach: [
            'Zet de keten op een rij en loop hem van input naar outcome. Waar een cijfer op orde is en het volgende niet, zit het probleem tussen die twee. Zo wijst de keten je de plek aan, in plaats van dat je bij het eindresultaat gaat gissen.',
          ],
          why: [
            'Een zwakke schakel laat het cijfer ervoor goed zien en het cijfer erna slecht. De overgang daartussen is de plek waar je het werk gaat bekijken.',
          ],
          simpler: [
            'Denk aan een waterleiding die thuis droog blijft. Je loopt langs de leiding en kijkt waar het water nog wel is en waar niet meer. Net voor de plek waar het stopt, zit de lek.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent junior Lean-consultant bij een netbeheerder. De regiomanager wil “tevreden klanten”. Je legt met de planner de keten naast elkaar.\n\nInput: de ploegen zijn ingepland, 100% van de week. Activiteit: de klussen worden uitgevoerd, 38 van de 40 gepland. Output: aansluitingen in bedrijf, maar slechts 22 van de 38. Outcome: klanttevredenheid zakt.\n\nDe eerste knik zit tussen klus uitgevoerd en aansluiting in bedrijf: de meter wordt pas weken na de klus geplaatst. Meer ploegen inplannen had niets opgelost.',
          },
          ask: ['r2', 'r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat cijfer loopt achter, dus daar kunnen we niets mee.” Maar achter ten opzichte van wat?',
      recall: [
        {
          q: 'Een onderdelenfabrikant telt dagelijks hoeveel goede onderdelen klaarstaan voor verzending. Waar in de keten van inzet naar effect zit dat cijfer?',
          options: ['Input, de grondstof die klaarligt', 'Activiteit, de pers die draait', 'Output, wat de lijn heeft opgeleverd', 'Outcome, de klant die opnieuw bestelt'],
          answer: 'Output, wat de lijn heeft opgeleverd',
          why: 'Goede onderdelen zijn wat het werk oplevert. Outcome is pas wat de klant ermee beleeft, en dat zie je niet in de verzendhal.',
        },
        {
          kind: 'best',
          q: 'Een teamleider noemt “klussen uitgevoerd” voorlopend, de manager noemt het achterlopend. Wat is de beste reactie?',
          options: [
            'De manager heeft gelijk: een uitgevoerde klus is al gebeurd en dus achterlopend',
            'De teamleider heeft gelijk: de klus is nog niet af voor de klant en dus voorlopend',
            'Het woord maakt niet uit, zolang het team naar het cijfer kijkt',
            'Vragen voor welk resultaat: voor aansluitingen in bedrijf loopt het voor',
          ],
          answer: 'Vragen voor welk resultaat: voor aansluitingen in bedrijf loopt het voor',
          close: 'De manager heeft gelijk: een uitgevoerde klus is al gebeurd en dus achterlopend',
          why: 'Beiden hebben gelijk voor een ander resultaat. Wie vraagt welk resultaat bedoeld is, haalt de ruzie weg. De manager heeft alleen gelijk ten opzichte van de ingeplande ploegen, en daar stuurt niemand op. Dat iets al gebeurd is, maakt het nog niet achterlopend.',
        },
        {
          q: 'Alle ploegen zijn ingepland en de klussen worden uitgevoerd, maar er komen weinig aansluitingen in bedrijf. Waar kijk je als eerste?',
          options: ['Naar de inplanning, want daar begint de keten en dus ook het probleem', 'Naar de stap tussen uitgevoerde klussen en aansluitingen in bedrijf', 'Naar de klanttevredenheid, want dat is het eindresultaat waar het om gaat', 'Naar het aantal ploegen, want daar hangt de capaciteit van af'],
          answer: 'Naar de stap tussen uitgevoerde klussen en aansluitingen in bedrijf',
          why: 'Het cijfer voor de knik is op orde en het cijfer erna niet, dus het probleem zit ertussen. Meer ploegen helpen niet als de klus zelf niet leidt tot een aansluiting.',
        },
        {
          q: 'Een fabriek heeft het magazijn vol goede onderdelen klaarliggen, en toch is de klant ontevreden over de leveringen. Welke uitleg past het best?',
          options: ['Output is goed, maar de klant ervaart ook levertijd en kwaliteit bij aankomst', 'De activiteit is onvoldoende, want er is te weinig geproduceerd voor de vraag', 'De input is verkeerd, want de grondstof was te goedkoop om goed te zijn', 'De outcome is al gemeten en kan daarom niet meer veranderd worden door het werk'],
          answer: 'Output is goed, maar de klant ervaart ook levertijd en kwaliteit bij aankomst',
          why: 'Goede onderdelen in het magazijn zijn output. De outcome ontstaat bij de klant: komt de order te laat of beschadigd aan, dan valt die tegen. Te weinig activiteit past niet bij een vol magazijn.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke stap uit de keten aan het voorbeeld van een netbeheerder.',
          kind: 'match',
          pairs: [
            ['Input', 'Ploegen en materiaal die zijn ingepland'],
            ['Activiteit', 'Klussen die zijn uitgevoerd'],
            ['Output', 'Aansluitingen die in bedrijf zijn'],
            ['Outcome', 'Klanten die tevreden zijn'],
          ],
          why: 'Van links naar rechts: wat je erin steekt, wat mensen doen, wat eruit komt en wat de klant ervan merkt.',
        },
        {
          q: 'Deze cijfers van een netbeheerder volgen elkaar op in het werk. Zet ze in de volgorde waarin ze gebeuren, van eerst naar laatst.',
          kind: 'order',
          items: ['Ploegen ingepland', 'Klussen uitgevoerd', 'Aansluitingen in bedrijf', 'Klanten tevreden'],
          why: 'Eerst worden ploegen ingepland, dan voeren ze klussen uit, daardoor komen aansluitingen in bedrijf en pas dan kan een klant tevreden zijn. Elk cijfer loopt voor op het cijfer erna.',
        },
        {
          q: 'Welke van deze cijfers van een fabriek zijn output? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Grondstof die op voorraad ligt',
            'Goede onderdelen die klaarstaan voor verzending',
            'Uren dat de pers heeft gedraaid',
            'Orders die klaar zijn om te vertrekken',
            'Klanten die opnieuw bestellen',
          ],
          answers: [
            'Goede onderdelen die klaarstaan voor verzending',
            'Orders die klaar zijn om te vertrekken',
          ],
          why: 'Output is wat de lijn oplevert. Grondstof is input, draaiuren zijn activiteit en klanten die terugkomen zijn outcome.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant. De plantmanager zegt dat het kernprobleem de klanttevredenheid is en wil “meer persuren”. Het team meet vooral persuren en goede onderdelen per dag.',
        ask: 'Wat doe je met de plantmanager en het team?',
        model: 'Ik zou de keten met het team op één A4 zetten: input, activiteit, output, outcome. Dan kijken we waar de cijfers uit de pas lopen. Als de persuren hoog zijn en de goede onderdelen goed, maar de klant klaagt over late leveringen, dan zit het probleem na de output. Meer persuren lost dat niet op.',
        rubric: [
          'Zet de keten op papier met de vier woorden',
          'Zoekt waar het ene cijfer op orde is en het volgende niet',
          'Trekt geen conclusie over meer persuren voordat die plek bekend is',
        ],
        pushback: {
          lines: [
            '“Klanttevredenheid zakt, dus we moeten meer produceren. Daar hoef je geen plaatje voor te maken.”',
            '“Persuren zijn het enige cijfer dat ik elke dag krijg. Daar stuur ik op.”',
          ],
          model: '“Dat klopt, en die cijfers blijven. Ik wil alleen kijken of meer persuren de klant bereikt. Leg ik de keten naast de cijfers, dan zien we in een uur waar het knikt. Zonder die plek bestel je misschien extra uren die niets oplossen.”',
          rubric: [
            'Erkent dat de persuren blijven',
            'Legt uit waarom de plek van de knik eerst nodig is',
            'Stelt een korte stap voor, zoals een uur met de keten',
          ],
        },
      },
      sayIt: 'Leg een planner in 60 seconden de vier stappen van input tot outcome uit, met een voorbeeld uit het eigen werk.',
      terms: [
        { term: 'Input', def: 'Wat je in het werk steekt, zoals ingeplande ploegen en materiaal.' },
        { term: 'Activiteit', def: 'Wat mensen doen met die input, zoals klussen uitvoeren.' },
        { term: 'Output', def: 'Wat het werk oplevert, zoals aansluitingen die in bedrijf zijn.' },
        { term: 'Outcome', def: 'Het effect bij de klant of de organisatie, zoals tevreden klanten.' },
      ],
    },
    {
      id: 'perf.kpis.findlead',
      gist: 'Werk terug vanaf het resultaat, kies een cijfer eerder in de keten dat het team deze week kan bewegen, en schrijf het op.',
      title: 'Een voorlopend cijfer vinden',
      pre: [
        {
          q: 'Een netbeheerder wil minder klachten over uitgestelde klussen. Welk cijfer kan een ploeg het beste elke week volgen als voorlopend cijfer?',
          options: ['Aantal klachten over uitgestelde klussen, per maand door de klantenservice geteld', 'Aandeel klussen met materiaal dat twee dagen voor de start klaarligt', 'Tevredenheid van klanten over de aansluiting, per kwartaal gemeten', 'Aantal klussen dat vorige maand is uitgesteld, uit het maandrapport'],
          answer: 'Aandeel klussen met materiaal dat twee dagen voor de start klaarligt',
          why: 'Ontbrekend materiaal leidt later tot uitgestelde klussen, en de ploeg kan het deze week beïnvloeden. De andere drie zijn resultaten achteraf.',
        },
      ],
      parts: [
        {
          id: 'sort',
          title: 'Een lijst sorteren',
          teach: [
            'Een fabriek heeft een lijst van tien cijfers. Zet ze eerst in de keten: input, activiteit, output, outcome. Dat is sorteren, geen oordeel. Vaak zie je dan dat de meeste cijfers rond de activiteit en de output liggen, en dat er weinig staat vóór de plek waar het probleem ontstaat.',
            'Voorbeeld voor een persenlijn: grondstof tijdig besteld is input, persen gedraaid is activiteit, goede onderdelen klaar is output, order op tijd afgeleverd is outcome. Een voorlopend cijfer voor de levering zoek je links van de levering.',
          ],
          why: [
            'Pas als de cijfers op een rij staan, zie je welke ontbreken. Een lijst zonder volgorde verbergt dat.',
            'Wat links staat, kun je vroeger bijsturen. Wat rechts staat, meet alleen wat er al gebeurd is.',
          ],
          simpler: [
            'Denk aan een stapel boodschappen die je thuis op de plank zet. Eerst sorteer je ze per soort, dan zie je wat er ontbreekt. Zo werkt sorteren van cijfers: je ziet eerst wat er is.',
            'Denk aan een rivier. Wat stroomopwaarts gebeurt, kun je nog bijsturen, wat stroomafwaarts ligt, is al voorbij. Zo ver naar links je kijkt, zo vroeger kun je ingrijpen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'back',
          title: 'Terugwerken vanaf het resultaat',
          teach: [
            'Terugwerken begint bij het resultaat dat achterloopt, zoals te late leveringen. Vraag: wat moet er eerder in het werk goed gaan voordat dit gebeurt? Noem er een paar. Voor leveringen: materiaal klaar, persen die niet stilstaan, een planning die klopt. Elk antwoord is een kandidaat voor een voorlopend cijfer.',
            'Drie kandidaten die je vaak tegenkomt. Materiaal klaar twee dagen voor de start. Preventief onderhoud op tijd gedaan: gepland onderhoud voordat iets kapotgaat. De leeftijd van de open werkvoorraad: hoe lang aanvragen al wachten. Of ze bij jou werken, toets je later; eerst verzamel je kandidaten.',
          ],
          why: [
            'De vraag “wat moet eerder goed gaan” dwingt je naar de oorzaak te kijken in plaats van naar nog een eindcijfer.',
            'Een kandidaat is nog geen bewijs. Door er meer dan één te verzamelen, kun je later de beste kiezen.',
          ],
          simpler: [
            'Denk aan een lekke fietsband. Je vraagt niet hoe plat de band is, maar wat er eerder misging: een scherp steentje, een slecht ventiel, te weinig lucht. Elk antwoord is iets om te controleren.',
            'Denk aan een arts die naar een koorts kijkt. De temperatuur is het resultaat. De arts zoekt wat eerder gebeurde: een infectie, een wond. Zo zoek jij naar wat eerder in het werk gebeurt.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'week',
          title: 'Wat het team deze week kan',
          teach: [
            'Een goed voorlopend cijfer is beïnvloedbaar: het team kan het deze week bewegen. Toets elke kandidaat: kunnen wij hier deze week iets aan doen? Het aandeel klussen met materiaal klaar kan de planner deze week verhogen. De klanttevredenheid per kwartaal niet.',
            'Het lezen van het cijfer blijft eenvoudig. Een ploeg plant 20 klussen. Bij 15 ligt het materiaal twee dagen vooraf klaar: dat is 75%. Vergelijk dit met de week ervoor. Is het gestegen, gelijk of gedaald? Meer reken je niet; het gaat om de richting en de reden.',
          ],
          why: [
            'Een cijfer dat een team niet kan bewegen, is een rapportagecijfer. Het levert dan geen actie op deze week.',
            'Een eenvoudig aandeel is voor iedereen te volgen, op een bord of een telefoon. Wie de rekensom ingewikkeld maakt, krijgt discussie over de rekensom in plaats van over het werk.',
          ],
          simpler: [
            'Denk aan een thermostaat. Je kunt de verwarming zelf hoger zetten, maar niet het weer. Een cijfer dat je alleen kunt aanschouwen, helpt niet; een cijfer dat je kunt bijsturen wel.',
            'Denk aan het bijhouden van je stappen op een horloge. Je kijkt of het meer of minder is dan gisteren, niet naar een formule. Een voorlopend cijfer lees je net zo: gestegen, gelijk of gedaald.',
          ],
          ask: ['r2', 'r3', 'c2'],
        },
        {
          id: 'write',
          title: 'Een voorlopend cijfer opschrijven',
          teach: [
            'Schrijf het gekozen cijfer op in vier regels: waarvoor het voorloopt, wat er telt, per welke periode en wie eigenaar is. Voorbeeld: voor leverbetrouwbaarheid, het aandeel orders dat met al het materiaal wordt vrijgegeven, per week, eigenaar de planner.',
            'Dan pas vraag je: wat doen we als het daalt? Het hoort bij het cijfer een actie te geven, zoals materiaal navragen. Zonder actie is het alleen nog een cijfer. De KPI-kaart komt later in deze module.',
          ],
          why: [
            'Zonder opgeschreven regels meten twee mensen hetzelfde cijfer verschillend. Een eigenaar zorgt dat iemand ernaar kijkt.',
            'Een cijfer dat nergens toe leidt, wordt na een paar weken niet meer bekeken. De actie maakt van een getal een stuurcijfer.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje dat je anderen meegeeft. Staat er “iets lekkers”, dan komt iedereen met iets anders terug. Staat er “een pak koffie”, dan weet iedereen wat gehaald moet worden.',
            'Denk aan een rookmelder. Het alarm is pas nuttig als iemand weet wat te doen als hij afgaat. Zo hoort bij een cijfer een afgesproken eerste stap.',
          ],
          example: {
            kind: 'worked',
            text: 'Je bent junior Lean-consultant bij een onderdelenfabrikant. Leverbetrouwbaarheid is 88%, doel 95%. Met de planner werk je terug: te late orders hadden vaak materiaal dat pas laat binnenkwam.\n\nKandidaat: het aandeel orders dat met al het materiaal wordt vrijgegeven. Je schrijft op: waarvoor, voor leverbetrouwbaarheid. Wat telt, per week, orders vrijgegeven met al het materiaal gedeeld door alle vrijgegeven orders. Eigenaar: de planner. Actie bij daling: materiaal nabestellen en de leverancier bellen.\n\nHet team ziet dit deze week al.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “We meten de uitkomst al maandelijks. Wat kunnen we eerder zien?”',
      recall: [
        {
          q: 'Een fabriek levert te laat als de pers stilvalt. De onderhoudsmanager noemt “uren storing aan de pers per maand” voorlopend voor leverbetrouwbaarheid en wil de ploeg erop laten sturen. Wat zeg je?',
          options: ['Nee, storingsuren zijn een resultaat van de pers en dus niet voorlopend', 'Ja, en omdat het voorloopt, is het meteen een goed stuurcijfer', 'Het loopt voor op leveren, maar volgt zelf op onderhoud; kijk een stap eerder', 'Nee, want een voorlopend cijfer moet een input zijn, en dat is het niet'],
          answer: 'Het loopt voor op leveren, maar volgt zelf op onderhoud; kijk een stap eerder',
          why: 'Storingen komen vóór de late levering, dus voor leveren lopen ze voor. Maar ze volgen zelf op onderhoud dat ontbrak, en de ploeg kan ze niet deze week omlaag zetten. Preventief onderhoud op tijd ligt een stap eerder en is wel te sturen. Een voorlopend cijfer hoeft geen input te zijn.',
        },
        {
          q: 'Te late leveringen zijn je resultaat. Welke vraag helpt het eerst om een voorlopend cijfer te vinden?',
          options: ['Wie heeft vorige maand de meeste orders te laat afgeleverd?', 'Hoe kunnen we de leverbetrouwbaarheid vaker meten dan maandelijks?', 'Welk cijfer staat het hoogst op het dashboard van de directie?', 'Wat moet eerder goed gaan voordat een order op tijd klaar is?'],
          answer: 'Wat moet eerder goed gaan voordat een order op tijd klaar is?',
          why: 'Terugwerken vanaf het resultaat levert kandidaten op die eerder in de keten zitten. De andere vragen blijven bij het resultaat zelf of bij een schuldige.',
        },
        {
          q: 'Een ploeg plant 20 klussen per week. Bij 15 ligt het materiaal twee dagen voor de start klaar. Welk aandeel is dat, in procenten?',
          number: 75,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel de klussen met materiaal klaar door alle geplande klussen.',
          why: '15 gedeeld door 20 is 0,75, dus 75%. Vergelijk dat met vorige week om te zien of het stijgt.',
        },
        {
          kind: 'best',
          q: 'Een ploeg wil een voorlopend cijfer voor de doorlooptijd van haar klussen, dat ze deze week kan bewegen. Welk past het beste?',
          options: [
            'Klussen die op de geplande dag starten, in een maandrapport bekeken',
            'Klachten van klanten over uitgestelde klussen, per kwartaal geteld',
            'De leeftijd van de open klussen, elke maandag op het bord bekeken',
            'Omzet per maand uit de klussen die zijn afgerond',
          ],
          answer: 'De leeftijd van de open klussen, elke maandag op het bord bekeken',
          close: 'Klussen die op de geplande dag starten, in een maandrapport bekeken',
          why: 'Beide liggen vóór de doorlooptijd. De leeftijd van open klussen ziet de ploeg elke week en kan ze deze week verlagen. Starten op de geplande dag is ook een goed cijfer, maar in een maandrapport komt het te laat om deze week bij te sturen; wekelijks bekeken zou het even goed zijn.',
        },
        {
          q: 'Je schrijft een voorlopend cijfer op. Welke omschrijving is bruikbaar voor het team?',
          options: ['Aandeel klussen met al het materiaal klaar vóór de start, per week, eigenaar de planner', 'Een score voor hoe goed klussen zijn voorbereid, door de planner naar eigen inzicht gegeven', 'Hoe goed het materiaal beschikbaar is, zoals het team dat aan het eind van de week ervaart', 'De tevredenheid van de ploeg over de planning, op vrijdag kort gevraagd'],
          answer: 'Aandeel klussen met al het materiaal klaar vóór de start, per week, eigenaar de planner',
          why: 'Het zegt wat meetelt, per welke periode en wie eigenaar is. De andere omschrijvingen laten ruimte voor een eigen oordeel, waardoor twee mensen verschillend meten.',
        },
      ],
      practice: [
        {
          q: 'Deze cijfers van een persenlijn volgen elkaar op in het werk. Zet ze in de volgorde waarin ze gebeuren, van eerst naar laatst.',
          kind: 'order',
          items: ['Grondstof tijdig besteld', 'Persen gedraaid', 'Goede onderdelen klaar', 'Order op tijd afgeleverd'],
          why: 'Zonder grondstof draaien de persen niet, het draaien levert goede onderdelen op en pas daarna kan de order op tijd weg. Zo loopt elk cijfer voor op het volgende.',
        },
        {
          q: 'Koppel elk resultaat aan een voorlopend cijfer dat erbij past.',
          kind: 'match',
          pairs: [
            ['Storingsuren van de pers', 'Onderhoudsbeurten die op tijd zijn gedaan'],
            ['Leverbetrouwbaarheid', 'Orders vrijgegeven met het materiaal erbij'],
            ['Doorlooptijd van een aansluiting', 'Leeftijd van de oudste open aanvragen'],
            ['Klachten over uitgestelde klussen', 'Klussen die op de geplande dag starten'],
          ],
          why: 'Elk voorlopend cijfer ligt eerder in de keten dan zijn resultaat en kan het team deze week beïnvloeden.',
        },
        {
          q: 'Waaraan moet een voorlopend cijfer voor een team voldoen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het staat al jaren in het jaarverslag',
            'Het team kan het deze week bewegen',
            'Het komt uit een kwartaalrapport van de directie',
            'Het staat eerder in de keten dan het resultaat',
            'Het team bekijkt de ontwikkeling wekelijks',
          ],
          answers: [
            'Het team kan het deze week bewegen',
            'Het staat eerder in de keten dan het resultaat',
            'Het team bekijkt de ontwikkeling wekelijks',
          ],
          why: 'Een voorlopend cijfer ligt eerder in de keten, is te bewegen en wordt bekeken. Of het al jaren in een rapport staat, zegt daar niets over.',
        },
        {
          q: 'Zet de stappen om een voorlopend cijfer te vinden en op te schrijven in de goede volgorde.',
          kind: 'order',
          items: ['Het resultaat noemen waar het op moet lopen', 'Een kandidaat kiezen die het team kan bewegen', 'Opschrijven wat meetelt en per welke periode', 'Een eigenaar en een actie bij daling noemen'],
          why: 'Eerst het resultaat, dan de kandidaat, dan de omschrijving en tot slot wie ernaar kijkt en wat er gebeurt.',
        },
      ],
      situation: {
        scene: 'Je zit bij een netbeheerder. Het team ziet maandelijks dat de doorlooptijd van nieuwe aansluitingen te lang is. De teamleider vraagt: “Wat kunnen we eerder zien?”',
        ask: 'Wat doe je, in welke stappen?',
        model: 'Ik werk terug vanaf de doorlooptijd met het team: welke stap moet eerder goed gaan? Dat levert bijvoorbeeld de leeftijd van open aanvragen en het aandeel klussen met materiaal klaar op. Daarvan kies ik het cijfer dat de ploeg deze week kan bewegen, schrijf ik op wat meetelt en wie eigenaar is, en spreek ik een eerste actie af bij een daling.',
        rubric: [
          'Begint bij het resultaat en vraagt wat eerder goed moet gaan',
          'Kiest een cijfer dat het team deze week kan bewegen',
          'Schrijft op wat meetelt, wie eigenaar is en welke actie volgt',
        ],
        pushback: {
          lines: [
            '“We hebben al genoeg cijfers. Waarom nog een?”',
            '“Hoe weten we dat dit cijfer echt iets met de doorlooptijd te maken heeft?”',
          ],
          model: '“Het is een kandidaat, geen zekerheid. Daarom beginnen we met één cijfer en een toets over een paar weken. En we halen er een cijfer af waar niemand op handelt, zodat het totaal gelijk blijft.”',
          rubric: [
            'Erkent dat het nog een kandidaat is',
            'Stelt een toets over een aantal weken voor',
            'Houdt het aantal cijfers beperkt',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit hoe je van een resultaat dat achterloopt komt tot een voorlopend cijfer dat het team deze week kan bewegen.',
      terms: [
        { term: 'Terugwerken', def: 'Vanaf het resultaat vragen wat er eerder in het werk goed moet gaan, om kandidaten voor een voorlopend cijfer te vinden.' },
        { term: 'Beïnvloedbaar', def: 'Een cijfer dat het team zelf deze week kan bewegen.' },
        { term: 'Werkvoorraad', def: 'Het werk dat is aangevraagd en nog niet af is; de leeftijd ervan zegt hoe lang iets wacht.' },
      ],
    },
    {
      id: 'perf.kpis.predict',
      gist: 'Behoud een voorlopend cijfer alleen als het in handen van het team ligt en het resultaat echt beweegt; toets dat met lijnen en vertraging.',
      title: 'Voorspelt het echt?',
      pre: [
        {
          q: 'Een planner stelt het aantal gehouden planningsoverleggen voor als voorlopend cijfer voor leverbetrouwbaarheid. De ploeg bepaalt dat cijfer volledig zelf. Wat is het grootste risico?',
          options: ['Het aantal kan omhoog gaan terwijl de leverbetrouwbaarheid gelijk blijft', 'Het overleg kost de ploeg meer tijd dan het cijfer oplevert', 'Het cijfer is lastig te tellen, omdat overleggen vaak niet worden vastgelegd', 'Het cijfer meet het resultaat te laat om er nog op bij te sturen'],
          answer: 'Het aantal kan omhoog gaan terwijl de leverbetrouwbaarheid gelijk blijft',
          why: 'Wat een team makkelijk kan bewegen, voorspelt vaak weinig. Overleggen houden is een activiteit die kan stijgen zonder effect op de levering. Tijd en registratie zijn op te lossen; een cijfer dat niets voorspelt niet.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee eisen aan een voorlopend cijfer',
          teach: [
            'Een voorlopend cijfer moet aan twee eisen voldoen. Het ligt in de handen van het team: zij kunnen het deze week bewegen. En het is voorspellend: stijgt het, dan volgt het resultaat later. Mist één eis, dan houd je een bordcijfer over.',
            'De twee eisen trekken aan elkaar. Wat een team makkelijk kan bewegen, zoals het aantal gehouden overleggen, voorspelt vaak weinig. Wat veel voorspelt, zoals de leverbetrouwbaarheid van een leverancier, ligt niet in de handen van het team. Kies daarom het cijfer dat zo dicht mogelijk bij het resultaat ligt en dat het team nog zelf kan bewegen.',
          ],
          why: [
            'Een cijfer dat het team niet kan bewegen levert geen actie op. Een cijfer dat het resultaat niet beweegt, levert acties op die niets doen.',
            'Wat makkelijk te halen is, wordt vooral gehaald. Daarom zegt een cijfer dat altijd groen is zelden iets over het resultaat.',
          ],
          simpler: [
            'Denk aan een stuur en een motor. Het stuur kun je zelf bewegen, maar het zegt niets over hoe snel je gaat. De motor bepaalt de snelheid, maar die heb je niet altijd in de hand. Je zoekt beide.',
            'Denk aan het aantal pennen op je bureau. Dat kun je makkelijk verhogen, maar je werk wordt er niet beter van. Wat gemakkelijk te veranderen is, hoeft dus nog niets te voorspellen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'lines',
          title: 'Twee lijnen naast elkaar',
          teach: [
            'Of een cijfer echt voorspelt, toets je met data die er al is. Zet het voorlopende cijfer en het resultaat per week in één grafiek onder elkaar, over minstens een kwartaal. Kijk: gaat de ene lijn omhoog, volgt dan de andere? Je rekent niets uit, je leest.',
            'Lees voorzichtig en kijk naar alle weken, ook die waarin het tegenviel. Bewegen twee lijnen samen, dan is dat een aanwijzing en geen bewijs: een derde oorzaak kan beide sturen. Vraag aan de ploeg waarom het zou werken. Is er geen verhaal bij, dan blijf je sceptisch.',
          ],
          why: [
            'Het team heeft de data al, dus de toets kost geen nieuw onderzoek. Twee lijnen onder elkaar zijn in een minuut te lezen.',
            'Samenvallen is niet hetzelfde als oorzaak. Een verhaal over hoe het werkt maakt van toeval een verklaring die je kunt toetsen.',
          ],
          simpler: [
            'Denk aan ijsverkoop en zonnebrand. Beide stijgen in de zomer, maar het ijs veroorzaakt de zonnebrand niet. De zon staat achter allebei. Zo kan een derde oorzaak twee lijnen laten samenlopen.',
            'Denk aan twee wandelaars die dezelfde kant op lopen. Dat zegt nog niet dat de een de ander volgt. Je moet weten waarom: kennen ze elkaar, of lopen ze toevallig dezelfde route?',
          ],
          pictures: [
            {
              id: 'perf.kpis.twolines',
              alt: 'Twee wekelijkse lijnen onder elkaar: het voorlopende cijfer stijgt eerst, het resultaat stijgt een paar weken later in dezelfde vorm.',
            },
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'delay',
          title: 'De vertraging',
          teach: [
            'Een voorlopend cijfer werkt niet meteen door. Materiaal dat deze week op tijd klaarligt, geeft pas na twee tot drie weken betere leveringen, omdat de orders nog door de fabriek moeten. Schuif de lijn in gedachten die weken op: valt hij dan samen met het resultaat? Zo toets je de verwachte vertraging tussen twee lijnen.',
            'Schat de vertraging eerst uit het proces, niet uit de grafiek. Zoek je alleen in de grafiek, dan vind je altijd wel een verschuiving die past, ook door toeval. Zeg vooraf: ik verwacht drie weken, en toets dat.',
          ],
          why: [
            'Een order heeft tijd nodig om door het werk te lopen. Wie dezelfde week vergelijkt, kijkt naar het verkeerde moment.',
            'Wie zoekt tot iets past, vindt altijd iets. Een verwachting die vooraf is opgeschreven kan ook fout blijken, en dat maakt de toets eerlijk.',
          ],
          simpler: [
            'Denk aan het zaaien van een tuin. Je ziet pas weken later de planten. Wie de volgende dag naar de grond kijkt en niets ziet, concludeert onterecht dat zaaien niet werkt.',
            'Denk aan een bus die in een dorp aankomt. Je kijkt niet naar de aankomsttijd van vorige week, maar naar het vertrek van toen plus de reistijd. De reistijd is hier de vertraging.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'apart',
          title: 'Als de lijnen niet samen bewegen',
          teach: [
            'Bewegen de lijnen niet samen, zoek dan eerst de reden voordat je het cijfer schrapt. Drie bekende redenen: de vertraging is veel langer dan je data. Twee oorzaken werken tegelijk, de leverancier verslechtert terwijl het team verbetert. Of het resultaat blijft groen omdat er een buffer is, zoals voorraad.',
            'Kies dan bewust: het cijfer houden en de toets verlengen, de omschrijving aanpassen, of het schrappen en zeggen waarom. Een cijfer dat niets voorspelt blijft niet staan omdat het ooit goed leek.',
          ],
          why: [
            'Een lijn die niet meebeweegt zegt niet altijd dat het cijfer niets doet. Eerst uitsluiten wat de toets verstoort.',
            'Een cijfer dat blijft staan zonder reden, kost aandacht van het team en geeft schijnzekerheid. Een besluit met reden kun je later herzien.',
          ],
          simpler: [
            'Denk aan een verwarming die aan staat terwijl het koud blijft. Misschien staat het raam open of is het huis erg groot. Je schroeft de verwarming niet weg voordat je dat hebt gecontroleerd.',
            'Denk aan een plant die water krijgt maar niet groeit. Ligt het aan het water, het licht of de pot? Eerst de reden zoeken, dan beslissen of je het water laat staan.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een netbeheerder. Sinds twaalf weken volgen de ploegen het aandeel klussen met materiaal twee dagen voor de start klaar. Dat steeg van 60% naar 85%. De doorlooptijd van aansluitingen, gemiddeld tien weken, bleef gelijk. De teamleider wil het cijfer schrappen.',
            ask: 'Wat onderzoek je eerst, en wat adviseer je?',
            reveal: 'Eerst de vertraging: een aansluiting duurt gemiddeld tien weken, dus na twaalf weken kunnen alleen de eerste weken van de verbetering al doorwerken. Dat is te kort voor een oordeel. Dan een tweede oorzaak: wacht een aansluiting vooral op een vergunning of netcapaciteit, dan helpt materiaal weinig.\n\nAdvies: houd het cijfer, leg een toets vast na twintig weken, en zoek uit welke stap de doorlooptijd echt bepaalt. Schrappen kan daarna nog.',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Het cijfer is groen, maar de uitkomst beweegt niet. Waarom houden we het?”',
      recall: [
        {
          kind: 'best',
          q: 'Een ploeg zoekt een voorlopend cijfer voor leverbetrouwbaarheid. Kandidaat één: het aantal gehouden overleggen, dat de ploeg zelf bepaalt. Kandidaat twee: het aandeel orders dat met materiaal erbij wordt vrijgegeven, dat planner en inkoop samen sturen. Welke is de beste keuze?',
          options: [
            'Het aantal gehouden overleggen, want de ploeg heeft het helemaal zelf in handen',
            'Beide in één samengesteld cijfer, zodat de ploeg geen invalshoek hoeft te missen',
            'Het aandeel orders met materiaal erbij, ook al sturen planner en inkoop het samen',
            'Geen van beide, want voorlopende cijfers zijn te onzeker om op te sturen',
          ],
          answer: 'Het aandeel orders met materiaal erbij, ook al sturen planner en inkoop het samen',
          close: 'Het aantal gehouden overleggen, want de ploeg heeft het helemaal zelf in handen',
          why: 'Het materiaalcijfer beweegt de levering echt, en samen sturen is te regelen. Het overlegcijfer is makkelijk, maar kan stijgen zonder effect; het wint alleen als bewezen is dat overleg de levering verbetert.',
        },
        {
          q: 'Een weekgrafiek van twaalf weken laat zien dat het voorlopende cijfer en de leverbetrouwbaarheid samen stijgen. De teamleider zegt: “Dus het werkt.” Wat zeg jij?',
          options: ['Het is bewezen, want beide lijnen stijgen al twaalf weken lang samen', 'Het is een aanwijzing; ik vraag waarom het zou werken en wacht meer weken af', 'Het is toeval, want twaalf weken zijn te weinig om uit een grafiek iets te halen', 'Het zegt niets, want met een grafiek van twee lijnen kun je geen oorzaak tonen'],
          answer: 'Het is een aanwijzing; ik vraag waarom het zou werken en wacht meer weken af',
          why: 'Samen bewegen is een aanwijzing, geen bewijs, en een verklaring maakt het toetsbaar. Toeval uitroepen of alles afwijzen gaat te ver.',
        },
        {
          q: 'De doorlooptijd van een aansluiting is gemiddeld tien weken. Je volgt sinds zes weken een voorlopend cijfer dat verbetert, maar de doorlooptijd bleef gelijk. Wat concludeer je?',
          options: ['Het cijfer voorspelt niet en kan van het bord, want het resultaat is niet veranderd', 'Het resultaat is verkeerd gemeten, want na zes weken moet er al iets te zien zijn', 'Het cijfer is te traag; kies er een dat in dezelfde week meebeweegt', 'Het is te vroeg: de vertraging is langer dan de zes weken die je hebt gevolgd'],
          answer: 'Het is te vroeg: de vertraging is langer dan de zes weken die je hebt gevolgd',
          why: 'Bij een verwachte vertraging van tien weken kan zes weken niets laten zien. Schrappen op dit moment haalt een cijfer weg dat misschien werkt. Een cijfer dat in dezelfde week meebeweegt, ligt meestal te dicht bij het resultaat om nog bij te sturen.',
        },
        {
          kind: 'best',
          q: 'Het voorlopende cijfer stijgt al twintig weken, de leverbetrouwbaarheid blijft op 95%, de doelwaarde. De directeur vraagt of het cijfer weg kan. Wat is het beste antwoord?',
          options: [
            'Schrappen, want het resultaat zit al op doel en het cijfer kost aandacht',
            'Eerst nagaan of een buffer, zoals voorraad, het resultaat groen houdt',
            'Het doel verhogen, zodat het cijfer weer iets zegt',
            'Laten staan zonder uitzoeken, want een groen cijfer hoeft geen aandacht',
          ],
          answer: 'Eerst nagaan of een buffer, zoals voorraad, het resultaat groen houdt',
          close: 'Schrappen, want het resultaat zit al op doel en het cijfer kost aandacht',
          why: 'Een buffer kan het resultaat verbergen tot de voorraad op is; dan waarschuwt het voorlopende cijfer. Schrappen kan wel als er geen buffer is en het cijfer nooit iets liet zien.',
        },
        {
          q: 'Je team verbetert het voorlopende cijfer, maar tegelijk verslechtert een leverancier. De resultaatlijn blijft vlak. Welke verklaring past het best?',
          options: ['Twee oorzaken werken tegelijk en heffen elkaar op', 'Het cijfer werkt niet en moet van het bord', 'Het team is het cijfer anders gaan tellen, zodat het beter lijkt', 'Het resultaat wordt te grof gemeten om iets te zien'],
          answer: 'Twee oorzaken werken tegelijk en heffen elkaar op',
          why: 'Het team verbetert, de leverancier verslechtert en het netto effect is vlak. Het cijfer hoeft dus niet te falen. Neem eerst de tweede oorzaak mee, voordat je aan het cijfer of de meting twijfelt.',
        },
      ],
      practice: [
        {
          q: 'Een voorlopend cijfer moet het resultaat echt voorspellen én het team moet het zelf kunnen bewegen. Wat is er per cijfer aan de hand?',
          kind: 'match',
          pairs: [
            ['Overleggen die de ploeg houdt', 'Makkelijk te bewegen, voorspelt weinig'],
            ['Betrouwbaarheid van de leverancier', 'Voorspelt veel, maar buiten de handen van het team'],
            ['Materiaal klaar vóór de start', 'Voldoet aan beide, na toetsing'],
            ['Tevredenheid per kwartaal', 'Is een resultaat en komt te laat'],
          ],
          why: 'Elk cijfer wordt langs de twee eisen gelegd: in de handen van het team en beweegt het resultaat echt.',
        },
        {
          q: 'Je wilt weten of een voorlopend cijfer van een ploeg het resultaat voorspelt. Je doet dat met twee lijnen in een grafiek. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Beide cijfers per week verzamelen', 'Ze onder elkaar in één grafiek zetten', 'Kijken of de lijnen samen bewegen', 'De ploeg vragen wat het gevonden verband kan verklaren'],
          why: 'Zonder cijfers per week is er niets te tekenen, pas in de grafiek zie je of ze samen bewegen, en dan vraag je naar de verklaring. Die maakt van een aanwijzing iets wat je kunt toetsen.',
        },
        {
          q: 'Je zet een voorlopend cijfer, dat eerder hoort te bewegen dan het resultaat, met de leverbetrouwbaarheid in één grafiek. Je verwacht dat de levering ongeveer twee weken later meebeweegt. Wat hoort bij een eerlijke toets? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je schat de vertraging eerst uit hoe het werk loopt',
            'Je schuift de lijn tot hij past en noemt dat dan de vertraging',
            'Je noemt vooraf hoeveel weken je verwacht',
            'Je kijkt ook naar weken waarin het resultaat tegenviel',
            'Een kort stuk van drie weken is genoeg voor een zeker oordeel',
          ],
          answers: [
            'Je schat de vertraging eerst uit hoe het werk loopt',
            'Je noemt vooraf hoeveel weken je verwacht',
            'Je kijkt ook naar weken waarin het resultaat tegenviel',
          ],
          why: 'Een vertraging die je vooraf uit het werk schat, kan fout blijken en maakt de toets eerlijk. Ook slechte weken horen erbij. Schuiven tot het past vindt altijd iets, en drie weken is te kort.',
        },
      ],
      situation: {
        scene: 'Je zit bij een onderdelenfabrikant. Het team volgt sinds acht weken het aandeel orders dat met al het materiaal wordt vrijgegeven. Leverbetrouwbaarheid is gelijk gebleven. De plantmanager zegt: “Dit cijfer doet niets.”',
        ask: 'Wat zeg je, en wat stel je voor?',
        model: 'Ik vraag eerst welke vertraging we verwachten: orders hebben ongeveer vier weken doorlooptijd, dus acht weken is ruim genoeg om een eerste beweging te zien. Ik leg de twee lijnen per week onder elkaar en kijk of de ene de andere volgt. Volgt hij niet, dan zoek ik een tweede oorzaak, zoals een leverancier. Pas daarna besluit ik of het cijfer blijft.',
        rubric: [
          'Noemt de verwachte vertraging en toetst die vooraf',
          'Legt de twee lijnen naast elkaar',
          'Zoekt een tweede oorzaak voordat het cijfer wordt geschrapt',
        ],
        pushback: {
          lines: [
            '“Acht weken is genoeg. Ik heb geen tijd voor nog een toets.”',
            '“De ploeg doet er toch al alles aan. Waarom nog een grafiek?”',
          ],
          model: '“Ik snap dat u snel wilt weten of het werkt. De grafiek kost een uur en voorkomt dat we een cijfer schrappen dat misschien werkt, of houden dat niets doet. Dan beslissen we met een reden.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Houdt de toets klein, een uur',
            'Koppelt de toets aan een besluit met reden',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit hoe je toetst of een voorlopend cijfer het resultaat echt voorspelt, met twee lijnen en een vertraging.',
      terms: [
        { term: 'Voorspellend', def: 'Een voorlopend cijfer dat het resultaat later echt beweegt, en niet alleen tegelijk toevallig meebeweegt.' },
        { term: 'Vertraging tussen twee lijnen', def: 'De weken die tussen een beweging van het voorlopende cijfer en het resultaat zitten.' },
        { term: 'Bordcijfer', def: 'Een cijfer op het bord dat een van de twee eisen mist: het team kan het niet bewegen, of het beweegt het resultaat niet.' },
      ],
    },
    {
      id: 'perf.kpis.activity',
      gist: 'Een tellende activiteit voorspelt pas als ze het werk verandert; wees eerlijk over uitkomsten die te traag zijn en stel de vragen die geloofwaardig maken.',
      title: 'Activiteit is nog geen voorspeller',
      pre: [
        {
          q: 'Een bedrijf telt maandelijks de gehouden toolboxbijeenkomsten over veiligheid en noemt dat een voorlopend cijfer voor minder ongevallen. Het aantal stijgt, de ongevallen niet. Wat is de meest waarschijnlijke reden?',
          options: ['Ongevallen zijn te zeldzaam om er iets over te kunnen zeggen', 'De bijeenkomsten worden te vroeg in de maand gehouden om nog te werken', 'Het cijfer telt wat er gedaan is, niet of het gedrag verandert', 'Het cijfer wordt door te weinig mensen bekeken om er iets mee te doen'],
          answer: 'Het cijfer telt wat er gedaan is, niet of het gedrag verandert',
          why: 'Een bijeenkomst houden is een activiteit. Zonder verandering in het werk kan het aantal stijgen en blijven de ongevallen gelijk.',
        },
      ],
      parts: [
        {
          id: 'count',
          title: 'Tellen wat er gedaan is',
          teach: [
            'Veel “voorlopende” cijfers zijn activiteitentellers: gehouden toolboxen, uitgevoerde audits, afgeronde trainingen. Ze zijn makkelijk te halen, dus mensen leren ze vullen. Het cijfer wordt groen terwijl het werk gelijk blijft. Een activiteit voorspelt pas als ze het gedrag of de situatie verandert.',
            'Test het met de vraag: als dit cijfer op doel zit, wat is er dan anders in het werk? Kan niemand dat zeggen, dan is het een activiteitenteller. Dit staat bekend als de wet van Goodhart. De bekende zin “als een maat een doel wordt, is het geen goede maat meer” is van antropoloog Marilyn Strathern (1997). Econoom Charles Goodhart schreef in 1975 dat een statistisch verband instort zodra je erop gaat sturen. Bij gedrag kom je hierop terug.',
          ],
          why: [
            'Wat makkelijk te halen is, wordt gehaald. Zo meet het cijfer vooral de moeite om het te vullen en niet of het werk beter is.',
            'De vraag naar wat er anders is dwingt je een verband te beschrijven tussen de activiteit en het resultaat. Zonder dat verband is het cijfer niets meer dan een telling.',
          ],
          simpler: [
            'Denk aan een school die telt hoeveel huiswerk is uitgedeeld. Het aantal kan steeds hoger worden terwijl niemand iets leert. Pas als de leerlingen beter worden, zegt het iets.',
            'Denk aan een sportschool die telt hoeveel leden binnenkomen. De drukte kan groot zijn terwijl niemand sterker wordt. Binnenkomen is activiteit, sterker worden is het effect.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'slow',
          title: 'Uitkomsten die te traag zijn',
          teach: [
            'Sommige uitkomsten komen te laat om mee te sturen. Veiligheid: een zwaar ongeval is zeldzaam en komt achteraf. Klantloyaliteit: die zie je pas jaren later. Een net dat over tien jaar nog houdt: daar kun je niet op wachten. Wachten op het resultaat is dan geen optie.',
            'Gebruik dan twee soorten cijfers naast elkaar. De Britse toezichthouder HSE adviseert in zijn gids voor procesveiligheid (HSG254, 2006) bij elk belangrijk risicobeheersingssysteem een voorlopend én een achterlopend cijfer: dubbele zekerheid. Het voorlopende cijfer laat zien of de maatregel wordt uitgevoerd zoals bedoeld, zoals inspecties op tijd. Het achterlopende telt waar de maatregel faalde, ook bij bijna-ongevallen. Je wacht dus niet op het zware ongeval.',
          ],
          why: [
            'Als het resultaat te traag komt, blijft er niets over om bij te sturen. Dan is een voorlopend cijfer het enige dat je op tijd kunt zien.',
            'Het cijfer “inspecties op tijd” is zelf ook een telling van activiteit. Het achterlopende cijfer ernaast laat zien of die activiteit de fouten echt vangt; samen zeggen ze meer dan elk apart.',
          ],
          simpler: [
            'Denk aan het onderhoud van een auto. Je wacht niet tot de motor stukgaat, je controleert olie en banden op tijd. Dat is het voorlopende cijfer. De pech zelf is het achterlopende cijfer.',
            'Denk aan een brug. Je wacht niet tot hij instort om te weten of hij veilig is. Je inspecteert hem regelmatig. De inspectie zegt iets over de maatregel, de instorting zou het resultaat zijn.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'honest',
          title: 'Eerlijk over onzekerheid',
          teach: [
            'Wees eerlijk over wat je niet weet. Zeg bij een voorlopend cijfer wat je weet, wat je vermoedt en wat je toetst. Bijvoorbeeld: “We weten dat materiaal op tijd en leveren op tijd samen bewegen. We vermoeden dat het een oorzaak is. We toetsen dat dit kwartaal.” Dat maakt je geloofwaardiger dan een zeker verhaal dat later niet klopt.',
            'De methode 4DX (McChesney, Covey en Huling, 2012) vraagt hetzelfde van een lead measure: voorspellend en beïnvloedbaar. Zie het als advies uit de praktijk. De voorbeelden in het boek komen uit het eigen klantwerk van de schrijvers; bij het schrijven van deze les is geen onafhankelijke evaluatie gevonden.',
          ],
          why: [
            'Wie zeker doet en later ongelijk krijgt, verliest het vertrouwen van het team. Wie onzekerheid benoemt, kan blijven bijsturen.',
            'Een methode die populair is, hoeft niet bewezen te zijn. Door te zeggen hoe sterk de bewijslast is, houd je de lezer kritisch.',
          ],
          simpler: [
            'Denk aan een weerbericht dat zegt: dertig procent kans op regen. Dat is eerlijk over onzekerheid. Je neemt een paraplu mee of niet, en vertrouwt het volgende bericht meer dan iemand die zeker beweert dat het droog blijft.',
            'Denk aan een boek dat een dieet aanbeveelt zonder onderzoek. Het kan helpen, maar je weet het niet. Zeg je dat erbij, dan houdt de lezer een eigen oordeel.',
          ],
          example: {
            kind: 'faded',
            text: 'Je bent junior Lean-consultant bij een netbeheerder. De directeur wil een voorlopend cijfer voor “een net dat over tien jaar nog goed werkt”. De afdeling stelt voor het aantal uitgevoerde inspecties per jaar te tellen. Dat aantal is al drie jaar op doel.',
            ask: 'Wat zeg je over dit cijfer, en wat zeg je over wat je niet weet?',
            reveal: 'Aantal inspecties is een activiteit. Het zegt dat het gedaan is, niet of kabels langer meegaan. Vraag wat er anders is als het op doel zit: bijvoorbeeld het aandeel bevindingen dat binnen de termijn is opgelost.\n\nZeg eerlijk: de uitkomst, een net dat in 2036 nog goed is, kunnen we nu niet meten. We volgen een voorlopend cijfer, een achterlopend cijfer ernaast, en leggen na een paar jaar vast of ze bij elkaar passen.',
          },
          ask: ['r2'],
        },
        {
          id: 'questions',
          title: 'De vragen die je stelt',
          teach: [
            'Een senior stelt bij elk voorlopend cijfer een paar vragen. Wat zou waar moeten zijn om het resultaat te laten bewegen? Wat doet iemand anders als dit cijfer rood is? Hoe kan het worden gehaald zonder dat het werk verandert? Welk resultaat meten we ernaast om te zien of het klopt?',
            'De vragen zijn geen aanval maar een uitnodiging om samen te kijken. Stel ze rustig, met de eigenaar erbij, en schrijf de antwoorden op. Een cijfer dat deze vragen overleeft, mag staan.',
          ],
          why: [
            'Elke vraag toetst een andere zwakte: het ontbrekende verband, het ontbrekende gedrag, het gemakkelijke vullen en de ontbrekende controle.',
            'Een eigenaar die zich aangevallen voelt, gaat het cijfer verdedigen. Samen kijken laat de eigenaar juist meedenken over wat het cijfer waard is.',
          ],
          simpler: [
            'Denk aan een monteur die een auto keurt. Hij loopt een lijstje vragen langs en stelt ze rustig. De auto die ze overleeft, mag de weg op. Niemand voelt zich beschuldigd.',
            'Denk aan een collega die zegt: leg me eens uit hoe dit werkt. Dat is geen aanval. Door het uit te leggen merk je zelf waar het verhaal gaten heeft.',
          ],
          ask: ['r3', 'r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We halen het doel elke maand. Dus waarom zijn de ongevallen niet minder?”',
      recall: [
        {
          q: 'Een afdeling meldt dat ze al een jaar de geplande audits uitvoert, maar de fouten bij klanten dalen niet. Welke vraag stel je als eerste?',
          options: ['Waarom doen jullie niet nog meer audits per maand, zodat het cijfer hoger wordt?', 'Wie heeft de laatste audits gedaan, en wanneer?', 'Kunnen de audits sneller worden afgerond, zodat er meer tijd overblijft?', 'Wat is er in het werk anders nu de audits worden uitgevoerd?'],
          answer: 'Wat is er in het werk anders nu de audits worden uitgevoerd?',
          why: 'Zonder verandering in het werk telt het cijfer alleen de activiteit. Meer of snellere audits lost dat niet op.',
        },
        {
          q: 'Een directeur wil wachten met een beslissing over veiligheid tot er een zwaar ongeval is geweest om te zien of de maatregelen werken. Wat zeg je?',
          options: ['Dat klopt: een ongeval laat als enige zien of een maatregel werkt', 'Een ongeval komt te zeldzaam en te laat; zet er een voorlopend cijfer naast', 'Kijk naar inspecties, want veiligheid zelf is niet te meten', 'Wacht op drie ongevallen, dan is het beeld betrouwbaar'],
          answer: 'Een ongeval komt te zeldzaam en te laat; zet er een voorlopend cijfer naast',
          why: 'Dubbele zekerheid: een voorlopend cijfer, zoals inspecties op tijd, naast een achterlopend cijfer dat ook bijna-ongevallen telt. Wachten op ongevallen komt te laat, en alleen inspecties tellen controleert niet of ze iets doen.',
        },
        {
          q: 'Je stuurt bij een netbeheerder op “aantal inspecties”, als voorlopend cijfer voor een betrouwbaar stroomnet. De directeur vraagt of het net daarmee over tien jaar nog goed is. Wat is het eerlijke antwoord?',
          options: ['Dat weten we nog niet; we toetsen het verband met cijfers over uitval', 'Ja, want de inspecties worden al drie jaar gehaald en dat is een goed teken', 'Nee, inspecties zijn een activiteit, en een activiteit voorspelt niets', 'Dat is pas te zeggen als er een kabel uitvalt; tot dan volgen we het aantal'],
          answer: 'Dat weten we nog niet; we toetsen het verband met cijfers over uitval',
          why: 'Eerlijk zijn over wat je niet weet, met een plan om het te toetsen, is geloofwaardiger dan een zeker ja of nee. Wachten op uitval haalt de toets weg, en inspecties kunnen wel iets voorspellen als ze het werk veranderen.',
        },
        {
          kind: 'best',
          q: 'Een manager wil het aantal toolboxbijeenkomsten verhogen als voorlopend cijfer voor veiligheid. Wat is de beste eerste reactie?',
          options: [
            'Akkoord, meer bijeenkomsten maken het team vanzelf veiliger',
            'Afwijzen, want een bijeenkomst is een activiteit en geen voorspeller',
            'Vragen wat er in het werk anders is als het aantal op doel zit',
            'Een hoger doel voor het aantal bijeenkomsten stellen, voor de motivatie',
          ],
          answer: 'Vragen wat er in het werk anders is als het aantal op doel zit',
          close: 'Afwijzen, want een bijeenkomst is een activiteit en geen voorspeller',
          why: 'De vraag toetst het verband zonder het idee af te schieten. Afwijzen heeft gelijk dat het een activiteit is, maar sluit uit dat een bijeenkomst gedrag verandert; het zou winnen als dat is bewezen.',
        },
        {
          q: 'De eigenaar van een voorlopend cijfer verdedigt het fel nadat je een kritische vraag stelde. Wat doe je het best?',
          options: ['Doorvragen tot de eigenaar toegeeft dat het cijfer niets voorspelt', 'Het cijfer meteen van het bord halen en het later uitleggen', 'De vraag aan de manager van de eigenaar stellen, zodat die zich minder aangevallen voelt', 'De vragen samen met de eigenaar langslopen en de antwoorden opschrijven'],
          answer: 'De vragen samen met de eigenaar langslopen en de antwoorden opschrijven',
          why: 'Samen kijken laat de eigenaar meedenken. Doorvragen of het cijfer weghalen voelt als een aanval, en de manager erbij halen maakt het groter.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze cijfers zijn eerder een activiteitenteller dan een voorspeller? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Aantal gehouden toolboxbijeenkomsten',
            'Aandeel bevindingen uit inspecties dat op tijd is opgelost',
            'Aantal afgeronde trainingen',
            'Aandeel klussen met materiaal klaar twee dagen voor de start',
            'Aantal uitgevoerde audits',
          ],
          answers: [
            'Aantal gehouden toolboxbijeenkomsten',
            'Aantal afgeronde trainingen',
            'Aantal uitgevoerde audits',
          ],
          why: 'Aantallen gedane dingen zijn makkelijk te vullen. Bevindingen die zijn opgelost en materiaal dat klaarligt tonen dat het werk verandert.',
        },
        {
          q: 'Je denkt dat een cijfer van nu iets zegt over een resultaat dat pas over jaren zichtbaar is. Je legt dat eerlijk uit aan de directie. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Zeggen wat je nu al in de cijfers ziet', 'Zeggen welke oorzaak je daarachter vermoedt', 'Zeggen hoe en wanneer je dat vermoeden toetst', 'Na de toetsperiode vertellen wat je vond'],
          why: 'Eerst wat zeker is, dan de aanname, dan het plan om het te toetsen en tot slot wat de toets liet zien.',
        },
        {
          q: 'Iemand stelt een cijfer voor dat een resultaat moet voorspellen, maar alleen een activiteit telt. Je stelt vier vragen. Welke zwakte legt elke vraag bloot?',
          kind: 'match',
          pairs: [
            ['Wat zou waar moeten zijn om het resultaat te bewegen?', 'Misschien heeft het geen verband met het resultaat'],
            ['Wat doet iemand anders als dit rood is?', 'Misschien doet niemand er iets door'],
            ['Hoe haal je het zonder dat het werk verandert?', 'Het is te halen zonder beter werk'],
            ['Welk resultaat meten we ernaast?', 'Winst hier kan ongemerkt elders schade geven'],
          ],
          why: 'Elke vraag legt iets anders bloot: of het resultaat echt van het cijfer afhangt, of iemand erdoor handelt, of je het kunt halen zonder beter werk en of je ziet wat de winst elders kost.',
        },
      ],
      situation: {
        scene: 'Je zit bij een chemisch bedrijf. Het veiligheidsteam rapporteert elke maand het aantal uitgevoerde veiligheidsrondes, steeds op doel. Het aantal bijna-ongevallen neemt toe. De directeur vraagt: “Het cijfer is groen. Wat moet ik hiermee?”',
        ask: 'Wat zeg je, en welke vragen stel je?',
        model: 'Het cijfer zegt dat de rondes gedaan zijn, niet dat het veiliger wordt. Ik vraag: wat is er in het werk anders als de rondes op doel zijn, en wat doet iemand anders als het cijfer rood is? Ik stel voor het aandeel bevindingen dat binnen de termijn is opgelost ernaast te zetten, en eerlijk te zeggen dat we het verband met ongevallen nog toetsen.',
        rubric: [
          'Noemt het cijfer een activiteit en geen voorspeller',
          'Stelt de vragen over wat er anders is en wat iemand doet bij rood',
          'Is eerlijk over wat nog niet bekend is en stelt een toets voor',
        ],
        pushback: {
          lines: [
            '“We halen elke maand het doel. U zegt nu dat het veiligheidsteam het slecht doet?”',
            '“Wat moet ik dan aan de raad van bestuur zeggen als dit cijfer niet meer groen is?”',
          ],
          model: '“Nee, het team doet wat is gevraagd en dat zie je in het cijfer. Ik wil er één cijfer naast zetten dat laat zien of de rondes effect hebben. Naar de raad zegt u: we weten dat de rondes gebeuren, we toetsen dit kwartaal of ze het risico verlagen.”',
          rubric: [
            'Verdedigt het team',
            'Stelt een tweede cijfer voor dat effect laat zien',
            'Geeft de directeur een eerlijke zin voor de raad',
          ],
        },
      },
      sayIt: 'Leg een directeur in 60 seconden uit waarom een telling van uitgevoerde activiteiten nog geen voorlopend cijfer is, en welke vraag je daarbij stelt.',
      terms: [
        { term: 'Activiteitenteller', def: 'Een cijfer dat telt wat er gedaan is, zoals gehouden bijeenkomsten, zonder te laten zien dat het werk verandert.' },
        { term: 'Dubbele zekerheid', def: 'Bij een belangrijk risicobeheersingssysteem een voorlopend en een achterlopend cijfer gebruiken die elkaar controleren (HSE, HSG254).' },
        { term: 'Lead measure', def: 'In de methode 4DX een cijfer dat voorspellend en beïnvloedbaar moet zijn; praktijkadvies zonder bekende onafhankelijke evaluatie.' },
      ],
    },
  ],
};

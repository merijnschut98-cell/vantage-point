// Testbank pm.analyse (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Ids b1, b2, ... worden nooit hergebruikt; een vervallen item gaat naar retired.
export default {
  "items": [
    {
      id: 'b1',
      topic: 'cause',
      level: 1,
      source: { lesson: 'pm.analyse.funnel', quote: 'Een grondoorzaak is de diepste oorzaak waar je nog iets aan kunt doen.' },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'Orders gaan te laat weg doordat de scanner uitvalt: de accu is leeg, omdat er bij de inpaktafel geen lader hangt. Dieper komt het team niet, en een lader ophangen kunnen ze zelf regelen. De ontbrekende lader is de ___.',
      accept: ['grondoorzaak'],
      choices: ['grondoorzaak', 'tegenmaatregel', 'symptoom', 'hypothese', 'nulmeting'],
      why: 'De diepste oorzaak waar je iets aan kunt doen is de grondoorzaak. Een tegenmaatregel is de actie ertegen en hoort bij Improve, een symptoom is wat je ziet.',
    },
    {
      "id": "b2",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Onderin de aangetoonde oorzaken: daarvan heb je laten zien dat het effect de oorzaak volgt."
      },
      "kind": "match",
      "q": "Verbind elke stap van de trechter met zijn omschrijving.",
      "pairs": [
        [
          "Mogelijke oorzaken",
          "Alles wat het team kan bedenken, zonder data"
        ],
        [
          "Waarschijnlijke oorzaak",
          "Blijft staan omdat de data uit Measure ernaar wijzen"
        ],
        [
          "Aangetoonde oorzaken",
          "Het effect volgt de oorzaak, laten de data zien"
        ],
        [
          "Tegenmaatregel",
          "De actie tegen de oorzaak, in Improve"
        ]
      ],
      "why": "De trechter gaat van mogelijk naar waarschijnlijk naar aangetoond; de tegenmaatregel komt daarna in Improve."
    },
    {
      "id": "b3",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Het probleem staat in de kop van een vis, de mogelijke oorzaken staan op graten, per categorie."
      },
      "q": "Welk gereedschap ordent mogelijke oorzaken per categorie rond het probleem?",
      "options": [
        "De SIPOC met de leveranciers en klanten van het probleem",
        "Het paretodiagram met een opgetelde lijn over de oorzaken",
        "Het visgraatdiagram van Ishikawa",
        "De 5 keer waarom met een keten van vragen"
      ],
      "answer": "Het visgraatdiagram van Ishikawa",
      "why": "Het visgraatdiagram ordent mogelijke oorzaken per kop. Het pareto telt categorieën, de SIPOC tekent grenzen en 5 keer waarom volgt één keten."
    },
    {
      "id": "b4",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Vermenigvuldig score en gewicht, en tel op per kandidaat."
      },
      "q": "Twee uitkomsten scoren de kandidaat-oorzaken van late leveringen: leverbetrouwbaarheid (gewicht 6) en kosten van herwerk (gewicht 2). “Late ophaling” scoort 7 en 2, “fout adres” scoort 4 en 9. Welke kandidaat staat bovenaan?",
      "options": [
        "Fout adres: 13 punten tegen 9 voor late ophaling",
        "Late ophaling: 46 punten tegen 42 voor fout adres",
        "Fout adres: 62 punten tegen 26 voor late ophaling",
        "Geen van beide: met het gewicht erbij zijn de totalen gelijk"
      ],
      "answer": "Late ophaling: 46 punten tegen 42 voor fout adres",
      "why": "Vermenigvuldig elke score met zijn gewicht en tel op: late ophaling 7 × 6 + 2 × 2 = 46, fout adres 4 × 6 + 9 × 2 = 42. De kale scores optellen (13 tegen 9) of de gewichten omdraaien keert de volgorde om."
    },
    {
      "id": "b5",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Groepeer eerst de dubbelingen en haal weg wat geen oorzaak is, zoals een oplossing in vermomming (“twee mensen erbij”)."
      },
      "kind": "order",
      "q": "Je team heeft 30 briefjes met mogelijke oorzaken van een probleem en moet er een paar kiezen om uit te zoeken. Zet de stappen in de goede volgorde.",
      "items": [
        "Dubbele briefjes samenvoegen en oplossingen die als oorzaak vermomd zijn weghalen",
        "Elke oorzaak per projectdoel een score geven, met een reden",
        "Per oorzaak elke score maal het gewicht van dat doel optellen",
        "De oorzaken met de hoogste totalen toetsen, binnen de afgesproken tijd"
      ],
      "why": "Eerst opschonen, dan scoren, dan optellen en pas daarna toetsen. De scoretabel kiest alleen welke oorzaken je onderzoekt; ze bewijst niet dat het ook echt oorzaken zijn."
    },
    {
      "id": "b6",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Is de oorzaak duidelijk en de oplossing goedkoop en omkeerbaar, dan doe je een snelle fix (quick fix) en meet je of het werkt."
      },
      "q": "Een kwartaaloverzicht gaat naar de klant met een verkeerde datumkolom. Niemand heeft er schade van, de oorzaak is bekend en de fix is een kleine, omkeerbare wijziging in het sjabloon. Wat kies je?",
      "options": [
        "Een onderzoek naar de oorzaak met een visgraat, om herhaling uit te sluiten",
        "Een tijdsbox van drie weken instellen voor een gedegen analyse",
        "De verstuurde overzichten terughalen en opnieuw versturen als indamming",
        "Het sjabloon meteen aanpassen en meten of de fout wegblijft"
      ],
      "answer": "Het sjabloon meteen aanpassen en meten of de fout wegblijft",
      "why": "Een duidelijke oorzaak met een goedkope, omkeerbare fix is een snelle fix: doen en meten. Een groot onderzoek of terughalen is hier meer dan de zaak vraagt."
    },
    {
      "id": "b7",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "Niet “waarom faalt het proces?”, maar “wat kan ons beletten op te leveren, en waar past de nieuwe oplossing niet op het werk dat ze moet dragen?”."
      },
      "kind": "best",
      "q": "Een productielijn verhuist over acht weken naar een nieuwe hal. Jij wilt eerst een korte analyse doen, de fabrieksdirecteur wil die overslaan. Wat is het beste voorstel?",
      "options": [
        "Een paar dagen nagaan wat kan misgaan, wat van wat afhangt en wat niet past, met een besluit",
        "Met 5 keer waarom de storingen van de oude lijn analyseren, zodat die niet meegaan naar de hal",
        "De analyse schrappen en die dagen aan de planning van de verhuizing besteden",
        "Eerst de oorzaken van de problemen op de oude lijn volledig uitzoeken, en dan pas verhuizen"
      ],
      "answer": "Een paar dagen nagaan wat kan misgaan, wat van wat afhangt en wat niet past, met een besluit",
      "close": "Met 5 keer waarom de storingen van de oude lijn analyseren, zodat die niet meegaan naar de hal",
      "why": "Bij een verhuizing is de analyse licht: wat kan de oplevering tegenhouden, en waar past de nieuwe plek niet bij het werk? De storingen van de oude lijn uitzoeken is het naaste alternatief, en wint als die storingen de reden voor de verhuizing zijn."
    },
    {
      "id": "b8",
      "topic": "cause",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.delivery",
        "quote": "Bij fit-gap leg je de nieuwe oplossing naast de eisen en het huidige proces uit Measure."
      },
      "kind": "all",
      "q": "Een ziekenhuisapotheek krijgt over drie maanden een nieuw bestelsysteem. Je project heeft vaste fasen: eerst analyseren, dan de invoering voorbereiden, na de start bewaken. Welke klussen doe je al tijdens het analyseren? Kies alle juiste antwoorden.",
      "options": [
        "Nagaan wat het kost als de koppeling met de groothandel te laat klaar is, en wie daarop let",
        "Uittekenen wat af moet zijn voordat de eerste bestelling door het nieuwe systeem kan",
        "Per eis van de apothekers kijken of het systeem die aankan zoals het geleverd wordt",
        "Per uur uitschrijven wie op de overstapdag welke handeling in het systeem doet",
        "Na de livegang testen of de koppeling met de groothandel werkt, en dat rapporteren"
      ],
      "answers": [
        "Nagaan wat het kost als de koppeling met de groothandel te laat klaar is, en wie daarop let",
        "Uittekenen wat af moet zijn voordat de eerste bestelling door het nieuwe systeem kan",
        "Per eis van de apothekers kijken of het systeem die aankan zoals het geleverd wordt"
      ],
      "why": "Tijdens het analyseren zoek je uit wat de invoering kan tegenhouden: risico’s met iemand die erop let, wat van wat afhangt en welke eisen het systeem niet aankan. Het uurschema van de overstapdag hoort bij het voorbereiden, testen na de start bij het bewaken."
    },
    {
      "id": "b9",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Just culture (Dekker) vraagt iets anders: wat maakte de fout waarschijnlijk?"
      },
      "q": "Een retour wordt in het rapport toegeschreven aan “vergissing van de planner”. Wat is volgens just culture de goede vervolgvraag?",
      "options": [
        "Wat de vergissing waarschijnlijk maakte, zoals een scherm of tijdsdruk",
        "Wie van de planners deze vergissing vaker maakt, om hem te coachen en te trainen",
        "Of de planner de procedure heeft gelezen en getekend",
        "Hoeveel vergissingen per planner acceptabel zijn als norm"
      ],
      "answer": "Wat de vergissing waarschijnlijk maakte, zoals een scherm of tijdsdruk",
      "why": "Just culture zoekt de omstandigheid die de fout waarschijnlijk maakte. Coachen, een handtekening en een norm per persoon laten het systeem ongemoeid."
    },
    {
      "id": "b10",
      "topic": "cause",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.outside",
        "quote": "Ga eerst met het bewijs naar de eigenaar, onder vier ogen, met de vraag: “van wie is dit getal?”."
      },
      "kind": "best",
      "q": "Een aangetoonde oorzaak ligt in het beleid van een collega-manager van je sponsor. Wat is de beste eerste stap?",
      "options": [
        "De oorzaak in het rapport zetten en de stuurgroep laten beslissen",
        "De sponsor vragen die manager te instrueren, want zij heeft het gezag",
        "Het bewijs onder vier ogen aan die manager tonen en vragen van wie het getal is",
        "De oorzaak buiten het rapport laten, want ze valt buiten de scope"
      ],
      "answer": "Het bewijs onder vier ogen aan die manager tonen en vragen van wie het getal is",
      "close": "De sponsor vragen die manager te instrueren, want zij heeft het gezag",
      "why": "Eerst de eigenaar onder vier ogen met de vraag van wie het getal is, geeft hem de kans te corrigeren. Eerst de sponsor is het naaste alternatief en wint als de eigenaar eerder heeft geweigerd of het gezag van de sponsor nodig is."
    },
    {
      "id": "b11",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "De lijn geeft het opgetelde percentage, van links naar rechts."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "De lijn in een paretodiagram toont het ___ percentage.",
      "accept": [
        "opgetelde"
      ],
      "choices": [
        "opgetelde",
        "gemiddelde",
        "verwachte",
        "gewogen",
        "laagste"
      ],
      "why": "De lijn telt de aandelen van links naar rechts op. Een gemiddelde of een gewogen percentage hoort niet bij de lijn."
    },
    {
      "id": "b12",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Juran noemde de weinige categorieën die het meeste verlies veroorzaken “de vitale weinigen” (the vital few) en de rest de triviale velen."
      },
      "kind": "match",
      "q": "Een pareto zet soorten fouten als staven van groot naar klein, met een lijn die ze optelt. Koppel elk begrip dat hierbij hoort aan wat het betekent.",
      "pairs": [
        [
          "Vitale weinigen",
          "De weinige categorieën die het meeste verlies maken"
        ],
        [
          "80/20-regel",
          "Een vuistregel over scheve verdelingen, geen wet"
        ],
        [
          "Knik in de lijn",
          "Het punt waarna elke volgende staaf weinig toevoegt"
        ],
        [
          "Vlak diagram",
          "Geen enkele soort springt eruit"
        ]
      ],
      "why": "De vitale weinigen zijn de paar soorten met het meeste verlies. 80/20 is een vuistregel. Na de knik loont een extra staaf weinig. Is het diagram vlak, dan valt er geen soort uit te kiezen."
    },
    {
      "id": "b13",
      "topic": "pareto",
      "level": 1,
      "variant": "pm.analyse.pareto#r0",
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "Hier staat de lijn na twee staven op 61% en na drie op 76%, daarna voegt een staaf minder dan 12 procentpunt toe."
      },
      "kind": "mc",
      "q": "Een pareto van 50 klachten heeft staven van 16, 12, 11, 6, 3 en 2. Waar staat de cumulatieve lijn bij de derde staaf, in procenten?",
      "options": [
        "22%",
        "56%",
        "78%",
        "90%"
      ],
      "answer": "78%",
      "why": "16 + 12 + 11 = 39, en 39 ÷ 50 = 78%. 22% is de derde staaf alleen, bij 56% stop je na de tweede staaf en bij 90% tel je de vierde mee."
    },
    {
      "id": "b14",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Leg eerst de categorieën vast: elk record hoort bij precies één, ze overlappen niet en “overig” blijft klein."
      },
      "kind": "order",
      "q": "Je maakt een pareto: een staafdiagram dat laat zien welke soort fout het vaakst voorkomt. Zet de stappen in de goede volgorde.",
      "items": [
        "De soorten fouten vastleggen, zodat elke fout bij precies één soort hoort",
        "Tellen hoe vaak elke soort voorkomt, door te turven of uit het systeem",
        "De staven sorteren van groot naar klein, met ‘overig’ achteraan",
        "Van links naar rechts het opgetelde percentage van alle fouten berekenen",
        "De grootste staaf verder uitsplitsen, bijvoorbeeld per ploeg of regio"
      ],
      "why": "Zonder vaste soorten valt er niets te tellen. Je sorteert voordat je percentages optelt, en uitsplitsen komt als laatste: dat doe je op de grootste staaf."
    },
    {
      "id": "b15",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Stratificeren is de gegevens opdelen naar een factor, om te zien of het probleem zich ophoopt in één groep."
      },
      "q": "Je splitst dezelfde 50 retouren op vier manieren uit. Welke groep zit het verst boven haar aandeel in de orders?",
      "options": [
        "Regio Zuid: 20 van de retouren, 10% van de orders",
        "Nachtdienst: 35 van de retouren, 60% van de orders",
        "Webwinkel: 40 van de retouren, 80% van de orders",
        "Export: 15 van de retouren, 25% van de orders"
      ],
      "answer": "Regio Zuid: 20 van de retouren, 10% van de orders",
      "hint": "Reken de retouren eerst om naar een aandeel van 50.",
      "why": "Zuid heeft 20 / 50 = 40% van de retouren uit 10% van de orders. De nachtdienst 70% uit 60%, de webwinkel 80% uit 80% en export 30% uit 25%. Een concentratie meet je tegen het aandeel van de groep, niet aan het aantal."
    },
    {
      "id": "b16",
      "topic": "pareto",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.split",
        "quote": "Laat een tweede persoon tien records indelen om te controleren dat jullie het eens zijn."
      },
      "q": "Je bouwde zes categorieën voor een pareto uit een steekproef van 30 records met vrije tekst. Een tweede persoon deelt tien records in en zet er vier in een andere categorie dan jij. Wat doe je nu?",
      "options": [
        "Toch tellen: tien records zijn te weinig om de categorieën te beoordelen",
        "De keuzes van de tweede persoon nemen, want een frisse blik is objectiever",
        "De vier betwiste records in een staaf “overig” zetten en doorgaan",
        "De definities scherper maken waar jullie verschillen, en opnieuw toetsen"
      ],
      "answer": "De definities scherper maken waar jullie verschillen, en opnieuw toetsen",
      "why": "Vier van de tien verschillend betekent dat de categorieën nog niet helder genoeg zijn om te tellen. Maak de definities scherper waar jullie verschillen en toets opnieuw op nieuwe records. Nu tellen, het oordeel van één persoon nemen of de onenigheid in “overig” verstoppen geeft een onbetrouwbare pareto."
    },
    {
      "id": "b17",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "Een gewogen pareto vermenigvuldigt het aantal met het gemiddelde gewicht per geval, in dagen of euro’s."
      },
      "kind": "best",
      "q": "De sponsor wil minder herwerk in de uren van het team. Een pareto op aantal zet “verkeerd tarief” bovenaan, een op verloren uren “ontbrekende locatiegegevens”. Wat is de beste keuze?",
      "options": [
        "De pareto op aantal gebruiken, want aantallen zijn objectiever dan uren",
        "De pareto op uren gebruiken, want het doel telt uren",
        "Beide staven aanpakken, want ze staan allebei bovenaan",
        "Een derde pareto op kosten maken en daarop beslissen"
      ],
      "answer": "De pareto op uren gebruiken, want het doel telt uren",
      "close": "De pareto op aantal gebruiken, want aantallen zijn objectiever dan uren",
      "why": "Het doel telt uren, dus je weegt met uren. Op aantal is het naaste alternatief en wint als het doel het aantal fouten of klachten telt; beide aanpakken verspreidt de inzet en een derde pareto beantwoordt een andere vraag."
    },
    {
      "id": "b18",
      "topic": "pareto",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.weighted",
        "quote": "Is de “overig”-staaf groter dan 10%, dan verbergt hij categorieën: lees de records, benoem wat terugkomt en tel opnieuw."
      },
      "kind": "all",
      "q": "Welke signalen laten je aan een pareto twijfelen? Kies alle juiste.",
      "options": [
        "De overig-staaf is 25%",
        "De categorieën zijn halverwege de periode veranderd",
        "De grafiek heeft geen bron of periode",
        "De eerste staaf is de grootste",
        "De staven staan van groot naar klein"
      ],
      "answers": [
        "De overig-staaf is 25%",
        "De categorieën zijn halverwege de periode veranderd",
        "De grafiek heeft geen bron of periode"
      ],
      "why": "Een grote overig-staaf, categorieën die halverwege veranderden en een ontbrekende bron zijn reden voor twijfel. Een grootste eerste staaf en een gesorteerde volgorde horen bij elke pareto."
    },
    {
      "id": "b19",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "Toets het doel aan de pareto."
      },
      "q": "Je wilt het herstelwerk van 60 naar 30 uur per week brengen. De grootste oorzaak kost 22% van die uren, de op één na grootste 14%. Wat betekent dit als je die twee aanpakt?",
      "options": [
        "Je haalt het doel: de twee samen zijn meer dan de helft van wat je wilt besparen",
        "Je haalt het doel, mits beide oorzaken binnen de afgesproken tijd helemaal weg zijn",
        "Dat kun je pas zeggen nadat beide oorzaken zijn weggenomen en opnieuw gemeten",
        "Er blijft zo’n 38 uur over, meer dan 30: pak meer oorzaken aan of stel het doel bij"
      ],
      "answer": "Er blijft zo’n 38 uur over, meer dan 30: pak meer oorzaken aan of stel het doel bij",
      "why": "22% en 14% is samen 36% van 60 uur, ongeveer 22 uur. Ook als beide oorzaken helemaal weg zijn, blijft er dus zo’n 38 uur over. Meld dat voordat je gaat verbeteren, dan kan er nog worden bijgestuurd."
    },
    {
      "id": "b20",
      "topic": "pareto",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.rescope",
        "quote": "wijst op het systeem: het proces als geheel, niet op een fout op één plek."
      },
      "q": "Uit je analyse komen zes oorzaken die elk 14 tot 20% van het verlies geven. Geen enkele springt eruit. Wat adviseer je de sponsor?",
      "options": [
        "Zes verbeterplannen maken, één per oorzaak uit de analyse, zodat de teams een eigen taak hebben",
        "De twee grootste oorzaken kiezen, want samen zijn die goed voor 40%",
        "De telling verwerpen en opnieuw gaan meten hoe het verlies ontstaat",
        "Het hele proces opnieuw ontwerpen, het doel kleiner maken of stoppen"
      ],
      "answer": "Het hele proces opnieuw ontwerpen, het doel kleiner maken of stoppen",
      "why": "Springt geen oorzaak eruit, dan zit het probleem in het proces als geheel. Zes losse plannen blijven zes reparaties, opnieuw meten verandert dat niet, en 40% is te weinig om je tot twee oorzaken te beperken."
    },
    {
      "id": "b21",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "In DMAIC is zo’n oorzaak in Analyse een hypothese: een uitspraak die je kunt toetsen, geen uitkomst."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Een oorzaak is een ___ tot data haar steunen.",
      "accept": [
        "hypothese"
      ],
      "choices": [
        "hypothese",
        "feit",
        "grondoorzaak",
        "tegenmaatregel",
        "conclusie"
      ],
      "why": "Zonder data is een oorzaak een hypothese: een voorstel dat je kunt toetsen. Een feit of conclusie volgt pas uit data."
    },
    {
      "id": "b22",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "Houd drie lijsten bij, op de muur of in het verslag."
      },
      "kind": "match",
      "q": "Je team praat over te late aanvragen. Je houdt drie lijstjes bij: feiten, theorieën en open vragen. Op welk lijstje hoort elke uitspraak?",
      "pairs": [
        [
          "Van de 300 aanvragen waren er 100 te laat, volgens de datumstempels",
          "Feit"
        ],
        [
          "Papieren formulieren veroorzaken de te late aanvragen",
          "Theorie"
        ],
        [
          "Waarom is de wachttijd op maandag langer?",
          "Open vraag"
        ]
      ],
      "why": "Een gemeten getal met een bron is een feit. Een oorzaak zonder cijfers is een theorie. Wat nog niemand weet is een open vraag. Door ze apart te houden wordt een theorie niet ongemerkt een feit."
    },
    {
      "id": "b23",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "een theorie die driemaal in een vergadering wordt herhaald, begint op een feit te lijken."
      },
      "q": "Een collega zegt voor de derde keer in de vergadering dat de formulieren de oorzaak zijn. Wat is het gevaar?",
      "options": [
        "Dat de theorie door herhaling op een feit gaat lijken terwijl niemand haar heeft getoetst",
        "Dat de collega geen gelijk heeft en het team het formulier dus moet laten vallen",
        "Dat de data uit Measure door herhaling verouderen",
        "Dat de vergadering te lang duurt en de planning uitloopt"
      ],
      "answer": "Dat de theorie door herhaling op een feit gaat lijken terwijl niemand haar heeft getoetst",
      "why": "Herhaling maakt een theorie niet waar maar wel overtuigend. De collega kan gelijk hebben; het gevaar is dat het niet is getoetst."
    },
    {
      "id": "b24",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Zet het aandeel te late aanvragen per groep naast elkaar, met dezelfde definitie van “te laat”."
      },
      "q": "De dagploeg handelde 300 orders af met 30 fouten. De nachtploeg handelde 80 orders af met 12 fouten. Wat laat de vergelijking zien?",
      "options": [
        "Nacht 15% tegen dag 10%: 5 punten hoger per order",
        "Dag is slechter: 30 fouten tegen 12 voor de nachtploeg",
        "De ploegen zijn gelijk: beide maken bij een deel van hun orders fouten",
        "Nacht 12% tegen dag 30%: de nacht maakt minder fouten"
      ],
      "answer": "Nacht 15% tegen dag 10%: 5 punten hoger per order",
      "why": "Vergelijk percentages, geen aantallen: dag 30 ÷ 300 = 10%, nacht 12 ÷ 80 = 15%. Per afgehandelde order maakt de nachtploeg meer fouten, al is het aantal lager omdat die minder orders afhandelt."
    },
    {
      "id": "b25",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "De mediaan is het middelste getal als je ze op volgorde zet."
      },
      "kind": "order",
      "q": "Zet de stappen van een voor-en-na op een run chart in de goede volgorde.",
      "items": [
        "De mediaan van de nulmeting berekenen",
        "De verandering doorvoeren",
        "De weekwaarden daarna in een run chart zetten",
        "Kijken of zes of meer punten op rij aan één kant van de mediaan liggen"
      ],
      "why": "Je legt de mediaan vast vóór de verandering, voert door, plot de nieuwe weken en toetst dan op een verschuiving. De mediaan achteraf kiezen buigt de uitkomst."
    },
    {
      "id": "b26",
      "topic": "verify",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.evidence",
        "quote": "Stijgt de wolk van linksonder naar rechtsboven en ligt ze dicht rond een lijn, dan is er een sterk positief verband"
      },
      "q": "Een spreidingsdiagram van 15 diensten zet de overuren af tegen het aantal fouten. De stippen stijgen van linksonder naar rechtsboven, maar in een brede wolk. Wat lees je?",
      "options": [
        "Een sterk positief verband",
        "Geen verband",
        "Een zwak positief verband",
        "Een sterk negatief verband"
      ],
      "answer": "Een zwak positief verband",
      "why": "Stijgend is positief en een brede wolk is zwak. Sterk zou dicht rond een lijn betekenen, negatief dalend en geen verband een vlakke wolk."
    },
    {
      "id": "b27",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "De sterkste toets is de oorzaak aan en uit zetten, met een voorspelling vooraf."
      },
      "kind": "best",
      "q": "Een nieuw intakeformulier ging drie weken aan, één week uit en weer aan, met de voorspelling dat de retouren zouden dalen. De retouren gingen van 20% naar 12%, terug naar 19% in de week zonder en weer naar 11%, bij gelijk volume. Het formulier is goedkoop te veranderen. Wat is de beste conclusie?",
      "options": [
        "Enig bewijs: herhaal het aan en uit zetten nog een keer voordat je iets besluit",
        "Goed bewijs: de retouren volgden de schakelaar bij gelijk volume; maak het standaard",
        "Geen bewijs: de planners is niet gevraagd of het formulier hen helpt",
        "Nog geen bewijs: drie weken is te kort, verzamel eerst een jaar data voordat je besluit"
      ],
      "answer": "Goed bewijs: de retouren volgden de schakelaar bij gelijk volume; maak het standaard",
      "close": "Enig bewijs: herhaal het aan en uit zetten nog een keer voordat je iets besluit",
      "why": "Het effect volgde de schakelaar twee keer, zoals voorspeld, bij gelijk volume: dat is de sterkste eenvoudige toets. Herhalen is het naaste alternatief en wint als het besluit duur of moeilijk terug te draaien is; een goedkoop formulier kan standaard worden terwijl je blijft meten. Meningen of een jaar passieve data voegen weinig toe."
    },
    {
      "id": "b28",
      "topic": "verify",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.traps",
        "quote": "Niet per se: een derde factor, de drukte, kan beide laten stijgen."
      },
      "q": "Het aantal klachten en het aantal aanvragen stijgen samen. Een collega zegt dat meer aanvragen dus meer klachten veroorzaken. Welke vraag helpt het meest?",
      "options": [
        "Is de steekproef groot genoeg om een p-waarde te berekenen?",
        "Wat zou beide kunnen laten stijgen, zoals seizoen of een campagne?",
        "Welke afdeling heeft de gegevens over de aanvragen aangeleverd?",
        "Is de grafiek in kleur gemaakt, voor de leesbaarheid?"
      ],
      "answer": "Wat zou beide kunnen laten stijgen, zoals seizoen of een campagne?",
      "why": "De vraag naar een derde factor onthult schijnverbanden. Een p-waarde en de afdeling zijn bijzaken, en kleur doet niets aan het verband."
    },
    {
      "id": "b29",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Bij de fasepoort van Analyse past de bewijslast bij de kosten van het besluit; je toont onzekerheid eerlijk en vraagt de sponsor vijf besluiten."
      },
      "q": "Je wilt tien weken testen met twee tijdelijke planners (€ 24.300), vóór de sponsor beslist over drie vaste planners: € 285.000 per jaar en moeilijk terug te draaien. De sponsor wil de proef schrappen om geld te besparen. Wat antwoord je?",
      "options": [
        "Schrappen: € 24.300 is veel geld voor een verbeterproject van deze omvang",
        "Alsnog doen als je analyse tot nu toe bijna geen cijfers blijkt te hebben",
        "Doen: voor minder dan een tiende van één jaar toets je een blijvende keuze",
        "Schrappen: een proef verandert zelden iets als de sponsor al wil aannemen"
      ],
      "answer": "Doen: voor minder dan een tiende van één jaar toets je een blijvende keuze",
      "why": "Hoe duurder en moeilijker terug te draaien een besluit is, hoe meer bewijs het waard is. € 24.300 is minder dan een tiende van één jaar vaste planners. De proef is dus een goedkope verzekering, ook als je analyse al die kant op wijst."
    },
    {
      "id": "b30",
      "topic": "verify",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.tollgate",
        "quote": "Zeg wat je weet (gemeten, met bron), hoe zeker je bent, wat je niet weet en wat je van mening zou doen veranderen."
      },
      "q": "Een proef met het nieuwe intakeformulier liep in één regio en de retouren daalden in alle zes weken. Welke formulering is bij de fasepoort het best?",
      "options": [
        "“Het nieuwe intakeformulier verlaagt de retouren in de hele afdeling.”",
        "“Het formulier is bewezen effectief, want alle zes weken verbeterden.”",
        "“Er is een kleine aanwijzing dat het formulier helpt, maar meer onderzoek is nodig.”",
        "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”"
      ],
      "answer": "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”",
      "why": "Een telling met haar grens en wat je niet getest hebt is eerlijk en bruikbaar. “In de hele afdeling” en “bewezen effectief” beweren meer dan één regio kan laten zien, en “een kleine aanwijzing” zegt te weinig om op te besluiten."
    },
    {
      "id": "b31",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Noodzakelijk maar niet waarde toevoegend: de klant zou niet betalen, maar het is vereist, door wet, veiligheid of contract."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Een stap die de klant niet zou betalen maar die de wet eist, is ___ maar niet waarde toevoegend.",
      "accept": [
        "noodzakelijk"
      ],
      "choices": [
        "noodzakelijk",
        "verspild",
        "optioneel",
        "overbodig",
        "extern"
      ],
      "why": "Wat de wet vereist is noodzakelijk, ook zonder dat de klant ervoor betaalt. Verspild of overbodig zou het pas zijn als de eis wegvalt."
    },
    {
      "id": "b32",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "Een controle die bestaat omdat er fouten zijn, is verspilling die je pas kunt schrappen als de oorzaak van de fouten weg is; tot dan blijft ze staan."
      },
      "kind": "match",
      "q": "Verbind elke stap met de klasse waar hij bij hoort.",
      "pairs": [
        [
          "Dezelfde gegevens opnieuw typen",
          "Verspilling"
        ],
        [
          "Een wettelijke veiligheidscontrole",
          "Noodzakelijk maar niet waarde toevoegend"
        ],
        [
          "Een aansluiting ontwerpen waarvoor de klant betaalt",
          "Waarde toevoegend"
        ]
      ],
      "why": "Overbewerking is verspilling, een wettelijke eis is noodzakelijk en het werk waarvoor de klant betaalt voegt waarde toe."
    },
    {
      "id": "b33",
      "topic": "flow",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.valueadd",
        "quote": "En noodzakelijk is niet voor altijd: vraag of de eis van de eigenaar kan veranderen."
      },
      "kind": "mc",
      "q": "Een planner maakt elke maand in twee uur een rapport dat in een oud klantcontract staat. Daarom noemt het team het noodzakelijk. Niemand weet of de klant het leest. Wat doe je?",
      "options": [
        "Vraag de klant of die het leest, en stop als er binnen een maand geen antwoord komt",
        "Lever het voorlopig nog, en vraag de klant of het contract op dit punt anders kan",
        "Blijf het leveren en laat het contract met rust zolang het nog loopt",
        "Vraag de klant of die het leest, en zo ja, tel het dan als waarde toevoegend"
      ],
      "answer": "Lever het voorlopig nog, en vraag de klant of het contract op dit punt anders kan",
      "why": "Noodzakelijk is niet voor altijd: de eis is van de klant, en die wil hem misschien aanpassen. Tot dan lever je het, want het contract geldt. Dat de klant het leest, maakt het nog geen werk waarvoor die wil betalen."
    },
    {
      "id": "b34",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Komen aanvragen gelijkmatig binnen en pakt ontwerp ze eens per week op, dan wacht een aanvraag gemiddeld de helft van vijf werkdagen: 2,5 dagen, 20 uur."
      },
      "q": "Een koerier haalt pakketten om de 3 uur op bij een depot en de pakketten komen gelijkmatig binnen. Wat gebeurt er met de gemiddelde wachttijd op de ophaling als de koerier om de 90 minuten komt?",
      "options": [
        "Die halveert, van 90 naar 45 minuten",
        "Die blijft 90 minuten: de pakketten komen nog even snel binnen",
        "Die daalt met 90 minuten, tot helemaal geen wachttijd",
        "Die verdubbelt, omdat de koerier twee keer zo vaak komt"
      ],
      "answer": "Die halveert, van 90 naar 45 minuten",
      "why": "Bij gelijkmatige aankomst wacht een pakket gemiddeld de helft van de tussentijd: de helft van 180 minuten is 90, de helft van 90 is 45. Halveer je de tussentijd, dan halveer je het wachten op de batch."
    },
    {
      "id": "b35",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Zet de wachttijden per stap op een rij en rangschik ze van groot naar klein"
      },
      "kind": "order",
      "q": "Aanvragen doen er lang over en je wilt weten waar ze stilliggen en waarom. Zet de stappen in de goede volgorde.",
      "items": [
        "Een kaart van het proces maken met per stap de werktijd en de wachttijd",
        "De stappen rangschikken van langste naar kortste wachttijd",
        "Bij de langste wachttijd nagaan of werk wordt opgespaard of dat er mensen tekort zijn",
        "Een maatregel kiezen tegen de grootste oorzaak"
      ],
      "why": "Op de kaart zie je waar gewacht wordt, door te rangschikken zie je welk wachten het grootst is, en daar zoek je de oorzaak. Pas dan kies je een maatregel."
    },
    {
      "id": "b36",
      "topic": "flow",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.waiting",
        "quote": "Werk wacht om twee redenen: het komt sneller aan dan het vertrekt, of het wordt vastgehouden tot een batch vol is."
      },
      "q": "Werk dat klaar is bij stap 1 komt gemiddeld pas na 2,5 dagen aan bij stap 2, ook in weken dat stap 2 niets te doen heeft. Wat is de waarschijnlijkste oorzaak?",
      "options": [
        "Stap 2 heeft te weinig mensen, waardoor het werk daar in een rij komt te staan",
        "De mensen van stap 2 doen lang over het werk dat ze van stap 1 krijgen",
        "Het werk wordt opgespaard en samen doorgegeven, bijvoorbeeld eens per week",
        "De wachttijd is aan het begin van het project slordig gemeten"
      ],
      "answer": "Het werk wordt opgespaard en samen doorgegeven, bijvoorbeeld eens per week",
      "why": "Als stap 2 niets te doen heeft en het werk toch wacht, ligt het niet aan te weinig mensen daar. Dan houdt iets het werk tegen, vaak opsparen tot er een stapel is (een batch)."
    },
    {
      "id": "b37",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Die eerste factor is 1 bij 50%, 4 bij 80%, 9 bij 90% en 19 bij 95%."
      },
      "q": "Een planningsmanager zegt: “Onze mensen zijn 85% van de tijd bezet, dus de wachtrij kan het probleem niet zijn.” De wachttijd groeit met de factor bezetting ÷ (1 − bezetting). Wat antwoord je?",
      "options": [
        "Bij 85% is de factor 0,85, dus het werk wacht korter dan het bewerkt wordt",
        "Bij 85% is de factor zo’n 5,7, tegen 1 bij 50%: de wachtrij is lang",
        "De factor telt pas boven 100%, als er meer binnenkomt dan je aankunt",
        "Bij 85% is de factor 15, want je hebt 15% speling, dus de rij is kort"
      ],
      "answer": "Bij 85% is de factor zo’n 5,7, tegen 1 bij 50%: de wachtrij is lang",
      "why": "0,85 gedeeld door 0,15 is ongeveer 5,7, terwijl de factor bij 50% bezetting 1 is. Werk wacht bij 85% dus al vele malen langer. 15% speling is daarom geen reden om de wachtrij uit te sluiten."
    },
    {
      "id": "b38",
      "topic": "flow",
      "level": 3,
      "source": {
        "lesson": "pm.analyse.constraint",
        "quote": "Hem verhogen, met de vijf focusstappen van Goldratt: vind hem, benut hem, richt de rest erop in, vergroot hem, begin opnieuw."
      },
      "kind": "all",
      "q": "Eén medewerker controleert alle aanvragen, en bij hem hoopt het werk zich op: hij is de bottleneck. Welke maatregelen zorgen dat er meer werk door deze controle gaat? Kies alle juiste antwoorden.",
      "options": [
        "Zorgen dat hij minder aanvragen twee keer hoeft na te kijken",
        "Zijn tijd beschermen tegen overleg en klusjes ernaast",
        "Standaardaanvragen via een korte, snelle route laten gaan",
        "Een collega laten bijspringen bij deze controle",
        "De aanvragen sneller naar hem toe sturen",
        "De stap ná de controle sneller laten werken"
      ],
      "answers": [
        "Zorgen dat hij minder aanvragen twee keer hoeft na te kijken",
        "Zijn tijd beschermen tegen overleg en klusjes ernaast",
        "Standaardaanvragen via een korte, snelle route laten gaan",
        "Een collega laten bijspringen bij deze controle"
      ],
      "why": "Minder dubbel werk, beschermde tijd, een snelle route voor standaardaanvragen en extra handen vergroten wat de controle aflevert. Sneller aanleveren maakt alleen de stapel groter, en de stap erna krijgt er niet meer werk door."
    },
    {
      "id": "b39",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Werk de businesscase bij vóór Improve begint."
      },
      "kind": "best",
      "q": "Je analyse is af en over twee weken beslist de sponsor of het project doorgaat naar verbeteren. Het team wil nu al een proef starten met een snellere overdracht. De sponsor weet daar niets van. Wat is de beste volgende stap?",
      "options": [
        "De businesscase bijwerken met wat je vond, en de proef na dat besluit starten",
        "De proef nu starten, want hij kost weinig en is makkelijk terug te draaien",
        "Eerst de ideeën van het team uitwerken in een tekening van het nieuwe proces",
        "Wachten tot de stuurgroep over de proef besluit, en tot dan niets aan de overdracht doen"
      ],
      "answer": "De businesscase bijwerken met wat je vond, en de proef na dat besluit starten",
      "close": "De proef nu starten, want hij kost weinig en is makkelijk terug te draaien",
      "why": "Eerst de businesscase bijwerken, dan beslist de sponsor op de nieuwe feiten, en het kost maar twee weken. Nu starten wint als de sponsor al akkoord is, want de proef is goedkoop en terug te draaien. Een nieuwe tekening of afwachten brengt het besluit niet dichterbij."
    },
    {
      "id": "b40",
      "topic": "flow",
      "level": 4,
      "source": {
        "lesson": "pm.analyse.future",
        "quote": "Ruimte kost geld en koopt doorlooptijd."
      },
      "q": "Bij een bezetting van 90% heeft een stap een gemiddelde wachttijd van 6 dagen. De wachttijd groeit met de factor bezetting ÷ (1 − bezetting), die 9 is bij 90% en 3 bij 75%. Wat verwacht je bij 75%, voor hetzelfde werk?",
      "options": [
        "Zo’n 5 dagen: de bezetting daalt een zesde, het wachten dus ook",
        "6 dagen: onder 100% bezetting hangt het wachten er niet van af",
        "Zo’n 3 dagen: het wachten halveert als de bezetting 15 punten daalt",
        "Zo’n 2 dagen: de factor daalt tot een derde, betaald met lege uren"
      ],
      "answer": "Zo’n 2 dagen: de factor daalt tot een derde, betaald met lege uren",
      "why": "De factor daalt van 9 naar 3, tot een derde, en het wachten daalt mee: 6 ÷ 3 = 2 dagen. Dat koopt reservecapaciteit, tegen de prijs van uren die onbenut blijven, dus leg beide aan de sponsor voor."
    }
  ]
};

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
      "q": "Bij het zoeken naar oorzaken ga je van veel ideeën naar een paar bewezen oorzaken, en dan naar een actie. Koppel elke stap aan wat hij inhoudt.",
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
      "why": "Een idee van het team kan kloppen, maar dat weet je nog niet. Wijzen de cijfers ernaar, dan is de oorzaak waarschijnlijk. Pas als het probleem meebeweegt met de oorzaak, is hij aangetoond. Een actie bedenk je daarna; doe je dat eerder, dan los je misschien het verkeerde op."
    },
    {
      "id": "b3",
      "topic": "cause",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.funnel",
        "quote": "Het probleem staat in de kop van een vis, de mogelijke oorzaken staan op graten, per categorie."
      },
      "q": 'Een team heeft twintig mogelijke oorzaken van afkeur op geeltjes staan. Het wil ze ordenen onder kopjes als mens, machine en materiaal. Welk hulpmiddel past daarbij?',
      "options": [
        'De SIPOC met leveranciers, proces en klanten',
        'Het paretodiagram met een optellijn voor de oorzaken',
        'Het visgraatdiagram, ook wel Ishikawa-diagram',
        'De 5 keer waarom, als keten van vragen'
      ],
      "answer": 'Het visgraatdiagram, ook wel Ishikawa-diagram',
      "why": 'Het probleem staat in de kop van de vis, de mogelijke oorzaken per kopje op de graten. Zo zie je ook welk kopje nog leeg is. Een pareto telt hoe vaak iets voorkomt, een SIPOC laat zien waar een proces begint en eindigt, en met 5 keer waarom volg je één oorzaak.'
    },
    {
      "id": "b4",
      "topic": "cause",
      "level": 2,
      "source": {
        "lesson": "pm.analyse.choose",
        "quote": "Vermenigvuldig score en gewicht, en tel op per kandidaat."
      },
      "q": "Je geeft twee mogelijke oorzaken van late leveringen punten voor hoe sterk ze twee doelen raken: leverbetrouwbaarheid (gewicht 6) en kosten van herwerk (gewicht 2). “Late ophaling” krijgt 7 en 2 punten, “fout adres” 4 en 9. Welke oorzaak staat bovenaan?",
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
      id: 'b5',
      topic: 'cause',
      level: 2,
      source: { lesson: 'pm.analyse.choose', quote: 'De matrix kiest wat je toetst, ze bewijst nooit een oorzaak.' },
      q: 'Een oorzaak staat bovenaan in je oorzaak-gevolgmatrix. In de data komt ze bij te late en bij tijdige orders even vaak voor. Wat doe je?',
      options: ['Haar toch aanpakken, omdat het team haar de hoogste score gaf', 'Haar als niet aangetoond noteren en de volgende van de lijst toetsen', 'De scores bijstellen tot ze bij de data passen en de totalen opnieuw uitrekenen', 'Langer blijven meten totdat er tussen de twee groepen wel een verschil te zien is'],
      answer: 'Haar als niet aangetoond noteren en de volgende van de lijst toetsen',
      why: 'De matrix ordent meningen en kiest wat je toetst; ze bewijst niets. Komt de oorzaak bij te late en tijdige orders even vaak voor, dan verklaart ze het verschil niet. Scores bijschaven of doormeten tot het klopt, is naar het antwoord toe werken.',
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
      id: 'b7',
      topic: 'cause',
      level: 3,
      source: { lesson: 'pm.analyse.delivery', quote: 'ontwerp je iets heel nieuws, dan past DMADV' },
      kind: 'best',
      q: 'Een netbeheerder wil een dienst opzetten die nog niet bestaat: klanten verkopen hun eigen stroom terug. Een collega wil dit aanpakken met DMAIC: meten hoe het nu gaat, de oorzaak zoeken en dat verbeteren. Wat is het beste voorstel?',
      options: ['Een ontwerpaanpak kiezen: bepalen wat klanten nodig hebben, ontwerpen en dan testen', 'DMAIC houden, met een lichte analyse van wat er bij de nieuwe dienst mis kan gaan', 'DMAIC houden, en eerst goed uitzoeken waar nu de meeste tijd verloren gaat', 'Meteen gaan bouwen, en van de eerste klanten horen wat er nog anders moet'],
      answer: 'Een ontwerpaanpak kiezen: bepalen wat klanten nodig hebben, ontwerpen en dan testen',
      close: 'DMAIC houden, met een lichte analyse van wat er bij de nieuwe dienst mis kan gaan',
      why: 'DMAIC begint met meten hoe het nu gaat, en hier is nog niets om te meten. Een ontwerpaanpak, zoals DMADV of een stage-gate, begint bij wat de klant nodig heeft. DMAIC met een lichte analyse wint als je iets invoert wat al bestaat, zoals een gekocht systeem.',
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
        "quote": "het antwoord hangt af van wie vraagt, de keten stopt waar de vrager iets kan doen"
      },
      "q": "Twee teams zoeken apart met 5 keer waarom naar de oorzaak van dezelfde klacht. Het ene komt uit bij een formulier, het andere bij de planning. Wat is de meest waarschijnlijke verklaring?",
      "options": [
        "Elke keten volgt wie er vraagt en wat die zelf kan veranderen",
        "Eén team vroeg te weinig door, want pas na vijf keer klopt het antwoord",
        "Een klacht heeft één grondoorzaak, dus een van de twee zit fout",
        "De teams hadden hun eerste vraag in andere woorden moeten stellen"
      ],
      "answer": "Elke keten volgt wie er vraagt en wat die zelf kan veranderen",
      "why": "Bij 5 keer waarom hangt de uitkomst af van wie vraagt, stopt de keten waar die iets kan doen en blijven oorzaken die samenwerken buiten beeld. Beide kunnen dus meespelen. Toets ze met data."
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
      "q": "Je hebt aangetoond dat een probleem komt door een regel van een andere afdeling. De manager daarvan is een collega van je sponsor en weet nog van niets. Wat is de beste eerste stap?",
      "options": [
        "De oorzaak in je rapport zetten en de stuurgroep erover laten beslissen",
        "De sponsor vragen om die manager aan te spreken, want zij heeft gezag",
        "Die manager apart het bewijs laten zien en vragen wie over dit cijfer gaat",
        "De oorzaak uit je rapport weglaten, want die regel valt buiten je eigen project"
      ],
      "answer": "Die manager apart het bewijs laten zien en vragen wie over dit cijfer gaat",
      "close": "De sponsor vragen om die manager aan te spreken, want zij heeft gezag",
      "why": "Hoort de manager het als eerste, dan kan hij fouten in je cijfers aanwijzen en zelf met een oplossing komen. In een rapport of vergadering voelt hij zich aangevallen. Via de sponsor wint als hij al eerder heeft geweigerd, of als het zonder haar gezag niet lukt."
    },
    {
      "id": "b11",
      "topic": "pareto",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.pareto",
        "quote": "De lijn eindigt altijd op 100%."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende getal in.",
      "text": 'Een grafiek heeft per soort klacht een staaf, van vaak naar zelden. Een lijn erboven telt de aandelen op: eerst 45%, dan 70%, dan 85%. Boven de laatste staaf staat die lijn op ___ procent.',
      "accept": [
        "100",
        "honderd"
      ],
      "choices": [
        "100",
        "80",
        "50",
        "20"
      ],
      "why": 'Alle soorten klachten samen zijn het hele probleem, dus de lijn eindigt op 100. Zo’n grafiek heet een pareto. De 80 en 20 komen uit een vuistregel over scheve verdelingen, niet uit het einde van de lijn.'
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
      "q": "De sponsor wil dat het team minder uren kwijt is aan herwerk. Een pareto op aantal fouten zet “verkeerd tarief” bovenaan, een pareto op verloren uren “ontbrekende locatiegegevens”. Wat is de beste keuze?",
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
      "q": "Een collega laat een pareto zien: een staafdiagram van welke oorzaken het vaakst voorkomen. Bij welke signalen vertrouw je die grafiek niet meteen? Kies alle juiste antwoorden.",
      "options": [
        "De staaf ‘overig’ is 25% van het totaal",
        "Halverwege de periode zijn de soorten oorzaken veranderd",
        "Er staat geen bron of periode bij",
        "De eerste staaf is veel groter dan de rest",
        "De staven staan op volgorde van groot naar klein"
      ],
      "answers": [
        "De staaf ‘overig’ is 25% van het totaal",
        "Halverwege de periode zijn de soorten oorzaken veranderd",
        "Er staat geen bron of periode bij"
      ],
      "why": "In een grote staaf ‘overig’ kan een belangrijke oorzaak verstopt zitten. Veranderen de soorten halverwege, dan tel je verschillende dingen bij elkaar op. En zonder bron of periode kan niemand het nagaan. Een grote eerste staaf en de volgorde van groot naar klein horen juist bij een pareto."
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
      id: 'b20',
      topic: 'pareto',
      level: 4,
      source: { lesson: 'pm.analyse.rescope', quote: 'wijst op het systeem: het proces als geheel, niet op een fout op één plek.' },
      q: 'Je project moet een verlies halveren. Je analyse vindt zes oorzaken, die elk 14 tot 20% van dat verlies geven. Geen enkele springt eruit. Wat adviseer je de sponsor?',
      options: ['Zes losse verbeterplannen maken, zodat ieder team aan een eigen oorzaak kan werken', 'De twee grootste oorzaken aanpakken, want samen geven die 40% van het verlies', 'De telling weggooien en opnieuw meten, want er hoort een grootste oorzaak te zijn', 'Het hele proces opnieuw ontwerpen, en anders het doel kleiner maken of stoppen'],
      answer: 'Het hele proces opnieuw ontwerpen, en anders het doel kleiner maken of stoppen',
      why: 'Zijn zes oorzaken bijna even groot, dan zit het probleem in het proces als geheel. Met de twee grootste haal je hooguit 40%, dus geen helft. Zes losse plannen kosten veel en repareren elk een klein stukje. Lukt een nieuw ontwerp niet, dan is een kleiner doel of stoppen eerlijker.',
      variant: 'pm.analyse.rescope#r2',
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
      "text": 'De ploegleider weet het zeker: de afkeur komt door de nieuwe lijm. Niemand heeft het nagemeten. Behandel zijn idee daarom als een ___, die je toetst voordat je iets verandert.',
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
      "why": 'Een hypothese is een idee dat je kunt toetsen, bijvoorbeeld door de afkeur met oude en nieuwe lijm te vergelijken. Pas als de cijfers het steunen, noem je het een oorzaak. Een verhaal dat goed klinkt, is nog geen feit.'
    },
    {
      "id": "b22",
      "topic": "verify",
      "level": 1,
      "source": {
        "lesson": "pm.analyse.hypothesis",
        "quote": "“Ontwerp heeft meer mensen nodig” is een oplossing. “Mensen geven er niet om” is een oordeel."
      },
      "kind": "match",
      "q": "Je onderzoekt klachten over verkeerde leveringen uit een magazijn. In een overleg hoor je vier uitspraken. Wat voor uitspraak is elk?",
      "pairs": [
        [
          "“We moeten er een orderpicker bij aannemen”",
          "Een oplossing"
        ],
        [
          "“Die nachtploeg interesseert het gewoon niet”",
          "Een oordeel over mensen"
        ],
        [
          "“Er komen te veel pakketten retour”",
          "Een vaststelling zonder oorzaak"
        ],
        [
          "“Spoedorders gaan vaker fout dan gewone orders”",
          "Een toetsbare hypothese"
        ]
      ],
      "why": "Of spoedorders vaker fout gaan, kun je met cijfers nagaan: het klopt of het klopt niet. Een extra orderpicker is al een oplossing, terwijl je de oorzaak nog niet weet. Dat iemand het niets kan schelen, is een oordeel waar je niets mee kunt meten. En te veel retouren is het probleem zelf, nog geen verklaring."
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
      "q": "Je wilt laten zien of een nieuwe werkwijze de wachttijd echt verandert. Twaalf weken lang heb je gemeten hoe het nu gaat. Zet de volgende stappen in de goede volgorde.",
      "items": [
        "De middelste waarde (mediaan) van die twaalf weken bepalen",
        "De nieuwe werkwijze invoeren",
        "De wachttijd van de weken daarna in een lijngrafiek (run chart) zetten",
        "Kijken of zes of meer weken op rij aan één kant van de mediaan liggen"
      ],
      "why": "De mediaan leg je vast voordat er iets verandert. Kies je hem achteraf, dan kun je de uitkomst mooier maken dan hij is. Eén goede week kan toeval zijn; zes weken op rij aan dezelfde kant is dat zelden. Pas dan mag je van een verschil spreken."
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
      "q": "Een proef met een nieuw intakeformulier liep in één regio, en de retouren daalden daar in alle zes weken. De sponsor beslist nu of het formulier overal wordt ingevoerd. Welke zin in je verslag is het best?",
      "options": [
        "“Het nieuwe intakeformulier verlaagt de retouren in de hele afdeling.”",
        "“Het formulier is bewezen effectief, want alle zes weken verbeterden.”",
        "“Er is een eerste, kleine aanwijzing dat het formulier helpt, maar er is meer onderzoek nodig.”",
        "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”"
      ],
      "answer": "“In één regio daalden de retouren in alle zes weken; de andere regio’s hebben we nog niet getest.”",
      "why": "Deze zin zegt wat je zag, waar je het zag en wat je nog niet weet. Daarmee kan de sponsor kiezen, bijvoorbeeld voor een tweede regio. “In de hele afdeling” en “bewezen effectief” beloven meer dan één regio kan laten zien. En “een kleine aanwijzing” verzwijgt juist hoe duidelijk het in die regio was."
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
      "text": 'Een fabriek moet van de wet elk kwartaal haar uitstoot meten. De klant zou daar niet apart voor betalen. Die stap voegt voor hem geen waarde toe, maar is wel ___.',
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
      "why": 'Wat de wet vraagt, kun je niet schrappen, ook al betaalt de klant er niet voor. Je kunt het wel eenvoudiger of sneller doen. Overbodig wordt de stap pas als de eis wegvalt.'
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
      "q": "Je bekijkt de stappen van een nieuwe stroomaansluiting bij een netbeheerder. Koppel elke stap aan de soort werk waar hij bij hoort.",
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
      "why": "De gegevens zijn er al, dus ze opnieuw typen levert niemand iets op. De klant vraagt niet om de veiligheidscontrole, maar de wet wel, dus die kun je niet schrappen. Voor het ontwerp van zijn aansluiting komt en betaalt de klant."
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
      "q": "Een afdeling is 90% van de tijd bezet, en werk wacht er gemiddeld 6 dagen. De wachttijd groeit mee met een factor: die is 9 bij een bezetting van 90% en 3 bij 75%. Wat verwacht je bij 75%, voor hetzelfde werk?",
      "options": [
        "Zo’n 5 dagen: de bezetting daalt een zesde, het wachten dus ook",
        "6 dagen: onder 100% bezetting hangt het wachten er niet van af",
        "Zo’n 3 dagen: het wachten halveert als de bezetting 15 punten daalt",
        "Zo’n 2 dagen: de factor daalt tot een derde, met meer lege uren"
      ],
      "answer": "Zo’n 2 dagen: de factor daalt tot een derde, met meer lege uren",
      "why": "Van 9 naar 3 is een derde, dus ook van het wachten blijft een derde over: 6 ÷ 3 = 2 dagen. Daar staat iets tegenover: mensen hebben vaker even niets te doen. Leg de sponsor dus beide voor, het kortere wachten en de prijs van die lege uren."
    }
  ]
};

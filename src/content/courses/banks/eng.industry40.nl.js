// Test bank eng.industry40 (Nederlands): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      id: "b1",
      topic: "quality",
      level: 1,
      source: {
        lesson: "eng.industry40.dimensions",
        quote: "Validiteit: past elke waarde in het afgesproken formaat en bereik?"
      },
      kind: "match",
      q: "Gegevens kunnen op verschillende manieren slecht zijn. Wat is er mis in elke situatie?",
      pairs: [
        ["In het veld voor het gewicht staat “n.v.t.” in plaats van een getal", "De waarde heeft een verkeerde vorm (validiteit)"],
        ["Verkoop en service hebben dezelfde klacht allebei ingevoerd", "Hetzelfde staat er dubbel in (uniciteit)"],
        ["De uitslag van het lab komt als de batch al bij de klant is", "De gegevens zijn te laat (tijdigheid)"],
        ["Een tank is volgens het ene systeem 40% vol en volgens het andere 55%", "Twee bronnen spreken elkaar tegen (consistentie)"],
      ],
      why: "Elk probleem vraagt een andere oplossing. Tekst in een getalveld kan het systeem weigeren. Dubbele klachten voorkom je met één plek om ze in te voeren. Een late uitslag vraagt een sneller lab of later verzenden. En bij twee tankstanden moet je uitzoeken welke bron klopt, want de gegevens zelf vertellen dat niet.",
    },
    {
      id: "b2",
      topic: "quality",
      level: 1,
      source: {
        lesson: "eng.industry40.dimensions",
        quote: "Hetzelfde stoplog kan goed genoeg zijn voor een pareto-diagram per maand en te slecht voor een live scherm."
      },
      kind: "mc",
      q: "In een verffabriek komen de mengcijfers van een batch pas vier uur na het mengen in de database. Een collega noemt die gegevens daarom “onbruikbaar”. Voor welk gebruik heeft hij gelijk?",
      options: [
        "De schoonmaaktijden van twee kwartalen met elkaar vergelijken",
        "Uitzoeken met welke grondstof er vorig jaar problemen waren",
        "Meteen na het mengen beslissen of de verf naar de vullijn mag",
        "Uitrekenen hoeveel energie een batch gemiddeld heeft gekost",
      ],
      answer: "Meteen na het mengen beslissen of de verf naar de vullijn mag",
      why: "Of gegevens goed genoeg zijn, hangt af van wat je ermee doet. De verf moet nu verder, en de cijfers komen pas over vier uur. Kijk je terug op een kwartaal of een jaar, dan maken vier uur niets uit.",
    },
    {
      id: "b3",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Oudere machines spreken vaak alleen Modbus, een simpel protocol uit de jaren zeventig, of iets eigens."
      },
      kind: "mc",
      q: "Een nieuwe en een oude machine sturen gegevens naar hetzelfde systeem. De nieuwe stuurt “temperatuur: 145,0 °C”. De oude stuurt voor dezelfde temperatuur alleen “vak 12: 1450”. Welk extra werk vraagt de oude machine?",
      options: [
        "De waarden vaker ophalen, want een oude machine meet grover",
        "Vastleggen wat elk vak betekent en hoe je het omrekent",
        "Een tweede computer plaatsen die alleen oude machines uitleest",
        "De waarden laten overtypen, want uitlezen is niet betrouwbaar",
      ],
      answer: "Vastleggen wat elk vak betekent en hoe je het omrekent",
      why: "Zonder uitleg weet niemand dat 1450 hier 145,0 graden betekent. Oude machines gebruiken vaak Modbus, dat alleen genummerde vakken met kale getallen stuurt. Nieuwere gebruiken vaak OPC UA, dat naam en eenheid meestuurt. Eén computer kan beide talen lezen. Hoe vaak je meet, hangt af van hoe snel de temperatuur verandert.",
    },
    {
      id: "b4",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Daarna volgt contextualisering: toevoegen welke order, welk product en welke dienst draaide, want een stroom tagwaarden, de benoemde datapunten in een PLC, betekent zonder die context niets."
      },
      q: "Een verpakkingslijn had dinsdag veel afkeur, misschien door de folie van een nieuwe leverancier. De lijn bewaart 40 meetwaarden, zoals snelheid en temperatuur, maar niet welke folie erop zat. Wat is de beste volgende stap?",
      options: [
        "De 40 meetwaarden opschonen, zodat tijden en eenheden kloppen",
        "Uitzoeken wanneer welke folie erop zat, en de afkeur vergelijken",
        "Een model laten zoeken welke meetwaarde de afkeur voorspelt",
        "De leverancier vragen of zijn eigen metingen goed waren",
      ],
      answer: "Uitzoeken wanneer welke folie erop zat, en de afkeur vergelijken",
      why: "De vraag gaat over de folie, en juist die staat niet in de gegevens. Weet je per uur welke folie erop zat, dan zie je of de nieuwe meer afkeur geeft dan de oude. Een model of schonere meetwaarden helpen niet, zolang de folie ontbreekt. Leg dit voortaan bij elke rolwissel vast.",
    },
    {
      id: "b5",
      topic: "quality",
      level: 2,
      source: {
        lesson: "eng.industry40.machinedata",
        quote: "Sample je te traag, dan verdwijnen korte stops; sample je alles te snel, dan loopt de opslag vol met ruis."
      },
      kind: "mc",
      q: "Een computer vraagt elke minuut aan een machine of ze draait. Dat blijkt 98% van de tijd zo te zijn. Operators zien haar meerdere keren per uur 20 tot 40 seconden stilstaan. Hoe komt dat verschil waarschijnlijk?",
      options: [
        "De verbinding met de computer valt soms weg",
        "De klok van de machine loopt voor",
        "De operators vullen bij een korte stop geen reden in",
        "De meeste stops vallen tussen twee vragen in",
      ],
      answer: "De meeste stops vallen tussen twee vragen in",
      why: "Een stop van 30 seconden past makkelijk tussen twee metingen die een minuut uit elkaar liggen. Laat de machine liever zelf een bericht sturen zodra ze stopt of start: dan staat elke stop erin. Een klok die voorloopt verschuift tijden, maar haalt geen stops weg. Over een netwerk dat wegvalt, zegt niemand iets.",
    },
    {
      id: "b6",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "Daarom kijk je eerst in de stamdata als een KPI te mooi of te slecht lijkt."
      },
      kind: "all",
      q: "Een bottellijn begint met een nieuw product. Volgens het systeem maakt ze nu 30% meer, maar er komen evenveel pallets af. Wat controleer je om de fout te vinden? Kies alle juiste antwoorden.",
      options: [
        "Of het systeem nu flessen telt in plaats van dozen",
        "Of de lijn genoeg redenen voor stilstand heeft",
        "Of het aantal flessen per machineslag klopt",
        "Of operators voortaan met de hand kunnen tellen",
        "Of het systeem in één uur evenveel telt als jij",
        "Of dit het nieuwe doel kan worden",
      ],
      answers: [
        "Of het systeem nu flessen telt in plaats van dozen",
        "Of het aantal flessen per machineslag klopt",
        "Of het systeem in één uur evenveel telt als jij",
      ],
      why: "De pallets zeggen dat er niets extra’s is gemaakt, dus de fout zit in het tellen. Het systeem rekent machineslagen om naar producten met gegevens die iemand bij het nieuwe product invulde. Stilstandsredenen veranderen dat aantal niet. Met de hand tellen kost elke dag werk en laat de foute instelling staan.",
    },
    {
      id: "b7",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "Veel MES-projecten lopen vast omdat die te laat worden opgeschoond, of omdat operators extra moeten typen en er niets voor terugkrijgen."
      },
      kind: "best",
      q: "Een fabriek maakt elke maand een paar varianten van bestaande producten. De planner vult de cyclustijd pas in als de rapporten na de eerste order vreemde cijfers tonen. Wat is de beste verandering?",
      options: [
        "Starten met een geschatte cyclustijd, en die later verbeteren",
        "Nieuwe varianten de eerste maand uit de rapporten houden",
        "Een order pas vrijgeven als de cyclustijd is ingevuld",
        "Operators de cyclustijd laten invullen tijdens de eerste order",
      ],
      answer: "Een order pas vrijgeven als de cyclustijd is ingevuld",
      close: "Starten met een geschatte cyclustijd, en die later verbeteren",
      why: "Een variant lijkt op wat je al maakt, dus je kunt de cyclustijd vooraf bepalen. Dan kloppen de rapporten vanaf de eerste order. Achteraf verbeteren is de betere keuze bij een echt nieuw proces, waarvan niemand de snelheid kent. Maar dan moet iemand dat wel doen, en juist dat blijft hier liggen.",
    },
    {
      id: "b8",
      topic: "quality",
      level: 3,
      source: {
        lesson: "eng.industry40.mes",
        quote: "Traceerbaarheid (traceability), of genealogie, legt vast welke grondstofpartijen in welke eindpartijen of serienummers zijn gegaan, terug en vooruit."
      },
      kind: "order",
      q: "Een klant stuurt een tandwielkast terug met een gescheurde kunststof behuizing. Misschien was een partij kunststof slecht. Je wilt de andere klanten met diezelfde kunststof waarschuwen. Zet de stappen in de goede volgorde.",
      items: [
        "Opzoeken uit welke partij kunststof deze behuizing komt",
        "Opzoeken welke andere tandwielkasten uit die partij zijn gemaakt",
        "Nagaan naar welke klanten die tandwielkasten zijn verzonden",
        "Die klanten bellen en afspreken wat er gebeurt",
      ],
      why: "Je gaat eerst terug, van het product naar het materiaal. Zonder die partij weet je niet waar je naar zoekt. Daarna ga je vooruit, naar alles wat ervan gemaakt is. Pas dan zie je welke klanten het hebben. Bel je eerder, dan maak je klanten ongerust die niets mankeert.",
    },
    {
      id: "b9",
      topic: "quality",
      level: 4,
      source: {
        lesson: "eng.industry40.dqrules",
        quote: "Een versheidscontrole (is deze tag het afgelopen uur veranderd?) en een volumecontrole (bracht de laadronde van vannacht het gebruikelijke aantal rijen?) vangen wat bereikregels missen."
      },
      kind: "gap",
      q: "Elke nacht zet een programma metingen in een database. Vannacht stopte het halverwege. De metingen die er staan, zijn van vannacht, goed ingevuld en niet dubbel. Er ging dus geen alarm af. Welke controle had dit wel gevonden?",
      text: "Een controle op het ___ van de metingen.",
      accept: ["aantal"],
      choices: ["aantal","tijdstip","formaat","bereik"],
      why: "Elke meting op zich is goed; er zijn er alleen te weinig, bijvoorbeeld 21.000 in plaats van 48.000. Dat zie je pas als je telt en vergelijkt met een normale nacht. Dat heet een volumecontrole. Een controle op tijdstip vindt niets, want de metingen zijn van vannacht. Ook aan het formaat en het bereik van de waarden mankeert niets.",
    },
    {
      id: "b10",
      topic: "quality",
      level: 4,
      source: {
        lesson: "eng.industry40.dqrules",
        quote: "Los het op bij de bron, niet in het rapport."
      },
      kind: "all",
      q: "Op elke pallet hoort een partijnummer. Op lijn 2 daalde het deel met een nummer in drie weken van 99% naar 91%. Je wilt de oorzaak vinden, en tot die tijd ongelukken voorkomen. Wat doe je? Kies alle juiste antwoorden.",
      options: [
        "De pallets zonder nummer uit het rapport halen",
        "Kijken of nummers vooral bij één dienst ontbreken",
        "De ontbrekende nummers laten schatten en invullen",
        "Uitzoeken wat er drie weken geleden veranderde",
        "De eis voor lijn 2 verlagen naar 90%",
        "De gebruikers van de nummers waarschuwen",
      ],
      answers: [
        "Kijken of nummers vooral bij één dienst ontbreken",
        "Uitzoeken wat er drie weken geleden veranderde",
        "De gebruikers van de nummers waarschuwen",
      ],
      why: "Kijk wanneer en waar het misgaat, dan vind je de oorzaak. Tot die weg is, moeten anderen weten dat er nummers ontbreken. Anders missen ze pallets als een partij terug moet. Weglaten en de eis verlagen maken alleen het cijfer mooier. Een geschat nummer is erger: dat kan de verkeerde pallet aanwijzen.",
    },
    // ---- dashboards: dashboards and visual management ----
    {
      id: "b11",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "In de praktijk: een simpele staaf of lijn met het doel als dunne lijn wint van een meter (gauge), die veel ruimte kost voor één getal."
      },
      q: "Een team houdt acht weken lang bij welk deel van de producten in één keer goed was. In één blik wil het zien of dat beter of slechter wordt. Welke weergave past?",
      options: [
        "Een meter met de stand van vandaag in groen, geel of rood",
        "Een tabel met 56 dagen, met de slechte in rood",
        "Een cirkel met het totaal over acht weken",
        "Een grafiek met een lijn voor de dagen en een voor het doel",
      ],
      answer: "Een grafiek met een lijn voor de dagen en een voor het doel",
      why: "Bij een lijn zie je in één oogopslag of het stijgt of daalt, en hoe ver je van het doel zit. Een meter toont alleen vandaag. In een tabel moet je 56 getallen lezen om het verloop te vinden. Een cirkel geeft één totaal, dus zonder verloop.",
    },
    {
      id: "b12",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "Een voorlopende indicator beweegt vóór het resultaat, zoals het aandeel omstellingen volgens de standaard, of het aantal openstaande onderhoudsacties."
      },
      kind: "all",
      q: "Een fabriek wil getallen op het bord die waarschuwen vóórdat een order te laat komt, zodat ze nog kan ingrijpen. Welke getallen doen dat? Kies alle juiste antwoorden.",
      options: [
        "Hoeveel orders er vorige maand op tijd zijn geleverd",
        "Voor hoeveel lopende orders al het materiaal er is",
        "Hoeveel klanten er dit kwartaal klaagden over late orders",
        "Hoeveel leveringen voor volgende week al vertraagd zijn",
        "Hoelang de orders van vorige week gemiddeld duurden",
      ],
      answers: [
        "Voor hoeveel lopende orders al het materiaal er is",
        "Hoeveel leveringen voor volgende week al vertraagd zijn",
      ],
      why: "Ontbreekt er materiaal of is een leverancier te laat, dan is de order nog niet te laat en kun je ingrijpen. Zo’n getal heet een voorlopende indicator. De andere drie tellen orders die al geleverd zijn. Daar leer je van, maar voor die klanten is het te laat.",
    },
    {
      id: "b13",
      topic: "dashboards",
      level: 1,
      source: {
        lesson: "eng.industry40.kpi",
        quote: "En het is om te volgen, niet om te graven; graven hoort in een apart rapport."
      },
      kind: "all",
      q: "Een team overlegt elke ochtend een kwartier. Het beslist dan welke orders voorgaan en waar mensen nodig zijn. Op het scherm past maar weinig. Wat hoort erop? Kies alle juiste antwoorden.",
      options: [
        "Welke orders waarschijnlijk te laat worden verzonden",
        "De stilstand per lijn over de laatste twaalf maanden",
        "Een menu om zelf een lijn en een periode te kiezen",
        "Welke leveringen vandaag en morgen nog moeten komen",
        "De onderdelen die onderhoud nodig heeft en wil bestellen",
        "Hoeveel er gisteren per lijn in één keer goed was",
      ],
      answers: [
        "Welke orders waarschijnlijk te laat worden verzonden",
        "Welke leveringen vandaag en morgen nog moeten komen",
        "Hoeveel er gisteren per lijn in één keer goed was",
      ],
      why: "Kijk bij elk getal of het team er vanochtend iets mee kan beslissen. Een order in gevaar krijgt voorrang, een late levering verschuift het plan, en een lijn met veel fouten heeft mensen nodig. Een jaar stilstand uitpluizen of zelf zoeken kost tijd die er in 15 minuten niet is. Dat hoort in een apart rapport.",
    },
    {
      id: "b14",
      topic: "dashboards",
      level: 2,
      source: {
        lesson: "eng.industry40.powerbi",
        quote: "Data van servers in de fabriek gaan via een on-premises data gateway."
      },
      kind: "mc",
      q: "Een analist maakt op zijn laptop in de fabriek een rapport in Power BI. De gegevens komen van een server in de fabriek. Op de laptop werkt het, maar in de cloud mislukt het verversen. Wat ontbreekt er?",
      options: [
        "Een programma dat cloud en server verbindt",
        "Een duurdere licentie, die vaker mag verversen",
        "Een kolom die in de cloud de cijfers uitrekent",
        "Een kopie van het rapport op een tweede laptop",
      ],
      answer: "Een programma dat cloud en server verbindt",
      why: "De laptop zit in het netwerk van de fabriek, de cloud niet. Een gateway draait in de fabriek en stuurt de gegevens veilig door. Een duurdere licentie laat je vaker per dag verversen, maar legt geen verbinding. Een kolom rekent met gegevens die al binnen zijn, en een tweede laptop verandert niets aan de cloud.",
    },
    {
      id: "b15",
      topic: "dashboards",
      level: 2,
      source: {
        lesson: "eng.industry40.powerbi",
        quote: "IT-fundamenten (eng.itbasics) legt het stermodel uit en waarom slordige koppelingen dubbel tellen."
      },
      kind: "mc",
      q: "Een analist koppelt in een rapport elke stop aan de orders die toen liepen. Sindsdien toont het rapport bijna twee keer zoveel stilstand als het productiesysteem zelf. Wat is er waarschijnlijk aan de hand?",
      options: [
        "Het productiesysteem mist korte stops, en het rapport niet",
        "Oude en nieuwe gegevens staan in het rapport door elkaar",
        "Een stop telt mee voor elke order die toen liep",
        "Het rapport telt de geplande pauzes mee als stilstand",
      ],
      answer: "Een stop telt mee voor elke order die toen liep",
      why: "Liepen er drie orders tegelijk, dan maakt de koppeling van een stop van één uur drie regels van één uur. Tel je die op, dan krijg je drie uur stilstand. Dat het misgaat sinds de koppeling, wijst daar ook op. Laat elke stop daarom één keer in een eigen tabel staan.",
    },
    {
      id: "b16",
      topic: "dashboards",
      level: 3,
      source: {
        lesson: "eng.industry40.floor",
        quote: "Veel Lean-fabrieken werken met getrapt overleg (tiered meetings): tier 1 bij de lijn aan het begin van elke dienst, tier 2 voor de afdeling, tier 3 voor de fabriek, waarbij elke laag doorgeeft wat hij zelf niet kan oplossen."
      },
      q: "Lijn 5 loopt al drie dagen achter, omdat een leverancier te laat levert. Elke ochtend is er overleg per lijn, dan per afdeling en dan voor de fabriek, waar inkoop bij zit. Wat is nu de beste stap voor het team?",
      options: [
        "Het probleem doorgeven aan het overleg van de afdeling",
        "Het probleem meteen in het overleg van de fabriek brengen",
        "Het op het bord van de lijn laten tot de levering er is",
        "Zelf de leverancier bellen namens het team van lijn 5",
      ],
      answer: "Het probleem doorgeven aan het overleg van de afdeling",
      why: "Een team lost op wat het zelf kan, en geeft de rest één laag hoger door. De afdeling kan misschien nu al schuiven met orders. Lukt dat niet, dan gaat het probleem dezelfde ochtend door naar het fabrieksoverleg, waar inkoop zit. Overslaan wint dus geen tijd, en zo krijgt de fabrieksleiding elk klein probleem op tafel.",
    },
    {
      id: "b17",
      topic: "dashboards",
      level: 3,
      source: {
        lesson: "eng.industry40.floor",
        quote: "Een scherm kan andon-oproepen tonen, maar vervangt de oproep zelf niet."
      },
      kind: "best",
      q: "Operators kunnen met een knop om hulp vragen. Sinds kort verschijnt die oproep alleen op een scherm aan de muur, en de teamleider loopt meestal ergens anders. Hulp komt nu twee keer zo laat. Wat is de beste oplossing?",
      options: [
        "Na vijf minuten zonder reactie op de oproep het afdelingshoofd een bericht sturen",
        "Het scherm groter maken en op een drukkere plek hangen",
        "De teamleider vragen om vaker op het scherm te kijken",
        "Bij de lijn een lamp en een geluid zetten, naast het scherm",
      ],
      answer: "Bij de lijn een lamp en een geluid zetten, naast het scherm",
      close: "Na vijf minuten zonder reactie op de oproep het afdelingshoofd een bericht sturen",
      why: "De teamleider merkt een geluid ook als hij niet naar een scherm kijkt. Het scherm blijft handig om te zien hoe vaak er hulp nodig is. Een bericht na vijf minuten is de beste stap als de oproep wel aankomt, maar soms niemand reageert. Hier komt de oproep niet eens aan.",
    },
    {
      id: "b18",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "Veel locaties lopen elke maand alle alerts na en schrappen die waar niemand op handelde."
      },
      kind: "best",
      q: "Engineers mogen zelf automatische waarschuwingen instellen. Nu zijn het er 400, en op de meeste reageert niemand. De directie wil een centraal team dat alles goedkeurt. Engineers vrezen dat nuttige waarschuwingen dan te lang wachten. Wat is de beste aanpak?",
      options: [
        "Het centrale team laten beslissen welke nuttig zijn",
        "Een eigenaar en actie eisen, en ongebruikte wissen",
        "De waarschuwingen uitzetten die het vaakst afgaan",
        "De waarschuwingen verzamelen in één mail per dag",
      ],
      answer: "Een eigenaar en actie eisen, en ongebruikte wissen",
      close: "Het centrale team laten beslissen welke nuttig zijn",
      why: "Wie moet opschrijven wie wat gaat doen, maakt vanzelf minder zinloze waarschuwingen. Wissen ruimt de oude op. Een centraal team is beter bij de paar waarschuwingen over veiligheid, maar voor alle 400 wordt het een wachtrij. Een waarschuwing die vaak afgaat, kan juist een echt probleem melden, en in een dagelijkse mail komt ze te laat.",
    },
    {
      id: "b19",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "Voeg bij snelle sensorwaarden persistentie toe: alleen alarmeren als de waarde bijvoorbeeld drie aflezingen achter elkaar buiten de grens blijft, zodat één ruizige aflezing niemand wakker maakt."
      },
      q: "Een koelcel meet elke minuut de temperatuur. Gaat de deur open, dan is het 2 tot 4 minuten te warm. Dat is onschuldig, maar na 30 minuten kan het voedsel bederven. Wanneer kan er het beste een waarschuwing komen?",
      options: [
        "Als het twee metingen na elkaar te warm is",
        "Als het één keer 2 °C boven de grens is",
        "Als het 10 minuten na elkaar te warm is",
        "Als het 30 minuten na elkaar te warm is",
      ],
      answer: "Als het 10 minuten na elkaar te warm is",
      why: "Na 10 minuten kan het de deur niet meer zijn, en er zijn nog 20 minuten om iets te doen. Bij twee metingen gaat er nog steeds een waarschuwing uit bij elke open deur. Na 30 minuten is het te laat. Met een hogere grens mis je een koelcel die langzaam een beetje te warm wordt.",
    },
    {
      id: "b20",
      topic: "dashboards",
      level: 4,
      source: {
        lesson: "eng.industry40.alerts",
        quote: "Als niemand erop zou handelen, is het informatie."
      },
      kind: "match",
      q: "Vier signalen in een fabriek vragen niet allemaal evenveel haast. Wat is de beste manier om elk signaal door te geven?",
      pairs: [
        ["Een metaaldetector keurt plotseling veel meer voedsel af", "Nu iemand bellen"],
        ["Een lijn haalde op drie van de laatste vijf dagen haar doel niet", "Bespreken in het weekoverleg"],
        ["Vandaag was 97,1% in één keer goed, bij een doel van 97,5%", "Op het bord laten staan, zonder bericht"],
        ["Het rapport voor het overleg van morgen is niet ververst", "Vandaag een bericht sturen, bellen hoeft niet"],
      ],
      why: "Vraag wat er gebeurt als niemand nu iets doet. Metaal in voedsel is gevaarlijk, dus iemand moet meteen komen. Het rapport kan wachten tot vanmiddag, maar niet tot morgen. Een doel dat steeds niet gehaald wordt, vraagt een oorzaak, en die zoek je niet in vijf minuten. Eén dag net onder het doel kan toeval zijn.",
    },
    // ---- integration: integration ----
    {
      id: "b21",
      topic: "integration",
      level: 1,
      source: {
        lesson: "eng.industry40.stack",
        quote: "Dezelfde productie is vaak drie verschillende getallen."
      },
      q: "Lijn 3 had vorige week volgens het ene systeem een OEE van 78% en volgens het andere 84%. De plantmanager vraagt welk getal klopt. Wat zoek je als eerste uit?",
      options: [
        "Hoe elk systeem rekent, bijvoorbeeld of pauzes meetellen",
        "Welk systeem het vaakst ververst, en dus het nieuwste is",
        "Welk systeem het dichtst bij de machine zit",
        "Of de operators van lijn 3 een van de twee herkennen",
      ],
      answer: "Hoe elk systeem rekent, bijvoorbeeld of pauzes meetellen",
      why: "Telt het ene systeem de pauzes mee en het andere niet, dan kunnen ze allebei goed rekenen en toch verschillen. Pas als je dat weet, kun je afspreken welke berekening de fabriek gebruikt. Dicht bij de machine zitten of vaak verversen zegt niets over hoe er gerekend wordt.",
    },
    {
      id: "b22",
      topic: "integration",
      level: 1,
      source: {
        lesson: "eng.industry40.stack",
        quote: "De PLC zit het dichtst bij de werkelijkheid; bestaande systemen zijn sneller en veiliger aan te tappen."
      },
      q: "Een team wil een rapport met de temperatuur van een oven per minuut. Een database in de fabriek, de historian, bewaart die temperatuur al om de 5 seconden. Een ontwikkelaar wil liever de besturing van de oven uitlezen. Wat adviseer je?",
      options: [
        "Lees de besturing uit, want die zit het dichtst bij de oven",
        "Lees de besturing uit, zodra IT het netwerk heeft opengezet",
        "Lees het MES uit, want dat weet ook welke order er draait",
        "Lees de historian uit, want die bewaart vaak genoeg een waarde",
      ],
      answer: "Lees de historian uit, want die bewaart vaak genoeg een waarde",
      why: "Een waarde om de 5 seconden is ruim genoeg voor een rapport per minuut. Een extra programma belast de besturing (PLC) die de oven laat draaien, dus daar moet ook de besturingsengineer iets van vinden, niet alleen IT. Het MES kent orders, maar bewaart zulke snelle metingen meestal niet.",
    },
    {
      id: "b23",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "Incrementeel laden (incremental load) haalt alleen op wat nieuw of gewijzigd is sinds de vorige run; dat is sneller, maar mist correcties op oude records als het daar niet voor ontworpen is."
      },
      kind: "mc",
      q: "Elke nacht haalt een programma nieuwe metingen van het lab op voor een rapport. Vandaag om 14:00 uur verbetert het lab een meting van vorige week. De volgende ochtend toont het rapport nog de oude waarde. Hoe komt dat waarschijnlijk?",
      options: [
        "Het programma draaide voordat het lab de meting verbeterde",
        "Het rapport ververst pas aan het eind van de week",
        "Het programma zoekt naar nieuwe metingen, en deze was er al",
        "Het programma houdt waarden tegen die te veel afwijken",
      ],
      answer: "Het programma zoekt naar nieuwe metingen, en deze was er al",
      why: "De meting stond er al; alleen de waarde is veranderd. Alleen het nieuwe ophalen is snel, maar zo mis je verbeteringen. De oplossing is om ook te kijken wanneer een meting voor het laatst gewijzigd is. Het lab voerde de verbetering overdag in, dus het programma draaide daarna. Vroeg draaien is hier de oorzaak niet.",
    },
    {
      id: "b24",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "Veel platforms noemen hun lagen brons (ruw), zilver (opgeschoond) en goud (klaar voor rapporten), de zogeheten medallion-architectuur; de namen verschillen."
      },
      q: "Een fabriek bewaart gegevens in drie lagen. Brons is ruw, zilver is opgeschoond, en goud is opgeteld volgens vaste afspraken. Een nieuw rapport over afkeur moet kloppen met de andere rapporten. Uit welke laag haalt het nieuwe rapport zijn cijfers?",
      options: [
        "Uit brons, want daar zitten de meeste details in",
        "Uit goud, want dan telt het op dezelfde manier",
        "Uit zilver, want dan kan het rapport zelf nog optellen",
        "Uit de machines zelf, want dan is het cijfer het nieuwst",
      ],
      answer: "Uit goud, want dan telt het op dezelfde manier",
      why: "Het tellen is in goud één keer gedaan, volgens één afspraak over wat afkeur is. Haalt elk rapport ruwe gegevens op, dan rekent ieder op zijn eigen manier en krijg je verschillende cijfers. Dat geldt ook als je rechtstreeks uit de systemen leest. Wil je één vreemd stuk uitzoeken, dan is brons wel handig.",
    },
    {
      id: "b25",
      topic: "integration",
      level: 2,
      source: {
        lesson: "eng.industry40.pipeline",
        quote: "Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt."
      },
      q: "Een fabriek bewaart elke seconde de waarden van 3.000 meetpunten. Een team wil alles naar de betaalde cloud sturen, “voor AI, later”. Het hoofdkantoor leest nu één keer per week hoeveel energie elke lijn verbruikt. Wat adviseer je?",
      options: [
        "Stuur een weektotaal door, en bewaar de rest in de fabriek",
        "Stuur de 3.000 meetpunten door, want AI heeft details nodig",
        "Stuur de meetpunten door die het meeste energie meten",
        "Stuur niets door, en geef het hoofdkantoor toegang tot de fabriek",
      ],
      answer: "Stuur een weektotaal door, en bewaar de rest in de fabriek",
      why: "Voor een weekrapport heb je geen waarden per seconde nodig. Alles doorsturen kost elke maand geld voor niets. Er gaat niets verloren: de details blijven in de fabriek en kunnen later alsnog mee. Laat je het hoofdkantoor zelf zoeken, dan heeft het geen rapport meer, en krijgen mensen van buiten toegang tot het systeem dat de fabriek nodig heeft.",
    },
    {
      id: "b26",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "Typische fout: een data-eigenaar die op papier staat maar nooit iets beslist."
      },
      kind: "best",
      q: "Operators kiezen bij stilstand een reden uit een lijst. IT wijzigt die lijst voor iedereen die erom vraagt, en daardoor kloppen rapporten soms niet meer. De plantmanager is eigenaar van de lijst, maar beslist nooit iets. Wat is de beste eerste stap?",
      options: [
        "De makers van rapporten vooraf over een wijziging inlichten",
        "IT eigenaar maken, want IT voert de wijzigingen al door",
        "De plantmanager laten beslissen, en iemand het laten voorbereiden",
        "De lijst een jaar vastzetten, zodat de rapporten kloppen",
      ],
      answer: "De plantmanager laten beslissen, en iemand het laten voorbereiden",
      close: "De makers van rapporten vooraf over een wijziging inlichten",
      why: "Nu weegt niemand af of een wijziging nodig is en wat ze stukmaakt. Vooraf bericht geven is de beste eerste stap als er al iemand beslist, maar anderen het te laat horen. IT weet hoe je de lijst wijzigt, niet welke redenen productie nodig heeft. Een jaar niets wijzigen houdt ook goede verbeteringen tegen.",
    },
    {
      id: "b27",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "Rolgebaseerde toegang (role-based access) geeft rechten per rol, niet per persoon: teamleiders zien hun lijn, controllers de kosten."
      },
      kind: "mc",
      q: "Veertig teamleiders mogen de cijfers van hun eigen lijn zien. Wisselt iemand van lijn, dan past het BI-team zijn rechten met de hand aan. Dat wordt vaak vergeten. Hoe los je dat het beste op?",
      options: [
        "Teamleiders vragen om een mail te sturen als ze wisselen",
        "De rechten koppelen aan de functie “teamleider lijn 3”",
        "De teamleiders de cijfers van de hele fabriek laten zien",
        "Het BI-team maandelijks de rechten laten nalopen",
      ],
      answer: "De rechten koppelen aan de functie “teamleider lijn 3”",
      why: "Krijgt iemand een andere functie, dan krijgt hij de nieuwe rechten en raakt hij de oude meteen kwijt. Een mail sturen kan ook vergeten worden, net als nu. Bij een controle per maand zit iemand soms weken met de verkeerde rechten. Alles openzetten geeft mensen meer te zien dan ze nodig hebben.",
    },
    {
      id: "b28",
      topic: "integration",
      level: 3,
      source: {
        lesson: "eng.industry40.ownership",
        quote: "elk domein, zoals productie, onderhoud of kwaliteit, publiceert zijn data als product, met een eigenaar, documentatie en kwaliteitsbeloften, op een gedeeld platform"
      },
      kind: "mc",
      q: "Productie deelt haar tabel met stilstand, die elke nacht ververst. De afdeling kwaliteit gebruikt de tabel, maar belt elke week: wat betekent reden 9, en was de tabel vannacht compleet? Wat moet productie doen zodat bellen niet meer nodig is?",
      options: [
        "De tabel om het uur verversen in plaats van ’s nachts",
        "Een rapport maken met de grafieken die kwaliteit wil zien",
        "De tabel ook als bestand in een gedeelde map zetten",
        "Per kolom uitleg geven, en een eigenaar aanwijzen",
      ],
      answer: "Per kolom uitleg geven, en een eigenaar aanwijzen",
      why: "Kwaliteit weet niet wat een kolom betekent en of ze de cijfers kan vertrouwen. Vaker verversen, een rapport of een map verandert daar niets aan. Gegevens met uitleg, een eigenaar en een belofte over kwaliteit heten een dataproduct. Dat de afdeling die de gegevens maakt dat zelf regelt, is het idee achter data mesh.",
    },
    {
      id: "b29",
      topic: "integration",
      level: 4,
      source: {
        lesson: "eng.industry40.case",
        quote: "Baten tellen alleen als ze geld worden: vrijgespeelde uren tellen als je meer verkoopt, of diensten of overuren schrapt."
      },
      kind: "all",
      q: "Een proef met machinegegevens leverde vijf voordelen op. De controller telt een voordeel mee als er echt geld bij komt of minder geld uit gaat. Welke tellen mee? Kies alle juiste antwoorden.",
      options: [
        "De traagste machine valt minder uit, en klanten kopen de extra stuks",
        "Planners zoeken vier uur per week minder, en werken evenveel uren",
        "Een lijn stelt sneller om, dus de zaterdagdienst vervalt",
        "Een lijn maakt meer, maar de verkoop kan het niet kwijt",
        "Er is minder afkeur, dus de fabriek koopt minder materiaal",
      ],
      answers: [
        "De traagste machine valt minder uit, en klanten kopen de extra stuks",
        "Een lijn stelt sneller om, dus de zaterdagdienst vervalt",
        "Er is minder afkeur, dus de fabriek koopt minder materiaal",
      ],
      why: "Vraag bij elk voordeel: komt er geld bij, of gaat er minder uit? Dat is zo bij meer leveringen, geen overwerk en minder inkoop. De planners krijgen evenveel loon, dus hun tijdwinst is prettig maar geen geld. En extra producten die niemand koopt, leveren niets op.",
    },
    {
      id: "b30",
      topic: "integration",
      level: 4,
      source: {
        lesson: "eng.industry40.case",
        quote: "Bouw hem op de architectuur waarmee je zou opschalen, met goedgekeurde beveiliging."
      },
      kind: "mc",
      q: "Een proef met machinegegevens werkte een jaar goed op één lijn, vanaf de laptop van een leverancier. Vijf andere lijnen met dezelfde machines willen het ook. Na drie maanden werkt het daar nog steeds niet. Wat is de waarschijnlijkste oorzaak?",
      options: [
        "Een vaste opzet ontbreekt, dus elke lijn is nieuw bouwwerk",
        "De proef duurde te kort om te laten zien wat het echt oplevert",
        "De gegevens van de andere lijnen zien er heel anders uit",
        "De proef heeft te weinig gegevens verzameld om van te leren",
      ],
      answer: "Een vaste opzet ontbreekt, dus elke lijn is nieuw bouwwerk",
      why: "Eén laptop kun je niet op vijf lijnen zetten. Eerst moet er een vaste opzet komen, gekoppeld aan de andere systemen en goedgekeurd door de beveiliging. Veel proeven blijven daarop steken. Bouw een proef dus meteen zoals je hem later wilt uitrollen. Een jaar was lang genoeg, en de machines zijn gelijk, dus de gegevens lijken op elkaar.",
    },
    // ---- ai: AI and models ----
    {
      id: "b31",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "Ongesuperviseerd leren krijgt geen labels. Het vindt zelf structuur: groepen vergelijkbare producten, of datapunten die niet in het gewone patroon passen."
      },
      kind: "match",
      q: "Voor sommig werk is een vaste regel genoeg, voor ander werk moet een computer leren van gegevens. Welke aanpak past bij elke taak?",
      pairs: [
        ["Een pomp stoppen zodra de druk boven 8 bar komt", "Een vaste regel, zonder te leren"],
        ["Voorspellen of een batch goed wordt, met 5.000 oude batches met de uitslag erbij", "Leren van voorbeelden met het antwoord erbij"],
        ["In twee jaar stops groepen zoeken die nog niemand een naam gaf", "Zelf patronen zoeken, zonder antwoorden erbij"],
      ],
      why: "Kun je de grens zelf opschrijven, dan heb je geen model nodig: een regel is sneller en te controleren. Leren met het antwoord erbij heet gesuperviseerd leren. Is er geen antwoord bekend, dan kan het model alleen zoeken wat op elkaar lijkt (ongesuperviseerd), en moet een mens uitleggen wat het betekent.",
    },
    {
      id: "b32",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "Je hebt genoeg voorbeelden nodig van wat je wilt voorspellen, labels die je kunt vertrouwen, en data die de normale variatie dekken: diensten, materialen, seizoenen."
      },
      kind: "all",
      q: "Een model voorspelt afkeur, en heeft 93% goed. Het leerde van acht weken dagdienst met materiaal van leverancier A. De fabriek wil het nu ’s nachts gebruiken, met leverancier B. Wat doe je eerst? Kies alle juiste antwoorden.",
      options: [
        "Het model ’s nachts testen, met materiaal van B",
        "De 93% ook voor de nacht beloven",
        "De nachtploeg vragen wat er anders gaat",
        "De moeilijkste batches uit de test halen",
        "Het langer laten leren van dezelfde weken",
        "Gegevens van de nacht en van B toevoegen",
      ],
      answers: [
        "Het model ’s nachts testen, met materiaal van B",
        "De nachtploeg vragen wat er anders gaat",
        "Gegevens van de nacht en van B toevoegen",
      ],
      why: "Het model heeft de nacht en het andere materiaal nooit gezien, dus de 93% zegt daar niets over. Test het dus daarop, vraag wat er anders is, en laat het ervan leren. Blijf je trainen op dezelfde acht weken, dan leert het die uit het hoofd en wordt het op nieuwe batches vaak slechter.",
    },
    {
      id: "b33",
      topic: "ai",
      level: 1,
      source: {
        lesson: "eng.industry40.ml",
        quote: "Gesuperviseerd leren leert van voorbeelden waar het antwoord bij staat, het label: deze batch was goed, die afkeur; dit lager faalde na 400 uur."
      },
      kind: "best",
      q: "Een model moet leren welke batches afkeur geven, uit oude boekingen. Maar operators boeken afkeur vaak op de order die toevallig openstaat, ook als ze van een andere batch is. Wat is de beste eerste stap?",
      options: [
        "Het model zelf groepen batches laten zoeken, zonder de boekingen",
        "Bij een aantal batches nagaan of de geboekte afkeur klopt",
        "Het model op een deel van de boekingen testen",
        "De batches zonder geboekte afkeur weglaten",
      ],
      answer: "Bij een aantal batches nagaan of de geboekte afkeur klopt",
      close: "Het model zelf groepen batches laten zoeken, zonder de boekingen",
      why: "Leert een model van foute voorbeelden, dan voorspelt het ook fout. Dus wil je eerst weten hoeveel er niet klopt. Testen met dezelfde boekingen laat dat niet zien, want die zijn net zo fout. Het model zelf groepen laten maken is beter als er helemaal geen boekingen zijn, maar het zegt niet wat afkeur was.",
    },
    {
      id: "b34",
      topic: "ai",
      level: 2,
      source: {
        lesson: "eng.industry40.predictive",
        quote: "Een model dat alles markeert, heeft een perfecte detectiegraad en een belabberde precisie."
      },
      kind: "mc",
      q: "Een model waarschuwt als een tandwielkast stuk dreigt te gaan. Negen van de tien waarschuwingen zijn loos, en monteurs negeren ze. Het team laat het model daarom pas bij een grotere afwijking waarschuwen. Wat gebeurt er waarschijnlijk?",
      options: [
        "Er zijn minder loze waarschuwingen, en evenveel storingen gevonden",
        "Er zijn evenveel loze waarschuwingen, tot het model bijleert",
        "Er worden meer echte storingen gevonden, want het let beter op",
        "Er zijn minder loze waarschuwingen, maar ook meer gemiste storingen",
      ],
      answer: "Er zijn minder loze waarschuwingen, maar ook meer gemiste storingen",
      why: "Een echte storing begint vaak met een kleine afwijking, en die laat het model nu ook lopen. Je ruilt dus het een tegen het ander. Welke grens goed is, hangt af van de kosten: is een gemiste storing erg duur, dan accepteer je wat meer loze waarschuwingen. Een andere grens maakt het model niet slimmer.",
    },
    {
      id: "b35",
      topic: "ai",
      level: 2,
      source: {
        lesson: "eng.industry40.predictive",
        quote: "De keerzijde: een anomalie betekent “anders”, niet “kapot”."
      },
      q: "Een model kent de gewone trillingen van een motor, en waarschuwt als die veranderen. Gisteren zette de fabriek de motor volgens plan een stuk sneller. Vanochtend komt er een waarschuwing. Wat is de beste eerste stap?",
      options: [
        "Het lager vervangen, want het model ziet een afwijking",
        "Kijken of de trilling bij de hogere snelheid past",
        "Het model meteen de nieuwe trillingen als gewoon leren",
        "Een week afwachten, want de oorzaak is al bekend",
      ],
      answer: "Kijken of de trilling bij de hogere snelheid past",
      why: "Een motor die sneller draait, trilt anders, ook als hij gezond is. Het model ziet alleen dat er iets anders is, niet of het erg is. Maar zeker weet je het pas als je kijkt: er kan ook echt iets stuk zijn. Daarna kun je het model de nieuwe snelheid leren.",
    },
    {
      id: "b36",
      topic: "ai",
      level: 3,
      source: {
        lesson: "eng.industry40.vision",
        quote: "Vision ziet niet wat de camera niet ziet: verborgen vlakken, inwendige fouten, of gebreken kleiner dan de resolutie."
      },
      kind: "match",
      q: "Een fabriek wil drie controles automatisch laten doen. Welke aanpak past het best bij elke controle?",
      pairs: [
        ["Nagaan of een rubberen strip niet breder is dan 12 mm", "Een camera met een vaste regel"],
        ["Littekens vinden op leren huiden", "Een camera met AI, die van voorbeelden leert"],
        ["Een luchtbel vinden midden in een metalen onderdeel", "Röntgen in plaats van een camera"],
      ],
      why: "Een breedte is een getal, dus een vaste regel is genoeg en makkelijk te controleren. Geen twee littekens zijn hetzelfde, dus die vang je niet in een regel; van veel voorbeelden kan AI het wel leren. Een camera ziet alleen de buitenkant, hoe slim de software ook is. Voor de binnenkant van metaal heb je röntgen nodig.",
    },
    {
      id: "b37",
      topic: "ai",
      level: 3,
      source: {
        lesson: "eng.industry40.vision",
        quote: "Keurders zijn het bij twijfelgevallen vaak oneens, en het model leert die onenigheid mee."
      },
      kind: "best",
      q: "Een AI-camera moet leren welke gelakte panelen fout zijn. Twee keurders beoordelen daarvoor 500 foto’s. Bij één op de zes zijn ze het oneens, meestal over plekjes bij de rand. Wat is de beste volgende stap?",
      options: [
        "De foto’s weglaten waarover ze het oneens zijn",
        "De keurders nog 2.000 foto’s laten beoordelen",
        "Een derde keurder over die foto’s laten beslissen",
        "Afspreken wanneer een plekje bij de rand fout is",
      ],
      answer: "Afspreken wanneer een plekje bij de rand fout is",
      close: "Een derde keurder over die foto’s laten beslissen",
      why: "Er is geen afspraak over plekjes bij de rand, en die kan de camera dus ook niet leren. Een derde keurder is goed bij een paar losse twijfelgevallen, maar hier geeft hij alleen een derde mening. Laat je de foto’s weg, dan leert de camera nooit wat ze met zulke plekjes moet doen. Meer foto’s geven meer onenigheid.",
    },
    {
      id: "b38",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "Validatie betekent nagaan of het model de huidige werkelijkheid nabootst, voordat je zijn antwoorden over morgen vertrouwt."
      },
      q: "Een computermodel van een vullijn voorspelt 1.240 stuks per uur. In het echt zijn het er 1.020. Het team wil met dit model kiezen hoeveel wachtruimte er tussen de machines van een nieuwe lijn komt. Wat is de beste reactie?",
      options: [
        "Het model gebruiken, want voor vergelijken is dat goed genoeg",
        "De uitkomsten van het model met 18% verlagen",
        "Eerst uitzoeken waarom het model te hoog uitkomt",
        "Het model gebruiken, want de nieuwe lijn zal beter lopen",
      ],
      answer: "Eerst uitzoeken waarom het model te hoog uitkomt",
      why: "Het model mist waarschijnlijk stops. Juist door stops heb je wachtruimte nodig: als één machine stilstaat, kan de volgende even door. Een model zonder stops kiest dus een te kleine ruimte, ook als je er 18% afhaalt. Pas als het de lijn van nu goed nabootst, kun je het over een nieuwe lijn geloven.",
    },
    {
      id: "b39",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "Een model is speelgoed als er geen beslissing van afhangt, als een spreadsheet het antwoord al geeft, als de data om het te voeden niet bestaan, of als het een mooie 3D-animatie is die niemand bijwerkt."
      },
      kind: "mc",
      q: "Vier teams willen een computermodel laten maken. Elk model kost evenveel, en er is geld voor drie. Welk voorstel levert de fabriek waarschijnlijk het minst op, en laat je dus vallen?",
      options: [
        "Een model van een nieuwe machine, om haar besturing te testen",
        "Een model van de traagste machine, om te zien of een robot loont",
        "Een model van een nieuwe lijn, om tussen twee indelingen te kiezen",
        "Een model van de hele fabriek met live gegevens, om overzicht te geven",
      ],
      answer: "Een model van de hele fabriek met live gegevens, om overzicht te geven",
      why: "“Laten zien hoe alles draait” is geen beslissing, dus niemand kan zeggen wanneer het model goed genoeg is of wat het oplevert. Het kost wel maanden bouwen, en daarna blijf je het bijwerken. De andere drie helpen kiezen of testen voordat er geld is uitgegeven, en dan kost een fout nog weinig.",
    },
    {
      id: "b40",
      topic: "ai",
      level: 4,
      source: {
        lesson: "eng.industry40.twin",
        quote: "Voed het met echte verdelingen van cyclustijden en storingen, niet met gemiddelden: een machine die gemiddeld 30 seconden doet maar soms 90, gedraagt zich heel anders dan een die altijd 30 doet."
      },
      kind: "mc",
      q: "Een vulmachine doet 12 seconden over een stuk, maar soms hapert ze en duurt het 60 seconden. Bij de machine erna past maar weinig voorraad. Een computermodel van de lijn rekent met de gemiddelde vultijd. Hoe komt de voorspelde productie uit?",
      options: [
        "Te hoog, want in het model hoeft de machine erna nooit te wachten",
        "Te laag, want de haperingen tellen in het gemiddelde dubbel",
        "Goed, want over een hele dag maken haperingen geen verschil",
        "Eerst te laag, en goed als het model een paar weken heeft gelopen",
      ],
      answer: "Te hoog, want in het model hoeft de machine erna nooit te wachten",
      why: "Hapert de vulmachine 60 seconden, dan raakt de kleine voorraad op. De machine erna staat dan stil, en die tijd haal je niet meer in. In het model loopt alles juist gelijkmatig door. Geef het model daarom de echte tijden, met de haperingen erin, en niet het gemiddelde.",
    },
  ],
};

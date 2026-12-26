// Test bank eng.industry40 (Nederlands): fixed questions for the topic and level tests. Ids b1, b2, ... are never reused; a retired item goes in retired.
// Merijn, 6 Dec: no question of the lessons comes back; a variant (same question, every number changed) is at most a fifth of the bank. This bank has none.
// Merijn, 7 Dec: Engineering teaches how things work and how to spar, not how to calculate; this bank has no calculation items.
export default {
  items: [
    // ---- quality: data quality ----
    {
      "id": "b1",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Validiteit: past elke waarde in het afgesproken formaat en bereik?"
      },
      "kind": "match",
      "q": "Gegevens kunnen op verschillende manieren slecht zijn. Koppel elke situatie aan wat er mis is.",
      "pairs": [
        [
          "In een veld voor het gewicht staat “n.v.t.” in plaats van een getal",
          "De waarde heeft niet de afgesproken vorm (validiteit)"
        ],
        [
          "Verkoop en service hebben allebei dezelfde klacht ingevoerd, onder twee nummers",
          "Hetzelfde staat er dubbel in (uniciteit)"
        ],
        [
          "De uitslag van het lab komt binnen als de batch al bij de klant is",
          "De gegevens komen te laat (tijdigheid)"
        ],
        [
          "Volgens het ene systeem is een tank 40% vol, volgens het andere 55%",
          "Twee bronnen spreken elkaar tegen (consistentie)"
        ]
      ],
      "why": "Elk probleem vraagt een andere oplossing. Tekst in een getalveld kan het systeem weigeren. Dubbele klachten voorkom je met één plek om ze in te voeren. Een late uitslag vraagt een sneller lab of later verzenden. En bij twee tankstanden moet je uitzoeken welke bron klopt, want de gegevens zelf vertellen dat niet."
    },
    {
      "id": "b2",
      "topic": "quality",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.dimensions",
        "quote": "Hetzelfde stoplog kan goed genoeg zijn voor een pareto-diagram per maand en te slecht voor een live scherm."
      },
      "kind": "mc",
      "q": "In een verffabriek staan de mengcijfers van een batch pas vier uur na het mengen in de database. Voor welk gebruik zijn die cijfers daardoor niet goed genoeg?",
      "options": [
        "Uitrekenen hoeveel energie er in een heel jaar per batch nodig was",
        "Het schoonmaken van dit kwartaal vergelijken met dat van vorig jaar",
        "Meteen na het mengen beslissen of de verf naar de vullijn mag",
        "Uitzoeken met welke leverancier er vorig jaar de meeste problemen waren"
      ],
      "answer": "Meteen na het mengen beslissen of de verf naar de vullijn mag",
      "why": "Of gegevens goed genoeg zijn, hangt af van wat je ermee doet. De verf moet nu verder, en de cijfers komen pas over vier uur. Kijk je terug op een kwartaal of een jaar, dan maken vier uur niets uit."
    },
    {
      "id": "b3",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Oudere machines spreken vaak alleen Modbus, een simpel protocol uit de jaren zeventig, of iets eigens."
      },
      "kind": "mc",
      "q": "Een oude en een nieuwe machine sturen gegevens naar hetzelfde systeem. De nieuwe stuurt “temperatuur: 145,0 °C”. De oude, uit 1998, stuurt over dezelfde temperatuur alleen “vak 12: 1450”. Welk extra werk vraagt de oude machine?",
      "options": [
        "Een tweede computer plaatsen, want één computer leest geen twee soorten machines",
        "Opschrijven wat elk vak betekent, in welke eenheid, en hoe je de waarde omrekent",
        "De waarden met de hand invoeren, want een oude machine is niet automatisch uit te lezen",
        "De waarden tien keer zo vaak ophalen, want een oude machine meet minder nauwkeurig"
      ],
      "answer": "Opschrijven wat elk vak betekent, in welke eenheid, en hoe je de waarde omrekent",
      "why": "Zonder uitleg weet niemand dat 1450 hier 145,0 graden betekent. Oude machines gebruiken vaak Modbus, dat alleen genummerde vakken met kale getallen stuurt. Nieuwere gebruiken vaak OPC UA, dat naam en eenheid meestuurt. Eén computer kan beide talen lezen. Hoe vaak je meet, hangt af van hoe snel de temperatuur verandert."
    },
    {
      "id": "b4",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Daarna volgt contextualisering: toevoegen welke order, welk product en welke dienst draaide, want een stroom tagwaarden, de benoemde datapunten in een PLC, betekent zonder die context niets."
      },
      "q": "Dinsdag had een verpakkingslijn veel afkeur. De kwaliteitsengineer vermoedt dat het aan de folie van een nieuwe leverancier ligt. De lijn bewaart 40 meetwaarden, zoals snelheid en temperatuur, maar niet welke rol folie erop zat. Wat is de beste volgende stap?",
      "options": [
        "De leverancier vragen of zijn eigen metingen aan deze folie goed waren",
        "Uitzoeken welke folie wanneer op de lijn zat, en de afkeur per folie vergelijken",
        "Een model laten zoeken welke van de 40 meetwaarden de afkeur het best voorspelt",
        "De 40 meetwaarden eerst opschonen, zodat tijden en eenheden overal kloppen"
      ],
      "answer": "Uitzoeken welke folie wanneer op de lijn zat, en de afkeur per folie vergelijken",
      "why": "De vraag gaat over de folie, en juist die staat niet in de gegevens. Weet je per uur welke folie erop zat, dan zie je of de nieuwe meer afkeur geeft dan de oude. Een model of schonere meetwaarden helpen niet, zolang de folie ontbreekt. Leg dit voortaan bij elke rolwissel vast."
    },
    {
      "id": "b5",
      "topic": "quality",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.machinedata",
        "quote": "Sample je te traag, dan verdwijnen korte stops; sample je alles te snel, dan loopt de opslag vol met ruis."
      },
      "kind": "mc",
      "q": "Een computer vraagt één keer per minuut aan een machine of ze draait. Volgens die gegevens draait ze 98% van de tijd. De operators zeggen dat ze meerdere keren per uur 20 tot 40 seconden stilstaat. Wat is de waarschijnlijkste oorzaak van het verschil?",
      "options": [
        "De klok van de machine loopt voor, waardoor de stops korter lijken dan ze zijn",
        "De operators geven bij korte stops geen reden op, dus het systeem laat ze weg",
        "Het netwerk valt soms weg, en dan gaat een deel van de gegevens verloren",
        "De meeste korte stops vallen tussen twee metingen in, dus de computer ziet ze niet"
      ],
      "answer": "De meeste korte stops vallen tussen twee metingen in, dus de computer ziet ze niet",
      "why": "Een stop van 30 seconden past makkelijk tussen twee metingen die een minuut uit elkaar liggen. Laat de machine liever zelf een bericht sturen zodra ze stopt of start: dan staat elke stop erin. Een klok die voorloopt verschuift tijden, maar haalt geen stops weg. Over een netwerk dat wegvalt, zegt niemand iets."
    },
    {
      "id": "b6",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Daarom kijk je eerst in de stamdata als een KPI te mooi of te slecht lijkt."
      },
      "kind": "all",
      "q": "Een bottellijn krijgt een nieuw product. Volgens het systeem maakt ze ineens 30% meer per uur. Toch komen er evenveel volle pallets van de lijn als eerst. Wat kun je zinvol controleren? Kies alle juiste antwoorden.",
      "options": [
        "Of het aantal flessen per slag van de machine goed is ingevuld voor dit product",
        "Of je het hogere getal als nieuw doel kunt nemen, want het systeem is leidend",
        "Of het systeem dit product in flessen telt, en de oude producten in dozen",
        "Of er genoeg redenen voor stilstand in de lijst van de operators staan",
        "Of het aantal in het systeem klopt met de pallets van deze week",
        "Of operators de productie voortaan met de hand kunnen tellen"
      ],
      "answers": [
        "Of het aantal flessen per slag van de machine goed is ingevuld voor dit product",
        "Of het systeem dit product in flessen telt, en de oude producten in dozen",
        "Of het aantal in het systeem klopt met de pallets van deze week"
      ],
      "why": "De pallets zeggen dat er niets extra’s is gemaakt, dus de fout zit in het tellen. Het systeem rekent machineslagen om naar producten met gegevens die iemand bij het nieuwe product invulde. Stilstandsredenen veranderen dat aantal niet. Met de hand tellen kost elke dag werk en laat de foute instelling staan."
    },
    {
      "id": "b7",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Veel MES-projecten lopen vast omdat die te laat worden opgeschoond, of omdat operators extra moeten typen en er niets voor terugkrijgen."
      },
      "kind": "best",
      "q": "Een fabriek maakt elke maand vier nieuwe varianten van bestaande producten. De planner vult de cyclustijd en de route langs de machines pas in als de rapporten na de eerste order vreemde cijfers tonen. Wat is de beste verandering?",
      "options": [
        "De eerste order draaien met een voorlopige cyclustijd, en die daarna corrigeren",
        "Operators de cyclustijd laten aanpassen als ze denken dat hij niet klopt",
        "De eerste order pas vrijgeven als iemand cyclustijd en route heeft ingevuld",
        "Nieuwe producten de eerste maand weglaten uit de rapporten over de OEE"
      ],
      "answer": "De eerste order pas vrijgeven als iemand cyclustijd en route heeft ingevuld",
      "close": "De eerste order draaien met een voorlopige cyclustijd, en die daarna corrigeren",
      "why": "Een variant lijkt op wat je al maakt, dus je kunt de gegevens vooraf bepalen. Dan kloppen de rapporten vanaf de eerste order. Achteraf corrigeren is beter bij een echt nieuw proces, waarvan niemand de snelheid kent. Dan moet iemand dat wel elke keer doen, en dat gaat hier juist mis."
    },
    {
      "id": "b8",
      "topic": "quality",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.mes",
        "quote": "Traceerbaarheid (traceability), of genealogie, legt vast welke grondstofpartijen in welke eindpartijen of serienummers zijn gegaan, terug en vooruit."
      },
      "kind": "order",
      "q": "Een klant stuurt een tandwielkast terug omdat de kunststof behuizing gescheurd is. Misschien was de partij kunststof slecht. Je wilt de andere klanten met die kunststof vinden. Zet de stappen in de goede volgorde.",
      "items": [
        "Opzoeken van welke partij kunststof deze behuizing is gemaakt",
        "Opzoeken welke andere tandwielkasten kunststof uit die partij hebben",
        "Nagaan welke daarvan al verzonden zijn, en naar welke klanten",
        "Die klanten bellen en afspreken wat er met hun tandwielkasten gebeurt"
      ],
      "why": "Je gaat eerst terug, van het product naar het materiaal. Zonder die partij weet je niet waar je naar zoekt. Daarna ga je vooruit, naar alles wat ervan gemaakt is. Pas dan zie je welke klanten het hebben. Bel je eerder, dan maak je klanten ongerust die niets mankeert."
    },
    {
      "id": "b9",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Een versheidscontrole (is deze tag het afgelopen uur veranderd?) en een volumecontrole (bracht de laadronde van vannacht het gebruikelijke aantal rijen?) vangen wat bereikregels missen."
      },
      "kind": "gap",
      "q": "Vul het ontbrekende woord in.",
      "text": "Elke nacht zet een programma metingen in een database. Vannacht stopte het halverwege. De metingen die er staan, zijn goed ingevuld, niet dubbel en van vannacht, dus er ging geen alarm af. Je had dit wel gemerkt met een controle op het ___.",
      "accept": ["aantal"],
      "choices": [
        "aantal",
        "tijdstip",
        "formaat",
        "bereik"
      ],
      "why": "Elke meting op zich is goed; er zijn er alleen te weinig, bijvoorbeeld 21.000 in plaats van 48.000. Dat zie je pas als je telt en vergelijkt met een normale nacht. Dat heet een volumecontrole. Een controle op tijdstip vindt niets, want de metingen zijn van vannacht. Ook aan het formaat en het bereik van de waarden mankeert niets."
    },
    {
      "id": "b10",
      "topic": "quality",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.dqrules",
        "quote": "Los het op bij de bron, niet in het rapport."
      },
      "kind": "all",
      "q": "Elke pallet moet een partijnummer hebben. Op lijn 2 had eerst 99% er een, en drie weken later nog 91%. Wat past bij het echt oplossen van dit probleem? Kies alle juiste antwoorden.",
      "options": [
        "De pallets zonder partijnummer uit het rapport weglaten",
        "Uitzoeken wat er drie weken geleden op lijn 2 is veranderd, zoals een nieuwe scanner",
        "De eis verlagen naar 90%, zodat de lijn er weer aan voldoet",
        "Kijken of de nummers vooral ontbreken bij één dienst, product of scanner",
        "De ontbrekende nummers wekelijks met de hand laten aanvullen",
        "Mensen die met de nummers werken waarschuwen dat er meer ontbreken"
      ],
      "answers": [
        "Uitzoeken wat er drie weken geleden op lijn 2 is veranderd, zoals een nieuwe scanner",
        "Kijken of de nummers vooral ontbreken bij één dienst, product of scanner",
        "Mensen die met de nummers werken waarschuwen dat er meer ontbreken"
      ],
      "why": "Door te kijken wanneer en waar het misgaat, vind je de oorzaak. Tot die weg is, moeten anderen weten dat ze niet op de nummers kunnen rekenen, bijvoorbeeld bij een terugroepactie. Weglaten, de eis verlagen en aanvullen maken alleen het cijfer mooier: morgen gaat er weer een pallet zonder nummer de deur uit."
    },
    // ---- dashboards: dashboards and visual management ----
    {
      "id": "b11",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "In de praktijk: een simpele staaf of lijn met het doel als dunne lijn wint van een meter (gauge), die veel ruimte kost voor één getal."
      },
      "q": "Een team wil laten zien welk deel van de producten in één keer goed was, per dag, over de laatste acht weken. Het doel is 96%. Je moet meteen kunnen zien of het beter of slechter gaat. Welke weergave is de beste?",
      "options": [
        "Een tabel met 56 waarden, waarin de dagen onder het doel rood zijn",
        "Een meter met de waarde van vandaag, en een groene, gele en rode zone",
        "Een grafiek met 3D-kolommen, een per dag, op een gekleurde achtergrond",
        "Een grafiek met één lijn voor de dagen, en een dunne lijn voor het doel"
      ],
      "answer": "Een grafiek met één lijn voor de dagen, en een dunne lijn voor het doel",
      "why": "Bij een lijn zie je in één oogopslag of het stijgt of daalt, en hoe ver je van het doel zit. Een meter toont alleen vandaag. In een tabel moet je 56 getallen lezen om het verloop te vinden. Bij 3D-kolommen is de hoogte lastig af te lezen."
    },
    {
      "id": "b12",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "Een voorlopende indicator beweegt vóór het resultaat, zoals het aandeel omstellingen volgens de standaard, of het aantal openstaande onderhoudsacties."
      },
      "kind": "all",
      "q": "Een fabriek wil getallen die waarschuwen vóórdat een order te laat wordt geleverd. Welke van deze doen dat? Kies alle juiste antwoorden.",
      "options": [
        "Het deel van de orders dat vorige maand op tijd is geleverd",
        "Het deel van de lopende orders waarvan al het materiaal op voorraad is",
        "Het aantal klachten van klanten over late leveringen dit kwartaal",
        "Het aantal bestellingen voor volgende week waarmee de leverancier al te laat is",
        "De gemiddelde doorlooptijd van de orders die vorige week zijn geleverd"
      ],
      "answers": [
        "Het deel van de lopende orders waarvan al het materiaal op voorraad is",
        "Het aantal bestellingen voor volgende week waarmee de leverancier al te laat is"
      ],
      "why": "Ontbreekt er materiaal of is een leverancier te laat, dan is de order nog niet te laat en kun je ingrijpen. Zo’n getal heet een voorlopende indicator. De andere drie tellen orders die al geleverd zijn. Daar leer je van, maar voor die klanten is het te laat."
    },
    {
      "id": "b13",
      "topic": "dashboards",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.kpi",
        "quote": "En het is om te volgen, niet om te graven; graven hoort in een apart rapport."
      },
      "kind": "all",
      "q": "In een ochtendoverleg van 15 minuten beslist een team welke orders voorrang krijgen en waar mensen nodig zijn. Op het scherm passen maar een paar dingen. Welke horen erop? Kies alle juiste antwoorden.",
      "options": [
        "Het deel dat gisteren in één keer goed was, per lijn, met het doel erbij",
        "De stilstand per machine over de laatste twaalf maanden, met de redenen van het team",
        "Een menu op het scherm om zelf een machine en een periode te kiezen",
        "De orders die waarschijnlijk te laat worden verzonden, per klant",
        "De openstaande klussen van onderhoud, met de lijst van onderdelen",
        "De leveringen die de komende twee dagen nog binnen moeten komen"
      ],
      "answers": [
        "Het deel dat gisteren in één keer goed was, per lijn, met het doel erbij",
        "De orders die waarschijnlijk te laat worden verzonden, per klant",
        "De leveringen die de komende twee dagen nog binnen moeten komen"
      ],
      "why": "Kijk bij elk getal of het team er vanochtend iets mee kan beslissen. Een order in gevaar krijgt voorrang, een late levering verschuift het plan, en een lijn met veel fouten heeft mensen nodig. Een jaar stilstand uitpluizen of zelf zoeken kost tijd die er in 15 minuten niet is. Dat hoort in een apart rapport."
    },
    {
      "id": "b14",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "Data van servers in de fabriek gaan via een on-premises data gateway."
      },
      "kind": "mc",
      "q": "Een analist zet een rapport in de cloud van Power BI. Op zijn laptop, in de fabriek, werkt het. In de cloud mislukt het verversen elke ochtend. De gegevens staan op een server in de fabriek. Wat ontbreekt er?",
      "options": [
        "Een gateway: een programma dat de cloud bij de server in de fabriek laat",
        "Een duurdere licentie, want met een gewone kun je geen server uitlezen",
        "Een berekende kolom, die de gegevens van de server in de fabriek ophaalt",
        "Een stermodel, want zonder die opbouw kan een rapport niet verversen"
      ],
      "answer": "Een gateway: een programma dat de cloud bij de server in de fabriek laat",
      "why": "De laptop zit in het netwerk van de fabriek, de cloud niet. Zo’n gateway draait in de fabriek en stuurt de gegevens veilig door. Een duurdere licentie laat je vaker per dag verversen, maar legt geen verbinding. Een berekende kolom en een stermodel gaan over gegevens die al binnen zijn."
    },
    {
      "id": "b15",
      "topic": "dashboards",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.powerbi",
        "quote": "IT-fundamenten (eng.itbasics) legt het stermodel uit en waarom slordige koppelingen dubbel tellen."
      },
      "kind": "mc",
      "q": "Een analist koppelt in een rapport een tabel met stops aan een tabel met orders. Tijdens sommige stops liepen er twee of drie orders. Sindsdien toont het rapport bijna twee keer zoveel uren stilstand als het MES. Waar kijkt hij het beste als eerste?",
      "options": [
        "Naar het moment van verversen: misschien staan oude en nieuwe gegevens door elkaar",
        "Naar het soort grafiek: misschien telt een staafdiagram de uren anders op",
        "Naar de koppeling: misschien telt een stop nu mee voor elke order die erbij hoort",
        "Naar de licentie: misschien rekent de goedkope versie anders dan de dure"
      ],
      "answer": "Naar de koppeling: misschien telt een stop nu mee voor elke order die erbij hoort",
      "why": "Een stop van één uur met drie orders wordt door de koppeling drie regels van één uur. Tel je die op, dan krijg je drie uur stilstand. Laat elke stop daarom één keer in een eigen tabel staan. Een grafiek, een licentie of het moment van verversen verdubbelt geen uren."
    },
    {
      "id": "b16",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Veel Lean-fabrieken werken met getrapt overleg (tiered meetings): tier 1 bij de lijn aan het begin van elke dienst, tier 2 voor de afdeling, tier 3 voor de fabriek, waarbij elke laag doorgeeft wat hij zelf niet kan oplossen."
      },
      "q": "Het team van lijn 5 ligt al drie dagen achter, omdat een leverancier een onderdeel te laat brengt. Daar kan het team zelf niets aan doen. Er is elke dag een overleg per lijn, daarna per afdeling en dan voor de hele fabriek. Wat is de beste volgende stap?",
      "options": [
        "Het probleem meenemen naar het overleg van de afdeling, waar iemand inkoop kan bellen",
        "Het probleem bewaren tot het overleg van de fabriek, waar de directie bij zit",
        "Het scherm op de lijn aanpassen, zodat het een overzicht per week toont",
        "Het probleem op het bord van de lijn laten, tot het team een oplossing heeft"
      ],
      "answer": "Het probleem meenemen naar het overleg van de afdeling, waar iemand inkoop kan bellen",
      "why": "Een team lost op wat het zelf kan, en geeft de rest één laag hoger door. Daar zit iemand die wel bij inkoop kan aankloppen. Sla je de afdeling over, dan krijgt de fabrieksleiding elk klein probleem op tafel. Blijft het op het bord staan, dan is de lijn morgen weer te laat."
    },
    {
      "id": "b17",
      "topic": "dashboards",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.floor",
        "quote": "Een scherm kan andon-oproepen tonen, maar vervangt de oproep zelf niet."
      },
      "kind": "best",
      "q": "Operators kunnen met een knop om hulp vragen. Sinds kort verschijnt die oproep alleen op een scherm aan de muur. De teamleider loopt meestal ergens anders op de vloer. Hulp komt nu twee keer zo laat als vroeger. Wat is de beste oplossing?",
      "options": [
        "Na vijf minuten zonder reactie een bericht naar het afdelingshoofd sturen",
        "Het scherm groter maken en hoger hangen, zodat meer mensen het zien",
        "De knop en het scherm weghalen, en problemen op een whiteboard schrijven",
        "Een lamp en een geluid bij de lijn zetten, en het scherm de oproepen laten tellen"
      ],
      "answer": "Een lamp en een geluid bij de lijn zetten, en het scherm de oproepen laten tellen",
      "close": "Na vijf minuten zonder reactie een bericht naar het afdelingshoofd sturen",
      "why": "De teamleider merkt een geluid ook als hij niet naar een scherm kijkt. Het scherm blijft handig om te zien hoe vaak er hulp nodig is. Een bericht na vijf minuten is de beste stap als de oproep wel aankomt, maar soms niemand reageert. Hier komt de oproep niet eens aan."
    },
    {
      "id": "b18",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Veel locaties lopen elke maand alle alerts na en schrappen die waar niemand op handelde."
      },
      "kind": "best",
      "q": "In een fabriek mag elke engineer automatische waarschuwingen instellen. Nu zijn er 400, en op maar één van de twintig reageert iemand. De directie wil dat een centraal team elke nieuwe goedkeurt. Engineers vrezen dat nuttige waarschuwingen er dan niet meer komen. Wat is de beste aanpak?",
      "options": [
        "Het centrale team over nieuwe laten beslissen, zodat het aantal waarschuwingen laag blijft",
        "Engineers vrij laten, mits er een eigenaar en actie bij staat, en ongebruikte wissen",
        "De waarschuwingen uitzetten die vaker dan tien keer per week afgaan",
        "De waarschuwingen naar één mailbox sturen, die onderhoud ’s ochtends leest"
      ],
      "answer": "Engineers vrij laten, mits er een eigenaar en actie bij staat, en ongebruikte wissen",
      "close": "Het centrale team over nieuwe laten beslissen, zodat het aantal waarschuwingen laag blijft",
      "why": "Wie moet opschrijven wie wat gaat doen, maakt vanzelf minder zinloze waarschuwingen. Wissen ruimt de oude op. Een centraal team is beter bij de paar waarschuwingen over veiligheid, maar voor alle 400 wordt het een wachtrij. En een waarschuwing die vaak afgaat, kan juist een echt probleem melden."
    },
    {
      "id": "b19",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Voeg bij snelle sensorwaarden persistentie toe: alleen alarmeren als de waarde bijvoorbeeld drie aflezingen achter elkaar buiten de grens blijft, zodat één ruizige aflezing niemand wakker maakt."
      },
      "q": "Een koelcel meet elke minuut de temperatuur. Gaat de deur open, dan is het 2 tot 4 minuten te warm, en dat is onschuldig. Pas na 30 minuten kan het voedsel bederven. Nu gaat er al bij één te warme meting een waarschuwing uit. Wat is de beste aanpassing?",
      "options": [
        "Waarschuwen als het twee metingen achter elkaar te warm is",
        "Waarschuwen als het 30 minuten achter elkaar te warm is",
        "Waarschuwen als het 10 minuten achter elkaar te warm is",
        "Waarschuwen als het 2 °C warmer is dan de grens van nu"
      ],
      "answer": "Waarschuwen als het 10 minuten achter elkaar te warm is",
      "why": "Na 10 minuten kan het de deur niet meer zijn, en er zijn nog 20 minuten om iets te doen. Bij twee metingen gaat er nog steeds een waarschuwing uit bij elke open deur. Na 30 minuten is het te laat. Met een hogere grens mis je een koelcel die langzaam een beetje te warm wordt."
    },
    {
      "id": "b20",
      "topic": "dashboards",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.alerts",
        "quote": "Als niemand erop zou handelen, is het informatie."
      },
      "kind": "match",
      "q": "Niet elk bericht verdient een telefoontje. Koppel elk signaal aan de manier om het door te geven die er het beste bij past.",
      "pairs": [
        [
          "Een metaaldetector keurt al tien minuten veel meer voedsel af dan normaal",
          "Meteen iemand van kwaliteit bellen, en de chef als die niet reageert"
        ],
        [
          "Een lijn haalde op drie van de laatste vijf dagen haar doel niet",
          "Op de agenda van het weekoverleg zetten, met een naam bij de actie"
        ],
        [
          "Het OEE-rapport voor het ochtendoverleg is vannacht niet ververst",
          "Een bericht sturen aan de maker van het rapport, vóór het overleg"
        ],
        [
          "Vandaag was 97,1% in één keer goed, bij een doel van 97,5%",
          "Als getal op het dashboard laten staan, zonder bericht"
        ]
      ],
      "why": "Vraag wie er iets mee moet, en hoe snel. Metaal in voedsel is gevaarlijk, dus iemand moet nu komen. Een doel dat steeds niet gehaald wordt, vraagt een oorzaak, en die zoek je niet in vijf minuten. Eén dag net onder het doel kan toeval zijn. Stuur je daar berichten over, dan leest straks niemand ze meer."
    },
    // ---- integration: integration ----
    {
      "id": "b21",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "Dezelfde productie is vaak drie verschillende getallen."
      },
      "q": "Vorige week was de OEE van lijn 3 volgens het ene systeem 78% en volgens het andere 84%. De plantmanager vraagt welk getal klopt. Wat zoek je het beste als eerste uit?",
      "options": [
        "Hoe elk systeem rekent: welke tijd telt mee, en wat telt als een goed product?",
        "Welk systeem het dichtst bij de machine zit, want dat meet het nauwkeurigst",
        "Wat het gemiddelde van de twee is, want dan tellen beide systemen even zwaar",
        "Welk systeem het vaakst ververst, want dat heeft de nieuwste gegevens"
      ],
      "answer": "Hoe elk systeem rekent: welke tijd telt mee, en wat telt als een goed product?",
      "why": "Telt het ene systeem de pauzes mee en het andere niet, dan kunnen ze allebei goed rekenen en toch verschillen. Pas als je dat weet, kun je afspreken welke berekening de fabriek gebruikt. Dicht bij de machine zitten of vaak verversen zegt niets over hoe er gerekend wordt. Een gemiddelde verbergt het verschil alleen."
    },
    {
      "id": "b22",
      "topic": "integration",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.stack",
        "quote": "De PLC zit het dichtst bij de werkelijkheid; bestaande systemen zijn sneller en veiliger aan te tappen."
      },
      "q": "Een team wil elke minuut de temperatuur van een oven in een rapport. Een database in de fabriek, de historian, bewaart die temperatuur al om de 5 seconden. Een ontwikkelaar wil haar met een eigen programma uit de besturing (PLC) van de oven halen. Wat is het beste advies?",
      "options": [
        "Haal de temperatuur uit het MES, want dat kent ook de orders van de oven",
        "Haal de temperatuur uit de PLC, want die zit het dichtst bij de oven",
        "Haal de temperatuur uit de PLC, zodra IT de netwerkpoort heeft geopend",
        "Haal de temperatuur uit de historian, want daar staat ze al vaak genoeg in"
      ],
      "answer": "Haal de temperatuur uit de historian, want daar staat ze al vaak genoeg in",
      "why": "Een waarde om de 5 seconden is ruim genoeg voor een rapport per minuut. Een extra programma op de PLC belast de besturing die de oven laat draaien, dus daar moet ook de besturingsengineer iets van vinden, niet alleen IT. Het MES kent orders, maar bewaart zulke snelle metingen meestal niet."
    },
    {
      "id": "b23",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Incrementeel laden (incremental load) haalt alleen op wat nieuw of gewijzigd is sinds de vorige run; dat is sneller, maar mist correcties op oude records als het daar niet voor ontworpen is."
      },
      "kind": "mc",
      "q": "Het lab verbetert vandaag een meting van vorige week dinsdag. Elke nacht haalt een programma de metingen op die er die dag bij zijn gekomen, en zet ze in een rapport. De volgende ochtend toont het rapport nog de oude waarde. Hoe komt dat?",
      "options": [
        "Het programma rekent de metingen om, en houdt daarbij verbeteringen tegen",
        "Het programma draait te vroeg, voordat het lab de verbetering heeft ingevoerd",
        "Het programma zoekt naar nieuwe metingen, en deze meting is niet nieuw",
        "Het rapport ververst vaker dan het programma, en toont dus een oude kopie"
      ],
      "answer": "Het programma zoekt naar nieuwe metingen, en deze meting is niet nieuw",
      "why": "De meting stond er al; alleen de waarde is veranderd. Alleen het nieuwe ophalen is snel, maar zo mis je verbeteringen. De oplossing is om ook te kijken wanneer een meting voor het laatst gewijzigd is. Het lab voerde de verbetering overdag in, dus het programma draaide daarna. Vroeg draaien is hier de oorzaak niet."
    },
    {
      "id": "b24",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Veel platforms noemen hun lagen brons (ruw), zilver (opgeschoond) en goud (klaar voor rapporten), de zogeheten medallion-architectuur; de namen verschillen."
      },
      "q": "Een platform bewaart gegevens in drie stappen. Brons is ruw, zoals het binnenkwam. Zilver is opgeschoond. Goud is ook gecombineerd en opgeteld voor rapporten. Een nieuw rapport toont de afkeur per product per dag. Uit welke laag haalt het die het beste?",
      "options": [
        "Uit brons, want daar staan de meeste details over de afkeur in",
        "Uit goud, want dan rekent dit rapport met dezelfde cijfers als andere rapporten",
        "Uit brons en zilver, want dan kan het rapport het opschonen zelf controleren",
        "Uit de systemen zelf, want dan zijn de cijfers zo nieuw mogelijk"
      ],
      "answer": "Uit goud, want dan rekent dit rapport met dezelfde cijfers als andere rapporten",
      "why": "Het tellen is in goud één keer gedaan, volgens één afspraak over wat afkeur is. Haalt elk rapport ruwe gegevens op, dan rekent ieder op zijn eigen manier en krijg je verschillende cijfers. Dat geldt ook als je rechtstreeks uit de systemen leest. Wil je één vreemd stuk uitzoeken, dan is brons wel handig."
    },
    {
      "id": "b25",
      "topic": "integration",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.pipeline",
        "quote": "Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt."
      },
      "q": 'Een fabriek bewaart elke seconde de waarden van 3.000 meetpunten. Een team wil alles naar de betaalde cloud sturen, “voor AI, later”. Het hoofdkantoor gebruikt daar nu één weekrapport: het energieverbruik per lijn. Wat is het beste advies?',
      "options": [
        'Stuur het energieverbruik per lijn door, en bewaar de rest in de fabriek',
        'Stuur niets door, en laat het hoofdkantoor zelf in het fabriekssysteem zoeken',
        'Stuur de meetpunten van de grootste verbruikers door, met een waarde per seconde',
        'Stuur het geheel door, want opslag is goedkoop en AI heeft later detail nodig'
      ],
      "answer": 'Stuur het energieverbruik per lijn door, en bewaar de rest in de fabriek',
      "why": 'Voor een weekrapport heb je geen waarden per seconde nodig. Alles doorsturen kost elke maand geld voor niets. Er gaat niets verloren: de details blijven in de fabriek en kunnen later alsnog mee. Laat je het hoofdkantoor zelf zoeken, dan heeft het geen rapport meer, en krijgen mensen van buiten toegang tot het systeem dat de fabriek nodig heeft.'
    },
    {
      "id": "b26",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Typische fout: een data-eigenaar die op papier staat maar nooit iets beslist."
      },
      "kind": "best",
      "q": "Operators kiezen bij stilstand een reden uit een lijst. IT past die lijst aan voor iedereen die erom vraagt, en al drie keer klopte daarna een rapport niet meer. Op papier is de plantmanager eigenaar van de lijst, maar hij beslist nooit iets. Wat is de beste eerste stap?",
      "options": [
        "Met de makers van rapporten afspreken dat ze vooraf bericht krijgen van een wijziging",
        "IT eigenaar van de lijst maken, want IT voert de wijzigingen toch al door",
        "De plantmanager over wijzigingen laten beslissen, met iemand die ze voorbereidt",
        "De lijst een jaar niet wijzigen, zodat er geen rapport meer kapotgaat"
      ],
      "answer": "De plantmanager over wijzigingen laten beslissen, met iemand die ze voorbereidt",
      "close": "Met de makers van rapporten afspreken dat ze vooraf bericht krijgen van een wijziging",
      "why": "Nu weegt niemand af of een wijziging nodig is en wat ze stukmaakt. Vooraf bericht geven is de beste eerste stap als er al iemand beslist, maar anderen het te laat horen. IT weet hoe je de lijst wijzigt, niet welke redenen productie nodig heeft. Een jaar niets wijzigen houdt ook goede verbeteringen tegen."
    },
    {
      "id": "b27",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "Rolgebaseerde toegang (role-based access) geeft rechten per rol, niet per persoon: teamleiders zien hun lijn, controllers de kosten."
      },
      "kind": "mc",
      "q": "Veertig teamleiders mogen de cijfers van hun eigen lijn zien. Wisselt iemand van lijn, dan past het BI-team de lijst met de hand aan. Dat wordt vaak vergeten, dus oud-teamleiders zien hun vorige lijn nog. Welke aanpak lost dit het beste op?",
      "options": [
        "De teamleiders vragen om het BI-team te mailen als ze van lijn wisselen",
        "De rechten aan de functie “teamleider lijn 3” hangen, en niet aan een persoon",
        "De cijfers afsluiten, en teamleiders wekelijks een pdf van hun lijn sturen",
        "De teamleiders de cijfers van de hele fabriek tonen, zodat wisselen niets uitmaakt"
      ],
      "answer": "De rechten aan de functie “teamleider lijn 3” hangen, en niet aan een persoon",
      "why": "Krijgt iemand een andere functie, dan krijgt hij de nieuwe rechten en raakt hij de oude meteen kwijt: één wijziging in plaats van twee. Een mail sturen kan ook vergeten worden, net als nu. Alles openzetten geeft mensen meer te zien dan ze nodig hebben. Een pdf is na een dag al oud."
    },
    {
      "id": "b28",
      "topic": "integration",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.ownership",
        "quote": "elk domein, zoals productie, onderhoud of kwaliteit, publiceert zijn data als product, met een eigenaar, documentatie en kwaliteitsbeloften, op een gedeeld platform"
      },
      "kind": "mc",
      "q": "Een productieafdeling wil dat andere afdelingen haar stilstandsgegevens zo kunnen gebruiken, zonder eerst rond te vragen. Zulke gegevens heten een dataproduct. Welke van deze is er een?",
      "options": [
        "Een gedeelde map met Excel-bestanden die afdelingen zelf hebben gemaakt",
        "Een kopie van de stilstandstabel, die IT ’s nachts op het platform zet",
        "Een Power BI-rapport over stilstand, dat het BI-team voor managers bouwde",
        "Een tabel met een eigenaar, uitleg per kolom en een vast tijdstip van verversen"
      ],
      "answer": "Een tabel met een eigenaar, uitleg per kolom en een vast tijdstip van verversen",
      "why": "Een ander kan de gegevens pas vertrouwen als hij weet wat een kolom betekent, hoe vers ze zijn en wie een fout oplost. Bij de kopie van IT, het rapport en de map belooft niemand dat. Zo’n belofte van de afdeling die de gegevens maakt, is het idee achter data mesh."
    },
    {
      "id": "b29",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Baten tellen alleen als ze geld worden: vrijgespeelde uren tellen als je meer verkoopt, of diensten of overuren schrapt."
      },
      "kind": "all",
      "q": "Een proef met machinegegevens leverde vijf voordelen op. Welke mag je in de businesscase als geld meetellen? Kies alle juiste antwoorden.",
      "options": [
        "De knelpuntmachine valt minder uit, dus de fabriek levert 3% meer orders waar klanten op wachten",
        "Planners zoeken vier uur per week minder naar gegevens, maar houden evenveel uren",
        "Een lijn stelt sneller om, dus het overwerk op zaterdag vervalt",
        "De OEE stijgt 4 punten op een lijn die al meer maakt dan de fabriek kan verkopen",
        "Er is minder afkeur, dus de fabriek koopt minder materiaal in"
      ],
      "answers": [
        "De knelpuntmachine valt minder uit, dus de fabriek levert 3% meer orders waar klanten op wachten",
        "Een lijn stelt sneller om, dus het overwerk op zaterdag vervalt",
        "Er is minder afkeur, dus de fabriek koopt minder materiaal in"
      ],
      "why": "Vraag bij elk voordeel: komt er geld bij, of gaat er minder uit? Dat is zo bij meer leveringen, geen overwerk en minder inkoop. De planners krijgen evenveel loon, dus hun tijdwinst is prettig maar geen geld. En extra producten die niemand koopt, leveren niets op."
    },
    {
      "id": "b30",
      "topic": "integration",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.case",
        "quote": "Bouw hem op de architectuur waarmee je zou opschalen, met goedgekeurde beveiliging."
      },
      "kind": "mc",
      "q": "Een proef met machinegegevens draaide een jaar goed, op de laptop van een leverancier en met een tijdelijke netwerkkabel. Toch gebruikt geen enkele andere lijn het systeem. Wat is de waarschijnlijkste oorzaak?",
      "options": [
        "De opstelling was tijdelijk, dus voor andere lijnen moet je opnieuw bouwen",
        "De machines in de proef waren te nieuw om op andere lijnen te lijken",
        "De proef duurde te kort om voordeel in de cijfers te laten zien",
        "De proef verzamelde te weinig gegevens voor een betrouwbaar resultaat"
      ],
      "answer": "De opstelling was tijdelijk, dus voor andere lijnen moet je opnieuw bouwen",
      "why": "Een laptop en een losse kabel kun je niet op tien lijnen zetten. Eerst moet er een vaste opstelling komen, gekoppeld aan de andere systemen en goedgekeurd door de beveiliging. Veel proeven blijven daarop steken. Bouw een proef dus meteen zoals je hem later wilt uitrollen. Een jaar is lang genoeg voor gegevens en resultaat."
    },
    // ---- ai: AI and models ----
    {
      "id": "b31",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Ongesuperviseerd leren krijgt geen labels. Het vindt zelf structuur: groepen vergelijkbare producten, of datapunten die niet in het gewone patroon passen."
      },
      "kind": "match",
      "q": "Koppel elke taak aan de aanpak die erbij past.",
      "pairs": [
        [
          "Een pomp stoppen zodra de druk boven 8 bar komt",
          "Een vaste regel, zonder machine learning"
        ],
        [
          "Voorspellen of een batch goed wordt, met 5.000 oude batches waar “goed” of “afkeur” bij staat",
          "Leren van voorbeelden met het antwoord erbij (gesuperviseerd)"
        ],
        [
          "In twee jaar lijnstops patronen zoeken die nog niemand een naam heeft gegeven",
          "Zelf groepen zoeken, zonder antwoorden erbij (ongesuperviseerd)"
        ]
      ],
      "why": "Kun je de grens zelf opschrijven, dan heb je geen model nodig: een regel is sneller en te controleren. Wil je iets voorspellen, dan heeft een model oude gevallen nodig waarvan de afloop bekend is. Is er geen afloop bekend, dan kan het alleen zoeken wat op elkaar lijkt, en moet een mens uitleggen wat het betekent."
    },
    {
      "id": "b32",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Je hebt genoeg voorbeelden nodig van wat je wilt voorspellen, labels die je kunt vertrouwen, en data die de normale variatie dekken: diensten, materialen, seizoenen."
      },
      "kind": "all",
      "q": "Een model voorspelt afkeur. Het leerde van acht weken dagdienst, met materiaal van één leverancier. Bij een test op batches uit dezelfde weken had het 93% goed. Nu wil de fabriek het ook ’s nachts gebruiken, met een tweede leverancier. Wat is eerst zinvol? Kies alle juiste antwoorden.",
      "options": [
        "Het model testen op nachtdiensten en op materiaal van de tweede leverancier",
        "Het model blijven trainen, tot het de oude batches bijna foutloos voorspelt",
        "Mensen van de nachtdienst vragen wat er ’s nachts anders gaat dan overdag",
        "De 93% ook voor de nacht melden, want de test was met aparte batches",
        "De moeilijkste batches uit de test halen, zodat de score eerlijker wordt",
        "Gegevens van de nacht en de tweede leverancier toevoegen, en opnieuw trainen"
      ],
      "answers": [
        "Het model testen op nachtdiensten en op materiaal van de tweede leverancier",
        "Mensen van de nachtdienst vragen wat er ’s nachts anders gaat dan overdag",
        "Gegevens van de nacht en de tweede leverancier toevoegen, en opnieuw trainen"
      ],
      "why": "Het model heeft de nacht en het andere materiaal nooit gezien, dus de 93% zegt daar niets over. Test het dus daarop, vraag wat er anders is, en laat het ervan leren. Blijf je trainen op dezelfde acht weken, dan leert het die uit het hoofd en wordt het op nieuwe batches vaak slechter."
    },
    {
      "id": "b33",
      "topic": "ai",
      "level": 1,
      "source": {
        "lesson": "eng.industry40.ml",
        "quote": "Gesuperviseerd leren leert van voorbeelden waar het antwoord bij staat, het label: deze batch was goed, die afkeur; dit lager faalde na 400 uur."
      },
      "kind": "best",
      "q": "Een model moet voorspellen welke batches afkeur geven, en leert dat van oude boekingen. Maar operators boeken afkeur vaak op de order die toevallig openstaat, ook als die bij een andere batch hoort. Wat is de beste eerste stap?",
      "options": [
        "Het model zelf groepen batches laten maken, en die met operators een naam geven",
        "Van een aantal batches op de vloer nagaan of de geboekte afkeur klopt",
        "Het model toch laten leren, en met een deel van de boekingen testen of het goed is",
        "De batches zonder geboekte afkeur weglaten, en de rest als juist zien"
      ],
      "answer": "Van een aantal batches op de vloer nagaan of de geboekte afkeur klopt",
      "close": "Het model zelf groepen batches laten maken, en die met operators een naam geven",
      "why": "Leert een model van foute voorbeelden, dan voorspelt het ook fout. Dus wil je eerst weten hoeveel er niet klopt. Testen met dezelfde boekingen laat dat niet zien, want die zijn net zo fout. Het model zelf groepen laten maken is beter als er helemaal geen boekingen zijn, maar het zegt niet wat afkeur was."
    },
    {
      "id": "b34",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "Een model dat alles markeert, heeft een perfecte detectiegraad en een belabberde precisie."
      },
      "kind": "mc",
      "q": "Een model waarschuwt als een tandwielkast stuk dreigt te gaan. Negen van de tien waarschuwingen zijn loos, en monteurs negeren ze nu. Het team stelt het model zo in dat het pas bij een grotere afwijking waarschuwt. Wat gebeurt er dan waarschijnlijk?",
      "options": [
        "Het model vindt meer echte storingen, want het let nu beter op",
        "Er zijn minder loze waarschuwingen, en aan de gevonden storingen verandert er niets",
        "Er zijn eerst evenveel loze waarschuwingen, maar het model leert er vanzelf van",
        "Er zijn minder loze waarschuwingen, maar er worden ook echte storingen gemist"
      ],
      "answer": "Er zijn minder loze waarschuwingen, maar er worden ook echte storingen gemist",
      "why": "Een echte storing begint vaak met een kleine afwijking, en die laat het model nu ook lopen. Je ruilt dus het een tegen het ander. Welke grens goed is, hangt af van de kosten: is een gemiste storing erg duur, dan accepteer je wat meer loze waarschuwingen. Een andere grens maakt het model niet slimmer."
    },
    {
      "id": "b35",
      "topic": "ai",
      "level": 2,
      "source": {
        "lesson": "eng.industry40.predictive",
        "quote": "De keerzijde: een anomalie betekent “anders”, niet “kapot”."
      },
      "q": "Een model leert hoe een motor normaal trilt, en waarschuwt als dat verandert. Gisteren zette de fabriek de motor volgens plan sneller, van 1.200 naar 1.500 toeren per minuut. Vanochtend geeft het model een waarschuwing. Wat is de beste eerste stap?",
      "options": [
        "Het lager bij de volgende stop vervangen, want het model ziet vreemde trillingen",
        "Nagaan of de trilling past bij de hogere snelheid, of dat er iets stuk is",
        "Het model opnieuw laten leren op de nieuwe snelheid, en de oude gegevens wissen",
        "Een week afwachten of de waarschuwing terugkomt, en dan onderhoud bellen"
      ],
      "answer": "Nagaan of de trilling past bij de hogere snelheid, of dat er iets stuk is",
      "why": "Een motor die sneller draait, trilt anders, ook als hij gezond is. Het model ziet alleen dat er iets anders is, niet of het erg is. Maar zeker weet je het pas als je kijkt: er kan ook echt iets stuk zijn. Daarna kun je het model de nieuwe snelheid leren."
    },
    {
      "id": "b36",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Vision ziet niet wat de camera niet ziet: verborgen vlakken, inwendige fouten, of gebreken kleiner dan de resolutie."
      },
      "kind": "match",
      "q": "Een fabriek wil producten automatisch laten controleren. Koppel elke controle aan de aanpak die er het beste bij past.",
      "pairs": [
        [
          "Nagaan of een rubberen strip niet breder is dan 12 mm",
          "Een camera met een vaste regel, die meet en vergelijkt"
        ],
        [
          "Littekens en insectenbeten vinden op leren huiden, waar elke fout er anders uitziet",
          "Een camera met AI, die leert van foto’s met goede en foute producten"
        ],
        [
          "Een losse schroef vinden in een dichte metalen kast",
          "Röntgen of een andere techniek die naar binnen kijkt"
        ]
      ],
      "why": "Een breedte is een getal, dus een vaste regel is genoeg en makkelijk te controleren. Een litteken kun je niet in een regel vangen, omdat er geen twee hetzelfde zijn; van veel voorbeelden kan AI het wel leren. In een dichte kast ziet geen camera iets, hoe slim de software ook is."
    },
    {
      "id": "b37",
      "topic": "ai",
      "level": 3,
      "source": {
        "lesson": "eng.industry40.vision",
        "quote": "Keurders zijn het bij twijfelgevallen vaak oneens, en het model leert die onenigheid mee."
      },
      "kind": "best",
      "q": "Een AI-camera moet leren welke gelakte panelen fout zijn. Twee keurders beoordelen daarvoor 500 foto’s. Bij één op de zes zijn ze het oneens, meestal over kleine plekjes bij de rand. Wat is de beste volgende stap?",
      "options": [
        "De keurders nog 2.000 foto’s laten beoordelen, zodat de verschillen wegvallen",
        "De foto’s waarover ze het oneens zijn weglaten, en met de rest verdergaan",
        "Een derde keurder laten beslissen over de foto’s waarover ze het oneens zijn",
        "De keurders laten afspreken wat bij de rand fout is, en die foto’s opnieuw doen"
      ],
      "answer": "De keurders laten afspreken wat bij de rand fout is, en die foto’s opnieuw doen",
      "close": "Een derde keurder laten beslissen over de foto’s waarover ze het oneens zijn",
      "why": "Er is geen afspraak over plekjes bij de rand, en die kan de camera dus ook niet leren. Een derde keurder is goed bij een paar losse twijfelgevallen, maar hier geeft hij alleen een derde mening. Laat je de foto’s weg, dan leert de camera nooit wat ze met zulke plekjes moet doen."
    },
    {
      "id": "b38",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Validatie betekent nagaan of het model de huidige werkelijkheid nabootst, voordat je zijn antwoorden over morgen vertrouwt."
      },
      "q": "Een computermodel van een vullijn voorspelt 1.240 stuks per uur. In het echt maakt de lijn er 1.020. Het team wil met dit model bepalen hoeveel ruimte er tussen de machines van een nieuwe lijn nodig is om producten te laten wachten. Wat is de beste reactie?",
      "options": [
        "Het model gebruiken om de ruimtes te vergelijken, want de fout is overal even groot",
        "Het model gebruiken en de uitkomsten 18% verlagen, zodat ze kloppen met de lijn",
        "Eerst uitzoeken wat het model mist, zoals korte stops, tot het bij 1.020 uitkomt",
        "Het model geloven en niet de meting, want in een model zitten geen meetfouten"
      ],
      "answer": "Eerst uitzoeken wat het model mist, zoals korte stops, tot het bij 1.020 uitkomt",
      "why": "Het model mist waarschijnlijk stops. Juist door stops heb je wachtruimte nodig: als één machine stilstaat, kan de volgende even door. Een model zonder stops kiest dus een te kleine ruimte, ook als je er 18% afhaalt. Pas als het de lijn van nu goed nabootst, kun je het over een nieuwe lijn geloven."
    },
    {
      "id": "b39",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Een model is speelgoed als er geen beslissing van afhangt, als een spreadsheet het antwoord al geeft, als de data om het te voeden niet bestaan, of als het een mooie 3D-animatie is die niemand bijwerkt."
      },
      "kind": "mc",
      "q": "Een fabriek kan één computermodel betalen. Van een goed model weet je vooraf welke beslissing je ermee neemt. Welk van deze vier voorstellen kun je het beste afwijzen?",
      "options": [
        "Een model van de traagste machine, om te kiezen of er een tweede robot bij moet",
        "Een model van een nieuwe lijn met echte storingstijden, om uit twee indelingen te kiezen",
        "Een model van een nieuwe machine, om haar besturing te testen vóór de levering",
        "Een model van de hele fabriek met live gegevens, om te laten zien hoe alles draait"
      ],
      "answer": "Een model van de hele fabriek met live gegevens, om te laten zien hoe alles draait",
      "why": "“Laten zien hoe alles draait” is geen beslissing, dus niemand kan zeggen wanneer het model goed genoeg is of wat het oplevert. Het kost wel maanden bouwen, en daarna blijf je het bijwerken. De andere drie helpen kiezen of testen voordat er geld is uitgegeven, en dan kost een fout nog weinig."
    },
    {
      "id": "b40",
      "topic": "ai",
      "level": 4,
      "source": {
        "lesson": "eng.industry40.twin",
        "quote": "Voed het met echte verdelingen van cyclustijden en storingen, niet met gemiddelden: een machine die gemiddeld 30 seconden doet maar soms 90, gedraagt zich heel anders dan een die altijd 30 doet."
      },
      "kind": "mc",
      "q": "Een vulmachine is in 19 van de 20 keer na 12 seconden klaar, maar één keer duurt het 60 seconden door een storing. Een computermodel van de lijn rekent met het gemiddelde: elke keer 14,4 seconden. Er past weinig voorraad tussen de machines. Wat doet dat met de voorspelde productie?",
      "options": [
        "Die valt te hoog uit, want in het model staan de andere machines nooit te wachten",
        "Die klopt, want over een hele dag is de gemiddelde tijd van de machine gelijk",
        "Die komt later, want een model rekent langer aan gemiddelden dan aan losse tijden",
        "Die valt te laag uit, want in het gemiddelde tellen de storingen dubbel mee"
      ],
      "answer": "Die valt te hoog uit, want in het model staan de andere machines nooit te wachten",
      "why": "Bij een echte storing van 60 seconden raakt de kleine voorraad op. Dan staat de machine erna stil, en die tijd haal je niet meer in. In het model loopt alles juist gelijkmatig door. Geef het model daarom de echte tijden, met de storingen erin, en niet alleen het gemiddelde."
    },
  ],
};

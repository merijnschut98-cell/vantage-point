export default {
 "lessons": [
  {
   "id": "perf.rhythm.meetings",
   "gist": "Dag, week, maand en kwartaal beslissen elk iets anders; zet een probleem in het overleg waar het besloten kan worden.",
   "title": "Welk overleg waarvoor?",
   "pre": [
    {
     "q": "Een bedrijf bespreekt alles in één maandoverleg, ook de storingen van gisteren. Wat gaat daar het eerst mis?",
     "options": [
      "Wat vandaag dringend is, wacht tot de maand voorbij is",
      "Het management hoort per maand te weinig details",
      "De cijfers worden door de lange wachttijd minder nauwkeurig",
      "Het overleg duurt zo lang dat de managers afhaken"
     ],
     "answer": "Wat vandaag dringend is, wacht tot de maand voorbij is",
     "why": "Een storing vraagt actie op dezelfde dag. In een maandoverleg komt die weken te laat."
    }
   ],
   "parts": [
    {
     "id": "four",
     "title": "Vier ritmes",
     "teach": [
      "Een fabriek of dienst overlegt meestal in vier ritmes: per dag, per week, per maand en per kwartaal. Een kwartaal is drie maanden.\n\nHet dagoverleg heet vaak dagstart. Het maandoverleg en het kwartaaloverleg heten ook wel maandreview en kwartaalreview.\n\nElk ritme beslist iets anders. Dat is een gangbare verdeling uit de praktijk, geen regel uit onderzoek. Bedrijven delen het soms anders in.",
      "Dit is de kern:\n• Dag: wat vandaag anders moet. Voorbeeld: deze order vandaag redden.\n• Week: welke oorzaak terugkomt. Voorbeeld: waarom onderdelen te laat komen.\n• Maand: of de trend over maanden goed genoeg is. Voorbeeld: op tijd leveren per maand.\n• Kwartaal: grotere keuzes met geld of mensen. Voorbeeld: een tweede leverancier kiezen.\n\nDe trend is de richting van een cijfer over langere tijd."
     ],
     "why": [
      "Moet alles in één overleg, dan wacht het dringende te lang en komt het grote niet aan bod.",
      "Hoe verder vooruit een keuze werkt, hoe meer tijd en gegevens ze vraagt voordat iemand kan kiezen."
     ],
     "simpler": [
      "Denk aan thuis: vanavond wat we eten, deze week de boodschappen, deze maand de rekeningen, dit jaar een verbouwing. Elke vraag heeft een eigen moment, en niemand verbouwt tussen het koken door.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.meetings.rhythms",
       "alt": "Tabel met dag, week, maand en kwartaal, wat elk beslist en een voorbeeld."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "decides",
     "title": "Wat elk overleg beslist",
     "teach": [
      "Vraag per overleg om één zin: wie beslist hier wat? Bijvoorbeeld: “In het weekoverleg beslist de productiechef welke oorzaak we aanpakken.”\n\nKan niemand die zin afmaken, dan is onduidelijk waar dat overleg voor is.",
      "Ook andere methodes werken met vaste momenten, zoals de wekelijkse sessie van 4DX en de check-in van OKR. Die staan in Doelen en targets (Met één team door 4DX en Een kleine OKR-set schrijven)."
     ],
     "why": [
      "Met die zin weet iedereen waar hij met een vraag terechtkan en wie de knoop doorhakt.",
      "Kom je die woorden bij een klant tegen, dan weet je dat het om een vast ritme gaat."
     ],
     "simpler": [
      "Denk aan een sportclub. De aanvoerder wisselt tijdens de wedstrijd, de trainer plant de trainingen en het bestuur koopt nieuwe doelen. Vraag bij ieder: wat beslis jij?",
      null
     ],
     "ask": [
      "r1",
      "r2",
      "c1"
     ]
    },
    {
     "id": "wrong",
     "model": {
      "id": "perf.rhythm.meetings.wrong",
      "after": 1
     },
     "title": "In het verkeerde overleg",
     "teach": [
      "Een probleem in het verkeerde overleg loopt op twee manieren mis. Komt het tekort van vandaag pas in het maandoverleg, dan is de order al te laat. Komt een grote keuze aan het bord, dan praat de ploeg over iets wat ze niet kan beslissen.",
      "Verplaats het dan met één zin: “Dit is groter dan vandaag. Anja neemt het donderdag mee naar het weekoverleg.” Zo staat er een naam en een moment bij, en raakt het niet kwijt."
     ],
     "why": [
      "In beide gevallen kost het overleg tijd van mensen en blijft het probleem toch liggen.",
      "Wie alleen zegt dat iets hier niet hoort, laat de vraag zweven. Dan komt hij morgen terug."
     ],
     "simpler": [
      "Denk aan een lekkende kraan en een nieuwe keuken. De kraan draai je nu dicht. Over de keuken praat je niet terwijl het water op de vloer loopt, maar op een rustige avond.",
      null
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "example",
     "title": "Een voorbeeld: late orders",
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een fabrikant van pomponderdelen levert orders te laat. Vier momenten, elk met een eigen vraag.\n\nDag: order 214 moet vrijdag weg en een lager ontbreekt. De ploegleider belt de leverancier en verandert de volgorde van het werk van vandaag.\n\nWeek: de lagers kwamen al drie keer te laat. Het weekoverleg zoekt waarom.\n\nMaand: op tijd leveren lag vier maanden onder de 90 procent. De manager vindt dat niet goed genoeg en start een verbeterproject.\n\nKwartaal: de directie kiest of er een tweede leverancier voor lagers komt."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort op de vloer: “Dat is niet iets voor vandaag. Neem het mee naar het weekoverleg, dan zoeken we de oorzaak.”",
   "recall": [
    {
     "kind": "match",
     "q": "Bij een werkplaats komen vier vragen binnen. Koppel elke vraag aan het overleg waar hij thuishoort.",
     "pairs": [
      [
       "“De lasser is ziek, wie neemt zijn klus over?”",
       "Dagoverleg"
      ],
      [
       "“Waarom is de verf nu drie keer te laat?”",
       "Weekoverleg"
      ],
      [
       "“Daalt de afkeur snel genoeg?”",
       "Maandoverleg"
      ],
      [
       "“Kopen we een tweede oven?”",
       "Kwartaaloverleg"
      ]
     ],
     "why": "Een zieke collega raakt vandaag. Een oorzaak die terugkomt, is voor de week. Een trend bekijk je per maand en een grote aankoop per kwartaal."
    },
    {
     "q": "In de dagstart vraagt een monteur: “Moeten we volgend jaar met een tweede ploeg gaan werken?” Wat zeg je?",
     "options": [
      "“Goede vraag, we stemmen er nu over, dan weet de ploeg het meteen.”",
      "“Zet het bij de cijfers van deze week, dan zien we of het nodig is.”",
      "“Daar moet je de chef zelf over aanspreken, dat hoort niet in een overleg.”",
      "“Dat is een keuze met geld en mensen; die hoort in het kwartaaloverleg.”"
     ],
     "answer": "“Dat is een keuze met geld en mensen; die hoort in het kwartaaloverleg.”",
     "why": "De ploeg kan dit niet aan het bord beslissen, en een weekcijfer zegt er te weinig over. Het kwartaaloverleg is de plek voor keuzes met geld en mensen."
    },
    {
     "kind": "all",
     "q": "Welke punten horen in het weekoverleg van een werkplaats? Kies alle juiste antwoorden.",
     "options": [
      "Waarom dezelfde mal al drie keer is gebroken",
      "Of we voor veel geld een nieuwe spuitcabine kopen",
      "Wat de oorzaak is van het wachten op verf",
      "Wie uitzoekt waarom labels vaak fout zijn",
      "Wie vandaag de zieke schilder vervangt"
     ],
     "answers": [
      "Waarom dezelfde mal al drie keer is gebroken",
      "Wat de oorzaak is van het wachten op verf",
      "Wie uitzoekt waarom labels vaak fout zijn"
     ],
     "why": "De week is voor oorzaken die terugkomen. Een nieuwe cabine is een grote keuze, en de zieke schilder moet vandaag geregeld."
    },
    {
     "q": "Het maandoverleg praat twintig minuten over één pallet die gisteren ontbrak. Wat is er vooral mis?",
     "options": [
      "Zoiets moet dezelfde dag worden opgepakt, niet weken later",
      "De maandcijfers van de afdeling hadden eerst op het scherm moeten staan",
      "Het overleg mist een tweede voorzitter voor zulke zaken",
      "Twintig minuten is te weinig om de oorzaak echt te vinden"
     ],
     "answer": "Zoiets moet dezelfde dag worden opgepakt, niet weken later",
     "why": "Een ontbrekende pallet vraagt actie op de dag zelf. Meer tijd of een tweede voorzitter lost niet op dat het te laat komt."
    },
    {
     "q": "Morgen lukt een levering aan een klant niet. Het is de derde keer deze maand dat een levering misgaat. In welk overleg bespreek je wat?",
     "options": [
      "Beide in het weekoverleg, want daar is tijd voor de oorzaak",
      "Beide in het dagoverleg, want de klant wil niet langer wachten",
      "De levering van morgen in het dagoverleg, de herhaling in het weekoverleg",
      "Morgen aan de chef melden en de herhaling bewaren voor het kwartaaloverleg"
     ],
     "answer": "De levering van morgen in het dagoverleg, de herhaling in het weekoverleg",
     "why": "Er zijn twee vragen: deze levering redden en uitzoeken waarom het terugkomt. Elk hoort in zijn eigen overleg."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Een plantmanager zegt: “Alle besluiten gaan in mijn maandoverleg, dan houd ik overzicht.” Wat is het beste antwoord?",
     "options": [
      "“Prima, plan dan een extra uur per maand in voor de dringende zaken.”",
      "“Schaf het maandoverleg af en beslis het voortaan ’s ochtends aan het bord.”",
      "“Dat klopt, met één overleg weet iedereen waar hij met vragen terechtkan.”",
      "“Dan wacht het werk van vandaag weken. Welke besluiten kunnen eerder?”"
     ],
     "answer": "“Dan wacht het werk van vandaag weken. Welke besluiten kunnen eerder?”",
     "close": "“Prima, plan dan een extra uur per maand in voor de dringende zaken.”",
     "why": "Een extra uur geeft meer tijd, maar het dringende wacht nog steeds op het eind van de maand. Vragen welke besluiten eerder kunnen, houdt zijn overzicht en haalt de vertraging weg."
    },
    {
     "q": "Je vraagt: “Wat beslist het weekoverleg?” De chef zegt: “Daar praten we over kwaliteit.” Wat vraag je door?",
     "options": [
      "“Welk besluit valt daar over kwaliteit, en wie neemt het?”",
      "“Wie maakt de notulen van dat overleg en wanneer?”",
      "“Hoe lang duurt dat gesprek over kwaliteit gewoonlijk?”",
      "“Welke grafiek over kwaliteit krijgt de ploeg dan meestal te zien?”"
     ],
     "answer": "“Welk besluit valt daar over kwaliteit, en wie neemt het?”",
     "why": "“Praten over kwaliteit” zegt niet wat er uitkomt. Met de vraag naar het besluit en de persoon krijg je de ene zin."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een netbeheerder zegt de manager: “Ik wil alles in het maandoverleg, ook de storingen van gisteren. Dan zie ik het geheel en mis ik niets.”",
    "ask": "Wat zeg je?",
    "model": "Dat snap ik, je wilt het geheel zien. Maar een storing van gisteren kan geen drie weken wachten. Zullen we per overleg opschrijven wie wat beslist? De storing van gisteren gaat dan naar de ochtend, en per maand kijk je of het er te veel worden.",
    "rubric": [
     "Erkent dat de manager het overzicht wil houden",
     "Zegt dat een storing van gisteren niet tot de maand kan wachten",
     "Stelt voor per overleg op te schrijven wie wat beslist"
    ],
    "pushback": {
     "lines": [
      "Als het niet in mijn overleg komt, hoor ik het niet.",
      "Nog meer overleggen, daar heb ik geen tijd voor."
     ],
     "model": "Je hoort het wel: iets ernstigs meldt de ploeg je dezelfde dag, en wat terugkomt zie je in de maand. En ik vraag niet om nieuwe overleggen. We kijken eerst welke je al hebt en wat daar beslist wordt. Alleen de storing van gisteren verhuist naar de ochtend.",
     "rubric": [
      "Laat zien hoe de manager het toch te horen krijgt",
      "Zegt dat er geen nieuwe overleggen nodig zijn om te beginnen",
      "Houdt vast aan de dagelijkse afhandeling van storingen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wat het dag-, week-, maand- en kwartaaloverleg beslissen, met bij elk één voorbeeld.",
   "terms": [
    {
     "term": "Ritme",
     "def": "Hoe vaak een overleg terugkomt, zoals elke dag of elk kwartaal."
    },
    {
     "term": "Kwartaal",
     "def": "Een periode van drie maanden."
    },
    {
     "term": "Trend",
     "def": "De richting van een cijfer over langere tijd."
    },
    {
     "term": "Oorzaak",
     "def": "Wat ervoor zorgt dat een probleem ontstaat of steeds terugkomt."
    }
   ]
  },
  {
   "id": "perf.rhythm.cadence",
   "gist": "Bouw een keten van korte overleggen, dagelijks tot maandelijks, met dezelfde definities; kies de frequentie naar hoe vaak het cijfer echt kan veranderen.",
   "title": "Een ritme dat blijft draaien",
   "pre": [
    {
     "q": "Een consultant zette bij een klant een wekelijks overleg over de cijfers op. Een half jaar na zijn vertrek komt niemand meer. Wat is de waarschijnlijkste oorzaak?",
     "options": [
      "De cijfers bleken de verkeerde te zijn toen hij weg was",
      "De licentie van de dashboardsoftware verliep en niemand verlengde hem",
      "Geen manager van de klant voelde zich eigenaar van het overleg",
      "De doelen waren te laag, dus het team verloor zijn interesse"
     ],
     "answer": "Geen manager van de klant voelde zich eigenaar van het overleg",
     "why": "Liep het overleg op de consultant, dan is er daarna niemand die de mensen bij elkaar roept. Eerst valt het een keer uit, en dan steeds. Laat dus een manager uit de lijn het leiden terwijl je er nog bent."
    }
   ],
   "parts": [
    {
     "id": "often",
     "model": {
      "id": "perf.rhythm.cadence.often",
      "after": 0
     },
     "title": "Hoe vaak?",
     "teach": [
      "Bouw een overlegstructuur (review cascade): een keten van korte overleggen die elkaar voeden.\n• Dagelijks of wekelijks op teamniveau, zo’n 15 minuten staand aan het bord\n• Wekelijks of tweewekelijks op afdelingsniveau\n• Maandelijks voor het management.\nDezelfde definities van onder tot boven.\n\nEscaleren verbindt de niveaus: een probleem dat een team niet kan oplossen gaat een niveau omhoog, met een datum waarop er een besluit terugkomt. De dagelijkse ladder in een fabriek staat in Landen (Getrapt overleg en escaleren).",
      "Laat de frequentie passen bij het cijfer.\n\nDagelijks voor wat dagelijks verandert, zoals gestarte klussen of storingen. Maandelijks voor trage cijfers, zoals kosten per aansluiting of klanttevredenheid. Een traag cijfer elke dag bekijken levert alleen ruis en frustratie op.\n\nEen vuistregel: bekijk een cijfer ongeveer zo vaak als het echt kan veranderen en iemand erop kan handelen."
     ],
     "why": [
      "Elk niveau ziet andere problemen. Zonder verbinding blijft een probleem liggen op de plek waar niemand het kan oplossen.",
      "Een overleg zonder nieuws en zonder iets te doen voelt als tijdverlies, en dan haken mensen af."
     ],
     "simpler": [
      "Denk aan een school: de leraar praat elke dag met de klas, het team een keer per week, de directie een keer per maand. Wat de leraar niet kan oplossen, gaat een trede hoger en komt terug.",
      "Denk aan op de weegschaal staan. Elk uur wegen zegt niets, want zo snel verandert je gewicht niet. Eens per week zie je wel iets en kun je er wat aan doen."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "agenda",
     "title": "Vaste agenda, één actielijst",
     "teach": [
      "Werk met een vaste agenda, elke keer dezelfde korte volgorde: acties van de vorige keer, de cijfers tegen het doel, een of twee problemen in de diepte, nieuwe acties. Zelfde tijd, zelfde plek.\n\nHoud één actielijst bij: wie doet wat voor wanneer. Maak het zichtbaar, zodat iedereen die langsloopt ziet waar het team staat. Een actielijst waar de volgende keer niemand naar kijkt, is hoe een ritme doodgaat.",
      "Onderzoek naar overleggen in het algemeen noemt een duidelijk doel en een agenda vooraf als dingen die helpen. Dat een ritme van overleggen de resultaten van een fabriek verbetert, is niet aangetoond. Het is een werkwijze die veel in de praktijk wordt gebruikt."
     ],
     "why": [
      "Een vaste volgorde hoeft niemand elke keer te bedenken. Dan gaat de tijd naar het werk en niet naar het overleg zelf.",
      "Zo beloof je een klant niet meer dan je kunt waarmaken, en kijk je zelf of het ritme iets oplevert."
     ],
     "simpler": [
      "Denk aan koken met een vast recept en een boodschappenlijst op de koelkast. Je weet wat er eerst moet, en iedereen ziet wat nog gehaald moet worden.",
      null
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "chair",
     "model": {
      "id": "perf.rhythm.cadence.chair",
      "after": 1
     },
     "title": "Wie zit voor?",
     "teach": [
      "Ontwerp vanaf dag één voor je vertrek. Een lijnmanager zit zo vroeg mogelijk voor, liefst vanaf het eerste overleg; jij opent hooguit de eerste keren. Je coacht vanaf de zijlijn en stapt dan terug. Die geleidelijke overdracht aan de mensen die het werk draaien, is het echte resultaat.\n\nEen lijnmanager stuurt het dagelijkse werk aan, zoals een productiechef. Coachen is meekijken en na afloop bespreken wat beter kan.",
      "De data ververst zonder jou: geen spreadsheet die alleen jij kunt bijwerken. Laat een beschrijving van één pagina achter: wie, wanneer, welke cijfers en hoe problemen omhoog gaan. Check na je vertrek of de overleggen nog plaatsvinden."
     ],
     "why": [
      "Wat mensen zelf leiden, voelt als van henzelf. Wat de adviseur leidt, voelt als van de adviseur.",
      "Alles wat in jouw hoofd of jouw bestand zit, verdwijnt op de dag dat je opdracht stopt."
     ],
     "simpler": [
      "Denk aan leren fietsen. De ouder houdt niet het stuur vast, maar loopt ernaast en laat los zodra het kan. Anders kan het kind het na een maand nog niet alleen.",
      "Denk aan op vakantie gaan als jij altijd de planten water geeft. Je schrijft op welke plant wat nodig heeft, iemand anders doet het, en na een week bel je even."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld van herstellen. Bij een onderdelenfabrikant heb je een wekelijks KPI-overleg opgezet. Je zit het zelf al acht weken voor en werkt elke maandagochtend de spreadsheet bij. Zo hoort het niet: de productiemanager had vanaf het begin moeten voorzitten. Hij is erbij en vindt het wel goed zo. Over vier weken loopt je opdracht af.\n\nJe draagt in stappen over.\n• Week 1: de productiemanager zit voor en jij zit naast hem.\n• Week 2: je bent er alleen bij.\n• Week 3 en 4: je blijft weg en vraagt achteraf hoe het ging.\n\nVoor je vertrek regel je ook de data van het KPI-overleg. Je legt het verversen bij een automatische export, of bij de planner die eigenaar is van de bron, en test dat terwijl je er nog bent. Je schrijft de beschrijving van één pagina. En je spreekt met de sponsor een check af vier en twaalf weken na je vertrek. Hoe je resultaten na een project vasthoudt, staat in Landen (Resultaten vasthouden).",
      "split": "Voor je vertrek regel je"
     },
     "ask": [
      "r0",
      "c2",
      "c4"
     ]
    },
    {
     "id": "stops",
     "model": {
      "id": "perf.rhythm.cadence.stops",
      "after": 0
     },
     "title": "Waaraan je ziet dat het stopt",
     "teach": [
      "Wat je ziet als het misgaat:\n• Overleggen die in drukke weken “één keertje” vervallen, en dan voorgoed\n• Dezelfde actie die zes weken wordt doorgeschoven\n• Een bord dat één enthousiasteling bijhoudt, die dan op vakantie gaat.\n\nReken de kosten eerlijk uit: minuten, mensen en keren per week. Het overleg moet meer opleveren dan die tijd waard is.\n\nEen scherpe vraag aan de eigenaar: “Als ik volgende week niet kom, gaat dit overleg dan door?”"
     ],
     "why": [
      "Deze tekenen komen eerder dan het echte stoppen. Zie je ze op tijd, dan kun je met de eigenaar nog bijsturen."
     ],
     "simpler": [
      "Denk aan een sportgroepje. Eerst slaat iemand een keer over, dan de helft, en op een dag komt niemand meer. Wie het eerste overslaan ziet, kan nog iets doen."
     ],
     "ask": [
      "r3",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Als dit overleg alleen doorgaat als de consultant er is, hebben we niks opgebouwd.”",
   "recall": [
    {
     "q": "Volgende week start bij je klant een nieuw overleg over de cijfers. Jij vertrekt over drie maanden. Wie laat je het vanaf de eerste keer voorzitten?",
     "options": [
      "Jijzelf, tot het overleg vanzelf soepel loopt",
      "De manager van de afdeling, die het ook na jou blijft doen",
      "De hoogste in rang die iedere week aanwezig kan zijn",
      "Wie er in het team die week het meeste tijd heeft"
     ],
     "answer": "De manager van de afdeling, die het ook na jou blijft doen",
     "why": "Leidt de consultant het overleg, dan stopt het als hij weggaat. Een lijnmanager is er volgend jaar ook nog en kan beslissen over zijn eigen mensen. Laat hem dus vanaf week één zelf voorzitten, dan kun jij hem nog helpen zolang je er bent."
    },
    {
     "q": "Een netbeheerder heeft een kort dagelijks overleg en een maandoverleg. De manager wil vier cijfers in het dagelijkse overleg. Welk cijfer verplaats je naar het maandoverleg?",
     "options": [
      "Klussen die vandaag gestart zijn",
      "Storingen op de bottleneck in de laatste dienst",
      "Kosten per opgeleverde aansluiting",
      "Beschikbare mensen in de ploegen van morgen"
     ],
     "answer": "Kosten per opgeleverde aansluiting",
     "why": "Eén dure aansluiting zegt nog niets; over een maand zie je of de kosten echt stijgen. Een storing van vannacht of een ploeg die morgen ontbreekt, moet je vandaag weten. Na een maand kun je daar niets meer aan doen."
    },
    {
     "q": "Een team bespreekt elke week de cijfers en bedenkt nieuwe acties. Na twee maanden staan er dertig acties op de lijst, en zijn de cijfers nog hetzelfde. Waar begin je het volgende overleg mee?",
     "options": [
      "Met de acties van de vorige keer: zijn ze gedaan?",
      "Met de nieuwe cijfers: zijn ze beter dan vorige week?",
      "Met het slechtste cijfer: waardoor komt dat?",
      "Met een rondje: wie heeft een idee voor een nieuwe actie?"
     ],
     "answer": "Met de acties van de vorige keer: zijn ze gedaan?",
     "why": "Dertig acties en geen verandering: waarschijnlijk worden ze niet uitgevoerd. Weten mensen dat je er als eerste naar vraagt, dan doen ze het vaker. Begin je met de cijfers, dan bedenkt het team er weer een paar acties bij en is de tijd op."
    },
    {
     "q": "Een team houdt elke werkdag een overleg van 15 minuten, 5 dagen per week. Alle 8 teamleden zijn bij elk overleg aanwezig. Hoeveel manuren per week kost het overleg?",
     "number": 10,
     "tolerance": 0.1,
     "unit": "manuren per week",
     "hint": "Reken eerst de minuten per persoon per week uit, vermenigvuldig met het aantal mensen en reken om naar uren.",
     "why": "15 minuten × 5 dagen = 75 minuten = 1,25 uur per persoon; 1,25 × 8 mensen = 10 manuren per week."
    }
   ],
   "practice": [
    {
     "q": "Een maakbedrijf bekijkt ongeplande stilstand alleen in het maandoverleg. Stilstand komt elke dag voor en de ploeg kan er meestal zelf iets aan doen. Wat stel je voor?",
     "options": [
      "In het maandoverleg houden, daar zit het management",
      "Elke dag aan het bord bekijken, en per maand de trend",
      "Eens per week in het afdelingsoverleg, als gulden middenweg",
      "In het maandrapport alle stilstanden per dag laten uitsplitsen"
     ],
     "answer": "Elke dag aan het bord bekijken, en per maand de trend",
     "why": "Een cijfer bekijk je ongeveer zo vaak als het verandert en iemand erop kan handelen. Elke dag kan de ploeg iets doen; de maand laat zien of het beter wordt. Een uitgebreider rapport komt nog steeds weken te laat."
    },
    {
     "kind": "order",
     "q": "Vier zinnen uit een weekoverleg met een vaste agenda. Zet ze in de volgorde waarin ze vallen.",
     "items": [
      "“De actie van Noor van vorige week is klaar.”",
      "“Toch is de doorlooptijd nog 12 dagen, en het doel is 10.”",
      "“Waarom duurt de eindcontrole dit keer zo lang?”",
      "“Tom kijkt vrijdag naar de planning van de controle.”"
     ],
     "why": "Eerst de acties van de vorige keer, dan de cijfers tegen het doel, dan een probleem in de diepte en als laatste de nieuwe actie."
    },
    {
     "kind": "best",
     "q": "De directeur vraagt of jij het nieuwe weekoverleg de eerste drie maanden voorzit. Wat is het beste antwoord?",
     "options": [
      "“Liever niet: een chef zit vanaf de eerste week voor en ik coach hem.”",
      "“Goed, na drie maanden draag ik het in één keer over aan een teamchef.”",
      "“Prima, want zo staat de kwaliteit van het overleg de eerste tijd vast.”",
      "“Laten we de voorzitter wekelijks wisselen, dan leert iedereen het.”"
     ],
     "answer": "“Liever niet: een chef zit vanaf de eerste week voor en ik coach hem.”",
     "close": "“Goed, na drie maanden draag ik het in één keer over aan een teamchef.”",
     "why": "Later overdragen klinkt netjes, maar dan is het ritme gewend aan jou. Een chef die vanaf het begin voorzit, leert terwijl jij er nog bent."
    },
    {
     "kind": "all",
     "q": "Een team heeft vaste overleggen over cijfers en acties. Je wilt vroeg zien of die aan het doodbloeden zijn. Welke dingen wijzen daarop? Kies alle juiste antwoorden.",
     "options": [
      "“Deze week even niet, te druk”, voor de derde week op rij",
      "Dezelfde actie staat al zes weken op het bord",
      "Het overleg was deze week vijf minuten korter",
      "Kim is de enige die het bord bijwerkt, en zij gaat met vakantie",
      "De productiechef heeft zelf het voorzitten overgenomen"
     ],
     "answers": [
      "“Deze week even niet, te druk”, voor de derde week op rij",
      "Dezelfde actie staat al zes weken op het bord",
      "Kim is de enige die het bord bijwerkt, en zij gaat met vakantie"
     ],
     "why": "Afzeggen, doorschuiven en hangen aan één persoon zijn de vroege tekenen. Een kort overleg of een chef die voorzit, zijn goed nieuws."
    },
    {
     "q": "Na je vertrek staat het bord stil: de cijfers kwamen uit een bestand dat alleen jij bijwerkte. Wat had je eerder moeten regelen?",
     "options": [
      "Dat het bestand werd beveiligd met een sterk wachtwoord",
      "Dat de manager het bestand maandelijks van jou kreeg",
      "Dat het bord minder cijfers kreeg dan in het begin",
      "Dat iemand in de lijn de cijfers zelf kan verversen"
     ],
     "answer": "Dat iemand in de lijn de cijfers zelf kan verversen",
     "why": "Het probleem is dat alleen jij het kon. Een wachtwoord, een maandelijkse kopie of minder cijfers veranderen daar niets aan."
    }
   ],
   "situation": {
    "scene": "Bij een netbeheerder zegt de operationeel directeur drie maanden voor je vertrek: “Dit werkt goed. Als jij weg bent, gaan we gewoon door. Stuur ons de maandanalyse maar vanuit jullie kant, zoals je nu ook doet.”",
    "ask": "Wat antwoord je?",
    "model": "Dank je, fijn om te horen. Alleen: als de analyse van mij komt, hangt het overleg van mij af. Kan een van je analisten het nu overnemen, terwijl ik er nog ben? De komende twee maandanalyses doen we samen, daarna doet zij het alleen en kijk ik mee. De afdelingshoofden blijven hun eigen overleg voorzitten, en een maand na mijn vertrek praten wij tweeën even bij.",
    "rubric": [
     "Benoemt de afhankelijkheid van de consultant",
     "Stelt voor het werk naar iemand in de lijn te verplaatsen terwijl de consultant er nog is",
     "Spreekt een check na het vertrek af"
    ],
    "pushback": {
     "lines": [
      "Mijn analisten zitten helemaal vol. Jij kent de analyse het best, dus het is efficiënter als jij het blijft doen.",
      "Eerlijk gezegd klinkt het alsof je gewoon geen zin hebt in het werk."
     ],
     "model": "Ik snap het: je analisten hebben het druk, en op korte termijn is het sneller als ik het doe. Maar dan stopt het overleg op de dag dat mijn opdracht stopt, en heb je betaald voor iets wat niet blijft. Het kost ongeveer vier uur per maand. Zullen we nu één analist kiezen, de komende twee maanden samen doen, en dan draait zij het zelf?",
     "rubric": [
      "Erkent het capaciteitsprobleem en de efficiëntie op korte termijn",
      "Herhaalt dat het overleg niet van de consultant mag afhangen",
      "Stelt een concrete overdracht voor, met één persoon en een termijn"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je een overlegritme opzet dat blijft draaien als de consultant weg is.",
   "terms": [
    {
     "term": "Overlegstructuur",
     "def": "Een keten van korte overleggen op team-, afdelings- en managementniveau die elkaar voeden."
    },
    {
     "term": "Escaleren",
     "def": "Een probleem dat een team niet kan oplossen een niveau hoger leggen, met een besluit dat terugkomt."
    },
    {
     "term": "Vaste agenda",
     "def": "Een vast lijstje punten voor elk overleg: acties van vorige keer, cijfers tegen het doel, problemen, nieuwe acties."
    },
    {
     "term": "Actielijst",
     "def": "Eén zichtbare lijst van wie wat voor wanneer doet, die elk overleg als eerste opengaat."
    },
    {
     "term": "Overdracht",
     "def": "Het eigenaarschap van een overleg in stappen naar de lijn brengen, terwijl de consultant nog kan coachen."
    }
   ]
  },
  {
   "id": "perf.rhythm.followup",
   "gist": "Klaar is niet hetzelfde als gelukt: kijk terug op het cijfer, houd de lijst kort en kies per actie wat ermee gebeurt.",
   "title": "Acties die echt dicht gaan",
   "pre": [
    {
     "q": "Op een actielijst staan negen van de tien acties op klaar. Wat weet je daarmee nog niet?",
     "options": [
      "Wie de acties oorspronkelijk op de lijst heeft gezet",
      "Hoeveel minuten het overleg over de lijst duurt",
      "Of de problemen waarvoor ze dienden kleiner zijn",
      "Of de lijst op papier of in een tabel staat"
     ],
     "answer": "Of de problemen waarvoor ze dienden kleiner zijn",
     "why": "Klaar zegt dat het werk gedaan is. Of het geholpen heeft, zie je pas aan het probleem zelf."
    }
   ],
   "parts": [
    {
     "id": "done",
     "model": {
      "id": "perf.rhythm.followup.done",
      "after": 0
     },
     "title": "Klaar is niet gelukt",
     "teach": [
      "Een actie is klaar als het werk gedaan is: de instructie is geschreven, de onderdelen zijn besteld. Gelukt is iets anders: het probleem waarvoor je het deed, is kleiner geworden.\n\nSchrijf daarom bij elke actie welk cijfer of welke klacht moet veranderen, en wanneer je kijkt.",
      "Dat is de controlestap van PDCA, een verbetercyclus, toegepast op een actielijst. De cyclus zelf staat in Technisch probleemoplossen (PDCA: verbeteren als experiment)."
     ],
     "why": [
      "Anders tel je gedaan werk, terwijl de klant of de ploeg nog steeds hetzelfde probleem heeft.",
      "Zonder die stap weet je niet of het idee klopte, en leer je niets voor de volgende actie."
     ],
     "simpler": [
      "Denk aan medicijnen slikken. Dat je de kuur hebt afgemaakt, is klaar. Of de koorts weg is, is gelukt. Het ene zegt nog niets over het andere.",
      null
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "look",
     "title": "Terugkijken op het cijfer",
     "teach": [
      "Kijk eerst wat een gewoon niveau was: wat het cijfer in de weken voor de actie meestal deed. Vergelijk het cijfer na de actie daarmee. Vergelijk niet met de slechte week die de actie startte, want daarna komt vaak vanzelf een betere.\n\nWaarom dat zo is, staat in Spreiding en besluiten (Na een slechte week komt een betere).",
      "Weet je het nog niet, schrijf dan “nog niet te zeggen”, met een naam en een datum. Dat is een eerlijk antwoord. Een actie op klaar zetten en nooit terugkijken is dat niet."
     ],
     "why": [
      "Meet je vanaf de slechtste week, dan lijkt bijna elke actie een succes, ook een actie die niets deed.",
      "Zonder datum vergeet iedereen de vraag, en blijft een actie die niet werkt gewoon bestaan."
     ],
     "simpler": [
      "Denk aan een kind dat een keer een heel slecht cijfer haalt. De volgende toets is meestal beter, met of zonder straf. Kijk dus naar wat het kind gewoonlijk haalt.",
      null
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "many",
     "title": "Te veel open acties",
     "teach": [
      "Een lijst met veertig open acties gebruikt niemand meer. Niemand weet wat eerst komt, en nieuwe acties verdwijnen tussen de oude. Dat is ervaring uit de praktijk, geen uitkomst van onderzoek.",
      "Voortgang nakijken helpt mensen wel een doel te halen, vooral als het wordt opgeschreven of aan anderen wordt gemeld. Dat komt uit een overzicht van veel studies, vooral over persoonlijke doelen zoals gezondheid. Dat het ook voor een actielijst op het werk geldt, is onze eigen stap."
     ],
     "why": [
      "Een lijst moet laten zien wat nu telt. Staat alles erop, dan staat niets vooraan.",
      "Zo weet je wat je een klant kunt beloven: nakijken is zinvol, een vast resultaat niet."
     ],
     "simpler": [
      "Denk aan een koelkast vol briefjes. Na een tijdje kijk je er niet meer naar, ook niet naar het ene briefje over de tandarts morgen.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "choose",
     "model": {
      "id": "perf.rhythm.followup.choose",
      "after": 0
     },
     "title": "Houden, vernieuwen, schrappen of overdragen",
     "teach": [
      "Loop de lijst na en kies per actie één van vier:\n• Houden: nog nodig, met eigenaar en datum.\n• Vernieuwen: het probleem staat er nog, maar deze stap werkt niet. Nieuwe stap, nieuwe datum.\n• Schrappen: niet meer nodig. Schrijf waarom.\n• Overdragen: te groot voor een actielijst, dus naar een project met een eigenaar.",
      "Komt iemand zijn afspraak steeds niet na, dan is dat een ander gesprek. Hoe je dat voert als de afspraak met jou was, staat in de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties. Hier beoordeel je de lijst, niet de mens."
     ],
     "why": [
      "Met vier vaste keuzes hoeft niets te blijven hangen omdat niemand erover durft te beslissen.",
      "Gaat het over de persoon, dan wordt iedereen voorzichtig en komt er geen eerlijke lijst meer op tafel."
     ],
     "simpler": [
      "Denk aan de kledingkast. Een trui houd je, een kapotte rits laat je vervangen, een trui die niet meer past gaat weg, en een verbouwing van de kast plan je apart.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "hours",
     "model": {
      "id": "perf.rhythm.followup.hours",
      "after": 1
     },
     "title": "Hoeveel past er in een week?",
     "teach": [
      "Tel voor je een actie toevoegt hoeveel uur mensen er naast hun gewone werk voor hebben. Stel: vijf mensen met elk twee uur per week. Dat is tien uur. Staan er al acties voor veertig uur open, dan duurt alleen dat al vier weken.",
      "Past er niets meer bij, zeg dat hardop: “Welke van deze laten we los of schuiven we op?” Zo kiest de manager, in plaats van dat de lijst stilletjes groeit."
     ],
     "why": [
      "Een actie zonder uren wordt niet gedaan, hoe duidelijk de naam er ook bij staat.",
      "Een open keuze is beter dan een belofte die niemand kan waarmaken. De manager mag kiezen wat voorgaat."
     ],
     "simpler": [
      "Denk aan een weekend. Je hebt tien vrije uren. Zet je er klussen voor veertig uur in, dan ben je niet lui als het niet lukt. Het paste gewoon niet.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. De actielijst van een onderhoudsploeg heeft twaalf open acties. De ploeg heeft samen acht uur per week. Vijf ervan:\n1. De instructie voor filters vervangen hangt op. De storingen door verstopte filters zijn niet nagekeken.\n2. Een nieuwe indeling van het magazijn, met verbouwing en tientallen uren werk, staat al drie maanden open.\n3. Een nieuwe sticker voor een kraan die inmiddels is afgevoerd.\n4. Wekelijks smeren, ingevoerd na drie breuken. De breuken gaan gewoon door.\n5. Een reservepomp is besteld en komt over twee weken.\nDe andere zeven zijn klein of dubbel.",
      "ask": "Wat doe je met de eerste vijf, en wat met de andere zeven?",
      "reveal": "1: de instructie is klaar, gelukt weet je nog niet: zet er de storingen en een datum bij. 2: overdragen aan een project. 3: schrappen, de kraan is weg. 4: vernieuwen: smeren helpt niet, zoek de oorzaak. 5: houden, met de leverdatum erbij. De zeven: dubbele samenvoegen en tellen of de rest in acht uur per week past."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Hij staat op klaar, maar wie heeft gekeken of het probleem weg is?”",
   "recall": [
    {
     "kind": "all",
     "q": "Een ploeg meldt dat een actie af is. Welke meldingen zeggen ook iets over of hij gelukt is? Kies alle juiste antwoorden.",
     "options": [
      "“De nieuwe instructie hangt sinds 3 mei bij vijf machines.”",
      "“De afkeur door die fout ging van gemiddeld acht naar drie per week.”",
      "“De onderdelen zijn gisteren binnengekomen en opgeruimd.”",
      "“Die storing kwam hiervoor wekelijks voor, in zes weken nu één keer.”",
      "“Twaalf monteurs hebben de uitleg gehad en ervoor getekend.”"
     ],
     "answers": [
      "“De afkeur door die fout ging van gemiddeld acht naar drie per week.”",
      "“Die storing kwam hiervoor wekelijks voor, in zes weken nu één keer.”"
     ],
     "why": "Alleen die twee zeggen iets over het probleem zelf, vergeleken met wat gewoon was. De andere drie zeggen dat het werk is gedaan."
    },
    {
     "q": "Na de slechtste week van het jaar stelde de chef een extra controle in. De week erna ging het veel beter. Wat zeg je?",
     "options": [
      "“Mooi, de controle werkt duidelijk, dus die houden we voorgoed aan.”",
      "“Vergelijk het met de slechtste week van vorig jaar, dat is eerlijker.”",
      "“Het was vast puur toeval, dus de controle kan meteen weer weg.”",
      "“Mooi, maar vergelijk het met een gewone week, niet met die slechtste.”"
     ],
     "answer": "“Mooi, maar vergelijk het met een gewone week, niet met die slechtste.”",
     "why": "Na een heel slechte week komt vaak vanzelf herstel. Of de controle iets deed, zie je pas naast wat gewoon was. Weggooien kan ook nog niet, want dat weet je evenmin."
    },
    {
     "q": "Op een actielijst staan 43 open acties, waarvan sommige een jaar oud zijn. Waarom is dat een probleem?",
     "options": [
      "Niemand ziet meer wat nu eerst moet, dus de lijst helpt niet",
      "De oudste acties zijn vanzelf de belangrijkste geworden",
      "Het aantal acties laat zien hoeveel problemen de afdeling echt heeft",
      "De eigenaren moeten dan eerst hun oude acties netjes herschrijven"
     ],
     "answer": "Niemand ziet meer wat nu eerst moet, dus de lijst helpt niet",
     "why": "Een lijst is er om te kiezen wat nu aandacht krijgt. Leeftijd of aantal zegt niet wat belangrijk is, en herschrijven maakt de lijst niet korter."
    },
    {
     "kind": "match",
     "q": "Een verpakkingsafdeling loopt vier open acties na. Wat doe je met elk?",
     "pairs": [
      [
       "Nieuwe slang is besteld en komt volgende week",
       "Houden: laten staan zoals ze is"
      ],
      [
       "Extra controle ingevoerd, de fout komt even vaak voor",
       "Vernieuwen: een andere stap bedenken"
      ],
      [
       "Klus voor een inpaklijn die inmiddels is gesloten",
       "Schrappen: van de lijst halen"
      ],
      [
       "Magazijn opnieuw indelen, met een verbouwing",
       "Overdragen: als project oppakken"
      ]
     ],
     "why": "Wat loopt en nog nodig is, houd je. Wat niet werkt, krijgt een nieuwe stap. Wat niet meer speelt, gaat eraf. Wat te groot is, wordt een project."
    },
    {
     "q": "Een ploeg heeft zes uur per week voor acties en er staan acties voor achttien uur open. De manager wil er een van vier uur bij. Wat zeg je?",
     "options": [
      "“Prima, we zetten hem erbij, de ploeg ziet zelf wel wanneer het lukt.”",
      "“Dan moet er iets af of later. Wat schuiven we voor deze actie opzij?”",
      "“Dan verdelen we de vier uur over de mensen, dat merkt niemand.”",
      "“Dan schrijven we hem op en tellen we de uren aan het eind van het kwartaal.”"
     ],
     "answer": "“Dan moet er iets af of later. Wat schuiven we voor deze actie opzij?”",
     "why": "Er staat al drie weken werk. Meer erbij zetten zonder keuze schuift ongemerkt alles op. De manager mag kiezen wat voorgaat."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Bestellingen gaan vaak te laat de deur uit. De actie “nieuw bestelformulier invoeren” is uitgevoerd. Wat is het beste om nu te doen?",
     "options": [
      "Als gedaan afvinken, omdat het formulier volgens de afspraak nu in gebruik is",
      "Schrappen en meteen een tweede, uitgebreider bestelformulier maken",
      "Open laten staan tot het formulier een heel jaar lang is gebruikt",
      "Als gedaan noteren en over vier weken kijken of bestellingen op tijd gaan"
     ],
     "answer": "Als gedaan noteren en over vier weken kijken of bestellingen op tijd gaan",
     "close": "Als gedaan afvinken, omdat het formulier volgens de afspraak nu in gebruik is",
     "why": "Het formulier is er, dus dat werk is klaar. Het doel was op tijd bestellen, en dat controleer je op een vaste datum."
    },
    {
     "q": "Een actie is twee weken geleden uitgevoerd, maar de fout komt maar een keer per maand voor. Wat schrijf je op de lijst?",
     "options": [
      "Gelukt, want de ploeg is tevreden en de fout is niet meer gezien",
      "Mislukt, omdat er na twee weken nog geen verschil te bewijzen is",
      "Nog niet te zeggen, met een naam en de datum waarop je kijkt",
      "Nog niet te zeggen, dus open laten tot iemand erover begint"
     ],
     "answer": "Nog niet te zeggen, met een naam en de datum waarop je kijkt",
     "why": "In twee weken kun je bij een maandelijkse fout niets zien. Een naam en een datum zorgen dat de vraag terugkomt. Open laten zonder naam en datum komt niet terug."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een onderdelenfabrikant zegt de productiechef trots: “We hebben dit kwartaal 31 acties gesloten. Ons beste kwartaal tot nu toe.”",
    "ask": "Wat zeg je?",
    "model": "Dat is veel werk, goed dat het gedaan is. Weet je ook bij welke het probleem echt kleiner werd? Zullen we er vijf uitkiezen en kijken wat het cijfer deed, vergeleken met de weken ervoor? Waar we het nog niet weten, zetten we een datum.",
    "rubric": [
     "Erkent het gedane werk",
     "Vraagt of de problemen kleiner zijn geworden",
     "Stelt een haalbare controle voor, met een vergelijking met wat gewoon was"
    ],
    "pushback": {
     "lines": [
      "Je maakt mijn mooie cijfer nu kapot.",
      "Als we alles moeten controleren, sluit niemand meer iets."
     ],
     "model": "Dat wil ik niet, die 31 blijven gewoon gedaan werk. Ik vraag niet om alles te controleren. Vijf acties die het meest kosten of het meest ergeren is genoeg om te zien wat werkt. Dan kun je dat ook aan je eigen chef laten zien.",
     "rubric": [
      "Neemt de zorg over het cijfer serieus",
      "Beperkt de controle tot een paar belangrijke acties",
      "Laat zien wat de chef er zelf aan heeft"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een gesloten actie nog niet hetzelfde is als een gelukte actie, en wat je ermee doet.",
   "terms": [
    {
     "term": "Klaar",
     "def": "Het afgesproken werk is gedaan."
    },
    {
     "term": "Gelukt",
     "def": "Het probleem waarvoor het werk was, is kleiner geworden."
    },
    {
     "term": "Gewoon niveau",
     "def": "Wat een cijfer in de weken ervoor meestal deed."
    }
   ]
  },
  {
   "id": "perf.rhythm.calendar",
   "gist": "Zet de maand van de klant in weken, vind het besluit dat te laat valt en stel één verschuiving voor aan wie beslist.",
   "title": "Passen in de agenda van het bedrijf",
   "pre": [
    {
     "q": "Bij een klant wordt over extra diensten voor een maand pas besloten als die maand al loopt. Je wilt dat er eerder besloten wordt. Wat wil je als eerste weten?",
     "options": [
      "Welk overleg in het hele bedrijf op dit moment het langst duurt",
      "Wanneer er uiterlijk besloten moet zijn en wanneer de cijfers er zijn",
      "Of de manager bij het vorige overleg op tijd binnen was",
      "Hoeveel mensen de vorige extra dienst hebben gedraaid"
     ],
     "answer": "Wanneer er uiterlijk besloten moet zijn en wanneer de cijfers er zijn",
     "why": "Met die twee dagen zie je tussen welke data besloten kan worden. De rest helpt later, of helemaal niet."
    }
   ],
   "parts": [
    {
     "id": "late",
     "title": "Een besluit dat te laat komt",
     "teach": [
      "Soms valt een besluit steeds na het moment waarop het nog iets uithaalt. Over extra diensten voor een maand wordt gepraat als die maand al loopt. Dan kost het duur overwerk, of een order schuift op.",
      "Noem eerst het besluit in één zin: wat, voor wanneer en door wie. Deze aanpak komt uit de praktijk; onderzoek heeft hem niet getest."
     ],
     "why": [
      "Een besluit na het uiterste moment is geen keuze meer. Dan lossen mensen het op met haast.",
      "Zonder die zin praat iedereen over een vaag gevoel van haast en kan niemand iets verplaatsen."
     ],
     "simpler": [
      "Denk aan een vakantie boeken als de koffers al klaarstaan. De beste vluchten zijn weg en je betaalt meer. Niet de keuze was slecht, ze kwam alleen te laat.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "month",
     "title": "De maand op één pagina",
     "teach": [
      "Teken de maand van de klant in weken en zet erin wat vast terugkomt. Een verzonnen voorbeeld:\n• Week 1: maandafsluiting, dan de maandreview. Nu: extra diensten, te laat.\n• Week 2: groepsrapport.\n• Week 3: orderplan voor volgende maand, klaar op woensdag. Voorstel: hier beslissen.\n• Week 4: rooster voor volgende maand vast.",
      "Nu valt het besluit in week 1, voor de maand die dan al loopt. Bij de maandafsluiting sluit de boekhouding de vorige maand af. Het groepsrapport gaat naar het moederbedrijf.\n\nZet bij het besluit twee dagen: de uiterste dag waarop het kan vallen, hier vrijdag in week 3, en de dag waarop de cijfers er zijn, hier woensdag in week 3."
     ],
     "why": [
      "Op één pagina zie je de volgorde, en waar het besluit nu staat ten opzichte van de cijfers.",
      "Zonder die twee dagen kies je een moment dat te vroeg is voor cijfers of te laat voor actie."
     ],
     "simpler": [
      null,
      "Denk aan een feest plannen. Je moet weten wie er komt voordat je eten bestelt, en bestellen voordat de winkel dicht is. Tussen die twee momenten beslis je."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.calendar.month",
       "alt": "Tabel met vier weken van een maand: vaste momenten en het besluit dat verschuift."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "fixed",
     "title": "Wat vaststaat",
     "teach": [
      "Sommige momenten verschuif je niet. De maandafsluiting en het groepsrapport volgen het schema van het bedrijf of de groep. Een overleg waarin de manager zelf beslist, kan vaak wel schuiven of een punt erbij krijgen.",
      "Vraag bij elk moment: wie bepaalt dit, en kan het bewegen?\n\nSommige bedrijven hebben ook een vaste cyclus, meestal per maand, om vraag en productie op elkaar af te stemmen, met aan het eind een overleg van de directie. Dat heet sales- en operationsplanning. Zo beschrijft de vakliteratuur het; bedrijven richten het verschillend in."
     ],
     "why": [
      "Wie aan een vast moment trekt, verliest tijd en krijgt een nee van iemand die hij niet kent.",
      "Zo vind je het ene punt waar je klant zelf iets over te zeggen heeft."
     ],
     "simpler": [
      "Denk aan de schooltijden van je kinderen. Die verschuif je niet. Het uur waarop jij boodschappen doet wel, en daar zit je ruimte.",
      null
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "proposal",
     "model": {
      "id": "perf.rhythm.calendar.proposal",
      "after": 0
     },
     "title": "Eén voorstel",
     "teach": [
      "Stel één verandering voor, niet vijf. Er zijn twee vormen:\n• Verplaats een overleg naar na het moment dat de cijfers er zijn.\n• Neem het besluit in een overleg dat al bestaat, op de goede dag.\n\nDe tweede vorm vraagt meestal de minste extra tijd, dus kijk daar eerst.",
      "Welke overleggen weg kunnen, is een andere vraag. Die staat in Werkvormen en overleggen (Het overleg als governance)."
     ],
     "why": [
      "Eén kleine verandering kan iemand proberen en terugdraaien. Vijf tegelijk roepen vooral weerstand op.",
      "Wil je meteen ook overleggen schrappen, dan krijg je discussie over alles en blijft het ene besluit liggen."
     ],
     "simpler": [
      "Denk aan een vriendengroep die niet op zaterdag kan. Je plant geen nieuwe avond erbij, je zet het onderwerp op de borrel die er al is.",
      null
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "agree",
     "title": "Wie moet ja zeggen?",
     "teach": [
      "Spreek vóór je het hardop zegt met wie het overleg voorzit, wie de cijfers levert en wie het besluit neemt. Vraag elk wat er voor hem verandert. Dat heet voorsorteren, en staat in Werkvormen en overleggen (Het overleg als governance).",
      "Extra diensten raken ook werktijden. HR, de personeelsafdeling, weet of daar regels of inspraak bij horen. Vraag het na, maar geef er zelf geen oordeel over."
     ],
     "why": [
      "Wie het voor het eerst in de groep hoort, verdedigt eerder wat hij had dan dat hij meedenkt.",
      "Een fout antwoord over werktijden kan mensen benadelen en jou als adviseur je vertrouwen kosten."
     ],
     "simpler": [
      "Denk aan een verbouwing in een gedeeld trappenhuis. Je praat eerst met de buren en de beheerder, en dan pas hang je het briefje op.",
      null
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Een fabriek van kunststof kratten besluit over extra diensten in de maandreview, in week 1 van de maand zelf. Het orderplan voor die maand is al klaar op woensdag in week 3 van de maand ervoor. Elke donderdag is er een planningsoverleg met de manager. Het rooster ligt in week 4 vast.",
      "ask": "Welke datum verschuift, en met wie praat je eerst?",
      "reveal": "Het besluit gaat van week 1 van de maand zelf naar het planningsoverleg op donderdag in week 3 ervoor. Dat is na woensdag, als de cijfers er zijn, en vóór het rooster vastligt. Praat eerst met de manager, de voorzitter van dat overleg en de planner die het orderplan levert, en laat HR naar de werktijden kijken."
     },
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort bij de klant: “Tegen de tijd dat we dit bespreken, is de maand al begonnen.”",
   "recall": [
    {
     "q": "Je wilt de manager een voorstel doen. Welke beschrijving van het probleem is daarvoor het bruikbaarst?",
     "options": [
      "“De planning loopt niet lekker en iedereen merkt dat pas erg laat.”",
      "“De ploeg is moe van het overwerk en wil dat er iets verandert.”",
      "“Er zijn hier te veel overleggen, daardoor komt niets op tijd aan bod.”",
      "“Extra diensten voor mei besluit jij nu in mei; dat moet in april.”"
     ],
     "answer": "“Extra diensten voor mei besluit jij nu in mei; dat moet in april.”",
     "why": "Die zin noemt wat, voor wanneer en hoe het nu gaat. Daar kun je een verschuiving op bouwen. De andere drie klagen zonder besluit."
    },
    {
     "q": "Voor volgende maand moet worden besloten hoeveel uitzendkrachten er komen. Het verkoopplan is op de 18e klaar, en bestellen kan tot uiterlijk de 24e. Wanneer neem je dat besluit?",
     "options": [
      "Vóór de 18e, zodat er ruim tijd is tot de uiterste dag",
      "Tussen de 18e en de 24e, in een overleg dat er al is",
      "Na de 24e, als de maandafsluiting de cijfers heeft",
      "In de eerste week van de volgende maand, bij de review"
     ],
     "answer": "Tussen de 18e en de 24e, in een overleg dat er al is",
     "why": "Vóór de 18e heb je het plan niet, na de 24e is de bestelling te laat. Daartussen past het."
    },
    {
     "kind": "all",
     "q": "Bij een klant neemt de manager een besluit steeds te laat. Je bekijkt welke vaste momenten in zijn maand kunnen schuiven. Welke kan hij meestal zelf verschuiven? Kies alle juiste antwoorden.",
     "options": [
      "Het punt op de agenda van het wekelijkse planningsoverleg",
      "De dag van de maandafsluiting bij de boekhouding",
      "De deadline van het groepsrapport aan de groep",
      "De dag waarop hij zelf over extra diensten beslist"
     ],
     "answers": [
      "Het punt op de agenda van het wekelijkse planningsoverleg",
      "De dag waarop hij zelf over extra diensten beslist"
     ],
     "why": "De eigen agenda en het eigen besluitmoment zijn van de manager. De afsluiting en het groepsrapport volgen een schema van anderen."
    },
    {
     "kind": "best",
     "q": "Elke donderdag, een dag nadat de cijfers klaar zijn, is er al een planningsoverleg met de manager. Toch wil hij voor extra diensten een nieuw wekelijks overleg. Wat is het beste voorstel?",
     "options": [
      "“Start het nieuwe overleg op donderdag, als proef van drie maanden.”",
      "“Laat dat overleg zoals het is en beslis dit in de maandreview.”",
      "“Zet het als vast punt in het planningsoverleg van de donderdag.”",
      "“Laat de planner dit donderdags zelf beslissen.”"
     ],
     "answer": "“Zet het als vast punt in het planningsoverleg van de donderdag.”",
     "close": "“Start het nieuwe overleg op donderdag, als proef van drie maanden.”",
     "why": "Een proef met een eindpunt is netjes, maar kost elke week extra tijd terwijl er al een overleg op het goede moment is. De maandreview helpt niet: die valt pas als de maand al loopt."
    },
    {
     "q": "Bij een klant valt het besluit over extra diensten te laat. Je wilt het voortaan op donderdag in de derde week van de maand laten vallen. Wat doe je voordat je dat in een overleg voorstelt?",
     "options": [
      "Apart praten met de voorzitter, de planner en de manager",
      "De uitnodiging voor donderdag alvast aanpassen voor de hele groep",
      "Een mail aan de directie sturen met de nieuwe datum als vaststaand feit",
      "Het voorstel eerst in de maandreview tonen"
     ],
     "answer": "Apart praten met de voorzitter, de planner en de manager",
     "why": "Die drie moeten er iets voor veranderen. Hoor je hun bezwaren vooraf, dan kun je het voorstel nog aanpassen."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een klant neemt een besluit steeds te laat en vraagt je het naar een beter moment in de maand te verplaatsen. Zet je stappen in volgorde.",
     "items": [
      "Zeg in één zin welk besluit het is en wie het neemt",
      "Teken de maand van dat besluit, met de dag van de cijfers en de uiterste dag",
      "Kijk in die tekening welke momenten niet kunnen schuiven",
      "Kies in de ruimte die overblijft één verandering",
      "Praat over die verandering met wie ja moet zeggen en stel die dan voor"
     ],
     "why": "Zonder besluit weet je niet wat je tekent, zonder tekening niet wat vaststaat. Pas dan kun je kiezen, en daarna haal je het ja."
    },
    {
     "q": "De manager vraagt jou of hij de werktijden voor de extra dienst zomaar mag wijzigen. Wat zeg je?",
     "options": [
      "“Dat mag wel, het gaat maar om een extra dienst per maand.”",
      "“Dat regelt de ploeg zelf wel als jij het vriendelijk vraagt.”",
      "“Dat mag niet zonder instemming van het personeel, dus laat het zitten.”",
      "“Dat weet ik niet zeker; vraag het aan HR voor je het vastlegt.”"
     ],
     "answer": "“Dat weet ik niet zeker; vraag het aan HR voor je het vastlegt.”",
     "why": "Regels over werktijden zijn niet jouw vak. Een stellig ja of nee kan verkeerd zijn; HR weet wat hier geldt."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een administratiekantoor komt tijdelijke hulp voor de drukke eerste week steeds te laat. De manager: “Dat beslissen we in de maandreview, daar hoort het.” De review valt in die eerste week.",
    "ask": "Wat stel je voor?",
    "model": "Ik snap dat het in de review overzichtelijk is. Alleen is de drukke week dan al begonnen. Zullen we dit als vast punt in het weekoverleg van de week ervoor zetten? Dan is er ook een verwachting van de hoeveelheid werk. Ik vraag eerst de voorzitter en degene die de verwachting maakt of dat kan.",
    "rubric": [
     "Benoemt dat er pas besloten wordt als de drukke week al loopt",
     "Stelt één verschuiving voor naar een bestaand overleg",
     "Zegt met wie hij eerst praat"
    ],
    "pushback": {
     "lines": [
      "Dan beslis ik op een verwachting in plaats van op cijfers.",
      "Nog een punt erbij, dat overleg loopt al uit."
     ],
     "model": "Klopt, je beslist op een verwachting. Wacht je op harde cijfers, dan is de drukte al voorbij. En het is één punt met een ja of nee, dat ik in een halve pagina voorbereid. Past het toch niet, dan kijken we samen wat eraf kan.",
     "rubric": [
      "Geeft toe dat het een verwachting is",
      "Legt uit waarom wachten op cijfers te laat is",
      "Maakt het punt klein en biedt een uitweg bij tijdgebrek"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je een besluit dat te laat valt in de maand van de klant op zijn plek zet.",
   "terms": [
    {
     "term": "Maandafsluiting",
     "def": "Het moment waarop de boekhouding de vorige maand afsluit."
    },
    {
     "term": "Groepsrapport",
     "def": "Het rapport dat een bedrijf aan zijn moederbedrijf stuurt."
    },
    {
     "term": "Uiterste dag",
     "def": "De laatste dag waarop een besluit nog iets uithaalt."
    },
    {
     "term": "Voorsorteren",
     "def": "Vooraf met sleutelfiguren praten over een voorstel."
    }
   ]
  },
  {
   "id": "perf.rhythm.tenminutes",
   "gist": "Een dagstart duurt tien tot vijftien minuten: veiligheid, gisteren, vandaag, hulp en wie wat doet; oplossen doe je erna.",
   "title": "Tien minuten aan het bord",
   "pre": [
    {
     "q": "Een team staat elke ochtend even bij zijn bord. Waar is dat korte overleg vooral voor?",
     "options": [
      "De chef laten zien wat ieder gisteren heeft gedaan",
      "Samen zien wat vandaag in de weg zit en wie dat oppakt",
      "De problemen van gisteren met de hele groep uitzoeken en oplossen",
      "De cijfers van de maand doornemen, zodat het doel helder blijft"
     ],
     "answer": "Samen zien wat vandaag in de weg zit en wie dat oppakt",
     "why": "Het draait om het werk van vandaag. Verslag doen aan de chef, uitgebreid oplossen en maandcijfers horen bij andere momenten."
    }
   ],
   "parts": [
    {
     "id": "purpose",
     "title": "Waarvoor je bij elkaar staat",
     "teach": [
      "Een dagstart is een kort overleg van een team bij zijn bord, aan het begin van de dag of de dienst. Iedereen staat.\n\nJe staat er om samen te zien wat het werk van vandaag in de weg zit, en wie daar iets aan doet.\n\nDe dagstart is de onderste laag van getrapt overleg, waarin problemen een niveau omhoog kunnen. Dat staat in Landen (Getrapt overleg en escaleren).",
      "Meestal duurt een dagstart tien tot vijftien minuten. Dat is gewoonte uit de praktijk, geen uitkomst van onderzoek.\n\nOok is niet aangetoond dat een dagstart de resultaten van een fabriek verbetert. In de zorg zijn er wel aanwijzingen dat teams er informatie beter door delen, al waren die onderzoeken niet sterk."
     ],
     "why": [
      "Wie pas ’s middags hoort dat er een onderdeel ontbreekt, is de halve dag kwijt. Aan het begin kun je het werk nog anders verdelen.",
      "Dan beloof je een klant niet meer dan je kunt waarmaken, en kijk je zelf of de start iets oplevert."
     ],
     "simpler": [
      "Denk aan een gezin dat aan het ontbijt even afstemt: wie haalt de kinderen op, heeft iemand de auto nodig? Een paar zinnen, en daarna loopt niemand vast.",
      "Denk aan een huismiddeltje dat veel mensen gebruiken. Het kan best helpen, maar niemand heeft het echt goed uitgetest. Dus zeg je: veel mensen doen dit, kijk of het bij jou werkt."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "order",
     "title": "De volgorde",
     "teach": [
      "Houd elke dag dezelfde volgorde aan:\n1. Veiligheid: is er iets gevaarlijk, of was er een bijna-ongeluk?\n2. Gisteren: eerst de afgesproken acties, dan de cijfers.\n3. Vandaag: wat staat er op de planning, en wat ontbreekt?\n4. Wie heeft hulp nodig?\n5. Wie doet wat, en voor wanneer?\n\nEen actie is een klus die iemand op zich nam, zoals “Samir belt de leverancier”.",
      "Waarom veiligheid eerst? Een gevaar kan vandaag iemand pijn doen, en over een paar minuten staan mensen weer aan het werk.\n\nEen week- of maandoverleg opent meestal met de acties van de vorige keer. Daar gaat het om opvolgen over langere tijd. Aan het bord gaat het eerst om de mensen die zo beginnen."
     ],
     "why": [
      "Een vaste volgorde hoeft niemand te bedenken. Iedereen weet wanneer hij aan de beurt is, en een overgeslagen stap valt meteen op.",
      "Wat je als eerste bespreekt, krijgt volle aandacht en valt niet weg als de tijd op is."
     ],
     "simpler": [
      "Denk aan vertrekken met de auto. Eerst de gordels, dan wat er misging op de vorige rit, waar je nu heen gaat en wie wat meeneemt. Elke keer hetzelfde rijtje, dus niets vergeten.",
      "Denk aan een zwemles. De juf kijkt eerst of iemand in gevaar is, en pas daarna of de oefening van vorige week al lukt. Wat nu pijn kan doen, gaat voor."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.tenminutes.steps",
       "alt": "Stroomschema van de vijf stappen van een dagstart met hun minuten, van veiligheid tot wie wat doet."
      }
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "not",
     "title": "Wat er niet in hoort",
     "teach": [
      "Drie dingen houd je liever buiten de dagstart. Dat is een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nOplossen: je noemt het probleem en wie het oppakt. Uitzoeken doe je erna, met wie nodig is.\n\nVerslag doen aan de baas: het team praat met elkaar over het werk. Het is geen rondje voor de chef.\n\nLange verhalen: wat gisteravond gebeurde, kan in twee zinnen.",
      "Onderzoekers keken mee bij softwareteams. Zo’n dagelijks overleg ging tegenstaan als het verslag doen aan de baas werd, te lang duurde of te vaak kwam. Problemen delen en oplossen vonden mensen juist nuttig. Aan een bord met de hele ploeg kies je toch voor oplossen erna, omdat de rest anders staat te wachten. Het was geen fabriek."
     ],
     "why": [
      "Wat maar een paar mensen aangaat, kost de rest wachttijd. Gebeurt dat vaak, dan haken mensen af.",
      "Zo weet je waar je op let als jij aan het bord staat: tegen wie mensen praten, en de klok."
     ],
     "simpler": [
      "Denk aan de rust bij een wedstrijd. De coach zegt wie op welke tegenstander let. Hij gaat niet tien minuten met één speler oefenen terwijl de rest toekijkt.",
      "Denk aan een groepsapp waarin iedereen elke dag moet melden wat hij deed, zodat één persoon kan meekijken. Na een tijdje typt niemand meer iets nuttigs."
     ],
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "example",
     "title": "Een dagstart, minuut voor minuut",
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een fabriek van metalen beugels, een ploeg van zeven. Ploegleider Ans begint om 7:00.\n\nVeiligheid, 1 minuut (7:00): er ligt olie bij pers 3. Sem ruimt het nu op.\n\nGisteren, 4 minuten (7:01): eerst de acties: de nieuwe mal is besteld. Dan de cijfers: 40 beugels te weinig. Reden op het bord: wachten op plaatstaal.\n\nVandaag, 3 minuten (7:05): twee spoedorders. Het plaatstaal komt om tien uur.\n\nWie heeft hulp nodig, 2 minuten (7:08): Noor krijgt de nieuwe lasklem niet afgesteld.\n\nWie doet wat, 2 minuten (7:10): Sem helpt Noor om 7:15. Ans belt om 7:30 over het staal.\n\nKlaar om 7:12."
     },
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort op de vloer: “Goed punt, maar dat zoeken we hierna uit. Wie heeft er vandaag hulp nodig?”",
   "recall": [
    {
     "q": "Je team houdt elke ochtend om zeven uur een kort overleg over het werk, de dagstart. Een monteur vraagt: “Waarom moet dit om zeven uur? Het kan toch ook bij de lunch?” Wat is het sterkste antwoord?",
     "options": [
      "Om zeven uur kunnen we het werk van vandaag nog anders verdelen",
      "Om zeven uur zijn de cijfers van gisteren het nauwkeurigst uitgerekend",
      "Om zeven uur is de chef er nog om ieders verhaal te horen",
      "Om zeven uur is iedereen het frist en luistert men naar elkaar"
     ],
     "answer": "Om zeven uur kunnen we het werk van vandaag nog anders verdelen",
     "why": "Het gaat om wat vandaag in de weg zit. ’s Ochtends kun je nog schuiven met mensen en klussen; bij de lunch is de halve dag voorbij."
    },
    {
     "kind": "order",
     "q": "Deze zinnen hoor je bij een dagstart. Zet ze in de volgorde waarin ze horen te vallen.",
     "items": [
      "“De beschermkap van de zaag zit los.”",
      "“De mal is besteld, en we haalden 180 van de 200.”",
      "“Vanmiddag komt de spoedorder voor de pomphuizen.”",
      "“Ik kom niet uit het meten, wie kijkt er mee?”",
      "“Dus Bas kijkt om acht uur met je mee.”"
     ],
     "why": "Eerst het gevaar, dan gisteren, dan vandaag, dan wie hulp nodig heeft en tot slot wie wat doet."
    },
    {
     "kind": "all",
     "q": "Welke punten horen in de dagstart zelf? Kies alle juiste antwoorden.",
     "options": [
      "Uitzoeken waarom de freesbank al een maand trilt",
      "Dat gisteren bijna iemand van een trapje viel",
      "Dat de lasser vandaag om elf uur weg moet",
      "Een overzicht voor de chef van wat ieder afmaakte",
      "Dat het afdichtmateriaal voor vandaag ontbreekt"
     ],
     "answers": [
      "Dat gisteren bijna iemand van een trapje viel",
      "Dat de lasser vandaag om elf uur weg moet",
      "Dat het afdichtmateriaal voor vandaag ontbreekt"
     ],
     "why": "Een bijna-ongeluk, een gat in de bezetting en ontbrekend materiaal raken vandaag. De trilling uitzoeken doe je erna, en een overzicht voor de chef is verslag doen."
    },
    {
     "q": "Je leidt de dagstart, het korte ochtendoverleg. Om 7:06 begint een operator stap voor stap te vertellen hoe hij de storing van gisteren vond. Jullie zijn al bij het werk van vandaag. Wat doe je?",
     "options": [
      "Vraag hem dat na afloop te delen met wie er iets aan heeft",
      "Laat hem uitpraten, want zijn aanpak is leerzaam voor de ploeg",
      "Zeg dat storingen van gisteren niet meer genoemd mogen worden",
      "Ga met de ploeg na of de storing te voorkomen was geweest"
     ],
     "answer": "Vraag hem dat na afloop te delen met wie er iets aan heeft",
     "why": "Zijn kennis is nuttig, maar voor een paar mensen. Laten uitpraten of samen nakijken kost de hele ploeg tijd, en een verbod maakt dat hij niets meer vertelt."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Elke ochtend houdt je team een kort overleg bij een bord, de dagstart. Daar staat al dagen: “pers 2 haalt het uurdoel niet”. Wat is het beste om in dat overleg zelf te doen?",
     "options": [
      "Eén persoon het na afloop laten uitzoeken, met een datum erbij",
      "Vaststellen dat het bekend is en naar het volgende punt gaan",
      "Met de hele ploeg tien minuten naar mogelijke oorzaken zoeken",
      "De operator van pers 2 zich tegenover de chef laten verantwoorden"
     ],
     "answer": "Eén persoon het na afloop laten uitzoeken, met een datum erbij",
     "close": "Met de hele ploeg tien minuten naar mogelijke oorzaken zoeken",
     "why": "Alleen noemen verandert niets. Samen zoeken lijkt nuttig, maar houdt iedereen vast voor iets wat twee mensen kunnen doen. Eén persoon en een datum houden het overleg kort en het probleem in beweging."
    },
    {
     "kind": "match",
     "q": "Koppel elke zin uit een dagstart aan wat je ermee doet.",
     "pairs": [
      [
       "“De noodstop bij lijn 4 doet het niet.”",
       "Meteen oppakken, vóór alles"
      ],
      [
       "“Ik zat de hele nacht aan die motor, eerst dacht ik …”",
       "Kort houden, de rest erna"
      ],
      [
       "“Morgen ben ik er niet, wie doet de keuring?”",
       "Nu een naam afspreken"
      ],
      [
       "“De chef wil weten wie het meest maakte.”",
       "Niet aan het bord bespreken"
      ]
     ],
     "why": "Gevaar gaat voor. Lange verhalen en lijstjes voor de chef horen niet in de start, iemand die morgen ontbreekt wel."
    },
    {
     "q": "Een nieuwe teamleider wil de dagstart openen met de actielijst, “net als het maandoverleg”. Wat leg je uit?",
     "options": [
      "De actielijst kan beter helemaal uit de dagstart wegblijven",
      "De volgorde maakt niet uit, zolang iedereen maar aan bod komt",
      "Eerst de cijfers, want daar wordt het team op aangesproken",
      "Aan het bord eerst wat vandaag gevaarlijk is, dan de acties"
     ],
     "answer": "Aan het bord eerst wat vandaag gevaarlijk is, dan de acties",
     "why": "De acties horen er wel in, bij “gisteren”. Alleen gaan mensen zo aan het werk, dus eerst wat hen kan raken."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een netbeheerder staat een monteursploeg elke ochtend een halfuur bij het bord. De ploegleider vertelt eerst wat het management wil, daarna vertelt elke monteur zijn hele dag van gisteren.",
    "ask": "Wat stel je de ploegleider voor?",
    "model": "Zullen we morgen eens een vaste volgorde proberen? Eerst veiligheid, dan wat er van gisteren openstaat, dan vandaag, wie hulp nodig heeft en wie wat doet. Wat je met twee man kunt uitzoeken, doen jullie erna. En over twee weken vragen we de ploeg wat ze eraan hebben.",
    "rubric": [
     "Stelt een vaste volgorde voor met veiligheid eerst",
     "Haalt oplossen en lange verhalen uit de start, maar geeft ze een plek erna",
     "Maakt er een proef van en vraagt later de ploeg zelf"
    ],
    "pushback": {
     "lines": [
      "Als ze niet vertellen wat ze gisteren deden, weet ik niet of er gewerkt is.",
      "Dat halfuur is het enige moment dat ik ze allemaal zie."
     ],
     "model": "Dat snap ik, je wilt weten hoe het gaat. Maar daar heb je niet ieders hele dag voor nodig: vraag wat niet af kwam en waarom. En wil je ze langer spreken, plan dat dan apart. Dan staat niet iedereen op elkaar te wachten.",
     "rubric": [
      "Neemt zijn zorg serieus",
      "Geeft een korte vraag die hem toch zicht op het werk geeft",
      "Biedt een ander moment voor wat niet in de start past"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden aan een ploegleider uit wat er in een dagstart zit en wat erna komt.",
   "terms": [
    {
     "term": "Dagstart",
     "def": "Het korte staande overleg van een team bij zijn bord aan het begin van de dag of dienst."
    },
    {
     "term": "Actie",
     "def": "Een klus die iemand in een overleg op zich neemt, met een moment waarop die klaar is."
    },
    {
     "term": "Bijna-ongeluk",
     "def": "Iets wat net goed afliep, maar iemand had kunnen raken."
    }
   ]
  },
  {
   "id": "perf.rhythm.leadstart",
   "gist": "Begin op tijd, vraag bij stilte één persoon bij naam, geef lange verhalen een eigen moment en sluit hardop af.",
   "title": "Zelf de dagstart leiden",
   "pre": [
    {
     "q": "Het is zeven uur, de afgesproken tijd voor de dagstart die jij leidt. Vijf van de acht mensen staan bij het bord. Wat doe je?",
     "options": [
      "Even wachten tot iedereen er is, zodat niemand iets mist",
      "Twee van de mensen de anderen laten gaan ophalen",
      "Nu gewoon beginnen met de vijf mensen die er al staan",
      "De start overslaan en de punten vandaag per mail rondsturen"
     ],
     "answer": "Nu gewoon beginnen met de vijf mensen die er al staan",
     "why": "Op de afgesproken tijd beginnen laat zien dat die tijd telt. Wie later komt, sluit aan."
    }
   ],
   "parts": [
    {
     "id": "first",
     "model": {
      "id": "perf.rhythm.leadstart.first",
      "after": 1
     },
     "title": "Je eerste zin",
     "teach": [
      "Begin op de afgesproken tijd, met wie er staat. Wie later komt, sluit aan. Herhaal niets voor hem in de kring.\n\nHeeft hij iets gemist wat hij moet weten, zoals een gevaar, dan vertel je dat hem meteen na de start.",
      "Bedenk je eerste zin van tevoren. Zeg de tijd, wat er nu gebeurt en stel een vraag:\n\n“Goedemorgen, het is zeven uur, we beginnen met veiligheid. Is er iets gevaarlijk of bijna misgegaan?”\n\nLaat je stem bij “we beginnen” omlaag gaan, dan klinkt het niet alsof je om toestemming vraagt. Zie Hoe je het zegt (Zinseinden).\n\nDaarna open je elke stap met één zin: “Gisteren: welke acties staan nog open?” “Vandaag: wat ontbreekt er?” “Wie heeft hulp nodig?”"
     ],
     "why": [
      "Wacht je vandaag vijf minuten, dan komt morgen niemand op tijd. Wie er wel stond, betaalt daarvoor.",
      "Het begin is het spannendst, omdat iedereen naar jou kijkt. Een zin die klaarligt hoef je niet te zoeken."
     ],
     "simpler": [
      "Denk aan een sportles die om acht uur begint. Begint de trainer pas als de laatste binnen is, dan komt de week erna iedereen een paar minuten later.",
      "Denk aan een spreekbeurt op school. Ken je de eerste zin uit je hoofd, dan ben je al op gang voor de zenuwen kunnen toeslaan."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "silent",
     "model": {
      "id": "perf.rhythm.leadstart.silent",
      "after": 0
     },
     "title": "Als het stil blijft",
     "teach": [
      "Stel je de groep een vraag en blijft het stil, tel dan in je hoofd rustig tot vijf. Vaak begint er dan iemand.\n\nGebeurt er niets, vraag dan één persoon bij naam iets kleins over zijn eigen werk: “Farid, wat heb jij vandaag nodig bij de kraan?” Vraag niet waarom iets niet af is. Zegt hij “niks”, bedank hem dan en ga door. Dat is ook een antwoord.\n\nMeer over wachten staat in Hoe je het zegt (Stilte als instrument)."
     ],
     "why": [
      "Bij een vraag aan iedereen wacht elk op de ander. Een naam met een kleine vraag is makkelijk te beantwoorden."
     ],
     "simpler": [
      "Denk aan een verjaardag waar je roept: wie wil er nog iets? Niemand reageert. Vraag je aan één gast of hij koffie wil, dan krijg je meteen antwoord."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "long",
     "model": {
      "id": "perf.rhythm.leadstart.long",
      "after": 1
     },
     "title": "Als iemand blijft praten",
     "teach": [
      "Praat iemand te lang, onderbreek dan bij een adempauze. Komt die niet, zeg dan rustig zijn naam en wacht tot hij je aankijkt. Doe drie dingen achter elkaar:\n• erken het: “Goed punt.”\n• zeg waar het heen gaat: “Blijven jij en Lotte hierna even staan?”\n• ga door: “Wie heeft er vandaag hulp nodig?”\n\nDat heet parkeren: het onderwerp krijgt een eigen moment met de mensen die het aangaat.",
      "Doe daarna wat je zei: zorg dat dat gesprek er komt.\n\nIs het dringend of gevaarlijk, dan wacht het niet. Stuur de mensen die nodig zijn meteen, en maak de start met de rest af."
     ],
     "why": [
      "Zeg je alleen “hou het kort”, dan denkt de spreker dat zijn probleem niet telt. Met namen en een moment blijft het bestaan.",
      "Parkeren is een belofte. De spreker stopt omdat hij erop rekent dat zijn punt later aan bod komt."
     ],
     "simpler": [
      "Denk aan een ouder die aan tafel zegt: mooi verhaal over je toneelstuk, vertel het me na het eten. Het kind hoort dat het telt, en de rest kan verder.",
      "Denk aan iemand die belooft terug te bellen en het niet doet. De volgende keer hang je niet zo makkelijk meer op. Bij brand bel je niet later, dan ga je nu."
     ],
     "ask": [
      "r2",
      "c1",
      "c2"
     ]
    },
    {
     "id": "test",
     "title": "Als iemand je test",
     "teach": [
      "Soms zegt iemand: “Jij loopt hier net een week. Wat weet jij van deze lijn?” Vaak is dat een test: blijf je rustig?\n\nVerdedig je niet en bijt niet terug. Geef toe wat klopt, vraag om zijn kennis en ga door: “Klopt, jij kent deze lijn beter. Waar moet ik vandaag op letten?”",
      "Jij hoeft het werk niet beter te weten dan het team. Je leidt het overleg. En straks moet iemand uit de lijn, zoals de teamleider, dat zonder jou kunnen."
     ],
     "why": [
      "Ga je jezelf verdedigen, dan wordt het een wedstrijd met publiek. Met een vraag krijg je informatie en houd je de leiding.",
      "Speel je de deskundige, dan gaan mensen aan jou verslag doen in plaats van met elkaar te praten."
     ],
     "simpler": [
      "Denk aan een nieuwe scheidsrechter die hoort dat hij er niets van snapt. Gaat hij ruziën, dan ligt de wedstrijd stil. Blijft hij rustig en fluit hij door, dan gaat het spel verder.",
      "Denk aan de voorzitter van een buurtavond. Hij hoeft niet alles van riolen te weten. Hij zorgt dat de mensen die het weten aan het woord komen."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "close",
     "model": {
      "id": "perf.rhythm.leadstart.close",
      "after": 1
     },
     "title": "Hardop afsluiten",
     "teach": [
      "Sluit af door de acties hardop te herhalen: wie, wat, wanneer. “Sem helpt Noor om kwart over zeven. Ans belt om half acht over het staal.”\n\n“We kijken ernaar” is geen actie. Vraag dan: “Wie kijkt, en wanneer horen we het?”",
      "Kom er de volgende ochtend op terug. Is iets niet gedaan, vraag dan kort wat in de weg zat en wanneer het wel kan. Komt iemand vaker zijn afspraak niet na, dan bespreekt zijn teamleider dat apart met hem, niet in de kring. Was de afspraak met jou, zie dan de les Als een afspraak niet is nagekomen van de module Gesprekken over prestaties."
     ],
     "why": [
      "Wat iedereen net heeft gehoord, hoeft later niemand uit zijn geheugen te halen. Een verkeerde naam wordt meteen verbeterd.",
      "Iemand in de kring de les lezen, leert de anderen vooral om niets meer op zich te nemen."
     ],
     "simpler": [
      "Denk aan de ober die je bestelling even herhaalt. Klopt er iets niet, dan zeg je het nu, en niet pas als het verkeerde bord voor je staat.",
      "Denk aan een huisgenoot die het vuilnis vergat. Je vraagt even wanneer het wel lukt. Het grote gesprek over taken in huis voer je later met z’n tweeën."
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Bij een netbeheerder leid je voor het eerst de start van een monteursploeg. Om 7:00 staan er zes van de zeven.\n\nJij: “Goedemorgen, zeven uur, we beginnen met veiligheid. Iets gevaarlijk of bijna misgegaan?”\n\nStilte. Je telt tot vijf. “Farid, hoe was de werkplek gisteren aan de Molenweg?” Farid: “Het hek stond open.”\n\nDaarna begint Wim over de nieuwe kabellier en houdt niet op. Jij: “Goed punt, Wim. Kunnen jij en Priya hierna even naar de lier kijken? Wie heeft vandaag hulp nodig?”\n\nAan het eind: “Priya en Wim kijken om kwart over zeven naar de lier. Farid meldt het open hek om acht uur bij de werkvoorbereider.”"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort op de vloer: “Goed punt. Blijven jullie twee hierna even staan?”",
   "recall": [
    {
     "q": "Gisteren wachtte je tien minuten op laatkomers. Nu is het zeven uur en Kevin, die de storingscijfers bijhoudt, is er niet. Wat doe je?",
     "options": [
      "Beginnen, en na de start even de cijfers bij Kevin ophalen",
      "Wachten op Kevin, want zonder zijn cijfers mist er iets",
      "Beginnen, en hem bij binnenkomst vragen waar hij bleef",
      "Beginnen, en het stuk over gisteren vandaag maar overslaan"
     ],
     "answer": "Beginnen, en na de start even de cijfers bij Kevin ophalen",
     "why": "Op tijd beginnen leert de groep dat de tijd telt. Alleen zijn cijfers komen later. Hem in de kring aanspreken haalt de aandacht van het werk, en de acties van gisteren kun je gewoon bespreken."
    },
    {
     "q": "In de dagstart die je leidt vraag je: “Wie heeft er vandaag hulp nodig?” Het blijft stil, ook na vijf tellen. Wat zeg je?",
     "options": [
      "“Kom op, er is vast wel iets waar je hulp bij kunt gebruiken?”",
      "“Oké, niemand dus. Dan gaan we snel door naar het volgende punt.”",
      "“Mila, waarom is jouw rapport van gisteren nu eigenlijk nog niet af?”",
      "“Mila, jij start de nieuwe kalibratie. Wat heb je daarvoor nodig?”"
     ],
     "answer": "“Mila, jij start de nieuwe kalibratie. Wat heb je daarvoor nodig?”",
     "why": "Op je naam met een kleine vraag geef je meestal antwoord, en anderen volgen. Na de aansporing volgt zwijgen of gemopper. Snel doorgaan leert dat zwijgen genoeg is. De vraag naar het rapport zet Mila klem, en de rest houdt zich stil."
    },
    {
     "q": "Je leidt de dagstart, het korte ochtendoverleg bij het bord. Rob praat al drie minuten over een klep die af en toe druppelt. De anderen kijken weg. Hij haalt adem. Wat zeg je?",
     "options": [
      "“Rob, dit duurt te lang. Aan het bord houden we het voortaan bij twee zinnen.”",
      "“Interessant. Vertel eens, sinds wanneer druppelt die klep nu?”",
      "“Goed dat je het noemt. Ik bel zelf de leverancier, dan is het geregeld.”",
      "“Goed dat je het noemt. Kunnen jij en Isa daar na afloop naar kijken?”"
     ],
     "answer": "“Goed dat je het noemt. Kunnen jij en Isa daar na afloop naar kijken?”",
     "why": "Rob voelt zich gehoord en weet wanneer het verdergaat. Na het verwijt zegt hij de volgende keer niets meer. Doorvragen verlengt het verhaal. Bel je zelf, dan is het probleem niet meer van het team en wacht Rob op jou."
    },
    {
     "q": "Bij een klant leid je als adviseur de dagstart van een montageploeg. Monteur Bert zegt: “Vroeger deden we dit niet, en toen ging het ook.” Wat zeg je?",
     "options": [
      "“Je ploegleider wil dit zo, Bert, dus ik reken op je.”",
      "“Klopt, het ging ook. Wat moet hier langs, zodat jij er iets aan hebt?”",
      "“Ik doe dit ook maar omdat het in mijn opdracht staat. We houden het wel kort.”",
      "“Bij andere klanten ging er daarna minder mis. Ik kan je dat straks laten zien.”"
     ],
     "answer": "“Klopt, het ging ook. Wat moet hier langs, zodat jij er iets aan hebt?”",
     "why": "Bert krijgt gelijk waar hij gelijk heeft en een vraag terug; grote kans dat hij iets noemt. Na een beroep op de ploegleider doet hij mokkend mee. Zeggen dat het alleen je opdracht is, geeft hem gelijk. Met verhalen van elders begin je een discussie voor de hele groep."
    },
    {
     "kind": "match",
     "q": "Koppel elke zin aan het eind van een dagstart aan wat er nog ontbreekt.",
     "pairs": [
      [
       "“Jeroen kijkt even naar de pomp.”",
       "Wanneer het klaar is"
      ],
      [
       "“Voor tien uur belt er iemand de klant.”",
       "Wie het doet"
      ],
      [
       "“Nadia regelt dat voor elf uur.”",
       "Wat er precies gebeurt"
      ],
      [
       "“Tom bestelt voor twaalf uur de pakkingen.”",
       "Niets, dit is compleet"
      ]
     ],
     "why": "Een actie heeft een naam, een duidelijke klus en een moment. Ontbreekt er één, vraag er dan meteen naar."
    }
   ],
   "practice": [
    {
     "kind": "all",
     "q": "Welke openingszinnen werken bij een dagstart? Kies alle juiste antwoorden.",
     "options": [
      "“Zullen we misschien maar eens beginnen, of wachten we nog even?”",
      "“Goedemorgen, kwart over zes. Eerst veiligheid: is er iets gevaarlijk?”",
      "“Sorry dat ik ophoud, heel kort dan: is er nog iets met de veiligheid?”",
      "“Goedemorgen, we starten. Veiligheid eerst: wie heeft er iets gezien?”",
      "“Morgen allemaal. Hoe was het weekend, nog iets leuks gedaan?”"
     ],
     "answers": [
      "“Goedemorgen, kwart over zes. Eerst veiligheid: is er iets gevaarlijk?”",
      "“Goedemorgen, we starten. Veiligheid eerst: wie heeft er iets gezien?”"
     ],
     "why": "Een goede opening zegt dat je begint en stelt de eerste vraag. Twijfelen, je verontschuldigen of over het weekend beginnen laat de groep wachten."
    },
    {
     "q": "In de dagstart, het korte ochtendoverleg bij het bord, vroeg je Rob en Isa om na afloop naar een druppelende klep te kijken. Rob zegt: “Nee, hij spuit nu. Straks staat alles stil.” Wat antwoord je?",
     "options": [
      "“Dan bespreken we het nu met z’n allen, tot we weten wat het is.”",
      "“Snap ik, maar de regel is de regel: aan het bord lossen we niets op.”",
      "“Dan gaan jij en Isa er nu heen. Wij gaan zonder jullie verder.”",
      "“Laat die klep maar aan mij, ik zorg dat er vandaag iemand komt.”"
     ],
     "answer": "“Dan gaan jij en Isa er nu heen. Wij gaan zonder jullie verder.”",
     "why": "Dringend wacht niet, maar heeft geen acht mensen nodig. Met z’n allen praten houdt Rob juist aan het bord. Op de regel staan maakt hem boos. Neem je het over, dan gaat er nu niemand kijken."
    },
    {
     "kind": "order",
     "q": "Je leidt de dagstart, het korte ochtendoverleg van je team. Een collega praat veel te lang over iets wat wel belangrijk is. Zet wat je doet in de juiste volgorde.",
     "items": [
      "Wacht tot hij ademhaalt",
      "Zeg dat wat hij noemt ertoe doet",
      "Geef het dan een plek: noem wie er na afloop met hem verder praat",
      "Stel de volgende vraag aan de groep",
      "Kijk na afloop of dat gesprek er echt komt"
     ],
     "why": "Eerst het moment, dan erkennen, dan het onderwerp een plek geven en doorgaan. De belofte los je erna in."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een onderdelenfabriek leid jij de eerste keren de dagstart, tot teamleider Sara, die erbij staat, het overneemt. Halverwege begint Henk, al twintig jaar operator, uitgebreid over de planning die “nooit deugt”. Anderen knikken mee.",
    "ask": "Wat zeg je?",
    "model": "Henk, ik hoor dat de planning jullie dwarszit, en dat wil ik niet wegwuiven. Wat gaat daardoor vandaag mis? … Oké. De rest is groter dan deze tien minuten. Kunnen jij, Sara en de planner daar om tien uur voor gaan zitten? Dan nu: wie heeft er vandaag hulp nodig?",
    "rubric": [
     "Erkent het probleem en haalt eruit wat vandaag raakt",
     "Geeft de rest een eigen moment met namen",
     "Gaat daarna zelf door met de volgende vraag"
    ],
    "pushback": {
     "lines": [
      "Dat parkeren ken ik. Daarna hoor je er nooit meer wat van.",
      "Jij bent hier over een paar weken weer weg. Wie zegt dat dat gesprek er komt?"
     ],
     "model": "Ik snap dat je dat denkt. Daarom zet ik het nu op het bord: planning, jij, Sara en de planner, tien uur. Sara hoort dit en zij blijft, dus het hangt niet aan mij. En morgen hoor je hier wat eruit kwam, ook als het antwoord nee is.",
     "rubric": [
      "Neemt zijn twijfel serieus zonder in discussie te gaan",
      "Maakt de afspraak zichtbaar en legt hem bij iemand die blijft",
      "Belooft een antwoord op een vast moment"
     ]
    }
   },
   "sayIt": "Zeg hardop je openingszin, en daarna de zin waarmee je iemand onderbreekt die te lang praat.",
   "terms": [
    {
     "term": "Parkeren",
     "def": "Een onderwerp uit het overleg halen en het een eigen moment geven met de mensen die het aangaat."
    },
    {
     "term": "De lijn",
     "def": "De leidinggevenden en mensen die het werk elke dag zelf doen en aansturen, niet de adviseur."
    }
   ]
  },
  {
   "id": "perf.rhythm.triage",
   "gist": "Kies per probleem snel: nu fixen, erna met twee, een laag hoger of laten; en lees over weken wat het patroon zegt.",
   "title": "Nu oplossen, later of omhoog?",
   "pre": [
    {
     "q": "Een team bespreekt elke ochtend de problemen van die dag. Al vier weken is er geen enkel probleem doorgegeven aan de afdelingsleider. Wat weet je dan?",
     "options": [
      "Dat het team de problemen zelf oplost en dus goed draait",
      "Dat de teamleider de problemen voor zijn baas achterhoudt",
      "Dat de afgesproken drempel om iets te melden te hoog ligt",
      "Nog weinig: het kan rust zijn, of mensen melden niet meer"
     ],
     "answer": "Nog weinig: het kan rust zijn, of mensen melden niet meer",
     "why": "Een leeg bord heeft meer dan één mogelijke oorzaak. Je moet op de vloer gaan kijken voor je weet welke."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Vier wegen",
     "teach": [
      "Kies snel een van vier wegen:\n• Nu fixen: klein, bekend en veilig te doen. Eén persoon regelt het meteen, de start gaat gewoon door.\n• Erna, met twee: uitzoeken of meer werk, en dat kan het team zelf.\n• Een laag hoger: een andere afdeling is nodig, of iemand hoger beslist.\n• Laten: niet de moeite waard; zeg waarom.\n\nIets een laag hoger brengen heet escaleren. De regel daarvoor staat in Landen (Getrapt overleg en escaleren).\n\nDeze vier wegen komen uit de praktijk; onderzoek heeft ze niet getest.",
      "Stel de vragen in een vaste volgorde.\n• Kan iemand gewond raken? Ja: eerst veilig maken, dan verder. Nee: volgende vraag.\n• Iemand van buiten nodig? Ja: een laag hoger. Nee: volgende vraag.\n• Klein en bekend? Ja: nu fixen. Nee: volgende vraag.\n• Wel de moeite waard? Ja: erna, met twee. Nee: laten.\n\nJe hebt ook iemand van buiten nodig als het team er niet over mag beslissen. Een veiligheidsmelding laat je nooit liggen."
     ],
     "why": [
      "Zonder keuze blijft een probleem in de kring hangen: iedereen praat erover en niemand pakt het. Een weg kiezen is nog niet oplossen.",
      "De volgorde voorkomt twee fouten: iets gevaarlijks uitstellen, en weken zelf proberen wat het team niet kan beslissen."
     ],
     "simpler": [
      "Denk aan de post thuis. Een folder gooi je weg, een rekening betaal je meteen, een vraag over de vakantie bespreek je vanavond samen, en een lek dak meld je bij de verhuurder.",
      "Denk aan iets wat in de keuken misgaat. Eerst kijk je of iemand zich kan branden. Pas dan of je het zelf kunt maken of dat er een monteur moet komen."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.triage.ways",
       "alt": "Stroomschema met vragen onder elkaar: bij ja staat de weg in het vak, bij nee ga je omlaag. Van veiligheid tot laten."
      }
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "eight",
     "title": "Acht problemen op een ochtend",
     "teach": [
      "In het echt komen problemen door elkaar. Kies per stuk, hardop, en ga door. Zet bij “erna” en “hoger” meteen een naam en een moment. Raakt iets vandaag een klant of iemands veiligheid, dan wacht het niet tot na de start.\n\nEen gemist uur of dag? Schrijf de reden erbij. Eén misser start geen zoektocht. Komt een reden steeds terug, dan wordt het een actie met een eigenaar."
     ],
     "why": [
      "Zolang mensen de reden nog weten, kost opschrijven niets. Pas als iets terugkomt, is zoeken naar een vaste oorzaak de moeite waard."
     ],
     "simpler": [
      "Denk aan te laat komen op school. Eén keer door een lekke band schrijf je op en klaar. Staat er elke maandag dat de bus te laat was, dan ga je er iets aan doen."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Dagstart van een onderhoudsploeg in een groot kantoor. Dit komt langs:\nA. Een trapleuning zit los.\nB. De lamp boven de balie knippert.\nC. De liftfirma reageert al een week niet.\nD. De klacht over tocht is er voor de derde keer en niemand weet waardoor.\nE. Gisteren bleef één klus liggen door een wolkbreuk.\nF. Een huurder wil dat de ploeg ook dozen gaat verhuizen.\nG. De zekeringen zijn op.\nH. Iemand vindt de nieuwe koffie niet lekker.",
      "ask": "Welke weg krijgt elk probleem?",
      "reveal": "• A: eerst veilig maken: afzetten, en dan meteen repareren.\n• B en G: nu fixen, met een naam en een tijd.\n• C en F: een laag hoger, want over het contract en de taken van de ploeg beslist het team niet.\n• D: erna, met twee.\n• E: nu fixen: de klus opnieuw inplannen en de reden noteren.\n• H: laten, en zeggen dat het hier niet thuishoort."
     },
     "ask": [
      "r2",
      "c0",
      "c1"
     ]
    },
    {
     "id": "nothing",
     "title": "Als er niets omhooggaat",
     "teach": [
      "Kijk na een paar weken terug. Gaat er nooit iets omhoog, dan is dat op zichzelf geen goed nieuws. Misschien is er echt weinig. Het kan ook dat mensen het hebben opgegeven, of het stilletjes zelf oplossen.\n\nKijk rond en vraag: “Waar moet je omheen werken?”",
      "Zo’n noodoplossing heet een workaround: een emmer onder een lek, een eigen lijstje naast het systeem. Vraag waarom niemand het meldt. Durven mensen niet, dan is dat een onderwerp op zich."
     ],
     "why": [
      "Een leeg bord ziet er net zo uit als een team zonder problemen. Alleen op de werkvloer zie je het verschil.",
      "Een workaround verbergt een probleem dat nog niet is opgelost, en de volgende ploeg weet er vaak niets van."
     ],
     "simpler": [
      "Denk aan een klas waar nooit iemand een vraag stelt. Misschien is alles duidelijk, misschien durft niemand meer. Je merkt het pas als je in de schriften kijkt.",
      "Denk aan een deur thuis die klemt. Iedereen heeft geleerd er met de schouder tegen te duwen, dus niemand zegt nog iets. Een logé staat wel voor een dichte deur."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "all",
     "model": {
      "id": "perf.rhythm.triage.all",
      "after": 0
     },
     "title": "Als alles omhooggaat",
     "teach": [
      "Gaat bijna alles omhoog, dan mag het team waarschijnlijk te weinig zelf beslissen, of weet het niet wat mag.\n\nSpreek dat af met de leidinggevende: wat beslist het team zelf, tot welk bedrag of hoeveel tijd? Schrijf het op het bord.",
      "Beide patronen zijn vuistregels uit de praktijk, niet door onderzoek bewezen. Zie ze als reden om te gaan kijken, niet als oordeel over het team of de leider."
     ],
     "why": [
      "Als elk klein ding naar boven gaat, wacht het werk op antwoorden en krijgt de leidinggevende te veel op zijn bureau.",
      "Een vol of leeg bord kan ook een gewone oorzaak hebben, zoals een rustige periode of één kapotte machine."
     ],
     "simpler": [
      "Denk aan een kind dat bij elke boterham vraagt of het mag. Spreek je af wat het zelf mag pakken, dan komen alleen de echte vragen nog bij jou.",
      "Denk aan koorts. De thermometer zegt dat je verder moet kijken, niet wat je hebt. Zo is een vol of leeg bord een reden om te gaan vragen."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "back",
     "title": "Het antwoord komt terug",
     "teach": [
      "Alles wat omhooggaat, krijgt antwoord op het teambord: wat er besloten is, of wie ermee bezig is en wanneer je meer hoort. Ook een nee is een antwoord, als de reden erbij staat. Waarom dat zo belangrijk is, staat ook in Landen (Getrapt overleg en escaleren).",
      "Is er op het afgesproken moment niets, zeg dat dan in de dagstart en noem een nieuw moment. “Nog niet” is beter dan niets."
     ],
     "why": [
      "Wie meldt en niets terughoort, meldt de volgende keer niet. Zo ontstaat een leeg bord terwijl de problemen er nog zijn.",
      "Het team ziet dan dat het niet vergeten is, en weet waar het op kan rekenen."
     ],
     "simpler": [
      "Denk aan een klacht bij een winkel. Ook als het antwoord nee is, ben je minder boos met een uitleg dan als je nooit meer iets hoort.",
      "Denk aan een pakketje dat te laat is. Een bericht met een nieuwe dag stelt gerust. Hoor je niets, dan ga je zelf bellen of geef je het op."
     ],
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je hoort op de vloer: “Dat lossen we niet hier op. Wie gaat ermee naar boven, en wanneer horen we iets?”",
   "recall": [
    {
     "q": "In de dagstart, het ochtendoverleg bij het bord, zegt een lasser: “Logistiek wisselt de gasflessen weer te laat, voor de derde keer deze week.” Wat doe je met dit probleem?",
     "options": [
      "Meteen zelf: de lasser haalt een volle fles uit het magazijn",
      "Na afloop: twee lassers zoeken uit hoe ze zuiniger lassen",
      "Naar de leiding: een andere afdeling moet hier iets veranderen",
      "Laten: een fles wisselen hoort bij het werk en kost weinig"
     ],
     "answer": "Naar de leiding: een andere afdeling moet hier iets veranderen",
     "why": "Zelf een fles halen helpt vandaag, maar het komt terug. Het team beslist niet hoe logistiek werkt, dus dit moet naar de leiding."
    },
    {
     "kind": "all",
     "q": "Welke punten kan het team zelf oppakken, zonder iemand van buiten? Kies alle juiste antwoorden.",
     "options": [
      "Een extra medewerker erbij voor het team",
      "Versleten vloertape bij de looproute van het team",
      "Uitzoeken waarom een mal soms klemt",
      "De lege handschoenenbak van het team bijvullen",
      "Overstappen op een andere leverancier"
     ],
     "answers": [
      "Versleten vloertape bij de looproute van het team",
      "Uitzoeken waarom een mal soms klemt",
      "De lege handschoenenbak van het team bijvullen"
     ],
     "why": "Tape, handschoenen en een klemmende mal kan het team zelf aan. Over mensen en leveranciers beslist iemand anders."
    },
    {
     "q": "Je leidt de dagstart, het ochtendoverleg bij het bord. De inpaklijn haalde gisteren 380 van de 400 dozen, de eerste misser in weken. Wat doe je in dat overleg?",
     "options": [
      "Een oorzakenonderzoek starten, want een misser telt",
      "De reden bij die dag op het bord schrijven en verdergaan",
      "Niets opschrijven, want één dag zegt niets over de lijn",
      "De afdelingsleider om extra mensen voor vandaag vragen"
     ],
     "answer": "De reden bij die dag op het bord schrijven en verdergaan",
     "why": "Noteer de reden nu mensen haar nog weten. Een onderzoek na één dag is te veel, en niets noteren maakt herhaling onzichtbaar."
    },
    {
     "q": "Een team gaf zes weken lang geen enkel probleem door aan de leiding. Op de werkvloer zie je tape om een slang en een eigen Excel-bestand naast het voorraadsysteem. Wat doe je eerst?",
     "options": [
      "Vragen waar ze omheen werken en wat het melden tegenhoudt",
      "De teamleider vragen wekelijks minstens één probleem te melden",
      "De teamleider prijzen omdat zijn mensen dingen zelf oplossen",
      "De tape en het Excel-bestand door de chef laten weghalen"
     ],
     "answer": "Vragen waar ze omheen werken en wat het melden tegenhoudt",
     "why": "Tape en een eigen bestand zijn omwegen: mensen redden zich zelf en melden niets. Een verplicht punt levert verzinsels op, een compliment bevestigt het zwijgen, en weghalen laat het probleem staan."
    },
    {
     "q": "Teams zetten op een bord de problemen voor hun leidinggevende. Bij één team gaat nu bijna alles naar boven, tot een kapotte stoel aan toe. Wat stel je voor?",
     "options": [
      "Geen grens meer stellen, zodat de leidinggevende meer hoort",
      "Op het bord zetten wat het team zelf mag beslissen",
      "Het team verbieden nog kleine dingen te melden",
      "Een tweede overleg per dag voor de open punten"
     ],
     "answer": "Op het bord zetten wat het team zelf mag beslissen",
     "why": "Het team heeft ruimte nodig die het kent. Een verbod maakt het stil, en meer overleg of alles melden houdt de beslissing boven."
    },
    {
     "q": "Maandag bracht je team een probleem naar de leiding, met antwoord beloofd voor woensdag. Het is woensdag en er is niets. Wat zeg je in de dagstart, het ochtendoverleg?",
     "options": [
      "“Niets gehoord. Ik haal het van het bord tot er nieuws is.”",
      "“Ze zijn er boven mee bezig, dat komt deze week vast goed.”",
      "“Nog geen antwoord. Ik vraag het na en meld het morgen.”",
      "“Als het zo lang duurt, los het dan zelf maar even op.”"
     ],
     "answer": "“Nog geen antwoord. Ik vraag het na en meld het morgen.”",
     "why": "Het team hoort eerlijk hoe het staat en wanneer het meer weet. Van het bord halen of sussen leert dat melden verdwijnt, en teruggeven kan niet als het team er niet over beslist."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "In de dagstart, het korte ochtendoverleg, komen vier problemen op tafel. Koppel elk aan wat het team ermee doet.",
     "pairs": [
      [
       "Er hangt een kastdeurtje aan één schroef",
       "Meteen zelf oplossen"
      ],
      [
       "Een printer geeft soms een vage storing",
       "Na afloop met twee mensen uitzoeken"
      ],
      [
       "Het contract dekt deze pomp niet",
       "Naar de leiding brengen"
      ],
      [
       "Iemand wil liever een blauwe bordstift",
       "Laten liggen"
      ]
     ],
     "why": "Klein en bekend doe je meteen, uitzoeken doe je erna, een contract beslist iemand hoger, en de stift is de moeite niet."
    },
    {
     "kind": "best",
     "q": "Aan het bord blijkt dat een klant vandaag mogelijk verkeerde onderdelen krijgt. Wat is de beste stap?",
     "options": [
      "Het met de hele ploeg uitzoeken voor de start verdergaat",
      "Twee mensen nu laten kijken en zeggen wanneer ze melden",
      "Het op het bord zetten en er morgenochtend op terugkomen",
      "Het per mail aan de afdelingsleider melden en afwachten"
     ],
     "answer": "Twee mensen nu laten kijken en zeggen wanneer ze melden",
     "close": "Het met de hele ploeg uitzoeken voor de start verdergaat",
     "why": "Het raakt vandaag een klant, dus het wacht niet. De hele ploeg is ook op tijd, maar kost te veel mensen. Morgen is te laat, en een mail alleen regelt niets."
    },
    {
     "kind": "all",
     "q": "Wat kan erop wijzen dat problemen niet gemeld worden? Kies alle juiste antwoorden.",
     "options": [
      "Een eigen lijstje naast het systeem",
      "Een kapotte pomp met een bon in het systeem",
      "Een lijst met per actie een naam erbij",
      "Een stuk karton onder een wiebeltafel"
     ],
     "answers": [
      "Een eigen lijstje naast het systeem",
      "Een stuk karton onder een wiebeltafel"
     ],
     "why": "Een eigen lijstje en een stuk karton zijn omwegen: mensen redden zich zelf in plaats van te melden. Een pomp met een bon in het systeem is al gemeld, en namen bij acties zijn gewoon goed bijhouden."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een netbeheerder zegt de ploegleider na zes weken dagstart: “Mooi, bij ons gaat er nooit iets omhoog. Wij regelen het zelf.” In de loods zie je dat elke monteur een eigen voorraadje kabelklemmen in de bus heeft.",
    "ask": "Wat zeg je tegen hem?",
    "model": "Knap dat jullie zoveel zelf oplossen. Ik zie wel dat iedereen zijn eigen voorraad klemmen heeft. Weet je waarom? Als het magazijn te traag levert, kan de ploeg dat niet zelf veranderen. Zullen we het morgen aan het bord vragen?",
    "rubric": [
     "Waardeert wat het team zelf oplost",
     "Noemt de workaround als iets wat je zag, zonder verwijt",
     "Stelt voor het aan het team te vragen en wat omhoog moet te melden"
    ],
    "pushback": {
     "lines": [
      "Als ik dat omhoog breng, lijkt het of ik mijn ploeg niet in de hand heb.",
      "Ze hebben vroeger vaak genoeg gemeld. Er kwam nooit wat terug."
     ],
     "model": "Dat snap ik. Maar je brengt geen klacht: je brengt een feit en een vraag aan de afdelingsleider. Ik spreek eerst met hem af dat hij binnen twee dagen antwoordt, ook als het nee is. Dat antwoord zetten we op het bord.",
     "rubric": [
      "Neemt zijn zorg serieus",
      "Maakt het melden klein en feitelijk",
      "Regelt dat er een antwoord terugkomt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden de vier wegen uit aan een nieuwe teamleider, met één voorbeeld per weg.",
   "terms": [
    {
     "term": "Workaround",
     "def": "Een noodoplossing waarmee mensen om een probleem heen werken in plaats van het te melden."
    },
    {
     "term": "Eigenaar",
     "def": "De persoon die voor iets verantwoordelijk is; bij een actie zegt die ook wanneer die klaar is."
    }
   ]
  },
  {
   "id": "perf.rhythm.moreteams",
   "gist": "Voeg pas een team toe als de eerste dagstart echt iets doet en de manager er zelf komt; repareer anders eerst.",
   "title": "Een tweede team erbij",
   "pre": [
    {
     "q": "De dagstart bij één team loopt zes weken. De manager wil er nu overal een. Wat kijk je eerst na?",
     "options": [
      "Of de andere teamleiders al weten hoe je een dagstart leidt",
      "Of iemand dagelijks kan aftekenen dat de start is gehouden",
      "Of dit team er echt iets aan heeft en of hij er zelf bij komt",
      "Of de andere teams dezelfde cijfers als dit team kunnen bijhouden"
     ],
     "answer": "Of dit team er echt iets aan heeft en of hij er zelf bij komt",
     "why": "Kopieer je een start die niets doet, dan heb je straks meer lege overleggen. Borden, lijstjes en cijfers komen later."
    }
   ],
   "parts": [
    {
     "id": "condition",
     "title": "De voorwaarde vooraf",
     "teach": [
      "Eén dagstart loopt en de manager wil er meer. Spreek dan eerst een voorwaarde af: hij komt zelf een tijd bij deze start, bijvoorbeeld vier weken lang twee keer per week.\n\nHoe een leidinggevende zulke vaste bezoeken inplant, staat in Landen (Leiderstandaardwerk en de gembawalk).",
      "Spreek de voorwaarde af vóór je begint, in gewone woorden, met een datum om terug te kijken. Deze voorwaarde, de weken en de aantallen zijn een werkwijze uit de praktijk, geen uitkomst van onderzoek."
     ],
     "why": [
      "Het team ziet aan zijn komst of de start ertoe doet. En hij merkt zelf wat een start vraagt voor hij er meer bestelt.",
      "Achteraf klinkt een voorwaarde als tegenwerken. Vooraf is het een afspraak die jullie allebei kunnen controleren."
     ],
     "simpler": [
      "Denk aan een kind dat een tweede huisdier wil. Eerst zorgt het zelf een maand voor het eerste. Dan weet iedereen wat het kost en of het gemeend is.",
      "Denk aan een proefperiode. Je spreekt vooraf af wanneer je terugkijkt en waarop, zodat niemand later zegt dat de regels zijn veranderd."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "which",
     "title": "Welk team hierna?",
     "teach": [
      "Kies het tweede team samen met hem. Let op drie dingen:\n• De teamleider wil het zelf.\n• Het team heeft elke dag iets af te stemmen.\n• De manager kan er ook komen, dus niet precies tegelijk met de eerste.\n\nUitrollen in golven en met een voorbeeldlijn staat in Landen (Yokoten: uitrollen naar andere lijnen).",
      "Het team met de grootste problemen ligt voor de hand, maar is vaak niet de beste keuze. Daar is het al druk en gespannen. Mislukt de start daar, dan gelooft de rest er ook niet meer in."
     ],
     "why": [
      "Met een leider die niet wil, meet je vooral zijn weerstand, en leer je niet of de start bij een ander team werkt.",
      "Een geslaagde tweede start maakt de derde makkelijker. Een mislukte maakt elke volgende verdacht."
     ],
     "simpler": [
      "Denk aan een nieuw recept laten uitproberen. Je vraagt een vriend die graag kookt en tijd heeft, niet degene die al roept dat het niets wordt.",
      "Denk aan leren zwemmen. Je begint niet in een woeste zee, want na een slechte eerste keer wil niemand meer het water in."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "same",
     "model": {
      "id": "perf.rhythm.moreteams.same",
      "after": 0
     },
     "title": "Wat gelijk blijft",
     "teach": [
      "Gelijk voor alle teams:\n• voor elk team een vaste begintijd, en tien tot vijftien minuten;\n• dezelfde volgorde, met veiligheid eerst;\n• dezelfde manier om een probleem een laag hoger te brengen.\n\nHet team vult zelf in welke cijfers op het bord komen, wie leidt en waar het bord hangt. Cijfers kiezen staat in de les Kiezen en schrappen.",
      "In Nederland moet de ondernemingsraad soms instemmen als een werkgever een regeling voor werkoverleg invoert of verandert. Of een dagstart daaronder valt, is een vraag voor HR. Stel die vroeg. Dit is geen juridisch advies."
     ],
     "why": [
      "Wat gelijk is, maakt dat de manager bij elk bord de weg weet. Wat eigen is, maakt dat het team het als zijn eigen overleg ziet.",
      "Een overleg dat na de start moet worden teruggedraaid, kost meer vertrouwen dan even wachten op een antwoord."
     ],
     "simpler": [
      "Denk aan de elftallen van één voetbalclub. Ze spelen allemaal met dezelfde spelregels, maar elke trainer kiest wel zijn eigen opstelling en aanvoerder.",
      "Denk aan klussen in een huurhuis. Je vraagt eerst de verhuurder of het mag, want terugbouwen is veel meer werk dan even wachten."
     ],
     "ask": [
      "r2",
      "c1",
      "c0"
     ]
    },
    {
     "id": "ritual",
     "title": "Een dagstart voor de vorm",
     "teach": [
      "Een dagstart kan blijven bestaan zonder nog iets te doen. Zo’n dagstart voor de vorm herken je hieraan:\n• niemand vraagt om hulp;\n• iedereen zegt “geen bijzonderheden”;\n• na afloop verandert er niets: geen actie, geen ander plan.",
      "Eén rustige ochtend zegt niets. Kijk een paar weken mee en tel: hoe vaak vroeg iemand hulp, en wat gebeurde daarna?\n\nZeg tegen de manager wat je ziet, zonder iemand de schuld te geven. Kopieer je dit team, dan kopieer je ook de lege vorm."
     ],
     "why": [
      "Van buiten ziet het goed uit: iedereen staat er, op tijd en kort. Alleen wat er daarna gebeurt, laat zien of het iets doet.",
      "Een oordeel na één dag kan toeval zijn. Een telling kan de manager zelf nakijken."
     ],
     "simpler": [
      "Denk aan een sportschoolpas die je elke week laat scannen zonder te trainen. Op de teller ziet het er goed uit, maar je wordt niet sterker.",
      "Denk aan het weer. Eén zonnige dag maakt nog geen zomer. Pas na een paar weken kun je zeggen wat voor seizoen het is."
     ],
     "ask": [
      "r3",
      "c3"
     ]
    },
    {
     "id": "repair",
     "title": "Eerst repareren",
     "teach": [
      "Repareer voor je uitbreidt. Vraag het team wat de start oplevert en wat niet. Kies dan één ding, bijvoorbeeld: elke vraag om hulp krijgt binnen twee dagen antwoord.\n\nSpreek een datum af waarop jullie opnieuw kijken of een tweede team kan."
     ],
     "why": [
      "Mensen melden pas weer iets als ze zien dat melden wat oplevert. Een poster met regels verandert dat niet."
     ],
     "simpler": [
      "Denk aan een lekkende emmer. Je koopt er geen tweede van hetzelfde soort bij. Eerst maak je het gat dicht, dan kijk je of je meer emmers nodig hebt."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Op een kantoor voor werkvoorbereiding loopt acht weken een dagstart in team Tekeningen. De manager kwam de eerste week en daarna niet meer. Het duurt zes minuten, niemand vraagt hulp en de actielijst is al drie weken leeg. Nu vraagt hij: “Zet er maandag ook een op bij Inkoop.”",
      "ask": "Wat zie je, en wat stel je voor?",
      "reveal": "Dit is een start voor de vorm: geen vragen, geen acties, en de manager komt niet. Stel voor eerst te repareren. Vraag team Tekeningen wat hen zou helpen. Spreek met de manager af dat hij vier weken lang twee keer per week komt en binnen twee dagen antwoordt. Prik nu al de datum waarop jullie over Inkoop beslissen, en vraag de teamleider daar of hij wil."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in een project: “Eerst zorgen dat deze start iets doet, dan praten we over het volgende team.”",
   "recall": [
    {
     "q": "Bij één team loopt sinds kort een dagstart, een kort overleg elke ochtend. De manager zegt: “Ik heb het druk, de teams redden het wel. Voer het gewoon overal in.” Wat stel je voor?",
     "options": [
      "Meteen invoeren en hem maandelijks over de teams mailen",
      "Dat hij eerst vier weken geregeld zelf bij deze dagstart komt",
      "De teamleiders wekelijks laten aftekenen dat het is gedaan",
      "Wachten tot de teams erom vragen en tot dan niets afspreken"
     ],
     "answer": "Dat hij eerst vier weken geregeld zelf bij deze dagstart komt",
     "why": "Zijn aanwezigheid is de voorwaarde. Een mail of handtekening laat zien dat er iets gebeurt, niet of het helpt, en wachten zonder afspraak laat het liggen."
    },
    {
     "kind": "best",
     "q": "Bij één team werkt de dagstart, een kort ochtendoverleg, goed. De manager wil er een tweede team mee laten beginnen en kan uit vier teams kiezen. Welk is het beste tweede team?",
     "options": [
      "Het team met de meeste storingen, want daar is veel te winnen",
      "Het team dat op exact dezelfde minuut begint als het eerste",
      "Het team op een andere locatie dat weinig hoeft af te stemmen",
      "Het team waarvan de leider wil en dat elke dag werk verdeelt"
     ],
     "answer": "Het team waarvan de leider wil en dat elke dag werk verdeelt",
     "close": "Het team met de meeste storingen, want daar is veel te winnen",
     "why": "Een leider die wil en werk om af te stemmen geven de meeste kans. Een mislukking bij het drukste team raakt alle volgende. Op dezelfde minuut kan de manager niet bij beide zijn, en zonder afstemming heeft overleg weinig zin."
    },
    {
     "kind": "all",
     "q": "Een team houdt elke ochtend een kort overleg bij een bord, de dagstart. Nu begint een tweede team ermee. Wat houd je bij beide teams gelijk? Kies alle juiste antwoorden.",
     "options": [
      "De volgorde van de onderwerpen",
      "De cijfers die op het bord staan",
      "De persoon die het overleg leidt",
      "Hoe een probleem bij de leiding terechtkomt",
      "De tijdsduur en een vaste begintijd"
     ],
     "answers": [
      "De volgorde van de onderwerpen",
      "Hoe een probleem bij de leiding terechtkomt",
      "De tijdsduur en een vaste begintijd"
     ],
     "why": "De onderwerpen, de duur en de weg naar de leiding zijn gelijk. Cijfers en voorzitter kiest het team zelf."
    },
    {
     "q": "Je kijkt mee bij de dagstart, het korte ochtendoverleg van een team. Het duurt keurig acht minuten, iedereen is op tijd en al twee weken zegt elk “geen bijzonderheden”. Daarna werkt iedereen verder zoals altijd. Wat zeg je tegen de manager?",
     "options": [
      "“Deze dagstart loopt strak, die kunnen we zo naar andere teams kopiëren.”",
      "“Het team is niet gemotiveerd. Kun jij ze er eens op aanspreken?”",
      "“Twee rustige weken is heel normaal. Laten we het tweede team starten.”",
      "“Ik zie na afloop weinig gebeuren. Zullen we dat eerst uitzoeken?”"
     ],
     "answer": "“Ik zie na afloop weinig gebeuren. Zullen we dat eerst uitzoeken?”",
     "why": "Strak is niet hetzelfde als nuttig. Kopiëren verspreidt een overleg dat niets doet, het team de schuld geven maakt het stiller, en twee lege weken normaal noemen slaat het uitzoeken over."
    },
    {
     "q": "Een team zegt: “Wat we melden, daar horen we niets van.” Wat is je eerste stap?",
     "options": [
      "Afspreken dat elke melding binnen twee dagen antwoord krijgt",
      "Een poster ophangen met de afgesproken regels voor de dagstart",
      "Verplichten dat iedereen elke ochtend een punt inbrengt",
      "De dagstart van vijftien naar twintig minuten verlengen"
     ],
     "answer": "Afspreken dat elke melding binnen twee dagen antwoord krijgt",
     "why": "Het team mist een antwoord, dus dat herstel je. Regels, plicht en extra tijd veranderen daar niets aan."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Eén team begint met een dagstart, een kort overleg elke ochtend. De manager wil later ook een tweede team. Zet de stappen daarheen in een logische volgorde.",
     "items": [
      "Spreek af onder welke voorwaarde een tweede team mag, en op welke datum je kijkt",
      "Kijk tot die datum of de eerste dagstart iets doet",
      "Doet die iets, kies dan samen een team waarvan de leider wil",
      "Spreek met dat team af wat gelijk is en wat het zelf invult",
      "Laat het tweede team beginnen"
     ],
     "why": "Eerst de afspraak, dan kijken of de eerste het waard is, dan pas kiezen, inrichten en beginnen."
    },
    {
     "kind": "match",
     "q": "Eén team houdt al een dagstart, een kort overleg elke ochtend. Een tweede team wil het ook en stelt iets voor. Koppel elk voorstel aan je oordeel.",
     "pairs": [
      [
       "“Wij beginnen om half acht, niet om zeven uur.”",
       "Prima, de manager kan bij beide"
      ],
      [
       "“Wij zetten andere cijfers op ons bord.”",
       "Prima, dat kiest het team zelf"
      ],
      [
       "“Veiligheid slaan wij over, wij zitten op kantoor.”",
       "Niet doen, de onderwerpen en hun volgorde blijven"
      ],
      [
       "“Problemen mailen wij vrijdag aan de chef.”",
       "Niet doen, de weg naar de leiding blijft gelijk"
      ]
     ],
     "why": "Tijdstip en cijfers mogen verschillen. De volgorde van de onderwerpen en de weg naar de leiding zijn voor alle teams gelijk."
    },
    {
     "q": "Bij een klant begeleid je de dagstart van team Montage. Daar komt niets meer uit: niemand vraagt hulp en er verandert niets. De teamleider van team Inpak vraagt je ook bij hem een dagstart te beginnen. Wat zeg je?",
     "options": [
      "“Graag. Kom maandag kijken en neem het bord en de agenda van Montage maar over.”",
      "“Liever niet. Ik denk dat een dagstart niet past bij hoe jullie hier werken.”",
      "“Graag, maar eerst help ik Montage weer op gang. Zullen we over een maand kijken?”",
      "“Prima, als jij dan de dagstart van Montage overneemt, want voor twee heb ik geen tijd.”"
     ],
     "answer": "“Graag, maar eerst help ik Montage weer op gang. Zullen we over een maand kijken?”",
     "why": "Je houdt het aanbod open met een moment. Overnemen kopieert een overleg dat niets doet, afwijzen oordeelt te snel en ruilen lost niets op."
    },
    {
     "kind": "all",
     "q": "Waaraan zie je dat een dagstart alleen nog voor de vorm is? Kies alle juiste antwoorden.",
     "options": [
      "Het overleg is na tien minuten klaar",
      "Er komt al weken geen vraag om hulp",
      "Niemand werkt anders na wat er is gezegd",
      "De agenda is al weken dezelfde"
     ],
     "answers": [
      "Er komt al weken geen vraag om hulp",
      "Niemand werkt anders na wat er is gezegd"
     ],
     "why": "Geen vragen en geen gevolg wijzen op een overleg dat niets meer doet. Kort is juist goed, en een vaste agenda hoort erbij."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een onderdelenfabriek loopt de dagstart van de montage goed. De operationeel manager zegt: “Vanaf maandag op alle zes afdelingen.” Zelf is hij in zes weken twee keer komen kijken.",
    "ask": "Wat zeg je tegen hem?",
    "model": "Mooi dat je ermee verder wilt. Met zes tegelijk ben ik bang dat we vooral lege borden krijgen. Zullen we afspreken dat jij vier weken lang twee keer per week bij de montage staat? Daarna kiezen we samen één afdeling waarvan de leider het wil. Vrijdag over vier weken kijken we.",
    "rubric": [
     "Steunt de wens en zegt eerlijk wat het risico van zes tegelijk is",
     "Stelt de eigen aanwezigheid als voorwaarde, concreet",
     "Stelt één volgend team voor met een datum om te besluiten"
    ],
    "pushback": {
     "lines": [
      "Ik heb de directie al zes afdelingen beloofd.",
      "Als ik er twee keer per week heen moet, kom ik aan mijn eigen werk niet toe."
     ],
     "model": "Dan laten we de directie zien hoe we er komen: nu montage en een tweede, de rest als die twee goed lopen. En die twee keer zijn elk een kwartier. Lukt zelfs dat niet, dan zou ik nu nog niet met zes beginnen: de teams zien aan jou of het ertoe doet.",
     "rubric": [
      "Neemt de belofte en de drukte serieus",
      "Laat een weg zien die de directie kan volgen",
      "Houdt vast aan de voorwaarde en legt uit waarom"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden aan een manager uit wat hij zelf moet doen voordat er een tweede dagstart komt.",
   "terms": [
    {
     "term": "Voorwaarde",
     "def": "Wat vooraf geregeld moet zijn voor je verdergaat, afgesproken met een datum om te controleren."
    },
    {
     "term": "Dagstart voor de vorm",
     "def": "Een dagstart die nog gehouden wordt, maar waar niemand iets vraagt en niets door verandert."
    },
    {
     "term": "Ondernemingsraad",
     "def": "De gekozen vertegenwoordiging van werknemers die bij sommige regelingen eerst moet instemmen."
    }
   ]
  },
  {
   "id": "perf.rhythm.decidemonth",
   "gist": "Een maandreview kijkt naar de trend over maanden en beslist over mensen en geld; lees altijd de maand en het jaar tot nu toe samen.",
   "title": "Wat een maandreview beslist",
   "pre": [
    {
     "q": "Een fabriek heeft al een dagstart en een weekoverleg. Waar is een maandoverleg dan nog voor nodig?",
     "options": [
      "Om over maanden te zien waar het heen gaat en mensen of geld te verschuiven",
      "Om de problemen van de dagen nog eens met de chefs na te lopen",
      "Om de teams te vertellen welke acties er volgende week moeten gebeuren",
      "Om de cijfers per maand netjes te bewaren in een rapport"
     ],
     "answer": "Om over maanden te zien waar het heen gaat en mensen of geld te verschuiven",
     "why": "Dagen en weken gaan over het werk van nu. Of iets over maanden de goede kant op gaat, en of daar mensen of geld bij moeten, zie je pas in een trager overleg."
    }
   ],
   "parts": [
    {
     "id": "speeds",
     "model": {
      "id": "perf.rhythm.decidemonth.speeds",
      "after": 0
     },
     "title": "Sneller en langzamer",
     "teach": [
      "Een dagstart en een weekoverleg zijn snel: ze gaan over wat vandaag of deze week moet gebeuren.\n\nSommige vragen kun je zo niet beantwoorden. Is de onderhoudsploeg al maanden te klein? Lopen de opleveringen langzaam terug? Dat zie je alleen aan de trend: de richting van een cijfer over meerdere maanden.",
      "Daarvoor is de maandreview: het maandelijkse overleg van de plantmanager met zijn afdelingshoofden. Daar kunnen ze mensen of geld verschuiven, bijvoorbeeld een monteur van de ene ploeg naar de andere, of geld van het ene potje naar het andere.\n\nHet blijft schuiven met de mensen en het budget van dit jaar. Een grote nieuwe keuze, zoals een tweede leverancier, hoort in het kwartaaloverleg (les “Welk overleg waarvoor?”).\n\nWat vandaag dringend is, wacht daar niet op."
     ],
     "why": [
      "Een ploeg aan het bord kan niet zelf een collega van een andere afdeling halen. Daar is iemand voor nodig die over beide gaat.",
      "Een besluit over mensen of geld draai je niet zomaar terug. Dan wil je meer zien dan één goede of slechte week."
     ],
     "simpler": [
      "Denk aan je eigen geld. In de winkel beslis je per dag wat je koopt. Of je huur te hoog is, zie je pas als je een paar maanden naast elkaar legt.",
      "Denk aan een sporter. Een slechte training is snel vergeten. Gaat het drie maanden achteruit, dan verandert de trainer het schema."
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "row",
     "title": "Eén rij lezen",
     "teach": [
      "Veel fabrieken zetten de maandcijfers op een bowlingkaart (bowling chart). Elk doel krijgt een rij, ook wel een regel genoemd. Voor elke maand staat er wat het plan was en wat het werkelijk werd. Haalt de maand het plan, dan is het vak groen, anders rood.\n\nOp je telefoon staat de rij hieronder gekanteld: de maanden staan onder elkaar. Het is gepland onderhoud: het plan is elke maand minstens 40 klussen klaar. Gedaan: januari 42, februari 41, maart 36, april 37."
     ],
     "why": [
      "Met plan naast werkelijk hoeft niemand te onthouden wat er was afgesproken. Het verschil staat er gewoon."
     ],
     "simpler": [
      "Denk aan een scoreformulier bij bowlen. Elke beurt krijgt een vakje, en aan het eind van de rij zie je hoe het tot nu toe ging."
     ],
     "pictures": [
      {
       "id": "perf.rhythm.decidemonth.row",
       "alt": "Tabel met gepland onderhoud van januari tot en met april: plan en werkelijk, met het woord groen of rood."
      }
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "ytd",
     "title": "Maand en jaar tot nu toe",
     "teach": [
      "Naast de maanden staat het jaar tot nu toe (year-to-date): wat er sinds januari in totaal gedaan is, tegenover wat er in totaal gepland was. Bij aantallen tel je gewoon op.\n\nIn de tabel: januari 42 van 40, februari 83 van 80, maart 119 van 120, april 156 van 160. De eerste twee zijn groen, de laatste twee rood.",
      "De maand en het jaar kunnen iets anders zeggen. Een groene maand kan in een rood jaar vallen, en andersom. Zeg daarom altijd allebei."
     ],
     "why": [
      "Een optelling vanaf januari laat zien hoeveel je nog in te halen hebt.",
      "Alleen de laatste maand laat zien hoe het nu gaat. Alleen het jaar laat zien of je nog op schema ligt. Een besluit heeft beide nodig."
     ],
     "simpler": [
      "Denk aan sparen voor een vakantie. Deze maand heb je netjes je bedrag opzij gezet, maar je loopt nog achter omdat je het in het voorjaar twee keer oversloeg.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.decidemonth.ytd",
       "alt": "Tabel met gepland onderhoud per maand en het jaar tot nu toe, 156 van 160 in april, rood gemarkeerd met een woord."
      }
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "example",
     "model": {
      "id": "perf.rhythm.decidemonth.example",
      "after": "example"
     },
     "title": "Een voorbeeld",
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Bij een netbeheerder leest het hoofd onderhoud de rij in de maandreview hardop voor, in deze volgorde: wat we willen, de maand, het jaar tot nu toe, wat dat betekent.\n\n“Gepland onderhoud, minstens 40 klussen per maand. April: 37, rood. Vanaf januari: 156 van 160, rood. We lopen vier klussen achter.”\n\nOf maart en april iets bijzonders zijn, zegt hij niet: met vier maanden weet je dat nog niet. Hoe je dat aanpakt, staat in “Een maandreview die beslist”."
     },
     "ask": [
      "r3",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Deze maand is groen. En hoe staan we vanaf januari?”",
   "recall": [
    {
     "q": "Een plantmanager zegt: “Ik zie de cijfers elke week al. Waarom nog een maandreview?” Wat antwoord je?",
     "options": [
      "“In de maand staan de cijfers netter bij elkaar, dus je hoeft de weken niet te onthouden.”",
      "“In één week zie je de richting niet. Over maanden wel, en dan kun je mensen of geld verschuiven.”",
      "“Het hogere management verwacht een maandrapport, en daar heb je dit overleg voor nodig.”",
      "“Per maand kun je de gemiste dagen nog eens rustig op oorzaken nalopen.”"
     ],
     "answer": "“In één week zie je de richting niet. Over maanden wel, en dan kun je mensen of geld verschuiven.”",
     "why": "De maandreview is er voor de trend over maanden en voor keuzes die een ploeg niet zelf kan maken. Netter opschrijven, een rapport of gemiste dagen nalopen is daar niet het doel van."
    },
    {
     "q": "In de maandreview, het maandelijkse overleg over de cijfers, gaat het over opleveringen. In mei waren het er 23 bij een plan van 20 (groen). Van januari tot en met mei zijn het er 91, bij een plan van 100 (rood). Wat zeg je?",
     "options": [
      "“Mei is groen, dus de achterstand van eerder dit jaar is ingelopen.”",
      "“Mei was goed, maar over het jaar staan we negen opleveringen achter.”",
      "“Het jaar staat rood, dus ook mei heeft het plan niet gehaald.”",
      "“Mei is goed en het jaar rood, dus die twee heffen elkaar op.”"
     ],
     "answer": "“Mei was goed, maar over het jaar staan we negen opleveringen achter.”",
     "why": "91 van 100 is nog negen te weinig. Een goede maand verandert dat niet in één keer, en de maand en het jaar streep je niet tegen elkaar weg."
    },
    {
     "kind": "match",
     "q": "Een fabriek gebruikt in haar maandoverleg een tabel met maanden, de bowlingkaart. Koppel elk stukje daarvan aan wat het je vertelt.",
     "pairs": [
      [
       "Een hele rij",
       "Hoe het met één doel gaat, maand na maand"
      ],
      [
       "Plan in juni",
       "Wat we in die maand wilden halen"
      ],
      [
       "Werkelijk in juni",
       "Wat er in die maand echt uitkwam"
      ],
      [
       "Rood in juni",
       "Dat die maand het plan niet haalde"
      ]
     ],
     "why": "Een rij hoort bij één doel. Plan en werkelijk staan per maand naast elkaar. Rood zegt alleen dat het plan niet gehaald is, niet waardoor."
    },
    {
     "kind": "all",
     "q": "In de maandreview gaat het over het aantal onderhoudsklussen. Maart en april waren rood. In mei: 45 gedaan, plan 40. Van januari tot en met mei: 201 gedaan, 200 gepland. Wat klopt? Kies alle juiste antwoorden.",
     "options": [
      "Ook maart en april zijn nu groen geworden",
      "Mei haalt het plan voor de maand",
      "Het jaar blijft nu tot en met december groen",
      "Over het jaar ligt de ploeg één klus voor",
      "De rode maanden hoeven niet meer op het overzicht te staan"
     ],
     "answers": [
      "Mei haalt het plan voor de maand",
      "Over het jaar ligt de ploeg één klus voor"
     ],
     "why": "Een goede mei maakt maart en april niet achteraf groen en zegt niets over later. Wel is het jaar nu 201 tegenover 200."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "In de maandreview, het maandelijkse overleg over de cijfers, leest iemand voor: “Aanvragen afgehandeld, april, rood.” Welke vraag is de beste om het beeld compleet te krijgen?",
     "options": [
      "“Welke medewerker deed in april de minste aanvragen?”",
      "“Hoeveel aanvragen waren het in april van vorig jaar?”",
      "“Hoeveel aanvragen verwachten we in mei binnen te krijgen?”",
      "“Wat was het plan, en hoe staan we sinds januari?”"
     ],
     "answer": "“Wat was het plan, en hoe staan we sinds januari?”",
     "close": "“Hoeveel aanvragen waren het in april van vorig jaar?”",
     "why": "Zonder plan en jaar tot nu toe weet je niet hoe ver het afwijkt. Vorig jaar kan later helpen, maar dat heb je nu niet als eerste nodig. Een naam zoeken helpt niet."
    },
    {
     "kind": "all",
     "q": "Welke vragen horen bij de maandreview van een storingsdienst? Kies alle juiste antwoorden.",
     "options": [
      "Welke monteur van de storingsdienst rijdt vanochtend naar Zuid?",
      "Duurt het oplossen van storingen al maanden langer dan gepland?",
      "Gaat er geld van opleiding naar gereedschap voor storingen?",
      "Bouwen we volgend jaar een tweede werkplaats in het noorden?",
      "Verschuiven we een planner van projecten naar storingen?"
     ],
     "answers": [
      "Duurt het oplossen van storingen al maanden langer dan gepland?",
      "Gaat er geld van opleiding naar gereedschap voor storingen?",
      "Verschuiven we een planner van projecten naar storingen?"
     ],
     "why": "De trend over maanden en het schuiven van mensen of geld horen in de maand. Wie er vanochtend rijdt, regel je vandaag. Een tweede werkplaats is een grote nieuwe keuze, voor het kwartaal."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Je helpt bij een onderdelenfabriek. De plantmanager zegt: “Dat maandoverleg sla ik voortaan over. We hebben toch al een weekoverleg.”",
    "ask": "Wat zeg je?",
    "model": "Dat snap ik, je ziet de cijfers al elke week. Alleen kun je aan een week niet zien of iets al maanden terugloopt, en in het weekoverleg zit niemand die een monteur van een andere afdeling kan vrijmaken. Zullen we de maandreview kort houden: een rij per doel, met de maand en het jaar tot nu toe, en alleen de keuzes die jij moet maken?",
    "rubric": [
     "Erkent dat de plantmanager de weekcijfers al ziet",
     "Noemt de trend over maanden en keuzes over mensen of geld",
     "Stelt een korte opzet voor in plaats van alleen nee te zeggen"
    ],
    "pushback": {
     "lines": [
      "Alles wat ik moet weten, hoor ik in de week.",
      "Nog een overleg kost mijn mensen weer een uur."
     ],
     "model": "Wat deze week speelt hoor je daar zeker. De vraag is of je in de week ook merkt dat iets al vier maanden een beetje slechter gaat. Probeer het twee keer met een uur en alleen de rijen die een keuze van jou vragen. Vraagt niets een keuze, dan zijn we eerder klaar.",
     "rubric": [
      "Geeft toe wat het weekoverleg al goed doet",
      "Legt uit wat een week niet laat zien",
      "Stelt een kleine proef voor met een manier om te beoordelen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een fabriek naast de week ook een maandreview nodig heeft, en hoe je een rij leest.",
   "terms": [
    {
     "term": "Maandreview",
     "def": "Het maandelijkse overleg van de plantmanager over de trend van de cijfers en over mensen en geld."
    },
    {
     "term": "Plantmanager",
     "def": "De leidinggevende van de hele fabriek, boven de afdelingshoofden."
    }
   ]
  },
  {
   "id": "perf.rhythm.monthly",
   "gist": "Het maandoverleg gaat over trends en besluiten: het jaar tot nu toe toont waar je uit koers ligt, en je stuurt op uitzonderingen.",
   "title": "Een maandreview die beslist",
   "pre": [
    {
     "q": "Bij bowlen heeft het scoreblad een rij per speler en een vakje per beurt. Een fabriek gebruikt in het maandoverleg een “bowlingkaart” die er net zo uitziet. Wat staat daarop?",
     "hint": "Bij bowlen vul je het formulier het hele spel lang in, beurt voor beurt. Wat zou een bedrijf op die manier willen bijhouden?",
     "options": [
      "Per team de plek in de ranglijst van de maand",
      "Per machine het grootste verlies van het jaar",
      "Per doel en maand het plan en wat het werd",
      "Per dag de productie van een ploeg"
     ],
     "answer": "Per doel en maand het plan en wat het werd",
     "why": "Een rij per doel, een vakje per maand, met groen of rood erin. Zo zie je in één keer of een doel vaker wordt gemist, en dat zie je niet als je alleen naar deze maand kijkt. Een grafiek van dagen of verliezen laat het plan er niet naast zien."
    }
   ],
   "parts": [
    {
     "id": "chart",
     "model": {
      "id": "perf.rhythm.monthly.chart",
      "after": 1
     },
     "title": "De bowlingkaart kort",
     "teach": [
      "Het maandelijks prestatieoverleg, ook maandreview, is waar de plantmanager en zijn afdelingshoofden kijken naar de trage cijfers en de doorbraakdoelen, vaak in 60 tot 90 minuten. Het gaat over trends en over besluiten over mensen en geld, niet over de dag van gisteren.\n\nIn hoshin kanri is dit de maandelijkse check op elk doel (les “Hoshin kanri en catchball”).",
      "Het hulpmiddel is de bowlingkaart (bowling chart): één regel per doel of KPI, twaalf maandkolommen met plan en werkelijk, rood of groen.\n\nVoeg een kolom “jaar tot nu toe” (year-to-date) toe: het werkelijke cijfer tot nu toe dit jaar tegenover het plan tot nu toe. Eén groene maand kan een rood jaar verbergen. Is het een percentage en is elke maand ongeveer even groot, dan is dat het gemiddelde van de maanden."
     ],
     "why": [
      "Een maandoverleg met trage cijfers kijkt verder dan de dag, zodat besluiten over mensen en geld een plek hebben.",
      "Plan naast werkelijk per maand laat in één blik zien welke doelen achterlopen, zonder dat iemand een verhaal hoeft te vertellen."
     ],
     "simpler": [
      null,
      "Denk aan een rapport op school met per periode een cijfer en aan het eind het gemiddelde tot nu toe. Eén goed cijfer maakt een zwak jaar nog niet goed."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "exceptions",
     "model": {
      "id": "perf.rhythm.monthly.exceptions",
      "after": 1
     },
     "title": "Alleen de uitzonderingen",
     "teach": [
      "Sturen op uitzonderingen (management by exception) betekent: bespreek de rode regels, plus groene regels die te mooi lijken om waar te zijn. Sla de rest over.",
      "Waarom ook groen? Een cijfer dat ineens veel beter is, zonder dat iemand weet waarom, kan anders geteld zijn: een andere definitie, een nieuw systeem of gevallen die ontbreken. Kijk eerst naar de telling."
     ],
     "why": [
      "De tijd van een maandoverleg is schaars. Die gaat naar wat een besluit vraagt, niet naar wat gewoon loopt.",
      "Een groene regel die niet klopt, verbergt een probleem waar niemand meer naar kijkt."
     ],
     "simpler": [
      "Denk aan het dashboard van een auto. Je kijkt naar het lampje dat brandt, en niet de hele rit naar alle andere knoppen en meters.",
      "Staat de brandstofmeter ineens vol zonder te tanken, dan klopt de meter niet. Zo’n goed nieuws kijk je eerst na."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "signal",
     "model": {
      "id": "perf.rhythm.monthly.signal",
      "after": 1
     },
     "title": "Eerst: is er een signaal?",
     "teach": [
      "Een ernstig voorval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Dat wacht niet op dit overleg.\n\nVraag bij elke andere rode regel:\n1. Is de actiegrens overschreden? Doe wat is afgesproken.\n2. Zo niet: is er een grafiek met grenzen en zo’n tien punten? Nee: “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.\n3. Is er een signaal? Ja: controleer eerst de telling, zoek dan de oorzaak. Nee: “binnen de gewone schommeling”.\n\nNiveau niet goed genoeg, signaal of niet: verbeterproject.",
      "Een bowlingkaart heeft hooguit twaalf punten, en in het voorjaar maar een paar. Daarom brengt de eigenaar van een rode regel meer punten mee dan de kaart laat zien: een kortere periode per punt, of vorig jaar erbij.\n\nEen actiegrens is de afgesproken waarde waarbij iemand iets doet. Hoe je een signaal ziet, staat in Spreiding en besluiten (Signaal en ruis in het overleg). Losse gemiste dagen horen in de dagstart, niet hier."
     ],
     "why": [
      "Rood zegt dat het plan niet gehaald is, niet dat er iets veranderd is. Zonder die vraag gaat het overleg oorzaken verzinnen voor gewone ruis.",
      "Met een paar maandpunten kun je nog niets zien, dus je hebt er meer nodig."
     ],
     "simpler": [
      "Denk aan de weegschaal. Vandaag een kilo meer zegt weinig. Pas als je een reeks ziet, weet je of er iets verschuift.",
      null
     ],
     "ask": [
      "r4",
      "c1"
     ]
    },
    {
     "id": "counter",
     "model": {
      "id": "perf.rhythm.monthly.counter",
      "after": 1
     },
     "title": "De tegenmaatregel op één pagina",
     "teach": [
      "Voor een rode regel die actie vraagt brengt de eigenaar een tegenmaatregel (countermeasure) op één pagina: het gat, de oorzaak voor zover bekend, de actie, de eigenaar, de datum en het verwachte resultaat. Sommige fabrieken gebruiken een A3, één vel A3-papier.\n\nAndere rode regels krijgen een korte notitie.",
      "Wat misgaat: “nauwlettend volgen” als actie, groen prijzen en rood bestraffen, waardoor regels groen worden door ze anders te definiëren."
     ],
     "why": [
      "Op één pagina ziet iedereen wat er gebeurt en wie het doet.",
      "Een pagina met actie, eigenaar en datum kun je volgende maand als eerste nakijken. Een belofte om op te letten kun je niet nakijken."
     ],
     "simpler": [
      "Denk aan een lekkende kraan. “Ik hou het in de gaten” lost niets op. “Jan vervangt zaterdag het rubbertje” kun je zondag controleren.",
      null
     ],
     "example": {
      "kind": "worked",
      "text": "Verzonnen voorbeeld. Een extrusiebedrijf, plan voor de uitval elke maand 3,0%, ongeveer hetzelfde volume per maand. Werkelijk: januari 3,4% rood, februari 3,1% rood, maart 3,6% rood, april 2,9% groen. Jaar tot nu toe: 3,25% rood.\n\nHet hoofd productie zegt: “April is groen, we liggen weer op koers. Uitval nauwlettend volgen.”\n\nIn het overleg: het jaar is rood en volgen is geen actie. Met vier maanden is het nog te vroeg om over een signaal te spreken: de planner maakt voor 1 juni een grafiek van de weken. Het niveau is niet goed genoeg, dus er komt een verbeterproject: Ruud, procesengineer, start het voor 1 juni."
     },
     "pictures": [
      {
       "id": "perf.rhythm.monthly.scrap",
       "alt": "Tabel met uitval per maand, plan en werkelijk, januari tot en met maart rood, april groen en het jaar tot nu toe rood."
      }
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "before",
     "title": "Twee dagen vooraf",
     "teach": [
      "Stuur alles twee dagen vooraf, zodat het overleg is om te besluiten, niet om te lezen. De eigenaars moeten hun regels en pagina’s dus eerder klaar hebben. Het overleg zelf opent met wat er de vorige keer is afgesproken. Zestig slides voorlezen hoort er niet bij.",
      "Een rode regel hoort al bekend te zijn uit de tier-overleggen, de korte dagelijkse overleggen per niveau; is dit de eerste plek waar het probleem opduikt, dan werkt het escaleren niet. Zie Landen (Getrapt overleg en escaleren). Vraag elk afdelingshoofd wat de teams eraan deden, en gebruik dezelfde definities als op de vloer (les “Een cijfer zonder definitie is een mening”).\n\nEen scherpe vraag: “Welk besluit moeten we vandaag nemen dat we niet in een dagelijks overleg konden nemen?”"
     ],
     "why": [
      "Wie de pagina al gelezen heeft, hoeft niet te luisteren naar wat erop staat. Dan is er tijd om te kiezen.",
      "Zo verrast de maand niemand en hoort hij alleen wat nog een besluit vraagt."
     ],
     "simpler": [
      "Denk aan een familie die een vakantie kiest. Stuur je de opties eerst rond, dan gaat het gesprek over welke je kiest, niet over wat er allemaal in de folder staat.",
      null
     ],
     "ask": [
      "r2",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We zijn deze maand groen, dus door naar het volgende punt.”",
   "recall": [
    {
     "q": "Een fabriek wil hooguit 3,0% van de stukken weggooien. In januari was het 3,4%, in februari 3,1%, in maart 3,6% en in april 2,9%. Iedere maand maakte ze evenveel stuks. Hoeveel procent is het over deze vier maanden samen?",
     "hint": "Bij gelijke volumes per maand neem je gewoon het gemiddelde van de maandwaarden.",
     "number": 3.25,
     "tolerance": 0.01,
     "unit": "%",
     "why": "3,4 + 3,1 + 3,6 + 2,9 = 13,0, en 13,0 ÷ 4 = 3,25%. April was dus goed, maar over het hele jaar tot nu toe zit de fabriek nog boven de 3,0%. Dat heet year-to-date. Je mag het gewone gemiddelde nemen omdat er iedere maand evenveel is gemaakt."
    },
    {
     "q": "In een maandoverleg staan twintig regels op het bord en je hebt drie kwartier. Wat betekent sturen op uitzonderingen dan?",
     "hint": "Reken uit wat elke regel krijgt als je ze alle twintig even lang bespreekt. Is dat genoeg om iets te besluiten?",
     "options": [
      "Iedere regel kort bespreken zodat er niks gemist wordt",
      "De rode regels bespreken, en groene die te mooi lijken",
      "De regels bespreken die de plantmanager kiest",
      "Uitzonderingen één keer per kwartaal behandelen in plaats van maandelijks"
     ],
     "answer": "De rode regels bespreken, en groene die te mooi lijken",
     "why": "Zo gaat je tijd naar de regels waar je iets aan kunt doen. Kijk ook naar groen dat te mooi lijkt, want misschien telt iemand anders of meldt hij iets niet. Bespreek je alle twintig regels, dan heb je er ruim twee minuten voor en los je niets op."
    },
    {
     "q": "In het maandoverleg komt een probleem boven dat de hele maand in geen enkel dag- of weekoverleg is genoemd. Wat zegt dat?",
     "options": [
      "Het maandoverleg doet zijn werk door problemen te vinden",
      "Het probleem was te klein voor de dagelijkse overleggen",
      "Het doorgeven van problemen naar boven werkt niet",
      "De plantmanager moet dit cijfer voortaan iedere week bekijken"
     ],
     "answer": "Het doorgeven van problemen naar boven werkt niet",
     "why": "Een ploeg die iets niet zelf kan oplossen, hoort dat dezelfde dag nog door te geven aan wie dat wel kan. Dat doorgeven heet escaleren. Hoor je het pas na een maand, dan heeft iemand het gezien en niet gemeld, of gemeld en niets teruggehoord. Zoek uit waar het bleef liggen."
    },
    {
     "q": "In het maandoverleg staat lijn 2 op rood, omdat er te veel stukken worden weggegooid. Het team bedenkt wat het daaraan gaat doen. Welke afspraak helpt echt?",
     "hint": "Denk aan wat je een paar weken later kunt nakijken.",
     "options": [
      "“Ana past voor 15 mei de schoonmaakregels voor de mal van lijn 2 aan”",
      "“We volgen de uitval op lijn 2 de komende weken extra nauwlettend”",
      "“We maken de operators in de diensten meer bewust van de uitval”",
      "“We bespreken de uitval volgende maand opnieuw met het hele team”"
     ],
     "answer": "“Ana past voor 15 mei de schoonmaakregels voor de mal van lijn 2 aan”",
     "why": "Je weet wat er verandert, wie het doet en wanneer het klaar is, dus je kunt nagaan of er daarna minder wordt weggegooid. Volgen, opnieuw bespreken en bewust maken klinken actief, maar aan de lijn verandert er niets door."
    },
    {
     "q": "Levering op tijd was in april voor het eerst dit jaar rood. De eigenaar van dit cijfer heeft vier maandcijfers. Hij wil in de maandreview kunnen zeggen of april iets bijzonders is, en vraagt wat hij nog meeneemt. Wat zeg je?",
     "options": [
      "“De oorzaak van april, met een actie en een datum erbij.”",
      "“Het cijfer van april vorig jaar, om het mee te vergelijken.”",
      "“Niets, want met vier maanden is er toch niets te zeggen.”",
      "“De weekcijfers van het afgelopen half jaar, op volgorde.”"
     ],
     "answer": "“De weekcijfers van het afgelopen half jaar, op volgorde.”",
     "why": "Aan vier maandpunten zie je niet of er iets veranderd is, aan een half jaar weken wel. April vorig jaar is ook maar één punt. En een oorzaak zoek je pas als je ziet dat er echt iets veranderd is."
    }
   ],
   "practice": [
    {
     "kind": "best",
     "q": "Op een overzicht met maandcijfers staan de klachten ineens ver in het groen: van ongeveer 20 per maand naar 2, en niemand weet waardoor. Wat is het beste om te doen?",
     "options": [
      "Het team complimenteren en zijn werkwijze naar andere teams brengen",
      "Eerst nagaan of klachten nog op dezelfde manier en volledig geteld worden",
      "Dit cijfer overslaan, want aan groen besteed je geen overlegtijd",
      "Het doel direct verlagen naar 2 klachten per maand, nu dat kan"
     ],
     "answer": "Eerst nagaan of klachten nog op dezelfde manier en volledig geteld worden",
     "close": "Het team complimenteren en zijn werkwijze naar andere teams brengen",
     "why": "Zo’n sprong zonder verklaring kan een telfout zijn. Complimenten en overnemen kunnen later, als blijkt dat de daling echt is. Overslaan of het doel verlagen bouwt op een getal dat je nog niet vertrouwt."
    },
    {
     "q": "De doorlooptijd (hoe lang een klus van begin tot eind duurt) haalt al het hele jaar het plan niet. De weekgrafiek met grenzen toont geen signaal van verandering. De eigenaar zegt: “Geen signaal, dus noteren en door.” Wat antwoord je?",
     "options": [
      "“Dan zoeken we nu uit waarom juist de laatste maand rood was.”",
      "“Akkoord, zonder signaal hoeft er met dit cijfer niets te gebeuren.”",
      "“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”",
      "“Laat de grenzen opnieuw berekenen, dan komt het signaal er wel uit.”"
     ],
     "answer": "“Klopt voor deze maand. Wie trekt een project om het niveau te verbeteren?”",
     "why": "Zonder signaal zoek je geen oorzaak voor één maand. Maar een heel jaar rood is als niveau niet goed genoeg, en dat vraagt een verbeterproject met een eigenaar. Nieuwe grenzen lossen niets op."
    },
    {
     "kind": "all",
     "q": "Bij een cijfer dat in de maandreview rood staat, ligt een korte pagina: “Uitval 3,4% tegen plan 3,0%. Oorzaak onbekend. Actie: matrijzen nakijken. Klaar: zo snel mogelijk.” Wat ontbreekt er? Kies alle juiste antwoorden.",
     "options": [
      "Het verschil met het plan in cijfers",
      "Een eigenaar die de actie doet",
      "Een grafiek van de dagen in de maand",
      "Een echte datum voor de actie",
      "Het resultaat dat je ervan verwacht"
     ],
     "answers": [
      "Een eigenaar die de actie doet",
      "Een echte datum voor de actie",
      "Het resultaat dat je ervan verwacht"
     ],
     "why": "Het gat staat er al: 3,4% tegen 3,0%. “Zo snel mogelijk” is geen datum, en niemand staat genoemd. Een dagelijkse grafiek is niet nodig op deze pagina."
    },
    {
     "kind": "order",
     "q": "Voor de maandreview, het maandelijkse overleg over de cijfers, leveren mensen hun stukken aan. Zet de stappen in de goede volgorde.",
     "items": [
      "Wie over een cijfer gaat, vult het in met een korte toelichting",
      "Die toelichtingen gaan twee dagen voor het overleg rond",
      "Iedereen leest wat is rondgestuurd",
      "Daarna valt in het overleg het besluit",
      "Een maand later kijk je eerst of dat besluit is uitgevoerd"
     ],
     "why": "Eerst vullen, dan sturen en lezen, pas daarna besluiten. Een afspraak die je niet als eerste terugziet, verdwijnt."
    }
   ],
   "situation": {
    "scene": "Je helpt de plantmanager van een zuivelfabriek zijn maandoverleg voor te bereiden. Vorige maand duurde het drie uur: 58 slides, elke KPI voorgelezen door de eigenaar, en de twee besluiten die hij nodig had, werden uitgesteld wegens tijdgebrek.",
    "ask": "Wat stel je voor volgende maand voor?",
    "model": "Ik zou één bowlingkaart voorstellen met de ongeveer twaalf doelen en KPI’s en een kolom “jaar tot nu toe”. Bij elke rode regel een actie of een korte notitie, en alleen waar actie nodig is een pagina. Twee dagen vooraf versturen. De agenda: acties van vorige maand, de rode regels en de verdachte groene, de twee besluiten, nieuwe acties; negentig minuten. De volledige slideset blijft beschikbaar als voorleesstuk voor wie details wil.",
    "rubric": [
     "Vervangt de slideset door één overzicht met per rode regel een actie of notitie",
     "Gebruikt een voorleesstuk en een vaste agenda waarin de besluiten staan",
     "Houdt de details beschikbaar zonder ze te bespreken"
    ],
    "pushback": {
     "lines": [
      "Het concern wil al die cijfers zien. Ik kan niet zomaar slides schrappen.",
      "Als we alleen rood bespreken, denken mensen dat groen er niet toe doet."
     ],
     "model": "Het concern krijgt nog steeds elk cijfer: de slideset gaat mee als voorleesstuk. Het overleg is voor wat jouw besluit nodig heeft. Groen doet ertoe, en daarom hoeft niemand het tien minuten te verdedigen; groen dat te mooi lijkt, checken we wel. Zullen we het volgende maand proberen en de tijd en de genomen besluiten vergelijken?",
     "rubric": [
      "Erkent wat het concern wil zien en de waarde van groen",
      "Herhaalt het doel van het overleg: besluiten over rood",
      "Stelt een proef van een maand voor met een manier om te vergelijken"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe een bowlingkaart en sturen op uitzonderingen een maandoverleg kort en nuttig houden.",
   "terms": [
    {
     "term": "Maandelijks prestatieoverleg",
     "def": "Het maandelijkse overleg van de plantmanager over trage cijfers en doorbraakdoelen: trends, besluiten, middelen."
    },
    {
     "term": "Actiegrens",
     "def": "De afgesproken waarde waarbij iemand iets doet, los van het doel."
    },
    {
     "term": "Bowlingkaart",
     "def": "Een tabel met één regel per doel en twaalf maandkolommen met plan en werkelijk, rood of groen gekleurd."
    },
    {
     "term": "Jaar tot nu toe",
     "def": "Het totaal of gemiddelde vanaf het begin van het jaar tot nu, vergeleken met het plan over dezelfde periode."
    },
    {
     "term": "Sturen op uitzonderingen",
     "def": "Overlegtijd alleen besteden aan wat uit koers ligt, plus resultaten die te mooi lijken."
    },
    {
     "term": "Tegenmaatregel",
     "def": "Een antwoord op één pagina op een rode regel die actie vraagt: gat, oorzaak, actie, eigenaar, datum en verwacht resultaat."
    }
   ]
  },
  {
   "id": "perf.rhythm.adjust",
   "gist": "Lijkt een jaardoel onhaalbaar, kies dan openlijk: anders werken, mensen of geld verschuiven, minder verwachten of het doel veranderen.",
   "title": "Bijsturen halverwege het jaar",
   "pre": [
    {
     "q": "Het is juni en een jaardoel lijkt niet meer haalbaar. Welke reactie doet op den duur de meeste schade?",
     "options": [
      "Hardop zeggen dat de verwachting nu lager uitvalt dan het doel",
      "Een tweede maatregel proberen naast de eerste die niet genoeg doet",
      "Vragen of er mensen van ander werk tijdelijk bij kunnen komen",
      "Het doel stilletjes bijstellen, zodat het overzicht weer groen kleurt"
     ],
     "answer": "Het doel stilletjes bijstellen, zodat het overzicht weer groen kleurt",
     "why": "Wie later ontdekt dat het doel ongemerkt is verschoven, gelooft de volgende cijfers ook niet meer. De andere drie zijn zichtbare keuzes waar je over kunt praten."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "model": {
      "id": "perf.rhythm.adjust.ways",
      "after": 1
     },
     "title": "Vier wegen",
     "teach": [
      "Juni. Een netbeheerder wil dit jaar 1200 nieuwe aansluitingen opleveren. Er zijn er 470. In dit tempo halen ze het niet.\n\nDan zijn er vier wegen: anders werken (een andere tegenmaatregel), mensen of geld verschuiven, openlijk zeggen dat je minder verwacht, of het doel veranderen.",
      "Die vier kunnen samen: anders werken, een ploeg erbij en toch zeggen dat je minder verwacht. Niets doen en hopen op het najaar is geen vijfde weg: dan valt het besluit pas in december, als er niets meer te kiezen is."
     ],
     "why": [
      "Met vier benoemde wegen kiest iemand bewust, in plaats van te hopen.",
      "In juni kun je nog iets veranderen. Hoe later je kiest, hoe minder maanden een maatregel nog heeft om iets te doen."
     ],
     "simpler": [
      "Denk aan een lange autorit waarbij je te laat dreigt te komen. Je kunt een andere route nemen, een collega vragen die dichterbij is, bellen dat je later bent, of de afspraak verzetten. Niets zeggen en doorrijden is het slechtst.",
      null
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "numbers",
     "title": "Willen, verwachten, geven",
     "teach": [
      "Houd drie getallen uit elkaar.\nWat we willen is het jaardoel: 1200.\nWat we verwachten is waar we eerlijk geschat uitkomen: in dit tempo 940.\nWat we erin geven, de inzet, is mensen en geld: nu vier ploegen.\n\nGeef je er meer in, dan schat je opnieuw. Het doel verandert daar niet van.\n\nSommige managementboeken raden aan ze nooit door elkaar te halen. Dat is een idee uit de praktijk, geen uitkomst van onderzoek. Een doel stel je op in de les “Doelen waar mensen in geloven”.",
      "De grafiek telt op vanaf januari. De doorgetrokken lijn is werkelijk, tot en met juni. De streepjeslijn is de verwachting: in dit tempo kom je op 940. De liggende lijn is het jaardoel, 1200. Tot nu toe kwamen er ongeveer 80 per maand bij. Voor het doel zijn er vanaf juli ruim 120 per maand nodig."
     ],
     "why": [
      "Zet je het doel als verwachting neer, dan ziet niemand meer dat er een gat is. Zet je de verwachting als doel neer, dan is de ambitie weg.",
      "Met de verwachting als streepjeslijn naast het doel zie je het gat in één blik."
     ],
     "simpler": [
      "Denk aan een marathon. Je wilt onder de vier uur, je verwacht na de helft vier uur tien, en je geeft wat je nog in je benen hebt. Drie verschillende dingen.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.adjust.year",
       "alt": "Lijngrafiek van januari tot december: werkelijk tot en met juni, de verwachting tot 940 en het jaardoel op 1200."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "change",
     "model": {
      "id": "perf.rhythm.adjust.change",
      "after": 0
     },
     "title": "Wanneer het doel wél mag",
     "teach": [
      "Een doel mag veranderen als iets waar het op rustte niet meer klopt: een nieuwe regel van de gemeente, een grote klant die vertrekt, een leverancier die omvalt. Niet omdat het zwaar is.\n\nSpreek af dat alleen wie het doel stelde, of wie er nu over gaat, het wijzigt. Dat is een werkwijze uit de praktijk. Het gebeurt openlijk: het oude getal blijft zichtbaar, met het nieuwe ernaast, de reden en de datum. Stil bijstellen is de dure weg.",
      "Jij verandert nooit zelf een doel. Je zegt wat je ziet, eerst tegen je projectleider, en samen leg je het voor.\n\nWaarom stil herplannen fout gaat in projecten, staat in Uitvoeren (Herplannen en reserves)."
     ],
     "why": [
      "Mensen die een verschuiving zelf ontdekken, gaan elk cijfer wantrouwen. Een openlijke wijziging kun je uitleggen en later nakijken.",
      "Het doel hoort bij wie het stelde, dus die moet weten wat je ziet."
     ],
     "simpler": [
      "Denk aan een afspraak om het huis voor de zomer te verven. Mag de buitenkant ineens niet meer geverfd worden van de gemeente, dan praat je erover. Laat je het stilletjes zitten, dan voelt de ander zich voor de gek gehouden.",
      null
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "shift",
     "model": {
      "id": "perf.rhythm.adjust.shift",
      "after": 0
     },
     "title": "Mensen of geld verschuiven",
     "teach": [
      "Een verschuiving haalt ergens iets weg. Neem bij elk voorstel drie dingen mee: wat het naar schatting oplevert, wat daardoor blijft liggen en tot wanneer, en wie over die mensen of dat geld gaat.\n\nIn het voorbeeld: een extra ploeg van onderhoud vanaf augustus geeft ongeveer 100 aansluitingen erbij, dus 1040 in plaats van 940. Onderhoud dat die ploeg zou doen, schuift op. Het doel van 1200 blijft buiten bereik.\n\nVeiligheidskeuringen gaan gewoon door. Vraag het hoofd onderhoud welke dat zijn."
     ],
     "why": [
      "Wie alleen de opbrengst noemt, laat de ander later schrikken van wat niet meer gebeurt."
     ],
     "simpler": [
      "Denk aan een vriend die je komt helpen verhuizen. Fijn voor jou, maar hij maakt die dag zijn eigen klus niet af. Dat spreek je vooraf af."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "practise",
     "title": "Oefenen: juni",
     "teach": [
      "Breng het samen met je projectleider, en zo dat de ander kan kiezen. Open je met de vraag of het doel omlaag mag, dan krijg je een nee voordat de feiten op tafel liggen.\n\nHoeveel er ontbreekt, weet je pas als je meetelt wat jullie zelf nog kunnen doen. En dat zegt pas iets als duidelijk is waar het nu heen gaat."
     ],
     "why": [
      "Zo kiest de ander met alle feiten op tafel, en lijkt het niet of jij het doel al hebt opgegeven."
     ],
     "simpler": [
      "Denk aan de monteur die zegt: dit is er kapot, dit kunnen we doen, dit blijft dan over, wat wil jij? Hij beslist niet voor jou."
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. Een onderdelenfabriek wil dit jaar 24 nieuwe onderdelen vrijgeven. Tot en met juni zijn het er 9. In dit tempo worden het er 18. Een extra engineer vanaf juli levert er naar schatting 3 bij.",
      "ask": "Wat leg je voor de juni-review op tafel, met je projectleider?",
      "reveal": "Willen 24, verwachten 18, geven: eventueel een engineer extra, dan ongeveer 21. Ook zeggen welk werk die engineer laat liggen.\n\nMet 21 ontbreken er nog 3. Dat zeg je openlijk. Of het doel van 24 verandert, kiest wie het stelde, en alleen als de reden erachter niet meer klopt. Anders blijft het staan en staat 21 als verwachting ernaast."
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We zetten het doel niet lager. We zeggen eerlijk wat we verwachten.”",
   "recall": [
    {
     "kind": "match",
     "q": "Een magazijn loopt achter op zijn jaardoel. Koppel elke zin aan wat de spreker daarmee doet.",
     "pairs": [
      [
       "“We leggen de best verkochte artikelen voortaan vooraan.”",
       "Het werk anders aanpakken"
      ],
      [
       "“Twee mensen van inkoop helpen tot oktober mee.”",
       "Mensen of geld verschuiven"
      ],
      [
       "“Reken op 430, niet op de 500 die we willen.”",
       "Openlijk minder verwachten"
      ],
      [
       "“De directie heeft van 500 nu 430 gemaakt.”",
       "Het doel veranderen"
      ]
     ],
     "why": "Anders werken en verschuiven veranderen wat je doet. Minder verwachten laat het doel staan; een nieuw doel vervangt het, en dat beslist wie het stelde."
    },
    {
     "q": "De regiomanager zegt: “Zet de verwachting ook maar op 1200, dan blijft het doel overeind.” De verwachting is 940. Wat antwoord je?",
     "options": [
      "“Dan weet niemand meer wat we echt halen. Laat beide getallen staan.”",
      "“Goed, een verwachting onder het doel haalt de druk er maar af.”",
      "“Goed, dan zet ik in de toelichting dat 1200 krap gaat worden.”",
      "“Dan zetten we liever het doel op 940, zodat beide kloppen.”"
     ],
     "answer": "“Dan weet niemand meer wat we echt halen. Laat beide getallen staan.”",
     "why": "Het doel zegt wat je wilt, de verwachting wat je denkt te halen. Maak je ze gelijk, door welk getal ook te veranderen, dan verdwijnt het gat uit beeld."
    },
    {
     "kind": "best",
     "q": "Een netbeheerder heeft een doel voor hoeveel huizen hij dit jaar op het stroomnet zet. In juli kijkt hij of dat doel nog klopt. In welk geval is wijzigen van het doel het beste te verdedigen?",
     "options": [
      "Het eerste halfjaar liep veel slechter dan iedereen had gedacht",
      "Het verdeelstation voor 400 aansluitingen is pas een jaar later klaar",
      "De ploegen vinden het doel ontmoedigend en haken vaker af",
      "Een andere regio koos een lager doel en doet het daar goed mee"
     ],
     "answer": "Het verdeelstation voor 400 aansluitingen is pas een jaar later klaar",
     "close": "Het eerste halfjaar liep veel slechter dan iedereen had gedacht",
     "why": "Het doel rekende op dat station, en het komt er dit jaar niet. Een tegenvallend halfjaar vraagt eerst om anders werken, verschuiven of openlijk minder verwachten."
    },
    {
     "kind": "all",
     "q": "Een netbeheerder loopt achter met nieuwe aansluitingen. Je stelt voor dat een onderhoudsploeg tijdelijk helpt aansluiten. Wat zet je in je voorstel? Kies alle juiste antwoorden.",
     "options": [
      "De zekerheid dat het jaardoel hiermee gehaald wordt",
      "Welk onderhoud daardoor blijft liggen, en tot wanneer",
      "De uitslag van vorig jaar voor een andere regio",
      "Hoeveel aansluitingen het naar schatting extra oplevert",
      "Wie over die ploeg gaat en ermee moet instemmen"
     ],
     "answers": [
      "Welk onderhoud daardoor blijft liggen, en tot wanneer",
      "Hoeveel aansluitingen het naar schatting extra oplevert",
      "Wie over die ploeg gaat en ermee moet instemmen"
     ],
     "why": "De ander moet weten wat het oplevert, wat het kost en wie ja moet zeggen. Zekerheid kun je niet beloven, en een andere regio zegt hier weinig."
    },
    {
     "kind": "order",
     "q": "Je bespreekt in juni een jaardoel van 120 opleveringen met degene die het stelde. Zet de zinnen van dat gesprek in de goede volgorde.",
     "items": [
      "“Tot en met juni zijn het er 40, in dit tempo komen we op 80.”",
      "“Een extra medewerker en een andere werkwijze brengen ons op ongeveer 95.”",
      "“Dan ontbreken er nog 25 om aan 120 te komen.”",
      "“Jij stelde de 120: blijft die staan, met 95 als verwachting?”"
     ],
     "why": "Eerst waar je staat en heen gaat, dan wat bijsturen oplevert, dan wat overblijft, en tot slot de keuze bij wie het doel stelde."
    }
   ],
   "practice": [
    {
     "q": "Je maakt bij een klant elke maand een pagina met de cijfers. Daarop staat ineens een jaardoel van 1000 in plaats van 1200, zonder toelichting. Wat doe je?",
     "options": [
      "Het nieuwe getal overnemen, want de pagina is van de klant",
      "Zelf het oude doel terugzetten voor iemand anders het ziet",
      "Wachten tot de kwartaalreview en het daar in de zaal noemen",
      "Met je projectleider navragen wie dit koos, en beide getallen tonen"
     ],
     "answer": "Met je projectleider navragen wie dit koos, en beide getallen tonen",
     "why": "Een doel dat stil verschuift, maakt de cijfers ongeloofwaardig. Overnemen of zelf terugzetten houdt dat in stand, en het pas in de kwartaalreview noemen, met iedereen erbij, maakt er een verwijt van."
    },
    {
     "kind": "match",
     "q": "Koppel elke zin uit een maandreview aan het soort getal.",
     "pairs": [
      [
       "“Dit jaar 500 opleveringen.”",
       "Wat we willen"
      ],
      [
       "“In dit tempo komen we op 430.”",
       "Wat we verwachten"
      ],
      [
       "“Drie ploegen en het afgesproken budget.”",
       "Wat we erin geven"
      ]
     ],
     "why": "Het doel is de wens, de verwachting is de eerlijke schatting en de ploegen en het budget zijn wat je ertegenover zet."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Het is juni. De regiomanager van een netbeheerder zegt: “Zet in het rapport gewoon 1000 als jaardoel. De directie kijkt toch niet terug.” Je werkt er samen met je projectleider.",
    "ask": "Wat antwoord je?",
    "model": "Dat doe ik niet ongemerkt. Als iemand het later ziet, gelooft niemand de andere cijfers meer. Ik zou 1200 laten staan en 940 als verwachting ernaast zetten, met wat een extra ploeg oplevert. Wil je het doel echt aanpassen, dan leg ik dat graag samen met mijn projectleider aan de directie voor, met de reden erbij.",
    "rubric": [
     "Weigert het doel stil te veranderen en zegt waarom",
     "Biedt verwachting naast doel als eerlijke weergave",
     "Verwijst de wijziging naar wie het doel stelde, met de projectleider erbij"
    ],
    "pushback": {
     "lines": [
      "Als ik 940 laat zien, krijg ik de directie op mijn dak.",
      "Jij bent ingehuurd om me te helpen, niet om het moeilijker te maken."
     ],
     "model": "Ik snap dat 940 een lastig gesprek wordt. Daar kan ik juist bij helpen: we brengen het met wat we eraan doen en wat we nodig hebben, dan kom je niet met alleen een tegenvaller. Komt het pas in december boven, dan is het gesprek veel zwaarder.",
     "rubric": [
      "Erkent dat het gesprek met de directie lastig is",
      "Biedt concrete hulp bij het brengen van de boodschap",
      "Houdt vast aan het zichtbaar houden van doel en verwachting"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit welke vier wegen er zijn als een jaardoel in juni onhaalbaar lijkt.",
   "terms": [
    {
     "term": "Jaardoel",
     "def": "Wat je dit jaar wilt bereiken, vastgesteld door wie erover gaat."
    },
    {
     "term": "Verwachting",
     "def": "De eerlijke schatting van waar je uitkomt, los van wat je wilt."
    },
    {
     "term": "Inzet",
     "def": "De mensen en het geld die je voor een doel beschikbaar stelt."
    }
   ]
  },
  {
   "id": "perf.rhythm.quarter",
   "gist": "Een kwartaalreview kijkt terug op de besluiten: wat verwachtten we, wat kwam eruit, zouden we het weer doen, kloppen de doelen, wat stopt?",
   "title": "De kwartaalreview",
   "pre": [
    {
     "q": "De plantmanager bekijkt de cijfers al elke maand in een maandreview, en dat gaat goed. Wat voegt een kwartaalreview daar vooral aan toe?",
     "options": [
      "Eerdere besluiten nalopen en kiezen wat doorgaat en wat stopt",
      "De drie maanden optellen, zodat het management minder pagina’s hoeft te lezen",
      "De rode cijfers van het kwartaal nog eens laten verklaren door de eigenaar",
      "De doelen voor volgend jaar alvast per afdeling vaststellen en verdelen"
     ],
     "answer": "Eerdere besluiten nalopen en kiezen wat doorgaat en wat stopt",
     "why": "Cijfers volg je al per maand. Drie maanden later kun je zien of een besluit deed wat je ervan verwachtte, en daaruit leren."
    }
   ],
   "parts": [
    {
     "id": "question",
     "title": "Een andere vraag",
     "teach": [
      "De maandreview vraagt: waar gaat het cijfer heen? De kwartaalreview vraagt: wat hebben we besloten, deed het wat we verwachtten, en wat doen we nu? Ook grote nieuwe keuzes vallen in dit overleg (les “Welk overleg waarvoor?”); deze les gaat over het terugkijken.\n\nHet management zit voor en oordeelt over zijn eigen besluiten. Jij bereidt de lijst voor, met je projectleider die meekijkt. Deze werkwijze komt uit de praktijk. Dat zij de resultaten verbetert, is niet aangetoond."
     ],
     "why": [
      "Wie alleen naar cijfers kijkt, leert niet of zijn eigen keuzes werkten. Dan neem je dezelfde soort keuze weer op dezelfde manier."
     ],
     "simpler": [
      "Denk aan koken voor gasten. Na afloop vraag je niet alleen of het lekker was, maar of je de volgende keer weer dit recept en deze winkel zou kiezen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "list",
     "title": "Vijf vakjes per besluit",
     "teach": [
      "Maak een lijst van de besluiten van vorig kwartaal. Elk besluit is een regel op de lijst, met vijf vakjes: Besluit, Wanneer en wie, Toen bekend, Verwacht en Tot nu toe. Zet bij Verwacht de verwachte uitkomst en wanneer die te zien zou zijn.\n\nHaal het uit de besluitenlijst van het team, waarin elk besluit meteen is genoteerd, en uit de notulen. Niet uit je geheugen. Zie Uitvoeren (Besluiten voor elkaar krijgen).",
      "De tabel geeft een voorbeeld, met de vakjes onder elkaar.\nExtra controle op lijn 3.\n14 april, kwaliteitschef.\nToen bekend: zes klachten in maart.\nVerwacht: hoogstens drie in juni.\nTot nu toe: zes in juni.\n\nStond er geen verwachting opgeschreven? Zeg dat eerlijk en verzin er achteraf geen. Schrijf voor het volgende besluit wel op wat je verwacht."
     ],
     "why": [
      "Met dezelfde vakjes per besluit kun je ze later eerlijk naast elkaar leggen.",
      "Wie het achteraf uit zijn hoofd opschrijft, maakt zijn verwachting vanzelf netter dan die was."
     ],
     "simpler": [
      "Denk aan een weddenschap met een vriend. Schrijf je vooraf op wat je voorspelt, dan kan niemand later zeggen dat hij het altijd al wist.",
      null
     ],
     "pictures": [
      {
       "id": "perf.rhythm.quarter.row",
       "alt": "Tabel met de vijf vakjes van één besluit: extra controle op lijn 3, 14 april, zes klachten in maart, hoogstens drie verwacht, zes in juni."
      }
     ],
     "example": {
      "kind": "faded",
      "text": "Verzonnen voorbeeld. In de notulen van 8 april staat: “De onderhoudschef zet vanaf mei een extra monteur in de nachtdienst. ’s Nachts wachten machines nu gemiddeld 50 minuten op hulp. Eind juni moet dat onder de 30 zijn.” Op 30 juni is het 35 minuten.",
      "ask": "Maak hier één besluit voor de lijst van, vakje voor vakje. Schrijf het op of zeg het hardop.",
      "reveal": "Besluit: extra monteur in de nachtdienst.\nWanneer en wie: 8 april, onderhoudschef.\nToen bekend: ’s nachts 50 minuten wachten op hulp.\nVerwacht: onder de 30 minuten, eind juni.\nTot nu toe: 35 minuten op 30 juni.\n\nHeb je “bijna gelukt” of “mislukt” opgeschreven? Haal dat weg. Het oordeel is aan het management."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "again",
     "model": {
      "id": "perf.rhythm.quarter.again",
      "after": 0
     },
     "title": "Zouden we het weer doen?",
     "teach": [
      "Per besluit vraagt het management: zouden we dit weer zo besluiten, met wat we toen wisten? De antwoorden: ja, nee, ja maar anders, of nog niet te zeggen, met een datum.\n\nEen goed besluit kan slecht aflopen. Meer daarover in Spreiding en besluiten (Beslissen onder druk).",
      "Neem de controle op lijn 3. Er kwamen evenveel klachten als voorheen. Toch begin je bij april: wat wisten we toen? Daarna pas: wat verwachten we van nog drie maanden?\n\nJij en je projectleider zeggen niet of het besluit goed was. Het management kiest: doorgaan met een datum, anders doen of stoppen."
     ],
     "why": [
      "Oordeel je alleen op de afloop, dan durft niemand meer iets te besluiten dat fout kan gaan.",
      "Zo blijft het een oordeel van wie het besluit nam, en geen rapportcijfer van buiten."
     ],
     "simpler": [
      "Denk aan een paraplu meenemen omdat er regen werd voorspeld. Bleef het daarna de hele dag droog, dan was meenemen nog steeds slim.",
      null
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "goals",
     "title": "Kloppen de doelen nog?",
     "teach": [
      "Loop daarna de doelen langs. Vraag per doel: klopt de reden nog waarom we dit wilden? Een doel dat op iets rustte dat is veranderd, bespreek je openlijk, zoals in “Bijsturen halverwege het jaar”.\n\nKijk je terug op een heel project, dan is dat een andere oefening: Landen (Reflecteren: hansei en de after-action review)."
     ],
     "why": [
      "Een doel dat niemand meer nodig heeft, kost toch elke maand tijd en aandacht."
     ],
     "simpler": [
      "Denk aan sparen voor een auto terwijl je intussen verhuisd bent naar een plek met een station voor de deur. Het sparen loopt, maar is de auto nog wat je wilt?"
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "stop",
     "title": "Wat stopt er?",
     "teach": [
      "Sluit af met wat stopt: een maatregel die niet brengt wat verwacht werd, of een project waarvan de reden weg is. Zeg wie het de mensen vertelt en waar hun tijd heen gaat.\n\nWat er al in gestopt is, is geen reden om door te gaan. Zie Uitvoeren (Bijsturen of stoppen)."
     ],
     "why": [
      "Zonder stoppen komt er elk kwartaal alleen werk bij, en krijgt niets meer genoeg tijd."
     ],
     "simpler": [
      "Denk aan een volle kast. Koop je elke maand iets nieuws en gooi je nooit iets weg, dan vind je op den duur niets meer."
     ],
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Met wat we toen wisten, zouden we het weer doen?”",
   "recall": [
    {
     "q": "Het kwartaal loopt af en er komt een kwartaalreview met de plantmanager. Hij vraagt wat jij daarvoor voorbereidt. Wat is het nuttigst?",
     "options": [
      "De maandpagina’s van het kwartaal achter elkaar in één bundel",
      "Per rood cijfer van het kwartaal een nieuwe maatregel om te kiezen",
      "Een lijst met besluiten die jij zelf voor het volgende kwartaal aanraadt",
      "De besluiten van vorig kwartaal, met wat verwacht werd en wat uitkwam"
     ],
     "answer": "De besluiten van vorig kwartaal, met wat verwacht werd en wat uitkwam",
     "why": "Het kwartaal kijkt of eerdere keuzes werkten. Een bundel of nieuwe maatregelen herhalen de maand, en jouw eigen keuzes horen niet in de plaats van die van het management."
    },
    {
     "kind": "all",
     "q": "Het management besloot tot een extra ploeg. Jij houdt voor de kwartaalreview een lijst bij van zulke besluiten en hoe ze uitpakken. Welke aantekeningen zet je bij dit besluit? Kies alle juiste antwoorden.",
     "options": [
      "“Besloten op 3 april door de plantmanager.”",
      "“Toen bekend: orders boven capaciteit tot en met juni.”",
      "“Achteraf gezien was dit duidelijk een fout.”",
      "“Verwacht: achterstand weg vóór 1 juni.”",
      "“Tot nu toe: achterstand gehalveerd, stand 30 juni.”",
      "“Zelf had ik die tweede ploeg liever niet gezien.”"
     ],
     "answers": [
      "“Besloten op 3 april door de plantmanager.”",
      "“Toen bekend: orders boven capaciteit tot en met juni.”",
      "“Verwacht: achterstand weg vóór 1 juni.”",
      "“Tot nu toe: achterstand gehalveerd, stand 30 juni.”"
     ],
     "why": "Zo’n lijst houdt vast wat besloten is, wat bekend was, wat verwacht werd en wat tot nu toe zichtbaar is. Een oordeel achteraf of jouw voorkeur hoort er niet in."
    },
    {
     "kind": "match",
     "q": "Het management loopt vier besluiten langs. Koppel elke zin aan het antwoord dat erbij hoort op “zouden we het weer doen?”",
     "pairs": [
      [
       "“De leverancier ging failliet. Dat kon niemand weten, en hij was toen de beste keus.”",
       "Ja"
      ],
      [
       "“We wisten in maart al dat die machine weg zou gaan. We hadden er niets meer aan moeten doen.”",
       "Nee"
      ],
      [
       "“Een planner erbij was goed, maar we wisten toen al dat het bij inkoop vastliep.”",
       "Ja, maar anders"
      ],
      [
       "“De nieuwe indeling draait pas twee weken. We kijken op 1 september.”",
       "Nog niet te zeggen"
      ]
     ],
     "why": "Je oordeelt met wat toen bekend was. Een slechte afloop maakt een goede keuze niet fout. Wat je toen al wist en niet gebruikte, telt wel. En nog niet te zeggen mag, met een datum."
    },
    {
     "q": "Het doel “minder spoedorders” was er omdat één klant vaak spoed vroeg. Die klant is in mei vertrokken. Wat stel je voor?",
     "options": [
      "Het doel openlijk opnieuw bekijken, want de reden erachter is weg",
      "Het doel laten staan, want halverwege een jaar verander je niets",
      "Het doel als gehaald afvinken, want de spoed daalt nu vanzelf",
      "Het doel stil vervangen, zodat niemand het als mislukt ziet"
     ],
     "answer": "Het doel openlijk opnieuw bekijken, want de reden erachter is weg",
     "why": "Waar het doel op rustte klopt niet meer. Dan beslist wie het stelde, zichtbaar. Laten staan, afvinken of stil vervangen geeft een vals beeld."
    },
    {
     "q": "Een nieuw planbord kostte weken werk, maar sinds het nieuwe systeem kijkt niemand erop. De teamchef zegt: “Zonde van al dat werk.” Wat zeg je?",
     "options": [
      "“Houd het nog een kwartaal bij, anders was al dat werk voor niets.”",
      "“Dat werk is gedaan. Wat levert het bijhouden nu nog op?”",
      "“Stoppen kan pas als iemand bewijst dat niemand het ooit mist.”",
      "“Zet er iemand op die het mooier maakt, dan kijkt men weer.”"
     ],
     "answer": "“Dat werk is gedaan. Wat levert het bijhouden nu nog op?”",
     "why": "Wat al is gedaan komt niet terug, welke keuze je ook maakt. De vraag gaat over wat het van nu af nog oplevert."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Een team houdt van elk groot besluit vier vakjes bij, zodat het later kan terugkijken. Koppel elke aantekening aan het vakje waarin ze hoort.",
     "pairs": [
      [
       "“Planner extra bij aanvragen, vanaf 1 mei”",
       "Besluit"
      ],
      [
       "“Aanvragen lagen drie weken te wachten”",
       "Toen bekend"
      ],
      [
       "“Wachttijd onder één week vóór 1 juli”",
       "Verwacht"
      ],
      [
       "“Twee weken wachttijd op 30 juni”",
       "Tot nu toe"
      ]
     ],
     "why": "Wat je toen wist staat los van wat je verwachtte, en wat eruit kwam is een stand met een datum."
    },
    {
     "q": "In de kwartaalreview loopt het management eerdere besluiten na. Over één besluit zegt iemand: “Of dat goed was, is nog niet te zeggen.” Wat vraag je dan?",
     "options": [
      "“Zullen we het als goed besluit noteren tot het tegendeel blijkt?”",
      "“Op welke datum kijken we weer, en wat willen we dan zien?”",
      "“Kun je toch ja of nee zeggen, dan kan het besluit van de lijst?”",
      "“Zal ik het besluit weghalen, zodat de lijst kort en leesbaar blijft?”"
     ],
     "answer": "“Op welke datum kijken we weer, en wat willen we dan zien?”",
     "why": "“Nog niet te zeggen” mag, maar met een datum. Zonder datum komt het besluit nooit meer terug, en een ja of nee zonder bewijs is gokken."
    },
    {
     "kind": "all",
     "q": "In de kwartaalreview beslist het management ook waarmee het stopt. Wat zet je daarvoor op tafel? Kies alle juiste antwoorden.",
     "options": [
      "Een maatregel die na een half jaar niet brengt wat verwacht werd",
      "Een maatregel die werkt, maar waar de manager op uitgekeken is",
      "Een weekrapport voor een overleg dat niet meer bestaat",
      "Een doel dat tot nu toe achterloopt op het plan",
      "Een project waarvan de klantvraag is vervallen"
     ],
     "answers": [
      "Een maatregel die na een half jaar niet brengt wat verwacht werd",
      "Een weekrapport voor een overleg dat niet meer bestaat",
      "Een project waarvan de klantvraag is vervallen"
     ],
     "why": "Stoppen past bij werk dat niets oplevert of geen reden meer heeft. Iets wat werkt houd je, en een achterstand vraagt om bijsturen."
    }
   ],
   "situation": {
    "scene": "Verzonnen situatie. Bij een afdeling die facturen verwerkt, is over een week de kwartaalreview. De afdelingsmanager zegt: “Laat gewoon de cijfers zien. Oude besluiten oprakelen voelt als afrekenen.”",
    "ask": "Wat stel je voor, en wat doe je vooraf?",
    "model": "Ik snap dat het niet als afrekenen mag voelen. Daarom kijken we naar wat we toen wisten en verwachtten, niet naar wie er fout zat, en jullie oordelen zelf. Ik maak een korte lijst van de vijf grootste besluiten, mijn projectleider kijkt mee, en jij ziet de lijst eerder dan de rest. Daarna drie vragen: weer doen, kloppen de doelen, wat stopt?",
    "rubric": [
     "Neemt de zorg over afrekenen serieus en zegt hoe je dat voorkomt",
     "Stelt een lijst van besluiten met verwachting en uitkomst voor",
     "Laat het management zelf oordelen en noemt de projectleider"
    ],
    "pushback": {
     "lines": [
      "We hadden niet bij elk besluit opgeschreven wat we verwachtten.",
      "Mijn mensen gaan zich toch aangevallen voelen als hun besluit erbij staat."
     ],
     "model": "Dan zeggen we dat eerlijk bij die regels en verzinnen we niets achteraf. Vanaf nu schrijven we de verwachting erbij. En de lijst gaat over besluiten van het management, met wat er toen bekend was. Staat een naam gevoelig, dan bespreek ik dat vóór het overleg eerst met jou.",
     "rubric": [
      "Gaat eerlijk om met ontbrekende verwachtingen",
      "Verzint niets achteraf en stelt iets voor voor later",
      "Biedt de manager vooraf inzage bij gevoelige punten"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wat een kwartaalreview doet dat een maandreview niet doet.",
   "terms": [
    {
     "term": "Kwartaalreview",
     "def": "Een overleg per drie maanden over de besluiten: wat werd verwacht, wat kwam eruit en wat doen we nu."
    },
    {
     "term": "Besluitenlijst",
     "def": "Een lijst waarin besluiten staan met datum, wie besloot en waarom."
    },
    {
     "term": "Verwachte uitkomst",
     "def": "Wat je dacht dat een besluit zou opleveren, en wanneer je dat zou zien."
    }
   ]
  }
 ]
};

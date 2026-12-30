export default {
 "lessons": [
  {
   "id": "perf.kpis.steer",
   "gist": "Een KPI is een cijfer waar iemand op handelt; voorlopende indicatoren laten zien wat je moet doen, achterlopende meten het resultaat achteraf.",
   "title": "Een paar indicatoren die sturen",
   "pre": [
    {
     "q": "Een fabrieksdirecteur heeft 46 KPI’s (kritieke prestatie-indicatoren, de cijfers waarop een bedrijf stuurt) op één dashboard en bekijkt dat elke maand. Wat is het meest waarschijnlijke effect?",
     "options": [
      "Betere controle, want er wordt geen belangrijk cijfer gemist",
      "Niemand weet waarop te handelen, dus er gebeurt weinig",
      "Snellere besluiten, want de cijfers staan op één dashboard",
      "Betere resultaten, want iedere afdeling voelt zich bekeken"
     ],
     "answer": "Niemand weet waarop te handelen, dus er gebeurt weinig",
     "why": "Mensen kunnen op een handvol cijfers sturen. Bij 46 wordt de aandacht zo verdeeld dat de meeste cijfers alleen gelezen worden."
    }
   ],
   "parts": [
    {
     "id": "steer",
     "title": "Sturen of rapporteren",
     "teach": [
      "Een KPI, kort voor kritieke prestatie-indicator (key performance indicator), is een cijfer waar iemand op handelt. Als niemand iets anders gaat doen wanneer het beweegt, is het voor dat team een rapportagecijfer, geen KPI.\n\nDat een cijfer dagelijks wordt gemeten of uit een groot systeem komt, verandert daar niets aan.",
      "Een vuistregel uit de praktijk, geen wet: een team kan sturen op zo’n drie tot zeven cijfers. Een muur van veertig cijfers wordt vooral gelezen; er wordt weinig op gehandeld.\n\nHoe je die paar uit een lange lijst kiest, leer je op het volgende niveau."
     ],
     "why": [
      "Sturen betekent dat er na het kijken iets anders gebeurt. Blijft het werk zoals het was, dan is het cijfer alleen een bericht.",
      "Aandacht is beperkt. Bij een handvol cijfers weet iedereen wat er speelt; bij tientallen wordt de aandacht te dun verdeeld."
     ],
     "simpler": [
      "Denk aan de weerapp. Zie je regen en pak je een jas, dan doe je iets met wat je leest. Kijk je alleen en blijft je dag hetzelfde, dan was het gewoon nieuws.",
      "Denk aan koken met veel pannen op het vuur. Op een paar kun je letten en bijsturen. Staat het hele fornuis vol, dan brandt er iets aan terwijl je ergens anders kijkt."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "leadlag",
     "title": "Voor en achter, kort",
     "model": {
      "id": "perf.kpis.steer.leadlag",
      "after": 1
     },
     "teach": [
      "Een achterlopende indicator meet het resultaat achteraf, zoals de leverbetrouwbaarheid van vorige maand. Een voorlopende indicator beweegt vóór dat resultaat en laat zien wat je nu kunt doen, zoals materiaal dat twee dagen voor de start klaarligt.\n\nAchterlopend zegt of je gewonnen hebt. Voorlopend laat zien of je op koers ligt.",
      "Bij een netbeheerder lopen verloren klantminuten (minuten zonder stroom, opgeteld over alle klanten) achter. Preventief onderhoud (onderhoud voordat iets kapotgaat) dat op tijd is gedaan, loopt voor.\n\nEen weekcijfer dat je vaak ziet is de planningsrealisatie: het aandeel van de geplande klussen dat in die week klaar is gekomen."
     ],
     "why": [
      "Alleen achteraf meten vertelt je te laat hoe het ging. Een cijfer dat eerder beweegt, geeft nog tijd om iets te doen.",
      "Met voorbeelden uit het werk herken je sneller welke van de twee je voor je hebt. Een weekcijfer alleen zegt dat nog niet."
     ],
     "simpler": [
      "Denk aan afvallen. De weegschaal aan het eind van de maand laat zien wat al gebeurd is. Hoe vaak je deze week beweegt, kun je vandaag nog veranderen.",
      "Denk aan een bakker. Klachten over oud brood hoort hij pas na de verkoop. Of de oven op tijd aanging, weet hij vroeg in de ochtend, als er nog iets te redden valt."
     ],
     "ask": [
      "r0",
      "r3",
      "c0"
     ]
    },
    {
     "id": "pair",
     "title": "Eén cijfer bewaakt het andere",
     "teach": [
      "Eén cijfer in z’n eentje wordt opgedreven ten koste van wat je niet meet. Werk daarom met gekoppelde indicatoren: twee cijfers die elkaar bewaken, zoals output met kwaliteit, snelheid met veiligheid, kosten met service.\n\nZo zie je het als winst op het ene verlies op het andere betekent."
     ],
     "why": [
      "Mensen richten zich op wat geteld wordt. Het tweede cijfer maakt de bijwerking zichtbaar, zodat die niet ongemerkt groeit."
     ],
     "simpler": [
      "Denk aan een bezorger die alleen op snelheid wordt afgerekend. Hij zet pakjes bij de verkeerde deur. Tel je de verkeerde bezorgingen ook, dan loont haasten niet meer."
     ],
     "example": {
      "kind": "worked",
      "text": "Een onderdelenfabrikant krijgt klachten van klanten over late leveringen. De plantmanager wil één KPI op het bord: leverbetrouwbaarheid, in % van de orderregels (één product op één klantorder), gemeld in het maandoverleg.\n\nStap 1: houd leverbetrouwbaarheid als achterlopend resultaat en schrijf op wanneer een regel te laat is. Eén eigenaar: de planningsleider.\n\nStap 2: zet naast leverbetrouwbaarheid een of twee voorlopende cijfers die de teams elke week kunnen bewegen: de planningsnaleving (schedule adherence) op de bottleneck, het aandeel van het geplande werk dat de traagste machine die dag echt deed, en het aandeel orders dat wordt vrijgegeven met al het materiaal op voorraad.\n\nStap 3: zet er first-pass yield naast (op de vloer vaak first time right genoemd), het aandeel stuks dat in één keer goed is zonder herstelwerk, zodat de leverbetrouwbaarheid niet gekocht wordt door onderdelen er snel doorheen te jagen.",
      "split": "Stap 2: zet naast"
     },
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "views",
     "title": "Vier invalshoeken",
     "model": {
      "id": "perf.kpis.steer.views",
      "after": 1
     },
     "teach": [
      "Een bedrijf kan op één punt goed scoren en op een ander achterop raken. Daarom publiceerden Robert Kaplan en David Norton in 1992 de balanced scorecard: een kleine set cijfers die een bedrijfsonderdeel vanuit vier invalshoeken bekijkt, zoals een piloot meerdere meters nodig heeft.\n\nElke invalshoek is een vraag. Klant: hoe zien klanten ons? Interne processen: waarin moeten we uitblinken? Leren en groeien: kunnen we blijven verbeteren en waarde maken? Financieel: hoe zien aandeelhouders ons? In 1992 heette leren en groeien nog innovatie en leren.",
      "Een voorbeeld voor een onderdelenfabrikant met het doel betrouwbaar leveren. Financieel: marge per order. Klant: leverbetrouwbaarheid tegen de gevraagde datum. Interne processen: uitval in de perslijn, dus stuks die weg moeten. Leren en groeien: het aandeel operators dat zelfstandig kan omstellen, dus de pers klaarmaken voor een ander product.\n\nDe cijfers zijn niet nieuw. Nieuw is de vraag: staat er onder elke invalshoek iets? Een invalshoek is een manier van kijken, geen afdeling: interne processen is niet “productie”."
     ],
     "why": [
      "Eén soort cijfer laat één kant zien. Vier vragen dwingen je te kijken naar de kant die langzaam beweegt, zoals vaardigheden.",
      "Kaplan en Norton schreven dat de scorecard helpt te zien of een verbetering op de ene plek ten koste van een andere is gekocht. Dat zie je pas als de plekken naast elkaar staan."
     ],
     "simpler": [
      "Denk aan een bezoek aan de huisarts. Alleen je gewicht meten zegt weinig. Met bloeddruk, bloedwaarden en conditie erbij zie je hoe het met je gaat.",
      "Denk aan een schoolrapport met alleen een cijfer voor rekenen. Je weet dan niet hoe taal, sport of samenwerken gaan. De vier invalshoeken zijn de vakken op het rapport."
     ],
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Dat is een achterlopend cijfer. Wat kan het team deze week bewegen dat laat zien waar het heen gaat?”",
   "recall": [
    {
     "q": "Een fabriek wil weten of orders volgende maand op tijd geleverd gaan worden. Met welk cijfer zie je een probleem al aankomen, voordat er een order te laat is?",
     "hint": "Zoek het cijfer dat al beweegt voordat er iets te laat is.",
     "options": [
      "Leverbetrouwbaarheid in % van de orderregels, over vorige maand",
      "Aantal klantklachten over te late levering, in het vorige kwartaal",
      "Aandeel orders dat start met al het materiaal op voorraad",
      "Omzet per maand uit de orders die geleverd zijn"
     ],
     "answer": "Aandeel orders dat start met al het materiaal op voorraad",
     "why": "Ontbreekt er materiaal bij de start, dan komt de order later waarschijnlijk te laat. Je ziet het dus terwijl je nog iets kunt doen. Zo’n cijfer heet een voorlopende indicator. De andere vertellen pas achteraf wat er is misgegaan."
    },
    {
     "q": "Op een dashboard staan twintig cijfers. De manager wil weten welke daarvan echt KPI’s zijn. Waaraan herken je een KPI?",
     "hint": "Denk aan het verschil tussen een cijfer op een lijst en een cijfer dat stuurt.",
     "options": [
      "Het staat al jaren op het dashboard van de directie",
      "Iemand doet iets als het cijfer verandert",
      "Het cijfer wordt dagelijks gemeten en vastgelegd",
      "Het komt rechtstreeks uit het systeem voor orders"
     ],
     "answer": "Iemand doet iets als het cijfer verandert",
     "why": "Stel dat een cijfer iedere dag netjes op het dashboard komt, maar niemand doet iets als het zakt. Dan heb je er alleen werk aan. Vraag dus bij ieder cijfer: wie doet wat als dit verandert? Is er geen antwoord, dan is het informatie en geen KPI."
    },
    {
     "q": "Een productielijn krijgt een doel voor het aantal stuks per dienst. Waarom zet je daar meteen ook het aantal afgekeurde stuks bij?",
     "options": [
      "Dan staan er meer cijfers op het bord voor het overzicht",
      "Dan zie je het als mensen sneller maar slordiger werken",
      "Dan voldoe je aan de eis van auditors: twee cijfers per team",
      "Dan ziet het bord er evenwichtiger en rustiger uit"
     ],
     "answer": "Dan zie je het als mensen sneller maar slordiger werken",
     "why": "Mensen gaan letten op het cijfer waar je naar vraagt. Telt alleen het aantal, dan is haasten slim, ook als er meer fout gaat. Met het tweede cijfer ernaast valt dat op. Zet daarom naast een cijfer voor hoeveel altijd een cijfer voor hoe goed."
    },
    {
     "q": "Een ploeg bij een netbeheerder plande 240 klussen voor één week, allemaal vastgelegd op de maandag van die week. Op vrijdag waren 180 van die 240 klussen klaar. Wat was de planningsrealisatie van die week (het aandeel geplande klussen dat in die week klaar was), in %?",
     "number": 75,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Deel de klussen die klaar waren door de klussen die voor die week gepland stonden.",
     "why": "180 / 240 = 0,75, dus 75% van de klussen die voor die week gepland stonden, is in die week klaargekomen."
    },
    {
     "q": "Een onderdelenfabrikant volgt winst per kwartaal, klachten over leveringen en omsteltijd op de pers. Onder welke invalshoek van de scorecard staat nog niets?",
     "options": [
      "De invalshoek klant",
      "De invalshoek financieel",
      "De invalshoek interne processen",
      "De invalshoek leren en groeien"
     ],
     "answer": "De invalshoek leren en groeien",
     "why": "Winst is financieel, klachten horen bij de klant en omsteltijd bij de interne processen. Voor leren en groeien, zoals wat mensen kunnen, is er nog geen cijfer."
    }
   ],
   "practice": [
    {
     "q": "Een onderhoudsploeg bij een netbeheerder volgt deze cijfers. Welke meten een resultaat achteraf? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Onderhoudsbeurten die voor deze week zijn ingepland",
      "Storingen in de afgelopen maand",
      "Aandeel klussen met onderdelen klaar vóór vertrek",
      "Verloren klantminuten in het vorige kwartaal",
      "Veiligheidsacties die deze week moeten worden afgerond"
     ],
     "answers": [
      "Storingen in de afgelopen maand",
      "Verloren klantminuten in het vorige kwartaal"
     ],
     "why": "Storingen en verloren klantminuten tellen wat al gebeurd is. De andere drie bewegen eerder en laten zien waar de ploeg deze week iets kan doen."
    },
    {
     "q": "Een teamleider van een servicedesk wil een negentiende cijfer op het teambord, omdat een klant ernaar vroeg. Niemand in het team weet wat ze bij een daling anders zouden doen. Wat raad je aan?",
     "options": [
      "Op het bord met een doelwaarde, zodat het team ziet wanneer het rood is",
      "Niet meer meten, omdat het team er toch niet op handelt",
      "Aan de klant rapporteren en niet op het teambord zetten",
      "Een maand op het bord zetten en kijken wie ernaar vraagt"
     ],
     "answer": "Aan de klant rapporteren en niet op het teambord zetten",
     "why": "De klant wil het weten, dus rapporteren. Maar niemand handelt erop, dus het is geen KPI voor het team. Een doelwaarde maakt een cijfer nog niet tot iets waar iemand mee stuurt."
    },
    {
     "q": "Een team wil een cijfer verbeteren. Je zet er een tweede cijfer naast, om te zien of de winst niet ten koste van iets anders gaat. Welk tweede cijfer hoort bij welk cijfer?",
     "kind": "match",
     "pairs": [
      [
       "Klantgesprekken afgehandeld per uur",
       "Klanten die binnen een week opnieuw bellen"
      ],
      [
       "Klussen afgerond per monteur per dag",
       "Onveilige situaties die bij die klussen zijn gemeld"
      ],
      [
       "Inkoopprijs per onderdeel",
       "Leveringen die te laat of fout binnenkomen"
      ]
     ],
     "why": "Bij elk paar laat het tweede cijfer de schade zien die het eerste kan aanrichten: half geholpen klanten, onveilig haasten of goedkoop en slecht geleverd."
    },
    {
     "q": "Koppel elk cijfer van een onderdelenfabrikant aan de invalshoek van de scorecard.",
     "kind": "match",
     "pairs": [
      [
       "Kosten per geperst onderdeel",
       "Financieel"
      ],
      [
       "Klachten over beschadigde onderdelen",
       "Klant"
      ],
      [
       "Stilstand van de pers door storingen",
       "Interne processen"
      ],
      [
       "Ingevoerde verbeterideeën van operators",
       "Leren en groeien"
      ]
     ],
     "why": "Kosten raken wat de aandeelhouders zien, beschadigde onderdelen merkt de klant, storingen horen bij hoe het werk loopt, en ideeën van operators bij het vermogen om te blijven verbeteren."
    }
   ],
   "situation": {
    "scene": "De regiodirecteur van een netbeheerder vraagt je “één dashboard met al onze KPI’s” te bouwen. Je telt 32 indicatoren in de maandrapportages. Zijn teamleiders zeggen dat het maandoverleg drie uur cijfers voorlezen is.",
    "ask": "Wat stel je hem voor?",
    "model": "Ik zou de 32 in de maandrapportage laten staan, want een deel is verplicht, maar een apart wekelijks teambord voorstellen met vijf cijfers: twee resultaten, zoals verloren klantminuten, en drie voorlopende cijfers die de teams kunnen bewegen, zoals klussen gestart op de geplande dag. Elk met een opgeschreven definitie en één eigenaar. Laten we het zes weken in één team testen en kijken of het overleg korter wordt en de acties duidelijker.",
    "rubric": [
     "Maakt onderscheid tussen cijfers om te rapporteren en cijfers om op te sturen",
     "Stelt een kleine set voor met voor- en achterlopende indicatoren, gedefinieerd en met eigenaar",
     "Stelt een korte test in één team voor voordat het breder gaat"
    ],
    "pushback": {
     "lines": [
      "Alle 32 staan in onze afspraken met de directie en de toezichthouder. Ik kan niet zomaar cijfers schrappen.",
      "En mijn teamleiders willen graag alles zien. Waarom zou minder informatie beter zijn?"
     ],
     "model": "Klopt, er verdwijnt niks: de verplichte cijfers blijven in de maandrapportage. Wat ik voorstel is een apart weekbord met vijf cijfers waar het team op kan handelen, zodat het overleg over acties gaat in plaats van over voorlezen. De volledige rapportage blijft gewoon beschikbaar. Zullen we het zes weken in één team proberen en dan de duur van het overleg en de afgeronde acties vergelijken?",
     "rubric": [
      "Erkent dat de verplichte cijfers moeten blijven",
      "Herhaalt het verschil tussen rapporteren en sturen",
      "Stelt een test van zes weken in één team voor, met een manier om die te beoordelen"
     ]
    }
   },
   "sayIt": "Leg een teamleider in 60 seconden het verschil uit tussen een voorlopende en een achterlopende indicator, met één voorbeeld uit zijn werk.",
   "terms": [
    {
     "term": "KPI",
     "def": "Kritieke prestatie-indicator: een cijfer waar iemand op handelt als het beweegt."
    },
    {
     "term": "Achterlopende indicator",
     "def": "Meet het resultaat achteraf, zoals de leverbetrouwbaarheid van vorige maand."
    },
    {
     "term": "Voorlopende indicator",
     "def": "Beweegt vóór het resultaat en laat zien wat je moet doen, zoals materiaal dat voor de start klaarligt."
    },
    {
     "term": "Gekoppelde indicatoren",
     "def": "Twee cijfers die elkaar bewaken, zoals output en kwaliteit, zodat het ene niet ten koste van het andere omhoog kan."
    },
    {
     "term": "Balanced scorecard",
     "def": "De set cijfers van Kaplan en Norton vanuit vier invalshoeken: financieel, klant, interne processen, en leren en groeien."
    }
   ]
  },
  {
   "id": "perf.kpis.choose",
   "gist": "Houd per team de cijfers over die het kan bewegen, die een beslissing veranderen en een eigenaar hebben.",
   "title": "Kiezen en schrappen",
   "pre": [
    {
     "q": "Een team aan de pers in een fabriek heeft twaalf cijfers op het bord en de teamleider wil er vijf houden. Welke vraag helpt het meest om te kiezen?",
     "options": [
      "Welk cijfer noemt de directie het vaakst in het overleg?",
      "Welk cijfer is het makkelijkst uit het systeem te halen en te tonen?",
      "Bij welk cijfer doet het team iets anders als het beweegt?",
      "Welk cijfer staat al het langst op het bord van het team?"
     ],
     "answer": "Bij welk cijfer doet het team iets anders als het beweegt?",
     "why": "Een cijfer stuurt pas als iemand er iets anders door doet. Hoe vaak de directie het noemt, hoe makkelijk het te meten is en hoe lang het er staat, zegt daar niets over."
    }
   ],
   "parts": [
    {
     "id": "tests",
     "title": "Drie toetsen per cijfer",
     "model": {
      "id": "perf.kpis.choose.tests",
      "after": 1
     },
     "teach": [
      "Op het Basis-niveau leerde je dat een cijfer waar niemand iets mee doet een rapportagecijfer is. Nu ga je kiezen. Een persteam van een onderdelenfabrikant heeft een lange lijst en jij haalt er de paar uit die sturen. Gebruik drie toetsen per cijfer. Eén: kan dit team het deze week bewegen? Twee: verandert er een beslissing als het stijgt of daalt? Drie: staat er een naam bij van iemand die ervoor antwoordt?",
      "Slaagt een cijfer voor alle drie, dan is het een stuurcijfer voor dit team. Zakt het op de eerste toets, dan stuurt iemand anders erop en gaat het naar het rapport. Zakt het op de tweede, dan mist niemand het en kan het weg. Heeft het geen eigenaar, zoek er dan eerst een. De tweede toets past bij het idee van Hubbard (2014): een meting doet ertoe omdat ze een beslissing kan veranderen."
     ],
     "why": [
      "Elke toets dekt een ander gat. Wat het team niet kan bewegen maakt machteloos, wat geen beslissing verandert is ruis, en wat geen eigenaar heeft blijft liggen.",
      "Zo krijgt elk cijfer een plek die past bij wie er iets mee kan. Er gaat geen informatie verloren, ze komt alleen terecht bij degene die ermee kan handelen."
     ],
     "simpler": [
      "Denk aan het dashboard van een auto. De bestuurder let op snelheid en brandstof, niet op de bandenspanning van drie jaar terug. Wat je nu kunt doen, wat een keuze verandert en wie erover gaat: dat zijn de drie vragen.",
      "Denk aan een brief in de verkeerde brievenbus. De informatie is er wel, maar bij de verkeerde buur. Je geeft hem aan degene die ermee aan de slag kan, en gooit hem weg als niemand hem wil."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "twelve",
     "title": "Van twaalf naar vijf",
     "teach": [
      "Sorteer een lange lijst in drie bakjes: sturen, rapporteren en schrappen. Loop elk cijfer langs de drie toetsen en leg het in het bakje dat past. Kijk daarna naar het bakje sturen. Zitten er tien cijfers in, dan was je te soepel: een vuistregel uit de praktijk zegt dat een team op ongeveer drie tot zeven cijfers stuurt. Toets die tien nog eens op de vraag welke echt een andere beslissing geeft."
     ],
     "why": [
      "Een grove sortering in drie bakjes gaat sneller dan elk cijfer apart bespreken en dwingt tot een keuze. Een groot stuurbakje laat zien dat de toetsen te soepel waren toegepast."
     ],
     "simpler": [
      "Denk aan het opruimen van een kast. Je maakt drie stapels: houden, naar zolder en weg. Zit nog bijna alles in de stapel houden, dan ben je niet streng genoeg geweest en begin je opnieuw."
     ],
     "example": {
      "kind": "worked",
      "text": "Het persteam van een onderdelenfabrikant heeft twaalf cijfers op het bord. Elke week gaat een kwartier overleg op aan het voorlezen ervan.\n\nSturen, vijf cijfers: ongeplande stilstand in minuten per dag, eerste-keer-goed in procenten, het aandeel opdrachten dat start met materiaal en gereedschap klaar, naleving van het persprogramma en de wisseltijd per gereedschapswissel. Het team kan ze deze week bewegen, ze veranderen een beslissing en een ploegleider is eigenaar.\n\nRapporteren, vier van de twaalf cijfers: leverbetrouwbaarheid naar de klant, energiegebruik, klachten per kwartaal en omzet. Planning, facilitair en verkoop sturen hierop. Het team ziet ze in het rapport.\n\nSchrappen, drie cijfers: totale draaiuren, aantal overleggen en gemiddelde hallentemperatuur. Niemand doet iets anders als ze bewegen.\n\nVijf stuurcijfers liggen binnen de vuistregel, en het weekoverleg gaat nu over wat er te doen valt.",
      "split": "Rapporteren, vier van"
     },
     "ask": [
      "r1",
      "r4",
      "c1"
     ]
    },
    {
     "id": "retire",
     "title": "Een cijfer met pensioen sturen",
     "teach": [
      "Een cijfer van het bord halen kan op twee manieren. Het gaat naar het rapport als iemand anders het nodig heeft: de directie, een klant, een toezichthouder of de afdeling die het wel kan bewegen. Het gaat weg als niemand er iets mee doet. Stel bij elk cijfer twee vragen: wie leest dit, en wat doet diegene er anders door? Komt er geen antwoord, dan is het cijfer weg.",
      "Houd een korte lijst bij van wat er vertrekt, met de datum, de reden en de naam van de eigenaar. Dan kan iemand die het cijfer mist het terugvinden en weet hij waarom het weg is. Vertel het de eigenaar voordat het bord verandert, niet pas in het overleg. Zo hoort niemand het nieuws van een leeg vakje op de muur."
     ],
     "why": [
      "Zo verlies je geen informatie die iemand echt nodig heeft en haal je wel de ruis weg die niemand gebruikt. De twee vragen laten snel zien welk van de twee het is.",
      "Een lijst met datum en reden haalt de angst weg dat het cijfer voorgoed verdwijnt. Een eigenaar die het van jou hoort voelt zich meegenomen en niet gepasseerd."
     ],
     "simpler": [
      "Denk aan de la met oude kabels. Past een kabel bij een apparaat dat iemand gebruikt, dan gaat hij in de doos bij dat apparaat. Past hij nergens bij, dan gaat hij de prullenbak in.",
      "Denk aan een verhuizing. Je schrijft op in welke doos wat zit, zodat je later weet waar de schaar is. En je vertelt de buren vooraf dat de verhuiswagen komt, in plaats van ze te verrassen."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "no",
     "title": "Wie zegt nee, en waarom",
     "teach": [
      "Stel je wilt een cijfer schrappen en de ploegleider zegt: “Dat hoort erbij.” Ga niet in discussie over de toetsen. Vraag: “Wat doe je anders als dit cijfer stijgt of daalt?” Meestal komt een van drie antwoorden. Het wordt van buiten gevraagd, dan gaat het naar het rapport. Het is voor de zekerheid, dan kan het van het bord met een weg terug. Of er komt geen antwoord: dan stuurt het niet, en gaat het naar het rapport als iemand anders het leest, of anders weg.",
      "Bij twijfel werkt een proef vaak goed, al is het niet de enige weg: bijvoorbeeld zes weken van het bord, nog wel in het rapport, en daarna kijken of iemand het mist. Zo is het besluit niet onomkeerbaar. Dit gaat over het bord van één team en één ploegleider. Hoe je een heel bord van een directeur opruimt, met eigenaars die zichtbaarheid verliezen, leer je op het Expert-niveau."
     ],
     "why": [
      "Een vraag naar wat iemand anders gaat doen haalt het gesprek weg van smaak en brengt het bij gedrag. Het antwoord laat zien of een cijfer stuurt, wordt gevraagd of niets doet.",
      "Een proef maakt het besluit klein en terug te draaien, en laat de ploegleider zelf zien of hij het cijfer mist. Zelf ervaren overtuigt meer dan een argument."
     ],
     "simpler": [
      "Denk aan een collega die zegt dat de oude printer moet blijven staan. Je vraagt niet of hij nodig is, maar wie hem vorige maand gebruikte. Een naam of een lege plek geeft het antwoord.",
      "Denk aan een proefabonnement. Je zegt niet voorgoed op, je probeert een tijd zonder en kijkt of je het mist. Mis je niets, dan zeg je op. Mis je iets, dan zet je het terug."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort in de fabriek: “Elk cijfer op dat bord heeft ooit iemand gevraagd. Welk wil je dan weghalen?”",
   "recall": [
    {
     "q": "Een team aan de pers in een fabriek krijgt het cijfer “leverbetrouwbaarheid naar de klant, % per maand”. De afdelingen planning en transport bepalen het grootste deel ervan. Wat doe je met dit cijfer voor het teambord?",
     "options": [
      "Op het bord houden, want het raakt direct de klant",
      "Naar het rapport, want het team beweegt het niet",
      "Schrappen, want het team is er geen eigenaar van",
      "Op het bord houden en planning als eigenaar noemen"
     ],
     "answer": "Naar het rapport, want het team beweegt het niet",
     "why": "Het team kan dit cijfer niet bewegen: planning en transport sturen erop. In het rapport blijft het zichtbaar voor het team. Op het bord laten maakt het team verantwoordelijk voor iets waar het geen grip op heeft."
    },
    {
     "q": "Uit twaalf cijfers van een teambord heb je er tien gekozen als cijfers om op te sturen. Dat is te veel om in een weekoverleg echt te volgen. Wat is de verstandigste vervolgstap?",
     "options": [
      "De tien houden, want ze kwamen door je eerste selectie",
      "Er nog twee bij zoeken die het team kan bewegen",
      "Het bord in tweeën splitsen met vijf cijfers per bord",
      "Strenger kiezen: welk cijfer geeft echt een andere beslissing?"
     ],
     "answer": "Strenger kiezen: welk cijfer geeft echt een andere beslissing?",
     "why": "Tien cijfers om op te sturen is veel voor één team: je hebt waarschijnlijk te soepel gekozen. Strenger kijken bij welk cijfer iemand echt iets anders beslist, scherpt de keuze. Splitsen verbergt het probleem, en er nog bij zoeken maakt het erger."
    },
    {
     "q": "Het cijfer “energiegebruik per maand” staat op het bord van het team aan de pers. De afdeling facilitair rapporteert het al aan de directie en het team kan het niet bewegen. Wat doe je ermee?",
     "options": [
      "Van het bord naar het rapport, waar de directie het leest",
      "Van het bord én uit het rapport schrappen, want het team mist het niet",
      "Op het bord laten en facilitair als eigenaar van het cijfer noemen",
      "Op het bord laten, met een streefwaarde en een eigenaar erbij"
     ],
     "answer": "Van het bord naar het rapport, waar de directie het leest",
     "why": "Iemand anders heeft dit cijfer nodig, dus het gaat naar het rapport en niet weg. Een streefwaarde of andere eigenaar verandert niet dat het team het niet kan bewegen."
    },
    {
     "kind": "best",
     "q": "De ploegleider wil het cijfer “aantal overleggen per maand” op het teambord houden: “Het hoort erbij.” Wat is de beste reactie?",
     "options": [
      "Uitleggen dat het cijfer niet aan de eisen voor het bord voldoet",
      "Vragen wat hij anders doet als het cijfer stijgt of daalt",
      "Zes weken van het bord halen en kijken of iemand het mist",
      "Het cijfer laten staan en een ander cijfer schrappen"
     ],
     "answer": "Vragen wat hij anders doet als het cijfer stijgt of daalt",
     "close": "Zes weken van het bord halen en kijken of iemand het mist",
     "why": "De vraag laat hem zelf zien of er een beslissing aan dit cijfer hangt, zonder strijd over regels. De proef van zes weken is bijna even goed en wint als hij bij zijn standpunt blijft."
    },
    {
     "q": "Een goed cijfer voor een team: het team kan het deze week bewegen, er hangt een beslissing aan en iemand is eigenaar. De ploegleider van het team aan de pers is eigenaar. Welk cijfer voldoet?",
     "options": [
      "Ongeplande stilstand van de pers per dag",
      "Klachten van klanten over de fabriek per kwartaal",
      "Omzet van de fabriek in euro per maand",
      "Totale draaiuren van de pers per maand"
     ],
     "answer": "Ongeplande stilstand van de pers per dag",
     "why": "Het team kan stilstand deze week bewegen, er hangt een beslissing aan en de ploegleider is eigenaar. Klachten en omzet worden door anderen bestuurd, en draaiuren veranderen niets aan wat iemand doet."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je bekijkt per cijfer of het op het teambord hoort. Bij sommige cijfers ontbreekt iets. Wat doe je in elke situatie met het cijfer?",
     "pairs": [
      [
       "Het team kan het niet bewegen, maar een andere afdeling stuurt erop",
       "Naar het rapport"
      ],
      [
       "Niemand, binnen of buiten het team, beslist erdoor iets anders",
       "Schrappen"
      ],
      [
       "Er staat geen naam bij",
       "Eerst een eigenaar zoeken"
      ],
      [
       "Geen van die drie dingen ontbreekt",
       "Houden als stuurcijfer"
      ]
     ],
     "why": "Kan het team het niet bewegen, dan stuurt iemand anders erop en gaat het naar het rapport. Verandert er geen beslissing, dan kan het weg. Zonder naam kijkt niemand ernaar, dus eerst een eigenaar. Is alles in orde, dan kan het team erop sturen."
    },
    {
     "kind": "all",
     "lintOk": "select-all: elke optie wordt apart beoordeeld, de woorden verschillen met opzet",
     "q": "Het team aan de pers in een fabriek krijgt nog zes cijfers. Op welke ervan kan het team zelf sturen? Kies alle juiste antwoorden.",
     "options": [
      "Aandeel opdrachten dat start met materiaal klaar",
      "Omzet per kwartaal",
      "Uitval van de pers in procenten per dienst",
      "Aantal klachten van klanten per jaar",
      "Gemiddelde temperatuur in de hal",
      "Energiegebruik van de fabriek per maand"
     ],
     "answers": [
      "Aandeel opdrachten dat start met materiaal klaar",
      "Uitval van de pers in procenten per dienst"
     ],
     "why": "Het team kan het materiaal voor de start en de uitval deze week bewegen en er hangt een beslissing aan. Omzet, klachten en energie worden elders bestuurd, de hallentemperatuur verandert geen beslissing."
    },
    {
     "kind": "order",
     "q": "Je haalt een cijfer van het bord. Zet de stappen in de juiste volgorde.",
     "items": [
      "Vraag wie het leest en wat die er anders door doet",
      "Besluit: naar het rapport of weg",
      "Vertel het de eigenaar voordat het bord verandert",
      "Haal het van het bord en zet het op de lijst van wat vertrok"
     ],
     "why": "Eerst weet je wie het gebruikt, daarna kies je de bestemming, dan hoort de eigenaar het van jou en pas daarna verandert het bord, met een notitie zodat het terug te vinden is."
    }
   ],
   "situation": {
    "scene": "Je zit bij een netbeheerder en helpt het team dat nieuwe aansluitingen plant. Het bord heeft veertien cijfers, van aantal aanvragen tot klanttevredenheid per jaar. De teamleider zegt dat het weekoverleg half aan het voorlezen ervan opgaat.",
    "ask": "Hoe kom je met het team tot een korter bord?",
    "model": "Ik loop met de teamleider de veertien cijfers langs met drie vragen: kan het team het deze week bewegen, verandert er een beslissing en staat er een naam bij? Wat slaagt blijft op het bord, ik denk aan vijf of zes. Wat een ander bestuurt of wat verplicht is, gaat naar het rapport. De rest halen we weg, met een lijst van wat er vertrok en waarom. Eerst praat ik met de eigenaars, dan volgt het overleg.",
    "rubric": [
     "Gebruikt de drie toetsen om te sorteren in sturen, rapporteren en schrappen",
     "Houdt een klein aantal stuurcijfers over, elk met een naam erbij",
     "Legt vast wat vertrekt en praat eerst met de eigenaars"
    ],
    "pushback": {
     "lines": [
      "“De regiomanager vraagt naar klanttevredenheid. Haal je die weg, dan krijg ik daar vragen over.”",
      "“Het materiaalcijfer is van de inkoop, niet van ons. Maar staat het niet op ons bord, dan let niemand er meer op.”"
     ],
     "model": "“Klanttevredenheid verdwijnt niet. Hij gaat naar het rapport, omdat het team er deze week niets aan kan doen, en daar kun je hem aan de regiomanager laten zien. Voor het materiaalcijfer vraag ik bij de inkoop wie erop handelt; wij zien het in het rapport. Raakt een tekort jullie week, dan spreken we af dat die persoon het in het weekoverleg meldt.”",
     "rubric": [
      "Zegt waar het cijfer heen gaat in plaats van dat het verdwijnt",
      "Koppelt de keuze aan wat het team deze week kan bewegen",
      "Zorgt voor een naam bij het cijfer dat een ander bestuurt"
     ]
    }
   },
   "sayIt": "Leg een ploegleider in 60 seconden uit hoe je uit twaalf cijfers de paar kiest waar het team op stuurt.",
   "terms": [
    {
     "term": "Stuurcijfer",
     "def": "Een cijfer dat slaagt voor de drie toetsen: het team kan het bewegen, het verandert een beslissing en het heeft een eigenaar."
    },
    {
     "term": "Rapportagecijfer",
     "def": "Een cijfer dat iemand anders nodig heeft of bestuurt; het team ziet het in het rapport, maar stuurt er niet op."
    },
    {
     "term": "Drie toetsen",
     "def": "Kan het team het deze week bewegen, verandert er een beslissing, en staat er een naam bij?"
    }
   ]
  },
  {
   "id": "perf.kpis.basket",
   "gist": "Beslis over de set, niet over één cijfer: geef elk duwcijfer een bewaker en laat de sets per niveau op elkaar aansluiten.",
   "title": "Een set die zichzelf bewaakt",
   "pre": [
    {
     "q": "Een fabrieksdirecteur heeft tien teams die elk heel ander werk doen. Hij wil dat ze allemaal dezelfde set van vijf cijfers krijgen. Wat is het grootste risico van die keuze?",
     "options": [
      "De teams zijn onderling moeilijker te vergelijken",
      "De sets groeien snel weer uit tot een lang bord",
      "Teams gaan een cijfer met dezelfde naam anders tellen",
      "Teams sturen op cijfers die ze niet kunnen bewegen"
     ],
     "answer": "Teams sturen op cijfers die ze niet kunnen bewegen",
     "why": "Een standaardset past niet bij elk team, dus een deel van de cijfers ligt buiten wat het team bewegen kan. Vergelijken wordt juist makkelijker, en uitgroeien en eigen telwijzen zijn de risico’s van lokale sets."
    }
   ],
   "parts": [
    {
     "id": "guard",
     "title": "Elk duwcijfer een bewaker",
     "model": {
      "id": "perf.kpis.basket.guard",
      "after": 1
     },
     "teach": [
      "Een cijfer waar een team op wordt gestuurd noem je een duwcijfer: het trekt het werk één kant op. Stel bij elk duwcijfer de vraag: hoe verbeter ik dit cijfer zonder het werk te verbeteren? Bij stuks per uur is dat sneller werken met meer uitval. Het cijfer dat dat laat zien is de bewaker. Vaste paren zijn output met kwaliteit, snelheid met veiligheid en kosten met service. Je kiest de bewaker dus bij het duwcijfer, niet andersom.",
      "Een bewaker is betrouwbaarder als iemand anders hem meet dan wie op het duwcijfer wordt beoordeeld: laat de volgende stap of de kwaliteitsdienst de uitval tellen. Spreek ook vooraf af wat rood bij de bewaker betekent: een groen duwcijfer met een rode bewaker telt niet als groen. In een project heet dit een tegenmaat (Projecten, Meten). Op een teambord blijft hij staan en heeft hij een eigenaar."
     ],
     "why": [
      "Een duwcijfer kan op twee manieren groen worden: door beter werk of door iets weg te duwen. De bewaker laat zien welke van de twee het is.",
      "Wie op het duwcijfer wordt beoordeeld heeft belang bij een mooie bewaker. En zonder afspraak over rood verliest de bewaker het van het duwcijfer zodra het druk wordt."
     ],
     "simpler": [
      "Denk aan een leerling die een toets zo snel mogelijk wil afmaken. Snel klaar zegt niets zolang niemand de fouten telt. Het aantal fouten bewaakt de snelheid.",
      "Denk aan een kok die zelf beoordeelt of zijn eten mooi genoeg is. Een gast aan tafel oordeelt eerlijker. En afspreken wat er gebeurt als de gast klaagt, voorkomt discussie achteraf."
     ],
     "ask": [
      "r0",
      "r1",
      "c0"
     ]
    },
    {
     "id": "levels",
     "title": "Een set per niveau",
     "teach": [
      "Een directeur, een regiomanager en een team hebben elk een eigen set. De directeur van een netbeheerder let op verloren klantminuten. De regiomanager let op het aandeel storingen dat binnen de afgesproken hersteltijd is opgelost. Het team let op wat het deze week kan bewegen. Elke set bevat dus andere cijfers, geen dezelfde cijfers in kleiner formaat.",
      "De sets sluiten toch op elkaar aan. Elk teamcijfer verklaart een deel van het cijfer erboven. De storingsploeg let op de tijd tot de eerste monteur ter plaatse, met herhaalstoringen binnen dertig dagen als bewaker. De planning let op afspraken uitgevoerd op de geplande dag en de onderhoudsploeg op preventief onderhoud op tijd. Zo loopt er een lijn van team naar directeur. Hoe doelen langs die lijn doorlopen, leer je in de les Van fabrieksdoel naar teamdoel van de module Doelen en targets."
     ],
     "why": [
      "Een directeur beslist over de hele regio en een team over de komende week. Elk niveau heeft dus cijfers nodig die bij zijn eigen beslissingen passen.",
      "Een teamcijfer dat niets met het cijfer erboven te maken heeft kan groen zijn terwijl het doel niet beweegt. Aansluiting laat zien of het werk van het team meetelt."
     ],
     "simpler": [
      "Denk aan een bus met een chauffeur, een wegbeheerder en een reiziger. De reiziger kijkt naar de aankomsttijd, de chauffeur naar de weg voor zich. Ze hebben andere cijfers nodig en zitten toch in dezelfde reis.",
      "Denk aan een estafette. Elke loper rent een eigen stuk, maar de stukken tellen op tot de eindtijd. Een loper die ergens anders rent, helpt het team niet."
     ],
     "pictures": [
      {
       "id": "perf.kpis.basket.levels",
       "alt": "Boom met bovenaan verloren klantminuten en eronder drie teams, elk met hun eigen cijfers: storingsploeg, planning en onderhoudsploeg."
      }
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "standard",
     "title": "Standaard of lokaal",
     "model": {
      "id": "perf.kpis.basket.standard",
      "after": 1
     },
     "teach": [
      "Een standaardset voor alle teams maakt vergelijken en optellen makkelijk, en je bouwt hem maar één keer. Het nadeel: een team kan sturen op cijfers die het niet kan bewegen en voelt ze niet als eigen. Een lokale set is eigen en beweegbaar, maar je legt de teams niet naast elkaar en de sets groeien weer uit tot een lang bord. Je kiest dus tussen vergelijkbaar en van het team zelf.",
      "Een gebruikelijke middenweg: een kleine gemeenschappelijke kern van twee of drie cijfers voor de vergelijking, en daarnaast een paar lokale cijfers met hun bewakers. Vraag eerst wat het bord erboven nodig heeft om op te tellen en wat het team zelf kan bewegen. Wat optelbaar moet zijn wordt kern. De rest mag lokaal."
     ],
     "why": [
      "De keuze is een ruil, geen goed of fout. Wie meer vergelijkbaarheid wil, geeft eigenaarschap op, en andersom.",
      "Een kleine kern geeft de directeur wat hij nodig heeft om te vergelijken en laat de teams ruimte voor wat zij echt bewegen. Je scheidt de twee wensen in plaats van er één te kiezen."
     ],
     "simpler": [
      "Denk aan een landelijke toets op school. Daarmee vergelijk je scholen, maar hij zegt weinig over wat een klas deze week moet leren. Een leraar heeft ook eigen opdrachten nodig.",
      "Denk aan een basisuitrusting voor wandelaars: kaart, water, jas. Daarbovenop pakt iedereen mee wat zijn eigen route nodig heeft. Zo zijn de groepen vergelijkbaar en toch voorbereid."
     ],
     "example": {
      "kind": "faded",
      "text": "Een netbeheerder heeft drie storingsteams in drie regio’s. Elke regio heeft een eigen set van acht tot twaalf cijfers. De regionale directeur wil één standaardset van vijf cijfers, zodat hij de teams kan vergelijken. De teams zeggen dat drie van de vijf door de netbouw en de klantmix worden bepaald en dat zij er niets aan kunnen doen.",
      "ask": "Welke set stel je voor, en wat doe je met de bewakers?",
      "reveal": "Stel een kern van twee voor die optelbaar is en die het team zelf kan beïnvloeden, bijvoorbeeld het aandeel storingen binnen de hersteltijd en de tijd tot de eerste monteur ter plaatse. Voeg per team twee of drie lokale cijfers toe die het team kan bewegen, elk met een bewaker zoals herhaalstoringen. De drie cijfers die de netbouw bepaalt gaan naar het rapport van de directeur. Spreek af wie de kern mag wijzigen en kijk na een kwartaal of de teams er iets mee doen."
     },
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "test",
     "title": "Hoe je een set toetst",
     "model": {
      "id": "perf.kpis.basket.test",
      "after": 1
     },
     "teach": [
      "Neely, Gregory en Platts (1995) bekijken een meetsysteem op drie niveaus: de losse maat, de set als geheel en hoe die set past bij de omgeving waarin hij werkt. Een lijst goede losse cijfers is dus nog geen goede set. Toets de set zelf. Eén: kan het team alles groen krijgen terwijl het doel erboven niet beweegt? Dan mist er een cijfer. Twee: kan een duwcijfer verbeteren zonder dat een bewaker het merkt? Dan mist er een bewaker.",
      "Drie: wordt een beslissing slechter als je een cijfer weghaalt? Zo niet, dan kan het weg. Doe deze toetsen na een kwartaal opnieuw, want teams leren een set te bespelen. Hoe dat bespelen werkt, staat in de les Als het cijfer het doel wordt van de module Gedrag en prikkels. Een toets die je één keer doet, houdt niet lang stand."
     ],
     "why": [
      "Een set kan uit goede cijfers bestaan en toch het verkeerde laten zien. Alleen de set als geheel beantwoordt de vraag of het team het goede doet.",
      "Teams leren snel welke cijfers tellen en passen hun werk daarop aan. Een set die vandaag klopt kan over een kwartaal gaten hebben."
     ],
     "simpler": [
      "Denk aan een boodschappenlijst waar alles op staat wat je wilde kopen, maar waar geen avondeten uit komt. Elk product is goed, maar de lijst als geheel niet. Kijk dus naar de lijst, niet naar elk product apart.",
      "Denk aan een lesrooster dat vorig jaar klopte. Dit jaar zijn de lessen verschoven en zitten er ineens gaten in. Kijk er daarom elk seizoen opnieuw naar."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in het overleg: “Eén set voor alle teams, dan kan ik ze naast elkaar leggen.”",
   "recall": [
    {
     "q": "Het planningsteam van een netbeheerder stuurt op “afspraken uitgevoerd per week” en de teamleider wil dat cijfer nog hoger. Je wilt zien of dat ten koste van iets gaat. Welk tweede cijfer zet je ernaast?",
     "options": [
      "Het aantal afspraken dat voor volgende week is ingepland",
      "De gemiddelde reistijd van de monteurs per afspraak",
      "Het aantal herbezoeken omdat het werk niet af was",
      "Het aantal monteurs dat in dienst is"
     ],
     "answer": "Het aantal herbezoeken omdat het werk niet af was",
     "why": "Meer afspraken uitvoeren kan ten koste gaan van afgemaakt werk, en herbezoeken laten dat zien. Reistijd en aantal monteurs zeggen daar niets over. Zo’n tweede cijfer heet een bewaker."
    },
    {
     "q": "Een team aan de pers wordt beoordeeld op stuks per uur. Als controlecijfer tegen slordig werk staat de uitval ernaast, de afgekeurde stuks in procenten. De operators tellen die uitval zelf. Wat is hier het probleem?",
     "hint": "Kijk wie wat telt, en wie daar belang bij heeft.",
     "options": [
      "Wie op stuks per uur wordt beoordeeld, telt zelf het controlecijfer",
      "Uitval is een te laat cijfer om er in dezelfde week mee te sturen",
      "Een controlecijfer moet een gemiddelde zijn en geen percentage per dienst",
      "Twee cijfers voor één team zijn te veel om in een weekoverleg te volgen"
     ],
     "answer": "Wie op stuks per uur wordt beoordeeld, telt zelf het controlecijfer",
     "why": "Zolang de operators zelf de uitval tellen, kan die er mooier uitzien dan het werk is. Een andere teller, zoals de kwaliteitsdienst, lost dat op. Zo’n controlecijfer heet een bewaker, en dat is juist nodig."
    },
    {
     "kind": "best",
     "q": "De regionale directeur stuurt op verloren klantminuten: de minuten dat klanten zonder stroom zitten. Het storingsteam wil precies dat ene cijfer overnemen, zodat iedereen dezelfde taal spreekt. Welk antwoord is het beste?",
     "options": [
      "Hetzelfde cijfer nemen, zodat team en directeur dezelfde taal spreken",
      "Een eigen teamcijfer kiezen dat klantminuten verklaart, met een controlecijfer",
      "Het team een vrij cijfer laten kiezen dat het zelf prettig vindt",
      "Klantminuten per ploeg uitsplitsen en de ploegleiders erop beoordelen"
     ],
     "answer": "Een eigen teamcijfer kiezen dat klantminuten verklaart, met een controlecijfer",
     "close": "Hetzelfde cijfer nemen, zodat team en directeur dezelfde taal spreken",
     "why": "Klantminuten hangen af van weer, netbouw en andere ploegen. Een teamcijfer zoals de tijd tot de eerste monteur ter plaatse beweegt het team wel en verklaart een deel. Het gedeelde cijfer wint als het team klein is en de klantminuten grotendeels zelf bepaalt."
    },
    {
     "q": "Vier regio’s van een netbeheerder willen een eigen set. De directeur wil kunnen vergelijken, maar de regio’s verschillen sterk in netaard en klantmix. Welke aanpak past het best?",
     "options": [
      "Eén standaardset voor de regio’s, want vergelijken is het belangrijkste",
      "Een eigen set per regio; de directeur vergelijkt zelf achteraf",
      "Eerst een jaar dezelfde set voor de regio’s en dan pas eigen cijfers",
      "Een kleine kern om te vergelijken en per regio een paar eigen cijfers"
     ],
     "answer": "Een kleine kern om te vergelijken en per regio een paar eigen cijfers",
     "why": "De kern geeft de directeur zijn vergelijking en de eigen cijfers houden de regio’s eigenaar van wat ze kunnen bewegen. Een standaardset negeert de verschillen, een volledig eigen set maakt vergelijken onmogelijk."
    },
    {
     "q": "Een team haalt vier weken op rij groen op al zijn cijfers, maar het doel van de regio komt geen stap dichterbij. Wat is je eerste conclusie over de cijfers van het team?",
     "options": [
      "Het team werkt waarschijnlijk niet hard genoeg om het te halen",
      "De regio moet voor dit jaar een lager doel krijgen",
      "Er ontbreekt een cijfer dat het doel van de regio echt beweegt",
      "De grenzen voor groen zijn te streng gekozen voor dit team"
     ],
     "answer": "Er ontbreekt een cijfer dat het doel van de regio echt beweegt",
     "why": "Alles groen terwijl het doel van de regio stilstaat, betekent dat het team de verkeerde dingen meet. Meer inspanning, een lager doel of andere grenzen dichten dat gat niet."
    }
   ],
   "practice": [
    {
     "kind": "order",
     "q": "Een team duwt hard op één cijfer. Je kiest er een tweede cijfer bij dat laat zien of dat verkeerd uitpakt. Zet de stappen in de juiste volgorde.",
     "items": [
      "Kies het cijfer waar het team op gaat duwen",
      "Vraag hoe dat cijfer kan verbeteren zonder beter werk",
      "Kies een tweede cijfer waaraan je dat kunt zien",
      "Laat iemand buiten het team dat tweede cijfer meten",
      "Spreek met die persoon af wanneer de uitkomst op rood staat"
     ],
     "why": "Eerst het cijfer waar je op duwt, dan de vraag hoe het verkeerd kan verbeteren, dan het tweede cijfer dat dat laat zien, de bewaker. Daarna de onafhankelijke teller en tot slot de regel voor rood."
    },
    {
     "kind": "match",
     "q": "Koppel elk niveau aan een cijfer dat erbij past.",
     "pairs": [
      [
       "Directeur van de netbeheerder",
       "Verloren klantminuten per jaar"
      ],
      [
       "Regiomanager",
       "Aandeel storingen binnen de afgesproken hersteltijd"
      ],
      [
       "Storingsploeg",
       "Tijd tot de eerste monteur ter plaatse"
      ]
     ],
     "why": "Elk niveau stuurt op het cijfer dat bij zijn beslissingen past, en elk cijfer verklaart een deel van het cijfer erboven."
    },
    {
     "kind": "all",
     "q": "Je overweegt een gemeenschappelijke kern: een paar cijfers die elk team op dezelfde manier meet. Welke redenen pleiten daarvoor? Kies alle juiste antwoorden.",
     "options": [
      "De directie wil teams naast elkaar kunnen leggen",
      "Een standaardcijfer voelt voor een team sterker als eigen",
      "Het cijfer moet naar het niveau erboven kunnen worden opgeteld",
      "Met een kern heeft een team geen eigen controlecijfer meer nodig",
      "Eén vaste definitie maakt discussie over wat telt kleiner"
     ],
     "answers": [
      "De directie wil teams naast elkaar kunnen leggen",
      "Het cijfer moet naar het niveau erboven kunnen worden opgeteld",
      "Eén vaste definitie maakt discussie over wat telt kleiner"
     ],
     "why": "Vergelijken, optellen en een gedeelde definitie zijn redenen voor een kern. Eigenaarschap is juist een voordeel van lokale cijfers, en een controlecijfer blijft nodig zodra een team op een cijfer duwt."
    }
   ],
   "situation": {
    "scene": "Je bent adviseur bij een onderdelenfabrikant. De persen en de lakstraat hebben elk een eigen bord. De fabrieksdirecteur wil dat beide borden dezelfde zes cijfers tonen, zodat hij ze kan vergelijken. De ploegleiders zeggen dat drie van de zes niet door hen worden bewogen.",
    "ask": "Wat stel je voor?",
    "model": "Ik stel een kern van twee cijfers voor die beide teams kunnen bewegen en die de directeur kan optellen, zoals eerste-keer-goed en naleving van het productieprogramma. Daarnaast krijgt elk team twee of drie eigen cijfers, elk met een bewaker die iemand buiten het team meet. De drie cijfers die de teams niet bewegen gaan naar het rapport. Na een kwartaal toetsen we of de set nog klopt.",
    "rubric": [
     "Kiest een kleine gemeenschappelijke kern voor de vergelijking",
     "Geeft elk duwcijfer een onafhankelijk gemeten bewaker",
     "Zet cijfers die het team niet beweegt in het rapport en plant na een kwartaal een toets"
    ],
    "pushback": {
     "lines": [
      "“Met eigen cijfers per team kan ik de persen en de lakstraat niet naast elkaar leggen.”",
      "“Iemand anders laten meten kost extra werk. Laat de ploeg gewoon zelf de uitval tellen.”"
     ],
     "model": "“Vergelijken kan op de kern: die twee cijfers zijn voor beide teams gelijk. De eigen cijfers zijn om te sturen, niet voor een ranglijst. Wie op een cijfer wordt beoordeeld en zelf de bewaker telt, kan die mooier maken dan het werk is. Het tellen door een ander kan klein blijven, bijvoorbeeld wat de volgende stap afkeurt.”",
     "rubric": [
      "Wijst de kern aan als plek om te vergelijken",
      "Legt uit waarom iemand anders de bewaker meet",
      "Houdt het extra werk klein met een telling die goed te doen is"
     ]
    }
   },
   "sayIt": "Leg een fabrieksdirecteur in 60 seconden uit waarom een team twee cijfers nodig heeft in plaats van één, en wie het tweede meet.",
   "terms": [
    {
     "term": "Duwcijfer",
     "def": "Een cijfer waar een team op wordt gestuurd en dat het werk één kant op trekt."
    },
    {
     "term": "Bewaker",
     "def": "Het cijfer dat laat zien of een duwcijfer is verbeterd ten koste van iets anders, gemeten door iemand anders dan wie op het duwcijfer wordt beoordeeld."
    },
    {
     "term": "Gemeenschappelijke kern",
     "def": "Een paar cijfers die alle teams delen, zodat ze vergelijkbaar en optelbaar zijn; daarnaast mogen teams lokale cijfers kiezen."
    }
   ]
  },
  {
   "id": "perf.kpis.prune",
   "gist": "Schrappen is politiek: elk cijfer heeft een eigenaar die zichtbaarheid verliest, dus begin met de vraag wat er gebeurde toen het rood werd.",
   "title": "Een geërfd bord van 46 cijfers",
   "pre": [
    {
     "q": "Een nieuwe manager wil een bord van 46 cijfers terugbrengen tot negen. Waar loopt ze waarschijnlijk het meest tegenaan?",
     "options": [
      "Mensen voelen dat hun eigen werk minder zichtbaar wordt",
      "De cijfers zijn lastig uit het systeem te halen",
      "Ze heeft te weinig data om de goede negen te kiezen",
      "De directie wil een nieuw dashboard en geen kortere lijst"
     ],
     "answer": "Mensen voelen dat hun eigen werk minder zichtbaar wordt",
     "why": "Een cijfer is ook een stukje status voor zijn eigenaar. Weerstand gaat daarom vaak over zichtbaarheid en erkenning, niet over techniek."
    }
   ],
   "parts": [
    {
     "id": "grow",
     "title": "Waarom borden groeien",
     "teach": [
      "Borden groeien omdat toevoegen goedkoop is en weghalen riskant voelt. Na een incident komt er een cijfer bij, na een nieuwe manager nog een, een nieuw systeem levert er tientallen gratis op en een toezichthouder eist er een paar. Elk cijfer kreeg een goede reden op het moment dat het kwam. Niemand krijgt de taak het geheel kleiner te maken.",
      "Daarom is de eerste vraag van een senior bij een geërfd bord niet “wat kan weg?” maar “wie gaat over het bord als geheel?” Meestal is het antwoord: niemand. Spreek eerst af wie bordbeheerder is: één naam, die ook de grens op het aantal cijfers bewaakt. Zonder die afspraak groeit het bord na jouw schoonmaak weer aan."
     ],
     "why": [
      "Toevoegen kost niets en geeft het gevoel van controle, weghalen kan een gemiste waarschuwing worden. Dat verschil in risico duwt een bord steeds één kant op.",
      "Wie het geheel niet beheert kan niets wegnemen zonder dat iemand zich overvallen voelt. Een beheerder met een grens maakt een schoonmaak blijvend."
     ],
     "simpler": [
      "Denk aan een zolder. Iets erop zetten kost een minuut. Iets eraf halen kost een middag en de angst dat je het morgen nodig hebt. Daarom loopt hij vol.",
      "Denk aan een gedeelde koelkast op kantoor. Niemand ruimt hem op omdat niemand erover gaat. Pas als iemand die taak krijgt, blijft hij schoon."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "question",
     "title": "De vraag bij elk cijfer",
     "teach": [
      "Stel bij elk cijfer de schrapvraag: “Toen dit cijfer de vorige keer rood werd, wat deed iemand toen?” Noemt de eigenaar een actie met een naam, dan stuurt het cijfer en blijft het. Zegt hij dat het besproken is, dan is het een rapportagecijfer: het houdt mensen op de hoogte maar stuurt niets. Weet niemand het, dan is het een kandidaat om te schrappen.",
      "Een tweede vraag helpt als het eerste antwoord vaag blijft: “Wie merkt het als dit cijfer morgen weg is?” Een naam betekent dat iemand het gebruikt en dat je die persoon vooraf spreekt. Geen naam betekent dat het kan gaan. Stel de vragen zonder oordeel: het gaat om het cijfer, niet om de eigenaar, en een eerlijk “dat weet ik niet” is een bruikbaar antwoord."
     ],
     "why": [
      "Een cijfer dat nooit tot een actie leidde heeft nog nooit gestuurd, hoe vaak het ook is bekeken. Het verleden is het bewijs dat je kunt controleren.",
      "De vraag wie het mist laat zien wie je moet spreken en wie niet. Zonder oordeel durven mensen te zeggen dat ze een cijfer zelf niet gebruiken."
     ],
     "simpler": [
      "Denk aan een rookmelder die vaak piept, maar waar niemand ooit op reageert. Dan beschermt hij niemand. Vraag wat er de laatste keer gebeurde toen hij afging.",
      "Denk aan een abonnement dat je opzegt. De vraag wie het gaat missen noemt de mensen die je even moet bellen. Blijft het stil, dan zeg je gewoon op."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "lose",
     "title": "Wie verliest wat",
     "teach": [
      "Achter elk cijfer zit iemand die iets verliest als het weggaat. De eigenaar verliest zichtbaarheid: het cijfer van de kwaliteitsmanager is deels de reden dat kwaliteit aan tafel zit. Wie een cijfer eist, een toezichthouder of een klant, verliest zekerheid. De gebruiker verliest een signaal dat hij vertrouwt. Schrappen voelt voor sommigen daarom als een oordeel over hun functie, ook als jij dat niet bedoelt.",
      "Maak per cijfer een kort lijstje: wie is eigenaar, wie eist het, wie gebruikt het. Praat vooraf apart met elke eigenaar, voor het overleg en niet erin. Laat zien waar het cijfer heen gaat: naar het rapport of naar een ander bord, niet zomaar weg. Van het bord halen is iets anders dan stoppen met meten."
     ],
     "why": [
      "Een cijfer is ook een stukje status. Wie dat onderschat loopt tegen weerstand aan die over de functie gaat en niet over het cijfer.",
      "Een eigenaar die het nieuws in een volle zaal hoort, moet zijn gezicht redden. Apart horen geeft hem tijd om mee te denken en zich niet aangevallen te voelen."
     ],
     "simpler": [
      "Denk aan een prikbord met de uitslagen van een sportclub. Haal je een team eraf, dan voelt de trainer dat als een oordeel over zijn werk. Het gaat dan niet over het bord maar over erkenning.",
      "Denk aan een collega die je een slechte beoordeling geeft. Zeg je het apart, dan kan hij er een uur over nadenken. Zeg je het in de vergadering, dan zijn er alleen verdediging en schaamte."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "prune",
     "title": "Schrappen zonder ruzie",
     "teach": [
      "Een werkbare volgorde. Sorteer elk cijfer met de vraag en de drie toetsen. Praat apart met elke eigenaar. Leg het voorstel voor aan degene die over het bord beslist. Zet verplaatste cijfers een tijd in het rapport, bijvoorbeeld een kwartaal: één verstandige aanpak, geen regel. Schrap daarna wat niemand heeft opgevraagd. Leg vast wat is vertrokken en waarom, zodat terugkomen kan met een reden.",
      "Zo verlies je niemand onderweg. Die periode is een kwartaalproef: vraagt niemand er in die tijd naar, dan was het een rapportagecijfer zonder lezer. Wat een toezichthouder eist blijft in het rapport, hoe klein het bord ook wordt. Zorg dat die cijfers de definitie en de bron houden die erbij horen."
     ],
     "why": [
      "Elke stap haalt een reden voor verzet weg: de vraag geeft een onderbouwing, het gesprek voorkomt de overval en het kwartaal verkleint het risico. Samen maken ze het voorstel moeilijk te weigeren.",
      "Het kwartaal geeft het gebruik een eerlijke kans zich te laten zien, zodat het besluit op gedrag rust en niet op meningen."
     ],
     "simpler": [
      "Denk aan een verhuizing. Je sorteert eerst, praat met de huisgenoten over wie wat meeneemt en zet twijfeldozen een tijd in de garage. Wat niemand in die tijd opent, gaat weg.",
      "Denk aan een proefperiode voor een nieuw systeem. Het oude draait nog even mee. Mist niemand het, dan gaat het uit. Mist iemand het, dan weet je waarom."
     ],
     "example": {
      "kind": "faded",
      "text": "Een nieuwe regiomanager erft het bord van een netbeheerder met 46 cijfers. Na sorteren met de vraag en de drie toetsen blijkt: negen cijfers sturen, veertien worden door een toezichthouder of contract geëist, vijftien zijn alleen informatie en acht kan niemand uitleggen. De kwaliteitsmanager is eigenaar van vijf cijfers en zegt dat haar vak uit beeld raakt. De directeur wil dat het bord er volgende maand anders uitziet.",
      "ask": "Hoe kom je van 46 naar ongeveer negen zonder ruzie?",
      "reveal": "De negen stuurcijfers blijven op het bord. De veertien verplichte cijfers gaan naar het rapport en blijven daar. De vijftien informatiecijfers gaan een kwartaal naar het rapport en verdwijnen als niemand erom vraagt. De acht die niemand kan uitleggen gaan weg, met een notitie. Eerst praat je apart met elke eigenaar, als eerste met de kwaliteitsmanager: twee van haar vijf blijven stuurcijfer, de rest staat in het rapport. Daarna leg je het voorstel voor aan wie over het bord beslist, met de afspraak dat die ook het aantal bewaakt."
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "back",
     "title": "Als de directie terug wil",
     "teach": [
      "Na de schoonmaak zegt de directeur: “Ik wil alles weer kunnen zien.” Verdedig het besluit niet en ga niet op de cijfers in. Vraag welke beslissing hij met welk cijfer wil nemen. Vaak wil hij het zien, niet erop sturen, en dan staat het al in het rapport, een klik verder. Laat dat zien.",
      "Soms heeft hij gelijk en komt een cijfer terug. Stel daarvoor een regel voor: een cijfer komt op het bord met een eigenaar en een actie, en alleen als er een ander cijfer voor vertrekt, zodat het aantal binnen de grens blijft. Zo blijft het bord klein en de directeur serieus genomen. De vragen die je geloofwaardig maken blijven dezelfde: welke beslissing, wie is eigenaar, wat doet iemand als het rood is?"
     ],
     "why": [
      "Wie een besluit verdedigt krijgt een tegenstander. Wie naar de beslissing vraagt maakt van de directeur een gesprekspartner die zelf aan de keuze meewerkt.",
      "Een regel waarbij elke terugkeer een vertrek kost houdt het bord klein, zonder dat iemand het gevoel heeft dat er nooit meer iets bij mag."
     ],
     "simpler": [
      "Denk aan een klant die zegt dat hij de oude menukaart terug wil. Je vraagt welk gerecht hij mist. Meestal staat het al op de kaart, alleen op een andere plek.",
      "Denk aan een kast met een vast aantal planken. Wil je er iets bij leggen, dan haal je er iets af. Zo blijft de kast bruikbaar en de regel eerlijk."
     ],
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort bij de overdracht: “Dat bord is zo gegroeid. Elk cijfer heeft zijn eigen reden en ik durf er niet aan te komen.”",
   "recall": [
    {
     "q": "De nieuwe regiomanager vraagt in het eerste overleg wie het bord van 46 cijfers als geheel beheert en niemand reageert. Wat zegt dat, en wat betekent het voor haar plan?",
     "options": [
      "De cijfers zijn slecht gekozen, dus ze begint een nieuwe set",
      "Niemand beheert het geheel, dus ze spreekt eerst een beheerder af",
      "Het bord wordt niet gebruikt, dus ze kan het meeste direct schrappen",
      "De eigenaars zijn onzeker, dus ze gaat eerst naar de directeur"
     ],
     "answer": "Niemand beheert het geheel, dus ze spreekt eerst een beheerder af",
     "why": "Een bord groeit doordat niemand over het geheel gaat. Zonder beheerder en grens komt het na een schoonmaak terug. Direct schrappen of een nieuwe set slaat de eigenaars over en roept verzet op."
    },
    {
     "q": "Bij het cijfer “aantal inspecties per maand” vraag je wat er gebeurde toen het de vorige keer rood werd. De eigenaar zegt: “Dan bespreken we het in het overleg.” Hoe lees je dat antwoord?",
     "options": [
      "Het cijfer stuurt, want het wordt in het overleg besproken",
      "Het cijfer moet direct weg, want er is geen actie",
      "Het is een rapportagecijfer: het informeert maar stuurt geen actie",
      "Het cijfer is bewezen nuttig, want de eigenaar kent het verhaal erachter"
     ],
     "answer": "Het is een rapportagecijfer: het informeert maar stuurt geen actie",
     "why": "Bespreken is geen actie met een naam, dus het cijfer stuurt niet. Het houdt mensen wel op de hoogte, dus het gaat naar het rapport en niet meteen weg."
    },
    {
     "kind": "best",
     "q": "Je stelt voor om een bord met 46 cijfers flink in te korten. De kwaliteitsmanager is eigenaar van vijf daarvan en zegt dat kwaliteit zo uit beeld raakt. Wat is de beste eerste stap?",
     "options": [
      "De vijf laten staan en bij de andere eigenaars beginnen",
      "Haar vragen welke van de vijf zij zelf zou schrappen",
      "Het voorstel eerst in het overleg voorleggen zodat het team meedenkt",
      "Apart met haar praten en laten zien waar elk van de vijf te zien blijft"
     ],
     "answer": "Apart met haar praten en laten zien waar elk van de vijf te zien blijft",
     "close": "Haar vragen welke van de vijf zij zelf zou schrappen",
     "why": "Apart praten en laten zien dat kwaliteit zichtbaar blijft pakt haar angst direct aan. Haar zelf laten kiezen is bijna even goed en wint als ze al openstaat voor schrappen."
    },
    {
     "q": "Je wilt vijftien cijfers die alleen ter informatie op een bord staan eraf halen, zonder dat iemand iets kwijtraakt. Welke afspraak helpt daar het meest bij?",
     "options": [
      "Ze meteen niet meer meten, zodat het bord echt leeg is en blijft",
      "Ze een vaste periode in het rapport zetten en kijken wie ernaar vraagt",
      "Ze laten staan tot de volgende bestuurswissel en dan opnieuw kijken",
      "Ze naar een tweede bord verplaatsen waar de eigenaars ze bijhouden"
     ],
     "answer": "Ze een vaste periode in het rapport zetten en kijken wie ernaar vraagt",
     "why": "In het rapport verliest niemand iets en de periode, bijvoorbeeld een kwartaal, laat zien of iemand ze gebruikt. Meteen stoppen of verstoppen op een tweede bord roept verzet of een nieuw vuilnisbord op."
    },
    {
     "kind": "best",
     "q": "De directeur ziet het nieuwe bord met negen cijfers en zegt: “Ik wil alles weer zien.” Wat is de beste reactie?",
     "options": [
      "Vragen welke beslissing hij wil nemen en laten zien dat het rapport alles bevat",
      "De negen cijfers verdedigen met de uitkomsten van de drie toetsen en de vraag",
      "Een regel voorstellen waarbij een terugkerend cijfer een ander cijfer vervangt",
      "Het hele bord terugzetten en na een kwartaal opnieuw beoordelen op gebruik"
     ],
     "answer": "Vragen welke beslissing hij wil nemen en laten zien dat het rapport alles bevat",
     "close": "Een regel voorstellen waarbij een terugkerend cijfer een ander cijfer vervangt",
     "why": "Vragen naar de beslissing maakt hem tot gesprekspartner, en vaak wil hij alleen kunnen kijken. De ruilregel is bijna even goed en wint zodra hij echt een cijfer wil laten terugkeren."
    }
   ],
   "practice": [
    {
     "kind": "match",
     "q": "Je ruimt een teambord op. Van elk cijfer vraag je: wat gebeurde er toen het de vorige keer slecht was? Wat doe je met het cijfer bij elk antwoord?",
     "pairs": [
      [
       "“Ik belde de ploegleider en we losten het dezelfde dag op”",
       "Op het bord houden"
      ],
      [
       "“We hebben het besproken, zodat iedereen het wist”",
       "Een kwartaal in het rapport, dan opnieuw kijken"
      ],
      [
       "“Een toezichthouder eist dit cijfer”",
       "Blijft in het rapport, met definitie en bron"
      ],
      [
       "“Dat weet niemand meer”",
       "Kandidaat om te schrappen"
      ]
     ],
     "why": "Een actie met een naam betekent dat het cijfer stuurt. Alleen bespreken wijst op een cijfer dat vooral informeert, en dat test je een kwartaal in het rapport. Een eis van buiten blijft in het rapport, en als niemand iets weet, kan het weg."
    },
    {
     "kind": "order",
     "q": "Je erft een overvol teambord van je voorganger en ruimt het op. Zet de stappen in de juiste volgorde.",
     "items": [
      "Beoordeel elk cijfer: stuurt iemand erop, hoort het in een rapport of kan het weg?",
      "Bespreek je oordeel apart met elke eigenaar",
      "Leg je voorstel, met wat de eigenaars zeiden, voor aan wie over het bord beslist",
      "Zet wat van het bord mag een kwartaal in het rapport",
      "Schrap wat daar niemand heeft opgevraagd"
     ],
     "why": "Eerst weet je welk cijfer wat doet, dan hoort elke eigenaar het apart, dan beslist wie over het bord gaat. Daarna volgt de proef van een kwartaal en pas dan het schrappen."
    },
    {
     "kind": "all",
     "lintOk": "select-all: elke optie wordt apart beoordeeld, de woorden verschillen met opzet",
     "q": "Je hebt een cijfer van het bord gehaald en de directeur wil het terug. Wat maakt dat het terug mag? Kies alle juiste antwoorden.",
     "options": [
      "Hij herinnert zich dat het ooit belangrijk was",
      "Er ligt nu een beslissing waarvoor het nodig is, met een eigenaar",
      "Een afdeling vindt dat ze anders te weinig zichtbaar is",
      "Een ander cijfer verlaat het bord ervoor in de plaats",
      "Het cijfer is makkelijk uit het systeem te halen"
     ],
     "answers": [
      "Er ligt nu een beslissing waarvoor het nodig is, met een eigenaar",
      "Een ander cijfer verlaat het bord ervoor in de plaats"
     ],
     "why": "Een cijfer komt terug met een beslissing, een eigenaar en een ruil. Herinnering, zichtbaarheid en gemak zijn de redenen waarom borden groeien."
    }
   ],
   "situation": {
    "scene": "Je bent adviseur bij een afdeling van een netbeheerder die een bord van 38 cijfers heeft geërfd van twee voorgangers. De afdelingschef wil er maximaal tien houden en vraagt jou het voorstel voor het managementteam voor te bereiden.",
    "ask": "Hoe pak je dat aan?",
    "model": "Ik begin met de vraag wie over het bord gaat en spreek een grens af. Dan loop ik elk cijfer langs met: wat deed iemand de vorige keer dat het rood werd? Ik praat vooraf apart met elke eigenaar en maak per cijfer duidelijk waar het blijft: stuurcijfer, rapport of weg. Verplichte cijfers blijven in het rapport met bron en definitie, informatiecijfers gaan een kwartaal naar het rapport. Pas dan leg ik het voorstel voor het managementteam.",
    "rubric": [
     "Spreekt eerst af wie over het bord gaat en een grens op het aantal",
     "Gebruikt de vraag naar de vorige keer rood en praat vooraf apart met de eigenaars",
     "Verplaatst cijfers met een kwartaalproef naar het rapport in plaats van ze meteen te schrappen"
    ],
    "pushback": {
     "lines": [
      "“Waarom eerst een kwartaal in het rapport? Ik wil die cijfers nu weg hebben.”",
      "“Niet eerst langs alle eigenaars. Dat kost weken en iedereen verdedigt zijn eigen cijfer.”"
     ],
     "model": "“Van het bord halen kan meteen. Alleen met meten stoppen we later: in het rapport merkt u of iemand het cijfer mist. De gesprekken kunnen kort zijn. Een eigenaar die het pas in het overleg hoort, gaat daar vechten en dan duurt het langer. In die gesprekken hoor ik ook wat verplicht is.”",
     "rubric": [
      "Scheidt van het bord halen en stoppen met meten",
      "Legt uit wat een apart gesprek vooraf voorkomt",
      "Houdt vast aan het doel van een klein bord"
     ]
    }
   },
   "sayIt": "Leg een afdelingschef in 60 seconden uit waarom je eerst apart met elke eigenaar praat voordat je cijfers van een bord haalt.",
   "terms": [
    {
     "term": "Schrapvraag",
     "def": "De vraag “toen dit cijfer de vorige keer rood werd, wat deed iemand toen?”"
    },
    {
     "term": "Kwartaalproef",
     "def": "Een verplaatst cijfer staat een tijd in het rapport, bijvoorbeeld een kwartaal; vraagt niemand ernaar, dan stopt het meten."
    },
    {
     "term": "Bordbeheerder",
     "def": "Eén persoon die over het bord als geheel gaat en de grens op het aantal cijfers bewaakt."
    }
   ]
  },
  {
   "id": "perf.kpis.chain",
   "gist": "Een keten van input, activiteit, output en outcome; voorlopend en achterlopend zijn een plek in die keten.",
   "title": "Van inzet tot effect",
   "pre": [
    {
     "q": "Een netbeheerder meldt: “Onze monteurs hebben deze maand 40 keer bij klanten aan de kabels gewerkt.” Waar in de keten van inzet naar effect zit dat cijfer?",
     "options": [
      "Input, want het is werk dat de ploegen erin steken",
      "Output, want het is iets dat je achteraf kunt tellen",
      "Activiteit, want het telt wat de ploegen in het veld doen",
      "Outcome, want om dat werk hadden de klanten gevraagd"
     ],
     "answer": "Activiteit, want het telt wat de ploegen in het veld doen",
     "why": "Aan de kabels werken is wat mensen doen. Output is wat eruit komt, zoals een aansluiting die in bedrijf is, en outcome is het effect voor de klant."
    }
   ],
   "parts": [
    {
     "id": "words",
     "title": "Vier woorden in een keten",
     "model": {
      "id": "perf.kpis.chain.words",
      "after": 1
     },
     "teach": [
      "Een netbeheerder wil dat klanten snel een aansluiting krijgen. Tussen inzet en effect zitten vier stappen. Input is wat je erin steekt: ingeplande ploegen en materiaal. Activiteit is wat mensen doen: klussen uitvoeren. Output is wat eruit komt: aansluitingen die in bedrijf zijn. Outcome is het effect voor de klant: klanten die tevreden zijn.",
      "Bij een onderdelenfabrikant loopt dezelfde keten. Input: grondstof en een bezette persenlijn. Activiteit: de pers draait. Output: goede onderdelen, klaar voor verzending. Outcome: de klant krijgt de bestelling op tijd en bestelt opnieuw. Een volle verzendhal is dus nog geen tevreden klant."
     ],
     "why": [
      "Een keten laat zien waar een cijfer in het werk zit. Dan weet je wat het cijfer wel en niet zegt.",
      "Output kun je grotendeels zelf maken, maar outcome hangt ook af van wat de klant ervaart. Daarom kan het eerste goed zijn terwijl het tweede tegenvalt."
     ],
     "simpler": [
      "Denk aan koken voor gasten. De boodschappen zijn de input, het koken is de activiteit en de gedekte tafel met eten is de output. Of de gasten het lekker vonden en terugkomen, is de outcome.",
      "Denk aan een bakker die veel brood bakt. Het brood in de winkel is de output. Of mensen het kopen en terugkomen, is de outcome. Een vol schap zegt nog niet dat de klant blij is."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "place",
     "title": "Voor of achter is een plek",
     "teach": [
      "Voorlopend en achterlopend zijn geen eigenschappen van een cijfer, maar een plek in de keten. Een cijfer loopt voor op het cijfer erna en loopt achter op het cijfer ervoor. “Klussen uitgevoerd” loopt voor op “aansluitingen in bedrijf”, maar loopt achter op “ploegen ingepland”.",
      "Daarom wordt er soms ruzie gemaakt over wat voorlopend is. Het hangt af van het cijfer waarmee je vergelijkt. Vraag dus bij elk cijfer: voorlopend voor welk resultaat? Voor het resultaat dat het team wil verbeteren, zoek je een cijfer eerder in de keten."
     ],
     "why": [
      "Een cijfer krijgt zijn rol pas door wat ervoor en erna staat. Op zichzelf is het niet voorlopend of achterlopend.",
      "Zonder een resultaat om naar te wijzen praten twee mensen langs elkaar. De een noemt een cijfer voorlopend, de ander achterlopend, en allebei hebben ze gelijk."
     ],
     "simpler": [
      "Denk aan een trein met wagons. Elke wagon rijdt achter de wagon ervoor en voor de wagon erachter. Of hij voorop of achteraan zit, hangt af van met welke wagon je hem vergelijkt.",
      "Denk aan een rij bij de kassa. Je staat voor de persoon achter je en achter de persoon voor je. Zeg je “ik sta voor”, dan is de vraag meteen: voor wie?"
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "story",
     "title": "Een voorbeeld van begin tot eind",
     "teach": [
      "Zet de keten op een rij en loop hem van input naar outcome. Waar een cijfer op orde is en het volgende niet, zit het probleem tussen die twee. Zo wijst de keten je de plek aan, in plaats van dat je bij het eindresultaat gaat gissen."
     ],
     "why": [
      "Een zwakke schakel laat het cijfer ervoor goed zien en het cijfer erna slecht. De overgang daartussen is de plek waar je het werk gaat bekijken."
     ],
     "simpler": [
      "Denk aan een waterleiding die thuis droog blijft. Je loopt langs de leiding en kijkt waar het water nog wel is en waar niet meer. Net voor de plek waar het stopt, zit het lek."
     ],
     "example": {
      "kind": "worked",
      "text": "Je bent junior Lean-consultant bij een netbeheerder. De regiomanager wil “tevreden klanten”. Je legt met de planner de keten naast elkaar.\n\nInput: de ploegen zijn ingepland, 100% van de week. Activiteit: de klussen worden uitgevoerd, 38 van de 40 gepland. Output: aansluitingen in bedrijf, maar slechts 22 van de 38. Outcome: klanttevredenheid zakt.\n\nDe eerste knik zit tussen klus uitgevoerd en aansluiting in bedrijf: de meter wordt pas weken na de klus geplaatst. Meer ploegen inplannen had niets opgelost."
     },
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Dat cijfer loopt achter, dus daar kunnen we niets mee.” Maar achter ten opzichte van wat?",
   "recall": [
    {
     "q": "Een onderdelenfabrikant telt dagelijks hoeveel goede onderdelen klaarstaan voor verzending. Waar in de keten van inzet naar effect zit dat cijfer?",
     "options": [
      "Input, de grondstof die klaarligt",
      "Activiteit, de pers die draait",
      "Output, wat de lijn heeft opgeleverd",
      "Outcome, de klant die opnieuw bestelt"
     ],
     "answer": "Output, wat de lijn heeft opgeleverd",
     "why": "Goede onderdelen zijn wat het werk oplevert. Outcome is pas wat de klant ermee beleeft, en dat zie je niet in de verzendhal."
    },
    {
     "kind": "best",
     "q": "Een teamleider noemt “klussen uitgevoerd” voorlopend, de manager noemt het achterlopend. Wat is de beste reactie?",
     "options": [
      "De manager heeft gelijk: een uitgevoerde klus is al gebeurd en dus achterlopend",
      "De teamleider heeft gelijk: de klus is nog niet af voor de klant en dus voorlopend",
      "Het woord maakt niet uit, zolang het team naar het cijfer kijkt",
      "Vragen voor welk resultaat: voor aansluitingen in bedrijf loopt het voor"
     ],
     "answer": "Vragen voor welk resultaat: voor aansluitingen in bedrijf loopt het voor",
     "close": "De manager heeft gelijk: een uitgevoerde klus is al gebeurd en dus achterlopend",
     "why": "Beiden hebben gelijk voor een ander resultaat. Wie vraagt welk resultaat bedoeld is, haalt de ruzie weg. De manager heeft alleen gelijk ten opzichte van de ingeplande ploegen, en daar stuurt niemand op. Dat iets al gebeurd is, maakt het nog niet achterlopend."
    },
    {
     "q": "Alle ploegen zijn ingepland en de klussen worden uitgevoerd, maar er komen weinig aansluitingen in bedrijf. Waar kijk je als eerste?",
     "options": [
      "Naar de inplanning, want daar begint de keten en dus ook het probleem",
      "Naar de stap tussen uitgevoerde klussen en aansluitingen in bedrijf",
      "Naar de klanttevredenheid, want dat is het eindresultaat waar het om gaat",
      "Naar het aantal ploegen, want daar hangt de capaciteit van af"
     ],
     "answer": "Naar de stap tussen uitgevoerde klussen en aansluitingen in bedrijf",
     "why": "Het cijfer voor de knik is op orde en het cijfer erna niet, dus het probleem zit ertussen. Meer ploegen helpen niet als de klus zelf niet leidt tot een aansluiting."
    },
    {
     "q": "Een fabriek heeft het magazijn vol goede onderdelen klaarliggen, en toch is de klant ontevreden over de leveringen. Welke uitleg past het best?",
     "options": [
      "Output is goed, maar de klant ervaart ook levertijd en kwaliteit bij aankomst",
      "De activiteit is onvoldoende, want er is te weinig geproduceerd voor de vraag",
      "De input is verkeerd, want de grondstof was te goedkoop om goed te zijn",
      "De outcome is al gemeten en kan daarom niet meer veranderd worden door het werk"
     ],
     "answer": "Output is goed, maar de klant ervaart ook levertijd en kwaliteit bij aankomst",
     "why": "Goede onderdelen in het magazijn zijn output. De outcome ontstaat bij de klant: komt de order te laat of beschadigd aan, dan valt die tegen. Te weinig activiteit past niet bij een vol magazijn."
    }
   ],
   "practice": [
    {
     "q": "Koppel elke stap uit de keten aan het voorbeeld van een netbeheerder.",
     "kind": "match",
     "pairs": [
      [
       "Input",
       "Ploegen en materiaal die zijn ingepland"
      ],
      [
       "Activiteit",
       "Klussen die zijn uitgevoerd"
      ],
      [
       "Output",
       "Aansluitingen die in bedrijf zijn"
      ],
      [
       "Outcome",
       "Klanten die tevreden zijn"
      ]
     ],
     "why": "Van links naar rechts: wat je erin steekt, wat mensen doen, wat eruit komt en wat de klant ervan merkt."
    },
    {
     "q": "Deze cijfers van een netbeheerder volgen elkaar op in het werk. Zet ze in de volgorde waarin ze gebeuren, van eerst naar laatst.",
     "kind": "order",
     "items": [
      "Ploegen ingepland",
      "Klussen uitgevoerd",
      "Aansluitingen in bedrijf",
      "Klanten tevreden"
     ],
     "why": "Eerst worden ploegen ingepland, dan voeren ze klussen uit, daardoor komen aansluitingen in bedrijf en pas dan kan een klant tevreden zijn. Elk cijfer loopt voor op het cijfer erna."
    },
    {
     "q": "Welke van deze cijfers van een fabriek zijn output? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Grondstof die op voorraad ligt",
      "Goede onderdelen die klaarstaan voor verzending",
      "Uren dat de pers heeft gedraaid",
      "Orders die klaar zijn om te vertrekken",
      "Klanten die opnieuw bestellen"
     ],
     "answers": [
      "Goede onderdelen die klaarstaan voor verzending",
      "Orders die klaar zijn om te vertrekken"
     ],
     "why": "Output is wat de lijn oplevert. Grondstof is input, draaiuren zijn activiteit en klanten die terugkomen zijn outcome."
    }
   ],
   "situation": {
    "scene": "Je zit bij een onderdelenfabrikant. De plantmanager zegt dat het kernprobleem de klanttevredenheid is en wil “meer persuren”. Het team meet vooral persuren en goede onderdelen per dag.",
    "ask": "Wat doe je met de plantmanager en het team?",
    "model": "Ik zou de keten met het team op één A4 zetten: input, activiteit, output, outcome. Dan kijken we waar de cijfers uit de pas lopen. Als de persuren hoog zijn en de goede onderdelen goed, maar de klant klaagt over late leveringen, dan zit het probleem na de output. Meer persuren lost dat niet op.",
    "rubric": [
     "Zet de keten op papier met de vier woorden",
     "Zoekt waar het ene cijfer op orde is en het volgende niet",
     "Trekt geen conclusie over meer persuren voordat die plek bekend is"
    ],
    "pushback": {
     "lines": [
      "“Klanttevredenheid zakt, dus we moeten meer produceren. Daar hoef je geen plaatje voor te maken.”",
      "“Persuren zijn het enige cijfer dat ik elke dag krijg. Daar stuur ik op.”"
     ],
     "model": "“Dat klopt, en die cijfers blijven. Ik wil alleen kijken of meer persuren de klant bereikt. Leg ik de keten naast de cijfers, dan zien we in een uur waar het knikt. Zonder die plek bestel je misschien extra uren die niets oplossen.”",
     "rubric": [
      "Erkent dat de persuren blijven",
      "Legt uit waarom de plek van de knik eerst nodig is",
      "Stelt een korte stap voor, zoals een uur met de keten"
     ]
    }
   },
   "sayIt": "Leg een planner in 60 seconden de vier stappen van input tot outcome uit, met een voorbeeld uit het eigen werk.",
   "terms": [
    {
     "term": "Input",
     "def": "Wat je in het werk steekt, zoals ingeplande ploegen en materiaal."
    },
    {
     "term": "Activiteit",
     "def": "Wat mensen doen met die input, zoals klussen uitvoeren."
    },
    {
     "term": "Output",
     "def": "Wat het werk oplevert, zoals aansluitingen die in bedrijf zijn."
    },
    {
     "term": "Outcome",
     "def": "Het effect bij de klant of de organisatie, zoals tevreden klanten."
    }
   ]
  },
  {
   "id": "perf.kpis.findlead",
   "gist": "Werk terug vanaf het resultaat, kies een cijfer eerder in de keten dat het team deze week kan bewegen, en schrijf het op.",
   "title": "Een voorlopend cijfer vinden",
   "pre": [
    {
     "q": "Een netbeheerder wil minder klachten over uitgestelde klussen. Welk cijfer kan een ploeg het beste elke week volgen als voorlopend cijfer?",
     "options": [
      "Aantal klachten over uitgestelde klussen, per maand door de klantenservice geteld",
      "Aandeel klussen met materiaal dat twee dagen voor de start klaarligt",
      "Tevredenheid van klanten over de aansluiting, per kwartaal gemeten",
      "Aantal klussen dat vorige maand is uitgesteld, uit het maandrapport"
     ],
     "answer": "Aandeel klussen met materiaal dat twee dagen voor de start klaarligt",
     "why": "Ontbrekend materiaal leidt later tot uitgestelde klussen, en de ploeg kan het deze week beïnvloeden. De andere drie zijn resultaten achteraf."
    }
   ],
   "parts": [
    {
     "id": "sort",
     "title": "Een lijst sorteren",
     "teach": [
      "Een fabriek heeft een lijst van tien cijfers. Zet ze eerst in de keten: input, activiteit, output, outcome. Dat is sorteren, geen oordeel. Vaak zie je dan dat de meeste cijfers rond de activiteit en de output liggen, en dat er weinig staat vóór de plek waar het probleem ontstaat.",
      "Voorbeeld voor een persenlijn: grondstof tijdig besteld is input, persen gedraaid is activiteit, goede onderdelen klaar is output, order op tijd afgeleverd is outcome. Een voorlopend cijfer voor de levering zoek je links van de levering."
     ],
     "why": [
      "Pas als de cijfers op een rij staan, zie je welke ontbreken. Een lijst zonder volgorde verbergt dat.",
      "Wat links staat, kun je vroeger bijsturen. Wat rechts staat, meet alleen wat er al gebeurd is."
     ],
     "simpler": [
      "Denk aan een stapel boodschappen die je thuis op de plank zet. Eerst sorteer je ze per soort, dan zie je wat er ontbreekt. Zo werkt sorteren van cijfers: je ziet eerst wat er is.",
      "Denk aan een rivier. Wat stroomopwaarts gebeurt, kun je nog bijsturen, wat stroomafwaarts ligt, is al voorbij. Zo ver naar links je kijkt, zo vroeger kun je ingrijpen."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "back",
     "title": "Terugwerken vanaf het resultaat",
     "teach": [
      "Terugwerken begint bij het resultaat dat achterloopt, zoals te late leveringen. Vraag: wat moet er eerder in het werk goed gaan voordat dit gebeurt? Noem er een paar. Voor leveringen: materiaal klaar, persen die niet stilstaan, een planning die klopt. Elk antwoord is een kandidaat voor een voorlopend cijfer.",
      "Drie kandidaten die je vaak tegenkomt. Materiaal klaar twee dagen voor de start. Preventief onderhoud op tijd gedaan: gepland onderhoud voordat iets kapotgaat. De leeftijd van de open werkvoorraad: hoe lang aanvragen al wachten. Of ze bij jou werken, toets je later; eerst verzamel je kandidaten."
     ],
     "why": [
      "De vraag “wat moet eerder goed gaan” dwingt je naar de oorzaak te kijken in plaats van naar nog een eindcijfer.",
      "Een kandidaat is nog geen bewijs. Door er meer dan één te verzamelen, kun je later de beste kiezen."
     ],
     "simpler": [
      "Denk aan een lekke fietsband. Je vraagt niet hoe plat de band is, maar wat er eerder misging: een scherp steentje, een slecht ventiel, te weinig lucht. Elk antwoord is iets om te controleren.",
      "Denk aan een arts die naar een koorts kijkt. De temperatuur is het resultaat. De arts zoekt wat eerder gebeurde: een infectie, een wond. Zo zoek jij naar wat eerder in het werk gebeurt."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "week",
     "title": "Wat het team deze week kan",
     "teach": [
      "Een goed voorlopend cijfer is beïnvloedbaar: het team kan het deze week bewegen. Toets elke kandidaat: kunnen wij hier deze week iets aan doen? Het aandeel klussen met materiaal klaar kan de planner deze week verhogen. De klanttevredenheid per kwartaal niet.",
      "Het lezen van het cijfer blijft eenvoudig. Een ploeg plant 20 klussen. Bij 15 ligt het materiaal twee dagen vooraf klaar: dat is 75%. Vergelijk dit met de week ervoor. Is het gestegen, gelijk of gedaald? Meer reken je niet; het gaat om de richting en de reden."
     ],
     "why": [
      "Een cijfer dat een team niet kan bewegen, is een rapportagecijfer. Het levert dan geen actie op deze week.",
      "Een eenvoudig aandeel is voor iedereen te volgen, op een bord of een telefoon. Wie de rekensom ingewikkeld maakt, krijgt discussie over de rekensom in plaats van over het werk."
     ],
     "simpler": [
      "Denk aan een thermostaat. Je kunt de verwarming zelf hoger zetten, maar niet het weer. Een cijfer dat je alleen kunt aanschouwen, helpt niet; een cijfer dat je kunt bijsturen wel.",
      "Denk aan het bijhouden van je stappen op een horloge. Je kijkt of het meer of minder is dan gisteren, niet naar een formule. Een voorlopend cijfer lees je net zo: gestegen, gelijk of gedaald."
     ],
     "ask": [
      "r2",
      "r3",
      "c2"
     ]
    },
    {
     "id": "write",
     "title": "Een voorlopend cijfer opschrijven",
     "teach": [
      "Schrijf het gekozen cijfer op in vier regels: waarvoor het voorloopt, wat er telt, per welke periode en wie eigenaar is. Voorbeeld: voor leverbetrouwbaarheid, het aandeel orders dat met al het materiaal wordt vrijgegeven, per week, eigenaar de planner.",
      "Dan pas vraag je: wat doen we als het daalt? Het hoort bij het cijfer een actie te geven, zoals materiaal navragen. Zonder actie is het alleen nog een cijfer. De KPI-kaart komt later in deze module."
     ],
     "why": [
      "Zonder opgeschreven regels meten twee mensen hetzelfde cijfer verschillend. Een eigenaar zorgt dat iemand ernaar kijkt.",
      "Een cijfer dat nergens toe leidt, wordt na een paar weken niet meer bekeken. De actie maakt van een getal een stuurcijfer."
     ],
     "simpler": [
      "Denk aan een boodschappenlijstje dat je anderen meegeeft. Staat er “iets lekkers”, dan komt iedereen met iets anders terug. Staat er “een pak koffie”, dan weet iedereen wat gehaald moet worden.",
      "Denk aan een rookmelder. Het alarm is pas nuttig als iemand weet wat te doen als hij afgaat. Zo hoort bij een cijfer een afgesproken eerste stap."
     ],
     "example": {
      "kind": "worked",
      "text": "Je bent junior Lean-consultant bij een onderdelenfabrikant. Leverbetrouwbaarheid is 88%, doel 95%. Met de planner werk je terug: te late orders hadden vaak materiaal dat pas laat binnenkwam.\n\nKandidaat: het aandeel orders dat met al het materiaal wordt vrijgegeven. Je schrijft op: waarvoor, voor leverbetrouwbaarheid. Wat telt, per week, orders vrijgegeven met al het materiaal gedeeld door alle vrijgegeven orders. Eigenaar: de planner. Actie bij daling: materiaal nabestellen en de leverancier bellen.\n\nHet team ziet dit deze week al."
     },
     "ask": [
      "r4",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We meten de uitkomst al maandelijks. Wat kunnen we eerder zien?”",
   "recall": [
    {
     "q": "Een fabriek levert te laat als de pers stilvalt. De onderhoudsmanager noemt “uren storing aan de pers per maand” voorlopend voor leverbetrouwbaarheid en wil de ploeg erop laten sturen. Wat zeg je?",
     "options": [
      "Nee, storingsuren zijn een resultaat van de pers en dus niet voorlopend",
      "Ja, en omdat het voorloopt, is het meteen een goed stuurcijfer",
      "Het loopt voor op leveren, maar volgt zelf op onderhoud; kijk een stap eerder",
      "Nee, want een voorlopend cijfer moet een input zijn, en dat is het niet"
     ],
     "answer": "Het loopt voor op leveren, maar volgt zelf op onderhoud; kijk een stap eerder",
     "why": "Storingen komen vóór de late levering, dus voor leveren lopen ze voor. Maar ze volgen zelf op onderhoud dat ontbrak, en de ploeg kan ze niet deze week omlaag zetten. Preventief onderhoud op tijd ligt een stap eerder en is wel te sturen. Een voorlopend cijfer hoeft geen input te zijn."
    },
    {
     "q": "Te late leveringen zijn je resultaat. Welke vraag helpt het eerst om een voorlopend cijfer te vinden?",
     "options": [
      "Wie heeft vorige maand de meeste orders te laat afgeleverd?",
      "Hoe kunnen we de leverbetrouwbaarheid vaker meten dan maandelijks?",
      "Welk cijfer staat het hoogst op het dashboard van de directie?",
      "Wat moet eerder goed gaan voordat een order op tijd klaar is?"
     ],
     "answer": "Wat moet eerder goed gaan voordat een order op tijd klaar is?",
     "why": "Terugwerken vanaf het resultaat levert kandidaten op die eerder in de keten zitten. De andere vragen blijven bij het resultaat zelf of bij een schuldige."
    },
    {
     "q": "Een ploeg plant 20 klussen per week. Bij 15 ligt het materiaal twee dagen voor de start klaar. Welk aandeel is dat, in procenten?",
     "number": 75,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Deel de klussen met materiaal klaar door alle geplande klussen.",
     "why": "15 gedeeld door 20 is 0,75, dus 75%. Vergelijk dat met vorige week om te zien of het stijgt."
    },
    {
     "kind": "best",
     "q": "Een ploeg wil een voorlopend cijfer voor de doorlooptijd van haar klussen, dat ze deze week kan bewegen. Welk past het beste?",
     "options": [
      "Klussen die op de geplande dag starten, in een maandrapport bekeken",
      "Klachten van klanten over uitgestelde klussen, per kwartaal geteld",
      "De leeftijd van de open klussen, elke maandag op het bord bekeken",
      "Omzet per maand uit de klussen die zijn afgerond"
     ],
     "answer": "De leeftijd van de open klussen, elke maandag op het bord bekeken",
     "close": "Klussen die op de geplande dag starten, in een maandrapport bekeken",
     "why": "Beide liggen vóór de doorlooptijd. De leeftijd van open klussen ziet de ploeg elke week en kan ze deze week verlagen. Starten op de geplande dag is ook een goed cijfer, maar in een maandrapport komt het te laat om deze week bij te sturen; wekelijks bekeken zou het even goed zijn."
    },
    {
     "q": "Je schrijft een voorlopend cijfer op. Welke omschrijving is bruikbaar voor het team?",
     "options": [
      "Aandeel klussen met al het materiaal klaar vóór de start, per week, eigenaar de planner",
      "Een score voor hoe goed klussen zijn voorbereid, door de planner naar eigen inzicht gegeven",
      "Hoe goed het materiaal beschikbaar is, zoals het team dat aan het eind van de week ervaart",
      "De tevredenheid van de ploeg over de planning, op vrijdag kort gevraagd"
     ],
     "answer": "Aandeel klussen met al het materiaal klaar vóór de start, per week, eigenaar de planner",
     "why": "Het zegt wat meetelt, per welke periode en wie eigenaar is. De andere omschrijvingen laten ruimte voor een eigen oordeel, waardoor twee mensen verschillend meten."
    }
   ],
   "practice": [
    {
     "q": "Deze cijfers van een persenlijn volgen elkaar op in het werk. Zet ze in de volgorde waarin ze gebeuren, van eerst naar laatst.",
     "kind": "order",
     "items": [
      "Grondstof tijdig besteld",
      "Persen gedraaid",
      "Goede onderdelen klaar",
      "Order op tijd afgeleverd"
     ],
     "why": "Zonder grondstof draaien de persen niet, het draaien levert goede onderdelen op en pas daarna kan de order op tijd weg. Zo loopt elk cijfer voor op het volgende."
    },
    {
     "q": "Koppel elk resultaat aan een voorlopend cijfer dat erbij past.",
     "kind": "match",
     "pairs": [
      [
       "Storingsuren van de pers",
       "Onderhoudsbeurten die op tijd zijn gedaan"
      ],
      [
       "Leverbetrouwbaarheid",
       "Orders vrijgegeven met het materiaal erbij"
      ],
      [
       "Doorlooptijd van een aansluiting",
       "Leeftijd van de oudste open aanvragen"
      ],
      [
       "Klachten over uitgestelde klussen",
       "Klussen die op de geplande dag starten"
      ]
     ],
     "why": "Elk voorlopend cijfer ligt eerder in de keten dan zijn resultaat en kan het team deze week beïnvloeden."
    },
    {
     "q": "Waaraan moet een voorlopend cijfer voor een team voldoen? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Het staat al jaren in het jaarverslag",
      "Het team kan het deze week bewegen",
      "Het komt uit een kwartaalrapport van de directie",
      "Het staat eerder in de keten dan het resultaat",
      "Het team bekijkt de ontwikkeling wekelijks"
     ],
     "answers": [
      "Het team kan het deze week bewegen",
      "Het staat eerder in de keten dan het resultaat",
      "Het team bekijkt de ontwikkeling wekelijks"
     ],
     "why": "Een voorlopend cijfer ligt eerder in de keten, is te bewegen en wordt bekeken. Of het al jaren in een rapport staat, zegt daar niets over."
    },
    {
     "q": "Zet de stappen om een voorlopend cijfer te vinden en op te schrijven in de goede volgorde.",
     "kind": "order",
     "items": [
      "Het resultaat noemen waar het op moet lopen",
      "Een kandidaat kiezen die het team kan bewegen",
      "Opschrijven wat meetelt en per welke periode",
      "Een eigenaar en een actie bij daling noemen"
     ],
     "why": "Eerst het resultaat, dan de kandidaat, dan de omschrijving en tot slot wie ernaar kijkt en wat er gebeurt."
    }
   ],
   "situation": {
    "scene": "Je zit bij een netbeheerder. Het team ziet maandelijks dat de doorlooptijd van nieuwe aansluitingen te lang is. De teamleider vraagt: “Wat kunnen we eerder zien?”",
    "ask": "Wat doe je, in welke stappen?",
    "model": "Ik werk terug vanaf de doorlooptijd met het team: welke stap moet eerder goed gaan? Dat levert bijvoorbeeld de leeftijd van open aanvragen en het aandeel klussen met materiaal klaar op. Daarvan kies ik het cijfer dat de ploeg deze week kan bewegen, schrijf ik op wat meetelt en wie eigenaar is, en spreek ik een eerste actie af bij een daling.",
    "rubric": [
     "Begint bij het resultaat en vraagt wat eerder goed moet gaan",
     "Kiest een cijfer dat het team deze week kan bewegen",
     "Schrijft op wat meetelt, wie eigenaar is en welke actie volgt"
    ],
    "pushback": {
     "lines": [
      "“We hebben al genoeg cijfers. Waarom nog een?”",
      "“Hoe weten we dat dit cijfer echt iets met de doorlooptijd te maken heeft?”"
     ],
     "model": "“Het is een kandidaat, geen zekerheid. Daarom beginnen we met één cijfer en een toets over een paar weken. En we halen er een cijfer af waar niemand op handelt, zodat het totaal gelijk blijft.”",
     "rubric": [
      "Erkent dat het nog een kandidaat is",
      "Stelt een toets over een aantal weken voor",
      "Houdt het aantal cijfers beperkt"
     ]
    }
   },
   "sayIt": "Leg een teamleider in 60 seconden uit hoe je van een resultaat dat achterloopt komt tot een voorlopend cijfer dat het team deze week kan bewegen.",
   "terms": [
    {
     "term": "Terugwerken",
     "def": "Vanaf het resultaat vragen wat er eerder in het werk goed moet gaan, om kandidaten voor een voorlopend cijfer te vinden."
    },
    {
     "term": "Beïnvloedbaar",
     "def": "Een cijfer dat het team zelf deze week kan bewegen."
    },
    {
     "term": "Werkvoorraad",
     "def": "Het werk dat is aangevraagd en nog niet af is; de leeftijd ervan zegt hoe lang iets wacht."
    }
   ]
  },
  {
   "id": "perf.kpis.predict",
   "gist": "Behoud een voorlopend cijfer alleen als het in handen van het team ligt en het resultaat echt beweegt; toets dat met lijnen en vertraging.",
   "title": "Voorspelt het echt?",
   "pre": [
    {
     "q": "Een planner stelt het aantal gehouden planningsoverleggen voor als voorlopend cijfer voor leverbetrouwbaarheid. De ploeg bepaalt dat cijfer volledig zelf. Wat is het grootste risico?",
     "options": [
      "Het aantal kan omhoog gaan terwijl de leverbetrouwbaarheid gelijk blijft",
      "Het overleg kost de ploeg meer tijd dan het cijfer oplevert",
      "Het cijfer is lastig te tellen, omdat overleggen vaak niet worden vastgelegd",
      "Het cijfer meet het resultaat te laat om er nog op bij te sturen"
     ],
     "answer": "Het aantal kan omhoog gaan terwijl de leverbetrouwbaarheid gelijk blijft",
     "why": "Wat een team makkelijk kan bewegen, voorspelt vaak weinig. Overleggen houden is een activiteit die kan stijgen zonder effect op de levering. Tijd en registratie zijn op te lossen; een cijfer dat niets voorspelt niet."
    }
   ],
   "parts": [
    {
     "id": "two",
     "title": "Twee eisen aan een voorlopend cijfer",
     "model": {
      "id": "perf.kpis.predict.two",
      "after": 1
     },
     "teach": [
      "Een voorlopend cijfer moet aan twee eisen voldoen. Het ligt in de handen van het team: zij kunnen het deze week bewegen. En het is voorspellend: stijgt het, dan volgt het resultaat later. Mist één eis, dan houd je een bordcijfer over.",
      "De twee eisen trekken aan elkaar. Wat een team makkelijk kan bewegen, zoals het aantal gehouden overleggen, voorspelt vaak weinig. Wat veel voorspelt, zoals de leverbetrouwbaarheid van een leverancier, ligt niet in de handen van het team. Kies daarom het cijfer dat zo dicht mogelijk bij het resultaat ligt en dat het team nog zelf kan bewegen."
     ],
     "why": [
      "Een cijfer dat het team niet kan bewegen levert geen actie op. Een cijfer dat het resultaat niet beweegt, levert acties op die niets doen.",
      "Wat makkelijk te halen is, wordt vooral gehaald. Daarom zegt een cijfer dat altijd groen is zelden iets over het resultaat."
     ],
     "simpler": [
      "Denk aan een stuur en een motor. Het stuur kun je zelf bewegen, maar het zegt niets over hoe snel je gaat. De motor bepaalt de snelheid, maar die heb je niet altijd in de hand. Je zoekt beide.",
      "Denk aan het aantal pennen op je bureau. Dat kun je makkelijk verhogen, maar je werk wordt er niet beter van. Wat gemakkelijk te veranderen is, hoeft dus nog niets te voorspellen."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "lines",
     "title": "Twee lijnen naast elkaar",
     "teach": [
      "Of een cijfer echt voorspelt, toets je met data die er al is. Zet het voorlopende cijfer en het resultaat per week in één grafiek onder elkaar, over minstens een kwartaal. Kijk: gaat de ene lijn omhoog, volgt dan de andere? Je rekent niets uit, je leest.",
      "Lees voorzichtig en kijk naar alle weken, ook die waarin het tegenviel. Bewegen twee lijnen samen, dan is dat een aanwijzing en geen bewijs: een derde oorzaak kan beide sturen. Vraag aan de ploeg waarom het zou werken. Is er geen verhaal bij, dan blijf je sceptisch."
     ],
     "why": [
      "Het team heeft de data al, dus de toets kost geen nieuw onderzoek. Twee lijnen onder elkaar zijn in een minuut te lezen.",
      "Samenvallen is niet hetzelfde als oorzaak. Een verhaal over hoe het werkt maakt van toeval een verklaring die je kunt toetsen."
     ],
     "simpler": [
      "Denk aan ijsverkoop en zonnebrand. Beide stijgen in de zomer, maar het ijs veroorzaakt de zonnebrand niet. De zon staat achter allebei. Zo kan een derde oorzaak twee lijnen laten samenlopen.",
      "Denk aan twee wandelaars die dezelfde kant op lopen. Dat zegt nog niet dat de een de ander volgt. Je moet weten waarom: kennen ze elkaar, of lopen ze toevallig dezelfde route?"
     ],
     "pictures": [
      {
       "id": "perf.kpis.twolines",
       "alt": "Twee wekelijkse lijnen onder elkaar: het voorlopende cijfer stijgt eerst, het resultaat stijgt een paar weken later in dezelfde vorm."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "delay",
     "title": "De vertraging",
     "teach": [
      "Een voorlopend cijfer werkt niet meteen door. Materiaal dat deze week op tijd klaarligt, geeft pas na twee tot drie weken betere leveringen, omdat de orders nog door de fabriek moeten. Schuif de lijn in gedachten die weken op: valt hij dan samen met het resultaat? Zo toets je de verwachte vertraging tussen twee lijnen.",
      "Schat de vertraging eerst uit het proces, niet uit de grafiek. Zoek je alleen in de grafiek, dan vind je altijd wel een verschuiving die past, ook door toeval. Zeg vooraf: ik verwacht drie weken, en toets dat."
     ],
     "why": [
      "Een order heeft tijd nodig om door het werk te lopen. Wie dezelfde week vergelijkt, kijkt naar het verkeerde moment.",
      "Wie zoekt tot iets past, vindt altijd iets. Een verwachting die vooraf is opgeschreven kan ook fout blijken, en dat maakt de toets eerlijk."
     ],
     "simpler": [
      "Denk aan het zaaien van een tuin. Je ziet pas weken later de planten. Wie de volgende dag naar de grond kijkt en niets ziet, concludeert onterecht dat zaaien niet werkt.",
      "Denk aan een bus die in een dorp aankomt. Je kijkt niet naar de aankomsttijd van vorige week, maar naar het vertrek van toen plus de reistijd. De reistijd is hier de vertraging."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "apart",
     "title": "Als de lijnen niet samen bewegen",
     "teach": [
      "Bewegen de lijnen niet samen, zoek dan eerst de reden voordat je het cijfer schrapt. Drie bekende redenen: de vertraging is veel langer dan je data. Twee oorzaken werken tegelijk, de leverancier verslechtert terwijl het team verbetert. Of het resultaat blijft groen omdat er een buffer is, zoals voorraad.",
      "Kies dan bewust: het cijfer houden en de toets verlengen, de omschrijving aanpassen, of het schrappen en zeggen waarom. Een cijfer dat niets voorspelt blijft niet staan omdat het ooit goed leek."
     ],
     "why": [
      "Een lijn die niet meebeweegt zegt niet altijd dat het cijfer niets doet. Eerst uitsluiten wat de toets verstoort.",
      "Een cijfer dat blijft staan zonder reden, kost aandacht van het team en geeft schijnzekerheid. Een besluit met reden kun je later herzien."
     ],
     "simpler": [
      "Denk aan een verwarming die aan staat terwijl het koud blijft. Misschien staat het raam open of is het huis erg groot. Je schroeft de verwarming niet weg voordat je dat hebt gecontroleerd.",
      "Denk aan een plant die water krijgt maar niet groeit. Ligt het aan het water, het licht of de pot? Eerst de reden zoeken, dan beslissen of je het water laat staan."
     ],
     "example": {
      "kind": "faded",
      "text": "Je bent junior Lean-consultant bij een netbeheerder. Sinds twaalf weken volgen de ploegen het aandeel klussen met materiaal twee dagen voor de start klaar. Dat steeg van 60% naar 85%. De doorlooptijd van aansluitingen, gemiddeld tien weken, bleef gelijk. De teamleider wil het cijfer schrappen.",
      "ask": "Wat onderzoek je eerst, en wat adviseer je?",
      "reveal": "Eerst de vertraging: een aansluiting duurt gemiddeld tien weken, dus na twaalf weken kunnen alleen de eerste weken van de verbetering al doorwerken. Dat is te kort voor een oordeel. Dan een tweede oorzaak: wacht een aansluiting vooral op een vergunning of netcapaciteit, dan helpt materiaal weinig.\n\nAdvies: houd het cijfer, leg een toets vast na twintig weken, en zoek uit welke stap de doorlooptijd echt bepaalt. Schrappen kan daarna nog."
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Het cijfer is groen, maar de uitkomst beweegt niet. Waarom houden we het?”",
   "recall": [
    {
     "kind": "best",
     "q": "Een ploeg zoekt een voorlopend cijfer voor leverbetrouwbaarheid. Kandidaat één: het aantal gehouden overleggen, dat de ploeg zelf bepaalt. Kandidaat twee: het aandeel orders dat met materiaal erbij wordt vrijgegeven, dat planner en inkoop samen sturen. Welke is de beste keuze?",
     "options": [
      "Het aantal gehouden overleggen, want de ploeg heeft het helemaal zelf in handen",
      "Beide in één samengesteld cijfer, zodat de ploeg geen invalshoek hoeft te missen",
      "Het aandeel orders met materiaal erbij, ook al sturen planner en inkoop het samen",
      "Geen van beide, want voorlopende cijfers zijn te onzeker om op te sturen"
     ],
     "answer": "Het aandeel orders met materiaal erbij, ook al sturen planner en inkoop het samen",
     "close": "Het aantal gehouden overleggen, want de ploeg heeft het helemaal zelf in handen",
     "why": "Het materiaalcijfer beweegt de levering echt, en samen sturen is te regelen. Het overlegcijfer is makkelijk, maar kan stijgen zonder effect; het wint alleen als bewezen is dat overleg de levering verbetert."
    },
    {
     "q": "Een weekgrafiek van twaalf weken laat zien dat het voorlopende cijfer en de leverbetrouwbaarheid samen stijgen. De teamleider zegt: “Dus het werkt.” Wat zeg jij?",
     "options": [
      "Het is bewezen, want beide lijnen stijgen al twaalf weken lang samen",
      "Het is een aanwijzing; ik vraag waarom het zou werken en wacht meer weken af",
      "Het is toeval, want twaalf weken zijn te weinig om uit een grafiek iets te halen",
      "Het zegt niets, want met een grafiek van twee lijnen kun je geen oorzaak tonen"
     ],
     "answer": "Het is een aanwijzing; ik vraag waarom het zou werken en wacht meer weken af",
     "why": "Samen bewegen is een aanwijzing, geen bewijs, en een verklaring maakt het toetsbaar. Toeval uitroepen of alles afwijzen gaat te ver."
    },
    {
     "q": "De doorlooptijd van een aansluiting is gemiddeld tien weken. Je volgt sinds zes weken een voorlopend cijfer dat verbetert, maar de doorlooptijd bleef gelijk. Wat concludeer je?",
     "options": [
      "Het cijfer voorspelt niet en kan van het bord, want het resultaat is niet veranderd",
      "Het resultaat is verkeerd gemeten, want na zes weken moet er al iets te zien zijn",
      "Het cijfer is te traag; kies er een dat in dezelfde week meebeweegt",
      "Het is te vroeg: de vertraging is langer dan de zes weken die je hebt gevolgd"
     ],
     "answer": "Het is te vroeg: de vertraging is langer dan de zes weken die je hebt gevolgd",
     "why": "Bij een verwachte vertraging van tien weken kan zes weken niets laten zien. Schrappen op dit moment haalt een cijfer weg dat misschien werkt. Een cijfer dat in dezelfde week meebeweegt, ligt meestal te dicht bij het resultaat om nog bij te sturen."
    },
    {
     "kind": "best",
     "q": "Het voorlopende cijfer stijgt al twintig weken, de leverbetrouwbaarheid blijft op 95%, de doelwaarde. De directeur vraagt of het cijfer weg kan. Wat is het beste antwoord?",
     "options": [
      "Schrappen, want het resultaat zit al op doel en het cijfer kost aandacht",
      "Eerst nagaan of een buffer, zoals voorraad, het resultaat groen houdt",
      "Het doel verhogen, zodat het cijfer weer iets zegt",
      "Laten staan zonder uitzoeken, want een groen cijfer hoeft geen aandacht"
     ],
     "answer": "Eerst nagaan of een buffer, zoals voorraad, het resultaat groen houdt",
     "close": "Schrappen, want het resultaat zit al op doel en het cijfer kost aandacht",
     "why": "Een buffer kan het resultaat verbergen tot de voorraad op is; dan waarschuwt het voorlopende cijfer. Schrappen kan wel als er geen buffer is en het cijfer nooit iets liet zien."
    },
    {
     "q": "Je team verbetert het voorlopende cijfer, maar tegelijk verslechtert een leverancier. De resultaatlijn blijft vlak. Welke verklaring past het best?",
     "options": [
      "Twee oorzaken werken tegelijk en heffen elkaar op",
      "Het cijfer werkt niet en moet van het bord",
      "Het team is het cijfer anders gaan tellen, zodat het beter lijkt",
      "Het resultaat wordt te grof gemeten om iets te zien"
     ],
     "answer": "Twee oorzaken werken tegelijk en heffen elkaar op",
     "why": "Het team verbetert, de leverancier verslechtert en het netto effect is vlak. Het cijfer hoeft dus niet te falen. Neem eerst de tweede oorzaak mee, voordat je aan het cijfer of de meting twijfelt."
    }
   ],
   "practice": [
    {
     "q": "Een voorlopend cijfer moet het resultaat echt voorspellen én het team moet het zelf kunnen bewegen. Wat is er per cijfer aan de hand?",
     "kind": "match",
     "pairs": [
      [
       "Overleggen die de ploeg houdt",
       "Makkelijk te bewegen, voorspelt weinig"
      ],
      [
       "Betrouwbaarheid van de leverancier",
       "Voorspelt veel, maar buiten de handen van het team"
      ],
      [
       "Materiaal klaar vóór de start",
       "Voldoet aan beide, na toetsing"
      ],
      [
       "Tevredenheid per kwartaal",
       "Is een resultaat en komt te laat"
      ]
     ],
     "why": "Elk cijfer wordt langs de twee eisen gelegd: in de handen van het team en beweegt het resultaat echt."
    },
    {
     "q": "Je wilt weten of een voorlopend cijfer van een ploeg het resultaat voorspelt. Je doet dat met twee lijnen in een grafiek. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Beide cijfers per week verzamelen",
      "Ze onder elkaar in één grafiek zetten",
      "Kijken of de lijnen samen bewegen",
      "De ploeg vragen wat het gevonden verband kan verklaren"
     ],
     "why": "Zonder cijfers per week is er niets te tekenen, pas in de grafiek zie je of ze samen bewegen, en dan vraag je naar de verklaring. Die maakt van een aanwijzing iets wat je kunt toetsen."
    },
    {
     "q": "Je zet een voorlopend cijfer, dat eerder hoort te bewegen dan het resultaat, met de leverbetrouwbaarheid in één grafiek. Je verwacht dat de levering ongeveer twee weken later meebeweegt. Wat hoort bij een eerlijke toets? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Je schat de vertraging eerst uit hoe het werk loopt",
      "Je schuift de lijn tot hij past en noemt dat dan de vertraging",
      "Je noemt vooraf hoeveel weken je verwacht",
      "Je kijkt ook naar weken waarin het resultaat tegenviel",
      "Een kort stuk van drie weken is genoeg voor een zeker oordeel"
     ],
     "answers": [
      "Je schat de vertraging eerst uit hoe het werk loopt",
      "Je noemt vooraf hoeveel weken je verwacht",
      "Je kijkt ook naar weken waarin het resultaat tegenviel"
     ],
     "why": "Een vertraging die je vooraf uit het werk schat, kan fout blijken en maakt de toets eerlijk. Ook slechte weken horen erbij. Schuiven tot het past vindt altijd iets, en drie weken is te kort."
    }
   ],
   "situation": {
    "scene": "Je zit bij een onderdelenfabrikant. Het team volgt sinds acht weken het aandeel orders dat met al het materiaal wordt vrijgegeven. Leverbetrouwbaarheid is gelijk gebleven. De plantmanager zegt: “Dit cijfer doet niets.”",
    "ask": "Wat zeg je, en wat stel je voor?",
    "model": "Ik vraag eerst welke vertraging we verwachten: orders hebben ongeveer vier weken doorlooptijd, dus acht weken is ruim genoeg om een eerste beweging te zien. Ik leg de twee lijnen per week onder elkaar en kijk of de ene de andere volgt. Volgt hij niet, dan zoek ik een tweede oorzaak, zoals een leverancier. Pas daarna besluit ik of het cijfer blijft.",
    "rubric": [
     "Noemt de verwachte vertraging en toetst die vooraf",
     "Legt de twee lijnen naast elkaar",
     "Zoekt een tweede oorzaak voordat het cijfer wordt geschrapt"
    ],
    "pushback": {
     "lines": [
      "“Acht weken is genoeg. Ik heb geen tijd voor nog een toets.”",
      "“De ploeg doet er toch al alles aan. Waarom nog een grafiek?”"
     ],
     "model": "“Ik snap dat u snel wilt weten of het werkt. De grafiek kost een uur en voorkomt dat we een cijfer schrappen dat misschien werkt, of houden dat niets doet. Dan beslissen we met een reden.”",
     "rubric": [
      "Erkent de tijdsdruk",
      "Houdt de toets klein, een uur",
      "Koppelt de toets aan een besluit met reden"
     ]
    }
   },
   "sayIt": "Leg een plantmanager in 60 seconden uit hoe je toetst of een voorlopend cijfer het resultaat echt voorspelt, met twee lijnen en een vertraging.",
   "terms": [
    {
     "term": "Voorspellend",
     "def": "Een voorlopend cijfer dat het resultaat later echt beweegt, en niet alleen tegelijk toevallig meebeweegt."
    },
    {
     "term": "Vertraging tussen twee lijnen",
     "def": "De weken die tussen een beweging van het voorlopende cijfer en het resultaat zitten."
    },
    {
     "term": "Bordcijfer",
     "def": "Een cijfer op het bord dat een van de twee eisen mist: het team kan het niet bewegen, of het beweegt het resultaat niet."
    }
   ]
  },
  {
   "id": "perf.kpis.activity",
   "gist": "Een tellende activiteit voorspelt pas als ze het werk verandert; wees eerlijk over uitkomsten die te traag zijn en stel de vragen die geloofwaardig maken.",
   "title": "Activiteit is nog geen voorspeller",
   "pre": [
    {
     "q": "Een bedrijf telt maandelijks de gehouden toolboxbijeenkomsten over veiligheid en noemt dat een voorlopend cijfer voor minder ongevallen. Het aantal stijgt, de ongevallen niet. Wat is de meest waarschijnlijke reden?",
     "options": [
      "Ongevallen zijn te zeldzaam om er iets over te kunnen zeggen",
      "De bijeenkomsten worden te vroeg in de maand gehouden om nog te werken",
      "Het cijfer telt wat er gedaan is, niet of het gedrag verandert",
      "Het cijfer wordt door te weinig mensen bekeken om er iets mee te doen"
     ],
     "answer": "Het cijfer telt wat er gedaan is, niet of het gedrag verandert",
     "why": "Een bijeenkomst houden is een activiteit. Zonder verandering in het werk kan het aantal stijgen en blijven de ongevallen gelijk."
    }
   ],
   "parts": [
    {
     "id": "count",
     "title": "Tellen wat er gedaan is",
     "teach": [
      "Veel “voorlopende” cijfers zijn activiteitentellers: gehouden toolboxen, uitgevoerde audits, afgeronde trainingen. Ze zijn makkelijk te halen, dus mensen leren ze vullen. Het cijfer wordt groen terwijl het werk gelijk blijft. Een activiteit voorspelt pas als ze het gedrag of de situatie verandert.",
      "Test het met de vraag: als dit cijfer op doel zit, wat is er dan anders in het werk? Kan niemand dat zeggen, dan is het een activiteitenteller. Dit staat bekend als de wet van Goodhart. De bekende zin “als een maat een doel wordt, is het geen goede maat meer” is van antropoloog Marilyn Strathern (1997). Econoom Charles Goodhart schreef in 1975 dat een statistisch verband instort zodra je erop gaat sturen. Bij gedrag kom je hierop terug."
     ],
     "why": [
      "Wat makkelijk te halen is, wordt gehaald. Zo meet het cijfer vooral de moeite om het te vullen en niet of het werk beter is.",
      "De vraag naar wat er anders is dwingt je een verband te beschrijven tussen de activiteit en het resultaat. Zonder dat verband is het cijfer niets meer dan een telling."
     ],
     "simpler": [
      "Denk aan een school die telt hoeveel huiswerk is uitgedeeld. Het aantal kan steeds hoger worden terwijl niemand iets leert. Pas als de leerlingen beter worden, zegt het iets.",
      "Denk aan een sportschool die telt hoeveel leden binnenkomen. De drukte kan groot zijn terwijl niemand sterker wordt. Binnenkomen is activiteit, sterker worden is het effect."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "slow",
     "title": "Uitkomsten die te traag zijn",
     "model": {
      "id": "perf.kpis.activity.slow",
      "after": 1
     },
     "teach": [
      "Sommige uitkomsten komen te laat om mee te sturen. Veiligheid: een zwaar ongeval is zeldzaam en komt achteraf. Klantloyaliteit: die zie je pas jaren later. Een net dat over tien jaar nog houdt: daar kun je niet op wachten. Wachten op het resultaat is dan geen optie.",
      "Gebruik dan twee soorten cijfers naast elkaar. De Britse toezichthouder HSE adviseert in zijn gids voor procesveiligheid (HSG254, 2006) bij elk belangrijk risicobeheersingssysteem een voorlopend én een achterlopend cijfer: dubbele zekerheid. Het voorlopende cijfer laat zien of de maatregel wordt uitgevoerd zoals bedoeld, zoals inspecties op tijd. Het achterlopende telt waar de maatregel faalde, ook bij bijna-ongevallen. Je wacht dus niet op het zware ongeval."
     ],
     "why": [
      "Als het resultaat te traag komt, blijft er niets over om bij te sturen. Dan is een voorlopend cijfer het enige dat je op tijd kunt zien.",
      "Het cijfer “inspecties op tijd” is zelf ook een telling van activiteit. Het achterlopende cijfer ernaast laat zien of die activiteit de fouten echt vangt; samen zeggen ze meer dan elk apart."
     ],
     "simpler": [
      "Denk aan het onderhoud van een auto. Je wacht niet tot de motor stukgaat, je controleert olie en banden op tijd. Dat is het voorlopende cijfer. De pech zelf is het achterlopende cijfer.",
      "Denk aan een brug. Je wacht niet tot hij instort om te weten of hij veilig is. Je inspecteert hem regelmatig. De inspectie zegt iets over de maatregel, de instorting zou het resultaat zijn."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "honest",
     "title": "Eerlijk over onzekerheid",
     "teach": [
      "Wees eerlijk over wat je niet weet. Zeg bij een voorlopend cijfer wat je weet, wat je vermoedt en wat je toetst. Bijvoorbeeld: “We weten dat materiaal op tijd en leveren op tijd samen bewegen. We vermoeden dat het een oorzaak is. We toetsen dat dit kwartaal.” Dat maakt je geloofwaardiger dan een zeker verhaal dat later niet klopt.",
      "De methode 4DX (McChesney, Covey en Huling, 2012) vraagt hetzelfde van een lead measure: voorspellend en beïnvloedbaar. Zie het als advies uit de praktijk. De voorbeelden in het boek komen uit het eigen klantwerk van de schrijvers; bij het schrijven van deze les is geen onafhankelijke evaluatie gevonden."
     ],
     "why": [
      "Wie zeker doet en later ongelijk krijgt, verliest het vertrouwen van het team. Wie onzekerheid benoemt, kan blijven bijsturen.",
      "Een methode die populair is, hoeft niet bewezen te zijn. Door te zeggen hoe sterk de bewijslast is, houd je de lezer kritisch."
     ],
     "simpler": [
      "Denk aan een weerbericht dat zegt: dertig procent kans op regen. Dat is eerlijk over onzekerheid. Je neemt een paraplu mee of niet, en vertrouwt het volgende bericht meer dan iemand die zeker beweert dat het droog blijft.",
      "Denk aan een boek dat een dieet aanbeveelt zonder onderzoek. Het kan helpen, maar je weet het niet. Zeg je dat erbij, dan houdt de lezer een eigen oordeel."
     ],
     "example": {
      "kind": "faded",
      "text": "Je bent junior Lean-consultant bij een netbeheerder. De directeur wil een voorlopend cijfer voor “een net dat over tien jaar nog goed werkt”. De afdeling stelt voor het aantal uitgevoerde inspecties per jaar te tellen. Dat aantal is al drie jaar op doel.",
      "ask": "Wat zeg je over dit cijfer, en wat zeg je over wat je niet weet?",
      "reveal": "Aantal inspecties is een activiteit. Het zegt dat het gedaan is, niet of kabels langer meegaan. Vraag wat er anders is als het op doel zit: bijvoorbeeld het aandeel bevindingen dat binnen de termijn is opgelost.\n\nZeg eerlijk: de uitkomst, een net dat in 2036 nog goed is, kunnen we nu niet meten. We volgen een voorlopend cijfer, een achterlopend cijfer ernaast, en leggen na een paar jaar vast of ze bij elkaar passen."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "questions",
     "title": "De vragen die je stelt",
     "teach": [
      "Een senior stelt bij elk voorlopend cijfer een paar vragen. Wat zou waar moeten zijn om het resultaat te laten bewegen? Wat doet iemand anders als dit cijfer rood is? Hoe kan het worden gehaald zonder dat het werk verandert? Welk resultaat meten we ernaast om te zien of het klopt?",
      "De vragen zijn geen aanval maar een uitnodiging om samen te kijken. Stel ze rustig, met de eigenaar erbij, en schrijf de antwoorden op. Een cijfer dat deze vragen overleeft, mag staan."
     ],
     "why": [
      "Elke vraag toetst een andere zwakte: het ontbrekende verband, het ontbrekende gedrag, het gemakkelijke vullen en de ontbrekende controle.",
      "Een eigenaar die zich aangevallen voelt, gaat het cijfer verdedigen. Samen kijken laat de eigenaar juist meedenken over wat het cijfer waard is."
     ],
     "simpler": [
      "Denk aan een monteur die een auto keurt. Hij loopt een lijstje vragen langs en stelt ze rustig. De auto die ze overleeft, mag de weg op. Niemand voelt zich beschuldigd.",
      "Denk aan een collega die zegt: leg me eens uit hoe dit werkt. Dat is geen aanval. Door het uit te leggen merk je zelf waar het verhaal gaten heeft."
     ],
     "ask": [
      "r3",
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “We halen het doel elke maand. Dus waarom zijn de ongevallen niet minder?”",
   "recall": [
    {
     "q": "Een afdeling meldt dat ze al een jaar de geplande audits uitvoert, maar de fouten bij klanten dalen niet. Welke vraag stel je als eerste?",
     "options": [
      "Waarom doen jullie niet nog meer audits per maand, zodat het cijfer hoger wordt?",
      "Wie heeft de laatste audits gedaan, en wanneer?",
      "Kunnen de audits sneller worden afgerond, zodat er meer tijd overblijft?",
      "Wat is er in het werk anders nu de audits worden uitgevoerd?"
     ],
     "answer": "Wat is er in het werk anders nu de audits worden uitgevoerd?",
     "why": "Zonder verandering in het werk telt het cijfer alleen de activiteit. Meer of snellere audits lost dat niet op."
    },
    {
     "q": "Een directeur wil wachten met een beslissing over veiligheid tot er een zwaar ongeval is geweest om te zien of de maatregelen werken. Wat zeg je?",
     "options": [
      "Dat klopt: een ongeval laat als enige zien of een maatregel werkt",
      "Een ongeval komt te zeldzaam en te laat; zet er een voorlopend cijfer naast",
      "Kijk naar inspecties, want veiligheid zelf is niet te meten",
      "Wacht op drie ongevallen, dan is het beeld betrouwbaar"
     ],
     "answer": "Een ongeval komt te zeldzaam en te laat; zet er een voorlopend cijfer naast",
     "why": "Dubbele zekerheid: een voorlopend cijfer, zoals inspecties op tijd, naast een achterlopend cijfer dat ook bijna-ongevallen telt. Wachten op ongevallen komt te laat, en alleen inspecties tellen controleert niet of ze iets doen."
    },
    {
     "q": "Je stuurt bij een netbeheerder op “aantal inspecties”, als voorlopend cijfer voor een betrouwbaar stroomnet. De directeur vraagt of het net daarmee over tien jaar nog goed is. Wat is het eerlijke antwoord?",
     "options": [
      "Dat weten we nog niet; we toetsen het verband met cijfers over uitval",
      "Ja, want de inspecties worden al drie jaar gehaald en dat is een goed teken",
      "Nee, inspecties zijn een activiteit, en een activiteit voorspelt niets",
      "Dat is pas te zeggen als er een kabel uitvalt; tot dan volgen we het aantal"
     ],
     "answer": "Dat weten we nog niet; we toetsen het verband met cijfers over uitval",
     "why": "Eerlijk zijn over wat je niet weet, met een plan om het te toetsen, is geloofwaardiger dan een zeker ja of nee. Wachten op uitval haalt de toets weg, en inspecties kunnen wel iets voorspellen als ze het werk veranderen."
    },
    {
     "kind": "best",
     "q": "Een manager wil het aantal toolboxbijeenkomsten verhogen als voorlopend cijfer voor veiligheid. Wat is de beste eerste reactie?",
     "options": [
      "Akkoord, meer bijeenkomsten maken het team vanzelf veiliger",
      "Afwijzen, want een bijeenkomst is een activiteit en geen voorspeller",
      "Vragen wat er in het werk anders is als het aantal op doel zit",
      "Een hoger doel voor het aantal bijeenkomsten stellen, voor de motivatie"
     ],
     "answer": "Vragen wat er in het werk anders is als het aantal op doel zit",
     "close": "Afwijzen, want een bijeenkomst is een activiteit en geen voorspeller",
     "why": "De vraag toetst het verband zonder het idee af te schieten. Afwijzen heeft gelijk dat het een activiteit is, maar sluit uit dat een bijeenkomst gedrag verandert; het zou winnen als dat is bewezen."
    },
    {
     "q": "De eigenaar van een voorlopend cijfer verdedigt het fel nadat je een kritische vraag stelde. Wat doe je het best?",
     "options": [
      "Doorvragen tot de eigenaar toegeeft dat het cijfer niets voorspelt",
      "Het cijfer meteen van het bord halen en het later uitleggen",
      "De vraag aan de manager van de eigenaar stellen, zodat die zich minder aangevallen voelt",
      "De vragen samen met de eigenaar langslopen en de antwoorden opschrijven"
     ],
     "answer": "De vragen samen met de eigenaar langslopen en de antwoorden opschrijven",
     "why": "Samen kijken laat de eigenaar meedenken. Doorvragen of het cijfer weghalen voelt als een aanval, en de manager erbij halen maakt het groter."
    }
   ],
   "practice": [
    {
     "q": "Welke van deze cijfers zijn eerder een activiteitenteller dan een voorspeller? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Aantal gehouden toolboxbijeenkomsten",
      "Aandeel bevindingen uit inspecties dat op tijd is opgelost",
      "Aantal afgeronde trainingen",
      "Aandeel klussen met materiaal klaar twee dagen voor de start",
      "Aantal uitgevoerde audits"
     ],
     "answers": [
      "Aantal gehouden toolboxbijeenkomsten",
      "Aantal afgeronde trainingen",
      "Aantal uitgevoerde audits"
     ],
     "why": "Aantallen gedane dingen zijn makkelijk te vullen. Bevindingen die zijn opgelost en materiaal dat klaarligt tonen dat het werk verandert."
    },
    {
     "q": "Je denkt dat een cijfer van nu iets zegt over een resultaat dat pas over jaren zichtbaar is. Je legt dat eerlijk uit aan de directie. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Zeggen wat je nu al in de cijfers ziet",
      "Zeggen welke oorzaak je daarachter vermoedt",
      "Zeggen hoe en wanneer je dat vermoeden toetst",
      "Na de toetsperiode vertellen wat je vond"
     ],
     "why": "Eerst wat zeker is, dan de aanname, dan het plan om het te toetsen en tot slot wat de toets liet zien."
    },
    {
     "q": "Iemand stelt een cijfer voor dat een resultaat moet voorspellen, maar alleen een activiteit telt. Je stelt vier vragen. Welke zwakte legt elke vraag bloot?",
     "kind": "match",
     "pairs": [
      [
       "Wat zou waar moeten zijn om het resultaat te bewegen?",
       "Misschien heeft het geen verband met het resultaat"
      ],
      [
       "Wat doet iemand anders als dit rood is?",
       "Misschien doet niemand er iets door"
      ],
      [
       "Hoe haal je het zonder dat het werk verandert?",
       "Het is te halen zonder beter werk"
      ],
      [
       "Welk resultaat meten we ernaast?",
       "Winst hier kan ongemerkt elders schade geven"
      ]
     ],
     "why": "Elke vraag legt iets anders bloot: of het resultaat echt van het cijfer afhangt, of iemand erdoor handelt, of je het kunt halen zonder beter werk en of je ziet wat de winst elders kost."
    }
   ],
   "situation": {
    "scene": "Je zit bij een chemisch bedrijf. Het veiligheidsteam rapporteert elke maand het aantal uitgevoerde veiligheidsrondes, steeds op doel. Het aantal bijna-ongevallen neemt toe. De directeur vraagt: “Het cijfer is groen. Wat moet ik hiermee?”",
    "ask": "Wat zeg je, en welke vragen stel je?",
    "model": "Het cijfer zegt dat de rondes gedaan zijn, niet dat het veiliger wordt. Ik vraag: wat is er in het werk anders als de rondes op doel zijn, en wat doet iemand anders als het cijfer rood is? Ik stel voor het aandeel bevindingen dat binnen de termijn is opgelost ernaast te zetten, en eerlijk te zeggen dat we het verband met ongevallen nog toetsen.",
    "rubric": [
     "Noemt het cijfer een activiteit en geen voorspeller",
     "Stelt de vragen over wat er anders is en wat iemand doet bij rood",
     "Is eerlijk over wat nog niet bekend is en stelt een toets voor"
    ],
    "pushback": {
     "lines": [
      "“We halen elke maand het doel. U zegt nu dat het veiligheidsteam het slecht doet?”",
      "“Wat moet ik dan aan de raad van bestuur zeggen als dit cijfer niet meer groen is?”"
     ],
     "model": "“Nee, het team doet wat is gevraagd en dat zie je in het cijfer. Ik wil er één cijfer naast zetten dat laat zien of de rondes effect hebben. Naar de raad zegt u: we weten dat de rondes gebeuren, we toetsen dit kwartaal of ze het risico verlagen.”",
     "rubric": [
      "Verdedigt het team",
      "Stelt een tweede cijfer voor dat effect laat zien",
      "Geeft de directeur een eerlijke zin voor de raad"
     ]
    }
   },
   "sayIt": "Leg een directeur in 60 seconden uit waarom een telling van uitgevoerde activiteiten nog geen voorlopend cijfer is, en welke vraag je daarbij stelt.",
   "terms": [
    {
     "term": "Activiteitenteller",
     "def": "Een cijfer dat telt wat er gedaan is, zoals gehouden bijeenkomsten, zonder te laten zien dat het werk verandert."
    },
    {
     "term": "Dubbele zekerheid",
     "def": "Bij een belangrijk risicobeheersingssysteem een voorlopend en een achterlopend cijfer gebruiken die elkaar controleren (HSE, HSG254)."
    },
    {
     "term": "Lead measure",
     "def": "In de methode 4DX een cijfer dat voorspellend en beïnvloedbaar moet zijn; praktijkadvies zonder bekende onafhankelijke evaluatie."
    }
   ]
  },
  {
   "id": "perf.kpis.drivers",
   "gist": "Een driverboom zet een resultaat bovenaan en vraagt stap voor stap waar het van afhangt, tot je de oorzaken op één plaatje ziet.",
   "title": "Een driverboom in één plaatje",
   "pre": [
    {
     "q": "Een netbeheerder wil de doorlooptijd van een nieuwe aansluiting verkorten: de tijd van de aanvraag van de klant tot een werkende aansluiting. Waar begin je om te zien waar de tijd zit?",
     "options": [
      "Met een doel per ploeg, zodat iedereen sneller werkt",
      "Met het snelste project als norm voor de rest",
      "Met de vraag waar de doorlooptijd van afhangt",
      "Met een lijst van klachten van klanten over de wachttijd"
     ],
     "answer": "Met de vraag waar de doorlooptijd van afhangt",
     "why": "Eerst moet je zien waaruit de doorlooptijd bestaat. Een doel per ploeg of een norm van het snelste project zegt nog niet waar de tijd blijft, en klachten laten alleen zien dát het lang duurt."
    }
   ],
   "parts": [
    {
     "id": "top",
     "title": "Bovenaan een resultaat",
     "teach": [
      "Een resultaat is wat je uiteindelijk wilt zien bewegen, zoals de doorlooptijd van een nieuwe aansluiting: de tijd van de aanvraag van de klant tot een werkende aansluiting. Zo’n resultaat is groot en je kunt er niet direct iets aan doen. “Sneller werken” zegt de ploeg niets.\n\nEen driverboom maakt het resultaat kleiner. Je zet het bovenaan en vraagt wat eronder zit."
     ],
     "why": [
      "Een groot resultaat heeft veel oorzaken door elkaar. Door het bovenaan te zetten en stap voor stap uit elkaar te halen, zie je welke oorzaak je kunt aanpakken."
     ],
     "simpler": [
      "Denk aan een winkelmandje met een onverwacht hoge rekening. “Het is te duur” helpt niet. Pas als je het mandje leegmaakt en per product kijkt, zie je waar het geld heen gaat."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "depends",
     "title": "Waar hangt dit van af?",
     "teach": [
      "De vraag die de boom bouwt is steeds dezelfde: “waar hangt dit van af?” Voor de doorlooptijd van een aansluiting zijn er drie antwoorden: de voorbereiding, het wachten op een ploeg en het uitvoeren. Elk antwoord is een driver: iets waar het resultaat erboven van afhangt. Elke driver is een tak van de boom.\n\nDaarna stel je dezelfde vraag per tak, tot je bij iets komt waar iemand iets aan kan doen.",
      "Een goede tak voldoet aan twee eisen. De takken onder één punt overlappen niet, zodat niemand dezelfde tijd twee keer telt. En samen vertellen ze het hele verhaal: ontbreekt er een stuk, dan is de boom niet compleet. Bij twijfel schrijf je de takken op losse briefjes en schuif je ze rond."
     ],
     "why": [
      "Dezelfde vraag steeds opnieuw stellen is genoeg om een boom te bouwen. Elk antwoord wordt een tak, en je hoeft niets te kunnen rekenen.",
      "Overlap maakt dat twee teams dezelfde tijd claimen, en een gat betekent dat je een oorzaak mist. Een boom die niet klopt wijst de verkeerde kant op."
     ],
     "simpler": [
      "Denk aan een kind dat steeds “waarom?” vraagt. Elk antwoord leidt tot een nieuwe vraag. De boom doet hetzelfde, maar dan met “waar hangt dit van af?”, tot je bij iets bent waar iemand iets aan kan doen.",
      "Denk aan het opdelen van een taart. Twee stukken mogen niet over elkaar liggen en samen moet het de hele taart zijn. Anders ontstaat er ruzie over een stuk, of ontbreekt er een."
     ],
     "ask": [
      "r1",
      "c1",
      "c2"
     ]
    },
    {
     "id": "read",
     "title": "Een boom lezen",
     "model": {
      "id": "perf.kpis.drivers.read",
      "after": "example"
     },
     "teach": [
      "Lees een boom van boven naar beneden met de vraag “waar hangt dit van af?”, en van onder naar boven met “wat verandert er bovenaan als dit beter wordt?”. De onderste takken zijn de plekken waar een team iets kan doen. Daarna geef je zo’n tak een eigenaar en een cijfer per week. Hier gaat het om de vorm."
     ],
     "why": [
      "Boven naar beneden zoekt de oorzaak, onder naar boven laat zien wat een verbetering oplevert. Samen wijzen ze waar je kunt beginnen."
     ],
     "simpler": [
      "Denk aan een routekaart met een eindbestemming bovenaan. Van boven naar beneden zie je welke wegen erheen leiden, van onder naar boven zie je welke bestemming een weg bereikt."
     ],
     "example": {
      "kind": "worked",
      "text": "Een netbeheerder ziet dat nieuwe aansluitingen te lang duren. Bovenaan staat de doorlooptijd van een nieuwe aansluiting. Daaronder drie takken: voorbereiding, wachten op een ploeg en uitvoeren.\n\nVoorbereiding splitst in intake en ontwerp en vergunningen. Wachten op een ploeg splitst in te weinig ploegen en klussen die niet klaar zijn voor de start. Uitvoeren splitst in de klus zelf en meter plaatsen.\n\nLees de boom van onder naar boven: als meer klussen klaar zijn voor de start, hoeven ze minder vaak opnieuw te worden ingepland. Dan daalt het wachten op een ploeg en daarmee de doorlooptijd. Of dit de grootste tak is, laat pas data zien. Dat komt in het volgende niveau."
     },
     "ask": [
      "r2",
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Waar hangt dit eigenlijk van af? Laten we het eens opschrijven.”",
   "recall": [
    {
     "q": "Klanten wachten lang op een aansluiting. Je maakt een driverboom: bovenaan één vak en daaronder, tak voor tak, waar dat van afhangt. Wat zet je bovenaan?",
     "options": [
      "De ploeg die in het veld het meeste aan het wachten kan doen",
      "Het resultaat dat je wilt laten bewegen, zoals doorlooptijd",
      "De oorzaak die je als eerste in het veld wilt aanpakken",
      "Het doel voor volgend jaar, als één getal"
     ],
     "answer": "Het resultaat dat je wilt laten bewegen, zoals doorlooptijd",
     "why": "De boom begint bij wat je uiteindelijk wilt zien bewegen. Een ploeg en een oorzaak horen onderin, en het doel is een getal bij het resultaat, niet het resultaat zelf."
    },
    {
     "q": "In een boom voor de doorlooptijd staan onder “wachten op een ploeg” de takken “te weinig ploegen” en “klussen die niet klaar zijn voor de start”. Welke vraag leidde tot deze takken?",
     "options": [
      "Wie is eigenaar van het wachten op een ploeg?",
      "Hoe groot is het wachten op een ploeg in weken?",
      "Waar hangt het wachten op een ploeg van af?",
      "Wat kost het wachten op een ploeg per jaar?"
     ],
     "answer": "Waar hangt het wachten op een ploeg van af?",
     "why": "Elke tak is een antwoord op “waar hangt dit van af?”. Eigenaar, omvang en kosten zijn goede vervolgvragen, maar ze leveren geen nieuwe takken."
    },
    {
     "q": "Een boom splitst de tijd voor een aansluiting op in delen. Onder “voorbereiding” staan de takken “intake” en “ontwerp en vergunningen”. Een collega zet daar “vergunningen aanvragen” als derde tak naast. Wat is er mis?",
     "hint": "Ga na onder welke tak een vergunningsaanvraag nu al valt.",
     "options": [
      "De boom wordt te diep om nog op één pagina te kunnen passen",
      "Er staat geen cijfer bij de tak, dus je kunt hem niet met data toetsen",
      "De takken overlappen, dus dezelfde tijd wordt twee keer geteld",
      "Er mist een eigenaar, dus niemand kan de tak aansturen"
     ],
     "answer": "De takken overlappen, dus dezelfde tijd wordt twee keer geteld",
     "why": "Vergunningen zitten al in “ontwerp en vergunningen”, dus de tijd telt dubbel. Cijfer en eigenaar komen later, en de diepte is hier niet het probleem."
    },
    {
     "kind": "best",
     "q": "Je tekent een boom: bovenaan de doorlooptijd, daaronder de dingen waar die van afhangt. Een teamleider vraagt waarom: “We willen gewoon sneller werken.” Wat is je beste antwoord?",
     "options": [
      "Zo zie je welke tak de meeste tijd kost en waar extra inzet loont",
      "Zo zie je dat de teams samen een deel van het resultaat dragen",
      "Zo kan ik per ploeg een doel zetten dat bij hun werk past",
      "Zo hoef je niet te rekenen, want het plaatje zegt genoeg"
     ],
     "answer": "Zo zie je welke tak de meeste tijd kost en waar extra inzet loont",
     "close": "Zo kan ik per ploeg een doel zetten dat bij hun werk past",
     "why": "De boom laat zien waar sneller werken effect heeft, en dat spreekt de teamleider aan. Doelen per ploeg zijn een goed vervolg, maar komen na de boom. Dat teams samen het resultaat dragen klopt, maar zegt niet waar je begint, en een plaatje vervangt het rekenen niet."
    }
   ],
   "practice": [
    {
     "q": "Elk resultaat hangt van andere dingen af: de drivers. Welke driver hoort bij welk resultaat?",
     "kind": "match",
     "pairs": [
      [
       "Doorlooptijd van een aansluiting",
       "Tijd voor ontwerp en vergunningen"
      ],
      [
       "Kosten per goed stuk",
       "Materiaalkosten per stuk"
      ],
      [
       "Duur van een stroomstoring",
       "Aanrijtijd van de storingsmonteur"
      ],
      [
       "Leverbetrouwbaarheid",
       "Materiaal op voorraad bij de start van de order"
      ]
     ],
     "why": "Elke driver is een onderdeel waar het resultaat erboven van afhangt: ontwerp en vergunningen bepalen mee de doorlooptijd, materiaalkosten de kosten per goed stuk, de aanrijtijd de duur van de storing en de voorraad de levering."
    },
    {
     "q": "Je wilt een resultaat opsplitsen in een boom van dingen waar het van afhangt, een driverboom. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Kies het resultaat en zet het bovenaan",
      "Vraag waar het van afhangt",
      "Schrijf de antwoorden als takken eronder",
      "Stel dezelfde vraag bij elke tak"
     ],
     "why": "Je begint bij het resultaat en stelt dan steeds dezelfde vraag, tak voor tak. Wie eerst takken verzint, bouwt een boom zonder top."
    },
    {
     "q": "In een boom splits je een resultaat op in takken: de dingen waar het van afhangt. Waaraan moeten de takken onder hetzelfde vak voldoen? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "De takken zijn ongeveer even groot",
      "Ze overlappen niet",
      "Er staan hooguit drie takken onder een punt",
      "Samen vertellen ze het hele verhaal"
     ],
     "answers": [
      "Ze overlappen niet",
      "Samen vertellen ze het hele verhaal"
     ],
     "why": "Zonder overlap telt niemand dezelfde tijd twee keer, en zonder gat mist er geen oorzaak. Takken mogen flink verschillen in grootte, en hoeveel takken er onder een punt staan, hangt af van waar het resultaat van afhangt."
    }
   ],
   "situation": {
    "scene": "Je bent bij een netbeheerder. De directeur zegt: “De aansluitingen duren te lang, zorg dat het sneller gaat.” Een ploegleider reageert: “Wij werken al zo hard als we kunnen.”",
    "ask": "Hoe help je beiden om te zien waar de tijd zit?",
    "model": "Ik teken met hen een boom op het whiteboard. Bovenaan de doorlooptijd van een nieuwe aansluiting. Dan vraag ik: waar hangt dit van af? Zo komen er drie takken: voorbereiding, wachten op een ploeg en uitvoeren. Per tak vragen we het opnieuw. Daarna kijken we samen waar de tijd het meest zit, en dat is niet vanzelf bij de ploeg.",
    "rubric": [
     "Zet het resultaat bovenaan en stelt de vraag waar het van afhangt",
     "Bouwt takken die niet overlappen en samen het geheel dekken",
     "Laat zien dat het niet vanzelf aan de ploeg ligt"
    ],
    "pushback": {
     "lines": [
      "“Leuk plaatje, maar dat wisten we al. Wat schieten we hiermee op?”",
      "“Straks komt iemand zeggen dat mijn tak te lang duurt, terwijl ik er niets aan kan doen.”"
     ],
     "model": "“De boom laat nog niet zien wat het grootste stuk is, dat doen we straks met cijfers. Nu zorgt hij dat we over dezelfde stukken praten. En de boom wijst geen schuldige aan: hij laat zien waar tijd zit, zodat we samen kunnen kijken wat je nodig hebt.”",
     "rubric": [
      "Erkent dat het plaatje nog geen oplossing is",
      "Legt uit dat de boom eerst een gedeeld beeld geeft",
      "Maakt duidelijk dat het niet om schuld gaat"
     ]
    }
   },
   "sayIt": "Leg een teamleider in 60 seconden uit wat een driverboom is en waarom je bovenaan begint met een resultaat.",
   "terms": [
    {
     "term": "Driverboom",
     "def": "Een plaatje met bovenaan een resultaat en daaronder, stap voor stap, waar het van afhangt."
    },
    {
     "term": "Driver",
     "def": "Iets waar het resultaat erboven van afhangt; elke driver is een tak van de boom."
    },
    {
     "term": "Tak",
     "def": "Een deel van de boom onder een punt; takken onder één punt overlappen niet en vertellen samen het hele verhaal."
    }
   ]
  },
  {
   "id": "perf.kpis.tree",
   "gist": "Een KPI-boom deelt een doel op in drivers, tot je bij cijfers komt waar een team wekelijks op kan sturen.",
   "title": "Van strategie naar de cijfers van een team",
   "pre": [
    {
     "q": "Het directiedoel van een netbeheerder is “kortere doorlooptijden voor nieuwe aansluitingen” (doorlooptijd: de kalendertijd van de aanvraag van de klant tot een werkende aansluiting). Een ploeg in het veld vraagt wat dat voor hen betekent. Wat is het nuttigste antwoord?",
     "options": [
      "Iedere klus sneller doen, zodat de hele keten sneller wordt",
      "Het directiedoel, duidelijk herhaald in ieder teamoverleg",
      "De cijfers in hun eigen werk die de doorlooptijd bepalen",
      "Een link naar het jaarverslag, waarin het doel wordt uitgelegd"
     ],
     "answer": "De cijfers in hun eigen werk die de doorlooptijd bepalen",
     "why": "Een team kan alleen bewegen wat in zijn eigen werk zit. Een directiedoel dat harder wordt herhaald, zegt niemand wat hij maandag moet doen."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "title": "Rekenboom of logische boom",
     "model": {
      "id": "perf.kpis.tree.kinds",
      "after": 1
     },
     "teach": [
      "Een driverboom heet ook wel een KPI-boom. Nu bouw je hem door tot cijfers die een team elke week kan bewegen.\n\nEr zijn twee soorten. Een rekenboom telt op of vermenigvuldigt exact, dus de takken rekenen de top na. Een logische boom noemt alleen de belangrijkste drivers, zonder formule, zoals “klanttevredenheid hangt af van snelheid, kwaliteit en contact”.",
      "Gebruik een formule waar het resultaat echt zo ontstaat. Lopen de stappen van een aansluiting na elkaar, dan is de doorlooptijd hun som.\n\nVoor klanttevredenheid ken je zo’n formule niet. Dan is een logische boom eerlijker."
     ],
     "why": [
      "Het soort boom bepaalt wat je eruit mag lezen. Pas bij een formule weet je hoeveel het bovenste cijfer meebeweegt.",
      "Een formule die niet klopt met hoe het werk gaat, ziet er precies uit en stuurt je toch de verkeerde kant op."
     ],
     "simpler": [
      "Denk aan een kassabon en aan een geslaagd feest. De bon kun je regel voor regel natellen. Waarom het feest gezellig was, kun je opnoemen maar niet uitrekenen.",
      "Denk aan de reis naar je werk: fietsen, trein en lopen na elkaar. Tel je de drie tijden op, dan weet je hoe lang je onderweg bent."
     ],
     "ask": [
      "r1",
      "c3"
     ]
    },
    {
     "id": "factors",
     "title": "Takken die vermenigvuldigen",
     "teach": [
      "Bij een onderdelenfabrikant is de goede output van een perslijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks.\n\nDe hele boom past op één pagina: bovenaan de goede output, daaronder de vier factoren. De laatste drie lijken op de drie delen van OEE, een maat voor hoe goed een machine haar geplande tijd benut. Meer daarover in Capaciteit en flow (OEE en de zes grote verliezen).",
      "De uitkomst van een vermenigvuldiging heet een product. Daarin telt de relatieve verandering van een factor: hoe groot de stap is vergeleken met waar hij nu staat.\n\nWinsten werken op elkaar door. Zet de top op 100 en laat de vier takken een voor een 10% stijgen: 100 wordt 110, dan 121, dan ruim 133, dan ruim 146. Samen zo’n 46%, geen 40%.\n\nDe vraag die je stelt: “Als deze tak 10% verbetert, wat gebeurt er dan bovenaan?”"
     ],
     "why": [
      "Met de vier factoren onder elkaar zie je dat een slechte week uit verschillende hoeken kan komen, met elk een eigen aanpak.",
      "Elke factor werkt door op het product van de andere. Daarom weegt dezelfde stap zwaarder bij een factor die laag staat."
     ],
     "simpler": [
      "Denk aan een winkel: de opbrengst hangt af van hoeveel mensen binnenkomen, hoeveel er iets kopen en wat ze uitgeven. Zakt er een, dan zakt alles mee.",
      "Denk aan spaarpotten. Een euro erbij in een bijna lege pot is een grote sprong. Dezelfde euro in een volle pot merk je nauwelijks."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "owner",
     "title": "Een eigenaar per tak",
     "teach": [
      "In de boom van de perslijn heeft elke tak een logische eigenaar. Beschikbare uren, eigenaar: planning. Draaiaandeel, eigenaar: onderhoud. Snelheid, eigenaar: engineering. Aandeel goed, eigenaar: kwaliteit.\n\nEen tak zonder eigenaar staat wel op papier, maar niemand werkt eraan.",
      "Een team krijgt een cijfer uit zijn eigen tak, geen plakje van het cijfer bovenaan. “Doorlooptijd 20% omlaag” voor elk team is een slogan. “Klussen gestart op de geplande dag van 70% naar 85%” is een teamcijfer.\n\nDoelen van niveau naar niveau vertalen heet doorvertalen (cascading); dat leer je in de les Van fabrieksdoel naar teamdoel van de module Doelen en targets."
     ],
     "why": [
      "Een naam bij de tak zegt wie er deze week naar kijkt. Zonder die naam blijft de boom een plaatje voor een slide.",
      "Een ploeg beïnvloedt maar een stuk van het grote resultaat. Op haar eigen stuk kan ze zien of haar werk helpt."
     ],
     "simpler": [
      "Denk aan een takenlijst op de koelkast. Staat er bij de vuilnisbak geen naam, dan denkt iedereen dat een ander hem buitenzet, en hij blijft staan.",
      "Denk aan een voetbalelftal. “Word kampioen” zegt de keeper weinig over zijn training. “Laat minder ballen door” is iets van hem zelf."
     ],
     "pictures": [
      {
       "id": "perf.kpis.tree.press",
       "alt": "Een rekenboom: goede output van een perslijn per week, met daaronder vier factoren en bij elke factor de eigenaar."
      }
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "stop",
     "title": "Toetsen en stoppen",
     "teach": [
      "Toets de boom met data voordat je erop vertrouwt. Stel twee vragen.\n\nWaardoor schommelt de top? Zoek de tak die meebeweegt; een tak die nauwelijks varieert, verklaart de schommeling niet.\n\nWaar valt het meest te winnen? Zoek de tak die het verst van een realistisch niveau af zit. Dat kan ook een tak zijn die al maanden even laag staat. Splits die verder.\n\nEen boom die één keer voor een slide is getekend en nooit getoetst, stuurt niets.",
      "Stop met opdelen waar een team wekelijks op het cijfer kan handelen. Dieper gaan voegt vakjes toe waar niemand iets mee doet.\n\nOver de precieze diepte verschillen adviseurs van mening; de praktische toets is of iemand er deze week iets mee kan."
     ],
     "why": [
      "Een getekende boom is een vermoeden. Met cijfers per tak zie je waar het resultaat werkelijk van afhangt.",
      "De boom verbindt het resultaat met werk. Is die verbinding er, dan kost verder tekenen tijd zonder dat er iets bij komt."
     ],
     "simpler": [
      "Denk aan een hoge stroomrekening. Je kijkt niet alleen bij wat de ene maand meer gebruikt dan de andere. Ook een oude koelkast die elke maand evenveel slurpt, kan de plek zijn waar het meeste te winnen valt.",
      "Denk aan een routebeschrijving. Straat en huisnummer zijn nuttig. Erbij zetten op welke stoeptegel je moet stappen, helpt niemand aankomen."
     ],
     "example": {
      "kind": "worked",
      "text": "Een netbeheerder wil de tijd verkorten van de aanvraag van een klant tot een werkende aansluiting voor kleinverbruikers, zoals woningen en kleine winkels. Gemiddeld is dat 26 weken. De stappen lopen na elkaar, en de data laat zien hoe lang elke stap gemiddeld duurt: intake 3 weken, ontwerp en vergunningen 9 weken, wachten op een ploeg 10 weken, uitvoering 1 week, meter plaatsen 3 weken.\n\nStap 1: omdat de stappen na elkaar lopen, is de doorlooptijd hun som: 3 + 9 + 10 + 1 + 3 = 26 weken. Dat is een rekenboom.\n\nStap 2: zoek de grote takken in die 26 weken: wachten op een ploeg (10) en ontwerp en vergunningen (9). In de uitvoering (1) valt weinig te halen.\n\nStap 3: deel “wachten op een ploeg” verder op: is het ploegcapaciteit, of klussen die terugkomen omdat ze niet klaar waren? Geef elke stap één eigenaar en één wekelijks teamcijfer, zoals het aandeel klussen dat door de gereedheidscheck (readiness check) komt: een check dat ontwerp, vergunning en materiaal er zijn voordat er een ploeg wordt ingepland.",
      "split": "Stap 2: zoek de grote"
     },
     "ask": [
      "r2",
      "c1",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Aan welke tak van de boom zitten we hier eigenlijk te draaien?”",
   "recall": [
    {
     "q": "Goede output van een lijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. Nu heeft de lijn 80 beschikbare uren, draait hij 75% daarvan, maakt hij 200 stuks per draaiuur en is 95% van de stuks goed. Een collega zegt: “Het aandeel goed van 95% naar 99% en het draaiaandeel van 75% naar 79% zijn allebei 4 punten, dus ze zijn evenveel waard.” Wat zeg je?",
     "options": [
      "Klopt: in een product telt elk extra punt even zwaar, welke factor het ook is",
      "Nee: het aandeel goed wint meer, want een goed stuk is meer waard dan een uur",
      "Nee: de factor die in de formule vooraan staat telt altijd het zwaarst mee",
      "Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95"
     ],
     "answer": "Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95",
     "lintOk": "pinned text of old-calc-rewrites.md: the absolute words are the misconceptions themselves",
     "why": "In een product telt de relatieve verandering van een factor. Vier punten op een basis van 75 is een grotere stap dan vier punten op een basis van 95, dus het draaiaandeel wint meer. De volgorde van de factoren in de formule maakt niet uit."
    },
    {
     "q": "De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Het wachten op een ploeg wordt gehalveerd en de rest blijft gelijk. Wat gebeurt er met de doorlooptijd?",
     "options": [
      "Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap",
      "Hij halveert, want wachten op een ploeg is de grootste stap",
      "Hij daalt met de helft van de totale doorlooptijd, dus naar 13 weken",
      "Hij verandert niet totdat de andere vier stappen ook beter zijn geworden"
     ],
     "answer": "Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap",
     "why": "In een somboom beweegt het cijfer bovenaan precies met wat een tak wint of verliest. De helft van tien weken gaat van het totaal af, niet meer en niet minder. Hij halveert niet, want de andere vier stappen blijven zoals ze zijn."
    },
    {
     "q": "Je splitst een groot doel op in steeds kleinere cijfers, die samen een KPI-boom vormen. Wanneer ben je diep genoeg gegaan?",
     "options": [
      "Na drie niveaus, wat het doel ook is",
      "Als een team wekelijks op het cijfer kan sturen",
      "Als de hele boom nog net op één slide past",
      "Als iedere afdeling een eigen tak in de boom heeft"
     ],
     "answer": "Als een team wekelijks op het cijfer kan sturen",
     "why": "Een doel als “lagere kosten” is te groot voor een team. Je splitst het tot je bij iets komt waar het team deze week iets aan kan doen, zoals verspild materiaal per dienst. Ga je nog verder, dan krijg je cijfers waar niemand iets mee doet."
    },
    {
     "q": "De directie wil dat een aansluiting 20% sneller klaar is, van aanvraag tot levering. Eén ploeg in het veld krijgt precies dat als doel. Waarom werkt dat niet goed?",
     "options": [
      "20% is te weinig om een veldploeg echt anders te laten gaan werken",
      "De ploeg heeft maar op een klein deel van die tijd invloed",
      "Doorlooptijd is voor één ploeg niet betrouwbaar genoeg te meten",
      "Ploegen horen geen eigen doelen te hebben, dat doet de regio"
     ],
     "answer": "De ploeg heeft maar op een klein deel van die tijd invloed",
     "why": "De ploeg graaft en sluit aan, maar gaat niet over de aanvraag of de vergunning. Gaat het daar mis, dan haalt ze haar doel niet, hoe goed ze ook werkt. Geef haar liever een cijfer uit het eigen werk, zoals klussen die op de geplande dag starten."
    }
   ],
   "practice": [
    {
     "q": "Een team wil cijfers over zijn eigen werk, niet gewoon een stukje van het bedrijfsdoel. Welke cijfers zijn dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Kosten van de fabriek 5% omlaag, op het teambord",
      "Minuten ongeplande stops per dienst op de eigen lijn",
      "Doorlooptijd 20% omlaag, voor de werkvoorbereiding",
      "Aandeel klussen met vergunning en materiaal rond vóór de planning",
      "Winstgroei van het bedrijf, voor de ploegen"
     ],
     "answers": [
      "Minuten ongeplande stops per dienst op de eigen lijn",
      "Aandeel klussen met vergunning en materiaal rond vóór de planning"
     ],
     "why": "Stops op de eigen lijn en de eigen klussen rond krijgen zijn dingen die een team kan bewegen. Kosten, doorlooptijd en winst van het geheel zijn gewoon het bedrijfsdoel, in stukjes verdeeld."
    },
    {
     "q": "Goede output van een perslijn = uren × draaiaandeel × snelheid × aandeel goed. Acht weken lang waren er 80 uren. De lijn draaide 58 tot 76% daarvan, met 200 stuks per draaiuur en 97 of 98% goed. Waar zoek je de slechte weken?",
     "options": [
      "Bij de uren, want zonder beschikbare uren komt er niets van de lijn",
      "Bij het draaiaandeel, want daar zit het verschil tussen de weken",
      "Bij de snelheid, want sneller draaien maakt een slechte week weer goed",
      "Bij het aandeel goed, want slechte stuks zijn verspilde tijd"
     ],
     "answer": "Bij het draaiaandeel, want daar zit het verschil tussen de weken",
     "why": "De andere drie staan bijna stil, dus zij maken een week niet goed of slecht. Ze doen er wel toe: een vaste tak die laag staat, kan een goede plek zijn om winst te zoeken. Dat is een andere vraag."
    },
    {
     "q": "Je hebt een boom getekend met bovenaan een resultaat en daaronder de eerste takken. Zet de volgende stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Haal per tak de cijfers van de afgelopen weken op",
      "Zoek de tak die het verst achterblijft bij wat haalbaar is",
      "Splits die tak verder op",
      "Geef de onderste tak een eigenaar en een weekcijfer"
     ],
     "why": "Zonder cijfers weet je niet welke tak achterblijft, en pas na het splitsen weet je wat de onderste tak is die een eigenaar krijgt."
    },
    {
     "q": "Een magazijn tekent twee bomen: een over de maandkosten (lonen, huur, transport) en een over waarom ervaren mensen vertrekken. In een rekenboom tel of vermenigvuldig je de takken tot het getal erboven; in een logische boom zijn de takken redenen. Welke past waar?",
     "options": [
      "Voor beide een rekenboom, zodat je van de takken weet hoeveel ze wegen",
      "Voor beide een logische boom, omdat een formule er ook naast kan zitten",
      "Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom",
      "Kosten: een logische boom, want posten verschillen. Vertrek: een rekenboom"
     ],
     "answer": "Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom",
     "why": "Lonen, huur en transport zijn samen echt de kosten. Voor vertrek kun je redenen noemen, maar er is geen som die van die redenen een aantal maakt. Een rekenboom zou daar preciezer lijken dan hij is."
    }
   ],
   "situation": {
    "scene": "Bij een onderdelenfabrikant staat op de strategieslide “winstgevend groeien”. In je eerste week zegt een teamleider productie tegen je: “Ik heb geen idee wat wij daaraan bijdragen. Wij maken gewoon onderdelen.”",
    "ask": "Hoe help je hem de cijfers van zijn team te zien?",
    "model": "Ik zou samen met hem een simpele boom op het whiteboard tekenen. De winst hangt onder meer af van de kosten per goed stuk. Die hangen af van de output per uur en de uitval (scrap), de stuks die weg moeten omdat ze buiten de maat zijn. Op zijn cel zijn uitval en ongeplande stops wat zijn team beweegt. Dus de cijfers van zijn team kunnen zijn: uitval in % per week en minuten ongeplande stilstand (unplanned downtime) per dienst. Dan zou ik met de data van vorige maand kijken welke van de twee het grootste gat heeft.",
    "rubric": [
     "Legt stap voor stap de verbinding van de strategie naar zijn team",
     "Eindigt bij een of twee cijfers die zijn team kan bewegen",
     "Kijkt met data welke tak het zwaarst weegt"
    ],
    "pushback": {
     "lines": [
      "Leuk getekend, maar de kostprijs wordt bepaald door inkoop en overhead. Mijn uitval is peanuts in dat plaatje.",
      "En als ik uitval op het bord zet, gebruikt het management het gewoon om mijn team de schuld te geven."
     ],
     "model": "Terecht: inkoop en overhead, de gedeelde kosten zoals kantoor en management, zijn grote takken, en die zijn niet van jou. Uitval is misschien klein, maar het is wel jouw tak. Laten we met de data van vorige maand kijken wat de uitval echt kostte. Is dat te weinig, dan kiezen we de ongeplande stops. En het bord is eerst voor jullie eigen overleg; dat spreken we af met je manager.",
     "rubric": [
      "Erkent dat andere takken groter zijn en niet van hem",
      "Herhaalt waarom zijn team moet sturen op wat het in de hand heeft",
      "Stelt voor de kosten met data te checken en af te spreken hoe het bord gebruikt wordt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe een KPI-boom een bedrijfsdoel verbindt met de cijfers van één team.",
   "terms": [
    {
     "term": "Rekenboom",
     "def": "Een KPI-boom waarvan de takken exact optellen of vermenigvuldigen tot het cijfer bovenaan."
    },
    {
     "term": "Logische boom",
     "def": "Een KPI-boom die de belangrijkste drivers noemt, zonder exacte formule."
    },
    {
     "term": "Teamcijfer",
     "def": "Een cijfer uit de eigen tak van een team, waar het wekelijks op kan handelen."
    }
   ]
  },
  {
   "id": "perf.kpis.shape",
   "gist": "Beslis per tak of een formule past en hoe diep: diep bij een groot, onduidelijk gat, ondiep waar niemand kan meten of handelen.",
   "title": "Het type en de diepte van een boom kiezen",
   "pre": [
    {
     "q": "Een onderdelenfabrikant wil “klanttevredenheid over leveringen” in een boom opsplitsen. Een collega stelt een formule voor: tevredenheid = aandeel op tijd × aandeel kwaliteit × prijscijfer. Wat is de beste reactie?",
     "options": [
      "Prima: met een formule is de boom exact en kan de directie hem narekenen",
      "Meer factoren toevoegen tot de formule maandelijks bij de enquêtescores past",
      "Nagaan of tevredenheid zo ontstaat; zo niet, mogelijke oorzaken opschrijven",
      "De boom laten vallen: tevredenheid is een gevoel en laat zich niet opdelen"
     ],
     "answer": "Nagaan of tevredenheid zo ontstaat; zo niet, mogelijke oorzaken opschrijven",
     "why": "Een formule is alleen eerlijk als het resultaat echt zo ontstaat. Niemand weet dat tevredenheid vermenigvuldigt, dus een logische boom met de belangrijkste drivers zegt wat je weet en niet meer."
    }
   ],
   "parts": [
    {
     "id": "fit",
     "title": "Wanneer een formule past",
     "teach": [
      "Een rekenboom telt of vermenigvuldigt exact tot het cijfer bovenaan; een logische boom noemt de belangrijkste drivers zonder formule. Een rekenboom is alleen eerlijk als drie dingen kloppen: de eenheden passen (gelijk bij gelijk optellen, factoren vermenigvuldigen tot de eenheid bovenaan), de takken overlappen niet, en de formule is echt hoe het resultaat ontstaat. De doorlooptijd van een aansluiting is de som van stappen na elkaar. De goede output van een lijn is uren maal draaiaandeel maal snelheid maal aandeel goed.",
      "Als een van de drie niet klopt, geeft een formule schijnnauwkeurigheid. “Klanttevredenheid = aandeel op tijd × aandeel kwaliteit × prijscijfer” ziet er exact uit, maar niemand weet dat tevredenheid als een product werkt. Stappen die naast elkaar lopen tellen ook niet op tot de doorlooptijd: alleen de langste telt. Een logische boom zegt “tevredenheid hangt af van snelheid, kwaliteit en contact” en blijft eerlijk. Mengen mag: een formule voor het deel dat een proces maakt, labels voor het deel dat van mensen afhangt."
     ],
     "why": [
      "Een formule wekt de indruk dat een verandering in een tak het cijfer bovenaan precies zoveel laat bewegen. Klopt dat niet, dan rekent het bord op een effect dat niet komt.",
      "Een logische boom is minder precies, maar kan je niet misleiden over wat een tak waard is."
     ],
     "simpler": [
      "Denk aan een recept en een etentje. In een recept tellen de hoeveelheden exact op en kun je de kosten uitrekenen. Of de avond slaagt hangt af van het eten, de sfeer en het gezelschap, maar niet volgens een formule.",
      "Denk aan koken: de aardappels en de saus staan tegelijk op het vuur. Je eet pas als de langzaamste pan klaar is. Tel je de twee kooktijden op, dan krijg je een getal dat precies lijkt en toch niet klopt."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "push",
     "title": "Takken die elkaar duwen",
     "teach": [
      "In een rekenboom lijken de takken los van elkaar te staan: verhoog elk van vier factoren met 10 procent en het cijfer bovenaan stijgt met zo’n 46 procent, (1,1 × 1,1 × 1,1 × 1,1 is ongeveer 1,46). In de praktijk duwen takken elkaar vaak. Een pers sneller laten draaien verhoogt de snelheid per draaiuur, maar kan het aandeel goede stuks verlagen. Meer klussen per ploeg plannen verhoogt de bezetting, maar ook het aandeel klussen dat niet klaar is voor de start.",
      "Zie je zo’n wisselwerking tussen takken, doe dan drie dingen. Markeer het paar in de boom. Zet een bewaker naast het duwcijfer, zoals bij gekoppelde indicatoren, twee cijfers die elkaar bewaken, zoals output met kwaliteit. En toets met data: vergelijk de weken met een hogere snelheid met hun aandeel goed. Beloof de directie niet de vermenigvuldigde winst. Zeg “hooguit dit, en waarschijnlijk minder”."
     ],
     "why": [
      "De vermenigvuldiging klopt alleen als de andere factoren blijven waar ze zijn. Bewegen ze mee, dan is de winst bovenaan kleiner of weg.",
      "Een bewaker naast het duwcijfer laat het neveneffect in hetzelfde overleg zien, niet een kwartaal later."
     ],
     "simpler": [
      "Denk aan een vloer dweilen. Sneller gaan maakt de vloer eerder nat, maar er blijven strepen achter. Een boom die alleen de snelheid telt, vergeet de strepen.",
      "Denk aan de oven hoger zetten om eerder te kunnen eten. Je kijkt dan ook door het ruitje of de korst niet verbrandt. Zo zie je meteen wat de haast kost, en niet pas aan tafel."
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "depth",
     "title": "Hoe diep, per tak",
     "teach": [
      "Een gangbare regel: stop waar een team wekelijks kan handelen. De diepte van een boom is dan zelden overal gelijk. Ga dieper waar een tak groot is en de oorzaak onduidelijk. Blijf ondiep waar hij klein is, of waar je al weet wat te doen. Neem de duur van een stroomstoring: de storing ontdekken, reistijd, de oorzaak vinden, herstel en terugschakelen. Is de oorzaak vinden volgens de data de grootste stap, splits dan alleen die tak: informatie uit de verkeersleiding, diagnose op afstand en de ploeg ter plaatse.",
      "Elk niveau kost iets: een cijfer dat iemand wekelijks moet meten, en een eigenaar. Een niveau zonder data en zonder eigenaar is een gok die als vakje is getekend. Te ondiep geeft een slogan waar niemand iets mee kan, te diep geeft veertig cijfers die niemand leest. Een toets per tak: als ik dit opdeel, doet dan iemand iets anders? Zo niet, stop."
     ],
     "why": [
      "Diepte is waar de inspanning heen gaat. Onder de grootste tak met de minste duidelijkheid levert het voor hetzelfde werk het meeste op.",
      "Een boom die overal even diep is, heeft diepe niveaus waar niets te halen valt en een ondiep niveau waar het geld zit."
     ],
     "simpler": [
      "Denk aan een kaart. Voor het stuk dat je niet kent, zoom je in op de plattegrond, voor de snelweg kijk je naar het hele land. Een kaart die overal is ingezoomd, zou te groot zijn om te lezen.",
      "Denk aan planten in huis. Elke plant erbij vraagt water en iemand die eraan denkt. Zet je er te veel neer, dan vergeet je de helft. Neem er dus alleen een bij als iemand hem echt gaat verzorgen."
     ],
     "pictures": [
      {
       "id": "perf.kpis.shape.depth",
       "alt": "Driverboom voor de duur van een stroomstoring: vijf takken, waarvan alleen de oorzaak vinden verder is opgedeeld, in informatie uit de verkeersleiding, diagnose op afstand en ploeg ter plaatse."
      }
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "audience",
     "title": "Eén boom, meerdere diepten",
     "teach": [
      "Eén boom wordt op verschillende diepten gelezen. De directeur ziet de bovenste twee niveaus en de rode takken, de plantmanager drie niveaus. Een ploeg ziet alleen zijn eigen takken, met drie tot zeven cijfers, want een team stuurt op maar een paar tegelijk. Laat elke lezer het deel zien dat bij zijn besluit past. Een gedeelde tak, zoals wachten op een ploeg, hangt van twee teams af: planning en veld. Geef één team de rol van eigenaar en het andere een ondersteunend cijfer, anders is de tak van niemand.",
      "De balanced scorecard bekijkt een bedrijfsonderdeel vanuit vier invalshoeken (financieel, klant, interne processen, leren en groeien) en doet een ander werk: die kijkt of het bord als geheel in balans is. De scorecard zegt dát er iets niet klopt, de boom zegt waar je moet kijken. Gebruik de scorecard dus voor het overzicht en teken een boom onder een cijfer dat rood wordt. De valkuil is een scorecard met de cijfers van alle bomen erin: dat is dan geen overzicht meer."
     ],
     "why": [
      "Een lezer die meer diepte krijgt dan zijn besluit nodig heeft, stopt met lezen. Een lezer die minder krijgt, kan niet handelen.",
      "Een tak met twee halve eigenaren heeft geen eigenaar. Eén eigenaar en één ondersteunend cijfer houdt duidelijk wie handelt."
     ],
     "simpler": [
      "Denk aan de vertrekborden op een luchthaven. Het grote bord toont alle vluchten, bij de gate staat alleen die van jou. Het is dezelfde informatie op een andere diepte voor elke lezer.",
      "Denk aan een auto en de garage. Een lampje op het dashboard zegt dat er iets mis is. Wat er mis is, zoekt de monteur onder de motorkap. Zet je elk onderdeel op het dashboard, dan leest niemand het meer."
     ],
     "example": {
      "kind": "faded",
      "text": "Het managementteam van een netbeheerder wil kortere storingen. Je tekent een boom: duur = de storing ontdekken + reistijd + de oorzaak vinden + herstel + terugschakelen, een som omdat de stappen na elkaar komen. Het gemiddelde van vorig jaar is 96 minuten: 6, 24, 41, 19 en 6. De directeur wil elk vakje wekelijks meten, tot vijf niveaus diep. De planningsmanager zegt dat reistijd “gewoon verkeer” is.",
      "ask": "Wat stel je voor over het type boom en de diepte?",
      "reveal": "Houd bovenaan de rekenboom, want de stappen komen echt na elkaar. Controleer dat de oorzaak vinden en herstel niet overlappen.\n\nGa alleen dieper onder de oorzaak vinden, de grootste stap met 41 minuten. Daar is geen formule bekend, dus maak er een logische boom van: informatie uit de verkeersleiding, diagnose op afstand en de ploeg ter plaatse. Reistijd krijgt hooguit één niveau erbij, zoals de tijd tot de inzet, die een team kan bewegen. Ontdekken en terugschakelen blijven zoals ze zijn.\n\nLaat de directeur de bovenste twee niveaus en de rode tak zien, en de ploegen hun eigen takken. Zet een bewaker naast een snellere diagnose, zoals het aandeel herstellingen dat in één keer goed is."
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Kunnen we niet gewoon een formule op elk vakje zetten? Dan is het exact.”",
   "recall": [
    {
     "q": "Een rekenboom rekent met een formule het getal bovenaan na. Een logische boom zet alleen mogelijke oorzaken onder elkaar. Wat is een goede reden om een logische boom te kiezen?",
     "hint": "Denk aan wat een rekenboom nodig heeft voordat je hem kunt tekenen.",
     "options": [
      "Het resultaat hangt van meerdere dingen af en niemand weet hoe ze samenkomen",
      "De takken zijn ongeveer even groot, dus een formule zou te simpel zijn",
      "De boom heeft meer dan drie niveaus en zou op één pagina te druk worden voor lezers",
      "Het cijfer bovenaan is een percentage, en op percentages werken formules niet"
     ],
     "answer": "Het resultaat hangt van meerdere dingen af en niemand weet hoe ze samenkomen",
     "why": "Een rekenboom heeft een formule nodig die echt is hoe het resultaat ontstaat. Zonder die formule is een logische boom eerlijker. Grootte, diepte en het soort cijfer bovenaan beslissen het niet."
    },
    {
     "q": "Goede output = draaiuren × stuks per draaiuur × aandeel goed. Een perslijn gaat 10 procent sneller draaien en daarbij daalt het aandeel goede stuks. Een collega zegt: “Dus de goede output gaat 10 procent omhoog.” Wat zeg je?",
     "options": [
      "Ja: in zo’n formule werkt winst in één factor volledig door in de uitkomst",
      "Het is exact, zolang de snelheid wekelijks op de lijn wordt gemeten",
      "De snelheid hoort niet in de formule, want ze schaadt het aandeel goed",
      "Nee: de ene winst kost de andere, dus kijk in de cijfers naar het aandeel goed"
     ],
     "answer": "Nee: de ene winst kost de andere, dus kijk in de cijfers naar het aandeel goed",
     "why": "De vermenigvuldiging klopt alleen als de andere factoren blijven waar ze zijn. Daalt er een mee met de snelheid, dan is de winst kleiner. Data laten zien hoeveel."
    },
    {
     "q": "Je splitst een resultaat in een boom op. Eén tak is klein en heeft geen data en geen eigenaar. Een collega wil hem nog verder opsplitsen. Wat doe je ermee?",
     "options": [
      "Verder opdelen, zodat de boom compleet is en er geen tak onverklaard overblijft",
      "Laten op dit niveau: dieper geeft vakjes die niemand kan meten of beheren",
      "Aan de directeur geven, want die overziet het geheel en kan erover beslissen",
      "De tak weghalen, want een kleine tak doet er voor het resultaat niet toe"
     ],
     "answer": "Laten op dit niveau: dieper geeft vakjes die niemand kan meten of beheren",
     "why": "Elk niveau kost een cijfer en een eigenaar. Een niveau zonder die twee is een gok. De tak weghalen maakt de boom onvolledig, want hij hoort nog steeds bij het resultaat."
    },
    {
     "kind": "best",
     "q": "Een boom splitst stroomstoringen op in oorzaken, en die weer in kleinere delen. De directeur wil elk vakje wekelijks meten, tot vijf lagen diep. Wat is je beste advies?",
     "options": [
      "Doen wat hij zegt: een volle boom geeft het beste beeld van waar de tijd zit",
      "Overal bij drie lagen stoppen, zodat de boom voor iedereen goed leesbaar blijft",
      "Alleen dieper gaan onder de grootste tak, en hem de bovenste lagen laten zien",
      "Elk team zelf laten bepalen hoe diep het gaat, want zij kennen hun werk"
     ],
     "answer": "Alleen dieper gaan onder de grootste tak, en hem de bovenste lagen laten zien",
     "close": "Overal bij drie lagen stoppen, zodat de boom voor iedereen goed leesbaar blijft",
     "why": "Diepte hoort waar het gat groot is en de oorzaak onduidelijk, en elke lezer heeft de diepte nodig die bij zijn besluit past. Overal dezelfde diepte is voor sommige takken te diep en voor andere te ondiep. Een volle boom geeft veertig cijfers en teams die alleen kiezen geven geen gedeeld beeld."
    },
    {
     "q": "In een boom is “wachten op een ploeg” een tak met een eigen cijfer. Zowel de planning als de ploegen in het veld hebben er invloed op. Wie maak je eigenaar van het cijfer?",
     "options": [
      "Eén team als eigenaar, met een ondersteunend cijfer voor het andere team",
      "Beide teams evenveel, zodat beide zich verantwoordelijk voelen",
      "De directeur, want de tak loopt over twee teams",
      "Niemand, want een gedeelde tak kan geen cijfer krijgen dat één team beheert"
     ],
     "answer": "Eén team als eigenaar, met een ondersteunend cijfer voor het andere team",
     "why": "Met twee halve eigenaren heeft een cijfer geen eigenaar. Eén eigenaar en een ondersteunend cijfer voor het andere team houden duidelijk wie handelt. De directeur kan niet wekelijks handelen, en zonder cijfer kan niemand sturen."
    }
   ],
   "practice": [
    {
     "q": "Een rekenboom rekent het bovenste getal uit met een formule; een logische boom noemt mogelijke oorzaken. Welke boom past bij welk resultaat?",
     "kind": "match",
     "pairs": [
      [
       "Duur van een storing, als stappen na elkaar",
       "Rekenboom: een som"
      ],
      [
       "Goede output van een lijn uit uren, draaiaandeel, snelheid en aandeel goed",
       "Rekenboom: een product"
      ],
      [
       "Klanttevredenheid over leveringen",
       "Logische boom: snelheid, kwaliteit en contact"
      ],
      [
       "Bereidheid van ploegen om bijna-ongevallen te melden",
       "Logische boom: vertrouwen, gemak en terugkoppeling"
      ]
     ],
     "why": "De eerste twee worden door een proces gemaakt met een formule die klopt. Voor tevredenheid en meldbereidheid is geen formule bekend, dus noem je de belangrijkste drivers en zeg je niet meer dan je weet."
    },
    {
     "q": "Een boom rekent met een formule het cijfer bovenaan uit. Soms lijkt dat precies, maar klopt de som niet met het werk. Waaraan zie je dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "De eenheden van de takken passen niet bij de formule",
      "Stappen die naast elkaar lopen worden opgeteld alsof ze achter elkaar lopen",
      "Het cijfer bovenaan is een percentage, zoals een aandeel op tijd",
      "Twee takken tellen dezelfde uren mee"
     ],
     "answers": [
      "De eenheden van de takken passen niet bij de formule",
      "Stappen die naast elkaar lopen worden opgeteld alsof ze achter elkaar lopen",
      "Twee takken tellen dezelfde uren mee"
     ],
     "why": "Eenheden die niet passen, stappen naast elkaar die worden opgeteld en dubbel tellen laten de formule iets zeggen wat in het werk niet gebeurt. Een percentage bovenaan is geen probleem."
    },
    {
     "q": "Je splitst een resultaat op in een boom en wilt niet overal even diep gaan. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Teken het eerste niveau en zet de data erbij",
      "Zoek in die data de tak die het verst achterblijft en het minst duidelijk is",
      "Deel die tak op tot een team er iets mee kan doen",
      "Laat de kleine takken zo en controleer of ook de nieuwe, diepere vakjes data en een eigenaar hebben"
     ],
     "why": "De data bepalen waar je dieper gaat, dus die komen eerst. Pas dan deel je op, en alleen onder de tak die dat nodig heeft. Als laatste controleer je dat elk niveau te meten en te beheren is."
    }
   ],
   "situation": {
    "scene": "Je zit bij een onderdelenfabrikant. De plantmanager laat een boom van vijf niveaus zien met een formule in elk vakje, voor “betrokkenheid van de operators en kosten per stuk samen”. Hij is er trots op: “Elk vakje heeft een formule en een wekelijks cijfer.”",
    "ask": "Wat zeg je?",
    "model": "Ik vraag waar de formule klopt. Kosten per goed stuk kan een rekenboom zijn, want materiaal, uitval en tijd tellen echt op. Betrokkenheid is geen formule: daar maak ik een logische boom van met een paar drivers, zoals vaardigheden, middelen en vertrouwen, en ik verzin er geen cijfers voor. Dan vraag ik per tak welk besluit eraan hangt, en houd ik de diepte waar het gat groot is. De rest laat ik ondiep.",
    "rubric": [
     "Scheidt het deel waar een formule klopt van het deel waar dat niet zo is",
     "Stelt een logische boom voor de mensenkant voor, zonder verzonnen cijfers",
     "Koppelt diepte aan de grootte van het gat en het besluit, niet aan volledigheid"
    ],
    "pushback": {
     "lines": [
      "“Zonder formules is het gewoon een mening. Mijn bord wil cijfers.”",
      "“Als ik takken ondiep laat, vraagt iemand waarom we die niet meten.”"
     ],
     "model": "“Het bord krijgt ook cijfers: de rekenboom houdt zijn cijfers, en bij de logische boom kiezen we een of twee maten die laten zien of de driver beweegt. Een verzonnen formule ziet er exact uit maar valt bij de eerste vraag uit elkaar. En een ondiepe tak is een keuze die we kunnen uitleggen: hij is klein, of we kunnen hem nog niet meten. Groeit hij, dan gaan we dieper.”",
     "rubric": [
      "Erkent dat het bord cijfers wil en houdt die in de rekenboom",
      "Legt uit waarom een verzonnen formule slechter is dan een logische boom",
      "Behandelt ondiep als een uitgelegde keuze die kan veranderen"
     ]
    }
   },
   "sayIt": "Leg een plantmanager in 60 seconden uit wanneer je een rekenboom tekent en wanneer een logische boom, en hoe je bepaalt hoe diep je gaat.",
   "terms": [
    {
     "term": "Schijnnauwkeurigheid",
     "def": "Een formule of cijfer dat exact lijkt maar meer zegt dan het proces erachter toelaat."
    },
    {
     "term": "Wisselwerking tussen takken",
     "def": "Takken die elkaar duwen, zodat winst in de ene een andere verlaagt; de vermenigvuldigde winst bovenaan komt dan niet."
    },
    {
     "term": "Diepte van een boom",
     "def": "In hoeveel niveaus een tak is opgedeeld; die verschilt per tak en per lezer, en gaat alleen dieper waar het gat groot is en een team kan handelen."
    },
    {
     "term": "Gedeelde tak",
     "def": "Een tak die twee teams beïnvloeden; hij krijgt één eigenaar en één ondersteunend cijfer voor het andere team."
    }
   ]
  },
  {
   "id": "perf.kpis.strategymap",
   "gist": "Een strategiekaart maakt van de vier invalshoeken een keten van oorzaak-gevolghypotheses; toets die pijlen, want een pijl is een gok.",
   "title": "Strategiekaarten en de verbanden toetsen",
   "pre": [
    {
     "q": "Een directie tekent haar strategie als kaart met vier lagen: leren, processen, klanten en geld, met pijlen ertussen. De financieel directeur wil een training schrappen: “Die levert niets op.” Wat laat de kaart hem zien?",
     "hint": "Vraag je af: als dit doel lukt, wat doet dat voor de andere doelen?",
     "options": [
      "Hoeveel de training kost naast wat ze oplevert",
      "Welke processen beter moeten zijn vóór de training",
      "Welke medewerkers de training het hardst nodig hebben",
      "Via welke stappen de training geld moet opleveren"
     ],
     "answer": "Via welke stappen de training geld moet opleveren",
     "why": "De pijlen lopen van leren naar geld: wie beter is opgeleid maakt minder fouten, de klant krijgt zijn order op tijd en koopt vaker. Of dat hier echt zo gaat, moet je nog meten. Wat de training kost, staat in de begroting. Kaplan en Norton noemen dit een strategiekaart."
    }
   ],
   "parts": [
    {
     "id": "arrow",
     "title": "Een pijl is een gok",
     "model": {
      "id": "perf.kpis.strategymap.arrow",
      "after": 1
     },
     "teach": [
      "In de les Een paar indicatoren die sturen zag je de vier invalshoeken van de balanced scorecard. Kaplan en Norton verbonden ze tot een strategiekaart (artikel in de Harvard Business Review, 2000; boek Strategy Maps, 2004): leren en groeien maakt betere interne processen mogelijk, die klanten geven wat ze waarderen, wat de financiële resultaten drijft.\n\nElke pijl is een oorzaak-gevolghypothese: een gok dat als het vak aan het begin verbetert, het vak aan het eind volgt.",
      "Hanne Nørreklit bekritiseerde in 2000 de balanced scorecard, waar de kaart op voortbouwt. Volgens haar zijn veel verbanden logisch en geen bewezen oorzaken, en wordt de vertraging genegeerd. Ons eigen voorbeeld: “lagere kosten geven meer marge” klopt door de rekensom, niet door wat er op de vloer gebeurt. En training van dit kwartaal zie je misschien pas een jaar later.\n\nKaplan en Norton schreven zelf in 1996 dat een strategie bestaat uit hypothesen over oorzaak en gevolg, en dat je die moet kunnen toetsen."
     ],
     "why": [
      "Wie een pijl een gok noemt, vraagt vanzelf wanneer en hoe je gaat zien of hij uitkomt.",
      "Een plaatje met pijlen overtuigt snel. De kritiek herinnert je eraan dat tekenen iets anders is dan aantonen."
     ],
     "simpler": [
      "Denk aan een goed voornemen: als ik vroeger opsta, ga ik sporten, en dan voel ik me fitter. Het klinkt logisch, maar of elke stap echt volgt, moet je nog zien.",
      "Denk aan de zin: wie minder uitgeeft, houdt meer over. Op papier klopt dat. Of je machines heel blijven als je minder aan onderhoud uitgeeft, is een andere vraag."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "test",
     "title": "Een pijl toetsen",
     "teach": [
      "Een voorbeeld uit de fabriek, als keten van oorzaak naar gevolg. Leren en groeien: operators leren snel omstellen. Interne processen: omstellingen worden korter. Klant: kleinere series en kortere doorlooptijd. Financieel: meer speciale orders met minder voorraad. Wie snel omstelt, kan vaker wisselen en kleinere series draaien. Een kleine serie houdt de machine korter bezet, dus de volgende order wacht korter.\n\nElk vak krijgt een maatstaf en een eigenaar. In het vak Klant staat “pijl hierheen: nog niet getest”. De andere pijlen zijn in dit voorbeeld al nagekeken.",
      "Hoe je twee lijnen naast elkaar legt, met een vertraging die je vooraf noemt, staat in de les Voorspelt het echt? Op een kaart staan meer pijlen dan je kunt toetsen, dus je kiest. Begin bij een pijl waar veel geld aan hangt en weinig bewijs voor is.\n\nBeweegt het gevolg niet mee, dan klopt de pijl niet, of iets houdt het effect tegen. Spreek vooraf af wie dan beslist.\n\nDe vraag die je stelt: “Welke pijl op deze kaart hebben we ooit met data gecontroleerd?”"
     ],
     "why": [
      "Met vakken onder elkaar zie je welke stappen je aanneemt. Een merkteken maakt zichtbaar welke daarvan nog niemand heeft nagekeken.",
      "Een vertraging die je achteraf kiest, past bijna altijd ergens. Door haar vooraf te noemen kan de toets ook mislukken."
     ],
     "simpler": [
      "Denk aan dominostenen op een rij. Je verwacht dat elke steen de volgende meeneemt. Staat er ergens een te ver weg, dan stopt de rij daar, hoe mooi ze ook staat.",
      "Denk aan een nieuwe plant in de tuin die je extra water geeft. Je spreekt met jezelf af wanneer je groei verwacht, en kijkt dan of die er is."
     ],
     "pictures": [
      {
       "id": "perf.kpis.strategymap.map",
       "alt": "Een strategiekaart in vier vakken, van leren en groeien naar financieel, met bij het klantvak de aantekening dat die pijl nog niet getest is."
      }
     ],
     "ask": [
      "r2",
      "c1",
      "c3"
     ]
    },
    {
     "id": "clean",
     "title": "Opruimen met de kaart",
     "teach": [
      "De kaart is ook opruimgereedschap. Zet de huidige cijfers erop. Een weescijfer heeft geen pijl naar een strategisch doel: verplaats het naar de rapportage, of schrap het. Een dubbeling zie je als twee maatstaven in één vak hetzelfde meten.",
      "Voor de scorecard van een bedrijfsonderdeel hoor je grofweg vijftien tot vijfentwintig maatstaven, vaak met een verwijzing naar Kaplan en Norton: een ruwe richtlijn. Dat is voor een managementteam. Een teambord heeft er veel minder nodig, de paar die dat team deze week kan bewegen."
     ],
     "why": [
      "Een cijfer zonder pijl vertelt niets over de strategie, hoe netjes het ook elke maand wordt bijgehouden.",
      "Een managementteam overziet de hele keten, een team vooral zijn eigen stuk. Daarom verschilt het aantal."
     ],
     "simpler": [
      "Denk aan inpakken voor een reis. Je legt alles naast het doel van de reis. Wat nergens bij hoort blijft thuis, en dubbele spullen haal je eruit.",
      "Denk aan een kaart van het hele land en een wandelingetje door de wijk. De grote kaart toont veel; de wandelaar heeft maar een klein stukje nodig."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "gaps",
     "title": "Gaten en eigen vakken",
     "model": {
      "id": "perf.kpis.strategymap.gaps",
      "after": 1
     },
     "teach": [
      "Loop de kaart ook andersom na: begin bij de doelen in plaats van bij de maatstaven. Een doel zonder enige maatstaf heet een gat.\n\nEen gat valt minder op dan een weescijfer. Een weescijfer komt elke maand langs in het overleg. Wat niet gemeten wordt, staat op geen enkele lijst.",
      "Wat misgaat: een kaart voor de jaarlijkse kick-off die nooit wordt getoetst, en elke directeur die een eigen vak eist. Bouw de kaart vanuit de strategie met het managementteam, niet vanuit de afdelingen. Een afdeling kan eigenaar zijn van een vak; haar andere cijfers blijven in de rapportage."
     ],
     "why": [
      "Een doel waar geen cijfer onder staat, kan jaren op de kaart blijven zonder dat iemand merkt dat er niets gebeurt.",
      "Vakken per afdeling geven een organogram met pijlen. Vakken per doel laten zien wat de strategie van wie vraagt."
     ],
     "simpler": [
      "Denk aan een boodschappenlijst voor een recept. Staat het hoofdingrediënt er niet op, dan merk je dat pas als je aan tafel wilt.",
      "Denk aan een trouwfeest waar elke tante een eigen gang op het menu wil. Iedereen is tevreden, en de maaltijd slaat nergens meer op."
     ],
     "example": {
      "kind": "faded",
      "text": "Het managementteam van een kabelfabriek bespreekt elke maand 31 maatstaven. De strategie: speciale orders met een korte levertijd winnen. Je zet de maatstaven op een strategiekaart: 12 financieel, 4 klant, 13 proces en 2 leren. Negen hebben geen pijl naar een strategisch doel, en de doorlooptijd van speciale orders wordt helemaal niet gemeten.",
      "ask": "Wat stel je het managementteam voor?",
      "reveal": "Verplaats de negen weescijfers naar de maandrapportage in plaats van ze te schrappen; sommige zijn nodig voor financiën of de wet. Vul het gat: de doorlooptijd van speciale orders, met het 90e percentiel, met de planningsmanager als eigenaar.\n\nVoeg per pijl waar je op leunt één driver toe, zoals de omsteltijd op de extruder (de machine die de mantel om de kabel aanbrengt) en het aantal operators dat snel omstellen beheerst. Spreek af dat je de pijl van omstellen naar doorlooptijd na twee kwartalen toetst, met de vertraging vooraf benoemd."
     },
     "ask": [
      "r0",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Die pijl ziet er logisch uit. Heeft iemand ooit gecheckt of het hier ook klopt?”",
   "recall": [
    {
     "q": "Een strategiekaart tekent de doelen van een bedrijf; de scorecard zet bij elk doel een maatstaf, een cijfer. Eén doel op de kaart heeft geen maatstaf. Wat zegt dat?",
     "options": [
      "Het doel doet niet mee: verplaats het naar de maandrapportage",
      "Nog niets: een doel krijgt pas een maatstaf als het rood wordt",
      "Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af",
      "Een fout in de kaart: haal het doel eraf tot het een maatstaf heeft"
     ],
     "answer": "Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af",
     "why": "Een doel zonder maatstaf is een gat in het verhaal: niemand ziet of het beweegt. Weescijfers zijn het omgekeerde: maatstaven zonder doel."
    },
    {
     "q": "Een bedrijf tekende zijn strategie met een pijl van “meer training” naar “meer winst”. Dit jaar stegen ze allebei. “Zie je wel, de pijl klopt,” zegt de directeur. Wat is het sterkste bezwaar?",
     "options": [
      "“Training hoort op zo’n kaart onder processen.”",
      "“Winst is geen goed cijfer om een strategie te volgen.”",
      "“Op zo’n kaart horen meer pijlen tussen de doelen.”",
      "“De winst kan ook door iets anders gestegen zijn.”"
     ],
     "answer": "“De winst kan ook door iets anders gestegen zijn.”",
     "why": "Een pijl is een verwachting, geen bewijs, en samen stijgen kan toeval of de markt zijn. Onderzoeker Hanne Nørreklit had die kritiek op zulke kaarten. Kijk wat er tussen de twee gebeurt: maakten de getrainde mensen echt minder fouten?"
    },
    {
     "q": "Je verwachtte dat orders sneller klaar zouden zijn als je de drukste machine sneller ombouwt. Na zes maanden is het ombouwen een derde korter, maar orders duren nog even lang. Wat doe je eerst?",
     "options": [
      "Stoppen met de doorlooptijd meten, want die reageert te traag",
      "Nagaan of je verwachting klopt: de series zijn misschien nog te groot",
      "De machine opnieuw meten, want die ombouwtijd klopt vast niet",
      "Nog een jaar wachten, want zes maanden is hiervoor te kort"
     ],
     "answer": "Nagaan of je verwachting klopt: de series zijn misschien nog te groot",
     "why": "Sneller ombouwen helpt een order pas als je daardoor ook kleinere series draait. Blijven de series groot, dan wacht een order nog even lang op zijn beurt. Je verwachting was een aanname. Wachten of anders meten verandert daar niets aan."
    },
    {
     "q": "Je klant heeft een scorecard: één blad met de cijfers die laten zien of zijn strategie lukt. Eén cijfer daarop past bij geen enkel doel uit die strategie. Wat raad je hem aan?",
     "options": [
      "Zet het bij de cijfers over geld, want daar hoort het thuis",
      "Volg het in een gewone rapportage en haal het van dit blad",
      "Wijs eerst iemand aan die op dit cijfer gaat letten",
      "Laat het staan, want het verband blijkt na een jaar vanzelf"
     ],
     "answer": "Volg het in een gewone rapportage en haal het van dit blad",
     "why": "Op dit blad wil je snel zien of de strategie lukt, en dan leidt een los cijfer af. Het kan wel nuttig zijn voor het dagelijkse werk, dus gooi het niet weg. Wijs je er iemand voor aan, dan hoort het nog steeds nergens bij. Zo’n cijfer heet een weescijfer."
    }
   ],
   "practice": [
    {
     "q": "Welke van deze verbanden kloppen door de rekensom, en hoef je dus niet op de vloer te toetsen als oorzaak? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Meer getrainde operators geven minder uitval",
      "Meer uren tegen hetzelfde uurloon geven hogere loonkosten",
      "Een kortere doorlooptijd geeft meer speciale orders",
      "Meer verkochte stuks tegen dezelfde prijs geven meer omzet",
      "Sneller op storingen reageren geeft tevredener klanten"
     ],
     "answers": [
      "Meer uren tegen hetzelfde uurloon geven hogere loonkosten",
      "Meer verkochte stuks tegen dezelfde prijs geven meer omzet"
     ],
     "why": "Loonkosten en omzet volgen uit hoe ze worden uitgerekend. Of training, snelheid of reactietijd het gewenste effect hebben, hangt van mensen en omstandigheden af en moet je toetsen."
    },
    {
     "q": "Op een strategiekaart staat een pijl: kortere omsteltijden leiden tot kortere doorlooptijd, na ongeveer twee maanden. Je kijkt in de cijfers of dat klopt. Welke conclusie hoort bij elk beeld?",
     "kind": "match",
     "pairs": [
      [
       "Omsteltijd daalt, doorlooptijd volgt na twee maanden",
       "De pijl krijgt steun"
      ],
      [
       "Omsteltijd daalt, doorlooptijd blijft lang gelijk",
       "Zoek wat het effect tegenhoudt"
      ],
      [
       "Omsteltijd blijft zoals hij was",
       "De pijl is nog niet op de proef gesteld"
      ],
      [
       "Doorlooptijd daalde al vóór de omsteltijd",
       "Iets anders verklaart die daling"
      ]
     ],
     "why": "Een toets vraagt eerst een verandering aan het begin van de pijl, en daarna een effect in de verwachte volgorde. Daalde de doorlooptijd al eerder, dan kan de omsteltijd die daling niet hebben veroorzaakt."
    },
    {
     "q": "Een strategiekaart tekent doelen als vakken, met pijlen van oorzaak naar gevolg. De HR-directeur eist een eigen vak met “aantal gehouden functioneringsgesprekken”. Geen ander doel hangt daarvan af. Wat is je beste antwoord?",
     "kind": "best",
     "options": [
      "Het vak toevoegen, zodat ook HR zich in de strategie herkent en blijft meedoen",
      "Uitleggen dat HR geen invalshoek is en het cijfer naar de rapportage verwijzen",
      "Vragen welk doel van de strategie HR ondersteunt en daar een maatstaf bij kiezen",
      "Het vak onder leren en groeien zetten, zonder pijlen, tot er een verband blijkt"
     ],
     "answer": "Vragen welk doel van de strategie HR ondersteunt en daar een maatstaf bij kiezen",
     "close": "Uitleggen dat HR geen invalshoek is en het cijfer naar de rapportage verwijzen",
     "why": "De vraag naar het doel geeft HR een plek als die er is, met een cijfer dat iets zegt. Alleen verwijzen naar de rapportage klopt voor dit cijfer, maar laat liggen wat HR wel bijdraagt, en dat is pas het beste als er geen doel blijkt te zijn."
    },
    {
     "q": "Op een strategiekaart is elke pijl een verwacht verband tussen twee doelen. Het managementteam van een metaalbedrijf kan dit halfjaar één pijl nakijken met cijfers. Welke stel je voor?",
     "options": [
      "Lagere inkoopprijs naar meer marge: de cijfers liggen al klaar",
      "Kortere levertijd naar meer orders: vorig jaar twee keer bevestigd",
      "Training naar minder uitval: veel budget, nog door niemand nagekeken",
      "Nieuwe kantine naar minder verloop: klein bedrag, nog niet nagekeken"
     ],
     "answer": "Training naar minder uitval: veel budget, nog door niemand nagekeken",
     "why": "Aan deze pijl hangt veel geld en er is geen bewijs voor. De marge volgt uit de rekensom, de levertijd is al bevestigd, en bij de kantine staat er weinig op het spel."
    }
   ],
   "situation": {
    "scene": "De nieuwe algemeen directeur van een groep metaalbedrijven wil binnen twee weken een strategiekaart voor de raad van bestuur, “met alle afdelingen erop”. Het managementteam bespreekt nu 38 maatstaven, en niemand kan zeggen van welke de nieuwe strategie afhangt.",
    "ask": "Hoe pak je die twee weken aan?",
    "model": "Ik zou twee korte workshops met het managementteam voorstellen. In de eerste spreken we de drie of vier strategische doelen af en tekenen we de pijlen ertussen. In de tweede zetten we de 38 maatstaven op de kaart, markeren we weescijfers en gaten, en mikken we op zo’n twintig. Op de slide voor de raad van bestuur geven we aan welke pijlen getoetst zijn en welke nog een gok, en we plannen de twee belangrijkste pijlen elk kwartaal te toetsen.",
    "rubric": [
     "Bouwt de kaart vanuit de strategie met het managementteam, niet vanuit de afdelingen",
     "Gebruikt de kaart om weescijfers en gaten in de huidige maatstaven te vinden",
     "Markeert pijlen als hypotheses en plant om ze te toetsen"
    ],
    "pushback": {
     "lines": [
      "Elke directeur moet zijn afdeling op de kaart zien, anders heb ik een opstand.",
      "Pijlen toetsen klinkt academisch. De raad van bestuur wil gewoon een helder plaatje."
     ],
     "model": "Elke directeur wordt eigenaar van vakken op de kaart; de andere cijfers van zijn afdeling blijven in de maandrapportage, dus er verdwijnt niks. En de raad van bestuur krijgt een helder plaatje, met twee pijlen gemarkeerd als de pijlen die we elk kwartaal toetsen. Dat maakt het een strategie en geen poster. Zal ik de eerste workshop voor dinsdag voorbereiden?",
     "rubric": [
      "Erkent dat de directeuren zichtbaar willen zijn",
      "Herhaalt waarom het markeren en toetsen van de pijlen telt",
      "Stelt een concrete volgende stap voor met een datum"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wat een strategiekaart is en waarom elke pijl erop een hypothese is.",
   "terms": [
    {
     "term": "Strategiekaart",
     "def": "De keten van doelen van Kaplan en Norton op één pagina, over de vier invalshoeken, van leren en groeien tot financiële resultaten."
    },
    {
     "term": "Oorzaak-gevolghypothese",
     "def": "De gok achter een pijl op een strategiekaart: als het eerste doel verbetert, volgt het volgende."
    },
    {
     "term": "Weescijfer",
     "def": "Een maatstaf zonder pijl naar een strategisch doel; hoort in een rapportage, niet op de scorecard."
    },
    {
     "term": "Gat",
     "def": "Een doel op de strategiekaart zonder enige maatstaf."
    }
   ]
  },
  {
   "id": "perf.kpis.meaning",
   "gist": "Twee eerlijke mensen kunnen dezelfde week meten en op een ander cijfer uitkomen; een definitie met vier vragen voorkomt dat.",
   "title": "Een cijfer zonder definitie is een mening",
   "pre": [
    {
     "q": "Twee planners van een netbeheerder melden voor dezelfde week het aandeel storingen dat binnen vier uur is hersteld: de een 92%, de ander 81%. Beiden halen de gegevens op hetzelfde moment uit hetzelfde systeem en rekenen netjes. Wat is de meest waarschijnlijke reden?",
     "options": [
      "Ze hebben elk een andere regel voor wanneer de klok stopt",
      "Een van beiden werkte met gegevens die nog niet waren bijgewerkt",
      "Toeval: zo’n percentage schommelt van week tot week",
      "De week was ongewoon, dus beide cijfers zijn onzeker"
     ],
     "answer": "Ze hebben elk een andere regel voor wanneer de klok stopt",
     "why": "Bij gelijke gegevens en juist rekenen ligt het verschil in de regel: wat telt, en wanneer de klok start en stopt. Toeval of een ongewone week verklaart geen vaste kloof tussen twee mensen met dezelfde gegevens."
    }
   ],
   "parts": [
    {
     "id": "twopeople",
     "title": "Twee mensen, twee cijfers",
     "teach": [
      "Een netbeheerder wil weten welk deel van de storingen binnen vier uur is hersteld. Planner Anna meldt voor week 12: 92%. Planner Bas meldt voor dezelfde week: 81%. Ze gebruiken hetzelfde systeem en geen van beiden maakt een rekenfout.\n\nHet verschil zit niet in het rekenen, maar in wat ze tellen. Anna start de klok bij de melding en stopt hem zodra de eerste klanten weer stroom hebben. Bas start ook bij de melding, maar stopt pas als alle klanten weer stroom hebben.",
      "Zo’n verschil leidt in het overleg tot een discussie over wie gelijk heeft, terwijl niemand ongelijk heeft. Het cijfer van Anna klopt voor haar regel, dat van Bas voor de zijne.\n\nDaarom is een cijfer zonder afgesproken definitie een mening: het vertelt iets over de regel van degene die het uitrekende, niet over het werk. Pas als de regel vastligt, praat je over het werk."
     ],
     "why": [
      "Een cijfer is het resultaat van keuzes: wanneer de klok start, wanneer hij stopt, wat meetelt. Liggen die keuzes niet vast, dan maakt iedereen ze zelf, en ontstaan er twee cijfers voor één week.",
      "Een discussie over wie gelijk heeft kost tijd en lost niets op, want beide cijfers kloppen. Pas met dezelfde regel wijst een verschil naar het werk in plaats van naar het rekenen."
     ],
     "simpler": [
      "Denk aan twee mensen die samen een wandeling maken. De een meet de afstand tot de top, de ander tot ze terug zijn bij de auto. Ze liepen samen, en toch noemen ze een andere afstand, omdat ze een ander eindpunt namen.",
      "Denk aan twee scheidsrechters die elk hun eigen regel voor buitenspel hanteren. Beiden fluiten eerlijk, en toch ruziën de spelers. Pas met één regel gaat het gesprek over het spel zelf."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "fourq",
     "title": "Vier vragen",
     "model": {
      "id": "perf.kpis.meaning.fourq",
      "after": 1
     },
     "teach": [
      "Een definitie die twee mensen op hetzelfde cijfer laat uitkomen heet een operationele definitie. Ze beantwoordt vier vragen. Wat telt er mee en wat niet? Hoe tel je: aantallen, uren, een percentage van wat? Wanneer: welke week, en wanneer start en stopt de klok? Uit welke bron komen de gegevens?\n\nBij Anna en Bas ontbrak het antwoord op “wanneer”: waar stopt de klok?",
      "De toets die je overal kunt gebruiken: geef de definitie aan twee mensen die elkaar niet spreken en laat ze dezelfde week uitrekenen. Komen ze op hetzelfde cijfer uit, dan is de definitie klaar. Zo niet, dan ontbreekt er nog een antwoord op een van de vier vragen.\n\nDe Amerikaanse kwaliteitsdenker W. Edwards Deming gaf dit idee een hoofdstuk in zijn boek Out of the Crisis (1986)."
     ],
     "why": [
      "Elke vraag sluit een plek af waar twee mensen anders kunnen kiezen. Samen laten ze weinig ruimte over, dus komt iedereen op hetzelfde cijfer uit.",
      "Een toets met twee mensen laat zien wat jij zelf niet meer ziet: dingen die voor jou vanzelf spreken, maar voor een ander een keuze zijn."
     ],
     "simpler": [
      "Denk aan een recept. Wat, hoeveel, hoe lang en waarmee staan erin, anders kookt iedereen iets anders. De vier vragen zijn het recept van een cijfer.",
      "Denk aan een routebeschrijving die je een vriend geeft. Pas als die zonder te bellen aankomt, was de beschrijving goed. Een definitie is goed als de ander zonder navragen op hetzelfde cijfer uitkomt."
     ],
     "ask": [
      "r1",
      "c0",
      "c2"
     ]
    },
    {
     "id": "late",
     "title": "Wat “te laat” betekent",
     "model": {
      "id": "perf.kpis.meaning.late",
      "after": 1
     },
     "teach": [
      "Veel bedrijven meten leverbetrouwbaarheid: het aandeel orders dat op tijd aankomt. “Op tijd” heeft drie mogelijke antwoorden. Tegen de datum die de klant vroeg? Tegen de datum die je eerst bevestigde? Of tegen de laatste nieuwe toezegging, nadat je de order al had opgeschoven?\n\nAlle drie zijn verdedigbaar. Maar ze geven een heel ander cijfer, en ze vertellen een ander verhaal over de klant.",
      "Een goede keuze begint bij de vraag welk besluit het cijfer ondersteunt. Wil de directie weten of klanten hun onderdelen krijgen wanneer ze erom vroegen? Meet dan tegen de gevraagde datum. Wil de planning weten of de eigen belofte wordt nagekomen? Dan tegen de eerst bevestigde datum. De nieuwe toezegging is vooral een planningsgegeven."
     ],
     "why": [
      "Elk van de drie antwoorden beschermt iets anders: de wens van de klant, de belofte van het bedrijf of de planning van vandaag. Daarom kiest niet elk bedrijf vanzelf dezelfde.",
      "Dezelfde order kan voor de directie een succes zijn en voor de klant een mislukking. Het besluit dat het cijfer ondersteunt bepaalt daarom welke datum de goede is."
     ],
     "simpler": [
      "Denk aan een pakket dat je bestelt. “Te laat” kan zijn: later dan jij wilde, later dan de webwinkel eerst zei, of later dan het laatste bericht van de bezorger. Eén levering, drie verschillende antwoorden.",
      "Denk aan je reis naar je werk. Wil je weten of je op tijd was voor de vergadering, dan kijk je hoe laat je aan tafel zat. Wil je weten of de trein op tijd reed, dan kijk je hoe laat hij aankwam. Welke tijd je neemt, hangt af van wat je wilt weten."
     ],
     "example": {
      "kind": "worked",
      "text": "Een onderdelenfabrikant verzendt in een week 200 orderregels. Het cijfer “op tijd” hangt af van de datum waartegen je meet.\n\nTegen de gevraagde datum van de klant: 150 van de 200 regels op tijd, dus 75%.\nTegen de eerst bevestigde datum: 170 van de 200, dus 85%.\nTegen de laatste nieuwe toezegging: 190 van de 200, dus 95%.\n\nDe productie is in alle drie de gevallen dezelfde week. Alleen de regel verschilt. Voor de klant telt vooral het eerste cijfer. Het derde ziet er het mooist uit, maar wie een order opnieuw toezegt, wordt daarin niet meer afgerekend, terwijl de klant nog steeds wacht. Wat je ook kiest, schrijf het op met de vier vragen."
     },
     "ask": [
      "r2",
      "r3",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Welk cijfer is het nou? Het mijne of dat van jou?”",
   "recall": [
    {
     "q": "Twee afdelingen melden voor dezelfde maand de doorlooptijd van een nieuwe aansluiting: 21 en 26 dagen. Beiden hebben juist gerekend. Wat vraag je als eerste?",
     "options": [
      "Welk van de twee cijfers past het best bij het doel van dit jaar?",
      "Wie van jullie heeft de gegevens het laatst bijgewerkt?",
      "Op welke momenten laten jullie de klok starten en stoppen?",
      "Kunnen jullie samen het gemiddelde van beide melden?"
     ],
     "answer": "Op welke momenten laten jullie de klok starten en stoppen?",
     "why": "Bij twee juiste berekeningen ligt het verschil in de regel. Een gemiddelde van beide cijfers verbergt dat, en wie de gegevens het laatst bijwerkte verklaart geen vaste kloof."
    },
    {
     "q": "Welke vier vragen beantwoordt een operationele definitie van een cijfer?",
     "hint": "Denk aan alles waarover twee mensen die meten het oneens kunnen zijn.",
     "options": [
      "Wie rekent het uit, wie controleert het, wie meldt het, wie beslist erover?",
      "Wat telt mee en wat niet, hoe tel je, wanneer, en uit welke bron komen de gegevens?",
      "Welk doel heeft het cijfer, wie is eigenaar, wat is de grens, welke actie volgt?",
      "Wat kost het meten, hoe lang duurt het, wie betaalt, wat levert het op?"
     ],
     "answer": "Wat telt mee en wat niet, hoe tel je, wanneer, en uit welke bron komen de gegevens?",
     "why": "De definitie legt vast hoe het cijfer ontstaat. Doel, eigenaar en grens horen op de KPI-kaart, maar ze maken niet dat twee mensen op hetzelfde cijfer uitkomen."
    },
    {
     "q": "Een fabrikant meldt 95% leverbetrouwbaarheid, maar klanten klagen over late orders. Welke vraag stel je als eerste?",
     "options": [
      "Hoeveel klanten hebben er de afgelopen maand over geklaagd?",
      "Wordt het cijfer wekelijks of maandelijks aan de directie gemeld?",
      "Was het cijfer vorig jaar ook zo hoog, of lag het lager?",
      "Tegen welke datum telt “op tijd”: de gevraagde of de beloofde?"
     ],
     "answer": "Tegen welke datum telt “op tijd”: de gevraagde of de beloofde?",
     "why": "Tegen de laatste toezegging ziet het cijfer er goed uit terwijl de klant nog wacht. Het aantal klachten en de frequentie van melden zeggen niets over wat er wordt geteld."
    },
    {
     "kind": "best",
     "q": "De directeur wil weten of klanten hun onderdelen krijgen wanneer ze erom vroegen. Welke datum is de beste om tegen te meten?",
     "options": [
      "De datum waarop de order in de planning kwam",
      "De laatste nieuwe datum die we de klant beloofden",
      "De datum die de klant bij het bestellen vroeg",
      "De datum die we de klant eerst bevestigden"
     ],
     "answer": "De datum die de klant bij het bestellen vroeg",
     "close": "De datum die we de klant eerst bevestigden",
     "why": "De vraag gaat over wat de klant wilde, dus telt de gevraagde datum. De eerst bevestigde datum zou winnen als de directeur wil weten of de eigen belofte wordt gehouden."
    }
   ],
   "practice": [
    {
     "q": "Een netbeheerder definieert “storing op tijd hersteld”. Koppel elke vraag aan de keuze die erbij hoort.",
     "kind": "match",
     "pairs": [
      [
       "Wat telt mee?",
       "Storingen op middenspanning en laagspanning"
      ],
      [
       "Hoe tel je?",
       "Het aandeel storingen binnen vier uur"
      ],
      [
       "Wanneer?",
       "De klok stopt als alle klanten stroom hebben"
      ],
      [
       "Uit welke bron?",
       "Het storingssysteem, niet de lijst van de monteurs"
      ]
     ],
     "why": "Elke vraag krijgt een eigen antwoord: wat telt, de manier van tellen, het moment van start en stop en de bron. Samen laten ze twee mensen op hetzelfde cijfer uitkomen."
    },
    {
     "q": "Een fabrikant definieert “op tijd”. Welke keuzes bepalen het cijfer en horen dus in de definitie? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Het doel dat de directie volgend jaar wil halen",
      "De datum waartegen je meet",
      "Of je orderregels of hele orders telt",
      "Wie het cijfer in het overleg toelicht",
      "Of een order met een deelzending als op tijd telt"
     ],
     "answers": [
      "De datum waartegen je meet",
      "Of je orderregels of hele orders telt",
      "Of een order met een deelzending als op tijd telt"
     ],
     "why": "Datum, telling en deelzendingen veranderen het cijfer zelf. Het doel en degene die het toelicht horen bij de KPI-kaart, maar veranderen niet wat er wordt geteld."
    },
    {
     "q": "Twee afdelingen melden voor dezelfde week een ander percentage “op tijd geleverd”. Je wilt één afgesproken manier van rekenen. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Vraag beide hoe ze het hebben uitgerekend",
      "Leg hun uitleg naast elkaar: wat ze tellen, hoe, wanneer en uit welke bron",
      "Zoek in dat overzicht het punt waarop ze het anders doen",
      "Kies voor dat punt samen één regel en schrijf die op"
     ],
     "why": "Eerst haal je de manieren van rekenen boven tafel, dan zoek je het verschil, en pas daarna kies je. Wie meteen kiest, discussieert over uitkomsten in plaats van over regels."
    }
   ],
   "situation": {
    "scene": "Je zit bij een onderdelenfabrikant. In de maandvergadering meldt de plantmanager 95% leverbetrouwbaarheid. De verkoopleider zegt dat klanten juist vaker klagen over late orders. Beiden kijken naar jou.",
    "ask": "Wat zeg je?",
    "model": "Ik kies geen kant, want beide cijfers kunnen kloppen. Ik vraag hoe “op tijd” is gedefinieerd en leg drie cijfers naast elkaar: tegen de gevraagde datum, de eerst bevestigde datum en de laatste toezegging. Dan stel ik voor één regel op te schrijven met de vier vragen, en die een maand vast te houden.",
    "rubric": [
     "Kiest geen kant en stelt eerst de vraag naar de definitie",
     "Laat verschillende cijfers voor dezelfde week zien",
     "Stelt één opgeschreven regel voor met de vier vragen"
    ],
    "pushback": {
     "lines": [
      "“Het systeem geeft gewoon 95%. Daar is niets mis mee.”",
      "“Verkoop zoekt een excuus omdat ze hun eigen doel niet halen.”"
     ],
     "model": "“Het systeem rekent zoals iemand het heeft ingesteld, en dat kan prima kloppen. Ik wil alleen zien tegen welke datum. Verkoop hoeft geen excuus te zoeken: als we drie versies naast elkaar leggen, zien we meteen waar het verschil zit.”",
     "rubric": [
      "Erkent dat het systeemcijfer kan kloppen",
      "Vraagt naar de datum waartegen wordt gemeten",
      "Neemt het verwijt aan verkoop niet over en stelt de vergelijking voor"
     ]
    }
   },
   "sayIt": "Leg een collega in 60 seconden uit waarom twee eerlijke mensen dezelfde week kunnen meten en toch op een ander cijfer uitkomen.",
   "terms": [
    {
     "term": "Operationele definitie",
     "def": "Een definitie die zo precies is dat twee mensen die dezelfde week meten op hetzelfde cijfer uitkomen: wat telt, hoe, wanneer en uit welke bron."
    },
    {
     "term": "Gevraagde datum",
     "def": "De datum waarop de klant de order wilde hebben."
    },
    {
     "term": "Eerst bevestigde datum",
     "def": "De datum die het bedrijf de klant als eerste beloofde."
    },
    {
     "term": "Nieuwe toezegging",
     "def": "De laatste datum die het bedrijf de klant beloofde, nadat de order al was opgeschoven."
    }
   ]
  },
  {
   "id": "perf.kpis.kpicard",
   "gist": "Leg elke KPI vast op een KPI-kaart met een operationele definitie, zodat twee mensen die dezelfde week meten hetzelfde cijfer krijgen.",
   "title": "Een KPI definiëren zodat niemand discussieert",
   "pre": [
    {
     "q": "Twee managers rapporteren de uitval (scrap: stuks die weg moeten omdat ze buiten de maat zijn) van dezelfde lijn in dezelfde week: de een zegt 2,1%, de ander 3,4%. Wat is de meest waarschijnlijke oorzaak?",
     "options": [
      "Een van beiden heeft zich vergist bij het optellen van de week",
      "De lijn had een ongewone week, dus beide cijfers zijn onzeker",
      "Het datasysteem is een deel van de productieregistratie kwijt",
      "Ze tellen onder één naam iets anders, zoals herstelwerk"
     ],
     "answer": "Ze tellen onder één naam iets anders, zoals herstelwerk",
     "why": "De meeste KPI-discussies zijn definitiediscussies: de een telt herstelde stuks (rework) mee als uitval, de ander alleen weggegooide stuks."
    }
   ],
   "parts": [
    {
     "id": "card",
     "title": "De kaart, veld voor veld",
     "teach": [
      "Een operationele definitie legt vast wat telt, hoe, wanneer en uit welke bron, zodat twee mensen op hetzelfde cijfer komen. Die zet je op een KPI-kaart: één pagina per KPI.\n\nDe velden: naam en besluit (wat je met het cijfer beslist), formule, wat telt mee en wat niet, bron, frequentie, eigenaar, doel en actiegrens, en richting: is hoger of lager beter?",
      "Een vuistregel uit de praktijk: kun je de kaart niet invullen, dan is het cijfer nog niet klaar voor het bord. Het doel is waar je heen wilt. De actiegrens is het niveau waarop je stopt en een oorzaak zoekt.\n\nDe toets: “Als ik deze kaart aan twee mensen geef, komen ze dan uit dezelfde week op hetzelfde cijfer?”"
     ],
     "why": [
      "Eén pagina dwingt je elke keuze op te schrijven die anders in iemands hoofd of in een query blijft zitten.",
      "Een leeg veld is een vraag die later in het overleg als ruzie terugkomt. Die zoek je beter nu uit."
     ],
     "simpler": [
      "Denk aan een recept. Naast de naam staan de ingrediënten, de hoeveelheden en de oventemperatuur. Laat je iets weg, dan bakt ieder een andere taart.",
      "Denk aan een oppasbriefje. Weet de oppas niet wanneer ze je moet bellen, dan is het briefje niet af, hoe netjes de rest ook is ingevuld."
     ],
     "example": {
      "kind": "worked",
      "text": "Een onderdelenfabrikant meldt 96% leverbetrouwbaarheid, maar klanten klagen over late orders. Je leest de query achter het cijfer, de opdracht waarmee het systeem het uitrekent. Orderregels worden gemeten tegen de laatste nieuwe toezegging, dus de datum na het opschuiven. En ze tellen als op tijd zodra het eerste deel verzonden is. Met verkoop en planning vul je de KPI-kaart voor leverbetrouwbaarheid in. Per veld staat hier wat is ingevuld.\n\nNaam en besluit: leverbetrouwbaarheid: moet de planning ingrijpen?\nFormule: orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden\nTelt mee: klantorderregels, tegen de eerst bevestigde datum\nTelt niet mee: interne orders\nBron: het ERP-systeem\nFrequentie: elke week\nEigenaar: de planningsleider\nDoel en actiegrens: doel 92%; onder 85% zoeken we de oorzaak\nRichting: hoger is beter\n\nReken je het vorige kwartaal zo opnieuw uit, dan komt het cijfer waarschijnlijk flink lager uit. Dat is het eerlijke startpunt.",
      "split": "Met verkoop en planning"
     },
     "pictures": [
      {
       "id": "perf.kpis.kpicard.card",
       "alt": "Een ingevulde KPI-kaart voor leverbetrouwbaarheid, als tabel met elk veld en wat er is ingevuld."
      }
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "ratio",
     "title": "Teller en noemer",
     "teach": [
      "De meeste KPI’s zijn verhoudingen: een teller, het getal bovenin, gedeeld door een noemer, de basis eronder. Wat in elk van de twee meetelt, staat op de kaart.\n\nNeem leverbetrouwbaarheid tegen de eerst bevestigde datum. In de teller staan alleen de orderregels die tegen die datum op tijd waren. Een orderregel die opnieuw is toegezegd, blijft te laat.\n\nOok de noemer is een keuze: alleen wat verzonden is, of alles wat geleverd moest worden? Een orderregel die nog op de plank ligt, telt alleen in het tweede geval mee.",
      "Verander de noemer en het cijfer beweegt terwijl het werk hetzelfde blijft. Stel: 100 stuks gestart, 10 weg, 90 goed. Uitval per gestart stuk is 10 van de 100, dus 10%. Uitval per goed stuk is 10 op 90, ruim 11%.\n\nOEE (overall equipment effectiveness: het deel van de geplande tijd dat goede stuks op volle snelheid opleverde) is het klassieke voorbeeld. Of omstellingen binnen de geplande tijd vallen, kan het cijfer vele punten verschuiven. Capaciteit en flow (OEE eerlijk definiëren, en TEEP) loopt die keuzes door."
     ],
     "why": [
      "Een verhouding stopt twee tellingen in één getal. Wie alleen de uitkomst ziet, merkt niet dat een van beide anders is geteld.",
      "Een kleinere of grotere basis verandert de uitkomst zonder dat iemand aan de lijn iets anders heeft gedaan."
     ],
     "simpler": [
      "Denk aan een proefwerk. Je cijfer hangt af van je goede antwoorden en van de vragen die meetellen. Haal een lastige vraag weg en je cijfer stijgt.",
      "Denk aan een taart die je met meer of minder gasten deelt. De taart blijft gelijk, toch krijgt ieder een ander stuk."
     ],
     "ask": [
      "r0",
      "c1"
     ]
    },
    {
     "id": "tail",
     "title": "Het gemiddelde en de staart",
     "teach": [
      "Gemiddelden verbergen spreiding. Een gemiddelde doorlooptijd (lead time) van 10 dagen kan orders verbergen die 40 dagen wachten.\n\nZet er daarom een percentiel naast: een grens waar een vast deel van de gevallen binnen blijft. Ligt het 90e percentiel op 25 dagen, dan is 90% van de orders binnen 25 dagen klaar."
     ],
     "why": [
      "De klant die lang wacht, merkt niets van een mooi gemiddelde. Het percentiel laat zien hoe het met de trage orders gaat."
     ],
     "simpler": [
      "Denk aan de rij bij een loket. Gemiddeld valt het mee, omdat de meesten snel aan de beurt zijn. Wie een uur stond, herkent zich niet in dat gemiddelde."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "break",
     "title": "Een breuk in de reeks",
     "model": {
      "id": "perf.kpis.kpicard.break",
      "after": 1
     },
     "teach": [
      "Verandert een definitie, schrijf dan de nieuwe regel en de datum op de kaart en zet een breuk in de reeks op de grafiek: een notitie op de plek waar de regel veranderde. Zo leest niemand de sprong als beter of slechter werk. Laat een tijd beide versies zien.",
      "Wat ook misgaat: niemand weet meer wie bepaalde wat er meetelt. Zet daarom op de kaart wie een keuze maakte en wanneer.\n\nOf je een definitie wilt veranderen en hoe je de oude reeks leesbaar houdt, leer je op het volgende niveau."
     ],
     "why": [
      "Zonder notitie ziet de lezer alleen een sprong, en zoekt hij de verklaring bij de mensen die het werk doen.",
      "Komt er later een vraag over de regel, dan weet je bij wie je die kunt stellen en waarom het zo is gekozen."
     ],
     "simpler": [
      "Denk aan je weegschaal. Koop je een nieuwe die anders aanwijst, dan schrijf je dat in je schriftje. Anders denk je dat je ineens bent aangekomen.",
      "Denk aan een potje zonder etiket in de keukenkast. Niemand weet wie het vulde of wanneer, dus niemand durft te zeggen of het nog goed is."
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Tegen welke datum meten we eigenlijk: die de klant vroeg, of die wij beloofden?”",
   "recall": [
    {
     "q": "Een fabriek verzond vorige maand 400 orderregels. Daarvan gingen 340 volledig op of vóór de eerst bevestigde datum de deur uit. Nog eens 44 waren te laat tegen die datum, maar op tijd tegen een nieuwe toezegging. Wat was de leverbetrouwbaarheid tegen de eerst bevestigde datum, in %?",
     "number": 85,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Tel alleen de regels die op tijd waren tegen de eerst bevestigde datum; nieuwe toezeggingen tellen niet mee.",
     "why": "340 / 400 = 0,85. De 44 opnieuw toegezegde regels blijven te laat tegen de eerst bevestigde datum."
    },
    {
     "q": "Een KPI-cijfer wordt in elk overleg betwist. Je schrijft daarom precies op wat meetelt en hoe je het meet. Waaraan merk je dat die omschrijving werkt?",
     "options": [
      "Het doel kan worden gezet voordat de nulmeting bekend is",
      "De KPI kan automatisch worden berekend in het ERP-systeem",
      "Twee mensen die dezelfde week meten, krijgen hetzelfde cijfer",
      "Iedere afdeling kan de versie gebruiken die bij haar werk past"
     ],
     "answer": "Twee mensen die dezelfde week meten, krijgen hetzelfde cijfer",
     "why": "Zo’n operationele definitie legt vast wat telt, hoe en waarvandaan, zodat het cijfer niet meer afhangt van wie het uitrekent."
    },
    {
     "q": "Een order duurt gemiddeld 10 dagen, maar sommige klanten wachten meer dan 30. Op het bord staat nu alleen het gemiddelde. Wat zet je erbij, zodat je die lange wachttijden ziet?",
     "options": [
      "Hetzelfde gemiddelde, maar dagelijks herberekend in plaats van wekelijks",
      "Binnen hoeveel dagen negen van de tien orders klaar zijn",
      "Een tweede gemiddelde, uitgerekend per klant in plaats van per order",
      "De doorlooptijd van de snelste order die in de week is verzonden"
     ],
     "answer": "Binnen hoeveel dagen negen van de tien orders klaar zijn",
     "why": "Stel dat daar 28 dagen staat: dan duurt één op de tien orders nog langer dan 28 dagen. Dat zie je aan een gemiddelde niet, hoe vaak je het ook uitrekent. Dit getal heet het 90e percentiel."
    },
    {
     "q": "Een grafiek toont elke maand de OEE, het deel van de geplande tijd dat een machine goede stuks maakt. Vanaf maart telt geplande ombouwtijd als verlies. Wat doe je op de grafiek?",
     "options": [
      "Een breuk in de reeks markeren en een tijd beide versies tonen",
      "Niks; de trend trekt binnen een paar maanden vanzelf bij",
      "Een nieuwe grafiek beginnen en de oude historie van het bord halen",
      "De oude reeks laten staan en de nieuwe regel aan het eind van het jaar uitleggen"
     ],
     "answer": "Een breuk in de reeks markeren en een tijd beide versies tonen",
     "why": "De daling komt door de definitie, niet door het werk. De notitie voorkomt dat mensen het lezen als slechter presteren."
    }
   ],
   "practice": [
    {
     "q": "Op een KPI-kaart leg je vast hoe een cijfer werkt. De kaart voor “onderhoud op tijd” noemt naam, formule, wat telt, bron, frequentie, eigenaar en doel. Wat ontbreekt nog? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Het besluit dat het cijfer ondersteunt",
      "De grafiek van het afgelopen jaar",
      "De actiegrens",
      "De lijst van mensen die het cijfer lezen",
      "Of hoger of lager beter is"
     ],
     "answers": [
      "Het besluit dat het cijfer ondersteunt",
      "De actiegrens",
      "Of hoger of lager beter is"
     ],
     "why": "Zonder besluit, actiegrens en richting weet niemand waar het cijfer voor dient, wanneer hij moet ingrijpen en welke kant goed is. Een grafiek en een lezerslijst zijn geen velden van de kaart."
    },
    {
     "q": "Een onderhoudsploeg meet het aandeel werkorders dat op tijd klaar is. Welke keuzes veranderen de noemer van dat cijfer? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Of geannuleerde werkorders meetellen",
      "Op welke dag de ploeg het cijfer bespreekt",
      "Of spoedklussen zonder planning meetellen",
      "Of de grafiek lijnen of staven toont",
      "Wie het cijfer uit het systeem haalt"
     ],
     "answers": [
      "Of geannuleerde werkorders meetellen",
      "Of spoedklussen zonder planning meetellen"
     ],
     "why": "De noemer is de groep werkorders waarover je het aandeel uitrekent. Geannuleerde en ongeplande klussen horen daar wel of niet bij. De dag, de grafiek en de opvrager veranderen de telling niet."
    },
    {
     "q": "Twee lijnen leveren gemiddeld allebei in 8 dagen. Lijn A heeft een 90e percentiel van 9 dagen, lijn B van 20 dagen. Wat zegt dat?",
     "options": [
      "Lijn B is gemiddeld trager dan lijn A, dus daar valt de meeste tijd te winnen",
      "Bij lijn B is 90% van de orders pas na 20 dagen klaar en bij A na 9",
      "Lijn A en B presteren voor de klant gelijk, want het gemiddelde is hetzelfde",
      "Bij lijn B wachten sommige klanten veel langer dan bij lijn A"
     ],
     "answer": "Bij lijn B wachten sommige klanten veel langer dan bij lijn A",
     "why": "Het percentiel is een grens waar 90% binnen blijft, niet de tijd waarna ze klaar zijn. Bij B ligt die grens veel verder weg, terwijl het gemiddelde gelijk is."
    }
   ],
   "situation": {
    "scene": "De teamleider van een servicedesk wil morgen een nieuw cijfer op het bord: “meldingen op tijd opgelost, doel 90%”. Je kijkt mee in het systeem. “Op tijd” staat nergens beschreven. Een melding die terugkomt, krijgt een nieuw nummer en telt dan als een nieuwe melding. En hoewel een melding gemiddeld na twee dagen klaar is, wachten sommige klanten drie weken.",
    "ask": "Wat stel je hem voor, voordat het cijfer op het bord gaat?",
    "model": "Ik zou zeggen dat het een nuttig cijfer is en dat we eerst samen de KPI-kaart invullen. Waar gebruik je het voor? Wat is op tijd, bijvoorbeeld binnen twee werkdagen? Telt een melding die terugkomt als nog niet opgelost? Wie is eigenaar, en onder welk niveau zoeken we een oorzaak? Naast het gemiddelde zet ik het 90e percentiel, zodat je de lange wachttijden ziet. Als test rekenen twee collega’s los van elkaar vorige week uit. Komen ze op hetzelfde cijfer, dan kan het op het bord.",
    "rubric": [
     "Vult de open velden van de kaart in, zoals besluit, op tijd, eigenaar en actiegrens",
     "Laat een keuze maken over meldingen die terugkomen",
     "Toetst de definitie met twee mensen en dezelfde week"
    ],
    "pushback": {
     "lines": [
      "Daar gaan we weer, een formulier. Iedereen hier weet toch wat op tijd is?",
      "En als ik terugkomende meldingen meetel, sta ik meteen in het rood."
     ],
     "model": "Het kost ons een half uur, en dat scheelt discussie in elk overleg daarna. Laat twee mensen op je team eens opschrijven wat op tijd is; zeggen ze hetzelfde, dan ben je zo klaar. Dat het cijfer lager uitkomt, kan. Dan begin je met een eerlijk cijfer, en het doel kies je pas als je dat kent. Zullen we vanmiddag vorige week uitrekenen?",
     "rubric": [
      "Erkent dat het tijd kost en dat rood vervelend is",
      "Houdt vast aan een opgeschreven definitie voordat het cijfer op het bord gaat",
      "Stelt een kleine stap voor met een moment"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom twee mensen dezelfde KPI kunnen meten en toch verschillende cijfers krijgen, en hoe een KPI-kaart dat voorkomt.",
   "terms": [
    {
     "term": "KPI-kaart",
     "def": "Eén pagina waarop staat waarom je een cijfer meet, hoe je het berekent, wat meetelt, waar het vandaan komt, wie erover gaat en bij welke waarde je iets doet."
    },
    {
     "term": "Noemer",
     "def": "De basis onder een verhouding, zoals gestarte of goede stuks; als je die verandert, beweegt het cijfer zonder dat het werk verandert."
    },
    {
     "term": "Percentiel",
     "def": "Een grens waar een vast deel van de gevallen binnen blijft; bij het 90e percentiel van de doorlooptijd is 90% van de orders binnen die tijd klaar."
    },
    {
     "term": "Breuk in de reeks",
     "def": "Een notitie op een trendgrafiek waar een definitie veranderde, zodat de sprong niet wordt gelezen als een verandering in prestatie."
    }
   ]
  },
  {
   "id": "perf.kpis.change",
   "gist": "Verander een definitie alleen als de oude een besluit misleidt, en houd de reeks leesbaar met naast elkaar meten, herberekenen of opnieuw beginnen.",
   "title": "Een definitie veranderen",
   "pre": [
    {
     "q": "Een netbeheerder verandert de regel voor “storing hersteld”: de klok stopt voortaan bij volledig herstel in plaats van bij gedeeltelijk herstel. Het cijfer zakt in een maand van 94% naar 86%, terwijl het werk gelijk bleef. Wat is het grootste risico?",
     "options": [
      "Dat de ploegen hun werk haastiger gaan doen om het cijfer op te krikken",
      "Dat de daling als slechter werk wordt gelezen en het doel niet meer past",
      "Dat de nieuwe regel lastiger is uit te leggen aan klanten en toezichthouders",
      "Dat het systeem het cijfer niet meer automatisch kan berekenen of rapporteren"
     ],
     "answer": "Dat de daling als slechter werk wordt gelezen en het doel niet meer past",
     "why": "Het werk veranderde niet, de regel wel. Een daling door de regel wordt snel als slechter werk gelezen, en een doel dat bij de oude regel hoort past niet meer. Gedrag en uitleg zijn kleinere risico’s."
    }
   ],
   "parts": [
    {
     "id": "cost",
     "title": "Wat een wijziging kost",
     "teach": [
      "Een definitie veranderen lijkt een kleine ingreep, maar het kost iets. De reeks van de afgelopen jaren hoort bij de oude regel, dus de trend breekt. Doelen en actiegrenzen zijn gekozen voor de oude regel en passen niet meer. En een daling door de nieuwe regel wordt snel gelezen als slechter werk.\n\nDe winst moet daar tegenover staan: een cijfer dat een besluit beter ondersteunt.",
      "Vraag daarom eerst: welk besluit gaat nu fout door de oude regel? Een goede reden is een regel die een besluit misleidt, zoals een klok die stopt bij gedeeltelijk herstel terwijl klanten nog zonder stroom zitten. Een slechte reden is smaak, een nieuwe manager of een nieuw systeem dat het anders doet. Kun je geen besluit noemen, laat de definitie dan staan."
     ],
     "why": [
      "Een cijfer bestaat uit meer dan een formule: ook de reeks, het doel en het vertrouwen van mensen hangen eraan. Wie de formule verandert, raakt ze alle drie.",
      "Een wijziging is alleen te verantwoorden als het cijfer er beter van wordt voor een besluit. Zonder zo’n besluit betaal je de kosten voor niets."
     ],
     "simpler": [
      "Denk aan een thermometer die je vervangt door een model dat anders meet. Het nieuwe getal is misschien beter, maar je oude temperatuurlijst past er niet meer naast, en je weet niet meer vanaf wanneer het koorts is.",
      "Denk aan verhuizen. Doe je het omdat de oude woning echt niet meer past, dan is de moeite het waard. Verhuis je omdat de buren anders zijn, dan betaal je de kosten zonder dat je beter woont."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "parallel",
     "title": "Twee definities naast elkaar",
     "model": {
      "id": "perf.kpis.change.parallel",
      "after": 1
     },
     "teach": [
      "De veiligste weg is naast elkaar meten: een tijd lang met beide definities. Reken elke week het oude en het nieuwe cijfer uit en zet ze in één grafiek. Zo zie je hoe groot het verschil is en of het stabiel is.\n\nIs het verschil elke week ongeveer even groot, dan is het een verschuiving en kun je oud en nieuw naar elkaar vertalen. Wisselt het verschil sterk, dan meten de twee regels iets anders en is vertalen riskant.",
      "Houd de parallelle periode lang genoeg om de gewone schommelingen te zien, bijvoorbeeld een paar maanden in plaats van een paar weken. Zet het nieuwe doel op basis van die gegevens: neem het oude doel niet over, want dat hoort bij de oude regel.\n\nSluit de oude reeks af met een datum en een notitie, zodat niemand haar later nog bijwerkt."
     ],
     "why": [
      "Twee cijfers voor dezelfde weken laten het effect van de regel zien, los van het werk. Zo scheid je een sprong door de regel van echte verandering.",
      "Een doel is gekozen met de oude regel in gedachten. Alleen de parallelle gegevens laten zien welk niveau bij de nieuwe regel past."
     ],
     "simpler": [
      "Denk aan een nieuwe weegschaal die je naast de oude zet. Staat de nieuwe steeds even veel lager, dan weet je dat het de weegschaal is en niet jij. Verschilt het elke dag anders, dan klopt er iets niet.",
      "Denk aan een sportschool die de score van een oefening anders gaat tellen. Je oude record telt dan niet meer mee. Je meet eerst een tijdje opnieuw en zet daarna een nieuw doel."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "restate",
     "title": "De geschiedenis herschrijven of niet",
     "model": {
      "id": "perf.kpis.change.restate",
      "after": 1
     },
     "teach": [
      "Er zijn drie manieren om de reeks leesbaar te houden. Herberekenen: je rekent de oude jaren opnieuw uit met de nieuwe regel, uit de ruwe gegevens. Een nieuwe reeks: je begint opnieuw en zegt eerlijk dat oud en nieuw niet te vergelijken zijn. Of beide reeksen laten lopen tot het oude doel is afgerond.\n\nJe kiest naar wat je nog hebt en wat je ermee wilt.",
      "Herberekenen kan alleen als de ruwe gegevens nog bestaan, zoals de tijdstippen van melding en herstel, en niet alleen de uitkomst per week. Pas cijfers uit het verleden nooit met de hand aan. Zet bij herberekende cijfers “herberekend met de nieuwe regel” en de datum.\n\nZijn de ruwe gegevens weg, begin dan een nieuwe reeks en zeg dat erbij."
     ],
     "why": [
      "Elke weg ruilt iets: herberekenen geeft een lange reeks maar kost werk en vraagt ruwe gegevens. Opnieuw beginnen is eerlijk en goedkoop, maar je verliest de trend.",
      "Een percentage per week kun je niet terugdraaien naar een andere regel, de losse gebeurtenissen wel. Handmatige correcties zijn niet na te gaan en schaden het vertrouwen."
     ],
     "simpler": [
      "Denk aan een fotoalbum bij een nieuw formaat. Je kunt alle oude foto’s opnieuw laten afdrukken, een nieuw album beginnen of beide albums bewaren. Dat hangt ervan af of je de negatieven nog hebt.",
      "Denk aan een bankrekening. Met alle losse transacties kun je het saldo opnieuw uitrekenen volgens een andere regel. Heb je alleen het saldo per maand, dan kan dat niet meer."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "plants",
     "title": "Fabrieken vergelijken",
     "teach": [
      "Een concern vergelijkt drie fabrieken op leverbetrouwbaarheid. Fabriek A meet tegen de gevraagde datum, fabriek B tegen de laatste toezegging. Wie de cijfers naast elkaar zet, vergelijkt twee regels, niet twee fabrieken.\n\nVraag daarom eerst elke fabriek de vier vragen. Zijn de antwoorden gelijk, dan kun je vergelijken. Zijn ze anders, dan is vergelijken een keuze met een prijs.",
      "Je hebt drie wegen. Eén regel voor iedereen: vergelijkbaar, maar bij minstens één fabriek breekt de reeks. Elke fabriek houdt haar regel en vergelijkt alleen de eigen trend: dicht bij het werk, maar geen ranglijst. Of je rekent elke fabriek voor het concernrapport om naar één regel, mits de ruwe gegevens er zijn, en de eigen regel blijft voor het team."
     ],
     "why": [
      "Een vergelijking is pas eerlijk als de fabrieken hetzelfde meten. Anders wijst het verschil naar de regel in plaats van naar het werk.",
      "Vergelijkbaarheid en eigenaarschap trekken de andere kant op: één regel past het concern, een eigen regel past bij het werk van de fabriek. Je weegt wat het besluit nodig heeft."
     ],
     "simpler": [
      "Denk aan twee mensen die hun stappen tellen, de een met een telefoon, de ander met een horloge. De een telt fietsen mee, de ander niet. Wie de meeste stappen heeft, zegt dan niets over wie het meest beweegt.",
      "Denk aan een bedrijfsuitje. Iedereen hetzelfde menu is makkelijk te vergelijken. Ieder zijn eigen keuze past beter bij de smaak. Je kiest op wat de avond nodig heeft."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "system",
     "title": "Het nieuwe systeem",
     "teach": [
      "Vaak verandert een definitie niet door een besluit, maar ongemerkt door een nieuw systeem: een nieuw ERP, een ander planningspakket of een nieuw dashboard. Het systeem rekent met zijn eigen standaard, en die vervangt stilletjes de regel op je KPI-kaart. De sprong lijkt dan een verandering in het werk.\n\nLoop vóór de ingebruikname elke KPI langs: vergelijk de kaart met wat het systeem uitrekent, over dezelfde weken, en laat de eigenaar tekenen voor het verschil."
     ],
     "why": [
      "Een systeem kiest standaardregels die niemand voor jouw cijfer heeft bedacht. Zonder vergelijking vooraf merk je het pas als het cijfer springt."
     ],
     "simpler": [
      "Denk aan een nieuwe telefoon die je agenda overneemt maar de vakantiedagen anders telt. Pas als je de oude en de nieuwe agenda naast elkaar legt, zie je dat een week is verschoven."
     ],
     "example": {
      "kind": "faded",
      "text": "Een netbeheerder stapt over op een nieuw storingssysteem. De KPI “storingen binnen vier uur hersteld” stond jaren tussen 93 en 95%. In de eerste maand met het nieuwe systeem staat hij op 86%. De ploegen hebben niet anders gewerkt. In het oude systeem stopte de klok bij gedeeltelijk herstel, in het nieuwe pas bij volledig herstel. De directeur vraagt of er iets mis is met de ploegen.",
      "ask": "Wat zeg je, en wat stel je voor?",
      "reveal": "Zeg eerst dat het verschil in de regel zit, en laat dat zien: reken de afgelopen maanden met beide regels uit, voor zover de ruwe tijdstippen bewaard zijn. Dan zie je hoeveel punten de regel kost en of dat verschil stabiel is.\n\nBeslis dan welke regel het besluit het best dient. Volledig herstel is voor de klant eerlijker, dus die regel houd je. Herbereken de historie als de tijdstippen er zijn; zijn ze er niet, begin dan een nieuwe reeks met een datum. Zet in beide gevallen het doel opnieuw. Houd beide cijfers een paar maanden in beeld, met een notitie, zodat de ploegen niet de schuld krijgen."
     },
     "ask": [
      "r4",
      "c2"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Sinds het nieuwe systeem staan we ineens rood, maar we werken echt niet anders.”",
   "recall": [
    {
     "q": "Een nieuwe plantmanager is uit een vorige baan een andere regel voor uitval gewend en wil de definitie veranderen. Het huidige cijfer ondersteunt alle besluiten goed. Wat is je advies?",
     "options": [
      "De regel invoeren, want een nieuwe leider heeft recht op eigen cijfers",
      "Beide regels invoeren en de keuze aan de fabrieken zelf laten",
      "De oude regel houden, want er gaat geen besluit fout door",
      "De regel pas veranderen als de historie lang genoeg is"
     ],
     "answer": "De oude regel houden, want er gaat geen besluit fout door",
     "why": "Een wijziging kost reeks, doelen en vertrouwen en is alleen te verantwoorden als een besluit er beter van wordt. Smaak of gewenning is dat niet."
    },
    {
     "q": "Je verandert de regel waarmee een cijfer wordt berekend. Drie maanden reken je op de oude én de nieuwe manier. De nieuwe uitkomst ligt elke week ongeveer vier punten lager. Wat concludeer je?",
     "options": [
      "Het werk is vier punten slechter geworden, want het verschil blijft bestaan",
      "De nieuwe regel is onbetrouwbaar, want hij wijkt af van de oude",
      "Een vaste verschuiving door de regel, dus oud en nieuw zijn te vertalen",
      "Drie maanden zijn te weinig om iets te kunnen zeggen over de regel"
     ],
     "answer": "Een vaste verschuiving door de regel, dus oud en nieuw zijn te vertalen",
     "why": "Een verschil dat elke week even groot is, komt door de regel en niet door het werk. Daardoor kun je het doel en de oude reeks omrekenen."
    },
    {
     "kind": "best",
     "q": "Je hebt de regel veranderd voor wanneer een stroomstoring “hersteld” is. De tijdstippen van melding en herstel zijn drie jaar bewaard. De directeur wil in het jaarverslag één vergelijkbare reeks. Wat is de beste aanpak?",
     "options": [
      "De drie jaar herberekenen met de nieuwe regel en dat vermelden",
      "Een nieuwe reeks beginnen en de oude afsluiten met een notitie",
      "Oude en nieuwe cijfers als één doorlopende lijn tonen",
      "De nieuwe cijfers tonen en het verschil niet noemen"
     ],
     "answer": "De drie jaar herberekenen met de nieuwe regel en dat vermelden",
     "close": "Een nieuwe reeks beginnen en de oude afsluiten met een notitie",
     "why": "Met de ruwe tijdstippen kun je de historie eerlijk herberekenen en blijft de trend leesbaar. Een nieuwe reeks is goed als die gegevens ontbreken, maar kost hier de trend. Eén doorlopende lijn mengt twee regels en laat de sprong lezen als ander werk."
    },
    {
     "q": "Fabriek A meet leverbetrouwbaarheid tegen de gevraagde datum en fabriek B tegen de laatste toezegging. Het concern wil een ranglijst. Wat is de eerste stap?",
     "options": [
      "De ranglijst maken en het verschil in een voetnoot melden",
      "Beide fabrieken omrekenen naar één regel, uit de ruwe orderdata",
      "Het gemiddelde van de twee regels als concernregel nemen",
      "De fabriek met het laagste cijfer haar regel laten aanpassen"
     ],
     "answer": "Beide fabrieken omrekenen naar één regel, uit de ruwe orderdata",
     "why": "Een ranglijst op twee regels rangschikt de regels. Eerst één regel op dezelfde ruwe gegevens, dan pas vergelijken."
    },
    {
     "q": "Twee weken voor de ingebruikname van een nieuw planningssysteem vraagt de projectleider wat jij als adviseur nog moet doen voor de KPI’s. Wat zeg je?",
     "options": [
      "Na de start de grafieken op sprongen controleren en bijsturen",
      "De KPI-kaarten bijwerken naar de standaardregels van het nieuwe systeem",
      "De doelen nu al bijstellen voor het nieuwe systeem",
      "De KPI’s vooraf over dezelfde weken in beide systemen uitrekenen"
     ],
     "answer": "De KPI’s vooraf over dezelfde weken in beide systemen uitrekenen",
     "why": "Vooraf vergelijken laat zien welke regels het systeem stilletjes verandert. Na de start controleren is te laat, de kaart aanpassen aan het systeem laat de standaard beslissen in plaats van het besluit, en een doel bijstellen kan pas als je het verschil kent."
    }
   ],
   "practice": [
    {
     "q": "Welke van deze redenen zijn goede redenen om een definitie te veranderen? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "De nieuwe manager vindt de oude regel onhandig",
      "De oude regel laat een besluit verkeerd uitvallen",
      "Het cijfer staat al een jaar op groen",
      "Klanten ervaren iets anders dan het cijfer zegt",
      "Het nieuwe systeem heeft een andere standaardregel"
     ],
     "answers": [
      "De oude regel laat een besluit verkeerd uitvallen",
      "Klanten ervaren iets anders dan het cijfer zegt"
     ],
     "why": "Een goede reden is dat het cijfer een besluit misleidt. Smaak, een nieuwe standaard van het systeem en een groen cijfer zijn geen reden op zich."
    },
    {
     "q": "Je gaat de regel veranderen waarmee een cijfer wordt berekend, en er is al een reeks uitkomsten en een doel. Wat doe je in elke situatie?",
     "kind": "match",
     "pairs": [
      [
       "De ruwe tijdstippen zijn bewaard",
       "De geschiedenis herberekenen met de nieuwe regel"
      ],
      [
       "Alleen de weekuitkomsten zijn bewaard",
       "Een nieuwe reeks beginnen en dat vermelden"
      ],
      [
       "De nieuwe regel is nog niet beproefd",
       "Een periode oud en nieuw naast elkaar meten"
      ],
      [
       "Het oude doel loopt nog een jaar",
       "Beide reeksen laten lopen tot het doel is afgerond"
      ]
     ],
     "why": "Wat je nog hebt en wat je wilt bepaalt de weg: herberekenen vraagt ruwe gegevens, een nieuwe reeks past zonder gegevens, naast elkaar meten past bij onzekerheid, en samen laten lopen bij een lopend doel."
    },
    {
     "q": "Een bedrijf neemt een nieuw systeem in gebruik. Hoe een cijfer wordt berekend, staat op zijn KPI-kaart, maar het systeem rekent misschien anders. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Reken het cijfer over dezelfde weken uit in het oude en het nieuwe systeem",
      "Leg het gevonden verschil naast de KPI-kaart",
      "Laat de eigenaar kiezen: de kaart of het systeem aanpassen",
      "Zet bij de ingangsdatum een notitie op de grafiek"
     ],
     "why": "Eerst meet je het verschil, dan leg je het naast de regel, dan beslist de eigenaar en pas daarna markeer je de grafiek. Zo is de sprong uitgelegd voordat iemand hem ziet."
    }
   ],
   "situation": {
    "scene": "Je zit bij een onderdelenfabrikant met drie fabrieken. De directeur van fabriek 2 wil de leverbetrouwbaarheid anders definiëren: niet meer tegen de gevraagde datum, maar tegen de eerst bevestigde. Het cijfer gaat dan van 78% naar 90%. Dat wil de directeur in het kwartaalverslag.",
    "ask": "Wat zeg je?",
    "model": "Ik vraag eerst welk besluit nu fout gaat door de huidige regel. Is er geen, dan houd ik de huidige regel. Is er wel een, dan stel ik voor twee kwartalen beide cijfers te tonen, de historie uit de orderdata te herberekenen en het doel opnieuw te zetten. De 90% is dan geen winst, maar een andere maat.",
    "rubric": [
     "Vraagt welk besluit nu fout gaat door de oude regel",
     "Stelt oud en nieuw naast elkaar voor en herberekening uit de orderdata",
     "Benoemt dat de stijging door de regel komt en het doel opnieuw gezet moet worden"
    ],
    "pushback": {
     "lines": [
      "“Het cijfer is nu laag en het verslag is volgende week. Ik wil gewoon het cijfer dat klopt.”",
      "“Als we twee cijfers laten zien, begrijpt niemand het meer.”"
     ],
     "model": "“Ik snap dat het verslag eraan komt. Maar als alleen het nieuwe cijfer in beeld staat, vraagt iemand over een kwartaal waarom het opeens 12 punten hoger is. Eén zin onder de grafiek en beide cijfers voor twee kwartalen laten zien dat je de regel hebt veranderd en niet het werk.”",
     "rubric": [
      "Erkent de tijdsdruk van het verslag",
      "Noemt dat een sprong zonder uitleg later vragen oproept",
      "Stelt een korte toelichting en beide cijfers voor"
     ]
    }
   },
   "sayIt": "Leg een plantmanager in 60 seconden uit waarom je een definitie niet zomaar verandert, en hoe je de reeks leesbaar houdt als het toch moet.",
   "terms": [
    {
     "term": "Naast elkaar meten",
     "def": "Een periode het oude en het nieuwe cijfer voor dezelfde weken uitrekenen, om het effect van de regel te zien."
    },
    {
     "term": "Herberekenen",
     "def": "De oude jaren uit de ruwe gegevens opnieuw uitrekenen met de nieuwe regel, zodat de reeks doorloopt."
    },
    {
     "term": "Nieuwe reeks",
     "def": "Opnieuw beginnen met de nieuwe regel en erbij zeggen dat oud en nieuw niet te vergelijken zijn."
    }
   ]
  },
  {
   "id": "perf.kpis.dictionary",
   "gist": "Een KPI-woordenboek legt vast wat gedeelde cijfers betekenen en wie een definitie mag wijzigen; een lokale variant krijgt een eigen naam.",
   "title": "Wie is eigenaar van de definitie?",
   "pre": [
    {
     "q": "Drie fabrieken van een concern rapporteren elk “leverbetrouwbaarheid”, elk met een eigen regel. Het concern wil één woordenboek met definities. Welke vraag stel je als eerste?",
     "options": [
      "Welk softwarepakket gaat het woordenboek straks bevatten en bijhouden",
      "Hoeveel cijfers moeten er in het eerste woordenboek staan",
      "Welke fabriek heeft op dit moment het hoogste cijfer",
      "Wie beslist wanneer een definitie in het woordenboek verandert"
     ],
     "answer": "Wie beslist wanneer een definitie in het woordenboek verandert",
     "why": "Zonder iemand die over wijzigingen beslist, is het woordenboek na een half jaar weer een verzameling eigen regels. Pakket, omvang en het hoogste cijfer komen later of spelen geen rol."
    }
   ],
   "parts": [
    {
     "id": "book",
     "title": "Een woordenboek van cijfers",
     "model": {
      "id": "perf.kpis.dictionary.book",
      "after": 1
     },
     "teach": [
      "Zodra een bedrijf meerdere fabrieken, rapporten en dashboards heeft, krijgt dezelfde naam meerdere betekenissen. “Leverbetrouwbaarheid” in het rapport van fabriek 1 is niet die van fabriek 2, en het maandrapport voor de directie van het concern rekent het weer anders. Een KPI-woordenboek is één plek waar elk cijfer dat verder gaat dan één team staat opgeschreven, met zijn definitie.",
      "Een regel in het woordenboek is de KPI-kaart (naam, formule, wat telt, bron, eigenaar, doel en actiegrens) met drie dingen erbij: een versienummer, de datum vanaf wanneer het geldt, en wat er veranderd is ten opzichte van de vorige versie. Het woordenboek is dus de kaart met geschiedenis.\n\nZet er cijfers in die buiten één team worden gebruikt: in het directierapport, in een vergelijking tussen fabrieken of in een doel. Een woordenboek met alle vierhonderd cijfers wordt niet bijgehouden, en een verouderd woordenboek is erger dan geen."
     ],
     "why": [
      "Eén naam met meerdere betekenissen laat elke vergadering opnieuw beginnen bij de vraag welk cijfer het is.",
      "Het woordenboek heeft alleen waarde als mensen erop kunnen vertrouwen. Daarom houd je het klein en actueel."
     ],
     "simpler": [
      "Denk aan een bedrijfsafkorting die in elke afdeling iets anders betekent. Pas als er één lijst hangt met wat het betekent, stopt het gedoe in vergaderingen.",
      "Denk aan een spoorboekje. Het hoeft niet elke bus van de stad te bevatten, maar wat erin staat moet kloppen en actueel zijn."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "who",
     "title": "Wie mag wijzigen",
     "model": {
      "id": "perf.kpis.dictionary.who",
      "after": 1
     },
     "teach": [
      "Twee rollen lopen vaak door elkaar. De eigenaar van het cijfer moet het laten bewegen, zoals de plantmanager. De eigenaar van de definitie beheert wat het cijfer betekent: iemand die het besluit kent waarvoor het dient en zelf geen baat heeft bij een mooier cijfer. Zijn het dezelfde mensen, dan kan een tegenvallend cijfer worden opgelost met een soepelere regel in plaats van met beter werk.",
      "Een wijziging verloopt in vaste stappen. Een voorstel noemt het besluit dat nu fout gaat door de oude regel. De eigenaar van de definitie laat oud en nieuw naast elkaar meten. De gebruikers van het cijfer worden gewaarschuwd vóór de ingangsdatum. Het woordenboek krijgt een nieuwe versie en de oude blijft staan.\n\nWat niet mag: een rapportbouwer die de formule in één rapport aanpast zonder dat het woordenboek verandert. Dan bestaan er twee cijfers met één naam."
     ],
     "why": [
      "Wie baat heeft bij een uitkomst, moet de regel niet alleen kunnen aanpassen. Een tweede persoon maakt dat een wijziging om een goede reden gebeurt.",
      "Een wijziging buiten het woordenboek om is onzichtbaar. Pas als alles via het woordenboek loopt, kan iemand zien wat er veranderde en waarom."
     ],
     "simpler": [
      "Denk aan een voetbalwedstrijd. De regels worden niet bepaald door de spelers of de trainer van een van de teams, maar door een bond buiten de wedstrijd. Zo blijft het eerlijk, ook als het spannend wordt.",
      "Denk aan een wet die alleen via de Tweede Kamer kan veranderen. Een gemeente kan niet stilletjes haar eigen versie invoeren zonder dat het opvalt."
     ],
     "ask": [
      "r1",
      "c2"
     ]
    },
    {
     "id": "local",
     "title": "Groep of lokaal",
     "teach": [
      "De afweging tussen één regel voor iedereen en een eigen regel per fabriek ken je uit “Fabrieken vergelijken” in de les over een definitie veranderen. Hier gaat het om wie dat beslist en hoe het in het woordenboek staat. De groepsdefinitie geldt voor wat wordt vergeleken, opgeteld of aan de directie getoond. Een lokale variant mag bestaan als een fabriek iets anders nodig heeft om zelf te sturen.",
      "Drie afspraken maken dat werkbaar. Eén: dezelfde naam betekent dezelfde definitie. Een fabriek die anders telt, geeft haar cijfer een eigen naam, zoals “leverbetrouwbaarheid, bevestigde datum”, met een eigen regel en een verwijzing naar het groepscijfer. Twee: de groep beheert de groepsregel en de fabriek haar variant. Drie: een variant krijgt een datum waarop iemand beslist of ze mag blijven."
     ],
     "why": [
      "Een fabriek hoeft haar eigen sturing niet op te geven, zolang het groepscijfer er niet onder dezelfde naam doorheen loopt.",
      "Een gelijke naam met een andere regel is erger dan een andere naam, want niemand ziet het verschil. Een eigen naam maakt het zichtbaar."
     ],
     "simpler": [
      "Denk aan een bedrijfsuitje. De groep kiest één menu voor de gezamenlijke avond, en wie iets anders wil eten, bestelt het apart onder zijn eigen naam.",
      "Denk aan twee mensen die allebei “Jan” heten. Op kantoor krijgt een van hen een achternaam erbij. Zo weet iedereen over wie het gaat."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "model",
     "title": "Eén berekening op één plek",
     "model": {
      "id": "perf.kpis.dictionary.model",
      "after": 0
     },
     "teach": [
      "Een voorbeeld uit Power BI. Bevat elk rapport zijn eigen berekening van leverbetrouwbaarheid, dan heeft elke fabriek met haar eigen rapport een eigen cijfer. Beter is de berekening één keer te zetten als measure in het semantisch model, de laag onder de rapporten. Elk rapport dat op dat model aansluit gebruikt dezelfde measure, en een wijziging werkt door in al die rapporten. Een wijziging van die measure loopt via de eigenaar van de definitie.\n\nHet gaat om het principe, niet om het pakket."
     ],
     "why": [
      "Een berekening op één plek hoeft niet in elk rapport te worden bijgehouden. Dat voorkomt dat rapporten ongemerkt uit elkaar lopen."
     ],
     "simpler": [
      "Denk aan één kookboek voor het hele gezin, tegenover een eigen versie op een los briefje bij iedere persoon. Met het kookboek hoeft niemand het briefje te zoeken."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "check",
     "title": "De check voor de directie",
     "teach": [
      "Voor een cijfer naar de directie gaat, loop je vijf dingen langs. Definitie: staat het in het woordenboek, in de huidige versie? Bron: waar komt het vandaan en wanneer zijn de gegevens bijgewerkt? Versie: is de regel gelijk aan die van het vorige rapport, of staat er een breuk op de grafiek? Eigenaar: wie beantwoordt vragen? En wat het verbergt, in één zin.",
      "Die laatste zin is de lastigste en de nuttigste. Een gemiddelde verbergt de uitschieters, een percentage de aantallen en een groepscijfer de fabriek die achterblijft. Schrijf hem voor de directie op in gewone woorden, zoals: “Dit cijfer zegt niets over de grote orders die te laat zijn.” Lukt dat niet, kijk dan nog even naar het cijfer voor het de deur uitgaat."
     ],
     "why": [
      "De directie beslist op een cijfer zonder de kans om het te navragen. Wat jij niet nagaat, wordt dus nooit nagegaan.",
      "De zin over wat het cijfer verbergt dwingt je om te bedenken wat de directie er verkeerd uit kan lezen."
     ],
     "simpler": [
      "Denk aan een piloot die voor het opstijgen een lijstje afloopt. Het kost twee minuten, en het gaat om de dingen die je in de lucht niet meer kunt herstellen.",
      "Denk aan een pakketje dat je verstuurt. Adres, inhoud, datum en afzender controleer je vooraf, want de ontvanger kan het daarna niet meer aanpassen."
     ],
     "example": {
      "kind": "faded",
      "text": "Een concern met drie fabrieken stuurt de directie een leverbetrouwbaarheid van 94%. Het is het gemiddelde van de drie fabrieken. Fabriek 2 meet tegen de eerst bevestigde datum, de andere twee tegen de gevraagde datum. Fabriek 3 stapte vorige maand over op een nieuw planningssysteem en is niet nagelopen. Het stuk gaat morgen naar de directie. Je kunt het laten gaan of er eerst nog naar kijken.",
      "ask": "Wat ga je eerst na, en wat zet je in het stuk?",
      "reveal": "Loop de vijf punten langs. Definitie: er zijn twee regels onder één naam, dus 94% is geen bestaand cijfer. Reken fabriek 2 om naar de gevraagde datum, of toon haar cijfer apart onder een eigen naam. Versie en bron: vraag voor fabriek 3 na of het systeem de regel veranderd heeft en over welke weken je ze naast elkaar kunt leggen. Eigenaar: noem wie vragen beantwoordt.\n\nZet daarna één zin onder het cijfer, zoals: “Dit is een gemiddelde van drie fabrieken; fabriek 2 meet nog anders en ligt dus niet op één lijn.” Is er geen tijd om het uit te zoeken, zet dan die zin erbij en noem het cijfer voorlopig."
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Welk cijfer is nu het goede? Dat uit het directierapport of dat uit ons eigen dashboard?”",
   "recall": [
    {
     "q": "Een KPI-kaart legt voor een team vast hoe een cijfer wordt gemeten. Een bedrijf verzamelt die definities in een KPI-woordenboek. Wat staat daar extra bij elk cijfer?",
     "hint": "Denk aan wat je nodig hebt als een definitie later verandert.",
     "options": [
      "Een doel voor het komende jaar en een actiegrens bij het cijfer",
      "Een versienummer, de ingangsdatum en wat er veranderde",
      "Een grafiek van de laatste vijf jaar met de trend",
      "De namen van de mensen die het cijfer bekijken"
     ],
     "answer": "Een versienummer, de ingangsdatum en wat er veranderde",
     "why": "Het woordenboek is de kaart met geschiedenis. Doel en actiegrens staan al op de kaart, en een grafiek of lijst van kijkers hoort er niet bij."
    },
    {
     "q": "Waarom is het riskant als de eigenaar van een cijfer ook zelf, zonder tweede blik, de definitie mag wijzigen?",
     "options": [
      "Een tegenvallend cijfer kan dan worden opgelost met een soepelere regel in plaats van met beter werk",
      "De eigenaar kent de regel niet goed genoeg om hem op te schrijven",
      "Het woordenboek raakt vol doordat eigenaren te vaak nieuwe cijfers toevoegen",
      "De eigenaar mag de gegevens uit het systeem niet inzien"
     ],
     "answer": "Een tegenvallend cijfer kan dan worden opgelost met een soepelere regel in plaats van met beter werk",
     "why": "Wie baat heeft bij de uitkomst, moet de regel niet in zijn eentje kunnen aanpassen. Dat de eigenaar de regel niet kent of geen toegang heeft, is hier niet het probleem."
    },
    {
     "kind": "best",
     "q": "Van de drie fabrieken meet fabriek 2 leverbetrouwbaarheid tegen de eerst bevestigde datum en wil dat zo houden. Het concern rapporteert tegen de datum die de klant vroeg. Wat is je beste advies?",
     "options": [
      "Haar cijfer een eigen naam geven en in het woordenboek verwijzen naar het groepscijfer",
      "Haar cijfer dezelfde naam laten houden, met een voetnoot in het concernrapport over de andere regel",
      "De regel van de fabriek met het hoogste cijfer als groepsregel nemen",
      "De fabriek haar regel laten vervangen door het gemiddelde van de andere twee"
     ],
     "answer": "Haar cijfer een eigen naam geven en in het woordenboek verwijzen naar het groepscijfer",
     "close": "Haar cijfer dezelfde naam laten houden, met een voetnoot in het concernrapport over de andere regel",
     "why": "Met een eigen naam is het verschil zichtbaar en kan de fabriek haar eigen cijfer houden. Een voetnoot onder dezelfde naam wordt gemist. De regel van de beste fabriek nemen of een gemiddelde zegt niets over wat het besluit nodig heeft."
    },
    {
     "q": "Drie rapporten van één concern hebben elk een eigen berekening van uitval. Wat is de beste stap om dit in Power BI op te ruimen?",
     "options": [
      "Per rapport een notitie met de formule zetten, zodat gebruikers weten welke formule in dat rapport wordt gebruikt",
      "De berekening één keer als measure in het gedeelde model zetten en de rapporten daarop laten aansluiten",
      "De drie rapporten samenvoegen tot één groot rapport met drie tabbladen",
      "De drie uitkomsten middelen in een vierde rapport voor de directie"
     ],
     "answer": "De berekening één keer als measure in het gedeelde model zetten en de rapporten daarop laten aansluiten",
     "why": "Staat de berekening op één plek, dan kunnen de rapporten niet uit elkaar lopen. Een notitie of een samenvoeging laat de drie formules bestaan, en een gemiddelde maakt er een vierde bij."
    },
    {
     "q": "De directie gaat beslissen op een cijfer. De definitie, de bron, de versie en de eigenaar heb je gecontroleerd. Wat zet je er nog bij, zodat de directie niet te veel uit het cijfer afleidt?",
     "options": [
      "Een tweede cijfer dat hetzelfde meet",
      "Een grafiek met de scores van de drie fabrieken",
      "Eén zin over wat het cijfer niet laat zien",
      "Een goedkeuring van de controller van het concern"
     ],
     "answer": "Eén zin over wat het cijfer niet laat zien",
     "why": "Een cijfer laat altijd iets niet zien, bijvoorbeeld een paar grote orders die ver te laat zijn. Eén zin daarover voorkomt een verkeerde conclusie. Een tweede cijfer, een fabrieksgrafiek of een handtekening doet dat niet."
    }
   ],
   "practice": [
    {
     "q": "Voordat een cijfer naar de directie gaat, kijk je naar de bron, de eigenaar, de versie en wat het cijfer verbergt. Bij welk van die vier punten hoort elke bevinding?",
     "kind": "match",
     "pairs": [
      [
       "De gegevens zijn voor het laatst drie weken geleden bijgewerkt",
       "Bron"
      ],
      [
       "Niemand weet wie de formule beheert",
       "Eigenaar"
      ],
      [
       "De regel is gewijzigd en de grafiek toont geen breuk",
       "Versie"
      ],
      [
       "Het gemiddelde verbergt een paar grote orders die ver te laat zijn",
       "Wat het verbergt"
      ]
     ],
     "why": "Verouderde gegevens zijn een kwestie van de bron, een onbekend beheer van de eigenaar, een ongemarkeerde wijziging van de versie, en uitschieters die in het gemiddelde verdwijnen horen bij wat het cijfer verbergt."
    },
    {
     "q": "Een concern legt vast hoe al zijn fabrieken een cijfer tellen, maar een fabriek mag een eigen variant hebben. Welke afspraken horen daarbij? Kies alle juiste antwoorden.",
     "kind": "all",
     "options": [
      "Dezelfde naam betekent dezelfde definitie",
      "Een fabriek past de groepsdefinitie in haar eigen rapport aan als de uitkomst beter past",
      "Een lokale variant krijgt een eigen naam en een eigen regel in het woordenboek",
      "Een lokale variant blijft staan zonder dat iemand er nog naar kijkt"
     ],
     "answers": [
      "Dezelfde naam betekent dezelfde definitie",
      "Een lokale variant krijgt een eigen naam en een eigen regel in het woordenboek"
     ],
     "why": "Een gelijke naam met een andere regel maakt cijfers onvergelijkbaar zonder dat iemand het ziet. Een aanpassing in een eigen rapport omzeilt het woordenboek, en een variant heeft een datum waarop iemand beslist of ze mag blijven."
    },
    {
     "q": "Je wijzigt een definitie in het woordenboek. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Een voorstel noemt het besluit dat nu fout gaat",
      "De eigenaar van de definitie meet de voorgestelde regel naast de oude",
      "De gebruikers horen hoe groot het verschil is en vanaf wanneer de regel geldt",
      "De aangekondigde versie komt met haar ingangsdatum in het woordenboek"
     ],
     "why": "Eerst de reden, dan het effect meten, dan de gebruikers waarschuwen, en pas dan de nieuwe versie laten ingaan. Zo is de sprong uitgelegd voordat iemand hem ziet."
    }
   ],
   "situation": {
    "scene": "Je zit bij een concern met drie fabrieken. De financieel directeur wil elk kwartaal één leverbetrouwbaarheid voor de directie. De plantmanager van fabriek 2 heeft haar eigen regel en haar eigen Power BI-rapport en zegt: “Mijn cijfer verandert niet, het stuurt mijn werk.”",
    "ask": "Wat stel je voor?",
    "model": "Ik zet de groepsdefinitie in het woordenboek en geef het cijfer van fabriek 2 een eigen naam, met een verwijzing naar het groepscijfer, zodat haar bord blijft zoals het is. De groepsberekening zetten we één keer in het gedeelde model, zodat alle rapporten dezelfde gebruiken. Wie de groepsdefinitie wil wijzigen, doet een voorstel en krijgt een nieuwe versie met datum.",
    "rubric": [
     "Zet een groepsdefinitie in het woordenboek en geeft de lokale variant een eigen naam",
     "Laat het lokale cijfer bestaan en verwijst naar het groepscijfer",
     "Noemt één berekening in het gedeelde model en een wijziging via een voorstel met nieuwe versie"
    ],
    "pushback": {
     "lines": [
      "“Nu hebben we twee cijfers voor hetzelfde. Dat is toch juist verwarrend?”",
      "“Voor ons rapport verandert er niets, dus waarom moet ik meewerken aan een woordenboek?”"
     ],
     "model": "“Het zijn twee verschillende cijfers, en daarom krijgen ze twee namen. Verwarrend is het als ze dezelfde naam dragen. Voor jouw rapport verandert er niets. Je hoeft alleen je variant in het woordenboek te laten zetten, zodat niemand het concerncijfer en dat van jou nog door elkaar haalt.”",
     "rubric": [
      "Legt uit dat twee namen minder verwarrend zijn dan één naam met twee regels",
      "Laat zien dat het eigen rapport blijft zoals het is",
      "Vraagt alleen om opname van de variant in het woordenboek"
     ]
    }
   },
   "sayIt": "Leg een financieel directeur in 60 seconden uit waarom een KPI-woordenboek een eigenaar nodig heeft en wat je controleert voor een cijfer naar de directie gaat.",
   "terms": [
    {
     "term": "KPI-woordenboek",
     "def": "Eén plek waar elk gedeeld cijfer met zijn definitie en versie staat opgeschreven; de KPI-kaart met geschiedenis."
    },
    {
     "term": "Eigenaar van de definitie",
     "def": "Degene die beheert wat een cijfer betekent, en zelf geen baat heeft bij een mooier cijfer."
    },
    {
     "term": "Lokale variant",
     "def": "Een eigen regel van een fabriek naast de groepsdefinitie, met een eigen naam en een eigen regel in het woordenboek."
    },
    {
     "term": "Wat het verbergt",
     "def": "Eén zin bij een cijfer voor de directie over wat dat cijfer niet laat zien, zoals uitschieters in een gemiddelde."
    }
   ]
  }
 ]
};

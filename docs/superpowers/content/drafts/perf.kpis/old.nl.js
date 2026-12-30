// perf.kpis (Nederlands, concept): de vier omgebouwde oude lessen (pm.perform.kpis, tree, kpicard, strategymap) als microlessen. Nog nergens geregistreerd; de herhaalslots staan vast op hun oude index.
export default {
  lessons: [
    {
      id: 'perf.kpis.steer',
      gist: 'Een KPI is een cijfer waar iemand op handelt; voorlopende indicatoren laten zien wat je moet doen, achterlopende meten het resultaat achteraf.',
      title: 'Een paar indicatoren die sturen',
      pre: [
        {
          q: 'Een fabrieksdirecteur heeft 46 KPI’s (kritieke prestatie-indicatoren, de cijfers waarop een bedrijf stuurt) op één dashboard en bekijkt dat elke maand. Wat is het meest waarschijnlijke effect?',
          options: ['Betere controle, want er wordt geen belangrijk cijfer gemist', 'Niemand weet waarop te handelen, dus er gebeurt weinig', 'Snellere besluiten, want de cijfers staan op één dashboard', 'Betere resultaten, want iedere afdeling voelt zich bekeken'],
          answer: 'Niemand weet waarop te handelen, dus er gebeurt weinig',
          why: 'Mensen kunnen op een handvol cijfers sturen. Bij 46 wordt de aandacht zo verdeeld dat de meeste cijfers alleen gelezen worden.',
        },
      ],
      parts: [
        {
          id: 'steer',
          title: 'Sturen of rapporteren',
          teach: [
            'Een KPI, kort voor kritieke prestatie-indicator (key performance indicator), is een cijfer waar iemand op handelt. Als niemand iets anders gaat doen wanneer het beweegt, is het voor dat team een rapportagecijfer, geen KPI.\n\nDat een cijfer dagelijks wordt gemeten of uit een groot systeem komt, verandert daar niets aan.',
            'Een vuistregel uit de praktijk, geen wet: een team kan sturen op zo’n drie tot zeven cijfers. Een muur van veertig cijfers wordt vooral gelezen; er wordt weinig op gehandeld.\n\nHoe je die paar uit een lange lijst kiest, leer je op het volgende niveau.',
          ],
          why: ['Sturen betekent dat er na het kijken iets anders gebeurt. Blijft het werk zoals het was, dan is het cijfer alleen een bericht.', 'Aandacht is beperkt. Bij een handvol cijfers weet iedereen wat er speelt; bij tientallen wordt de aandacht te dun verdeeld.'],
          simpler: [
            'Denk aan de weerapp. Zie je regen en pak je een jas, dan doe je iets met wat je leest. Kijk je alleen en blijft je dag hetzelfde, dan was het gewoon nieuws.',
            'Denk aan koken met veel pannen op het vuur. Op een paar kun je letten en bijsturen. Staat het hele fornuis vol, dan brandt er iets aan terwijl je ergens anders kijkt.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'leadlag',
          title: 'Voor en achter, kort',
          teach: [
            'Een achterlopende indicator meet het resultaat achteraf, zoals de leverbetrouwbaarheid van vorige maand. Een voorlopende indicator beweegt vóór dat resultaat en laat zien wat je nu kunt doen, zoals materiaal dat twee dagen voor de start klaarligt.\n\nAchterlopend zegt of je gewonnen hebt. Voorlopend laat zien of je op koers ligt.',
            'Bij een netbeheerder lopen verloren klantminuten (minuten zonder stroom, opgeteld over alle klanten) achter. Preventief onderhoud (onderhoud voordat iets kapotgaat) dat op tijd is gedaan, loopt voor.\n\nEen weekcijfer dat je vaak ziet is de planningsrealisatie: het aandeel van de geplande klussen dat in die week klaar is gekomen.',
          ],
          why: ['Alleen achteraf meten vertelt je te laat hoe het ging. Een cijfer dat eerder beweegt, geeft nog tijd om iets te doen.', 'Met voorbeelden uit het werk herken je sneller welke van de twee je voor je hebt. Een weekcijfer alleen zegt dat nog niet.'],
          simpler: [
            'Denk aan afvallen. De weegschaal aan het eind van de maand laat zien wat al gebeurd is. Hoe vaak je deze week beweegt, kun je vandaag nog veranderen.',
            'Denk aan een bakker. Klachten over oud brood hoort hij pas na de verkoop. Of de oven op tijd aanging, weet hij vroeg in de ochtend, als er nog iets te redden valt.',
          ],
          ask: ['r0', 'r3', 'c0'],
        },
        {
          id: 'pair',
          title: 'Eén cijfer bewaakt het andere',
          teach: ['Eén cijfer in z’n eentje wordt opgedreven ten koste van wat je niet meet. Werk daarom met gekoppelde indicatoren: twee cijfers die elkaar bewaken, zoals output met kwaliteit, snelheid met veiligheid, kosten met service.\n\nZo zie je het als winst op het ene verlies op het andere betekent.'],
          why: ['Mensen richten zich op wat geteld wordt. Het tweede cijfer maakt de bijwerking zichtbaar, zodat die niet ongemerkt groeit.'],
          simpler: ['Denk aan een bezorger die alleen op snelheid wordt afgerekend. Hij zet pakjes bij de verkeerde deur. Tel je de verkeerde bezorgingen ook, dan loont haasten niet meer.'],
          example: {
            kind: 'worked',
            text: 'Een onderdelenfabrikant krijgt klachten van klanten over late leveringen. De plantmanager wil één KPI op het bord: leverbetrouwbaarheid, in % van de orderregels (één product op één klantorder), gemeld in het maandoverleg.\n\nStap 1: houd leverbetrouwbaarheid als achterlopend resultaat en schrijf op wanneer een regel te laat is. Eén eigenaar: de planningsleider.\n\nStap 2: zet naast leverbetrouwbaarheid een of twee voorlopende cijfers die de teams elke week kunnen bewegen: de planningsnaleving (schedule adherence) op de bottleneck, het aandeel van het geplande werk dat de traagste machine die dag echt deed, en het aandeel orders dat wordt vrijgegeven met al het materiaal op voorraad.\n\nStap 3: zet er first-pass yield naast (op de vloer vaak first time right genoemd), het aandeel stuks dat in één keer goed is zonder herstelwerk, zodat de leverbetrouwbaarheid niet gekocht wordt door onderdelen er snel doorheen te jagen.',
            split: 'Stap 2: zet naast',
          },
          ask: ['r2', 'c2'],
        },
        {
          id: 'views',
          title: 'Vier invalshoeken',
          teach: [
            'Een bedrijf kan op één punt goed scoren en op een ander achterop raken. Daarom publiceerden Robert Kaplan en David Norton in 1992 de balanced scorecard: een kleine set cijfers die een bedrijfsonderdeel vanuit vier invalshoeken bekijkt, zoals een piloot meerdere meters nodig heeft.\n\nElke invalshoek is een vraag. Klant: hoe zien klanten ons? Interne processen: waarin moeten we uitblinken? Leren en groeien: kunnen we blijven verbeteren en waarde maken? Financieel: hoe zien aandeelhouders ons? In 1992 heette leren en groeien nog innovatie en leren.',
            'Een voorbeeld voor een onderdelenfabrikant met het doel betrouwbaar leveren. Financieel: marge per order. Klant: leverbetrouwbaarheid tegen de gevraagde datum. Interne processen: uitval in de perslijn, dus stuks die weg moeten. Leren en groeien: het aandeel operators dat zelfstandig kan omstellen, dus de pers klaarmaken voor een ander product.\n\nDe cijfers zijn niet nieuw. Nieuw is de vraag: staat er onder elke invalshoek iets? Een invalshoek is een manier van kijken, geen afdeling: interne processen is niet “productie”.',
          ],
          why: ['Eén soort cijfer laat één kant zien. Vier vragen dwingen je te kijken naar de kant die langzaam beweegt, zoals vaardigheden.', 'Kaplan en Norton schreven dat de scorecard helpt te zien of een verbetering op de ene plek ten koste van een andere is gekocht. Dat zie je pas als de plekken naast elkaar staan.'],
          simpler: [
            'Denk aan een bezoek aan de huisarts. Alleen je gewicht meten zegt weinig. Met bloeddruk, bloedwaarden en conditie erbij zie je hoe het met je gaat.',
            'Denk aan een schoolrapport met alleen een cijfer voor rekenen. Je weet dan niet hoe taal, sport of samenwerken gaan. De vier invalshoeken zijn de vakken op het rapport.',
          ],
          pictures: [
            {
              id: 'perf.kpis.steer.four',
              alt: 'Een doel, betrouwbaar leveren, met eronder de vier invalshoeken van de scorecard, elk met een voorbeeldcijfer.',
            },
          ],
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat is een achterlopend cijfer. Wat kan het team deze week bewegen dat laat zien waar het heen gaat?”',
      recall: [
        {
          q: 'Een fabriek wil weten of orders volgende maand op tijd geleverd gaan worden. Met welk cijfer zie je een probleem al aankomen, voordat er een order te laat is?',
          hint: 'Zoek het cijfer dat al beweegt voordat er iets te laat is.',
          options: ['Leverbetrouwbaarheid in % van de orderregels, over vorige maand', 'Aantal klantklachten over te late levering, in het vorige kwartaal', 'Aandeel orders dat start met al het materiaal op voorraad', 'Omzet per maand uit de orders die geleverd zijn'],
          answer: 'Aandeel orders dat start met al het materiaal op voorraad',
          why: 'Ontbreekt er materiaal bij de start, dan komt de order later waarschijnlijk te laat. Je ziet het dus terwijl je nog iets kunt doen. Zo’n cijfer heet een voorlopende indicator. De andere vertellen pas achteraf wat er is misgegaan.',
        },
        {
          q: 'Op een dashboard staan twintig cijfers. De manager wil weten welke daarvan echt KPI’s zijn. Waaraan herken je een KPI?',
          hint: 'Denk aan het verschil tussen een cijfer op een lijst en een cijfer dat stuurt.',
          options: ['Het staat al jaren op het dashboard van de directie', 'Iemand doet iets als het cijfer verandert', 'Het cijfer wordt dagelijks gemeten en vastgelegd', 'Het komt rechtstreeks uit het systeem voor orders'],
          answer: 'Iemand doet iets als het cijfer verandert',
          why: 'Stel dat een cijfer iedere dag netjes op het dashboard komt, maar niemand doet iets als het zakt. Dan heb je er alleen werk aan. Vraag dus bij ieder cijfer: wie doet wat als dit verandert? Is er geen antwoord, dan is het informatie en geen KPI.',
        },
        {
          q: 'Een productielijn krijgt een doel voor het aantal stuks per dienst. Waarom zet je daar meteen ook het aantal afgekeurde stuks bij?',
          options: ['Dan staan er meer cijfers op het bord voor het overzicht', 'Dan zie je het als mensen sneller maar slordiger werken', 'Dan voldoe je aan de eis van auditors: twee cijfers per team', 'Dan ziet het bord er evenwichtiger en rustiger uit'],
          answer: 'Dan zie je het als mensen sneller maar slordiger werken',
          why: 'Mensen gaan letten op het cijfer waar je naar vraagt. Telt alleen het aantal, dan is haasten slim, ook als er meer fout gaat. Met het tweede cijfer ernaast valt dat op. Zet daarom naast een cijfer voor hoeveel altijd een cijfer voor hoe goed.',
        },
        {
          q: 'Een ploeg bij een netbeheerder plande 240 klussen voor één week, allemaal vastgelegd op de maandag van die week. Op vrijdag waren 180 van die 240 klussen klaar. Wat was de planningsrealisatie van die week (het aandeel geplande klussen dat in die week klaar was), in %?',
          number: 75,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel de klussen die klaar waren door de klussen die voor die week gepland stonden.',
          why: '180 / 240 = 0,75, dus 75% van de klussen die voor die week gepland stonden, is in die week klaargekomen.',
        },
        {
          q: 'Een onderdelenfabrikant volgt winst per kwartaal, klachten over leveringen en omsteltijd op de pers. Onder welke invalshoek van de scorecard staat nog niets?',
          options: ['De invalshoek klant', 'De invalshoek financieel', 'De invalshoek interne processen', 'De invalshoek leren en groeien'],
          answer: 'De invalshoek leren en groeien',
          why: 'Winst is financieel, klachten horen bij de klant en omsteltijd bij de interne processen. Voor leren en groeien, zoals wat mensen kunnen, is er nog geen cijfer.',
        },
      ],
      practice: [
        {
          q: 'Een onderhoudsploeg bij een netbeheerder volgt deze cijfers. Welke meten een resultaat achteraf? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Onderhoudsbeurten die voor deze week zijn ingepland', 'Storingen in de afgelopen maand', 'Aandeel klussen met onderdelen klaar vóór vertrek', 'Verloren klantminuten in het vorige kwartaal', 'Veiligheidsacties die deze week moeten worden afgerond'],
          answers: ['Storingen in de afgelopen maand', 'Verloren klantminuten in het vorige kwartaal'],
          why: 'Storingen en verloren klantminuten tellen wat al gebeurd is. De andere drie bewegen eerder en laten zien waar de ploeg deze week iets kan doen.',
        },
        {
          q: 'Een teamleider van een servicedesk wil een negentiende cijfer op het teambord, omdat een klant ernaar vroeg. Niemand in het team weet wat ze bij een daling anders zouden doen. Wat raad je aan?',
          options: ['Op het bord met een doelwaarde, zodat het team ziet wanneer het rood is', 'Niet meer meten, omdat het team er toch niet op handelt', 'Aan de klant rapporteren en niet op het teambord zetten', 'Een maand op het bord zetten en kijken wie ernaar vraagt'],
          answer: 'Aan de klant rapporteren en niet op het teambord zetten',
          why: 'De klant wil het weten, dus rapporteren. Maar niemand handelt erop, dus het is geen KPI voor het team. Een doelwaarde maakt een cijfer nog niet tot iets waar iemand mee stuurt.',
        },
        {
          q: 'Een team wil een cijfer verbeteren. Je zet er een tweede cijfer naast, om te zien of de winst niet ten koste van iets anders gaat. Welk tweede cijfer hoort bij welk cijfer?',
          kind: 'match',
          pairs: [
            ['Klantgesprekken afgehandeld per uur', 'Klanten die binnen een week opnieuw bellen'],
            ['Klussen afgerond per monteur per dag', 'Onveilige situaties die bij die klussen zijn gemeld'],
            ['Inkoopprijs per onderdeel', 'Leveringen die te laat of fout binnenkomen'],
          ],
          why: 'Bij elk paar laat het tweede cijfer de schade zien die het eerste kan aanrichten: half geholpen klanten, onveilig haasten of goedkoop en slecht geleverd.',
        },
        {
          q: 'Koppel elk cijfer van een onderdelenfabrikant aan de invalshoek van de scorecard.',
          kind: 'match',
          pairs: [
            ['Kosten per geperst onderdeel', 'Financieel'],
            ['Klachten over beschadigde onderdelen', 'Klant'],
            ['Stilstand van de pers door storingen', 'Interne processen'],
            ['Ingevoerde verbeterideeën van operators', 'Leren en groeien'],
          ],
          why: 'Kosten raken wat de aandeelhouders zien, beschadigde onderdelen merkt de klant, storingen horen bij hoe het werk loopt, en ideeën van operators bij het vermogen om te blijven verbeteren.',
        },
      ],
      situation: {
        scene: 'De regiodirecteur van een netbeheerder vraagt je “één dashboard met al onze KPI’s” te bouwen. Je telt 32 indicatoren in de maandrapportages. Zijn teamleiders zeggen dat het maandoverleg drie uur cijfers voorlezen is.',
        ask: 'Wat stel je hem voor?',
        model: 'Ik zou de 32 in de maandrapportage laten staan, want een deel is verplicht, maar een apart wekelijks teambord voorstellen met vijf cijfers: twee resultaten, zoals verloren klantminuten, en drie voorlopende cijfers die de teams kunnen bewegen, zoals klussen gestart op de geplande dag. Elk met een opgeschreven definitie en één eigenaar. Laten we het zes weken in één team testen en kijken of het overleg korter wordt en de acties duidelijker.',
        rubric: ['Maakt onderscheid tussen cijfers om te rapporteren en cijfers om op te sturen', 'Stelt een kleine set voor met voor- en achterlopende indicatoren, gedefinieerd en met eigenaar', 'Stelt een korte test in één team voor voordat het breder gaat'],
        pushback: {
          lines: ['Alle 32 staan in onze afspraken met de directie en de toezichthouder. Ik kan niet zomaar cijfers schrappen.', 'En mijn teamleiders willen graag alles zien. Waarom zou minder informatie beter zijn?'],
          model: 'Klopt, er verdwijnt niks: de verplichte cijfers blijven in de maandrapportage. Wat ik voorstel is een apart weekbord met vijf cijfers waar het team op kan handelen, zodat het overleg over acties gaat in plaats van over voorlezen. De volledige rapportage blijft gewoon beschikbaar. Zullen we het zes weken in één team proberen en dan de duur van het overleg en de afgeronde acties vergelijken?',
          rubric: ['Erkent dat de verplichte cijfers moeten blijven', 'Herhaalt het verschil tussen rapporteren en sturen', 'Stelt een test van zes weken in één team voor, met een manier om die te beoordelen'],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden het verschil uit tussen een voorlopende en een achterlopende indicator, met één voorbeeld uit zijn werk.',
      terms: [
        { term: 'KPI', def: 'Kritieke prestatie-indicator: een cijfer waar iemand op handelt als het beweegt.' },
        {
          term: 'Achterlopende indicator',
          def: 'Meet het resultaat achteraf, zoals de leverbetrouwbaarheid van vorige maand.',
        },
        {
          term: 'Voorlopende indicator',
          def: 'Beweegt vóór het resultaat en laat zien wat je moet doen, zoals materiaal dat voor de start klaarligt.',
        },
        {
          term: 'Gekoppelde indicatoren',
          def: 'Twee cijfers die elkaar bewaken, zoals output en kwaliteit, zodat het ene niet ten koste van het andere omhoog kan.',
        },
        {
          term: 'Balanced scorecard',
          def: 'De set cijfers van Kaplan en Norton vanuit vier invalshoeken: financieel, klant, interne processen, en leren en groeien.',
        },
      ],
    },
    {
      id: 'perf.kpis.tree',
      gist: 'Een KPI-boom deelt een doel op in drivers, tot je bij cijfers komt waar een team wekelijks op kan sturen.',
      title: 'Van strategie naar de cijfers van een team',
      pre: [
        {
          q: 'Het directiedoel van een netbeheerder is “kortere doorlooptijden voor nieuwe aansluitingen” (doorlooptijd: de kalendertijd van de aanvraag van de klant tot een werkende aansluiting). Een ploeg in het veld vraagt wat dat voor hen betekent. Wat is het nuttigste antwoord?',
          options: ['Iedere klus sneller doen, zodat de hele keten sneller wordt', 'Het directiedoel, duidelijk herhaald in ieder teamoverleg', 'De cijfers in hun eigen werk die de doorlooptijd bepalen', 'Een link naar het jaarverslag, waarin het doel wordt uitgelegd'],
          answer: 'De cijfers in hun eigen werk die de doorlooptijd bepalen',
          why: 'Een team kan alleen bewegen wat in zijn eigen werk zit. Een directiedoel dat harder wordt herhaald, zegt niemand wat hij maandag moet doen.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Rekenboom of logische boom',
          teach: [
            'Een driverboom heet ook wel een KPI-boom. Nu bouw je hem door tot cijfers die een team elke week kan bewegen.\n\nEr zijn twee soorten. Een rekenboom telt op of vermenigvuldigt exact, dus de takken rekenen de top na. Een logische boom noemt alleen de belangrijkste drivers, zonder formule, zoals “klanttevredenheid hangt af van snelheid, kwaliteit en contact”.',
            'Gebruik een formule waar het resultaat echt zo ontstaat. Lopen de stappen van een aansluiting na elkaar, dan is de doorlooptijd hun som.\n\nVoor klanttevredenheid ken je zo’n formule niet. Dan is een logische boom eerlijker.',
          ],
          why: ['Het soort boom bepaalt wat je eruit mag lezen. Pas bij een formule weet je hoeveel het bovenste cijfer meebeweegt.', 'Een formule die niet klopt met hoe het werk gaat, ziet er precies uit en stuurt je toch de verkeerde kant op.'],
          simpler: ['Denk aan een kassabon en aan een geslaagd feest. De bon kun je regel voor regel natellen. Waarom het feest gezellig was, kun je opnoemen maar niet uitrekenen.', 'Denk aan de reis naar je werk: fietsen, trein en lopen na elkaar. Tel je de drie tijden op, dan weet je hoe lang je onderweg bent.'],
          ask: ['r1', 'c3'],
        },
        {
          id: 'factors',
          title: 'Takken die vermenigvuldigen',
          teach: [
            'Bij een onderdelenfabrikant is de goede output van een perslijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks.\n\nDe hele boom past op één pagina: bovenaan de goede output, daaronder de vier factoren. De laatste drie lijken op de drie delen van OEE, een maat voor hoe goed een machine haar geplande tijd benut. Meer daarover in Capaciteit en flow (OEE en de zes grote verliezen).',
            'De uitkomst van een vermenigvuldiging heet een product. Daarin telt de relatieve verandering van een factor: hoe groot de stap is vergeleken met waar hij nu staat.\n\nWinsten werken op elkaar door. Zet de top op 100 en laat de vier takken een voor een 10% stijgen: 100 wordt 110, dan 121, dan ruim 133, dan ruim 146. Samen zo’n 46%, geen 40%.\n\nDe vraag die je stelt: “Als deze tak 10% verbetert, wat gebeurt er dan bovenaan?”',
          ],
          why: ['Met de vier factoren onder elkaar zie je dat een slechte week uit verschillende hoeken kan komen, met elk een eigen aanpak.', 'Elke factor werkt door op het product van de andere. Daarom weegt dezelfde stap zwaarder bij een factor die laag staat.'],
          simpler: ['Denk aan een winkel: de opbrengst hangt af van hoeveel mensen binnenkomen, hoeveel er iets kopen en wat ze uitgeven. Zakt er een, dan zakt alles mee.', 'Denk aan spaarpotten. Een euro erbij in een bijna lege pot is een grote sprong. Dezelfde euro in een volle pot merk je nauwelijks.'],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'Een eigenaar per tak',
          teach: [
            'In de boom van de perslijn heeft elke tak een logische eigenaar. Beschikbare uren, eigenaar: planning. Draaiaandeel, eigenaar: onderhoud. Snelheid, eigenaar: engineering. Aandeel goed, eigenaar: kwaliteit.\n\nEen tak zonder eigenaar staat wel op papier, maar niemand werkt eraan.',
            'Een team krijgt een cijfer uit zijn eigen tak, geen plakje van het cijfer bovenaan. “Doorlooptijd 20% omlaag” voor elk team is een slogan. “Klussen gestart op de geplande dag van 70% naar 85%” is een teamcijfer.\n\nDoelen van niveau naar niveau vertalen heet doorvertalen (cascading); dat hoort bij Doelen en targets.',
          ],
          why: ['Een naam bij de tak zegt wie er deze week naar kijkt. Zonder die naam blijft de boom een plaatje voor een slide.', 'Een ploeg beïnvloedt maar een stuk van het grote resultaat. Op haar eigen stuk kan ze zien of haar werk helpt.'],
          simpler: ['Denk aan een takenlijst op de koelkast. Staat er bij de vuilnisbak geen naam, dan denkt iedereen dat een ander hem buitenzet, en hij blijft staan.', 'Denk aan een voetbalelftal. “Word kampioen” zegt de keeper weinig over zijn training. “Laat minder ballen door” is iets van hem zelf.'],
          pictures: [
            {
              id: 'perf.kpis.tree.press',
              alt: 'Een rekenboom: goede output van een perslijn per week, met daaronder vier factoren en bij elke factor de eigenaar.',
            },
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'stop',
          title: 'Toetsen en stoppen',
          teach: [
            'Toets de boom met data voordat je erop vertrouwt. Stel twee vragen.\n\nWaardoor schommelt de top? Zoek de tak die meebeweegt; een tak die nauwelijks varieert, verklaart de schommeling niet.\n\nWaar valt het meest te winnen? Zoek de tak die het verst van een realistisch niveau af zit. Dat kan ook een tak zijn die al maanden even laag staat. Splits die verder.\n\nEen boom die één keer voor een slide is getekend en nooit getoetst, stuurt niets.',
            'Stop met opdelen waar een team wekelijks op het cijfer kan handelen. Dieper gaan voegt vakjes toe waar niemand iets mee doet.\n\nOver de precieze diepte verschillen adviseurs van mening; de praktische toets is of iemand er deze week iets mee kan.',
          ],
          why: ['Een getekende boom is een vermoeden. Met cijfers per tak zie je waar het resultaat werkelijk van afhangt.', 'De boom verbindt het resultaat met werk. Is die verbinding er, dan kost verder tekenen tijd zonder dat er iets bij komt.'],
          simpler: ['Denk aan een hoge stroomrekening. Je kijkt niet alleen bij wat de ene maand meer gebruikt dan de andere. Ook een oude koelkast die elke maand evenveel slurpt, kan de plek zijn waar het meeste te winnen valt.', 'Denk aan een routebeschrijving. Straat en huisnummer zijn nuttig. Erbij zetten op welke stoeptegel je moet stappen, helpt niemand aankomen.'],
          example: {
            kind: 'worked',
            text: 'Een netbeheerder wil de tijd verkorten van de aanvraag van een klant tot een werkende aansluiting voor kleinverbruikers, zoals woningen en kleine winkels. Gemiddeld is dat 26 weken. De stappen lopen na elkaar, en de data laat zien hoe lang elke stap gemiddeld duurt: intake 3 weken, ontwerp en vergunningen 9 weken, wachten op een ploeg 10 weken, uitvoering 1 week, meter plaatsen 3 weken.\n\nStap 1: omdat de stappen na elkaar lopen, is de doorlooptijd hun som: 3 + 9 + 10 + 1 + 3 = 26 weken. Dat is een rekenboom.\n\nStap 2: zoek de grote takken in die 26 weken: wachten op een ploeg (10) en ontwerp en vergunningen (9). In de uitvoering (1) valt weinig te halen.\n\nStap 3: deel “wachten op een ploeg” verder op: is het ploegcapaciteit, of klussen die terugkomen omdat ze niet klaar waren? Geef elke stap één eigenaar en één wekelijks teamcijfer, zoals het aandeel klussen dat door de gereedheidscheck (readiness check) komt: een check dat ontwerp, vergunning en materiaal er zijn voordat er een ploeg wordt ingepland.',
            split: 'Stap 2: zoek de grote',
          },
          ask: ['r2', 'c1', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Aan welke tak van de boom zitten we hier eigenlijk te draaien?”',
      recall: [
        {
          q: 'Goede output van een lijn per week = beschikbare uren × aandeel van die uren dat hij draait × stuks per draaiuur × aandeel goede stuks. Nu heeft de lijn 80 beschikbare uren, draait hij 75% daarvan, maakt hij 200 stuks per draaiuur en is 95% van de stuks goed. Een collega zegt: “Het aandeel goed van 95% naar 99% en het draaiaandeel van 75% naar 79% zijn allebei 4 punten, dus ze zijn evenveel waard.” Wat zeg je?',
          options: ['Klopt: in een product telt elk extra punt even zwaar, welke factor het ook is', 'Nee: het aandeel goed wint meer, want een goed stuk is meer waard dan een uur', 'Nee: de factor die in de formule vooraan staat telt altijd het zwaarst mee', 'Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95'],
          answer: 'Nee: het draaiaandeel wint meer, want 4 op 75 is een grotere stap dan op 95',
          lintOk: 'pinned text of old-calc-rewrites.md: the absolute words are the misconceptions themselves',
          why: 'In een product telt de relatieve verandering van een factor. Vier punten op een basis van 75 is een grotere stap dan vier punten op een basis van 95, dus het draaiaandeel wint meer. De volgorde van de factoren in de formule maakt niet uit.',
        },
        {
          q: 'De doorlooptijd van een aansluiting is de som van vijf stappen die na elkaar lopen: intake 3, ontwerp en vergunningen 9, wachten op een ploeg 10, uitvoering 1 en meter plaatsen 3 weken. Het wachten op een ploeg wordt gehalveerd en de rest blijft gelijk. Wat gebeurt er met de doorlooptijd?',
          options: ['Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap', 'Hij halveert, want wachten op een ploeg is de grootste stap', 'Hij daalt met de helft van de totale doorlooptijd, dus naar 13 weken', 'Hij verandert niet totdat de andere vier stappen ook beter zijn geworden'],
          answer: 'Hij daalt precies met wat het wachten op een ploeg verliest: de helft van die stap',
          why: 'In een somboom beweegt het cijfer bovenaan precies met wat een tak wint of verliest. De helft van tien weken gaat van het totaal af, niet meer en niet minder. Hij halveert niet, want de andere vier stappen blijven zoals ze zijn.',
        },
        {
          q: 'Je splitst een groot doel op in steeds kleinere cijfers, die samen een KPI-boom vormen. Wanneer ben je diep genoeg gegaan?',
          options: ['Na drie niveaus, wat het doel ook is', 'Als een team wekelijks op het cijfer kan sturen', 'Als de hele boom nog net op één slide past', 'Als iedere afdeling een eigen tak in de boom heeft'],
          answer: 'Als een team wekelijks op het cijfer kan sturen',
          why: 'Een doel als “lagere kosten” is te groot voor een team. Je splitst het tot je bij iets komt waar het team deze week iets aan kan doen, zoals verspild materiaal per dienst. Ga je nog verder, dan krijg je cijfers waar niemand iets mee doet.',
        },
        {
          q: 'De directie wil dat een aansluiting 20% sneller klaar is, van aanvraag tot levering. Eén ploeg in het veld krijgt precies dat als doel. Waarom werkt dat niet goed?',
          options: ['20% is te weinig om een veldploeg echt anders te laten gaan werken', 'De ploeg heeft maar op een klein deel van die tijd invloed', 'Doorlooptijd is voor één ploeg niet betrouwbaar genoeg te meten', 'Ploegen horen geen eigen doelen te hebben, dat doet de regio'],
          answer: 'De ploeg heeft maar op een klein deel van die tijd invloed',
          why: 'De ploeg graaft en sluit aan, maar gaat niet over de aanvraag of de vergunning. Gaat het daar mis, dan haalt ze haar doel niet, hoe goed ze ook werkt. Geef haar liever een cijfer uit het eigen werk, zoals klussen die op de geplande dag starten.',
        },
      ],
      practice: [
        {
          q: 'Een team wil cijfers over zijn eigen werk, niet gewoon een stukje van het bedrijfsdoel. Welke cijfers zijn dat? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Kosten van de fabriek 5% omlaag, op het teambord', 'Minuten ongeplande stops per dienst op de eigen lijn', 'Doorlooptijd 20% omlaag, voor de werkvoorbereiding', 'Aandeel klussen met vergunning en materiaal rond vóór de planning', 'Winstgroei van het bedrijf, voor de ploegen'],
          answers: ['Minuten ongeplande stops per dienst op de eigen lijn', 'Aandeel klussen met vergunning en materiaal rond vóór de planning'],
          why: 'Stops op de eigen lijn en de eigen klussen rond krijgen zijn dingen die een team kan bewegen. Kosten, doorlooptijd en winst van het geheel zijn gewoon het bedrijfsdoel, in stukjes verdeeld.',
        },
        {
          q: 'Goede output van een perslijn = uren × draaiaandeel × snelheid × aandeel goed. Acht weken lang waren er 80 uren. De lijn draaide 58 tot 76% daarvan, met 200 stuks per draaiuur en 97 of 98% goed. Waar zoek je de slechte weken?',
          options: ['Bij de uren, want zonder beschikbare uren komt er niets van de lijn', 'Bij het draaiaandeel, want daar zit het verschil tussen de weken', 'Bij de snelheid, want sneller draaien maakt een slechte week weer goed', 'Bij het aandeel goed, want slechte stuks zijn verspilde tijd'],
          answer: 'Bij het draaiaandeel, want daar zit het verschil tussen de weken',
          why: 'De andere drie staan bijna stil, dus zij maken een week niet goed of slecht. Ze doen er wel toe: een vaste tak die laag staat, kan een goede plek zijn om winst te zoeken. Dat is een andere vraag.',
        },
        {
          q: 'Je hebt een boom getekend met bovenaan een resultaat en daaronder de eerste takken. Zet de volgende stappen in de goede volgorde.',
          kind: 'order',
          items: ['Haal per tak de cijfers van de afgelopen weken op', 'Zoek de tak die het verst achterblijft bij wat haalbaar is', 'Splits die tak verder op', 'Geef de onderste tak een eigenaar en een weekcijfer'],
          why: 'Zonder cijfers weet je niet welke tak achterblijft, en pas na het splitsen weet je wat de onderste tak is die een eigenaar krijgt.',
        },
        {
          q: 'Een magazijn tekent twee bomen: een over de maandkosten (lonen, huur, transport) en een over waarom ervaren mensen vertrekken. In een rekenboom tel of vermenigvuldig je de takken tot het getal erboven; in een logische boom zijn de takken redenen. Welke past waar?',
          options: ['Voor beide een rekenboom, zodat je van de takken weet hoeveel ze wegen', 'Voor beide een logische boom, omdat een formule er ook naast kan zitten', 'Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom', 'Kosten: een logische boom, want posten verschillen. Vertrek: een rekenboom'],
          answer: 'Kosten: een rekenboom, want posten tellen op. Vertrek: een logische boom',
          why: 'Lonen, huur en transport zijn samen echt de kosten. Voor vertrek kun je redenen noemen, maar er is geen som die van die redenen een aantal maakt. Een rekenboom zou daar preciezer lijken dan hij is.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant staat op de strategieslide “winstgevend groeien”. In je eerste week zegt een teamleider productie tegen je: “Ik heb geen idee wat wij daaraan bijdragen. Wij maken gewoon onderdelen.”',
        ask: 'Hoe help je hem de cijfers van zijn team te zien?',
        model: 'Ik zou samen met hem een simpele boom op het whiteboard tekenen. De winst hangt onder meer af van de kosten per goed stuk. Die hangen af van de output per uur en de uitval (scrap), de stuks die weg moeten omdat ze buiten de maat zijn. Op zijn cel zijn uitval en ongeplande stops wat zijn team beweegt. Dus de cijfers van zijn team kunnen zijn: uitval in % per week en minuten ongeplande stilstand (unplanned downtime) per dienst. Dan zou ik met de data van vorige maand kijken welke van de twee het grootste gat heeft.',
        rubric: ['Legt stap voor stap de verbinding van de strategie naar zijn team', 'Eindigt bij een of twee cijfers die zijn team kan bewegen', 'Kijkt met data welke tak het zwaarst weegt'],
        pushback: {
          lines: ['Leuk getekend, maar de kostprijs wordt bepaald door inkoop en overhead. Mijn uitval is peanuts in dat plaatje.', 'En als ik uitval op het bord zet, gebruikt het management het gewoon om mijn team de schuld te geven.'],
          model: 'Terecht: inkoop en overhead, de gedeelde kosten zoals kantoor en management, zijn grote takken, en die zijn niet van jou. Uitval is misschien klein, maar het is wel jouw tak. Laten we met de data van vorige maand kijken wat de uitval echt kostte. Is dat te weinig, dan kiezen we de ongeplande stops. En het bord is eerst voor jullie eigen overleg; dat spreken we af met je manager.',
          rubric: ['Erkent dat andere takken groter zijn en niet van hem', 'Herhaalt waarom zijn team moet sturen op wat het in de hand heeft', 'Stelt voor de kosten met data te checken en af te spreken hoe het bord gebruikt wordt'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe een KPI-boom een bedrijfsdoel verbindt met de cijfers van één team.',
      terms: [
        {
          term: 'Rekenboom',
          def: 'Een KPI-boom waarvan de takken exact optellen of vermenigvuldigen tot het cijfer bovenaan.',
        },
        { term: 'Logische boom', def: 'Een KPI-boom die de belangrijkste drivers noemt, zonder exacte formule.' },
        { term: 'Teamcijfer', def: 'Een cijfer uit de eigen tak van een team, waar het wekelijks op kan handelen.' },
      ],
    },
    {
      id: 'perf.kpis.kpicard',
      gist: 'Leg elke KPI vast op een KPI-kaart met een operationele definitie, zodat twee mensen die dezelfde week meten hetzelfde cijfer krijgen.',
      title: 'Een KPI definiëren zodat niemand discussieert',
      pre: [
        {
          q: 'Twee managers rapporteren de uitval (scrap: stuks die weg moeten omdat ze buiten de maat zijn) van dezelfde lijn in dezelfde week: de een zegt 2,1%, de ander 3,4%. Wat is de meest waarschijnlijke oorzaak?',
          options: ['Een van beiden heeft zich vergist bij het optellen van de week', 'De lijn had een ongewone week, dus beide cijfers zijn onzeker', 'Het datasysteem is een deel van de productieregistratie kwijt', 'Ze tellen onder één naam iets anders, zoals herstelwerk'],
          answer: 'Ze tellen onder één naam iets anders, zoals herstelwerk',
          why: 'De meeste KPI-discussies zijn definitiediscussies: de een telt herstelde stuks (rework) mee als uitval, de ander alleen weggegooide stuks.',
        },
      ],
      parts: [
        {
          id: 'card',
          title: 'De kaart, veld voor veld',
          teach: [
            'Een operationele definitie legt vast wat telt, hoe, wanneer en uit welke bron, zodat twee mensen op hetzelfde cijfer komen. Die zet je op een KPI-kaart: één pagina per KPI.\n\nDe velden: naam en besluit (wat je met het cijfer beslist), formule, wat telt mee en wat niet, bron, frequentie, eigenaar, doel en actiegrens, en richting: is hoger of lager beter?',
            'Een vuistregel uit de praktijk: kun je de kaart niet invullen, dan is het cijfer nog niet klaar voor het bord. Het doel is waar je heen wilt. De actiegrens is het niveau waarop je stopt en een oorzaak zoekt.\n\nDe toets: “Als ik deze kaart aan twee mensen geef, komen ze dan uit dezelfde week op hetzelfde cijfer?”',
          ],
          why: ['Eén pagina dwingt je elke keuze op te schrijven die anders in iemands hoofd of in een query blijft zitten.', 'Een leeg veld is een vraag die later in het overleg als ruzie terugkomt. Die zoek je beter nu uit.'],
          simpler: ['Denk aan een recept. Naast de naam staan de ingrediënten, de hoeveelheden en de oventemperatuur. Laat je iets weg, dan bakt ieder een andere taart.', 'Denk aan een oppasbriefje. Weet de oppas niet wanneer ze je moet bellen, dan is het briefje niet af, hoe netjes de rest ook is ingevuld.'],
          example: {
            kind: 'worked',
            text: 'Een onderdelenfabrikant meldt 96% leverbetrouwbaarheid, maar klanten klagen over late orders. Je leest de query achter het cijfer, de opdracht waarmee het systeem het uitrekent. Orderregels worden gemeten tegen de laatste nieuwe toezegging, dus de datum na het opschuiven. En ze tellen als op tijd zodra het eerste deel verzonden is. Met verkoop en planning vul je de KPI-kaart voor leverbetrouwbaarheid in. Per veld staat hier wat is ingevuld.\n\nNaam en besluit: leverbetrouwbaarheid: moet de planning ingrijpen?\nFormule: orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden\nTelt mee: klantorderregels, tegen de eerst bevestigde datum\nTelt niet mee: interne orders\nBron: het ERP-systeem\nFrequentie: elke week\nEigenaar: de planningsleider\nDoel en actiegrens: doel 92%; onder 85% zoeken we de oorzaak\nRichting: hoger is beter\n\nReken je het vorige kwartaal zo opnieuw uit, dan komt het cijfer waarschijnlijk flink lager uit. Dat is het eerlijke startpunt.',
            split: 'Met verkoop en planning',
          },
          pictures: [
            {
              id: 'perf.kpis.kpicard.card',
              alt: 'Een ingevulde KPI-kaart voor leverbetrouwbaarheid, als tabel met elk veld en wat er is ingevuld.',
            },
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'ratio',
          title: 'Teller en noemer',
          teach: [
            'De meeste KPI’s zijn verhoudingen: een teller, het getal bovenin, gedeeld door een noemer, de basis eronder. Wat in elk van de twee meetelt, staat op de kaart.\n\nNeem leverbetrouwbaarheid tegen de eerst bevestigde datum. In de teller staan alleen de orderregels die tegen die datum op tijd waren. Een orderregel die opnieuw is toegezegd, blijft te laat.\n\nOok de noemer is een keuze: alleen wat verzonden is, of alles wat geleverd moest worden? Een orderregel die nog op de plank ligt, telt alleen in het tweede geval mee.',
            'Verander de noemer en het cijfer beweegt terwijl het werk hetzelfde blijft. Stel: 100 stuks gestart, 10 weg, 90 goed. Uitval per gestart stuk is 10 van de 100, dus 10%. Uitval per goed stuk is 10 op 90, ruim 11%.\n\nOEE (overall equipment effectiveness: het deel van de geplande tijd dat goede stuks op volle snelheid opleverde) is het klassieke voorbeeld. Of omstellingen binnen de geplande tijd vallen, kan het cijfer vele punten verschuiven. Capaciteit en flow (OEE eerlijk definiëren, en TEEP) loopt die keuzes door.',
          ],
          why: ['Een verhouding stopt twee tellingen in één getal. Wie alleen de uitkomst ziet, merkt niet dat een van beide anders is geteld.', 'Een kleinere of grotere basis verandert de uitkomst zonder dat iemand aan de lijn iets anders heeft gedaan.'],
          simpler: ['Denk aan een proefwerk. Je cijfer hangt af van je goede antwoorden en van de vragen die meetellen. Haal een lastige vraag weg en je cijfer stijgt.', 'Denk aan een taart die je met meer of minder gasten deelt. De taart blijft gelijk, toch krijgt ieder een ander stuk.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'tail',
          title: 'Het gemiddelde en de staart',
          teach: ['Gemiddelden verbergen spreiding. Een gemiddelde doorlooptijd (lead time) van 10 dagen kan orders verbergen die 40 dagen wachten.\n\nZet er daarom een percentiel naast: een grens waar een vast deel van de gevallen binnen blijft. Ligt het 90e percentiel op 25 dagen, dan is 90% van de orders binnen 25 dagen klaar.'],
          why: ['De klant die lang wacht, merkt niets van een mooi gemiddelde. Het percentiel laat zien hoe het met de trage orders gaat.'],
          simpler: ['Denk aan de rij bij een loket. Gemiddeld valt het mee, omdat de meesten snel aan de beurt zijn. Wie een uur stond, herkent zich niet in dat gemiddelde.'],
          ask: ['r2', 'c2'],
        },
        {
          id: 'break',
          title: 'Een breuk in de reeks',
          teach: [
            'Verandert een definitie, schrijf dan de nieuwe regel en de datum op de kaart en zet een breuk in de reeks op de grafiek: een notitie op de plek waar de regel veranderde. Zo leest niemand de sprong als beter of slechter werk. Laat een tijd beide versies zien.',
            'Wat ook misgaat: niemand weet meer wie bepaalde wat er meetelt. Zet daarom op de kaart wie een keuze maakte en wanneer.\n\nOf je een definitie wilt veranderen en hoe je de oude reeks leesbaar houdt, leer je op het volgende niveau.',
          ],
          why: ['Zonder notitie ziet de lezer alleen een sprong, en zoekt hij de verklaring bij de mensen die het werk doen.', 'Komt er later een vraag over de regel, dan weet je bij wie je die kunt stellen en waarom het zo is gekozen.'],
          simpler: ['Denk aan je weegschaal. Koop je een nieuwe die anders aanwijst, dan schrijf je dat in je schriftje. Anders denk je dat je ineens bent aangekomen.', 'Denk aan een potje zonder etiket in de keukenkast. Niemand weet wie het vulde of wanneer, dus niemand durft te zeggen of het nog goed is.'],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Tegen welke datum meten we eigenlijk: die de klant vroeg, of die wij beloofden?”',
      recall: [
        {
          q: 'Een fabriek verzond vorige maand 400 orderregels. Daarvan gingen 340 volledig op of vóór de eerst bevestigde datum de deur uit. Nog eens 44 waren te laat tegen die datum, maar op tijd tegen een nieuwe toezegging. Wat was de leverbetrouwbaarheid tegen de eerst bevestigde datum, in %?',
          number: 85,
          tolerance: 0.5,
          unit: '%',
          hint: 'Tel alleen de regels die op tijd waren tegen de eerst bevestigde datum; nieuwe toezeggingen tellen niet mee.',
          why: '340 / 400 = 0,85. De 44 opnieuw toegezegde regels blijven te laat tegen de eerst bevestigde datum.',
        },
        {
          q: 'Een KPI-cijfer wordt in elk overleg betwist. Je schrijft daarom precies op wat meetelt en hoe je het meet. Waaraan merk je dat die omschrijving werkt?',
          options: ['Het doel kan worden gezet voordat de nulmeting bekend is', 'De KPI kan automatisch worden berekend in het ERP-systeem', 'Twee mensen die dezelfde week meten, krijgen hetzelfde cijfer', 'Iedere afdeling kan de versie gebruiken die bij haar werk past'],
          answer: 'Twee mensen die dezelfde week meten, krijgen hetzelfde cijfer',
          why: 'Zo’n operationele definitie legt vast wat telt, hoe en waarvandaan, zodat het cijfer niet meer afhangt van wie het uitrekent.',
        },
        {
          q: 'Een order duurt gemiddeld 10 dagen, maar sommige klanten wachten meer dan 30. Op het bord staat nu alleen het gemiddelde. Wat zet je erbij, zodat je die lange wachttijden ziet?',
          options: ['Hetzelfde gemiddelde, maar dagelijks herberekend in plaats van wekelijks', 'Binnen hoeveel dagen negen van de tien orders klaar zijn', 'Een tweede gemiddelde, uitgerekend per klant in plaats van per order', 'De doorlooptijd van de snelste order die in de week is verzonden'],
          answer: 'Binnen hoeveel dagen negen van de tien orders klaar zijn',
          why: 'Stel dat daar 28 dagen staat: dan duurt één op de tien orders nog langer dan 28 dagen. Dat zie je aan een gemiddelde niet, hoe vaak je het ook uitrekent. Dit getal heet het 90e percentiel.',
        },
        {
          q: 'Een grafiek toont elke maand de OEE, het deel van de geplande tijd dat een machine goede stuks maakt. Vanaf maart telt geplande ombouwtijd als verlies. Wat doe je op de grafiek?',
          options: ['Een breuk in de reeks markeren en een tijd beide versies tonen', 'Niks; de trend trekt binnen een paar maanden vanzelf bij', 'Een nieuwe grafiek beginnen en de oude historie van het bord halen', 'De oude reeks laten staan en de nieuwe regel aan het eind van het jaar uitleggen'],
          answer: 'Een breuk in de reeks markeren en een tijd beide versies tonen',
          why: 'De daling komt door de definitie, niet door het werk. De notitie voorkomt dat mensen het lezen als slechter presteren.',
        },
      ],
      practice: [
        {
          q: 'Op een KPI-kaart leg je vast hoe een cijfer werkt. De kaart voor “onderhoud op tijd” noemt naam, formule, wat telt, bron, frequentie, eigenaar en doel. Wat ontbreekt nog? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het besluit dat het cijfer ondersteunt', 'De grafiek van het afgelopen jaar', 'De actiegrens', 'De lijst van mensen die het cijfer lezen', 'Of hoger of lager beter is'],
          answers: ['Het besluit dat het cijfer ondersteunt', 'De actiegrens', 'Of hoger of lager beter is'],
          why: 'Zonder besluit, actiegrens en richting weet niemand waar het cijfer voor dient, wanneer hij moet ingrijpen en welke kant goed is. Een grafiek en een lezerslijst zijn geen velden van de kaart.',
        },
        {
          q: 'Een onderhoudsploeg meet het aandeel werkorders dat op tijd klaar is. Welke keuzes veranderen de noemer van dat cijfer? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Of geannuleerde werkorders meetellen', 'Op welke dag de ploeg het cijfer bespreekt', 'Of spoedklussen zonder planning meetellen', 'Of de grafiek lijnen of staven toont', 'Wie het cijfer uit het systeem haalt'],
          answers: ['Of geannuleerde werkorders meetellen', 'Of spoedklussen zonder planning meetellen'],
          why: 'De noemer is de groep werkorders waarover je het aandeel uitrekent. Geannuleerde en ongeplande klussen horen daar wel of niet bij. De dag, de grafiek en de opvrager veranderen de telling niet.',
        },
        {
          q: 'Twee lijnen leveren gemiddeld allebei in 8 dagen. Lijn A heeft een 90e percentiel van 9 dagen, lijn B van 20 dagen. Wat zegt dat?',
          options: ['Lijn B is gemiddeld trager dan lijn A, dus daar valt de meeste tijd te winnen', 'Bij lijn B is 90% van de orders pas na 20 dagen klaar en bij A na 9', 'Lijn A en B presteren voor de klant gelijk, want het gemiddelde is hetzelfde', 'Bij lijn B wachten sommige klanten veel langer dan bij lijn A'],
          answer: 'Bij lijn B wachten sommige klanten veel langer dan bij lijn A',
          why: 'Het percentiel is een grens waar 90% binnen blijft, niet de tijd waarna ze klaar zijn. Bij B ligt die grens veel verder weg, terwijl het gemiddelde gelijk is.',
        },
      ],
      situation: {
        scene: 'De teamleider van een servicedesk wil morgen een nieuw cijfer op het bord: “meldingen op tijd opgelost, doel 90%”. Je kijkt mee in het systeem. “Op tijd” staat nergens beschreven. Een melding die terugkomt, krijgt een nieuw nummer en telt dan als een nieuwe melding. En hoewel een melding gemiddeld na twee dagen klaar is, wachten sommige klanten drie weken.',
        ask: 'Wat stel je hem voor, voordat het cijfer op het bord gaat?',
        model: 'Ik zou zeggen dat het een nuttig cijfer is en dat we eerst samen de KPI-kaart invullen. Waar gebruik je het voor? Wat is op tijd, bijvoorbeeld binnen twee werkdagen? Telt een melding die terugkomt als nog niet opgelost? Wie is eigenaar, en onder welk niveau zoeken we een oorzaak? Naast het gemiddelde zet ik het 90e percentiel, zodat je de lange wachttijden ziet. Als test rekenen twee collega’s los van elkaar vorige week uit. Komen ze op hetzelfde cijfer, dan kan het op het bord.',
        rubric: ['Vult de open velden van de kaart in, zoals besluit, op tijd, eigenaar en actiegrens', 'Laat een keuze maken over meldingen die terugkomen', 'Toetst de definitie met twee mensen en dezelfde week'],
        pushback: {
          lines: ['Daar gaan we weer, een formulier. Iedereen hier weet toch wat op tijd is?', 'En als ik terugkomende meldingen meetel, sta ik meteen in het rood.'],
          model: 'Het kost ons een half uur, en dat scheelt discussie in elk overleg daarna. Laat twee mensen op je team eens opschrijven wat op tijd is; zeggen ze hetzelfde, dan ben je zo klaar. Dat het cijfer lager uitkomt, kan. Dan begin je met een eerlijk cijfer, en het doel kies je pas als je dat kent. Zullen we vanmiddag vorige week uitrekenen?',
          rubric: ['Erkent dat het tijd kost en dat rood vervelend is', 'Houdt vast aan een opgeschreven definitie voordat het cijfer op het bord gaat', 'Stelt een kleine stap voor met een moment'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom twee mensen dezelfde KPI kunnen meten en toch verschillende cijfers krijgen, en hoe een KPI-kaart dat voorkomt.',
      terms: [
        {
          term: 'KPI-kaart',
          def: 'Eén pagina waarop staat waarom je een cijfer meet, hoe je het berekent, wat meetelt, waar het vandaan komt, wie erover gaat en bij welke waarde je iets doet.',
        },
        {
          term: 'Noemer',
          def: 'De basis onder een verhouding, zoals gestarte of goede stuks; als je die verandert, beweegt het cijfer zonder dat het werk verandert.',
        },
        {
          term: 'Percentiel',
          def: 'Een grens waar een vast deel van de gevallen binnen blijft; bij het 90e percentiel van de doorlooptijd is 90% van de orders binnen die tijd klaar.',
        },
        {
          term: 'Breuk in de reeks',
          def: 'Een notitie op een trendgrafiek waar een definitie veranderde, zodat de sprong niet wordt gelezen als een verandering in prestatie.',
        },
      ],
    },
    {
      id: 'perf.kpis.strategymap',
      gist: 'Een strategiekaart maakt van de vier invalshoeken een keten van oorzaak-gevolghypotheses; toets die pijlen, want een pijl is een gok.',
      title: 'Strategiekaarten en de verbanden toetsen',
      pre: [
        {
          q: 'Een directie tekent haar strategie als kaart met vier lagen: leren, processen, klanten en geld, met pijlen ertussen. De financieel directeur wil een training schrappen: “Die levert niets op.” Wat laat de kaart hem zien?',
          hint: 'Vraag je af: als dit doel lukt, wat doet dat voor de andere doelen?',
          options: ['Hoeveel de training kost naast wat ze oplevert', 'Welke processen beter moeten zijn vóór de training', 'Welke medewerkers de training het hardst nodig hebben', 'Via welke stappen de training geld moet opleveren'],
          answer: 'Via welke stappen de training geld moet opleveren',
          why: 'De pijlen lopen van leren naar geld: wie beter is opgeleid maakt minder fouten, de klant krijgt zijn order op tijd en koopt vaker. Of dat hier echt zo gaat, moet je nog meten. Wat de training kost, staat in de begroting. Kaplan en Norton noemen dit een strategiekaart.',
        },
      ],
      parts: [
        {
          id: 'arrow',
          title: 'Een pijl is een gok',
          teach: [
            'In de les Een paar indicatoren die sturen zag je de vier invalshoeken van de balanced scorecard. Kaplan en Norton verbonden ze tot een strategiekaart (artikel in de Harvard Business Review, 2000; boek Strategy Maps, 2004): leren en groeien maakt betere interne processen mogelijk, die klanten geven wat ze waarderen, wat de financiële resultaten drijft.\n\nElke pijl is een oorzaak-gevolghypothese: een gok dat als het vak aan het begin verbetert, het vak aan het eind volgt.',
            'Hanne Nørreklit bekritiseerde in 2000 de balanced scorecard, waar de kaart op voortbouwt. Volgens haar zijn veel verbanden logisch en geen bewezen oorzaken, en wordt de vertraging genegeerd. Ons eigen voorbeeld: “lagere kosten geven meer marge” klopt door de rekensom, niet door wat er op de vloer gebeurt. En training van dit kwartaal zie je misschien pas een jaar later.\n\nKaplan en Norton schreven zelf in 1996 dat een strategie bestaat uit hypothesen over oorzaak en gevolg, en dat je die moet kunnen toetsen.',
          ],
          why: ['Wie een pijl een gok noemt, vraagt vanzelf wanneer en hoe je gaat zien of hij uitkomt.', 'Een plaatje met pijlen overtuigt snel. De kritiek herinnert je eraan dat tekenen iets anders is dan aantonen.'],
          simpler: [
            'Denk aan een goed voornemen: als ik vroeger opsta, ga ik sporten, en dan voel ik me fitter. Het klinkt logisch, maar of elke stap echt volgt, moet je nog zien.',
            'Denk aan de zin: wie minder uitgeeft, houdt meer over. Op papier klopt dat. Of je machines heel blijven als je minder aan onderhoud uitgeeft, is een andere vraag.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'test',
          title: 'Een pijl toetsen',
          teach: [
            'Een voorbeeld uit de fabriek, als keten van oorzaak naar gevolg. Leren en groeien: operators leren snel omstellen. Interne processen: omstellingen worden korter. Klant: kleinere series en kortere doorlooptijd. Financieel: meer speciale orders met minder voorraad. Wie snel omstelt, kan vaker wisselen en kleinere series draaien. Een kleine serie houdt de machine korter bezet, dus de volgende order wacht korter.\n\nElk vak krijgt een maatstaf en een eigenaar. In het vak Klant staat “pijl hierheen: nog niet getest”. De andere pijlen zijn in dit voorbeeld al nagekeken.',
            'Hoe je twee lijnen naast elkaar legt, met een vertraging die je vooraf noemt, staat in de les Voorspelt het echt? Op een kaart staan meer pijlen dan je kunt toetsen, dus je kiest. Begin bij een pijl waar veel geld aan hangt en weinig bewijs voor is.\n\nBeweegt het gevolg niet mee, dan klopt de pijl niet, of iets houdt het effect tegen. Spreek vooraf af wie dan beslist.\n\nDe vraag die je stelt: “Welke pijl op deze kaart hebben we ooit met data gecontroleerd?”',
          ],
          why: ['Met vakken onder elkaar zie je welke stappen je aanneemt. Een merkteken maakt zichtbaar welke daarvan nog niemand heeft nagekeken.', 'Een vertraging die je achteraf kiest, past bijna altijd ergens. Door haar vooraf te noemen kan de toets ook mislukken.'],
          simpler: ['Denk aan dominostenen op een rij. Je verwacht dat elke steen de volgende meeneemt. Staat er ergens een te ver weg, dan stopt de rij daar, hoe mooi ze ook staat.', 'Denk aan een nieuwe plant in de tuin die je extra water geeft. Je spreekt met jezelf af wanneer je groei verwacht, en kijkt dan of die er is.'],
          pictures: [
            {
              id: 'perf.kpis.strategymap.map',
              alt: 'Een strategiekaart in vier vakken, van leren en groeien naar financieel, met bij het klantvak de aantekening dat die pijl nog niet getest is.',
            },
          ],
          ask: ['r2', 'c1', 'c3'],
        },
        {
          id: 'clean',
          title: 'Opruimen met de kaart',
          teach: [
            'De kaart is ook opruimgereedschap. Zet de huidige cijfers erop. Een weescijfer heeft geen pijl naar een strategisch doel: verplaats het naar de rapportage, of schrap het. Een dubbeling zie je als twee maatstaven in één vak hetzelfde meten.',
            'Voor de scorecard van een bedrijfsonderdeel hoor je grofweg vijftien tot vijfentwintig maatstaven, vaak met een verwijzing naar Kaplan en Norton: een ruwe richtlijn. Dat is voor een managementteam. Een teambord heeft er veel minder nodig, de paar die dat team deze week kan bewegen.',
          ],
          why: ['Een cijfer zonder pijl vertelt niets over de strategie, hoe netjes het ook elke maand wordt bijgehouden.', 'Een managementteam overziet de hele keten, een team vooral zijn eigen stuk. Daarom verschilt het aantal.'],
          simpler: ['Denk aan inpakken voor een reis. Je legt alles naast het doel van de reis. Wat nergens bij hoort blijft thuis, en dubbele spullen haal je eruit.', 'Denk aan een kaart van het hele land en een wandelingetje door de wijk. De grote kaart toont veel; de wandelaar heeft maar een klein stukje nodig.'],
          ask: ['r3'],
        },
        {
          id: 'gaps',
          title: 'Gaten en eigen vakken',
          teach: [
            'Loop de kaart ook andersom na: begin bij de doelen in plaats van bij de maatstaven. Een doel zonder enige maatstaf heet een gat.\n\nEen gat valt minder op dan een weescijfer. Een weescijfer komt elke maand langs in het overleg. Wat niet gemeten wordt, staat op geen enkele lijst.',
            'Wat misgaat: een kaart voor de jaarlijkse kick-off die nooit wordt getoetst, en elke directeur die een eigen vak eist. Bouw de kaart vanuit de strategie met het managementteam, niet vanuit de afdelingen. Een afdeling kan eigenaar zijn van een vak; haar andere cijfers blijven in de rapportage.',
          ],
          why: ['Een doel waar geen cijfer onder staat, kan jaren op de kaart blijven zonder dat iemand merkt dat er niets gebeurt.', 'Vakken per afdeling geven een organogram met pijlen. Vakken per doel laten zien wat de strategie van wie vraagt.'],
          simpler: ['Denk aan een boodschappenlijst voor een recept. Staat het hoofdingrediënt er niet op, dan merk je dat pas als je aan tafel wilt.', 'Denk aan een trouwfeest waar elke tante een eigen gang op het menu wil. Iedereen is tevreden, en de maaltijd slaat nergens meer op.'],
          example: {
            kind: 'faded',
            text: 'Het managementteam van een kabelfabriek bespreekt elke maand 31 maatstaven. De strategie: speciale orders met een korte levertijd winnen. Je zet de maatstaven op een strategiekaart: 12 financieel, 4 klant, 13 proces en 2 leren. Negen hebben geen pijl naar een strategisch doel, en de doorlooptijd van speciale orders wordt helemaal niet gemeten.',
            ask: 'Wat stel je het managementteam voor?',
            reveal: 'Verplaats de negen weescijfers naar de maandrapportage in plaats van ze te schrappen; sommige zijn nodig voor financiën of de wet. Vul het gat: de doorlooptijd van speciale orders, met het 90e percentiel, met de planningsmanager als eigenaar.\n\nVoeg per pijl waar je op leunt één driver toe, zoals de omsteltijd op de extruder (de machine die de mantel om de kabel aanbrengt) en het aantal operators dat snel omstellen beheerst. Spreek af dat je de pijl van omstellen naar doorlooptijd na twee kwartalen toetst, met de vertraging vooraf benoemd.',
          },
          ask: ['r0', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Die pijl ziet er logisch uit. Heeft iemand ooit gecheckt of het hier ook klopt?”',
      recall: [
        {
          q: 'Een strategiekaart tekent de doelen van een bedrijf; de scorecard zet bij elk doel een maatstaf, een cijfer. Eén doel op de kaart heeft geen maatstaf. Wat zegt dat?',
          options: ['Het doel doet niet mee: verplaats het naar de maandrapportage', 'Nog niets: een doel krijgt pas een maatstaf als het rood wordt', 'Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af', 'Een fout in de kaart: haal het doel eraf tot het een maatstaf heeft'],
          answer: 'Een gat: voeg er een maatstaf voor toe en spreek een eigenaar af',
          why: 'Een doel zonder maatstaf is een gat in het verhaal: niemand ziet of het beweegt. Weescijfers zijn het omgekeerde: maatstaven zonder doel.',
        },
        {
          q: 'Een bedrijf tekende zijn strategie met een pijl van “meer training” naar “meer winst”. Dit jaar stegen ze allebei. “Zie je wel, de pijl klopt,” zegt de directeur. Wat is het sterkste bezwaar?',
          options: ['“Training hoort op zo’n kaart onder processen.”', '“Winst is geen goed cijfer om een strategie te volgen.”', '“Op zo’n kaart horen meer pijlen tussen de doelen.”', '“De winst kan ook door iets anders gestegen zijn.”'],
          answer: '“De winst kan ook door iets anders gestegen zijn.”',
          why: 'Een pijl is een verwachting, geen bewijs, en samen stijgen kan toeval of de markt zijn. Onderzoeker Hanne Nørreklit had die kritiek op zulke kaarten. Kijk wat er tussen de twee gebeurt: maakten de getrainde mensen echt minder fouten?',
        },
        {
          q: 'Je verwachtte dat orders sneller klaar zouden zijn als je de drukste machine sneller ombouwt. Na zes maanden is het ombouwen een derde korter, maar orders duren nog even lang. Wat doe je eerst?',
          options: ['Stoppen met de doorlooptijd meten, want die reageert te traag', 'Nagaan of je verwachting klopt: de series zijn misschien nog te groot', 'De machine opnieuw meten, want die ombouwtijd klopt vast niet', 'Nog een jaar wachten, want zes maanden is hiervoor te kort'],
          answer: 'Nagaan of je verwachting klopt: de series zijn misschien nog te groot',
          why: 'Sneller ombouwen helpt een order pas als je daardoor ook kleinere series draait. Blijven de series groot, dan wacht een order nog even lang op zijn beurt. Je verwachting was een aanname. Wachten of anders meten verandert daar niets aan.',
        },
        {
          q: 'Je klant heeft een scorecard: één blad met de cijfers die laten zien of zijn strategie lukt. Eén cijfer daarop past bij geen enkel doel uit die strategie. Wat raad je hem aan?',
          options: ['Zet het bij de cijfers over geld, want daar hoort het thuis', 'Volg het in een gewone rapportage en haal het van dit blad', 'Wijs eerst iemand aan die op dit cijfer gaat letten', 'Laat het staan, want het verband blijkt na een jaar vanzelf'],
          answer: 'Volg het in een gewone rapportage en haal het van dit blad',
          why: 'Op dit blad wil je snel zien of de strategie lukt, en dan leidt een los cijfer af. Het kan wel nuttig zijn voor het dagelijkse werk, dus gooi het niet weg. Wijs je er iemand voor aan, dan hoort het nog steeds nergens bij. Zo’n cijfer heet een weescijfer.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze verbanden kloppen door de rekensom, en hoef je dus niet op de vloer te toetsen als oorzaak? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meer getrainde operators geven minder uitval', 'Meer uren tegen hetzelfde uurloon geven hogere loonkosten', 'Een kortere doorlooptijd geeft meer speciale orders', 'Meer verkochte stuks tegen dezelfde prijs geven meer omzet', 'Sneller op storingen reageren geeft tevredener klanten'],
          answers: ['Meer uren tegen hetzelfde uurloon geven hogere loonkosten', 'Meer verkochte stuks tegen dezelfde prijs geven meer omzet'],
          why: 'Loonkosten en omzet volgen uit hoe ze worden uitgerekend. Of training, snelheid of reactietijd het gewenste effect hebben, hangt van mensen en omstandigheden af en moet je toetsen.',
        },
        {
          q: 'Op een strategiekaart staat een pijl: kortere omsteltijden leiden tot kortere doorlooptijd, na ongeveer twee maanden. Je kijkt in de cijfers of dat klopt. Welke conclusie hoort bij elk beeld?',
          kind: 'match',
          pairs: [
            ['Omsteltijd daalt, doorlooptijd volgt na twee maanden', 'De pijl krijgt steun'],
            ['Omsteltijd daalt, doorlooptijd blijft lang gelijk', 'Zoek wat het effect tegenhoudt'],
            ['Omsteltijd blijft zoals hij was', 'De pijl is nog niet op de proef gesteld'],
            ['Doorlooptijd daalde al vóór de omsteltijd', 'Iets anders verklaart die daling'],
          ],
          why: 'Een toets vraagt eerst een verandering aan het begin van de pijl, en daarna een effect in de verwachte volgorde. Daalde de doorlooptijd al eerder, dan kan de omsteltijd die daling niet hebben veroorzaakt.',
        },
        {
          q: 'Een strategiekaart tekent doelen als vakken, met pijlen van oorzaak naar gevolg. De HR-directeur eist een eigen vak met “aantal gehouden functioneringsgesprekken”. Geen ander doel hangt daarvan af. Wat is je beste antwoord?',
          kind: 'best',
          options: [
            'Het vak toevoegen, zodat ook HR zich in de strategie herkent en blijft meedoen',
            'Uitleggen dat HR geen invalshoek is en het cijfer naar de rapportage verwijzen',
            'Vragen welk doel van de strategie HR ondersteunt en daar een maatstaf bij kiezen',
            'Het vak onder leren en groeien zetten, zonder pijlen, tot er een verband blijkt',
          ],
          answer: 'Vragen welk doel van de strategie HR ondersteunt en daar een maatstaf bij kiezen',
          close: 'Uitleggen dat HR geen invalshoek is en het cijfer naar de rapportage verwijzen',
          why: 'De vraag naar het doel geeft HR een plek als die er is, met een cijfer dat iets zegt. Alleen verwijzen naar de rapportage klopt voor dit cijfer, maar laat liggen wat HR wel bijdraagt, en dat is pas het beste als er geen doel blijkt te zijn.',
        },
        {
          q: 'Op een strategiekaart is elke pijl een verwacht verband tussen twee doelen. Het managementteam van een metaalbedrijf kan dit halfjaar één pijl nakijken met cijfers. Welke stel je voor?',
          options: ['Lagere inkoopprijs naar meer marge: de cijfers liggen al klaar', 'Kortere levertijd naar meer orders: vorig jaar twee keer bevestigd', 'Training naar minder uitval: veel budget, nog door niemand nagekeken', 'Nieuwe kantine naar minder verloop: klein bedrag, nog niet nagekeken'],
          answer: 'Training naar minder uitval: veel budget, nog door niemand nagekeken',
          why: 'Aan deze pijl hangt veel geld en er is geen bewijs voor. De marge volgt uit de rekensom, de levertijd is al bevestigd, en bij de kantine staat er weinig op het spel.',
        },
      ],
      situation: {
        scene: 'De nieuwe algemeen directeur van een groep metaalbedrijven wil binnen twee weken een strategiekaart voor de raad van bestuur, “met alle afdelingen erop”. Het managementteam bespreekt nu 38 maatstaven, en niemand kan zeggen van welke de nieuwe strategie afhangt.',
        ask: 'Hoe pak je die twee weken aan?',
        model: 'Ik zou twee korte workshops met het managementteam voorstellen. In de eerste spreken we de drie of vier strategische doelen af en tekenen we de pijlen ertussen. In de tweede zetten we de 38 maatstaven op de kaart, markeren we weescijfers en gaten, en mikken we op zo’n twintig. Op de slide voor de raad van bestuur geven we aan welke pijlen getoetst zijn en welke nog een gok, en we plannen de twee belangrijkste pijlen elk kwartaal te toetsen.',
        rubric: ['Bouwt de kaart vanuit de strategie met het managementteam, niet vanuit de afdelingen', 'Gebruikt de kaart om weescijfers en gaten in de huidige maatstaven te vinden', 'Markeert pijlen als hypotheses en plant om ze te toetsen'],
        pushback: {
          lines: ['Elke directeur moet zijn afdeling op de kaart zien, anders heb ik een opstand.', 'Pijlen toetsen klinkt academisch. De raad van bestuur wil gewoon een helder plaatje.'],
          model: 'Elke directeur wordt eigenaar van vakken op de kaart; de andere cijfers van zijn afdeling blijven in de maandrapportage, dus er verdwijnt niks. En de raad van bestuur krijgt een helder plaatje, met twee pijlen gemarkeerd als de pijlen die we elk kwartaal toetsen. Dat maakt het een strategie en geen poster. Zal ik de eerste workshop voor dinsdag voorbereiden?',
          rubric: ['Erkent dat de directeuren zichtbaar willen zijn', 'Herhaalt waarom het markeren en toetsen van de pijlen telt', 'Stelt een concrete volgende stap voor met een datum'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een strategiekaart is en waarom elke pijl erop een hypothese is.',
      terms: [
        {
          term: 'Strategiekaart',
          def: 'De keten van doelen van Kaplan en Norton op één pagina, over de vier invalshoeken, van leren en groeien tot financiële resultaten.',
        },
        {
          term: 'Oorzaak-gevolghypothese',
          def: 'De gok achter een pijl op een strategiekaart: als het eerste doel verbetert, volgt het volgende.',
        },
        {
          term: 'Weescijfer',
          def: 'Een maatstaf zonder pijl naar een strategisch doel; hoort in een rapportage, niet op de scorecard.',
        },
        { term: 'Gat', def: 'Een doel op de strategiekaart zonder enige maatstaf.' },
      ],
    },
  ],
};

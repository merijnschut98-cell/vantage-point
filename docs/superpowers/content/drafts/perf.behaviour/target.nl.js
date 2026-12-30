// perf.behaviour (Nederlands, concept): onderwerp H1 Als een cijfer een target wordt, vier niveaus.
// Basis (attention): een cijfer trekt aandacht, en wat krijgt dan minder. Werkkennis (gaming): het spel om het cijfer herkennen en herstellen.
// Gevorderd (campbell): kiezen of een cijfer om te leren of om te oordelen is. Expert (redesign): een cijfer invoeren met een proef.
export default {
  lessons: [
    {
      id: 'perf.behaviour.attention',
      gist: 'Een cijfer op het bord trekt aandacht; vraag daarom vooraf wat er voortaan minder tijd krijgt.',
      title: 'Wat je meet, krijgt aandacht',
      pre: [
        {
          q: 'Een teamleider zet vanaf maandag het aantal afgeronde werkorders per week op het bord. Wat verandert er waarschijnlijk het eerst?',
          options: ['De ploeg gaat slordig werken om zo hoog mogelijk te scoren', 'Er verandert weinig zolang er geen bonus aan het cijfer hangt', 'De ploeg besteedt meer aandacht aan het afronden van orders', 'Ook de rest van het ploegwerk gaat in hetzelfde tempo omhoog'],
          answer: 'De ploeg besteedt meer aandacht aan het afronden van orders',
          why: 'Wat zichtbaar geteld wordt, valt op. Ook zonder bonus kan de aandacht ernaartoe verschuiven.',
        },
      ],
      parts: [
        {
          id: 'shift',
          title: 'Aandacht verschuift',
          teach: [
            'Op een werkdag is er meer te doen dan er aandacht is, dus mensen kiezen. Een cijfer op het bord helpt daarbij: wat geteld wordt, valt op.\n\nZo kan er al iets bewegen: de stand komt in het dagoverleg en dat werk wordt eerder opgepakt.\n\nHet sterkste onderzoek hierover gaat over werk waarbij geld aan een resultaat hangt. Dat een cijfer zonder geld ook aandacht trekt, is aannemelijk, maar minder goed bewezen. Het kan dus gebeuren; het hoeft niet.',
          ],
          why: [
            'Een cijfer dat iedereen ziet, is een bericht van de leiding: dit vinden we belangrijk. Daar richten mensen zich op.',
          ],
          simpler: [
            'Denk aan een stappenteller. Zodra je je stappen ziet, neem je eerder de trap. Niemand vroeg je iets anders te doen; je ziet alleen wat er geteld wordt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'intended',
          title: 'Vaak is dat de bedoeling',
          teach: [
            'Dat de aandacht verschuift, is geen fout. Vaak is het juist de reden om een cijfer op te hangen. Een ploeg die elke ochtend het aantal te late werkorders ziet, pakt die orders eerder op. Dat wilde je.\n\nEen cijfer is dus niet het probleem. Het wordt pas lastig als je vergeet dat die aandacht ergens vandaan komt.',
          ],
          why: [
            'Je wilt dat mensen iets anders doen dan gisteren. Als de aandacht niet verschuift, verandert er niets aan het werk.',
          ],
          simpler: [
            'Denk aan een zaklamp. Je richt hem op iets omdat je dat goed wilt zien. Dat lukt. Het is pas vervelend als je vergeet dat de rest van de kamer donkerder wordt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'less',
          title: 'Wat krijgt minder?',
          model: { id: 'perf.behaviour.attention.less', after: 0 },
          teach: [
            'De werkdag wordt niet langer van een nieuw cijfer. Tijd voor het getelde werk komt ergens vandaan. Vaak van werk dat niemand telt: een collega helpen, opruimen, een klein mankement melden.\n\nDat is geen vals spelen. Mensen doen hun werk en volgen wat de leiding belangrijk lijkt te vinden.',
            'Stel daarom vóór de start één vraag: “Wat krijgt hierdoor minder tijd?” Kun je dat missen, prima. Kun je het niet missen, spreek dan af hoe je het in de gaten houdt. Soms is zelf op de vloer kijken genoeg.',
          ],
          why: [
            'Wat niet op het bord staat, vraagt niemand meer na. Dan zakt het langzaam weg zonder dat iemand dat besluit.',
            'Vooraf kun je nog iets afspreken. Achteraf merk je het pas als er al iets is blijven liggen.',
          ],
          simpler: [
            'Denk aan een koffer die al vol zit. Stop je er iets bij, dan moet er iets uit. Beter kies jij wat eruit gaat dan dat je het op de bestemming ontdekt.',
            'Denk aan je agenda. Zeg je ja tegen een nieuwe afspraak, dan vraag je jezelf af wat daardoor verschuift. Je kijkt vooraf, niet als je al te laat bent.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'warehouse',
          title: 'Een voorbeeld: het magazijn',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Orders gaan te laat de deur uit. Daarom hangt een magazijnchef een nieuw cijfer op: picks per uur. Een pick is één orderregel die je uit de stelling haalt.\n\nNa drie weken is het gemiddelde gestegen van 62 naar 71. Dat was de bedoeling.\n\nJe loopt een ochtend mee en ziet ook wat minder tijd krijgt. Lege pallets blijven in het gangpad staan. Niemand meldt nog dat een locatie verkeerd gevuld is.\n\nJe stelt de chef voor hardop te zeggen dat melden en opruimen bij het werk horen, en daar zelf elke dag even op te letten.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Zet het op het bord, dan gaat het vanzelf beter.”',
      recall: [
        {
          q: 'Een productieleider vraagt waarom hij omsteltijden op het bord zou zetten, want de ploeg weet al dat omstellen belangrijk is. Wat antwoord je?',
          options: ['Met een cijfer op het bord gaat het omstellen vanzelf een stuk sneller', 'Zonder bord weet de ploeg niet goed wat er bij het omstellen hoort', 'Op het bord zie je later welke dienst te traag heeft omgesteld', 'Wie elke dag de stand ziet, pakt het omstellen eerder op'],
          answer: 'Wie elke dag de stand ziet, pakt het omstellen eerder op',
          why: 'Weten dat iets belangrijk is, is iets anders dan het elke dag zien. Het bord richt de aandacht; korter wordt het pas als mensen er iets mee doen.',
        },
        {
          q: 'Een teamleider hing het aantal te late orders op. Nu schrikt hij: de ploeg heeft het in het dagoverleg bijna nergens anders meer over. Wat zeg je?',
          options: ['Haal het cijfer weg voordat de ploeg er te veel op gaat sturen', 'Daar hing je het voor op; kijk nu wat daardoor moet wijken', 'Wacht maar, dit zakt vanzelf weg zodra het nieuwe eraf is', 'Mooi, dan gaat het werk nu beter en hoef je niets na te gaan'],
          answer: 'Daar hing je het voor op; kijk nu wat daardoor moet wijken',
          why: 'Aandacht voor te late orders was het doel. Het enige dat je nog moet weten, is wat daardoor minder tijd krijgt.',
        },
        {
          q: 'Een servicedesk gaat vanaf maandag het aantal afgesloten meldingen per dag tellen. Welke vraag stel je vooraf om te zien wat dat kost?',
          options: ['Welk werk krijgt hierdoor straks minder tijd dan nu?', 'Wie in het team sluit op dit moment de minste meldingen af?', 'Hoeveel tijd kost het bijhouden van de telling per dag?', 'Hoe vaak per week bespreken we het nieuwe cijfer samen?'],
          answer: 'Welk werk krijgt hierdoor straks minder tijd dan nu?',
          why: 'De dag wordt niet langer. De prijs van het cijfer zit in het werk dat minder tijd krijgt. Wie de minste sluit, zegt daar niets over.',
        },
        {
          kind: 'best',
          q: 'In een werkplaats gaat het aantal reparaties per dag omhoog, maar gebruikt gereedschap blijft nu vaak rondslingeren. Wat is de beste eerste stap?',
          options: ['Het cijfer van het bord halen, omdat het blijkbaar schade doet', 'De snelste monteurs vragen waarom juist zij niets opruimen', 'Met de chef zeggen dat opruimen erbij hoort, en daarop letten', 'De avonddienst voortaan het gereedschap laten opruimen'],
          answer: 'Met de chef zeggen dat opruimen erbij hoort, en daarop letten',
          close: 'Het cijfer van het bord halen, omdat het blijkbaar schade doet',
          why: 'Het cijfer doet wat het moest doen. Eerst benoem je wat niet mag wegvallen. Lukt dat niet, dan pas is weghalen aan de orde.',
        },
      ],
      practice: [
        {
          q: 'Een bedrijf gaat drie dingen tellen die tot nu toe niet geteld werden. Koppel elke telling aan het werk dat daardoor waarschijnlijk minder tijd krijgt.',
          kind: 'match',
          pairs: [
            ['Telefoongesprekken per uur', 'Een klant rustig uitvragen'],
            ['Ingepakte pakketten per uur', 'Een beschadigde doos melden'],
            ['Nieuwe tekeningen per week', 'Vragen over oude tekeningen beantwoorden'],
          ],
          why: 'Telkens gaat het om werk dat in dezelfde uren valt maar niet in de telling.',
        },
        {
          q: 'Een onderhoudsploeg telt voortaan het aantal afgeronde werkorders. Welk werk loopt nu risico op minder tijd? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Korte orders uit de weekplanning oppakken', 'Een nieuwe collega inwerken', 'Een lek melden bij een machine waar je niet voor kwam', 'De eigen klus afmelden in het systeem', 'De geplande werkorder van de dag afmaken'],
          answers: ['Een nieuwe collega inwerken', 'Een lek melden bij een machine waar je niet voor kwam'],
          why: 'Inwerken en melden tellen niet mee als order. Korte klussen, afmelden en de geplande werkorder leveren juist een order op.',
        },
        {
          q: 'Een teamleider wil een nieuw cijfer ophangen. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Zeg waar je meer aandacht voor wilt', 'Vraag welk werk daardoor minder tijd krijgt', 'Spreek af wat niet mag wegvallen', 'Kijk na een paar weken op de vloer'],
          why: 'Eerst het doel van de aandacht, dan de prijs ervan, dan de afspraak, en pas daarna kijk je of het klopt.',
        },
      ],
      situation: {
        scene: 'De teamleider van een onderhoudsploeg wil vanaf volgende maand het aantal afgeronde werkorders per week op het bord. Hij vraagt of jij dat een goed idee vindt.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Ik zou zeggen: goed idee als je wilt dat werk sneller wordt afgerond, want daar gaat de aandacht dan heen. Eén vraag vooraf: wat krijgt straks minder tijd? Inwerken, melden, opruimen? Mag iets daarvan niet wegvallen, dan spreken we nu af hoe we dat zien.',
        rubric: [
          'Zegt wat het cijfer goed kan doen',
          'Vraagt wat daardoor minder tijd krijgt, zonder iemand te wantrouwen',
          'Stelt voor vooraf af te spreken wat niet mag wegvallen',
        ],
        pushback: {
          lines: [
            'Mijn mensen zijn vakmensen. Die laten echt niet ineens dingen liggen.',
            'Je maakt het ingewikkeld. Het is maar een getal op een bord.',
          ],
          model: 'Dat geloof ik meteen, het gaat ook niet om onwil. De dag is niet langer geworden, dus goede mensen kiezen wat jij zichtbaar belangrijk maakt. Daarom wil ik weten wat er mag wijken. Zullen we dat met twee monteurs opschrijven? Het kost een kwartier.',
          rubric: [
            'Spreekt de ploeg niet tegen en beschuldigt niemand',
            'Legt uit dat het om beperkte tijd gaat',
            'Stelt een kleine, concrete stap voor',
          ],
        },
      },
      sayIt: 'Leg een teamleider in 60 seconden uit wat een cijfer op het bord met aandacht doet en welke vraag je vooraf stelt.',
      terms: [
        { term: 'Dagoverleg', def: 'Een kort overleg van een team aan het begin van de dag, vaak bij het bord.' },
        { term: 'Werkorder', def: 'Een opdracht voor een klus, met wat er moet gebeuren en waar.' },
      ],
    },
    {
      id: 'perf.behaviour.gaming',
      gist: 'Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer: mensen laten het cijfer bewegen zonder te verbeteren wat het toont.',
      title: 'Als het cijfer het doel wordt',
      pre: [
        {
          q: 'Een klantenservice wordt beloond voor een korte gemiddelde gespreksduur. Wat is een waarschijnlijke bijwerking?',
          options: ['Medewerkers hangen te vroeg op, dus klanten bellen terug', 'Klanten worden beter geholpen, omdat medewerkers sneller ter zake komen', 'Er bellen minder klanten, omdat antwoorden sneller te krijgen zijn', 'Er verandert weinig aan de duur: ze negeren de beloning'],
          answer: 'Medewerkers hangen te vroeg op, dus klanten bellen terug',
          why: 'De goedkoopste manier om gesprekken korter te maken, is ze eerder beëindigen. Het cijfer wordt beter terwijl de service slechter wordt.',
        },
      ],
      parts: [
        {
          id: 'goodhart',
          title: 'De wet van Goodhart',
          model: { id: 'perf.behaviour.gaming.goodhart', after: 1 },
          teach: [
            'Gewone aandacht is wat anders dan druk. Komt er druk op een cijfer, dan gaan mensen zoeken naar de makkelijkste manier om het te laten bewegen, ook als het werk er niet beter van wordt. Dat heet gaming: spelen met het cijfer.\n\nBij de Amerikaanse bank Wells Fargo stonden medewerkers onder zware verkoopdoelen. Om die te halen en een bonus te krijgen openden ze rekeningen zonder toestemming van klanten. Een toezichthouder meldde in 2016 ongeveer twee miljoen rekeningen en creditcardaanvragen waarbij die toestemming mogelijk ontbrak.',
            'Econoom Charles Goodhart waarschuwde in 1975 dat een cijfer waarmee je gaat sturen, zich anders gaat gedragen. De bekende zin komt van antropoloog Marilyn Strathern (1997): “Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer.” Een maatstaf is het cijfer waarmee je iets meet. Dit heet de wet van Goodhart.',
          ],
          why: [
            'Het cijfer was een teken dat iets goed ging. Jaag je op het teken, dan kan dat los komen te staan van het werk.',
            'Vóór de druk hing het cijfer samen met goed werk. Die samenhang breekt als mensen het cijfer los gaan bewerken.',
          ],
          simpler: [
            'Denk aan een thermometer bij een zieke. Houd je hem tegen de verwarming, dan wijst hij koorts aan, maar je weet niets meer over de zieke. Zo gaat het met een cijfer dat iemand moet halen.',
            'Denk aan een leraar die leerlingen alleen op een toets voorbereidt. De score zegt dan vooral dat ze de toets kennen, niet dat ze het vak snappen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'forms',
          title: 'Hoe het gaat, en waarom',
          model: { id: 'perf.behaviour.gaming.forms', after: 1 },
          teach: [
            'Gaming ziet er vaak zo uit. Werk of fouten net buiten de gemeten periode schuiven. Of de krenten uit de pap halen (cherry-picking), de makkelijke klussen doen om een aantal te halen en de lastige laten liggen. Of stilletjes veranderen wat meetelt. Soms worden cijfers gewoon verzonnen.\n\nEen korte gesprekstijd haal je bijvoorbeeld door eerder op te hangen.',
            'Meestal zijn dit geen slechte mensen. Stel: je wordt op een getal afgerekend, je kunt het werk niet veranderen en vrijdag komt eraan. Dan is het getal laten kloppen een begrijpelijke uitweg.\n\nEen verkeerde prikkel (perverse incentive) is een beloning die het tegenovergestelde uitlokt van wat je wilde. Steve Kerr beschreef dat in 1975: A belonen terwijl je op B hoopt.',
          ],
          why: [
            'Elke vorm is goedkoper dan het werk echt verbeteren. Daarom komt die weg vaak het eerst in iemand op.',
            'Geef je de persoon de schuld, dan blijft het doel zoals het is. De volgende op die stoel doet waarschijnlijk hetzelfde.',
          ],
          simpler: [
            'Denk aan opruimen voor bezoek. Alles gaat snel in een kast. De kamer lijkt netjes, maar er is niets opgeruimd. Je hebt alleen verplaatst wat in het zicht lag.',
            'Denk aan een kind dat een ijsje krijgt voor een leeg bord. De spruitjes gaan naar de hond. Het kind is niet gemeen; de afspraak vraagt om een leeg bord, niet om eten.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Een netbeheerder koppelt een teambonus aan het aandeel storingen dat binnen 4 uur is verholpen. In één kwartaal gaat dat van 88% naar 97%. In hetzelfde kwartaal stijgt het aantal storingen dat binnen 30 dagen op hetzelfde adres terugkomt van 6 naar 14 per 100.\n\nHet vermoeden: de klok wordt stilgezet met een tijdelijke oplossing. De stroom is terug, de echte reparatie blijft liggen.\n\nDe netbeheerder met de teambonus: eerst controleren, niet beschuldigen. Je legt de storingen naast de vervolgorders (klussen om een reparatie af te maken) en vraagt de ploegen wat ze doen om de 4 uur te halen.\n\nDan pas het doel aanpassen: zet terugkerende storingen naast de 4 uur en stel voor de bonus van dat ene cijfer los te maken. Daarover beslissen de werkgever en HR, de personeelsafdeling. Dat het werk zelf ook kan lijden, staat in de les Meten om te leren of om te oordelen.',
            split: 'De netbeheerder met de teambonus:',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'signs',
          title: 'De waarschuwingstekens',
          teach: [
            'Gaming herken je doordat het cijfer beter wordt, maar weinig eromheen. Let op sprongen vlak voor een deadline, en op een gekoppeld cijfer dat de verkeerde kant op gaat: levering op tijd omhoog, klachten ook.\n\nLet ook op een ophoping net boven de grenswaarde, de lijn tussen rood en groen. In de verzonnen grafiek staat het aantal teamscores per klasse, met de grens op 90%. De staaf 88 telt de scores van 88 tot 90%. Net onder de grens staat bijna niets, net boven de grens veel.',
            'Vraag het daarna op de vloer, zonder verwijt: “Wat moet je doen om dit groen te krijgen?” En stel jezelf de vraag: “Als ik dit cijfer wilde halen zonder iets te verbeteren, hoe zou ik dat doen?”',
          ],
          why: [
            'Gewone resultaten liggen verspreid, ook rond een grens. Een gat eronder en een piek erboven wijst op sturen op de lijn zelf.',
            'Mensen die het werk doen, weten hoe het cijfer tot stand komt. Zonder verwijt vertellen ze het eerder.',
          ],
          simpler: [
            'Denk aan een lengte-eis bij een achtbaan. Staat bijna niemand er net onder en staan heel veel mensen er net boven, dan staan er mensen op hun tenen.',
            'Denk aan een monteur die uitlegt hoe de hersteltijd wordt genoteerd. Vraag je wie er sjoemelt, dan zwijgt hij. Vraag je hoe het gaat, dan legt hij het uit.',
          ],
          pictures: [{ id: 'perf.behaviour.gaming.bands', alt: 'Staven met het aantal teamscores per klasse: heel weinig net onder de grens van 90, een hoge staaf net erboven.' }],
          ask: ['r1', 'c2'],
        },
        {
          id: 'pair',
          title: 'Een tweede cijfer ernaast',
          teach: [
            'Zie je dat er gespeeld wordt, verander dan de maatstaf en zet er een tweede cijfer naast dat de bijwerking laat zien. Meet je snel herstellen? Tel dan ook wat binnen 30 dagen terugkomt. Meet je levering op tijd? Tel dan ook hoe vaak de beloofde datum is verschoven.',
            'Zo’n paar is niet waterdicht. Kijk daarom ook naar het werk zelf, en pas de definitie aan als je ziet hoe ermee gespeeld wordt. Stel ook voor om aan dat ene cijfer geen bonus te hangen.',
          ],
          why: [
            'Twee cijfers die aan elkaar trekken, maken het lastiger om het ene te halen ten koste van het andere.',
            'Wie een uitweg vindt, vindt na een tijd ook de volgende. Blijven kijken is goedkoper dan een maandenlang mooi cijfer.',
          ],
          simpler: [
            'Denk aan een weegschaal én een broekriem. Val je alleen af door niet te drinken, dan zegt de riem iets anders dan de weegschaal. Samen zijn ze moeilijker voor de gek te houden.',
            'Denk aan een nieuw slot. Het houdt veel tegen, maar niet alles. Je kijkt dus af en toe of de deur nog dicht zit.',
          ],
          ask: ['r2', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat cijfer is heel snel heel veel beter geworden. Wat moesten mensen doen om het groen te krijgen?”',
      recall: [
        {
          q: 'De Britse econoom Goodhart waarschuwde voor wat er gebeurt als mensen op één cijfer worden afgerekend. Welk voorbeeld past bij zijn waarschuwing?',
          options: ['Een team meet zijn fouten niet, dus niemand doet er iets aan', 'Verkopers bezoeken zomaar iemand, zodat hun aantal bezoeken stijgt', 'Een paar machines zorgen voor de meeste storingen in de fabriek', 'Een klus van twee dagen duurt een week, omdat daar tijd voor is'],
          answer: 'Verkopers bezoeken zomaar iemand, zodat hun aantal bezoeken stijgt',
          why: 'Het aantal bezoeken moest laten zien hoe goed er verkocht wordt. Zodra het een doel is, zegt het dat niet meer: het stijgt, terwijl er niets extra verkocht wordt. In de andere voorbeelden gaat er ook iets mis, maar laat het cijfer nog gewoon zien wat er gebeurt.',
        },
        {
          q: 'Een team wordt beoordeeld op een cijfer waarvoor een minimum geldt. Welk patroon waarschuwt dat mensen het cijfer bespelen?',
          options: ['Resultaten schommelen willekeurig rond het gemiddelde', 'Resultaten hopen zich op net boven de grens', 'Het cijfer verbetert langzaam over een paar maanden', 'Twee gekoppelde cijfers verbeteren samen'],
          answer: 'Resultaten hopen zich op net boven de grens',
          why: 'Echte resultaten liggen verspreid: soms ruim boven de grens, soms eronder. Halen opvallend veel mensen hem maar net, dan schuiven ze misschien werk naar de volgende week of ronden ze naar boven af. Een bewijs is het niet, dus kijk eerst hoe er geteld wordt.',
        },
        {
          q: 'Monteurs krijgen een bonus per afgeronde klus. Het aantal klussen stijgt, maar de lastige klussen blijven steeds langer liggen. Wat pakt de oorzaak aan?',
          options: ['De monteurs aanspreken op de klussen die blijven liggen', 'Een lastige klus zwaarder laten tellen dan een makkelijke', 'De bonus verhogen, zodat er meer klussen worden gedaan', 'De planner de lastige klussen bovenaan de lijst laten zetten'],
          answer: 'Een lastige klus zwaarder laten tellen dan een makkelijke',
          why: 'De monteurs doen precies wat de bonus beloont. Aanspreken of een lijst helpt even, maar elke makkelijke klus blijft meer geld waard. In Hanoi kreeg je in 1902 geld per rattenstaart, en al snel liepen er ratten zonder staart rond. Verander dus wat je telt, en houd bij wat blijft liggen.',
        },
        {
          q: 'Voordat er een bonus aan de hersteltijd hing, kwamen 6 van elke 100 verholpen storingen binnen 30 dagen op hetzelfde adres terug. Na de bonus waren dat er 14 van elke 100. Met hoeveel procentpunt steeg dit terugkeerpercentage?',
          number: 8,
          tolerance: 0.1,
          unit: 'procentpunt',
          hint: 'Let op wat er gevraagd wordt: procentpunten, niet procenten. Welke twee percentages zet je naast elkaar?',
          why: 'Van 6% naar 14% is een stijging van 14 − 6 = 8 procentpunt. (Relatief is dat een stijging van zo’n 133%, daarom zeg je “procentpunt” om duidelijk te zijn.)',
        },
      ],
      practice: [
        {
          q: 'Een leidinggevende krijgt als doel vijf veiligheidsrondes per week, rondgangen waarin je kijkt wat onveilig is. Wat is gaming?',
          options: ['Hij loopt er vier, omdat de vijfde in een drukke week niet lukt', 'Hij loopt er vijf en vindt daarbij meer problemen dan eerst', 'Hij vraagt om een lager doel, omdat hij de vijfde niet haalt', 'Hij loopt vijf rondjes in een kwartier en kijkt nergens echt'],
          answer: 'Hij loopt vijf rondjes in een kwartier en kijkt nergens echt',
          why: 'Het aantal klopt, maar het doel van de ronde, zien wat onveilig is, is weg. Vier lopen of een lager doel vragen is open, geen spel.',
        },
        {
          q: 'Welke van deze handelingen zijn gaming? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een lastige storing laten liggen om het aantal te halen', 'Een extra monteur inplannen om meer werk gedaan te krijgen', 'Een klacht boeken als “vraag”, zodat hij niet meetelt', 'Een order van de 31e op de 1e zetten, zodat de maand groen is', 'Een onderdeel bestellen dat de reparatie sneller maakt'],
          answers: ['Een lastige storing laten liggen om het aantal te halen', 'Een klacht boeken als “vraag”, zodat hij niet meetelt', 'Een order van de 31e op de 1e zetten, zodat de maand groen is'],
          why: 'Bij alle drie verandert het cijfer en niet het werk. Een extra monteur en een beter onderdeel verbeteren het werk zelf.',
        },
        {
          q: 'Een ploeg moet meldingen binnen 24 uur sluiten. Veel meldingen gaan net vóór de 24 uur dicht en bijna geen net erna. Wat doe je eerst?',
          options: ['Op de vloer vragen wat er gebeurt om de 24 uur te halen', 'De teamleider melden dat de ploeg met de tijden knoeit', 'De grens naar 30 uur verzetten, zodat de piek verdwijnt', 'Nog drie maanden wachten om te zien of het cijfer verandert'],
          answer: 'Op de vloer vragen wat er gebeurt om de 24 uur te halen',
          why: 'De piek is een aanwijzing, nog geen bewijs van knoeien. Eerst hoor je hoe de tijd tot stand komt.',
        },
        {
          q: 'Een tweede cijfer laat zien of mensen het eerste halen ten koste van iets anders. Welk tweede cijfer hoort bij welk doel?',
          kind: 'match',
          pairs: [
            ['Snel storingen herstellen', 'Hoe vaak de storing terugkomt'],
            ['Goedkoop inkopen', 'Stilstand door slecht geleverd materiaal'],
            ['Veel orders per uur', 'Aandeel verkeerd geleverde orders'],
          ],
          why: 'Elk tweede cijfer kijkt naar de makkelijkste manier om het eerste te halen zonder dat het werk beter wordt.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant meldt de inkoopmanager trots dat de gemiddelde inkoopprijzen dit jaar 8% lager zijn, precies haar bonusdoel. Jij hebt ook gezien dat het aantal lijnstops door te late of verkeerde onderdelen van een nieuwe, goedkopere leverancier steeg van 3 naar 11 per maand.',
        ask: 'Hoe breng je dit in het managementoverleg?',
        model: 'Eerst zou ik de besparing erkennen: 8% is echt geld. Dan leg ik de twee cijfers naast elkaar: “In dezelfde periode gingen de lijnstops door te late of verkeerde onderdelen van 3 naar 11 per maand. Ik wil graag weten wat die stops kosten, zodat we het totaal zien.” En ik zou voorstellen om in de doelen van inkoop de inkoopprijs te koppelen aan de leverbetrouwbaarheid van leveranciers.',
        rubric: [
          'Erkent het resultaat zonder iemand te beschuldigen',
          'Zet de bijwerking met data naast het cijfer',
          'Stelt voor de indicator te koppelen, zodat het systeem verandert',
        ],
        pushback: {
          lines: [
            'Lijnstops zijn het probleem van productie. Inkoop heeft precies gedaan wat er gevraagd werd.',
            'Je zet mijn afdeling te kijk waar het hele managementteam bij zit.',
          ],
          model: 'Je hebt gedaan wat het doel vroeg, en dat is nou juist het punt: het doel keek alleen naar de prijs. Ik geef inkoop niet de schuld; het systeem beloont één cijfer. Als we de lijnstops op geld zetten, zien we de totale kosten van de leverancierskeuze. Zullen we voor het volgende overleg samen die kosten uitrekenen, zodat jij het hele plaatje presenteert?',
          rubric: [
            'Erkent dat ze haar doel heeft gehaald en geen schuld heeft',
            'Herhaalt dat het probleem het eenzijdige doel is',
            'Stelt voor eerst samen de totale kosten uit te rekenen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden de wet van Goodhart uit, met één voorbeeld van hoe een KPI gegamed kan worden.',
      terms: [
        { term: 'Wet van Goodhart', def: 'Zodra je mensen afrekent op een cijfer, zegt dat cijfer steeds minder over hoe het echt gaat, want iedereen gaat op het cijfer sturen.' },
        { term: 'Gaming', def: 'Een cijfer laten bewegen op een manier die niet verbetert wat het moest laten zien.' },
        { term: 'Krenten uit de pap halen', def: 'De makkelijke gevallen doen om een aantal te halen, en de lastige laten liggen.' },
        { term: 'Verkeerde prikkel', def: 'Een beloning die gedrag uitlokt dat het tegenovergestelde is van wat bedoeld was.' },
        { term: 'Grenswaarde', def: 'De lijn tussen rood en groen bij een KPI; resultaten die zich net daarboven ophopen zijn een waarschuwing.' },
      ],
    },
    {
      id: 'perf.behaviour.campbell',
      gist: 'Hoe meer een cijfer voor belangrijke besluiten dient, hoe groter de druk het te vervalsen; houd cijfers waar je meer van wilt weg van beloning.',
      title: 'Meten om te leren of om te oordelen',
      pre: [
        {
          q: 'Een fabriek betaalt een teambonus voor elke maand zonder registreerbaar ongeval (een letsel dat ernstig genoeg is om wettelijk te registreren). Wat is het grootste risico?',
          options: ['Mensen nemen minder risico, dus de productie gaat trager', 'De bonus wordt een vast deel van het loon en verliest zijn werking', 'Teams gaan met elkaar concurreren in plaats van elkaar te helpen', 'Ongevallen worden niet meer gemeld, dus het cijfer flatteert'],
          answer: 'Ongevallen worden niet meer gemeld, dus het cijfer flatteert',
          why: 'De goedkoopste manier om de bonus te houden is ongevallen uit de registratie houden. Het cijfer verbetert; de risico’s blijven.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'Wat Campbell toevoegt',
          teach: [
            'Bij gaming verliest het cijfer zijn betekenis. Er kan iets ergers gebeuren: het werk zelf wordt slechter. Sociaal wetenschapper Donald T. Campbell beschreef dat in een artikel dat in 1979 verscheen: hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het bloot staat aan druk om het te vervalsen, en hoe meer het juist het werk verstoort dat het moest volgen. Hij schreef over cijfers van de overheid, zoals toetsscores en misdaadcijfers. Dat het in een bedrijf net zo werkt, is aannemelijk.',
            'Stel dat een leidinggevende wordt beoordeeld op het aantal gesloten klussen. Dan kunnen klussen half worden gedaan en snel gesloten. Het getal stijgt, en de machine staat later weer stil. Dit heet de wet van Campbell. Het is een patroon dat hij met voorbeelden onderbouwde, geen natuurwet.',
          ],
          why: [
            'Bij een belangrijk besluit staat er veel op het spel. Dan loont het om het werk aan te passen aan de telling.',
            'Een vervalst cijfer zou je nog kunnen corrigeren. Slecht uitgevoerd werk zit al in de machine of ligt bij de klant.',
          ],
          simpler: [
            'Denk aan een kok die wordt beoordeeld op hoe snel borden uitgaan. Hij kan de klok te vroeg stilzetten, maar ook halfgaar vlees opdienen. Met het eerste klopt alleen de tijd niet, met het tweede is het eten slecht.',
            'Denk aan een tuinman die per gemaaid grasveld betaald krijgt. Hij maait snel en slaat de randen over. Het aantal velden klopt, de tuin niet.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'safety',
          title: 'Veiligheid als voorbeeld',
          model: { id: 'perf.behaviour.campbell.safety', after: 1 },
          teach: [
            'Veiligheid laat het scherp zien. Een bonus voor maanden zonder ongeval kan mensen ertoe brengen letsel te verzwijgen of als EHBO-geval te noteren, dus als klein letsel buiten de ongevallenregistratie. De Amerikaanse toezichthouder OSHA waarschuwde in een memo uit 2012 dat beloningen die mensen van melden weerhouden, onder de Amerikaanse wet onrechtmatig kunnen zijn. In 2018 schreef OSHA erbij dat een beloning voor weinig ongevallen mag, zolang die het melden niet ontmoedigt.',
            'Ook een bijna-ongeval, een voorval waarbij iemand gewond had kunnen raken, wordt dan minder vaak gemeld. In de verzonnen grafiek dalen de registreerbare ongevallen en de gemelde bijna-ongevallen samen. Dat kan veiliger werk zijn, maar ook stilte. Vraag dus wat er gebeurt als iemand iets meldt. Een werkplek waar mensen problemen en bijna-ongevallen vroeg melden, heet een goede meldcultuur. Meer hierover staat in Veilig werken op de vloer en in het station (Veiligheidsindicatoren: LTIF, voorlopende indicatoren en de wet van Campbell).',
          ],
          why: [
            'De bonus beloont een laag aantal, niet veilig werken. Niet melden is de snelste manier om dat aantal laag te houden.',
            'Een bijna-ongeval is je vroege waarschuwing. Verdwijnt die, dan weet je pas iets als er echt iemand gewond raakt.',
          ],
          simpler: [
            'Denk aan een rookmelder die je uit ergernis loshaalt. Het is stil in huis, maar niet veiliger. Je hoort alleen niet meer wanneer er iets smeult.',
            'Denk aan een huis waar niemand meer zegt dat de trede loszit, omdat er dan gemopper volgt. De trede blijft los tot iemand valt.',
          ],
          pictures: [{ id: 'perf.behaviour.campbell.silence', alt: 'Twee lijnen over drie jaar: de registreerbare ongevallen dalen, en de gemelde bijna-ongevallen dalen mee.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'use',
          title: 'Leren of oordelen',
          model: { id: 'perf.behaviour.campbell.use', after: 0 },
          teach: [
            'Je kunt hetzelfde cijfer op twee manieren gebruiken; Robert Austin (1996) schreef daarover. Informatief meten is om het proces te leren kennen en te verbeteren. Motiverend meten is bedoeld om te sturen wat de gemeten mensen doen, bijvoorbeeld door ze te belonen of te straffen. Dekt een cijfer niet alles wat telt en stuur je er toch op, dan gaan mensen soms het cijfer dienen in plaats van het werk.',
            'Kies dus vóór de start welke toepassing een cijfer heeft, en zeg het hardop: “Dit is om te leren; niemand wordt hierop afgerekend.” Zeg het alleen als het klopt. Komt het cijfer later toch in een beoordeling, dan gelooft niemand je de volgende keer. Deskundigen zijn het er niet over eens of één cijfer beide toepassingen kan dienen. Twijfel je, houd het dan bij leren.',
          ],
          why: [
            'Hetzelfde getal vraagt iets anders van mensen. Om te leren wil je het slechte zien; om te oordelen willen zij het slechte verbergen.',
            'Mensen raden anders zelf waar het voor dient, en wie twijfelt, gaat uit van het ergste.',
          ],
          simpler: [
            'Denk aan een rijles en een rijexamen. In de les laat je je fouten zien om ervan te leren. Op het examen verberg je ze. Dezelfde auto, ander gedrag.',
            'Denk aan een dagboek. Weet je dat je baas het leest, dan schrijf je anders. Zeg dus eerlijk wie meeleest.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'away',
          title: 'Wat je niet beloont',
          teach: [
            'Sommige cijfers wil je juist hoger zien: gemelde bijna-ongevallen, fouten die het team zelf vond, problemen die iemand omhoog brengt. Hang je daar straf of bonus aan, dan leer je mensen iets anders dan je bedoelt. Bedank mensen voor het aantal in plaats van het te bestraffen. Dus: zijn het er veel, zeg dan dank je en mopper niet.',
            'Zet er ook geen ranglijst op. Teams kunnen dan om de score gaan melden, of juist zwijgen. Laat elk team zijn eigen verloop zien.\n\nZet naast het aantal ongevallen ook voorlopende cijfers. Die zeggen iets voordat er iemand gewond raakt, zoals gelopen veiligheidsrondes en afgeronde acties. Het aantal ongevallen loopt achter: dat zie je pas als het al mis is.',
          ],
          why: [
            'Zo’n cijfer is nieuws over problemen. Maak je dat nieuws duur voor de brenger, dan komt het niet meer.',
            'Een ranglijst maakt van een melding een prestatie tegenover anderen. Dan gaat het niet meer over wat er op de vloer gebeurt.',
          ],
          simpler: [
            'Denk aan een huisarts. Je wilt dat patiënten met klachten komen. Kost elk bezoek een preek, dan blijven ze thuis en zie je de ziekte te laat.',
            'Denk aan buren die bijhouden wie het vaakst een gaslucht meldt. De een belt om te winnen, de ander durft niet meer. Geen van beide helpt het huis.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een metaalbedrijf heeft bij de poort een bord dat de dagen zonder verzuimongeval telt, en een teambonus bij elke 100 dagen. In twee jaar daalden de registreerbare ongevallen van 9 naar 2 per jaar. In dezelfde periode stegen de EHBO-gevallen in het logboek van 30 naar 55, en daalden de gemelde bijna-ongevallen van 120 naar 40 per jaar. Het aantal mensen en uren bleef gelijk.',
            ask: 'Wat lees je in deze cijfers, en wat stel je voor?',
            reveal: 'Het patroon wijst eerder op stilte dan op veiligheid: stijgende EHBO-gevallen terwijl de registreerbare ongevallen dalen, wijzen op letsel dat lager wordt ingeschaald, en de daling in bijna-ongevallen op mensen die niet meer melden. Controleer een steekproef van EHBO-gevallen met de veiligheidskundige, en vraag mensen vertrouwelijk wat er gebeurt als ze iets melden.\n\nStel voor de bonus los te maken van het aantal ongevallen, teams te bedanken voor gemelde bijna-ongevallen, en voorlopende cijfers, zoals veiligheidsrondes en afgeronde acties, naast de ongevallen op het bord te zetten. Over de bonus beslissen de werkgever en HR.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Sinds de bonus waren onze veiligheidscijfers nog nooit zo goed. Gek genoeg voelt de vloer niet veiliger.”',
      recall: [
        {
          q: 'Een politieteam wordt beoordeeld op het aantal bekeuringen. Dat aantal zegt dan al snel minder over hoe veilig de buurt is. Wat gaat er waarschijnlijk nog meer mis?',
          options: ['Het kost te veel tijd om de bekeuringen te tellen', 'De cijfers van twee teams zijn niet te vergelijken', 'De beste agenten stappen over naar een ander team', 'Ook het politiewerk zelf wordt er slechter van'],
          answer: 'Ook het politiewerk zelf wordt er slechter van',
          why: 'Agenten gaan dan staan waar je makkelijk bonnen schrijft, en een inbraak moet wachten. Dan wordt het politiewerk zelf slechter, en daar heeft de buurt last van. De sociaal wetenschapper Campbell beschreef deze tweede schade.',
        },
        {
          q: 'Een fabriek meldde vorig jaar 120 bijna-ongevallen en dit jaar 40, met dezelfde mensen en uren. Met hoeveel procent daalde het aantal meldingen? Rond af op één cijfer achter de komma.',
          hint: 'Deel de daling door het aantal van vorig jaar, niet door dat van dit jaar.',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          why: '120 − 40 = 80 meldingen minder, en 80 ÷ 120 = 66,7%. Je deelt door het aantal van vorig jaar, want daar begon je. Pas op met juichen: misschien gebeurt er niet minder, maar durven mensen het niet meer te melden.',
        },
        {
          q: 'De onderzoeker Robert Austin vindt dat je een cijfer kunt gebruiken om van te leren, of om mensen mee te belonen en te straffen. Welke manager gebruikt het om van te leren?',
          options: ['Hij hangt een bonus aan het aantal storingen per ploeg', 'Hij maakt een ranglijst met het cijfer van iedere ploeg', 'Hij zoekt met de storingen uit waar de machine vastloopt', 'Hij roept een ploeg met veel storingen bij zich'],
          answer: 'Hij zoekt met de storingen uit waar de machine vastloopt',
          why: 'Hij zoekt uit hoe het werk loopt, en niemand heeft er last van als het cijfer slecht is. Dan blijven mensen eerlijk. Hangt er een bonus, een ranglijst of een gesprek aan, dan gaan ze het cijfer mooier maken. Austin noemt het eerste informatief meten.',
        },
        {
          q: 'Een bedrijf geeft teams een bonus op hun cijfers. Bij welk cijfer is dat het gevaarlijkst?',
          options: ['Het aantal stuks dat een team per dienst maakt', 'Het aantal bijna-ongevallen in een team', 'De energiekosten van een team per ton product', 'Het deel van de orders dat een team op tijd verzendt'],
          answer: 'Het aantal bijna-ongevallen in een team',
          why: 'Een bijna-ongeval zie je alleen als iemand het vertelt. Kost dat het team een bonus, dan zwijgt iedereen, en hoor je er pas van als er echt iemand gewond raakt. De andere drie cijfers komen uit metingen en niet uit wat iemand meldt.',
        },
      ],
      practice: [
        {
          q: 'Een callcentre beoordeelt medewerkers op het aantal afgehandelde gesprekken. Welke waarneming laat zien dat ook het werk zelf slechter is geworden?',
          options: ['Het aantal gesprekken per uur is in drie maanden flink gestegen', 'Medewerkers zeggen dat ze het cijfer niet eerlijk vinden', 'Klanten bellen vaker terug omdat hun vraag niet is opgelost', 'De teamleider bespreekt het cijfer nu wekelijks, niet maandelijks'],
          answer: 'Klanten bellen vaker terug omdat hun vraag niet is opgelost',
          why: 'Een hoger aantal kan ook beter werk zijn. Dat vragen onopgelost blijven, laat zien dat de dienst zelf achteruitgaat.',
        },
        {
          q: 'Sinds de ongevallenbonus dalen de ongevallen. Welke gegevens helpen je zien of het veiliger is of alleen stiller? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het aantal teams dat de bonus dit jaar kreeg', 'De EHBO-gevallen in dezelfde periode', 'Het aantal dagen dat het bord al op groen staat', 'De gemelde bijna-ongevallen in dezelfde periode', 'Wat mensen in vertrouwen vertellen over melden'],
          answers: ['De EHBO-gevallen in dezelfde periode', 'De gemelde bijna-ongevallen in dezelfde periode', 'Wat mensen in vertrouwen vertellen over melden'],
          why: 'Die drie laten zien of letsel en meldingen zijn verschoven. Bonussen en groene dagen volgen uit hetzelfde cijfer dat je wilt controleren.',
        },
        {
          kind: 'best',
          q: 'Teams vullen stilstandminuten in om oorzaken te vinden. HR wil hetzelfde cijfer in de beoordeling zetten. Wat is het beste advies?',
          options: ['Het cijfer in beide gebruiken en vooraf eerlijk zeggen dat het meetelt', 'Het invullen aan de teamleider overlaten, dan blijven de teams eerlijk', 'De minuten niet meer laten invullen tot HR iets anders heeft bedacht', 'Het cijfer voor leren houden en voor de beoordeling iets anders kiezen'],
          answer: 'Het cijfer voor leren houden en voor de beoordeling iets anders kiezen',
          close: 'Het cijfer in beide gebruiken en vooraf eerlijk zeggen dat het meetelt',
          why: 'Eerlijk zijn is goed, maar een beoordeling maakt het invullen verdacht. Dan verlies je de minuten die je nodig had om te leren.',
        },
        {
          q: 'Een bedrijf wil dat teams de fouten melden die ze zelf vinden, en gaat die meldingen tellen. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Spreek met de leiding af dat het aantal niet meetelt voor de beloning', 'Vertel de teams wat is afgesproken: het tellen is alleen om te leren', 'Bedank voor de meldingen die na die uitleg binnenkomen en doe er iets mee', 'Kijk na een paar weken of de teams, nu ze zien wat ermee gebeurt, blijven melden'],
          why: 'Eerst zorg je dat je belofte klopt, dan spreek je hem uit, dan maak je hem waar en pas dan kun je kijken of het werkt.',
        },
      ],
      situation: {
        scene: 'De concerndirecteur veiligheid van een verpakkingsbedrijf wil “dagen zonder ongeval” op elk teambord op de vloer, met een maandelijkse ranglijst van alle fabrieken. De plantmanager van één fabriek vraagt wat jij ervan vindt voordat hij haar antwoordt.',
        ask: 'Wat adviseer je hem?',
        model: 'Ik zou zeggen dat de bedoeling goed is, maar dat een ranglijst op ongevallen stilte uitlokt: fabrieken en teams gaan wedijveren in niet melden. Ik zou voorstellen dat hij ongevallen eerlijk aan het concern blijft rapporteren, maar op de teamborden voorlopende cijfers voorstelt, zoals gemelde bijna-ongevallen en afgeronde veiligheidsacties, zonder ranglijst. En aanbieden na drie maanden te laten zien wat de borden vertellen.',
        rubric: [
          'Steunt het doel en benoemt het risico van ondermelding',
          'Scheidt eerlijk rapporteren aan het concern van sturen op de vloer',
          'Stelt voorlopende veiligheidscijfers voor zonder ranglijst',
        ],
        pushback: {
          lines: [
            'Ze is een collega van mijn baas. Ik kan haar niet zomaar zeggen dat het idee van het concern fout is.',
            'Zonder ranglijst nemen fabrieken veiligheid niet serieus.',
          ],
          model: 'Je hoeft het niet fout te noemen; je kunt aanbieden een versie in jouw fabriek te testen. Meldingen en afgeronde acties op het bord, zonder ranglijst, en ongevallen gewoon eerlijk naar het concern. Na drie maanden laat je haar zien wat de borden je vertellen. Zal ik het voorstel van één pagina voor je schrijven?',
          rubric: [
            'Erkent de politieke positie waarin hij zit',
            'Biedt een alternatief voor de ranglijst dat laat zien dat veiligheid telt',
            'Biedt een proef als volgende stap waarbij niemand gezichtsverlies lijdt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden de wet van Campbell uit, met één voorbeeld uit de veiligheid in een fabriek.',
      terms: [
        { term: 'Wet van Campbell', def: 'Hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het wordt vervalst en hoe meer het het werk verstoort dat het volgt (Campbell, 1979).' },
        { term: 'Bijna-ongeval', def: 'Een voorval waarbij iemand gewond had kunnen raken maar dat niet gebeurde; een vroege waarschuwing die je gemeld wilt zien.' },
        { term: 'Informatief meten', def: 'Een cijfer gebruiken om te leren over het proces en het te verbeteren.' },
        { term: 'Motiverend meten', def: 'Een cijfer gebruiken om te sturen wat mensen doen, bijvoorbeeld met beloning of straf; kan vervorming uitlokken als de maatstaf onvolledig is.' },
        { term: 'Meldcultuur', def: 'Een werkplek waar mensen problemen en bijna-ongevallen vroeg melden omdat dat veilig en nuttig is.' },
      ],
    },
    {
      id: 'perf.behaviour.redesign',
      gist: 'Vraag de uitvoerders vooraf hoe het cijfer te omzeilen is, en begin met een proef met een einddatum en een stopregel.',
      title: 'Een cijfer invoeren dat niet ontspoort',
      pre: [
        {
          q: 'Over twee weken komt er een nieuw cijfer bij de planning: orders op de beloofde dag klaar. Wie vraag je het eerst hoe het te omzeilen is?',
          options: ['De manager die het doel heeft bedacht en het cijfer gaat bespreken', 'De planners en monteurs die zelf elke dag met de orders werken', 'De controller die straks elke maand het cijfer uit het systeem haalt', 'Een collega-consultant die zulke cijfers bij andere bedrijven zag'],
          answer: 'De planners en monteurs die zelf elke dag met de orders werken',
          why: 'Zij weten welke velden je kunt verzetten en wat in de praktijk niet wordt nagekeken. De anderen zien dat pas achteraf.',
        },
      ],
      parts: [
        {
          id: 'beat',
          title: 'Hoe zou jij dit omzeilen?',
          teach: [
            'Zelf bedenken hoe je een cijfer haalt zonder iets te verbeteren, helpt. De mensen die het werk doen, weten het beter. Vraag het hun vóór de start. Zij kennen de achterdeuren die jij niet ziet, zoals een datum die je in het systeem kunt verzetten.',
            'Vraag het zonder wantrouwen: “Stel dat dit cijfer vrijdag groen moet zijn en het lukt niet. Wat kun je dan doen?” Schrijf de antwoorden op, zonder namen. Dit is gangbaar advies; dat het gaming voorkomt, is niet bewezen. Je weet wel vooraf waar je moet kijken.',
          ],
          why: [
            'Achteraf zie je de uitweg pas als het cijfer al maanden misleidt. Vooraf kun je er nog iets tegenover zetten.',
            'Vraag je wie van plan is te sjoemelen, dan zwijgt iedereen. Vraag je wat er zou kunnen, dan is het een technische vraag.',
          ],
          simpler: [
            'Denk aan een nieuwe garderobe op een feest. Vraag de gasten hoe iemand er een jas uit kan halen, en je weet waar je moet staan.',
            'Denk aan een brandoefening. Je vraagt niet wie de boel wil aansteken, maar welke deur klemt. Iedereen wijst hem zo aan.',
          ],
          ask: ['r0'],
        },
        {
          id: 'beside',
          title: 'Wat je ernaast zet',
          model: { id: 'perf.behaviour.redesign.beside', after: 1 },
          teach: [
            'Kies uit de genoemde achterdeuren de een of twee die het meeste schade doen, en zet er iets tegenover. Een tweede cijfer laat de bijwerking zien, zoals het aantal orders waarvan de beloofde datum is verschoven.',
            'Niet alles past in een cijfer. Plan daarom ook een steekproef: elke week kijk je op de vloer bij een paar orders of het klopt met wat er staat. Spreek vooraf af wie dat doet en vertel het aan iedereen. Het is geen val.',
          ],
          why: [
            'Elk extra cijfer kost tijd en aandacht. Daarom kies je de uitwegen die echt pijn doen en laat je de rest liggen.',
            'Half werk dat als klaar in het systeem staat, ziet geen enkel rapport. Dat zie je alleen door te gaan kijken.',
          ],
          simpler: [
            'Denk aan een bakker die broden telt. Hij proeft er ook af en toe een, want de teller weet niet of het brood gaar is.',
            'Denk aan een controle op de trein. Je kondigt aan dat er soms gekeken wordt. Dat is geen val, maar maakt de afspraak geloofwaardig.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'trial',
          title: 'De proef en de stopregel',
          teach: [
            'Voer een cijfer niet in voor altijd. Begin met een proef bij één team, met een einddatum waarop je samen beslist: houden, aanpassen of stoppen. Zo kan iemand zeggen dat het niet werkt zonder gezichtsverlies.',
            'Spreek ook een stopregel af: wanneer stop je eerder? Maak die waarneembaar en vooraf bekend, zoals: “Verschuift meer dan een op de tien orders van datum, dan stoppen we en passen we aan.” Noem ook wie dat besluit neemt.',
          ],
          why: [
            'Een cijfer dat eenmaal op het bord staat, haalt niemand graag weg. Met een datum wordt dat een gewone afspraak.',
            'Zonder grens vooraf vind je achteraf altijd wel een reden om nog even door te gaan.',
          ],
          simpler: [
            'Denk aan een nieuwe route naar het werk. Je probeert hem twee weken en spreekt af wanneer je eerder omkeert, bijvoorbeeld als je twee keer te laat komt.',
            'Denk aan een proefperiode bij een abonnement. Je weet op welke dag je kiest, en je kunt er dan zonder ruzie weer vanaf.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'bent',
          title: 'Als cijfers niet kloppen',
          teach: [
            'Zie je gevaar, meld het dan direct bij de leidinggevende op de vloer en zeg dat je dat doet.\n\nKloppen cijfers niet, kijk dan eerst of het een vergissing is: een andere definitie, een verkeerde datum, een dubbele telling. Zie je tekenen van fraude, vertel dan alleen je eigen projectleider wat je zag of hoorde. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan. Meer hierover staat in de les Wat doe je met wat je hoort?',
            'Zijn die tekenen er niet, vraag dan de persoon die het invulde wat er gebeurde. Zeg vooraf dat je het niet voor jezelf kunt houden. Ga daarna naar de eigenaar van het cijfer. Spreek dan af wat er aan het cijfer verandert. Deze volgorde is vakwijsheid, geen bewezen methode. Hoe je corrigeert, staat in de les Wie mag een cijfer aanpassen?',
          ],
          why: [
            'Een verschil is vaak onschuldig. Kom je met een beschuldiging die niet klopt, dan is het vertrouwen weg.',
            'Zo krijgt iemand de kans het uit te leggen en weet hij vooraf waar hij aan toe is. Dat is eerlijker dan achter zijn rug om.',
          ],
          simpler: [
            'Denk aan een kassa die niet klopt. Eerst tel je na. Pas daarna vraag je je collega wat er gebeurde, en je zegt dat de chef het ook hoort.',
            'Denk aan een buurman wiens heg over je tuin hangt. Je meet eerst, dan bel je aan, en je zegt erbij dat je het ook met de verhuurder bespreekt.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'page',
          title: 'Het plan op één pagina',
          model: { id: 'perf.behaviour.redesign.page', after: 0 },
          teach: [
            'Zet het plan op één pagina, zodat het team ziet wat er komt en kan tegenspreken. Vijf regels, met per regel wat erin staat:\n\nHet cijfer: wat je telt.\nHet tweede cijfer: welke bijwerking het laat zien.\nDe steekproef: wie wat nakijkt.\nDe einddatum: wanneer je beslist.\nDe stopregel: wanneer je eerder stopt.\n\nOp de einddatum leg je de pagina erbij en kies je: houden, aanpassen of stoppen. Is het tweede cijfer slechter geworden, dan weet je niet of het werk beter is.',
          ],
          why: [
            'Wat in één pagina past, leest iedereen. Wat in een rapport staat, leest vooral de schrijver.',
          ],
          simpler: [
            'Denk aan een recept op een kaartje. Wie kookt, ziet in één keer wat erin gaat, hoe lang het duurt en wanneer het van het vuur moet.',
          ],
          pictures: [{ id: 'perf.behaviour.redesign.plan', alt: 'Tabel met de vijf regels van het proefplan: cijfer, tweede cijfer, steekproef, einddatum en stopregel.' }],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een werkplaats wil het aandeel onderhoudsorders dat op de beloofde dag klaar is op het bord. Monteurs noemden twee achterdeuren: de beloofde datum verzetten, en een klus gereedmelden terwijl er nog iets na moet. Eén ploeg wil meedoen.',
            ask: 'Vul de vijf regels van het plan in.',
            reveal: '• Het cijfer: aandeel orders klaar op de eerst beloofde dag.\n• Het tweede cijfer: aantal verschoven datums.\n• De steekproef: elke week loopt de teamleider vijf gereed gemelde klussen na.\n• De einddatum: over zes weken, en de ploeg beslist mee.\n• De stopregel: stoppen en aanpassen als meer dan een op de tien datums verschuift; de werkplaatschef beslist.\n\nSchrijf erbij wat de monteurs noemden, zonder namen.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Voordat we dit ophangen: hoe zou jij het groen krijgen als het niet lukt?”',
      recall: [
        {
          q: 'Voor de start van een proef vraag je planners hoe ze het nieuwe cijfer, orders klaar op de beloofde dag, zouden kunnen omzeilen. Eén zegt: “Dan zet ik die datum gewoon een week later.” De teamleider wil hem erop aanspreken. Wat doe je?',
          options: ['Hem uitleggen dat dit niet mag en dat het systeem het straks vastlegt', 'De proef afblazen, omdat het cijfer blijkbaar makkelijk te omzeilen is', 'Het antwoord opschrijven en de datumwijzigingen in de proef volgen', 'De teamleider vragen de antwoorden voortaan zelf met naam te verzamelen'],
          answer: 'Het antwoord opschrijven en de datumwijzigingen in de proef volgen',
          why: 'Dit is het antwoord waar je om vroeg. Spreek je hem erop aan, dan vertelt niemand meer hoe het cijfer te omzeilen is.',
        },
        {
          q: 'Monteurs krijgen straks een cijfer voor het aantal klussen dat ze gereedmelden. Ze vertellen je hoe je dat kunt omzeilen: een half afgemaakte klus toch als klaar melden. Welke controle laat dat het snelst zien?',
          options: ['Elke week een paar gereed gemelde orders op de vloer nakijken', 'Elke maand het totaal aantal gereed gemelde orders vergelijken met vorig jaar', 'De ploeg zelf laten melden wanneer een order nog niet af is', 'Het doel voor gereed gemelde orders een stuk lager zetten'],
          answer: 'Elke week een paar gereed gemelde orders op de vloer nakijken',
          why: 'Half werk dat klaar heet, is in het systeem niet te zien. Kijken op de vloer laat het zien; totalen en eigen meldingen niet.',
        },
        {
          kind: 'best',
          q: 'Een manager wil het nieuwe cijfer meteen bij vijf ploegen invoeren, want een proef kost tijd. Wat is het beste voorstel?',
          options: ['Vijf ploegen meteen, met een stopregel voor als het misgaat', 'Vijf ploegen meteen, en over een jaar kijken wat er gebeurde', 'Eén ploeg proberen tot de cijfers goed genoeg zijn voor de rest', 'Eén ploeg, zes weken, met een einddatum en een stopregel'],
          answer: 'Eén ploeg, zes weken, met een einddatum en een stopregel',
          close: 'Vijf ploegen meteen, met een stopregel voor als het misgaat',
          why: 'Een stopregel helpt, maar bij vijf ploegen tegelijk slijten de uitwegen overal in. “Tot het goed genoeg is” heeft geen moment van beslissen.',
        },
        {
          q: 'Een teamleider zette bij zes orders een eerdere gereeddatum dan in het logboek staat. Een systeemfout is het niet, een vergissing kan nog, en er hangt geen geld of veiligheid aan. Wat doe je eerst?',
          options: ['Hem vragen wat er gebeurde en zeggen dat je het niet kunt verzwijgen', 'De plantmanager de zes orders mailen voordat je de teamleider spreekt', 'De zes datums zelf terugzetten en het daarna met niemand meer hebben', 'Hem beloven dat het tussen jullie blijft als het cijfer voortaan klopt'],
          answer: 'Hem vragen wat er gebeurde en zeggen dat je het niet kunt verzwijgen',
          why: 'Zonder tekenen van fraude of gevaar krijgt de invuller eerst de kans, en hij weet meteen dat het niet tussen jullie blijft.',
        },
        {
          kind: 'best',
          q: 'Een ploeg testte zes weken een nieuw cijfer, orders klaar op de beloofde dag. Het cijfer steeg, maar die datum is twee keer zo vaak verschoven als eerst. De proef is nu afgelopen. Wat is het beste voorstel?',
          options: ['Invoeren bij de andere ploegen, want het cijfer is omhoog zoals bedoeld', 'Invoeren bij de andere ploegen en het schuiven van datums later apart aanpakken', 'Aanpassen en nog een proef draaien, en eerst het verschuiven regelen', 'De cijfers bij de planning schrappen, want men omzeilt ze toch'],
          answer: 'Aanpassen en nog een proef draaien, en eerst het verschuiven regelen',
          close: 'Invoeren bij de andere ploegen en het schuiven van datums later apart aanpakken',
          why: 'Het cijfer steeg deels door schuiven, dus je weet niet of het werk beter is. Invoeren maakt die uitweg gewoon.',
        },
      ],
      practice: [
        {
          q: 'Voor drie nieuwe cijfers weet je al hoe mensen ze kunnen omzeilen. Koppel elke truc aan de controle die hem laat zien.',
          kind: 'match',
          pairs: [
            ['Datum later zetten', 'Aantal verschoven datums'],
            ['Half werk gereedmelden', 'Steekproef op de vloer'],
            ['Een grote order opsplitsen', 'Aantal orderregels tellen'],
          ],
          why: 'Elke controle kijkt precies naar de truc die je verwacht.',
        },
        {
          q: 'Je test een nieuw cijfer en spreekt een stopregel af, om eerder te stoppen als het misgaat. Wat moet er geregeld zijn om die regel te kunnen gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Wie het besluit neemt', 'Bij welke waarneming je stopt', 'Een oproep om het cijfer eerlijk in te vullen', 'Een hoger doel voor de weken daarna', 'Dat iedereen het vooraf weet'],
          answers: ['Wie het besluit neemt', 'Bij welke waarneming je stopt', 'Dat iedereen het vooraf weet'],
          why: 'Zonder waarneming, beslisser en bekendheid vooraf wordt stoppen een discussie achteraf. Een oproep of een hoger doel beslist niets.',
        },
        {
          q: 'Je vindt cijfers die niet kloppen. Niets wijst op fraude of gevaar. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Kijk of een andere definitie of dubbele telling het verklaart', 'Blijkt het geen telfout, vraag de invuller dan wat er gebeurde', 'Vertel de eigenaar van het cijfer wat de invuller zei', 'Spreek met die eigenaar af wat er aan het cijfer verandert'],
          why: 'Eerst uitsluiten dat het onschuldig is, dan de invuller horen, dan naar wie het cijfer van is, en pas dan veranderen.',
        },
      ],
      situation: {
        scene: 'Een plantmanager wil maandag een nieuw cijfer op het bord: “first time right”, het deel van de producten dat zonder herstelwerk klaar is. Hij vraagt of dat zo kan.',
        ask: 'Wat antwoord je?',
        model: 'Ik zou zeggen: ja, als proef bij één ploeg. Eerst vraag ik de mensen aan de lijn hoe het te omzeilen is. Dan zetten we er een tweede cijfer en een steekproef naast, spreken een einddatum en een stopregel af en zetten dat op één pagina. Dat kost deze week een uur of twee.',
        rubric: [
          'Zegt ja op het cijfer, maar als proef met grenzen',
          'Vraagt de uitvoerders vooraf hoe het te omzeilen is',
          'Noemt een tweede cijfer of steekproef, een einddatum en een stopregel',
        ],
        pushback: {
          lines: [
            'Dat duurt te lang. Maandag wil ik het op het bord.',
            'Als je het team vraagt hoe ze kunnen sjoemelen, breng je ze op ideeën.',
          ],
          model: 'Maandag kan, als proef bij één ploeg. De achterdeuren kennen ze al, of ze vinden ze snel genoeg. Vragen wij ernaar, dan horen wij ze ook en kunnen we er iets tegenover zetten. Geef me vóór de start een halfuur met twee operators. Levert het niets op, dan ben je een halfuur kwijt.',
          rubric: [
            'Komt tegemoet aan de datum zonder de proef los te laten',
            'Legt uit dat de uitvoerders de uitwegen al kennen',
            'Vraagt om een klein, concreet moment',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een nieuw cijfer invoert met een proef, een einddatum en een stopregel.',
      terms: [
        { term: 'Achterdeur', def: 'Een manier om het cijfer te halen zonder dat het werk beter wordt.' },
        { term: 'Steekproef', def: 'Een klein aantal gevallen dat je zelf naloopt om te zien of het cijfer klopt.' },
        { term: 'Stopregel', def: 'Een vooraf afgesproken waarneming waarbij je de proef eerder stopt.' },
        { term: 'Eigenaar van het cijfer', def: 'De persoon die verantwoordelijk is voor wat het cijfer telt en ermee gebeurt.' },
      ],
    },
  ],
};

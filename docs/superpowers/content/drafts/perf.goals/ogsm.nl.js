// perf.goals (Nederlands, concept): onderwerp G3 OGSM op één pagina (`ogsm`), vier niveaus, bewijsniveau C.
// Niveaus: Basis (onepage) leert de vier onderdelen op één ingevulde pagina. Werkkennis (ogsmrun) vult een pagina in met een klant en brengt hem een niveau lager. Gevorderd (ogsmfit) kiest of een OGSM past en toetst de pagina aan goal-setting theorie. Expert (ogsmtest) vindt waar one-pagers stuklopen en zegt eerlijk wat het bewijs is.
export default {
  lessons: [
    // Basis. Voegt toe (vanaf nul): wat O, G, S en M zijn, strategie als kiezen, een ingevulde verzonnen fabriekspagina, de bewijsnoot. Recall r0 t/m r3.
    {
      id: 'perf.goals.onepage',
      gist: 'Een OGSM zet een plan op één pagina: een doel in woorden, doelen in cijfers, gekozen strategieën en maatstaven erbij.',
      title: 'Wat O, G, S en M zijn',
      pre: [
        {
          q: 'Een pagina heeft vier kopjes: Objective, Goals, Strategies en Measures. Wat hoort onder Goals?',
          options: ['Een zin over waar de fabriek wil staan', 'Cijfers die tonen of dat ook is bereikt', 'De keuzes over hoe de fabriek daar komt', 'De acties, met een naam en een datum erbij'],
          answer: 'Cijfers die tonen of dat ook is bereikt',
          why: 'De Objective zegt het in woorden. De Goals maken er cijfers van die je kunt controleren.',
        },
      ],
      parts: [
        {
          id: 'letters',
          title: 'Vier letters, één pagina',
          teach: [
            'OGSM, in het onderwerp Doelen door de organisatie in één regel genoemd, is een plan op één pagina. O is de Objective, G de Goals, S de Strategies en M de Measures. Samen beantwoorden ze vier vragen: wat willen we, hoe weten we het, welke weg nemen we en wie doet wat?',
            'OGSM is een praktijkmethode, en waar het vandaan komt is onduidelijk: bronnen noemen sturen op doelstellingen (MBO), Japanse autofabrikanten en Procter & Gamble. De Nederlandse auteurs van Businessplan op 1 A4 (2012) herleiden het tot MBO. Wij vonden geen collegiaal getoetst onderzoek naar OGSM zelf. Gebruik het als werkwijze, niet als bewezen recept.',
          ],
          why: [
            'Een lang plan wordt zelden herlezen. Eén pagina dwingt de schrijvers te beslissen wat ertoe doet en laat een team het hele plan in één keer zien.',
            'Klanten kunnen OGSM als bewezen presenteren. Weet je waar de steun vandaan komt, dan gebruik je de pagina zonder meer te beloven dan je kunt laten zien.',
          ],
          simpler: [
            'Denk aan een vakantie op één velletje. Waar je wilt zijn, hoe je weet dat je er bent, welke route je neemt en wie wat boekt.',
            'Denk aan een geliefd familierecept. Velen koken het en vinden het lekker, maar niemand heeft het ooit vergeleken met andere recepten.',
          ],
          ask: ['r0'],
        },
        {
          id: 'words',
          title: 'Eerst woorden, dan cijfers',
          teach: [
            'De Objective staat in woorden. Hij zegt waar je aan het eind van een periode wilt staan, ambitieus maar haalbaar. Ga na of de betrokkenen met elk woord hetzelfde bedoelen, zoals “betrouwbaar”.',
            'Goals zijn de Objective in cijfers: aan het eind laten ze zien of die is bereikt. De auteurs vragen SMART-doelen, met de A van acceptabel en de R van resultaatgericht.',
          ],
          why: [
            'Woorden geven richting en kunnen mensen raken. Maar twee lezers kunnen allebei denken dat het gelukt is, dus woorden alleen beslissen dat niet.',
            'Een cijfer met een datum houdt de discussie aan het eind kort. Zonder dat kun je elk resultaat vooruitgang noemen.',
          ],
          simpler: [
            'Denk aan de wens voor een “gezellig huis”. De een bedoelt warm, de ander opgeruimd. Zeg eerst wat je bedoelt voor je iets gaat kopen.',
            'Denk aan fit willen worden. “Fit” is de wens. Voor de zomer een vaste afstand in een vaste tijd lopen vertelt je of je er bent.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'choose',
          title: 'Strategie is kiezen',
          teach: [
            'Een Strategy is een keuze over hoe je de Objective en de Goals bereikt. De auteurs adviseren er hooguit vijf.\n\nHun toets: is er geen serieus alternatief, dan is het geen goede strategie. “Goede kwaliteit leveren” zakt, want niemand kiest slechte kwaliteit. “Eerst twee machines stabiel krijgen, dan pas een derde kopen” slaagt.',
          ],
          why: [
            'Mensen, geld en tijd zijn beperkt. Een route noemen betekent een andere laten liggen, en dat zegt een team waar het zijn uren niet aan besteedt.',
          ],
          simpler: [
            'Denk aan sparen voor een reis. “Verstandig met geld omgaan” sluit niets uit. “Thuis koken in plaats van uit eten” is een keuze die je kunt volgen of breken.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'page',
          model: { id: 'perf.goals.onepage.page', after: 0 },
          title: 'Een ingevulde pagina',
          teach: [
            'Measures hebben twee kanten. Het actieplan zegt wie wat doet en wanneer. Het dashboard bevat cijfers die onderweg tonen of elke Strategy op koers ligt. Alle vier de delen moeten op één A4 passen.\n\nDe pagina hieronder is verzonnen, voor een fabriek die metalen behuizingen maakt.',
          ],
          why: [
            'Acties alleen tonen dat mensen bezig waren. Een dashboardcijfer ernaast toont of de gekozen route werkt, terwijl je nog kunt bijsturen.',
          ],
          simpler: [
            'Denk aan afvallen. Het plan zegt wie boodschappen doet en wanneer je wandelt. De weegschaal en de stappenteller vertellen onderweg of het helpt.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld.\n\nObjective: eind volgend jaar kiezen klanten ons omdat we leveren wat we beloven.\n\nGoals: orders op de beloofde dag van 82% naar 92% in december volgend jaar. Klachten over levering van 30 naar 15 per maand in december volgend jaar.\n\nStrategie 1: de twee knelpuntmachines stabiel krijgen voor we een derde kopen. Strategie 2: alleen datums beloven uit de echte planning.\n\nDashboard bij strategie 1: uren ongeplande stilstand per week. Bij strategie 2: deel van de beloofde datums dat uit de planning komt.\n\nActie bij strategie 1: de onderhoudsleider pakt voor maart de meest voorkomende storing aan.\n\nActie bij strategie 2: de planningsleider geeft vanaf 1 februari alleen datums uit de planning.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “We hebben een OGSM. Welke van deze regels heb je echt gekozen?”',
      recall: [
        {
          q: 'OGSM is een jaarplan op één pagina met vier delen, een per letter. Welke vraag beantwoordt het deel S?',
          options: ['Hoe weten we dat we er zijn?', 'Welke weg kiezen we om er te komen?', 'Wie doet wat, en voor welke datum?', 'Wat willen we uiteindelijk bereiken?'],
          answer: 'Welke weg kiezen we om er te komen?',
          why: 'O zegt wat we willen, G hoe we het weten, S welke weg we nemen en M wie wat doet.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een jaarplan op één pagina begint met de Objective: waar de fabriek heen wil, in woorden. Welke regel is daarvoor het beste?',
          kind: 'best',
          options: ['In december 92% van de orders op de beloofde dag leveren', 'De leverancier zijn waar klanten altijd op kunnen rekenen', 'Een nieuwe machine kopen en de operators erop opleiden', 'Ons dagelijks werk blijven doen zo goed als het ons lukt'],
          answer: 'De leverancier zijn waar klanten altijd op kunnen rekenen',
          close: 'In december 92% van de orders op de beloofde dag leveren',
          why: 'De Objective geeft de richting in woorden. Het percentage is nuttig, maar hoort onder Goals.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan op één pagina (OGSM) kiest een Strategy de route naar het doel. Welke regel is zo’n keuze?',
          options: ['Zorgen dat we aan onze klanten goede kwaliteit leveren', 'Orders op tijd van 82% naar 92% brengen voor december', 'Winnen met betrouwbaar leveren, niet met lagere prijs', 'Op maandagochtend om acht uur het planningsoverleg houden'],
          answer: 'Winnen met betrouwbaar leveren, niet met lagere prijs',
          why: 'Ze kiest de ene route boven een andere die een verstandig bedrijf ook zou kunnen nemen.',
        },
        {
          q: 'Een jaarplan op één pagina (OGSM) heeft vier delen. Koppel elk deel aan wat erin staat.',
          kind: 'match',
          pairs: [
            ['Objective', 'Waar we willen staan, in woorden'],
            ['Goals', 'Cijfers die aantonen dat we er zijn'],
            ['Strategies', 'De wegen die we boven andere kiezen'],
            ['Measures', 'Wie wanneer handelt en wat we volgen'],
          ],
          why: 'Van boven naar beneden gaat de pagina van een wens naar werk met een naam erop.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan op één pagina staan onder “Goals” de cijfers waaraan je ziet of het doel gehaald is. Welke regels kunnen daar staan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Uitval van 5% naar 3% van de delen voor december', 'Een training starten voor de operators', 'Klachten van 30 naar 15 per maand voor juni', 'De betrouwbaarste fabriek van de regio zijn', 'De levering verbeteren zo veel als we maar kunnen'],
          answers: ['Uitval van 5% naar 3% van de delen voor december', 'Klachten van 30 naar 15 per maand voor juni'],
          why: 'Een Goal heeft een cijfer en een datum. De andere zijn een richting, een actie en een wens.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan staat bij de gekozen routes (Strategies) “veilig werken”. De auteurs toetsen elke route op een echte keuze. Waarom zakt deze?',
          options: ['Er staat geen cijfer bij, dus kan het niet op de pagina', 'Niemand zou het tegendeel kiezen, dus ze kiest niets', 'Veiligheid volg je elke dag en hoort daarom niet op de pagina', 'Ze is te kort om de operators te zeggen wat ze moeten doen'],
          answer: 'Niemand zou het tegendeel kiezen, dus ze kiest niets',
          why: 'Een route kiest iets boven een ander. Geen verstandig bedrijf kiest “onveilig werken”, dus valt hier niets te kiezen. Een cijfer hoeft een route niet, en veiligheid mag best op de pagina als er een keuze bij staat.',
        },
        {
          q: 'OGSM is een jaarplan op één pagina: eerst het doel in woorden (O), dan de cijfers (G), de gekozen routes (S) en de acties (M). Zet de regels in die volgorde.',
          kind: 'order',
          items: ['De leverancier zijn die klanten vertrouwen', 'Orders op tijd van 82% naar 92% voor december', 'Twee machines stabiel krijgen vóór er een derde bij komt', 'Onderhoudsleider pakt voor maart de grootste storing aan'],
          why: 'Richting, bewijs, route en dan wie handelt.',
        },
      ],
      situation: {
        scene: 'Een fabrieksmanager van een onderdelenmaker laat je zijn pagina zien. Objective: “Nummer één zijn”. Goals: “Groei” en “Kwaliteit”. Onder Strategies staan elf lopende projecten. Hij vraagt: “Goede pagina, toch?”',
        ask: 'Wat zeg je, en waar begin je?',
        model: 'Ik zou zeggen dat het een goed begin is dat alles op één pagina staat, en bovenaan beginnen. Nummer één in wat, en voor wie? Dan maken we van die zin een paar cijfers met een datum. Daarna sorteren we de elf projecten: welke routes hebben we echt gekozen, en welke projecten dienen er geen?',
        rubric: [
          'Vraagt wat de woorden in de Objective betekenen',
          'Wil Goals als cijfers met een datum',
          'Scheidt gekozen routes van een lijst projecten',
        ],
        pushback: {
          lines: [
            'Alle elf projecten zijn belangrijk. Ik kan er geen minder belangrijk noemen.',
            'Cijfers beperken ons. De ambitie is groter dan een percentage.',
          ],
          model: 'Ik snap het, elk project is om een reden gestart. Een route kiezen stopt de andere morgen niet, het laat zien waar je beste mensen eerst heen gaan. En het cijfer vervangt de ambitie niet, het vertelt ons in december of we dichterbij zijn. Zullen we het met twee projecten proberen en kijken welk Goal ze bewegen?',
          rubric: [
            'Erkent waarom de projecten en de ambitie bestaan',
            'Legt uit wat kiezen en cijfers toevoegen',
            'Biedt een kleine eerste stap aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat de vier delen van een OGSM zijn, met een fabriek als voorbeeld.',
      terms: [
        { term: 'OGSM', def: 'Een plan op één pagina: Objective, Goals, Strategies en Measures.' },
        { term: 'Strategy', def: 'Een gekozen route naar de Objective, waar ook een andere route mogelijk was.' },
        { term: 'Dashboard', def: 'In OGSM de cijfers die tonen of elke Strategy op koers ligt.' },
      ],
    },
    // Werkkennis. Voegt toe: een pagina met een klant opbouwen: van de woorden van de Objective naar Goals, strategieën kiezen en laten vallen, een dashboardcijfer per strategie, het actieplan en een niveau lager. Recall r0 t/m r4.
    {
      id: 'perf.goals.ogsmrun',
      gist: 'Bouw de pagina vanaf de Objective, kies weinig strategieën, geef elk een cijfer en acties met een naam, en ga een niveau lager.',
      title: 'Een OGSM invullen met de klant',
      pre: [
        {
          q: 'Een team maakt een jaarplan op één pagina en begint met alle lopende projecten op een rij te zetten. Wat is het grootste risico?',
          options: ['De pagina krijgt te weinig tekst om te snappen', 'Het plan beschrijft het werk van nu, niet het doel', 'Het team stelt zijn doelen veel te hoog om te halen', 'De projecten passen niet met budget op één pagina'],
          answer: 'Het plan beschrijft het werk van nu, niet het doel',
          why: 'Begin bij waar je wilt staan. Vraag daarna welk werk je daar brengt.',
        },
      ],
      parts: [
        {
          id: 'goals',
          title: 'Van O naar G',
          teach: [
            'Begin bij het einde, niet bij de actielijst. Neem de Objective woord voor woord en vraag: hoe zouden we dat zien? “Klanten rekenen op onze levering” kan blijken uit orders op de beloofde dag en uit klachten.\n\nOns advies: houd twee tot vier Goals, elk met het niveau nu, het niveau dat je wilt en een datum.',
          ],
          why: [
            'Een actielijst beschrijft wat mensen al doen. Terugredeneren vanaf het doel laat zien wat ontbreekt en wat niets toevoegt.',
          ],
          simpler: [
            'Denk aan een feest plannen. Begin je bij wat in de kast staat, dan wordt het een maaltijd van restjes. Begin bij wat de gasten moeten beleven.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'strategies',
          title: 'De strategieën kiezen',
          teach: [
            'Verzamel eerst veel mogelijke routes en kies dan. De auteurs houden vijf als bovengrens aan; wij zouden op drie mikken.\n\nSchrijf ook op wat je liet vallen. Een “nee”-lijst, zoals “geen derde machine dit jaar”, laat het team zien dat er gekozen is en scheelt volgende maand de ruzie.',
          ],
          why: [
            'Een route die je liet vallen maar nooit noemde, komt vaak terug als zijproject. Door haar te noemen kunnen mensen nu bezwaar maken, aan tafel.',
          ],
          simpler: [
            'Denk aan één koffer inpakken. Je legt alles op bed en beslist wat thuisblijft. Als je het hardop zegt, stopt niemand het er stiekem weer in.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'number',
          title: 'Een cijfer per strategie',
          teach: [
            'Geef elke Strategy minstens één eigen dashboardcijfer. Kies er een dat eerder beweegt dan het Goal, zodat je vroeg weet of de route werkt. Zo’n voorlopend cijfer kiezen leer je in de les Een voorlopend cijfer vinden van de module Indicatoren die sturen.\n\nVind je geen cijfer, dan is de Strategy waarschijnlijk nog te vaag.',
          ],
          why: [
            'Een Goal zoals klachten per jaar reageert laat. Een cijfer dicht bij de Strategy vertelt het binnen weken, als bijsturen nog goedkoop is.',
          ],
          simpler: [
            'Denk aan een taart bakken. Pas de afgebakken taart vertelt het, en dat is te laat. De oventemperatuur vertelt nu of het gaat zoals bedoeld.',
          ],
          ask: ['r2'],
        },
        {
          id: 'actions',
          title: 'Het actieplan eronder',
          teach: [
            'Zet onder elke Strategy het actieplan: wat, wie en voor wanneer. Ons advies is één naam per actie, geen afdeling.\n\nStel bij elk overleg twee vragen. Is de actie gedaan? Is het dashboardcijfer bewogen? Gedaan maar geen beweging: kijk opnieuw naar de actie of de Strategy.',
          ],
          why: [
            'Bij een gedeelde actie denkt ieder dat een ander het doet. Door de twee vragen apart te houden geldt een afgevinkte lijst niet als succes.',
          ],
          simpler: [
            'Denk aan een studentenhuis. “Iemand koopt melk” betekent vaak geen melk. Eén naam en een dag, en daarna even in de koelkast kijken.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'lower',
          model: { id: 'perf.goals.ogsmrun.lower', after: 0 },
          title: 'Een niveau lager',
          teach: [
            'Een afdeling kan een Strategy van de pagina erboven als eigen Objective nemen en een eigen pagina schrijven. Dat is het idee achter hoshin kanri, dat niveau 3 van het onderwerp Doelen door de organisatie volledig behandelt: de middelen van het ene niveau worden de doelen van het volgende.\n\nLaat de afdeling antwoorden, zoals in catchball, voor de pagina vaststaat.',
          ],
          why: [
            'Zo blijft de zichtlijn: elke lagere pagina kan de regel erboven aanwijzen die ze dient. Het antwoord laat zien wat het niveau erboven niet zag.',
          ],
          simpler: [
            'Denk aan een gezinsuitje. Iemand krijgt de taak “regel het vervoer”. Voor die persoon is de taak nu het doel, met eigen keuzes en stappen.',
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld, vervolg van de behuizingenfabriek.\n\nStrategie 1 van de fabriek: de twee knelpuntmachines stabiel krijgen voor we een derde kopen.\n\nOnderhoud neemt die als Objective: de twee machines draaien wanneer productie ze nodig heeft.\n\nGoal: ongeplande stilstand van 14 naar 7 uur per week voor september.\n\nStrategie: herhaalstoringen wegnemen in plaats van sneller repareren.\n\nDashboard: herhaalstoringen per week. Actie: de onderhoudsleider bespreekt voor maart de topstoring met operators.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als deze actie gedaan is en het cijfer niet beweegt, wat veranderen we dan?”',
      recall: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan staat als doel in woorden: “een fabriek waar mensen willen werken”. Wat is de beste manier om er cijfers bij te vinden?',
          kind: 'best',
          options: ['De cijfers overnemen die een andere fabriek uit dezelfde groep koos', 'De lopende projecten opsommen en tellen hoeveel er af zijn', 'Vragen hoe je het zou zien en een paar cijfers met datum kiezen', 'Het in woorden laten, want zo’n wens kun je niet in cijfers vangen'],
          answer: 'Vragen hoe je het zou zien en een paar cijfers met datum kiezen',
          close: 'De cijfers overnemen die een andere fabriek uit dezelfde groep koos',
          why: 'Vertrek en verzuim zijn mogelijke signalen. Cijfers van een andere fabriek beantwoorden misschien een ander doel.',
        },
        {
          q: 'Een jaarplan op één pagina kiest de routes naar een doel (Strategies). Een team heeft er negen goede bedacht en wil ze allemaal. Wat is de beste volgende stap?',
          kind: 'best',
          options: ['Negen houden, met een kleiner budget per Strategy', 'Er een paar kiezen en noteren welke er nu vervallen', 'Ze samenvoegen onder drie kopjes met de negen eronder', 'De manager in stilte laten kiezen en de pagina mailen'],
          answer: 'Er een paar kiezen en noteren welke er nu vervallen',
          close: 'Ze samenvoegen onder drie kopjes met de negen eronder',
          why: 'Kopjes maken de pagina korter, terwijl hetzelfde werk om dezelfde uren strijdt.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan is als route gekozen: “herhaalstoringen voorkomen”. Welk cijfer vertelt het snelst of die route werkt?',
          options: ['Klachten van klanten per jaar', 'Storingen die binnen een week terugkomen', 'Onderhoudsbudget dat dit jaar is besteed', 'Aantal overleggen over de storingen'],
          answer: 'Storingen die binnen een week terugkomen',
          why: 'Het zit dicht bij de Strategy en beweegt vroeg. Overleggen en uitgaven tonen drukte, geen effect.',
        },
        {
          q: 'In een jaarplan staan onder een gekozen route een paar acties. Ze zijn allemaal gedaan, maar het cijfer van die route beweegt niet. Wat is de beste reactie?',
          kind: 'best',
          options: ['De route als afgerond melden, want de lijst is klaar', 'Meer acties van dezelfde soort toevoegen om harder te duwen', 'Vragen waarom en de acties of de route aanpassen', 'Het cijfer vervangen door een dat deze maand wel bewoog'],
          answer: 'Vragen waarom en de acties of de route aanpassen',
          close: 'Meer acties van dezelfde soort toevoegen om harder te duwen',
          why: 'Gedane acties zonder effect zeggen iets over de route. Meer van hetzelfde neemt aan dat de route klopt.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een fabriek heeft haar jaarplan op één pagina, met gekozen routes. De afdeling onderhoud maakt ook zo’n pagina. Hoe sluit die aan op de pagina van de fabriek?',
          options: ['Onderhoud neemt de doelen van de fabriek woord voor woord over', 'Onderhoud maakt van een gekozen route van de fabriek zijn eigen doel', 'Onderhoud schrijft eerst zijn pagina en de fabriek telt ze op', 'De twee pagina’s blijven los en komen samen in de jaarbegroting'],
          answer: 'Onderhoud maakt van een gekozen route van de fabriek zijn eigen doel',
          why: 'De route die de fabriek koos, wordt voor onderhoud het doel, met eigen cijfers en eigen routes. Zo werkt onderhoud aan wat de fabriek nodig heeft. Kopiëren geeft onderhoud niets eigens, en pagina’s optellen kan pas als er al een lijn is.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan op één pagina staan cijferdoelen (Goals). Wat moet bij zo’n doel staan, voordat je het kunt gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De notulen van het laatste overleg', 'Het niveau zoals het nu is', 'De lopende projecten', 'Het niveau dat je wilt halen', 'De datum waarop het moet lukken'],
          answers: ['Het niveau zoals het nu is', 'Het niveau dat je wilt halen', 'De datum waarop het moet lukken'],
          why: 'Begin, eind en datum maken dat iedereen het later kan nagaan.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een jaarplan noemt ook wat het bedrijf dit jaar bewust niet doet, de “nee”-lijst. Welke regel is daar het duidelijkst?',
          options: ['We gaan dit jaar geen geld verspillen', 'We voeren dit jaar geen nachtploeg in', 'We gaan onze klanten niet vergeten', 'We accepteren van niemand slecht werk'],
          answer: 'We voeren dit jaar geen nachtploeg in',
          why: 'Ze sluit een route uit die iemand best had kunnen voorstellen.',
        },
        {
          q: 'Een magazijn zet zijn jaarplan op één pagina met vier delen: Objective (doel in woorden), Goals (cijfers), Strategies (routes) en Measures (acties en volgen). Waar hoort elke regel?',
          kind: 'match',
          pairs: [
            ['Orders gaan in één keer compleet de deur uit', 'Objective'],
            ['Pickfouten van 3% naar 1% voor juni', 'Goals'],
            ['Eerst de locaties op orde, dan pas scanners', 'Strategies'],
            ['Lena labelt gang 4 opnieuw voor 15 maart', 'Measures'],
          ],
          why: 'Richting, bewijs, route en dan een actie met een naam.',
        },
      ],
      situation: {
        scene: 'Je leidt een OGSM-sessie met de servicemanager van een netbeheerder. Na een uur is er een Objective, met daaronder veertien acties die er direct onder zijn gezet. Er zijn geen Goals en geen Strategies. De manager zegt: “We zijn bijna klaar.”',
        ask: 'Hoe leid je de sessie verder?',
        model: 'Ik zou zeggen dat de acties nuttig materiaal zijn en ze even opzij zetten. Dan lezen we de Objective en vragen hoe we die zouden zien in een paar cijfers met datum. Daarna groeperen we de acties naar de route die ze volgen, benoemen we wat we kiezen en laten vallen, geven elke gekozen route een cijfer en zetten alleen passende acties terug.',
        rubric: [
          'Houdt de acties als materiaal en gaat terug naar Goals',
          'Laat het team routes kiezen en laten vallen',
          'Geeft elke Strategy een cijfer en acties met een naam',
        ],
        pushback: {
          lines: [
            'Dit is achteruit werken. We weten wat er moet gebeuren.',
            'Mijn team gaat nooit akkoord met het schrappen van acties.',
          ],
          model: 'Je weet waarschijnlijk veel ervan, en niets wordt weggegooid. De stap terug laat zien welke acties jullie doel bewegen en welke alleen de week vullen. Je team hoeft het niet over elke actie eens te zijn, eerst over twee of drie routes. Zullen we twintig minuten aan de Goals werken en dan opnieuw kijken?',
          rubric: [
            'Respecteert wat de manager en het team al weten',
            'Geeft een praktische reden voor de stap terug',
            'Stelt een begrensde volgende stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je met een klant van een Objective naar acties komt.',
      terms: [
        { term: 'Actieplan', def: 'De acties met wat, wie en voor wanneer, in OGSM onder elke Strategy.' },
        { term: 'Voorlopend cijfer', def: 'Een cijfer dat eerder beweegt dan het Goal, zodat je nog kunt bijsturen.' },
        { term: '“Nee”-lijst', def: 'De routes die een team bewust niet neemt.' },
      ],
    },
    // Gevorderd. Voegt toe: kiezen tussen een OGSM, een strategy map en een A3 (X-matrix genoemd), de pagina toetsen met goal-setting theorie en bepalen wat op het KPI-bord blijft. Recall r0 t/m r3.
    {
      id: 'perf.goals.ogsmfit',
      gist: 'Kies de pagina bij de vraag van de klant en toets de doelen op helderheid, acceptatie, kunnen en terugkoppeling.',
      title: 'Past een OGSM hier?',
      pre: [
        {
          q: 'Een team heeft één hardnekkige storing en niemand weet de oorzaak. Je kiest een vel om mee te beginnen. Wat helpt het best?',
          options: ['Een OGSM (jaarplan), om de richting voor het teamjaar te bepalen', 'Een strategy map, een schema dat bedrijfsdoelen aan elkaar koppelt', 'Een A3, één vel om dat ene probleem in stappen uit te zoeken', 'Een KPI-bord, om dagelijks het aantal storingen te tellen'],
          answer: 'Een A3, één vel om dat ene probleem in stappen uit te zoeken',
          why: 'Is de oorzaak onbekend, dan moet je die eerst vinden. Strategieën plannen is dan gokken.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie one-pagers',
          teach: [
            'Een OGSM beantwoordt: wat kiezen we en wie doet wat? Een strategy map (Kaplan en Norton, 2004) beantwoordt: welke doelen leiden tot welke, van mens en proces, via de klant, tot geld? De strategy map leer je in de les Strategiekaarten en de verbanden toetsen van de module Indicatoren die sturen. Een A3 voor probleemoplossing neemt één probleem: huidige situatie, doel, oorzaken, tegenmaatregelen, plan en opvolging.',
            'De X-matrix uit het onderwerp Doelen door de organisatie is een vierde vorm. Hij koppelt meerjaren- en jaardoelen, prioriteiten, cijfers en eigenaren op één blad, en past bij een fabriek die doelen al over meerdere afdelingen doorvertaalt.',
          ],
          why: [
            'Elke pagina is om een andere vraag gebouwd. Gebruik je de ene voor de andere, dan blijft die vraag open, hoe netjes het blad ook oogt.',
            'De extra verbindingen zijn nuttig als afdelingen van elkaar afhangen. Voor één klein team zijn het vooral vakjes om in te vullen.',
          ],
          simpler: [
            'Denk aan drie soorten papier thuis: een jaarplan, een tekening van hoe dingen samenhangen en een briefje om de lekkende kraan te repareren.',
            'Denk aan een gezinsagenda met een kolom per persoon. Die helpt een druk huishouden en is zwaar voor iemand die alleen woont.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'which',
          model: { id: 'perf.goals.ogsmfit.which', after: 0 },
          title: 'Welke bij welke klant',
          teach: [
            'Onze vuistregel, geen onderzoeksresultaat. Een team of unit dat een richting voor het jaar moet kiezen: OGSM. Een managementteam dat het oneens is over wat wat aandrijft: eerst een strategy map. Eén probleem met onbekende oorzaak: een A3.\n\nGrootte alleen beslist niet. Een team van 50 kan één A3 nodig hebben, en een business unit een OGSM.',
          ],
          why: [
            'De vraag waar de klant op vastzit, zegt waar het werk ligt. Een vertrouwd sjabloon uit gewoonte kan verbergen dat de echte onenigheid ergens anders zit.',
          ],
          simpler: [
            'Denk aan een bezoek aan de dokter. De behandeling volgt uit de klacht, niet uit de lengte van de patiënt of wat vorige week is voorgeschreven.',
          ],
          ask: ['r1'],
        },
        {
          id: 'test',
          title: 'De pagina toetsen',
          teach: [
            'Goal-setting onderzoek (Locke en Latham, 2002) vindt dat specifieke, moeilijke doelen helpen als er commitment is (mensen staan erachter), als mensen het kunnen en terugkoppeling krijgen. Vraag dus bij elk Goal: is het helder, staan de mensen erachter, kunnen ze het halen, zien ze voortgang?\n\nBij elke Strategy: beweegt er een cijfer eerder dan het Goal? Let op: dit onderzoek toetste doelen, niet OGSM-pagina’s.',
          ],
          why: [
            'Een pagina kan qua vorm compleet zijn en toch op deze punten zakken. Daar is het bewijs sterker dan voor de pagina zelf.',
          ],
          simpler: [
            'Denk aan je fiets controleren voor een tocht. Het frame kan er goed uitzien, dus test je de remmen, banden en lampen, de delen die kunnen falen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'kpis',
          title: 'OGSM naast de KPI’s',
          teach: [
            'De pagina is voor wat moet veranderen. De dagelijkse KPI’s, zoals veiligheid of kwaliteit, blijven op hun eigen borden draaien. Ons advies: kopieer niet het hele bord op de pagina.\n\nEen cijfer hoort op de pagina als een gekozen Strategy het moet bewegen. Een Strategy met een nieuwe, onbekende werkwijze vraagt misschien eerst een leerdoel, zoals in niveau 3 van het eerste onderwerp.',
          ],
          why: [
            'Een pagina vol routinecijfers toont de keuzes niet meer. Lezers zien niet wat extra uren verdient.',
          ],
          simpler: [
            'Denk aan een takenlijst voor de maand. Je schrijft er niet “eten” en “slapen” op, al doen beide er elke dag toe.',
          ],
          example: {
            kind: 'faded',
            text: 'Een managementteam van een netbeheerder wil een OGSM voor volgend jaar. In het eerste gesprek zegt het hoofd operatie dat sneller repareren het vertrouwen van klanten wint. Het hoofd financiën zegt dat minder uitval dat doet en dat reparatiesnelheid alleen geld kost. Beiden willen een eigen regel op de pagina.',
            ask: 'Wat stel je voor voor iemand de pagina schrijft?',
            reveal: 'De onenigheid gaat over wat wat veroorzaakt. Teken samen de veronderstelde verbanden, zoals in een strategy map, en kijk wat jullie eigen data per verband zeggen. Kies daarna de Strategies op de OGSM en noteer op welke aanname elke rust, zodat een evaluatie haar kan toetsen.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Op welke vraag zitten jullie vast? Dat bepaalt welke pagina we gebruiken.”',
      recall: [
        {
          q: 'Managers zijn het oneens of opleiding van personeel echt tot minder klachten leidt. Welk vel is het beste om dat uit te zoeken?',
          kind: 'best',
          options: ['Een actieplan, zodat de opleiding een datum en een naam krijgt', 'Een strategy map, een schema van wat tot wat leidt, om te toetsen', 'Een OGSM (jaarplan), met beide meningen als aparte routes erop', 'Een KPI-bord, om wekelijks de uren opleiding te laten zien'],
          answer: 'Een strategy map, een schema van wat tot wat leidt, om te toetsen',
          close: 'Een OGSM (jaarplan), met beide meningen als aparte routes erop',
          why: 'De open vraag is oorzaak en gevolg. Beide meningen op een plan zetten laat de twist waar ze was.',
        },
        {
          q: 'Een afdeling van 50 mensen vraagt om een OGSM, een jaarplan op één pagina. Het echte probleem is één fout die steeds terugkomt. Wat is het beste advies?',
          kind: 'best',
          options: ['“Met 50 mensen is een OGSM op maat, dus we vullen er een in.”', '“Werk die fout uit op een A3, hoe groot de afdeling ook is.”', '“Splits in kleine teams en laat die een eigen OGSM schrijven.”', '“Teken eerst een strategy map, want de afdeling is groot.”'],
          answer: '“Werk die fout uit op een A3, hoe groot de afdeling ook is.”',
          close: '“Met 50 mensen is een OGSM op maat, dus we vullen er een in.”',
          why: 'Het soort vraag bepaalt de pagina. Het aantal mensen alleen niet.',
        },
        {
          q: 'Een jaarplan heeft heldere cijferdoelen en acties, maar het team had geen inbreng en vindt de doelen onzinnig. Welke voorwaarde om een doel te laten werken ontbreekt?',
          options: ['Een specifieke formulering van de doelen', 'Dat het team het doel accepteert', 'Een deadline bij de acties', 'Een tweede cijfer op het dashboard'],
          answer: 'Dat het team het doel accepteert',
          why: 'Moeilijke doelen helpen als mensen erachter staan. Een helder cijfer dat niemand accepteert geeft dat niet.',
        },
        {
          q: 'Een inpakafdeling koos als route in haar jaarplan “in één keer goed inpakken”. Welk cijfer hoort bij die route op de pagina?',
          options: ['De veiligheids- en kwaliteitscijfers die het team al volgt', 'Het aantal beschadigde dozen dat deze route moet verlagen', 'De cijfers die het hoofdkantoor dit team ooit heeft gevraagd', 'Het cijfer dat er het afgelopen kwartaal het best uitzag'],
          answer: 'Het aantal beschadigde dozen dat deze route moet verlagen',
          why: 'De pagina toont de verandering die je koos. Routinecijfers blijven op hun eigen borden.',
        },
      ],
      practice: [
        {
          q: 'Een klant komt met een vraag en jij kiest het vel om mee te beginnen. Koppel elke vraag aan het vel dat erbij past.',
          kind: 'match',
          pairs: [
            ['“Waar gaan we volgend jaar voor?”', 'OGSM (jaarplan op één pagina)'],
            ['“Levert vakmanschap echt marge op?”', 'Strategy map (wat leidt tot wat)'],
            ['“Waarom gaat deze afdichting steeds stuk?”', 'A3 (één probleem uitzoeken)'],
            ['“Sluiten de prioriteiten van afdelingen aan?”', 'X-matrix (doelen over afdelingen)'],
          ],
          why: 'Richting, oorzaak tussen doelen, één probleem en afstemming tussen afdelingen.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team krijgt een moeilijk cijferdoel. Welke dingen die je ziet, maken volgens onderzoek de kans groter dat het werkt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het team is gehoord voor het doel werd vastgesteld', 'Er zijn evenveel doelen als manieren om ze te halen', 'De ploeg heeft er de middelen en opleiding voor', 'De pagina is netjes in de huisstijlkleuren gedrukt', 'Een weekcijfer laat hen zien hoe ver ze zijn'],
          answers: ['Het team is gehoord voor het doel werd vastgesteld', 'De ploeg heeft er de middelen en opleiding voor', 'Een weekcijfer laat hen zien hoe ver ze zijn'],
          why: 'Acceptatie, kunnen en terugkoppeling komen uit het onderzoek. Opmaak en gelijke aantallen niet.',
        },
        {
          q: 'Een jaarplan kiest een route die een team een werkwijze vraagt die voor iedereen nieuw is. Wat is het beste eerste cijferdoel?',
          kind: 'best',
          options: ['Een hard productiecijfer vanaf de eerste week', 'Voor juni uitzoeken welke werkwijze werkt', 'Geen doel tot de werkwijze helemaal bekend is', 'Het cijfer van een ervaren team'],
          answer: 'Voor juni uitzoeken welke werkwijze werkt',
          close: 'Geen doel tot de werkwijze helemaal bekend is',
          why: 'Bij een nieuwe taak helpt een doel om te leren meer dan een doel op de uitkomst. Het heeft nog steeds een datum en een resultaat dat je kunt controleren. Een cijfer van een ervaren team veronderstelt een methode die dit team nog niet heeft.',
        },
      ],
      situation: {
        scene: 'Een directeur van een business unit bij een onderdelenmaker zegt: “Elk team schrijft voor het eind van de maand een OGSM.” Een daarvan, een gereedschapsmakerij van zes mensen, werkt het jaar door aan reparaties die ongepland binnenkomen. De teamleider vraagt je wat hij op de pagina moet zetten.',
        ask: 'Wat adviseer je de teamleider en de directeur?',
        model: 'Ik zou de teamleider vragen wat de makerij dit jaar wil veranderen. Is dat één hardnekkig probleem, dan past een A3 beter en kan die onder een regel van de unitpagina hangen. Is het vooral de reparaties bijhouden, dan volstaan een paar dagcijfers. Dat breng ik als voorstel bij de directeur: de makerij toont in één regel haar link met de unitpagina.',
        rubric: [
          'Vraagt wat het team wil veranderen voor de pagina wordt gekozen',
          'Biedt een passend alternatief voor een volledige OGSM',
          'Houdt een zichtbare link met de pagina van de directeur',
        ],
        pushback: {
          lines: [
            'De directeur wil overal hetzelfde formaat. Maak van mij niet de uitzondering.',
            'Een lege pagina lijkt alsof we geen ambitie hebben.',
          ],
          model: 'Ik snap dat je niet uit de pas wilt lopen. De directeur wil waarschijnlijk zien wat je bijdraagt, en dat kunnen we tonen: één regel van de unitpagina, wat je gaat veranderen en een cijfer. Dat is niet leeg. Zal ik erbij zijn als je het hem laat zien?',
          rubric: [
            'Neemt de zorg om opvallen serieus',
            'Zoekt wat de directeur achter het formaat nodig heeft',
            'Biedt concrete steun',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer je een OGSM gebruikt en wanneer een A3 of een strategy map.',
      terms: [
        { term: 'A3', def: 'Eén probleem op één blad: situatie, doel, oorzaken, tegenmaatregelen, plan, opvolging.' },
        { term: 'Strategy map', def: 'Een tekening van hoe doelen elkaar naar verwachting veroorzaken.' },
        { term: 'Commitment', def: 'De vastberadenheid van mensen om een doel te halen; goal-setting onderzoek noemt het als voorwaarde.' },
      ],
    },
    // Expert. Voegt toe: wegen waar een pagina in een organisatie stukloopt (activiteiten als strategie, geen eigenaar, door de adviseur geschreven, geen ritme, afrekenen), een claim van “bewezen” beantwoorden en de pagina van een klant toetsen met vragen. Recall r0 t/m r4.
    {
      id: 'perf.goals.ogsmtest',
      gist: 'Een nette pagina kan toch falen: activiteiten die keuzes lijken, doelen zonder eigenaar, geen evaluatie en bewijs dat niemand kan laten zien.',
      title: 'Waar een pagina stukloopt',
      pre: [
        {
          q: 'Een adviseur schrijft in zijn eentje het jaarplan op één pagina van een klant, en het ziet er uitstekend uit. Wat is het grootste risico?',
          options: ['De pagina is te kort voor het hoofdkantoor om goed te keuren', 'Wie ermee aan de slag moet, ziet het niet als eigen plan', 'De pagina wordt op opmaak beoordeeld in plaats van inhoud', 'Het doel in woorden klinkt anders dan men gewend is'],
          answer: 'Wie ermee aan de slag moet, ziet het niet als eigen plan',
          why: 'Doelen werken beter als mensen erachter staan. Een pagina die je overhandigt geeft daar weinig reden toe.',
        },
      ],
      parts: [
        {
          id: 'activities',
          title: 'Activiteiten als strategie',
          teach: [
            '“Een trainingsprogramma draaien” of “het nieuwe systeem invoeren” zijn activiteiten. Ze zeggen wat er gedaan wordt, niet welke route is gekozen of waarom.\n\nVraag: wat verwacht je dat dit verandert, en wat had je daar nog meer voor kunnen doen? Het antwoord is vaak de echte Strategy, en de activiteit gaat naar het actieplan.',
          ],
          why: [
            'Een activiteit kun je afronden terwijl er niets beter wordt. Noemt de pagina haar een Strategy, dan lijkt afronden succes en komt de vraag naar effect nooit.',
          ],
          simpler: [
            'Denk aan iemand die zegt dat het plan “naar de sportschool” is. Waarvoor: kracht, slaap, mensen ontmoeten? Het antwoord kan op een heel andere route wijzen.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'owners',
          title: 'Doelen zonder eigenaar',
          teach: [
            'Een Goal van “het team” of “alle afdelingen” heeft niemand die alarm moet slaan. Ons advies: geef elk Goal en elke Strategy één naam, iemand die anderen om hulp kan vragen.\n\nLet op wie de pagina schreef. Schreef jij haar voor de klant, dan heeft de genoemde eigenaar haar misschien nooit aanvaard.',
          ],
          why: [
            'Een eigenaar zonder zeggenschap over de middelen kan alleen rapporteren. Een naam helpt als die persoon echt iets kan bewegen en de regel meeschreef.',
          ],
          simpler: [
            'Denk aan een plant op een gedeeld kantoor. Iedereen vindt haar leuk en niemand geeft water, tot iemand zegt dat ze van hem is en een gieter heeft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'rhythm',
          title: 'Een pagina zonder ritme',
          teach: [
            'Een pagina die je in januari schrijft en in december opent, is een poster. Spreek vooraf af wanneer het dashboard wordt besproken, door wie en wat mag veranderen.\n\nWeeg daarna hoe een rood cijfer wordt ontvangen. Levert het verwijten op, dan kunnen mensen leren groen te melden. Hoe je dit overleg laat aansluiten op de andere, staat in de les Een ritme dat blijft draaien van de module Ritme en overleg.',
          ],
          why: [
            'Goal-setting onderzoek noemt terugkoppeling als voorwaarde. Zonder evaluatie is die er nauwelijks, en kun je niet bijsturen zolang het ertoe doet.',
          ],
          simpler: [
            'Denk aan een zeilroute die je één keer tekent en op zee nooit controleert. Wind en stroming duwen je weg, en je merkt het in de verkeerde haven.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'proof',
          model: { id: 'perf.goals.ogsmtest.proof', after: 0 },
          title: 'Eerlijk over het bewijs',
          teach: [
            'Noemt een klant OGSM “bewezen”, vraag dan welk onderzoek en zeg wat je weet. De Nederlandse auteurs noemen het zelf bewezen, maar wij vonden geen collegiaal getoetst onderzoek naar OGSM. Veel gebruikers maken het populair, niet bewezen.\n\nVoor delen is er betere steun: onderzoek naar specifieke doelen met commitment en terugkoppeling. Dat steunt die gewoontes, niet de pagina als geheel.',
          ],
          why: [
            'Een belofte die je niet kunt waarmaken komt terug als de resultaten achterblijven. Een eerlijk antwoord laat ruimte om de pagina te wijzigen zonder gezichtsverlies.',
          ],
          simpler: [
            'Denk aan een broodtrommel die wordt verkocht als goed voor slimme kinderen. Goed eten helpt misschien, maar dat bewijst niet dat juist deze trommel iets doet.',
          ],
          ask: ['r3'],
        },
        {
          id: 'questions',
          title: 'Vragen die een pagina toetsen',
          teach: [
            'Wat heb je bewust niet gekozen? Wie is eigenaar van elk Goal, en schreef die persoon mee? Welk cijfer zou zeggen dat een Strategy niet werkt, en wat gebeurt er dan? Wanneer is de pagina voor het laatst veranderd?\n\nStel ze vriendelijk. Je toetst de pagina samen, je geeft de schrijvers geen cijfer.',
          ],
          why: [
            'Deze vragen raken wat de opmaak verbergt. Een pagina kan elk vakje gevuld hebben en toch op geen ervan antwoord geven.',
          ],
          simpler: [
            'Denk aan een tweedehands auto bekijken. De lak glimt, dus vraag je wie erin reed, wat er kapotging en wanneer hij voor het laatst is nagekeken.',
          ],
          example: {
            kind: 'faded',
            text: 'Een fabrieksdirecteur laat een pagina zien die een eerdere adviseur schreef. Strategies: “een cultuurprogramma lanceren” en “de planningstool invoeren”. Elk Goal is van het “managementteam”. Alle vakjes staan op groen en de pagina is tien maanden niet veranderd. De directeur wil dat je het formaat naar alle teams uitrolt.',
            ask: 'Wat doe je voor er wordt uitgerold?',
            reveal: 'Toets eerst de bestaande pagina met de verantwoordelijken: wat elk programma moet veranderen, wie elk Goal op naam heeft, hoe een rood cijfer eruit zou zien en wanneer de pagina wordt besproken. Zeg dat uitrollen nu deze gaten naar elk team kopieert. Bied aan eerst één pagina te herstellen en één evaluatie te houden.',
          },
          ask: ['r4', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Bij welk cijfer pas je deze pagina aan, en wie zegt dat dan?”',
      recall: [
        {
          q: 'In een jaarplan staan bij de routes die het bedrijf kiest (Strategies) de woorden “5S-training uitrollen”, een cursus over een opgeruimde werkplek. Wat is de beste vraag?',
          kind: 'best',
          options: ['“Hoeveel mensen volgen dit jaar de training?”', '“Wat moet dit veranderen en welke andere wegen waren er?”', '“Welk opleidingsbureau heeft de beste prijs per persoon?”', '“Kan de training voor de zomervakantie klaar zijn?”'],
          answer: '“Wat moet dit veranderen en welke andere wegen waren er?”',
          close: '“Hoeveel mensen volgen dit jaar de training?”',
          why: 'Zo zoek je de keuze achter de activiteit. Deelname telt alleen de activiteit zelf.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan op één pagina staat bij elk doel als eigenaar “het managementteam”. Wat is het beste advies?',
          kind: 'best',
          options: ['Spreek met hen af wie elk doel neemt, met ruimte om te handelen', 'Laat het zo, managers zijn toch samen verantwoordelijk', 'Geef alle doelen aan de kwaliteitsmanager, die de pagina bewaart', 'Voeg een kolom toe met welk overleg elk doel bespreekt'],
          answer: 'Spreek met hen af wie elk doel neemt, met ruimte om te handelen',
          close: 'Voeg een kolom toe met welk overleg elk doel bespreekt',
          why: 'Met één naam weet je wie iets doet als het cijfer achterloopt, mits die persoon ook mag handelen. Een overleg bespreekt maar handelt niet, en wie de pagina bewaart, kan de doelen meestal niet bewegen.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Op het cijferoverzicht van een bedrijf staat al maanden alles op groen, terwijl klanten vaker klagen. Wat ga je eerst na?',
          options: ['Of een rood cijfer gemeld kan worden zonder verwijten', 'Of alle doelen volgend jaar tien procent hoger kunnen', 'Of klanten nu meer verwachten dan ze eerder deden', 'Of het doel in woorden inspirerender geformuleerd kan worden'],
          answer: 'Of een rood cijfer gemeld kan worden zonder verwijten',
          why: 'Altijd groen naast een slechter resultaat wijst op de cijfers of de rapportage. Angst voor verwijten is een mogelijke oorzaak om uit te sluiten.',
        },
        {
          q: 'OGSM is een jaarplan op één pagina. Een klant zegt: “Het is bewezen, grote bedrijven gebruiken het.” Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Mee eens, dus dit jaar kunnen we betere cijfers verwachten.”', '“Populair is het; ik vond geen studie die OGSM zelf toetste.”', '“Het is onbewezen, dus ik raad aan de pagina te schrappen.”', '“Goal-setting onderzoek bewijst dat de OGSM-pagina werkt.”'],
          answer: '“Populair is het; ik vond geen studie die OGSM zelf toetste.”',
          close: '“Het is onbewezen, dus ik raad aan de pagina te schrappen.”',
          why: 'Het klopt en houdt de pagina bruikbaar. Het ontbreken van een studie bewijst niet dat het faalt.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Het jaarplan van een fabriek hangt al een jaar aan de muur. Wat is de beste vraag om te toetsen of het nog beslissingen stuurt?',
          kind: 'best',
          options: ['“Staat er in de vakjes van de pagina wel tekst?”', '“Heeft iedereen in het bedrijf nu een exemplaar gekregen?”', '“Bij welke uitkomst zou je een van deze regels wijzigen?”', '“Vind je dat de Objective ambitieus genoeg klinkt?”'],
          answer: '“Bij welke uitkomst zou je een van deze regels wijzigen?”',
          close: '“Vind je dat de Objective ambitieus genoeg klinkt?”',
          why: 'Een pagina die door geen enkele uitkomst kan veranderen, stuurt niets.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'In een jaarplan horen de routes keuzes te zijn: wel dit, niet dat. Welke regels zijn gewoon activiteiten die als route zijn opgeschreven? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De nieuwe planningssoftware invoeren', 'Maandelijks klantbezoeken organiseren', 'Minder klanten, maar sneller bedienen', 'Storingen voorkomen, niet sneller verhelpen', 'Een cultuurprogramma opzetten'],
          answers: ['De nieuwe planningssoftware invoeren', 'Maandelijks klantbezoeken organiseren', 'Een cultuurprogramma opzetten'],
          why: 'De andere twee noemen in dezelfde regel een route en de route die blijft liggen.',
        },
        {
          lintOk: 'select-all, no single key: the absolute word is in a right answer; the other options are plausible ideas',
          q: 'Een team heeft zijn jaarplan op één pagina gezet. Welke signalen tonen dat die pagina een poster is geworden, die niets meer stuurt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Vorige week werd een cijfer rood', 'Er is geen datum voor evaluatie', 'Een team wil een actie schrappen', 'De regels zijn nooit veranderd', 'Eigenaren kennen hun cijfer niet'],
          answers: ['Er is geen datum voor evaluatie', 'De regels zijn nooit veranderd', 'Eigenaren kennen hun cijfer niet'],
          why: 'Een rood cijfer en een verzoek om een actie te schrappen tonen dat de pagina in gebruik is.',
        },
        {
          q: 'Een klant heeft een jaarplan op één pagina dat vol losse activiteiten staat en niets stuurt. Je helpt het te verbeteren. Zet de stappen in een zinnige volgorde.',
          kind: 'order',
          items: ['Vragen wat de schrijvers wilden veranderen', 'Activiteiten terugbrengen tot gekozen routes', 'Met hen een eigenaar per regel afspreken', 'Vastleggen wanneer die eigenaars de cijfers bespreken'],
          why: 'Eerst de bedoeling, dan de keuze, dan wie het draagt, dan hoe het wordt gevolgd.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder vraagt een directeur je de OGSM voor haar onderhoudsafdeling te schrijven: “Jij kent de methode. Mijn managers zijn te druk. Ik wil een concept op mijn bureau dat ze alleen hoeven te tekenen.”',
        ask: 'Hoe reageer je?',
        model: 'Ik zou zeggen dat ik materiaal kan voorbereiden en de sessies kan leiden, maar dat de keuzes van hen moeten zijn, anders tekenen ze en gaan ze door als voorheen. Ik stel twee korte sessies met haar managers voor: een over Objective en Goals, een over Strategies en eigenaren. Ik breng voorbeelden en vragen, zij beslissen, en we prikken ter plekke de eerste evaluatiedatum.',
        rubric: [
          'Weigert de keuzes te maken voor wie moet handelen',
          'Biedt een praktische weg die hun tijd respecteert',
          'Neemt eigenaren en een evaluatieritme mee',
        ],
        pushback: {
          lines: [
            'Ik betaal jou om hun tijd te sparen, niet om die te gebruiken.',
            'Ze hebben eerder plannen getekend. Dat was nooit een probleem.',
          ],
          model: 'Terecht, hun tijd is schaars en ik gebruik er zo weinig mogelijk van. Ik doe de voorbereiding, zij maken alleen de keuzes. Een handtekening toont dat ze de pagina zagen. Het kan de moeite waard zijn te vragen wat er na het vorige plan veranderde. Zijn twee sessies van negentig minuten haalbaar?',
          rubric: [
            'Neemt kosten en tijd serieus',
            'Scheidt tekenen van eigenaarschap zonder iemand te beschuldigen',
            'Doet een concreet, begrensd voorstel',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de OGSM-pagina van een klant toetst en wat je over het bewijs zegt.',
      terms: [
        { term: 'Activiteit', def: 'Iets wat je doet; op zichzelf zegt het niet welke route je koos of waarom.' },
        { term: 'Eigenaar', def: 'Eén persoon met naam die een regel volgt, er iets aan kan doen en alarm slaat.' },
        { term: 'Collegiaal getoetst onderzoek', def: 'Onderzoek dat andere onderzoekers controleren voor een tijdschrift het publiceert.' },
      ],
    },
  ],
};

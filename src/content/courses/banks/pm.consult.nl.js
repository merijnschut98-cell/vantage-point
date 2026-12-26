// Toetsbank pm.consult (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... nooit hergebruiken; een vervallen item gaat in retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'offer',
      level: 1,
      source: {
        lesson: 'pm.consult.proposal',
        quote: 'Een offerte wint op de eerste pagina: begin met het probleem van de klant in zijn getallen'
      },
      kind: 'mc',
      q: 'De directeur van een brouwerij vraagt je om een offerte. Haar bottellijn valt 22 keer per ploeg stil, en in oktober wil ze onder de 10 zitten. Met welke zin kun je de offerte het best openen?',
      options: [
        '“Wij helpen al twintig jaar brouwerijen, in negen verschillende landen.”',
        '“Uw lijn valt 22 keer per ploeg stil. U wilt onder de 10.”',
        '“Met onze aanpak in drie fasen komt u onder de 10 stops.”',
        '“Wij stellen voor om eerst vier weken uw bottellijn te meten.”'
      ],
      answer: '“Uw lijn valt 22 keer per ploeg stil. U wilt onder de 10.”',
      why: 'Op de eerste pagina kijkt ze of je haar probleem begrijpt. Daarom begin je met haar eigen getallen en haar doel. Je ervaring en je aanpak komen daarna. Beloven dat ze onder de 10 komt, is te vroeg: je hebt nog niets gemeten.'
    },
    {
      id: 'b2',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Het niveau van de maatstaf vandaag, gemeten voordat het werk begint, zodat je het resultaat later kunt laten zien.' },
      kind: 'mc',
      q: 'De manager van een luchthaven wil “minder kwijte koffers” en vraagt je om een offerte. Je zet er een doel in waar jullie later geen ruzie over willen krijgen. Wat spreek je eerst met hem af?',
      options: [
        'Dat jullie na het tekenen kiezen hoe je kwijte koffers telt',
        'Dat het aantal kwijte koffers binnen een jaar halveert',
        'Dat jullie doel het gemiddelde van andere luchthavens is',
        'Wat als kwijt telt, hoeveel het er nu zijn en wat genoeg is'
      ],
      answer: 'Wat als kwijt telt, hoeveel het er nu zijn en wat genoeg is',
      why: 'Een doel werkt pas als jullie op dezelfde manier tellen, weten waar het nu staat en weten wanneer het goed is. Halveren klinkt duidelijk, maar de helft waarvan? Het gemiddelde van andere luchthavens zegt niets over deze.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Prijs met dagtarief, waarde of vaste prijs, reken risico-opslag bij een vaste prijs, leg meerwerk schriftelijk vast' },
      kind: 'match',
      q: 'Vier klanten vragen je om werk. Welke afspraak over geld past het best bij elke vraag?',
      pairs: [
        [ '“Kom ons een kwartaal helpen. Wat je precies gaat doen, weten we nog niet.”', 'Een prijs per gewerkte dag' ],
        [ '“Controleer onze twee magazijnen en schrijf er één rapport over.”', 'Eén vaste prijs voor het geheel' ],
        [ '“Maak onze voorraad goedkoper. Onze controller meet wat jouw werk oplevert.”', 'Een deel van de besparing' ],
        [ '“Neem ook ons derde magazijn mee.” Je bent al halverwege een klus met een vaste prijs.', 'Een apart bedrag bovenop de afspraak' ]
      ],
      why: 'Weet niemand wat het werk wordt, dan is een vaste prijs een gok en reken je per dag. Ligt het werk vast, dan kan een vaste prijs wel. Is het voordeel te meten en komt het door jou, dan kun je een deel vragen. Wat erbij komt, spreek je apart af als meerwerk.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'De opgeschreven lijst van wat je oplevert, en wat niet.' },
      kind: 'all',
      q: 'Je werkt voor een vaste prijs. Afgesproken zijn een analyse van vullijn 1 en 2, acht interviews met operators, één rapport en twee workshops. Voor welke latere verzoeken vraag je extra geld? Kies alle juiste antwoorden.',
      options: [
        'Ook vullijn 3 analyseren',
        'De grafieken in het rapport beter leesbaar maken',
        'Na de acht interviews nog vier operators spreken',
        'De samenvatting van het rapport inkorten tot één pagina',
        'Een derde workshop geven, voor de onderhoudsafdeling'
      ],
      answers: [
        'Ook vullijn 3 analyseren',
        'Na de acht interviews nog vier operators spreken',
        'Een derde workshop geven, voor de onderhoudsafdeling'
      ],
      why: 'Een derde lijn, extra interviews en een derde workshop staan niet in de afspraak. Dat is meerwerk, met eigen dagen en een eigen prijs. Leesbare grafieken en een kortere samenvatting horen bij het rapport dat je al beloofd hebt.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Een extra 15 tot 25% op een vaste prijs voor wat je nog niet kunt weten.' },
      kind: 'order',
      q: 'Je schatte een klus op 20 dagen van €1.000. Het werden er 26, waarvan 3 doordat de klant zijn gegevens te laat gaf. Bij welke afspraak krijg je het minst en bij welke het meest? Zet ze van laag naar hoog.',
      items: [
        'Een vaste prijs voor de geschatte 20 dagen',
        'Een vaste prijs met 20% extra voor tegenvallers',
        'Een prijs per dag voor de gewerkte dagen',
        'Een vaste prijs met 20% extra, plus de 3 dagen die de klant te laat was'
      ],
      why: 'De vaste prijs is €20.000. Met 20% extra is dat €24.000. Per dag krijg je 26 keer €1.000, dus €26.000. Met 20% extra en 3 dagen meerwerk kom je op €27.000. Dat meerwerk kun je vragen als in de offerte staat dat je op tijdige gegevens rekent.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Een mix van een vaste fee voor het werk en een variabel deel voor het resultaat.' },
      kind: 'all',
      q: 'Je helpt een webwinkel om minder retouren te krijgen. Je krijgt een vast bedrag, plus een bonus als het lukt. Welke afspraken over die bonus leiden later waarschijnlijk tot ruzie? Kies alle juiste antwoorden.',
      options: [
        'Je krijgt de bonus als er “duidelijk minder” retouren zijn',
        'Jullie tellen de retouren per honderd bestellingen',
        'De bonus groeit mee met de totale omzet van de winkel',
        'De beste week van de laatste maand is de eindstand',
        'De bonus geldt als het laatste kwartaal onder een afgesproken getal blijft'
      ],
      answers: [
        'Je krijgt de bonus als er “duidelijk minder” retouren zijn',
        'De bonus groeit mee met de totale omzet van de winkel',
        'De beste week van de laatste maand is de eindstand'
      ],
      why: 'Bij “duidelijk minder” heeft ieder een ander getal in zijn hoofd. Eén goede week kan toeval zijn, en de omzet hangt van veel meer af dan van jouw werk. Tellen per honderd bestellingen klopt ook in drukke weken, en over een afgesproken getal valt weinig te twisten.'
    },
    {
      id: 'b7',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Het deel van een fee dat afhangt van een gemeten resultaat.' },
      q: 'Een adviseur krijgt 40% van haar geld pas als de klant kosten bespaart. Ze helpt zelf mee om die besparing uit te rekenen. Hoe voorkomt ze het best dat de klant aan het bedrag twijfelt?',
      options: [
        'De klant laat de besparing uitrekenen, met een vooraf gekozen methode',
        'Ze schrijft in het eindrapport dat haar betaling ervan afhangt',
        'Een collega controleert het bedrag voordat de factuur naar de klant gaat',
        'Ze rondt de besparing 10% naar beneden af, uit voorzichtigheid'
      ],
      answer: 'De klant laat de besparing uitrekenen, met een vooraf gekozen methode',
      why: 'Haar inkomen hangt af van een getal waar ze zelf aan rekent. Rekent de controller van de klant, met een methode die vóór het werk vastligt, dan is dat probleem weg. Bij melden, een collega laten kijken of afronden komt het getal nog steeds van haar kant.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De kans op een risico maal de extra dagen die het zou kosten.' },
      kind: 'mc',
      q: 'Je biedt twee klussen aan voor een vaste prijs. Klus 1 heeft 30% kans op 12 dagen uitloop. Klus 2 heeft 25% kans op 8 dagen, 50% kans op 3 en 10% kans op 15. Voor welke klus reken je gemiddeld meer uitloop?',
      options: [
        'Voor klus 1, en wel 3,6 dagen meer',
        'Voor klus 2, en wel 14 dagen meer',
        'Voor klus 2, en wel 1,4 dagen meer',
        'Voor klus 1, en wel 1,4 dagen meer'
      ],
      answer: 'Voor klus 2, en wel 1,4 dagen meer',
      why: 'Vermenigvuldig elke kans met de dagen. Klus 1: 30% van 12 is 3,6 dagen. Klus 2: 2 plus 1,5 plus 1,5 is 5 dagen. Dat is 1,4 meer. Wie de dagen optelt zonder de kans, rekent op tegenvallers die meestal niet allemaal komen.'
    },
    {
      id: 'b9',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De laagste prijs die je accepteert; daaronder zeg je nee.' },
      q: 'In december kun je 16 dagen werken bij een vaste klant, voor €1.300 per dag. Een nieuwe klant wil je in diezelfde weken, voor een vaste prijs. Zijn klus kan uitlopen. Waarop baseer je de laagste prijs die je accepteert?',
      options: [
        'Op 16 keer €1.300, want dat verdien je anders ook',
        'Op het budget van de nieuwe klant, met een kleine korting',
        'Op je vorige vaste prijs, want die vond de klant goed',
        'Op 16 keer €1.300, plus een bedrag voor de uitloop'
      ],
      answer: 'Op 16 keer €1.300, plus een bedrag voor de uitloop',
      why: 'Kies je voor de nieuwe klant, dan loop je 16 keer €1.300 mis. Dat is dus het minimum. Maar bij een vaste prijs werk je de uitloop gratis, en bij je vaste klant niet. Daarom komt er een bedrag bij. Zijn budget en je vorige prijs zeggen niet of deze ruil loont.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'Werken tegen dagtarief met een maximum waarboven je stopt of opnieuw afspreekt.' },
      kind: 'best',
      q: 'Een ziekenhuislab wil een onderzoek laten doen. Niemand weet of dat 20 of 55 dagen kost, maar de financieel directeur wil een maximumbedrag. Welk contract is het beste voor jullie allebei?',
      options: [
        'Eerst 10 dagen voor een vaste prijs, daarna per dag met een maximum',
        'Een vaste prijs voor 55 dagen, zodat zij het bedrag zeker weet',
        'Een vaste prijs voor 20 dagen, waarbij jij de uitloop betaalt',
        'Een prijs per dag, zodat zij betaalt voor wat je echt werkt'
      ],
      answer: 'Eerst 10 dagen voor een vaste prijs, daarna per dag met een maximum',
      close: 'Een vaste prijs voor 55 dagen, zodat zij het bedrag zeker weet',
      why: 'Na tien dagen weet je veel beter hoe groot het werk is, en kun je een eerlijk maximum noemen. Bij 55 dagen betaalt zij misschien veel te veel. Dat contract wint pas als zekerheid voor haar belangrijker is dan de prijs. Bij een prijs per dag mist ze haar maximum.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Of je doet wat je zegt, op het moment dat je het zei.' },
      kind: 'match',
      q: 'Na je eerste maand geeft een klant je vier opmerkingen. Elke opmerking laat zien waarom ze je meer of minder vertrouwt. Welke reden hoort erbij?',
      pairs: [
        [ '“Ik kreeg je notities ’s avonds, zoals je had gezegd.”', 'Betrouwbaarheid: je houdt je aan je woord' ],
        [ '“Onze controller vroeg flink door, en je had goede antwoorden.”', 'Geloofwaardigheid: je kent je vak' ],
        [ '“Ik twijfel of ik dit project wel kan leiden. Wat denk jij?”', 'Nabijheid: ze voelt zich veilig bij je' ],
        [ '“Je wilde vooral laten zien dat je die fout al kende.”', 'Eigenbelang: je bent met jezelf bezig' ]
      ],
      why: 'Notities op tijd is doen wat je belooft. Goede antwoorden laten zien dat je je vak kent. Haar twijfel deelt ze alleen met iemand bij wie ze zich veilig voelt. En wie vooral gelijk wil hebben, lijkt met zichzelf bezig. De eerste drie geven vertrouwen, eigenbelang haalt het weg.'
    },
    {
      id: 'b12',
      topic: 'advisor',
      level: 1,
      source: {
        lesson: 'pm.consult.trust',
        quote: 'Vertrouwen is geloofwaardigheid plus betrouwbaarheid plus nabijheid, gedeeld door eigenbelang'
      },
      kind: 'gap',
      q: 'Een klant vertrouwt je minder als je vooral aan jezelf denkt. De vertrouwensformule laat zien hoeveel dat scheelt. Vul het getal in.',
      text: 'Je krijgt een 5 voor geloofwaardigheid, een 4 voor betrouwbaarheid en een 3 voor nabijheid. Dat deel je door je eigenbelang, een 2, dus je score is 6. Merkt de klant dat je extra werk wilt verkopen en wordt je eigenbelang een 4, dan is je score nog ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: 'Samen zijn de eerste drie 12. Gedeeld door 2 is dat 6, gedeeld door 4 nog maar 3. Je vertrouwen halveert, terwijl je vak en je beloftes even goed bleven. Daarom weegt de indruk dat je iets wilt verkopen zo zwaar.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Je lost het probleem samen op, klant en adviseur brengen elk in wat ze weten (Block).' },
      kind: 'match',
      q: 'Drie klanten vragen je om hulp. Welke rol vraagt elke klant van je?',
      pairs: [
        [
          '“Onze planner is met verlof. Maak jij het rooster? Je krijgt onze regels.”',
          'Extra handen: de klant stuurt, jij voert uit'
        ],
        [ '“Welke van onze twee vestigingen moet dicht? Wat jij zegt, doen we.”', 'Expert: jij geeft het antwoord' ],
        [
          '“Onze retouren stijgen. Jij kent de methode, wij de werkvloer. Doe je mee?”',
          'Partner: jullie zoeken het antwoord samen'
        ]
      ],
      why: 'Bij het rooster denkt de klant en doe jij het werk. Bij de vestigingen laat de klant het denken aan jou over. Bij de retouren hebben jullie elkaar nodig. Vraag dit vooraf na: wie een partner zoekt, is niet blij met een kant-en-klaar antwoord.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Als expert, extra handen of samenwerker help je anders, en elke rol heeft een prijs' },
      kind: 'best',
      q: 'Sinds een update stuurt het bestelsysteem van een bakkerijketen verkeerde aantallen naar de ovens. Dat moet vóór het weekend goed zijn. Bij de keten kent niemand het systeem, jij wel. Wat is de beste aanpak?',
      options: [
        'Met filiaalmanagers en IT samen een oplossing bouwen',
        'IT met vragen helpen om zelf de oorzaak te vinden',
        'De fout zelf oplossen en daarna uitleggen wat je deed',
        'De controles op het systeem doen die de IT-manager opgeeft'
      ],
      answer: 'De fout zelf oplossen en daarna uitleggen wat je deed',
      close: 'Met filiaalmanagers en IT samen een oplossing bouwen',
      why: 'Er is haast en alleen jij kent het systeem. Dan is zelf oplossen het snelst, en met je uitleg kan de keten het daarna zelf. Samen bouwen wint als er weken de tijd is, want dan leren ze meer. De IT-manager kent de oorzaak niet, dus zijn lijst helpt je niet.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Een helper die de klant helpt zijn eigen probleem te zien en op te lossen (Schein).' },
      q: 'In een ziekenhuis duurt het lang voordat patiënten naar huis mogen. Verpleegkundigen en artsen geven daar heel verschillende redenen voor. Jij wilt dat zij het probleem zelf oplossen. Wat is je volgende stap?',
      options: [
        'Zelf een week de cijfers bestuderen en de oorzaak laten zien',
        'Beide groepen de stappen laten tekenen en die vergelijken',
        'De directeur laten zien hoe snel andere ziekenhuizen zijn',
        'Een maand de planning overnemen, zodat zij meer tijd krijgen'
      ],
      answer: 'Beide groepen de stappen laten tekenen en die vergelijken',
      why: 'Leg je de twee tekeningen naast elkaar, dan zien ze zelf waar hun beelden verschillen. Vaak zit daar het probleem, en wat mensen zelf vinden, voeren ze eerder uit. Met jouw analyse of cijfers van andere ziekenhuizen komt het antwoord van buiten.'
    },
    {
      id: 'b16',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Overal mee instemmen zonder ernaar te handelen; een vorm van weerstand die op steun lijkt.' },
      q: 'Drie weken geleden zei de financieel directeur over je plan: “Helemaal mee eens, we beginnen.” Sindsdien is er niets gebeurd en antwoordt ze kort op je mails. Hoe krijg je het plan weer in beweging?',
      options: [
        'Haar de actielijst met de deadlines nog een keer mailen',
        'Haar in een overleg laten zien hoeveel geld het wachten kost',
        'De CEO vragen om haar aan jullie plan te herinneren',
        'Haar onder vier ogen vragen wat beginnen moeilijk maakt'
      ],
      answer: 'Haar onder vier ogen vragen wat beginnen moeilijk maakt',
      why: 'Ze zegt ja en doet niets. Waarschijnlijk houdt iets haar tegen dat ze niet uitspreekt. Een lijst, meer cijfers of druk van de CEO raken dat niet en maken haar vaak nog stiller. Zeg rustig wat je ziet, stel je vraag en wacht op haar antwoord.'
    },
    {
      id: 'b17',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Een werkelijke zorg die verdwijnt zodra je hem beantwoordt.' },
      kind: 'all',
      q: 'Je laat een logistiek directeur zien waarom leveringen te laat komen. Een echt bezwaar is weg als je het beantwoordt, weerstand niet. Welke reacties lijken op weerstand? Kies alle juiste antwoorden.',
      options: [
        '“Met die sluitingstijd missen leveringen de laatste veerboot.”',
        '“Splits het nu ook uit per chauffeur.” Het is zijn vierde uitsplitsing.',
        '“Je rekent overwerk voor late leveringen te duur, dus we besparen minder.”',
        '“Geldt de nieuwe regel ook voor leveringen met spoed?”',
        '“Het is een kwestie van houding. Wie wil, levert op tijd.”'
      ],
      answers: [
        '“Splits het nu ook uit per chauffeur.” Het is zijn vierde uitsplitsing.',
        '“Het is een kwestie van houding. Wie wil, levert op tijd.”'
      ],
      why: 'De veerboot, het tarief en de spoedorders kun je nakijken en oplossen. Een vierde uitsplitsing verandert de conclusie niet, en daarna komt er een vijfde. “Een kwestie van houding” schuift het probleem naar mensen. Vraag dan wat hem echt dwarszit, in plaats van nog meer cijfers te geven.'
    },
    {
      id: 'b18', lintOk: 'offtopic: the options are questions from clients in other fields, so their words do not occur in the lesson',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een veranderend probleem met veel oorzaken en geen pasklare oplossing (Schein).' },
      kind: 'all',
      q: 'Vijf klanten stellen je een vraag. Soms kun je het antwoord uitzoeken. Soms verschuift het probleem steeds, en leer je meer van een kleine proef. Bij welke vragen begin je met een proef? Kies alle juiste antwoorden.',
      options: [
        '“Deze machine wordt ’s middags te heet. Wat is de oorzaak?”',
        '“Hoe voegen we twee klantenservices samen? Het doel staat nog niet vast.”',
        '“Welke van onze twaalf goedkeuringen eist de wet?”',
        '“Hoe worden studenten tevredener? Iedereen bedoelt er iets anders mee.”',
        '“Schat ons model de vraag in de winter te laag?”'
      ],
      answers: [
        '“Hoe voegen we twee klantenservices samen? Het doel staat nog niet vast.”',
        '“Hoe worden studenten tevredener? Iedereen bedoelt er iets anders mee.”'
      ],
      why: 'De hete machine, de wet en het model hebben een antwoord dat je kunt nakijken. Bij de klantenservices en de studenten is niet eens duidelijk wanneer het goed is, en dat verandert ook nog. Een groot plan is dan een gok. Een kleine proef laat zien wat er gebeurt.'
    },
    {
      id: 'b19',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest.' },
      q: 'De directeur van een winkelketen wil dat de sfeer en de verkoop beter worden. De ene regio doet het goed, de andere slecht. Managers wisselen vaak en iedereen noemt een andere oorzaak. Welk voorstel past het best?',
      options: [
        'Een programma van zes maanden, met het plan vooraf vastgelegd',
        'Een enquête onder de 4.000 medewerkers, en daarna een plan',
        'Twee weken meekijken in drie winkels, en dan één kleine proef',
        'Een workshop over de gewenste cultuur, voor de managers van de keten'
      ],
      answer: 'Twee weken meekijken in drie winkels, en dan één kleine proef',
      why: 'Niemand weet wat het probleem is, dus een vast plan is een gok. In drie winkels zie je wat er echt speelt, en een kleine proef laat zien wat helpt. Een enquête lijkt grondig, maar duurt lang en geeft vooral meningen. Daar hoor je er al genoeg van.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'bouw een persoonlijke relatie op niveau 2, vraag nederig en zet kleine adaptieve stappen' },
      q: 'Een CEO met wie je goed kunt opschieten, vraagt donderdag extra geld voor zijn lievelingsproject. Uit jouw cijfers blijkt dat het project zijn doel ruim mist. Hij weet dat nog niet. Wat is de beste aanpak?',
      options: [
        'Het hem vóór donderdag onder vier ogen zeggen, met opties',
        'Donderdag de cijfers tonen, zodat de stuurgroep kan beslissen',
        'Hem nu een hint geven en na donderdag de analyse sturen',
        'Eerst twee weken doorrekenen, zodat je zeker van je zaak bent'
      ],
      answer: 'Het hem vóór donderdag onder vier ogen zeggen, met opties',
      why: 'Hij moet het weten voordat hij om geld vraagt. Onder vier ogen kan hij schrikken en vragen stellen. In de stuurgroep staat hij voor schut en ben je zijn vertrouwen kwijt. Een hint begrijpt hij misschien niet, en over twee weken is het geld al gevraagd.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'De klant vooraf en schriftelijk vertellen over elke band die je advies kan beïnvloeden.' },
      kind: 'all',
      q: 'Een fabriek vraagt je welke van vier leveranciers de nieuwe verpakkingslijn moet bouwen. Wat meld je schriftelijk aan de klant voordat je advies geeft? Kies alle juiste antwoorden.',
      options: [
        'Je zus bezit 30% van een van de leveranciers',
        'Je werkte tot twee jaar geleden bij een van de leveranciers',
        'Je volgde een openbaar webinar van een van de leveranciers',
        'Je kantoor heeft aandelen in het moederbedrijf van een leverancier',
        'Je ging naar dezelfde universiteit als de inkoper van de klant'
      ],
      answers: [
        'Je zus bezit 30% van een van de leveranciers',
        'Je werkte tot twee jaar geleden bij een van de leveranciers',
        'Je kantoor heeft aandelen in het moederbedrijf van een leverancier'
      ],
      why: 'Meld wat je advies kan kleuren, of waarvan de klant dat kan denken: bezit van familie, een vorige werkgever en aandelen van je kantoor. Van een openbaar webinar of dezelfde universiteit word je niet beter als een leverancier wint.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Wat je bij de ene klant leert weghouden bij anderen: geen namen, getallen of documenten.' },
      kind: 'mc',
      q: 'Je hebt een project bij een cementfabriek afgerond. Er is in het land nog één andere cementfabriek. De manager daarvan vraagt wat je bij de eerste hebt gedaan. Wat doe je?',
      options: [
        'Vertellen wat meestal werkt, en voor meer eerst toestemming vragen',
        'Het project beschrijven zonder naam, met de bespaarde bedragen',
        'Het hele verhaal vertellen, want dat project is afgerond',
        'Zeggen dat je over eerdere projecten niets mag vertellen'
      ],
      answer: 'Vertellen wat meestal werkt, en voor meer eerst toestemming vragen',
      why: 'Met maar twee fabrieken weet hij ook zonder naam over wie het gaat, en dan liggen de cijfers van zijn concurrent op tafel. Algemene lessen mag je wel delen, dus helemaal zwijgen hoeft niet. Wil hij meer weten, dan beslist de eerste klant.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Alleen de data vragen en bewaren die je vraag nodig heeft.' },
      kind: 'all',
      q: 'Een pakketbedrijf wil weten waarom bezorgingen te laat komen. Het geeft je toegang tot al zijn gegevens, ook die over de chauffeurs. Welke gegevens vraag je op? Kies alle juiste antwoorden.',
      options: [
        'De vertraging per dag en per depot van het laatste halfjaar',
        'De gps-gegevens van twee jaar, voor als er later vragen komen',
        'De geplande en echte aankomst per route, met codes voor chauffeurs',
        'De woonadressen van de chauffeurs, om hun reistijd te bekijken',
        'De namen van de traagste chauffeurs, om met hen te praten'
      ],
      answers: [
        'De vertraging per dag en per depot van het laatste halfjaar',
        'De geplande en echte aankomst per route, met codes voor chauffeurs'
      ],
      why: 'Vraag alleen wat je nodig hebt om de vraag te beantwoorden. De vertraging per depot en de tijden per route laten zien waar en wanneer het misgaat, zonder namen. Gegevens “voor later”, adressen en namen raken de privacy van mensen en helpen je nu niet verder.'
    },
    {
      id: 'b24',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'De overeenkomst die de AVG eist als je persoonsgegevens in opdracht van de klant verwerkt.' },
      kind: 'all',
      q: 'Werk je voor een klant met gegevens over herkenbare mensen, dan leg je dat vast in een verwerkersovereenkomst. Voor welke klussen is die nodig? Kies alle juiste antwoorden.',
      options: [
        'Uitzoeken hoe vaak elke medewerker ziek is, met een namenlijst',
        'Gegevens over de temperatuur in een koelhuis bekijken',
        'Klachtenmails lezen waarin namen en telefoonnummers staan',
        'Tellen hoeveel pallets van de klant er in een magazijn staan',
        'De geheime kostprijzen van twintig producten vergelijken'
      ],
      answers: [
        'Uitzoeken hoe vaak elke medewerker ziek is, met een namenlijst',
        'Klachtenmails lezen waarin namen en telefoonnummers staan'
      ],
      why: 'Het gaat om mensen die je kunt herkennen: zieke medewerkers op naam en klanten in hun mails. Kostprijzen zijn wel geheim, maar gaan niet over een persoon. Daarvoor spreek je geheimhouding af. Temperaturen en pallets zeggen ook niets over een persoon.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Namen vervangen door codes, zodat mensen niet direct herkenbaar zijn.' },
      q: 'Je project is klaar. Volgens de overeenkomst verwijder je nu de gegevens van de klant. Je wilt de lijst met storingen graag houden voor een ander project. Namen van operators zijn daarin vervangen door codes. Wat doe je?',
      options: [
        'De lijst verwijderen, of schriftelijk vragen of je hem mag houden',
        'De lijst houden, want door de codes is niemand te herkennen',
        'De lijst bewaren op je eigen schijf, met een sterk wachtwoord',
        'De codes eruit halen en de lijst dan voor het andere project gebruiken'
      ],
      answer: 'De lijst verwijderen, of schriftelijk vragen of je hem mag houden',
      why: 'De overeenkomst zegt dat de gegevens weg moeten, en ze zijn van de klant. Met de lijst van codes zijn de operators ook nog te vinden. Een wachtwoord of het weghalen van de codes verandert de afspraak niet. Wil je de lijst houden, dan beslist de klant.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'best',
      q: 'Een directeur vraagt je 30 planners te interviewen. In vertrouwen vertelt hij dat zijn plan tien van hun banen schrapt. Tegen de planners moet je zeggen dat het gaat om “beter werken”. Wat is de beste reactie?',
      options: [
        'De interviews houden met zijn uitleg, want hij nam je in vertrouwen',
        'De opdracht weigeren, want de planners worden misleid',
        'Zeggen dat je pas begint als hij de planners eerlijk inlicht',
        'De interviews houden en één planner vooraf waarschuwen'
      ],
      answer: 'Zeggen dat je pas begint als hij de planners eerlijk inlicht',
      close: 'De opdracht weigeren, want de planners worden misleid',
      why: 'Met zijn uitleg misleid je mensen over hun baan. Eén planner waarschuwen breekt zijn vertrouwen en laat 29 anderen in het donker. Door je voorwaarde kan hij het nog goed doen. Weigeren is de volgende stap, als hij niet eerlijk wil zijn en ook niet wil wachten.'
    },
    {
      id: 'b27',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'all',
      q: 'Soms kies je tussen twee dingen die allebei goed zijn. Soms is een verzoek gewoon oneerlijk. In welke situaties kies je tussen twee goede dingen? Kies alle juiste antwoorden.',
      options: [
        'De sponsor wil drie zwakke afdelingen uit de grafiek voor het bestuur, om ze te sparen',
        'Een teamleider vertelt je in vertrouwen dat ze weggaat. De sponsor vraagt wie er vertrekt',
        'De klant wil dagen betalen die je later pas werkt, omdat zijn budget nu op moet',
        'Het goedkoopste rooster botst met de schooltijden van 15 operators'
      ],
      answers: [
        'Een teamleider vertelt je in vertrouwen dat ze weggaat. De sponsor vraagt wie er vertrekt',
        'Het goedkoopste rooster botst met de schooltijden van 15 operators'
      ],
      why: 'Je wilt het geheim van de teamleider bewaren en eerlijk zijn tegen de sponsor. Je wilt geld besparen en gezinnen ontzien. Daar moet je wegen. De andere twee klinken aardig, maar het bestuur krijgt een verkeerd beeld en op de factuur staan dagen die je niet hebt gewerkt.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Je deel in een opdracht beëindigen omdat je niet kunt instaan voor wat er gevraagd wordt.' },
      q: 'In de samenvatting van je rapport staat dat een proef op drie van de vier locaties mislukte. De sponsor wil daar “op de meeste locaties” van maken. De tabel met de uitslag per locatie blijft erin. Wat doe je?',
      options: [
        'Je stopt ermee, want het is niet langer jouw eigen rapport',
        'Je gaat akkoord, want de lezer ziet nog dat het vaak misging',
        'Je gaat akkoord en haalt de tabel weg, zodat het rapport korter is',
        'Je weigert, want met vagere woorden klopt je rapport niet meer'
      ],
      answer: 'Je gaat akkoord, want de lezer ziet nog dat het vaak misging',
      why: 'Drie van de vier zijn de meeste, dus het slechte nieuws staat er nog, en de tabel geeft het precieze aantal. Weigeren past pas bij woorden die misleiden, zoals “op sommige locaties”. Haal je de tabel weg, dan kan niemand de uitslag meer nakijken.'
    },
    {
      id: 'b29',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Geen publieke ruzie, geen verhalen op de volgende netwerkbijeenkomst.' },
      q: 'Je bent met een opdracht gestopt na ruzie over een rapport. Maanden later vraagt een journalist waarom je daar bent weggegaan. Wat antwoord je?',
      options: [
        '“Er was ruzie over een rapport, maar ik noem geen namen.”',
        '“Over oud-klanten praat ik niet. De opdracht paste niet bij me.”',
        '“Ik werk er niet meer, dus ik kan vertellen wat er misging.”',
        '“Vraag het hun maar. Ik had goede redenen om weg te gaan.”'
      ],
      answer: '“Over oud-klanten praat ik niet. De opdracht paste niet bij me.”',
      why: 'Wat je bij een klant hoorde, blijft geheim, ook als je weg bent. Zonder namen raadt een lezer vaak toch wie het is. En “ik had goede redenen” klinkt netjes, maar iedereen begrijpt dat er iets mis was. Een kort en saai antwoord is hier het veiligst.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Terugtreden is de laatste stap: breng het eerst onder vier ogen in, leg het vast, en draag het gedane werk over.' },
      kind: 'best',
      q: 'Een sponsor wil jouw naam onder een prognose voor de bank zetten. Volgens jouw cijfers is die 30% te hoog. Vandaag wil hij er niets aan veranderen. Wat is de beste volgende stap?',
      options: [
        'Vandaag nog met de opdracht stoppen, met een korte brief',
        'Zijn financieel directeur vragen om de prognose tegen te houden',
        'Hem apart spreken en een versie voorstellen die je wel tekent',
        'Tekenen, met een voetnoot dat jouw schatting lager is'
      ],
      answer: 'Hem apart spreken en een versie voorstellen die je wel tekent',
      close: 'Vandaag nog met de opdracht stoppen, met een korte brief',
      why: 'De bank mag niet vertrouwen op een getal waar jij niet in gelooft. Maar geef hem eerst een uitweg: laat je cijfers zien, bied een andere versie en zet je zorg op papier. Wijst hij die ook af, dan stop je. Een voetnoot leest bijna niemand.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Een probleem dicht bij wat je oploste, dat je zag terwijl je het werk deed.' },
      kind: 'all',
      q: 'Je verkort de omsteltijd in een zuivelfabriek. Je merkt dat ook de voorraadcijfers van het koelhuis niet kloppen, maar dat hoort niet bij je opdracht. Hoe breng je dat netjes ter sprake? Kies alle juiste antwoorden.',
      options: [
        'Bij de afsluiting kort noemen en vragen of ze erover willen praten',
        'Halverwege voorstellen om je opdracht uit te breiden',
        'In het eindrapport een korte alinea schrijven, met wat je zag',
        'In het weekoverleg herhalen tot er een project komt',
        '’s Avonds zelf uitzoeken en het resultaat cadeau doen'
      ],
      answers: [
        'Bij de afsluiting kort noemen en vragen of ze erover willen praten',
        'In het eindrapport een korte alinea schrijven, met wat je zag'
      ],
      why: 'De klant heeft er iets aan als je het meldt. Doe dat één keer, als het lopende werk klaar is, en laat hem kiezen. Vraag je halverwege meer werk of begin je er telkens over, dan lijkt het verkopen. Cadeau doen kost je avonden waar niemand om vroeg.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Onbetaald contact na een project om te checken of het resultaat standhoudt, zonder pitch.' },
      q: 'Vier maanden na je project mailt de controller van de klant. Kun je het overzicht van de besparingen “even snel” uitbreiden met twee productielijnen? Jij schat dat het vier dagen werk is. Wat doe je?',
      options: [
        'Het in een paar avonden maken, als dank voor de samenwerking',
        'Een half uur bellen met tips, en de rest als klus aanbieden',
        'Dezelfde dag een offerte sturen voor vier dagen werk',
        'Uitleggen dat het project is afgesloten en je niet meer helpt'
      ],
      answer: 'Een half uur bellen met tips, en de rest als klus aanbieden',
      why: 'Een half uur helpen kost weinig, en je hoort wat ze echt nodig heeft. Misschien is dat maar een klein deel. Daarom is een offerte op dezelfde dag te vroeg. Vier dagen gratis leert haar dat jouw tijd niets kost, en dan komt de volgende vraag ook zo.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'De dagen die een klant betaalt, voor een zelfstandige meestal 120 tot 140 per jaar.' },
      q: 'Je werkt voor jezelf en wilt dit jaar €175.000 omzet halen. Je rekent €1.400 per dag. Je hebt 210 werkdagen, maar 40% gaat op aan klanten zoeken en administratie. Lukt dat?',
      options: [
        'Ja, ruim: je moet 125 dagen verkopen en je hebt er 210',
        'Nee: je kunt maar 84 dagen verkopen, en dat is te weinig',
        'Nee: je moet 175 dagen verkopen, en zoveel heb je er niet',
        'Ja, net: je moet 125 dagen verkopen en je hebt er 126'
      ],
      answer: 'Ja, net: je moet 125 dagen verkopen en je hebt er 126',
      why: '€175.000 gedeeld door €1.400 is 125 dagen. Van je 210 dagen kun je 60% verkopen, dus 126. Het past, maar één week griep en je haalt het niet. Je plan heeft dus een hoger tarief of een lager doel nodig.'
    },
    {
      id: 'b34',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Een verhaal van één A4 over een project, met getallen ervoor en erna, gebruikt met toestemming.' },
      q: 'Op je website wil je iets vertellen over een project in een magazijn. De klant vindt dat goed. Welke tekst overtuigt een nieuwe klant het meest?',
      options: [
        '“Van 4,8 naar 3,1 minuten per order. De directeur: ‘En dat is zo gebleven.’”',
        '“Wij gaven in één jaar 14 workshops en schreven 35 aanbevelingen.”',
        '“De kosten daalden flink en het management was zeer tevreden over ons.”',
        '“Een order kost nu 3,1 minuten. Dat is het snelst van de hele groep.”'
      ],
      answer: '“Van 4,8 naar 3,1 minuten per order. De directeur: ‘En dat is zo gebleven.’”',
      why: 'Een nieuwe klant wil zien wat er veranderde. Daarvoor heeft hij het getal van voor en na nodig, en liefst een zin van de klant. Alleen 3,1 minuten zegt weinig: misschien was het al 3,2. Workshops en aanbevelingen laten zien dat je druk was, niet dat het hielp.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Het deel van je offertes dat werk oplevert, zoals één op de drie.' },
      q: 'Je wilt elke maand een nieuw project starten. Tussen een offerte en de start zitten drie maanden, en je wint gemiddeld één op de vier offertes. Er staan er nu vier uit. Wat doe je?',
      options: [
        'Je op je werk richten, want er staat genoeg uit voor vier maanden',
        'Wachten op de vier antwoorden en dan pas nieuwe offertes schrijven',
        'Nu al nieuwe offertes schrijven, want deze vier leveren er één op',
        'Je prijs verhogen, zodat één project ook de lege maanden betaalt'
      ],
      answer: 'Nu al nieuwe offertes schrijven, want deze vier leveren er één op',
      why: 'Van vier offertes win je er gemiddeld één. Dat is werk voor één maand, geen vier. Omdat er drie maanden tussen zitten, merk je het gat pas als je er niets meer aan kunt doen. Wachten maakt het groter, en met een hogere prijs win je er nog minder.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Een bewering over een probleem waar mensen het oneens mee kunnen zijn.' },
      kind: 'all',
      q: 'Je schrijft artikelen zodat klanten zien hoe jij denkt. Dat werkt het best met een standpunt: iets waar een lezer het ook mee oneens kan zijn. Welke titels zijn een standpunt? Kies alle juiste antwoorden.',
      lintOk: 'a title that sounds like an opinion and that nobody can disagree with, which is the mistake the lesson warns about',
      options: [
        '“Wachttijden dalen sneller als de afdeling zelf het ontslag plant”',
        '“Waarom procesverbetering nu belangrijker is dan ooit”',
        '“Vijf trends in magazijnen die je in 2027 moet kennen”',
        '“De meeste reservevoorraad komt door onze eigen prognose, niet door klanten”',
        '“Wat wij leerden van twintig jaar verbeterprojecten”',
        '“Stop met de gemiddelde doorlooptijd: die verbergt je slechtste orders”'
      ],
      answers: [
        '“Wachttijden dalen sneller als de afdeling zelf het ontslag plant”',
        '“De meeste reservevoorraad komt door onze eigen prognose, niet door klanten”',
        '“Stop met de gemiddelde doorlooptijd: die verbergt je slechtste orders”'
      ],
      why: 'Over wie het ontslag plant, waar voorraad vandaan komt en of een gemiddelde nuttig is, kun je ruzie krijgen. Dan weet een klant waar jij voor staat. “Belangrijker dan ooit” klinkt als een mening, maar niemand spreekt het tegen.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'gebouwd op je eigen geanonimiseerde cases en begroot als tijd' },
      kind: 'all',
      q: 'Je schrijft een artikel over een project bij een regionaal busbedrijf. De klant wil niet herkend worden, dus de naam laat je weg. Welke details laat je ook weg? Kies alle juiste antwoorden.',
      lintOk: 'the cause feels like the most private detail, but it points to nobody; the break rosters belong to the case',
      options: [
        'Dat dit het enige busbedrijf in de provincie is met een elektrische garage',
        'Dat de bussen een derde minder vaak te laat vertrokken',
        'In welke plaats de garage staat',
        'Dat de vertraging kwam door de manier waarop pauzes werden gepland',
        'Dat er 143 bussen rijden en wanneer de garage openging'
      ],
      answers: [
        'Dat dit het enige busbedrijf in de provincie is met een elektrische garage',
        'In welke plaats de garage staat',
        'Dat er 143 bussen rijden en wanneer de garage openging'
      ],
      why: 'De enige elektrische garage, de plaats en het exacte aantal bussen kan iemand opzoeken, en dan weet hij wie het is. Dat pauzes slecht waren gepland, voelt pijnlijk, maar het kan bij elk busbedrijf. Zonder die oorzaak leert je lezer ook niets. Laat de klant de tekst vooraf lezen.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Alles wat je weet gewoon publiceren, omdat klanten je toch inhuren om het toe te passen.' },
      q: 'Een mogelijke klant zegt: “Waarom zou ik je betalen? Het model waarmee je beoordeelt, staat gratis in je artikel.” Je wilt eerlijk blijven en de klus graag hebben. Wat is het beste antwoord?',
      options: [
        '“U heeft gelijk. Dan haal ik het model uit het artikel.”',
        '“Dat is een eenvoudige versie. Klanten krijgen de volledige.”',
        '“Het artikel is reclame. Mijn beste methoden staan er niet in.”',
        '“Het model is makkelijk. Het echte werk zit in uw cijfers en mensen.”'
      ],
      answer: '“Het model is makkelijk. Het echte werk zit in uw cijfers en mensen.”',
      why: 'Hij mag het model gratis gebruiken. Maar dan moet hij nog de goede cijfers vinden en zijn mensen meekrijgen, en daar betaalt hij jou voor. Zeg je dat het echte model geheim is, dan maak je je eigen artikel ongeloofwaardig.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Bekende, herhaalbare problemen waarbij de klant efficiëntie koopt (Maister).' },
      kind: 'match',
      q: 'Drie klanten zoeken een adviseur. Wat moet jouw offerte elke klant vooral laten zien?',
      pairs: [
        [
          '“Er komen nieuwe regels die nog geen enkel bedrijf heeft toegepast.”',
          'Hoe je denkt bij een probleem zonder voorbeeld'
        ],
        [
          '“We verhuizen de fabriek en willen geen beginnersfouten maken.”',
          'Dat je dit al een paar keer hebt gedaan'
        ],
        [ '“We laten de voorraad in onze 80 winkels jaarlijks controleren.”', 'Dat je snel en voordelig werkt met een vaste aanpak' ]
      ],
      why: 'Voor een nieuw probleem koopt een klant denkwerk. Voor een verhuizing koopt hij ervaring. Voor een controle die ieder jaar hetzelfde is, koopt hij een vaste werkwijze, en dan telt de prijs zwaar. Wat eerst nieuw is, wordt later routine, en dan daalt de prijs.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Het deel van je omzet dat van je grootste klant komt.' },
      q: 'Je werkt voor jezelf. Van je €210.000 omzet komt €84.000 van je grootste klant en €60.000 van de tweede. Een vuistregel zegt: hooguit een derde van je omzet bij één klant. Wat doe je?',
      options: [
        'Het zo laten, want geen klant betaalt meer dan de helft',
        'Bij beide klanten minder werken, want samen zijn ze 69%',
        'Je prijs bij de grootste klant verhogen, nu hij je nodig heeft',
        'Werk bij anderen zoeken, want je grootste klant is 40%'
      ],
      answer: 'Werk bij anderen zoeken, want je grootste klant is 40%',
      why: '€84.000 van €210.000 is 40%, dus meer dan een derde. Valt die klant weg, dan mis je bijna de helft van je inkomen. Dan durf je hem ook minder goed tegen te spreken. De tweede klant blijft onder een derde. Een hogere prijs maakt je juist nog afhankelijker.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Vraag vroeg hoe de keuze gemaakt wordt, en door wie.' },
      kind: 'mc',
      q: 'De inkoopafdeling van een ziekenhuis vraagt drie bureaus om een offerte: hooguit drie pagina’s, met een prijstabel. Wat doe je vóór het schrijven om je kans te vergroten?',
      options: [
        'Vragen welk dagtarief de twee andere bureaus rekenen',
        'Vragen wie er beoordeelt en waar die mensen op letten',
        'Bedenken hoe je hele methode op drie pagina’s past',
        'Alvast korting aanbieden, zodat inkoop je scherp vindt'
      ],
      answer: 'Vragen wie er beoordeelt en waar die mensen op letten',
      why: 'In drie pagina’s kun je niet alles vertellen. Weet je wie kiest en waarop, dan schrijf je alleen dat op. Misschien telt de prijs minder dan je denkt, en dan is korting weggegooid geld. Het tarief van anderen zegt niets over wat het ziekenhuis belangrijk vindt.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Een situatie waarin je eigen voordeel het advies kan buigen.' },
      q: 'Een klant vraagt of hij zijn contract met een IT-leverancier moet verlengen. Jouw eigen kantoor doet ook betaald werk voor die leverancier. De klant weet dat niet. Wat doe je?',
      options: [
        'Op de cijfers adviseren, want dat andere werk staat hier los van',
        'Het verlengen afraden, zodat niemand je partijdig kan vinden',
        'Het eerst schriftelijk melden en daarna je advies geven',
        'De vraag weigeren, want de klant kan jou nu niet vertrouwen'
      ],
      answer: 'Het eerst schriftelijk melden en daarna je advies geven',
      why: 'Hoort de klant het later van een ander, dan gelooft hij je advies niet meer, ook als het klopte. Meld je het vooraf, dan kan hij het zelf meewegen. Afraden om eerlijk te lijken is ook een gekleurd advies. Weigeren past pas als je echt niet eerlijk kunt oordelen.'
    }
  ],
};

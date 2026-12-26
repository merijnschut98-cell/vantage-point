// Toetsbank pm.consult (Nederlands): vaste vragen voor de onderwerp- en niveautoetsen. Id’s b1, b2, ... nooit hergebruiken; een vervallen item gaat in retired.
export default {
  items: [
    {
      id: 'b1',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'offer',
      level: 1,
      source: {
        lesson: 'pm.consult.proposal',
        quote: 'Een offerte wint op de eerste pagina: begin met het probleem van de klant in zijn getallen'
      },
      kind: 'mc',
      q: 'Een brouwerijdirecteur wil een offerte. Haar bottellijn stopt 22 keer per ploeg, ze wil onder de 10. Met welke zin open je?',
      options: [
        'Wij maken al twintig jaar bottellijnen in negen landen betrouwbaarder.',
        'Uw lijn stopt 22 keer per ploeg; u wilt onder de 10.',
        'Met onze aanpak in drie fasen brengen wij uw stops omlaag.',
        'Wij meten eerst vier weken uw bottellijn en kiezen dan samen.'
      ],
      answer: 'Uw lijn stopt 22 keer per ploeg; u wilt onder de 10.',
      why: 'Op pagina één kijkt de sponsor of je haar probleem begrepen hebt: dus haar eigen getallen en haar doel. Je ervaring, je aanpak en de meting tellen ook, maar komen later.'
    },
    {
      id: 'b2',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Het niveau van de maatstaf vandaag, gemeten voordat het werk begint, zodat je het resultaat later kunt laten zien.' },
      kind: 'mc',
      q: 'Een luchthavenmanager zegt: “We willen minder kwijte koffers.” Wat leg je vast voordat je een doel in de offerte zet?',
      options: [
        'Niets nog: fase 1 bepaalt de maatstaf, na tekenen',
        'Een stevig doel: halveren, dat toont ambitie',
        'Het sectorgemiddelde: dat is het startpunt',
        'Wat ‘kwijt’ telt, het niveau nu en wat succes is'
      ],
      answer: 'Wat ‘kwijt’ telt, het niveau nu en wat succes is',
      why: 'Een doel werkt pas als beide kanten weten hoe je telt, waar het nu staat en wat succes is. Stel je dat uit, dan wordt ‘minder’ achteraf een discussie. Het sectorgemiddelde zegt niets over deze luchthaven.'
    },
    {
      id: 'b3',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Prijs met dagtarief, waarde of vaste prijs, reken risico-opslag bij een vaste prijs, leg meerwerk schriftelijk vast' },
      kind: 'match',
      q: 'Je werkt alleen en krijgt vier vragen van klanten. Koppel elke vraag aan de beste prijsvorm of afspraak.',
      pairs: [
        [ 'Een kwartaal op locatie, werk nog onbekend', 'Dagtarief' ],
        [ 'Afgebakende audit van twee magazijnen, één rapport', 'Vaste prijs voor precies die levering' ],
        [ 'Lagere voorraadkosten: meetbaar, vooral door jou', 'Prijs naar wat het oplevert' ],
        [ 'Halverwege de vaste prijs: derde magazijn erbij', 'Meerwerk afspreken' ]
      ],
      why: 'Onbekend werk reken je per dag. Staat het werk vast, dan kan een vaste prijs. Is het voordeel meetbaar en komt het door jou, dan vraag je een deel ervan. Wat erbij komt, spreek je apart af met dagen en prijs.'
    },
    {
      id: 'b4',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'De opgeschreven lijst van wat je oplevert, en wat niet.' },
      kind: 'all',
      q: 'Vaste prijs: analyse van vullijn 1 en 2, 8 operatorinterviews, één rapport, twee workshops. Welke latere verzoeken zijn meerwerk? Kies alle juiste.',
      lintOk: 'a new request that only refines the report already owed; the learner has to weigh it against the written scope',
      options: [
        'Vullijn 3 ook analyseren',
        'Onleesbare grafieklabels in het rapport duidelijker maken',
        'Vier interviews extra: de nachtploeg was te laat',
        'De directiesamenvatting inkorten tot één pagina',
        'Een derde workshop, voor de onderhoudsafdeling'
      ],
      answers: [
        'Vullijn 3 ook analyseren',
        'Vier interviews extra: de nachtploeg was te laat',
        'Een derde workshop, voor de onderhoudsafdeling'
      ],
      why: 'Een derde lijn, extra interviews en een derde workshop staan niet in de afspraak: vraag daarvoor meerwerk met dagen en prijs. Betere labels en een kortere samenvatting horen bij het rapport dat je al schuldig bent.'
    },
    {
      id: 'b5',
      topic: 'offer',
      level: 2,
      source: { lesson: 'pm.consult.pricing', quote: 'Een extra 15 tot 25% op een vaste prijs voor wat je nog niet kunt weten.' },
      kind: 'order',
      q: 'Schatting 20 dagen à €1.000; het worden er 26, 3 door late klantdata. Zet de betaling van laag naar hoog.',
      items: [
        'Vaste prijs zonder risico-opslag',
        'Vaste prijs met 20% opslag',
        'Dagtarief over 26 dagen',
        '20% opslag plus meerwerk voor 3 dagen'
      ],
      why: 'Zonder opslag krijg je €20.000, met 20% opslag €24.000, per dag €26.000. Opslag plus 3 dagen meerwerk is €27.000: die vertraging lag bij de klant, en in de offerte stond dat je op tijdige data rekende.'
    },
    {
      id: 'b6',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Een mix van een vaste fee voor het werk en een variabel deel voor het resultaat.' },
      kind: 'all',
      q: 'Voor een webwinkel wil je een vaste fee plus bonus voor minder retouren. Welke bonusafspraken geven waarschijnlijk ruzie? Kies alle juiste.',
      options: [
        'Bonus als retouren “duidelijk lager dan eerder” zijn',
        'Retouren tellen per honderd bestellingen',
        'Bonus volgt de totale omzetgroei van de winkel',
        'De beste week van de laatste maand telt',
        'Bonus als het laatste kwartaal onder een afgesproken niveau blijft'
      ],
      answers: [
        'Bonus als retouren “duidelijk lager dan eerder” zijn',
        'Bonus volgt de totale omzetgroei van de winkel',
        'De beste week van de laatste maand telt'
      ],
      why: 'Vaag (‘duidelijk lager’), één beste week en totale omzet leiden tot ruzie: er is geen helder beginniveau, of het cijfer hangt niet van jouw werk af. Tellen per honderd bestellingen en een vast niveau over een kwartaal zijn helder.'
    },
    {
      id: 'b7',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'offer',
      level: 3,
      source: { lesson: 'pm.consult.valuefee', quote: 'Het deel van een fee dat afhangt van een gemeten resultaat.' },
      q: 'Van een adviseursfee is 40% een succesfee op besparingen die de adviseur zelf helpt berekenen. Wat beschermt de onafhankelijkheid het best?',
      options: [
        'De controller van de klant rekent, methode vooraf vast',
        'In het eindrapport melden dat de fee eraan hangt',
        'Een collega van het eigen kantoor kijkt de berekening na',
        'Besparingen 10% naar beneden afronden, als voorzichtige claim'
      ],
      answer: 'De controller van de klant rekent, methode vooraf vast',
      why: 'Het risico: het inkomen hangt aan een getal dat de adviseur zelf meet. Het schoonst is dat de klant meet, met een methode die vóór het werk vaststaat. Melden, intern nakijken en afronden laten het getal bij de adviseur.'
    },
    {
      id: 'b8',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De kans op een risico maal de extra dagen die het zou kosten.' },
      kind: 'mc',
      q: 'Je rekent per klus het gemiddelde aantal extra dagen. Klus 1: 30% kans op 12. Klus 2: 25% op 8, 50% op 3, 10% op 15. Welke krijgt meer dagen?',
      options: [
        'Klus 1: 3,6 dagen meer',
        'Klus 2: 14 dagen meer',
        'Klus 2: 1,4 dagen meer',
        'Klus 1: 1,4 dagen meer'
      ],
      answer: 'Klus 2: 1,4 dagen meer',
      why: 'Kans maal dagen. Klus 1: 0,3 × 12 = 3,6. Klus 2: 2 + 1,5 + 1,5 = 5. Dus klus 2, met 1,4 dagen meer. Tel je dagen op zonder kans, dan reken je tegenvallers die meestal niet allemaal komen.'
    },
    {
      id: 'b9',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'De laagste prijs die je accepteert; daaronder zeg je nee.' },
      q: 'December: 16 zekere dagen à €1.300. Een nieuwe klant wil in die weken vaste-prijswerk dat kan uitlopen. Wat is je ondergrens?',
      options: [
        'Gewoon 16 × je dagtarief: lager schept een precedent',
        'Het klantbudget min wat korting, om te winnen',
        'Je laatste vaste-prijsofferte: die accepteerde de markt',
        'Wat het zekere werk oplevert, plus uitloopopslag'
      ],
      answer: 'Wat het zekere werk oplevert, plus uitloopopslag',
      why: 'Neem je het nieuwe werk aan, dan loop je 16 × €1.300 = €20.800 mis: dat is het minimum, plus iets voor dagen die je gratis werkt bij uitloop. Klantbudget en oude offerte zeggen niet of de ruil loont.'
    },
    {
      id: 'b10',
      topic: 'offer',
      level: 4,
      source: { lesson: 'pm.consult.bid', quote: 'Werken tegen dagtarief met een maximum waarboven je stopt of opnieuw afspreekt.' },
      kind: 'best',
      q: 'Een ziekenhuislab wil een studie die 20 of 55 dagen kan kosten. De financieel directeur eist een plafond. Welk contract is het beste?',
      options: [
        'Eerst 10 dagen vast, dan per dag met maximum',
        'Vaste prijs voor 55 dagen: zekerheid voor hen',
        'Vaste prijs voor 20 dagen: uitloop draag jij',
        'Dagtarief zonder plafond: gewerkte dagen betaald'
      ],
      answer: 'Eerst 10 dagen vast, dan per dag met maximum',
      close: 'Vaste prijs voor 55 dagen: zekerheid voor hen',
      why: 'Bij zo’n brede marge is één vaste prijs een gok. Na een korte vaste fase weet je genoeg voor een eerlijk maximum. De prijs voor 55 dagen is duur en wint alleen als zij zekerheid boven alles wil.'
    },
    {
      id: 'b11',
      topic: 'advisor',
      level: 1,
      source: { lesson: 'pm.consult.trust', quote: 'Of je doet wat je zegt, op het moment dat je het zei.' },
      kind: 'match',
      q: 'Vertrouwen heeft vier delen. Koppel elke opmerking van je manager aan het juiste deel.',
      pairs: [
        [ '“Alle drie de interviews deed je, notities elke avond.”', 'Betrouwbaarheid' ],
        [ '“Je antwoorden hielden stand toen de controller doorvroeg.”', 'Geloofwaardigheid' ],
        [ '“Ben ik wel de juiste om dit te leiden?”', 'Nabijheid' ],
        [ '“Je wilde vooral bewijzen dat je het al zag.”', 'Eigenbelang' ]
      ],
      why: 'Beloofd en gedaan: betrouwbaarheid. Weten waarover je praat: geloofwaardigheid. Iets durven vragen dat ze niemand anders vraagt: nabijheid. Met jezelf bezig zijn: eigenbelang, en dat verlaagt het vertrouwen.'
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
      q: 'Vul het getal in.',
      text: 'Vertrouwen: geloofwaardigheid 5, betrouwbaarheid 4, nabijheid 3, eigenbelang 2 geeft 6. Wordt eigenbelang 4, dan is de score ___ .',
      accept: [ '3' ],
      choices: [ '3', '4', '6', '8' ],
      why: 'Vertrouwen is de eerste drie opgeteld, gedeeld door eigenbelang: 12 / 2 = 6, daarna 12 / 4 = 3. Merkt een klant dat je vooral aan jezelf denkt, dan telt goed zijn veel minder.'
    },
    {
      id: 'b13',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Je lost het probleem samen op, klant en adviseur brengen elk in wat ze weten (Block).' },
      kind: 'match',
      q: 'Drie klanten vragen je iets. Koppel elk verzoek aan de rol die de klant van je vraagt.',
      pairs: [
        [
          '“Planner is met verlof: maak jij het rooster?”',
          'Extra handen'
        ],
        [ '“Welke vestiging moet dicht? Wij volgen je.”', 'Expertrol' ],
        [
          '“Zoek met ons team uit waarom retouren stijgen.”',
          'Samenwerkingsrol'
        ]
      ],
      why: 'Bouwen volgens hun regels is capaciteit: extra handen. Een advies dat ze volgen: expert. Samen uitzoeken, jij met de methode en zij met de werkvloer: samenwerking.'
    },
    {
      id: 'b14',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Als expert, extra handen of samenwerker help je anders, en elke rol heeft een prijs' },
      kind: 'best',
      q: 'Een bakkerijketen stuurt sinds een update verkeerde aantallen naar de ovens. Vóór het weekend moet het goed; alleen jij snapt het systeem. Beste rol?',
      options: [
        'Samenwerken: werkgroep met filiaalmanagers en IT',
        'Procesadviseur: IT helpen zelf de oorzaak vinden',
        'Expert: zelf oplossen en daarna uitleggen',
        'Extra handen: controles van de IT-manager uitvoeren'
      ],
      answer: 'Expert: zelf oplossen en daarna uitleggen',
      close: 'Samenwerken: werkgroep met filiaalmanagers en IT',
      why: 'Er is haast en alleen jij hebt de kennis: zelf oplossen, daarna uitleggen. Samen bouwen wint als er weken zijn. Als extra handen volg je een IT-manager die de oorzaak niet kent.'
    },
    {
      id: 'b15',
      topic: 'advisor',
      level: 2,
      source: { lesson: 'pm.consult.roles', quote: 'Een helper die de klant helpt zijn eigen probleem te zien en op te lossen (Schein).' },
      q: 'Ontslag uit het ziekenhuis duurt lang; verpleegkundigen en artsen zien het heel anders. Je wilt dat zij het zelf oplossen. Volgende stap?',
      options: [
        'Zelf een week data bestuderen en de oorzaak presenteren',
        'Beide groepen hun stappen laten tekenen en vergelijken',
        'De directeur cijfers van vergelijkbare ziekenhuizen geven',
        'De ontslagplanning een maand zelf overnemen'
      ],
      answer: 'Beide groepen hun stappen laten tekenen en vergelijken',
      why: 'Tekenen beide groepen het zelf, dan zien ze waar hun beelden verschillen; vaak zit daar het probleem. Wat ze zelf vinden voeren ze ook uit. Eigen diagnose of benchmark geeft jou het antwoord, niet hen.'
    },
    {
      id: 'b16',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Overal mee instemmen zonder ernaar te handelen; een vorm van weerstand die op steun lijkt.' },
      q: 'Drie weken geleden zei de financieel directeur: “Helemaal eens, we beginnen.” Niets veranderde, haar mails zijn kort. Wat doe je?',
      options: [
        'De actielijst met deadlines mailen, assistent in cc',
        'De voordelen opnieuw tonen, met wat wachten kost',
        'De CEO vragen haar aan de acties te herinneren',
        'Onder vier ogen vragen wat het starten moeilijk maakt'
      ],
      answer: 'Onder vier ogen vragen wat het starten moeilijk maakt',
      why: 'Alles goedkeuren en niets doen is weerstand die op steun lijkt. Meer logica of druk maakt het erger. Benoem rustig wat je ziet, vraag wat het moeilijk maakt, en laat haar antwoorden.'
    },
    {
      id: 'b17',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 3,
      source: { lesson: 'pm.consult.resistance', quote: 'Een werkelijke zorg die verdwijnt zodra je hem beantwoordt.' },
      kind: 'all',
      q: 'Je laat een logistiek directeur zien dat leveringen te laat zijn. Welke reacties zijn weerstand en geen echt bezwaar? Kies alle juiste.',
      options: [
        '“Die cut-off mist de laatste veerboot naar het eiland.”',
        '“Nu per weekdag. Nu per klant. Nu per chauffeur.”',
        '“Overwerk staat tegen vol tarief: de besparing is te hoog.”',
        '“Geldt de nieuwe regel ook voor spoedorders?”',
        '“Het is houding: als ze wilden, was het op tijd.”'
      ],
      answers: [
        '“Nu per weekdag. Nu per klant. Nu per chauffeur.”',
        '“Het is houding: als ze wilden, was het op tijd.”'
      ],
      why: 'Een echt bezwaar heeft een feit dat je kunt nagaan en verdwijnt als je het beantwoordt: veerboot, tarief, spoedorders. Eindeloos nieuwe doorsneden en moraliseren over mensen zijn weerstand: ze komen steeds terug.'
    },
    {
      id: 'b18',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een veranderend probleem met veel oorzaken en geen pasklare oplossing (Schein).' },
      kind: 'all',
      q: 'Een puzzel heeft een vaste vraag en een vindbaar antwoord; een warboel blijft schuiven. Welke zijn een warboel? Kies alle juiste.',
      options: [
        'Eén machine op een lijn oververhit ’s middags; er zijn sensorlogs',
        'Twee klantenservices samenvoegen, doelen en managers wisselen',
        'Twaalf goedkeuringsstappen terugbrengen tot wat de wet eist',
        'Een universiteit wil “een betere studentervaring”',
        'Toetsen of het model de wintervraag onderschat'
      ],
      answers: [
        'Twee klantenservices samenvoegen, doelen en managers wisselen',
        'Een universiteit wil “een betere studentervaring”'
      ],
      why: 'Een puzzel kun je toetsen: een storing, een wettelijk minimum, een model tegen oude data. Een warboel heeft veel oorzaken en geen vaste maat voor succes: fuseren met wisselende doelen, of een vage wens.'
    },
    {
      id: 'b19',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'Een kleine stap die je samen zet, waarna je het effect bekijkt en de volgende kiest.' },
      q: 'Een winkeldirecteur wil “moreel en prestaties herstellen”. Regio’s verschillen, managers wisselen, niemand kent het probleem. Welk voorstel?',
      options: [
        'Zes maanden in vier fasen, plan vooraf vast',
        'Eerst 4.000 medewerkers enquêteren voor betrouwbare data',
        'Twee weken in drie winkels, dan samen één proef',
        'Een workshop over de gewenste cultuur, daarna uitrol'
      ],
      answer: 'Twee weken in drie winkels, dan samen één proef',
      why: 'Niemand kent het probleem en alles schuift: een groot plan is een gok. In drie heel verschillende winkels zie je wat speelt, en een kleine proef toont wat helpt. Een enquête duurt lang en geeft vooral meningen.'
    },
    {
      id: 'b20',
      topic: 'advisor',
      level: 4,
      source: { lesson: 'pm.consult.humble', quote: 'bouw een persoonlijke relatie op niveau 2, vraag nederig en zet kleine adaptieve stappen' },
      q: 'Een CEO die je goed kent, vraagt donderdag extra budget voor zijn lievelingsproject. Jouw cijfers: het mist zijn doel ruim. Hij weet dat nog niet. Beste aanpak?',
      options: [
        'Vóór donderdag onder vier ogen zeggen en opties bespreken',
        'Donderdag de cijfers in de stuurgroep leggen: die beslist',
        'Nu voorzichtig polsen en na donderdag de analyse geven',
        'De analyse eerst nog twee weken steviger onderbouwen'
      ],
      answer: 'Vóór donderdag onder vier ogen zeggen en opties bespreken',
      why: 'Hij vraagt donderdag geld, dus hij moet het vóór die tijd weten, en onder vier ogen kan hij schrikken en vragen. In de stuurgroep staat hij voor schut. Polsen of nog twee weken onderzoek komt na het besluit.'
    },
    {
      id: 'b21',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'De klant vooraf en schriftelijk vertellen over elke band die je advies kan beïnvloeden.' },
      kind: 'all',
      q: 'Je adviseert welke van vier leveranciers een verpakkingslijn levert. Wat meld je vooraf schriftelijk? Kies alle juiste.',
      options: [
        'Je zus bezit 30% van een leverancier',
        'Tot twee jaar geleden werkte je bij een leverancier',
        'Je volgde een openbaar webinar van een leverancier',
        'Je kantoor heeft aandelen in een moederbedrijf',
        'De inkoopmanager van de klant studeerde aan jouw universiteit'
      ],
      answers: [
        'Je zus bezit 30% van een leverancier',
        'Tot twee jaar geleden werkte je bij een leverancier',
        'Je kantoor heeft aandelen in een moederbedrijf'
      ],
      why: 'Meld elke band die je advies kan buigen: familiebezit, een vorige werkgever, aandelen van je kantoor in het moederbedrijf. Een openbaar webinar of dezelfde universiteit geeft je geen belang bij een leverancier.'
    },
    {
      id: 'b22',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Wat je bij de ene klant leert weghouden bij anderen: geen namen, getallen of documenten.' },
      kind: 'mc',
      q: 'Je rondde een project af bij een cementfabriek. De enige andere cementfabriek van het land vraagt wat je daar deed. Wat doe je?',
      options: [
        'Algemene lessen delen; meer alleen na toestemming',
        'Anoniem vertellen, wel met de precieze besparingscijfers',
        'Alles vertellen: het project is af',
        'Niets zeggen over welk eerder project ook'
      ],
      answer: 'Algemene lessen delen; meer alleen na toestemming',
      why: 'Wat je bij de ene klant leert, blijft daar. Met twee cementfabrieken is ook een naamloos verhaal met cijfers herkenbaar. Algemene lessen mogen; meer alleen met toestemming van de eerste klant.'
    },
    {
      id: 'b23',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Alleen de data vragen en bewaren die je vraag nodig heeft.' },
      kind: 'all',
      q: 'Een pakketbedrijf vraagt waarom thuisbezorging te laat is en biedt alle data aan. Welke dataverzoeken passen bij de vraag? Kies alle juiste.',
      options: [
        'Vertraging per dag en depot, laatste halfjaar',
        'De volledige GPS-historie, voor latere vragen',
        'Geplande en echte aankomst per route, chauffeurs gecodeerd',
        'Privéadressen, om de woon-werkafstand te zien',
        'Namen van de traagste chauffeurs, om hen aan te spreken'
      ],
      answers: [
        'Vertraging per dag en depot, laatste halfjaar',
        'Geplande en echte aankomst per route, chauffeurs gecodeerd'
      ],
      why: 'Vraag alleen wat de vraag nodig heeft. Vertraging per depot en tijden per route tonen waar en wanneer het misgaat, zonder namen. Adressen, namen en ‘voor het geval dat’ raken privacy zonder te helpen.'
    },
    {
      id: 'b24',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'De overeenkomst die de AVG eist als je persoonsgegevens in opdracht van de klant verwerkt.' },
      kind: 'all',
      q: 'Een verwerkersovereenkomst is nodig als je voor de klant persoonsgegevens verwerkt. Bij welke taken dus? Kies alle juiste.',
      options: [
        'Ziekteverzuim per medewerker, met naam, analyseren',
        'Temperatuurdata van een koelhuis analyseren',
        'Klachtenmails met namen en telefoonnummers doorwerken',
        'Pallets per magazijnzone tellen, zonder namen',
        'Het gepubliceerde jaarverslag van een concurrent lezen'
      ],
      answers: [
        'Ziekteverzuim per medewerker, met naam, analyseren',
        'Klachtenmails met namen en telefoonnummers doorwerken'
      ],
      why: 'Het gaat om gegevens over herkenbare mensen: verzuim met naam en klachten met naam en nummer. Temperaturen, palletaantallen en een openbaar jaarverslag bevatten die niet.'
    },
    {
      id: 'b25',
      topic: 'ethics',
      level: 2,
      source: { lesson: 'pm.consult.data', quote: 'Namen vervangen door codes, zodat mensen niet direct herkenbaar zijn.' },
      q: 'Project klaar. De overeenkomst zegt: data verwijderen. Je wilt de gecodeerde stoplogs houden om een model voor een andere klant te testen. Wat doe je?',
      options: [
        'Verwijderen; wil je iets houden, schriftelijk vragen',
        'Houden: gecodeerde data zijn geen persoonsgegevens',
        'Bewaren in je eigen versleutelde cloud',
        'Zonder codes aan de andere klant geven'
      ],
      answer: 'Verwijderen; wil je iets houden, schriftelijk vragen',
      why: 'De overeenkomst bepaalt wanneer data weg moeten, en klantkennis blijft bij die klant. Gecodeerde data zijn nog te herleiden, en je eigen cloud is niet afgesproken. Hergebruik vraag je eerst schriftelijk.'
    },
    {
      id: 'b26',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'best',
      q: 'Een directeur laat je 30 planners interviewen. In vertrouwen: zijn plan schrapt tien banen, maar jij moet zeggen “beter werken”. Beste reactie?',
      options: [
        'Doen met zijn formulering: zijn vertrouwen telt',
        'Weigeren: de planners mogen het echte doel niet weten',
        'Alleen doen als hij eerlijk is, anders wachten',
        'Doen, en één planner stilletjes waarschuwen'
      ],
      answer: 'Alleen doen als hij eerlijk is, anders wachten',
      close: 'Weigeren: de planners mogen het echte doel niet weten',
      why: 'Met zijn zin misleid je mensen over hun baan; stiekem vertellen breekt zijn vertrouwen. Geef hem de keuze: hij zegt wat het kan betekenen, of de interviews wachten. Weigeren wint als hij geen van beide wil.'
    },
    {
      id: 'b27',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'ethics',
      level: 3,
      source: { lesson: 'pm.consult.dilemmas', quote: 'Een keuze waarin twee legitieme waarden botsen, zodat geen optie schoon is.' },
      kind: 'all',
      q: 'Soms botsen twee goede dingen, soms is iets gewoon fout. Waar botsen twee goede waarden? Kies alle juiste.',
      options: [
        'Sponsor wil zwakke afdelingen uit de bestuursgrafiek, om mensen te sparen',
        'Teamleider wil vertrekken, geheim; sponsor vraagt naar vertrekkers',
        'Dagen factureren die je later onbetaald inhaalt, voor zijn budget',
        'Zuinigste rooster botst met schooltijden van 15 operators'
      ],
      answers: [
        'Teamleider wil vertrekken, geheim; sponsor vraagt naar vertrekkers',
        'Zuinigste rooster botst met schooltijden van 15 operators'
      ],
      why: 'Haar geheim bewaren én eerlijk zijn tegen de sponsor; geld sparen én gezinnen ontzien: daar moet je wegen. Cijfers weglaten misleidt het bestuur, en nog niet gewerkte dagen factureren klopt niet, ook als je ze later werkt.'
    },
    {
      id: 'b28',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Je deel in een opdracht beëindigen omdat je niet kunt instaan voor wat er gevraagd wordt.' },
      q: 'Het plan haalde 3 van 4 proeflocaties niet. De sponsor wil in de samenvatting “de meeste niet”; de tabel blijft staan. Wat doe je?',
      options: [
        'Terugtrekken: nu is het niet meer jouw rapport',
        'Akkoord: het blijft waar, de tabel toont alles',
        'Akkoord, en de tabel weg voor consistentie',
        'Weigeren: zonder “drie van vier” stop je'
      ],
      answer: 'Akkoord: het blijft waar, de tabel toont alles',
      why: 'Drie van vier ís de meeste, en wie meer wil weten leest de tabel. Bewaar een ultimatum voor iets dat misleidt, zoals “op sommige locaties”. De tabel weghalen zou dat wel doen.'
    },
    {
      id: 'b29',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Geen publieke ruzie, geen verhalen op de volgende netwerkbijeenkomst.' },
      q: 'Je stapte uit een opdracht na ruzie over een rapport. Maanden later vraagt een journalist waarom. Wat zeg je?',
      options: [
        'Vertellen zonder namen: de klant blijft onherkenbaar',
        'Over een oud-klant zwijg je; de opdracht paste niet',
        'Het hele verhaal: je bent weg en de feiten kloppen',
        'Alleen zeggen: “vraag het hen, ik had mijn redenen”'
      ],
      answer: 'Over een oud-klant zwijg je; de opdracht paste niet',
      why: 'Vertrouwelijkheid stopt niet als je weg bent. Ook zonder namen raden lezers vaak wie het is, en ‘off the record’ beschermt niets zodra je het zei. Ook een veelzeggende hint schaadt hen. Kort en neutraal houdt jou en de klant veilig.'
    },
    {
      id: 'b30',
      topic: 'ethics',
      level: 4,
      source: { lesson: 'pm.consult.walkaway', quote: 'Terugtreden is de laatste stap: breng het eerst onder vier ogen in, leg het vast, en draag het gedane werk over.' },
      kind: 'best',
      q: 'Een sponsor wil jouw naam onder een prognose voor de bank. Volgens jouw data 30% te hoog; hij weigert vandaag. Beste volgende stap?',
      options: [
        'Vandaag terugtreden: je staat er niet achter',
        'De CFO van de klant vragen de sponsor te overrulen',
        'Onder vier ogen een tekenbare versie voorstellen',
        'Tekenen met voetnoot dat jij lager schat'
      ],
      answer: 'Onder vier ogen een tekenbare versie voorstellen',
      close: 'Vandaag terugtreden: je staat er niet achter',
      why: 'Toon je data, bied een versie die je wel tekent en leg je zorg kort vast. Wijst hij die af, dan is opstappen de stap. Een voetnoot wordt gemist; de CFO erbij voelt als verraad.'
    },
    {
      id: 'b31',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Een probleem dicht bij wat je oploste, dat je zag terwijl je het werk deed.' },
      kind: 'all',
      q: 'Bij een omstelproject in een zuivelfabriek zie je dat de koelhuisvoorraad niet klopt. Buiten je scope. Hoe breng je het slim ter sprake? Kies alle juiste.',
      options: [
        'Bij de afsluiting kort noemen en vragen of ze willen praten',
        'Halverwege bij de sponsor aandringen op een bredere scope',
        'In het eindrapport als korte observatie met bewijs',
        'Weekoverleg na weekoverleg herhalen tot er een project komt',
        'Zelf ’s avonds uitzoeken en gratis aanbieden'
      ],
      answers: [
        'Bij de afsluiting kort noemen en vragen of ze willen praten',
        'In het eindrapport als korte observatie met bewijs'
      ],
      why: 'Meld het één keer, als de klant vooruitkijkt, en laat hem kiezen. Herhalen of halverwege meer werk zoeken lijkt verkopen; gratis uitzoeken geeft je tijd weg zonder dat hij erom vroeg.'
    },
    {
      id: 'b32',
      topic: 'grow',
      level: 1,
      source: { lesson: 'pm.consult.account', quote: 'Onbetaald contact na een project om te checken of het resultaat standhoudt, zonder pitch.' },
      q: 'Vier maanden na je project mailt de controller: kun je “even snel” de besparingstracker voor twee nieuwe lijnen bouwen? Zo’n vier dagen. Wat doe je?',
      options: [
        'In een paar avonden gratis bouwen als relatiecadeau',
        'Half uur tips bellen, bouwen als betaalde klus',
        'Dezelfde dag een offerte van vier dagen sturen',
        'Uitleggen dat het project is afgesloten en je klaar bent'
      ],
      answer: 'Half uur tips bellen, bouwen als betaalde klus',
      why: 'Een half uur helpen houdt de relatie goed en je leert wat ze echt nodig heeft. Vier dagen gratis leert haar dat jouw tijd niets kost. Meteen een offerte is te vroeg; weigeren is onnodig.'
    },
    {
      id: 'b33',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'De dagen die een klant betaalt, voor een zelfstandige meestal 120 tot 140 per jaar.' },
      q: 'Je wilt €175.000 omzet à €1.400 per dag. Je hebt 210 werkdagen; 40% gaat naar acquisitie en admin. Haalbaar?',
      options: [
        'Ruim: 210 dagen is genoeg voor 125 declarabele',
        'Nee: je declareert maar 40%, dus 84 dagen',
        'Nee: je hebt 175 declarabele dagen nodig',
        'Net: 125 dagen nodig, ongeveer 126 beschikbaar'
      ],
      answer: 'Net: 125 dagen nodig, ongeveer 126 beschikbaar',
      why: '40% gaat niet op de rekening, dus 60% van 210 = 126 dagen. €175.000 / €1.400 = 125. Het past net, zonder ruimte voor ziekte of een rustige maand: verhoog je tarief of verlaag het doel.'
    },
    {
      id: 'b34',
      lintOk: 'offtopic: short distractor, plausible in this scene',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Een verhaal van één A4 over een project, met getallen ervoor en erna, gebruikt met toestemming.' },
      q: 'Voor je website wil je een korte magazijncase; de klant vindt het goed. Welke tekst is het sterkst?',
      options: [
        'Orderpicken van 4,8 naar 3,1 minuten; “het blijft”, zegt de directeur',
        '14 workshops gegeven en een rapport met 35 aanbevelingen',
        'Magazijnkosten dubbelcijferig omlaag; het management was zeer tevreden',
        'Orderpicken nu 3,1 minuten, beste van de groep, met onze methode'
      ],
      answer: 'Orderpicken van 4,8 naar 3,1 minuten; “het blijft”, zegt de directeur',
      why: 'Sterk: een getal ervoor en erna, en een zin van de klant. Activiteiten zeggen wat je deed, niet wat veranderde. Zonder beginpunt kun je niets nagaan.'
    },
    {
      id: 'b35',
      topic: 'grow',
      level: 2,
      source: { lesson: 'pm.consult.practice', quote: 'Het deel van je offertes dat werk oplevert, zoals één op de drie.' },
      q: 'Vier offertes staan uit; je wint er gemiddeld één op de vier, start duurt drie maanden. Je wilt elke maand een project. Wat nu?',
      options: [
        'Niets: vier offertes dekken vier maanden',
        'Eerst de vier antwoorden afwachten',
        'Meer offertes schrijven: deze leveren één project',
        'Je tarief verhogen, zodat één project genoeg is'
      ],
      answer: 'Meer offertes schrijven: deze leveren één project',
      why: 'Eén op de vier betekent dat deze vier samen ongeveer één project opleveren. Wat je nu niet schrijft, merk je over drie maanden als gat. Een hoger tarief verlaagt je winkans.'
    },
    {
      id: 'b36',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Een bewering over een probleem waar mensen het oneens mee kunnen zijn.' },
      kind: 'all',
      q: 'Welke artikeltitels geven een standpunt waar een klant het oneens mee kan zijn? Kies alle juiste.',
      lintOk: 'a title that sounds like an opinion and that nobody can disagree with, which is the mistake the lesson warns about',
      options: [
        'Wachttijden dalen sneller met de ontslagplanner onder de afdeling',
        'Waarom operational excellence belangrijker is dan ooit',
        'Vijf trends in magazijnautomatisering voor 2027',
        'Veiligheidsvoorraad dekt vooral prognosepolitiek, niet vraagschommeling',
        'Wat twintig jaar verbeterprojecten ons leerden',
        'Stop met gemiddelde doorlooptijd: die verbergt pijnlijke orders'
      ],
      answers: [
        'Wachttijden dalen sneller met de ontslagplanner onder de afdeling',
        'Veiligheidsvoorraad dekt vooral prognosepolitiek, niet vraagschommeling',
        'Stop met gemiddelde doorlooptijd: die verbergt pijnlijke orders'
      ],
      why: 'Een standpunt kun je betwisten, en je kunt erin ongelijk hebben. Een algemeen onderwerp, een trendlijst en een terugblik geven de lezer niets om te accepteren of te verwerpen.'
    },
    {
      id: 'b37',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'gebouwd op je eigen geanonimiseerde cases en begroot als tijd' },
      kind: 'all',
      q: 'Je schrijft anoniem over een busbedrijf met als enige in de provincie een elektrische remise. Wat maakt de klant toch herkenbaar? Kies alle juiste.',
      lintOk: 'the cause feels like the most private detail, but it points to nobody; the break rosters belong to the case',
      options: [
        'De enige elektrische remise van de provincie',
        'Vertrekvertragingen daalden ongeveer een derde',
        'De plaatsnaam van de remise',
        'De oorzaak lag in de pauzeroosters',
        '143 bussen en de openingsdatum van de remise'
      ],
      answers: [
        'De enige elektrische remise van de provincie',
        'De plaatsnaam van de remise',
        '143 bussen en de openingsdatum van de remise'
      ],
      why: 'In een kleine groep wijst een uniek kenmerk, een plaats of een exacte vloot de klant aan. Het patroon en de grootte van het effect niet. Haal weg wat identificeert en laat de klant het lezen.'
    },
    {
      id: 'b38',
      topic: 'grow',
      level: 3,
      source: { lesson: 'pm.consult.thought', quote: 'Alles wat je weet gewoon publiceren, omdat klanten je toch inhuren om het toe te passen.' },
      q: 'Een prospect: “Waarom betalen voor je beoordelingsmodel? Je geeft het gratis weg in je artikel.” Beste antwoord?',
      options: [
        '“Klopt, ik haal het model uit het artikel.”',
        '“Dat is de simpele versie; betalende klanten krijgen de echte.”',
        '“Het artikel is marketing; mijn beste methoden publiceer ik niet.”',
        '“Het model is makkelijk; je data en mensen vullen is het werk.”'
      ],
      answer: '“Het model is makkelijk; je data en mensen vullen is het werk.”',
      why: 'Het model mag gratis zijn: de goede cijfers vinden en mensen meekrijgen is wat hij betaalt. Doen alsof het echte model geheim is, maakt je artikel ongeloofwaardig; weghalen verbergt wat je kunt.'
    },
    {
      id: 'b39',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Bekende, herhaalbare problemen waarbij de klant efficiëntie koopt (Maister).' },
      kind: 'match',
      q: 'Drie klanten zoeken een adviseur. Welk soort werk koopt elk?',
      pairs: [
        [
          'Nutsbedrijf: nieuwe regels die niemand nog toepaste',
          'Denkwerk'
        ],
        [
          'Fabrikant: iemand die drie fabrieksverhuizingen leidde',
          'Ervaringswerk'
        ],
        [ 'Retailer: standaard voorraadaudit, zo goedkoop mogelijk', 'Procedurewerk' ]
      ],
      why: 'Nieuw probleem: je betaalt voor vers denkwerk. Eerder gezien: je koopt ervaring. Herhaalbaar werk: je koopt efficiëntie, en de prijs daalt meestal naarmate werk die kant op schuift.'
    },
    {
      id: 'b40',
      topic: 'grow',
      level: 4,
      source: { lesson: 'pm.consult.scale', quote: 'Het deel van je omzet dat van je grootste klant komt.' },
      q: 'Van je €210.000 jaaromzet komt €84.000 van je grootste klant en €60.000 van de tweede. Beste conclusie?',
      options: [
        'Prima: de grens is de helft, jij zit op 40%',
        'Bijsturen: samen 69%, twee klanten mogen geen helft',
        'Juridisch probleem: boven 25% ben je werknemer',
        '40% is boven de vuistregel van een derde: afbouwen'
      ],
      answer: '40% is boven de vuistregel van een derde: afbouwen',
      why: '84 van 210 is 40%. Valt die klant weg, dan ben je bijna half je inkomen kwijt, en dan durf je minder snel nee te zeggen. De vuistregel kijkt naar je grootste klant en is geen wet.'
    },
    {
      id: 'b41',
      topic: 'offer',
      level: 1,
      source: { lesson: 'pm.consult.proposal', quote: 'Vraag vroeg hoe de keuze gemaakt wordt, en door wie.' },
      kind: 'mc',
      q: 'Inkoop vraagt drie bureaus om een offerte: prijstabel, maximaal drie pagina’s. Wat is vóór het schrijven het nuttigst?',
      options: [
        'Vragen wat de twee andere bureaus per dag rekenen',
        'Vragen wie beoordeelt en waarop, en de sponsor spreken',
        'Je methode en modellen op die pagina’s plannen',
        'Vooraf korting aanbieden'
      ],
      answer: 'Vragen wie beoordeelt en waarop, en de sponsor spreken',
      why: 'Zoek eerst uit hoe en door wie gekozen wordt. Dan beantwoorden je drie pagina’s wat de beslissers willen zien, en kan de sponsor je opzet verdedigen. Tarieven van anderen, methode en korting helpen daar niet bij.'
    },
    {
      id: 'b42',
      topic: 'ethics',
      level: 1,
      source: { lesson: 'pm.consult.independence', quote: 'Een situatie waarin je eigen voordeel het advies kan buigen.' },
      q: 'Moet de klant zijn IT-contract verlengen? Je eigen kantoor verdient aan die leverancier op een ander project. Wat doe je?',
      options: [
        'Adviseren op de data en niets melden',
        'Niet verlengen adviseren, zodat niemand partijdigheid vermoedt',
        'Vooraf schriftelijk melden, dan onderbouwd adviseren',
        'Weigeren: de klant kan je motieven niet controleren'
      ],
      answer: 'Vooraf schriftelijk melden, dan onderbouwd adviseren',
      why: 'Hoort de klant het later, dan gelooft hij je niet meer. Meld het vooraf, dan weegt hij zelf. Expres tegen adviseren is ook gekleurd. Weigeren past pas als je niet eerlijk kunt oordelen.'
    }
  ],
};

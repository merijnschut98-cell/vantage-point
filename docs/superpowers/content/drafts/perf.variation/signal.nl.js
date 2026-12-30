// perf.variation (Nederlands, concept): onderwerp V1 Signaal en ruis, vier niveaus: elk cijfer beweegt, een grafiek met grenzen lezen, signaal en ruis in het overleg (met de regel voor rood), een team dat anders naar rood kijkt.
// Alle bedrijven en getallen zijn verzonnen. Grenzen worden gelezen, niet uitgerekend.
export default {
  lessons: [
    {
      id: 'perf.variation.normal',
      gist: 'Een cijfer beweegt elke week, ook als niemand iets verandert; zet de weken op een rij voor je over de laatste praat.',
      title: 'Elk cijfer beweegt',
      pre: [
        {
          q: 'Een ploeg verandert drie weken lang niets aan haar werkwijze. Wat verwacht je van het aantal klachten per week?',
          options: [
            'Het daalt langzaam, omdat de ploeg meer ervaring krijgt',
            'Het aantal blijft gelijk, want de werkwijze is niet veranderd',
            'Het gaat op en neer, ook zonder dat iemand iets doet',
            'Het verandert pas als er een nieuwe klant bij komt',
          ],
          answer: 'Het gaat op en neer, ook zonder dat iemand iets doet',
          why: 'Ook gelijk werk geeft wisselende uitkomsten: de ene week belt een klant meer, de andere niet. Een cijfer staat bijna nooit stil.',
        },
      ],
      parts: [
        {
          id: 'move',
          title: 'Elke week anders',
          teach: [
            'Een weekcijfer is bijna nooit twee weken hetzelfde. Er valt een zieke uit, een levering komt later, een klus blijkt lastiger. Niemand heeft de werkwijze veranderd en toch is het cijfer anders.',
          ],
          why: ['Als je dit weet, schrik je niet van elk verschil. Je vraagt eerst of het meer is dan wat dit cijfer normaal doet.'],
          simpler: ['Denk aan je reistijd naar het werk. Je rijdt elke dag dezelfde weg, en toch ben je de ene dag sneller dan de andere. Daar hoeft niets aan de hand te zijn.'],
          ask: ['r0'],
        },
        {
          id: 'words',
          title: 'Ruis en signaal',
          model: { id: 'perf.variation.normal.words', after: 0 },
          teach: [
            'Het gewone op en neer van een cijfer heet ruis. Het komt uit veel kleine dingen die er altijd zijn.\n\nEen signaal is een verandering die groter of anders is dan die gewone ruis. Er is dan iets gebeurd, en het loont om te gaan kijken.',
          ],
          why: ['Met twee woorden kun je zeggen wat je ziet. Ruis vraagt geen verklaring per week; een signaal vraagt dat iemand in het werk gaat kijken.'],
          simpler: ['Denk aan de ruis van een radio. Het gesis is er altijd. Pas als je door het gesis heen een stem hoort, is er iets om naar te luisteren.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'row',
          title: 'Eerst de rij, dan de week',
          teach: [
            'Zet de weken op een rij, in de volgorde van de tijd, voor je iets over de laatste week zegt. In een rij zie je welke waarden gewoon zijn voor dit cijfer. Eén getal, of twee getallen naast elkaar, laat dat niet zien.',
          ],
          why: ['Zonder de rij is elk verschil met vorige week even groot. Met de rij zie je of zo’n verschil vaker voorkomt.'],
          simpler: ['Denk aan de lengte van een kind. Eén keer meten zegt weinig. Met de streepjes op de deurpost van een paar jaar zie je of het nu echt hard groeit.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'example',
          title: 'Een voorbeeld: levering op tijd',
          teach: [
            'Lees de grafiek zo: van links naar rechts loopt de tijd, elk punt is één week. Het percentage levering op tijd, dus het deel van de orders dat op de beloofde dag aankwam, staat omhoog. De as begint bij 70, niet bij nul. De ring wijst deze week aan.',
          ],
          why: ['Bovenaan zie je wat een overleg vaak ziet: één getal. Onderaan zie je dezelfde week met alles wat eraan voorafging.'],
          simpler: ['De twee plaatjes tonen dezelfde week. Boven zonder geschiedenis, onder met twintig weken erbij. Alleen onder kun je zien of het getal van deze week bijzonder is.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. De plantmanager zegt: “Vorige week 86, deze week 83. Wat is er misgegaan?” Je zet twintig weken op een rij. De levering op tijd ligt tussen 82 en 88 procent. In vier eerdere weken was het 83 of lager. 83 is dus niet nieuw voor deze fabriek. Je kunt eerlijk zeggen: ik zie nog niets ongewoons.',
          },
          pictures: [
            {
              id: 'perf.variation.normal.row',
              alt: 'Boven staat alleen week 20 met 83 procent; onder staat dezelfde week als laatste van twintig weken die tussen 82 en 88 liggen.',
            },
          ],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Drie procent gezakt. Wie legt mij dat uit?”',
      recall: [
        {
          q: 'In een magazijn is de werkwijze al een half jaar gelijk. Het aantal verkeerd gepakte orders was vorige week 9 en nu 12. Wat kun je zeggen?',
          options: [
            'Zo’n verschil kan gewone ruis zijn; bekijk eerst meer weken',
            'Er is iets veranderd, want het aantal is met een derde gestegen',
            'Er is niets veranderd, want de werkwijze is gelijk gebleven',
            'De ploeg pakt de orders minder zorgvuldig en moet worden aangesproken',
          ],
          answer: 'Zo’n verschil kan gewone ruis zijn; bekijk eerst meer weken',
          why: 'Uit twee getallen weet je niet hoeveel dit cijfer normaal beweegt. Ook een gelijke werkwijze sluit niet uit dat er iets anders is gebeurd, dus je kijkt naar de weken op volgorde.',
        },
        {
          kind: 'all',
          q: 'Welke van deze uitspraken gaan over ruis? Kies alle juiste antwoorden.',
          options: [
            'Een week iets lager, zoals vaker in de afgelopen maanden',
            'De doorlooptijd is na de verhuizing blijvend twee keer zo lang',
            'Een paar klachten meer of minder dan vorige week, zoals gebruikelijk',
            'Sinds de nieuwe leverancier komen er veel meer delen te laat binnen',
          ],
          answers: ['Een week iets lager, zoals vaker in de afgelopen maanden', 'Een paar klachten meer of minder dan vorige week, zoals gebruikelijk'],
          why: 'Ruis is het gewone op en neer. Een blijvende sprong na een gebeurtenis, zoals een verhuizing of een nieuwe leverancier, is iets anders en vraagt om kijken.',
        },
        {
          kind: 'order',
          q: 'Een manager belt dat het cijfer van vorige week slecht was. Je wilt nagaan of dat ongewoon is. Zet je stappen in de juiste volgorde.',
          items: [
            'Vraag de weekwaarden van de afgelopen maanden op',
            'Zet die waarden in een grafiek, in de volgorde van de tijd',
            'Vergelijk in die grafiek de laatste week met de weken ervoor',
            'Zeg tegen de manager of je iets ongewoons ziet',
          ],
          why: 'Zonder de waarden is er geen grafiek, en zonder grafiek valt er niets te vergelijken. Pas na het vergelijken heb je iets te zeggen.',
        },
        {
          q: 'Een manager vergelijkt het cijfer van deze week met dat van vorige week en schrikt. Waarom zegt die vergelijking op zichzelf te weinig?',
          options: [
            'Omdat je het doel dan niet meer kunt gebruiken om te sturen',
            'Omdat vorige week meestal slechter is gemeten dan deze week',
            'Omdat een manager zulke kleine verschillen toch niet belangrijk vindt',
            'Omdat twee getallen niet laten zien hoeveel het cijfer gewoonlijk beweegt',
          ],
          answer: 'Omdat twee getallen niet laten zien hoeveel het cijfer gewoonlijk beweegt',
          why: 'Het verschil tussen twee weken krijgt pas betekenis naast de verschillen die je eerder zag.',
        },
        {
          q: 'Van een cijfer lagen de laatste twintig weken tussen 40 en 55. Deze week is het 42, vorige week 52. Wat zeg je?',
          options: [
            'Tien punten lager is veel, dus er is zeker iets misgegaan',
            'Tien punten lager, maar 42 past nog in wat dit cijfer doet',
            'Het doel telt, dus de rij van twintig weken doet er niet toe',
            'Lager dan vorige week, dus de ploeg moet het uitleggen',
          ],
          answer: 'Tien punten lager, maar 42 past nog in wat dit cijfer doet',
          why: 'De weken ervoor laten zien dat waarden rond 42 gewoon voorkomen. Een groot verschil met vorige week is dan nog geen teken dat er iets is veranderd.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je bekijkt een cijfer dat elke week wordt gemeten. Koppel elk woord aan wat het betekent.',
          pairs: [
            ['Ruis', 'Het gewone op en neer van een cijfer'],
            ['Signaal', 'Een verandering die niet past bij het gewone op en neer'],
            ['De rij', 'De waarden van de weken, op volgorde van tijd'],
          ],
          why: 'Ruis is er altijd en vraagt niets. Bij een signaal ga je kijken wat er is gebeurd. De rij weken heb je nodig om te zien welke van de twee je hebt.',
        },
        {
          kind: 'best',
          q: 'Een teamleider vraagt: “Deze week 83, vorige week 86. Moet ik actie nemen?” Wat is het beste eerste antwoord?',
          options: [
            '“Laat me eerst een paar maanden op een rij zetten.”',
            '“Ja, drie punten lager is te veel om te laten liggen.”',
            '“Nee, een paar procent verschil is gewoon toeval.”',
            '“Dat hangt af van wie er die week aan het werk was.”',
          ],
          answer: '“Laat me eerst een paar maanden op een rij zetten.”',
          close: '“Nee, een paar procent verschil is gewoon toeval.”',
          why: 'Zonder de maanden ervoor weet je niet of dit gewoon is. Ja of nee zeggen op twee getallen is gokken, en een naam zoeken slaat die vraag over.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. In het maandagoverleg zegt de plantmanager: “Vorige week 86 procent op tijd, nu 83. Ik wil vandaag horen wat er mis is.” Je hebt de twintig weken bij je: ze liggen tussen 82 en 88.',
        ask: 'Wat zeg je?',
        model: 'Ik snap de zorg. Kijk even naar deze twintig weken: ze liggen tussen 82 en 88. In vier eerdere weken stond het op 83 of lager. Ik zie nu nog niets ongewoons. Ik stel voor dat we de weken blijven bijhouden, en dat ik meteen ga kijken als het uit dat gebied zakt.',
        rubric: ['Laat de rij zien in plaats van twee getallen', 'Zegt in gewone woorden dat niets ongewoons te zien is', 'Spreekt af wat er gebeurt als het wel anders wordt'],
        pushback: {
          lines: ['Zeg je dat drie procent niet uitmaakt?', 'Ik moet straks aan de directie uitleggen wat we eraan doen.'],
          model: 'Het maakt uit als het een verandering is, en dat zie ik nu niet. Wil je dat het hoger wordt dan het gewoonlijk is, dan is dat een verbetering van het hele proces, niet van deze week. Aan de directie kun je zeggen: we hebben gekeken, dit valt binnen wat we gewend zijn.',
          rubric: ['Neemt de zorg over de directie serieus', 'Scheidt deze week van het niveau dat beter moet', 'Geeft een zin die de manager kan gebruiken'],
        },
      },
      sayIt: 'Leg in 30 seconden uit waarom je eerst de weken op een rij zet voor je over de laatste praat.',
      terms: [
        { term: 'Ruis', def: 'Het gewone op en neer van een cijfer, uit kleine dingen die er altijd zijn.' },
        { term: 'Signaal', def: 'Een verandering die groter of anders is dan de gewone ruis.' },
        { term: 'Levering op tijd', def: 'Het deel van de orders dat op de beloofde dag aankwam.' },
      ],
    },
    {
      id: 'perf.variation.readchart',
      gist: 'Lees een grafiek met grenzen op twee dingen: een punt buiten de grenzen, of acht weken op rij aan één kant.',
      title: 'Een grafiek met grenzen lezen',
      pre: [
        {
          q: 'Je wilt in een grafiek laten zien hoe ver een weekcijfer normaal op en neer gaat. Waar haal je die grenzen vandaan?',
          options: [
            'Uit het doel dat dit jaar voor dit cijfer geldt',
            'Uit wat de klant minstens van ons verwacht',
            'Uit de weken die dit cijfer al achter de rug heeft',
            'Uit de beste weken van de laatste twaalf maanden',
          ],
          answer: 'Uit de weken die dit cijfer al achter de rug heeft',
          why: 'De grenzen komen uit de eigen weken van het cijfer, goede en slechte. Ze zeggen wat het gewoonlijk doet, niet wat iemand wil.',
        },
      ],
      parts: [
        {
          id: 'lines',
          title: 'De lijn en de twee grenzen',
          teach: [
            'Lees de grafiek zo. De lange streepjeslijn is het gemiddelde van de eerste twaalf weken, ongeveer 85. De twee stippellijnen zijn de bovengrens, ongeveer 93, en de ondergrens, ongeveer 77. Tussen de grenzen ligt de gewone ruis. Elk punt is een week levering op tijd; de as begint bij 70, niet bij nul.',
            'De grenzen komen uit de eerste twaalf weken. Zo zie je hoe het cijfer normaal beweegt, en houd je de latere weken daartegen. Twaalf weken is weinig, dus het zijn voorlopige grenzen. Zo’n twintig weken, als die er zijn, is beter.',
          ],
          why: [
            'Als je weet waar de lijnen vandaan komen, weet je dat ze geen doel en geen wens zijn.',
            'Voorlopig wil zeggen: bruikbaar om mee te beginnen, en met meer weken opnieuw te laten uitrekenen.',
          ],
          simpler: [
            'Denk aan de vangrails van een weg. De auto slingert een beetje, en dat is normaal. Pas als hij de rail raakt, is er iets aan de hand.',
            'Denk aan een nieuwe weegschaal. Na een paar metingen weet je ongeveer hoe ze wiebelt, maar met veel meer metingen weet je het zekerder.',
          ],
          pictures: [
            {
              id: 'perf.variation.readchart.noise',
              alt: 'Twintig weken levering op tijd met het gemiddelde op 85 en grenzen op 93 en 77. Alle punten liggen tussen de grenzen.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'rules',
          title: 'Twee regels voor een signaal',
          model: { id: 'perf.variation.readchart.rules', after: 1 },
          teach: [
            'Regel één: een punt buiten de grenzen is een signaal. Hieronder, in de bovenste grafiek, ligt week 17 onder de ondergrens, met een ring en de woorden “buiten de grenzen”. Er is die week waarschijnlijk iets gebeurd dat niet bij het gewone werk hoort.',
            'Regel twee: acht weken op rij aan dezelfde kant van het gemiddelde is ook een signaal, ook binnen de grenzen. In de onderste grafiek liggen week 13 tot en met 20 erboven: het haakje “acht boven het gemiddelde”. Sommige fabrieken nemen zeven of negen; volg de regel van de fabriek.\n\nEen verloopgrafiek (run chart) is een andere grafiek: zonder grenzen, en met de mediaan, de middelste waarde, als middellijn. Daar telt een reeks vaak al vanaf zes. Zie “Data in beeld: turflijst, pareto en verloopgrafiek”.',
          ],
          why: [
            'Een stabiel proces komt zelden buiten de grenzen. Gebeurt het toch, dan zit er waarschijnlijk iets bijzonders achter.',
            'Acht weken toevallig aan dezelfde kant is onwaarschijnlijk. Wie de regel van de klant kent, voorkomt discussie over dezelfde grafiek.',
          ],
          simpler: [
            'Denk aan je reistijd: die is meestal tussen de twintig en dertig minuten. Duurt het een keer een uur, dan is er vast iets gebeurd, zoals een ongeluk op de weg.',
            'Denk aan een muntje dat acht keer achter elkaar op kop valt. Elk kopje is gewoon, maar acht op een rij doet je het muntje eens goed bekijken.',
          ],
          pictures: [
            {
              id: 'perf.variation.readchart.signals',
              alt: 'Twee grafieken met dezelfde lijnen: in de bovenste ligt week 17 onder de ondergrens, in de onderste liggen week 13 tot en met 20 boven het gemiddelde.',
            },
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'request',
          title: 'Zo vraag je de grafiek aan',
          teach: [
            'De meeste klanten hebben zo’n grafiek niet. Een kwaliteitsingenieur of data-analist kan hem maken. Vraag om een XmR-kaart, ook wel I-MR-kaart genoemd: de weekwaarden op volgorde, minstens zo’n twintig als ze er zijn, met grenzen uit het bewegend bereik (het verschil van week tot week). Vraag ook uit welke weken de grenzen komen.',
          ],
          why: ['Wie precies vraagt, krijgt een grafiek waarmee je kunt werken. Zelf hoef je de grenzen niet uit te rekenen.'],
          simpler: ['Denk aan een foto bij een verzekering. Je zegt niet alleen “maak een foto”, maar ook van welke kant, wanneer en hoeveel. Dan krijg je iets bruikbaars.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Je mailt de analist: “Kun je van levering op tijd een XmR-kaart maken: de laatste twintig weken op volgorde, met grenzen uit het bewegend bereik? Noem erbij uit welke weken de grenzen komen. Zijn er minder weken, schrijf dan dat ze voorlopig zijn.”',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'sentence',
          title: 'Zeg het in één zin',
          teach: [
            'Sluit af met één zin die iedereen begrijpt. Geen signaal: “Levering op tijd schommelt zoals altijd, ik zie geen signaal.” Wel: “Week 17 ligt onder de ondergrens, dat is een signaal.” Of: “Acht weken liggen boven het gemiddelde, er is iets verschoven.” Zeg erbij of de grenzen voorlopig zijn.',
          ],
          why: ['Een manager onthoudt één zin, niet een grafiek met uitleg. De zin noemt wat je zag, zodat iedereen het kan nakijken.'],
          simpler: ['Denk aan het weerbericht. De weerman laat geen getallen regenen maar zegt: morgen droog, donderdag kans op buien. Zo kort mag jouw zin ook zijn.'],
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Is dat rood nu erg, of is het gewoon een weekje?”',
      recall: [
        {
          q: 'Een grafiek van de levering op tijd van een fabriek heeft berekende grenzen op 77 en 93 procent. Deze week staat op 79. De weken ervoor lagen soms boven en soms onder het gemiddelde. Wat lees je: is er een signaal, een echte verandering?',
          options: [
            'Niets, want de grenzen zijn pas na een jaar te vertrouwen',
            'Een signaal, want 79 ligt onder het gemiddelde van deze fabriek',
            'Een signaal, want 79 is de laagste week sinds lange tijd',
            'Geen signaal: 79 ligt binnen de grenzen en er is geen lange reeks',
          ],
          answer: 'Geen signaal: 79 ligt binnen de grenzen en er is geen lange reeks',
          why: 'Een signaal is er bij een punt buiten de grenzen, of bij acht weken op rij aan één kant van het gemiddelde. Onder het gemiddelde liggen of laag zijn is geen van beide.',
        },
        {
          q: 'Een grafiek van een weekcijfer heeft grenzen op 77 en 93. In week 9 staat het op 74, de weken ervoor en erna liggen rond 85. Is week 9 ruis, het gewone op en neer, of een signaal dat er iets is gebeurd?',
          options: [
            'Ruis: een lage week overkomt een proces weleens',
            'Een signaal: het punt ligt buiten de grenzen',
            'Ruis: de weken ervoor en erna zijn weer normaal',
            'Onduidelijk: je wacht op acht lage weken',
          ],
          answer: 'Een signaal: het punt ligt buiten de grenzen',
          why: 'Een punt buiten de grenzen is op zich al een signaal, ook als de weken eromheen gewoon zijn. Acht weken op rij aan één kant is een aparte regel: daar hoef je niet op te wachten.',
        },
        {
          q: 'De doorlooptijd, de tijd van order tot levering, ligt acht weken op rij onder het gemiddelde, maar binnen de grenzen in de grafiek. De fabriek let ook op reeksen van acht weken aan één kant. Wat lees je?',
          options: [
            'Een fout: de grenzen moeten dan breder worden gemaakt',
            'Geen signaal: er ligt geen punt buiten de grenzen',
            'Geen signaal: een kortere doorlooptijd is goed nieuws',
            'Een signaal: er is waarschijnlijk iets verschoven',
          ],
          answer: 'Een signaal: er is waarschijnlijk iets verschoven',
          why: 'Acht weken op rij aan één kant van het gemiddelde is een signaal, ook binnen de grenzen en ook als het de goede kant op gaat. Er is waarschijnlijk iets anders dan voorheen.',
        },
        {
          kind: 'all',
          q: 'Je wilt weten of de levering op tijd is veranderd en vraagt een analist om een grafiek met grenzen: lijnen waartussen het cijfer gewoonlijk blijft. Wat vraag je erbij? Kies alle juiste antwoorden.',
          options: [
            'De weekwaarden op volgorde van tijd',
            'Uit welke weken de grenzen zijn berekend',
            'De beste drie weken bovenaan',
            'Grenzen berekend uit de verschillen van week tot week',
            'Het doel voor dit cijfer als bovenste grens',
          ],
          answers: ['De weekwaarden op volgorde van tijd', 'Uit welke weken de grenzen zijn berekend', 'Grenzen berekend uit de verschillen van week tot week'],
          why: 'De weken op volgorde van tijd, de periode van de grenzen en grenzen uit de verschillen van week tot week horen erbij. Sorteren haalt de tijd weg. Een doel zegt wat je wilt, niet hoe het cijfer beweegt.',
        },
        {
          kind: 'best',
          q: 'Een teamleider vraagt wat jij ziet in de grafiek van zijn weekcijfer, met grenzen die uit zijn eigen weken zijn berekend. Geen week ligt erbuiten en nergens liggen acht weken op rij aan één kant van het gemiddelde. Wat is de beste zin?',
          options: [
            '“Het cijfer is goed, want niets ligt buiten de lijnen.”',
            '“Het cijfer is redelijk stabiel, al zou ik blijven opletten.”',
            '“Dit is het gewone op en neer, ik zie geen verandering.”',
            '“Er valt pas iets te zeggen na een jaar aan weken.”',
          ],
          answer: '“Dit is het gewone op en neer, ik zie geen verandering.”',
          close: '“Het cijfer is redelijk stabiel, al zou ik blijven opletten.”',
          why: 'De zin zegt wat je zag en wat dat betekent: geen teken van verandering. “Stabiel” zegt nog niet dat het goed genoeg is. Blijven opletten is pas nuttig als je erbij zegt waarop.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je bekijkt een weekcijfer in een grafiek met grenzen. Een signaal is een teken dat er echt iets is veranderd. Koppel wat je ziet aan wat het betekent.',
          pairs: [
            ['Lange streepjeslijn', 'Het gemiddelde'],
            ['Stippellijnen', 'De bovengrens en de ondergrens'],
            ['Eén punt onder de onderste stippellijn', 'Een signaal, ook als het bij één week blijft'],
            ['Acht punten op rij aan één kant', 'Een signaal, ook tussen de grenzen'],
          ],
          why: 'De middellijn is het gemiddelde en de stippellijnen zijn de grenzen. Een punt erbuiten en een reeks van acht zijn de twee signalen. Wat een ring aanwijst, staat per grafiek in de legenda.',
        },
        {
          kind: 'order',
          q: 'Een klant wil weten of een cijfer echt is veranderd, maar er is nog geen grafiek. Zet je stappen op volgorde.',
          items: ['Vraag de analist om een grafiek met grenzen', 'Zoek in de grafiek een punt buiten de grenzen of een lange reeks', 'Vertel de klant in één zin wat je daar ziet'],
          why: 'Eerst moet de grafiek er zijn. Pas dan kun je kijken naar een punt buiten de grenzen of acht weken op rij aan één kant, en pas daarna zeg je iets.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider laat je de levering op tijd zien: deze week 79 procent, vorige week 86. Er is geen grafiek met grenzen, alleen een lijst in Excel van twintig weken. Een analist zit op dezelfde verdieping.',
        ask: 'Wat zeg je en wat regel je?',
        model: 'Uit twee weken kan ik niet zeggen of dit bijzonder is. Kan de analist deze twintig weken op volgorde zetten, met grenzen uit het bewegend bereik, en erbij zeggen uit welke weken die komen? Dan kijken we of 79 buiten de grenzen ligt of bij een lange reeks hoort, en zeg ik je het in één zin.',
        rubric: ['Zegt dat twee weken niet genoeg zijn', 'Vraagt de analist om waarden, grenzen en periode', 'Belooft te lezen met de twee regels'],
        pushback: {
          lines: ['Ik heb geen tijd voor statistiek, zeg gewoon of het erg is.', 'Kun jij die grenzen niet zelf even uitrekenen?'],
          model: 'Ik snap dat je nu een antwoord wilt, maar een gok helpt je niet. De analist kan het deze week doen, want de gegevens staan er al. Zelf rekenen doe ik niet: ik lees de grafiek en vertel je wat hij betekent, en als hij laat zien dat het een signaal is, gaan we samen kijken.',
          rubric: ['Erkent de tijdsdruk', 'Houdt vast aan de grafiek zonder te gokken', 'Noemt wie het maakt en wat daarna gebeurt'],
        },
      },
      sayIt: 'Leg in 45 seconden uit hoe je een grafiek met grenzen leest, met de twee regels.',
      terms: [
        { term: 'Gemiddelde', def: 'De middellijn van de grafiek: de waarden opgeteld en gedeeld door het aantal.' },
        { term: 'Grenzen', def: 'De bovengrens en ondergrens: daartussen ligt de gewone ruis van dit cijfer.' },
        { term: 'Voorlopige grenzen', def: 'Grenzen uit weinig weken, die je later laat uitrekenen met meer weken.' },
        { term: 'Reeks', def: 'Zoveel weken op rij aan dezelfde kant van de middellijn dat het een signaal is.' },
      ],
    },
    {
      id: 'perf.variation.signals',
      gist: 'Vraag in het overleg niet “waarom was deze week rood?” maar “is er een signaal?”, en volg de regel voor rood.',
      title: 'Signaal en ruis in het overleg',
      pre: [
        {
          q: 'Een wekelijkse KPI ging van 86% naar 83%. Wat moet je weten voordat je het een echte verandering noemt?',
          options: ['Wie er in de week van de daling de leiding over het team had', 'Wat het jaardoel voor deze KPI is', 'Wat het cijfer in dezelfde week vorig jaar was', 'Hoeveel dit cijfer normaal per week schommelt'],
          answer: 'Hoeveel dit cijfer normaal per week schommelt',
          why: 'Gaat het cijfer elke week zo’n vijf punten op en neer, dan is drie punten eraf heel gewoon. Beweegt het bijna nooit, dan is er waarschijnlijk iets gebeurd. Het jaardoel zegt alleen of je tevreden bent, niet of er iets veranderd is.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee vragen, vier besluiten',
          teach: [
            'Een rood-groenbord vergelijkt één punt met een doel. Dat haalt twee vragen door elkaar: is het goed genoeg (het doel), en is er iets veranderd (een signaal)? Donald Wheeler brengt in Understanding Variation (1993) de regelkaart (control chart) van de werkvloer naar managementcijfers, als procesgedragkaart. Hoe je die leest, staat in de les “Een grafiek met grenzen lezen”.',
            'Samen geven de twee vragen vier uitkomsten. Geen signaal en goed genoeg: noteren, geen actie. Geen signaal, niet goed genoeg: verbeterproject. Wel signaal, goed genoeg: oorzaak zoeken, houden of herstellen. Ging het beter, houd dan wat hielp; ging het slechter, herstel dan wat misging. Wel signaal, niet goed genoeg: oorzaak zoeken en verbeterproject. Controleer bij elk signaal eerst de telling.',
          ],
          why: [
            'Je antwoord op de twee vragen kan verschillen: een week kan rood zijn en toch niets bijzonders.',
            'Een vast besluit per uitkomst voorkomt dat het overleg bij elk rood opnieuw begint.',
          ],
          simpler: [
            'Denk aan je bloeddruk. Of hij te hoog is, is een andere vraag dan of hij plotseling anders is dan vorige maand. Beide tellen, maar ze vragen om een ander antwoord.',
            'Twee vragen met ja of nee geven vier vakjes. In elk vakje staat al wat je doet, zodat je dat niet ter plekke hoeft te bedenken.',
          ],
          pictures: [
            {
              id: 'perf.variation.signals.four',
              alt: 'Raster van signaal of geen signaal tegen goed genoeg of niet, met in elk vak het besluit dat erbij hoort.',
            },
          ],
          ask: ['r4'],
        },
        {
          id: 'limits',
          title: 'Waar de grenzen vandaan komen',
          model: { id: 'perf.variation.signals.limits', after: 1 },
          teach: [
            'De analist maakt de grafiek, als XmR-kaart: X voor de waarden, mR voor het bewegend bereik (het verschil tussen een waarde en de waarde ervoor). De natuurlijke procesgrenzen zijn het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik. Die factor is vast. Zie ook “Waar regelgrenzen vandaan komen”.',
            'De grenzen zeggen wat dit proces uit zichzelf doet, niet wat de klant wil. Signalen: een punt erbuiten, of acht op rij aan één kant (sommige fabrieken nemen zeven of negen). Ook een sprong boven de bovengrens van het bewegend bereik (3,268 keer het gemiddelde bewegend bereik) telt.',
          ],
          why: [
            'Je hoeft de grafiek niet zelf te maken, maar je moet herkennen wat de analist heeft gedaan en ernaar kunnen vragen.',
            'Wie weet wat de grenzen zeggen, ziet meteen wanneer iemand ze verwart met een doel.',
          ],
          simpler: [
            'Denk aan de gewone dagelijkse schommeling van je gewicht. De grenzen geven aan hoe ver het van dag tot dag vanzelf gaat. Pas daarbuiten is er iets.',
            'Een grens is wat het proces doet. Een doel is wat iemand zou willen. Die twee kunnen ver uit elkaar liggen.',
          ],
          ask: ['r0', 'r2', 'r3'],
        },
        {
          id: 'redday',
          title: 'De regel voor rood: meteen',
          teach: [
            'Zo ga je om met een rood cijfer. Eén ernstig geval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet. Kan er nu iemand gewond raken, ga dan meteen naar de leidinggevende op de vloer.\n\nTijdens de dienst en bij het dagbord: schrijf de reden bij het gemiste uur of de gemiste dag, terwijl mensen het nog weten en iemand nog kan helpen.',
            'Eén gemiste dag start geen zoektocht naar oorzaken. Een reden die steeds terugkomt, wordt een actie met een eigenaar. Heeft een week- of maandcijfer een afgesproken actiegrens, en wordt die overschreden, doe dan wat is afgesproken.',
          ],
          why: ['Vandaag weten mensen nog waarom het uur is gemist. Volgende week is het gissen.', 'Zo blijft het dagbord kort, en krijgt alleen een terugkerende reden echt aandacht.'],
          simpler: ['Denk aan een laatje dat klemt. Eén keer is een briefje waard. Klemt het elke dag, dan zorgt iemand voor een nieuw laatje. Bij een gemist uur werkt het net zo.', null],
          ask: ['r5'],
        },
        {
          id: 'redweek',
          title: 'De regel voor rood: weekcijfers',
          model: { id: 'perf.variation.signals.redweek', after: 1 },
          teach: [
            'Bij elk ander week- of maandcijfer, en als de actiegrens niet is overschreden, vraag je eerst of er een signaal is. Signaal: eerst de telling controleren, dan de oorzaak in het werk zoeken. Geen signaal: noteer “binnen de gewone schommeling, deze week geen actie” (of: deze maand). Nog geen grafiek met grenzen, of minder dan ongeveer tien punten (weken, of maanden bij een maandcijfer): noteer “nog te vroeg om te zeggen”, met wie de grafiek regelt en wanneer je weer kijkt.',
            'Is het niveau niet goed genoeg, met of zonder signaal, dan gaat het naar een verbeterproject. Het niveau is het gemiddelde over de weken of maanden, niet dit ene cijfer. Zo heeft elk rood cijfer nog steeds een actie of een notitie. Voor het controleren van de telling: zie de les “Twee systemen, twee cijfers”.',
          ],
          why: [
            'Elke uitkomst heeft een eigen vervolg, dus niemand hoeft ter plekke iets te verzinnen om druk te lijken.',
            'Zo verdwijnt een rood cijfer niet stil, ook als er deze week niets mee gebeurt.',
          ],
          simpler: ['Zie je een lampje op het dashboard van je auto, dan schrijf je op wat je doet, ook als dat “niets, dit hoort zo” is.', null],
          ask: ['r6', 'c0', 'c1'],
        },
        {
          id: 'target',
          title: 'Het doel naast de grenzen',
          teach: [
            'Leg het doel naast de grenzen. Ligt het doel erbinnen, dan haal en mis je het bij toeval. Is het proces stabiel maar niet goed genoeg, dan moet het systeem veranderen: een verbeterproject, geen actie uit het overleg. Over dat toeval gaat ook de les “Doelen en spreiding: de uitdaging van Deming”.',
          ],
          why: ['Een rode week onder een doel dat midden in de ruis ligt, zegt niets over die week.'],
          simpler: ['Een doel is een streep die iemand zelf heeft gezet. De grenzen tonen wat het proces kan. Ligt de streep midden in wat het proces doet, dan is rood vaak gewoon pech.'],
          pictures: [
            { id: 'perf.variation.signals.ten', alt: 'Tien weken levering op tijd met het gemiddelde en doel op 85 en grenzen op 96 en 74.' },
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Tien weken levering op tijd: 86, 82, 88, 84, 85, 90, 83, 87, 84, 81. De analist rekent: gemiddelde 85, grenzen ongeveer 74 en 96. Tien weken is weinig, dus de grenzen zijn voorlopig. In de grafiek is de as van 70 tot 100, en de stippellijnen zijn de ondergrens en de bovengrens. Het doel is ook 85: de lange streepjeslijn is gemiddelde en doel. Deze week, 81, is rood. De plantmanager vraagt de planner om uitleg op donderdag.',
            ask: 'Wat zeg je voor donderdag?',
            reveal: 'De 81 ligt ruim binnen de grenzen en er is geen lange reeks: geen signaal, dus deze week uitleggen is ruis uitleggen. Een doel gelijk aan het gemiddelde maakt bij toeval ongeveer de helft van de weken rood. Is 85 gemiddeld niet goed genoeg, dan hoort dat in een verbeterproject.',
          },
          ask: ['r1'],
        },
        {
          id: 'redraw',
          title: 'Wanneer je grenzen vernieuwt',
          model: { id: 'perf.variation.signals.redraw', after: 0 },
          teach: [
            'Laat de grenzen alleen opnieuw berekenen na een echte, verklaarbare verandering, zoals een nieuwe werkwijze die blijft. Niet elke week, en niet om rood weg te werken. Wat misgaat: grenzen uit te weinig punten, grenzen verward met doelen of met de specificatie van de klant.',
          ],
          why: ['Grenzen die steeds meeschuiven, maken elke verandering onzichtbaar.'],
          simpler: ['Stel je de weegschaal na elke weging opnieuw in, dan staat hij altijd netjes op nul en weet je nooit meer of je echt bent aangekomen.'],
          ask: ['r7'],
        },
      ],
      said: 'Wat je hoort in projecten: “Voordat iemand deze week uitlegt: is het een signaal, of gewoon een normale week voor dit proces?”',
      recall: [
        {
          q: 'Twee fabrieken leveren gemiddeld 85 procent op tijd. Fabriek A gaat van week tot week zo’n 2 punten op en neer, fabriek B zo’n 6. Voor elke fabriek zijn uit haar eigen weken grenzen berekend. Deze week staan ze allebei op 78. Bij welke fabriek wijst dat op een echte verandering?',
          options: [
            'Bij B, want daar gaat het cijfer het hardst op en neer',
            'Bij A, want daar liggen de grenzen dichter bij de 85',
            'Bij allebei, want 78 ligt even ver onder het gemiddelde',
            'Bij geen van beide, want één week is nog geen reeks',
          ],
          answer: 'Bij A, want daar liggen de grenzen dichter bij de 85',
          why: 'Kleine sprongen van week tot week geven smalle grenzen, dus bij A valt 78 erbuiten: een signaal. Bij B zijn de grenzen wijder en hoort zo’n week bij het gewone op en neer.',
        },
        {
          q: 'Een weekcijfer schommelt al een half jaar rond 82%, zonder vreemde uitschieters. Het doel is 90%. Het team bespreekt trouw de slechte weken, maar vindt steeds een andere oorzaak. Wat brengt het doel dichterbij?',
          options: ['De slechte weken grondiger uitzoeken, met meer tijd', 'Het doel in stappen verhogen: eerst 84%, dan 87%', 'Het werk zelf anders inrichten, voor goede en slechte weken', 'De slechte weken vergelijken met de beste weken van het jaar'],
          answer: 'Het werk zelf anders inrichten, voor goede en slechte weken',
          why: 'Zonder uitschieters is een slechte week gewoon toeval, en daar vind je geen oorzaak. Dit werk levert zo’n 82% op, dus moet het werk veranderen. Een slechte week uitzoeken is goed als het cijfer buiten zijn normale grenzen valt. Een ander doel verandert niets aan het werk.',
        },
        {
          q: 'Een weekcijfer is gemiddeld 85 en schommelt normaal tussen 74 en 96. Van week op week verschilt het hooguit 13 punten. Het doel is 90. Welk patroon vertelt je dat er echt iets is veranderd?',
          options: ['Eén week op 76, de laagste van het jaar', 'Drie weken op rij onder het doel van 90', 'Negen weken op rij tussen 86 en 89', 'Een daling van 90 naar 80 in één week'],
          answer: 'Negen weken op rij tussen 86 en 89',
          why: 'Zonder verandering valt een week even makkelijk boven als onder 85. Negen keer dezelfde kant is dan heel onwaarschijnlijk. De daling van tien punten schrikt af, maar valt binnen de gewone schommeling, net als 76. Het doel zegt wat je wilt, niet wat er veranderd is.',
        },
        {
          q: 'Je rekent met de weekcijfers van een team uit tussen welke grenzen het cijfer normaal op en neer gaat. Wat weet je dan?',
          hint: 'Denk aan het verschil tussen wat een proces doet en wat je ervan wilt.',
          options: ['Wat je kunt verwachten als het werk zo blijft', 'Wat de klant van dit team nog goed genoeg vindt', 'Wat de directie met dit team heeft afgesproken', 'Wat het beste team van het bedrijf kan halen'],
          answer: 'Wat je kunt verwachten als het werk zo blijft',
          why: 'Je gebruikt alleen wat het team echt heeft gehaald, dus de grenzen laten zien wat het werk nu oplevert. Wat de klant of de directie wil, zit niet in die cijfers. Ligt het doel buiten de grenzen, dan moet er iets aan het werk veranderen.',
        },
        {
          q: 'Een manager zegt: “Deze week was rood, dus er is iets veranderd.” Wat is het probleem met die redenering?',
          options: [
            'Rood zegt dat het doel is gemist, niet dat er iets anders is gegaan',
            'Rood zegt niets, want een doel hoort niet op een prestatiebord',
            'Rood betekent dat de week buiten de grenzen is gevallen',
            'Rood is pas betekenisvol wanneer het twee weken achter elkaar duurt',
          ],
          answer: 'Rood zegt dat het doel is gemist, niet dat er iets anders is gegaan',
          why: 'Goed genoeg en veranderd zijn twee verschillende vragen. Voor verandering kijk je naar de grenzen en naar een lange reeks weken aan één kant van het gemiddelde.',
        },
        {
          q: 'Jullie ploeg houdt op een dagbord per uur bij of het doel is gehaald. Dit uur is rood: de lijn haalde het niet, omdat een pallet te laat kwam. Wat doe je?',
          options: [
            'Meteen een verbeterproject starten met een eigenaar en einddatum',
            'De reden noteren nu men die nog weet, zonder oorzaken te zoeken',
            'Niets noteren, want één uur is niet genoeg om over te praten',
            'Wachten tot het weekoverleg en dan een analyse vragen',
          ],
          answer: 'De reden noteren nu men die nog weet, zonder oorzaken te zoeken',
          why: 'Een reden opschrijven kost een minuut, en nu weet men die nog en kan iemand helpen. Eén gemist uur start geen zoektocht naar oorzaken. Een reden die steeds terugkomt, wordt een actie met een eigenaar.',
        },
        {
          q: 'Een maandcijfer staat rood: het doel is niet gehaald. Er zijn pas zes maanden aan waarden en nog geen grafiek met grenzen, die laat zien hoe ver het cijfer gewoonlijk op en neer gaat. Wat noteer je?',
          options: [
            '“Nog te vroeg om te zeggen”, met wie de grafiek maakt en een datum',
            '“Binnen de gewone schommeling”, want zes maanden is genoeg',
            '“Er is iets veranderd”, want het is rood en niemand weet waarom',
            '“Actie: de ploeg let beter op tot de volgende maand”',
          ],
          answer: '“Nog te vroeg om te zeggen”, met wie de grafiek maakt en een datum',
          why: 'Zes maanden zijn maar zes punten, en zonder grenzen kun je niet zeggen of dit gewoon op en neer is of een verandering. Met een naam en een datum blijft de vraag niet liggen.',
        },
        {
          q: 'Een team verandert halverwege het jaar blijvend zijn werkwijze en sindsdien liggen de weekcijfers hoger. De grenzen in de grafiek, die laten zien wat gewoon is, komen nog van daarvoor. Wat doe je ermee?',
          options: [
            'Breder maken zodat de nieuwe weken erbinnen vallen',
            'Wekelijks opnieuw berekenen, zodat ze actueel blijven',
            'Niet aanpassen, want grenzen horen vast te liggen',
            'Laten uitrekenen over de weken sinds die verandering',
          ],
          answer: 'Laten uitrekenen over de weken sinds die verandering',
          why: 'Een blijvende, verklaarde verandering geeft een nieuw normaal, en daar horen nieuwe grenzen bij. Elke week herberekenen of ze breder maken verbergt juist dat er iets verandert.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een weekcijfer is rood: het doel is niet gehaald. Er is een grafiek met grenzen, en er is geen vaste actie afgesproken. Zet de stappen in volgorde.',
          items: ['Ga in de grafiek na of er iets ongewoons aan de hand is', 'Is dat zo, controleer dan of het cijfer goed geteld is', 'Klopt de telling, zoek dan in het werk wat er anders ging'],
          why: 'Eerst weten of er iets bijzonders is (een signaal), dan of het cijfer klopt, en pas dan de oorzaak. Zo jaag je niet op gewoon op en neer of op een telfout.',
        },
        {
          kind: 'match',
          q: 'Niet elk geval in het overleg vraagt dezelfde aanpak. Koppel elk geval aan wat je doet.',
          pairs: [
            ['Een veiligheidsincident, cijfer niet rood', 'Altijd uitzoeken'],
            ['Het cijfer zakt onder de waarde waarbij een actie is afgesproken', 'Doen wat is afgesproken'],
            ['Een rode week die bij het gewone op en neer past, gemiddeld goed genoeg', 'Noteren, geen actie'],
            ['Het gemiddelde is al maanden niet goed genoeg', 'Naar een verbeterproject'],
          ],
          why: 'Een ernstig geval wordt uitgezocht, een afspraak kom je na, gewoon op en neer noteer je alleen, en een niveau dat al lang te laag is vraagt een project.',
        },
      ],
      situation: {
        scene: 'In het maandoverleg van een verpakkingsfabriek vraagt de plantmanager elk afdelingshoofd om elke rode week van de afgelopen maand uit te leggen. Het grootste deel van de 90 minuten gaat op aan uitleg. Jij hebt XmR-kaarten van de vijf belangrijkste cijfers: vier zonder signaal, en de uitval op lijn 2 ligt sinds week 14 boven de bovengrens.',
        ask: 'Wat stel je de plantmanager voor?',
        model: 'Ik zou hem de vijf grafieken laten zien en zeggen: vier laten geen signaal zien, dus daar hoeven we niet voor elke week een oorzaak te zoeken. De uitval op lijn 2 heeft sinds week 14 een signaal: eerst controleren we de telling, dan zoeken we in het werk. De tijd gaat naar dat signaal en naar cijfers die niet goed genoeg zijn, met een verbeterproject. Losse rode weken zonder signaal krijgen een notitie.',
        rubric: ['Scheidt het signaal van gewone ruis met de grafieken', 'Stuurt de overlegtijd naar signalen en naar verbetering', 'Stopt met uitleg over losse weken zonder signaal'],
        pushback: {
          lines: ['Mijn bazen bij het concern kijken naar rood en groen. Ik kan ze geen kronkelgrafieken sturen.', 'Dus jij zegt dat ik een slechte week moet negeren?'],
          model: 'Het concern mag zijn rood en groen houden; wij gebruiken de grafieken om te bepalen waar jouw team tijd aan besteedt. En geen slechte week wordt genegeerd: valt hij buiten de grenzen, dan controleren we de telling en gaan we kijken. Valt hij erbinnen, dan schrijven we dat op en besteden we het uur aan lijn 2. Zullen we het volgende keer proberen?',
          rubric: ['Erkent de rapportage aan het concern en zijn angst om iets te missen', 'Herhaalt het verschil tussen signaal en ruis', 'Stelt voor het in het volgende overleg te proberen'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je in een overleg beslist wat er met een rood cijfer gebeurt.',
      terms: [
        {
          term: 'Procesgedragkaart',
          def: 'Wheelers naam voor een regelkaart op managementcijfers (process behaviour chart), om signalen te onderscheiden van gewone schommelingen.',
        },
        {
          term: 'XmR-kaart',
          def: 'Een kaart van afzonderlijke waarden (X) met hun bewegend bereik (mR), de gangbare procesgedragkaart voor week- of maandcijfers.',
        },
        { term: 'Bewegend bereik', def: 'Het verschil tussen een waarde en de waarde ervoor, zonder op het teken te letten.' },
        {
          term: 'Bovengrens van het bewegend bereik',
          def: 'De grens voor het bewegend bereik (upper range limit): 3,268 keer het gemiddelde bewegend bereik; een sprong daarboven is ook een signaal.',
        },
        {
          term: 'Natuurlijke procesgrenzen',
          def: 'Het gemiddelde plus en min 2,66 keer het gemiddelde bewegend bereik: de bandbreedte die een stabiel proces uit zichzelf levert.',
        },
      ],
    },
    {
      id: 'perf.variation.culture',
      gist: 'Een team dat jaren “waarom rood?” vroeg, leert anders kijken met één cijfer, een betere vraag en zonder gezichtsverlies.',
      title: 'Een team dat anders naar rood kijkt',
      pre: [
        {
          q: 'Een directeur vraagt al jaren bij elk rood cijfer om uitleg, en zijn team levert die ook. Waarom zou hij ermee stoppen?',
          options: [
            'Meteen, zodra iemand hem de formule van de grenzen uitlegt',
            'Uit zichzelf vaak niet: het geeft hem het gevoel dat hij grip heeft',
            'Pas als een statisticus aantoont dat hij de cijfers fout leest',
            'Vanzelf, want mensen merken snel dat uitleg niets oplevert',
          ],
          answer: 'Uit zichzelf vaak niet: het geeft hem het gevoel dat hij grip heeft',
          why: 'Een gewoonte die iemand nuttig lijkt, verdwijnt niet door een uitleg. Hij moet zelf ervaren dat de andere vraag meer oplevert.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Waarom “waarom rood?” blijft',
          model: { id: 'perf.variation.culture.why', after: 0 },
          teach: [
            'Vragen “waarom rood?” voelt als sturen. Wie vraagt, lijkt erbovenop te zitten. Wie antwoordt, lijkt het te begrijpen. Er komt altijd wel een verklaring, ook als de week gewoon ruis was. Zo blijft de gewoonte bestaan, ook al verandert er niets in het werk.',
          ],
          why: ['Wie de beloning van de oude gewoonte ziet, begrijpt dat een grafiek alleen niet genoeg is om haar te veranderen.'],
          simpler: ['Denk aan iemand die bij elk geluid in de auto stopt om te kijken. Het voelt voorzichtig, en hij vindt altijd wel iets om over te praten.'],
          ask: ['r0'],
        },
        {
          id: 'one',
          title: 'Begin met één cijfer',
          teach: [
            'Begin niet met het hele bord. Kies één cijfer dat vaak rood is en waarvan de weken in het systeem staan. Laat de analist er grenzen bij zetten. Houd het rood-groenrapport van het concern ernaast, zodat niemand iets hoeft op te geven.',
            'Geef de baas een betere vraag in plaats van “waarom rood?”: “Is dit een signaal, en zo niet, is het niveau goed genoeg?” Een ernstig geval of een overschreden actiegrens bespreekt hij nog steeds meteen.',
          ],
          why: [
            'Eén cijfer kun je goed doen. Tien tegelijk levert discussie op over de grafieken en niet over het werk.',
            'Een vraag die de baas zelf kan stellen, blijft bestaan als jij weg bent.',
          ],
          simpler: ['Wie anders wil eten, begint niet met de hele keuken. Eén maaltijd anders, een paar weken, en dan de volgende. Zo merkt iemand zelf wat het oplevert.', null],
          pictures: [
            {
              id: 'perf.variation.culture.red',
              alt: 'Twaalf weken levering op tijd met het gemiddelde op 83 en grenzen op 90 en 76. Negen weken liggen onder het doel van 85.',
            },
          ],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. De grafiek toont twaalf weken levering op tijd: gemiddelde 83, bovengrens ongeveer 90 en ondergrens ongeveer 76, voorlopig omdat het weinig weken zijn. De as begint bij 70, niet bij nul. De negen ringen wijzen de weken aan die onder het doel van 85 liggen, dus rood. Toch ligt geen punt buiten de grenzen en is er geen lange reeks. De directeur heeft elke rode week om uitleg gevraagd.',
            ask: 'Wat zeg je tegen hem, zonder dat hij voor schut staat?',
            reveal: 'Negen rode weken, en toch geen signaal. Er is dus geen reden om voor elke week apart een oorzaak te zoeken. Wel is 83 niet goed genoeg bij een doel van 85, dus dat is een verbeterproject, geen wekelijkse uitleg. Zeg het als een vraag: wat zou er moeten veranderen om hoger uit te komen?',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'face',
          title: 'Niemand voor schut',
          teach: [
            'Bespreek je plan eerst met je projectleider, en spreek af wie het gesprek voert. Praat daarna met de baas alleen, niet in het overleg.\n\nZeg niet: “jullie hebben al die tijd ruis uitgelegd.” Mensen hebben hun best gedaan met het bord dat ze hadden. Leg de grafiek voor als nieuw hulpmiddel, en laat de baas de nieuwe vraag zelf stellen.',
          ],
          why: ['Iemand die zich voor gek voelt gezet, verdedigt zijn oude werkwijze in plaats van de nieuwe te proberen.'],
          simpler: ['Stel dat je iemand een kortere route laat zien. Zeg je dat hij jarenlang dom is omgereden, dan luistert hij niet. Zeg je dat er nu een nieuwe weg is, dan probeert hij hem.'],
          ask: ['r2'],
        },
        {
          id: 'dispute',
          title: 'Wat experts betwisten',
          teach: [
            'Experts zijn het niet overal eens. Wheeler houdt dat de grenzen ook werken als de cijfers niet klokvormig verdeeld zijn: de meeste rond het midden, steeds minder naar beide kanten. Khakifirooz en collega’s (2021) raden voor cijfers die daar duidelijk van afwijken andere grenzen of een andere grafiek aan. Verkeerde grenzen kunnen loos alarm geven. Over het aantal weken is ook geen afspraak: van vijf of zes tot twintig of meer. En over de reeks: zeven, acht of negen.',
          ],
          why: ['Een kritische statisticus kent deze discussie. Wie zelf zegt wat open ligt, is geloofwaardiger dan wie doet alsof alles vaststaat.'],
          simpler: ['Over hoe je het precies doet, zijn vakmensen het niet eens. Over de kern wel: kijk eerst wat een cijfer normaal doet voor je reageert.'],
          ask: ['r3'],
        },
        {
          id: 'evidence',
          title: 'Eerlijk over het bewijs',
          teach: [
            'In bestuursstukken van 30 Engelse ziekenhuisorganisaties liet 6 procent van de grafieken de rol van toeval zien (Schmidtke en collega’s, 2017). In een proef met 16 ziekenhuizen steeg het gebruik van regelkaarten met en zonder training ongeveer even veel (Schmidtke en collega’s, 2024). Die proef was te klein om een verschil uit te sluiten. Of besturen er beter door besluiten, is in geen van beide onderzocht.',
          ],
          why: ['Je belooft niet meer dan je kunt waarmaken. Je zegt wat de grafiek doet: ruis en signaal scheiden.'],
          simpler: ['Van regenjassen weet je dat ze water tegenhouden. Of iemand met een jas vaker de juiste kant op loopt, is iets anders. Zo is het ook met deze grafiek.'],
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de directie: “Ik wil gewoon weten waarom het rood is. Is dat te veel gevraagd?”',
      recall: [
        {
          q: 'Een leidinggevende blijft bij elk rood cijfer om uitleg vragen, al levert dat weinig op. Waarom is dat hardnekkig?',
          options: [
            'De ploeg wil graag elke week over de eigen cijfers vertellen',
            'Bij rood meteen doorvragen is de snelste weg naar de oorzaak',
            'De vraag voelt als grip, en een verklaring komt er altijd wel',
            'Hij kent de formule van de grenzen niet, en dus blijft hij vragen',
          ],
          answer: 'De vraag voelt als grip, en een verklaring komt er altijd wel',
          why: 'Zowel vragen als antwoorden voelt nuttig. Daarom verandert een uitleg van de statistiek er niet vanzelf iets aan.',
        },
        {
          kind: 'best',
          q: 'Een managementteam wil niet meer elke rode week laten uitleggen en denkt aan grafieken met grenzen, die laten zien wat gewoon op en neer is. Wat is de beste eerste stap die jij voorstelt?',
          options: [
            'Het hele bord tegelijk ombouwen naar grafieken met grenzen',
            'Eén vaak rood cijfer met grenzen, naast het huidige rapport',
            'Het rood-groenrapport afschaffen, zodat niemand erop kan terugvallen',
            'De teamleiders een dag training in statistiek aanbieden',
          ],
          answer: 'Eén vaak rood cijfer met grenzen, naast het huidige rapport',
          close: 'Het hele bord tegelijk ombouwen naar grafieken met grenzen',
          why: 'Klein beginnen houdt de discussie bij het werk, en niemand hoeft iets op te geven. Alles tegelijk ombouwen kan later, als de eerste grafiek vertrouwen heeft gewonnen. Nu zou de grafiek zelf het onderwerp worden.',
        },
        {
          q: 'Een directeur vraagt al maanden bij elke rode week om uitleg, ook als het cijfer gewoon op en neer ging. Je wilt hem dat met een grafiek laten zien zonder hem voor schut te zetten. Hoe pak je dat aan?',
          options: [
            'Onder vier ogen, met de grafiek als hulpmiddel bij zijn vraag',
            'In het overleg, zodat de groep meteen begrijpt wat er misging',
            'Niet, want uit de grafiek zal hij dat vanzelf wel opmaken',
            'Met een lijst van de keren dat zijn vraag om niets ging',
          ],
          answer: 'Onder vier ogen, met de grafiek als hulpmiddel bij zijn vraag',
          why: 'Onder vier ogen en zonder verwijt houdt hij de ruimte om zelf een andere vraag te gaan stellen. In de groep, of met een lijst van zijn missers, moet hij zich verdedigen.',
        },
        {
          kind: 'all',
          q: 'Je stelt grafieken met grenzen voor, die gewoon op en neer van echte verandering scheiden. Een statisticus vraagt waarover vakmensen het bij deze methode niet eens zijn. Wat noem je? Kies alle juiste antwoorden.',
          options: [
            'Uit hoeveel weken je de grenzen moet berekenen',
            'Of de grenzen kloppen als de cijfers niet klokvormig verdeeld zijn',
            'Of de weken in volgorde van tijd moeten staan',
            'Hoeveel weken op rij aan één kant een verandering betekenen',
            'Of de grenzen uit de eigen cijfers moeten komen',
          ],
          answers: ['Uit hoeveel weken je de grenzen moet berekenen', 'Of de grenzen kloppen als de cijfers niet klokvormig verdeeld zijn', 'Hoeveel weken op rij aan één kant een verandering betekenen'],
          why: 'Over het aantal weken, cijfers die niet klokvormig verdeeld zijn en de lengte van een reeks verschillen vakmensen. Volgorde in de tijd en grenzen uit de eigen cijfers zijn de kern van de methode.',
        },
        {
          q: 'Een manager overweegt bij zijn weekcijfers grenzen te zetten, lijnen die uit eerdere weken worden berekend. Hij vraagt of bewezen is dat je daar beter door besluit. Wat antwoord je naar waarheid?',
          options: [
            'Dat een training in de grafieken de besluiten zeker verbetert',
            'Dat onderzoek in ziekenhuizen aantoont dat besluiten beter worden',
            'Dat ze laten zien wat gewoon is; betere besluiten zijn niet aangetoond',
            'Dat ze in ziekenhuizen goed werken, en dus hier vast ook',
          ],
          answer: 'Dat ze laten zien wat gewoon is; betere besluiten zijn niet aangetoond',
          why: 'Onderzoek in ziekenhuizen keek of de grafieken werden gebruikt, niet of men er beter door besloot. Zeg wat je weet en niet meer, anders verlies je vertrouwen als iemand doorvraagt.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Je wilt dat een managementteam rode cijfers gaat bekijken met grafieken met grenzen. Koppel elke hobbel aan wat je ertegen doet.',
          pairs: [
            ['Een team krijgt te veel grafieken tegelijk', 'Begin met één cijfer'],
            ['De baas verdedigt de oude gewoonte', 'Bespreek het eerst met hem alleen'],
            ['Een statisticus vraagt door naar de methode', 'Zeg waarover vakmensen nog twisten'],
          ],
          why: 'Klein beginnen, de baas zijn gezicht laten houden en eerlijk zijn over wat onzeker is, houden het gesprek bij het werk.',
        },
        {
          kind: 'order',
          q: 'Je wilt dat een managementteam niet meer bij elk rood cijfer om uitleg vraagt. Zet de stappen op volgorde.',
          items: ['Kies één cijfer dat vaak rood is', 'Laat een analist bij dat cijfer berekenen wat gewoon op en neer is', 'Bespreek die grafiek eerst met de baas alleen', 'Laat in het overleg vragen of het cijfer echt is veranderd'],
          why: 'Zonder cijfer geen grafiek, zonder grafiek geen gesprek met de baas, en pas met zijn steun werkt de vraag in de groep.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een directeur van drie fabrieken laat elke maand elke rode week uitleggen. Je hebt van levering op tijd van fabriek A twaalf weken: gemiddelde 83, grenzen ongeveer 76 en 90, doel 85, negen rode weken, geen signaal. De grenzen zijn voorlopig. Met je projectleider heb je afgesproken dat jij het gesprek voert.',
        ask: 'Wat zeg je tegen de directeur, onder vier ogen?',
        model: 'U let scherp op, en daar wil ik op voortbouwen. Kijk naar deze twaalf weken: negen keer rood, maar niets buiten de grenzen en geen lange reeks. Ik zie dus geen teken dat er in één van die weken iets bijzonders was. Wat wel telt: gemiddeld 83 is te laag voor uw doel van 85. Zullen we de vraag veranderen in: is dit een signaal, en zo niet, is het goed genoeg? We proberen het op dit ene cijfer.',
        rubric: ['Geeft de directeur eer voor zijn aandacht', 'Legt ruis en niveau uit met de getallen', 'Stelt een kleine proef met de nieuwe vraag voor'],
        pushback: {
          lines: ['Als ik niet doorvraag, denken ze dat het mij niet uitmaakt.', 'Bewijs me maar eens dat dit beter werkt.'],
          model: 'Dan blijft u doorvragen, maar anders: bij iets ernstigs of een signaal meteen, en over het niveau met een verbeterproject. Bewezen dat besturen er beter door besluiten is het niet, en dat zeg ik er eerlijk bij. Wat ik wel kan laten zien, is welke weken u geen verklaring voor hoeft te zoeken. Na een paar maanden kijken we samen of het u iets oplevert.',
          rubric: ['Neemt de zorg over betrokkenheid serieus', 'Is eerlijk over wat niet is bewezen', 'Spreekt een moment af om samen te beoordelen'],
        },
      },
      sayIt: 'Vertel in 60 seconden hoe je een team anders naar rood laat kijken zonder iemand voor schut te zetten.',
      terms: [
        { term: 'Rood-groenrapport', def: 'Een rapport dat elk cijfer rood of groen kleurt door het met een doel te vergelijken.' },
        { term: 'Loos alarm', def: 'Een signaal terwijl er niets is veranderd.' },
      ],
    },
  ],
};

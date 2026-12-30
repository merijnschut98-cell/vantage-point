// perf.goals (Nederlands, concept): onderwerp G2 Doelen door de organisatie (`cascade`), vier niveaus: van fabrieksdoel naar teamdoel, vertalen voor één team, hoshin en catchball, eigenaarschap.
// Niveaus: Basis (linesight) leert wat een cascade en zichtlijn zijn en noemt de methoden. Werkkennis (translate) zet zelf met een team één stap van de cascade. Gevorderd (hoshin) kiest wat een doorbraak is en doet catchball op en neer. Expert (ownership) weegt wat een cascade met eigenaarschap doet, botsingen tussen afdelingen en het bewijs.
export default {
  lessons: [
    // Basis. Voegt toe (vanaf nul): de woorden cascade en zichtlijn, vijf namen van methoden, een uitgewerkte cascade van fabriek naar team.
    {
      id: 'perf.goals.linesight',
      gist: 'Een cascade maakt van een fabrieksdoel doelen dichter bij het werk, en elk team kan zeggen wat zijn cijfer met dat van de fabriek doet.',
      title: 'Van fabrieksdoel naar teamdoel',
      pre: [
        {
          q: 'Een fabriek wil meer orders op tijd leveren. Wanneer heeft een assemblageteam zichtlijn?', hint: 'Stel je voor dat je een teamlid vraagt waarom zijn werk ertoe doet voor de fabriek.',
          options: ['Het kan het fabrieksdoel van dit jaar uit het hoofd opzeggen', 'Het kan zeggen wat zijn eigen cijfer met dat van de fabriek doet', 'Het ziet de resultaten van de fabriek eens per maand op een scherm', 'Het heeft hetzelfde percentage gekregen als de hele fabriek'],
          answer: 'Het kan zeggen wat zijn eigen cijfer met dat van de fabriek doet',
          why: 'Bij zichtlijn gaat het erom dat je weet wat je eigen werk bijdraagt aan het doel erboven, niet alleen dat je dat doel kent.',
        },
      ],
      parts: [
        {
          id: 'down',
          title: 'Een doel dat afdaalt',
          teach: [
            'Een fabrieksdoel als “95% van de orders op tijd geleverd” is te groot voor één team om aan te werken. Daarom vertaal je het stap voor stap naar doelen dichter bij het werk: voor een afdeling, dan voor een team.\n\nDie vertaling heet een cascade, naar water dat van trede naar trede valt. Elk niveau vraagt zich af: welk deel van het doel erboven kunnen wij bewegen, en waarmee?',
          ],
          why: [
            'Mensen kunnen alleen iets doen met wat binnen hun bereik ligt. Een fabriekscijfer is de optelsom van veel teams, dus geen enkel team stuurt het rechtstreeks.',
          ],
          simpler: [
            'Denk aan een gezin dat het huis netjes wil hebben voor er bezoek komt. “Netjes huis” zet niemand in beweging. De een pakt de keuken, de ander de gang, en ieder weet wat van hem is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'sight',
          title: 'Zichtlijn',
          teach: [
            'Zichtlijn (line of sight) betekent dat mensen de doelen van de organisatie begrijpen en weten wat hun eigen werk eraan bijdraagt. Boswell en Boudreau (2001) gebruikten de term zo.\n\nDe toets op de vloer is eenvoudig. Vraag een teamlid: wat is het cijfer van jullie team, en wat gebeurt er met het fabriekscijfer als jullie cijfer beter wordt? Haalt hij zijn schouders op, dan houdt de cascade op bij het papier.',
          ],
          why: [
            'Een cijfer zonder lijn omhoog voelt als een willekeurige eis. Met die lijn ziet een team ook wanneer zijn cijfer niemand helpt.',
          ],
          simpler: [
            'Denk aan een estafette. Een loper die weet dat de totaaltijd telt, geeft het stokje zorgvuldig door. Wie alleen hoort “loop jouw stuk snel”, laat het misschien vallen.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'family',
          title: 'Vijf namen die je hoort',
          teach: [
            'MBO (management by objectives, sturen op doelstellingen, Peter Drucker, 1954): elke manager heeft doelen die het geheel dienen. Hoshin kanri (uit Japan): een paar grote doelen reizen omlaag en weer omhoog. OGSM: één pagina met een objective, goals, strategieën en maatstaven.\n\nOKR (objectives and key results, van Intel, breed bekend door John Doerr): een doel met een paar meetbare resultaten. 4DX (vier disciplines van uitvoering): een of twee heel belangrijke doelen, een paar cijfers die ze aandrijven, een scorebord en een wekelijks overleg.',
            'Deze keuze van vijf is van ons: klanten vragen er bij naam om. Ze overlappen, en elk krijgt een eigen les of onderwerp in deze module, behalve MBO, dat op niveau 4 van dit onderwerp terugkomt.\n\nVoor OGSM, OKR en 4DX komt de onderbouwing vooral uit praktijkboeken. Zie ze als werkwijzen, niet als bewezen recepten.',
          ],
          why: [
            'Klanten gebruiken deze woorden losjes. Weet je wat elk is, dan kun je vragen wat ze bedoelen voor je ergens ja op zegt.',
            'Een methode met een bekende naam klinkt bewezen. Als je zegt waar de steun vandaan komt, blijf je eerlijk en blijven de verwachtingen reëel.',
          ],
          simpler: [
            'Denk aan recepten voor brood. Ze verschillen in stappen en namen, maar allemaal gaan ze van meel naar een brood. Weten welk recept iemand bedoelt, scheelt veel verwarring.',
            'Denk aan een dieet met een bekende naam. Veel mensen volgen het, dus het is populair. Of het beter werkt dan een ander, is een andere vraag.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'example',
          model: { id: 'perf.goals.linesight.example', after: 'example' },
          title: 'Van boven naar beneden',
          teach: [
            'Een cascade is goed als je hem in twee richtingen kunt lezen. Omlaag beantwoordt hij “hoe komen we er?”. Omhoog beantwoordt hij “waarom doen we dit?”.\n\nHet voorbeeld hieronder volgt één fabrieksdoel tot aan één assemblageteam.',
          ],
          why: [
            'Door beide kanten op te lezen vind je de gaten: een doel boven dat niemand beneden draagt, of een teamdoel dat boven niets helpt.',
          ],
          simpler: [
            'Denk aan een route op de kaart. Je kunt hem volgen van huis naar je bestemming, en je moet hem ook terug kunnen lopen zonder een ontbrekend stuk weg te vinden.',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen pompenfabriek. Fabrieksdoel: orders op de beloofde dag geleverd van 82% naar 90% in december.\n\nStap 1: zoek waar het misgaat. De meeste late orders wachten op assemblage, vaak omdat er bij de start onderdelen ontbreken.\n\nStap 2: doel van de assemblageafdeling: orders die met alle onderdelen starten van 70% naar 90%.\n\nStap 3: doel van assemblageteam 2: elke order twee dagen voor de geplande start op onderdelen controleren en tekorten dezelfde dag melden.\n\nStap 4: lees omhoog. Wordt er vroeg gecontroleerd, dan starten minder orders onvolledig, dus is de assemblage op tijd klaar, dus gaan meer orders op de beloofde dag de deur uit.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Als dit cijfer omhooggaat, wat gebeurt er dan met het cijfer van de fabriek?”',
      recall: [
        {
          q: 'Wat is een cascade van doelen?', hint: 'Denk aan een waterval en welke kant het water op gaat.',
          options: ['Een jaarlijkse toespraak waarin de directeur het fabrieksdoel uitlegt', 'Een doel stap voor stap vertalen naar doelen dichter bij het werk', 'De afdelingen hetzelfde percentage geven waarmee ze moeten verbeteren', 'De teamcijfers omhoog melden in één dashboard van de fabriek'],
          answer: 'Een doel stap voor stap vertalen naar doelen dichter bij het werk',
          why: 'Elk niveau zoekt uit welk deel van het doel erboven het kan bewegen, en waarmee.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Welk antwoord van een operator toont het beste zichtlijn?',
          kind: 'best',
          options: ['“De fabriek wil dit jaar 90% op tijd, het staat op de poster.”', '“Controleren wij vroeg, dan gaan er minder orders te laat weg.”', '“Ons teamcijfer staat op het bord en was vorige week groen.”', '“Mijn teamleider weet hoe ons doel in het geheel past.”'],
          answer: '“Controleren wij vroeg, dan gaan er minder orders te laat weg.”',
          close: '“De fabriek wil dit jaar 90% op tijd, het staat op de poster.”',
          why: 'Het verbindt het eigen werk met het resultaat van de fabriek. Het fabrieksdoel kennen is een begin, maar zegt niet wat dit team toevoegt.',
        },
        {
          q: 'Vier methoden verbinden het doel van een bedrijf met het werk op de vloer. Koppel elke naam aan wat je ervan ziet.',
          kind: 'match',
          pairs: [
            ['MBO', 'Elke manager heeft doelen die het geheel dienen'],
            ['OGSM', 'Eén pagina met strategieën en maatstaven'],
            ['OKR', 'Een doel plus een paar resultaten om te tellen'],
            ['4DX', 'Een of twee topdoelen en een scorebord'],
          ],
          why: 'Het verschil zit in wat je ziet: bij MBO heeft elke manager eigen doelen, OGSM past alles op één pagina, OKR zet bij een doel resultaten die je kunt tellen, en 4DX houdt het bij weinig doelen met een zichtbare stand.',
        },
        {
          q: 'Het cijfer van een team wordt elke maand beter, maar niemand kan zeggen wat het voor het doel van de hele fabriek doet. Wat is de beste volgende stap?',
          kind: 'best',
          options: ['Het doel houden, want een stijgend cijfer motiveert het team', 'Nagaan hoe het aan het fabrieksdoel raakt, en anders het teamdoel aanpassen', 'Het fabrieksdoel duidelijk op het teambord zetten, naast hun eigen cijfer', 'Het teamdoel verhogen, zodat het effect beter zichtbaar wordt'],
          answer: 'Nagaan hoe het aan het fabrieksdoel raakt, en anders het teamdoel aanpassen',
          close: 'Het fabrieksdoel duidelijk op het teambord zetten, naast hun eigen cijfer',
          why: 'Een cijfer dat niet op het doel erboven inwerkt, kan moeite kosten zonder iets te helpen. Zoek dus het verband en pas het doel aan als dat er niet is. Twee cijfers naast elkaar op een bord zetten maakt nog geen verband.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Welke signalen laten zien dat een team zichtlijn heeft? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Teamleden kunnen hun teamcijfer noemen', 'Het doel staat groot afgedrukt', 'Ze kunnen zeggen wat het voor de fabriek doet', 'Ze hebben het fabrieksplan per mail gekregen', 'Ze weten wat ze eraan kunnen veranderen'],
          answers: ['Teamleden kunnen hun teamcijfer noemen', 'Ze kunnen zeggen wat het voor de fabriek doet', 'Ze weten wat ze eraan kunnen veranderen'],
          why: 'Zichtlijn is begrijpen en kunnen handelen. Een plan versturen of afdrukken laat geen van beide zien.',
        },
        {
          q: 'Welk voorbeeld hoort bij 4DX, en niet bij OKR of OGSM?',
          options: ['Een pagina met strategieën onder de meetbare doelen', 'Een team met een topdoel, een scorebord en een weekoverleg', 'Een kwartaalplan met één doel en drie resultaten om te halen', 'Een manager die jaardoelen afspreekt met zijn teamleiders'],
          answer: 'Een team met een topdoel, een scorebord en een weekoverleg',
          why: 'Een of twee heel belangrijke doelen, een scorebord en een weekritme zijn kenmerken van 4DX.',
        },
        {
          q: 'Zet deze cascade in volgorde van boven naar beneden.',
          kind: 'order',
          items: ['Fabriek: meer orders op de beloofde dag geleverd', 'Assemblage: meer orders met alle onderdelen gestart', 'Team 2: onderdelen twee dagen voor de start controleren', 'Operator: een ontbrekend onderdeel dezelfde dag melden'],
          why: 'Elke stap zegt hoe de stap erboven wordt gehaald. Van onderaf gelezen zegt elke waarom het werk gebeurt.',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabriek laat een teamleider je het bord zien: “herstelwerk onder de 3%”. Je vraagt een operator hoe dit de fabriek helpt. Hij zegt: “Geen idee. Kwam van boven.” Het fabrieksdoel dit jaar is meer orders op tijd leveren.',
        ask: 'Wat doe je met de teamleider?',
        model: 'Ik zou zeggen dat het cijfer best nuttig kan zijn, maar dat het team niet ziet waarom. Samen trekken we het omhoog na: houdt herstelwerk orders op, en hoeveel? Zo ja, dan zet ik die ene zin op het bord en laat ik het team zeggen wat ze kunnen veranderen. Zo nee, dan neem ik dat mee naar de afdelingsmanager en zoeken we een cijfer dat de levering wel helpt.',
        rubric: [
          'Trekt het teamcijfer eerst na tot aan het fabrieksdoel',
          'Zorgt dat het team het verband in eigen woorden kan zeggen',
          'Wil het doel aanpassen als het verband ontbreekt',
        ],
        pushback: {
          lines: [
            'Ze hoeven niet te weten waarom. Ze moeten het cijfer halen.',
            'Ik heb dit doel ook niet gekozen. Het zat in mijn mail.',
          ],
          model: 'Snap ik, het is je aangereikt. Een team dat het verband ziet, merkt wanneer het cijfer niet meer helpt en zegt dat voor de orders te laat zijn. Het is een kort gesprek: herstelwerk houdt orders op, zo gaat dat, wat kunnen we veranderen? Zullen we het morgen samen bij de dagstart proberen?',
          rubric: [
            'Erkent dat het doel ook hem is opgelegd',
            'Geeft een praktische reden om het verband uit te leggen',
            'Stelt een kleine, concrete stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat zichtlijn is, met één doel van een fabriek en één van een team.',
      terms: [
        { term: 'Cascade', def: 'Een doel stap voor stap vertalen naar doelen voor afdelingen en teams.' },
        { term: 'Zichtlijn', def: 'Mensen begrijpen de doelen van de organisatie en wat hun eigen werk eraan bijdraagt.' },
        { term: 'MBO', def: 'Management by objectives: Druckers idee dat elke manager doelen heeft die het geheel dienen en daarop zichzelf stuurt.' },
      ],
    },
    // Werkkennis. Voegt toe: zelf met een team één stap van de cascade zetten: wat het in de hand heeft, niet gelijk verdelen, een of twee doelen, de optelproef en de vraag naar de middelen.
    {
      id: 'perf.goals.translate',
      gist: 'Geef een team een doel op wat het zelf in de hand heeft, houd het bij een of twee en vraag met welke middelen.',
      title: 'Een doel vertalen voor één team',
      pre: [
        {
          q: 'Een fabriek wil 20% minder uitval. Moet elk team “20% minder uitval” als doel krijgen?',
          options: ['Ja, want een gelijk deel is eerlijk voor de teams', 'Nee, want teams verschillen in wat ze veroorzaken en kunnen sturen', 'Ja, want dan telt het voor de fabriek op tot 20%', 'Nee, want teams mogen het doel kiezen dat ze zelf het fijnst vinden'],
          answer: 'Nee, want teams verschillen in wat ze veroorzaken en kunnen sturen',
          why: 'Het ene team veroorzaakt misschien het meeste, het andere bijna niets. Hetzelfde percentage vraagt van het een te veel en van het ander niets nuttigs.',
        },
      ],
      parts: [
        {
          id: 'control',
          model: { id: 'perf.goals.translate.control', after: 0 },
          title: 'Wat dit team in handen heeft',
          teach: [
            'Begin bij het team, niet bij het percentage. Kijk naar grip en invloed: zet op een rij wat het fabriekscijfer veroorzaakt, en markeer dan wat dit team zelf kan veranderen, wat het met hulp kan beïnvloeden en waar het niet bij kan.\n\nHet teamdoel komt op de eerste groep. Neem late leveringen: een inpakteam bepaalt hoe snel het inpakt, beïnvloedt wanneer onderdelen komen en kan niets aan de besteldatum van de klant doen.',
          ],
          why: [
            'Een doel op iets waar het team niet bij kan, geeft maandagochtend niets te doen. Dan blijft alleen wachten en uitleggen over.',
          ],
          simpler: [
            'Denk aan op tijd zijn voor de trein. Wanneer je van huis gaat, bepaal jij. De drukte kun je een beetje beïnvloeden met een andere route. De dienstregeling verander je niet.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'split',
          title: 'Niet gelijk verdelen',
          teach: [
            '“Iedereen min 20%” lijkt eerlijk en is snel verstuurd. Maar de uitval van een fabriek komt zelden gelijk uit alle teams.\n\nKijk waar hij vandaan komt, bijvoorbeeld met een pareto (een grafiek met oorzaken van groot naar klein). Het team dat het meeste veroorzaakt, krijgt het zwaardere doel, met de hulp die daarbij hoort. Een team dat bijna niets veroorzaakt, krijgt hierop geen doel, of een doel om zijn niveau vast te houden.',
          ],
          why: [
            'Een gelijke korting kijkt niet waar het probleem zit. Dan gaat moeite naar plekken waar weinig te halen is en krijgt de grootste bron te weinig hulp.',
          ],
          simpler: [
            'Denk aan water besparen thuis. Iedereen een beetje minder laten gebruiken klinkt eerlijk. Maar verbruikt één lange douche het meeste, dan valt daar de winst te halen.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'few',
          title: 'Eén of twee doelen',
          teach: [
            'Geef een team een of twee doelen uit de cascade, naast de cijfers die het elke dag in de gaten houdt. Dit is praktisch advies, geen onderzoeksresultaat.\n\nBij een derde doel kiest het team meestal zelf welk doel telt. Schrijf elk doel op met een nulmeting (het niveau nu), een niveau om te halen en een datum, en noem wie de eerste actie doet.',
          ],
          why: [
            'Een team heeft per week een paar uur om iets te verbeteren. Verdeeld over veel doelen krijgt geen enkel genoeg om te bewegen.',
          ],
          simpler: [
            'Denk aan boodschappentassen de trap op dragen. Met een of twee loop je door. Met je armen vol moet je stoppen en herschikken, en er belandt iets op de grond.',
          ],
          ask: ['r2'],
        },
        {
          id: 'means',
          model: { id: 'perf.goals.translate.means', after: 0 },
          title: 'Optellen, en vragen hoe',
          teach: [
            'Op niveau 1 las je een cascade in twee richtingen. Toets hem nu als maker: als alle teamdoelen eronder gehaald zijn, is het doel erboven dan ook gehaald? Tel het op; een tekort betekent dat iets niet gedekt is.\n\nVraag daarna naar de middelen: “Hoe ga je er komen?” Heeft niemand een antwoord, dan heb je een wens. Spreek eerst een eerste stap of een kort onderzoek af, dan pas het getal.',
          ],
          why: [
            'Elke schakel kan op zich logisch lijken terwijl het geheel niet optelt. Alleen de teamdoelen optellen laat dat zien.',
          ],
          simpler: [
            'Denk aan samen koken met vrienden. Als ieder meebrengt wat hij beloofde, is er dan een hele maaltijd? En zo niet, welk gerecht ontbreekt er nog en wie neemt dat op zich?',
          ],
          example: {
            kind: 'worked',
            text: 'Een verzonnen onderdelenfabriek wil de uitval van 5% naar 4% van de gemaakte stuks.\n\nStap 1: gerangschikt naar bron veroorzaakt de slijpcel ongeveer 70% van de uitval, vooral verkeerde maten na het wisselen van een slijpsteen.\n\nStap 2: de cel heeft het instellen na een wissel in de hand. De kwaliteit van de stenen kan ze via inkoop beïnvloeden.\n\nStap 3: één teamdoel: uitval bij slijpen van 8% naar 6% in juni. Middelen: een instelblad en een controle van de eerste vijf stuks na elke wissel.\n\nStap 4: omhoog gelezen: minder slijpuitval beweegt het fabriekscijfer. Omlaag gelezen: het fabrieksdoel vraagt ook elders een kleinere stap, dus de manager noemt wie die zet.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Welk deel van dat cijfer is echt van jullie, en hoe ga je het bewegen?”',
      recall: [
        {
          q: 'Het fabrieksdoel is minder late leveringen. Wat is het beste doel voor het inpakteam?',
          kind: 'best',
          options: ['Elke klantorder van de fabriek dit jaar op tijd afleveren', 'Elke order inpakken op de dag dat hij bij het inpakken binnenkomt', 'De late leveringen van de fabriek met hetzelfde deel verlagen als anderen', 'Zorgen dat leveranciers alle onderdelen op tijd naar de fabriek brengen'],
          answer: 'Elke order inpakken op de dag dat hij bij het inpakken binnenkomt',
          close: 'De late leveringen van de fabriek met hetzelfde deel verlagen als anderen',
          why: 'Het team bepaalt zijn eigen inpakdag. Een deel van het fabriekscijfer klinkt verbonden, maar veel daarvan ligt buiten het team.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een fabriek wil 20% minder uitval. Elk team krijgt daarom zelf ook “20% minder uitval” als doel. Waarom mislukt dat meestal?',
          options: ['Percentages zijn voor operators te lastig om elke week te volgen', 'De uitval komt niet in gelijke mate uit alle teams', 'Een doel van 20% is altijd te hoog om in één jaar te halen', 'De teams tellen hun cijfers samen op tot meer dan dat van de fabriek'],
          answer: 'De uitval komt niet in gelijke mate uit alle teams',
          why: 'Een gelijke korting vraagt veel van teams met weinig te winnen en geeft de grootste bron te weinig hulp.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'De doelen van de fabriek zijn stap voor stap naar de teams vertaald, en één teamleider houdt er zes over. Wat is het beste advies?',
          kind: 'best',
          options: ['Zes houden, maar er per weekoverleg om de beurt twee bespreken', 'Een of twee kiezen die het doel erboven bewegen, de rest volgen', 'De zes doelen dit jaar over de teamleden verdelen', 'De plantmanager vragen de zes tot één totaalscore te bundelen'],
          answer: 'Een of twee kiezen die het doel erboven bewegen, de rest volgen',
          close: 'Zes houden, maar er per weekoverleg om de beurt twee bespreken',
          why: 'Door te kiezen gaan de uren naar wat telt. Om de beurt bespreken laat nog steeds zes doelen om dezelfde uren vechten.',
        },
        {
          q: 'Een team zegt ja tegen “20 klachten minder”, maar weet niet hoe. Wat is de beste volgende stap?',
          kind: 'best',
          options: ['Het accepteren, want het team heeft zich nu aan het getal verbonden', 'Eerst een stap afspreken om oorzaken te zoeken, dan het getal', 'Het getal verlagen tot het team zeker weet dat het dit kan halen', 'Zelf de stappen bepalen, zodat het team maandag kan beginnen'],
          answer: 'Eerst een stap afspreken om oorzaken te zoeken, dan het getal',
          close: 'Het getal verlagen tot het team zeker weet dat het dit kan halen',
          why: 'Zonder middelen is het getal een wens. Ook achter een lager getal zit dan geen methode.',
        },
      ],
      practice: [
        {
          q: 'Een telefonische helpdesk wil kortere wachttijden. Koppel elke factor aan de grip van de helpdesk.',
          kind: 'match',
          pairs: [
            ['Wie wanneer pauze neemt', 'De helpdesk bepaalt dit zelf'],
            ['Onduidelijke facturen waardoor mensen bellen', 'De helpdesk kan dit met hulp beïnvloeden'],
            ['Een landelijke netwerkstoring', 'De helpdesk kan hier niet bij'],
          ],
          why: 'Het teamdoel komt op wat de helpdesk zelf bepaalt. Voor wat ze alleen beïnvloedt, is een genoemde partner nodig.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een doel van de fabriek is vertaald naar een doel voor één team. Wat hoort in dat teamdoel te staan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De bonus van de plantmanager', 'Het niveau nu', 'Hetzelfde percentage als de andere teams', 'Het niveau om te halen en een datum', 'Wie de eerste actie doet'],
          answers: ['Het niveau nu', 'Het niveau om te halen en een datum', 'Wie de eerste actie doet'],
          why: 'Een begin, een eind, een datum en een eigenaar maken het werkbaar. Een bonus of gelijke percentages voegen daar niets aan toe.',
        },
        {
          q: 'De fabriek heeft een doel voor minder uitval. Je maakt daar samen met één team een teamdoel van. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Zoek uit waar het fabriekscijfer vandaan komt', 'Markeer wat dit team in de hand heeft', 'Spreek een of twee doelen af, met hoe het team ze haalt', 'Tel na of het doel erboven gehaald wordt'],
          why: 'Eerst de bron van het probleem, dan de grip van het team, dan het doel en daarna de toets van het geheel.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder is het fabrieksdoel “20% minder herhaalbezoeken” (klussen waarvoor een monteur terug moet). De gebiedsmanager heeft elk van vier teams “20% minder herhaalbezoeken” gestuurd. Eén team doet vooral nieuwe aansluitingen en hoeft bijna nooit terug.',
        ask: 'Wat stel je de gebiedsmanager voor?',
        model: 'Ik stel voor eerst te kijken waar de herhaalbezoeken vandaan komen. Het team met bijna geen krijgt als doel zijn niveau vast te houden. De teams die het meeste veroorzaken krijgen de grotere stap, op wat ze zelf bepalen, zoals materiaal in de bus controleren voor vertrek, met hulp van planning waar de klusomschrijving niet klopt. Daarna tellen we op of het nog tot de 20% komt.',
        rubric: [
          'Kijkt naar de bron van het probleem voor het doel wordt verdeeld',
          'Geeft doelen op wat elk team zelf bepaalt, met hulp waar nodig',
          'Toetst of de teamdoelen samen het doel erboven halen',
        ],
        pushback: {
          lines: [
            'Per team een ander doel? Dan zeggen ze dat het niet eerlijk is.',
            'Ik heb geen tijd voor een analyse. Hetzelfde getal is duidelijk.',
          ],
          model: 'Eerlijk kan ook zijn dat elk team een doel krijgt waar het echt aan kan werken. Hetzelfde getal is duidelijk, maar het aansluitteam kan er niets mee. Een eerste blik op de herhaalbezoeken van vorig kwartaal, per team en oorzaak, is een klein klusje. Zal ik dat deze week met je planner doen?',
          rubric: [
            'Neemt de zorg over eerlijkheid en tijd serieus',
            'Legt uit wat een gelijk getal vraagt van een team met weinig te winnen',
            'Biedt een kleine eerste analyse aan',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je van een fabrieksdoel één teamdoel maakt, met een eigen voorbeeld.',
      terms: [
        { term: 'Grip en invloed', def: 'Wat een team zelf kan veranderen, tegenover wat het alleen met hulp van anderen kan raken.' },
        { term: 'Pareto', def: 'Een grafiek met oorzaken van groot naar klein, zodat je ziet waar het meeste van het probleem vandaan komt.' },
        { term: 'Middelen', def: 'Waarmee een team zijn doel gaat halen: acties of veranderingen, en soms mensen en geld.' },
      ],
    },
    // Gevorderd. Voegt toe: kiezen wat een doorbraak is en wat dagelijkse sturing, hoe weinig, middelen omzetten in doelen van het niveau eronder, en catchball en de X-matrix met hun grenzen.
    {
      id: 'perf.goals.hoshin',
      gist: 'Kies zo’n drie tot vijf doorbraakdoelen per fabriek en laat ze in catchball op en neer reizen, zodat mensen er eigenaar van worden.',
      title: 'Hoshin kanri en catchball',
      pre: [
        {
          q: 'Een fabriek verdeelt haar jaardoelen over de afdelingen met een Japanse methode, hoshin kanri. Een vaste stap daarin heet “catchball”, naar het overgooien van een bal. Wat gebeurt er in die stap?',
          hint: 'Denk aan de naam: wat doe je met een bal nadat je hem hebt gevangen?',
          options: ['De directie presenteert de doelen op een jaarlijkse bijeenkomst', 'De afdelingen krijgen iedere maand een score op hun doelen', 'Het doel van de fabriek wordt gelijk verdeeld over de afdelingen', 'Een voorstel gaat heen en weer tot directie en afdeling akkoord zijn'],
          answer: 'Een voorstel gaat heen en weer tot directie en afdeling akkoord zijn',
          why: 'De directie doet een voorstel, en de afdeling zegt wat ze kan en wat ze daarvoor nodig heeft. Daarna gaat het weer terug naar de directie. Zo hoor je vroeg dat een doel niet kan. Bij alleen presenteren of verdelen merk je dat pas als het misgaat.',
        },
      ],
      parts: [
        {
          id: 'breakthrough',
          model: { id: 'perf.goals.hoshin.breakthrough', after: 1 },
          title: 'Doorbraak of dagelijks werk',
          teach: [
            'Hoshin kanri, Japans voor ruwweg “richting managen” en in het Engels vaak policy deployment genoemd, groeide in de jaren zestig in Japanse bedrijven als onderdeel van total quality control (integrale kwaliteitszorg). Het boek Hoshin Kanri, onder redactie van Yoji Akao (Engelse uitgave 1991), is een standaardwerk.',
            'Het scheidt twee soorten werk: een paar doorbraakdoelen die dit jaar een echte verandering vragen, en de dagelijkse sturing (daily management): het gewone werk op standaard houden. Sommige boeken plannen doorbraken over meerdere jaren; de doelen van dit jaar zijn dan een plak daarvan.\n\nDe dagelijkse kant begint bij de dagstart: zie de les Tien minuten aan het bord van de module Ritme en overleg. Jouw keuze: vraagt dit doel een nieuwe werkwijze, of alleen een vaste?',
          ],
          why: [
            'Bedrijven wilden dat de weinige belangrijke veranderingen aandacht kregen zonder dat het dagelijkse werk wegzakte. Twee sporen maken dat mogelijk.',
            'Een doel waarvoor de huidige werkwijze alleen gevolgd hoeft te worden, vraagt geen project. Noem je het een doorbraak, dan kost dat aandacht van een doel dat die wel nodig heeft.',
          ],
          simpler: [
            'Denk aan een huishouden. Koken en wassen gaan elke week door. De keuken verbouwen is een ander soort klus: die plan je, en er moet intussen nog steeds gegeten worden.',
            'Denk aan een sportclub. Elke week trainen houdt het team op niveau. Overstappen op een nieuwe speelwijze is een seizoensproject met een eigen plan.',
          ],
          ask: ['r1'],
        },
        {
          id: 'means',
          model: { id: 'perf.goals.hoshin.means', after: 1 },
          title: 'Een paar, met hun middelen',
          teach: [
            'Houd het bij een paar. Praktijkmensen adviseren vaak zo’n drie tot vijf doorbraakdoelen per fabriek; meer, en de aandacht wordt te dun verdeeld.',
            'Op elk niveau is de vraag: wat betekent dit voor ons, en met welke middelen komen we er? De middelen van het ene niveau worden de doelen van het niveau eronder. “20% minder faalkosten” van de fabriek wordt “camerakeuring op lijn A” voor de assemblagehal en “de drie slechtste mallen repareren” voor onderhoud.',
          ],
          why: [
            'Elke doorbraak vraagt engineers, geld en tijd van managers. Die zijn beperkt, dus elk extra doel haalt iets weg bij de andere.',
            'Zo blijft elk doel aan een actie vastzitten. Het niveau eronder krijgt iets wat het kan doen, geen kleinere kopie van het getal erboven.',
          ],
          simpler: [
            'Denk aan een huis opknappen. Dak, keuken en badkamer tegelijk met één klusser betekent dat alle drie slepen. Door te kiezen komt er één af.',
            'Denk aan een ouder die rustiger ochtenden wil. Die wens wordt een plan: tassen de avond ervoor inpakken. Voor het kind is de tas inpakken nu het doel.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'catchball',
          model: { id: 'perf.goals.hoshin.catchball', after: 0 },
          title: 'Catchball',
          teach: [
            'Catchball is hoe de doelen reizen. Een concept gaat omlaag; het niveau eronder antwoordt met wat het kan, wat het nodig heeft en waar het aan twijfelt; het concept gaat weer omhoog. Dat duurt weken, vaak in het najaar voor het planjaar.\n\nHet gaat om een plan waar mensen in geloven en dat zij als het hunne zien. Zo bouw je doelacceptatie, uit niveau 2 van het eerste onderwerp, in de planning zelf in. Zie een twijfel als informatie, niet als weerstand.',
          ],
          why: [
            'Het niveau eronder weet wat er in de weg zit. Vragen voordat het plan vaststaat is het goedkoopste moment om dat te horen.',
          ],
          simpler: [
            'Denk aan een gezinsvakantie plannen. Iemand stelt een reis voor, de anderen zeggen wat kan en wat het kost, en het plan verandert voordat er geboekt wordt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een fabriek van een automotive-toeleverancier moet volgend jaar 20% minder faalkosten (cost of poor quality: de kosten van uitval, herstelwerk en klachten) hebben. De plantmanager maakt een concept met drie doorbraakdoelen en stuurt het omlaag.\n\nDe manager van de assemblagehal antwoordt in catchball: “Op lijn A kunnen we de uitval met 15% verlagen met een camerakeuring, als onderhoud ons 200 uur geeft. Op lijn B zie ik het dit jaar niet: het grootste defect komt van een onderdeel van een leverancier.”',
            ask: 'Wat adviseer je de plantmanager met dit antwoord te doen?',
            reveal: 'Behandel het als informatie, niet als weerstand. Voor lijn A: vind de 200 onderhoudsuren, misschien door iets kleiners te laten vallen, en leg de afspraak vast. Voor lijn B: leg het middel neer waar de oorzaak zit, een doel voor leverancierskwaliteit bij inkoop, in plaats van de hal te pushen.\n\nTel dan op wat er is toegezegd tegenover de 20%. Komt het tekort, zeg dat dan open tegen het concern, met wat het gat zou dichten.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'matrix',
          model: { id: 'perf.goals.hoshin.matrix', after: 1 },
          title: 'Eén pagina en opvolgen',
          teach: [
            'Veel praktijkmensen zetten het resultaat op één pagina, de X-matrix: een raster dat de doorbraakdoelen, de jaardoelen, de verbeterprioriteiten, de maatstaven en de eigenaren met elkaar verbindt, met stippen die laten zien wat bij elkaar hoort.\n\nTel op wat de afdelingen toezeggen, leg dat naast het doel en benoem elk gat. Daarna komt de check: elke maand werkelijk tegen plan per doel, en een nieuw plan waar het afwijkt. Plan, do, check, act.',
            'Wat misgaat: vijftien “doorbraakdoelen”, wat betekent dat er geen enkele is; catchball als ritueel waarbij het antwoord vooraf vaststond; een X-matrix die wordt ingevuld om het invullen en daarna nooit meer opengaat.\n\nPraktijkmensen zijn het oneens over de X-matrix: de een noemt hem het hart van de methode, de ander extra papierwerk dat een simpele lijst net zo goed doet.\n\nEen scherpe vraag: “Welk van deze doelen laten we vallen als er morgen een nieuw bijkomt?”',
          ],
          why: [
            'Een plan dat niet optelt, faalt stilletjes tot het jaar om is. Tel je het in het najaar op, dan kun je nog middelen of doel veranderen.',
            'Een methode kan op papier worden uitgevoerd terwijl er niets verandert. Ken je de gewone manieren waarop ze hol wordt, dan zie je ze vroeg.',
          ],
          simpler: [
            'Denk aan samen een cadeau betalen. Op één blaadje staat wie wat beloofde. Is het samen te weinig, dan wil je dat weten voor je bij de kassa staat.',
            'Denk aan een klusjesschema op de koelkast. Het helpt als iedereen ermee instemde en ernaar kijkt. Eén keer ingevuld en vergeten is het alleen versiering.',
          ],
          ask: ['r0', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat is het doel. Vertel me nu met welke middelen je er komt.”',
      recall: [
        {
          q: 'Een fabriek verliest €2,5 miljoen per jaar aan uitval, herstelwerk en klachten, en het concern wil dat 20% lager. Drie afdelingen zeggen besparingen toe van €220.000, €150.000 en €80.000. Hoeveel duizend euro is nog niet gedekt?',
          hint: 'Reken eerst de gevraagde besparing in euro’s uit, en trek daar af wat de afdelingen hebben toegezegd.',
          number: 50,
          tolerance: 0.5,
          unit: 'duizend euro',
          why: '20% × €2.500.000 = €500.000 gevraagd; 220 + 150 + 80 = €450.000 toegezegd; €50.000 nog niet gedekt.',
        },
        {
          q: 'Een fabriek kiest voor dit jaar één doorbraakdoel: orders in 5 dagen leveren in plaats van in 15. Daarnaast bespreekt het team iedere ochtend het gewone werk bij het bord. Wat is er anders aan het doorbraakdoel?',
          hint: 'Denk aan wat dagelijkse sturing doet, en wat daar niet in past.',
          options: ['De plantmanager gaat erover, en niet de teamleiders', 'Het wordt in geld gemeten, het gewone werk in aantallen', 'Het team moet er echt anders voor gaan werken', 'Het wordt dagelijks besproken, het gewone werk per maand'],
          answer: 'Het team moet er echt anders voor gaan werken',
          why: 'Vijftien dagen worden er geen vijf door hetzelfde werk wat beter te doen. Daarvoor moet je bijvoorbeeld in kleinere series gaan werken, en dat kost tijd en mensen. Bij het bord doe je iets anders: daar herstel je wat afwijkt, zodat het gewone werk goed blijft gaan.',
        },
        {
          q: 'De plantmanager bespreekt de jaardoelen heen en weer met de afdelingen. Eén afdeling zegt dat een doel met de huidige mensen niet te halen is. Wat is de beste reactie?',
          options: ['Het doel houden, want het hoort bij het doel van de fabriek', 'Het tekort verdelen over de andere afdelingen', 'De afdeling het eerst een kwartaal laten proberen', 'Samen kijken: meer middelen, of toch een ander doel'],
          answer: 'Samen kijken: meer middelen, of toch een ander doel',
          why: 'Dit heen-en-weer (catchball) is er om dit nu te horen, en niet in december. Er verandert dus iets: de middelen of het doel, en iedereen ziet dat. Eerst een kwartaal proberen klinkt redelijk, maar de afdeling heeft al gezegd dat het met deze mensen niet lukt.',
        },
        {
          q: 'Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat. Een fabriek kiest er vijftien voor volgend jaar. Wat is het meest waarschijnlijke gevolg?',
          options: ['Iedere afdeling vindt een doel waar ze zich verantwoordelijk voor voelt', 'De aandacht wordt zo dun verdeeld dat er weinig echt verandert', 'De fabriek verbetert sneller omdat er meer onderwerpen gedekt zijn', 'Het overzicht van doelen en eigenaars wordt het hoofdrapport van de directie'],
          answer: 'De aandacht wordt zo dun verdeeld dat er weinig echt verandert',
          why: 'Een doorbraak vraagt mensen, tijd en aandacht van de leiding. Met vijftien tegelijk krijgt elk doel een beetje, en ben je aan het eind van het jaar met alles begonnen en met niets klaar. Kies er liever een paar.',
        },
      ],
      practice: [
        {
          q: 'Een bottelfabriek wil 10% meer productie en kiest daarvoor drie manieren. Elke manier wordt een doel voor het team eronder. Welk teamdoel hoort bij welke manier?',
          kind: 'match',
          pairs: [
            ['Minder tijdverlies bij het wisselen van product', 'Ombouwen binnen 30 minuten, uiterlijk in juni'],
            ['Minder onverwachte storingen', 'Gepland onderhoud aan de vuller nooit overslaan'],
            ['Niet wachten op lege flessen', 'Elke ochtend een dag glasvoorraad klaar'],
          ],
          why: 'Wat het niveau erboven wil doen, wordt wat het niveau eronder moet bereiken.',
        },
        {
          q: 'Bij de Japanse methode hoshin kanri gaat een doel tussen twee niveaus heen en weer, tot beide het eens zijn (catchball). Zet één ronde in volgorde.',
          kind: 'order',
          items: ['Een conceptdoel gaat omlaag', 'Het niveau eronder zegt wat het kan en nodig heeft', 'Het concept gaat omhoog en wordt aangepast', 'Beide niveaus spreken doel en middelen af'],
          why: 'Het antwoord van beneden komt vóór de afspraak. Eerst afspreken en daarna vragen is geen catchball.',
        },
        {
          lintOk: 'select-all: the absolute word is in a right answer, there is no single key',
          q: 'Hoshin kanri verdeelt jaardoelen over afdelingen, heen en weer (catchball), met een overzicht van doelen en eigenaars (de X-matrix). Wat toont dat het een lege vorm is geworden? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['De maandcheck leidt tot een aangepast plan', 'De X-matrix gaat na januari nooit meer open', 'Een afdeling zegt wat ze niet kan', 'Wat de afdeling terugzegt, stond vooraf al vast', 'Er zijn vijftien grote jaardoelen tegelijk', 'De X-matrix koppelt de doelen aan eigenaren'],
          answers: ['De X-matrix gaat na januari nooit meer open', 'Wat de afdeling terugzegt, stond vooraf al vast', 'Er zijn vijftien grote jaardoelen tegelijk'],
          why: 'Een uitgesproken grens, een aangepast plan en een genoemde eigenaar zijn juist de methode die werkt. De andere drie laten haar op papier staan.',
        },
      ],
      situation: {
        scene: 'In december mailt de vicepresident van het concern elke fabriek haar doelen voor volgend jaar, met de zin “niet ter discussie”. De plantmanager van een kunststoffabriek vraagt je: “Hoe moet ik catchball doen als de cijfers al vastliggen?”',
        ask: 'Wat adviseer je hem?',
        model: 'Ik zou zeggen dat het cijfer van het concern misschien vastligt, maar de middelen niet. Doe catchball op de middelen: vraag elke afdeling wat ze kan leveren, wat ze nodig heeft en waar ze aan twijfelt. Tel de toezeggingen op tegenover het concerndoel. Is er een gat, ga dan in januari terug naar de vicepresident met het gat, de oorzaak en de opties, zoals een investering of meer tijd.',
        rubric: [
          'Scheidt het vaste doel van de open vraag naar middelen',
          'Doet binnen de fabriek catchball op wat elke afdeling kan leveren',
          'Brengt een eventueel gat terug naar het concern met opties, niet met klachten',
        ],
        pushback: {
          lines: [
            'Als ik terugkom met een gat, denkt hij dat ik mijn fabriek niet aankan.',
            'Mijn afdelingshoofden zeggen gewoon dat alles onmogelijk is. Dat doen ze altijd.',
          ],
          model: 'In januari terugkomen met een gat en opties ziet eruit als grip; in oktober zonder waarschuwing missen ziet eruit als het tegendeel. En catchball is geen meningenpeiling: elke afdeling komt met wat ze kan leveren en wat ze nodig heeft, in cijfers. Zal ik deze week het sjabloon van één pagina voor je afdelingshoofden maken?',
          rubric: [
            'Erkent zijn zorg over hoe het overkomt en over zijn afdelingshoofden',
            'Herhaalt waarom een vroeg, onderbouwd gat beter is dan een late misser',
            'Biedt een concreet hulpmiddel en een tijdstip',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe hoshin kanri een fabrieksdoel omzet in doelen waar elke afdeling in gelooft.',
      terms: [
        { term: 'Hoshin kanri', def: 'Policy deployment: een planningsmethode die een paar doorbraakdoelen door de organisatie vertaalt en op elk niveau middelen afspreekt.' },
        { term: 'Doorbraakdoel', def: 'Een van een paar doelen dat een echte verandering vraagt in hoe het werk gaat.' },
        { term: 'Catchball', def: 'Conceptdoelen heen en weer spelen tussen niveaus tot beide het eens zijn dat ze ambitieus en haalbaar zijn.' },
        { term: 'X-matrix', def: 'Een raster op één pagina dat doorbraakdoelen, jaardoelen, verbeterprioriteiten, maatstaven en eigenaren verbindt.' },
      ],
    },
    // Expert. Voegt toe: wat een senior weegt voor en tijdens een cascade: eigenaarschap, botsingen tussen afdelingen, een doel dat niet ter discussie staat, en wat het MBO-bewijs wel en niet draagt.
    {
      id: 'perf.goals.ownership',
      gist: 'Een cascade kan cijfers uitdelen en eigenaarschap wegnemen; weeg botsingen, keuzeruimte en inzet van de top voor je begint.',
      title: 'Als de cascade eigenaarschap wegneemt',
      pre: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Onderzoekers legden 70 studies naar sturen op doelen (MBO) naast elkaar. Onder welke voorwaarde was de productiviteitswinst duidelijk groter?',
          options: ['De doelen waren gekoppeld aan een jaarbonus per manager', 'De top van de organisatie zette zich sterk voor de aanpak in', 'Medewerkers kregen een persoonlijke streefwaarde op papier', 'De doelen waren binnen één maand tot onderaan vertaald'],
          answer: 'De top van de organisatie zette zich sterk voor de aanpak in',
          why: 'Rodgers en Hunter (1991) vonden duidelijk grotere winst waar de top zich inzette.',
        },
      ],
      parts: [
        {
          id: 'choice',
          title: 'Doelen van boven, eigenaars beneden',
          teach: [
            'Een cascade kan zo netjes werken dat er niets te kiezen overblijft. Elk team krijgt een getal en een methode, en voelt voor geen van beide eigenaarschap. Dan rapporteren mensen over het doel in plaats van eraan te werken.\n\nBepaal per niveau wat vaststaat en wat open is. Vaak staan de richting en het getal van het concern vast, terwijl het team kiest welk cijfer het volgt, met welke middelen en in welke volgorde. Zeg hardop wat wat is.',
          ],
          why: [
            'Mensen zorgen voor wat ze mee hebben gevormd. Is niets open, dan is een gemist doel de schuld van wie het schreef.',
          ],
          simpler: [
            'Denk aan gevraagd worden om te koken. Staan de gast en de tijd vast maar kies jij het gerecht, dan is het jouw etentje. Krijg je een recept en een klok, dan volg je orders.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'clash',
          model: { id: 'perf.goals.ownership.clash', after: 0 },
          title: 'Afdelingen die elkaar tegenwerken',
          teach: [
            'Elke afdeling kan een logisch doel krijgen dat een andere tegenwerkt: een doelconflict. Verkoop wordt op volume gestuurd en belooft korte levertijden; de fabriek wordt op lage voorraad gestuurd en kan die niet halen. Inkoop bespaart op prijs en productie krijgt de uitval.\n\nEen cascade die alleen omlaag loopt, laat dit nooit zien. Leg de doelen van buurafdelingen naast elkaar, zoek de botsingen en laat de manager boven beide de volgorde of de ondergrens bepalen.',
          ],
          why: [
            'Elke manager wordt op zijn eigen cijfer beoordeeld en doet daarvoor wat logisch is. Alleen het niveau erboven ziet beide en kan kiezen.',
          ],
          simpler: [
            'Denk aan twee mensen met één auto. De een wil minder aan benzine uitgeven, de ander vaker bij vrienden langs. Iemand moet zeggen wat voorgaat, anders is er elk weekend ruzie.',
          ],
          ask: ['r1'],
        },
        {
          id: 'evidence',
          title: 'Wat het MBO-onderzoek zegt',
          teach: [
            'MBO is het best onderzochte familielid van de cascades van nu. Een meta-analyse (een studie die veel studies samenneemt) van Rodgers en Hunter (1991) meldt productiviteitswinst in 68 van 70 studies, duidelijk groter waar de top zich sterk inzette.',
            'Lees het voorzichtig. Successen worden vaker gepubliceerd dan mislukkingen, de studies zijn oud, en een verband met inzet bewijst niet dat inzet de winst veroorzaakt. Over OGSM of OKR zegt het bij naam niets.\n\nDeming was tegen sturen op getalsdoelen, zoals niveau 4 van het eerste onderwerp uitlegt. Ken beide kanten voor je een klant adviseert.',
          ],
          why: [
            'Een waarschijnlijke reden: een cascade vecht met het dagelijkse werk om tijd. Vraagt de top er niet meer naar, dan kan het wachten.',
            'Een klant haalt soms één indrukwekkend getal aan als bewijs. Een senior adviseur kan zeggen waar het op rust en hoe ver het reikt.',
          ],
          simpler: [
            'Een mogelijke verklaring in een beeld: een nieuwe huisregel. Houden de ouders zich er zelf aan en vragen ze ernaar, dan blijft hij eerder bestaan. Noemen ze hem één keer, dan vergeet iedereen hem.',
            'Denk aan vakantieverhalen. Mensen vertellen vooral over reizen die goed gingen. Daaruit alleen weet je niet hoe vaak zo’n reis misgaat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'questions',
          title: 'Vragen voor je gaat cascaderen',
          teach: [
            'Stel deze voor er iets wordt opgeknipt. Wat staat vast, en wat mag het niveau eronder beslissen? Bij welke afdelingen gaat dit doel tegen het hunne trekken? Wie aan de top vraagt er elke maand naar, en wat geeft die ervoor op? Wat gebeurt er met wie een gat meldt?\n\nOp niveau 3 ging catchball over de middelen bij een vast doel. Staan ook de middelen vast, zeg dan eerlijk dat het een opdracht is, en noem het geen catchball.',
          ],
          why: [
            'Deze antwoorden bepalen of mensen eerlijk over de voortgang zullen zijn. Staan de cijfers eenmaal buiten, dan zijn ze veel lastiger te veranderen.',
          ],
          simpler: [
            'Denk aan een vriend helpen verhuizen. Je vraagt eerst welke dag, wat jij zelf mag beslissen, wie er nog meer sjouwt en wat er gebeurt als iets breekt. Achteraf is het te laat.',
          ],
          example: {
            kind: 'faded',
            text: 'Een concern zegt tegen zijn kunststoffabriek: voorraad 30% omlaag, niet ter discussie. In hetzelfde jaar zegt het concern tegen verkoop: 15% meer volume, met levering binnen vijf dagen. Niemand heeft de twee naast elkaar gelegd. De plantmanager wil het voorraaddoel volgende week naar zijn teams cascaderen.',
            ask: 'Wat adviseer je hem eerst te doen?',
            reveal: 'Leg de twee doelen naast elkaar en laat zien waar ze botsen: korte levertijden vragen meestal ergens voorraad. Neem dat mee naar het niveau boven beide, met opties, en vraag wat voorgaat of welke ondergrens elk krijgt, zoals een leverniveau dat niet mag zakken.\n\nCascadeer pas daarna, en vertel de teams wat vaststaat en wat ze mogen kiezen.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Voor we dit opknippen: welk deel mogen ze zelf beslissen?”',
      recall: [
        {
          q: 'Een directeur wil dat elk team zijn cijfer en werkwijze van het hoofdkantoor krijgt. Wat is het beste antwoord?',
          kind: 'best',
          options: ['Instemmen, want met gelijke werkwijzen zijn de resultaten goed te vergelijken', 'Richting en getal vastzetten, en de teams ruimte geven in de middelen', 'De teams zelf de richting, het getal en de werkwijze laten kiezen', 'Eerst de cijfers sturen en de teams daarna om commentaar vragen'],
          answer: 'Richting en getal vastzetten, en de teams ruimte geven in de middelen',
          close: 'Eerst de cijfers sturen en de teams daarna om commentaar vragen',
          why: 'Zo blijft de lijn naar het concerndoel en heeft het team iets van zichzelf. Commentaar achteraf verandert weinig.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Verkoop wordt op volume beoordeeld, de fabriek op lage voorraad, en ze botsen steeds. Wie moet dit oplossen, en hoe?',
          options: ['De twee teamleiders, door wekelijks het verschil te delen', 'De manager boven beide, door te bepalen welk doel voorgaat', 'De planner, door het schema aan te passen als een van beide klaagt', 'Verkoop, omdat de order van de klant voorrang heeft'],
          answer: 'De manager boven beide, door te bepalen welk doel voorgaat',
          why: 'Geen van beide kan zijn eigen cijfer alleen opgeven. Het niveau erboven kan de doelen rangschikken of een ondergrens zetten.',
        },
        {
          q: 'Een klant zegt: “Onderzoek bewijst dat doelen naar teams doorvertalen werkt, 68 van de 70 studies.” Je kent dat onderzoek. Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Dan is het beslist, we rollen de cascade deze maand uit.”', '“Dat ging om sturen op doelen, en met een betrokken top hielp het meer.”', '“Dat onderzoek is oud, dus wat het vond kunnen we negeren.”', '“Deming liet zien dat doelen schaden, dus schrap de cascade.”'],
          answer: '“Dat ging om sturen op doelen, en met een betrokken top hielp het meer.”',
          close: '“Dat onderzoek is oud, dus wat het vond kunnen we negeren.”',
          why: 'Die studies gingen over sturen op doelen (MBO). Het zegt wat er onderzocht is en wat samenging met grotere winst, zonder een oorzaak te claimen. De leeftijd is een terechte kanttekening, maar geen reden om de uitkomst weg te gooien.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Het concern geeft een doel dat stap voor stap naar de teams moet worden vertaald. Wat is de beste vraag om vooraf te stellen?',
          kind: 'best',
          options: ['Welk sjabloon gebruiken we, zodat de pagina’s er gelijk uitzien?', 'Wat staat hier vast, en wat mag het niveau eronder beslissen?', 'Hoe snel kunnen de teams hun eigen cijfer op het bord hebben staan?', 'Welke teamleider gaat het waarschijnlijkst bezwaar maken?'],
          answer: 'Wat staat hier vast, en wat mag het niveau eronder beslissen?',
          close: 'Welke teamleider gaat het waarschijnlijkst bezwaar maken?',
          why: 'Zo wordt duidelijk waar eigenaarschap kan bestaan. Weten wie bezwaar maakt helpt, maar de reden van het bezwaar telt meer.',
        },
      ],
      practice: [
        {
          q: 'Bedrijfsdoelen zijn stap voor stap naar de teams vertaald. Welke signalen wijzen erop dat de teams ze niet meer als hun eigen doel zien? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Een team vraagt hulp om een gat te dichten', 'Teams melden het cijfer maar doen er niets mee', 'Een gemist doel is de schuld van wie het stelde', 'Een team stelt een andere manier van meten voor', 'Geen team koos iets van zijn middelen'],
          answers: ['Teams melden het cijfer maar doen er niets mee', 'Een gemist doel is de schuld van wie het stelde', 'Geen team koos iets van zijn middelen'],
          why: 'Om hulp vragen en een betere maat voorstellen is wat eigenaars doen.',
        },
        {
          q: 'Een overzicht van 70 studies naar sturen op doelen (MBO): 68 vonden productiviteitswinst, meer waar de top zich inzette. Een collega zegt drie dingen. Hoe behandel je elk?',
          kind: 'match',
          pairs: [
            ['“De meeste studies lieten winst zien”', 'Gerapporteerde uitkomst'],
            ['“Inzet van de top veroorzaakt de grotere winst”', 'Niet bewezen door een verband alleen'],
            ['“Dus werkt OKR, een nieuwere doelenmethode”', 'Niet wat er onderzocht is'],
          ],
          why: 'Houd de uitkomst, de verklaring en de sprong naar een andere methode uit elkaar.',
        },
        {
          q: 'Het concern legt een fabriek een doel op dat “niet ter discussie” staat. Jij gaat het met de teams vertalen. Zet de stappen in volgorde.',
          kind: 'order',
          items: ['Zeg welk deel vaststaat en welk open is', 'Vergelijk het open deel met de doelen van buurafdelingen', 'Praat heen en weer over middelen om botsingen op te lossen', 'Meld omhoog wat dan nog niet lukt, met opties'],
          why: 'Eerst eerlijk zijn over de ruimte, dan de botsingen zoeken, dan aan de middelen werken en terugbrengen wat niet past.',
        },
      ],
      situation: {
        scene: 'Een regiomanager van een netbeheerder heeft elke onderhoudsploeg acht doelen gegeven, met voor elk de werkwijze voorgeschreven. Zes maanden later komen de cijfers op tijd binnen, maar geen ploeg heeft ook maar één verbetering voorgesteld. Hij vraagt je: “Waarom nemen ze geen eigenaarschap?”',
        ask: 'Wat zeg je hem, en wat stel je voor?',
        model: 'Ik zou zeggen dat de ploegen niets eigens hebben om te nemen: cijfers en werkwijzen liggen allemaal vast. Ik stel voor de richting en een of twee doelen vast te houden, de rest te verplaatsen naar cijfers die we alleen volgen, en elke ploeg zelf te laten kiezen hoe ze haar doelen haalt. Ook zou ik vragen wat er gebeurde toen een ploeg voor het laatst zei dat iets niet ging werken.',
        rubric: [
          'Verbindt het gebrek aan eigenaarschap met hoe de doelen zijn gezet',
          'Stelt voor wat vaststaat en wat de ploegen mogen kiezen',
          'Vraagt hoe twijfels en gaten worden ontvangen',
        ],
        pushback: {
          lines: [
            'Laat ik ze kiezen, dan doet elke ploeg het anders.',
            'Het hoofdkantoor verwacht alle acht. Ik kan er niet zomaar zes schrappen.',
          ],
          model: 'Enig verschil is juist de bedoeling: hun werk verschilt. De cijfers blijven vergelijkbaar als de maat gelijk is en alleen de middelen verschillen. Je hoeft geen van de acht te schrappen: zes kun je volgen, aan twee werk je. Zullen we die twee eerst met één ploeg kiezen en zien waarmee ze komen?',
          rubric: [
            'Neemt vergelijkbaarheid en het hoofdkantoor serieus',
            'Scheidt cijfers om te volgen van doelen om aan te werken',
            'Stelt een kleine proef met één ploeg voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je nagaat voor je een concerndoel in een fabriek cascadeert.',
      terms: [
        { term: 'Eigenaarschap', def: 'Mensen zien een doel als van henzelf: ze handelen ernaar en spreken zich erover uit.' },
        { term: 'Doelconflict', def: 'Twee doelen waarbij beter scoren op het een het ander moeilijker maakt.' },
        { term: 'Meta-analyse', def: 'Een studie die de uitkomsten van veel studies over dezelfde vraag samenneemt.' },
      ],
    },
  ],
};

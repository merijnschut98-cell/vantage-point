// perf.goals (Nederlands, concept): onderwerp G1 Een doel dat mensen halen, vier niveaus: de vorm van een doel, een doel waar mensen in geloven, het soort doel kiezen, wat een senior weegt bij doelen en spreiding.
// Niveaus: Basis (smart) leert de vorm van een doel en de vier woorden. Werkkennis (targets) leert zelf een geloofwaardig doel stellen met baseline, bandbreedte en actiegrens. Gevorderd (stretch) leert kiezen welk soort doel past (prestatie of leren, stretch of niet, hoeveel, team of persoon). Expert (deming) leert wegen of het systeem een doel aankan en welke methode erbij hoort.
export default {
  lessons: [
    {
      id: 'perf.goals.smart',
      gist: 'SMART toetst de vorm van een doel, niet of het het juiste doel is; schrijf doel, KPI, streefwaarde en deadline apart op.',
      title: 'SMART-doelen en hun grenzen',
      pre: [
        {
          q: 'Met SMART schrijf je een doel zo op dat je later precies kunt nakijken of het gelukt is. Welk van deze doelen is SMART?',
          options: ['Dit jaar de kwaliteit op perslijn 2 verbeteren, samen met het hele team', 'Perslijn 2 eind dit jaar de beste lijn van de groep maken', 'De lijnleider brengt de uitval op perslijn 2 voor 30 juni van 4% naar 3%', 'De uitval op perslijn 2 zo veel mogelijk verlagen, vanaf deze maand'],
          answer: 'De lijnleider brengt de uitval op perslijn 2 voor 30 juni van 4% naar 3%',
          why: 'Je kunt op 30 juni nakijken of het gelukt is, en je weet wie ermee bezig is. Bij “verbeteren”, “zo veel mogelijk verlagen” en “de beste lijn” kun je achteraf blijven ruziën of het doel gehaald is, want er staat geen getal bij.',
        },
      ],
      parts: [
        {
          id: 'what',
          model: { id: 'perf.goals.smart.what', after: 0 },
          title: 'Wat SMART is',
          teach: [
            'SMART komt uit een kort artikel van George Doran uit 1981 in Management Review. Zijn letters: Specific (specifiek), Measurable (meetbaar), Assignable (toewijsbaar: er is iemand die het gaat doen), Realistic (realistisch) en Time-related (tijdgebonden). Latere versies maken er vaak Achievable (haalbaar) en Relevant van.\n\nEen SMART-doel op de vloer: “Uitval op perslijn 2 van 4% naar 3% van de gemaakte stuks voor 30 juni; eigenaar: de lijnleider.”',
          ],
          why: [
            'Doran wilde doelen die je kunt opvolgen. Zonder getal, naam en datum kan niemand zeggen of het gelukt is.',
          ],
          simpler: [
            'Denk aan een afspraak bij de tandarts. “Ik kom eens langs” helpt niemand. Pas met een dag, een tijd en een naam weet iedereen wat er gebeurt en of jij er was.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'words',
          model: { id: 'perf.goals.smart.words', after: 0 },
          title: 'Vier woorden uit elkaar',
          teach: [
            'Vier woorden die door elkaar lopen. Het doel (goal) zegt wat je wilt en waarom: minder klachten, lagere kosten. De KPI is het cijfer dat het laat zien: uitval in %. De streefwaarde (target) is het niveau waar je op mikt: 3%. De deadline is wanneer.\n\nOp een bord in de fabriek betekent “target” meestal de groene lijn in de grafiek. Schrijf alle vier op, anders wordt er gediscussieerd over welke er nou was afgesproken.',
          ],
          why: [
            'Elk woord beantwoordt een andere vraag. Haal je ze door elkaar, dan denkt de een aan de richting en de ander aan het getal.',
          ],
          simpler: [
            'Denk aan een fietstocht. Fit worden is waarom je gaat. De kilometerteller laat zien hoe ver je komt. De afstand die je wilt halen is je mikpunt, en zondagavond is het uiterste moment.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'limit',
          title: 'Wat SMART niet toetst',
          teach: [
            'De grens van SMART: het toetst de vorm van een doel, niet of het het juiste doel is. Een volmaakt SMART-doel kan het verkeerde opdrijven, en “meetbaar” trekt de aandacht naar wat makkelijk te tellen is. Doran schreef zelf al dat niet elk doel op elk managementniveau in getallen hoeft.\n\nEn “realistisch” zegt niks over de methode. Hoe ga je er komen? Die vraag komt terug op niveau 4 van dit onderwerp.',
          ],
          why: [
            'De letters gaan allemaal over hoe het doel is opgeschreven. Geen enkele vraagt of de klant er iets aan heeft of hoe je er komt.',
          ],
          simpler: [
            'Denk aan een spellingcontrole. Een brief kan foutloos zijn en toch naar de verkeerde persoon gaan. SMART kijkt naar de zin, niet naar de vraag of je het goede wilt bereiken.',
          ],
          ask: ['r1'],
        },
        {
          id: 'stronger',
          model: { id: 'perf.goals.smart.stronger', after: 0 },
          title: 'Sterker maken en wat misgaat',
          teach: [
            'Maak een SMART-doel sterker in drie stappen. Voeg de eerste acties toe: “door de twee grootste defectoorzaken op de pareto aan te pakken” (een grafiek met oorzaken van groot naar klein). Voeg een bewaker toe: een gekoppelde indicator, zoals output per dienst, die niet mag zakken. En zeg wat je níet gaat doen, zodat het doel niet stilletjes alle tijd van het team opslokt.',
            'Wat misgaat: SMART wordt invulwerk in de jaarlijkse beoordeling; doelen die in januari worden gezet en in maart vergeten zijn; teamleiders die doelen opschrijven waarvan ze weten dat ze die halen.\n\nDeskundigen zijn het oneens of individuele getalsdoelen überhaupt in een beoordeling horen; Deming keerde zich tegen sturen op getalsdoelen, zoals niveau 4 uitlegt.\n\nEen scherpe vraag: “Als we deze streefwaarde halen en verder verandert er niks, merkt de klant het dan?”',
          ],
          why: [
            'Een getal alleen geeft een team niets om morgen te doen. Acties geven de weg, en de bewaker voorkomt dat iets anders stilletjes slechter wordt.',
            'Invullen voor een formulier kost weinig moeite en levert een vinkje op. Daarom kiezen mensen doelen die veilig zijn in plaats van doelen die tellen.',
          ],
          simpler: [
            'Denk aan afvallen. Een gewicht noemen is het begin. Zeggen dat je ’s avonds niet meer snoept en blijft slapen zoals nu, maakt het een plan dat je niet ongezond laat worden.',
            'Denk aan goede voornemens die je opschrijft omdat iemand erom vraagt. Je kiest iets wat toch wel lukt, het papier gaat in de la en na een paar weken kijkt niemand er meer naar.',
          ],
          example: {
            kind: 'worked',
            text: 'Een teamleider op een verpakkingslijn schrijft als doel op: “OEE op lijn 4 verbeteren.” Jij herschrijft het samen met hem in vier stappen.\n\nDe KPI en de nulmeting: OEE (overall equipment effectiveness: het deel van de geplande tijd dat goede verpakkingen op volle snelheid opleverde), de laatste acht weken gemiddeld 58%. De streefwaarde en de deadline: 63% als gemiddelde over vier weken, eind september. De eigenaar: de teamleider. De methode: de omsteltijd op de etiketteermachine halveren, het grootste verlies op de stilstandlijst.\n\nDe bewaker bij het OEE-doel: het aandeel verpakkingen dat de controleweger (checkweigher) afkeurt, mag niet stijgen. De regel op het bord wordt: “OEE lijn 4 van 58% naar 63% eind september, door omstellen etiketteerder te halveren; afkeur mag niet stijgen. Eigenaar: Joris.”',
            split: 'De bewaker bij het',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Dat is SMART, prima. Maar hoe gaan we daar komen?”',
      recall: [
        {
          q: 'Bij SMART staat de A nu vaak voor “haalbaar”. Doran, die SMART in 1981 bedacht, bedoelde iets anders. Hij wilde voorkomen dat een doel blijft liggen omdat niemand zich aangesproken voelt. Waar stond zijn A voor?',
          hint: 'Lees nog eens wat hij wilde voorkomen.',
          options: ['Achievable: het is met inspanning te halen', 'Agreed: het team heeft ermee ingestemd', 'Ambitious: het rekt het team een beetje op', 'Assignable: er is iemand aangewezen die het doet'],
          answer: 'Assignable: er is iemand aangewezen die het doet',
          why: 'Staat er een naam bij een doel, dan weet iedereen wie ermee aan de slag gaat. “Haalbaar” en “ambitieus” gaan over hoe moeilijk het is, en ook een doel waar het team het mee eens is kan blijven liggen. Die betekenissen kwamen pas later.',
        },
        {
          q: 'Een fabriek schrijft op: “Lijn 3 maakt voor 1 juli 10% meer stuks, en de teamleider regelt dat.” Dat doel is SMART: duidelijk, meetbaar en met een naam en een datum. Wat moet je dan nog nagaan?',
          options: ['Of het doel ook in geld of uren is opgeschreven', 'Of het doel lang genoeg duurt, zoals een heel jaar', 'Of de fabriek die extra stuks ook kan verkopen', 'Of er software is om de stuks op lijn 3 te tellen'],
          answer: 'Of de fabriek die extra stuks ook kan verkopen',
          why: 'SMART kijkt hoe je een doel opschrijft, niet of je er iets aan hebt. Wil niemand die extra stuks kopen, dan liggen ze in het magazijn en kosten ze geld. Vraag dus eerst waarom je iets wilt, en maak het daarna SMART. Ook “10% meer klachten voor 1 juli” is keurig SMART.',
        },
        {
          q: 'De uitval op een perslijn is 4,0% van de gemaakte stuks. De streefwaarde is 3,0% eind juni. De lijn maakt 50.000 stuks per maand. Hoeveel uitvalstuks per maand minder betekent het halen van de streefwaarde?',
          number: 500,
          tolerance: 1,
          unit: 'stuks per maand',
          hint: 'Neem het verschil tussen de twee uitvalpercentages en pas dat toe op het volume per maand.',
          why: '4,0% − 3,0% = 1 procentpunt; 1% × 50.000 = 500 uitvalstuks per maand minder.',
        },
        {
          q: 'Een team heeft een SMART-streefwaarde: de afkeur van 4% naar 2% voor 1 juli. Iedereen knikt, maar er verandert niets. Wat ontbreekt er nog?',
          options: ['Een tweede deadline halverwege de periode', 'Een strengere regel over wie eigenaar is', 'De eerste acties die het cijfer gaan bewegen', 'Een scherper getal, zodat het team echt wordt opgerekt'],
          answer: 'De eerste acties die het cijfer gaan bewegen',
          why: 'In een streefwaarde staat waar je wilt uitkomen, maar niet wat er maandag anders gaat. Zonder acties werkt iedereen gewoon door en komt hetzelfde cijfer eruit. Een scherper getal of een extra deadline maakt de druk groter, maar vertelt nog steeds niet hoe het moet.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze onderdelen zitten in Dorans oorspronkelijke SMART? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Meetbaar', 'Toewijsbaar', 'Ambitieus', 'Tijdgebonden', 'Door het team goedgekeurd'],
          answers: ['Meetbaar', 'Toewijsbaar', 'Tijdgebonden'],
          why: 'Dorans letters zijn specifiek, meetbaar, toewijsbaar, realistisch en tijdgebonden. Ambitie en instemming zitten er niet in.',
        },
        {
          q: 'Een magazijn wil sneller leveren. Koppel elk woord aan de juiste zin.',
          kind: 'match',
          pairs: [
            ['Doel', 'Minder klanten die op hun bestelling wachten'],
            ['KPI', 'Aandeel orders dat dezelfde dag vertrekt'],
            ['Streefwaarde', '95% van de orders'],
            ['Deadline', 'Vóór 1 oktober'],
          ],
          why: 'Het doel zegt waarom, de KPI is het cijfer, de streefwaarde het niveau en de deadline het moment.',
        },
        {
          q: 'Een teamleider schrijft als doel alleen “Minder vergeten logboekregels”. Zet de stappen om er een sterk doel van te maken in een logische volgorde.',
          kind: 'order',
          items: ['Kies het cijfer en meet het huidige niveau', 'Zet de streefwaarde, de datum en de eigenaar erbij', 'Voeg de eerste acties toe', 'Bepaal wat door die acties niet slechter mag worden'],
          why: 'Zonder cijfer en nulmeting kun je geen niveau kiezen. Pas als je weet waarheen, kies je de acties en wat intussen niet slechter mag worden.',
        },
      ],
      situation: {
        scene: 'Bij een metaalbedrijf heeft HR elke teamleider gevraagd vijf SMART-doelen voor het jaar op te schrijven. Een ploegleider laat je de zijne zien: vier trainingsdagen volgen, elke week een teamoverleg houden, elke dag het ploeglogboek invullen, twee veiligheidsrondes per maand lopen, en de nieuwe werkinstructies lezen. Allemaal SMART, en hij haalt ze allemaal.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Ik zou zeggen dat ze keurig SMART zijn, maar dat ze activiteiten beschrijven, geen resultaten. Dan vraag ik: wat wil je dat er over een jaar anders is in je ploeg? Stel dat hij zegt: minder stilstand bij de start van de dienst. Dat maken we samen tot één resultaatdoel met een nulmeting, een streefwaarde, een datum en de eerste acties, en twee van zijn activiteitendoelen houden we als methode.',
        rubric: [
          'Erkent dat de doelen aan de vorm voldoen',
          'Wijst erop dat ze activiteiten beschrijven, geen resultaten',
          'Helpt hem één resultaatdoel te schrijven met methode en nulmeting',
        ],
        pushback: {
          lines: [
            'HR vroeg om SMART-doelen, en dit zijn SMART-doelen. Waarom zou ik het mezelf moeilijker maken?',
            'Als ik er een resultaat in zet en dat niet haal, staat het in mijn beoordeling.',
          ],
          model: 'Je hebt gelijk, ze voldoen aan wat HR vroeg. Maar ze vertellen jou en je leidinggevende niet of je ploeg beter is geworden. Eén resultaatdoel maakt je jaar zichtbaar. En we zetten het vanuit je eigen nulmeting met een bandbreedte, zodat een gewone slechte week niet tegen je telt. Zullen we morgen samen naar je startdata kijken?',
          rubric: [
            'Erkent het verzoek van HR en zijn zorg over de beoordeling',
            'Herhaalt de waarde van één resultaatdoel',
            'Biedt een eerlijke streefwaarde op basis van zijn data en een concrete volgende stap',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat SMART toetst en wat niet, met één doel van een productievloer.',
      terms: [
        { term: 'SMART', def: 'Vijf eisen van Doran (1981) aan een goed opgeschreven doel: het is duidelijk, je kunt het meten, iemand is er verantwoordelijk voor, het is haalbaar en er hangt een datum aan.' },
        { term: 'Toewijsbaar', def: 'De A in Dorans oorspronkelijke SMART (assignable): er is een persoon verantwoordelijk voor het doel.' },
        { term: 'Doel', def: 'Wat je wilt bereiken en waarom, zoals minder klachten van klanten. In OGSM zijn de Goals de Objective in cijfers.' },
        { term: 'Streefwaarde', def: 'Het niveau van een KPI waar je op een bepaalde datum op mikt, vaak de groene lijn op een bord.' },
      ],
    },
    {
      id: 'perf.goals.targets',
      gist: 'Een moeilijk, specifiek doel werkt alleen als mensen het accepteren, het kunnen en feedback krijgen; baseer het op data, met een bandbreedte.',
      title: 'Doelen waar mensen in geloven',
      pre: [
        {
          q: 'Een team krijgt 78% van zijn klussen op tijd af. De teamleider wil dat het beter gaat en zoekt een doel. Welk doel werkt volgens onderzoek meestal het best?',
          options: ['“Doe je best”, want een getal zet mensen onder druk', '79%, want dat halen ze zeker en dat geeft vertrouwen', '85%: lastig maar haalbaar, en het team staat erachter', '99%, want hoe hoger het doel, hoe harder mensen werken'],
          answer: '85%: lastig maar haalbaar, en het team staat erachter',
          why: 'Bij “doe je best” weet niemand wanneer het goed genoeg is, en 79% haal je zonder iets te veranderen. Bij 99% geven mensen het vaak op, want het voelt onhaalbaar. Een duidelijk en lastig doel waar het team achter staat, laat mensen zoeken naar wat er beter kan.',
        },
      ],
      parts: [
        {
          id: 'works',
          model: { id: 'perf.goals.targets.works', after: 1 },
          title: 'Specifiek en moeilijk',
          teach: [
            'De doelzettingstheorie (goal-setting theory) van Edwin Locke en Gary Latham, gebouwd op zo’n 400 studies (samengevat in hun overzicht uit 2002), laat zien dat specifieke, moeilijke doelen tot betere prestaties leiden dan “doe je best”.\n\nDat geldt zolang drie dingen geregeld zijn: doelacceptatie (mensen vinden het doel de moeite waard en haalbaar), de vaardigheden om het te doen, en feedback op de voortgang. Een doel waar niemand in gelooft, is geen doel maar een wens.',
            'Maak je het te moeilijk, dan gebeuren er twee dingen. Mensen haken af zodra het doel buiten bereik voelt.\n\nEn gemiste doelen kunnen mensen laten sjoemelen: in experimenten van Schweitzer, Ordóñez en Douma (2004) logen mensen die een specifiek doel niet haalden, vooral als ze er dichtbij zaten, vaker over hun resultaat dan mensen die alleen hun best moesten doen. Een moeilijk doel heeft dus een geloofwaardige weg nodig, niet alleen druk.',
          ],
          why: [
            'Een vaag doel laat iedereen zelf bepalen wanneer het genoeg is. Een duidelijk en lastig niveau richt de aandacht en de inspanning.',
            'Een doel buiten bereik geeft mensen twee uitwegen: stoppen met proberen, of het resultaat mooier voorstellen dan het is.',
          ],
          simpler: [
            'Denk aan hardlopen. “Loop zo hard je kunt” laat je vroeg tevreden zijn. Een tijd die net moeilijk is, waar je zelf in gelooft en die je op je horloge volgt, trekt je verder.',
            'Denk aan een hoogspringlat ver boven wat iemand ooit haalde. De een loopt weg, de ander telt een aangeraakte lat toch als gelukt. Een lat die te halen valt, met een training erbij, houdt mensen eerlijk bezig.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'baseline',
          model: { id: 'perf.goals.targets.baseline', after: 0 },
          title: 'Vanaf de baseline',
          teach: [
            'Baseer een doel op data, niet op vorig jaar plus tien procent. Begin bij de nulmeting (baseline): het huidige niveau, gemeten over de laatste weken. Kijk dan naar de spreiding: welke weken waren het best, en waarom ging het toen goed?\n\nEen doel dicht bij de beste weken die je echt gehaald hebt, is geloofwaardig. Een doel voorbij alles wat je ooit hebt gezien, vraagt om een andere werkwijze. Zeg dan wat er verandert.',
          ],
          why: [
            'Vorig jaar plus een percentage zegt niets over wat het werk aankan. De eigen weken van een team laten zien wat al eens gelukt is.',
          ],
          simpler: [
            'Denk aan je reistijd naar het werk. Je kijkt wat het de laatste tijd kostte en wat je snelste ritten waren. Een tijd vlak bij die snelste rit kan, veel sneller vraagt een andere route.',
          ],
          example: {
            kind: 'worked',
            text: 'Een onderdelenfabrikant. De uitval (scrap: stuks die weg moeten omdat ze buiten de maat zijn) op één verspaningscel, in % van de gemaakte stuks, over de laatste acht weken: 4,1, 3,6, 5,2, 3,9, 4,4, 3,3, 4,8, 3,7. Het gemiddelde is ongeveer 4,1%. Het management wil vanaf volgende maand een doel van 1%.\n\nStap 1: vergelijk met de data. 1% ligt ver onder elke week die er ooit is geweest, dus niemand gelooft erin.\n\nStap 2: zoek wat er in de beste weken (3,3 en 3,6% uitval) anders ging op de verspaningscel. Toen werd het gereedschap op tijd vervangen. Doe dat voortaan elke week, met als eerste doel 3,0 tot 4,0%, mikpunt 3,5. Kijk na acht weken. Een week boven 5% is de actiegrens om erin te duiken.\n\nStap 3: houd de ambitie zichtbaar. Onderzoek naar de oorzaak van het grootste defect kan 1% later haalbaar maken.',
            split: 'Stap 2: zoek wat',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'range',
          model: { id: 'perf.goals.targets.range', after: 0 },
          title: 'Bandbreedte en actiegrens',
          teach: [
            'Werk met een bandbreedte, niet met één punt, want resultaten schommelen van week tot week. “Tussen 83 en 87%, mikpunt 85” laat een team een normale week onderscheiden van een echte verandering. Eén punt maakt van elke normale dip een mislukking.\n\nHoud het doel (waar we heen willen) los van de actiegrens (trigger): het niveau waarop we stoppen en een oorzaak zoeken, zoals elke week onder de 80%. Hoe je die grens kiest, staat in de les Waar leg je de actiegrens? van de module Spreiding en besluiten.',
          ],
          why: [
            'Geen twee weken zijn gelijk. Een band met een aparte ondergrens vertelt wanneer je niets hoeft te doen en wanneer wel.',
          ],
          simpler: [
            'Denk aan de verwarming thuis. Je wilt het ongeveer behaaglijk hebben en een beetje verschil is prima. Pas als het echt koud wordt, ga je zoeken wat er aan de ketel mankeert.',
          ],
          ask: ['r1', 'c2'],
        },
        {
          id: 'team',
          title: 'Het team erbij',
          teach: [
            'Betrek de mensen die het moeten halen: wat is haalbaar over drie maanden, en wat moet er veranderen voor meer? Mensen verdedigen doelen die ze zelf mee hebben bepaald. De ambitie blijft wel van jou: ligt hun voorstel onder hun eigen beste weken, vraag dan waarom.\n\nEen scherpe vraag: “Wat moeten we veranderen om onze beste week een gewone week te maken?”',
          ],
          why: [
            'Wie het werk doet, weet wat er in de weg zit. En een doel dat mensen mee hebben gemaakt, zien ze eerder als hun eigen doel.',
          ],
          simpler: [
            'Denk aan samen een vakantie plannen. Wie mee mag kiezen, doet harder mee om het te laten lukken. Jij bewaakt nog wel dat het geen weekje achtertuin wordt.',
          ],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Jullie beste weken zaten op 86. Wat moeten we veranderen om dat een gewone week te maken?”',
      recall: [
        {
          q: 'Je geeft een team een moeilijk doel. Volgens de onderzoekers Locke en Latham gaan mensen er alleen beter door werken als er drie dingen geregeld zijn. Welke drie?',
          options: ['Er is een hoge bonus, een strakke deadline en een duidelijk doel', 'Ze staan erachter, kunnen het en zien hoe ver ze zijn', 'HR, de ondernemingsraad en de directie keuren het doel goed', 'Er is een bandbreedte, een grens voor actie en een eigenaar'],
          answer: 'Ze staan erachter, kunnen het en zien hoe ver ze zijn',
          why: 'Willen ze het niet, dan proberen ze het niet. Kunnen ze het niet, dan helpt proberen niet. En zien ze niet hoe het gaat, dan weten ze niet of ze iets moeten veranderen. Een bonus of handtekening lost geen van die drie op.',
        },
        {
          q: 'Je spreekt met een team een doel af: iedere week 83 tot 87% van de klussen op tijd. Waarom is zo’n bandbreedte handiger dan precies 85%?',
          hint: 'Denk aan wat een cijfer doet als er aan het werk niets verandert.',
          options: ['Zodat gewone schommelingen niet als succes of falen tellen', 'Omdat een bandbreedte makkelijker te halen is dan één punt', 'Zodat het team iedere week zelf een getal erbinnen kan kiezen', 'Omdat één waarde niet nauwkeurig genoeg te meten is'],
          answer: 'Zodat gewone schommelingen niet als succes of falen tellen',
          why: 'Een week van 84% en een week van 86% kunnen precies even goed gewerkt zijn. Met één doel van 85% is de ene week dan fout en de andere goed. Met een bandbreedte reageer je pas als het cijfer er echt buiten komt.',
        },
        {
          q: 'De wekelijkse realisatie op tijd van een team (het aandeel klussen dat op de geplande datum klaar was) was de laatste 10 weken, week voor week: 78, 81, 84, 79, 86, 80, 83, 85, 82 en 82%. Wat is het gemiddelde over die 10 weken, in %?',
          number: 82,
          tolerance: 0.1,
          unit: '%',
          hint: 'Tel de tien weekwaarden op en deel door het aantal weken.',
          why: 'De tien waarden tellen op tot 820; 820 / 10 = 82%.',
        },
        {
          q: 'Een team had de laatste tien weken 78 tot 86% van het werk op tijd klaar, gemiddeld 82%. In de beste weken lag het materiaal een dag eerder klaar. Dat gaat het team nu iedere week zo doen. Welk doel voor volgend kwartaal kun je het best verdedigen?',
          options: ['95%', 'Tussen 83 en 87%, mikpunt 85%', '“Doe je best”', 'Gelijk aan het gemiddelde, 82%'],
          answer: 'Tussen 83 en 87%, mikpunt 85%',
          why: 'Het team gaat iedere week werken zoals in zijn beste weken, dus 85% is te geloven. Zonder die verandering kwam er gewoon weer zo’n 82% uit. 95% is nog nooit gelukt, ook niet met het materiaal op tijd. En bij “doe je best” weet niemand wanneer het goed genoeg is.',
        },
      ],
      practice: [
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een team krijgt een moeilijk doel. Welke dingen moeten geregeld zijn om het te laten werken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Er hangt een bonus aan vast', 'Het team vindt het doel haalbaar en de moeite waard', 'Het team kan het werk dat ervoor nodig is', 'De directie kondigt het zelf aan', 'Het team ziet onderweg hoe het ervoor staat'],
          answers: ['Het team vindt het doel haalbaar en de moeite waard', 'Het team kan het werk dat ervoor nodig is', 'Het team ziet onderweg hoe het ervoor staat'],
          why: 'Acceptatie, vaardigheid en feedback zijn de voorwaarden. Een bonus of een aankondiging vervangt die niet.',
        },
        {
          q: 'Een klantenservice wil een doel voor de tijd die een gesprek afhandelen kost. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Meet het huidige niveau over de laatste weken', 'Zoek de beste weken en wat ze anders maakte', 'Spreek met het team een boven- en ondergrens af', 'Spreek een evaluatiemoment af'],
          why: 'Eerst het vertrekpunt, dan wat al haalbaar bleek, dan het doel met het team, en daarna kijken of het werkt.',
        },
        {
          q: 'Een team spreekt een doel af als een bandbreedte, bijvoorbeeld 83 tot 87% op tijd. Koppel elk begrip aan wat het doet.',
          kind: 'match',
          pairs: [
            ['Nulmeting', 'Laat zien waar je nu staat'],
            ['Bandbreedte', 'Voorkomt dat een gewone week als mislukking telt'],
            ['Actiegrens', 'Zegt wanneer je stopt en een oorzaak zoekt'],
            ['Mikpunt', 'Geeft de richting binnen de band'],
          ],
          why: 'Zonder nulmeting weet je niet of het beter gaat. De band vangt gewone schommeling op en het mikpunt houdt de richting. De actiegrens zegt wanneer wachten niet meer kan; verwar je die met het mikpunt, dan grijp je bij elke zwakke week in.',
        },
      ],
      situation: {
        scene: 'Bij een netbeheerder zegt de sponsor (de manager die eigenaar is van het verbeterprogramma) tegen het planningsteam: “Nul te late klussen in juni.” Nu start ongeveer 18% van de klussen later dan gepland, en de beste week dit jaar zat op 11%. Na het overleg kijkt de planningsleider je aan en zucht.',
        ask: 'Wat stel je de sponsor voor?',
        model: 'Ik zou de sponsor zeggen dat ik de ambitie deel, maar dat nul in juni onder alles ligt wat het team ooit heeft gedaan, dus dat ze er niet in gaan geloven. Ik zou voor juni een bandbreedte van 10 tot 14% te laat voorstellen, mikpunt 12, dicht bij hun beste week, met elke maand een evaluatie. En ik zou noemen wat er moet veranderen voor een grotere stap, zoals een gereedheidscheck twee dagen voor de start, zodat het volgende doel lager kan.',
        rubric: [
          'Steunt de ambitie en laat zien dat het doel voorbij alles ligt wat gehaald is',
          'Stelt een bandbreedte voor op basis van de beste weken van het team zelf',
          'Noemt de verandering in werkwijze die nodig is voor een grotere stap',
        ],
        pushback: {
          lines: [
            'Als ik 12% zeg, gaan ze achterover leunen. Mensen moeten opgerekt worden, anders gebeurt er niks.',
            'De directie heeft “nul” al gehoord. Ik kan niet terugkomen met iets slappers.',
          ],
          model: 'Ik ben het met je eens dat ze opgerekt moeten worden: 12% betekent dat een week vlak bij hun beste een gewone week wordt, en dat is een echte stap. Een onhaalbaar doel wordt meestal genegeerd of omzeild. Je kunt nul houden als richting en de directie de mijlpaal voor juni laten zien, plus wat we veranderen om daar te komen. Zal ik die slide voor donderdag opzetten?',
          rubric: [
            'Erkent de behoefte aan oprekken en de verwachting van de directie',
            'Herhaalt waarom een geloofwaardig doel meer beweegt dan een onhaalbaar doel',
            'Biedt een concrete manier om het aan de directie te presenteren',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je met de eigen data van een team een doel stelt waar dat team in gelooft.',
      terms: [
        { term: 'Doelzettingstheorie', def: 'De bevinding van Locke en Latham dat specifieke, moeilijke doelen beter werken dan “doe je best”, mits er acceptatie, vaardigheid en feedback is.' },
        { term: 'Doelacceptatie', def: 'Mensen vinden een doel de moeite waard en haalbaar; nodig om een moeilijk doel te laten werken.' },
        { term: 'Nulmeting', def: 'Het huidige niveau van een cijfer, gemeten over de laatste weken, voordat er iets verandert.' },
        { term: 'Bandbreedte', def: 'Een band met een mikpunt in het midden, zodat normale schommeling niet als succes of mislukking telt.' },
        { term: 'Actiegrens', def: 'De afgesproken waarde waarbij iemand iets doet, los van het doel.' },
      ],
    },
    {
      id: 'perf.goals.stretch',
      gist: 'Kies het soort doel bij de taak: leerdoel bij nieuw werk, stretch alleen met ruimte, weinig doelen, en teamdoelen bij gedeeld werk.',
      title: 'Welk soort doel?',
      pre: [
        {
          q: 'Een team krijgt een nieuwe machine die niemand kent. Welk doel past in de eerste weken meestal het best?',
          options: ['Zo snel mogelijk de productie van de oude machine halen', 'Drie manieren vinden om betrouwbaar om te stellen', 'Het uurdoel van de ervaren lijn halen, vanaf dag één', 'Nog geen doel, tot de mensen de machine kennen'],
          answer: 'Drie manieren vinden om betrouwbaar om te stellen',
          why: 'Als nog niemand weet hoe het moet, helpt een doel om te leren meer dan een doel op de uitkomst.',
        },
      ],
      parts: [
        {
          id: 'learning',
          model: { id: 'perf.goals.stretch.learning', after: 1 },
          title: 'Prestatiedoel of leerdoel',
          teach: [
            'Een prestatiedoel noemt de uitkomst: 40 orders per uur. Een leerdoel noemt wat je wilt ontdekken: vind drie manieren om het zoeken in het magazijn te verkorten.\n\nSeijts en Latham (2005) raden een leerdoel aan als de taak nieuw of ingewikkeld is en de aanpak nog onbekend. Een hard uitkomstdoel laat mensen dan haastig van alles proberen.',
            'Zo kies je. Weet het team hoe het werk moet en gaat het om inzet en aandacht, dan past een prestatiedoel. Moet het team eerst uitvinden hoe, dan past een leerdoel. Spreek af wanneer je overschakelt, bijvoorbeeld als de beste aanpak is gekozen.',
          ],
          why: [
            'Aandacht is beperkt. Wie op het eindgetal let terwijl de aanpak onbekend is, heeft weinig ruimte over om te ontdekken wat werkt.',
            'Het doel moet passen bij wat het team nog mist: kennis van de aanpak of inspanning om een bekende aanpak vol te houden.',
          ],
          simpler: [
            'Denk aan leren koken. Krijg je de opdracht om binnen een half uur een gang te serveren die je nooit maakte, dan raak je in paniek. “Probeer uit hoe je de saus niet laat schiften” leert je iets.',
            'Denk aan autorijden. Ken je de weg, dan kun je op de aankomsttijd letten. Rijd je voor het eerst in een vreemde stad, dan zoek je eerst uit hoe het verkeer loopt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'fit',
          model: { id: 'perf.goals.stretch.fit', after: 1 },
          title: 'Wanneer een stretchdoel past',
          teach: [
            'Een stretchdoel ligt ver voorbij alles wat ooit gehaald is, zoals de doorlooptijd halveren zonder dat iemand weet hoe. Sitkin en collega’s (2011) beschreven een paradox: organisaties met recent succes en reserves in mensen en geld kunnen zo’n doel het best dragen, maar kiezen het het minst. Organisaties die het moeilijk hebben, grijpen er het vaakst naar en lopen het meeste risico.',
            'Vraag daarom drie dingen voor je een stretchdoel steunt. Zijn er vrije mensen, tijd en geld? Mag het team experimenteren en onderweg missen? En ging het de laatste tijd goed genoeg om dat te dragen? Is één antwoord nee, stel dan een gewoon doel of een leerdoel voor.',
          ],
          why: [
            'Een sprong vraagt proberen en mislukken, en dat kost capaciteit. Een organisatie in nood heeft die niet en verliest dan ook haar dagelijkse werk uit het oog.',
            'Zonder reserve en toestemming om te missen wordt het doel alleen druk, en druk verandert de werkwijze niet.',
          ],
          simpler: [
            'Denk aan een grote verbouwing. Wie spaargeld en tijd heeft, kan het aan. Wie al rood staat, begint er vaak juist aan in de hoop op redding, en houdt een huis zonder keuken over.',
            'Denk aan een beginnende wandelaar die een bergtocht wil. Eerst vraag je of hij uitgerust is, een dag over heeft en mag omkeren. Zonder dat is een kleinere tocht verstandiger.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'many',
          title: 'Te veel doelen tegelijk',
          teach: [
            'Elk doel vraagt aandacht. Ordóñez en collega’s (2009) wijzen erop dat mensen met veel doelen kiezen welk doel ze dienen, vaak het doel dat het makkelijkst te tellen is. In een experiment met een lastig doel voor aantal én voor kwaliteit lieten mensen de kwaliteit schieten.\n\nZet de doelen van een team naast elkaar en zoek de paren die aan elkaar trekken. Kies wat voorgaat, maak van de rest een ondergrens of schrap het.',
          ],
          why: [
            'Uren en aandacht zijn beperkt. Zonder gekozen volgorde kiest ieder voor zich, en dan doet elke dienst iets anders.',
          ],
          simpler: [
            'Denk aan jongleren. Met een paar ballen houd je alles in de lucht. Met een hele mand houd je er een paar vast en laat je de rest vallen, en je kiest niet bewust welke.',
          ],
          ask: ['r2'],
        },
        {
          id: 'team',
          model: { id: 'perf.goals.stretch.team', after: 0 },
          title: 'Team of persoon',
          teach: [
            'Hangt het resultaat af van samenwerking, dan past een teamdoel. Persoonlijke doelen kunnen dan betekenen dat iemand zijn eigen cijfer redt ten koste van een collega. In onderzoek naar groepsdoelen (Kleingeld en collega’s, 2011) schaadden persoonlijke doelen gericht op het eigen resultaat het groepsresultaat; persoonlijke doelen gericht op de eigen bijdrage aan de groep hielpen juist.\n\nBij werk dat iemand alleen doet, kan een eigen doel wel. Controleer dan dat het het teamdoel niet tegenwerkt.',
          ],
          why: [
            'Een persoonlijk cijfer beloont wat binnen je eigen stukje zichtbaar is. Hulp aan een ander valt daarbuiten en verdwijnt dan.',
          ],
          simpler: [
            'Denk aan een roeiboot. Als elke roeier een eigen slagtempo najaagt, draait de boot rondjes. Een gezamenlijke tijd over de baan laat iedereen op elkaar letten.',
          ],
          example: {
            kind: 'faded',
            text: 'Een onderhoudsploeg van zes monteurs krijgt een nieuw systeem voor werkorders. Het management wil vanaf de eerste maand 25% meer afgesloten orders, en per monteur een eigen doel. Sommige klussen doen monteurs met zijn tweeën. De ploeg heeft openstaand werk en geen vrije uren.',
            ask: 'Welk soort doel stel je voor, en waarom niet het voorstel van het management?',
            reveal: 'De werkwijze is nieuw, dus begin met een leerdoel: uitzoeken hoe orders goed en snel worden vastgelegd. Er is geen reserve, dus geen stretchdoel. Het werk is deels gezamenlijk, dus een doel voor de ploeg in plaats van per monteur. Spreek af wanneer je overgaat op een prestatiedoel, en welke kwaliteit intussen niet mag zakken.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Weten ze al hoe het moet, of moeten ze dat nog uitzoeken?”',
      recall: [
        {
          kind: 'best',
          q: 'Een planningsteam gaat werken met nieuwe software. De manager wil vanaf week één meer orders per persoon. Wat is het beste voorstel?',
          options: ['Hetzelfde doel als vroeger, zodat de lat niet zakt', 'Eerst een leerdoel: uitzoeken hoe je ermee plant', 'Een hoger doel, zodat mensen de software snel leren', 'Geen doel en geen afspraak tot de cijfers vanzelf stijgen'],
          answer: 'Eerst een leerdoel: uitzoeken hoe je ermee plant',
          close: 'Hetzelfde doel als vroeger, zodat de lat niet zakt',
          why: 'De aanpak is nog onbekend, dus eerst leren. Het oude doel lijkt veilig, maar trekt aandacht naar het getal voor iemand weet hoe het moet.',
        },
        {
          q: 'Een stretchdoel ligt zo ver boven wat nu lukt dat je niet weet hoe je het haalt. Welke organisatie kan zo’n doel volgens onderzoekers het best dragen?',
          options: ['Een organisatie die het de laatste tijd goed deed en ruimte over heeft', 'Een organisatie die verlies maakt en snel een ommekeer nodig heeft', 'Een organisatie waar de afdelingen al volgepland zijn', 'Een organisatie die net een reeks projecten heeft zien mislukken'],
          answer: 'Een organisatie die het de laatste tijd goed deed en ruimte over heeft',
          why: 'Die kan proberen en missen zonder om te vallen. Juist organisaties in nood grijpen er vaker naar, en dat is de paradox.',
        },
        {
          q: 'Een teamleider heeft negen doelen voor zijn ploeg. Wat is het waarschijnlijkste gevolg?',
          options: ['De doelen krijgen evenveel aandacht, omdat ze op hetzelfde bord staan', 'Mensen pakken er een paar op en laten de rest liggen', 'De ploeg werkt harder, omdat er meer te halen valt', 'De kwaliteit stijgt, omdat er meer wordt gecontroleerd'],
          answer: 'Mensen pakken er een paar op en laten de rest liggen',
          why: 'Aandacht is beperkt. Zonder gekozen voorrang beslist iedereen zelf, vaak voor wat het makkelijkst te tellen is.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Vier orderpickers helpen elkaar bij zware orders. Elk krijgt een eigen doel voor regels per uur. Wat is het grootste risico?',
          options: ['De cijfers zijn niet meer per dag te meten', 'Niemand helpt de anderen nog bij zware orders', 'De snelste picker raakt ontmoedigd omdat anderen achterblijven', 'Regels per uur laten niet meer zien wie het hardst werkt'],
          answer: 'Niemand helpt de anderen nog bij zware orders',
          why: 'Helpen kost je eigen regels. Bij werk dat van elkaar afhangt, past een doel voor het team beter.',
        },
      ],
      practice: [
        {
          q: 'Een manager wil vier teams een doel geven, maar niet elk soort doel past overal. Koppel elke situatie aan het soort doel dat het best past.',
          kind: 'match',
          pairs: [
            ['Het team kent het werk goed, maar de aandacht zakt weg', 'Prestatiedoel (op de uitkomst)'],
            ['Het team krijgt een nieuwe taak en kent de aanpak niet', 'Leerdoel (manieren vinden)'],
            ['Het team heeft tijd en mensen over om te proberen', 'Stretchdoel (ver boven nu)'],
            ['De teamleden zijn voor hun werk van elkaar afhankelijk', 'Teamdoel (samen)'],
          ],
          why: 'Bij bekend werk weet men hoe, dus een getal op de uitkomst helpt. Is de aanpak onbekend, dan moet je die eerst vinden. Ver boven nu reiken kan alleen met ruimte om te missen. En wie van elkaar afhangt, helpt elkaar minder met ieder een eigen doel.',
        },
        {
          lintOk: 'offtopic false positive: a plausible idea that the lesson words differently',
          q: 'Een manager wil een team een doel geven dat ver boven wat nu lukt ligt, een stretchdoel. Welke feiten pleiten daarvoor? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Twee mensen kunnen een dag per week vrij worden gemaakt', 'Het doel staat al op een poster in de hal', 'Het team mag proberen en missen zonder verwijt', 'De resultaten waren het afgelopen jaar goed', 'Er is een bonus voor de snelste persoon'],
          answers: ['Twee mensen kunnen een dag per week vrij worden gemaakt', 'Het team mag proberen en missen zonder verwijt', 'De resultaten waren het afgelopen jaar goed'],
          why: 'Reserve, ruimte om te leren en een stevige basis bepalen of een sprong kan. Posters en bonussen veranderen dat niet.',
        },
      ],
      situation: {
        scene: 'Een regiomanager van een netbeheerder wil dat de storingsploegen de tijd tot herstel in een jaar halveren. Vorig jaar misten ze hun gewone doel al, de ploegen zijn onderbezet en niemand weet hoe halveren zou kunnen.',
        ask: 'Wat adviseer je de regiomanager?',
        model: 'Ik zou zeggen dat ik snap waarom hij een sprong wil, maar dat de voorwaarden ontbreken: geen reserve, geen bekende aanpak en een lastig jaar achter de rug. Ik zou halveren als richting laten staan en voor het komende kwartaal een leerdoel voorstellen: uitzoeken waar de hersteltijd blijft, met een klein groepje en vrijgemaakte uren. Daarna kiezen we een prestatiedoel op wat dan haalbaar blijkt.',
        rubric: [
          'Noemt de ontbrekende voorwaarden voor een stretchdoel',
          'Stelt een leerdoel voor zolang de aanpak onbekend is',
          'Vraagt om ruimte en zegt wanneer er een prestatiedoel komt',
        ],
        pushback: {
          lines: [
            'Juist omdat het slecht gaat, moeten we groot denken.',
            'Uitzoeken is geen doel. Ik wil een getal kunnen rapporteren.',
          ],
          model: 'Groot denken mag, en halveren blijft de richting. Maar je ploegen hebben nu geen ruimte om te mislukken. Je krijgt wel iets te rapporteren: binnen zes weken de drie grootste tijdvreters, met cijfers, en daarna een doel dat erop past. Kunnen we daarvoor twee mensen een dag per week vrijmaken?',
          rubric: [
            'Neemt de ambitie serieus',
            'Legt uit waarom ruimte en aanpak eerst nodig zijn',
            'Biedt iets concreets om te rapporteren en vraagt om middelen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer je een leerdoel kiest en wanneer een prestatiedoel, met een voorbeeld.',
      terms: [
        { term: 'Prestatiedoel', def: 'Een doel op de uitkomst, zoals een aantal of een percentage.' },
        { term: 'Leerdoel', def: 'Een doel om uit te vinden hoe het werk kan, zoals een aantal werkende manieren vinden.' },
        { term: 'Stretchdoel', def: 'Een doel ver voorbij alles wat tot nu toe gehaald is; het vraagt middelen en ruimte om te leren.' },
        { term: 'Teamdoel', def: 'Een doel dat een groep samen haalt, passend bij werk dat van elkaar afhangt.' },
      ],
    },
    {
      id: 'perf.goals.deming',
      gist: 'Een doel zonder methode verandert de druk, niet het resultaat: in een stabiel proces bepaalt het systeem de uitkomst.',
      title: 'Doelen en spreiding: de uitdaging van Deming',
      pre: [
        {
          q: 'Een chef geeft zijn operators een doel: hooguit 2 procent afkeur. Het is al een jaar rond de 4 procent, in alle ploegen, door speling in een oude machine. Wat had kwaliteitsdenker Deming de chef aangeraden?',
          options: ['“Zet het doel op 3 procent, dan is het haalbaar.”', '“Haal het doel weg en laat de machine herstellen.”', '“Koppel het doel aan een bonus, dan gaat het leven.”', '“Bespreek het doel dagelijks, dan zakt het vanzelf.”'],
          answer: '“Haal het doel weg en laat de machine herstellen.”',
          why: 'De operators kunnen niets doen aan de speling, dus een doel geeft alleen druk. Dan gaan mensen haasten of met het cijfer schuiven. Ook een haalbaarder doel verandert de machine niet. Demings vraag was steeds: met welke methode? In zijn 14 punten wilde hij getalsdoelen op de vloer afschaffen.',
        },
      ],
      parts: [
        {
          id: 'system',
          model: { id: 'perf.goals.deming.system', after: 1 },
          title: 'Punt 11 en het systeem',
          teach: [
            'W. Edwards Deming, de statisticus die na de oorlog kwaliteit doceerde in Japan, zette in Out of the Crisis (1986) 14 punten voor management op een rij. Punt 11: schaf quota op de vloer af, en schaf sturen op doelstellingen (management by objective) af, managen met getalsdoelen; zet er leiderschap voor in de plaats.\n\nZijn redenering: in een stabiel proces, waarvan de resultaten alleen rond een vast gemiddelde schommelen, bepaalt het systeem het resultaat. Een doel zonder methode verandert de druk, niet het resultaat. Zijn vraag was: met welke methode?',
            'De rekensom erachter: in een stabiel proces valt ongeveer de helft van de weken onder het gemiddelde, vanzelf. Zet het doel op het gemiddelde en ongeveer de helft van de weken wordt rood, en elke rode week leidt tot uitleg van ruis. De achtergrond staat in de les Signaal en ruis in het overleg van de module Spreiding en besluiten.',
          ],
          why: [
            'Als het werk niet verandert, levert hetzelfde werk hetzelfde patroon op. Harder roepen voegt niets toe aan hoe het proces loopt.',
            'Een gemiddelde ligt midden in de waarden, dus een deel valt er altijd onder. Zo’n rode week heeft geen eigen oorzaak om te vinden.',
          ],
          simpler: [
            'Denk aan een oude verwarmingsketel die het huis altijd ongeveer even warm krijgt. Een briefje op de muur dat het warmer moet, verandert niets. Wel iets aan de ketel of aan de ramen doen helpt.',
            'Denk aan je fietstijd naar school. Je bent de ene dag sneller, de andere trager. Reken je de gemiddelde tijd als eis, dan kom je vaak “te laat” zonder dat je iets anders deed.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'ways',
          model: { id: 'perf.goals.deming.ways', after: 1 },
          title: 'Drie manieren om te halen',
          teach: [
            'Brian Joiner, die met Deming werkte, noemde drie manieren waarop mensen een doel halen: het systeem verbeteren, het systeem vervormen, of de data vervormen. Alleen de eerste helpt, en die vraagt een methode.',
            'Zo herken je vervorming. “Vorig jaar min tien procent” voor elke fabriek, een manager die rood van het bord verbant, teams die maand na maand precies het doel halen. Dat laatste is een sterke aanwijzing dat iemand de data vervormt. Ga dan kijken hoe het cijfer wordt geteld, zonder eerst een schuldige te zoeken.',
          ],
          why: [
            'Een doel dat buiten het proces ligt, moet toch ergens vandaan komen. Zonder betere werkwijze blijven alleen schuiven en herdefiniëren over.',
            'Echte processen schommelen. Een reeks die steeds precies uitkomt, past niet bij werk dat van week tot week verschilt.',
          ],
          simpler: [
            'Denk aan een leerling die een hoger cijfer moet halen. Hij kan beter leren studeren, alleen de makkelijke vakken kiezen, of zijn rapport aanpassen. Van die drie weet hij daarna alleen bij het eerste echt meer.',
            'Denk aan een weegschaal die elke ochtend exact het streefgewicht aangeeft. Dan geloof je eerder dat iemand aan de weegschaal zit dan dat een lichaam zo netjes is.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'debate',
          title: 'Het debat over doelen',
          teach: [
            'Dat lijkt te botsen met niveau 2 van dit onderwerp. In “Goals gone wild” (2009), het artikel uit niveau 3, zetten Ordóñez en collega’s de bijwerkingen van doelen op een rij: een smalle blik, meer risico nemen, valsspelen. Locke en Latham antwoordden in hetzelfde nummer, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, dat de schade werd overdreven.',
          ],
          why: [
            'Beide kanten kijken naar andere situaties en wegen bijwerkingen anders. Ken beide, want een klant haalt vaak maar één ervan aan.',
          ],
          simpler: [
            'Denk aan twee artsen die ruzie hebben over een medicijn. De een wijst op de bijwerkingen, de ander zegt dat het middel bij goed gebruik prima werkt. De patiënt wil weten wanneer wat geldt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'method',
          title: 'Met welke methode?',
          teach: [
            'Een werkbare verzoening: specifieke, lastige doelen helpen als mensen de middelen in de hand hebben en de methode bekend is. Ze schaden als het resultaat vooral door het systeem eromheen wordt bepaald.',
            'Deskundigen discussiëren nog steeds over Deming en doelen; veel lean-praktijkmensen houden doelen, maar alleen met een methode erbij. Voor je een doel steunt, weeg je drie dingen: hebben de mensen het resultaat in de hand, is de methode bekend, en wat gebeurt er met ze als het rood wordt?\n\nEen scherpe vraag bij elk nieuw doel: “Met welke methode?”',
          ],
          why: [
            'Inspanning kan alleen resultaat worden waar mensen iets kunnen veranderen. Anders zoekt de druk een uitweg in het cijfer.',
            'De vraag naar de methode verlegt het gesprek van het getal naar het werk, en daar zit wat je kunt veranderen.',
          ],
          simpler: [
            'Denk aan een kok en de drukte in de zaak. Hoe snel hij snijdt, heeft hij zelf in de hand. Hoeveel gasten er komen niet. Een doel op het eerste kan werken, op het tweede vooral frustratie.',
            'Denk aan iemand die belooft minder geld uit te geven. “Hoeveel?” is de makkelijke vraag. “Wat ga je dan anders doen?” laat zien of er iets gaat gebeuren.',
          ],
          example: {
            kind: 'faded',
            text: 'De maandelijkse leverbetrouwbaarheid van een verspaningsbedrijf lag de afgelopen 12 maanden tussen 84% en 92%, gemiddeld 88%, zonder trend en zonder verandering in de werkwijze. Voor volgend jaar zet het concern een doel van 90%, met een bonus voor de fabrieksleiding als het jaargemiddelde dat haalt. Verder verandert er niks.',
            ask: 'Wat voorspel je, en wat stel je voor?',
            reveal: 'Voorspel dat de meeste maanden rood worden: met hetzelfde systeem blijven de resultaten rond 88% schommelen. Verwacht elke maand uitleg, en misschien creatief tellen, zoals meten tegen nieuwe leverbeloftes.\n\nStel voor eerst de methode te benoemen, bijvoorbeeld een materiaalgereedheidscheck en een vaste volgorde op de bottleneck, en het doel pas te zetten als het effect daarvan bekend is. Laat de natuurlijke bandbreedte van het cijfer zien (de les Een grafiek met grenzen lezen van de module Spreiding en besluiten), en maak de bonus los van deze ene KPI.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Prima, negentig procent. Met welke methode?”',
      recall: [
        {
          q: 'Een team levert 85% van de orders op tijd; het doel is 95%. Bij de meeste late orders lag het werk halverwege stil omdat er materiaal ontbrak. Welke maatregel helpt ook over drie maanden nog?',
          options: ['Een extra ploeg inzetten tot de late orders weg zijn', 'De orders die bijna te laat zijn, telkens voor laten gaan', 'De leveranciers een boete geven bij een late levering', 'Een order pas starten als het materiaal ervoor klaarligt'],
          answer: 'Een order pas starten als het materiaal ervoor klaarligt',
          why: 'De order blijft dan niet halverwege liggen wachten, en dat werkt over drie maanden nog. Een extra ploeg loopt een achterstand in, maar daarna komt die terug. Voorrang geven maakt andere orders laat. Waarom het materiaal laat is, bij de leverancier of in eigen magazijn, zoek je daarna uit.',
        },
        {
          q: 'De maandelijkse leverbetrouwbaarheid is stabiel: ze schommelt rond 88%, zonder trend en zonder verandering in de werkwijze. Het doel wordt op precies 88% gezet. Hoeveel maanden verwacht je ongeveer onder het doel in de komende 12 maanden?',
          number: 6,
          tolerance: 1,
          unit: 'maanden',
          hint: 'In een stabiel proces ligt het gemiddelde midden tussen de maandwaarden.',
          why: 'In een stabiel proces valt ongeveer de helft van de waarden onder het gemiddelde: de helft van 12 is ongeveer 6 maanden.',
        },
        {
          q: 'Een magazijn krijgt één doel: 500 orders per dag inpakken. Na een maand haalt het er 510. Onderzoeker Lisa Ordóñez waarschuwt dat zo’n doel ook schade kan doen. Wat kijk je daarom na?',
          lintOk: 'De opties zijn vier dingen om na te kijken; 500 en 510 komen uit de vraag, een extra vakwoord maakt ze niet duidelijker',
          options: ['Of 500 nog wel hoog genoeg is voor dit team', 'Of het team bij 510 een beloning verwacht', 'Of de ploegen het doel even belangrijk vinden', 'Of er meer verkeerd ingepakte orders terugkomen'],
          answer: 'Of er meer verkeerd ingepakte orders terugkomen',
          why: 'Met één getal voor ogen letten mensen minder op wat niet geteld wordt, zoals fouten. Soms sjoemelen ze zelfs met de telling. Een hoger doel lijkt logisch na 510, maar eerst moet je weten waar die winst vandaan komt. Zet er een tweede cijfer naast, zoals het aantal fouten.',
        },
        {
          q: 'Een directeur wil één team een lastig, precies doel geven, om te zien of dat werkt. Hij kiest uit vier teams. Bij welk team is de kans het grootst dat het helpt?',
          options: ['Een team dat een slecht jaar had en zich wil bewijzen', 'Een team dat vaak wacht op werk van een andere afdeling', 'Een team dat net met een nieuwe machine is begonnen', 'Een team dat zijn eigen planning en vaste werkwijze heeft'],
          answer: 'Een team dat zijn eigen planning en vaste werkwijze heeft',
          why: 'Een lastig doel helpt als mensen weten hoe het moet en de middelen zelf in de hand hebben. Het team dat zich wil bewijzen is gemotiveerd, maar juist na een slecht jaar is er weinig ruimte voor missers. Wachten op anderen of een nieuwe machine kun je niet wegwerken met harder je best doen.',
        },
      ],
      practice: [
        {
          q: 'Volgens kwaliteitsdeskundige Joiner reageert een organisatie op een doel op drie manieren: het werk verbeteren, het werk verbuigen of de cijfers verbuigen. Wat is elk geval?',
          kind: 'match',
          pairs: [
            ['Een nieuwe materiaalcheck voor de start', 'Het werk verbeteren'],
            ['Lastige klussen naar volgende maand schuiven', 'Het werk verbuigen om het cijfer'],
            ['Te late orders anders tellen', 'De cijfers verbuigen'],
          ],
          why: 'Een materiaalcheck maakt het werk zelf beter. Klussen doorschuiven verandert wat er wanneer gebeurt om het cijfer te redden, niet de prestatie. Anders tellen verandert alleen wat op papier staat.',
        },
        {
          lintOk: 'select-all: the absolute word is in a right answer, there is no single key',
          q: 'Welke signalen wijzen op mogelijke vervorming rond een doel? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Het team heeft een nieuwe werkwijze getest en opgeschreven', 'Het cijfer is elke maand precies gelijk aan het doel', 'Het cijfer schommelt van week tot week rond een gemiddelde', 'De definitie van “te laat” is kort na het nieuwe doel veranderd', 'Aan het eind van de maand worden klussen doorgeschoven'],
          answers: ['Het cijfer is elke maand precies gelijk aan het doel', 'De definitie van “te laat” is kort na het nieuwe doel veranderd', 'Aan het eind van de maand worden klussen doorgeschoven'],
          why: 'Gewone schommeling hoort bij echt werk, en een getest nieuwe werkwijze is verbetering. De andere drie veranderen het cijfer zonder het werk te verbeteren.',
        },
        {
          q: 'Een klant vraagt je om voor volgend jaar een getal te kiezen voor zijn uitvalcijfer. Jij stelt eerst vier vragen. Zet ze in een logische volgorde.',
          kind: 'order',
          items: ['Wisselt het cijfer gewoon rond een vast niveau, en welk?', 'Wie heeft in de hand wat dat cijfer bepaalt?', 'Met welke methode kunnen die mensen het verbeteren?', 'Welk getal past bij wat die methode oplevert?'],
          why: 'Eerst weten wat het proces nu doet, dan wie er invloed op heeft, dan met welke methode die mensen het beter kunnen doen. Pas dan kun je een getal kiezen dat bij die methode past; een getal vooraf is een wens.',
        },
      ],
      situation: {
        scene: 'De plantmanager van een levensmiddelenfabriek wil “nul klantklachten” als doel op elk tier 2-bord, het bord op afdelingsniveau, met rood bij elke klacht. Het aantal klachten is al twee jaar gemiddeld 6 per maand, zonder trend.',
        ask: 'Wat adviseer je hem?',
        model: 'Ik zou nul steunen als richting, maar niet als rood-groenlijn: met een stabiele 6 per maand is elk bord elke maand rood, en leren mensen uitleggen in plaats van verbeteren. Ik zou voorstellen de klachten tegen hun normale bandbreedte te laten zien, de grootste klachtcategorie als doorbraakdoel met een methode te kiezen, en een doel te zetten zodra die methode loopt.',
        rubric: [
          'Steunt de ambitie en laat zien wat een doel op nul gaat doen',
          'Gebruikt de stabiele historie om het effect te voorspellen',
          'Stelt een methode op de grootste oorzaak voor, vóór een getal',
        ],
        pushback: {
          lines: [
            'Nul is het enige acceptabele getal voor kwaliteit. Zeg je nou dat zes klachten prima is?',
            'Deming is van de jaren tachtig. Ons concern werkt met doelen, en dat werkt.',
          ],
          model: 'Zes is niet prima, en nul blijft de richting. Mijn punt is dat een rood bord elke maand die zes niet verandert; een methode op de grootste oorzaak wel. Doelen werken prima als de methode erbij zit, en dat is wat ik voorstel. Zullen we deze week de klachtcategorieën van vorig jaar erbij pakken en de eerste kiezen?',
          rubric: [
            'Erkent dat zes niet acceptabel is',
            'Herhaalt dat de methode, niet de rode lijn, het resultaat verandert',
            'Stelt een concrete eerste stap voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het bezwaar van Deming tegen getalsdoelen uit, en wanneer doelen wel helpen.',
      terms: [
        { term: 'Management by objective', def: 'Leidinggeven met een getal dat elke afdeling of persoon moet halen (sturen op doelstellingen); Deming (punt 11) wilde ervan af.' },
        { term: 'Stabiel proces', def: 'Een proces waarvan de resultaten alleen rond een vast gemiddelde schommelen, zodat het systeem, niet de week, het resultaat bepaalt.' },
        { term: 'Data vervormen', def: 'Een doel halen door te veranderen hoe het cijfer wordt geteld of geregistreerd, niet door het werk te veranderen.' },
      ],
    },
  ],
};

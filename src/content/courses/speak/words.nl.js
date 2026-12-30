// speak.words (NL): Wat je zegt. Topics short, assert, hedges and disagree, 4 levels each as micro lessons.
// Sources and choices: docs/superpowers/content/drafts/speak.words/ (one README per topic).
export default {
  lessons: [
    // ---- short ----
    {
      id: 'speak.words.core',
      gist: 'Een kernzin zegt wat er aan de hand is en wat dat voor de luisteraar betekent, niet alleen waar het over gaat.',
      title: 'Je kernzin',
      pre: [
        {
          q: 'Een collega vraagt in het voorbijgaan: “En, die audit van gisteren?” Wat denk je dat hem het meest helpt?',
          options: [
            'De uitkomst, met wat die voor hem verandert',
            'Een overzicht van de onderwerpen die zijn bekeken',
            'Hoe de audit verliep, van begin tot eind',
            'De belofte dat je hem het punt later mailt',
          ],
          answer: 'De uitkomst, met wat die voor hem verandert',
          why: 'Met de uitkomst en het gevolg kan hij meteen iets. De onderwerpen en het verloop zijn achtergrond; daar kan hij nog om vragen.',
          hint: 'Hij loopt voorbij en heeft een halve minuut. Wat moet hij daarna kunnen?',
        },
      ],
      parts: [
        {
          id: 'message',
          title: 'Onderwerp of boodschap',
          teach: [
            '“De omsteltijd” is een onderwerp. “De omsteltijd is gehalveerd” is een boodschap: er staat iets over dat onderwerp dat waar of niet waar kan zijn.\n\nWie alleen het onderwerp noemt, laat de luisteraar raden of er goed of slecht nieuws komt. Je test is kort: kan iemand op je zin zeggen “o, dus...”? Dan heb je een boodschap.',
          ],
          why: [
            'Op een uitspraak kan de luisteraar reageren: doorvragen, tegenspreken of iets doen. Een onderwerp geeft hem daar nog niets voor.',
          ],
          ask: ['r1'],
        },
        {
          id: 'meaning',
          title: 'Wat het voor de ander betekent',
          model: { id: 'speak.words.core.meaning', after: 0 },
          teach: [
            'Zet achter je punt wat het voor deze luisteraar betekent: “De omsteltijd is gehalveerd, dus je kunt vrijdag een extra order inplannen.”\n\nZo kort mogelijk is niet het doel: aan drie woorden zonder gevolg heeft niemand iets. “Conclusie eerst” ken je misschien al uit Projecten, uit de les “Communiceren met stakeholders”. Hier oefen je het hardop.',
          ],
          why: [
            'Dezelfde uitkomst raakt een planner anders dan een operator, dus zonder het gevolg moet ieder zelf uitzoeken of hij er iets mee moet.',
          ],
          ask: ['r0', 'r2', 'c0'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: bij het koffieapparaat',
          example: {
            kind: 'worked',
            text: 'Een collega vraagt: “Hoe gaat de pilot?” Youssef wil beginnen met: “Nou, we zijn twee weken bezig en we hebben eerst gemeten...” Hij stopt en kiest eerst zijn punt. Wat is waar? Het omstellen gaat sneller. Wat merkt zij daarvan? Haar afdeling wacht korter op onderdelen. Hij zegt: “Het omstellen gaat sneller, dus jullie wachten korter op onderdelen.” Dan zwijgt hij. Ze vraagt zelf hoeveel korter, en dat getal heeft hij klaar.',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Zeg je kernzin',
          teach: [
            'Denk aan iets waar je deze week aan werkt. Stel dat een collega vraagt: “Hoe staat het ermee?”\n\nZeg hardop alleen je kernzin: punt, en wat het voor haar betekent. Stop. Je hebt 15 seconden. Neem daarna nog een keer op en probeer het korter, zonder dat het gevolg verdwijnt. Luister terug.',
          ],
          why: [
            'Een zin die je alleen in je hoofd vormt, lijkt altijd af. Pas hardop merk je dat er een aanloop voor staat of dat het gevolg ontbreekt.',
          ],
          voice: {
            kind: 'free',
            seconds: 15,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je een leidinggevende vaak hoort zeggen: “Zeg eerst wat er is. Als ik meer wil weten, vraag ik het wel.”',
      recall: [
        {
          q: 'Operators schrijven sinds kort op een nieuw bord welke machine hapert. De teamleider, die dat moet laten oplossen, vraagt je hoe de proef met het bord gaat. Wat is de beste openingszin?',
          kind: 'best',
          options: [
            'Even over het bord: we hebben het nu een week of twee hangen',
            'Het bord werkt: storingen komen nu dezelfde dag bij je',
            'Er valt veel over te zeggen, ik begin bij de opzet',
            'Het bord werkt goed en de meeste mensen zijn er blij mee',
          ],
          answer: 'Het bord werkt: storingen komen nu dezelfde dag bij je',
          close: 'Het bord werkt goed en de meeste mensen zijn er blij mee',
          why: 'Hij hoort meteen dat het werkt en wat hij ervan merkt: hij weet storingen eerder. “Goed” en “mensen zijn er blij mee” zeggen niet wat er voor hem verandert. Dat antwoord zou beter zijn als hij alleen naar de sfeer vroeg.',
          hint: 'Kijk bij elke zin wat de teamleider er morgen aan heeft.',
        },
        {
          q: 'In het weekoverleg noemt ieder kort zijn punt. Jij wilt na één zin weten wat er aan de hand is. Welke zinnen zijn een boodschap, en niet alleen een onderwerp? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De omsteltijden rond de onderhoudsstop',
            'De stop past niet in één weekend, dus een order schuift',
            'Iets over de klachten van de afgelopen weken',
            'De klachten komen vooral van één afdeling',
            'De voortgang van de pilot bij de inpakafdeling',
          ],
          answers: [
            'De stop past niet in één weekend, dus een order schuift',
            'De klachten komen vooral van één afdeling',
          ],
          why: '“Past niet in één weekend” en “vooral van één afdeling” kunnen waar of niet waar zijn, en je kunt er iets mee. De andere drie noemen alleen waar het over gaat. Dan weet de ander nog niet wat je erover wilt zeggen.',
          hint: 'Probeer na elke zin “o, dus...” te zeggen. Lukt dat?',
        },
        {
          q: 'Je loopt naar de teamleider van de inpakafdeling. Je hebt één zin: “De levering komt een week later, …” Hoe maak je die af, zodat hij er iets mee kan?',
          options: [
            'omdat de levering bij de leverancier is blijven liggen',
            'en ik heb daarover al drie keer met inkoop gebeld',
            'volgens de planning die een collega vanochtend stuurde',
            'dus volgende week heb je geen dozen om te vullen',
          ],
          answer: 'dus volgende week heb je geen dozen om te vullen',
          why: 'Alleen het gevolg vertelt hem wat er voor zijn werk verandert. De oorzaak is nuttig als hij ernaar vraagt, maar zegt hem niet wat hij moet regelen.',
          hint: 'Denk aan zijn maandagochtend, niet aan jouw vrijdagmiddag.',
        },
        {
          q: 'Iemand vraagt je onverwacht hoe het met je project staat. Je wilt met één goede zin antwoorden. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Kies wat er nu in je project aan de hand is',
            'Bedenk wat de ander daarvan merkt',
            'Zeg het punt en het gevolg in één zin',
            'Stop met praten en wacht op een vraag',
          ],
          why: 'Eerst kies je je punt, dan bedenk je wat de ander ervan merkt. Samen is dat één zin. Daarna stop je, zodat de ander kan vragen wat hij nog wil weten.',
          hint: 'Wat moet er in je hoofd staan voordat je mond opengaat?',
        },
        {
          q: 'Een inkoper vraagt hoe het met de voorraadlijst staat. Je eerste opname: “De lijst klopt weer, dus je kunt maandag bestellen.” Je tweede: “De lijst klopt weer.” Wat is de beste keuze?',
          kind: 'best',
          options: [
            'De tweede, want het punt staat er en de rest kan zij vragen',
            'De tweede, want hoe minder woorden, hoe beter zij luistert',
            'De eerste, want daarin hoort zij wat ze er nu mee kan',
            'De eerste, want een langere zin klinkt minder kortaf',
          ],
          answer: 'De eerste, want daarin hoort zij wat ze er nu mee kan',
          close: 'De tweede, want het punt staat er en de rest kan zij vragen',
          why: 'Het gevolg kost zes woorden en bespaart haar het uitzoeken. De tweede opname is genoeg als zij alleen wil weten of de lijst klopt. Korter is geen doel op zich.',
          hint: 'Leg de twee opnames naast elkaar. Wat valt er weg?',
        },
      ],
      practice: [
        {
          q: 'Je vertelt in het weekoverleg over drie onderwerpen. Welke zin hoort bij welk onderwerp?',
          kind: 'match',
          pairs: [
            ['Uitval bij de pers', 'De eerste stuks na een wissel zijn vaak fout, dus controleer die apart'],
            ['Opleiding nachtploeg', 'Twee mensen kunnen de machine nog niet starten, dus plan iemand bij'],
            ['Nieuwe software', 'De koppeling werkt nog niet, dus je krijgt orders ook op papier'],
          ],
          why: 'Een onderwerp alleen laat de luisteraar raden. Elke zin hier zegt wat er is en, na “dus”, wat hij ermee moet: stuks nakijken, iemand bijplannen of op papier letten.',
          hint: 'Lees van elke zin eerst alleen het stuk voor de komma.',
        },
      ],
      situation: {
        scene: 'Op de gang vraagt de productiemanager: “En, die nieuwe werkwijze bij lijn 3?” Uit je metingen blijkt dat het opstarten korter duurt, maar alleen in de dagploeg is gemeten.',
        ask: 'Wat is je ene zin?',
        model: '“Het opstarten gaat sneller in de dagploeg, dus u kunt daar nu op rekenen; de nacht meet ik nog.”',
        rubric: [
          'Je punt staat vooraan',
          'Je zegt wat de manager eraan heeft',
          'Je maakt het resultaat niet groter dan je hebt gemeten',
        ],
      },
      sayIt: 'Vertel in één zin hoe je belangrijkste klus van deze week ervoor staat en wat dat voor een collega betekent. Stop dan.',
      terms: [
        { term: 'kernzin', def: 'Eén zin met je punt en wat het voor de luisteraar betekent.' },
        {
          term: 'boodschap',
          def: 'Wat je over een onderwerp beweert, iets dat waar of niet waar kan zijn.',
        },
      ],
    },
    {
      id: 'speak.words.trim',
      gist: 'Een korte update is je kernzin, hooguit drie punten en dan stoppen; aanloop, herhaling en voorgeschiedenis gaan eruit.',
      title: 'De helft eraf',
      pre: [
        {
          q: 'Je update in de stand-up duurt twee minuten en je krijgt er één. Wat denk je dat je het eerst kunt schrappen?',
          options: [
            'Wat er vandaag misgaat als niemand iets doet',
            'De vraag die je aan de anderen hebt',
            'Hoe je vorige week aan je cijfers bent gekomen',
            'De uitkomst, het punt waar het team op wacht',
          ],
          answer: 'Hoe je vorige week aan je cijfers bent gekomen',
          why: 'Hoe je aan de cijfers kwam is voorgeschiedenis. Een risico, een vraag en de uitkomst heeft het team vandaag nodig.',
          hint: 'Welk stuk kan wachten tot iemand ernaar vraagt?',
        },
      ],
      parts: [
        {
          id: 'shape',
          title: 'Kernzin, drie punten, stop',
          model: { id: 'speak.words.trim.shape', after: 0 },
          teach: [
            'Een update is niet meer dan je kernzin, dan hooguit drie punten die hem onderbouwen of die iemand vandaag raken, en dan stoppen.\n\nDrie is een vuistregel uit de praktijk, geen wetenschap. De winst zit in het kiezen. Moet je van vijf punten naar drie, dan beslis jij wat telt en niet je luisteraar.',
          ],
          why: [
            'In een gesprek kan niemand terugbladeren. Als alles even zwaar klinkt, onthoudt de luisteraar wat toevallig bleef hangen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'cut',
          title: 'Aanloop, herhaling, voorgeschiedenis',
          model: { id: 'speak.words.trim.cut', after: 0 },
          teach: [
            'Drie dingen kunnen bijna altijd weg. De aanloop: “Ja, dus, even over gisteren...” De herhaling: hetzelfde nog een keer in andere woorden. De voorgeschiedenis: wat je allemaal deed voor je iets vond.\n\nLet op: korter is niet vanzelf beter; wij vonden geen goed onderzoek dat dat laat zien. Een reden die de ander nodig heeft om te geloven of te beslissen, blijft staan.',
          ],
          why: [
            'Deze drie stukken zijn er vooral voor de spreker: ze geven denktijd of laten werk zien, terwijl de luisteraar er niets nieuws door weet.',
          ],
          ask: ['r1'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: de maandagupdate',
          example: {
            kind: 'worked',
            text: 'Mila zei vorige week: “Even kort, ik ben vrijdag met de operators gaan zitten, eerst lukte dat niet...” en sprak twee minuten. Nu kiest ze eerst en zegt: “De gereedschapskar werkt op station 2, dus station 4 kan er ook een krijgen. Op 2 wordt minder gezocht. Voor 4 missen we nog één sleutel. Wie regelt die vandaag?” Een kernzin, drie punten, stil. Het verhaal van vrijdag bewaart ze voor wie wil weten hoe ze eraan komt.',
          },
          ask: ['r2'],
        },
        {
          id: 'minute',
          title: 'Een minuut over één onderwerp',
          teach: [
            'Nu jij. Je krijgt het onderwerp “Een kleine verbetering met groot effect”. Kies iets dat je echt hebt gezien en praat een minuut, alsof het je beurt in de stand-up is.\n\nBegin met je kernzin, geef hooguit drie punten en stop als je klaar bent, ook als er tijd over is.',
          ],
          why: [
            'Kiezen onder tijdsdruk is iets anders dan kiezen op papier, en alleen door hardop te spreken merk je waar je begint uit te lopen.',
          ],
          drill: { id: 'minute', promptId: 'topic:t35' },
          ask: ['r4'],
        },
        {
          id: 'half',
          title: 'Nu in de helft',
          teach: [
            'Vertel hetzelfde nog eens, nu in 30 seconden.\n\nPraat niet sneller. Haal iets weg: eerst aanloop, herhaling en voorgeschiedenis. Is het dan nog te lang, dan gaat je zwakste punt eruit. Neem op, luister terug en vraag je af of je iets mist wat de ander nodig had.',
          ],
          why: [
            'Wie alleen sneller praat, levert evenveel stof in minder tijd, en dan moet de luisteraar harder werken in plaats van minder.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r3', 'r5'],
        },
      ],
      said: 'Wat collega’s na een strakke update zeggen: “Ik weet nu wat je van me wilt.”',
      recall: [
        {
          q: 'In de stand-up van de inpakafdeling heb je gezegd: “De nieuwe etiketten blijven zitten op lijn 1.” Je hebt tijd voor nog één zin. Je wilt dat de collega’s er vandaag iets mee doen. Welke zin is de beste?',
          kind: 'best',
          options: [
            '“De leverancier moest er drie keer voor langskomen.”',
            '“Deze week zijn er 1.200 dozen goed beplakt.”',
            '“De oude etiketten lieten vooral los bij kou.”',
            '“Lijn 2 krijgt ze morgen, dus maak de oude rol op.”',
          ],
          answer: '“Lijn 2 krijgt ze morgen, dus maak de oude rol op.”',
          close: '“Deze week zijn er 1.200 dozen goed beplakt.”',
          why: 'Lijn 2 moet er vandaag iets mee. Het aantal dozen steunt je kernzin en zou winnen als iemand twijfelt of de etiketten blijven zitten. De andere twee zijn voorgeschiedenis.',
          hint: 'Wat doet iemand in de kring na elk punt anders dan ervoor?',
        },
        {
          q: 'Je wilt je update in de stand-up korter maken en hoort in je opname deze zinnen. Wat voor zin is elk ervan?',
          kind: 'match',
          pairs: [
            ['“Ja, eh, ik wou het nog even hebben over...”', 'Aanloop'],
            ['“Dus nogmaals, het komt erop neer dat...”', 'Herhaling'],
            ['“Eerst heb ik drie systemen doorgezocht...”', 'Voorgeschiedenis'],
            ['“Ik heb voor twaalf uur een monteur nodig.”', 'Een punt dat blijft'],
          ],
          why: 'De eerste drie vertellen de luisteraar niets nieuws. De vraag om een monteur vraagt vandaag iets van iemand.',
          hint: 'Kijk per zin of de luisteraar er iets door weet of kan doen.',
        },
        {
          q: 'De planner gelooft niet dat de omsteltijd korter is en moet er zijn schema op aanpassen. Wat doe je met je meetgegevens?',
          options: [
            'Kort noemen hoeveel wissels je mat en wat eruit kwam',
            'Ze weglaten, want een korte update klinkt overtuigender',
            'De hele meetlijst voorlezen, zodat er geen vraag overblijft',
            'Ze later mailen en nu zeggen dat de wissels korter zijn',
          ],
          answer: 'Kort noemen hoeveel wissels je mat en wat eruit kwam',
          why: 'Hij moet erop beslissen, dus de reden om je te geloven hoort erbij. Elke losse meting is meer dan hij nodig heeft; alleen herhalen dat het korter is, neemt zijn twijfel niet weg.',
          hint: 'Wat moet hij straks zelf kunnen verantwoorden?',
        },
        {
          q: 'Je update duurt nu een minuut, maar morgen krijg je er maar een halve. Je bereidt je voor. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Schrap de woorden die de ander niets nieuws vertellen',
            'Is het dan nog te veel? Schrap je zwakste punt',
            'Neem op wat na al het schrappen overblijft',
            'Luister terug of de ander nu iets mist',
          ],
          why: 'Eerst gaat weg wat de luisteraar niets kost, dan pas inhoud. Of je te veel schrapte, hoor je pas in de opname. Inkorten kost tijd. Blaise Pascal schreef al, ruim 350 jaar geleden, dat hij een brief alleen zo lang had gemaakt omdat hij geen tijd had om hem korter te maken. Schrap dus vóór de stand-up, niet tijdens.',
          hint: 'Welke stap kun je pas doen als een andere klaar is?',
        },
        {
          q: 'In de stand-up heb je een minuut voor je update. Na veertig seconden heb je je belangrijkste boodschap en drie punten gezegd. Wat doe je?',
          options: [
            'Stoppen, en de anderen de ruimte geven om te vragen',
            'Een vierde punt toevoegen dat je net te binnen schiet',
            'Je drie punten nog eens samenvatten om de tijd te gebruiken',
            'Alsnog vertellen hoe je aan je drie punten bent gekomen',
          ],
          answer: 'Stoppen, en de anderen de ruimte geven om te vragen',
          why: 'De tijd is een grens, geen opdracht om te vullen. Wat je nu toevoegt is herhaling, voorgeschiedenis of een punt dat je niet koos.',
          hint: 'Wie heeft er iets aan de twintig seconden die over zijn?',
        },
        {
          q: 'In de stand-up had je een minuut voor je update, en vanaf morgen nog maar een halve. Wat doe je om hem goed in te korten? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je begint meteen met je punt',
            'Je praat in een hoger tempo dan eerst',
            'Je laat je zwakste punt weg',
            'Je vertelt pas hoe je eraan kwam als iemand het vraagt',
            'Je laat ook de vraag om hulp vallen',
          ],
          answers: [
            'Je begint meteen met je punt',
            'Je laat je zwakste punt weg',
            'Je vertelt pas hoe je eraan kwam als iemand het vraagt',
          ],
          why: 'Korter maak je door te kiezen: aanloop, zoektocht en zwakste punt gaan eruit. Sneller praten verandert niets aan de hoeveelheid, en zonder je vraag krijg je niet wat je nodig hebt.',
          hint: 'Kijk per keuze of er minder stof is, of alleen minder tijd.',
        },
      ],
      situation: {
        scene: 'In de ochtendstand-up heb je dertig seconden. Je hebt gisteren lang uitgezocht waarom de labelprinter steeds vastloopt: het ligt aan een nieuwe rol. Er zijn er nog genoeg van de oude voor één dag.',
        ask: 'Wat zeg je?',
        model: '“De labelprinter loopt vast op de nieuwe rollen, en van de oude hebben we er nog voor één dag. Er moeten vandaag dus oude bij. Wie regelt dat met mij bij inkoop?”',
        rubric: [
          'Je eerste zin zegt wat er is en wat dat betekent',
          'Je zoektocht van gisteren blijft weg',
          'Je eindigt met wat er vandaag moet gebeuren',
        ],
      },
      sayIt: 'Geef in een halve minuut een update over je werk van gisteren: wat eruit kwam, hooguit drie punten, en stop.',
      terms: [
        { term: 'aanloop', def: 'Woorden voor je punt die nog niets vertellen.' },
        {
          term: 'voorgeschiedenis',
          def: 'Wat je deed voordat je iets wist; vaak pas nodig als iemand ernaar vraagt.',
        },
      ],
    },
    {
      id: 'speak.words.leaveout',
      gist: 'Kies per luisteraar wat je weglaat, maar laat gevaar, het besluit dat je vraagt en twijfel aan je eigen cijfers altijd staan.',
      title: 'Wat laat je weg?',
      pre: [
        {
          q: 'Een partij dozen scheurt bij het inpakken. Je vertelt het aan de inkoper, die de leverancier kan aanspreken, en aan de operator, die de dozen vult. Wat verschilt er tussen je twee verhalen?',
          options: [
            'Niets: wie het hele verhaal geeft, kan niets vergeten',
            'Welke feiten je kiest, omdat ieder er iets anders mee moet',
            'Wat er gebeurd is, zodat het voor ieder goed klinkt',
            'Vooral de lengte, omdat de operator minder tijd heeft',
          ],
          answer: 'Welke feiten je kiest, omdat ieder er iets anders mee moet',
          why: 'Er is maar één waarheid, maar niet elk feit is voor ieder nuttig. De inkoper wil weten uit welke levering de dozen komen, de operator welke dozen hij opzij moet leggen.',
          hint: 'Denk aan wat ieder na jouw verhaal gaat doen.',
        },
      ],
      parts: [
        {
          id: 'listener',
          title: 'Kies per luisteraar',
          teach: [
            'Vraag je af wat deze luisteraar na jouw verhaal moet doen of beslissen. Wat daar niet bij helpt, mag weg.\n\nRaakt je voorstel hem zelf, geef dan je sterkste redenen en laat de zwakke weg. Petty en Cacioppo (1984) lieten studenten een pleidooi voor een extra examen lezen. Wie dat examen zelf zou krijgen, lette op hoe goed de argumenten waren. Voor de anderen telde vooral hoeveel het er waren. Dat was op papier, niet in een gesprek.',
            'Vertaal ook vakwoorden voor wie ze niet kent. Hoe dat gaat, staat in Projecten, in de les “Jargon terugvertalen”.',
          ],
          why: [
            'Tijd en aandacht gaan naar wat de ander met je verhaal moet, dus stof die daar niet bij hoort verdringt wat hij wel nodig heeft.',
            'Een woord dat de ander niet kent, kost hem de rest van je zin, omdat hij blijft haken bij de betekenis.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'keep',
          title: 'Drie dingen blijven staan',
          model: { id: 'speak.words.leaveout.keep', after: 0 },
          teach: [
            'Hoe kort ook, drie dingen schrap je niet. Gevaar: kan iemand gewond raken, dan zeg je dat als losse zin, meteen, ook tegen de leidinggevende op de vloer.\n\nOok je besluitvraag blijft: wat je van de ander nodig hebt. Net als je voorbehoud bij cijfers: “Dit is op zes metingen.” Dat rijtje van drie komt uit de praktijk, niet uit onderzoek.',
          ],
          why: [
            'Wat je hier weglaat, merkt de ander pas als hij al iets gedaan heeft. Bij gevaar kan er dan iemand gewond zijn.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: twee verhalen',
          example: {
            kind: 'faded',
            text: 'Femke heeft een proef gedaan: op de afvulmachine gaat het omstellen van 40 naar 28 minuten. Ze mat vier omstellingen, allemaal in de dagploeg. Bij twee ervan stond de afscherming open terwijl de machine nog liep. Over een uur praat ze met de plantmanager, vanavond met de nachtploeg. De plantmanager wil weten of hij het op de andere lijnen invoert.',
            ask: 'Wat vertelt ze de plantmanager, wat de nachtploeg, en wat allebei?',
            reveal: 'Eerst en los, ook nu meteen bij de ploegleider: de afscherming stond open bij draaiende machine. De plantmanager: 28 in plaats van 40 minuten, maar op vier metingen overdag, waarvan twee met open afscherming. Dat getal staat dus nog niet. Haar vraag: mag ze eerst opnieuw meten, ook ’s nachts? De nachtploeg: wat er bij hun volgende omstelling verandert, dat de afscherming dicht blijft tot de machine stilstaat, en dat er bij hen nog niet gemeten is. Hoe ze alles uitzocht, vertelt ze geen van beide.',
          },
          ask: ['r3'],
        },
        {
          id: 'real',
          title: 'Drie observaties voor de plantmanager',
          teach: [
            'Stel je een gemba walk voor die je kent. Aan het eind vraagt de plantmanager om je drie belangrijkste observaties.\n\nKies ze op wat hij ermee kan: beslissen, iemand aanspreken of iets laten uitzoeken. Zag je iets waar iemand gewond kan raken, dan komt dat eerst en apart. Zeg erbij hoe zeker je bent.',
          ],
          why: [
            'Wat jou het meest opviel, is niet vanzelf iets waar de plantmanager iets mee kan. Daarom kies je eerst op wat hij kan doen.',
          ],
          drill: { id: 'real', promptId: 'work:w36' },
          ask: ['r4'],
        },
        {
          id: 'shift',
          title: 'Nu voor de ploeg',
          teach: [
            'Neem dezelfde wandeling. Nu vertel je het aan de ploeg die daar vannacht werkt, in 45 seconden.\n\nKies opnieuw: wat merken zij, wat moeten zij doen, wat moeten ze weten voor hun veiligheid. Wat alleen voor de plantmanager telt, gaat eruit. Zeg het in gewone woorden en zonder “eigenlijk” of “een beetje” bij wat je zeker weet.',
          ],
          why: [
            'De ploeg moet met dezelfde waarnemingen iets anders dan de plantmanager. Je kiest dus opnieuw; alleen inkorten is niet genoeg.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'noShrink'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat operators zeggen over een goede uitleg: “Ze vertelde precies wat er voor ons verandert.”',
      recall: [
        {
          q: 'Je hebt de inkoper twee minuten over een reeks defecte dozen. Hij moet beslissen of hij de leverancier aanspreekt. Wat is de beste inhoud?',
          kind: 'best',
          options: [
            'Hoe de ploeg de dozen nu met de hand sorteert en hoe dat voelt',
            'De stappen achter je cijfers, zodat hij ze zelf kan narekenen',
            'Hoeveel dozen fout waren, uit welke levering, en wat je van hem vraagt',
            'Dat de dozen slecht zijn, punt, en dat hij de leverancier moet bellen',
          ],
          answer: 'Hoeveel dozen fout waren, uit welke levering, en wat je van hem vraagt',
          close: 'De stappen achter je cijfers, zodat hij ze zelf kan narekenen',
          why: 'Hij beslist over de leverancier: aantal, levering en je vraag geven hem dat. De stappen achter je cijfers zijn goed als hij aan de aantallen twijfelt; nu kosten ze je twee minuten. Alleen “slecht” geeft hem niets om mee te bellen.',
          hint: 'Wat heeft hij in zijn hand als hij de telefoon pakt?',
        },
        {
          q: 'Een ervaren engineer, die straks zelf met de machine moet werken, twijfelt aan je voorstel. Je hebt zes redenen, twee sterk en vier zwak. Wat geef je hem?',
          options: [
            'De zes, omdat meer argumenten zwaarder wegen bij een twijfelaar',
            'De twee sterke, omdat hij op de kwaliteit zal letten',
            'De vier zwakke eerst, zodat de sterke aan het eind indruk maken',
            'Je voorstel nog eens zonder redenen, zodat je niet duwt',
          ],
          answer: 'De twee sterke, omdat hij op de kwaliteit zal letten',
          why: 'Hij moet straks met de machine werken, dus hij bekijkt je redenen kritisch. Een zwakke reden haalt hij makkelijk onderuit, en dan gaat het gesprek daarover. Veel redenen helpen eerder bij iemand voor wie het onderwerp weinig uitmaakt.',
          hint: 'Hoeveel staat er voor deze man op het spel?',
        },
        {
          q: 'Je houdt je verslag aan de teamleider zo kort mogelijk. Wat blijft er sowieso in staan? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Dat iemand gewond kan raken door een uitgeschakelde beveiliging',
            'Hoe lang je hebt gezocht voordat je het cijfer had',
            'Dat je van hem vandaag een keuze nodig hebt',
            'Dat je cijfer op één dienst berust',
            'Welke collega’s je hebben geholpen met de metingen',
          ],
          answers: [
            'Dat iemand gewond kan raken door een uitgeschakelde beveiliging',
            'Dat je van hem vandaag een keuze nodig hebt',
            'Dat je cijfer op één dienst berust',
          ],
          why: 'Gevaar, het besluit dat je nodig hebt en je twijfel aan het cijfer horen er altijd in. Je zoektocht en je helpers kunnen later.',
          hint: 'Wat zou de teamleider je achteraf kwalijk nemen als het ontbrak?',
        },
        {
          q: 'Sinds vandaag krijgen pakken op een lijn verkeerde etiketten. Je vertelt het aan drie mensen. Waar begin je bij ieder mee?',
          kind: 'match',
          pairs: [
            ['De operator aan de lijn', 'Welke rol etiketten je nakijkt voordat je start'],
            ['De kwaliteitsmanager', 'Hoeveel pakken met een fout etiket de deur uit kunnen zijn'],
            ['De planner', 'Hoeveel uur de lijn vandaag stilstaat'],
          ],
          why: 'Ieder hoort eerst wat hij nodig heeft voor zijn volgende stap. De operator moet de goede rol pakken, de kwaliteitsmanager moet foute pakken tegenhouden en de planner moet de verloren uren opvangen.',
          hint: 'Kijk per persoon wat hij als eerste gaat doen.',
        },
        {
          q: 'Tijdens de rondgang zag je drie dingen: een rommelige werkplek, veel voorraad tussen twee machines en een losse kabel over het looppad. Je praat de plantmanager bij. Wat is je beste opbouw?',
          options: [
            'De drie in de volgorde van je route, zodat hij ze kan nalopen',
            'De voorraad eerst, omdat die het meeste geld kost',
            'De rommelige werkplek eerst, omdat je daar het meest over weet',
            'De kabel eerst en los, daarna de andere twee met wat je ervan weet',
          ],
          answer: 'De kabel eerst en los, daarna de andere twee met wat je ervan weet',
          why: 'Aan een kabel over een looppad kan iemand zich verwonden, dus die staat alleen en vooraan, en de leidinggevende op de vloer hoort het meteen. De route helpt hem lopen, niet beslissen.',
          hint: 'Stel dat hij na je eerste zin wordt weggeroepen.',
        },
        {
          q: 'Je hebt een teamleider over een probleem verteld. Straks vertel je het aan een inkoper. Je oefent dat eerst met een opname op je telefoon. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Vraag je af wat de inkoper moet doen',
            'Kies de feiten die hij daarvoor nodig heeft',
            'Spreek die feiten in, in woorden die hij kent',
            'Luister terug of je geen gevaar of twijfel hebt weggelaten',
          ],
          why: 'Wat de inkoper moet doen, bepaalt welke feiten je kiest. Pas als je die hebt ingesproken, kun je terugluisteren of er iets belangrijks ontbreekt.',
          hint: 'Welke stap heeft de uitkomst van een andere stap nodig?',
        },
      ],
      situation: {
        scene: 'Je onderzoek laat zien dat een nieuwe werkvolgorde per order zeven minuten scheelt, gemeten op één middag. De afdelingsmanager heeft vijf minuten en moet kiezen of de proef doorgaat.',
        ask: 'Wat zeg je in die eerste dertig seconden?',
        model: '“De nieuwe volgorde scheelt zeven minuten per order, maar dat is op één middag gemeten. Ik vraag u of de proef nog twee weken mag lopen, ook in de avond.”',
        rubric: [
          'Je punt staat vooraan',
          'Je noemt hoe stevig je cijfer is',
          'Je vraagt een duidelijk besluit',
        ],
      },
      sayIt: 'Vertel een uitkomst van deze week twee keer, elk in twintig seconden: voor wie erover beslist en voor wie ermee werkt.',
      terms: [
        {
          term: 'besluitvraag',
          def: 'Wat je van de ander nodig hebt: een keuze, toestemming of een actie.',
        },
        {
          term: 'voorbehoud bij cijfers',
          def: 'Eén zin die zegt hoe stevig je getal is, zoals op hoeveel metingen het rust.',
        },
      ],
    },
    {
      id: 'speak.words.nuance',
      gist: 'Kort over iets pijnlijks kan eerlijk als je zegt wat je weglaat, waarom, en wanneer de ander het hoort.',
      title: 'Kort over iets lastigs',
      pre: [
        {
          q: 'Een manager vraagt of de verandering die jij invoerde geslaagd is. Je weet dat die deels gelukt is en deels niet. Welk antwoord kan je later het meest kwaad doen?',
          options: [
            'Een antwoord dat met een voorbehoud begint en daardoor vaag klinkt',
            'Zeggen dat je er op dit moment nog geen goed beeld van hebt',
            'Een antwoord met alleen de goede helft, al klopt elk woord',
            'Vragen of je na het overleg de rest mag toelichten',
          ],
          answer: 'Een antwoord met alleen de goede helft, al klopt elk woord',
          why: 'Alleen de goede helft laat een verkeerde indruk achter. Wordt de rest later bekend, dan lijkt het verzwijgen.',
          hint: 'Wat weet de manager na je antwoord, en klopt dat beeld?',
        },
      ],
      parts: [
        {
          id: 'mislead',
          title: 'Waar en toch misleidend',
          teach: [
            'Kort zijn over iets pijnlijks is een risico: je kunt iets waars zeggen en toch een verkeerd beeld geven. “De doorlooptijd is gedaald” klopt, maar de ander denkt: gelukt. Dat is misleiden met ware woorden.\n\nRogers en collega’s (2017) onderzochten dat in onderhandelingen. De misleide partij vond het oneerlijk, vooral na een rechtstreekse vraag, en de spreker liep kans op een slechtere naam. Voor een update op het werk is dat niet getest; wij denken dat het daar ook opgaat.',
          ],
          why: [
            'Jij let op of je woorden kloppen, de ander op het beeld dat hij eraan overhield. Zo kun jij je eerlijk voelen en hij zich misleid.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Zeg wat je weglaat',
          model: { id: 'speak.words.nuance.name', after: 0 },
          teach: [
            'Je hoeft niet alles te vertellen om eerlijk te zijn. Zeg in drie korte stukken wat je nu niet vertelt, waarom niet, en wanneer de ander het hoort. Dat noemen we hier open weglaten.\n\n“Bij de avonddienst speelt nog iets. Ik wil het eerst met hen nalopen. Donderdag hoort u het.” Wat iemand je in vertrouwen zei, geef je niet door zonder te vragen.',
          ],
          why: [
            'Wie weet dat er nog iets komt en wanneer, beslist niet op een half beeld en hoeft later niet te vermoeden dat je iets verborg.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'cold',
          title: 'Wanneer kort kil klinkt',
          teach: [
            'Een korte zin kan rust geven, maar ook afstandelijk of ontwijkend overkomen. Let op als het om iemands eigen werk of baan gaat, als het slecht nieuws is, of als iemand dezelfde vraag nog eens stelt.\n\nVoeg dan één zin toe die laat horen dat je ziet wat het betekent, of vraag of hij nu meer wil horen. Dit is ervaring uit de praktijk, geen getest recept.',
          ],
          why: [
            'De lengte die voor jou helder voelt, voelt voor wie het raakt soms als een dichte deur, en herhaalde vragen laten dat zien.',
          ],
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: “Heeft het gewerkt?”',
          example: {
            kind: 'faded',
            text: 'In het managementteam vraagt de directeur: “Heeft het gewerkt?” Thijs heeft gemeten dat de doorlooptijd korter is geworden. De avonddienst is ontevreden: zij doen nu het klaarzetten dat eerder overdag gebeurde. Een operator vertelde hem in vertrouwen dat ze overweegt over te stappen naar de dagdienst. Hij heeft één beurt van een halve minuut, en de agenda is vol.',
            ask: 'Wat zegt hij, wat laat hij weg, en waarom?',
            reveal: '“Deels. De doorlooptijd is korter, maar de avonddienst heeft er werk bij gekregen en is daar niet blij mee. Wat we daaraan doen, zeg ik nu nog niet: dat bespreek ik eerst met hen. Dinsdag hoort u mijn voorstel.” Dan zwijgt hij. Hij zegt dus wat er nog ontbreekt, waarom, en wanneer het komt. Over de operator zwijgt hij helemaal: dat was in vertrouwen. Vraagt de directeur door, dan vertelt hij hoeveel werk het is.',
          },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Jouw halve minuut',
          teach: [
            'Neem de situatie van Thijs, of iets van jezelf dat half gelukt is. Iemand vraagt: “En, heeft het gewerkt?”\n\nAntwoord hardop binnen 30 seconden: het eerlijke antwoord eerst, dan wat je nu niet vertelt en waarom, dan wanneer de ander het hoort. Stop daarna. Luister terug alsof je degene bent die het raakt.',
          ],
          why: [
            'Een pijnlijk antwoord wordt onder spanning snel langer of zachter dan je wilde, en dat hoor je pas als je het terugluistert.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat iemand zegt die zich niet afgescheept voelde: “Het was kort, maar ik wist dat er nog iets kwam en wanneer.”',
      recall: [
        {
          q: 'De sponsor vraagt of de proef geslaagd is. De uitval daalde, maar de levertijd werd langer. Welk antwoord misleidt, al klopt elk woord?',
          options: [
            '“Deels: minder uitval, maar de levertijd liep op.”',
            '“De uitval is flink gedaald sinds we met de proef begonnen.”',
            '“Op uitval ja, op levertijd niet; vrijdag weet ik waarom.”',
            '“Nog niet helemaal: de levertijd is een probleem geworden.”',
          ],
          answer: '“De uitval is flink gedaald sinds we met de proef begonnen.”',
          why: 'Alleen de uitval noemen op de vraag of het geslaagd is, laat de sponsor denken dat het geheel klopt. De andere drie laten zien dat er meer speelt.',
          hint: 'Wat denkt de sponsor na elk antwoord over het geheel?',
        },
        {
          q: 'De sponsor vraagt op de gang of het nieuwe rooster werkt. Overdag wel. Over de nacht hoorde je één klacht, die je nog niet hebt nagevraagd. Je wilt eerlijk zijn en geen onrust maken. Wat is de beste zin?',
          kind: 'best',
          options: [
            '“Het gaat de goede kant op; de dagploeg is er echt blij mee.”',
            '“Overdag wel, maar de nachtploeg kan er helemaal niet mee werken.”',
            '“Overdag wel; over de nacht kan ik nu nog weinig zeggen.”',
            '“Overdag wel; de nacht zoek ik uit, donderdag hoort u meer.”',
          ],
          answer: '“Overdag wel; de nacht zoek ik uit, donderdag hoort u meer.”',
          close: '“Overdag wel; over de nacht kan ik nu nog weinig zeggen.”',
          why: 'Met “de nacht zoek ik uit” en een dag weet de sponsor wat er ontbreekt, waarom, en wanneer het komt. “Nog weinig zeggen” is ook eerlijk, en beter als je echt geen dag kunt noemen. Van één klacht een feit over de hele ploeg maken is niet eerlijk.',
          hint: 'Wat weet je zeker, en wat gaat de sponsor zich na je zin afvragen?',
        },
        {
          q: 'Een teamleider vraagt hoe de proef loopt. Je zegt: “Goed, al speelt er bij de avonddienst nog iets.” Wat voeg je toe om kort en toch open te zijn? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wie van de avonddienst erover begon',
            'Dat je het eerst met die dienst wilt nalopen',
            'Dat het voor de avonddienst vast snel is opgelost',
            'Op welke dag hij er meer over hoort',
          ],
          answers: ['Dat je het eerst met die dienst wilt nalopen', 'Op welke dag hij er meer over hoort'],
          why: 'De reden en het moment laten zien dat je niets verstopt. Een naam noemen schaadt wie het je vertelde, en “vast snel opgelost” is een belofte die je nog niet kunt doen.',
          hint: 'Wat zou je zelf willen weten als iemand dit tegen je zei, en wat gaat je niet aan?',
        },
        {
          q: 'Een operator vraagt voor de derde keer of zijn werkplek verdwijnt. Jij zei steeds: “Daar kan ik niets over zeggen.” Vrijdag beslist de directeur. Wat het wordt, weet je niet. Wat doe je?',
          options: [
            'Zeggen dat je erop terugkomt zodra je iets meer weet',
            'Vragen waar hij bij dit besluit het meest over inzit',
            'Zeggen dat je zijn zorg ziet, en wie vrijdag beslist',
            'Zeggen wat jij verwacht, zodat hij zich kan instellen',
          ],
          answer: 'Zeggen dat je zijn zorg ziet, en wie vrijdag beslist',
          why: 'Wie er beslist en wanneer geeft houvast, zonder belofte. Vragen waar hij over inzit past als je dat niet weet. Hij zei het al drie keer: zijn werkplek. Weer een vraag klinkt dan als weer ontwijken. “Ik kom erop terug” past als je geen dag weet, maar die weet je. Jouw verwachting klinkt al snel als een toezegging.',
          hint: 'Wat vertelt die derde keer over hoe je antwoord aankwam?',
        },
        {
          q: 'Je proef is half gelukt en je meldt het resultaat kort in het teamoverleg. Een teamlid dat meedeed, vertelde je in vertrouwen dat hij naar een andere afdeling wil. Wat past bij je melding? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Zeggen dat een deel nog niet werkt',
            'Zijn plan noemen, want het hoort bij het resultaat',
            'Aangeven wanneer je met meer komt',
            'Hem eerst vragen voordat je iets van hem deelt',
            'Het slechte deel bewaren tot iemand ernaar vraagt',
          ],
          answers: [
            'Zeggen dat een deel nog niet werkt',
            'Aangeven wanneer je met meer komt',
            'Hem eerst vragen voordat je iets van hem deelt',
          ],
          why: 'Het slechte deel hoort bij het resultaat; zwijg je daarover, dan geef je een verkeerd beeld. Zijn plan is van hem, dus daar vraag je hem eerst naar.',
          hint: 'Wat hoort bij het werk, en wat hoort bij hem?',
        },
        {
          q: 'Door jouw nieuwe werkwijze heeft de avonddienst een uur per dag extra werk. Op de vraag of het lukte, wil je zeggen: “Deels. Het gaat sneller. De avond moet een beetje wennen, maar dat komt wel goed.” Wat verander je?',
          options: [
            'Dat uur noemen, en “dat komt wel goed” eruit halen',
            'De avonddienst weglaten, want het antwoord was “deels”',
            'Een excuus toevoegen, zodat je antwoord minder hard aankomt',
            'Met de cijfers beginnen, zodat “deels” onderbouwd is',
          ],
          answer: 'Dat uur noemen, en “dat komt wel goed” eruit halen',
          why: '“Een beetje wennen” maakt van een uur extra werk iets kleins, en dat het goed komt weet je nog niet. Zo klopt het beeld weer niet, ook al begon je eerlijk. “Deels” vooraan is goed.',
          hint: 'Luister als iemand van de avonddienst. Waar haak je af?',
        },
      ],
      situation: {
        scene: 'De klant vraagt in het voorbijgaan: “Zitten we nog op schema?” De eerste mijlpaal haal je, maar de test daarna loopt waarschijnlijk uit. Je hebt dat nog niet met je projectleider besproken.',
        ask: 'Wat zeg je nu?',
        model: '“Voor de eerste mijlpaal wel, voor de test daarna waarschijnlijk niet. Hoeveel het scheelt, bespreek ik eerst met mijn projectleider. Morgenochtend hoort u het.”',
        rubric: [
          'Je antwoordt eerlijk in de eerste zin',
          'Je zegt wat je nog niet vertelt, en waarom',
          'Je zegt wanneer de klant meer hoort',
        ],
      },
      sayIt: 'Kies iets dat half gelukt is. Zeg in een halve minuut het antwoord, wat je nog niet vertelt en waarom, en wanneer je terugkomt.',
      terms: [
        {
          term: 'misleiden met ware woorden',
          def: 'Iets zeggen dat klopt, zo gekozen dat de ander een verkeerd beeld krijgt.',
        },
        {
          term: 'open weglaten',
          def: 'Zeggen wat je nu niet vertelt, waarom en wanneer het wel komt.',
        },
      ],
    },
    // ---- assert ----
    {
      id: 'speak.words.tone',
      gist: 'Zeg wat je ziet, wat dat betekent en wat je wilt: dan ben je helder zonder hard te zijn.',
      title: 'Zacht, hard of helder',
      pre: [
        {
          q: 'Een collega levert jou elke week cijfers. Ze zijn nu voor de tweede week op rij te laat. Na welke zin weet ze wat er mis is en wat jij van haar wilt?',
          hint: 'Stel dat jij de collega bent. Na welke zin hoef je niets meer te vragen?',
          options: [
            '“Sorry dat ik weer zeur, maar kan het misschien iets eerder?”',
            '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
            '“Dit is de tweede keer. Ik wil dat je dit serieuzer neemt.”',
            '“Ik vind het jammer dat dit zo loopt. Zo schiet het rapport niet op.”',
          ],
          answer: '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
          why: 'Hier staan een feit en een wens in, met een dag erbij. In de andere zinnen hoort ze wel dat je niet blij bent, maar ze moet raden wat je precies wilt.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Eén verzoek, drie versies',
          teach: [
            'Zacht: “Sorry, misschien kun je de cijfers iets eerder sturen, als dat lukt?” Hard: “Je bent weer te laat. Zo kan ik niet werken.” Helder: “De cijfers kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”\n\nBij zacht hoort ze geen verzoek. Bij hard hoort ze een aanval. Bij helder hoort ze wat er is en wat je wilt.\n\nWat assertief precies is, staat in Projecten, in de les “Assertief, niet agressief”. Hier ga je het zeggen.',
          ],
          why: [
            'Te weinig en te veel vallen allebei op. Oud-collega’s van MBA-studenten noemden bij zwakke punten het vaakst hoe iemand voor zichzelf opkwam: ongeveer even vaak te slap als te fel (Ames, 2008).',
          ],
          ask: ['r0'],
        },
        {
          id: 'build',
          title: 'Wat ik zie, denk en wil',
          teach: [
            'Met één zin ertussen is de heldere versie compleet.\n\nWat ik zie: iets wat de ander kan nakijken. “De cijfers kwamen twee keer op woensdag.”\nWat ik denk: wat dat betekent voor het werk, niet wat je van de ander vindt. “Dan krijg ik het rapport donderdag niet af.”\nWat ik wil: één ding dat de ander kan doen. “Stuur je ze voortaan dinsdag?”\n\nIn Projecten heet dit “feit, visie, verzoek”. De volgorde komt uit ervaring en is geen wet. Ze helpt vooral als je boos bent.',
          ],
          why: [
            'Over een feit worden jullie het snel eens. Begin je met je oordeel, dan gaat het gesprek eerst over de vraag of dat oordeel klopt, en komt je verzoek niet meer aan de beurt.',
          ],
          model: { id: 'speak.words.tone.build', after: 0 },
          ask: ['r1', 'c0'],
        },
        {
          id: 'warm',
          title: 'Helder mag warm zijn',
          teach: [
            'Helder is niet hetzelfde als kaal. Warm word je door iets wat waar is: een naam, een bedankje voor iets wat iemand echt deed, een vraag in plaats van een bevel.\n\n“Sorry” en “misschien” klinken aardig, maar in een verzoek maken ze vooral kleiner wat je vraagt.',
          ],
          why: [
            'Wie bang is om hard te klinken, haalt vaak het verzoek weg. Dan is de zin nog steeds niet warm, en de ander weet niet meer wat je wilt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Teamleider Ruud vult het bord voor de dagstart vaak niet in.\n\nEerste idee: “Ruud, dat bord is weer leeg, zo heeft het geen zin.” Dat is een verwijt.\n\nWat ik zie: “Ruud, het bord was maandag en dinsdag om acht uur leeg.”\nWat ik denk: “Dan zoeken we in de dagstart naar de cijfers en hebben we geen tijd voor de storing.”\nIets warms dat waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”\nWat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nHet verzoek komt als laatste. Dan weet Ruud waar hij op kan antwoorden.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hoor het verschil',
          teach: [
            'Lees de drie versies hardop, met een korte stilte bij elk streepje. Speel ze een beetje: bij zacht mag je aarzelen, bij hard mag je bozig zijn.\n\nLees de heldere versie daarna rustig, alsof je iemand de weg wijst. Klinkt hij toch als een verwijt? Laat de woorden dan staan en verander je tempo.',
          ],
          why: [
            'Op papier lijken hard en helder soms op elkaar. Het verschil hoor je pas als je ze zelf achter elkaar zegt, in je eigen stem.',
          ],
          voice: {
            kind: 'read',
            text: 'Zacht. | Sorry, ik weet dat je het druk hebt, | maar misschien kun je de cijfers iets eerder sturen, | als dat lukt? | Hard. | Je bent weer te laat met de cijfers. | Zo kan ik niet werken. | Helder. | De cijfers kwamen twee keer op woensdag. | Dan krijg ik het rapport donderdag niet af. | Stuur je ze voortaan dinsdag?',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Nu jouw eigen zinnen',
          teach: [
            'Kies iets wat je deze week echt van iemand op je werk wilt. Weet je niets? Neem dan dit: een collega gebruikt je meetformulier, maar vult de tijden niet in.\n\nZeg het in drie zinnen: wat ik zie, wat ik denk, wat ik wil. Zet vóór je verzoek één warme zin die waar is. Neem het twee keer op, en houd de tweede korter.',
          ],
          why: [
            'Wat je zelf bedenkt, onthoud je gemiddeld beter dan wat je alleen leest. Dat bleek uit 86 studies met geheugentaken (Bertsch en collega’s, 2007). Of het ook helpt in een gespannen gesprek, is daar niet gemeten.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zeg gewoon wat je nodig hebt, dan kan ik er iets mee.”',
      recall: [
        {
          q: 'Drie mensen willen dat het gereedschap na de dienst terug op het bord hangt. Koppel elke zin aan wat de ploeg hoort.',
          kind: 'match',
          hint: 'Zeg elke zin hardop en bedenk wat jij als eerste zou terugzeggen.',
          pairs: [
            ['“Zullen we eens nadenken over het gereedschap?”', 'Zacht: er is geen duidelijk verzoek'],
            ['“Ruimen jullie hier ooit iets op?”', 'Hard: we krijgen een verwijt'],
            ['“Er lagen vanmorgen vier sleutels op de werkbank. Hangen jullie ze straks terug?”', 'Helder: we weten wat er lag en wat we doen'],
          ],
          why: 'De eerste zin klinkt aardig, maar niemand hoeft er iets mee. De tweede lokt een verdediging uit. De derde noemt iets wat je kunt nakijken en vraagt één ding.',
        },
        {
          q: 'Een logistiek medewerker bracht een pallet te laat. Je wilt dat hij meewerkt en zegt: “De pallet stond om kwart over zes nog in het magazijn. … Zet je hem morgen om zes uur bij de lijn?” Welke zin past het best op de puntjes?',
          hint: 'Stel dat jij die medewerker bent. Bij welke zin wil je helpen, en bij welke wil je jezelf verdedigen?',
          options: [
            '“Jij vindt op tijd leveren niet zo belangrijk.”',
            '“Dat gaat hier wel vaker mis, heb ik gemerkt.”',
            '“Ik hoop dat je begrijpt waarom ik dit vraag.”',
            '“Dan kan de lijn een kwartier lang niet starten.”',
          ],
          answer: '“Dan kan de lijn een kwartier lang niet starten.”',
          why: 'Zo hoort hij waarom het uitmaakt: zonder die pallet staat de lijn stil. Zeg je dat hij op tijd leveren niet belangrijk vindt, dan gaat het over hem. Hij gaat zich verdedigen, en jullie praten niet meer over de pallet.',
        },
        {
          q: 'Je hebt voor je analyse de storingslijst van een operator nodig. Welke zin is de beste: helder én warm?',
          kind: 'best',
          hint: 'Zoek twee dingen in dezelfde zin: weet ze wat ze moet doen, en voelt ze zich gezien?',
          options: [
            '“Fatma, sorry, ik weet dat je het druk hebt. Zou je me misschien je lijst kunnen sturen, als het uitkomt?”',
            '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
            '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
            '“Fatma, je bent echt een topper, zonder jou lukt het hier niet! Ik hoor wel wanneer je tijd hebt voor de lijst.”',
          ],
          answer: '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
          close: '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
          why: 'Ze hoort wat haar lijst opleverde en wat je vandaag wilt. De zin over de grafiek is ook helder en prima als je haast hebt, maar er zit niets in over haar werk. “Topper” klinkt warm, maar het verzoek is weg.',
        },
        {
          q: 'Je oefent hardop een verzoek aan een collega: “Stuur je de cijfers voortaan dinsdag?” In de opname klinkt het als een verwijt. Wat probeer je als eerste?',
          hint: 'Kijk bij elke optie wat er met je verzoek gebeurt.',
          options: [
            'Dezelfde zin trager zeggen, met een rustig einde',
            'Er “sorry” voor zetten, dan klinkt de zin vriendelijker',
            'Dinsdag weglaten, zodat het verzoek minder streng is',
            'Er een langere uitleg over de cijfers bij geven',
          ],
          answer: 'Dezelfde zin trager zeggen, met een rustig einde',
          why: 'Het verwijt zit in hoe je het zegt. Haal je de dag weg of zet je er “sorry” voor, dan klinkt het misschien zachter, maar weet de ander ook minder goed wat je wilt.',
        },
        {
          q: 'Je wilt de collega aanspreken die het ochtendoverleg opent. In je proefopname hoor je: “Het overleg begon drie keer te laat. We komen niet meer aan de acties toe. Dit moet echt beter.” Wat verbeter je?',
          hint: 'Loop de drie zinnen langs. Bij welke zin weet de ander morgen nog niet wat hij moet doen?',
          options: [
            'De laatste zin: vraag om iets concreets, zoals “Open jij het morgen om half negen?”',
            'De eerste zin: zeg liever “best vaak”, want een getal klinkt al snel als een verwijt',
            'De tweede zin: laat weg wat jij ervan vindt, want dat lokt een discussie uit',
            'Het begin: zeg eerst dat je weet hoe druk hij het heeft, dan luistert hij beter',
          ],
          answer: 'De laatste zin: vraag om iets concreets, zoals “Open jij het morgen om half negen?”',
          why: '“Dit moet beter” is een wens zonder opdracht. Het getal kun je juist houden: “drie keer” kan hij nakijken, “best vaak” niet.',
        },
      ],
      practice: [
        {
          q: 'Je wilt een probleem bespreken en begint met wat je zelf hebt gezien of gehoord, niet met wat je ervan vindt. Welke zinnen kun je daarvoor gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke zinnen kun je samen naar iets toe lopen of iets openen om het te controleren?',
          options: [
            '“Het overleg van dinsdag liep twintig minuten uit.”',
            '“Het team heeft de laatste weken geen zin in het werk.”',
            '“Op het formulier zijn twee vakken leeg.”',
            '“Je luistert niet naar wat wij hier zeggen.”',
            '“Jullie zaten vanaf het begin niet op dit project te wachten.”',
          ],
          answers: ['“Het overleg van dinsdag liep twintig minuten uit.”', '“Op het formulier zijn twee vakken leeg.”'],
          why: 'Een tijd en een leeg vak kun je nakijken. “Geen zin in het werk” en “je luistert niet” zijn conclusies, en waar iemand op zat te wachten kun je niet zien.',
        },
      ],
      situation: {
        scene: 'Een collega past voor de tweede keer jullie slides aan op de avond voor een presentatie bij de klant, zonder het te zeggen. Vanmorgen zag je het pas toen je al voor de groep stond: drie slides waren anders. De slide over de planning was wel beter geworden.',
        ask: 'Zeg het tegen haar in drie of vier zinnen: wat je zag, wat het betekende en wat je wilt.',
        model: 'Vanmorgen zag ik voor de groep dat er drie slides anders waren. Daardoor raakte ik mijn verhaal even kwijt. Ik vind het fijn dat je meekijkt, en de slide over de planning is echt beter geworden. Bel je me voortaan even voordat je iets verandert?',
        rubric: [
          'Je begint met iets wat zij kan nakijken',
          'Je vraagt één ding dat zij de volgende keer kan doen',
          'Je bent warm met iets wat waar is, niet met “sorry”',
        ],
      },
      sayIt: 'Zeg één verzoek van deze week drie keer hardop: zacht, hard en helder. Zeg daarna wat er in de heldere versie anders is.',
      terms: [
        { term: 'wat ik zie', def: 'Een feit dat de ander zelf kan nakijken, zoals een tijd, een aantal of een leeg vak.' },
        { term: 'wat ik wil', def: 'Eén ding dat de ander kan doen, het liefst met een dag of tijd erbij.' },
        { term: 'helder', def: 'De ander weet na je zin wat er is en wat je van hem vraagt.' },
      ],
    },
    {
      id: 'speak.words.ask',
      gist: 'Vraag met wie, wat en wanneer, weiger met een hoorbaar nee, en houd daarna je mond.',
      title: 'Eén vraag, één nee',
      pre: [
        {
          q: 'Aan het eind van een overleg zeg je: “Iemand moet de storingslijst nog nalopen.” Een week later is er niets gebeurd. Wat ontbrak vooral in je zin?',
          hint: 'Stel dat je zelf in dat overleg zat. Wat dacht je toen je deze zin hoorde?',
          options: [
            'Waarom de storingslijst zo belangrijk is',
            'Een bedankje, zodat mensen het graag doen',
            'Een naam: niemand wist dat het over hem ging',
            'Een uitleg over hoe je zo’n lijst naloopt',
          ],
          answer: 'Een naam: niemand wist dat het over hem ging',
          why: 'Bij “iemand” kijkt iedereen naar een ander. Een reden of een bedankje is aardig, maar dan is er nog steeds niemand die begint. Een dag erbij helpt ook.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Wie, wat, wanneer',
          model: { id: 'speak.words.ask.question', after: 0 },
          teach: [
            'Een verzoek in één zin lukt als er drie dingen in zitten: wie, wat en wanneer.\n\n“Kunnen we eens naar de storingslijst kijken?” klinkt vriendelijk, maar niemand hoeft iets te doen. “Karin, vul jij de storingslijst van lijn 2 voor donderdag twaalf uur aan?” is net zo vriendelijk, en nu kan Karin ja of nee zeggen. Bij allebei weet je of de lijst er donderdag ligt.',
          ],
          why: [
            'Een open zin schuift het werk naar de ander: die moet nu raden of je iets vraagt, aan wie en voor wanneer. Raadt hij verkeerd, dan merken jullie dat pas als het te laat is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'refuse',
          title: 'Een nee dat je hoort',
          model: { id: 'speak.words.ask.refuse', after: 0 },
          teach: [
            'Ook een hoorbaar nee past in één zin: iets vriendelijks dat waar is, een duidelijk niet, en hooguit één reden. “Leuk dat je mij vraagt, maar ik doe dit niet, want vrijdag moet mijn rapport af.”\n\n“Dat wordt lastig” is voor jou een nee en voor de ander een misschien.\n\nWaarom één reden genoeg is en hoe je iets anders aanbiedt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”.',
          ],
          why: [
            'We denken dat een nee harder aankomt dan het doet. Dat bleek bij afgeslagen uitnodigingen onder vrienden en partners, vaak in bedachte situaties (Givi en Kirk, 2023). Dat is geen werk, maar ga wel na of je angst klopt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Projectleider Els vraagt of jij donderdag notulen maakt in een overleg waar je niet bij hoort.\n\nEerste poging: “Eh, ik moet even kijken, het is best druk.” Els hoort: misschien.\nTweede poging: “Daar ben ik niet voor.” Els hoort het nee, maar ook een deur die dichtslaat.\nDerde poging: “Goed dat je het op tijd vraagt. Ik maak de notulen niet, want donderdag loop ik mee met de avondploeg.”\n\nDaarna zeg je niets meer. Els knikt: “Dan vraag ik Peter.”',
          },
          ask: ['r1'],
        },
        {
          id: 'quiet',
          title: 'En dan stil',
          teach: [
            'Je hebt het gevraagd, of je hebt nee gezegd. Doe nu je mond dicht en tel tot drie.\n\nHet voelt alsof er nog iets bij moet: “…maar als het niet uitkomt, snap ik het hoor.” Met die paar woorden haal je je eigen zin weer weg. De ander was gewoon aan het nadenken.\n\nWat stilte verder kan doen, staat in “Stilte als instrument”, in de module over je stem.',
          ],
          why: [
            'Uit de praktijk, niet uit onderzoek: mensen reageren vaak op wat je het laatst zei. Is dat je verzoek, dan krijg je daar antwoord op. Is dat je excuus, dan praten jullie over je excuus.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'both',
          title: 'Eén keer vragen, één keer weigeren',
          teach: [
            'Zeg twee zinnen hardop, in één opname.\n\nEerst een verzoek: vraag een collega om iets wat je deze week nodig hebt. Wie, wat, wanneer. Tel daarna drie tellen in je hoofd.\n\nDan een nee: een andere collega vraagt of jij vrijdag zijn presentatie overneemt. Dat doe je niet. Eén zin, en weer drie tellen.',
          ],
          why: [
            'De stilte is het lastigste stuk, en die oefen je niet door erover te lezen. In je opname zie je of je hem liet staan of toch weer opvulde.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['thenQuiet', 'noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'player',
          title: 'Nee tegen een speler',
          teach: [
            'Nu een ronde Echte situaties. Eén keer over je team: een speler vraagt iets, en jouw antwoord is nee.\n\nBedenk eerst één vriendelijk ding dat waar is. Zeg het dan in één zin, en wees stil. Meer voorbereiding heb je niet nodig.',
          ],
          why: [
            'Bij een teamgenoot wil je ook gewoon aardig gevonden worden, en dan sluipt er snel een misschien in. In één zin is daar geen plek voor.',
          ],
          drill: { id: 'real', promptId: 'captain:c11' },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Zeg maar gewoon nee, dan weet ik dat ik verder moet zoeken.”',
      recall: [
        {
          q: 'Joost is teamleider van lijn 3. Van zijn lijn heb je vrijdagochtend om tien uur de omsteltijden nodig, voor een presentatie. Je wilt er zeker van zijn dat ze er dan liggen. Wat zeg je?',
          hint: 'Stel dat je Joost bent. Weet je na deze zin wat je op je lijstje zet?',
          options: [
            '“Joost, lukt het om deze week de omsteltijden van lijn 3 eens te laten klokken?”',
            '“Joost, laat jij de omsteltijden van lijn 3 klokken en stuur je ze vrijdag voor tien uur?”',
            '“Joost, ik moet vrijdag om tien uur cijfers van jullie lijn hebben. Kun je daar iets mee?”',
            '“Kan iemand van jullie de omsteltijden van lijn 3 voor vrijdag tien uur klokken?”',
          ],
          answer: '“Joost, laat jij de omsteltijden van lijn 3 klokken en stuur je ze vrijdag voor tien uur?”',
          why: 'Wie, wat en wanneer zitten erin. In de andere zinnen valt er steeds één weg: de tijd (“deze week eens”), het wat (“cijfers”) of het wie (“iemand”). “Iemand” is de drukste collega die er is: hij krijgt alles en komt aan niets toe.',
        },
        {
          q: 'Een collega vraagt of jij een extra workshop geeft. Na welke antwoorden weet hij dat je het niet doet? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat hij heel graag een ja wil horen. Bij welke antwoorden kan hij dat nog?',
          options: [
            '“Die workshop wordt lastig deze maand.”',
            '“Leuk idee, maar deze workshop geef ik niet.”',
            '“Ik weet nog niet of dat gaat lukken.”',
            '“Die neem ik er niet bij. Vraag het Sanne eens.”',
            '“Eigenlijk zit mijn week al behoorlijk vol.”',
          ],
          answers: ['“Leuk idee, maar deze workshop geef ik niet.”', '“Die neem ik er niet bij. Vraag het Sanne eens.”'],
          why: 'In deze twee zinnen staat wat je niet doet. “Lastig” en “behoorlijk vol” gaan over je agenda. Hij kan dan denken dat je het toch doet als hij het nog eens vraagt.',
        },
        {
          q: 'Je vraagt een planner of ze de orderlijst voor morgen negen uur stuurt. Ze kijkt naar haar scherm en zegt drie tellen niets. Je hebt die lijst echt om negen uur nodig. Wat doe je?',
          hint: 'Wat is zij in die drie tellen waarschijnlijk aan het doen?',
          options: [
            'Zeggen dat overmorgen ook nog kan, zodat ze ruimte heeft',
            'Nog eens uitleggen waar je de orderlijst voor nodig hebt',
            'Vragen of ze je wel gehoord heeft, want ze kijkt weg',
            'Even niets zeggen, tot zij zelf reageert op je vraag',
          ],
          answer: 'Even niets zeggen, tot zij zelf reageert op je vraag',
          why: 'Ze kijkt waarschijnlijk of het past. Bied je nu overmorgen aan, dan geef je je deadline weg voordat zij iets heeft gevraagd. Is het echt lang stil, vraag dan: “Lukt dat?”',
        },
        {
          q: 'Een collega vraagt een week van tevoren of jij vrijdag zijn rondleiding overneemt. Je zit vol, en je geeft ook niet graag rondleidingen. Welk nee is vriendelijk en ook waar?',
          hint: 'Leg elke zin naast wat je echt vindt. Klopt hij dan nog?',
          options: [
            '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
            '“Ik had het heel graag gedaan, maar ik neem hem niet over, want vrijdag zit ik vol.”',
            '“Vraag me de volgende keer gerust weer, maar ik neem hem niet over, want ik zit vol.”',
            '“Vrijdag zit ik vol, dus ik neem hem niet over, en rondleidingen zijn niets voor mij.”',
          ],
          answer: '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
          why: 'Hij was er vroeg bij, dus dat mag je zeggen. “Ik had het heel graag gedaan” klinkt warm, maar het is niet waar, en dan vraagt hij het je weer. Dat rondleidingen niets voor je zijn is eerlijk, maar het is een tweede reden en er zit niets vriendelijks bij.',
        },
        {
          q: 'Jij maakt als captain de opstelling. Een speler wil een maand niet trainen, maar wel elke wedstrijd spelen. Dat kan bij jullie niet. Wat is het beste antwoord in één zin?',
          kind: 'best',
          hint: 'Stel dat hij jouw zin vanavond aan een teamgenoot navertelt. Wat zegt hij dan?',
          options: [
            '“Lastig, kom je anders om de week, dan kijken we het even aan?”',
            '“Ik snap het wel, maar de anderen vinden dat niet eerlijk, denk ik.”',
            '“Ik heb je er graag bij, maar wie een maand niet traint, stel ik niet op.”',
            '“Nee, dat gaat niet, want wie niet meetraint, speelt bij ons ook niet mee.”',
          ],
          answer: '“Ik heb je er graag bij, maar wie een maand niet traint, stel ik niet op.”',
          close: '“Nee, dat gaat niet, want wie niet meetraint, speelt bij ons ook niet mee.”',
          why: 'Twee antwoorden zijn een duidelijk nee. In het beste hoort hij ook dat je hem erbij wilt hebben, dus de kans is groter dat hij blijft. Het korte nee past als hij blijft aandringen. Met “de anderen vinden” schuif je jouw besluit af op het team.',
        },
      ],
      practice: [
        {
          q: 'Je vraagt of weigert iets en plakt er nog een zinnetje achter. Wat richt elk zinnetje aan?',
          kind: 'match',
          hint: 'Bedenk per zinnetje wat de ander er nu mee kan doen wat eerst niet kon.',
          pairs: [
            ['“…als het je uitkomt, hoor.”', 'Je deadline is weg'],
            ['“…sorry dat ik zo moeilijk doe.”', 'Een gewoon nee wordt een fout van jou'],
            ['“…want ik moet ook nog naar Breda, en mijn laptop is traag.”', 'De ander kan je redenen gaan oplossen'],
          ],
          why: 'Elk zinnetje is aardig bedoeld en haalt toch iets weg van wat je net zei. Stil zijn kost minder moeite en houdt je zin heel.',
        },
      ],
      situation: {
        scene: 'Vrijdagmiddag. De kwaliteitsmanager van je klant vraagt of jij maandag om zeven uur de introductie voor drie nieuwe operators geeft. Dat hoort niet bij je opdracht, en maandag ben je bij een andere klant.',
        ask: 'Zeg nee in één zin. Vraag haar daarna in één zin om de afkeurcijfers van deze week, die jij dinsdag nodig hebt.',
        model: 'Mooi dat je ze goed wilt laten starten, maar ik geef die introductie niet, want maandag zit ik bij een andere klant. (stil) Ik heb ook een vraag aan jou: stuur jij me de afkeurcijfers van deze week voor dinsdag negen uur? (stil)',
        rubric: [
          'In je nee zit “niet” of “nee”, met hooguit één reden',
          'In je vraag zitten wie, wat en wanneer',
          'Na beide zinnen ben je stil, zonder excuus',
        ],
      },
      sayIt: 'Bedenk een verzoek dat je deze week kreeg en liever had geweigerd. Zeg het nee alsnog hardop, in één zin, en tel dan tot drie.',
      terms: [
        { term: 'verzoek in één zin', def: 'Een vraag waarin je hoort wie het doet, wat hij doet en wanneer het klaar is.' },
        { term: 'hoorbaar nee', def: 'Een zin waarin staat wat je niet doet, zodat de ander geen misschien kan horen.' },
      ],
    },
    {
      id: 'speak.words.hold',
      gist: 'Dringt iemand aan, erken dan wat hij zegt en herhaal je grens; verander alleen van antwoord als er iets nieuws is.',
      title: 'Blijven staan',
      pre: [
        {
          q: 'Een collega vroeg je om hulp en je hebt vriendelijk nee gezegd. Even later vraagt hij het weer, zonder iets nieuws. Je wilt bij je nee blijven en geen ruzie krijgen. Wat doe je?',
          hint: 'Bedenk bij elke optie wat hij daarna zou kunnen terugzeggen.',
          options: [
            'Een nieuwe reden geven, zodat hij ziet dat het echt niet kan',
            'Je nee herhalen, in andere woorden en op dezelfde toon',
            'Een klein stukje toegeven, zodat het tussen jullie goed blijft',
            'Je nee steviger zeggen, zodat hij merkt dat je het meent',
          ],
          answer: 'Je nee herhalen, in andere woorden en op dezelfde toon',
          why: 'Er is niets veranderd, dus je antwoord ook niet. Een nieuwe reden is een nieuw punt om over te praten, en een klein stukje toegeven leert hem dat nog eens vragen helpt.',
        },
      ],
      parts: [
        {
          id: 'repeat',
          title: 'Erken, herhaal, stop',
          model: { id: 'speak.words.hold.repeat', after: 0 },
          teach: [
            'Iemand dringt aan. Dan doe je drie dingen. Je erkent één ding dat hij zegt: “Ik hoor dat je ermee zit.” Je herhaalt je grens in andere woorden: “Deze maand komt er bij mij niets bij.” En je stopt.\n\nErkennen is niet hetzelfde als toegeven. Je laat merken dat het is aangekomen.\n\nGeef geen nieuwe reden. En let op je toon: die blijft net zo vriendelijk als de eerste keer. Dit is ervaring uit de praktijk, geen getest recept.',
          ],
          why: [
            'Een tweede nee is vervelender om te zeggen dan het eerste. In onderzoek zeiden mensen die een keer hadden geweigerd, daarna vaker ja op een nieuw verzoek dan de vrager dacht (Newark, Flynn en Bohns, 2014).',
          ],
          whyMore: [
            'De onderzoekers denken dat het door dat ongemak komt: iemand twee keer teleurstellen voelt slecht. Het ging om mensen die hulp vroegen, niet om een baas die werk verdeelt. Weet je dat het ongemak komt, dan hoef je er niet naar te luisteren.',
          ],
          ask: ['r0'],
        },
        {
          id: 'choose',
          title: 'Blijven, ruilen of aanpassen',
          model: { id: 'speak.words.hold.choose', after: 0 },
          teach: [
            'Blijven staan is niet altijd goed. Vraag jezelf af: hoor ik iets nieuws, of hetzelfde met meer druk?\n\nHetzelfde met meer druk, zoals een compliment, “toe nou” of “iedereen doet het”: blijf staan.\nEr kan iets anders weg of schuiven: ruil.\nEr komt een nieuw feit bij waardoor je reden of je plan niet meer klopt: pas je antwoord aan.\n\nHoe je een ruil opbouwt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”. Hier gaat het om de keuze.',
          ],
          why: [
            'Wie nooit van antwoord verandert, luistert niet. Wie bij elke zucht verandert, heeft geen grens. Het verschil zit in wat de ander erbij zegt, niet in hoe hard hij het zegt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shift',
          title: 'Voorbeeld: Marco wil twee uur',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Vrijdag om tien uur geef je een workshop van vier uur aan de ploeg van Marco. Hij vraagt of het in twee uur kan. Je zegt vriendelijk nee: in twee uur vinden jullie wel oorzaken, maar geen oplossing.\n\nMarco dringt aan: “Vier uur is wel echt lang, hoor.” En even later: “O ja, om twaalf uur gaat de lijn weer draaien. Dan moet de halve ploeg terug naar de machine.”',
            ask: 'Welke van zijn twee zinnen verandert je antwoord, en wat zeg je dan?',
            reveal: '“Echt lang” is dezelfde vraag met meer druk. Daar blijf je staan. De lijn die om twaalf uur draait, is nieuw: de halve ploeg is er dan niet meer.\n\nZeg hardop dat je van antwoord verandert, en waardoor: “Dat wist ik niet. Dan doen we vrijdag twee uur voor de oorzaken en dinsdag twee uur voor de oplossing.”\n\nJe grens was de tijd die het werk nodig heeft. Die vier uur blijven staan. Alleen het rooster verandert.',
          },
          ask: ['r2'],
        },
        {
          id: 'manager',
          title: 'Je manager vraagt het twee keer',
          teach: [
            'Nu hardop. Je hebt drie klanten en je week zit vol. Je hebt vooraf besloten: er komt deze maand geen klant bij.\n\nJe manager zegt iets, en jij antwoordt. Dan zegt hij nog iets, en jij antwoordt weer. Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik was te snel. Het past niet, dus ik doe het niet.” Ook dat is blijven staan.',
          ],
          why: [
            'In je hoofd klinkt een tweede nee tegen je manager al snel brutaal. Zeg je hem hardop, dan hoor je dat hij ook rustig kan klinken. Dat wil je weten voordat het echt is.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Ik heb een mooie klant voor je: een bakkerij die vastloopt in de planning. Ik dacht meteen aan jou. Doe jij die erbij?',
              'Het is maar één dag per week, hoor. En ik heb al gezegd dat er maandag iemand langskomt.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'third',
          title: 'En de derde keer?',
          teach: [
            'Vraagt hij het een derde keer, dan helpt herhalen vaak niet meer. Misschien zit er iets achter. Vraag ernaar: “Je vraagt het nu voor de derde keer. Wat gebeurt er als het niet lukt?”\n\nKijk daarna wie erover beslist. Je manager gaat over je uren, dus leg de keuze bij hem: “Vier klanten krijg ik niet goed gedaan. Welke van de drie draag ik dan over?”\n\nHij mag dus kiezen. Jouw grens is dat je niet doet alsof alles past.',
          ],
          why: [
            'Uit de praktijk, niet uit onderzoek: wie blijft vragen, heeft soms een zorg die hij nog niet noemde. Zolang jij die niet kent, praat hij over zijn probleem en jij over je agenda.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat managers zeggen: “Zeg liever nu dat het niet past dan over drie weken dat het niet af is.”',
      recall: [
        {
          q: 'Een collega wil dat je woensdag aan zijn offerte meewerkt. Je zei al nee. Hij zegt: “Kom op, het is zo gedaan, en jij bent er zo goed in.” Je wilt bij je nee blijven en de sfeer goed houden. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Kijk bij elke zin wat hij nu nog kan voorstellen.',
          options: [
            '“Woensdag ben ik de hele dag in de fabriek, en mijn laptop doet het ook niet goed.”',
            '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
            '“Oké, stuur hem maar door, dan kijk ik er woensdag tussendoor wel even naar.”',
            '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
          ],
          answer: '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
          close: '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
          why: 'Je neemt het compliment aan en je grens blijft hetzelfde. “Ik heb net gezegd” is ook een duidelijk nee, maar klinkt als een standje; dat past pas als hij echt niet ophoudt. Met de fabriek en de laptop geef je hem twee dingen om op te lossen: “Dan mag je mijn laptop wel lenen.”',
        },
        {
          q: 'Je geeft in april geen extra workshop, want dan moet het rapport voor je klant af. Je collega dringt aan. Koppel wat hij zegt aan wat jij doet.',
          kind: 'match',
          hint: 'Vraag je bij elke zin af of het rapport in april nog steeds in de weg zit.',
          pairs: [
            ['“Toe nou, bij jou zijn ze altijd zo enthousiast.”', 'Je blijft bij je nee'],
            ['“En als Lisa twee hoofdstukken van je overneemt?”', 'Je praat over een ruil'],
            ['“Je klant heeft net gebeld: het rapport mag in juni.”', 'Je past je antwoord aan'],
          ],
          why: 'Een compliment verandert niets aan april. Neemt Lisa werk over, dan schuift er iets en kun je praten. Schuift het rapport naar juni, dan is je reden weg.',
        },
        {
          q: 'Je zei nee tegen een extra analyse, want data verzamelen kost twee dagen. Je collega bleef het vragen. Nu blijkt de data er al te zijn, dus je doet het. Hij mag niet denken dat aandringen helpt. Wat zeg je?',
          hint: 'Wat leert hij van jouw zin voor de volgende keer dat jij nee zegt?',
          options: [
            '“De data is er al, dat wist ik niet. Dan doe ik het.”',
            '“Ik heb er nog eens over nagedacht. Goed, ik doe het.”',
            '“Oké, je had gelijk. Sorry dat ik eerst nee zei.”',
            '“Goed, ik doe het. Maar dit is echt de laatste keer.”',
          ],
          answer: '“De data is er al, dat wist ik niet. Dan doe ik het.”',
          why: 'Hij hoort dat een feit je antwoord veranderde. Zeg je dat je er nog eens over nadacht, dan lijkt het of zijn vragen hielp. Ook met “de laatste keer” gaf je toe zonder reden. En sorry hoeft niet: je eerste nee klopte met wat je toen wist.',
        },
        {
          q: 'Je manager wil dat je een extra klant aanneemt. Je zei nee, want je week zit vol. Hij zegt: “Maar ik heb die klant beloofd dat er maandag iemand langskomt.” Wat verandert dat aan je nee?',
          hint: 'Je reden was een volle week. Wat doet zijn zin met die reden?',
          options: [
            'Veel: de klant heeft een belofte gekregen, en die gaat voor',
            'Veel: hij is mijn manager, dus het besluit is al genomen',
            'Weinig: mijn week blijft vol, maar ik denk mee over wie kan',
            'Weinig: hij heeft het zelf beloofd, dus hij lost het maar op',
          ],
          answer: 'Weinig: mijn week blijft vol, maar ik denk mee over wie kan',
          why: 'Hij beloofde dat er iemand komt, niet dat jij komt. Je week is nog even vol, dus je reden geldt nog. Hij zit wel met een probleem. Vraag dus: “Zullen we kijken wie er maandag kan gaan?” Zo help je hem en blijft je nee staan.',
        },
        {
          q: 'Je hebt drie klanten en je week zit vol. Je manager, die je werk verdeelt, wil er een bakkerij bij. Je zei al twee keer vriendelijk nee. Nu zegt hij: “Ik heb hier niemand anders voor.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Bedenk bij elk antwoord wat jullie daarna tegen elkaar zouden zeggen.',
          options: [
            '“Ik heb het nu twee keer uitgelegd. Vraag het alsjeblieft aan een collega met meer ruimte.”',
            '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
            '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
            '“Goed, dan doe ik het. Ik kijk in het weekend wel hoe ik de andere drie klanten op tijd red.”',
          ],
          answer: '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
          close: '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
          why: 'Hij verdeelt je werk, dus laat hem kiezen wat er blijft liggen. Zo ziet hij wat de bakkerij kost. Vriendelijk nee zeggen was goed toen hij het de tweede keer vroeg, maar nu zeggen jullie steeds hetzelfde. Werk je het weekend door, dan ziet hij niet dat het niet past.',
        },
      ],
      practice: [
        {
          q: 'Een collega vraagt of je zijn klus overneemt. Dat doe je niet. Hij vraagt het nog twee keer, zonder dat er iets nieuws bij komt. In welke volgorde geef je deze antwoorden?',
          kind: 'order',
          hint: 'Hoor in elke zin hoe vaak hij het al gevraagd heeft.',
          items: [
            '“Leuk dat je mij vraagt, maar ik doe dit niet.”',
            '“Ik snap dat het vervelend is. Ik neem het er niet bij.”',
            '“Je komt er steeds op terug. Wat gebeurt er als het niet lukt?”',
          ],
          why: 'De eerste keer zeg je gewoon nee. De tweede keer laat je merken dat je hem begrijpt, en je antwoord blijft hetzelfde. Vraagt hij het weer, dan zoek je uit wat erachter zit. Begin je met die vraag, dan denkt hij dat je nog ja kunt zeggen.',
        },
      ],
      situation: {
        scene: 'De productieleider van je klant wil dat je donderdag de resultaten van de proef laat zien. De meting loopt tot en met maandag, dus jij zei: dinsdag. Hij zegt: “Kom op, een tussenstand is ook goed. En donderdag is de directeur er toevallig.”',
        ask: 'Is dit druk of iets nieuws? Kies of je blijft staan, ruilt of aanpast, en zeg het hardop.',
        model: 'Fijn dat de directeur er is, dat wil ik ook gebruiken. De resultaten geef ik dinsdag, want de meting loopt tot en met maandag. Donderdag kan ik wel in vijf minuten laten zien wat we meten en waarom. Zet jij me op de agenda?',
        rubric: [
          'Je erkent dat het moment met de directeur iets waard is',
          'Je grens blijft staan: geen resultaten voordat de meting klaar is',
          'Je biedt iets aan wat donderdag wel eerlijk kan',
        ],
      },
      sayIt: 'Denk aan de laatste keer dat je na aandringen toch ja zei. Zeg je tweede nee nu hardop: erken, herhaal in andere woorden, en stop.',
      terms: [
        { term: 'erkennen', def: 'Hardop laten merken dat je hoorde wat de ander zegt, zonder dat je toegeeft.' },
        { term: 'grens', def: 'Wat jij wel en niet doet. Je hoeft hem niet te bewijzen, wel duidelijk te zeggen.' },
        { term: 'nieuw feit', def: 'Informatie waardoor je reden of je plan niet meer klopt. Een compliment is dat niet.' },
      ],
    },
    {
      id: 'speak.words.rank',
      gist: 'Houd de boodschap voor iedereen even duidelijk, en pas de plek, de tijd en je toon aan de persoon aan.',
      title: 'Captain van je vrienden',
      pre: [
        {
          q: 'Je bent captain, en een goede vriend begint zondag op de bank. Het team let op of je vrienden voortrekt. Wat moet bij hem hetzelfde gaan als bij de andere spelers?',
          hint: 'Stel dat twee spelers later naast elkaar leggen hoe het ging. Welk verschil is dan niet eerlijk?',
          options: [
            'De plek waar je het vertelt en de tijd die je neemt',
            'De toon waarop je praat en hoe je hem aanspreekt',
            'De reden die je noemt en hoe uitgebreid je die vertelt',
            'De boodschap die je geeft en hoe duidelijk die is',
          ],
          answer: 'De boodschap die je geeft en hoe duidelijk die is',
          why: 'Hoort een vriend een zachtere boodschap, dan denkt hij dat er nog iets te regelen valt, en ziet het team een andere captain. De plek, de tijd en je toon pas je aan de persoon aan. Ook de reden mag verschillen, als ze maar eerlijk is: elke speler zit om iets anders op de bank.',
        },
      ],
      parts: [
        {
          id: 'friend',
          title: 'Je vriend op de bank',
          model: { id: 'speak.words.rank.friend', after: 0 },
          teach: [
            'Je vriend hoort twee mensen tegelijk: de captain en zijn maat. De boodschap is voor hem even duidelijk als voor ieder ander. De rest pas je aan: de plek, de tijd die je neemt, hoe je hem aanspreekt.\n\nDus voor zondag, onder vier ogen, en met het besluit in je eerste zin: “Bas, je begint zondag op de bank. Ik wilde dat je het van mij hoorde.”\n\nVraagt hij waarom? Geef dan één eerlijke reden. En begin niet met tien minuten over iets anders: hij merkt het toch.',
          ],
          why: [
            'Maak je de boodschap zachter omdat hij je vriend is, dan denkt hij dat er nog iets te regelen valt. En het team ziet dat vrienden een andere captain krijgen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'above',
          title: 'Iemand die boven je staat',
          teach: [
            'Bij het bestuur van de club beslis jij niet: je vraagt. Waardeer iets wat waar is, en zeg dan als gelijke wat je nodig hebt. “Dank dat je de velden elk jaar rond krijgt. Wij willen op donderdag trainen. Kan dat vanaf februari?”\n\nZeg niet: “Jij weet het vast beter.” Dan is je vraag al kleiner voordat hij hem hoort.\n\nBen je het oneens met iemand boven je? Daarover gaat in Projecten de les “Het oneens zijn met iemand die hoger staat”.',
          ],
          why: [
            'Hoe stevig je moet zijn, hangt af van de situatie. Mensen die vonden dat hun manager dat goed aanvoelde, vonden hem ook effectiever (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'indirect',
          title: 'Als iemand het anders zegt',
          teach: [
            'Sommige mensen zeggen nee met een omweg. “Zondag wordt misschien lastig” kan dan gewoon nee zijn.\n\nWie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, kan de hint missen. Dan denken jullie allebei dat het duidelijk was.',
            'Wees dus zacht in de vorm en helder in de kern, onder vier ogen. En controleer twee dingen.\n\nWat hij bedoelt: “Begrijp ik goed dat je zondag niet kunt?”\nHoe jij overkwam: “Klonk dat strenger dan ik bedoelde?”\n\nBij een klant of collega werkt het net zo.',
          ],
          why: [
            'Bij Amerikanen, vooral MBA-studenten, hing het van de plek af: op het werk letten ze minder op hints dan daarbuiten. Bij Koreanen en Chinezen was dat verschil er niet (Sanchez-Burks en collega’s, 2003). Over jouw teamgenoot zegt zo’n gemiddelde weinig.',
            'Je kunt aan iemands achtergrond niet zien hoe hij praat. Eén korte vraag vertelt je meer dan een regel over een land.',
          ],
          ask: ['r2'],
        },
        {
          id: 'bas',
          title: 'Zeg het tegen je vriend',
          teach: [
            'Nu hardop. Je hebt besloten: je vriend Bas begint zondag op de bank. Hij weet het nog niet, en jullie lopen samen naar de fietsen.\n\nGeef het besluit in je eerste zin. Hij reageert, en jij antwoordt nog een keer. Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik had het meteen moeten zeggen: je begint op de bank.”',
          ],
          why: [
            'Bij een vriend gebruikt de ander geen argument, maar jullie band. Dat raakt je meer dan een goede reden. Heb je het één keer hardop geoefend, dan herken je dat moment.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Hé, captain! Zondag tegen de koploper, ik heb er zo’n zin in. Ik begin gewoon, toch?',
              'We zijn al tien jaar vrienden, hè. Jij weet hoe graag ik zondag wil beginnen.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'repair',
          title: 'Als je te hard was',
          teach: [
            'Soms schoot je echt uit. Weet je het niet zeker, vraag het dan eerst na. Vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWeet je het wel zeker? Herstellen doe je zo: zeg sorry en wat je deed, zonder “maar”, en wat je de volgende keer anders doet. Je sorry gaat over de toon. Het besluit blijft staan.',
          ],
          why: [
            'In een onderzoek beoordeelden mensen geschreven excuses van een verzonnen sollicitant. Het zwaarst telde dat hij zijn fout toegaf, daarna dat hij aanbood het goed te maken (Lewicki en collega’s, 2016). Excuses die je hardop zegt, zijn daar niet getest.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Na een verloren wedstrijd zeg je in de kleedkamer tegen Daan: “Jij loopt er ook altijd de kantjes van af.” Het wordt stil. Dinsdag traint hij mee, maar hij zegt niets tegen je.\n\nJe vindt nog steeds dat hij in de tweede helft drie keer bleef staan toen jullie de bal kwijt waren.',
            ask: 'Wat zeg je tegen Daan? En wat laat je weg?',
            reveal: 'Je pakt hem even apart: “Daan, zondag viel ik tegen je uit waar iedereen bij was. Dat had ik niet moeten doen, sorry. De volgende keer kom ik eerst naar jou toe.”\n\nDan ben je stil. Hij mag er iets van vinden.\n\nWat je weglaat: “maar je liep ook niet terug”. Dat punt klopt misschien, en je mag het maken, alleen niet in dezelfde adem. Vraag het later: “Mag ik nog iets zeggen over de tweede helft?”',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat teamgenoten zeggen: “Ik baalde, maar ik had het liever van jou dan van het lijstje aan de muur.”',
      recall: [
        {
          q: 'Zaterdagmiddag appt Bas, je vriend: “Speel ik morgen vanaf het begin?” Je hebt besloten dat hij op de bank begint. Wat stuur je terug?',
          hint: 'Wat weet Bas na jouw bericht, en waar rekent hij vanavond nog op?',
          options: [
            '“Dat hoor je morgen in de kleedkamer, net als de rest van het team.”',
            '“Je begint op de bank. Ik bel je zo even, dan leg ik uit waarom.”',
            '“Ik had je graag laten beginnen, maar het liep dit keer wat anders.”',
            '“Waarschijnlijk niet, maar er kan nog veel gebeuren, dus wees er wel.”',
          ],
          answer: '“Je begint op de bank. Ik bel je zo even, dan leg ik uit waarom.”',
          why: 'Hij vraagt het en jij weet het al, dus hij krijgt het antwoord. “Net als de rest” klinkt eerlijk, maar dan laat je hem wachten op iets wat vaststaat. “Waarschijnlijk niet” geeft hem hoop die er niet is.',
        },
        {
          q: 'Je wilt iets vragen aan een bestuurslid dat de trainingstijden regelt. Welke zinnen waarderen hem zonder dat je jezelf eronder zet? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kijk bij elke zin over wie van jullie twee hij eigenlijk gaat.',
          options: [
            '“Dank dat je de tijden weer voor augustus rond had.”',
            '“Sorry dat ik je lastigval, jij hebt wel wat beters te doen.”',
            '“Door jouw rooster kon ik iedereen op tijd inlichten.”',
            '“Ik ben maar captain, dus jij weet het vast beter.”',
            '“Vorig jaar heb je snel een veld voor ons geregeld. Dat hielp.”',
          ],
          answers: ['“Dank dat je de tijden weer voor augustus rond had.”', '“Door jouw rooster kon ik iedereen op tijd inlichten.”', '“Vorig jaar heb je snel een veld voor ons geregeld. Dat hielp.”'],
          why: 'Deze drie noemen iets wat hij echt deed. De andere twee gaan over jou, en maken je vraag alvast onbelangrijk. Beleefd klinkt dat wel, maar hij heeft er niets aan.',
        },
        {
          q: 'Je vraagt een nieuwe teamgenoot voor de bardienst van zaterdag. Hij kijkt weg: “Ik zal zien wat ik kan doen.” Je weet dat hij zelden rechtstreeks nee zegt. De lijst moet nu af. Hoe krijg je een eerlijk antwoord?',
          hint: 'Er zijn twee dingen die hij kan bedoelen. Na welke zin weet je welk van de twee het is?',
          options: [
            '“Komt zaterdag slecht uit? Dan zoek ik een andere dag voor je.”',
            '“Denk er rustig over na. Morgen hoor ik wel wat het wordt.”',
            '“Is dat nou een ja of een nee? Je mag het hier gewoon zeggen.”',
            '“Geen probleem hoor, dan vraag ik zaterdag wel iemand anders.”',
          ],
          answer: '“Komt zaterdag slecht uit? Dan zoek ik een andere dag voor je.”',
          why: 'Jij maakt nee zeggen makkelijk: hij hoeft alleen te knikken. Om ja of nee vragen werkt bij iemand die zelf rechtstreeks praat; hij kan er boosheid in horen. Bedenktijd past als de lijst kan wachten. En met een ander vragen beslis je voor hem.',
        },
        {
          q: 'Je bent captain en hebt besloten dat je vriend Bas zondag op de bank begint. Hij zegt: “We zijn al tien jaar vrienden. Dan kun je mij toch wel laten beginnen?” Wat is het beste antwoord op allebei: de wedstrijd én jullie vriendschap?',
          kind: 'best',
          hint: 'Lees elk antwoord alsof jij Bas bent. Wat hoor je over zondag, en wat over jullie twee?',
          options: [
            '“Dit heeft niets met vriendschap te maken. Ik ben nu de captain, en dit is het besluit.”',
            '“Je hebt gelijk, het voelt voor mij ook niet goed. Ik kijk nog even wat ik kan schuiven.”',
            '“Juist daarom hoor je het van mij, en niet pas zondag. Je begint op de bank, en dat blijft zo.”',
            '“Ik snap dat je baalt, dat zou ik ook doen. Mijn besluit blijft staan: je begint op de bank.”',
          ],
          answer: '“Juist daarom hoor je het van mij, en niet pas zondag. Je begint op de bank, en dat blijft zo.”',
          close: '“Ik snap dat je baalt, dat zou ik ook doen. Mijn besluit blijft staan: je begint op de bank.”',
          why: 'Bas vraagt ook of jullie vriendschap nog telt. Het beste antwoord zegt van wel: juist omdat hij je vriend is, vertel je het hem zelf en op tijd. Je besluit blijft staan. Zeggen dat je snapt dat hij baalt is ook goed, maar dat kun je tegen elke speler zeggen.',
        },
        {
          q: 'Misschien was je op het veld te hard tegen een teamgenoot, maar je weet het niet zeker. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Welke stap heeft geen zin zolang je een andere nog niet hebt gedaan?',
          items: [
            'Vragen hoe het bij hem aankwam',
            'Erkennen wat hij vertelt, zonder “maar”',
            'Zeggen wat je de volgende keer anders doet',
          ],
          why: 'Misschien viel het mee, dus vraag het eerst. Dan erken je wat hij zegt, en pas daarna weet je wat je de volgende keer anders moet doen.',
        },
      ],
      practice: [
        {
          q: 'Je snauwde tegen een teamgenoot, omdat hij de shirts was vergeten te wassen. Wassen is zijn taak, en morgen spelen jullie erin. Je wilt je snauw goedmaken, en de shirts moeten schoon zijn. Wat zeg je?',
          hint: 'Je hebt twee dingen te regelen: hoe je deed en wat er morgen nodig is. Kijk of ze allebei heel blijven.',
          options: [
            '“Sorry dat ik snauwde, maar morgen hebben we die shirts echt nodig.”',
            '“Sorry, dat snauwen was niet oké. Ik was de shirts vanavond zelf wel.”',
            '“Sorry, dat snauwen was niet oké. Over de shirts hebben we het later wel.”',
            '“Sorry, dat snauwen was niet oké. Wil jij de shirts nog wassen voor morgen?”',
          ],
          answer: '“Sorry, dat snauwen was niet oké. Wil jij de shirts nog wassen voor morgen?”',
          why: 'Je sorry gaat over je toon, en je vraag blijft staan. Na “maar” hoort hij je sorry niet meer. Later praten past bij kritiek die kan wachten; deze shirts moeten vanavond in de was. Neem je het over uit spijt, dan geef je ook zijn taak weg.',
        },
      ],
      situation: {
        scene: 'Je vriend Joris vraagt in de groepsapp of hij zondag de penalty’s neemt. Jij hebt Sam gekozen. Vorige week viel je op het veld ook nog tegen Joris uit, en daar hebben jullie het niet over gehad. Je belt hem.',
        ask: 'Wat zeg je? Geef het besluit, en maak goed wat je nog moet goedmaken.',
        model: 'Joris, ik bel je liever dan dat ik het in de app zet. Sam neemt zondag de penalty’s. (stil) En nog iets anders. Vorige week viel ik tegen je uit op het veld. Dat had ik niet moeten doen, sorry. De volgende keer zeg ik het na afloop, als we met z’n tweeën zijn. (stil)',
        rubric: [
          'Het besluit over de penalty’s staat in je eerste zinnen, zonder misschien',
          'Je zegt wat je vorige week deed, zonder “maar”',
          'Je haalt de twee dingen uit elkaar: sorry voor je toon, niet voor je besluit',
        ],
      },
      sayIt: 'Zeg één besluit twee keer hardop: tegen een vriend in je team en tegen iemand die je amper kent. Wat bleef gelijk, en wat werd anders?',
      terms: [
        { term: 'kern', def: 'Het besluit of de vraag zelf. Die blijft voor iedereen even duidelijk.' },
        { term: 'vorm', def: 'Alles eromheen: de plek, de tijd, je toon. Die pas je aan de persoon aan.' },
        { term: 'herstellen', def: 'Zeggen wat je verkeerd deed en wat je anders gaat doen, zonder je besluit terug te nemen.' },
      ],
    },
    // ---- hedges ----
    {
      id: 'speak.words.spot',
      gist: 'Een voorbehoud, kleinmaker, aanhangvraag of onnodige sorry kan je boodschap kleiner maken. Eerst leer je ze horen.',
      title: 'Wat je zin kleiner maakt',
      pre: [
        {
          q: 'Je begint in een overleg met: “Sorry, misschien een domme vraag, maar…” Wat doet dat met wat daarna komt?',
          hint: 'Stel je voor dat een ander zo begint. Wat verwacht je dan van zijn vraag?',
          options: ['Luisteraars letten extra op, dus het weegt zwaarder', 'Het klinkt minder belangrijk nog voor het gezegd is', 'Niets, want luisteraars horen zulke woorden niet', 'Het wordt helderder, want je kondigt een vraag aan'],
          answer: 'Het klinkt minder belangrijk nog voor het gezegd is',
          why: 'Je zegt er vooraf bij dat het weinig voorstelt. De luisteraar krijgt dat oordeel mee voordat hij je vraag hoort.',
        },
      ],
      parts: [
        {
          id: 'reason',
          title: 'Waarom we afzwakken',
          teach: [
            'Een klein woord in je zin beschermt jou. Blijkt je idee niet te kloppen, dan had je ‘misschien’ gezegd. En het klinkt niet opdringerig.\n\nDe luisteraar krijgt iets anders: hij weet niet hoe zeker je bent en hoe zwaar hij je punt moet nemen. In een Engelstalig onderzoek met een nagespeelde rechtszaak kwamen sprekers met weinig voorbehouden en haperingen het meest gezaghebbend over (Hosman en Wright, 1987). Een overleg op je werk is iets anders, dus zie het als aanwijzing.',
          ],
          why: ['Je luisteraar kan niet in je hoofd kijken. Aan je woorden leest hij af hoeveel gewicht je punt verdient.'],
          ask: ['r0'],
        },
        {
          id: 'kinds',
          title: 'Vier soorten',
          model: { id: 'speak.words.spot.kinds', after: 0 },
          teach: [
            'Vier soorten om te herkennen:\n\n- Voorbehoud: ‘misschien’, ‘volgens mij’, ‘eigenlijk’.\n- Kleinmaker: ‘even’, ‘een beetje’, ‘een ideetje’.\n- Aanhangvraag: ‘toch?’ of ‘of niet?’ achter je eigen punt.\n- Onnodige sorry: excuses terwijl je niets verkeerd deed.\n\nNiet elk geval stoort. Het gaat erom of je boodschap er kleiner van wordt.',
          ],
          why: ['Met een naam per soort hoor je wat je doet. Zonder naam klinkt het als gewoon praten en glipt het erdoor.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'hear',
          title: 'Hoor ze in één zin',
          example: {
            kind: 'worked',
            text: 'Je begeleidt een verbeterteam. Noor wil iets zeggen over het wachten op de heftruck:\n\n“Sorry, ik wil even iets kleins zeggen. Volgens mij staan we best vaak te wachten op de heftruck, of niet?”\n\nTel mee: een sorry, een kleinmaker (‘even iets kleins’), een voorbehoud (‘volgens mij’) en een aanhangvraag (‘of niet?’). Wat overblijft is haar punt: “We staan vaak te wachten op de heftruck.” Dat is korter, en het klinkt als iets om op te pakken.',
          },
          ask: ['r2'],
        },
        {
          id: 'read',
          title: 'Lees met en zonder',
          teach: [
            'Lees beide versies hardop. De eerste zoals je het snel zou zeggen, de tweede met een korte stilte tussen de zinnen.\n\nLuister daarna terug naar versie twee. Zakt je stem aan het eind van elke zin, of gaat ze omhoog alsof je toestemming vraagt? Meer daarover: Hoe je het zegt, les “Zinseinden”.',
          ],
          why: ['Op papier zie je de woorden, maar pas hardop hoor je wat ze met je stem doen. Daarom vergelijk je twee versies van hetzelfde punt.'],
          voice: {
            kind: 'read',
            text: 'Versie één. | Sorry, misschien een domme vraag, maar kunnen we de storingen even een beetje bijhouden, of niet? | Versie twee. | Ik wil de storingen bijhouden. | Ik stel voor dat we maandag beginnen.',
            seconds: 45,
            measure: ['pauses', 'pace', 'endings'],
            check: ['heardBack', 'fallEnd'],
            compare: 'none',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je hoort: “Het was maar een ideetje, hoor.”',
      recall: [
        {
          q: 'Een collega zegt bij de koffie: “Volgens mij moeten we misschien een beetje naar die wachttijd kijken, denk ik.” Wat is het risico?',
          hint: 'Stel dat jij moet kiezen wat je vandaag oppakt. Wat heb je aan deze zin?',
          options: ['Je weet niet hoe serieus het is en laat het liggen', 'Je denkt dat hij al bezig is met de wachttijd', 'Je hoort er kritiek op jouw werk in en verdedigt je', 'Je denkt dat het haast heeft en laat je werk vallen'],
          answer: 'Je weet niet hoe serieus het is en laat het liggen',
          why: 'Vier afzwakkers in één zin: je hoort niet of dit haast heeft of een losse gedachte is. Dan blijft het liggen, en dat wilde hij niet. Nog één “misschien” erbij en het is een weerbericht.',
        },
        {
          q: 'Vier zinnen, elk op een andere manier zwakker gemaakt. Welke manier zit in welke zin?',
          kind: 'match',
          hint: 'Vraag per zin wat de spreker daarmee probeert te voorkomen of te krijgen.',
          pairs: [
            ['“Het zou kunnen dat de lijn uitloopt.”', 'Voorbehoud: je houdt een slag om de arm'],
            ['“Mag ik iets kleins zeggen?”', 'Kleinmaker: je maakt je punt klein'],
            ['“We starten vrijdag, hè?”', 'Aanhangvraag: je vraagt achteraf om een ja'],
            ['“Sorry, ik heb hier de cijfers.”', 'Sorry zonder dat je iets fout deed'],
          ],
          why: '‘Zou kunnen’ laat twijfel horen, ‘iets kleins’ maakt je punt kleiner, ‘hè?’ vraagt instemming en de sorry verontschuldigt iets dat gewoon je werk is.',
        },
        {
          q: 'Je zegt tegen je projectleider: “Sorry, mag ik misschien de planning van volgende week zien, of is dat lastig?” Welke stukjes kun je weglaten, zodat je sterker klinkt en je vraag toch beleefd en volledig blijft? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Haal een stukje weg en lees de zin opnieuw. Raak je informatie kwijt of alleen aarzeling?',
          options: ['“mag ik”', '“misschien”', '“sorry”', '“van volgende week”', '“of is dat lastig?”'],
          answers: ['“misschien”', '“sorry”', '“of is dat lastig?”'],
          why: 'Zonder die drie stukjes blijft er een goede vraag over: “Mag ik de planning van volgende week zien?” Met “mag ik” ben je gewoon beleefd, en zonder “van volgende week” weet hij niet welke planning je bedoelt.',
        },
        {
          q: 'Vier collega’s zeggen iets over de voorraad in het magazijn. Drie van hen maken hun zin zwakker met een klein woord of een staartje. In welke zin gebeurt dat niet?',
          hint: 'Laat in elke zin de kleine woorden weg. Klinkt de zin dan steviger, of verandert er niets?',
          options: ['De voorraad klopt deze week weer niet, toch?', 'Volgens mij klopt de voorraad weer niet.', 'De voorraad loopt een beetje uit de pas.', 'Kunnen we morgen samen de voorraad nalopen?'],
          answer: 'Kunnen we morgen samen de voorraad nalopen?',
          why: 'Deze zin zegt gewoon wat iemand wil en wanneer; een vraag is niet vanzelf zwak. In de andere zinnen laten “toch?”, “volgens mij” en “een beetje” twijfel horen over iets wat de spreker heeft gezien.',
        },
        {
          q: 'Je hebt besloten dat jullie maandag starten. Je zegt tegen het team: “We starten maandag, toch?” Hoe kan het team dat opvatten?',
          hint: 'Luister naar het laatste woord. Wat vraagt het van het team?',
          options: ['Als een punt dat al besloten is', 'Als iets waar nog over te praten valt', 'Als een vraag of ze haast willen maken', 'Als een punt dat zij moeten regelen'],
          answer: 'Als iets waar nog over te praten valt',
          why: '‘Toch?’ vraagt om instemming, terwijl het besluit er al ligt. “We starten maandag” zegt dat wel. Weet je de dag echt niet zeker, dan is ‘toch?’ gewoon een vraag.',
        },
      ],
      practice: [
        {
          q: 'Je wilt in een smal gangpad langs een collega en zegt: “Mag ik er even langs?” Wat doet ‘even’ hier?',
          hint: 'Wordt je verzoek onduidelijker of minder waard door dit woord?',
          options: ['Het zegt dat je twijfelt of je erlangs wilt', 'Het is een verstopte sorry voor je aanwezigheid', 'Het klinkt vriendelijk en je verzoek blijft helder', 'Het vraagt de ander om jou gelijk te geven'],
          answer: 'Het klinkt vriendelijk en je verzoek blijft helder',
          why: 'Dit is gewone beleefdheid. De ander weet precies wat je wilt. Daarom is niet elk klein woord iets om te schrappen.',
        },
      ],
      situation: {
        scene: 'Op de werkvloer wil je de teamleider iets voorleggen over de overdracht tussen de ochtend- en de middagploeg. Je hoort jezelf al beginnen met “Sorry, heel even, misschien is het niks…”',
        ask: 'Zeg je punt in twee zinnen, zonder een van de vier soorten.',
        model: 'Bij de overdracht gaat informatie over storingen verloren. Ik wil morgen tien minuten met je kijken hoe we dat op het bord zetten.',
        rubric: ['Je begint met je punt', 'Je zegt geen sorry en hangt er geen vraagje achter', 'Je zegt wat je van de ander wilt'],
      },
      sayIt: 'Zeg in twintig seconden welke van de vier soorten jij op je werk het vaakst hoort, met een voorbeeldzin.',
      terms: [
        { term: 'voorbehoud', def: 'Een woord of zinnetje dat laat horen dat je niet zeker bent, zoals “volgens mij”.' },
        { term: 'kleinmaker', def: 'Een woord dat je punt of vraag kleiner maakt, zoals “even” of “een beetje”.' },
        { term: 'aanhangvraag', def: 'Een vraagje achter je eigen punt dat om instemming vraagt, zoals “toch?”.' },
        { term: 'onnodige sorry', def: 'Excuses terwijl je niets verkeerd hebt gedaan.' },
      ],
    },
    {
      id: 'speak.words.swap',
      gist: 'Zoek eerst je eigen meest gebruikte afzwakker en vervang die door stilte, een gewoon werkwoord of een bedankje.',
      title: 'Dezelfde zin, zonder',
      pre: [
        {
          q: 'Je zegt vaak “misschien”, “eigenlijk” of “sorry” als het niet nodig is. Dat maakt je zinnen zwakker en je wilt ervan af. Wat is een handige eerste stap?',
          hint: 'Stel dat je maandag begint. Waar loop je bij elke stap tegenaan?',
          options: ['Vijf kleine woorden tegelijk proberen te schrappen', 'Een lijst met foute woorden uit je hoofd leren', 'Jezelf opnemen en tellen welk woord het vaakst komt', 'Trager gaan praten, zodat die woorden verdwijnen'],
          answer: 'Jezelf opnemen en tellen welk woord het vaakst komt',
          why: 'Terwijl je praat, hoor je zelf slecht welk woord je het meest gebruikt. Een opname laat het wel horen, en dan kun je met dat ene woord gaan oefenen. Trager praten kan helpen, maar zegt niet welk woord het is.',
        },
      ],
      parts: [
        {
          id: 'own',
          title: 'Zoek je eigen woord',
          teach: [
            'Veel mensen hebben een paar vaste woorden. Bij de een is het ‘eigenlijk’, bij de ander ‘toch?’. Je eigen gewoontewoord hoor je nauwelijks, omdat het vanzelf komt.\n\nNeem daarom één woord tegelijk: zoek in een opname wat het vaakst terugkomt en werk deze week daaraan. Dit is praktijkervaring, geen onderzocht recept.',
          ],
          why: ['Op één gewoonte letten lukt terwijl je praat. Alles tegelijk bewaken kost zoveel aandacht dat je je punt kwijtraakt.'],
          ask: ['r0'],
        },
        {
          id: 'first',
          title: 'Je eerste opname',
          teach: [
            'Je doet in een projectoverleg een eigen voorstel: de weekplanning voortaan op donderdag vaststellen, niet op vrijdag. Open het zoals je dat nu zou doen, in ongeveer een halve minuut, zonder te oefenen.\n\nLuister terug en turf: voorbehouden, kleinmakers, aanhangvragen, sorry’s. Schrijf op wat het vaakst komt en hoe vaak, want de opname blijft niet bewaard.',
          ],
          why: ['Je legt eerst vast hoe je nu praat. Zonder die opname weet je later niet of er iets veranderd is.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['heardBack', 'noShrink'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'swaps',
          title: 'Drie vervangingen',
          teach: [
            'Drie manieren om een afzwakker te vervangen:\n\n1. Stilte: waar ‘dus, eh, misschien’ zat, zeg je even niets.\n2. Een gewoon werkwoord: ‘Ik zou eigenlijk willen voorstellen’ wordt ‘Ik stel voor’.\n3. Bedanken: ‘Sorry dat je moest wachten’ wordt ‘Dank voor het wachten’.\n\nDeed je echt iets fout, zoals een afspraak vergeten, dan hoort sorry er juist bij.',
          ],
          why: ['Schrap je alleen, dan komt het woord vaak terug. Met een vaste vervanging weet je wat je op die plek wel zegt.'],
          example: {
            kind: 'worked',
            text: 'Bram opent eerst zo: “Ik had even een ideetje over lijn twee. Misschien kunnen we de storingen een beetje bijhouden?”\n\nBij het terugluisteren telt hij vooral kleinmakers: ‘even’, ‘ideetje’ en ‘een beetje’. Zijn tweede opname: “Ik stel voor dat we twee weken de storingen op lijn twee noteren. Maandag kunnen we beginnen.” Daarna is hij stil.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'again',
          title: 'Nog een keer, zonder',
          teach: [
            'Neem hetzelfde voorstel nog een keer op. Kies vooraf één vervanging voor jouw woord. Stop na je verzoek en vul de stilte niet op.\n\nTel dezelfde soort als de eerste keer en leg de aantallen naast elkaar. Nul hoeft niet: minder dan de vorige keer is al winst.',
          ],
          why: ['Dezelfde situatie maakt de twee opnames vergelijkbaar. Dan hoor je wat jij veranderde, niet wat het onderwerp deed.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je hoort: “Ik dacht dat ik nooit ‘eigenlijk’ zei, tot ik ging turven.”',
      recall: [
        {
          q: 'Je wilt af van woorden die je zinnen zwakker maken. In een opname van jezelf hoor je drie keer “eigenlijk”, één keer “sorry” en één keer “misschien”. Waar kun je deze week het beste op oefenen?',
          kind: 'best',
          hint: 'Bedenk bij elke keuze hoe vaak je er deze week echt op kunt oefenen.',
          options: ['Aan de sorry werken, want die valt het meest op', 'De drie woorden samen in de gaten houden', '“Eigenlijk” aanpakken, het woord dat het vaakst komt', 'Wachten tot meer opnames een patroon laten zien'],
          answer: '“Eigenlijk” aanpakken, het woord dat het vaakst komt',
          close: 'Aan de sorry werken, want die valt het meest op',
          why: '‘Eigenlijk’ komt het vaakst voor, dus daar levert oefenen het meest op. Weegt die ene sorry zwaar in een belangrijk gesprek, dan is dat een goede tweede.',
        },
        {
          q: 'Je wilt weten hoe vaak je woorden als “eigenlijk” en “misschien” gebruikt. Waarom neem je jezelf op en tel je pas daarna, in plaats van tijdens het praten?',
          hint: 'Vergelijk de twee momenten. Wat is er voor jou als spreker anders?',
          options: ['Terwijl je praat heb je je aandacht nodig voor je punt', 'Bij het terugluisteren hoor je hoe de ander het opvatte', 'Pas na een week opnames valt er genoeg te tellen', 'Zo tel je minder woorden, en dat motiveert je'],
          answer: 'Terwijl je praat heb je je aandacht nodig voor je punt',
          why: 'Praten, denken en turven tegelijk lukt slecht. Achteraf kun je rustig horen wat je deed. Waarschuwing: daarna hoor je ze ook bij iedereen om je heen.',
        },
        {
          q: 'Je wilt duidelijker praten en hoort jezelf deze vier zinnen zeggen. Wat doe je voortaan met elk ervan?',
          kind: 'match',
          hint: 'Vraag per zin of er iets gebeurd is dat echt een excuus vraagt, en wat de kern is.',
          pairs: [
            ['“Ik zou misschien willen vragen of…”', 'Zeg: “Ik wil je vragen om…”'],
            ['“Sorry dat ik zoveel vraag.”', 'Zeg: “Dank voor je uitleg.”'],
            ['“Dus ja, eh, zoiets een beetje.”', 'Stop na je punt'],
            ['“Sorry, ik was onze afspraak vergeten.”', 'Laat de sorry staan'],
          ],
          why: 'Een omweg wordt een gewoon werkwoord, vragen stellen is geen fout en krijgt dank, het uitlopende staartje wordt stilte en een echte fout houdt zijn sorry.',
        },
        {
          q: 'Je denkt: “Misschien kunnen we de mallen eigenlijk een beetje op maat sorteren?” Maar dan luistert er straks niemand. Hoe zeg je het in het overleg het sterkst?',
          hint: 'Stel dat het team ja zegt. Weet iedereen dan wat er gaat gebeuren?',
          options: ['De mallen liggen door elkaar en dat moet echt anders.', 'Ik stel voor dat we de mallen voortaan op maat sorteren.', 'Kunnen we de mallen misschien eens op maat sorteren?', 'Ik vind dat er nu iets met de mallen moet gebeuren.'],
          answer: 'Ik stel voor dat we de mallen voortaan op maat sorteren.',
          why: 'Je voorstel blijft heel, zonder misschien of eigenlijk. “Dat moet echt anders” en “er moet iets gebeuren” klinken steviger, maar dan weet niemand wat je wilt. Zeg wat je voorstelt, en stop.',
        },
        {
          q: 'Je oefent om je zinnen minder af te zwakken. In je eerste opname zeg je vijf keer “misschien”. In je tweede zeg je één keer “misschien” en vier keer “volgens mij”. Wat zegt dat over je vooruitgang?',
          hint: 'Wat hoort je luisteraar als je “volgens mij” zegt?',
          options: ['Flinke winst, want “misschien” is bijna weg', 'Mislukt, want “misschien” zit er nog in', 'Niet te zeggen zonder de opname van een collega', 'Weinig, want je twijfelt nu in andere woorden'],
          answer: 'Weinig, want je twijfelt nu in andere woorden',
          why: 'Ook met “volgens mij” klink je onzeker, dus je zinnen zijn nog bijna even zwak. Die ene “misschien” is geen probleem. Laat zo’n woord de volgende keer weg: zeg “Het duurt drie dagen” in plaats van “Volgens mij duurt het drie dagen”.',
        },
      ],
      practice: [
        {
          q: 'Bij welke momenten is “sorry” op zijn plaats? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Waar heeft iemand anders last gehad door iets dat jij deed?',
          options: ['Je stelt een vraag in een projectoverleg', 'Je hebt een fout bestand naar de klant gestuurd', 'Je wilt je eigen cijfers laten zien', 'Een collega moest door jouw fout een uur wachten', 'Je bent het niet eens met een voorstel'],
          answers: ['Je hebt een fout bestand naar de klant gestuurd', 'Een collega moest door jouw fout een uur wachten'],
          why: 'Een fout die een ander raakt, vraagt een excuus. Een vraag stellen, cijfers tonen of het oneens zijn is gewoon je werk.',
        },
      ],
      situation: {
        scene: 'De sponsor heeft een paar minuten gewacht terwijl de beamer opstartte. Daarna wil je voorstellen om de pilot een week te verlengen.',
        ask: 'Open het gesprek: wat zeg je over het wachten, en hoe breng je je voorstel?',
        model: 'Dank voor het wachten. Ik stel voor de pilot een week te verlengen, zodat de nachtploeg ook meedraait. Kun je daarmee akkoord gaan?',
        rubric: ['Je bedankt voor het wachten in plaats van sorry te zeggen', 'Je brengt het voorstel met een gewoon werkwoord', 'Je stopt na je vraag'],
      },
      sayIt: 'Vertel in een halve minuut welk woord jij gaat vervangen en waardoor.',
      terms: [
        { term: 'gewoontewoord', def: 'Een afzwakker die jij zo vaak gebruikt dat je hem zelf niet meer hoort.' },
        { term: 'vervanging', def: 'Wat je in plaats van de afzwakker doet: stil zijn, een gewoon werkwoord of een bedankje.' },
      ],
    },
    {
      id: 'speak.words.fair',
      gist: 'Houd een voorbehoud bewust: als je het niet weet, als anderen moeten meedenken, of als je het oneens bent.',
      title: 'Wanneer een voorbehoud klopt',
      pre: [
        {
          q: 'Je hebt in een kaizenweek een idee voor de werkplek en wilt dat de operators eerst meedenken. Welke opening past?',
          hint: 'Wat wil je dat er na je zin gebeurt?',
          options: ['Ik heb het zelf gemeten. Iedereen akkoord?', 'Sorry, het is vast niks, maar ik had een idee.', 'Ik heb een eerste idee. Wat zie ik over het hoofd?', 'Jullie kennen de werkplek. Zeg maar hoe het moet.'],
          answer: 'Ik heb een eerste idee. Wat zie ik over het hoofd?',
          why: 'Je zegt dat het een eerste idee is en vraagt wat zij zien. Dan durven ze er iets op aan te merken. Met “het is vast niks” nemen ze je idee niet serieus. En noem je helemaal geen idee, dan hebben ze niets om op te reageren.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Drie goede redenen',
          teach: [
            'Een voorbehoud mag blijven als het iets waars zegt:\n\n1. Je weet het niet: ‘Of het aan de sensor ligt, weet ik nog niet.’\n2. Je wilt dat anderen meedenken: ‘Dit is een eerste voorstel.’\n3. Je bent het oneens en houdt het gesprek open: ‘Volgens mij ligt het anders. Hoe zie jij het?’\n\nWat je zeker weet, zeg je zonder. Meer daarover: Projecten leiden buiten je vakgebied, les “Communiceren met stakeholders”.',
          ],
          why: ['Een voorbehoud is informatie over hoe zeker je bent en of er ruimte is. Haal je een terecht voorbehoud weg, dan klink je zekerder dan je bent.'],
          ask: ['r0'],
        },
        {
          id: 'once',
          title: 'Eén keer, met reden',
          model: { id: 'speak.words.fair.once', after: 0 },
          teach: [
            'Zeg je voorbehoud één keer, op de plek van de twijfel, met ernaast wat je wel weet.\n\nGestapeld: ‘Ik denk dat het misschien een beetje aan de aanvoer ligt?’ Gericht: ‘Dinsdag wachtte de lijn twee uur op materiaal. Of dat vaker zo is, weet ik nog niet.’\n\nIn elf studies over voorspellingen scoorde een adviseur die zei dat hij het niet zeker wist lager. Gaf hij een bereik of een kans, dan rekenden mensen hem dat niet aan (Gaertig en Simmons, 2018).',
          ],
          why: ['De luisteraar ziet zo welk deel vaststaat en welk deel open is. Bij gestapelde twijfel lijkt ook het vaste deel onzeker.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'decide',
          title: 'Neem de stevige versie op',
          teach: [
            'Kaizenweek. Jij wilt de gereedschapskar naast de machine. Je hebt de loopafstand gemeten en vandaag beslis jij.\n\nNeem in een paar zinnen de stevige versie op: wat er gebeurt, waarom, vanaf wanneer. Zonder aanhangvraag.',
          ],
          why: ['Ligt het besluit bij jou en heb je gemeten, dan maakt een voorbehoud het alleen onduidelijk. Mensen moeten weten wat er vanaf morgen anders is.'],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'endings'],
            check: ['noShrink', 'fallEnd'],
            compare: 'none',
          },
          ask: ['r2'],
        },
        {
          id: 'invite',
          title: 'Neem de open versie op',
          teach: [
            'Zelfde kar, ander moment. De operators werken er elke dag mee en jij wilt hun kennis vóór jouw oordeel.\n\nNeem de open versie op: zeg wat je zag, noem je idee een idee, stel één open vraag en wacht. Eén zin die zegt dat het nog open is, is genoeg.',
          ],
          why: ['Klinkt je idee als een besluit, dan zeggen mensen vaak minder. Wil je hun kennis, dan moeten je woorden ruimte laten.'],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['heardBack', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'case',
          title: 'Jouw bezwaar, half ingevuld',
          example: {
            kind: 'faded',
            text: 'De werkvoorbereiding wil maandag een nieuwe werkinstructie invoeren. Jij hebt gezien dat stap vier op de vloer anders loopt, maar alleen bij de ochtendploeg.',
            ask: 'Wat zeg je stevig, wat houd je open, en welke vraag stel je?',
            reveal: 'Stevig: “Bij de ochtendploeg loopt stap vier anders dan in de instructie.” Dat zag je zelf. Open: “Of de andere ploegen het ook zo doen, weet ik niet.” Vraag: “Kunnen we dat vóór maandag nakijken?” Het voorbehoud staat op één plek, bij wat je niet zag.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort: “Zeg gewoon wat je wel weet en wat niet.”',
      recall: [
        {
          q: 'Je overlegt met collega’s. Soms laat je in een zin iets open omdat dat eerlijk is, soms maak je je zin voor niets zwakker. In welke zinnen is het eerlijk? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Vraag bij elke zin: wat weet de spreker nog niet, of wat vraagt hij van de ander?',
          options: ['“Of de klep de oorzaak is, weet ik nog niet.”', '“Sorry, ik wil misschien heel even iets zeggen.”', '“Dit is een eerste opzet, vul gerust aan.”', '“Ik heb, denk ik, zelf die meting gedaan.”', '“Volgens mij loopt het anders. Wat zag jij?”'],
          answers: ['“Of de klep de oorzaak is, weet ik nog niet.”', '“Dit is een eerste opzet, vul gerust aan.”', '“Volgens mij loopt het anders. Wat zag jij?”'],
          why: 'Die drie zeggen iets waars: je weet het niet, je wilt aanvulling of je houdt het gesprek open. ‘Volgens mij’ is dus niet per se fout. Of je zelf hebt gemeten weet je wel, en de sorry voegt niets toe.',
        },
        {
          q: 'Je teamlead moet vandaag aan de directie vertellen of jouw pilot werkt. De doorlooptijd is gedaald, maar je meet pas vier dagen. Wat zeg je?',
          hint: 'Welke delen van wat je weet staan vast, en welke niet?',
          options: ['De doorlooptijd gaat de goede kant op, maar pin me er niet op vast.', 'De pilot werkt: de doorlooptijd is in vier dagen al gedaald.', 'Dat weet ik pas als de pilot klaar is, dan meld ik me.', 'De doorlooptijd daalde; na vier dagen weet ik niet of dat blijft.'],
          answer: 'De doorlooptijd daalde; na vier dagen weet ik niet of dat blijft.',
          why: 'Hij hoort wat vaststaat, wat open is en waarom. “Pin me er niet op vast” laat ook twijfel horen, maar niet waarover: daar kan hij bij de directie niets mee. “De pilot werkt” maakt van vier dagen te snel een uitkomst. En wachten tot het eind houdt een daling achter die hij vandaag nodig heeft.',
        },
        {
          q: 'Je hebt een idee voor je afdeling. Je kunt het stellig brengen (“We gaan het zo doen”) of open (“Wat vinden jullie?”). Wanneer is er de meeste reden om stellig te zijn?',
          hint: 'Stel dat iemand vraagt: “Hoezo?” Wat kun je dan antwoorden?',
          options: ['Het is jouw besluit en je hebt het gemeten', 'Je vindt het een goed idee en gelooft erin', 'Je verwacht kritiek als je ruimte laat', 'Anderen vinden je vaak te voorzichtig'],
          answer: 'Het is jouw besluit en je hebt het gemeten',
          why: 'Je mag beslissen en je weet waarop. Erin geloven is nog geen meting, en verwacht je kritiek, dan is dat juist een reden om eerst te vragen.',
        },
        {
          q: 'Je vroeg de operators wat er niet klopt aan je idee: de gereedschapskar naast de machine. Een operator zegt: “Dan staat hij voor het luik.” Je wilt een plek die voor iedereen werkt. Wat zeg je?',
          hint: 'Wat gebeurt er na elke zin met je idee, en met wat de operator net zei?',
          options: ['Daar vinden we wel iets op, de kortere afstand telt.', 'Dan laten we de kar staan, jullie weten het beter.', 'Dat had ik niet gezien. Waar kan de kar dan wel?', 'Goed punt, dat bekijken we maandag nog een keer.'],
          answer: 'Dat had ik niet gezien. Waar kan de kar dan wel?',
          why: 'Je gebruikt meteen wat hij weet, en je idee blijft op tafel. Wuif je het weg, dan was je vraag niet echt open; laat je alles vallen, dan is ook je meting weg.',
        },
        {
          q: 'Bij de ochtendploeg zag je dat stap vier anders loopt dan in de nieuwe werkinstructie, die maandag ingaat. Zet je bezwaar in een werkbare volgorde.',
          kind: 'order',
          hint: 'Wat moet de ander eerst weten om de rest te kunnen volgen?',
          items: ['Noem wat je zelf zag', 'Zeg wat je daarover nog niet weet', 'Vraag wat er vóór maandag moet gebeuren'],
          why: 'Eerst het feit, dan de grens van dat feit, dan de stap. Andersom weet de ander niet waar je twijfel over gaat.',
        },
      ],
      practice: [
        {
          q: 'Een operator stelt trots een idee voor tegen het wachten aan zijn lijn. Jij hebt gemeten dat het wachten door de aanvoer komt. Je wilt eerlijk zijn, en hem met je mee laten blijven denken. Wat is de beste reactie?',
          kind: 'best',
          hint: 'Je wilt je meting overeind houden en ook horen wat hij weet.',
          options: ['Dat pakt het wachten niet aan, de meting wijst naar de aanvoer.', 'We proberen het maandag, dan zien we vanzelf of het werkt.', 'Mijn meting wijst naar de aanvoer. Kijk je mee wat ik mis?', 'Goed idee. Zullen we ook eens naar de aanvoer kijken?'],
          answer: 'Mijn meting wijst naar de aanvoer. Kijk je mee wat ik mis?',
          close: 'Dat pakt het wachten niet aan, de meting wijst naar de aanvoer.',
          why: 'Je oordeel blijft staan en er is ruimte voor wat hij weet en jij niet. De kale afwijzing is duidelijk en kan passen bij haast, maar sluit zijn kennis buiten. “Goed idee” of gewoon proberen klinkt aardig, maar verzwijgt je meting.',
        },
      ],
      situation: {
        scene: 'Een engineer vraagt of je zeker weet dat de stilstanden door het omstellen komen. Je hebt twee dagen gemeten, en in die dagen vielen ze samen.',
        ask: 'Antwoord met één gericht voorbehoud.',
        model: 'In de twee dagen dat ik mat, vielen de stilstanden samen met het omstellen. Of dat de oorzaak is, weet ik nog niet. Ik wil een week meten.',
        rubric: ['Het feit staat zonder afzwakker', 'Het voorbehoud staat op één plek, bij wat je niet weet', 'Je zegt wat de volgende stap is'],
      },
      sayIt: 'Leg in een halve minuut uit wanneer jij een voorbehoud bewust laat staan, met een voorbeeld van je werk.',
      terms: [
        { term: 'stevige versie', def: 'Je zegt wat er gebeurt en waarom, zonder ruimte te vragen.' },
        { term: 'open versie', def: 'Je zegt je idee als idee en vraagt anderen om wat zij weten.' },
      ],
    },
    {
      id: 'speak.words.range',
      gist: 'Geef een senior een bereik, waar het van afhangt en wat je beeld verandert, en houd dat vol als hij één getal wil.',
      title: 'Onzeker én stevig',
      pre: [
        {
          q: 'De directeur vraagt wat een nieuwe werkvolgorde oplevert. Je schat 35 duizend euro per jaar als ook de nachtploeg meedoet, en 20 duizend als dat niet lukt. Hij gaat dit in zijn begroting zetten en mag later niet verrast worden. Wat zeg je?',
          hint: 'Wat heeft de directeur nodig om er goed op te kunnen beslissen?',
          options: ['Dat kan oplopen tot 35 duizend euro per jaar', '20 tot 35 duizend, het hangt af van de nachtploeg', 'Moeilijk te zeggen, het kan nog beide kanten op', 'Ongeveer 27.500 euro per jaar, gemiddeld gezien'],
          answer: '20 tot 35 duizend, het hangt af van de nachtploeg',
          why: 'Zo weet hij hoe zeker je bent en waar het van afhangt. Noem je één getal, dan denkt hij dat het vaststaat. Met “tot 35” hoort hij alleen het gunstigste bedrag.',
        },
      ],
      parts: [
        {
          id: 'why',
          title: 'Waarom geen kaal getal',
          teach: [
            'Een getal gaat een eigen leven leiden. In de begroting staat straks ‘30.000’ zonder jouw ‘ongeveer’, en het wordt als toezegging gelezen.\n\nEen bereik kost weinig vertrouwen. In Brits onderzoek daalde het vertrouwen in een cijfer weinig of niet als er een bereik bij stond. Bij ‘het kan iets hoger of lager zijn’ daalde het meestal meer (Van der Bles en collega’s, 2020). Dat ging over feiten, zoals werkloosheid, niet over schattingen vooraf.',
          ],
          why: ['Jij weet hoe los het getal is, de directeur niet. Zonder die informatie beslist hij op meer zekerheid dan er is.'],
          ask: ['r0'],
        },
        {
          id: 'build',
          title: 'Bereik, voorwaarde, moment',
          model: { id: 'speak.words.range.build', after: 0 },
          teach: [
            'Zeg in één keer drie dingen:\n\n1. Het bereik: ‘tussen 20 en 35 duizend per jaar’.\n2. Waar het van afhangt: ‘of de nachtploeg de volgorde ook gebruikt’.\n3. Wat je beeld verandert: ‘na drie weken meten in de nacht kan ik het smaller maken’.\n\nDit is praktijk, geen bewezen formule.',
          ],
          why: ['Met alleen een bereik blijft de directeur met de onzekerheid zitten. Met de voorwaarde en de volgende meting kan hij erop sturen.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'push',
          title: 'Als hij aandringt',
          teach: [
            '‘Gewoon het getal.’ Een redelijke vraag: hij moet iets invullen. Geef dan een rekengetal mét basis: ‘Reken met 20 duizend tot ik de nacht gemeten heb.’ Kies de voorzichtige kant: bij een opbrengst de onderkant, bij een doorlooptijd de bovenkant.\n\nVerzin geen precisie. Gaat later jouw mooiste getal rond als toezegging, zet het dan recht met het hele bereik.',
          ],
          why: ['Geef je zelf geen getal, dan kiest iemand anders er een. Noem je er een met basis, dan bepaal jij waarop gerekend wordt.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'case',
          title: 'Offertes, half ingevuld',
          example: {
            kind: 'faded',
            text: 'In de stuurgroep vraagt de klant of offertes volgend kwartaal binnen vijf dagen de deur uit gaan. In jouw pilotteam duurde het vier tot zeven dagen. Het tweede team stapt op de eerste van de maand over.',
            ask: 'Wat is je bereik, waar hangt het van af, en wanneer weet je meer?',
            reveal: '“In het pilotteam duurde een offerte vier tot zeven dagen, dus binnen vijf lukte niet altijd. Volgend kwartaal hangt het af van het tweede team. Dat stapt de eerste van de maand over, en vier weken later kan ik het smaller maken.” Je belooft geen ‘ja’, je geeft wel een beeld.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Houd het vol',
          teach: [
            'Nu de directeur zelf. Antwoord na elke zin hardop, over de werkvolgorde: 20 tot 35 duizend, de nachtploeg, drie weken meten.\n\nGeef bereik, voorwaarde en moment. Vraagt hij door, geef dan je rekengetal met de basis en stop.',
          ],
          why: ['Onder druk wordt een bereik snel één getal. Wie het hardop heeft geoefend, heeft de zin klaar als de directeur aandringt.'],
          voice: {
            kind: 'reply',
            lines: ['Wat gaat dit ons opleveren? Geef me gewoon het getal.', 'Oké. Maar dit gaat morgen de begroting in. Waar kan ik je aan houden?'],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'noShrink', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort: “Geef me nou gewoon het getal.”',
      recall: [
        {
          q: 'Je schat dat een verbetering 28 duizend euro per jaar oplevert, maar zeker is dat niet. De directeur moet weten hoe onzeker dat getal is, en jou toch blijven vertrouwen. Welke zin past daarbij?',
          hint: 'Stel dat hij morgen moet plannen met jouw zin. Waar kan hij rekening mee houden?',
          options: ['Het is 28 duizend, al kan het iets hoger of lager uitvallen', 'Het is 28 duizend, maar het kan tussen 20 en 35 duizend liggen', 'Het is een flink getal, al weet ik nog niet hoe hoog', 'Het is 28 duizend euro, daar kun je gewoon van uitgaan'],
          answer: 'Het is 28 duizend, maar het kan tussen 20 en 35 duizend liggen',
          why: 'Twee getallen laten zien hoe ver het kan afwijken; “iets hoger of lager” doet dat niet. In Brits onderzoek kostte zo’n vage zin ook meer vertrouwen dan een onder- en bovengrens in cijfers. Dat ging over feiten, dus voor een schatting is het een aanwijzing, geen bewijs.',
        },
        {
          q: 'De directeur vraagt wat jouw nieuwe werkvolgorde per jaar oplevert. Je hebt een schatting, nog geen vast bedrag. In welke volgorde zeg je deze drie dingen?',
          kind: 'order',
          hint: 'Begin met het antwoord op zijn vraag en eindig met wat er nog gaat gebeuren.',
          items: ['Noem het laagste en het hoogste bedrag', 'Zeg waardoor het laag of hoog kan uitvallen', 'Zeg wanneer je dat hebt gemeten en het preciezer weet'],
          why: 'Hij vroeg wat het oplevert, dus dat hoort hij eerst. Daarna snapt hij waarom je twee bedragen noemt. Met een datum erbij weet hij wanneer hij meer hoort.',
        },
        {
          q: 'Je zei tegen de directeur dat een nieuwe werkvolgorde 20 tot 35 duizend euro per jaar oplevert. Dat loopt zo ver uiteen omdat je de nachtploeg nog niet hebt gemeten, en dat heb je erbij gezegd. Welke zin helpt hem daarna het meest?',
          hint: 'Wat kan hij met je zin in zijn agenda zetten?',
          options: ['Ik meet drie weken in de nacht en kom de 14e met een smaller bereik.', 'Ik blijf het in de gaten houden en laat het weten als er iets is.', 'Het kan ook zijn dat we er uiteindelijk weinig aan overhouden.', 'Maar het blijft een schatting, dus wees er voorzichtig mee.'],
          answer: 'Ik meet drie weken in de nacht en kom de 14e met een smaller bereik.',
          why: 'Een meting met een datum geeft hem een moment om opnieuw te beslissen. ‘In de gaten houden’ belooft niets dat hij kan plannen.',
        },
        {
          q: 'Je schat dat een nieuwe looproute 6 tot 10 uur per week scheelt. De teamleider zegt: “Ik moet vandaag één getal in het rooster zetten.” Valt de besparing tegen, dan komt hij mensen tekort. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wat merkt de teamleider als het straks anders uitvalt?',
          options: ['Eén getal kan ik niet geven, het blijft een bereik.', 'Zet er 8 uur in, het midden tussen mijn twee grenzen.', 'Zet er 6 uur in. Op de 14e meet ik en stel ik bij.', 'Zet er 10 uur in, dan haalt het rooster er het meeste uit.'],
          answer: 'Zet er 6 uur in. Op de 14e meet ik en stel ik bij.',
          close: 'Zet er 8 uur in, het midden tussen mijn twee grenzen.',
          why: 'Zes uur haal je waarschijnlijk wel, dus het rooster klopt ook als het tegenvalt, en de datum zegt wanneer je bijstelt. Het midden is te verdedigen als mee- en tegenvallers even zwaar wegen, maar zeg dat er dan bij.',
        },
        {
          q: 'In je pilot duurde een offerte vier tot zeven dagen, en dat heb je de klant verteld. Hij vraagt: “Dus het wordt vier dagen?” Met welke reacties blijf je bij je bereik? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke antwoorden blijven bij wat er gemeten is?',
          options: ['“Vier was het snelst in de pilot, het liep op tot zeven.”', '“Ja, daar kunnen jullie op rekenen.”', '“Reken nu met zeven; over twee maanden stel ik bij.”', '“Laten we op vier dagen hopen, ik doe mijn best.”', '“Geen idee nog, dat zien we volgend kwartaal vanzelf.”'],
          answers: ['“Vier was het snelst in de pilot, het liep op tot zeven.”', '“Reken nu met zeven; over twee maanden stel ik bij.”'],
          why: 'Beide blijven bij de meting en geven houvast; bij een doorlooptijd is zeven de voorzichtige kant. Een ‘ja’ belooft de beste uitkomst, en hopen of afwachten geeft de klant niets om op te plannen.',
        },
        {
          q: 'De directeur wil één getal voor zijn begroting. Je zegt: “Reken met 20 duizend tot ik de nachtploeg heb gemeten.” Hij leunt achterover en zegt niets. Je staat achter dat getal. Wat doe je?',
          hint: 'Is er iets dat je antwoord nog mist?',
          options: ['Wachten tot hij reageert', 'Nog een voorwaarde toevoegen', 'Alsnog een hoger getal noemen', 'Vragen of dat getal zo goed is'],
          answer: 'Wachten tot hij reageert',
          why: 'Je antwoord is compleet. Nog een voorwaarde, een hoger getal of een vraag om goedkeuring maakt het weer kleiner.',
        },
      ],
      practice: [
        {
          q: 'Je zei dat een verbetering 20 tot 35 duizend euro per jaar oplevert, als ook de nachtploeg meedoet. Een week later lees je in een memo van de directie: “levert 35 duizend op”. Wat doe je?',
          hint: 'Wie neemt intussen beslissingen op dat getal?',
          options: ['Afwachten of dat getal na de meting toch klopt', 'Het over een maand in je eindrapport uitleggen', 'In het volgende overleg de onzekerheid benadrukken', 'De schrijver vandaag het bereik en de voorwaarde sturen'],
          answer: 'De schrijver vandaag het bereik en de voorwaarde sturen',
          why: 'Een getal dat rondgaat wordt een toezegging. Vandaag rechtzetten bij de bron kost weinig; later is er al op gerekend.',
        },
      ],
      situation: {
        scene: 'De plantmanager vraagt in de gang wat de nieuwe onderhoudsroutine aan stilstand scheelt. Je schat 4 tot 10 uur per maand, afhankelijk van of de reserveonderdelen op voorraad liggen.',
        ask: 'Geef antwoord met bereik, voorwaarde en moment.',
        model: 'Ik schat 4 tot 10 uur minder stilstand per maand. Het hangt ervan af of de reserveonderdelen op voorraad liggen. Over zes weken heb ik genoeg data om het smaller te maken.',
        rubric: ['Je noemt een bereik in cijfers', 'Je noemt één ding waar het van afhangt', 'Je zegt wanneer je meer weet'],
      },
      sayIt: 'Zeg in een halve minuut waarom een bereik met een voorwaarde meer helpt dan één getal.',
      terms: [
        { term: 'bereik', def: 'Een onder- en een bovengrens waartussen je de uitkomst verwacht.' },
        { term: 'rekengetal', def: 'Eén getal om voorlopig mee te plannen, gegeven met de basis en het moment van bijstellen.' },
      ],
    },
    // ---- disagree ----
    {
      id: 'speak.words.differ',
      gist: 'Oneens zijn past in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden, zonder ‘ja, maar’.',
      title: 'Eerst erkennen, dan jouw kijk',
      pre: [
        {
          q: 'Een collega wil de dagstart van zeven naar negen uur verplaatsen, omdat het om zeven uur zo druk is. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?',
          hint: 'Stel dat het jouw idee was. Na welke zin wil je nog iets van de ander horen?',
          options: [
            '“Ja, maar om negen uur krijg je de nachtploeg er niet meer bij.”',
            '“Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.”',
            '“Goed idee, we kunnen dat gewoon eens een weekje gaan proberen.”',
            '“Volgens mij heb je in dit plan niet aan de nachtploeg gedacht.”',
          ],
          answer: '“Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.”',
          why: 'Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. Na “ja, maar” of een verwijt gaat hij zijn plan verdedigen. “Goed idee” verzwijgt wat jij vindt.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee zinnen',
          model: { id: 'speak.words.differ.two', after: 0 },
          teach: [
            'Oneens zijn past in twee zinnen. Eerst wat je van de ander begreep of met hem deelt. Dan jouw kijk, met één reden.\n\n“Ja, maar” doet het eerste in één woord en haalt het meteen weer weg: de ander hoort vooral wat na ‘maar’ komt. Dit is vakwijsheid.\n\nMaak er dus twee losse zinnen van, met een korte stilte ertussen.\n\nIn een kort nee kan ‘maar’ prima. Hier wil je dat de ander met je verder praat.',
          ],
          why: [
            'De ander luistert pas naar jouw kijk als hij merkt dat de zijne is aangekomen. Anders herhaalt hij zijn idee, en herhaal jij het jouwe.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'share',
          title: 'Eerst iets wat echt klopt',
          teach: [
            'De eerste zin is geen beleefd opstapje. Zeg iets wat je echt begrijpt of deelt, zoals een gedeeld doel: “Je wilt dat de wachttijd omlaag gaat. Ik ook.” Vind je niets om het mee eens te zijn, vat dan samen wat hij wil.\n\nIn een online experiment kregen sommige schrijvers tips, zoals: toon begrip en zoek iets waar je het mee eens bent. Lezers met een andere mening vonden hun reacties overtuigender (Yeomans en collega’s, 2020). Het ging over maatschappelijke kwesties. De stap naar je werk is onze stap.',
          ],
          why: [
            'Een doel deel je vaak wel, ook als je de aanpak anders ziet. Dan gaat het verschil over de weg ernaartoe, en niet over wie van jullie gelijk heeft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'view',
          title: 'Dan jouw kijk',
          teach: [
            'Nu jouw zin. Zeg wat jij anders zou doen en waarom: “Ik zou eerst een uur meekijken, want ik weet nog niet waar de fout ontstaat.” Geef in die twee zinnen één reden. Geef je er drie, dan kiest hij de zwakste om over te praten.\n\nWeet je iets niet zeker, zeg dat dan op die ene plek.\n\nStaat de ander hoger dan jij? Kijk dan in Projecten naar de les “Het oneens zijn met iemand die hoger staat”.',
          ],
          why: [
            'Een mening die je als jouw kijk brengt, kan de ander onderzoeken. Een vonnis over zijn plan moet hij verdedigen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Samira wil vanaf morgen elke operator een checklist laten invullen.\n\nEerste idee: “Ja, maar ze hebben al zoveel formulieren.”\n\nZin één, wat klopt: “Je wilt dat we fouten zien voordat de klant ze ziet. Ik ook.”\nZin twee, jouw kijk: “Ik zou eerst een ochtend meekijken, want ik weet nog niet bij welke stap het misgaat.”\n\nDan stil. Samira vraagt: “Hoe lang heb je nodig?” Nu praten jullie over de aanpak.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hoor wat ‘maar’ doet',
          teach: [
            'Lees beide versies hardop, met een korte stilte bij elk streepje. Luister terug bij het woordje ‘maar’: wat weet je dan nog van de zin ervoor?',
          ],
          why: [
            'Op papier lijkt ‘maar’ een klein woord. Hoor je het in je eigen stem, dan merk je hoe het de eerste helft wegduwt.',
          ],
          voice: {
            kind: 'read',
            text: 'Met maar. | Ja, een formulier is handig, | maar ik denk niet dat het werkt. | Zonder maar. | Je wilt de fouten eerder zien, | en dat wil ik ook. | Ik zou eerst een uur meekijken, | want ik weet nog niet waar het misgaat.',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Nu jij, in twintig seconden',
          teach: [
            'Een collega zegt: “Morgen hangen we bij de lijn een bord met een doel per uur.” Jij vindt dat de ploeg eerst moet meepraten.\n\nAntwoord hardop in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden. Daarna stop je. Eén ‘volgens mij’ mag: het is jouw kijk. Hoor je een ‘maar’, neem het dan nog eens op.',
          ],
          why: [
            'Onder een beetje spanning komt ‘ja, maar’ vanzelf terug. In je opname hoor je het, midden in een gesprek meestal niet.',
          ],
          voice: {
            kind: 'free',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'thenQuiet', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “We zagen het anders, en toch had ik het idee dat je me gehoord had.”',
      recall: [
        {
          q: 'Wouter stelt voor het weekoverleg te schrappen. Jij zegt: “Ja, maar dan hoort niemand meer wat er speelt.” Wat verander je het best?',
          hint: 'Wat weet Wouter na jouw zin over zijn eigen punt?',
          options: [
            'Je zorg vooraan zetten, en daarna pas “ja” zeggen',
            'Het woordje “maar” vervangen door “echter”, dat klinkt rustiger',
            'Eerst zeggen wat hij wil bereiken, dan jouw zorg',
            'Twee redenen erbij geven, dan weegt je zorg zwaarder',
          ],
          answer: 'Eerst zeggen wat hij wil bereiken, dan jouw zorg',
          why: '“Ja” alleen laat niet zien wat je begreep. Noem je zijn doel, zoals minder vergadertijd, dan kan hij jouw zorg ernaast leggen. “Echter” is hetzelfde woord in een net pak.',
        },
        {
          q: 'Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin begin je, zodat je eerlijk bent en hij blijft luisteren?',
          hint: 'Welke zin blijft waar, ook als je het plan slecht vindt?',
          options: [
            '“Wat een slim idee van je, daar was ik zelf niet op gekomen.”',
            '“Als ik je goed begrijp, wil je minder tijd kwijt zijn aan tellen.”',
            '“Ik vraag me af of je hier wel lang genoeg over hebt nagedacht.”',
            '“Daar kunnen we zeker eens met elkaar naar gaan kijken, denk ik.”',
          ],
          answer: '“Als ik je goed begrijp, wil je minder tijd kwijt zijn aan tellen.”',
          why: 'Samenvatten is geen instemmen, dus het kan ook als je het oneens bent. Een compliment dat je niet meent, maakt je tweede zin ongeloofwaardig.',
        },
        {
          q: 'Een collega wil dit weekend het hele magazijn opnieuw indelen. Jij vindt dat te veel in één keer, maar je wilt hem wel vooruithelpen. Je zei al: “Je wilt dat niemand meer hoeft te zoeken.” Wat is de beste zin om daarna te zeggen?',
          kind: 'best',
          hint: 'Kijk welke zin een reden geeft en ook iets doet met wat hij wil.',
          options: [
            '“Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.”',
            '“Ik vind je plan gewoon veel te groot, en dat zie je zelf denk ik ook wel.”',
            '“Ik zou nog een week wachten, want de avondploeg weet nog van niets.”',
            '“Er zijn een hoop redenen om dit niet te doen, ik mail ze je vanavond.”',
          ],
          answer: '“Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.”',
          close: '“Ik zou nog een week wachten, want de avondploeg weet nog van niets.”',
          why: 'Met één gangpad kan hij dit weekend beginnen, en je zegt waarom je het kleiner wilt. Een week wachten heeft ook een goede reden, maar dan komt hij nog niet vooruit. Dat antwoord is beter als de avondploeg anders maandag niets kan vinden.',
        },
        {
          q: 'Je oefent een reactie op het plan van een collega en hoort in je opname: “Je wilt sneller omstellen, dat wil ik ook. Ik zie dit niet zitten.” Wat mist de ander het meest?',
          hint: 'Stel dat je zelf de ander bent. Welke vraag zou je nu stellen?',
          options: [
            'Een compliment over hem, zodat jouw kijk minder hard aankomt',
            'Een excuus dat je het er niet mee eens kunt zijn',
            'Jouw eerste zin nog een keer, maar dan langzamer',
            'Waarom je het niet ziet zitten en wat je zou doen',
          ],
          answer: 'Waarom je het niet ziet zitten en wat je zou doen',
          why: 'Zonder reden en zonder andere weg kan hij alleen vragen “waarom niet?” of zijn plan herhalen. Een compliment of excuus geeft hem niets om mee te werken.',
        },
        {
          q: 'Een collega doet een voorstel voor de afdeling en jij reageert. Wat doet elk van deze zinnen?',
          kind: 'match',
          hint: 'Lees elke zin helemaal uit. Wat weet de ander daarna wat hij eerst niet wist?',
          pairs: [
            ['“Je zoekt meer rust op de afdeling, dat zoek ik ook.”', 'Noemt wat jullie delen'],
            ['“Ik zou het eerst aan de ploeg vragen, want zij werken er elke dag mee.”', 'Geeft jouw kijk met een reden'],
            ['“Goed punt, maar dat werkt hier niet.”', 'Neemt de erkenning meteen terug'],
          ],
          why: 'De eerste twee samen zijn een heel antwoord. De derde begint als erkenning, en ‘maar’ haalt die weg voordat de ander er iets aan heeft.',
        },
      ],
      practice: [
        {
          q: 'Je snapt nog niet waarom een collega zijn plan wil. Je bent het waarschijnlijk oneens. Zet je stappen in volgorde.',
          kind: 'order',
          hint: 'Welke stap kun je niet zetten zolang je een andere nog niet hebt gezet?',
          items: [
            'Vragen wat hij ermee wil bereiken',
            'Zijn antwoord in je eigen woorden teruggeven',
            'Zeggen wat jij dan zou doen, met één reden',
          ],
          why: 'Zonder zijn antwoord kun je niets teruggeven. En jouw kijk komt pas aan als hij heeft gehoord dat je hem begreep.',
        },
      ],
      situation: {
        scene: 'In een werksessie wil een collega vandaag al een nieuwe planning naar de klant sturen. Jij weet dat de leverdatum van een belangrijk onderdeel pas donderdag vaststaat.',
        ask: 'Zeg in twee zinnen dat je het anders ziet.',
        model: '“Je wilt dat de klant snel weet waar hij aan toe is, en dat wil ik ook. Ik zou de planning donderdag sturen, want dan staat de leverdatum vast.”',
        rubric: [
          'Je eerste zin noemt iets wat je echt begrijpt of deelt',
          'Je tweede zin zegt wat jij zou doen, met één reden',
          'Er zit geen ‘ja, maar’ in',
        ],
      },
      sayIt: 'Denk aan iets waar je het deze week niet mee eens was. Zeg het alsnog hardop in twee zinnen, met één reden en zonder ‘maar’.',
      terms: [
        { term: 'ja, maar', def: 'Een begin dat instemming geeft en die met het volgende woord weer terugneemt.' },
        { term: 'gedeeld doel', def: 'Wat jij en de ander allebei willen, ook als jullie een andere weg zien.' },
        { term: 'jouw kijk', def: 'Wat jij anders zou doen, gezegd als jouw voorstel, met één reden.' },
      ],
    },
    {
      id: 'speak.words.feedback',
      gist: 'Zeg feedback in vier zinnen, situatie, gedrag, effect en verzoek, binnen veertig seconden en over wat je zelf zag.',
      title: 'Feedback in vier zinnen',
      pre: [
        {
          q: 'Femke zet acties op het bord op ‘klaar’ terwijl ze nog niet klaar zijn. Je gaat er iets van zeggen. Welke zin kan ze het minst wegwuiven?',
          hint: 'Stel dat Femke zegt: “Dat valt wel mee.” Bij welke zin kun je iets aanwijzen?',
          options: [
            '“Je neemt de acties op het bord de laatste tijd niet serieus.”',
            '“Iedereen merkt dat je er met je hoofd niet bij bent.”',
            '“Actie 12 stond op klaar, en de kast is nog niet besteld.”',
            '“We moeten het eens hebben over hoe jij hier werkt.”',
          ],
          answer: '“Actie 12 stond op klaar, en de kast is nog niet besteld.”',
          why: 'Het bord en de bestelling kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier zinnen',
          teach: [
            'Feedback past in vier gewone zinnen: situatie, gedrag, effect en verzoek.\n\nDe eerste drie ken je misschien als SBI, met ‘impact’ voor het effect. Dat staat in Projecten, in de les “Feedback die aankomt”. Hier zeg je het hardop, met een verzoek als vierde zin. Snap je niet waarom hij het deed, vraag dat dan eerst.\n\nHet lijkt op ‘wat ik zie, denk en wil’ uit de les “Zacht, hard of helder”. Het verschil: je noemt eerst het moment, zodat de ander weet waarover het gaat.',
          ],
          why: [
            'Met vier vaste plekken hoef je onder spanning niet te zoeken, en je merkt zelf wanneer er een vijfde zin bij sluipt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'saw',
          title: 'Blijf bij wat je zag',
          teach: [
            'Waarneembaar gedrag is wat een camera had gezien of gehoord: “Je kwam om tien over zeven.” Niet “je bent slordig” of “het boeit je niet”.\n\nKluger en DeNisi (1996) legden veel studies naar feedback naast elkaar, uit het lab en van het werk. Gemiddeld hielp feedback, maar in ruim een derde van de gevallen werd de prestatie slechter. Het werkte minder goed als de aandacht van de taak naar de persoon verschoof. Dat dit ook voor jouw gesprek geldt, is onze stap.',
          ],
          why: [
            'Aan gedrag kan hij iets doen. Bij een oordeel over wie hij is, gaat zijn aandacht naar zichzelf verdedigen en blijft alles zoals het was.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'rest',
          title: 'Effect en verzoek',
          model: { id: 'speak.words.feedback.rest', after: 0 },
          teach: [
            'Het effect is iets wat jij zag gebeuren of zelf merkte, niet wat ‘iedereen’ ervan vindt. Het verzoek is één ding, met een moment erbij.\n\nWarmte mag, als het waar is en over hem gaat: “Je uitleg over lijn 2 hielp de nieuwe operator vorige week echt.” Gebruik zo’n zin niet als verpakking. Zeg hem omdat je hem meent.',
          ],
          why: [
            'Zonder effect snapt de ander niet waarom je erover begint, en zonder verzoek weet hij niet wat je morgen van hem wilt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Koen kwam drie weken op rij na de start van de overdracht.\n\nEerste idee: “Koen, zo kan het niet langer, je bent er nooit.” Hij noemt één dag dat hij op tijd was, en je punt is weg.\n\nSituatie: “Het gaat om de overdracht van maandag.”\nGedrag: “Je kwam tien minuten na de start binnen.”\nEffect: “De nachtploeg moest de storing voor jou opnieuw uitleggen.”\nVerzoek: “Ben je donderdag om zeven uur binnen?”',
          },
          ask: ['r3'],
        },
        {
          id: 'clock',
          title: 'Binnen veertig seconden',
          teach: [
            'Lees de vier zinnen hardop, rustig, met een stilte bij elk streepje. Het past ruim binnen veertig seconden. Houd je tijd over, vul die dan niet op.',
          ],
          why: [
            'Lang praten voelt zorgvuldig. Bij elke extra zin vindt de ander er iets bij om over te beginnen in plaats van over je punt.',
          ],
          voice: {
            kind: 'read',
            text: 'Koen, het gaat om de overdracht van maandag. | Je kwam tien minuten na de start binnen. | De nachtploeg moest de storing voor jou opnieuw uitleggen. | Ben je donderdag om zeven uur binnen?',
            seconds: 40,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'pauseAtMarks', 'clearEnd'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'real',
          title: 'Nu over een A3',
          teach: [
            'Nu een oefenronde: de A3 van je collega springt meteen naar een oplossing, en hij moet hem nog presenteren.\n\nZeg je vier zinnen. Situatie: toen je zijn A3 las. Gedrag: wat hij er wel en niet op zette. Effect: wat jij daardoor niet kon volgen. Verzoek: één ding, met een tijd.',
          ],
          why: [
            'Werk op papier lijkt veiliger om te bespreken dan gedrag. Toch is “je analyse deugt niet” net zo goed een oordeel als “je bent slordig”.',
          ],
          drill: { id: 'real', promptId: 'work:w23' },
          ask: ['r5'],
        },
      ],
      said: 'Wat collega’s zeggen: “Het duurde nog geen minuut, en ik wist wat ik woensdag anders moest doen.”',
      recall: [
        {
          q: 'Je collega beloofde de klant vanmorgen een rapport voor vrijdag, zonder met jou te overleggen. Daardoor moet jij je bezoek van donderdag verzetten. Je spreekt hem aan. Zet je zinnen in de goede volgorde.',
          kind: 'order',
          hint: 'Begin bij waar en wanneer. Eindig bij wat hij de volgende keer kan doen.',
          items: [
            '“Het gaat om het gesprek met de klant van vanmorgen.”',
            '“Je zei het rapport voor vrijdag toe zonder het mij te vragen.”',
            '“Daardoor moet ik mijn bezoek van donderdag verzetten.”',
            '“Vraag je het me de volgende keer eerst?”',
          ],
          why: 'Eerst het moment, dan wat hij deed, dan wat dat jou kostte, dan wat je vraagt. Begin je met het verzoek, dan weet hij niet waar het vandaan komt.',
        },
        {
          q: 'Je vindt dat een collega slordig rapporteert en gaat hem feedback geven. Je wilt eerst zeggen wat hij deed, zonder je oordeel. Welke zin kies je?',
          hint: 'Bij welke zin kunnen jullie samen iets openslaan om hem te controleren?',
          options: [
            '“Je rapport van vorige week was echt behoorlijk slordig.”',
            '“Je neemt het met de cijfers de laatste tijd niet zo nauw.”',
            '“In je rapport van vrijdag verschilden twee totalen.”',
            '“Het valt mij op dat de kwaliteit je de laatste tijd weinig boeit.”',
          ],
          answer: '“In je rapport van vrijdag verschilden twee totalen.”',
          why: 'Twee totalen die niet gelijk zijn, kun je aanwijzen. “Slordig” en “niet zo nauw” klinken als waarneming, maar zijn jouw conclusie.',
        },
        {
          q: 'Je gaf een collega feedback en hij antwoordt: “Dus jij vindt dat het mij niet interesseert?” Wat ging er waarschijnlijk mis?',
          hint: 'Waar denkt hij dat je het over had: over een moment of over hem?',
          options: [
            'Je zin ging over wie hij is, niet over wat hij deed',
            'Je sprak te kort, zodat hij je niet kon volgen',
            'Je gaf vooraf geen compliment om het effect te verzachten',
            'Je stelde geen vraag, dus hij wist niet wat je wilde',
          ],
          answer: 'Je zin ging over wie hij is, niet over wat hij deed',
          why: 'Hij praat over zichzelf, dus hij hoorde een oordeel over hoe hij is. Een compliment vooraf had dat niet veranderd. Zeg alsnog wat je zag, bijvoorbeeld: “Ik bedoel dat er vrijdag twee totalen niet klopten.”',
        },
        {
          q: 'Je collega zou een vergaderzaal reserveren voor een gesprek met een klant en vergat het. In je feedback wil je zeggen wat het gevolg was. Welke zin kun je het best gebruiken?',
          hint: 'Welk gevolg heb je zelf meegemaakt, en kan hij zich voorstellen?',
          options: [
            '“Iedereen in het team vindt dat heel erg vervelend.”',
            '“Ik stond met vier mensen van de klant op de gang.”',
            '“Dat is niet goed voor de sfeer en het vertrouwen hier.”',
            '“Als dit zo doorgaat, raken we die klant straks nog kwijt.”',
          ],
          answer: '“Ik stond met vier mensen van de klant op de gang.”',
          why: 'Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en over de sfeer of een klant die misschien weggaat kan hij met je in discussie.',
        },
        {
          q: 'Je wilt tegen een collega zeggen: “Je tekende zonder te tellen. We kwamen zes dozen tekort. Dat gaat bij jou al maanden zo. Tel je vanmiddag voordat je tekent?” Hij moet zich niet gaan verdedigen. Welke zin haal je eruit?',
          hint: 'Over welke zin gaat hij waarschijnlijk met je in discussie?',
          options: [
            '“Je tekende zonder te tellen.”',
            '“We kwamen zes dozen tekort.”',
            '“Dat gaat bij jou al maanden zo.”',
            '“Tel je vanmiddag voordat je tekent?”',
          ],
          answer: '“Dat gaat bij jou al maanden zo.”',
          why: 'Met deze zin gaat het opeens over maanden, en daar gaat hij zich tegen verdedigen. De andere zinnen zeggen wat hij deed, wat dat gaf en wat je van hem vraagt. Daar kan hij vanmiddag iets mee.',
        },
        {
          q: 'Een collega laat je zijn verbeterplan op één vel (een A3) zien. Je zegt: “Je tekende een nieuwe gereedschapskar, maar er staat niet bij waarom monteurs nu zoveel lopen. Daardoor kon ik die stap niet volgen.” Met welk verzoek sluit je af?',
          hint: 'Na welk verzoek weet hij wat hij vanmiddag gaat doen?',
          options: [
            '“Kun je de oplossing als geheel nog wat scherper bekijken?”',
            '“Zet je er vandaag bij wat je op de vloer hebt gezien?”',
            '“Denk je zelf dat de manager dit gaat geloven?”',
            '“Wil je een oplossing voortaan grondiger analyseren?”',
          ],
          answer: '“Zet je er vandaag bij wat je op de vloer hebt gezien?”',
          why: 'Nu weet hij wat hij moet toevoegen en wanneer: wat hij op de vloer zag, vandaag nog. Dat is precies wat er in zijn plan ontbrak. “Scherper” en “grondiger” zeggen niet wat hij moet doen.',
        },
      ],
      practice: [
        {
          q: 'Je geeft een collega feedback over de dagstart, in vier zinnen. Welke zin is de situatie, welke het gedrag, welke het effect en welke het verzoek?',
          kind: 'match',
          hint: 'Zoek eerst de zin die om iets vraagt, en dan de zin die alleen een moment noemt.',
          pairs: [
            ['“Het gaat om de dagstart van dinsdag.”', 'Situatie'],
            ['“Je praatte door Priya heen.”', 'Gedrag'],
            ['“Haar vraag over de planning kwam daarna niet meer terug.”', 'Effect'],
            ['“Laat je haar donderdag uitpraten?”', 'Verzoek'],
          ],
          why: 'Elke zin doet één ding. Staat er in de zin over gedrag al een gevolg of een oordeel, haal dat eruit en zet het bij effect of laat het weg.',
        },
      ],
      situation: {
        scene: 'Een collega heeft deze maand drie keer een meetsessie op de vloer op het laatste moment afgezegd. Gisteren stond je alleen bij de lijn, met een operator die er tijd voor had vrijgemaakt.',
        ask: 'Geef je feedback in vier zinnen.',
        model: '“Gisteren om twee uur zouden we samen meten. Je zegde tien minuten van tevoren af in de app. De operator had zijn pauze verzet, en ik stond daar alleen met hem. Laat je het voortaan een dag eerder weten als je niet kunt?”',
        rubric: [
          'Je noemt één moment, niet “vaak” of “de laatste tijd”',
          'Je gedrag en effect zijn dingen die je zelf zag of merkte',
          'Je eindigt met één verzoek en bent dan stil',
        ],
      },
      sayIt: 'Denk aan iets wat een collega deze week deed en wat beter kon. Zeg hardop je vier zinnen. Lukt het binnen veertig seconden?',
      terms: [
        { term: 'situatie', def: 'Wanneer en waar het was, zodat jullie over hetzelfde moment praten.' },
        { term: 'waarneembaar gedrag', def: 'Wat iemand deed of zei, zoals een camera het had kunnen vastleggen.' },
        { term: 'effect', def: 'Wat er door dat gedrag gebeurde of wat jij ervan merkte.' },
      ],
    },
    {
      id: 'speak.words.askortell',
      gist: 'Vraag als de ander iets weet of kan leren, zeg het als jij iets weet wat nu moet, en verpak geen oordeel als vraag.',
      title: 'Vragen of zeggen',
      pre: [
        {
          q: 'Je collega Hidde plant een meting op vrijdagmiddag. Jij weet dat de lijn dan stilstaat. Hij kan het vandaag nog verzetten. Wat zeg je tegen hem?',
          hint: 'Wie van jullie twee heeft iets wat de ander niet heeft?',
          options: [
            '“Vrijdagmiddag staat de lijn stil, dus dan meet je niets.”',
            '“Denk je zelf dat vrijdagmiddag een handig moment is?”',
            '“Hoe heb je die meting gepland, en waar let je dan op?”',
            '“Prima, laat me na vrijdag weten wat je hebt gemeten.”',
          ],
          answer: '“Vrijdagmiddag staat de lijn stil, dus dan meet je niets.”',
          why: 'Jij hebt een feit dat hij mist. Een vraag laat hem raden naar iets wat je in één zin kunt zeggen. “Een handig moment?” is jouw mening met een vraagteken.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Kies per persoon en moment',
          model: { id: 'speak.words.askortell.choose', after: 0 },
          teach: [
            'Vragen of zeggen kies je per persoon en per moment.\n\nVraag als de ander iets weet wat jij niet weet, als hij het zelf moet leren kunnen, en als er tijd is. Zeg het als jij een feit hebt dat hij mist, als de tijd krap is, of als hij om je mening vraagt. Kan iemand zich bezeren, dan zeg je het meteen.\n\nWelke stijl bij wie past, staat in Projecten, in de les “Coachen, instrueren of delegeren”. Dit is vakwijsheid.',
          ],
          why: [
            'Een goede vraag laat de ander zelf nadenken, en dat kost tijd. Is die tijd er niet, of heeft hij de kennis niet, dan voelt vragen als een overhoring.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'hidden',
          title: 'Een vraag met een oordeel erin',
          teach: [
            '“Vind je zelf niet dat dit wat snel gaat?” is geen vraag. Het is een verkapte mening: jouw oordeel met een vraagteken erachter. De ander hoort het oordeel en moet ook nog raden wat je wilt. Dat is slechter dan gewoon vragen of gewoon zeggen.\n\nDe test: kun je met elk antwoord iets? Wil je maar één antwoord horen, zeg dat dan zelf: “Ik vind dit te snel, want we hebben de oorzaak nog niet gezien.”',
          ],
          why: [
            'Wie merkt dat er een goed antwoord is, gaat dat zoeken of gaat dwarsliggen. In beide gevallen denkt hij niet meer na over het werk.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'switch',
          title: 'Wisselen als het niet werkt',
          teach: [
            'Werkt je keuze niet? Dan helpt openlijk wisselen: je doet het anders en zegt dat erbij.\n\nJe vroeg, en het blijft stil of draait rond: “Ik zeg nu gewoon wat ik zie.”\nJe zei het, en hij gaat zich verdedigen: “Misschien mis ik iets. Wat heb jij gezien?”',
          ],
          why: [
            'Zeg je hardop dat je wisselt, dan voelt het niet als een strikvraag die alsnog op jouw mening uitloopt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Nadia heeft voor de teamleiders een scherm gemaakt met veertien cijfers en laat het hun over een uur zien.\n\nJij vraagt: “Wat wil een teamleider hier morgenochtend mee doen?” Ze zegt: “Alles, gewoon het totaalplaatje.” Je vraagt: “En welk cijfer kijkt hij eerst?” Ze zegt: “Ligt eraan.”',
            ask: 'Wat doe je nu, en wat zeg je?',
            reveal: 'Je vragen draaien rond en de tijd dringt, dus je wisselt openlijk:\n\n“Ik stop met vragen en zeg wat ik zie. Ik zocht net een minuut naar de uitval. Voor de dagstart zou ik vier cijfers kiezen.”\n\nDan een vraag die echt open is: “Welke vier zou jij houden?” Elk antwoord helpt je verder.',
          },
          ask: ['r3'],
        },
        {
          id: 'drill',
          title: 'Eerst de vraag',
          teach: [
            'Nu een ronde Echte situaties: een leerling stelt een experiment voor dat duidelijk gaat mislukken. Jij bent coach. Er is tijd en een misser kost weinig, dus je vraagt.\n\nStel een vraag waarbij je met elk antwoord iets kunt, zoals naar wat hij verwacht te zien. Stop dan en laat hem denken.',
          ],
          why: [
            'Een experiment dat klein mislukt, kan hem meer leren dan jouw uitleg. Dat hangt af van wat het kost als het misgaat.',
          ],
          drill: { id: 'real', promptId: 'work:w32' },
          ask: ['r5'],
        },
        {
          id: 'tell',
          title: 'Kies opnieuw',
          teach: [
            'Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Dan hoor je dat het experiment over een uur start op een drukke lijn. Een fout kost een hele dienst productie.\n\nKies eerst: nog een vraag, of zeggen? Neem dan op wat je tegen hem zegt. Wissel je, zeg dat er dan bij. Geef wat je wilt en je reden, en sluit af met één echte vraag, voor als jij iets mist. Stop dan.',
          ],
          why: [
            'Dezelfde persoon kan op maandag een vraag nodig hebben en op dinsdag een duidelijke zin. Wat er veranderde, is de prijs van een misser.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat leerlingen zeggen: “Ik hoor liever wat je denkt dan dat ik het moet raden uit je vragen.”',
      recall: [
        {
          q: 'Een nieuwe collega laat je een offerte zien: “Zal ik hem zo versturen? De klant wacht erop.” Jij ziet dat het totaal niet klopt. Wat zeg je?',
          hint: 'Wat weet jij al, en wat vraagt hij van je?',
          options: [
            '“Wat vind je zelf van het totaal dat onderaan staat?”',
            '“Loop je het totaal voor het versturen nog een keer na?”',
            '“Laat mij het totaal maar even doen, dan kan hij zo weg.”',
            '“Nog niet: het totaal klopt niet. Tel de regels nog eens op.”',
          ],
          answer: '“Nog niet: het totaal klopt niet. Tel de regels nog eens op.”',
          why: 'Hij vraagt of het goed is, er is haast, en jij ziet de fout. Zeg dus wat er mis is; hij kan hem zelf herstellen. Vraag je wat hij vindt, dan moet hij raden wat jij al weet. Neem je het over, dan weet hij de volgende keer nog niet waar het misging. Een vraag past als er tijd is.',
        },
        {
          q: 'Soms kun je beter iets vragen dan meteen zeggen wat jij vindt. In welke situatie past een vraag het best?',
          hint: 'Waar weet de ander meer dan jij, en is er nog ruimte om na te denken?',
          options: [
            'Een teamleider kent de storingen op zijn lijn beter dan jij',
            'Een stagiair gaat zo een dag lang op de verkeerde plek meten',
            'Je manager vraagt welke van twee plannen jij zou kiezen',
            'Je ziet een fout getal, en over tien minuten begint de presentatie',
          ],
          answer: 'Een teamleider kent de storingen op zijn lijn beter dan jij',
          why: 'Hij heeft kennis die jij mist, dus vraag ernaar. In de andere drie weet jij iets wat nu nodig is, of er wordt om je mening gevraagd. Dan zeg je het gewoon.',
        },
        {
          q: 'Een collega wil morgen een nieuwe looproute invoeren. De operators hebben hem nog niet gezien, en jij vindt dat dat eerst moet. Wat zeg je?',
          hint: 'Stel dat jij die collega bent. Na welke zin hoef je niet te raden wat er bedoeld wordt?',
          options: [
            '“Denk je niet dat de operators hier iets van gaan vinden?”',
            '“Prima, al had ik het zelf eerst aan de operators gevraagd.”',
            '“Laat hem eerst aan de operators zien, want zij lopen hem.”',
            '“Hoe denk je dat de operators er morgen op reageren?”',
          ],
          answer: '“Laat hem eerst aan de operators zien, want zij lopen hem.”',
          why: 'Je hebt een mening, dus zeg die, met je reden. In de twee vragen hoort hij dat er iets mis is, en moet hij raden wat. Bij “prima, al had ik…” hoort hij vooral prima, en gaat de route morgen gewoon in.',
        },
        {
          q: 'Je zei tegen Wouter: “Ik vind je planning te krap.” Hij legt nu al twee minuten uit waarom alles klopt, en jullie komen niet verder. Je wilt dat hij weer naar de planning kijkt in plaats van naar jou. Wat zeg je?',
          hint: 'Zeggen leverde verdediging op. Wat heb je nog niet geprobeerd?',
          options: [
            '“Tel de dagen maar na, dan zie je zelf dat het niet past.”',
            '“Ik draai het om: waar heb jij de meeste extra tijd ingebouwd?”',
            '“Merk je dat je nu vooral jezelf aan het verdedigen bent?”',
            '“Goed, we merken het wel als de eerste datum niet lukt.”',
          ],
          answer: '“Ik draai het om: waar heb jij de meeste extra tijd ingebouwd?”',
          why: 'Wouter is zijn planning aan het verdedigen. Door een echte vraag kijkt hij er weer naar, en zit er weinig extra tijd in, dan ontdekt hij dat zelf. Zeg je nog eens dat het niet past, dan verdedigt hij zich weer. Afwachten lost de krappe planning niet op.',
        },
        {
          q: 'Je coacht een leerling. Hij wil een uur lang aan één werkbank zijn handelingen in een andere volgorde doen. Jij verwacht dat het niet werkt, maar stelt een vraag, zodat hij ervan leert. Wanneer zou je het wél gewoon zeggen?',
          hint: 'Zoek wat er in de situatie zelf verandert, en niet alleen in het gesprek.',
          options: [
            'Als een tweede coach ook denkt dat zijn volgorde niet gaat werken',
            'Als hij je vraag moeilijk vindt en er even over moet nadenken',
            'Als hij zijn plan al aan een paar collega’s heeft laten zien',
            'Als er straks een spoedorder over diezelfde werkbank moet',
          ],
          answer: 'Als er straks een spoedorder over diezelfde werkbank moet',
          why: 'Dan kost een misser ineens veel, en is de ruimte om te leren weg. Dat een ander het met je eens is, maakt het nog steeds een verwachting. En nadenken is juist wat je vraag moest doen.',
        },
        {
          q: 'Soms kun je een collega beter vragen stellen, soms beter zeggen wat jij weet. Wat doe je in elk van deze situaties?',
          kind: 'match',
          hint: 'Kijk per situatie wie iets weet wat de ander mist, en hoeveel haast er is.',
          pairs: [
            ['Een operator kent de machine beter dan jij, en er is tijd', 'Vragen en luisteren'],
            ['Jij hebt een feit dat je collega mist, en het moet vandaag', 'Het zeggen, met je reden'],
            ['Je stelt al tien minuten vragen en komt niet verder', 'Hardop zeggen: ik stop met vragen, dit zie ik'],
          ],
          why: 'De keuze volgt uit wie wat weet en hoeveel tijd er is. En een keuze die niet werkt, mag je veranderen.',
        },
      ],
      practice: [
        {
          q: 'Je bespreekt met een collega een stilstand aan station 3 en wilt weten wat er gebeurde. Sommige vragen zijn eigenlijk een oordeel met een vraagteken erachter. Welke zinnen zijn echte vragen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kun je bij de vraag met elk antwoord iets, of hoop je op één antwoord?',
          options: [
            '“Wat zag je gebeuren vlak voor de stop?”',
            '“Is jouw antwoord niet een beetje kort door de bocht?”',
            '“Waarom heb je niet gewoon de cijfers gepakt?”',
            '“Wie stond erbij toen de band stilviel?”',
            '“Denk je niet dat de ploeg dit gaat haten?”',
          ],
          answers: ['“Wat zag je gebeuren vlak voor de stop?”', '“Wie stond erbij toen de band stilviel?”'],
          why: 'Op deze twee kan elk antwoord jullie verder helpen. In de andere drie zit het oordeel al: te kort door de bocht, cijfers vergeten, de ploeg is tegen.',
        },
      ],
      situation: {
        scene: 'Een collega wil morgen in de stuurgroep een besparing noemen die hij uit één week data heeft berekend. Hij vraagt je niets.',
        ask: 'Kies vragen of zeggen, spreek het uit, en bedenk wat je zegt als dat niet werkt.',
        model: '“Ik zeg het je liever nu dan morgen: noem het een eerste schatting, want we hebben maar één week gemeten.” Gaat hij zich verdedigen: “Misschien mis ik iets. Wat maakt dat die week een gewone week was?”',
        rubric: [
          'Bij zeggen staat je punt voorop, met een reden',
          'In je vraag zit geen verstopt oordeel',
          'Je wisselt openlijk als de eerste keuze niet werkt',
        ],
      },
      sayIt: 'Denk aan een vraag die je laatst stelde terwijl je het antwoord al wist. Zeg nu hardop wat je eigenlijk vond, met je reden.',
      terms: [
        { term: 'verkapte mening', def: 'Een vraag waarbij je maar één antwoord wilt horen.' },
        { term: 'echte vraag', def: 'Een vraag waarbij je met elk antwoord iets kunt.' },
        { term: 'openlijk wisselen', def: 'Hardop zeggen dat je van vragen naar zeggen gaat, of andersom.' },
      ],
    },
    {
      id: 'speak.words.badnews',
      gist: 'Zet slecht nieuws voorop, na hooguit één waarschuwende zin, wees dan stil en maak het niet kleiner als de reactie komt.',
      title: 'Slecht nieuws voorop',
      pre: [
        {
          q: 'Je moet teamleider Ilse vertellen dat haar nieuwe heftafel zes weken later komt. Zij moet er haar planning op aanpassen. Waarmee begin je?',
          hint: 'Na welke zin weet ze wat er voor haar verandert?',
          options: [
            '“Ik heb minder goed nieuws over je heftafel. Heb je even tijd?”',
            '“Hoe kijk je op dit moment zelf tegen de planning aan?”',
            '“Bij de leverancier van je heftafel loopt het op dit moment niet zo.”',
            '“Je heftafel komt later: niet op 1 maart, maar op 12 april.”',
          ],
          answer: '“Je heftafel komt later: niet op 1 maart, maar op 12 april.”',
          why: 'Ze weet meteen wat er verandert. Na elke andere opening moet ze nog raden wat het voor haar planning betekent.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Het nieuws voorop',
          teach: [
            'Bij slecht nieuws wil je eerst uitleggen. Draai het om en zet het nieuws voorop: eerst wat er verandert, dan pas waarom. “De meting van vorige week kunnen we niet gebruiken.”\n\nTwee Amerikaanse onderzoekers legden 145 mensen bedachte slechte berichten voor, telkens in twee versies. De meesten hechtten het meest aan duidelijk en direct (Manning en Amare, 2017). Ze stelden zich het nieuws alleen voor. De stap naar jouw gesprek is onze stap.\n\nVroeg melden staat in Projecten, in de les “Eerlijke status”.',
          ],
          why: [
            'Tijdens een aanloop voelt de ander dat er iets komt en gaat hij raden. Hij luistert dan waar het heen gaat, niet naar wat je uitlegt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'warn',
          title: 'Eén waarschuwende zin',
          teach: [
            'Soms helpt één korte zin vooraf: “Ik heb slecht nieuws over de planning.” Komt het nieuws er direct achteraan, dan staat het nog steeds voorop.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. In het onderzoek kozen mensen bij nieuws over een relatie of ontslag ook voor zo’n korte buffer, en bij feiten, zoals brand, niet. Dat het bij een beloofde datum helpt, is vakwijsheid.\n\nKan iemand gewond raken? Sla de zin dan over.',
          ],
          why: [
            'Een waarschuwing geeft de ander twee tellen om te gaan zitten. Wordt het een alinea, dan is het weer een aanloop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'silence',
          title: 'En dan stil',
          model: { id: 'speak.words.badnews.silence', after: 0 },
          teach: [
            'Na het nieuws stop je. Niet meteen de oorzaak, niet meteen je herstelplan, geen “maar het goede nieuws is”.\n\nDe ander is bezig: met zijn agenda, zijn baas, de klant aan wie hij iets beloofde. Wat je nu zegt, hoort hij half. Tel in je hoofd tot vijf. Komt er niets, vraag dan: “Wil je eerst de oorzaak horen, of wat ik voorstel?”',
          ],
          why: [
            'De eerste vraag van de ander vertelt wat hem het meest raakt. Vul je de stilte, dan beantwoord je vragen die hij niet had.',
          ],
          ask: ['r2'],
        },
        {
          id: 'react',
          title: 'De eerste reactie',
          teach: [
            'Reken op een eerste reactie: boosheid, ongeloof, “kan het echt niet?”. Benoem wat je hoort: “Ik snap dat dit slecht valt, je hebt die datum genoemd.” Laat het nieuws even groot. Zeg niet “misschien worden het twee weken” omdat hij schrikt.\n\nZeg daarna wat vaststaat, wat nog open is en wanneer hij meer hoort. Beloof wat je kunt waarmaken. Meer over zo’n gesprek staat in Projecten, “Moeilijke gesprekken”.',
          ],
          why: [
            'Maak je het nieuws kleiner om de sfeer te redden, dan plant hij met iets wat niet klopt, en moet je het later nog eens brengen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je maakte een fout in een berekening: de besparing is half zo groot als je vorige week zei. De productiemanager heeft jouw getal al in zijn plan gezet.\n\nJij: “Ik heb slecht nieuws over de besparing. Die is half zo groot als ik zei.”\nHij: “Dat meen je niet. Ik heb dat getal al doorgestuurd.”',
            ask: 'Wat zeg je nu, en wat laat je weg?',
            reveal: '“Ik snap dat dit vervelend is, je hebt het al gedeeld. Het blijft de helft: ik heb elke ploeg dubbel geteld. Dat is mijn fout. De meting zelf klopt. Vanmiddag om vier uur krijg je het nieuwe getal op één blad, om door te sturen.”\n\nWeg laat je: “misschien valt het nog mee”, een lange verontschuldiging en hoe druk je het had.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'say',
          title: 'Zeg het de sponsor',
          teach: [
            'Nu hardop. De go-live van 1 maart wordt 22 maart, omdat de koppeling met het voorraadsysteem nog niet werkt. De sponsor spreekt, jij antwoordt.\n\nGeef het nieuws, met hooguit één waarschuwende zin ervoor, en wees stil. Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort. Vrijdag heb je de nieuwe planning.\n\nHad je de nieuwe datum nog niet gezegd? Begin daar dan mee in je tweede antwoord.',
          ],
          why: [
            'Het nieuws zeggen lukt op papier makkelijk. Het moeilijke moment is de seconde na zijn reactie, en die oefen je door hem te horen.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Je wilde me spreken. Ik heb tien minuten, dus vertel: hoe staan we ervoor?',
              'Ho, wacht. Ik heb 1 maart al aan de directie beloofd. Die datum moet gewoon blijven staan.',
            ],
            seconds: 75,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'heldLine', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sponsors zeggen: “Ik was niet blij, maar ik kon er dezelfde middag iets mee.”',
      recall: [
        {
          q: 'Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanners te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?',
          hint: 'Bij welke zin hoeft hij niet zelf te bedenken wat het voor hem betekent?',
          options: [
            '“De trainer voor de scanners is gisteren ziek geworden.”',
            '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
            '“Ik heb een voorstel voor je rooster van de komende twee weken.”',
            '“Met de nieuwe scanners zelf is niets mis, die liggen al klaar.”',
          ],
          answer: '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
          why: 'Dit is wat er voor hem verandert. De zieke trainer is de oorzaak: waar, en die komt daarna. Bij het voorstel en de goede scanners hoort hij nog niet eens dat er iets vervalt.',
        },
        {
          q: 'Soms zeg je vóór slecht nieuws eerst: “Ik heb minder leuk nieuws voor je.” Dan kan de ander zich even schrap zetten. Bij welk nieuws past dat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Vraag je bij elk geval af: raakt het de ander zelf, en moet er nu meteen iets gebeuren?',
          options: [
            'Een operator staat op het punt een machine met een losse afscherming te starten',
            'Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd',
            'Een collega hoort dat de planning pas morgen wordt geprint',
            'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt',
            'Een collega hoort dat zijn voorstel voor de klant is afgewezen',
          ],
          answers: ['Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd', 'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt', 'Een collega hoort dat zijn voorstel voor de klant is afgewezen'],
          why: 'Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een planning die een dag later hangt is lastig, maar gaat niet over hem.',
        },
        {
          q: 'Je vertelde Ilse net dat haar heftafel zes weken later komt. Je kunt nog veel uitleggen. Je bent even stil, en zij zegt ook niets. Je wilt nu vertellen wat voor haar het belangrijkst is. Wat zeg je?',
          hint: 'Wie weet op dit moment het best wat zij nodig heeft?',
          options: [
            '“De maker van je heftafel wacht op een onderdeel.”',
            '“Misschien komt hij toch iets eerder, hoor.”',
            '“Wat wil je nu als eerste van me weten?”',
            '“Neem de tijd, ik bel je volgende week.”',
          ],
          answer: '“Wat wil je nu als eerste van me weten?”',
          why: 'Zij weet het best wat ze nu wil horen: de oorzaak, haar planning of iets anders. Begin jij over de oorzaak, dan kies jij dat voor haar. “Misschien eerder” is hoop zonder grond, en met een week wachten laat je haar ermee zitten.',
        },
        {
          q: 'Je vertelde de sponsor, die je project betaalt, dat de oplevering drie weken later wordt. Hij zegt: “Drie weken? Maak er twee van.” Dat lukt echt niet, maar je wilt hem aan je kant houden. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Let op twee dingen: blijft het nieuws even groot, en weet hij wat er nu gebeurt?',
          options: [
            '“Ik snap dat twee je zou helpen. Het blijft drie, en vrijdag laat ik zien waar de tijd in zit.”',
            '“Het blijft drie weken. Twee kan ik niet waarmaken, want het systeem werkt nog niet.”',
            '“Twee weken wordt krap, maar ik ga mijn best doen om daar dicht in de buurt te komen.”',
            '“Dat begrijp ik. Laten we twee à drie weken zeggen en kijken hoe het de komende tijd loopt.”',
          ],
          answer: '“Ik snap dat twee je zou helpen. Het blijft drie, en vrijdag laat ik zien waar de tijd in zit.”',
          close: '“Het blijft drie weken. Twee kan ik niet waarmaken, want het systeem werkt nog niet.”',
          why: 'Twee antwoorden blijven bij drie weken. Het beste laat ook merken dat je zijn wens begrijpt, en vrijdag kan hij zelf zien waar de tijd in zit. Het kortere antwoord past als hij het voor de derde keer vraagt en er niets meer te bespreken is.',
        },
        {
          q: 'Je moet iemand vertellen dat de oplevering later wordt. Je oefent hardop en hoort: “Eerst het goede nieuws: de tests lopen prima. Alleen wordt de oplevering wat later.” Wat is het probleem?',
          hint: 'Schrijf op wat de ander na deze zinnen zeker weet, en wat nog niet.',
          options: [
            'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
            'De oorzaak ontbreekt, en die hoort in je eerste zin te staan',
            'Je noemt de tests, en die horen in een ander gesprek thuis',
            'Je zegt niet dat je het vervelend vindt voor de ander',
          ],
          answer: 'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
          why: '“Alleen” en “wat later” maken het klein, en hoeveel later weet hij niet. De tests mag je noemen, na het nieuws.',
        },
      ],
      practice: [
        {
          q: 'Je moet een collega iets vertellen dat hem hard raakt, bijvoorbeeld dat zijn contract niet wordt verlengd. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Welke stap kun je pas zetten als de ander iets heeft gezegd of gedaan?',
          items: [
            'Eén zin dat je slecht nieuws hebt',
            'Het nieuws zelf',
            'Stil zijn tot de eerste reactie',
            'Benoemen wat je van de ander hoort',
            'Zeggen wat vaststaat en wanneer meer komt',
          ],
          why: 'De waarschuwing gaat vooraf aan het nieuws, en de stilte lokt de reactie uit. Die benoem je, en dan sluit je af met wat nu geldt.',
        },
      ],
      situation: {
        scene: 'Je klant heeft twee operators vrijgemaakt voor een verbeterweek die maandag begint, en de teamleider heeft zijn ploeg ingelicht. Vrijdagmiddag hoor je dat jij die week op een andere opdracht zit.',
        ask: 'Bel de teamleider. Wat zeg je, ook na zijn reactie?',
        model: '“Ik heb slecht nieuws over maandag. Ik kan de verbeterweek niet doen.” (stil) “Ik snap dat dit hard aankomt, je hebt je ploeg al ingelicht. Aan maandag kan ik niets veranderen. Maandag om tien uur hoor je van mij wie het kan overnemen of wanneer het wel kan.”',
        rubric: [
          'Het nieuws staat voorop, na hooguit één waarschuwende zin',
          'Na de reactie blijft het nieuws even groot',
          'Je zegt wat vaststaat en wanneer hij meer hoort',
        ],
      },
      sayIt: 'Denk aan slecht nieuws dat je laatst met een aanloop bracht. Zeg het opnieuw hardop: nieuws voorop, dan vijf tellen stil.',
      terms: [
        { term: 'nieuws voorop', def: 'Eerst zeggen wat er verandert, en pas daarna waarom.' },
        { term: 'waarschuwende zin', def: 'Eén korte zin die zegt dat er slecht nieuws komt, direct gevolgd door het nieuws.' },
        { term: 'eerste reactie', def: 'Wat de ander meteen zegt of doet, vaak ongeloof, boosheid of onderhandelen.' },
      ],
    },
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js).
  setPiece: {
    task: 'Geef je opdrachtgever of je teamleider in ongeveer een minuut een update over iets waar je nu aan werkt. Begin met je kernzin, vertel alleen wat de ander nodig heeft en eindig met één verzoek: wie, wat en wanneer.',
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace', 'phrases'], check: ['coreFirst', 'noShrink', 'oneRequest'], compare: 'none' },
  },
};

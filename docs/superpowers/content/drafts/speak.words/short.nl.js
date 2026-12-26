// speak.words (NL), onderwerp short: Kort en helder. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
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
          teach: [
            'Hoe kort ook, drie dingen schrap je niet. Gevaar: kan iemand gewond raken, dan zeg je dat als losse zin, meteen, ook tegen de leidinggevende op de vloer.\n\nOok je besluitvraag blijft: wat je van de ander nodig hebt. En je voorbehoud bij je cijfers: “Dit is op zes metingen.” Dat rijtje van drie komt uit de praktijk, niet uit onderzoek.',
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
            'Kort zijn over iets pijnlijks is een risico: je kunt iets waars zeggen en toch een verkeerd beeld geven. “De doorlooptijd is gedaald” klopt, maar de ander denkt: gelukt.\n\nRogers en collega’s (2017) onderzochten dat in onderhandelingen. De misleide partij vond het oneerlijk, vooral na een rechtstreekse vraag, en de spreker liep kans op een slechtere naam. Voor een update op het werk is dat niet getest; wij denken dat het daar ook opgaat.',
          ],
          why: [
            'Jij let op of je woorden kloppen, de ander op het beeld dat hij eraan overhield. Zo kun jij je eerlijk voelen en hij zich misleid.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Zeg wat je weglaat',
          teach: [
            'Je hoeft niet alles te vertellen om eerlijk te zijn. Zeg in drie korte stukken wat je nu niet vertelt, waarom niet, en wanneer de ander het hoort.\n\n“Bij de avonddienst speelt nog iets. Ik wil het eerst met hen nalopen. Donderdag hoort u het.” Wat iemand je in vertrouwen zei, geef je niet door zonder te vragen.',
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
  ],
};

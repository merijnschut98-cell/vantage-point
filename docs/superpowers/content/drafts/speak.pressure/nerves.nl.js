// speak.pressure (NL), onderwerp nerves: Zenuwen en kalmte. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.pressure.visible',
      gist: 'Je voelt je zenuwen sterker dan een ander ze ziet, dus je kunt beginnen terwijl ze er nog zijn.',
      title: 'Ze zien het minder dan jij denkt',
      pre: [
        {
          q: 'Na je eerste update zeg je tegen een collega: “Iedereen zag hoe zenuwachtig ik was.” Zij zat erbij. Wat zal ze waarschijnlijk zeggen?',
          hint: 'Wat kon jij voelen dat zij vanaf haar stoel niet kon meekrijgen?',
          options: [
            '“Ja, en ik zag het al voordat je begon te praten.”',
            '“Ik zag wel iets, maar veel minder dan jij nu denkt.”',
            '“Nee, daar was echt helemaal niets van te zien.”',
            '“Ja, en je handen trilden van begin tot eind.”',
          ],
          answer: '“Ik zag wel iets, maar veel minder dan jij nu denkt.”',
          why: 'Zo gaat het meestal: anderen zien minder dan jij denkt, maar wel iets. Jij voelt je hart en je handen, zij zien alleen de buitenkant. “Helemaal niets” is aardig bedoeld, maar vaak net te mooi.',
        },
      ],
      parts: [
        {
          id: 'inside',
          title: 'Van binnen harder dan van buiten',
          model: { id: 'speak.pressure.visible.inside', after: 0 },
          teach: [
            'Je eerste update voor het MT van een grote wasserij. Je hart bonst, je mond is droog, en je denkt: dit ziet iedereen.\n\nDat valt mee. Jij voelt je hart. Zij zien alleen wat naar buiten komt: een snelle zin, een hand die beweegt. Dat jij denkt dat ze alles zien, heet de transparantie-illusie.\n\nMinder zichtbaar is niet onzichtbaar. Soms ziet iemand het wel. Je nieuws over de lakens blijft daarmee hetzelfde.',
          ],
          why: [
            'In een cursus spreken dachten 93 studenten dat het publiek hen zenuwachtiger vond dan het publiek zelf aangaf (MacInnis en collega’s, 2010). Dat is een gemiddelde, en het waren studenten onder elkaar, geen MT.',
          ],
          ask: ['r0'],
        },
        {
          id: 'wait',
          title: 'Ze hoeven niet eerst weg',
          teach: [
            '“Als ik me wat zekerder voel, zeg ik iets.” Ondertussen is het overleg twee punten verder.\n\nJe kunt praten terwijl je hart bonst. Zeg het nuchter in jezelf: “Ik ben zenuwachtig, en ik begin.” Let op dat woordje ‘en’. Met ‘maar’ ga je eerst nog met jezelf in discussie.\n\nWil je je lijf een beetje helpen, dan doe je dat met je adem. Hoe, staat in “Adem onder spanning”, bij Hoe je het zegt.',
          ],
          why: [
            'Uit de praktijk: wachten op rust voelt verstandig, maar het moment wacht niet mee. En na je eerste zin heb je iets te doen, namelijk de tweede.',
          ],
          ask: ['r1'],
        },
        {
          id: 'them',
          title: 'Van jezelf naar de ander',
          model: { id: 'speak.pressure.visible.them', after: 0 },
          teach: [
            '“Hoe kom ik over?” Zolang je dat denkt, luister je met een half oor naar jezelf. Geef je hoofd een andere vraag: wat moet de ander nu van mij weten?\n\nDat heet je aandacht verleggen. Kies één persoon en maak je zin voor hem. Theo van de expeditie wil weten hoe laat zijn wagens klaarstaan. Daar heb je een antwoord op.',
          ],
          why: [
            'Op “zie ik er rustig uit?” komt midden in een zin geen antwoord. Op “wat wil Theo weten?” wel, en dat antwoord kun je meteen uitspreken.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'excuse',
          title: 'Begin niet met een bekentenis',
          teach: [
            '“Sorry, ik vind dit best spannend.” Het is eerlijk en het lucht even op. Maar nu gaat iedereen erop letten, ook wie nog niets had gemerkt.\n\nBegin met je nieuws. Vertel het van tevoren aan iemand die je vertrouwt, of erna. En vraagt iemand ernaar, ontken het dan niet: “Een beetje, ja.” Punt. En dan je eerste zin.',
          ],
          why: [
            'Je eerste zin vertelt mensen waar ze op moeten letten. Dat kun je weggeven aan je zenuwen, of aan het linnen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Esther geeft haar eerste update bij de wasserij. Haar handen zijn koud.\n\nWat ze eerst wilde zeggen: “Sorry, ik doe dit voor het eerst, dus het is een beetje spannend.”\n\nWat ze zegt: “Het hotellinnen komt weer op tijd terug. Alleen op zaterdag niet.”\n\nTheo vraagt: “Waarom op zaterdag niet?” Ze weet het antwoord en ze geeft het.\n\nIn de gang zegt ze: “Ik stond te trillen.” Theo denkt na. “O ja? Ik zat met die zaterdag in mijn hoofd.”',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Eerst raden, dan luisteren',
          teach: [
            'Het MT vraagt: “Hoe zit het met die verdwenen handdoeken?” De cijfers blijven straks in beeld.\n\nGeef jezelf vooraf een cijfer: hoe zenuwachtig ga je klinken, van 1 tot 10? Zeg dan je update, met het nieuws in je eerste zin.\n\nLuister terug alsof het een collega is, en geef weer een cijfer. Misschien is het lager. Is het hoger, kies dan één ding om te veranderen, bijvoorbeeld een tragere eerste zin.',
          ],
          why: [
            'Jij bent de zaal niet. Maar op een opname hoor je je stem zonder je hartslag erbij, en dat komt aardig in de buurt.',
          ],
          voice: {
            kind: 'free',
            text: 'In oktober raakten er 300 handdoeken per week zoek. Nu nog 120. Ze blijven achter bij sportscholen. Volgende week tellen we mee bij de grootste klant.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['calmerThanFelt', 'coreFirst'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je na een spannend overleg kunt horen: “Zenuwachtig? O. Dat had ik niet gezien.”',
      recall: [
        {
          q: 'Een stagiair komt uit zijn eerste presentatie. “Iedereen zag dat ik het warm had.” Jij zat in de zaal en zag een rode vlek in zijn hals, meer niet. Hij wil het eerlijk horen. Wat zeg je?',
          hint: 'Wat zag jij echt, en wat vult hij er zelf bij in?',
          options: [
            '“Ik zag een vlek in je hals. De rest voelde je zelf.”',
            '“Welnee, je stond daar alsof je dit al jaren doet.”',
            '“Dat zag iedereen wel, maar niemand vindt dat erg.”',
            '“Een beetje. Drink de volgende keer eerst wat water.”',
          ],
          answer: '“Ik zag een vlek in je hals. De rest voelde je zelf.”',
          why: 'Zo hoort hij wat er te zien was, en ook hoeveel er binnen bleef. “Niemand vindt dat erg” is vriendelijk, maar het bevestigt wat niet klopt: dat iedereen het zag. Water lost iets op waar hij niet naar vroeg.',
        },
        {
          q: 'Jouw punt is aan de beurt: de lift voor de wagens hapert. Je hart bonst en je zin ligt klaar. De voorzitter kijkt rond en wil bijna door. Die lift moet deze week nog gemaakt worden. Wat doe je?',
          hint: 'Wat is er over een halve minuut nog mogelijk, en wat niet meer?',
          options: [
            'Je ademt uit tot je hart rustiger klopt, en steekt dan je hand op',
            'Je mailt je punt vanmiddag, want op papier zeg je het beter',
            'Je zegt je zin over de lift, met een hart dat nog bonst',
            'Je zegt dat je er volgende week graag op terugkomt',
          ],
          answer: 'Je zegt je zin over de lift, met een hart dat nog bonst',
          why: 'Je zin ligt klaar, en je hart hoeft daar niet eerst voor te bedaren. Rustig uitademen is een goed idee vóór het overleg. Nu kost het je de beurt, en dan praat er deze week niemand meer over die lift.',
        },
        {
          q: 'Je staat voor zes chauffeurs en denkt: ik praat vast te snel. Je wilt met je aandacht bij hen zijn, en niet bij hoe jij overkomt. Welke gedachten helpen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke vragen kun je beantwoorden met iets wat je straks hardop zegt?',
          options: [
            '“Kijkt er iemand alsof hij dit saai vindt?”',
            '“Wat moeten zij weten voordat ze wegrijden?”',
            '“Als ik trager praat, kom ik dan zekerder over?”',
            '“Wie van hen rijdt vandaag langs het hotel?”',
            '“Wat wil de man vooraan over zijn rit weten?”',
          ],
          answers: [
            '“Wat moeten zij weten voordat ze wegrijden?”',
            '“Wie van hen rijdt vandaag langs het hotel?”',
            '“Wat wil de man vooraan over zijn rit weten?”',
          ],
          why: 'Op deze drie heb je een antwoord, en dat is meteen iets om te zeggen. “Kijkt er iemand alsof hij dit saai vindt?” lijkt ook over hen te gaan. Maar je zoekt dan nog steeds naar wat ze van jou vinden.',
        },
        {
          q: 'Over een minuut geef je een update over de drukte van afgelopen zaterdag. Je buurvrouw fluistert: “Zenuwachtig?” Dat ben je. Je wilt niet liegen, en je wilt straks met je nieuws beginnen, niet met je zenuwen. Wat zeg je?',
          hint: 'Eén van de antwoorden doet allebei.',
          options: [
            '“Een beetje, ja. Ik begin zo met zaterdag.”',
            '“Valt wel mee. Ik begin zo met zaterdag.”',
            '“Best wel. Kun je het aan mijn gezicht zien?”',
            '“Ja. Ik zeg het straks maar even, dan is het eruit.”',
          ],
          answer: '“Een beetje, ja. Ik begin zo met zaterdag.”',
          why: 'Het is eerlijk, en je denkt meteen weer aan wat je gaat vertellen. Vraag je of ze het aan je gezicht ziet, dan sta je daar straks nog aan te denken. En vertel je het aan iedereen, dan begin je juist met je zenuwen.',
        },
        {
          q: 'Je nam een korte update op. Vooraf dacht je dat je zenuwen als een 8 van 10 zouden klinken; bij het terugluisteren hoor je een 5. Alleen je eerste zin gaat veel te snel. Wat doe je bij de tweede opname?',
          hint: 'Eén ding viel op. Hoeveel moet je dan veranderen?',
          options: [
            'Je begint pas met opnemen als je je rustiger voelt',
            'Je zegt de hele update trager en let op je woorden',
            'Je zegt je eerste zin trager en laat de rest zo',
            'Je zegt er eerst bij dat je dit nog spannend vindt',
          ],
          answer: 'Je zegt je eerste zin trager en laat de rest zo',
          why: 'De rest was goed, dus dat laat je staan. De hele update trager klinkt grondig, maar dan luister je tijdens het praten weer naar jezelf. En wachten tot je rustig bent, kan in het echt ook niet. In een onderzoek dacht wie een gênant T-shirt droeg dat de halve zaal het zag. Het was hooguit een kwart.',
        },
      ],
      practice: [
        {
          q: 'Je oom houdt een toespraak op een bruiloft. Wat voelt hij, en wat zie jij vanaf tafel zes? Koppel.',
          kind: 'match',
          hint: 'Zoek bij elk gevoel het kleine dingetje dat ervan naar buiten komt.',
          pairs: [
            ['Zijn mond is zo droog als karton', 'Hij neemt een slokje water'],
            ['Zijn knieën knikken achter de tafel', 'Je ziet een tafel met een bloemstuk'],
            ['Hij wil dat het voorbij is', 'Hij leest het laatste stukje wat sneller'],
          ],
          why: 'Wat voor hem heel groot is, is voor jou een slokje water en een bloemstuk. Aan tafel zes vraagt iemand zich ondertussen af wanneer de taart komt.',
        },
      ],
      situation: {
        scene: 'Je zit voor het eerst bij de directie van een wasserij. Je handen zijn koud. De directeur zegt: “Ga je gang.” Je nieuws: de machine die de lakens vouwt, loopt sinds maandag niet meer vast. De ploeg haalt nu elke middag het stof eruit.',
        ask: 'Wat zijn je eerste twee zinnen?',
        model: '“De vouwmachine loopt sinds maandag niet meer vast. De ploeg haalt er nu elke middag het stof uit.”',
        rubric: [
          'Je begint met het nieuws',
          'Je zegt niets over je zenuwen of over je eerste keer',
          'Je tweede zin vertelt iets wat de directeur wil weten',
        ],
      },
      sayIt: 'Wanneer voelde je deze week spanning tijdens het praten? Zeg in twee zinnen wat jij voelde, en wat een ander daarvan kon zien.',
      terms: [
        { term: 'transparantie-illusie', def: 'Het idee dat anderen aan je zien wat je voelt, terwijl ze er minder van zien dan je denkt.' },
        { term: 'aandacht verleggen', def: 'Van “hoe kom ik over?” naar “wat moet de ander nu weten?”' },
      ],
    },
    {
      id: 'speak.pressure.start',
      gist: 'Leg je eerste twee zinnen woord voor woord klaar, en begin met sta stil, adem uit, kijk iemand aan, praat.',
      title: 'Je eerste dertig seconden',
      pre: [
        {
          q: 'Over tien minuten open je een workshop. De inhoud zit goed, maar het begin vind je altijd het spannendst. Wat doe je met die tien minuten?',
          hint: 'Wanneer heb je straks het minste ruimte in je hoofd om iets te bedenken?',
          options: [
            'Je leest al je slides nog één keer rustig door',
            'Je zegt je eerste twee zinnen een paar keer hardop',
            'Je schrijft je hele opening uit en leest die straks voor',
            'Je bedenkt antwoorden op de lastigste vragen',
          ],
          answer: 'Je zegt je eerste twee zinnen een paar keer hardop',
          why: 'Het begin vind je het spannendst, dus juist dat stukje wil je niet meer hoeven zoeken. Je hele opening voorlezen lijkt nog veiliger, maar dan kijk je naar je blad en niet naar de groep.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'Je eerste zin ligt klaar',
          teach: [
            'Je opent een workshop voor acht planners van een busbedrijf. Ze zijn allemaal ouder dan jij. En nu moet je ook nog een zin verzinnen.\n\nDoe dat dus vooraf. In Projecten, bij “Jezelf leiden”, las je dat je de start woord voor woord voorbereidt. Schrijf twee zinnen op en zeg ze hardop, tot het lukt terwijl je uit het raam kijkt. Voor de rest zijn een paar woorden op een kaartje genoeg.',
            'Schrijf in spreektaal. “Het doel van deze sessie is het inventariseren van knelpunten” staat goed in een mail. Hardop struikel je erover.\n\n“Na vanochtend weten we welke ritten elke week schuiven.” Die zin zeg je ook met een droge mond.',
          ],
          why: [
            'Ralph Behnke deed onderzoek naar spreekangst. Volgens hem is de spanning in je lijf het hoogst op het moment dat je begint (interview, 1999). Een zin die klaarligt, hoef je dan niet te zoeken.',
            'Een zin met veel lange woorden vraagt om precies te onthouden. Een zin die je ook aan de keukentafel zou zeggen, komt vanzelf terug.',
          ],
          ask: ['r0'],
        },
        {
          id: 'stand',
          title: 'Eerst staan, dan praten',
          model: { id: 'speak.pressure.start.stand', after: 0 },
          teach: [
            'Veel mensen beginnen al onderweg: ze praten tegen de kabel van de beamer. Neem liever elke keer dezelfde vaste start:\n\n1. Ga op je plek staan, met je handen leeg.\n2. Adem rustig uit.\n3. Kijk één iemand aan, het liefst iemand die vriendelijk kijkt.\n4. Zeg je eerste zin.\n\nHet duurt een paar tellen. Voor jou voelt dat lang. Voor hen begint er iemand.',
          ],
          why: [
            'Uit de praktijk: als de volgorde vastligt, hoef je op het spannendste moment niets te kiezen. Meer over die uitademing staat in “Adem onder spanning”.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wobble',
          title: 'Als het begin tegenzit',
          teach: [
            'De beamer blijft zwart. Iemand komt te laat binnen. Of je struikelt over je eigen eerste zin. Dat hoort erbij, en je antwoord is steeds hetzelfde: stop, wacht tot het rustig is, en zeg je eerste zin nog een keer. Uitleg is niet nodig.\n\nLaat je begin ook nooit van het scherm afhangen. Je eerste zin moet kunnen terwijl de beamer nog opstart.',
          ],
          why: [
            'Als je uitlegt wat er misging, gaat het begin van je workshop over een kabel. Zeg je de zin gewoon opnieuw, dan begint daar je verhaal.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Esther staat voor de acht planners. Ze heeft haar eerste zin half gezegd, en dan gaat de deur open. “Sorry, file.” Een stoel schuift over de vloer.\n\nEsther wacht. Ze knikt naar de man. Als hij zit, ademt ze uit, kijkt naar Theo, die vooraan zit, en zegt de hele zin: “Na vanochtend weten we welke ritten elke week schuiven.”\n\nTheo zegt: “Lijn 12. Dat kan ik je nu al vertellen.”\n\n“Mooi,” zegt Esther. “Dan is dat de eerste op het bord.”',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'round',
          title: 'Een ronde met stiltes',
          teach: [
            'Nu een ronde Pauze, geen eh. Je praat over een onderwerp, en waar je ‘eh’ zou zeggen, ben je even stil.\n\nHet onderwerp: waarom mensen zich verzetten tegen verandering. Bedenk vooraf alleen je eerste zin. Ga staan, adem uit, kijk naar één punt in de kamer en zeg hem. De rest verzin je onderweg.',
          ],
          why: [
            'Na je vaste zin komt altijd een stuk dat niet vastligt. Hier oefen je die overgang: een stilte aan het eind van een zin, en dan pas de volgende.',
          ],
          drill: { id: 'pause', promptId: 'topic:t22' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Openen, en dan een vraag',
          teach: [
            'Nu het echte werk. Acht planners kijken je aan. Doe je vaste start en zeg twee of drie zinnen: wat er na vanochtend klaar is, en wat jullie eerst gaan doen.\n\nDaarna onderbreekt iemand je, en hij heeft weinig zin. Geef hem een kort antwoord. Ga dan weer naar je eerste zin of naar de eerste stap.',
          ],
          why: [
            'Een opening oefenen lukt ook onder de douche. Daar zegt alleen nooit iemand dat hij het druk heeft.',
          ],
          voice: {
            kind: 'reply',
            text: 'Tot elf uur. Dan ligt er een lijst van de ritten die elke week schuiven, en kiezen we er twee om aan te pakken. Eerste stap: iedereen schrijft drie ritten op.',
            lines: [
              'Goedemorgen. Volgens mij zijn we compleet. Begin maar.',
              'Even hoor. Hoe lang gaat dit duren? Mijn telefoon staat roodgloeiend, en over die ritten hebben we het al vaker gehad.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat een ervaren trainer je kan zeggen: “Leer je eerste zin. De rest weet je al.”',
      recall: [
        {
          q: 'Je vraagt twaalf chauffeurs om samen een plek te kiezen voor gevonden voorwerpen. Je wilt een eerste zin die makkelijk te zeggen is, en waarin ze horen wat er straks anders is. Welke kunnen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zeg ze hardop, in één adem. Wat zie je dan voor je?',
          options: [
            '“Het doel is het centraliseren van gevonden voorwerpen.”',
            '“Straks heeft een verloren paraplu altijd dezelfde plek.”',
            '“We gaan het vandaag hebben over gevonden voorwerpen.”',
            '“Fijn dat jullie er zijn. Ik zal eerst vertellen wie ik ben.”',
            '“Vanaf morgen hoef je met die ene want niet meer rond te rijden.”',
          ],
          answers: [
            '“Straks heeft een verloren paraplu altijd dezelfde plek.”',
            '“Vanaf morgen hoef je met die ene want niet meer rond te rijden.”',
          ],
          why: 'De paraplu en de want zie je voor je, en je zegt ze zonder struikelen. “Het doel is het centraliseren” zegt hetzelfde in schrijftaal. En “we gaan het hebben over” noemt het onderwerp, niet wat er verandert.',
        },
        {
          q: 'Je gaat een overleg openen. Je tas staat nog op tafel en je hebt een kabel in je hand. Acht mensen worden stil. Zet je stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet klaar zijn voordat je iemand aankijkt? En wat komt pas als je iemand hebt?',
          items: [
            'Je legt de kabel weg en gaat stilstaan',
            'Je ademt rustig uit, je kijkt nog naar niemand',
            'Je kijkt de vrouw bij het raam aan, zij kijkt terug',
            '“Om elf uur weten we waar het vastloopt.”',
          ],
          why: 'Eerst je handen leeg en je voeten stil. Je ademt uit vóór je iemand aankijkt, want daarna volgt meteen je zin. Kijk je haar eerst aan en adem je dan nog rustig uit, dan vraagt ze zich af of er iets is.',
        },
        {
          q: 'Je eerste zin moest zijn: “Om vier uur hangt het nieuwe rooster er.” Het werd: “Om vier uur hebben we… hangen we…” Iedereen kijkt je aan. Wat zeg je nu?',
          hint: 'Welke zin willen ze eigenlijk horen?',
          options: [
            '“Sorry, ik begin opnieuw. Ik moet er even in komen.”',
            '“Het rooster dus. Dat is nieuw, en het hangt er zo.”',
            '“Om vier uur hangt het nieuwe rooster er.”',
            '“Afijn, jullie snappen vast wat ik bedoel.”',
          ],
          answer: '“Om vier uur hangt het nieuwe rooster er.”',
          why: 'Even stil, en dan de hele zin. Meer hebben ze niet nodig. Sorry zeggen is netjes, maar dan gaat je tweede begin over wat er misging. Met “het hangt er zo” vertel je verder, maar vier uur heeft dan niemand goed gehoord.',
        },
        {
          q: 'Je bent net twee zinnen op weg in je opening. Er komt iemand binnen die zijn stoel over de vloer sleept. Niemand kan je nog verstaan. Je wilt dat de hele groep je begin hoort. Wat doe je?',
          hint: 'Wat hebben de anderen van je eerste zin meegekregen?',
          options: [
            'Je praat harder door, want de anderen waren wel op tijd',
            'Je wacht tot hij zit en zegt dan je eerste zin opnieuw',
            'Je wacht tot hij zit en vat samen wat hij heeft gemist',
            'Je maakt een grapje over de file en gaat dan verder',
          ],
          answer: 'Je wacht tot hij zit en zegt dan je eerste zin opnieuw',
          why: 'Het lawaai is dan weg, en iedereen hoort je begin in één keer goed. Samenvatten voor de laatkomer is vriendelijk, maar na twee zinnen valt er weinig samen te vatten, en de rest wacht op jou. Een grapje kan, als je daarna toch weer bij je eerste zin begint.',
        },
        {
          q: 'Je oefende hardop een praatje van een minuut. In de opname hoor je vijf keer ‘eh’, telkens vlak vóór een nieuwe zin. Morgen open je een overleg. Wat doe je dan anders?',
          hint: 'Op welke plek zit het? Wat zou daar kunnen staan?',
          options: [
            'Je leert je hele opening uit je hoofd, dan valt er geen gat',
            'Je praat iets sneller door van de ene zin in de andere',
            'Je knoopt je zinnen aan elkaar met ‘en’ of met ‘dus’',
            'Je maakt je zin af en bent stil tot je de volgende hebt',
          ],
          answer: 'Je maakt je zin af en bent stil tot je de volgende hebt',
          why: 'Het gat tussen twee zinnen mag er gewoon zijn; het hoeft alleen geen geluid te maken. Alles uit je hoofd leren lijkt de veilige weg, maar dan heb je geen zin meer over als je er één vergeet.',
        },
        {
          q: 'Je opent een overleg. Vlak na je eerste zin vraagt een planner: “Hoe lang gaat dit duren?” Het duurt tot elf uur, dat stond ook in de uitnodiging. Je wilt hem antwoord geven en meteen aan het werk. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Hij wil iets weten, en jij wilt verder. Waar eindigt jouw antwoord?',
          options: [
            '“Tot elf uur. Pak een stift, we beginnen met jouw ritten.”',
            '“Tot elf uur. Komt dat uit, of moet je eerder weg?”',
            '“Dat hangt van ons af. Als we doorwerken, gaat het snel.”',
            '“Ik snap dat je het druk hebt, dus ik houd het kort.”',
          ],
          answer: '“Tot elf uur. Pak een stift, we beginnen met jouw ritten.”',
          close: '“Tot elf uur. Komt dat uit, of moet je eerder weg?”',
          why: 'Hij weet hoe laat het klaar is, en jullie zijn begonnen. Vragen of het uitkomt is goed als hij de tijd nog niet kon weten. Hier stond die in de uitnodiging, en praat je eerst nog over de duur. Met “ik houd het kort” weet hij nog geen tijd.',
        },
      ],
      practice: [
        {
          q: 'Je zus houdt een toespraak op het feest van jullie ouders. Ze heeft vier eerste zinnen geprobeerd. Met welke is iedereen meteen bij je ouders?',
          hint: 'Over wie gaat de zin?',
          options: [
            '“Ik ben hier echt niet goed in, maar ik ga het proberen.”',
            '“Kan iedereen mij horen? Ook achterin, bij de bar?”',
            '“Papa kon niet dansen, en mama zei toch ja.”',
            '“Ik ben gevraagd om iets te zeggen, dus bij dezen.”',
          ],
          answer: '“Papa kon niet dansen, en mama zei toch ja.”',
          why: 'Hier zie je ze meteen staan, dertig jaar geleden, op elkaars tenen. De andere drie gaan over je zus, het geluid of de uitnodiging. Of iedereen haar hoort, vraagt ze vóór ze begint aan iemand bij de bar.',
        },
      ],
      situation: {
        scene: 'Vrijdagmiddag, de kantine van een busbedrijf. Je hebt vijf minuten met twaalf chauffeurs. Het koffieapparaat maalt en je collega zoekt nog een stopcontact. Je nieuws: maandag start het nieuwe rooster, twee weken op proef. Daarna mogen zij zeggen of het blijft.',
        ask: 'Wat doe je voordat je praat? En wat zijn je eerste twee zinnen?',
        model: 'Ik ga staan waar iedereen me ziet, wacht tot het apparaat klaar is en adem uit. Dan kijk ik de chauffeur vooraan aan: “Maandag start het nieuwe rooster, twee weken op proef. Daarna zeggen jullie of het blijft.”',
        rubric: [
          'Je staat stil en het is stil voordat je begint',
          'Je wacht niet op het scherm',
          'Je twee zinnen zijn spreektaal, met het nieuws voorop',
        ],
      },
      sayIt: 'Welk overleg open jij binnenkort, of waar zeg je als eerste iets? Zeg je eerste zin drie keer hardop, de laatste keer staand.',
      terms: [
        { term: 'vaste start', def: 'Elke keer dezelfde vier dingen: staan, uitademen, iemand aankijken, je eerste zin.' },
        { term: 'spreektaal', def: 'Zinnen zoals je ze aan tafel zou zeggen, niet zoals je ze in een mail zet.' },
      ],
    },
    {
      id: 'speak.pressure.blank',
      gist: 'Ben je de draad kwijt, zeg dan je laatste punt opnieuw, spring naar je kernzin of zeg het gewoon.',
      title: 'Als je de draad kwijt bent',
      pre: [
        {
          q: 'Halverwege je update is je hoofd leeg. Je weet nog wat je net vertelde, maar niet wat er nu komt. Wat probeer je als eerste?',
          hint: 'Wat heb je nog wel, en wat is er weg?',
          options: [
            'Je zoekt in je hoofd naar de zin die nu had moeten komen',
            'Je begint opnieuw bij het begin, dan kom je er vanzelf',
            'Je gaat door met een later punt dat je nog wel weet',
            'Je zegt in andere woorden nog eens wat je net vertelde',
          ],
          answer: 'Je zegt in andere woorden nog eens wat je net vertelde',
          why: 'Je laatste punt heb je nog, en vaak komt het volgende daar vanzelf achteraan. Zoeken naar de zin die weg is, doet bijna iedereen. Maar dat is nu juist de zin die je niet hebt.',
        },
      ],
      parts: [
        {
          id: 'back',
          title: 'Kijk achterom',
          teach: [
            'Stuurgroep van een meubelfabriek. Je zegt: “In de spuiterij gaat één op de zes kasten twee keer door de cabine.” En dan niets meer. Vijf gezichten.\n\nZoek niet naar de volgende zin. Pak je laatste punt en zeg het in andere woorden: “Dus elke dag doen ze daar werk dubbel.” Dat heet hier terugpakken. Terwijl jij praat, komt het vervolg vaak vanzelf: o ja, het stof.',
          ],
          why: [
            'Matt Abrahams, docent aan Stanford, raadt dit aan: richt je op wat je net zei, niet op wat er nog moet komen. Dat is zijn advies, geen proef. De zaal hoort alleen een samenvatting.',
          ],
          ask: ['r0'],
        },
        {
          id: 'core',
          title: 'Of spring naar je kernzin',
          teach: [
            'Soms is ook je laatste punt weg. Dan heb je nog je kernzin, uit “Je kernzin” bij Wat je zegt: die ene zin die ze moeten onthouden.\n\n“Waar het om gaat: er moet een deur komen tussen de zagerij en de spuiterij.” Je hebt een stuk overgeslagen, en dat weet alleen jij.\n\nWas dat stuk belangrijk, zeg het dan zodra het terugkomt: “Eén ding sloeg ik over.” Risico’s en kosten horen daar altijd bij.',
          ],
          why: [
            'Je kernzin heb je het vaakst geoefend, dus de kans is groot dat je die nog weet. En als je tijd nu op was, hadden ze het belangrijkste gehoord.',
          ],
          ask: ['r1'],
        },
        {
          id: 'open',
          title: 'Of zeg het gewoon',
          teach: [
            '“Ik ben even kwijt waar ik was. Een moment.” Je kijkt op je blad, en je gaat verder. Dat is je noodzin. Bedenk hem vooraf, dan hoef je hem niet te verzinnen als je hoofd leeg is.\n\nEén keer zeggen is genoeg. Drie keer sorry duurt langer dan de stilte zelf.\n\nBen je een getal kwijt, gok dan niet. “Dat zoek ik even op” is altijd beter dan een getal dat je later moet terugnemen.',
          ],
          why: [
            'Uit de praktijk: een zaal schrikt minder van de stilte dan van een spreker die ervan schrikt. Met een gewone zin weet iedereen dat het zo verdergaat.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'choose',
          title: 'Welke past bij deze zaal?',
          model: { id: 'speak.pressure.blank.choose', after: 0 },
          teach: [
            'Kijk eerst wat je nog hebt, en dan wie er zit.\n\nJe weet je laatste punt nog: terugpakken. Dat kan overal.\nJe weet niets meer, en ze moeten zo iets beslissen: je kernzin.\nHet is al een poos stil en iedereen ziet het: je noodzin. Doen alsof kost dan meer dan één eerlijke zin.\n\nMet drie collega’s kun je ook vragen: “Waar was ik?” In een directiekamer pak je liever eerst je eigen blad.',
          ],
          why: [
            'Een redding die niet bij de zaal past, trekt meer aandacht dan het gat zelf. Mensen vergeten een stilte. Een spreker die van alles probeert, onthouden ze.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Esther praat de directie van de meubelfabriek bij. Ze heeft nog twee minuten, en daarna kiezen ze.\n\nZe heeft verteld dat er stof uit de zagerij op de natte lak komt. Nu wil ze iets zeggen over hoelang de verbouwing duurt, maar ze weet het niet meer: twee dagen of vier? Het staat in haar map. Ze weet nog wel dat ze om 4.000 euro voor een deur komt vragen.',
            ask: 'Wat zegt ze, en wat doet ze met die twee of vier dagen?',
            reveal: '“Dus het stof komt van hiernaast. Daarom vraag ik jullie vandaag om 4.000 euro voor een deur. Hoelang de verbouwing duurt, zoek ik nu even op, want dan staat de spuiterij stil.”\n\nZe pakt terug, springt naar haar vraag en gokt niet. Het aantal dagen laat ze niet weg: dat willen ze weten voordat ze kiezen.\n\nHad ze een half uur gehad, dan was eerst opzoeken prima geweest.',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Uit je verhaal gehaald',
          teach: [
            'Nu hardop. Je praat de stuurgroep bij over de spuiterij. De feiten blijven in beeld.\n\nPraat gewoon door. Ergens rond je tweede zin haalt iemand je uit je verhaal. Laat hem uitpraten en kom dan terug: pak je laatste punt op, of ga naar je kernzin. Daarna stelt hij nog één vraag.\n\nNeem je niet op? Tik dan zelf op “Volgende zin”, midden in een zin.',
          ],
          why: [
            'Vaak ben je de draad niet zomaar kwijt. Er gaat een telefoon, er komt koffie. De weg terug oefen je dus het best als je er echt even uit bent, en niet zelf hebt gekozen waar.',
          ],
          voice: {
            kind: 'reply',
            text: 'Eén op de zes kasten gaat twee keer door de spuitcabine. Oorzaak: stof uit de zagerij op natte lak. Voorstel: een deur ertussen, 4.000 euro, in februari. De spuiterij ligt dan twee dagen stil.',
            lines: [
              'Jullie hebben in de spuiterij meegekeken. Vertel, wat is er aan de hand?',
              'Sorry, mijn telefoon. Dat was de directeur van Zuid. Zo. Waar was je?',
              'Oké. En wat heb je nu van ons nodig?',
            ],
            cutIn: 15,
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['cameBack', 'decisionSaid', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je na een update kunt horen: “Je was even stil, en toen vatte je het samen. Dat was handig.”',
      recall: [
        {
          q: 'Je legt uit waarom kasten blijven liggen: “’s Ochtends is de lak te koud.” Dan is het leeg in je hoofd. Welke zin helpt je het best weer op gang?',
          hint: 'Welke zin gebruikt iets wat je nog hebt?',
          options: [
            '“Dus de eerste uren werkt de ploeg met lak die te dik is.”',
            '“Goed, dan ga ik nu door met het tweede onderdeel.”',
            '“Tot zover. Zijn er al vragen over de lak of de kasten?”',
            '“Sorry, gisteren zat dit nog helemaal goed in mijn hoofd.”',
          ],
          answer: '“Dus de eerste uren werkt de ploeg met lak die te dik is.”',
          why: 'Je zegt hetzelfde punt nog eens, en van dikke lak kom je vanzelf op wat de ploeg dan doet. Vragen stellen geeft je tijd. Blijft het stil, dan sta je er weer net zo, maar nu wacht iedereen ook nog op jou.',
        },
        {
          q: 'Je vraagt de directie om een maand proef met nieuwe lak. Halverwege ben je de draad helemaal kwijt. De voorzitter zegt: “Nog één minuut, dan kiezen we.” Wat zeg je?',
          hint: 'Stel dat dit je laatste zin is. Wat moeten ze gehoord hebben?',
          options: [
            '“Een moment, dan zoek ik even op waar ik gebleven was.”',
            '“Waar het om gaat: ik wil een maand proef met deze lak.”',
            '“Kort nog hoe het begon: de oude lak liet vaak los, en dus…”',
            '“Dan houd ik het hierbij. De rest van de proef mail ik jullie.”',
          ],
          answer: '“Waar het om gaat: ik wil een maand proef met deze lak.”',
          why: 'Nu kunnen ze kiezen, ook al misten ze een stuk van je verhaal. Opzoeken waar je was is prima als er tijd is, maar hier gaat je laatste minuut dan op aan bladeren. En met het begin van het verhaal weten ze nog niet wat je vraagt.',
        },
        {
          q: 'De financieel directeur vraagt hoeveel kasten er per week twee keer door de lakspuiterij gaan. Vanochtend wist je het nog. Het staat ergens in de map die voor je ligt. Ze schrijft mee en heeft het nu nodig. Wat zeg je?',
          hint: 'Wat schrijft ze op, en klopt dat straks nog?',
          options: [
            '“Ik dacht een stuk of veertig. Het kan er een paar schelen.”',
            '“Dat mail ik je vanmiddag. Dan weet je zeker dat het klopt.”',
            '“Een momentje, dan geef ik je zo meteen het goede getal.”',
            '“Het gaat me nu vooral om de oorzaak, niet om het aantal.”',
          ],
          answer: '“Een momentje, dan geef ik je zo meteen het goede getal.”',
          why: 'Tien tellen bladeren, en ze heeft het goede getal. Mailen is zorgvuldig, maar waarom wachten op iets wat voor je ligt? “Een stuk of veertig” klinkt voorzichtig, en toch schrijft ze 40 op.',
        },
        {
          q: 'Je bent de draad kwijt. Wat past het best bij welk moment? Koppel.',
          kind: 'match',
          hint: 'Vraag je steeds af: wat heb ik nog, en wat ziet de zaal?',
          pairs: [
            ['Je laatste zin weet je nog. Niemand heeft iets gemerkt', 'Die zin in andere woorden zeggen'],
            ['Je weet niets meer, en over een minuut stemmen ze', 'Meteen naar je kernzin gaan'],
            ['Het is al tien tellen stil. Er kijkt iemand bezorgd', '“Ik ben het even kwijt” zeggen'],
          ],
          why: 'Heb je je laatste zin nog, dan is die de kortste weg. Is de tijd bijna op, dan gaat de kern voor. En als iedereen het al ziet, is een gewone zin rustiger dan doen alsof.',
        },
        {
          q: 'De stuurgroep staat op het punt ja te zeggen tegen je plan. Dan schiet je te binnen wat je oversloeg: de spuiterij ligt er twee dagen door stil. Er is nog één minuut. Wat zeg je?',
          hint: 'Waar zeggen ze nu eigenlijk ja tegen?',
          options: [
            '“Fijn. Ik mail jullie vandaag nog wat het voor de spuiterij betekent.”',
            '“Voor jullie kiezen, loop ik het hele plan nog een keer met jullie na.”',
            '“Voor de spuiterij heeft het nog wel wat gevolgen, maar dat regel ik.”',
            '“Eén ding sloeg ik over: de spuiterij ligt dan twee dagen stil.”',
          ],
          answer: '“Eén ding sloeg ik over: de spuiterij ligt dan twee dagen stil.”',
          why: 'Ze horen het voordat ze ja zeggen, in één zin. Mail je het achteraf, dan zeiden ze ja tegen iets wat ze niet wisten. “Wat gevolgen” klinkt eerlijk, maar laat hen raden hoe groot het is, en komen ze er later achter, dan ben je hun vertrouwen kwijt.',
        },
        {
          q: 'Er kwam koffie binnen, en je bent uit je verhaal. De voorzitter vraagt: “Waar was je?” Je weet nog dat je het over stof uit de zagerij had. Je was nog niet klaar. Wat zeg je?',
          hint: 'Je hoeft niet het precieze woord te weten waar je stopte.',
          options: [
            '“Goeie vraag. Weet iemand van jullie dat misschien nog?”',
            '“Bij het stof uit de zagerij. Dat valt hier op de natte lak.”',
            '“Ik was eigenlijk bijna klaar, dus ik laat het hierbij.”',
            '“Ik begin voor de zekerheid nog even bij de zagerij zelf.”',
          ],
          answer: '“Bij het stof uit de zagerij. Dat valt hier op de natte lak.”',
          why: 'Je pakt je laatste punt op, en je loopt alweer. De zaal om hulp vragen kan prima met een paar collega’s. Maar hier wist je het nog. “Ik laat het hierbij” scheelt een lastige minuut, maar dan hoort niemand wat je nog wilde zeggen.',
        },
      ],
      practice: [
        {
          q: 'Een vriend vertelt een mop: “Loopt een pinguïn een café binnen, gaat aan de bar zitten, en…” Dan is hij even de rest van de mop kwijt. Hoe vertelt hij het best verder?',
          hint: 'Wat was het laatste wat de pinguïn deed?',
          options: [
            '“Dus die pinguïn zit daar, aan de bar, met zijn korte pootjes…”',
            '“Nou ja, de rest van de mop was heel grappig, geloof me maar.”',
            '“Wacht, ik begin opnieuw. Loopt een pinguïn een café binnen…”',
            '“O, maar ken je die andere al, van die twee politieagenten?”',
          ],
          answer: '“Dus die pinguïn zit daar, aan de bar, met zijn korte pootjes…”',
          why: 'Hij houdt de pinguïn aan de bar, en ondertussen zoekt hij de clou. Helemaal opnieuw beginnen helpt soms ook, maar dan staat hij straks op precies dezelfde plek stil. De clou is nooit gevonden.',
        },
        {
          q: 'Een paar collega’s bedenken vooraf een zin voor als ze tijdens een presentatie de draad kwijt zijn. Met welke zinnen kunnen ze goed verder? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zeg de zin hardop. Weet de zaal daarna dat het zo verdergaat?',
          options: [
            '“Even mijn blad erbij, dan ga ik verder.”',
            '“Sorry, wat vervelend. Sorry. Dit heb ik anders niet, echt sorry.”',
            '“Mijn verhaal ging harder dan ik. Een tel, ik haal het in.”',
            '“Goed, het belangrijkste punt hebben jullie nu wel gehoord.”',
            '“Ik kijk even waar ik was. Zo, daar zijn we weer.”',
          ],
          answers: [
            '“Even mijn blad erbij, dan ga ik verder.”',
            '“Mijn verhaal ging harder dan ik. Een tel, ik haal het in.”',
            '“Ik kijk even waar ik was. Zo, daar zijn we weer.”',
          ],
          why: 'Deze drie zeggen kort wat er is, en dat je verdergaat. Een beetje humor mag, als het bij je past. Drie keer sorry maakt het gat groter. En met “het belangrijkste hebben jullie wel gehoord” stop je, terwijl je alleen even moest zoeken.',
        },
      ],
      situation: {
        scene: 'Stuurgroep van de meubelfabriek, vijf mensen. Je zei net: “Op donderdag wacht de vrachtwagen op de laatste kast.” Nu weet je niets meer. Wat je komt vragen, weet je wel: vanaf maart op donderdag een uur eerder stoppen met zagen. Er zijn nog vijf minuten, en niemand heeft iets gemerkt.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: '“Dus elke donderdag staat er een chauffeur te wachten tot wij klaar zijn. Daarom vraag ik jullie om op donderdag een uur eerder te stoppen met zagen. Dat kan vanaf maart.”',
        rubric: [
          'Je eerste zin herhaalt je laatste punt in andere woorden',
          'Je komt uit bij wat je vraagt, met de datum erbij',
          'Je zegt geen sorry: niemand had iets gemerkt',
        ],
      },
      sayIt: 'Verzin je eigen noodzin, eentje die bij je past. Zeg hem drie keer hardop, zo gewoon mogelijk.',
      terms: [
        { term: 'terugpakken', def: 'Je laatste punt in andere woorden zeggen, tot het volgende weer komt.' },
        { term: 'noodzin', def: 'Een zin die je vooraf bedenkt voor als je niets meer weet.' },
      ],
    },
    {
      id: 'speak.pressure.longday',
      gist: 'Geef je voorbereiding aan het moment dat je niet kunt overdoen, en sluit elk moment af voor het volgende begint.',
      title: 'Een dag met drie grote momenten',
      pre: [
        {
          q: 'Je MT-update ging slecht. Over een kwartier zit je bij een nieuwe klant. In je hoofd speel je het MT nog eens af. Je wilt straks met je aandacht bij de klant zijn. Wat doe je met dat kwartier?',
          hint: 'Wat kun je in een kwartier afmaken, en wat niet?',
          options: [
            'Je gaat na waar het misging, zodat je er straks van leert',
            'Je belt je projectleider om te vragen hoe het overkwam',
            'Je schrijft op wat je nog moet doen, en leest je eerste zin',
            'Je zet het uit je hoofd, want de klant weet er niets van',
          ],
          answer: 'Je schrijft op wat je nog moet doen, en leest je eerste zin',
          why: 'Dat past in een kwartier: het MT staat op papier, en je bent al een beetje bij de klant. Leren van wat misging is waardevol, vanavond. En “uit je hoofd zetten” lukt beter als het ergens anders staat.',
        },
      ],
      parts: [
        {
          id: 'weigh',
          title: 'Welk moment telt het zwaarst?',
          teach: [
            'Morgen: negen uur het MT, twaalf uur een kennismaking bij een chocoladefabriek, half acht je hockeyteam. Vanavond heb je één uur om je voor te bereiden.\n\nHet MT voelt het grootst, want daar zitten de hoogste mensen. Vraag iets anders: wat kan ik later niet meer overdoen? Het MT zie je over twee weken weer. De fabriek kiest morgen of ze met je verdergaat. Dat is je zwaarste moment, en daar gaat het meeste van je uur heen.',
            'Staan er twee zware momenten op één dag, kijk dan of er een weg kan. Een update kan een collega soms doen. Een gesprek kan soms een dag later.\n\nVraag dat de dag ervoor, met een reden: “Ik wil bij allebei scherp zijn.” Om elf uur op de dag zelf is het een afzegging.',
          ],
          why: [
            'Een zaal met directeuren voelt zwaar, ook als er weinig op het spel staat. Zonder die vraag gaat je uur naar de mensen voor wie je het meest gespannen bent.',
            'Uit de praktijk: wie alles zelf wil doen op een volle dag, doet meestal het laatste half. En het laatste is niet altijd het minst belangrijk.',
          ],
          ask: ['r0'],
        },
        {
          id: 'fixed',
          title: 'Wat ligt vast, wat blijft los?',
          model: { id: 'speak.pressure.longday.fixed', after: 0 },
          teach: [
            'Drie verhalen woord voor woord leren lukt niet in een uur. Het hoeft ook niet.\n\nSchrijf per moment twee zinnen uit: je eerste, en de zin waarin je om iets vraagt. Daartussen zijn een paar woorden genoeg.\n\nLaat los wat van de ander afhangt. Antwoorden op vragen die nog niemand heeft gesteld, klinken als een band. En een praatje voor je team mag best kraken.',
          ],
          why: [
            'De eerste zin zeg je als de spanning hoog is. De vraag is de zin waar het om draait. Daartussen vind je je woorden wel, want je kent de inhoud.',
          ],
          ask: ['r1'],
        },
        {
          id: 'close',
          title: 'Zet er een punt achter',
          model: { id: 'speak.pressure.longday.close', after: 0 },
          teach: [
            'Het MT is voorbij, maar in je hoofd loopt het nog door. Had ik dat anders moeten zeggen? Straks zit je bij de klant met een half hoofd.\n\nPak een minuut en schrijf een sluitbriefje, drie regels:\n1. Wat moet ik hier nog doen?\n2. Wanneer doe ik dat?\n3. Waar begin ik dan?\n\nVouw het op, stop het weg, en lees de eerste zin van het volgende moment.',
          ],
          why: [
            'In twee proeven schreven studenten bij een onderbreking kort op hoe ze straks verder zouden gaan. Hun volgende taak ging daarna beter (Leroy en Glomb, 2018). Dat was bureauwerk, geen spreken.',
          ],
          ask: ['r2'],
        },
        {
          id: 'repair',
          title: 'Moet dit nu, of vanavond?',
          model: { id: 'speak.pressure.longday.repair', after: 0 },
          teach: [
            'Een slecht moment vraagt twee dingen, en die haal je makkelijk door elkaar.\n\nIets rechtzetten voor een ander kan haast hebben. Rekent er vandaag iemand met jouw foute getal, dan bel je nu: één zin, het goede getal, klaar.\n\nIets rechtzetten voor jezelf kan wachten: hoe je overkwam, wat je had willen zeggen. Doe dat vanavond of morgen. Hoe, staat in Projecten, in “Jezelf leiden”.',
          ],
          why: [
            'Vlak na een slecht moment voelt alles dringend. De vraag “wie heeft hier vandaag last van?” haalt de twee uit elkaar.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Esther werkt voor een verhuurder van zorgbedden. Om negen uur zei ze in het MT dat er 14 bedden terugkomen. Een directeur lachte: “Dat zei je vorige maand ook.” Ze werd rood en praatte te snel door.\n\nOm kwart over tien ziet ze in haar map dat het er 40 zijn. Theo, de planner, regelt om twaalf uur de vrachtwagens. Om elf uur heeft ze een klant.',
            ask: 'Wat doet ze vóór elf uur, en wat bewaart ze?',
            reveal: 'Nu: ze belt Theo. “Het zijn er 40, niet 14. Kun je daar de wagens op regelen?” Ze stuurt het MT dezelfde zin.\n\nVoor vanavond: de opmerking van de directeur, het rode hoofd, en hoe die 14 in haar verhaal kwam. Dat staat op haar sluitbriefje.\n\nWat ze niet doet: in dat bericht aan het MT ook nog uitleggen waarom ze zo snel praatte. Daar rijdt geen vrachtwagen anders van.',
          },
          ask: ['r3', 'c1'],
        },
        {
          id: 'switch',
          title: 'Van het ene naar het andere',
          teach: [
            'Nu hardop, twee gesprekken achter elkaar. Eerst je collega in de gang: hij begint over je slechte MT. Houd het kort en eerlijk, en rond het af.\n\nTik dan verder. Je zit meteen bij de klant. Neem een adem, en begin bij hen, niet bij je ochtend.',
          ],
          why: [
            'De klant krijgt anders de spreker die je tegen het MT had willen zijn: te fel, of te voorzichtig. Hij weet van niets, en dat is prettig voor jullie allebei.',
          ],
          voice: {
            kind: 'reply',
            text: 'Het MT: je noemde een fout getal. De planner heeft het goede getal al. De klant: een chocoladefabriek. De ene ploeg haalt meer dan de andere, en niemand weet waarom. Jij wilt eerst twee dagen meekijken.',
            lines: [
              'Zo, dat was geen lekker MT, hè? Wat gebeurde er nou met dat getal?',
              'Welkom! Wij kennen jou nog niet. Vertel eens, wat zou je hier als eerste doen?',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['thenQuiet', 'coreFirst', 'calmPace'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'three',
          title: 'Drie keer beginnen',
          teach: [
            'Neem je drie openingen achter elkaar op, elk één of twee zinnen. Laat er steeds een paar tellen stilte tussen, en doe dan iets kleins: ga anders staan, of draai je om.\n\nLuister terug. Klinkt elke opening alsof hij voor díé mensen is? Of hoor je drie keer het MT?',
          ],
          why: [
            'Op een lange dag schuiven je zinnen in elkaar: aan het eind praat je tegen je team over ‘drie punten’. In een opname hoor je dat meteen.',
          ],
          voice: {
            kind: 'free',
            text: 'Negen uur, het MT: er komen 40 bedden terug, en je wilt een extra wagen. Twaalf uur, de fabriek: je wilt eerst twee dagen meekijken. Half acht, je team: vanavond oefenen jullie de strafcorner.',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat een ervaren collega je kan zeggen: “Je volgende klant was niet bij je vorige overleg.”',
      recall: [
        {
          q: 'Vanavond heb je één uur. Morgen geef je het MT je tweewekelijkse update, spreek je een klant die daarna een bureau kiest, en stel je een collega voor. Het MT maakt je het zenuwachtigst. Waar gaat je meeste tijd heen?',
          hint: 'Stel dat het tegenvalt. Welk moment krijg je later weer?',
          options: [
            'Naar de cijfers voor het MT en de vragen die ze gaan stellen',
            'Naar je eerste zin bij de klant en wat je hem wilt vragen',
            'Naar drie blokken van twintig minuten, één per moment',
            'Naar het voorstellen van je collega, want dat moet uit je hoofd',
          ],
          answer: 'Naar je eerste zin bij de klant en wat je hem wilt vragen',
          why: 'Het MT zie je over twee weken weer, de klant heeft dan al gekozen. Zenuwen zeggen hoe spannend iets voelt, niet wat er op het spel staat. Gelijk verdelen past als de drie momenten even zwaar wegen, en dat is hier niet zo.',
        },
        {
          q: 'Over twintig minuten spreek je een nieuwe klant. Je wilt vragen of je een ochtend mag komen meekijken. Alleen zinnen waarvan je zeker weet dat je ze zo gaat zeggen, schrijf je woord voor woord op. Welke zijn dat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke zinnen mag je niet hoeven zoeken?',
          options: [
            'Je uitleg over wat je tijdens zo’n ochtend doet',
            'De zin waarmee je begint',
            'De grap over de vrachtwagens op de weg hierheen',
            'Je antwoord als hij misschien naar de prijs vraagt',
            'De zin waarin je vraagt of je mag komen meekijken',
          ],
          answers: [
            'De zin waarmee je begint',
            'De zin waarin je vraagt of je mag komen meekijken',
          ],
          why: 'Je eerste zin en je vraag komen er zeker, en juist daar wil je niet zoeken. Of en hoe hij naar de prijs vraagt weet je niet, dus onthoud alleen het bedrag. Je uitleg hangt af van wat hij wil weten. En een grap die je opleest, is niet leuk meer.',
        },
        {
          q: 'Over acht minuten heb je een klant. Vóór vijf uur moet je de directeur een getal sturen. Dat uitzoeken kost een half uur. Het blijft door je hoofd gaan, maar straks heeft de klant je aandacht nodig. Wat doe je?',
          hint: 'Wat past er in acht minuten, en wat raakt je hoofd kwijt?',
          options: [
            'Je begint vast met uitzoeken, dan is het straks minder werk',
            'Je vraagt de klant om een half uur later te beginnen',
            'Je onthoudt het goed en leest alvast je eerste zin door',
            'Je schrijft op dat je het om drie uur uitzoekt',
          ],
          answer: 'Je schrijft op dat je het om drie uur uitzoekt',
          why: 'Met een tijd en een begin op papier hoef je het niet meer vast te houden, en je haalt vijf uur ruim. Vast beginnen voelt nuttig, maar dan loop je halverwege een som bij de klant naar binnen. Onthouden is juist wat je hoofd al de hele tijd doet.',
        },
        {
          q: 'Tien uur. Je noemde in het MT 6 pallets waar het er 60 zijn. De inkoper bestelt om elf uur. Je schaamt je ook, want je praatte veel te snel. Je hebt nu vijf minuten. Wat doe je?',
          hint: 'Wie heeft hier om elf uur last van?',
          options: [
            'Je belt de inkoper: “Het zijn er 60, niet 6.”',
            'Je mailt de inkoper dat er een getal niet klopte',
            'Je zoekt eerst uit hoe die 6 in je verhaal kwam',
            'Je belt je projectleider om samen te kijken wat nu slim is',
          ],
          answer: 'Je belt de inkoper: “Het zijn er 60, niet 6.”',
          why: 'Om elf uur gaat er anders een foute bestelling uit. Uitzoeken hoe het kwam is nodig, maar dat kan na elf uur ook. Met “er klopte een getal niet” weet de inkoper nog niet wat hij moet bestellen. Je projectleider bel je hierna.',
        },
        {
          q: 'Je komt net van een slecht MT. De nieuwe klant vraagt bij de deur: “Drukke ochtend gehad?” Je wilt niet liegen, en je wilt het over hen hebben. Wat zeg je?',
          hint: 'Waar gaat het gesprek over na jouw zin?',
          options: [
            '“Pittig. Ik noemde in het MT een paar foute getallen.”',
            '“Nee hoor, heel rustig. Ik was vanochtend al vroeg klaar.”',
            '“Best vol, ja. Ik ben vooral benieuwd naar jullie ploegen.”',
            '“Ja, dus vergeef me als ik na dat MT nog wat moe ben.”',
          ],
          answer: '“Best vol, ja. Ik ben vooral benieuwd naar jullie ploegen.”',
          why: 'Het klopt, en je bent meteen bij hen. “Pittig” is ook waar, maar dan vraagt hij door en begint jullie eerste gesprek met jouw getallen. En wie zegt dat hij moe is, laat de klant een uur lang opletten of dat te merken is.',
        },
        {
          q: 'Je luistert je drie openingen terug. Bij het MT en bij de klant klinkt het goed. Tegen je hockeyteam zeg je: “Ik neem jullie mee in drie punten.” Wat verander je?',
          hint: 'Wat gaan zij over vijf minuten doen?',
          options: [
            'Je schrijft ook deze opening woord voor woord uit',
            'Je begint bij wat jullie zo op het veld gaan doen',
            'Je maakt er twee punten van, want het is al laat',
            'Je zegt dat je een lange dag had en het kort houdt',
          ],
          answer: 'Je begint bij wat jullie zo op het veld gaan doen',
          why: '“We oefenen de strafcorner” is van hen. “Drie punten” is van het MT, en twee punten ook. Dat je een lange dag had, begrijpt iedereen, maar dan opent de avond met jouw dag en niet met hun training.',
        },
      ],
      practice: [
        {
          q: 'Een ober laat bij tafel vier een kom soep vallen. Het is opgeruimd. Dan loopt hij naar tafel vijf, waar ze alles zagen. Hij wil dat hun avond niet over de soep gaat. Waarmee begint hij?',
          hint: 'Waarvoor zijn de mensen aan tafel vijf gekomen?',
          options: [
            '“Sorry van daarnet. Ik schrok er zelf ook behoorlijk van.”',
            '“Eén momentje nog, ik moet hier even van bijkomen.”',
            '“Jullie nemen zeker geen soep? Dat zou ik begrijpen.”',
            '“Goedenavond. Hebben jullie al iets lekkers gezien?”',
          ],
          answer: '“Goedenavond. Hebben jullie al iets lekkers gezien?”',
          why: 'Tafel vijf heeft honger. Voor hen begint de avond nu. Het grapje over soep is leuk als zij erover beginnen; opent hij ermee, dan neemt hij tafel vier mee naar tafel vijf.',
        },
        {
          q: 'Het is elf uur, en je had een rommelige ochtend. Om kwart over elf begint je volgende afspraak. Drie dingen zitten nog in je hoofd. Wat doe je met elk ervan?',
          kind: 'match',
          hint: 'Vraag bij elk ding: wie heeft hier last van, en wanneer?',
          pairs: [
            ['Een monteur rijdt om twaalf uur naar het adres dat jij fout doorgaf', 'Nu bellen'],
            ['Je beloofde de directeur een lijst vóór vijf uur', 'Opschrijven, met een tijd erbij'],
            ['Iemand zuchtte toen jij begon te praten', 'Tot vanavond laten liggen, als je het dan nog weet'],
          ],
          why: 'De monteur staat straks voor de verkeerde deur, dus die bel je nu. De lijst kan nog even wachten, als je maar opschrijft wanneer je hem maakt. En die zucht? Misschien had zijn trein vertraging. Daar hoef je nu niets mee.',
        },
      ],
      situation: {
        scene: 'Half twaalf. In het MT van de beddenverhuurder viel de directeur je drie keer in de rede, en je sloeg de vraag om een extra wagen over. Die wagen is pas voor volgende maand. Om twaalf uur zit je bij de chocoladefabriek. Je collega vraagt in de lift: “Ga je hem nu nog bellen over die wagen?”',
        ask: 'Wat zeg je tegen je collega? En wat is je eerste zin bij de fabriek?',
        model: '“Nee, dat kan morgen. Ik heb opgeschreven dat ik hem om negen uur bel.” En bij de fabriek: “Fijn dat ik mag komen kijken. Ik wil graag eerst weten wat jullie zelf al hebben gezien bij de twee ploegen.”',
        rubric: [
          'Je ziet dat de wagen niet vandaag hoeft',
          'Er staat een tijd bij wat je nog moet doen',
          'Je eerste zin bij de fabriek gaat over hen',
        ],
      },
      sayIt: 'Kijk naar je agenda van deze week. Welk moment kun je niet overdoen? Zeg hardop de eerste zin die je daar wilt zeggen.',
      terms: [
        { term: 'zwaarste moment', def: 'Het moment van de dag dat je later niet kunt overdoen. Daar gaat de meeste voorbereiding heen.' },
        { term: 'sluitbriefje', def: 'Drie regels om een moment af te sluiten: wat nog, wanneer, en waar begin ik dan.' },
      ],
    },
  ],
};

// perf.behaviour (Nederlands, concept): onderwerp H3 Rood boven tafel, vier niveaus.
// Basis (hidden): waarom rood verborgen blijft. Werkkennis (askred): zo vragen dat het slechte nieuws komt, en het uur erna.
// Gevorderd (confidence): wat er met gehoord nieuws mag gebeuren. Expert (blame): werken waar rood gestraft wordt, en wanneer je begint met meten.
export default {
  lessons: [
    {
      id: 'perf.behaviour.hidden',
      gist: 'Rood blijft vaak verborgen om gewone redenen: bang, moedeloos, trouw aan een collega of hopen het zelf te redden.',
      title: 'Waarom rood verborgen blijft',
      pre: [
        {
          q: 'Een planner weet al een week dat een order te laat komt, maar meldt het niet. Wel belt hij zelf leveranciers en schuift hij met de volgorde. Wat zit er waarschijnlijk achter zijn zwijgen?',
          options: ['Hij vindt het niet erg als de klant langer moet wachten', 'Hij wil een collega niet in de problemen brengen', 'Hij hoopt het nog in te halen voordat iemand het ziet', 'Hij denkt dat het dagoverleg daar niet voor is'],
          answer: 'Hij hoopt het nog in te halen voordat iemand het ziet',
          why: 'Hij belt en schuift: hij doet dus zijn best om het nog op te lossen. Zwijgen heeft vaak zo’n gewone reden; zoek niet als eerste naar kwade wil.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Vier gewone redenen',
          model: { id: 'perf.behaviour.hidden.reasons', after: 0 },
          teach: [
            'Rood is een cijfer of status die buiten de afspraak valt. Vertelt iemand dat niet, dan denk je snel: die verbergt iets. Vaak is het gewoner.\n\nVier redenen kom je veel tegen: bang voor de reactie, het gevoel dat melden niets verandert, trouw aan een collega, en hopen het eerst zelf op te lossen.',
            'Deze vier zijn een handige indeling uit de praktijk, geen wet. Iemand kan er twee tegelijk hebben. In een kleine interviewstudie (Milliken en collega’s, 2003, 40 medewerkers) werd het vaakst genoemd: bang om in een slecht daglicht te komen.',
          ],
          why: [
            'Elke reden vraagt iets anders van jou. Wie meteen denkt aan verbergen, vraagt op de verkeerde toon.',
            'Het onderzoek zegt wat vaak voorkomt, niet wat deze ene persoon tegenhoudt. Dat moet je vragen.',
          ],
          simpler: [
            'Denk aan een kind met een kapotte vaas. Het kan bang zijn voor de boze stem, of denken dat het toch niet uitmaakt, of hem eerst willen lijmen. Je ziet steeds hetzelfde: stilte.',
            'Denk aan een weerbericht. Het zegt wat meestal gebeurt. Of het bij jou in de straat regent, zie je pas als je naar buiten kijkt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'scared',
          title: 'Bang of moedeloos?',
          teach: [
            'Twee redenen lijken op elkaar en vragen iets anders. Wie bang is, let op gezichten, wacht af en vraagt: “Blijft dit tussen ons?” Wie moedeloos is, zegt: “Dat heb ik al zo vaak gezegd, er gebeurt toch niets.”\n\nBij angst helpt een rustig moment en weten wat er met het nieuws gebeurt. Bij moedeloosheid helpt alleen dat er iets gebeurt en dat je dat terugkoppelt. Vraag bijvoorbeeld: “Wat gebeurde er de vorige keer dat je het zei?”',
          ],
          why: [
            'Geruststellen helpt iemand die moedeloos is niet, en beloven dat er iets verandert helpt iemand die bang is niet.',
          ],
          simpler: [
            'Denk aan twee mensen die niet naar de tandarts gaan. De een is bang voor de boor, de ander denkt dat het toch niet helpt. Met dezelfde woorden krijg je geen van beiden in de stoel.',
          ],
          ask: ['r1', 'c1'],
        },
        {
          id: 'fix',
          title: 'Eerst zelf oplossen',
          model: { id: 'perf.behaviour.hidden.fix', after: 0 },
          teach: [
            'Wie het eerst zelf wil oplossen, bedoelt het goed. De prijs is tijd: hoe later het nieuws komt, hoe minder er nog kan. Hij heeft vooral nodig dat hij mag melden terwijl hij eraan werkt: “Meld het en ga door.”\n\nTrouw aan een collega is anders: iemand wil een ander niet in de problemen brengen. Die wil weten wat er met zijn collega gebeurt.',
            'Wat kun jij zelf? Vraag iemand onder vier ogen wat het lastig maakt, en kijk samen wat de teamleider moet weten. Ga mee als hij dat wil. Besluiten is niet aan jou. Twijfel je, overleg dan met je eigen projectleider.',
          ],
          why: [
            'Vroeg melden laat nog ruimte om te helpen. Vlak voor de datum kan de klant alleen nog horen dat het te laat is.',
            'Je hebt geen gezag over de planning. De teamleider kan beslissen, en je projectleider kent jouw opdracht.',
          ],
          simpler: [
            'Denk aan een lek onder de gootsteen. Zet er gerust zelf een emmer onder. Maar bel ook de huisbaas. Hoort hij het pas na een maand, dan is de vloer verrot en kan hij veel minder doen.',
            'Denk aan een nieuwe buurman die hulp vraagt. Je helpt met sjouwen, maar je tekent zijn contract niet. Zo help je iemand melden zonder zijn besluit over te nemen.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'planner',
          title: 'Een voorbeeld: de planner',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Noor is planner. Ze weet al een week dat order 412 te laat wordt, omdat een onderdeel niet op tijd komt. In het dagoverleg zegt ze niets.\n\nJe vraagt haar onder vier ogen: “Wat maakt het lastig om dit nu te zeggen?” Ze noemt twee dingen. Ze hoopt dat de leverancier toch nog levert, en vorige keer werd de teamleider boos in het overleg.\n\nJullie spreken af dat ze het vandaag aan hem vertelt, met een voorstel. Jij biedt aan mee te gaan, maar zij vertelt het. Hoe je slecht nieuws brengt, staat in de les Eerlijke status.',
          },
          ask: ['r3', 'c2'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik wilde eerst zeker weten of het echt misgaat.”',
      recall: [
        {
          q: 'Een operator zegt over een storing: “Ik heb het drie keer gemeld. Er verandert toch niets.” Welke reden hoor je vooral?',
          options: ['Hij is moedeloos: melden heeft volgens hem geen zin', 'Hij is bang: hij verwacht straf voor de storing', 'Hij is trouw: hij wil een collega uit de wind houden', 'Hij wil het eerst zelf oplossen voordat hij meldt'],
          answer: 'Hij is moedeloos: melden heeft volgens hem geen zin',
          why: 'Hij zegt dat melden niets oplevert. Geruststellen helpt dan niet; laten zien dat er iets gebeurt wel.',
        },
        {
          q: 'Een monteur vertelt je iets zachtjes en kijkt steeds naar de deur van de teamleider. Wat heeft hij het meest nodig?',
          options: ['De belofte dat er deze week iets verandert aan het probleem', 'Een lijst met storingen die hij de teamleider nog moet melden', 'Een opdracht om het eerst zelf nog eens te proberen', 'Praten waar niemand meeluistert, en horen wat jij ermee doet'],
          answer: 'Praten waar niemand meeluistert, en horen wat jij ermee doet',
          why: 'Het kijken naar de deur wijst op angst voor de reactie. Een belofte over de uitkomst kun je niet waarmaken.',
        },
        {
          q: 'Een planner zegt: “Als ik het nu meld, lijkt het of ik het niet aankan. Ik los het eerst op.” Wat spreek je het beste met hem af?',
          options: ['Hij werkt door en meldt het pas als het helemaal niet lukt', 'Hij meldt het vandaag en werkt ondertussen aan de oplossing', 'Hij stopt ermee en geeft het hele probleem aan de teamleider', 'Hij wacht met melden tot het maandoverleg en brengt een plan'],
          answer: 'Hij meldt het vandaag en werkt ondertussen aan de oplossing',
          why: 'Zo houdt hij zijn eigen rol en krijgt de teamleider op tijd de kans om te helpen.',
        },
        {
          kind: 'best',
          q: 'Een magazijnmedewerker zegt: “Ik zag dat Sem verkeerd telde, maar hij is mijn maat.” Wat is de beste eerste reactie?',
          options: ['Vragen wat hij denkt dat er met Sem gebeurt als dit bekend is', 'Beloven dat je niemand vertelt dat Sem verkeerd telde', 'Zeggen dat trouw mooi is, maar dat hij Sem moet aangeven', 'Zelf naar Sem gaan en zeggen dat hij beter moet tellen'],
          answer: 'Vragen wat hij denkt dat er met Sem gebeurt als dit bekend is',
          close: 'Beloven dat je niemand vertelt dat Sem verkeerd telde',
          why: 'Hij wil weten wat er met zijn collega gebeurt. Vooraf zwijgen beloven kun je niet altijd waarmaken.',
        },
      ],
      practice: [
        {
          q: 'Vier mensen op de werkvloer vertellen je waarom ze iets nog niet hebben gemeld. Wat heeft ieder waarschijnlijk van je nodig?',
          kind: 'match',
          pairs: [
            ['“Straks krijg ik de schuld.”', 'Vooraf weten wie het hoort en wat die ermee doet'],
            ['“Ze doen er toch nooit iets mee.”', 'Zien dat melden echt iets verandert'],
            ['“Ik krijg het zelf wel recht.”', 'Mogen melden en er zelf aan doorwerken'],
            ['“Ik wil Sanne er niet bij lappen.”', 'Horen wat er met die collega gebeurt'],
          ],
          why: 'Achter elke zin zit een andere reden: angst voor de reactie, moedeloosheid, het zelf willen oplossen of trouw aan een collega.',
        },
        {
          q: 'Je vraagt een monteur naar een storing die hij niet heeft gemeld. Welk gedrag wijst eerder op moedeloosheid dan op angst voor de reactie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hij zegt dat het al vaak is gemeld en niets opleverde', 'Hij kijkt onder het praten vaak om zich heen', 'Hij haalt zijn schouders op en begint over iets anders', 'Hij vraagt of jij zijn naam weg kunt laten'],
          answers: ['Hij zegt dat het al vaak is gemeld en niets opleverde', 'Hij haalt zijn schouders op en begint over iets anders'],
          why: 'Rondkijken en om een naamloze melding vragen wijzen eerder op angst voor de reactie.',
        },
        {
          q: 'Je vermoedt dat een planner iets voor zich houdt. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Vraag haar onder vier ogen wat het lastig maakt', 'Luister welke reden je hoort en vraag door', 'Spreek af wie het hoort en wanneer'],
          why: 'Eerst vragen, dan begrijpen, dan pas afspreken. Zonder te weten wat haar tegenhoudt, spreek je het verkeerde af.',
        },
      ],
      situation: {
        scene: 'Op de planning zie je dat order 530 op een onderdeel wacht en te laat dreigt te worden. Planner Iris zegt er in het dagoverleg niets over. Na het overleg staan jullie samen bij de koffie.',
        ask: 'Wat zeg je tegen haar?',
        model: 'Ik zag dat order 530 nog op een onderdeel wacht. Ik wil je niet overvallen, maar is het lastig om dat in het overleg te zeggen? We kunnen samen kijken wat je de teamleider kunt voorstellen.',
        rubric: [
          'Noemt wat je zag, zonder verwijt',
          'Vraagt wat het lastig maakt in plaats van te raden',
          'Biedt hulp bij het melden zonder het over te nemen',
        ],
        pushback: {
          lines: [
            'Er is niks aan de hand, het komt echt wel goed.',
            'Als ik dat zeg, krijg ik de hele groep over me heen.',
          ],
          model: 'Misschien komt het goed. Tot wanneer geef je het, voordat de klant het moet weten? En als het overleg je zwaar valt: vertel het de teamleider onder vier ogen. Ik ga mee als je wilt.',
          rubric: [
            'Neemt haar zorg serieus zonder te doen of er niets is',
            'Vraagt naar een grensmoment',
            'Biedt een veiligere manier om te melden',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom rood vaak verborgen blijft en wat iemand die bang is anders nodig heeft dan iemand die moedeloos is.',
      terms: [
        { term: 'Rood', def: 'Een cijfer of status die buiten de afspraak valt en aandacht vraagt.' },
        { term: 'Moedeloos', def: 'Niet meer geloven dat iets verandert, en het daarom opgeven.' },
      ],
    },
    {
      id: 'perf.behaviour.askred',
      gist: 'Vraag naar zorgen in plaats van of alles goed gaat, spreek af wanneer iemand belt en benut het uur erna.',
      title: 'Vragen zodat het slechte nieuws komt',
      pre: [
        {
          q: 'Je wilt weten of een levering gevaar loopt. Welke vraag levert waarschijnlijk het meeste op?',
          options: ['“Gaat het allemaal goed met de levering van volgende week?”', '“Je had het toch gezegd als er iets mee was?”', '“Waar maak je je bij die levering zorgen over?”', '“De levering van volgende week is op tijd, toch?”'],
          answer: '“Waar maak je je bij die levering zorgen over?”',
          why: 'De vraag gaat ervan uit dat er iets te melden kan zijn. De andere drie nodigen uit om gewoon ja of nee te zeggen.',
        },
      ],
      parts: [
        {
          id: 'yes',
          title: 'Een vraag die ja oplevert',
          teach: [
            '“Alles goed?” levert bijna altijd ja op. Ja is het makkelijkste antwoord, het is vriendelijk en het gesprek is klaar.\n\nHetzelfde geldt voor vragen die het antwoord al aanreiken: “Dat lukt toch wel?” Je vraagt dan om bevestiging. Wie twijfelt, moet eerst tegen jou in gaan, en dat doet niet iedereen.',
          ],
          why: [
            'Je krijgt meestal het antwoord waar je vraag om vraagt. Wil je twijfel horen, dan moet de vraag er ruimte voor maken.',
          ],
          simpler: [
            'Denk aan de ober die vraagt: “Was alles naar wens?” Je zegt ja, ook als de soep lauw was. Je wilt geen gedoe en hij heeft het druk.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'worry',
          title: 'Een vraag die iets oplevert',
          model: { id: 'perf.behaviour.askred.worry', after: 1 },
          teach: [
            'Stel een open vraag, heel concreet, en ga ervan uit dat er iets is: “Waar maak je je het meest zorgen over?” of “Wat zou dit kunnen tegenhouden?” Wacht daarna. Stilte hoort erbij.',
            'In experimenten (Minson en collega’s, 2018) gaven mensen vaker een probleem toe als de vraag ervan uitging dat er een was. Dat ging om onderhandelingen en sollicitaties, niet om werkvloeren. Vroeg iemand naar iets zeldzaams, dan vond men de vrager minder prettig.',
          ],
          why: [
            'Een vraag over zorgen maakt zorgen gewoon. Iemand hoeft niet eerst te bewijzen dat het echt misgaat.',
            'Het is een aanwijzing, geen garantie. Vraag daarom naar gewone zorgen, niet naar iets wat klinkt als een beschuldiging.',
          ],
          simpler: [
            'Denk aan de dokter die vraagt waar het pijn doet, in plaats van of je je goed voelt. Dan mag je iets aanwijzen.',
            'Denk aan een nieuw recept. Het werkte in een proefkeuken, maar je weet pas in je eigen keuken of het bij jou ook lukt.',
          ],
          ask: ['r1', 'c1', 'c2'],
        },
        {
          id: 'call',
          title: 'Bellen bij twijfel',
          teach: [
            'Help de teamleider om vooraf af te spreken wanneer zijn mensen hem bellen: zodra ze twijfelen, niet pas als ze het zeker weten. Hij kan zeggen: “Denk je: dit haal ik misschien niet? Bel me dan.”\n\nHij zegt er ook bij dat een keer voor niets bellen prima is. Anders wachten ze toch tot het zeker misgaat.',
          ],
          why: [
            'Zeker weten komt meestal te laat. Bij twijfel is er nog tijd om iets te regelen.',
          ],
          simpler: [
            'Denk aan een wachter bij een overweg. Je wilt dat hij belt als hij iets ziet bewegen, niet pas als de trein er al is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'hour',
          title: 'Het uur erna',
          teach: [
            'Na het slechte nieuws komt één zin als eerste reactie; die staat in de les Psychologische veiligheid opbouwen. Daarna zeg je drie dingen: wat er nu gebeurt, wie het van jou hoort en wanneer hij iets terughoort. En dan doe je dat. Tot slot moet je terugkoppelen wat eruit kwam.\n\nAls consultant besluit je niet. Zeg wie dat wel doet, bijvoorbeeld de teamleider, en overleg bij twijfel met je eigen projectleider. Reageert een leidinggevende slecht op rood? Zie de les “De leidinggevende coachen in het overleg”.',
          ],
          why: [
            'Wie iets meldt en niets terughoort, meldt de volgende keer niet. Het uur erna is dus het bewijs.',
          ],
          simpler: [
            'Denk aan een pakket dat je kwijt bent. Een mailtje met “we zoeken het uit en bellen je morgen” helpt al. Als er dan ook echt gebeld wordt, bel je de volgende keer weer.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Operator Yara krijgt haar teamleider niet te pakken en belt om tien uur jou: de vulmachine lekt en de avondorder komt in gevaar. Na je eerste reactie zeg je: “Ik ga hem nu zoeken. Jij hoort het van hem of van mij vóór elf uur, ook als er nog niets besloten is.”\n\nJe gaat direct naar de teamleider, met wat Yara zag. Die beslist over de machine en de order. Om vijf voor elf sta je weer bij haar: de monteur komt om één uur.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik vroeg nog of het goed ging, en hij zei ja.”',
      recall: [
        {
          q: 'Een teamleider vraagt elke ochtend aan de operators of alles goed gaat, en hoort nooit iets. Wat verklaart dat het best?',
          options: ['De operators hebben in deze periode geen problemen', '“Ja” zeggen is dan makkelijker dan tegenspreken', 'De teamleider stelt de vraag te vroeg op de dag', 'De operators willen hem eerst beter leren kennen'],
          answer: '“Ja” zeggen is dan makkelijker dan tegenspreken',
          why: 'Een vraag die ja uitlokt, levert ja op. Dat zegt weinig over of er problemen zijn.',
        },
        {
          q: 'Een nieuwe consultant wil weten waar de planning kan breken. Welke zin zegt hij het beste tegen de planner?',
          options: ['“Ik neem aan dat de planning deze week klopt, zeg maar of dat zo is.”', '“Heb je de planning deze week wel goed genoeg gecontroleerd?”', '“Zijn er problemen met de planning die je nog niet hebt gemeld?”', '“Welke order zou deze week als eerste kunnen misgaan, en waarom?”'],
          answer: '“Welke order zou deze week als eerste kunnen misgaan, en waarom?”',
          why: 'De planner gaat nadenken en noemt een order. Neem je aan dat het klopt, dan zegt hij ja. Vraag je of hij wel goed controleerde of iets niet meldde, dan gaat hij zich verdedigen.',
        },
        {
          q: 'Een teamleider zegt over zijn mensen: “Ze mogen me bellen als ze zeker weten dat een order niet gaat lukken.” Wat raad je hem aan?',
          options: ['“Vraag ze te bellen als de order officieel te laat in het systeem staat.”', '“Vraag ze te bellen als het om een grote klant gaat.”', '“Vraag ze te bellen zodra ze gaan twijfelen, ook als het later meevalt.”', '“Vraag ze om het aan het eind van de dienst in het logboek te zetten.”'],
          answer: '“Vraag ze te bellen zodra ze gaan twijfelen, ook als het later meevalt.”',
          why: 'Dan bellen ze terwijl er nog tijd is. Wachten op een systeemmelding of het einde van de dienst komt te laat, en bij alleen grote klanten blijven de kleine stil.',
        },
        {
          q: 'Een inpakker belt je omdat de etiketten loslaten. Je hebt hem al bedankt. Wat zeg je daarna het beste?',
          options: ['“Ik zeg het nu tegen je teamleider. Voor twee uur hoor je van mij.”', '“Komt goed, ik zorg ervoor. Ga jij maar gewoon door met inpakken.”', '“Wil je dit zelf even aan je teamleider melden? Die gaat erover.”', '“Ik zet het op de lijst, dan bespreken we het donderdag met iedereen.”'],
          answer: '“Ik zeg het nu tegen je teamleider. Voor twee uur hoor je van mij.”',
          why: 'Hij weet wie het hoort en wanneer hij iets terughoort. Na “komt goed” blijft hij gissen. Stuur je hem door of laat je hem tot donderdag wachten, dan belt hij de volgende keer misschien niet.',
        },
      ],
      practice: [
        {
          q: 'Je loopt langs bij een collega en wilt weten of zijn werk voor vrijdag goed gaat. Welk antwoord krijg je waarschijnlijk op elke vraag?',
          kind: 'match',
          pairs: [
            ['“Alles goed hier?”', 'Een vlot “ja hoor”, zonder iets over vrijdag'],
            ['“Dat lukt vrijdag toch wel?”', 'Een “ja” over vrijdag, ook als hij twijfelt'],
            ['“Waar maak je je zorgen over voor vrijdag?”', 'Een concreet punt, na even nadenken'],
          ],
          why: 'De vorm van de vraag bepaalt mee welk antwoord makkelijk is. Een open vraag die van een zorg uitgaat, maakt nadenken normaal.',
        },
        {
          q: 'Je vraagt operator Bram: “Waar zit voor jou het risico deze week?” Hij zegt: “Ach, het gaat wel. Alleen die ene pomp doet raar.” Wat zeg je?',
          options: ['“Oké, als het wel gaat, kijken we volgende week gewoon weer.”', '“Die pomp had je natuurlijk al veel eerder moeten melden.”', '“Laat die pomp maar aan mij, ik bel de onderhoudsdienst wel.”', '“Raar hoe? Wat hoor of zie je dan, en sinds wanneer is dat?”'],
          answer: '“Raar hoe? Wat hoor of zie je dan, en sinds wanneer is dat?”',
          why: 'Je hoort nu wat hij weet. Stel je het een week uit, dan begint hij er niet meer over. Na een verwijt zegt hij de volgende keer niets. Neem je het over, dan mis je zijn kennis.',
        },
        {
          q: 'Operator Bram vertelt je dat een pomp sinds maandag raar klinkt. Hij zegt: “Ik wilde niet zeuren, straks is het niets.” Wat antwoord je?',
          options: ['“Sinds maandag? Dat had je echt veel eerder moeten zeggen.”', '“Liever een keer voor niets. Wie moet dit vandaag van je horen?”', '“Geen punt, dan wachten we even tot je het zeker weet.”', '“Dat is geen zeuren, ik zet het wel namens jou in het overleg.”'],
          answer: '“Liever een keer voor niets. Wie moet dit vandaag van je horen?”',
          why: 'Zo leert hij dat bellen bij twijfel goed is en blijft het zijn melding. Na een verwijt zwijgt hij, na wachten is het misschien te laat.',
        },
        {
          q: 'Een operator aan de productielijn komt je iets melden dat misgaat. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Laat hem uitpraten en bedank hem kort', 'Zeg wie het hoort en wanneer hij iets terughoort', 'Breng zijn melding bij degene die je net noemde', 'Kom op de genoemde tijd bij hem terug, ook zonder nieuws'],
          why: 'Eerst horen, dan vertellen wat je doet, dan doen, en dan terugkomen. Hoort hij niets, dan meldt hij de volgende keer misschien niet.',
        },
      ],
      situation: {
        scene: 'Je loopt een ochtend mee. De teamleider vraagt elke dag “Alles goed?” en iedereen zegt ja. Na afloop vraagt hij jou hoe hij eerder kan horen wat er misgaat.',
        ask: 'Wat adviseer je hem?',
        model: 'Vraag het anders: “Waar maak je je zorgen over voor vandaag?” En wacht even. Spreek af dat ze je bellen bij twijfel, niet bij zekerheid. En als iemand iets zegt: vertel wat je ermee doet en kom daarop terug.',
        rubric: [
          'Vervangt de ja-vraag door een vraag naar zorgen',
          'Spreekt af te bellen bij twijfel',
          'Noemt dat hij terugkoppelt wat er gebeurt',
        ],
        pushback: {
          lines: [
            'Voor lange gesprekken heb ik ’s ochtends geen tijd.',
            'Als ze van alles gaan melden, moet ik er ook iets mee.',
          ],
          model: 'Dat snap ik. Het is één vraag per persoon, twee minuten. En ja, je moet er iets mee, maar niet alles zelf oplossen. Zeg eerlijk wat je doet, wie erover gaat en wanneer ze iets horen. Wil je het deze week eens bij één ploeg proberen?',
          rubric: [
            'Erkent de tijdsdruk zonder het plan los te laten',
            'Legt uit dat terugkoppelen niet hetzelfde is als alles oplossen',
            'Stelt een kleine proef voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je zo vraagt dat slecht nieuws op tijd komt.',
      terms: [
        { term: 'Open vraag', def: 'Een vraag die je niet met alleen ja of nee kunt beantwoorden.' },
        { term: 'Terugkoppelen', def: 'Aan iemand laten weten wat er met zijn melding is gebeurd.' },
      ],
    },
    {
      id: 'perf.behaviour.confidence',
      gist: 'Bepaal bij wat je hoort wie het te horen krijgt, met of zonder naam, en beloof alleen wat je kunt nakomen.',
      title: 'Wat doe je met wat je hoort?',
      pre: [
        {
          q: 'Bij de koffie zegt een monteur: “Ik vertel je iets, maar je mag het niet doorzeggen.” Wat antwoord je?',
          options: ['“Ik luister graag, maar bij gevaar of fraude kan ik niet zwijgen.”', '“Prima, wat je zegt blijft onder ons, dat beloof ik je.”', '“Dan hoor ik het liever niet, ga er maar mee naar je teamleider.”', '“Vertel maar, ik kijk zelf achteraf wel wie het moet weten.”'],
          answer: '“Ik luister graag, maar bij gevaar of fraude kan ik niet zwijgen.”',
          why: 'Hij kent de grens en kan nu kiezen. Beloof je alles, dan voelt hij zich later misschien bedrogen. Stuur je hem weg of laat je de grens open, dan vertelt hij waarschijnlijk niets.',
        },
      ],
      parts: [
        {
          id: 'promise',
          title: 'Beloof niet te veel',
          teach: [
            'Iemand die iets vertelt, vraagt soms: “Blijft het tussen ons?” Beloof alleen wat je kunt nakomen. Zeg de grens vóórdat hij vertelt: “Ik kan veel voor me houden. Gaat het om gevaar, fraude of ongewenst gedrag, dan niet alles.”\n\nDan kiest hij zelf. Als consultant werk je voor een klant en heb je een eigen projectleider; ook dat mag je zeggen.',
          ],
          why: [
            'Een belofte die je later breekt, kost meer vertrouwen dan een eerlijke grens vooraf.',
          ],
          simpler: [
            'Denk aan een vriend die zegt: “Ik bewaar je geheim, tenzij je in gevaar bent.” Je weet waar je aan toe bent en kunt zelf kiezen wat je vertelt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Met of zonder naam?',
          teach: [
            'Vraag het: “Mag ik dit doorgeven, en mag je naam erbij?” Geef door wat nodig is en niet meer. Vaak is het onderwerp genoeg, zonder naam.\n\nZegt hij nee, noem dan zijn naam niet. Je kunt hem helpen het zelf te zeggen, of samen kiezen wat wel mag. Voor gevaar, fraude en ongewenst gedrag gelden andere afspraken; die komen hierna.',
          ],
          why: [
            'De naam is van hem. Geef je die weg, dan vertelt niemand je de volgende keer nog iets.',
          ],
          simpler: [
            'Denk aan een buurvrouw die zegt dat de container altijd te laat buiten staat. Je kunt de klacht doorgeven zonder te zeggen van wie hij komt, als ze dat wil.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'Een team van vijf',
          teach: [
            'In een klein team weet iedereen wie iets heeft gezegd, ook zonder naam. Komt de klacht uit een team van vijf, dan is “zonder naam” dus niet hetzelfde als anoniem.\n\nZeg dat eerlijk tegen wie het je vertelt. Dan kan hij kiezen: zelf zeggen, met jouw hulp, of nog niet.',
          ],
          why: [
            'Iemand rekent op bescherming die er niet is, en dat ontdekt hij pas als de ander hem aankijkt.',
          ],
          simpler: [
            'Denk aan een taart in een gezin van vijf. Zeg je dat iemand een stuk heeft gepakt, dan kijkt iedereen meteen naar wie net in de keuken was.',
          ],
          ask: ['r2'],
        },
        {
          id: 'routes',
          title: 'Drie routes',
          teach: [
            'Drie soorten nieuws los je niet alleen op.\n\nGevaar: zeg het direct tegen de leidinggevende op de vloer. Bij een noodgeval waarschuw je de bhv, de hulpverleners van het bedrijf. Houd mensen op afstand; repareer of test niets zelf. Een naam alleen als dat nodig is. Licht daarna je projectleider in; gebeurt er niets, dan meteen.\n\nTekenen van fraude: vertel je eigen projectleider wat je zag of hoorde. De naam gaat alleen naar hem. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan.',
            'Ongewenst gedrag: luister en wijs op de vertrouwenspersoon van het bedrijf waar de ander werkt, of op HR als die er niet is. De persoon kiest de volgende stap, tenzij er direct gevaar is of er een meldplicht geldt. Ga niet zelf naar de teamleider; die kan het zijn. Haal bij direct gevaar meteen hulp bij iemand die er niet bij betrokken is.\n\nOverkomt het jou? Ga naar je projectleider of de vertrouwenspersoon van je eigen bedrijf.\n\nDit is geen juridisch advies: de regels van de klant gelden.',
          ],
          why: [
            'Bij gevaar is wachten het risico zelf. Zeg wel tegen wie het je vertelde dat je het meldt. Bij fraude kan eigen speurwerk bewijs bederven en mensen onterecht verdacht maken.',
            'Wie ongewenst gedrag meemaakt, mag de regie houden. Pak je die af, dan komt er vaak niets meer. Twijfel je zelf, vraag de vertrouwenspersoon dan om raad, zonder naam.',
          ],
          simpler: [
            'Denk aan rook, een lege kassa en een nare opmerking. Bij rook waarschuw je direct. De lege kassa laat je over aan wie erover gaat. Bij de opmerking vraag je wat de ander wil.',
            'Denk aan een bos sleutels die niet van jou is. Je brengt ze naar wie erover gaat, je gaat niet zelf op zoek naar de eigenaar, en je vraagt raad bij twijfel.',
          ],
          pictures: [{ id: 'perf.behaviour.confidence.routes', alt: 'Tabel met vier soorten nieuws: gevaar, tekenen van fraude, ongewenst gedrag en ander nieuws, met wie het hoort en of de naam meegaat.' }],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'day',
          title: 'Vijf dingen op één dag',
          teach: [
            'Ander nieuws geef je door aan wie er iets mee kan, met zo weinig naam als kan. Een naam gaat alleen mee als de verteller dat goed vindt. Zo staat het ook in de tabel: wat je hoorde, wie het hoort en of de naam meegaat.',
            'Zoek dit uit voordat je het nodig hebt. Vraag bij de start van een opdracht vier dingen: aan wie je gevaar meldt, waar een vermoeden van fraude heen gaat, wie de vertrouwenspersoon bij de klant is en wie dat bij je eigen bedrijf is. Is er geen, vraag dan bij wie mensen wel terechtkunnen. Je projectleider helpt je hierbij.',
          ],
          why: [
            'Het meeste nieuws is gewoon werk. Dat kan een ander helpen oplossen zonder dat iemand verdacht wordt.',
            'Op het moment zelf moet je snel zijn. Dan wil je niet meer hoeven zoeken wie je moet hebben.',
          ],
          simpler: [
            'Denk aan een klacht over de kantine. Je zegt tegen de beheerder dat de soep vaak koud is, niet wie dat aan de tafel zei.',
            'Denk aan een hotel. Je kijkt bij aankomst waar de nooduitgang is, niet pas als het brandt. Zo vraag je op je eerste dag ook naar deze namen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Op één dag hoor je dit:\n• Een monteur zegt dat een beschermkap van een machine is gehaald en dat de machine draait.\n• Een operator vermoedt dat uren worden geschreven die niet zijn gewerkt.\n• Een planner vertelt dat een collega opmerkingen maakt over haar lichaam.\n• Een lasser vindt het nieuwe bord onhandig.\n• Een teamleider zegt dat een order later wordt en dat hij de klant zelf vrijdag belt.',
            ask: 'Bepaal voor elk van de vijf wie het hoort, of de naam meegaat en wanneer je iets doet.',
            reveal: '• De kap: meteen naar de leidinggevende op de vloer, zodat de machine stopt. Je zegt de monteur dat je dat doet en licht daarna je projectleider in.\n• De uren: alleen je eigen projectleider, niet zelf uitzoeken.\n• De opmerkingen: luisteren, de vertrouwenspersoon noemen, of HR als die er niet is. De planner kiest zelf de volgende stap.\n• Het bord: als hij het goed vindt, neem je het onderwerp mee naar wie over het bord gaat, zonder naam.\n• De order: de teamleider heeft het in handen; jij doet niets, behalve het onthouden.',
          },
          ask: ['r4', 'c2', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik zeg je dit niet officieel, hoor.”',
      recall: [
        {
          q: 'Een operator vraagt: “Kan ik je iets vertellen zonder dat het verder gaat?” Je weet niet waar het over gaat. Welke reactie past het best?',
          options: ['“Natuurlijk. Wat je mij nu vertelt, blijft hier aan deze tafel.”', '“Liever niet, want ik bespreek zulke dingen met mijn projectleider.”', '“Vaak wel. Maar is het gevaarlijk, dan moet ik er wel iets mee.”', '“Vertel het eerst maar, dan zeg ik daarna of het geheim blijft.”'],
          answer: '“Vaak wel. Maar is het gevaarlijk, dan moet ik er wel iets mee.”',
          why: 'Hij kent de grens voordat hij vertelt en kan kiezen. Een belofte vooraf kun je misschien niet waarmaken. Achteraf beslissen voelt als een valstrik. En wie hoort dat je het toch gaat bespreken, zwijgt.',
        },
        {
          q: 'Een monteur vertelt dat het gereedschap na de nachtdienst nooit compleet is. Hij wil niet dat zijn naam valt. Wat doe je?',
          options: ['Zijn naam toch noemen, anders gebeurt er niets met die klacht', 'Vragen of je het zonder naam aan de ploegleider mag vertellen', 'Het laten liggen, want zonder naam kun je er toch weinig mee', 'Het in het teamoverleg zeggen en vragen wie dit ook herkent'],
          answer: 'Vragen of je het zonder naam aan de ploegleider mag vertellen',
          why: 'Dit is gewoon nieuws over het werk, dus hij beslist over zijn naam. Vaak kan het onderwerp wel verder. In het teamoverleg raadt iedereen wie het was.',
        },
        {
          q: 'Een lasser uit een team van drie klaagt bij je over de ploegoverdracht. Hij wil niet herkend worden. Wat zeg je tegen hem?',
          options: ['“Zonder naam weet niemand dat het van jou komt, dus wees gerust.”', '“Dan zeg ik dat de hele ploeg erover klaagt, dat valt niet zo op.”', '“Ik laat je naam weg en vertel er wel bij op welke dag het misging.”', '“Ik noem je naam niet, maar met drie man raden ze het misschien.”'],
          answer: '“Ik noem je naam niet, maar met drie man raden ze het misschien.”',
          why: 'Hij hoort eerlijk hoeveel het weglaten van zijn naam helpt en kan dan kiezen. Met de dag erbij raden ze het nog sneller, en dat de hele ploeg klaagt is niet waar.',
        },
        {
          q: 'Een inpakster vertelt dat een collega haar steeds buitensluit en uitlacht. Ze wil er nu nog niets mee doen. Wat doe je?',
          options: ['De teamleider inlichten, zodat het vandaag nog kan stoppen', 'De collega zelf aanspreken, zonder te zeggen wie het vertelde', 'Vertellen bij wie ze terechtkan en haar daarna laten kiezen', 'Beloven dat je het aan niemand vertelt, wat er ook gebeurt'],
          answer: 'Vertellen bij wie ze terechtkan en haar daarna laten kiezen',
          why: 'Zij houdt de regie en weet waar hulp is: bij de vertrouwenspersoon, of bij HR. De teamleider of de collega inschakelen neemt haar die keuze af. Zwijgen wat er ook gebeurt, kun je niet beloven.',
        },
        {
          q: 'Een operator zegt dat een noodstop niet werkt en vraagt je het niet te melden. Wat is je antwoord?',
          options: ['“Dit kan niet wachten. Ik ga nu naar je teamleider. Loop je mee?”', '“Ik begrijp het. Ik wacht tot jullie het morgen zelf hebben besproken.”', '“Meld jij het maar, dan is het niet mijn verantwoordelijkheid.”', '“Ik kijk eerst zelf of die noodstop echt niet werkt.”'],
          answer: '“Dit kan niet wachten. Ik ga nu naar je teamleider. Loop je mee?”',
          why: 'Dit is direct gevaar. Hij weet wat je doet en kan mee. Wachten of zelf testen laat mensen aan een machine zonder noodstop staan. Laat je het aan hem over, dan weet je niet of het gebeurt.',
        },
      ],
      practice: [
        {
          q: 'Een monteur zegt: “Het gaat om een collega die steeds opmerkingen maakt over hoe ik eruitzie.” Wat antwoord je?',
          options: ['“Vervelend. Ik houd je naam erbuiten en spreek die collega wel aan.”', '“Zou het als grapje bedoeld zijn? Zeg eens dat je het niet leuk vindt.”', '“Dan meld ik dit nu meteen bij je teamleider, dat moet echt.”', '“Goed dat je het zegt. Er is een vertrouwenspersoon. Wil je de naam?”'],
          answer: '“Goed dat je het zegt. Er is een vertrouwenspersoon. Wil je de naam?”',
          why: 'Hij merkt dat je hem serieus neemt, weet waar hulp is en kiest zelf. Zelf aanspreken of meteen melden neemt hem die keuze af. Noem je het een grapje, dan vertelt hij je niets meer.',
        },
        {
          q: 'Een monteur vertelt dat een collega steeds opmerkingen maakt over hoe hij eruitziet. Daarna zegt hij: “Zeg er maar niets over, ik wil geen gedoe.” Niemand loopt nu gevaar. Wat zeg je?',
          options: ['“Oké, dan vergeten we dit gesprek. Van mij hoort niemand er ooit iets over.”', '“Jij beslist. Moet ik het ooit toch melden, dan hoor je dat van mij.”', '“Dat kan niet, ik breng dit nu naar je teamleider.”', '“Dan praat ik zelf met die collega, zonder jouw naam te noemen.”'],
          answer: '“Jij beslist. Moet ik het ooit toch melden, dan hoor je dat van mij.”',
          why: 'Hij houdt de regie en weet dat er een grens is: direct gevaar, of een regel die je verplicht te melden. Altijd zwijgen kun je niet beloven. Melden of zelf aanspreken neemt hem de keuze af.',
        },
        {
          q: 'Je werkt als consultant bij een klant en hoort vier dingen. Wat doe je met elk?',
          kind: 'match',
          pairs: [
            ['Een heftruck rijdt rond met slechte remmen', 'Meteen de leidinggevende op de vloer waarschuwen'],
            ['Een vermoeden van rekeningen voor spullen die nooit kwamen', 'Aan je eigen projectleider vertellen, niet zelf uitzoeken'],
            ['Een collega krijgt steeds kwetsende opmerkingen', 'Hem op de vertrouwenspersoon of HR wijzen; hij kiest zelf'],
            ['Klachten over een onhandig nieuw formulier', 'Doorgeven als de verteller het goed vindt, liefst zonder naam'],
          ],
          why: 'Gevaar en fraude hebben een eigen weg. Bij kwetsend gedrag kiest de persoon zelf, en bij ander nieuws beslist de verteller over zijn naam.',
        },
        {
          q: 'Een collega bij de klant wil je iets vertellen en vraagt of het tussen jullie blijft. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Zeg vooraf wat je niet voor je kunt houden', 'Luister naar wat hij, nu hij die grens kent, wil vertellen', 'Ga na of wat je hoorde gevaar, fraude of ongewenst gedrag is', 'Spreek af wie het hoort, passend bij het soort nieuws'],
          why: 'De grens komt vóór het verhaal, en pas als je weet wat voor nieuws het is, weet je wat je kunt afspreken.',
        },
      ],
      situation: {
        scene: 'Een monteur zegt bij de machine dat de weekplanning nooit klopt en dat hij achter de feiten aan loopt. Zijn team heeft vijf mensen. Hij vraagt je zijn naam niet te noemen.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Dank dat je het zegt. Mag ik het onderwerp meenemen naar de planner, zonder je naam? Eerlijk gezegd: jullie zijn met vijf, dus hij kan het raden. Wil je het liever zelf zeggen, dan ga ik mee. Wat heb jij het liefst?',
        rubric: [
          'Vraagt toestemming voordat iets verder gaat',
          'Is eerlijk dat een klein team de verteller kan raden',
          'Biedt een alternatief waarin hij zelf kiest',
        ],
        pushback: {
          lines: [
            'Als je het meeneemt, weet de planner meteen dat ik het was.',
            'Dan houd je het maar helemaal voor je.',
          ],
          model: 'Dat kan, het is jouw keuze; het gaat niet om gevaar. Dan neem ik niets mee. Als je wilt, bespreken we hoe jij het zelf kunt zeggen, of ik kijk met de planner samen naar de planning zonder iets van jou te herhalen, als jij dat goed vindt.',
          rubric: [
            'Respecteert zijn keuze',
            'Biedt hulp zonder door te zeggen',
            'Doet niets zonder zijn akkoord',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je belooft voordat iemand je iets vertelt, en welke drie soorten nieuws je niet alleen oplost.',
      terms: [
        { term: 'Vertrouwenspersoon', def: 'Iemand die mensen helpt bij ongewenst gedrag en die vertrouwelijk met hen praat.' },
        { term: 'Ongewenst gedrag', def: 'Gedrag zoals pesten, intimidatie of seksuele opmerkingen waar iemand last van heeft.' },
        { term: 'Meldplicht', def: 'Een regel die je verplicht iets door te geven, ook als de verteller dat niet wil.' },
        { term: 'Anoniem', def: 'Niemand kan nagaan wie iets heeft gezegd.' },
      ],
    },
    {
      id: 'perf.behaviour.blame',
      gist: 'Straft een bedrijf rood, hang dan nog geen namen op, begin met één team en geef je eigen projectleider advies.',
      title: 'Werken in een afrekencultuur',
      pre: [
        {
          q: 'Op je eerste dag bij een klant staan alle cijfers op het bord op groen. Wat doe je met die waarneming?',
          options: ['Je kijkt eerst hoe mensen reageren zodra er iets op rood staat', 'Je meldt je projectleider dat de cijfers hier goed op orde zijn', 'Je vraagt de directeur of de cijfers wel eerlijk worden ingevuld', 'Je hangt meteen een bord op met de rode cijfers per team'],
          answer: 'Je kijkt eerst hoe mensen reageren zodra er iets op rood staat',
          why: 'Alles groen kan goed gaan, maar ook angst betekenen. Kijken wat er bij rood gebeurt, zegt meer dan het bord.',
        },
      ],
      parts: [
        {
          id: 'signs',
          title: 'Herkennen in je eerste week',
          teach: [
            'In een afrekencultuur krijgt wie rood meldt straf of spot. Let in je eerste week op: veel groen terwijl op de vloer iets hapert, praten na het overleg in plaats van erin, redenen die namen vermijden, en een baas die eerst vraagt wie het was.',
            'Eén teken bewijst niets; twee samen zijn het noteren waard. Edmondson (1996) keek naar acht ziekenhuisafdelingen. Waar leiding en onderlinge relaties beter waren, kwamen juist meer medicatiefouten aan het licht. Een uitleg is dat mensen daar meer durfden te zeggen. Dit herkennen is vakwijsheid, geen meetinstrument.',
          ],
          why: [
            'Deze tekenen gaan over wat mensen durven, niet over hoe goed het werk is. Daarom zie je ze vóór de cijfers.',
            'Weinig rode meldingen kunnen dus stilte zijn. Je mag niet aannemen dat ze goed nieuws zijn.',
          ],
          simpler: [
            'Denk aan een klas waar niemand een vraag stelt. Dat kan betekenen dat iedereen het snapt, of dat niemand durft. Je ziet het verschil aan wat er gebeurt als iemand het fout heeft.',
            'Denk aan een dokter die weinig klachten hoort. Komt dat omdat iedereen gezond is, of omdat patiënten niet meer durven te komen? Het aantal alleen zegt dat niet.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'wait',
          title: 'Wat je nog niet ophangt',
          teach: [
            'Hang nog geen openbaar bord op met namen of teams in het rood. In een bedrijf dat rood straft, leert dat mensen vooral hoe ze rood voorkomen op papier. Een scorebord kan een schandpaal worden.\n\nBegin zonder namen en bekijk eerst met het team zelf wat voor problemen terugkomen. Wie door een scherm zichtbaar wordt, staat in de les Van wie is dit dashboard?',
          ],
          why: [
            'Een openbare naam maakt van een probleem een vonnis. Dan is verzwijgen de veiligste keuze.',
          ],
          simpler: [
            'Denk aan een gezin dat de fouten van elk kind op de koelkast schrijft. Niemand bekent dan nog iets; ze zorgen alleen dat hun naam er niet komt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'team',
          title: 'Eén team, één leidinggevende',
          teach: [
            'Vakwijsheid: begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt. Op het dagbord schrijf je de reden naast de gemiste dag en zeg je wie helpt. Eén gemiste dag start geen zoektocht. Komt een reden terug, dan wordt het een actie met een eigenaar.',
            'Is een afgesproken actiegrens van een week- of maandcijfer overschreden, doe dan wat is afgesproken. Kijk anders of er een signaal is; zonder grafiek met grenzen, of met minder dan ongeveer tien punten erin, is het te vroeg om dat te zeggen. Is het niveau niet goed genoeg, dan hoort dat in een verbeterproject. Zie de les Een prestatiebord dat stuurt. Eén ernstig geval onderzoek je altijd.\n\nSpreek ook een einddatum af. En de leidinggevende spreekt niemand in de groep aan op een rode dag.',
          ],
          why: [
            'Wie vooraf weet wat er bij rood gebeurt, durft eerder te melden dan wie het moet afwachten.',
            'Zonder die regels wordt elke afwijking een verhoor, en daar begint het zwijgen opnieuw.',
          ],
          simpler: [
            'Denk aan een nieuwe sport. Je spreekt eerst de regels af met een klein groepje, voor je de hele club laat meedoen.',
            'Denk aan een weegschaal. Eén dag zwaarder zegt weinig. Weeg je al maanden te veel, dan maak je een plan. En na een val van de trap ga je meteen naar de dokter.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'middle',
          title: 'De leidinggevende in het midden',
          model: { id: 'perf.behaviour.blame.middle', after: 0 },
          teach: [
            'Een teamleider kan alleen veiligheid geven die hij zelf krijgt. Krijgt hij van boven een uitbrander bij rood, dan kan hij zijn team niets beloven. Vraag hem: “Wat gebeurt er met jou als je team rood meldt?”\n\nSteun van boven regel jij niet. Vraag hem eerst of je dit mag doorgeven, en zeg eerlijk dat zijn baas kan raden wie het zei. Mag het, vraag dan je eigen projectleider het met de opdrachtgever te bespreken, zonder naam. Mag het niet, geef dan alleen door wat je zelf zag.',
          ],
          why: [
            'Een belofte die de baas van de teamleider breekt, komt bij het team binnen als bedrog.',
          ],
          simpler: [
            'Denk aan een ouder die zegt dat een kapot raam geen ramp is, terwijl opa woedend wordt. Het kind gelooft de ouder dan niet meer.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'advice',
          title: 'Doorgaan, kleiner of nog niet',
          teach: [
            'Sluit af met een advies aan je eigen projectleider: doorgaan, kleiner of nog niet. Zet er twee dingen bij die je zag, als waarneming en niet als oordeel over mensen. Je beslist niet alleen. Hoe je een leidinggevende helpt goed op rood te reageren, staat in de les “De leidinggevende coachen in het overleg”.\n\nHet advies heeft drie stappen:\nWat je zag, twee dingen.\nJe keuze: doorgaan, kleiner of nog niet.\nVoorleggen aan je eigen projectleider.',
          ],
          why: [
            'Met waarnemingen kan je projectleider het gesprek met de klant voeren. Een oordeel over de baas maakt dat moeilijk.',
          ],
          simpler: [
            'Denk aan een controle van ijs op een sloot. Je zegt wat je zag, een scheur en water erop, en stelt voor om te wachten. De eigenaar besluit.',
          ],
          pictures: [{ id: 'perf.behaviour.blame.advice', alt: 'Stroomschema in drie stappen: wat je zag, je keuze doorgaan, kleiner of nog niet, en voorleggen aan je eigen projectleider.' }],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Bij een klant zegt de plantmanager in het weekoverleg tegen een ploegchef: “Weer rood, Joris? Wat is er nu weer?” Daarna zwijgen de ploegchefs tot het overleg klaar is. Aan de lijn hoor je dat storingen niet worden genoteerd “omdat dat alleen gedoe geeft”. Je projectleider vraagt of maandag het prestatiebord omhoog kan, met cijfers per ploeg.',
            ask: 'Schrijf je advies: doorgaan, kleiner of nog niet, met twee waarnemingen.',
            reveal: 'Kleiner. Waarneming één: de plantmanager sprak een ploegchef in de groep aan op een rood cijfer, waarna de ploegchefs zwegen. Waarneming twee: aan de lijn worden storingen niet genoteerd omdat dat gedoe geeft.\n\nStel voor: één ploeg, met een leidinggevende die vooraf zegt wat er bij rood gebeurt, geen namen op het bord, een einddatum na zes weken. En vraag je projectleider om met de plantmanager te bespreken hoe hij op rood reageert.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Hier staat alles op groen, en dat moet zo blijven.”',
      recall: [
        {
          q: 'Welke waarneming uit je eerste week wijst het sterkst op een cultuur waarin rood wordt gestraft?',
          options: ['Een team heeft deze week drie rode dagen op het bord staan', 'Het bord wordt in de ochtend door de planner ingevuld', 'Bij rood gaat het gesprek meteen over wie het heeft gedaan', 'De operators vinden sommige cijfers op het bord lastig'],
          answer: 'Bij rood gaat het gesprek meteen over wie het heeft gedaan',
          why: 'Zoeken naar een schuldige vóór de oorzaak leert mensen zwijgen. Rode dagen op zich zijn juist een teken dat er gemeld wordt.',
        },
        {
          q: 'De klant wil maandag een bord in de kantine met per ploeg de rode cijfers. Je zag dat rood er wordt afgestraft. Wat stel je voor?',
          options: ['Het bord ophangen, met de rode cijfers van de vorige week', 'Nog geen ploegnamen; eerst met het team de problemen bekijken', 'Het bord ophangen en de teamleiders vragen milder te zijn', 'Helemaal stoppen met meten totdat de cultuur beter is'],
          answer: 'Nog geen ploegnamen; eerst met het team de problemen bekijken',
          why: 'Zo kun je meten zonder dat iemand wordt tentoongesteld. Stoppen met meten hoeft niet.',
        },
        {
          q: 'Een teamleider hangt een bord waarop zijn ploeg elke dag zet of het doel is gehaald. Een gemiste dag is rood. Wat spreekt hij het beste af voor zo’n dag?',
          options: ['Meteen grondig uitzoeken waarom het doel niet is gehaald', 'De ploeg de rode dag zelf laten uitleggen aan de hele afdeling', 'De rode dagen bespreken die de plantmanager zelf opvallen', 'De reden noteren, hulp regelen, en actie als die terugkomt'],
          answer: 'De reden noteren, hulp regelen, en actie als die terugkomt',
          why: 'Zo wordt een rode dag gewoon nieuws. Eén gemiste dag start geen zoektocht; komt dezelfde reden terug, dan wel een actie met een eigenaar.',
        },
        {
          q: 'Een teamleider zegt: “Ik wil best open zijn over rood, maar dan krijg ik op mijn kop van mijn baas.” Wat doe je?',
          options: ['Zeggen dat hij zijn team toch moet beloven dat er niets gebeurt', 'Zelf naar zijn baas gaan en uitleggen wat zijn reactie aanricht', 'Hem vragen of je dit zonder naam aan je projectleider mag geven', 'De teamleider aanraden de rode cijfers voor zijn baas te verzachten'],
          answer: 'Hem vragen of je dit zonder naam aan je projectleider mag geven',
          why: 'Hij vertelde het aan jou, dus vraag je het hem eerst. Daarna kan je projectleider er met de opdrachtgever over praten. Een belofte aan het team die zijn baas breekt, maakt het erger.',
        },
        {
          q: 'Je klant wil een prestatiebord. Na een week zie je dat mensen zwijgen over rode cijfers. Welk advies geef je je eigen projectleider?',
          options: ['Kleiner of nog niet, met twee dingen die je zelf hebt gezien', 'Doorgaan, want meten brengt de cultuur vanzelf in beweging', 'Nog niet, omdat de plantmanager te streng is voor iedereen', 'Doorgaan, als de teamleiders maar beloven niet te schreeuwen'],
          answer: 'Kleiner of nog niet, met twee dingen die je zelf hebt gezien',
          why: 'Een waarneming kan je projectleider bespreken. Een oordeel over een persoon sluit het gesprek.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze waarnemingen passen bij een afrekencultuur? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Mensen praten na het overleg over problemen, niet erin', 'Een ploeg meldt op het dagbord een gemiste dag met reden', 'Redenen worden zo verwoord dat niemand genoemd kan worden', 'De teamleider vraagt bij rood wie er kan helpen', 'De baas vraagt bij rood als eerste wie het was'],
          answers: ['Mensen praten na het overleg over problemen, niet erin', 'Redenen worden zo verwoord dat niemand genoemd kan worden', 'De baas vraagt bij rood als eerste wie het was'],
          why: 'Een reden melden en hulp vragen zijn juist tekenen dat melden veilig voelt.',
        },
        {
          q: 'Een ploeg houdt per dag en per week bij of de doelen zijn gehaald. Koppel elke situatie aan wat je doet.',
          kind: 'match',
          pairs: [
            ['Een weekcijfer dat al maanden te laag ligt', 'Een verbeterproject voorstellen'],
            ['Gemiste dagen hebben steeds dezelfde reden', 'Er een actie met een eigenaar van maken'],
            ['Een ernstig veiligheidsincident', 'Dit ene geval meteen onderzoeken'],
            ['Eén week is rood, zonder dat een afgesproken grens is geraakt of iets ongewoons te zien is', 'Noteren en nog geen oorzaak zoeken'],
          ],
          why: 'Een laag niveau vraagt een project, herhaling een actie, een ernstig geval onderzoek, en gewone schommeling alleen een notitie. Nooit een verwijt.',
        },
        {
          kind: 'best',
          q: 'Je zit bij de klant in het weekoverleg. Een teamleider vertelt je dat zijn baas hem bij rode cijfers op zijn kop geeft. Je vraagt of je projectleider dat met de klant mag bespreken. Hij zegt: “Liever niet, dan weet mijn baas dat het van mij komt.” Wat is het beste vervolg?',
          options: ['Het toch doorgeven, want zonder steun van boven lukt het niet', 'Het laten rusten en gewoon doorgaan met je werk', 'Hem vragen om het dan zelf met zijn baas te gaan bespreken', 'Alleen doorgeven wat je zelf in het weekoverleg zag gebeuren'],
          answer: 'Alleen doorgeven wat je zelf in het weekoverleg zag gebeuren',
          close: 'Hem vragen om het dan zelf met zijn baas te gaan bespreken',
          why: 'Wat je zelf zag, mag je projectleider weten; zijn verhaal blijft bij jou. Het toch doorgeven breekt zijn vertrouwen. Zelf met zijn baas praten kan, maar dan loopt hij het risico.',
        },
        {
          q: 'Een klant wil een bord met rode en groene cijfers. Jij moet adviseren of dat nu kan. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Kijk een week wat er gebeurt als iets niet gehaald is', 'Kies op grond daarvan: doorgaan, kleiner of nog niet', 'Leg die keuze aan je projectleider voor'],
          why: 'Eerst waarnemen, dan kiezen, dan voorleggen aan wie mee beslist.',
        },
      ],
      situation: {
        scene: 'Maandag sprak de plantmanager een ploegchef streng aan op een rood cijfer, waar iedereen bij was. Pas na het overleg, op de gang, begonnen de ploegchefs over de echte problemen. Je projectleider vraagt of jullie het prestatiebord alsnog ophangen.',
        ask: 'Wat zeg je tegen je projectleider?',
        model: 'Ik zou het kleiner doen. Ik zag twee dingen: de plantmanager sprak een ploegchef aan waar iedereen bij was, en pas op de gang ging het over de echte problemen. Voorstel: één ploeg zonder namen, met een leidinggevende die vooraf zegt wat er bij rood gebeurt. Kun jij de reactie bij rood met de plantmanager bespreken?',
        rubric: [
          'Noemt twee waarnemingen, geen oordeel over mensen',
          'Stelt een kleinere start zonder namen voor',
          'Legt het voor in plaats van zelf te beslissen',
        ],
        pushback: {
          lines: [
            'De klant heeft het bord al besteld en betaalt ons ervoor.',
            'Je bent te voorzichtig. Rood is nu eenmaal rood.',
          ],
          model: 'Dat snap ik, en het bord kan er komen. Ik stel voor het te vullen zonder namen en eerst voor één ploeg. Zien we na zes weken dat mensen eerlijk melden, dan breiden we uit. Anders hebben we een bord vol groen waar niemand iets aan heeft. Wil jij dat met de plantmanager bespreken?',
          rubric: [
            'Houdt rekening met de klant zonder het risico te ontkennen',
            'Legt uit waarom schijnbaar groen niets oplevert',
            'Laat de beslissing bij de projectleider',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je ziet dat rood wordt gestraft en wat je je projectleider dan voorstelt.',
      terms: [
        { term: 'Afrekencultuur', def: 'Een werkplek waar wie slecht nieuws meldt, straf of spot verwacht.' },
        { term: 'Opdrachtgever', def: 'De persoon bij de klant die de opdracht heeft gegeven en erover beslist.' },
        { term: 'Dagbord', def: 'Een bord met de cijfers van de dag, dat het team samen bespreekt.' },
        { term: 'Signaal', def: 'Een verandering in een cijfer die meer is dan gewone schommeling.' },
      ],
    },
  ],
};

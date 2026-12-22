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
          q: 'Een planner weet al een week dat een order te laat komt en zegt niets. Wat kan daar goed achter zitten?',
          options: ['Hij vindt het niet erg als de klant langer moet wachten', 'Hij weet niet dat deze order bij zijn planning hoort', 'Hij hoopt het nog in te halen voordat iemand het ziet', 'Hij wil dat de teamleider voor gek staat bij de baas'],
          answer: 'Hij hoopt het nog in te halen voordat iemand het ziet',
          why: 'Zwijgen heeft vaak een gewone reden. Kwade wil is meestal niet de eerste plek om te zoeken.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Vier gewone redenen',
          teach: [
            'Rood is een cijfer of status die buiten de afspraak valt. Vertelt iemand dat niet, dan denk je snel: die verbergt iets. Vaak is het gewoner.\n\nVier redenen kom je veel tegen: bang voor de reactie, het gevoel dat melden niets verandert, trouw aan een collega, en hopen het eerst zelf op te lossen.',
            'Deze vier zijn een werkindeling, geen wet. Iemand kan er twee tegelijk hebben. In een kleine interviewstudie (Milliken en collega’s, 2003, 40 medewerkers) werd het vaakst genoemd: bang om in een slecht daglicht te komen.',
          ],
          why: [
            'Elke reden vraagt iets anders van jou. Wie meteen denkt aan verbergen, vraagt op de verkeerde toon.',
            'Het onderzoek zegt wat vaak voorkomt, niet wat deze ene persoon tegenhoudt. Dat moet je vragen.',
          ],
          simpler: [
            'Denk aan een kind met een kapotte vaas. Het kan bang zijn voor de boze stem, of denken dat het toch niet uitmaakt, of hem eerst willen lijmen. Je ziet steeds hetzelfde: stilte.',
            'Denk aan een weerbericht. Het zegt wat meestal gebeurt. Of het bij jou in de straat regent, zie je pas als je naar buiten kijkt.',
          ],
          ask: ['r0', 'c0'],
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
          teach: [
            'Wie het eerst zelf wil oplossen, bedoelt het goed. De prijs is tijd: hoe later het nieuws komt, hoe minder er nog kan. Hij heeft vooral nodig dat hij mag melden terwijl hij eraan werkt: “Meld het en ga door.”\n\nTrouw aan een collega is anders: iemand wil een ander niet in de problemen brengen. Die wil weten wat er met zijn collega gebeurt.',
            'Wat kun jij zelf? Vraag iemand onder vier ogen wat het lastig maakt, en kijk samen wat de teamleider moet weten. Ga mee als hij dat wil. Besluiten is niet aan jou. Twijfel je, overleg dan met je eigen projectleider.',
          ],
          why: [
            'Vroeg melden laat nog ruimte om te helpen. Vlak voor de datum kan de klant alleen nog horen dat het te laat is.',
            'Je hebt geen gezag over de planning. De teamleider kan beslissen, en je projectleider kent jouw opdracht.',
          ],
          simpler: [
            'Denk aan een lek onder de gootsteen. Zelf dichtdraaien is prima. Maar als je dat doet zonder de huisbaas te bellen, staat de kelder misschien al vol voor hij het weet.',
            'Denk aan een nieuwe buurman die hulp vraagt. Je helpt met sjouwen, maar je tekent zijn contract niet. Zo help je iemand melden zonder zijn besluit over te nemen.',
          ],
          ask: ['r2'],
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
          q: 'Koppel wat iemand zegt aan wat hij waarschijnlijk van jou nodig heeft.',
          kind: 'match',
          pairs: [
            ['“Straks krijg ik de schuld.”', 'Weten wat er met het nieuws gebeurt'],
            ['“Dat heb ik al zo vaak gezegd.”', 'Zien dat er iets mee gebeurt'],
            ['“Ik krijg het zelf wel recht.”', 'Ruimte om te melden en door te werken'],
            ['“Ik wil Sanne niet lappen.”', 'Weten wat dit voor Sanne betekent'],
          ],
          why: 'Elke zin past bij een andere reden: angst, moedeloosheid, zelf oplossen of trouw.',
        },
        {
          q: 'Welke dingen kunnen wijzen op moedeloosheid in plaats van angst? Kies alle juiste antwoorden.',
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
        scene: 'Je ziet dat planner Iris in het dagoverleg niets zegt over een order die op materiaal wacht en te laat dreigt te worden. Na het overleg staan jullie samen bij de koffie.',
        ask: 'Wat zeg je tegen haar?',
        model: 'Ik zag dat order 412 nog op het onderdeel wacht. Ik wil je niet overvallen: maakt iets het lastig om dat in het overleg te zeggen? We kunnen samen kijken wat je de teamleider kunt voorstellen.',
        rubric: [
          'Noemt wat je zag, zonder verwijt',
          'Vraagt wat het lastig maakt in plaats van te raden',
          'Biedt hulp bij het melden zonder het over te nemen',
        ],
        pushback: {
          lines: [
            'Er is niks aan de hand, het komt echt wel goed.',
            'Als ik dat zeg, krijg ik de hele zaal over me heen.',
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
        { term: 'Dagoverleg', def: 'Een kort overleg van een team aan het begin van de dag, vaak bij het bord.' },
        { term: 'Werkindeling', def: 'Een handige manier om iets te ordenen, die je niet als bewezen regel mag zien.' },
      ],
    },
    {
      id: 'perf.behaviour.askred',
      gist: 'Vraag naar zorgen in plaats van of alles goed gaat, spreek af wanneer iemand belt en benut het uur erna.',
      title: 'Vragen zodat het slechte nieuws komt',
      pre: [
        {
          q: 'Je wilt weten of een levering gevaar loopt. Welke vraag levert waarschijnlijk het meeste op?',
          options: ['“Gaat het allemaal goed met de levering van volgende week?”', '“Je hebt toch niets achtergehouden over die levering?”', '“Waar maak je je het meest zorgen over voor volgende week?”', '“De levering van volgende week is op tijd, toch?”'],
          answer: '“Waar maak je je het meest zorgen over voor volgende week?”',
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
          teach: [
            'Vraag open en concreet, en ga ervan uit dat er iets is: “Waar maak je je het meest zorgen over?” of “Wat zou dit kunnen tegenhouden?” Wacht daarna. Stilte hoort erbij.',
            'In experimenten (Minson en collega’s, 2018) kreeg een vraag die een probleem veronderstelde meer bekentenissen dan een vraag die dat niet deed. Dat ging om onderhandelingen en sollicitaties, niet om werkvloeren. Vroeg iemand naar iets zeldzaams, dan vond men de vrager minder prettig.',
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
            'Spreek vooraf af wanneer iemand belt: zodra hij begint te twijfelen, niet pas als hij zeker is. Maak dat concreet: “Denk je: dit haal ik misschien niet, bel me dan.”\n\nZeg er ook bij dat een keer voor niets bellen prima is. Anders wacht iemand toch tot hij zeker weet dat het misgaat.',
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
            'Na het slechte nieuws komt één zin als eerste reactie; die staat in de les Psychologische veiligheid opbouwen. Daarna zeg je drie dingen: wat er nu gebeurt, wie het van jou hoort en wanneer hij iets terughoort. En dan doe je dat.\n\nAls consultant besluit je niet. Zeg wie dat wel doet, bijvoorbeeld de teamleider, en overleg bij twijfel met je eigen projectleider.',
          ],
          why: [
            'Wie iets meldt en niets terughoort, meldt de volgende keer niet. Het uur erna is dus het bewijs.',
          ],
          simpler: [
            'Denk aan een pakket dat je kwijt bent. Een mailtje met “we zoeken het uit en bellen je morgen” helpt al. Als er dan ook echt gebeld wordt, bel je de volgende keer weer.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Operator Yara belt om tien uur: de vulmachine lekt en de avondorder komt in gevaar. Na je eerste reactie zeg je: “Ik haal nu de teamleider erbij. Jij hoort het van hem of van mij vóór elf uur, ook als er nog niets besloten is.”\n\nJe gaat direct naar de teamleider, met wat Yara zag. Die beslist over de machine en de order. Om vijf voor elf sta je weer bij haar: de monteur komt om één uur.',
          },
          ask: ['r3', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik vroeg nog of het goed ging, en hij zei ja.”',
      recall: [
        {
          q: 'Een teamleider vraagt elke ochtend aan de operators of alles goed gaat, en hoort nooit iets. Wat verklaart dat het best?',
          options: ['De operators hebben in deze periode geen problemen', 'Zo gevraagd is meegaan minder moeite dan tegenspreken', 'De teamleider stelt de vraag te vroeg op de dag', 'De operators willen hem eerst beter leren kennen'],
          answer: 'Zo gevraagd is meegaan minder moeite dan tegenspreken',
          why: 'Een vraag die ja uitlokt, levert ja op. Dat zegt weinig over of er problemen zijn.',
        },
        {
          q: 'Een nieuwe consultant wil weten waar de planning kan breken. Welke zin zegt hij het beste tegen de planner?',
          options: ['“Ik neem aan dat de planning deze week klopt, zeg maar of dat zo is.”', '“Heb je de planning deze week wel goed genoeg gecontroleerd?”', '“Zijn er problemen met de planning die je nog niet hebt gemeld?”', '“Welke order zou deze week als eerste kunnen misgaan, en waarom?”'],
          answer: '“Welke order zou deze week als eerste kunnen misgaan, en waarom?”',
          why: 'De planner gaat nadenken en noemt een order. Na de eerste zin zegt hij ja, na de laatste twee gaat hij zich verdedigen en houdt hij de rest voor zich.',
        },
        {
          q: 'Een teamleider zegt: “Bel me als je zeker weet dat de order niet gaat lukken.” Wat stel je hem voor?',
          options: ['“Vraag ze te bellen als de order officieel te laat in het systeem staat.”', '“Vraag ze te bellen als het om een grote klant gaat.”', '“Vraag ze te bellen zodra ze gaan twijfelen, ook als het later meevalt.”', '“Vraag ze om het aan het eind van de dienst in het logboek te zetten.”'],
          answer: '“Vraag ze te bellen zodra ze gaan twijfelen, ook als het later meevalt.”',
          why: 'Dan bellen ze terwijl er nog tijd is. Wachten op een systeemmelding of het einde van de dienst komt te laat, en bij alleen grote klanten blijven de kleine stil.',
        },
        {
          q: 'Een operator belde over een lek. Wat zeg je na je eerste reactie het beste tegen haar?',
          options: ['“Ik haal de teamleider erbij; voor elf uur hoor je van ons.”', '“Ik zorg er wel voor, ga jij maar gewoon verder met je werk.”', '“Dat had je beter meteen bij de teamleider kunnen melden.”', '“Meld het schriftelijk, dan kijken we er donderdag naar.”'],
          answer: '“Ik haal de teamleider erbij; voor elf uur hoor je van ons.”',
          why: 'Ze wacht rustig en belt een volgende keer weer. Na de eerste zin blijft ze gissen, na de derde belt ze niet meer en na de vierde hoort ze tot donderdag niets.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke vraag aan het antwoord dat je er waarschijnlijk op krijgt.',
          kind: 'match',
          pairs: [
            ['“Alles goed hier?”', 'Een kort ja en verder niets'],
            ['“Dat lukt vrijdag toch wel?”', 'Een ja, ook als hij twijfelt'],
            ['“Wat baart je zorgen voor vrijdag?”', 'Een concreet punt, na even nadenken'],
          ],
          why: 'De vorm van de vraag bepaalt mee welk antwoord makkelijk is.',
        },
        {
          q: 'Je vraagt operator Bram: “Waar zit voor jou het risico deze week?” Hij zegt: “Ach, het gaat wel. Alleen die ene pomp doet raar.” Wat zeg je?',
          options: ['“Oké, als het wel gaat, kijken we volgende week gewoon weer.”', '“Die pomp had je natuurlijk al veel eerder moeten melden.”', '“Laat die pomp maar aan mij, ik bel de onderhoudsdienst wel.”', '“Raar hoe? Wat hoor of zie je dan, en sinds wanneer?”'],
          answer: '“Raar hoe? Wat hoor of zie je dan, en sinds wanneer?”',
          why: 'Met de eerste zin stopt hij over de pomp. Met de tweede zegt hij de volgende keer niets. Met de laatste verlies je zijn kennis en neem je zijn melding over.',
        },
        {
          q: 'Bram zegt daarna: “Sinds maandag. Ik wilde niet zeuren, straks is het niets.” Wat antwoord je hem?',
          options: ['“Sinds maandag? Dat had je echt veel eerder moeten zeggen.”', '“Liever een keer voor niets. Wie moet dit vandaag van je horen?”', '“Geen punt, dan wachten we even tot je het zeker weet.”', '“Dat is geen zeuren, ik zet het wel namens jou in het overleg.”'],
          answer: '“Liever een keer voor niets. Wie moet dit vandaag van je horen?”',
          why: 'Zo leert hij dat bellen bij twijfel goed is en blijft het zijn melding. Na een verwijt zwijgt hij, na wachten is het misschien te laat.',
        },
        {
          q: 'Iemand meldt een probleem aan de lijn. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Laat hem uitpraten en bedank hem kort', 'Zeg wat er nu gebeurt en wie het hoort', 'Doe wat je net hebt gezegd', 'Kom op de afgesproken tijd terug, ook zonder nieuws'],
          why: 'Eerst horen, dan vertellen wat je doet, dan doen, en dan terugkoppelen wat er uitkwam.',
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
        { term: 'Zorgvraag', def: 'Een open vraag die ervan uitgaat dat er iets te melden kan zijn.' },
        { term: 'Terugkoppelen', def: 'Aan iemand laten weten wat er met zijn melding is gebeurd.' },
        { term: 'Lijn', def: 'De rij machines of werkplekken waarover een product achter elkaar gaat.' },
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
          why: 'Hij kiest nu met kennis van de grens. Na de eerste belofte voelt hij zich later bedrogen, na de tweede zin loopt hij weg en na de laatste vertelt hij niets.',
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
            'Vraag het: “Mag ik dit doorgeven, en mag je naam erbij?” Geef door wat nodig is en niet meer. Vaak is het onderwerp genoeg, zonder naam.\n\nZegt hij nee en is het geen gevaar, fraude of ongewenst gedrag, noem dan zijn naam niet. Je kunt hem helpen het zelf te zeggen, of samen kiezen wat wel mag.',
          ],
          why: [
            'De naam is van hem. Geef je die weg, dan vertelt niemand je de volgende keer nog iets.',
          ],
          simpler: [
            'Denk aan een buurvrouw die zegt dat de container altijd te laat buiten staat. Je kunt de klacht doorgeven zonder te zeggen van wie hij komt, als ze dat wil.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'five',
          title: 'Een team van vijf',
          teach: [
            'In een klein team weet iedereen wie iets heeft gezegd, ook zonder naam. Werkt de klacht in een team van vijf, dan is “zonder naam” dus niet hetzelfde als anoniem.\n\nZeg dat eerlijk tegen de verteller. Dan kan hij kiezen: zelf zeggen, met jouw hulp, of nog niet.',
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
            'Drie soorten nieuws blijven niet bij jou.\n\nGevaar: meld het direct volgens de regels van het bedrijf, met wat nodig is om het te verhelpen, en zeg dat je dat doet.\n\nTekenen van fraude: vertel het je eigen leidinggevende, volg de regels van het bedrijf en onderzoek het niet zelf.',
            'Ongewenst gedrag: luister, beloof geen stilte en wijs op de vertrouwenspersoon. De persoon kiest de volgende stap, tenzij er direct gevaar is of een regel je verplicht te melden. Twijfel je, vraag dan zonder naam raad aan die vertrouwenspersoon of je leidinggevende. Vraag bij de start wie dat bij de klant en bij jouw bedrijf is.\n\nDit is geen juridisch advies: kijk welke regels bij de klant gelden.',
          ],
          why: [
            'Bij gevaar is wachten het risico zelf. Bij fraude kan eigen speurwerk bewijs bederven en mensen onterecht verdacht maken.',
            'Wie ongewenst gedrag meemaakt, mag de regie houden. Pak je die af, dan komt er vaak niets meer.',
          ],
          simpler: [
            'Denk aan rook, een verdwenen kas en een nare opmerking. Bij rook bel je direct, de kas laat je aan wie erover gaat, en bij de opmerking vraag je wat de ander wil.',
            'Denk aan een bos sleutels die niet van jou is. Je brengt ze naar wie erover gaat, je gaat niet zelf op zoek naar de eigenaar, en je vraagt raad bij twijfel.',
          ],
          pictures: [{ id: 'perf.behaviour.confidence.routes', alt: 'Tabel met vier soorten nieuws: gevaar, tekenen van fraude, ongewenst gedrag en ander nieuws, met wie het hoort en of de naam meegaat.' }],
          ask: ['r3', 'c2'],
        },
        {
          id: 'day',
          title: 'Vijf dingen op één dag',
          teach: [
            'Ander nieuws geef je door aan wie er iets mee kan, met zo weinig naam als kan. Een naam gaat alleen mee als de verteller dat goed vindt. Zo staat het ook in de tabel: wat je hoorde, wie het hoort en of de naam meegaat.',
          ],
          why: [
            'Het meeste nieuws is gewoon werk. Dat kan een ander helpen oplossen zonder dat iemand verdacht wordt.',
          ],
          simpler: [
            'Denk aan een klacht over de kantine. Je zegt tegen de beheerder dat de soep vaak koud is, niet wie dat aan de tafel zei.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Op één dag hoor je dit: een monteur zegt dat een beschermkap van een machine is gehaald en dat de machine draait. Een operator vermoedt dat uren worden geschreven die niet zijn gewerkt. Een planner vertelt dat een collega opmerkingen maakt over haar lichaam. Een lasser vindt het nieuwe bord onhandig. Een teamleider zegt dat een order later wordt en dat hij de klant zelf vrijdag belt.',
            ask: 'Bepaal voor elk van de vijf wie het hoort, of de naam meegaat en wanneer je iets doet.',
            reveal: 'De kap: meteen melden volgens de regels van het bedrijf, en de monteur zeggen dat je dat doet. De uren: je eigen leidinggevende, volgens de regels, niet zelf uitzoeken. De opmerkingen: luisteren, de vertrouwenspersoon noemen, zij kiest de volgende stap. Het bord: als hij het goed vindt, neem je het onderwerp mee naar wie over het bord gaat, zonder naam. De order: de teamleider heeft het in handen; jij doet niets, behalve het onthouden.',
          },
          ask: ['r4', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik zeg je dit niet officieel, hoor.”',
      recall: [
        {
          q: 'Een operator wil iets vertellen en vraagt eerst of het geheim blijft. Welke reactie past het best?',
          options: ['“Zeg het gerust, wat je zegt blijft tussen ons, beloofd.”', '“Houd het dan maar voor je, want ik kan er toch niets mee.”', '“Bij gevaar, fraude of ongewenst gedrag kan ik dat niet beloven.”', '“Vertel eerst, dan beslis ik later of ik het geheim houd.”'],
          answer: '“Bij gevaar, fraude of ongewenst gedrag kan ik dat niet beloven.”',
          why: 'De operator weet de grens en kiest zelf. Een belofte breek je later, na wegsturen zwijgt hij en achteraf beslissen voelt voor hem als een valstrik.',
        },
        {
          q: 'Een monteur vertelt dat de planning nooit klopt en wil niet dat zijn naam valt. Wat doe je met het onderwerp?',
          options: ['Zijn naam noemen, anders komt de klacht over planning nergens', 'Met zijn akkoord doorgeven aan wie de planning maakt, zonder naam', 'Je laat het liggen, want zonder naam kun je er weinig mee', 'Het in het teamoverleg zeggen en vragen wie het herkent'],
          answer: 'Met zijn akkoord doorgeven aan wie de planning maakt, zonder naam',
          why: 'Geen gevaar, fraude of ongewenst gedrag: dan beslist hij over zijn naam. In het teamoverleg raadt iedereen wie het was.',
        },
        {
          q: 'Een team van drie mensen klaagt bij je over de ploegoverdracht. Een van hen wil niet herkend worden. Wat zeg je hem?',
          options: ['“Zonder naam weet niemand dat het van jou komt, dus wees gerust.”', '“Dan noem ik gewoon een andere collega als bron van de klacht.”', '“Als je niet herkend wilt worden, had je het beter niet verteld.”', '“Ook zonder naam kunnen ze raden dat jij het was, in zo’n klein team.”'],
          answer: '“Ook zonder naam kunnen ze raden dat jij het was, in zo’n klein team.”',
          why: 'Hij hoort eerlijk wat de bescherming waard is en kan daarna kiezen. Een ander noemen is liegen.',
        },
        {
          q: 'Een medewerker vertelt dat iemand ongewenste opmerkingen maakt en wil eerst niets ondernemen. Er is geen direct gevaar en geen meldplicht. Wat doe je?',
          options: ['Meteen de teamleider inlichten, met de naam van de medewerker', 'De collega zelf aanspreken, zonder te zeggen wie het vertelde', 'Zeggen wie de vertrouwenspersoon is en haar de stap laten kiezen', 'Beloven dat je niets meldt, wat er ook gebeurt'],
          answer: 'Zeggen wie de vertrouwenspersoon is en haar de stap laten kiezen',
          why: 'Zij houdt de regie en weet waar ze hulp kan krijgen. De andere drie nemen haar keuze af of beloven te veel.',
        },
        {
          q: 'Een operator zegt dat een noodstop niet werkt en vraagt je het niet te melden. Wat is je antwoord?',
          options: ['“Ik meld dit nu, zoals het bedrijf voorschrijft, en zeg je dat.”', '“Ik begrijp het, ik houd het tot morgen voor me.”', '“Meld jij het maar, dan is het niet mijn verantwoordelijkheid.”', '“Ik kijk eerst zelf of die noodstop echt niet werkt.”'],
          answer: '“Ik meld dit nu, zoals het bedrijf voorschrijft, en zeg je dat.”',
          why: 'Hij weet wat je doet en waarom. Wachten of zelf testen laat mensen aan een machine zonder noodstop staan, en doorschuiven leidt vaak tot niets.',
        },
      ],
      practice: [
        {
          q: 'Een monteur zegt: “Het gaat om een collega die steeds opmerkingen maakt over hoe ik eruitzie.” Wat antwoord je?',
          options: ['“Vervelend. Ik houd je naam erbuiten en spreek die collega wel aan.”', '“Dat is vast niet zo bedoeld, je moet er niet te veel van maken.”', '“Dan meld ik dit nu meteen bij je teamleider, dat moet echt.”', '“Goed dat je het zegt. Een vertrouwenspersoon helpt; jij kiest.”'],
          answer: '“Goed dat je het zegt. Een vertrouwenspersoon helpt; jij kiest.”',
          why: 'Hij hoort dat je het serieus neemt en houdt de regie. Na de eerste zin verlies je die, na de derde zwijgt hij, na de laatste vertrouwt hij je niet meer.',
        },
        {
          q: 'Hij zegt daarna: “Zeg er maar niets over, ik wil geen gedoe.” Niemand loopt op dit moment risico. Wat zeg je nu?',
          options: ['“Oké, we vergeten dit gesprek en je hoort mij er niet meer over.”', '“Jij kiest. Alleen bij gevaar of meldplicht praat ik, en dat hoor je.”', '“Dat kan niet, ik breng dit nu naar je teamleider.”', '“Dan praat ik zelf met die collega, zonder jouw naam te noemen.”'],
          answer: '“Jij kiest. Alleen bij gevaar of meldplicht praat ik, en dat hoor je.”',
          why: 'Zo weet hij waar de grens ligt en komt hij makkelijker terug. Beloven dat je zwijgt kan niet, en melden of aanspreken neemt zijn keuze af.',
        },
        {
          q: 'Koppel elk nieuws aan de juiste route.',
          kind: 'match',
          pairs: [
            ['Een kap van een draaiende machine is weg', 'Meteen melden en zeggen dat je dat doet'],
            ['Uren die niet zijn gewerkt', 'Eigen leidinggevende, niet zelf uitzoeken'],
            ['Kwetsende opmerkingen over iemand', 'Vertrouwenspersoon, de persoon kiest'],
            ['Een onhandig nieuw formulier', 'Met toestemming doorgeven, zo min mogelijk naam'],
          ],
          why: 'De soort nieuws bepaalt wie het hoort en wie over de naam beslist.',
        },
        {
          q: 'Iemand wil je iets vertellen. Zet de stappen in een logische volgorde.',
          kind: 'order',
          items: ['Zeg vooraf wat je niet voor je kunt houden', 'Luister naar wat hij vertelt', 'Ga na of het gevaar, fraude of ongewenst gedrag is', 'Spreek af wie het mag horen en met welke naam'],
          why: 'De grens komt vóór het verhaal, en pas als je weet wat voor nieuws het is, weet je wat je kunt afspreken.',
        },
      ],
      situation: {
        scene: 'Een monteur zegt bij de machine dat de weekplanning nooit klopt en dat hij achter de feiten aan loopt. Zijn team heeft vijf mensen. Hij vraagt je zijn naam niet te noemen.',
        ask: 'Wat zeg je tegen hem?',
        model: 'Dank dat je het zegt. Mag ik het onderwerp meenemen naar de planner, zonder je naam? Eerlijk gezegd: jullie zijn met vijf, dus hij kan raden. Wil je het liever zelf zeggen, dan ga ik mee. Zeg maar wat je prettig vindt.',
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
      sayIt: 'Leg in 60 seconden uit wat je belooft voordat iemand je iets vertelt, en welke drie soorten nieuws niet bij jou blijven.',
      terms: [
        { term: 'Vertrouwenspersoon', def: 'Iemand die mensen helpt bij ongewenst gedrag en die vertrouwelijk met hen praat.' },
        { term: 'Ongewenst gedrag', def: 'Gedrag zoals pesten, intimidatie of seksuele opmerkingen waar iemand last van heeft.' },
        { term: 'Meldplicht', def: 'Een regel die je verplicht iets door te geven, ook als de verteller dat niet wil.' },
        { term: 'Anoniem', def: 'Niemand kan nagaan wie iets heeft gezegd.' },
      ],
    },
    {
      id: 'perf.behaviour.blame',
      gist: 'Straft een bedrijf rood, hang dan nog geen namen op, begin met één team en leg je eigen leidinggevende een advies voor.',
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
            'Eén teken bewijst niets; twee samen zijn het noteren waard. Edmondson (1996) zag in acht ziekenhuisafdelingen dat afdelingen met betere leiding en relaties juist meer medicatiefouten meldden. Een uitleg is dat mensen daar meer durfden te zeggen. Dit herkennen is vakwijsheid, geen meetinstrument.',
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
            'Hang nog geen openbaar bord op met namen of teams in het rood. In een bedrijf dat rood straft, leert dat mensen vooral hoe ze rood voorkomen op papier. Een scorebord kan een schandpaal worden.\n\nBegin zonder namen en bekijk eerst met het team zelf wat voor problemen terugkomen.',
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
            'Begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt. Op het dagbord schrijf je de reden naast de gemiste dag en zeg je wie helpt. Eén gemiste dag start geen zoektocht. Komt een reden terug, dan wordt het een actie met een naam.',
            'Bij een week- of maandcijfer met een afgesproken actiegrens doe je bij overschrijding wat is afgesproken; anders kijk je eerst of er een signaal is. De les over het dagbord legt dat uit. Eén ernstig geval, zoals een veiligheidsincident, onderzoek je altijd, rood of niet. Spreek ook een einddatum af, en wat de leidinggevende niet doet: niemand in de groep aanspreken op een rode dag.',
          ],
          why: [
            'Wie vooraf weet wat er bij rood gebeurt, durft eerder te melden dan wie het moet afwachten.',
            'Zonder die regels wordt elke afwijking een verhoor, en daar begint het zwijgen opnieuw.',
          ],
          simpler: [
            'Denk aan een nieuwe sport. Je spreekt eerst de regels af met een klein groepje, voor je de hele club laat meedoen.',
            'Denk aan een weegschaal. Een dag zwaarder is geen reden voor paniek; drie weken zwaarder wel. Eén val op de trap onderzoek je meteen.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'middle',
          title: 'De leidinggevende in het midden',
          teach: [
            'Een teamleider kan alleen veiligheid geven die hij zelf krijgt. Krijgt hij van boven een uitbrander bij rood, dan kan hij zijn team niets beloven. Vraag hem: “Wat gebeurt er met jou als je team rood meldt?”\n\nDekking van boven regel jij niet. Vraag je eigen projectleider het met de opdrachtgever te bespreken.',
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
            'Sluit af met een advies aan je eigen projectleider: doorgaan, kleiner of nog niet. Zet er twee dingen bij die je zag, als waarneming en niet als oordeel over mensen. Je beslist niet alleen.\n\nHet advies heeft drie stappen:\nWat je zag, twee dingen.\nJe keuze: doorgaan, kleiner of nog niet.\nVoorleggen aan je eigen projectleider.',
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
          q: 'Een teamleider wil beginnen. Welke afspraak hoort er bij het dagbord als een dag rood is?',
          options: ['Een rode dag meteen met een grondig oorzaakonderzoek', 'De ploeg de rode dag zelf laten uitleggen aan de hele afdeling', 'De rode dagen bespreken die de plantmanager zelf opvallen', 'Kort noteren wat er misging en wie helpt; vaker? dan een actie'],
          answer: 'Kort noteren wat er misging en wie helpt; vaker? dan een actie',
          why: 'Zo wordt een rode dag gewoon nieuws. Eén gemiste dag start geen zoektocht; herhaling wel een actie.',
        },
        {
          q: 'Een teamleider zegt: “Ik wil best open zijn over rood, maar mijn baas sloopt me.” Wat doe je?',
          options: ['Zeggen dat hij zijn team gewoon moet beloven dat er niets gebeurt', 'Zelf naar zijn baas stappen en hem uitleggen dat hij zich fout gedraagt', 'Je projectleider vragen dit met de opdrachtgever te bespreken', 'De teamleider aanraden de rode cijfers voor zijn baas te verzachten'],
          answer: 'Je projectleider vragen dit met de opdrachtgever te bespreken',
          why: 'Dekking van boven kun jij niet regelen en hij niet alleen. Een lege belofte breekt later.',
        },
        {
          q: 'Na een week zie je dat mensen over rode cijfers zwijgen. Wat schrijf je in je advies aan je projectleider?',
          options: ['Kleiner of nog niet, met twee dingen die je zelf zag', 'Doorgaan, want meten brengt de cultuur vanzelf in beweging', 'Nog niet, omdat de plantmanager duidelijk niet deugt', 'Doorgaan, als de teamleiders maar beloven niet te schreeuwen'],
          answer: 'Kleiner of nog niet, met twee dingen die je zelf zag',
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
          q: 'Koppel elke situatie op het dagbord of bij een weekcijfer aan wat je doet.',
          kind: 'match',
          pairs: [
            ['Eén gemiste dag', 'Reden erbij schrijven en helpen'],
            ['Een reden komt steeds terug', 'Actie met een naam'],
            ['Een ernstig veiligheidsincident', 'Altijd onderzoeken'],
            ['Een rood weekcijfer, geen actiegrens geraakt, geen signaal', 'Noteren: binnen normale schommeling'],
          ],
          why: 'Een actie, een notitie of een onderzoek: elk rood krijgt er een, nooit een verwijt.',
        },
        {
          kind: 'best',
          q: 'De teamleider zegt na twee weken: “Ze noteren nu wel redenen, maar mijn baas vraagt nog steeds wie het was.” Wat is het beste vervolg?',
          options: ['De proef stoppen, want het blijkt hier niet mogelijk', 'De redenen voortaan niet meer aan de baas laten zien', 'De teamleider vragen zijn baas daar zelf op aan te spreken', 'Je projectleider vragen dit met de opdrachtgever te bespreken'],
          answer: 'Je projectleider vragen dit met de opdrachtgever te bespreken',
          close: 'De teamleider vragen zijn baas daar zelf op aan te spreken',
          why: 'De teamleider loopt daarmee het meeste risico. Jouw projectleider kan het met de opdrachtgever bespreken. Verbergen maakt het later erger.',
        },
        {
          q: 'Zet de stappen van je advies in de goede volgorde.',
          kind: 'order',
          items: ['Kijk de eerste week wat er bij rood gebeurt', 'Kies doorgaan, kleiner of nog niet', 'Leg het advies aan je projectleider voor'],
          why: 'Eerst waarnemen, dan kiezen, dan voorleggen aan wie mee beslist.',
        },
      ],
      situation: {
        scene: 'Maandag sprak de plantmanager een ploegchef in de groep streng aan op een rood cijfer. Je projectleider vraagt of jullie het prestatiebord alsnog ophangen.',
        ask: 'Wat zeg je tegen je projectleider?',
        model: 'Ik zou het kleiner doen. Ik zag twee dingen: de plantmanager riep een ploegchef in de groep ter verantwoording, en aan de lijn worden storingen niet genoteerd. Voorstel: één ploeg zonder namen, met een leidinggevende die vooraf zegt wat er bij rood gebeurt. Kun jij de reactie bij rood met de plantmanager bespreken?',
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

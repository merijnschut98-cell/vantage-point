// speak.structure (NL), onderwerp explain: Uitleggen. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.structure.picture',
      gist: 'Begin een uitleg bij iets wat de luisteraar al kent, en noem daarna pas de vakterm.',
      title: 'Eerst het beeld, dan de term',
      pre: [
        {
          q: 'Aan de koffietafel vraagt Fatma van de administratie: “Wat bedoelen jullie toch met ‘first time right’?” Je wilt dat ze het meteen voor zich ziet, met iets uit haar eigen werk. Waarmee begin je?',
          hint: 'Waar is ze gisteren op haar eigen werk mee bezig geweest?',
          options: [
            '“Dat is het deel van het werk dat goed gaat zonder dat er iets hersteld wordt.”',
            '“Stel je een lijn voor waar tien van de honderd producten terug moeten.”',
            '“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”',
            '“Dat is een begrip uit Lean, het hoort bij kwaliteit en bij herstelwerk.”',
          ],
          answer: '“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”',
          why: 'Een formulier dat terugkomt kent ze van haar eigen bureau. De lijn met producten is ook een beeld, maar uit jouw wereld: die moet ze zich eerst voorstellen. En de gewone omschrijving klopt, maar daar ziet ze nog niets bij.',
        },
      ],
      parts: [
        {
          id: 'known',
          title: 'Begin bij iets bekends',
          teach: [
            'Fatma vraagt waarom jullie in kleinere series willen werken. Jij zegt: “Dan daalt de doorlooptijd.” Ze knikt beleefd.\n\nBegin liever bij iets wat ze kent: “Stel je een pont voor die pas vaart als hij vol is. Wie als eerste oprijdt, wacht het langst. Bij ons wachten onderdelen zo op de rest van hun serie.”\n\nZo’n bekend plaatje noem je het beeld. Kies er een uit haar leven, niet uit het jouwe.',
          ],
          why: [
            'Iets nieuws onthoud je makkelijker als je het aan iets ouds kunt hangen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'term',
          title: 'Noem daarna het woord',
          model: { id: 'speak.structure.picture.term', after: 0 },
          teach: [
            'Heeft ze de pont gezien, geef haar dan het woord erbij: “Die stukken die samen wachten, noemen we een serie.” Ze hoort het volgende week toch.\n\nHet woord uit je vak is de vakterm. Noem hem één keer en gebruik daarna steeds hetzelfde woord. Wissel je af met “batch” en “lot”, dan denkt ze dat het drie dingen zijn.',
          ],
          why: [
            'Met het woord erbij kan ze later meepraten en zelf vragen stellen. Zonder woord blijft het bij jullie gesprek aan de koffietafel.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Wouter, net begonnen bij verkoop, vraagt aan Iris: “Waarom duurt een offerte bij ons drie weken?”\n\nEerste poging: “Door de wachttijden tussen de afdelingen.” Wouter: “Aha.”\nTweede poging: “Stel je een wasmand voor die je pas wast als hij vol is. Je lievelingstrui wacht mee. Zo wacht jouw offerte op de andere in het bakje. Dat bakje met wachtend werk noemen we de voorraad in het proces.”\n\nWouter zegt: “Dus ik moet niet op de vrijdag wachten met inleveren.”',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'curse',
          title: 'Waarom kennis in de weg zit',
          model: { id: 'speak.structure.picture.curse', after: 0 },
          teach: [
            'Tik eens een bekend liedje op tafel. Jij hoort de melodie in je hoofd, de ander hoort alleen getik.\n\nElizabeth Newton liet dat in 1990 op Stanford doen: er werd 120 keer een liedje getikt, en de luisteraars raadden er 3. De tikkers dachten dat het de helft zou zijn.\n\nZo gaat het ook met “doorlooptijd”. Jij hoort er een heel proces bij, je collega hoort een woord. Dit heet de vloek van kennis.',
          ],
          why: [
            'Wat je weet, kun je niet even uitzetten. Daarom voelt je eigen uitleg duidelijk aan. Vraag liever iemand die het vak niet kent om hem te horen.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'say',
          title: 'Leg het zelf uit',
          teach: [
            'Nu een ronde Leg het uit. Je krijgt een begrip uit je vak en iemand die het moet snappen.\n\nZoek vóór de klok loopt iets wat die persoon al kent. Begin daarmee. Noem het woord pas als het plaatje staat, en houd het daarna bij dat woord.',
          ],
          why: [
            'Onder tijdsdruk grijp je naar de definitie uit het boek. Heb je je beeld al klaar, dan begin je daar.',
          ],
          drill: { id: 'explain', promptId: 'concept:c02' },
          ask: ['r4'],
        },
      ],
      said: 'Wat je na een uitleg vol vakwoorden hoort: “Ja, ja. En wat is dat nou in gewoon Nederlands?”',
      recall: [
        {
          q: 'Een collega van de financiën vraagt waarom veel half afgemaakt werk een probleem is. Welke opening begint bij iets wat zij zelf al kent?',
          hint: 'Wat doet zij op haar eigen afdeling met geld?',
          options: [
            '“Denk aan rekeningen die je hebt voorgeschoten en nog niet terug hebt.”',
            '“Denk aan een monteur met half werk aan vijf machines tegelijk.”',
            '“Dat is het werk waaraan we begonnen zijn en wat nog niet klaar is.”',
            '“Bij ons ligt voorraad in de hal: een stuk of veertig halve orders.”',
          ],
          answer: '“Denk aan rekeningen die je hebt voorgeschoten en nog niet terug hebt.”',
          why: 'Voorschieten en wachten op je geld kent zij. De monteur is ook een beeld, maar uit de werkplaats, niet van haar bureau. De veertig orders zijn goed om daarna te noemen: ze zeggen nog niet waarom dat erg is.',
        },
        {
          q: 'Je hebt met een pitstop uitgelegd waarom de lijn stilstaat tussen twee producten, en de ander knikt. Hij loopt vanaf morgen zelf mee op de vloer. Wat doe je nu met het woord “omstellen”?',
          hint: 'Waar komt deze collega dat woord deze week nog tegen?',
          options: [
            'Je laat het weg, want het beeld van de pitstop was al genoeg',
            'Je noemt er ‘ombouwen’ bij, want dat zeggen ze op lijn 3',
            'Je legt eerst uit welke soorten omstellen er in je vak bestaan',
            'Je noemt het erbij en blijft daarna hetzelfde woord gebruiken',
          ],
          answer: 'Je noemt het erbij en blijft daarna hetzelfde woord gebruiken',
          why: 'Hij hoort het op de vloer toch, dus geef het hem. Laat je het weg, dan kan hij daar niet meepraten. ‘Ombouwen’ erbij lijkt behulpzaam, maar twee woorden voor één ding klinken als twee dingen. Al duurt jullie pitstop vast iets langer dan die in de Formule 1.',
        },
        {
          q: 'Je hebt een schema van het proces gemaakt en vindt het glashelder. Je collega van HR snapt er weinig van. Hoe komt het dat jij dat niet zag aankomen?',
          hint: 'Denk aan wat jij hoort bij het tikken, en wat zij hoort.',
          options: [
            'Je werkte zo lang aan het schema dat je foutjes niet meer ziet',
            'Je vult de gaten zelf in met dingen die je al weet',
            'Je maakte het schema voor je team en niet voor HR',
            'Je koos een schema, terwijl zij liever een tekst leest',
          ],
          answer: 'Je vult de gaten zelf in met dingen die je al weet',
          why: 'Bij jou hoort bij elk blokje een verhaal. Bij haar staat er een blokje met een naam. Dat het voor je team bedoeld was, verklaart waarom zij het niet snapt, maar niet waarom jij de gaten niet zag.',
        },
        {
          q: 'Een nieuwe collega is zijn eerste dag binnen. Welke zinnen kan hij volgen zonder verdere uitleg? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zit er een woord in dat je op je eerste dag nog niet kende?',
          options: [
            '“We willen dat de doorlooptijd van een order omlaag gaat.”',
            '“We zoeken uit waarom deze onderdelen zijn afgekeurd.”',
            '“Hier ben je nu vaak tien minuten aan het zoeken.”',
            '“We brengen eerst de verspillingen op deze lijn in kaart.”',
            '“De klant wil dat het op de afgesproken dag aankomt.”',
          ],
          answers: [
            '“We zoeken uit waarom deze onderdelen zijn afgekeurd.”',
            '“Hier ben je nu vaak tien minuten aan het zoeken.”',
            '“De klant wil dat het op de afgesproken dag aankomt.”',
          ],
          why: 'Afkeuren, zoeken en op tijd komen kent iedereen. ‘Doorlooptijd’ en ‘verspillingen’ klinken als gewone woorden, en juist daarom vallen ze jou niet meer op. Op zijn eerste dag weet hij nog niet wat jij ermee bedoelt.',
        },
        {
          q: 'Je legt een nieuwe collega een vakwoord uit en neemt jezelf op. Je hoort dat je in je uitleg twee andere vakwoorden gebruikt. Wat doe je de tweede keer?',
          hint: 'Wat hoort de collega op het moment dat jij die woorden zegt?',
          options: [
            'Je legt die twee termen er ook bij uit, een voor een',
            'Je zegt in plaats daarvan iets wat hij al kent',
            'Je zegt die vakwoorden langzamer, zodat hij kan meedenken',
            'Je zet de uitleg van die twee woorden helemaal vooraan',
          ],
          answer: 'Je zegt in plaats daarvan iets wat hij al kent',
          why: 'Hij kent die twee woorden ook niet, dus hij snapt je uitleg nog steeds niet. Met iets wat hij wel kent, heeft hij genoeg aan één zin. Leg je de twee woorden er ook bij uit, dan moet hij drie nieuwe dingen tegelijk onthouden.',
        },
      ],
      practice: [
        {
          q: 'Een vriend die nooit in een fabriek komt, vraagt wat drie woorden uit jouw werk betekenen. Je legt elk woord uit met iets wat hij van thuis kent. Welk beeld past bij welk woord?',
          kind: 'match',
          hint: 'Bedenk bij elk begrip wat er misgaat of wordt geteld.',
          pairs: [
            ['Standaardwerk', 'Een recept waar je iets aan mag verbeteren'],
            ['Herstelwerk', 'Een mail die je nog een keer moet sturen'],
            ['Voorraad', 'Een volle vriezer: betaald, nog niet gegeten'],
          ],
          why: 'Standaardwerk is een vaste manier van werken, die je samen steeds beter maakt. Herstelwerk is iets overdoen wat de eerste keer niet goed was. Voorraad is betaald, maar levert nog niets op.',
        },
      ],
      situation: {
        scene: 'Fatma van de administratie vraagt waarom een order bij jullie twee weken duurt, terwijl het werk zelf een middag is. De rest van de tijd ligt de order te wachten op anderen. In je vak heet de hele tijd van begin tot eind de doorlooptijd.',
        ask: 'Leg het haar uit in een paar zinnen.',
        model: '“Ken je de rij bij de kassa? Afrekenen kost een minuut, maar je staat er tien. Bij onze order is het ook zo: een middag werk, de rest is wachten op anderen. De tijd van begin tot eind noemen we de doorlooptijd.”',
        rubric: [
          'Je begint bij iets wat zij zelf meemaakt',
          'Je noemt het vakwoord pas na het plaatje',
          'Er staat geen tweede vakwoord in je uitleg',
        ],
      },
      sayIt: 'Welk woord uit je werk gebruikte je deze week tegen iemand van buiten? Zeg hem nu eerst een beeld en dan het woord. Het begrip uit de ronde staat in Engineering, in “De bottleneck bepaalt de output”.',
      terms: [
        { term: 'beeld', def: 'Iets wat de luisteraar al kent en waarmee je het nieuwe laat zien.' },
        { term: 'vakterm', def: 'Een woord dat in je vak iets precies betekent en daarbuiten weinig zegt.' },
      ],
    },
    {
      id: 'speak.structure.floor',
      gist: 'Aan de lijn zeg je in een minuut wat het is, waar de ander het ziet en wat er vandaag voor hem verandert.',
      title: 'Zestig seconden op de vloer',
      pre: [
        {
          q: 'Aan de lijn bij een koffiebrander vraagt Wouter: “FIFO, wat is dat nou weer?” Waar heeft hij het meeste aan?',
          hint: 'Waar kan hij naar kijken terwijl jij praat?',
          options: [
            '“First in, first out: wat er het eerst binnenkomt, gaat er het eerst uit.”',
            '“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”',
            '“Het voorkomt dat bonen te lang liggen, want dan smaakt de koffie minder.”',
            '“Kijk, die pallet hier. Die moet straks als eerste de brander in.”',
          ],
          answer: '“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”',
          why: 'Hij weet nu wat het is en ziet het voor zich staan. De letters uitschrijven klopt ook, maar dan heeft hij nog niets om naar te kijken. Wijs je alleen de pallet aan, dan weet hij wat er moet gebeuren, maar niet wat FIFO is.',
        },
      ],
      parts: [
        {
          id: 'where',
          title: 'Wat het is en waar',
          teach: [
            'Wouter staat bij het rek met groene bonen. Zeg eerst wat het is, in gewone woorden: “Wat er het eerst binnenkwam, gaat het eerst de brander in.”\n\nWijs dan iets aan dat hij vandaag ziet: “De pallet van maandag staat hier voor die van woensdag.”\n\nZijn rek, zijn pallets: dat is je eigen werk als voorbeeld nemen. Een voorbeeld uit een autofabriek zegt hem weinig.',
          ],
          why: [
            'Wat hij voor zich ziet, kan hij zelf controleren en tegenspreken. “Die staan niet zo, hoor” is een goed gesprek.',
          ],
          ask: ['r0'],
        },
        {
          id: 'today',
          title: 'Wat verandert er vandaag',
          teach: [
            'Snapt hij het, dan komt de vraag die hij niet hardop zegt: en ik?\n\nZeg één ding dat hij vandaag doet: “Zet een nieuwe pallet achteraan, niet vooraan.”\n\nVerandert er niets voor hem, zeg dat dan ook gewoon: “Voor jou blijft alles gelijk, het magazijn zet ze anders neer.” Dan weet hij dat hij niets hoeft.',
          ],
          why: [
            'Een uitleg zonder gevolg hoor je als nieuws. Met één handeling erbij wordt het iets wat hij kan doen of weigeren.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Iris legt Wouter een vaste plek voor de schepmaten uit.\n\n“Elke maat krijgt een eigen haak met zijn gewicht erboven. (wat)\nKijk, die 250-grams maat lag vanochtend onder de weegschaal. (waar)\nVanaf vandaag hang je hem na je dienst terug op de haak. (vandaag)”\n\nWouter: “En als de haak vol is?” Iris: “Dan hebben we een maat te veel, en daar wil ik het over horen.”',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'length',
          title: 'Houd het bij een minuut',
          model: { id: 'speak.structure.floor.length', after: 0 },
          teach: [
            'Op de vloer staat de lijn niet stil voor jou. Drie korte stukjes passen in een minuut: wat, waar, vandaag.\n\nLaat weg wat niet helpt: waar de methode vandaan komt, de Japanse naam, je eigen project. Wil hij dat weten, dan vraagt hij het.\n\nMerk je dat je toch begint over de theorie? Zeg dan: “Kom, ik laat het je zien.”',
          ],
          why: [
            'Achtergrond voelt als grondigheid. Voor hem is het tijd waarin hij aan zijn machine denkt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Zeg het een operator',
          teach: [
            'Nu een ronde Echte situaties: een operator vraagt je uit te leggen wat een begrip uit je vak voor hem betekent. Hij heeft er nog nooit van gehoord.\n\nBedenk eerst zijn lijn: wat maakt die, en wat ziet hij de hele dag? Dan je drie stukjes: wat, waar, vandaag.',
          ],
          why: [
            'Oefen je dit één keer hardop, dan weet je morgen welk stuk te lang wordt. Meestal is dat het eerste.',
          ],
          drill: { id: 'real', promptId: 'work:w02' },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat een operator kan zeggen: “Mooi verhaal. Maar wat moet ik nu anders doen?”',
      recall: [
        {
          q: 'Je legt een operator uit wat 5S is, terwijl hij net een sleutel zocht. Welke opening begint bij zijn eigen werk?',
          hint: 'Waar heeft hij net een paar minuten aan verspild?',
          options: [
            '“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”',
            '“Een vaste plek voor je spullen, dat is een van de vijf stappen.”',
            '“Op lijn 4 hebben de sleutels een vaste plek. Loop maar mee.”',
            '“Met 5S ben je straks veel minder tijd kwijt aan zoeken.”',
          ],
          answer: '“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”',
          why: 'Hij heeft het probleem net zelf gehad, dus hij hoeft niets te geloven. Lijn 4 laten zien is een goed idee voor later, maar daar werkt hij niet. En “met 5S” begint bij het woord dat hij juist niet kent.',
        },
        {
          q: 'Je wilt van elke afgekeurde zak weten waarom hij is afgekeurd. Je vertelt dat aan Wouter, die de zakken aan de lijn controleert. Hij vraagt: “En wat moet ik daarmee?” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wat doet hij morgen anders als hij knikt?',
          options: [
            '“Vrijdag laat ik je zien welke redenen het vaakst voorkomen.”',
            '“Het helpt ons om minder zakken weg te gooien, dat is het doel.”',
            '“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”',
            '“Let er vanaf nu goed op waarom een zak wordt afgekeurd.”',
          ],
          answer: '“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”',
          close: '“Het helpt ons om minder zakken weg te gooien, dat is het doel.”',
          why: 'Hij wil weten wat hij zelf moet doen, en nu kan hij bij de volgende zak beginnen. Het doel vertel je als hij vraagt waarom. “Let er goed op” klinkt ook als een taak, maar dan weet hij niet wat hij moet opschrijven.',
        },
        {
          q: 'Vanaf maandag krijgt de planner de orders een dag eerder. Aan de lijn blijft het werk hetzelfde, ook later. Wouter, die daar werkt, heeft iets gehoord en vraagt: “Moet ik straks iets anders doen?” Wat zeg je?',
          hint: 'Wat wil hij na jouw zin weten: moet ik iets doen?',
          options: [
            '“Nee, maar houd de orders de komende weken wel een beetje in de gaten.”',
            '“Nee, voor jou blijft alles gelijk. De planner krijgt de orders eerder.”',
            '“Vanaf maandag komen de orders een dag eerder binnen, dan weet je dat.”',
            '“Nee, voorlopig niet. Je hoort het van mij als dat straks verandert.”',
          ],
          answer: '“Nee, voor jou blijft alles gelijk. De planner krijgt de orders eerder.”',
          why: 'Nu weet hij dat hij gewoon kan doorwerken, en wat er dan wel verandert. Vertel je alleen het nieuws over de orders, dan moet hij zelf bedenken wat dat voor hem betekent. En met “voorlopig niet” wacht hij op iets wat niet komt.',
        },
        {
          q: 'Je wilt een operator filmen terwijl hij zijn machine ombouwt voor een ander product. In een minuut leg je uit wat omstellen is en wat er gaat gebeuren. Welke zinnen houd je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel je hem voor aan zijn machine. Bij welke zinnen denkt hij: en wat heb ik daaraan?',
          options: [
            '“Het idee komt uit autofabrieken, daar wisselen ze binnen tien minuten.”',
            '“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”',
            '“We filmen het omstellen op vier lijnen, voor mijn verslag in maart.”',
            '“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”',
            '“Vandaag film ik jou één keer, en je werkt gewoon zoals altijd.”',
          ],
          answers: [
            '“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”',
            '“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”',
            '“Vandaag film ik jou één keer, en je werkt gewoon zoals altijd.”',
          ],
          why: 'Hij hoort wat het woord betekent, waar hij het in zijn eigen werk ziet en wat hij vandaag doet. De autofabrieken en je verslag zijn misschien interessant, maar daar kan hij nu niets mee. Als hij het wil weten, vraagt hij het wel.',
        },
        {
          q: 'Je legt een nieuwe collega uit hoe je met een kaartje materiaal bijbestelt. Zet je drie zinnen in een goede volgorde.',
          kind: 'order',
          hint: 'Begin met de zin die uitlegt wat het ding is.',
          items: [
            '“Met een kaartje bestellen we een nieuwe volle bak.”',
            '“Kijk, hier zit er zo een: dat gele, onder in de bak met de doppen.”',
            '“Komt dat gele bij jou tevoorschijn? Hang het dan op het bord.”',
          ],
          why: 'Eerst hoort hij waar een kaartje voor is, dan ziet hij er een, en dan weet hij wat hij ermee doet. Begin je met wat hij moet doen, dan weet hij nog niet waar je het over hebt.',
        },
      ],
      practice: [
        {
          q: 'Je hebt één minuut om een operator uit te leggen wat snel omstellen is en wat hij vandaag doet. Je verhaal is te lang. Welke twee stukken haal je eruit?',
          hint: 'Welke stukken gaan over zijn eigen machine of heeft hij nodig om die te begrijpen?',
          options: [
            'Wat het is, en hoe het op lijn 4 ging',
            'Waar het vandaan komt, en zijn eigen omsteltijd nu',
            'Waar het vandaan komt, en hoe het op lijn 4 ging',
            'Wat het is, en zijn eigen omsteltijd nu',
          ],
          answer: 'Waar het vandaan komt, en hoe het op lijn 4 ging',
          why: 'Hij moet weten wat het is, wat hij er zelf van merkt en wat hij vandaag doet. Lijn 4 lijkt een mooi bewijs, maar daar werkt hij niet. Zijn eigen omsteltijd houd je juist: daaraan ziet hij waarom het over hem gaat.',
        },
      ],
      situation: {
        scene: 'Aan de vullijn van een koffiebrander vraagt een operator: “Takttijd, wat is dat?” Klanten willen samen elke halve minuut een zak. De vulmachine doet er 25 seconden over, er is weinig speling. Vandaag vraag je hem alleen om op te schrijven waarom de lijn stilstaat.',
        ask: 'Leg het uit in een minuut.',
        model: '“Takttijd is om de hoeveel seconden een zak klaar moet zijn om de klanten bij te houden. Bij jou is dat een halve minuut. Jouw vulmachine doet 25 seconden over een zak, dus er is weinig speling. Vandaag vraag ik je één ding: als de lijn stilstaat, schrijf je op waarom.”',
        rubric: [
          'Je zegt eerst wat het is, in gewone woorden',
          'Je gebruikt zijn eigen machine als voorbeeld',
          'Je eindigt met wat hij vandaag doet',
        ],
      },
      sayIt: 'Kies iets wat je deze week aan een collega op de vloer moet uitleggen. Zeg het in drie zinnen: wat, waar, vandaag. Wat takttijd is, staat ook in Engineering, in “Takt, cyclustijd en doorlooptijd”.',
      terms: [
        { term: 'eigen werk als voorbeeld', def: 'Je legt uit met iets uit zijn dag: zijn machine, zijn rek of zijn dienst.' },
        { term: 'wat, waar, vandaag', def: 'De drie stukjes van een korte uitleg op de vloer: wat het is, waar hij het ziet en wat hij vandaag doet.' },
      ],
    },
    {
      id: 'speak.structure.check',
      gist: 'Vraag eerst wat de ander al weet, laat hem je uitleg gebruiken en zeg waar je beeld ophoudt.',
      title: 'Wat weet hij al?',
      pre: [
        {
          q: 'Fatma, een engineer die je nog niet kent, wijst naar een grafiek met metingen die jij hebt gemaakt: “Wat zijn die twee lijnen? Ik wil het echt snappen.” Je wilt haar niet te veel of te weinig uitleggen. Wat zeg je het eerst?',
          hint: 'Stel dat ze er alles van weet. En stel dat ze er niets van weet. Welke zin past bij allebei?',
          options: [
            '“Die lijnen liggen op drie standaardafwijkingen van het gemiddelde.”',
            '“Ik begin bij het begin: de ene meting is de andere niet.”',
            '“Heb je vaker met zo’n grafiek gewerkt, of is dit de eerste keer?”',
            '“Het zijn de grenzen waarbinnen het proces normaal gesproken blijft.”',
          ],
          answer: '“Heb je vaker met zo’n grafiek gewerkt, of is dit de eerste keer?”',
          why: 'Je weet niet wat ze al kent, en haar antwoord bepaalt waar je begint. Zeggen dat het grenzen zijn is goed als ze een kort antwoord wil. Met standaardafwijkingen of een begin bij nul gok je hoeveel ze al weet.',
        },
      ],
      parts: [
        {
          id: 'ask',
          title: 'Vraag eerst',
          teach: [
            'Fatma vraagt wat de lijnen op je regelkaart zijn. Wil ze alleen een antwoord, geef dat dan in je eerste zin. Wil ze het snappen, dan moet je weten wat ze al kent.\n\nStel dan eerst één vraag: “Heb je vaker met zo’n kaart gewerkt?” of “Wat lees jij er nu in?” Dit is de instapvraag.\n\nLuister echt naar het antwoord. Vraag je het alleen voor de vorm, dan vertel je toch weer je oude verhaal.',
          ],
          why: [
            'Met één vraag weet je of je kunt overslaan of moet opbouwen. Zonder vraag gok je, en dat gaat meestal richting je eigen niveau.',
          ],
          ask: ['r0'],
        },
        {
          id: 'depth',
          title: 'Kies hoe diep',
          teach: [
            '“Statistiek doe ik elke dag, maar zo’n kaart ken ik niet.” Dan sla je de spreiding over en begin je bij het verschil: de lijnen komen uit wat het proces zelf doet, niet uit de tekening.\n\n“Nooit gezien”? Neem dan een beeld: “Je rit naar je werk duurt 25 tot 35 minuten. Duurt hij 55, dan is er iets aan de hand.” Daarna pas de lijnen.',
          ],
          why: [
            'Te diep verliest ze de draad, te ondiep voelt ze zich klein gemaakt. Haar antwoord op de instapvraag kiest voor je.',
          ],
          ask: ['r1'],
        },
        {
          id: 'breaks',
          title: 'Waar het beeld ophoudt',
          teach: [
            'Elk beeld houdt ergens op. Bij de rit naar je werk zit niet hoe laat je er moet zijn. Op de kaart is het net zo: de lijnen laten zien wat gewoon is, niet wat de klant eist.\n\nZeg er dus zelf bij waar het ophoudt, voordat ze het verder trekt dan jij bedoelde: “Alleen: de tijd waarop je er moet zijn, staat er niet op.”',
          ],
          why: [
            'Een beeld dat niet klopt op het belangrijkste punt, blijft ook hangen. Met één zin erbij voorkom je dat ze het verkeerd onthoudt.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'apply',
          title: 'Laat haar het gebruiken',
          model: { id: 'speak.structure.check.apply', after: 0 },
          teach: [
            '“Is dat duidelijk?” Bijna iedereen zegt ja. Laat haar iets doen met wat je zei: “Stel dat morgen een punt boven de bovenste lijn ligt. Wat zou jij dan doen?” Zo’n vraag is een toepassingsvraag.\n\nDoet ze het verkeerd, dan is dat jouw signaal. Zeg: “Dan heb ik het niet goed gezegd”, en probeer het anders.',
          ],
          why: [
            'In de zorg heet dit teach-back: vraag iemand in eigen woorden terug te zeggen wat je uitlegde, zonder dat het als een overhoring voelt. Dat advies komt onder meer van NHS Scotland.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je hebt Fatma de twee lijnen uitgelegd: ze komen uit de metingen van vorige maand. Ze knikt en zegt: “Oké, dus als een punt erbinnen ligt, voldoet het aan onze eis.”',
            ask: 'Wat zeg je? En welke vraag stel je haar daarna?',
            reveal: '“Niet helemaal, dan heb ik iets te kort door de bocht gezegd. Binnen de lijnen betekent: het proces doet wat het gewoonlijk doet. De eis van de klant is een aparte grens. Stel dat alle punten binnen de lijnen liggen, maar de eis is strenger. Wat zeg je dan tegen verkoop?”\n\nJe zegt wat er misging, en ze mag het meteen gebruiken.',
          },
          ask: ['r2', 'r3'],
        },
        {
          id: 'reply',
          title: 'Zij vraagt, jij legt uit',
          teach: [
            'Nu hardop. Op je grafiek staan het vulgewicht per zak en twee lijnen. Die lijnen zijn berekend uit de metingen van vorige maand. De klant eist ook iets, en dat is wat anders.\n\nWat je van de grafiek moet weten, blijft straks in beeld. Leg het haar uit en eindig met een vraag waarin ze het moet gebruiken. Daarna reageert ze nog een keer.',
          ],
          why: [
            'In je hoofd leg je dit vlot uit. Hardop merk je waar je zin begint te zweven, en of je nog een vraag over hebt.',
          ],
          voice: {
            kind: 'reply',
            text: 'Vulgewicht per zak. Twee lijnen, op 247 en 253 gram, berekend uit de metingen van vorige maand.',
            lines: [
              'Je grafiek van het vulgewicht heeft twee lijnen, op 247 en 253 gram. Leg eens uit? Statistiek doe ik elke dag, maar zo’n kaart ken ik niet.',
              'Oké. Maar de klant eist 245 tot 255 gram. Dan zijn die lijnen toch gewoon de eis?',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je na “Is dat duidelijk?” vaak hoort: “Ja hoor.” En een week later dezelfde vraag.',
      recall: [
        {
          q: 'Een teamleider wil weten wat een kanbanbord is. Met welke instapvraag hoor je het beste wat hij al weet?',
          kind: 'best',
          hint: 'Welke vraag levert een verhaal op in plaats van een ja of nee?',
          options: [
            '“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”',
            '“Heb je weleens van een kanbanbord gehoord of niet?”',
            '“Wat wil je straks met zo’n kanbanbord kunnen doen?”',
            '“Weet je al hoe je met kaartjes kunt bijbestellen?”',
          ],
          answer: '“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”',
          close: '“Heb je weleens van een kanbanbord gehoord of niet?”',
          why: 'Zijn antwoord laat horen wat hij al doet en welke woorden hij gebruikt. Zegt hij ja op “heb je er weleens van gehoord”, dan weet je nog weinig; die vraag is genoeg als je alleen wilt weten of het woord nieuw is. Wat hij ermee wil is ook een goede vraag, maar dan hoor je zijn doel, niet zijn kennis.',
        },
        {
          q: 'Je gaat Wouter uitleggen hoe bijbestellen met kaartjes werkt. Hij zegt: “Voorraad is mijn dagelijks werk, maar die kaartjes ken ik niet.” Waar begin je?',
          hint: 'Wat hoef je hem niet meer te leren?',
          options: [
            'Bij wat voorraad kost, zodat hij ziet waarom het telt',
            'Bij de voorraadkast thuis, zodat hij er een beeld bij heeft',
            'Bij wat een kaartje anders doet dan zijn bestellijst',
            'Bij de regels van het bord, zodat hij er morgen mee kan werken',
          ],
          answer: 'Bij wat een kaartje anders doet dan zijn bestellijst',
          why: 'Voorraad kent hij beter dan jij. Nieuw is wat de kaartjes veranderen, dus begin je daar. De voorraadkast is een goed beeld voor wie nooit iets bijbestelt; hij doet dat elke dag. En regels zonder dat verschil leert hij uit zijn hoofd.',
        },
        {
          q: 'Je hebt een collega uitgelegd hoe bijbestellen met kaartjes werkt. Met welke vragen merk je dat hij het zelf kan toepassen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kan hij erop antwoorden met alleen “ja”?',
          options: [
            '“Stel dat deze bak leeg is. Wat doe jij dan?”',
            '“Heb je hier genoeg aan om morgen te beginnen?”',
            '“Welk kaartje hang jij morgen als eerste op?”',
            '“Welk stuk van mijn uitleg was nog lastig?”',
            '“Snap je nu waarom we dit zo doen?”',
          ],
          answers: [
            '“Stel dat deze bak leeg is. Wat doe jij dan?”',
            '“Welk kaartje hang jij morgen als eerste op?”',
          ],
          why: 'Op deze twee kan hij alleen antwoorden door je uitleg te gebruiken. Op “heb je hier genoeg aan” is een beleefd ja genoeg. En bij “welk stuk was lastig” hoor je wat hij ervan vindt, niet wat hij ermee kan.',
        },
        {
          q: 'Je legde Fatma een grafiek uit, met grenslijnen die uit het proces zelf komen. Ze zegt: “Dus bij een punt boven de lijn keur ik de partij af.” Je wilt dat ze hardop blijft meedenken. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wiens fout is het dat ze dit nu denkt, en wat heeft ze nodig?',
          options: [
            '“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”',
            '“Dan zei ik het niet goed. Zal ik de kaart nog een keer uitleggen?”',
            '“Bijna. Doe dat pas bij twee punten achter elkaar boven de lijn.”',
            '“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”',
          ],
          answer: '“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”',
          close: '“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”',
          why: 'Je houdt het bij jouw uitleg en geeft haar de goede gedachte. “Nee, dat klopt niet” is ook waar, en past als ze zelf vraagt of het klopt. Nu hoort ze vooral dat ze het fout had. Leg je alles nog een keer uit, dan weet ze nog niet wat er misging.',
        },
        {
          q: 'Een vriend die alleen voetbal kent vraagt langs de lijn wat een strafcorner is. Je zegt: “Zoiets als een corner, vanaf de achterlijn.” Wat voeg je toe, omdat het anders is dan bij voetbal?',
          hint: 'Bij welke zinnen knikt hij al, omdat hij dat van voetbal kent?',
          options: [
            '“De anderen staan klaar om de bal op doel te schieten.”',
            '“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”',
            '“De verdedigers proberen de bal bij het doel weg te krijgen.”',
            '“Eén speler brengt de bal in, en dan begint het gedrang.”',
          ],
          lintOk: 'offtopic: the options are about hockey, the one question about his team',
          answer: '“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”',
          why: 'Een voetbalcorner mag er direct in, deze niet: daar houdt je beeld op. De andere zinnen kloppen ook, maar zo gaat het bij voetbal net zo. Ze maken je uitleg langer en houden hem niet tegen bij wat hij verkeerd zou denken. Wees blij dat hij niet naar cricket vroeg.',
        },
        {
          q: 'Je gaat een collega iets nieuws uitleggen. Dat doe je met een vergelijking, zoals “voorraad is een volle vriezer”. Zet de stappen in een goede volgorde.',
          kind: 'order',
          hint: 'Wat moet je weten voordat je een beeld kiest?',
          items: [
            'Vraag wat ze er al van weet',
            'Leg het uit op het niveau dat bij haar antwoord past',
            'Zeg erbij wat er aan je vergelijking niet klopt',
            'Laat haar het toepassen op een nieuw geval',
          ],
          why: 'Wat ze al weet, bepaalt hoe je het uitlegt. Geen vergelijking klopt helemaal, dus zeg je daarna waar het verschil zit. Doe je dat pas nadat ze het heeft toegepast, dan heeft ze misschien al iets verkeerds geleerd.',
        },
      ],
      practice: [
        {
          q: 'Je legt iets uit met een vergelijking en zegt erbij waar die niet meer klopt. Welke zin hoort bij welke vergelijking?',
          kind: 'match',
          hint: 'Wat doe je in het echt wel, maar niet in je beeld?',
          pairs: [
            ['“Een werkinstructie is als een recept.”', '“Stiekem iets anders doen mag niet, je stelt het voor.”'],
            ['“Een dashboard is als in je auto.”', '“In de auto kijk je elke minuut, hier één keer per week.”'],
            ['“Een bottleneck is als een smalle brug.”', '“De brug blijft op zijn plek, een bottleneck kan verschuiven.”'],
          ],
          why: 'Een vergelijking helpt tot een bepaald punt. Zeg je niet waar ze ophoudt, dan denkt iemand misschien dat hij een werkinstructie naar smaak mag aanpassen, net als een recept.',
        },
      ],
      situation: {
        scene: 'Een R&D-engineer vraagt wat die lijnen op je grafiek van de vultijd zijn. Ze zegt dat ze veel met statistiek werkt. De lijnen komen uit de metingen van vorige week, de klant eist niets van de vultijd.',
        ask: 'Leg het uit en controleer of ze het kan gebruiken.',
        model: '“Die lijnen komen uit de metingen zelf, niet uit een eis. Ze laten zien wat de vultijd gewoonlijk doet. Komt er een punt buiten, dan is er iets veranderd. Stel dat maandag drie punten ver boven de bovenste lijn liggen. Waar zou jij dan als eerste gaan kijken?”',
        rubric: [
          'Je begint niet bij standaardafwijkingen, want die kent ze al',
          'Je zegt dat de lijnen geen eis zijn',
          'Je eindigt met een vraag waarin ze het moet gebruiken',
        ],
      },
      sayIt: 'Welke collega legde je deze week iets uit? Stel de volgende keer eerst een instapvraag, en eindig met een toepassingsvraag. Over het terugvertalen van vakwoorden van anderen gaat “Jargon terugvertalen” in Projecten.',
      terms: [
        { term: 'instapvraag', def: 'Een vraag vóór je uitleg die laat horen wat de ander al weet.' },
        { term: 'toepassingsvraag', def: 'Een vraag waarbij de ander je uitleg moet gebruiken op een nieuw geval.' },
      ],
    },
    {
      id: 'speak.structure.tradeoff',
      gist: 'Zet twee of drie opties langs dezelfde maatstaven, noem wat elke optie kost en geef eerlijk je advies.',
      title: 'Een keuze uitleggen',
      pre: [
        {
          q: 'Een directeur vraagt of er één gespecialiseerde ploeg of twee regionale ploegen moeten komen. Iemand zegt: “Eén ploeg kost 600.000 euro per jaar. Twee ploegen zijn in 40 minuten bij de storing.” Waarom kan de directeur hiermee nog niet kiezen?',
          hint: 'Leg de twee zinnen naast elkaar: waarover gaan ze?',
          options: [
            'Elke optie wordt op een ander punt beoordeeld',
            'Er staat niet bij hoe zeker die kosten en die minuten zijn',
            'Er ontbreekt een derde optie om mee te vergelijken',
            'Er zit geen advies bij van iemand die het werk kent',
          ],
          answer: 'Elke optie wordt op een ander punt beoordeeld',
          why: 'Van de ene optie hoort hij de kosten, van de andere de rijtijd. Wat twee ploegen kosten en hoe snel die ene er is, weet hij niet. Hoe zeker de getallen zijn, is een goede vraag als er iets te vergelijken valt. Een advies komt pas ná die vergelijking.',
        },
      ],
      parts: [
        {
          id: 'measures',
          title: 'Zelfde maatstaven',
          teach: [
            'Je netbeheerder moet kiezen: één gespecialiseerde ploeg voor kabelstoringen, of twee regionale ploegen. Kies eerst twee of drie punten waarop de directeur let: hoe lang klanten zonder stroom zitten, de kosten per jaar, hoe goed de monteurs het werk blijven kunnen.\n\nEen punt waarop je vergelijkt, noem je een maatstaf. Zet beide opties op elke maatstaf, in dezelfde volgorde.',
          ],
          why: [
            'Zonder gelijke punten wint elke optie haar eigen wedstrijd. Met dezelfde maatstaven ziet de directeur zelf waar de keuze om draait.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'fair',
          title: 'Eerlijk over de andere',
          teach: [
            'Je wilt twee ploegen. Zeg dan ook waar één ploeg beter in is, zoals een voorstander het zou zeggen: “Die ploeg doet dit werk elke week en wordt er heel goed in.”\n\nEn zeg wat jouw keuze kost: dat is de prijs van een keuze. “Twee ploegen kosten twee monteurs meer.”\n\nToets: zou de voorstander van de andere optie knikken?',
          ],
          why: [
            'Aan tafel zit vaak iemand die de andere optie steunt. Doe je die tekort, dan gaat het gesprek daarover en niet over de keuze.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'advice',
          title: 'Geef je advies',
          model: { id: 'speak.structure.tradeoff.advice', after: 0 },
          teach: [
            'Na de vergelijking komt je advies, in één zin met de reden en wat je ervoor inlevert: “Ik adviseer twee ploegen, omdat klanten dan eerder stroom hebben. Dat kost ons twee monteurs extra.”\n\nWeet de directeur al dat er gekozen moet worden, dan mag het advies voorop. Weet je iets nog niet, zeg dan wat je advies zou veranderen.\n\nDat je met opties én een advies komt, ken je uit “Besluiten voor elkaar krijgen” in Projecten.',
          ],
          why: [
            'Een lijst zonder advies legt het werk weer bij de directeur. Een advies zonder prijs voelt als verkopen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Eén ploeg: 4 monteurs, gemiddeld 70 minuten rijden, doet dit werk elke week. Twee ploegen: samen 6 monteurs, 40 minuten rijden, elk doet het werk half zo vaak. De twee extra monteurs kosten ongeveer 150.000 euro per jaar. De directeur vroeg vorige week naar lange storingen.',
            ask: 'Wat zeg je? Begin met je advies.',
            reveal: '“Ik adviseer twee regioploegen: we zijn dan gemiddeld een half uur eerder bij de kabel. Eén ploeg doet dit werk vaker en blijft er beter in, en kost 150.000 euro per jaar minder. Die prijs betalen we voor de kortere rit. Is een half uur u dat waard?”',
          },
          ask: ['r4'],
        },
        {
          id: 'round',
          title: 'Een ronde over een keuze',
          teach: [
            'Nu een ronde Spreekstructuren. Je plantmanager legt je een keuze voor over de productie.\n\nBedenk vóór de klok loopt: waar let hij op, wat levert elke kant op, wat kost elke kant, en wat raad je aan? Dan pas praten.',
          ],
          why: [
            'Aan een keuze die je niet eerst hebt gewogen, begin je met het argument dat je het eerst te binnen schiet. Dat is zelden het zwaarste.',
          ],
          drill: { id: 'frame', promptId: 'frame:f51', frameKnown: true },
          ask: ['r5'],
        },
        {
          id: 'take',
          title: 'Anderhalve minuut, een andere keuze',
          teach: [
            'Kies een keuze die nu speelt op je werk. Heb je die niet? Neem dan de ploegen van hierboven en adviseer nu juist die ene ploeg.\n\nNeem negentig seconden op. Zeg welke maatstaven tellen, wat beide opties kosten, wat je adviseert en welk besluit je nodig hebt.',
          ],
          why: [
            'Een optie verdedigen die niet de jouwe is, laat je voelen of je eerlijk vergelijkt. Hoor je jezelf alleen voordelen noemen, dan is dat je huiswerk.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'decisionSaid', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r6', 'c0'],
        },
      ],
      said: 'Wat een beslisser kan vragen: “En wat lever ik in als ik dit kies?”',
      recall: [
        {
          q: 'Je vergelijkt twee onderhoudssystemen. De directeur let op kosten per jaar en op trainingstijd. Welke zin vergelijkt ze eerlijk?',
          hint: 'Krijgen beide systemen dezelfde twee vragen?',
          options: [
            '“A kost 20.000 per jaar en twee dagen training, B 35.000 en is prettiger.”',
            '“A vraagt twee dagen training en B een halve dag, en B is ook betrouwbaar.”',
            '“A kost 20.000 per jaar en B 35.000, en B vraagt een halve dag training.”',
            '“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”',
          ],
          answer: '“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”',
          why: 'Beide systemen krijgen dezelfde twee punten. In de andere zinnen klinkt het compleet, maar er ontbreekt er steeds een: de training van B, de kosten van allebei, of de training van A. Dat B prettiger of betrouwbaar is, zegt niets over A.',
        },
        {
          q: 'De directeur zei: “Ik wil geen klant meer die vier uur zonder stroom zit.” Jij vergelijkt voor hem één ploeg storingsmonteurs met twee. Welk cijfer per optie zet je het beste voorop?',
          kind: 'best',
          hint: 'Welk getal beantwoordt precies zijn zorg?',
          options: [
            '“Hoe vaak een storing langer dan vier uur duurt, per optie.”',
            '“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”',
            '“De kosten per jaar aan monteurs en bussen, per optie.”',
            '“Hoeveel storingen een ploeg op een dag aankan, per optie.”',
          ],
          answer: '“Hoe vaak een storing langer dan vier uur duurt, per optie.”',
          close: '“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”',
          why: 'Zijn zorg is de lange storing. De gemiddelde rijtijd is een goede tweede, en past als hij over de gewone storing was begonnen. Maar een gemiddelde verstopt juist de uitschieters waar hij van wakker ligt. Kosten horen er ook in, alleen begon hij daar niet over.',
        },
        {
          q: 'Jij wilt twee ploegen monteurs, je collega wil er één. Voor je jouw advies geeft, vat je zijn voorstel samen. Welke zin zou hij herkennen als zijn eigen verhaal?',
          hint: 'Wat zegt de voorstander zelf als argument?',
          options: [
            '“Die ploeg is goedkoper, al wachten klanten dan wel langer op stroom.”',
            '“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”',
            '“Die ploeg kennen we al jaren, en de monteurs zijn eraan gewend.”',
            '“Die ploeg is een prima keuze, zolang we de lange ritten accepteren.”',
          ],
          answer: '“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”',
          why: 'Zo zou hij zijn eigen voorstel uitleggen. “Goedkoper” en “prima keuze” klinken eerlijk, maar in dezelfde zin zit jouw bezwaar er al aan vast. En gewenning is niet waarom hij die ploeg wil.',
        },
        {
          q: 'Een netbeheerder kiest tussen één ploeg monteurs voor het hele land en twee ploegen met elk een eigen regio. Jij adviseert twee ploegen en wilt eerlijk zeggen wat daar het nadeel van is. Welke zinnen doen dat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke zinnen gaan over wat je moet inleveren?',
          options: [
            '“Dit kost ons twee monteurs extra.”',
            '“Elke monteur krijgt minder ervaring met zeldzame storingen.”',
            '“Klanten in het noorden wachten korter.”',
            '“We moeten twee roosters naast elkaar gaan maken.”',
            '“Met één ploeg zijn we een half uur langer onderweg.”',
          ],
          answers: [
            '“Dit kost ons twee monteurs extra.”',
            '“Elke monteur krijgt minder ervaring met zeldzame storingen.”',
            '“We moeten twee roosters naast elkaar gaan maken.”',
          ],
          why: 'Meer monteurs, minder ervaring en dubbel roosterwerk: dat lever je in voor twee ploegen. Het half uur langer rijden is ook een nadeel, maar van de andere keuze. Noem je alleen dat, dan lijkt het alsof jouw advies niets kost.',
        },
        {
          q: 'De directeur kiest zo tussen één en twee ploegen monteurs. Twee ploegen kosten meer, en dat weet hij nog niet. Hij heeft twee minuten en wil jouw advies. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Wat wil hij horen voordat hij op de klok kijkt?',
          options: [
            '“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”',
            '“Ik adviseer twee ploegen: dan hebben klanten eerder weer stroom.”',
            '“Eén ploeg is goedkoper, twee ploegen zijn eerder bij de klant.”',
            '“Er zijn twee opties, en beide hebben voor- en nadelen.”',
          ],
          answer: '“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”',
          close: '“Ik adviseer twee ploegen: dan hebben klanten eerder weer stroom.”',
          why: 'Hij krijgt je advies met de prijs erbij. Zonder die prijs is het ook een goed begin, als hij de kosten al kent. Nu hoort hij ze later alsnog, en dan voelt het als verkopen. De andere twee laten hem raden wat jij wilt.',
        },
        {
          q: 'De directeur vraagt jouw advies over twee opties. Een voorstander van de andere optie zit erbij. Je oefent en luistert terug: je noemt drie voordelen van jouw optie en twee nadelen van de andere. Wat verander je?',
          hint: 'Hoe zou de voorstander van de andere optie dit horen?',
          options: [
            'Je noemt van beide opties wat ze opleveren en wat ze kosten',
            'Je noemt van beide opties drie voordelen, dan is het gelijk',
            'Je laat je eigen voorkeur weg, dan kan de directeur kiezen',
            'Je begint met je advies, dan is meteen duidelijk wat je wilt',
          ],
          answer: 'Je noemt van beide opties wat ze opleveren en wat ze kosten',
          why: 'Nu hoort de directeur van beide hetzelfde en kan hij vergelijken. Met drie voordelen van elk weet hij nog niet wat jouw optie kost. Je voorkeur weglaten kan als hij alleen een overzicht wil, maar hij vroeg advies. Beginnen met je advies mag, maar maakt het nog niet eerlijk.',
        },
        {
          q: 'De directeur moet vandaag kiezen: één ploeg monteurs of twee. Jij adviseert er twee en oefent wat je gaat zeggen. In je opname eindig je zo: “Dus ja, dat zijn zo’n beetje de twee kanten.” Hoe eindig je de tweede keer?',
          hint: 'Wat moet de beslisser na je laatste zin doen?',
          options: [
            '“Dus: twee ploegen zijn duurder, maar klanten hebben eerder stroom.”',
            '“Zal ik de twee opties vanmiddag nog een keer op een rij mailen?”',
            '“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”',
            '“Wat denkt u, kunt u met deze twee opties uit de voeten?”',
          ],
          answer: '“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”',
          why: 'Daar kan hij ja of nee op zeggen. De samenvatting met de prijs erbij is een goede voorlaatste zin, maar dan weet hij nog niet welk besluit je nodig hebt. En op “uit de voeten” kan hij ja zeggen zonder iets te kiezen.',
        },
      ],
      practice: [
        {
          q: 'Je geeft drie adviezen. Bij elk advies zeg je zelf wat het nadeel is, zodat niemand ernaar hoeft te vragen. Welk nadeel hoort bij welk advies?',
          kind: 'match',
          hint: 'Wat moet je inleveren om de keuze te krijgen?',
          pairs: [
            ['Elke week de klant bellen', 'Tijd van de planner'],
            ['Een reservemachine kopen', 'Geld dat stilstaat tot de storing'],
            ['Onderhoud uitbesteden', 'Kennis die het bedrijf verlaat'],
          ],
          why: 'Elke week bellen moet iemand doen, en dat kost uren. Een reservemachine is betaald, maar doet niets tot er een andere uitvalt. Doet een ander bedrijf het onderhoud, dan leren je eigen mensen de machines niet meer kennen.',
        },
      ],
      situation: {
        scene: 'Een koffiebrander: de oude brander opknappen voor 40.000 euro, met een week stilstand en nog zo’n drie jaar levensduur, of een nieuwe voor 200.000 euro, met drie weken stilstand en vijftien jaar. De directeur wil in december kunnen leveren. Nu is het november.',
        ask: 'Leg de keuze uit en geef je advies.',
        model: '“Ik adviseer nu opknappen en in het voorjaar over een nieuwe beslissen. Opknappen kost 40.000 euro en een week stil, en geeft zo’n drie jaar. Nieuw kost 200.000 euro en drie weken stil, maar gaat vijftien jaar mee. Met drie weken stil halen we december niet. Mag ik de week van opknappen inplannen?”',
        rubric: [
          'Beide opties staan op geld, stilstand en levensduur',
          'Je zegt wat je advies kost',
          'Je vraagt om een besluit',
        ],
      },
      sayIt: 'Welke keuze ligt er bij jou? Zeg in drie zinnen: waar de beslisser op let, wat elke kant kost, en wat je aanraadt.',
      terms: [
        { term: 'maatstaf', def: 'Een punt waarop je elke optie op dezelfde manier beoordeelt.' },
        { term: 'prijs van een keuze', def: 'Wat je inlevert door deze keuze te maken in plaats van de andere.' },
      ],
    },
  ],
};

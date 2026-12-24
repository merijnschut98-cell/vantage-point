// speak.structure (NL), onderwerp explain: Uitleggen. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.structure.picture',
      gist: 'Begin een uitleg bij iets wat de luisteraar al kent, en noem daarna pas de vakterm.',
      title: 'Eerst het beeld, dan de term',
      pre: [
        {
          q: 'Aan de koffietafel vraagt Fatma van de administratie: “Wat bedoelen jullie toch met ‘first time right’?” Waarmee begin je?',
          hint: 'Waar is ze gisteren op haar eigen werk mee bezig geweest?',
          options: [
            '“Het is het deel van de producten dat zonder herstel goed door het proces gaat.”',
            '“Dat is een begrip uit Lean, het hoort bij kwaliteit en bij herstelwerk.”',
            '“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”',
            '“Kort gezegd gaat het erom dat de kwaliteit al bij de bron goed geregeld is.”',
          ],
          answer: '“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”',
          why: 'Een formulier dat terugkomt kent ze van haar eigen bureau. De andere zinnen kloppen ongeveer, maar ze gebruiken nieuwe woorden om een nieuw woord uit te leggen.',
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
          teach: [
            'Tik eens een bekend liedje op tafel. Jij hoort de melodie in je hoofd, de ander hoort alleen getik.\n\nElizabeth Newton liet dat in 1990 op Stanford doen: van 120 liedjes raadden de luisteraars er 3. De tikkers dachten dat het er de helft zou zijn.\n\nZo gaat het ook met “doorlooptijd”. Jij hoort er een heel proces bij, je collega hoort een woord. Dit heet de vloek van kennis.',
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
            '“Dat is al het werk waaraan we begonnen zijn en wat nog niet klaar is.”',
            '“Dat is een van de verspillingen uit Lean, net als wachten en voorraad.”',
            '“Bij ons ligt voorraad in de hal: een stuk of veertig halve orders.”',
          ],
          answer: '“Denk aan rekeningen die je hebt voorgeschoten en nog niet terug hebt.”',
          why: 'Voorschieten en wachten op je geld kent zij. De veertig orders zijn goed om daarna te noemen, maar ze zegt dan nog niet waarom dat erg is.',
        },
        {
          q: 'Je hebt met een pitstop uitgelegd waarom de lijn stilstaat tussen twee producten, en de ander knikt. Wat doe je nu met het woord “omstellen”?',
          hint: 'Waar komt deze collega dat woord deze week nog tegen?',
          options: [
            'Je laat het weg, want het beeld van de pitstop was al genoeg',
            'Je noemt ook ‘ombouwen’ en ‘changeover’, zodat hij de drie leert kennen',
            'Je legt eerst uit welke soorten omstellen er in je vak bestaan',
            'Je noemt het erbij en blijft daarna hetzelfde woord gebruiken',
          ],
          answer: 'Je noemt het erbij en blijft daarna hetzelfde woord gebruiken',
          why: 'Hij hoort het op de vloer toch, dus geef het hem. Drie woorden voor één ding klinken als drie dingen.',
        },
        {
          q: 'Je hebt een schema van het proces gemaakt en vindt het glashelder. Je collega van HR snapt er weinig van. Wat speelt er waarschijnlijk?',
          hint: 'Denk aan wat jij hoort bij het tikken, en wat zij hoort.',
          options: [
            'Ze heeft er op dit moment te weinig aandacht voor over',
            'Jij vult de gaten zelf in met dingen die je al weet',
            'Het schema is te groot om in één keer goed te lezen',
            'Ze heeft gewoon minder ervaring met zulke schema’s',
          ],
          answer: 'Jij vult de gaten zelf in met dingen die je al weet',
          why: 'Bij jou hoort bij elk blokje een verhaal. Bij haar staat er een blokje met een naam. Aandacht of ervaring kan meespelen, maar dat verklaart niet waarom het voor jou zo helder is.',
        },
        {
          q: 'Een nieuwe collega is zijn eerste dag binnen. Welke zinnen kan hij volgen zonder verdere uitleg? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zit er een woord in dat je op je eerste dag nog niet kende?',
          options: [
            '“We gaan de root cause van de NOK’s in kaart brengen.”',
            '“We zoeken uit waarom deze onderdelen zijn afgekeurd.”',
            '“Hier ben je nu vaak tien minuten aan het zoeken.”',
            '“De OTIF moet omhoog voordat we aan de SLA komen.”',
            '“De klant wil dat het op de afgesproken dag aankomt.”',
          ],
          lintOk: 'offtopic: the jargon he cannot follow is the point of these options',
          answers: [
            '“We zoeken uit waarom deze onderdelen zijn afgekeurd.”',
            '“Hier ben je nu vaak tien minuten aan het zoeken.”',
            '“De klant wil dat het op de afgesproken dag aankomt.”',
          ],
          why: 'Afkeuren, zoeken en op tijd komen kent iedereen. In de andere twee zit een afkorting of een Engelse term die hij op dag één niet heeft.',
        },
        {
          q: 'In je opname hoor je dat je het begrip uitlegt met twee andere vakwoorden. Wat doe je de tweede keer?',
          hint: 'Wat hoort de collega op het moment dat jij die woorden zegt?',
          options: [
            'Je legt die twee termen er ook bij uit, een voor een',
            'Je vervangt die twee door iets wat de ander al kent',
            'Je zegt die vakwoorden langzamer, zodat hij kan meedenken',
            'Je zet de uitleg van die twee woorden helemaal vooraan',
          ],
          answer: 'Je vervangt die twee door iets wat de ander al kent',
          why: 'Twee nieuwe woorden uitleggen om een derde uit te leggen kost tijd en maakt het drie keer zo moeilijk. Langzamer helpt niet als hij de woorden niet kent.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk begrip aan een beeld dat iemand van buiten het vak al kent.',
          kind: 'match',
          hint: 'Bedenk bij elk begrip wat er misgaat of wordt geteld.',
          pairs: [
            ['Standaardwerk', 'Een recept waar je iets aan mag verbeteren'],
            ['Herstelwerk', 'Een mail die je nog een keer moet sturen'],
            ['Voorraad', 'Een volle vriezer: betaald, nog niet gegeten'],
          ],
          why: 'Elk beeld laat het belangrijkste zien: de vaste manier, het dubbele werk en het geld dat wacht.',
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
            '“Het staat voor first in, first out, een regel om voorraad te beheren.”',
            '“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”',
            '“Het is bedoeld om te voorkomen dat bonen te lang blijven liggen.”',
            '“Daar hebben we vorige maand een uitleg over gegeven, weet je nog?”',
          ],
          answer: '“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”',
          why: 'Hij staat naast de pallets en kan meteen meekijken. De letters uitschrijven geeft hem drie Engelse woorden erbij, en nog niet wat hij met de pallet moet.',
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
          q: 'Je legt een operator uit wat 5S is, terwijl hij net een sleutel zocht. Welke opening begint bij wat hij ziet?',
          hint: 'Waar heeft hij net een paar minuten aan verspild?',
          options: [
            '“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”',
            '“Zo’n vaste plek is een van vijf stappen die we op de vloer zetten.”',
            '“Het is een basis waarop we later andere methodes bouwen.”',
            '“Op lijn 4 zoeken ze niet meer naar een sleutel, daar is het netjes.”',
          ],
          answer: '“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”',
          why: 'Hij heeft het probleem net zelf gehad, dus hij hoeft niets te geloven. Lijn 4 is interessant, maar daar werkt hij niet.',
        },
        {
          q: 'Je hebt Wouter uitgelegd dat jullie per afgekeurde zak de reden willen noteren. Hij vraagt: “En wat moet ik daarmee?” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wat doet hij morgen anders als hij knikt?',
          options: [
            '“We gaan zien welke redenen het vaakst voorkomen en waarom dat is.”',
            '“Het helpt ons om minder zakken weg te gooien, dat is het doel.”',
            '“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”',
            '“Uiteindelijk zal dit voor jou veel minder gedoe met klachten geven.”',
          ],
          answer: '“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”',
          close: '“Het helpt ons om minder zakken weg te gooien, dat is het doel.”',
          why: 'Zijn vraag gaat over zijn handen, dus krijgt hij een handeling. Het doel is een goede tweede zin, als hij vraagt waarom hij het moet doen.',
        },
        {
          q: 'De planning verandert vanaf maandag: de orders komen een dag eerder binnen. Wouter staat aan de lijn en merkt er niets van. Wat zeg je tegen hem?',
          hint: 'Wat wil hij na jouw zin weten: moet ik iets doen?',
          options: [
            '“Dit raakt straks de hele keten, dus houd de planning een beetje in de gaten.”',
            '“Voor jou verandert er niets. De planner krijgt de orders een dag eerder.”',
            '“Dat merk je vanzelf wel als we er een paar weken mee bezig zijn geweest.”',
            '“Vraag het aan je ploegleider, die heeft het in het overleg meegekregen.”',
          ],
          answer: '“Voor jou verandert er niets. De planner krijgt de orders een dag eerder.”',
          why: 'Nu weet hij dat hij gewoon kan doorwerken, en waarom je het noemt. “Houd het in de gaten” laat hem zitten met een taak die niet bestaat.',
        },
        {
          q: 'Je legt kort omstellen uit aan een operator. Welke zinnen houd je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zeg bij elke zin: is dit wat, waar of vandaag?',
          options: [
            '“Ik heb hier twee jaar geleden zelf nog een cursus van een week over gevolgd.”',
            '“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”',
            '“De methode heeft een Engelse naam met vier letters, die hoor je nog wel.”',
            '“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”',
            '“Vandaag film ik één wissel van jou, en je werkt gewoon zoals altijd.”',
          ],
          answers: [
            '“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”',
            '“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”',
            '“Vandaag film ik één wissel van jou, en je werkt gewoon zoals altijd.”',
          ],
          why: 'Dat zijn wat, waar en vandaag. De naam van de methode en je cursus helpen hem niet bij zijn matrijs.',
        },
        {
          q: 'Zet de uitleg van een kaartje voor bijbestellen in de volgorde van deze les: wat, waar, vandaag.',
          kind: 'order',
          hint: 'Begin met de zin die uitlegt wat het ding is.',
          items: [
            '“Een kaartje is een bestelling: maak er weer een bak vol bij.”',
            '“Kijk, dat gele kaartje onder in de bak met de doppen.”',
            '“Vanaf vandaag hang je het op het bord zodra je het ziet liggen.”',
          ],
          why: 'Eerst wat het is, dan waar hij het ziet, dan wat hij doet. Met de handeling voorop weet hij nog niet waarover je het hebt.',
        },
      ],
      practice: [
        {
          q: 'Je merkt op een minuut dat je nog niet hebt gezegd wat er voor de operator verandert. Wat haal je er de volgende keer uit?',
          hint: 'Welk stuk mist hij niet als het wegvalt?',
          options: [
            'Het voorbeeld aan zijn eigen machine, want dat kost veel tijd',
            'De zin over wat hij vanaf vandaag anders moet gaan doen',
            'Het stukje over waar de methode oorspronkelijk vandaan komt',
            'De uitleg van het woord, want hij kent de machine al wel',
          ],
          answer: 'Het stukje over waar de methode oorspronkelijk vandaan komt',
          why: 'De herkomst is het minst nodig. Zijn machine en zijn handeling zijn nou juist waar het om ging.',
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
          q: 'Fatma, R&D-engineer, wijst naar jouw regelkaart: “Wat zijn die twee lijnen? Ik wil het echt snappen.” Jij kent haar nog niet. Wat zeg je het eerst?',
          hint: 'Stel dat ze er alles van weet. En stel dat ze er niets van weet. Welke zin past bij allebei?',
          options: [
            '“Die lijnen liggen op drie standaardafwijkingen van het gemiddelde.”',
            '“Daar kom ik zo op, eerst even wat een regelkaart in het algemeen is.”',
            '“Heb je vaker met zo’n kaart gewerkt, of is dit de eerste keer?”',
            '“Het zijn de grenzen waarbinnen het proces normaal gesproken blijft.”',
          ],
          answer: '“Heb je vaker met zo’n kaart gewerkt, of is dit de eerste keer?”',
          why: 'Haar antwoord bepaalt waar je begint. “Het zijn de grenzen” is een goed antwoord als één zin genoeg is, maar zij wil het echt snappen. En of ze iets met standaardafwijkingen kan, weet je nog niet.',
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
          q: 'Een teamleider wil weten wat een kanbanbord is. Welke instapvraag laat je het beste zien waar je moet beginnen?',
          kind: 'best',
          hint: 'Welke vraag levert een verhaal op in plaats van een ja of nee?',
          options: [
            '“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”',
            '“Heb je weleens van een kanbanbord gehoord of niet?”',
            '“Is het goed als ik bij het allereerste begin begin?”',
            '“Weet je al hoe je met kaartjes kunt bijbestellen?”',
          ],
          answer: '“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”',
          close: '“Heb je weleens van een kanbanbord gehoord of niet?”',
          why: 'Zijn antwoord laat horen wat hij al doet en welke woorden hij gebruikt. Zegt hij ja op “heb je er weleens van gehoord”, dan weet je nog niet wat hij ervan kent.',
        },
        {
          q: 'Wouter zegt: “Voorraad is mijn dagelijks werk, maar die kaartjes ken ik niet.” Waar begin je?',
          hint: 'Wat hoef je hem niet meer te leren?',
          options: [
            'Bij wat voorraad kost, zodat de basis goed vastligt',
            'Bij een bedrijf waar het goed werkt, als voorbeeld',
            'Bij wat een kaartje anders doet dan zijn bestellijst',
            'Bij een oefening met kaartjes, de uitleg volgt wel',
          ],
          answer: 'Bij wat een kaartje anders doet dan zijn bestellijst',
          why: 'Voorraad kent hij beter dan jij. Het nieuwe is wat de kaartjes veranderen, dus begin je daar.',
        },
        {
          q: 'Welke vragen laten de ander de uitleg gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kan hij erop antwoorden met alleen “ja”?',
          options: [
            '“Stel dat deze bak leeg is. Wat doe jij dan?”',
            '“Is het zo voor je duidelijk geworden?”',
            '“Welk kaartje hang jij morgen als eerste op?”',
            '“Heb je nog vragen voor ik verder ga?”',
            '“Snap je nu waarom we dit zo doen?”',
          ],
          answers: [
            '“Stel dat deze bak leeg is. Wat doe jij dan?”',
            '“Welk kaartje hang jij morgen als eerste op?”',
          ],
          why: 'Op deze twee kan hij alleen antwoorden met iets wat hij doet. Op de andere drie past een beleefd ja.',
        },
        {
          q: 'Na je uitleg zegt Fatma: “Dus bij een punt boven de lijn keur ik die partij af.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Wiens fout is het dat ze dit nu denkt, en wat heeft ze nodig?',
          options: [
            '“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”',
            '“Kijk nog even naar de eis, die staat ergens anders op het blad.”',
            '“Bijna. Doe dat pas bij twee punten achter elkaar boven de lijn.”',
            '“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”',
          ],
          answer: '“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”',
          close: '“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”',
          why: 'Je houdt het bij jouw uitleg en geeft haar de goede gedachte. “Nee, dat klopt niet” is ook waar, maar dan hoort ze vooral dat ze het fout had.',
        },
        {
          q: 'Een vriend die alleen voetbal kent vraagt langs de lijn wat een strafcorner is. Je zegt: “Zoiets als een corner, vanaf de achterlijn.” Wat voeg je toe, omdat het anders is dan bij voetbal?',
          hint: 'Wat mag je bij een voetbalcorner direct proberen?',
          options: [
            '“De aanvallers mogen met vijf man in de cirkel gaan staan wachten.”',
            '“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”',
            '“De verdedigers staan met zijn vijven op de kop van de cirkel.”',
            '“Je mag de bal meteen zo hard en hoog op doel slaan als je wilt.”',
          ],
          lintOk: 'offtopic: the wrong options are hockey rules, the one question about his team',
          answer: '“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”',
          why: 'Bij een voetbalcorner kan er direct gescoord worden, hier niet. De aanvallers wachten buiten de cirkel, de vijf verdedigers staan achter de achterlijn, en een hoge harde klap als eerste schot mag niet.',
        },
        {
          q: 'Zet de stappen van een uitleg aan een collega in de volgorde van deze les.',
          kind: 'order',
          hint: 'Wat moet je weten voordat je een beeld kiest?',
          items: [
            '“Vraag wat ze er al van weet.”',
            '“Leg uit op het niveau dat bij haar antwoord past.”',
            '“Zeg erbij waar je beeld ophoudt.”',
            '“Laat haar het gebruiken op een nieuw geval.”',
          ],
          why: 'Eerst weten waar ze staat, dan uitleggen, het beeld begrenzen en pas dan laten gebruiken. Andersom gebruikt ze een beeld dat nog niet klopt.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk beeld aan de zin die zegt waar het ophoudt.',
          kind: 'match',
          hint: 'Wat doe je in het echt wel, maar niet in je beeld?',
          pairs: [
            ['“Een werkinstructie is als een recept.”', '“Stiekem iets anders doen mag niet, je stelt het voor.”'],
            ['“Een dashboard is als in je auto.”', '“In de auto kijk je elke minuut, hier één keer per week.”'],
            ['“Een bottleneck is als een smalle brug.”', '“De brug blijft op zijn plek, een bottleneck kan verschuiven.”'],
          ],
          why: 'Elk beeld helpt een stuk, en de zin erbij houdt tegen dat de ander het verder trekt.',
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
          q: 'Een directeur vraagt of er één gespecialiseerde ploeg of twee regionale ploegen moeten komen. Iemand zegt: “Eén ploeg is goedkoper, twee ploegen zijn sneller.” Wat mist de directeur het meest?',
          hint: 'Leg de twee zinnen naast elkaar: waarover gaan ze?',
          options: [
            'Elke optie wordt op iets anders beoordeeld, dus vergelijken kan niet',
            'De volgorde is verkeerd: het nadeel hoort voor het voordeel te staan',
            'Er ontbreekt een derde optie, want met twee voelt het als dwang',
            'Er zit geen getal in, en zonder cijfers valt er niets te kiezen',
          ],
          answer: 'Elke optie wordt op iets anders beoordeeld, dus vergelijken kan niet',
          why: 'Hij weet niet wat de goedkope ploeg doet met snelheid, of andersom. Getallen helpen, maar twee losse winnaars met cijfers zijn nog steeds niet te vergelijken.',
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
            '“A kost 20.000 per jaar, en B vraagt maar een halve dag aan training.”',
            '“A vraagt twee dagen training en B een halve dag, en B is ook betrouwbaar.”',
            '“A kost 20.000 per jaar en B 35.000, en B heeft een prettiger scherm.”',
            '“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”',
          ],
          answer: '“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”',
          why: 'Beide systemen krijgen dezelfde twee punten. In de andere zinnen ontbreekt steeds iets waar de directeur op let: de kosten, de training, of een van de twee per systeem.',
        },
        {
          q: 'De directeur zei vorige week: “Ik wil geen klant meer die vier uur zonder stroom zit.” Je vergelijkt één ploeg met twee. Welke maatstaf kun je het beste voorop zetten?',
          kind: 'best',
          hint: 'Welk getal beantwoordt precies zijn zorg?',
          options: [
            '“Hoe vaak een storing langer dan vier uur duurt, per optie.”',
            '“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”',
            '“Hoe prettig de monteurs de verschillende diensten vinden.”',
            '“Het totale aantal storingen dat het gebied per jaar telt.”',
          ],
          answer: '“Hoe vaak een storing langer dan vier uur duurt, per optie.”',
          close: '“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”',
          why: 'Zijn zorg is de lange storing. Een gemiddelde rijtijd verstopt juist die uitschieters, en het totale aantal storingen is voor beide opties gelijk.',
        },
        {
          q: 'Jij wilt twee ploegen. Welke zin over de ene ploeg zou haar voorstander herkennen?',
          hint: 'Wat zegt de voorstander zelf als argument?',
          options: [
            '“Die ploeg is goedkoop, maar de klanten wachten dan wel langer op stroom.”',
            '“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”',
            '“Die ploeg is vooral wat we hier al jaren gewend zijn om zo te doen.”',
            '“Die ploeg kan ook, als we de lange rijtijd op de koop toe nemen.”',
          ],
          answer: '“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”',
          why: 'Zo zou hij zijn eigen voorstel uitleggen. De andere zinnen beginnen met een nadeel of maken van zijn voorstel een gewoonte.',
        },
        {
          q: 'Je adviseert twee ploegen. Welke zinnen noemen de prijs van jouw advies? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke zinnen gaan over wat je moet inleveren?',
          options: [
            '“Dit kost ons twee monteurs extra.”',
            '“Elke monteur doet het bijzondere werk minder vaak.”',
            '“Klanten in het noorden wachten korter.”',
            '“We moeten twee roosters naast elkaar gaan maken.”',
            '“De monteurs zien dit plan wel zitten.”',
          ],
          answers: [
            '“Dit kost ons twee monteurs extra.”',
            '“Elke monteur doet het bijzondere werk minder vaak.”',
            '“We moeten twee roosters naast elkaar gaan maken.”',
          ],
          why: 'Geld, ervaring en roosterwerk zijn wat je ervoor inlevert. Korter wachten is de winst, en wat de monteurs ervan vinden is geen prijs.',
        },
        {
          q: 'De directeur weet dat er gekozen moet worden en heeft twee minuten. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Wat wil hij horen voordat hij op de klok kijkt?',
          options: [
            '“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”',
            '“Er zijn twee opties, en beide hebben duidelijke voor- en nadelen.”',
            '“Het is uw keuze, ik zet de cijfers voor u even op een rij.”',
            '“Laat me eerst uitleggen hoe ik de rijtijden heb berekend.”',
          ],
          answer: '“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”',
          close: '“Er zijn twee opties, en beide hebben duidelijke voor- en nadelen.”',
          why: 'Hij krijgt het advies met de prijs erbij. Dat beide opties voor- en nadelen hebben is eerlijk, maar hij weet daarna nog niet wat je wilt.',
        },
        {
          q: 'Je luistert je ronde terug. Voor je eigen optie noem je drie voordelen, voor de andere twee nadelen. Wat doe je de tweede keer?',
          hint: 'Hoe zou de voorstander van de andere optie dit horen?',
          options: [
            'Je noemt bij beide opties wat ze opleveren en wat ze kosten',
            'Je voegt aan het eind nog een voordeel van de andere optie toe',
            'Je haalt een van je drie voordelen weg, dan lijkt het eerlijker',
            'Je zegt vooraf dat je zelf een voorkeur hebt voor de eerste',
          ],
          answer: 'Je noemt bij beide opties wat ze opleveren en wat ze kosten',
          why: 'Alleen dan vergelijk je langs dezelfde punten. Een voorkeur melden is netjes, maar maakt het verhaal niet eerlijker.',
        },
        {
          q: 'Je neemt je advies op en hoort aan het eind: “Dus ja, dat zijn zo’n beetje de twee kanten.” Hoe eindig je de tweede keer?',
          hint: 'Wat moet de beslisser na je laatste zin doen?',
          options: [
            '“Dus: beide kanten hebben hun voordelen en hun nadelen.”',
            '“Heeft u nog vragen over een van de twee opties?”',
            '“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”',
            '“Het kan natuurlijk ook anders, u bent de baas.”',
          ],
          answer: '“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”',
          why: 'Daar kan hij ja of nee op zeggen. Een samenvatting of een vraag om vragen klinkt netjes, maar dan weet hij niet welk besluit je nodig hebt.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke keuze aan de prijs die erbij hoort.',
          kind: 'match',
          hint: 'Wat moet je inleveren om de keuze te krijgen?',
          pairs: [
            ['Elke week de klant bellen', 'Tijd van de planner'],
            ['Een reservemachine kopen', 'Geld dat stilstaat tot de storing'],
            ['Onderhoud uitbesteden', 'Kennis die het bedrijf verlaat'],
          ],
          why: 'Elke keuze heeft iets wat je ervoor opgeeft. Zeg het er zelf bij, dan hoeft niemand ernaar te vragen.',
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

// speak.talk (NL), onderwerp tension: Spanning in een gesprek. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.talk.yesand',
      gist: 'Neem het idee serieus met “ja”, voeg met “en” iets van jezelf toe, en zeg niet meer toe dan je meent.',
      title: 'Ja, en',
      pre: [
        {
          q: 'Aan de lunchtafel zegt een collega: “Laten we de hal eens opfrissen met planten.” Jij ziet meteen dat niemand ze water gaat geven. Met welke zin blijft het gesprek over zijn idee open?',
          hint: 'Na welke zin praat hij nog verder over planten?',
          options: [
            '“Leuk, maar wie gaat ze dan water geven?”',
            '“Ja, en dan beginnen we bij de ingang, met een paar.”',
            '“Dat is al eens geprobeerd, en die gingen dood.”',
            '“Goed idee. Zet het maar even op de lijst.”',
          ],
          answer: '“Ja, en dan beginnen we bij de ingang, met een paar.”',
          why: 'Met “ja, en” denk je mee, en praat hij verder over zijn planten. Wie ze water geeft is een goede vraag, maar stel je die als eerste, dan moet hij zijn idee meteen verdedigen. “Zet het op de lijst” sluit het gesprek af.',
        },
      ],
      parts: [
        {
          id: 'but',
          title: 'Wat “ja, maar” doet',
          teach: [
            'Corrie staat aan de vullijn van een ijsfabriek. “Kunnen de ploegen niet om de beurt de smaak van de maand bedenken?” Jij zegt: “Ja, maar dan krijg je dropijs.”\n\nZij hoort: nee. De rest van het gesprek gaat over drop, of het is voorbij.\n\nIn “Eerst erkennen, dan jouw kijk” ging het om een mening die jij anders ziet. Hier ben je het niet oneens. Je hebt alleen meteen een beer op de weg gezien.',
          ],
          why: [
            'Uit de praktijk: wie drie keer “ja, maar” heeft gehoord, brengt het vierde idee naar de kantine in plaats van naar jou.',
          ],
          ask: ['r0'],
        },
        {
          id: 'and',
          model: { id: 'speak.talk.yesand.and', after: 0 },
          title: 'Ja, en',
          teach: [
            '“Ja, en” heeft twee helften. Met “ja” neem je haar idee serieus. Met “en” komt er iets van jou bij: een eerste stap, een persoon, een voorbeeld.\n\n“Ja, en de nachtploeg mag beginnen, die proeft toch al alles.”\n\nDat toevoegen heet aanvullen. Alleen “ja, leuk” is te weinig: dan moet zij het weer alleen dragen. Eén ding erbij is genoeg. Vijf dingen, en het is jouw plan geworden.',
          ],
          why: [
            '“Ja, en” komt uit het improvisatietheater. Wie het eerst zei, is niet duidelijk. Volgens de auteur Jeffrey Sweet vat het een uitgangspunt van theaterdocent Viola Spolin samen: ontken nooit de werkelijkheid van de ander.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Corrie: “We kunnen op de open dag een ijskar bij de poort zetten.”\n\nJe eerste gedachte: wie gaat daar de hele dag staan?\n\nWat je zegt: “Ja, en dan kan de vullijn er laten zien welke smaken ze die week draaien.”\n\nCorrie: “En de kinderen mogen kiezen.”\n\nPas later vraag je: “Wie zouden we bij de kar kunnen zetten?” Dat is nu een vraag over iets wat jullie samen maken. Ze noemt er twee.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'mean',
          title: 'Serieus nemen is geen toezegging',
          teach: [
            '“Ja, en” betekent: ik neem je idee serieus. Het betekent niet: ik ben het ermee eens, of: we gaan het doen.\n\nMerk je dat Corrie al aan het bestellen slaat, zeg het dan: “Ik denk graag mee. Of het kan, weet ik nog niet.”\n\nHeb je echt een bezwaar, verstop het dan niet achter een “en”. En kan het idee iemand pijn doen, dan zeg je dat direct, zonder “ja” ervoor.',
          ],
          why: [
            'Een “ja” dat jij niet meent, merkt zij later. Dan is ook je volgende “ja” minder waard.',
          ],
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Drie ideeën op een rij',
          teach: [
            'Nu een ronde Ja, en. Je hoort drie ideeën, soms vreemde. Begin elk antwoord met “Ja, en” en voeg één ding toe: een stap, een persoon of een voorbeeld.\n\nJe hoeft het idee niet goed te vinden. Je oefent alleen dat er iets bij komt voordat je oordeelt.',
          ],
          why: [
            'Je krijgt vijftien seconden. Dat is kort genoeg om niet eerst alle bezwaren te verzamelen.',
          ],
          drill: { id: 'yesAnd', promptId: 'yesAnd:y15' },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Op het werk',
          teach: [
            'Nu met een idee van het werk. Corrie stelt voor om gezinnen van collega’s op een middag nieuwe smaken te laten proeven.\n\nJe hebt twintig seconden. Zeg “ja”, noem wat je eraan serieus neemt, en voeg met “en” één ding toe. Beloof niet dat het doorgaat.',
          ],
          why: [
            'Op het werk is de verleiding groot om meteen te zeggen wat het kost. Dat mag, straks.',
          ],
          voice: {
            kind: 'free',
            text: 'Idee van Corrie: een middag waarop de gezinnen van collega’s nieuwe smaken komen proeven.',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je kunt horen als je “en” goed valt: “O, en dan kunnen we ook nog…”',
      recall: [
        {
          q: 'Een operator zegt: “Laten we bij de wissel van smaak een bel luiden.” Jij denkt: in die herrie hoort niemand een bel. Wat doet “ja, maar een bel hoor je hier niet” met het gesprek?',
          hint: 'Wat blijft er na die zin over om over te praten?',
          options: [
            'Hij weet nu wat er mis is en komt met een beter plan',
            'Hij hoort dat je meedenkt, dus hij praat gewoon door',
            'Het idee ligt even stil tot jullie de herrie hebben gemeten',
            'Het gaat over de herrie, en niet over wat hij wilde bereiken',
          ],
          answer: 'Het gaat over de herrie, en niet over wat hij wilde bereiken',
          why: 'Waarom hij een bel wilde, heb je nog niet gehoord. Misschien ging het om een seintje, en dat kan ook met een lamp. Soms komt iemand met iets beters, maar na een “maar” gaat hij vaker zijn bel verdedigen.',
        },
        {
          q: 'Een collega zegt: “Zullen we nieuwe mensen een maatje geven?” Jij vindt het wat. Welk antwoord vult zijn idee aan?',
          hint: 'In welke zin staat iets wat er nog niet was?',
          options: [
            '“Ja, een maatje. Dat is echt een hartstikke goed idee.”',
            '“Ja, en zo’n maatje kost wel flink wat uren per week.”',
            '“Ja, en het maatje eet de eerste week met ze mee.”',
            '“Ja, en wij redden het vroeger zonder maatje.”',
          ],
          answer: '“Ja, en het maatje eet de eerste week met ze mee.”',
          why: 'Hier komt iets bij waar hij op verder kan. De uren zijn een eerlijk punt, maar na “en” is het nog steeds een rem. Alleen juichen voegt niets toe.',
        },
        {
          q: 'Corrie zegt: “We kunnen de proefbekers met naam van de ploeg bedrukken.” De vijf reacties beginnen met “ja, en”. Welke bouwen ook echt verder op haar idee? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kijk bij elke zin wat er na “en” gebeurt met haar idee.',
          options: [
            '“Ja, en dan stemt de kantine op de beste beker.”',
            '“Ja, en wie gaat dat bedrukken dan betalen?”',
            '“Ja, en de eerste proef doen we met de nachtploeg.”',
            '“Ja, en eigenlijk vind ik stickers veel handiger.”',
            '“Ja, en de ploeg kiest zelf de kleur.”',
          ],
          answers: [
            '“Ja, en dan stemt de kantine op de beste beker.”',
            '“Ja, en de eerste proef doen we met de nachtploeg.”',
            '“Ja, en de ploeg kiest zelf de kleur.”',
          ],
          why: 'Een stem, een proef en een kleur bouwen verder op de beker. De vraag wie betaalt is terecht, maar remt. Stickers zijn een ander idee, met “ja, en” ervoor. Zelden had een proefbekertje zo’n toekomst.',
        },
        {
          q: 'Na jouw “ja, en” zegt Corrie blij: “Mooi, dan vertel ik de ploeg dat het doorgaat.” Jij gaat daar niet over. Je wilt eerlijk zijn, en ze mag haar plezier in het idee houden. Wat zeg je?',
          hint: 'Wat heb je wel gezegd, en wat niet?',
          options: [
            '“Ja, en zeg er vooral bij dat ze zelf mogen kiezen.”',
            '“Ho, ik zei ja om je enthousiasme, niet om het plan.”',
            '“Wacht nog even. Ik denk graag mee, maar de chef beslist.”',
            '“Vertel het maar, dan zien we later wel of het lukt.”',
          ],
          answer: '“Wacht nog even. Ik denk graag mee, maar de chef beslist.”',
          why: 'Je houdt je interesse vast en zegt eerlijk wat je niet kunt geven. Met “ik zei ja om je enthousiasme” neem je haar idee alsnog terug. Laten lopen lijkt aardig, tot de ploeg erop rekent.',
        },
        {
          q: 'Een collega wil het weekoverleg voortaan staand op de trap houden, want dan duurt het minder lang. Je doet mee met “ja, en” en bouwt verder op zijn idee. Welke zin doet dat goed?',
          hint: 'Van wie is het idee na elke zin?',
          options: [
            '“Ja, en dat lijkt me echt een heel leuk idee.”',
            '“Ja, en wie aan het woord is, staat een tree hoger.”',
            '“Ja, en dan houden we het op dinsdag, buiten, met koffie.”',
            '“Ja, en wie neemt er dan intussen de telefoon op?”',
          ],
          answer: '“Ja, en wie aan het woord is, staat een tree hoger.”',
          why: 'Die tree is één ding erbij, en het blijft zijn trap. Dinsdag, buiten, koffie: dan is het jouw plan geworden. “Heel leuk” voegt niets toe, en de telefoon is een rem met “ja, en” ervoor.',
        },
        {
          q: 'Een monteur stelt voor: “Laten we de afscherming van de vulmachine eraf laten, dan zijn we elke dag een half uur eerder klaar met schoonmaken.” Wat zeg je?',
          hint: 'Wat kan er gebeuren als dit idee groter wordt?',
          options: [
            '“Ja, en dan hangen we er een duidelijk waarschuwingsbord bij.”',
            '“Ja, en dan proberen we het eerst een week op één lijn.”',
            '“Goed punt, dat half uur. Ik neem het mee naar het overleg.”',
            '“Nee, die kap blijft. Hoe winnen we dat half uur wel?”',
          ],
          answer: '“Nee, die kap blijft. Hoe winnen we dat half uur wel?”',
          why: 'Zonder kap kan iemand met zijn hand in de machine komen. Dat is gevaarlijk, dus je zegt nee, direct. Een bord of een proefweek houdt geen hand tegen. Met “ik neem het mee” haalt iemand de kap er morgen misschien al af. Zijn doel, sneller schoonmaken, neem je wel mee.',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
        },
      ],
      practice: [
        {
          q: 'Je nichtje van vijf zegt: “Wij nemen een draak als huisdier.” Met welke zin neem je haar serieus zonder een draak te beloven?',
          hint: 'Welke zin speelt mee en zegt nog niets toe?',
          options: [
            '“Draken bestaan niet, lieverd, dat weet je toch?”',
            '“Ja, en waar slaapt hij? Ik teken alvast zijn bed.”',
            '“Ja, en zaterdag gaan we er samen een ophalen.”',
            '“Ja, maar van mama mag er niet eens een konijn.”',
          ],
          answer: '“Ja, en waar slaapt hij? Ik teken alvast zijn bed.”',
          why: 'Een bed tekenen kost een stift. Een draak ophalen is een belofte waar je zaterdag op wordt aangesproken. En het konijn van mama bewaar je voor later.',
        },
        {
          q: 'Een collega stelt een weekafsluiting met muziek voor. Zet je reactie in de goede volgorde.',
          kind: 'order',
          hint: 'Wat komt er na “ja”, en wat pas later?',
          items: [
            '“Ja, muziek op vrijdag, daar wordt de week beter van.”',
            '“En de dagploeg mag het eerste nummer kiezen.”',
            '“Hoe we dat bij de machines hoorbaar krijgen, zoeken we nog uit.”',
          ],
          why: 'Eerst het serieus nemen, dan iets erbij, en de praktische vraag komt later als iets van jullie samen.',
        },
      ],
      situation: {
        scene: 'De ijsfabriek, koffiepauze. De heftruckchauffeur zegt: “Kunnen we de vriescel niet indelen op kleur? Dan hoef ik niet te zoeken.” Jij weet niet of dat past bij de regels voor de cel.',
        ask: 'Wat zeg je, in twee zinnen?',
        model: '“Ja, en we zouden kunnen beginnen met de smaken die je het vaakst moet halen. Of het mag van de regels voor de cel, weet ik nog niet, dat vraag ik na.”',
        rubric: [
          'Je nam zijn idee serieus voordat je iets over de regels zei',
          'Je voegde één ding van jezelf toe',
          'Je beloofde niet dat het doorgaat',
        ],
      },
      sayIt: 'Kies een idee dat je deze week hoorde. Zeg hardop: “Ja, en…” met één ding erbij.',
      terms: [
        { term: 'ja, en', def: 'Een begin dat het idee van de ander serieus neemt en er iets aan toevoegt. Het is geen toezegging.' },
        { term: 'aanvullen', def: 'Een stap, persoon of voorbeeld bij zijn idee zetten, zodat het verder kan.' },
      ],
    },
    {
      id: 'speak.talk.build',
      gist: 'Zoek het bruikbare deel van een idee, zeg het, vul aan, en noem het probleem daarna als vraag voor jullie samen.',
      title: 'Voortbouwen op een idee van de vloer',
      pre: [
        {
          q: 'Een medewerker stelt iets voor dat in deze vorm niet kan. Jij wilt dat hij volgende keer weer komt. Waar begin je mee?',
          hint: 'Wat wilde hij eigenlijk oplossen?',
          options: [
            'Met de reden waarom het in deze vorm niet gaat lukken',
            'Met een dankwoord en de belofte dat je ernaar kijkt',
            'Met een beter plan dat hetzelfde doet, maar dan slimmer',
            'Met het deel van zijn idee waar je iets aan hebt',
          ],
          answer: 'Met het deel van zijn idee waar je iets aan hebt',
          why: 'In een idee dat niet kan, zit vaak iets wat wel klopt. Noem je dat eerst, dan merkt hij dat meedenken zin heeft. Begin je met waarom het niet kan, dan onthoudt hij vooral dat. De reden vertel je daarna, eerlijk.',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
        },
      ],
      parts: [
        {
          id: 'useful',
          title: 'Zoek het bruikbare deel',
          teach: [
            'Hugo is beheerder van een camping in een keten. “Laat gasten zelf inchecken met een code bij de slagboom.”\n\nJij denkt aan gasten zonder telefoon. Leg die gedachte even weg. Vraag je af: wat wil hij bereiken? Geen rij bij de balie op vrijdag.\n\nDat is het bruikbare deel. Zeg het hardop: “Die vrijdagrij kwijt, daar ben ik voor.” Dan weet hij dat je het snapt, ook als de code straks sneuvelt.',
          ],
          why: [
            'Een idee is een oplossing voor iets. Ken je dat iets, dan kun je het ook op een andere manier halen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'add',
          title: 'Zet er iets bij',
          teach: [
            'Nu “ja, en”: je neemt het idee serieus en doet er iets van jezelf bij, zonder al te beloven dat het gebeurt.\n\n“Ja, en de code kan meteen laten zien waar hun plek is.”\n\nKies iets wat aan zijn doel hangt. Een toevoeging die nergens aan raakt, zoals een vlaggetje bij de slagboom, klinkt als beleefd meepraten.',
          ],
          why: [
            'Pas na je toevoeging merkt Hugo dat je er echt over denkt. Dan kan hij het probleem straks van je hebben.',
          ],
          ask: ['r1'],
        },
        {
          id: 'problem',
          model: { id: 'speak.talk.build.problem', after: 0 },
          title: 'Dan het probleem, als vraag',
          teach: [
            'Nu mag het probleem. Zeg het als iets wat jullie samen moeten oplossen: “Een deel van de gasten heeft geen telefoon bij de hand. Hoe doen we het met hen?”\n\nDat heet samen oplossen. Vraag het echt: hij kent de camping beter dan jij.\n\n“Heb je daar wel over nagedacht?” is geen vraag maar een oordeel met een vraagteken.',
          ],
          why: [
            'Hij staat elke vrijdag aan die balie. Grote kans dat hij de gasten zonder telefoon al kent en er iets voor weet.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Hugo: “Zet de afvalbakken bij elk veld, dan loopt niemand meer door de hele camping.”\n\nJe eerste gedachte: wie leegt die allemaal?\n\nWat je zegt: “Minder rondlopen met vuilniszakken, dat wil ik ook. Ja, en op het verste veld zouden we kunnen beginnen.”\n\n“Daar klagen ze het meest.”\n\n“Dan is er nog het legen. Hoe krijgen we dat rond met jouw twee mensen?”\n\nHugo denkt even. “Om de dag, met de kar die toch al langs het sanitair gaat.”',
          },
          ask: ['r2'],
        },
        {
          id: 'honest',
          title: 'Zeg eerlijk als het niet kan',
          teach: [
            'Soms kan het niet. Het boekingssysteem ligt tot volgend jaar vast, door het hoofdkantoor. Zeg dat, met de reden: “Zelf inchecken lukt dit seizoen niet, het systeem zit vast. Die rij wil ik wel aanpakken. Wat kan er zonder systeem?”\n\nZeg niet “ik neem het mee” als je weet dat er niets gebeurt. En kan het idee iemand pijn doen, dan komt dat als eerste, zonder aanloop.',
          ],
          why: [
            'Een nee met reden kan hij gebruiken voor zijn volgende idee. Op een “ik neem het mee” blijft hij wachten.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Hugo heeft iets bedacht',
          teach: [
            'Nu hardop. Hugo komt bij je met zijn idee. Laat de eerste zin horen en antwoord: wat neem je eraan mee, en wat zet je erbij?\n\nDaarna praat hij verder. Luister wat er nu blijkt te knellen, en bouw daarop. Beloof niets waar je niet over gaat.',
          ],
          why: [
            'Vaak komt de echte reden pas in de tweede zin. Daar zit je beste toevoeging.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Ik heb iets bedacht. Gasten vinken bij vertrek zelf op een lijstje af of hun huisje heel is. Dan hoeven wij zaterdag niet overal langs.',
              'Ja, misschien. Al vind ik dat rondje niet erg. Ik hoor alleen pas om drie uur wat er kapot is, en dan staan de volgende gasten er al.',
            ],
            earFirst: true,
            after: 'Bruikbaar aan zijn idee: gasten melden zelf wat er kapot is. Daarna wat hem echt dwarszit: niet het rondje, maar dat hij het pas om drie uur hoort.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['hisWord', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat een beheerder kan zeggen na een goed gesprek: “Als jij die telefoons regelt, heb ik er nog een.”',
      recall: [
        {
          q: 'Een receptionist zegt: “Geef elke gast een plattegrond op papier, dan bellen ze niet meer waar de winkel is.” Haar plan hoef je niet over te nemen, maar haar doel is bruikbaar. Wat is dat doel?',
          hint: 'Haal het papier uit haar zin. Wat wil ze nog steeds?',
          options: [
            'Dat gasten de weg vinden zonder haar te bellen',
            'Dat de gasten iets op papier in handen krijgen',
            'Dat de winkel voortaan beter te zien moet zijn',
            'Dat zij minder met de gasten te maken wil hebben',
          ],
          answer: 'Dat gasten de weg vinden zonder haar te bellen',
          why: 'Het papier is haar oplossing, niet haar doel. Een bord bij de ingang doet misschien hetzelfde. Dat zij van gasten af wil, heeft ze niet gezegd.',
        },
        {
          q: 'Een schoonmaker wil de douches op een ander uur poetsen, om niet tussen de gasten te staan. Je doet mee met “ja, en”. Welke aanvulling helpt haar dat doel te halen?',
          hint: 'Wat verandert er na elke zin voor haar?',
          options: [
            '“Ja, en dan nemen we meteen de wc’s mee in dezelfde ronde.”',
            '“Ja, en we schrijven een week op wanneer er niemand staat.”',
            '“Ja, en dan proberen we ook een ander schoonmaakmiddel uit.”',
            '“Ja, en ik hang een bordje op dat de douches schoon zijn.”',
          ],
          answer: '“Ja, en we schrijven een week op wanneer er niemand staat.”',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
          why: 'Na die week kan ze haar uur kiezen. De wc’s, het middel en het bordje zijn nuttig genoeg, maar ze staat nog steeds tussen de gasten te poetsen. Dan praat je beleefd langs haar heen.',
        },
        {
          q: 'Een collega wil een slagboom met een code. Je zei wat je er goed aan vindt en vulde aan. Nu zie je een probleem: als de stroom uitvalt, werkt de code niet. Met welke zin lossen jullie dat samen op?',
          hint: 'Na welke zin kan hij zelf iets bedenken?',
          options: [
            '“Weet je wel zeker dat dit werkt als de stroom een keer uitvalt?”',
            '“Maar bij stroomuitval werkt het niet, dus dat wordt lastig.”',
            '“Ik regel zelf wel iets voor bij stroomuitval, laat maar.”',
            '“Eén ding: zonder stroom komt niemand erin. Hoe vangen we dat op?”',
          ],
          answer: '“Eén ding: zonder stroom komt niemand erin. Hoe vangen we dat op?”',
          why: 'Het probleem ligt op tafel en hij mag meedenken. “Weet je wel zeker” is een oordeel met een vraagteken. Zelf oplossen maakt van zijn idee jouw klus.',
        },
        {
          q: 'Je werkt op een camping. Een medewerker wil bij elk veld een vuurplaats, voor de sfeer. De gemeente heeft open vuur deze zomer verboden. Wat zeg je?',
          hint: 'Wat kan hij doen met elk van deze antwoorden?',
          options: [
            '“Mooi idee. Ik leg het boven neer, en dan horen we het wel.”',
            '“Kan niet, de gemeente heeft open vuur verboden. Jammer.”',
            '“Vuur mag niet van de gemeente. Hoe krijgen we die sfeer wel?”',
            '“Leuk! Dan noemen we het een barbecueplek, dat mag vast wel.”',
          ],
          answer: '“Vuur mag niet van de gemeente. Hoe krijgen we die sfeer wel?”',
          why: 'Hij weet waarom het niet kan, en zijn wens blijft op tafel. “Kan niet, jammer” is eerlijk, maar daar houdt het gesprek op. “Ik leg het boven neer” laat hem wachten op iets wat niet komt. En een andere naam maakt het vuur niet minder gevaarlijk.',
        },
        {
          q: 'Iemand wil een gaskachel in de tent van de kampwinkel zetten voor de kou. Dat kan koolmonoxide geven en mensen ziek maken. Wat doe je eerst?',
          hint: 'Kan dit wachten tot na het compliment?',
          options: [
            'Je noemt eerst dat warmte in de winkel een goed punt is',
            'Je zegt meteen dat die kachel niet kan en waarom niet',
            'Je vult aan met een tweede kachel voor bij de kassa',
            'Je vraagt hoe koud het er op een gemiddelde avond wordt',
          ],
          answer: 'Je zegt meteen dat die kachel niet kan en waarom niet',
          why: 'Bij gevaar komt het probleem als eerste, zonder aanloop. Daarna kun je best praten over warmte in de winkel.',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
        },
        {
          q: 'Een receptionist stelde voor later open te gaan. Na je “ja, en” zegt ze: “Dat ook. Maar eigenlijk wil ik één keer per dag eten zonder balie.” Welk antwoord bouwt daarop?',
          hint: 'Wat is haar doel nu, en waar ging haar eerste voorstel over?',
          options: [
            '“Een rustige pauze dus. Wie kan de balie dan een half uur doen?”',
            '“Als we later opengaan, heb je in de ochtend tijd om te eten.”',
            '“Eten aan de balie mag best, niemand die daar moeilijk over doet.”',
            '“Ik dacht dat je later open wilde. Wat wil je nu?”',
          ],
          answer: '“Een rustige pauze dus. Wie kan de balie dan een half uur doen?”',
          why: 'Je geeft haar nieuwe doel terug en bouwt daarop voort. Met later opengaan houd je vast aan haar eerste voorstel. Eten achter de balie is precies wat ze niet meer wil.',
        },
      ],
      practice: [
        {
          q: 'Je vader wil met kerst voor veertien mensen zelf pasta draaien. Zet je reactie in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet hij horen voordat je over de klok begint?',
          items: [
            '“Verse pasta aan tafel, dat lijkt me feest.”',
            '“Ja, en de kinderen mogen aan de molen draaien.”',
            '“Alleen is het veertien borden. Hoe krijgen we dat warm op tafel?”',
          ],
          why: 'Eerst wat goed is, dan iets erbij, dan de veertien borden als vraag voor jullie allebei. Anders is het een lasagne van de supermarkt en een beledigde vader.',
        },
        {
          q: 'Een collega wil dat bezoekers zich voortaan met hun telefoon aanmelden, zodat ze minder lang wachten bij de balie. Jij praat erover mee. Wat doe je met elk van deze zinnen?',
          kind: 'match',
          hint: 'Zoek eerst de zin die iets bij het idee zet.',
          pairs: [
            ['“Minder wachten bij de balie, daar ben ik voor.”', 'Je noemt wat er goed is aan zijn idee'],
            ['“Ja, en we kunnen op de drukke dagen beginnen.”', 'Je voegt iets toe aan zijn idee'],
            ['“Hoe doen we het met wie geen telefoon heeft?”', 'Je noemt een probleem, als vraag'],
            ['“Dit seizoen lukt het niet, het systeem ligt vast.”', 'Je zegt eerlijk dat het nu niet kan'],
          ],
          why: 'Met “daar ben ik voor” steun je wat hij wil bereiken. “Ja, en” voegt iets toe. Stel je een probleem als vraag, dan kan hij meedenken over een oplossing. En als het echt niet kan, zeg je dat gewoon, met de reden erbij.',
        },
      ],
      situation: {
        scene: 'De campingkantine. Een medewerker zegt: “Zet de ijsvriezer buiten bij het zwembad, dan verkopen we veel meer.” Jij weet dat er buiten geen stopcontact is.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: '“Meer verkopen bij het zwembad, daar zie ik wat in. Ja, en we kunnen op warme dagen beginnen. Alleen is daar geen stopcontact, hoe krijgen we stroom bij de vriezer?”',
        rubric: [
          'Je noemde eerst wat er aan zijn idee bruikbaar is',
          'Je voegde iets toe dat bij zijn doel hoort',
          'Het probleem kwam daarna, als vraag voor jullie samen',
        ],
      },
      sayIt: 'Denk aan een idee dat je laatst snel afdeed. Zeg hardop wat er bruikbaar aan was.',
      terms: [
        { term: 'bruikbare deel', def: 'Wat iemand met zijn idee wil bereiken, ook als zijn manier niet kan.' },
        { term: 'samen oplossen', def: 'Het probleem noemen als vraag aan jullie allebei, niet als oordeel over zijn idee.' },
      ],
    },
    {
      id: 'speak.talk.cool',
      gist: 'Kies wat deze minuut nodig heeft: vertragen, teruggeven wat je hoort, het gezamenlijke belang of schorsen, en stop bij dreiging of gevaar.',
      title: 'De spanning laten zakken',
      pre: [
        {
          q: 'In jouw overleg beginnen twee collega’s sneller en harder door elkaar te praten. Niemand maakt een zin af. Wat doe jij als eerste?',
          hint: 'Wat moet er terug zijn voordat iemand iets kan horen?',
          options: [
            'Je roept dat ze allebei rustig moeten doen',
            'Je kiest wie er gelijk heeft en zegt dat',
            'Je wacht tot een van de twee vanzelf stilvalt',
            'Je praat zelf langzamer en vraagt om de beurt',
          ],
          answer: 'Je praat zelf langzamer en vraagt om de beurt',
          why: 'Praat jij langzamer, dan gaan anderen vaak vanzelf mee. En om de beurt kunnen ze elkaar weer verstaan. “Rustig” roepen voegt een derde harde stem toe. Kies je een winnaar, dan luistert de ander niet meer.',
        },
      ],
      parts: [
        {
          id: 'slow',
          title: 'Eerst het tempo',
          teach: [
            'Erik en Saskia leiden elk een afdeling. Ze willen allebei dezelfde vergaderkamer, elke maandag, een heel jaar. Jij zit het overleg voor. Ze praten door elkaar.\n\nWord niet harder. Praat trager en lager dan zij, en geef de beurt: “Saskia, maak je zin af. Erik, daarna jij.”\n\nZeg niet “nu even rustig”. Uit de praktijk: dat klinkt als een tik op de vingers.',
          ],
          why: [
            'Net als bij “Ik maak mijn zin even af”: een gewone zin op gewone toon. Wie harder praat om erbovenuit te komen, doet mee.',
          ],
          ask: ['r0'],
        },
        {
          id: 'name',
          title: 'Geef terug wat je hoort',
          teach: [
            'Zeg in gewone woorden wat je van allebei hoort, ook wat het met ze doet: dat is het gevoel teruggeven. “Erik, jij voelt je overvallen, zo te horen. Saskia, jij wilt weten waar je aan toe bent. Klopt dat?”\n\nHerhaal de scherpe woorden niet. Zegt Erik “achterbaks”, dan laat je dat woord liggen. Anders klinkt het nu ook uit jouw mond.',
          ],
          why: [
            'Hetzelfde als bij een vraag met een aanname: noem het ding, niet het geladen woord. En één kant teruggeven en de andere vergeten is partij kiezen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'aim',
          title: 'Wat ze allebei willen',
          teach: [
            'Zoek onder de ruzie het gezamenlijk belang: iets wat ze allebei willen. “Volgens mij willen jullie allebei niet elke week opnieuw hierover praten. Toch?”\n\nVraag het, verklaar het niet. Zegt Erik nee, dan had je het mis en vraag je wat het bij hem wel is.\n\nHet werkt alleen als het waar is. “We willen allemaal het beste voor het bedrijf” zegt niets.',
          ],
          why: [
            'Onder een standpunt, die kamer voor mij, zit een zorg of een wens. Daarover valt vaak wel te praten.',
          ],
          ask: ['r2'],
        },
        {
          id: 'break',
          title: 'Soms: schorsen',
          teach: [
            'Gaat het voor de derde keer rond, wordt het persoonlijk, of komt er niets nieuws, dan is doorpraten zonde. Schorsen is het overleg stilleggen met een afspraak: “We stoppen tien minuten. Om kwart voor gaan we verder, en ieder neemt mee wat er maandag per se nodig is.”\n\nNoem de tijd en de opdracht. Een pauze zonder die twee voelt als weglopen.',
          ],
          why: [
            'Uit de praktijk: tien minuten en een kop koffie doen soms meer dan een uur goede argumenten.',
          ],
          ask: ['r3'],
        },
        {
          id: 'stop',
          model: { id: 'speak.talk.cool.stop', after: 0 },
          title: 'Waar kalmeren stopt',
          teach: [
            'Dreigt iemand, of kan iemand gewond raken, dan ga je niet bemiddelen. Stop het overleg, ga niet zelf tussen ze in staan, en haal direct de leidinggevende op de vloer. Is er direct gevaar, bel 112.\n\nIs iemand gepest of lastiggevallen, dan is dat geen ruzie om te sussen: de vertrouwenspersoon, of HR.',
          ],
          why: [
            'Jouw zinnen zijn bedoeld voor een verhit gesprek. Ze zijn er niet om iemand te beschermen tegen een klap.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Erik en Saskia zijn een kwartier bezig. Saskia zegt voor de derde keer dat haar ploeg de kamer nodig heeft. Erik zegt: “Jij regelt altijd alles achter mijn rug.” Een ander lid van het overleg kijkt op zijn telefoon.',
            ask: 'Wat heeft deze minuut nodig, en wat zeg je?',
            reveal: 'Het gaat rond en het wordt persoonlijk: schorsen.\n\n“We stoppen even. Om half elf verder. Neem allebei mee welke dagen je de kamer echt nodig hebt.”\n\nNiemand dreigt, niemand loopt gevaar, dus je belt niemand. Erik loop je na: “Dat ‘achter mijn rug’, daar wil ik straks met je over praten.”\n\nWat je niet deed: zeggen wie er gelijk heeft.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Twee om de beurt',
          teach: [
            'Nu hardop. Jij zit het overleg voor. Je hoort Erik, dan Saskia, dan Erik weer. Na elke zin antwoord je.\n\nKies steeds wat deze minuut nodig heeft: vertragen, teruggeven, het gezamenlijke belang of schorsen. Eén van de vier is genoeg.',
          ],
          why: [
            'De laatste zin is een aanbod om op te geven. Ga er niet te snel op in.',
          ],
          voice: {
            kind: 'reply',
            text: 'Jij zit voor. Erik en Saskia willen allebei dezelfde vergaderkamer, elke maandagochtend, een heel jaar.',
            lines: [
              'Erik: Drie maandagen stonden wij in de gang. En jij zet die kamer gewoon voor een heel jaar vast.',
              'Saskia: Ja, gewoon. Bij jou zit er voor tien uur niemand. Moet mijn ploeg daarop wachten?',
              'Erik: Dus nu ligt het aan mijn mensen? Weet je wat, neem die kamer maar. Ik zeg al niks meer.',
            ],
            after: 'Erik: drie maandagen in de gang, en nu ligt de kamer voor een jaar vast. Saskia: haar ploeg wil niet wachten op een lege kamer. Erik weer: hij voelt zijn mensen aangevallen, en haakt af.',
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'calmPace', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat iemand na een schorsing kan zeggen: “Oké. Eigenlijk heb ik alleen de ochtend nodig.”',
      recall: [
        {
          q: 'Twee planners praten door elkaar over wie de enige bestelauto krijgt. Jij zit erbij als voorzitter. Met welke zin vertraag je het gesprek?',
          hint: 'Welke zin kun je zeggen op een lagere toon dan zij, zonder partij te kiezen?',
          options: [
            '“Ik hoor twee goede punten, laten we ze allebei vasthouden.”',
            '“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”',
            '“Rutger heeft de auto vorige week ook al gehad, toch?”',
            '“Laten we stemmen, dan is het meteen beslist.”',
          ],
          answer: '“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”',
          why: 'Zo praat er één tegelijk en wordt niemand op zijn kop gegeven. Twee punten prijzen is aardig, maar niemand weet wie er nu praat. Stemmen over een auto kan later, als je weet waarvoor die nodig is.',
        },
        {
          q: 'Saskia zegt fel: “Jij pakt die kamer alsof hij van jou is!” Welke zinnen geven terug wat je hoort zonder het scherpe woord over te nemen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke woorden van haar laten de zinnen liggen?',
          options: [
            '“Jij vindt dus dat Erik die kamer inpikt, klopt dat?”',
            '“Je wilt een eerlijke kans op die kamer. Klopt dat?”',
            '“Dat valt wel mee, die kamer is niet van hem.”',
            '“Het zit je hoog dat je erbuiten valt, zo te horen.”',
            '“Erik, wat vind jij ervan dat ze zoiets zegt?”',
          ],
          answers: [
            '“Je wilt een eerlijke kans op die kamer. Klopt dat?”',
            '“Het zit je hoog dat je erbuiten valt, zo te horen.”',
          ],
          why: 'Deze twee houden haar punt en haar gevoel vast en laten de beschuldiging liggen. “Inpikt” zet jouw stem onder haar verwijt. Ontkennen kiest partij.',
        },
        {
          q: 'Een inkoper en een verkoper ruziën over een levertijd die aan de klant is beloofd. Welke zin zoekt het gezamenlijk belang, zonder het te verzinnen?',
          hint: 'Kun je bij de zin nee zeggen, en heeft de zin inhoud?',
          options: [
            '“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”',
            '“Jullie willen toch allebei gewoon dat dit goed gaat?”',
            '“Jullie willen in wezen hetzelfde, dat weet ik wel zeker.”',
            '“Belangrijk is dat we als één team naar buiten gaan.”',
          ],
          answer: '“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”',
          why: 'Een concrete wens, als vraag, en ze kunnen nee zeggen. Dat het goed gaat wil iedereen, dus daar verandert niets door. Zeker weten dat ze hetzelfde willen, is gokken.',
        },
        {
          q: 'Erik en Saskia ruziën over wie welke dagen vrij krijgt. Ze zeggen voor de derde keer hetzelfde en het wordt persoonlijk. Met welke zin schors je het overleg het best?',
          hint: 'Wat moet iemand weten om na de pauze verder te kunnen?',
          options: [
            '“Zo gaat het niet, we houden ermee op en zien elkaar wel.”',
            '“Laten we even koffie halen, dan kijken we daarna wel.”',
            '“We gaan nog vijf minuten door, dan beslis ik het zelf.”',
            '“Tien minuten pauze. Om elf uur verder, met je lijstje dagen.”',
          ],
          answer: '“Tien minuten pauze. Om elf uur verder, met je lijstje dagen.”',
          why: 'De tijd en de opdracht staan erin. Koffie zonder afspraak loopt vaak uit op niets. Met “we zien elkaar wel” hoeft niemand iets mee te nemen.',
        },
        {
          q: 'Tijdens het overleg zegt de ene collega tegen de andere: “Als je dit doorzet, wacht ik je vanavond op de parkeerplaats op.” Wat doe je?',
          hint: 'Is dit nog een verhit gesprek?',
          options: [
            'Je vertraagt het tempo en geeft terug dat hij boos klinkt',
            'Je zoekt wat ze allebei willen en vraagt of dat klopt',
            'Je stopt het overleg en meldt het direct bij de leidinggevende',
            'Je schorst het overleg en spreekt hem daarna in je eentje aan',
          ],
          answer: 'Je stopt het overleg en meldt het direct bij de leidinggevende',
          why: 'Dit is een dreiging, en dan is kalmeren niet meer jouw taak. Na een pauze van tien minuten staat de ander nog steeds op dezelfde parkeerplaats.',
        },
        {
          q: 'Twee planners ruziën over het rooster. Ruben zegt: “Prima, maak jij het maar, ik bemoei me er niet meer mee.” Zijn collega wil al ja zeggen. Wat is de beste zin om tot een rooster voor allebei te komen?',
          kind: 'best',
          hint: 'Heeft Ruben iets opgelost, of is hij gestopt?',
          options: [
            '“Mooi, dat lost het op. Dan maakt Iris het rooster voortaan.”',
            '“Ruben, dat klinkt niet als een ja. Wat moet er voor jou in staan?”',
            '“We stoppen hier even. Om twee uur verder, ieder met zijn wensen.”',
            '“Kom op Ruben, nog vijf minuten, dan zijn we eruit.”',
          ],
          answer: '“Ruben, dat klinkt niet als een ja. Wat moet er voor jou in staan?”',
          close: '“We stoppen hier even. Om twee uur verder, ieder met zijn wensen.”',
          why: 'Hij haakt af met zijn zorg nog open, dus vraag eerst wat hij nodig heeft. Schorsen is goed als het daarna weer rondgaat. “Mooi” neemt opgeven als akkoord, en na “nog vijf minuten” weet je nog steeds niet wat hem dwarszit.',
        },
      ],
      practice: [
        {
          q: 'Je leidt een overleg waarin twee collega’s steeds feller worden. Wat doe je op elk van deze vier momenten?',
          kind: 'match',
          hint: 'Praten ze door elkaar, herhaalt het zich, of kan er iemand gewond raken?',
          pairs: [
            ['Ze praten door elkaar en niemand maakt een zin af', 'Zelf trager praten en om de beurt laten praten'],
            ['Een van de twee zegt: “Niemand luistert naar mij”', 'In je eigen woorden herhalen wat diegene zegt'],
            ['Ze zeggen voor de derde keer hetzelfde, en het wordt persoonlijk', 'Een pauze geven, met een tijd en een opdracht'],
            ['Iemand tilt een stoel op en dreigt ermee', 'Stoppen en direct de leidinggevende halen'],
          ],
          why: 'Praten ze door elkaar, dan helpt een beurt. Voelt iemand zich niet gehoord, dan laat je merken dat jij wel luistert. Draait het in een kring, dan helpt alleen afstand. En dreigt iemand met geweld, dan is het gesprek voorbij en gaat veiligheid voor.',
        },
        {
          q: 'Je rijdt naar je vakantie. Op de achterbank ruziën twee kinderen over het raam. Na vijf minuten gaat het over wie er vorig jaar begon, en ze schreeuwen door jou heen. Je wilt dat de ruzie echt stopt. Wat zeg je?',
          hint: 'Komt er nog iets nieuws uit deze ronde?',
          options: [
            '“Wie begon er vorig jaar eigenlijk? Vertel eens.”',
            '“Bij het volgende tankstation gaan we even stoppen.”',
            '“Als jullie zo doorgaan, gaan we gewoon terug.”',
            '“Jullie willen toch allebei lekker op vakantie?”',
          ],
          answer: '“Bij het volgende tankstation gaan we even stoppen.”',
          why: 'De ruzie gaat allang niet meer over het raam, dus een antwoord lost niets op. Een korte stop haalt ze even uit elkaar. “Lekker op vakantie” is een goede zin als ze weer kunnen luisteren; nu schreeuwen ze eroverheen. En dat je teruggaat, geloven ze toch niet.',
        },
      ],
      situation: {
        scene: 'Een overleg op een uitgeverij. Twee afdelingshoofden willen allebei de enige grote printer op dinsdag. Zij zegt: “Ik heb dit nu drie keer gezegd!” Hij zegt: “En ik luister nu al drie keer.”',
        ask: 'Wat zeg je, als voorzitter?',
        model: '“Jij hebt het drie keer gezegd en wilt merken dat het aankomt. En jij luistert al drie keer en bent het wachten zat, zo te horen. Klopt dat?”',
        rubric: [
          'Je praatte niet harder dan zij',
          'Je gaf van allebei iets terug, zonder scherpe woorden',
          'Je koos één ding voor deze minuut',
        ],
      },
      sayIt: 'Zeg hardop, langzaam en laag: de zin waarmee jij een overleg zou schorsen, met een tijd en een opdracht.',
      terms: [
        { term: 'gezamenlijk belang', def: 'Iets concreets dat beide kanten willen, gezegd als vraag die ze kunnen ontkennen.' },
        { term: 'schorsen', def: 'Het gesprek stilleggen met een tijd om verder te gaan en iets wat ieder meeneemt.' },
      ],
    },
    {
      id: 'speak.talk.steer',
      gist: 'Weeg of het zijspoor het echte onderwerp is, erken het punt, parkeer het met naam en dag, en noem de vraag van nu.',
      title: 'De groep terugbrengen',
      pre: [
        {
          q: 'Een overleg over verhuiskisten gaat al tien minuten over de nieuwe werkkleding. Die regelt een andere afdeling. De verhuiswagen komt over een uur. Hoe breng je het gesprek terug, zonder dat iemand zich afgekapt voelt?',
          hint: 'Wat hebben ze nodig om de kleding los te laten?',
          options: [
            'Je laat iedereen nog kort zeggen wat hij van de kleding vindt',
            'Je zegt wie de kleding daar navraagt en stelt de vraag van nu',
            'Je belooft dat je de kleding na dit overleg zelf gaat regelen',
            'Je noemt de agenda en vraagt iedereen om bij de kisten te blijven',
          ],
          answer: 'Je zegt wie de kleding daar navraagt en stelt de vraag van nu',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
          why: 'Weten ze wie het punt oppakt, dan kunnen ze het loslaten. Een rondje past als jullie zelf over de kleding gaan en er tijd is. Zelf regelen kun je niet beloven, want dat doet een andere afdeling. En alleen de agenda noemen voelt als afkappen.',
        },
      ],
      parts: [
        {
          id: 'weigh',
          title: 'Eerst wegen',
          teach: [
            'Evelien beheert een museumdepot. Jullie bespreken waar de kisten van de zomertentoonstelling komen. Ze begint over de vochtige hoek achterin.\n\nWeeg eerst: is dit een zijspoor, of het echte onderwerp? Raakt het de vraag van nu, komt het steeds terug, of zwijgt de rest ineens? Dan kan het het ding zijn dat niemand noemt, en kap je het niet af.\n\nKan iemand gewond raken, dan stopt de agenda.',
          ],
          why: [
            'Komen de kisten in die vochtige hoek, dan is de hoek de vraag. Wie haar parkeert, verhuist straks schilderijen naar het verkeerde rek.',
          ],
          ask: ['r0'],
        },
        {
          id: 'honour',
          title: 'Erken het punt',
          teach: [
            'Is het een zijspoor, onderbreek dan zo: eerst zijn naam, wacht op een ademhaling, en praat niet harder.\n\nErken daarna het punt zelf, niet in het algemeen: “Jeroen, die rolpoort die hapert, dat kost je elke dag tijd.” Niet “goed punt, maar”.\n\nWord je zelf onderbroken, dan wil je vooral je eigen zin afmaken. Hier geef je iemand eerst krediet voor wat hij zei, dan pas de grens.',
          ],
          why: [
            'Een erkenning met zijn eigen woorden kost je vijf tellen. Een algemeen “goed punt” hoort hij als: nu kap ik je af.',
          ],
          ask: ['r1'],
        },
        {
          id: 'park',
          title: 'Parkeer met naam en dag',
          teach: [
            'Parkeren is het punt opzij zetten met een afspraak: wie pakt het op en wanneer. “Die rolpoort leg ik donderdag bij facilitair neer, ik kom er vrijdag op terug.”\n\n“We parkeren hem” zonder naam en dag is weggooien met een nettere naam. Schrijf het op waar iedereen het ziet.\n\nBeloof alleen wat je zelf kunt: neem je het mee naar iemand, zeg dan niet dat het geregeld wordt.',
          ],
          why: [
            'Een punt dat nergens staat, komt de volgende week terug. Vaak harder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'question',
          model: { id: 'speak.talk.steer.question', after: 0 },
          title: 'Noem de vraag van nu',
          teach: [
            'Sluit af met de vraag waar het om ging, in één zin: “De vraag nu: welk rek krijgt de grootste kist?” Stel hem aan iemand, dan is er direct een beurt.\n\nZonder die zin blijft er stilte, en de eerste die daarin praat, begint weer over de rolpoort.',
          ],
          why: [
            '“Laten we verder gaan” zegt niet waarheen. Uit de vraag zelf hoort iedereen waar het antwoord over moet gaan.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. De vraag was welke kisten eerst uit de vrachtwagen komen. Na drie minuten praat iedereen over de nieuwe parkeerplekken voor het personeel. Evelien zwijgt en kijkt steeds naar de klimaatmeter aan de muur.',
            ask: 'Wat is hier een zijspoor, en wat zeg je? Wat doe je met Evelien?',
            reveal: 'De parkeerplekken zijn een zijspoor. “Fleur, die parkeerplek is elke ochtend gedoe. Ik zet het dinsdag bij facilitair op de lijst. Nu: welke kist gaat er als eerste uit?”\n\nDaarna kijk je naar Evelien: “Je keek naar de meter. Wat zie je?” Misschien is dat het echte onderwerp. De parkeerplekken waren het niet.',
          },
          ask: ['r3'],
        },
        {
          id: 'round',
          title: 'Een ronde: in de kleedkamer',
          teach: [
            'Nu een ronde Echte situaties, met je aanvoerdersband om. Iemand moet het gesprek terugbrengen.\n\nDe opdracht vraagt één zin. Zet er alle drie in, met een paar woorden per stap: wat eraan telt, op welke dag het terugkomt, en waar het nu over gaat. Wie het oppakt, mag er in een korte zin achteraan. Kies zelf die dag en die vraag. Zeg het staand en rustig.',
          ],
          why: [
            'Eén zin dwingt je te kiezen. Een alinea over waarom het nu niet kan, is zelf weer een zijspoor.',
          ],
          drill: { id: 'real', promptId: 'captain:c08' },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Twee keer afdwalen',
          teach: [
            'Nu hardop, weer op het werk. Jij leidt het overleg in het depot. De agenda en de afspraken blijven in beeld.\n\nNa de eerste zin: wegen, erkennen, parkeren, de vraag. Na de tweede: luister of er iets nieuws in zit en antwoord opnieuw, korter.',
          ],
          why: [
            'De tweede keer is het verleidelijk om bits te worden. Houd dezelfde toon.',
          ],
          voice: {
            kind: 'reply',
            text: 'Vraag van het overleg: welk rek krijgt de kisten van de zomer? Over de koffie gaat facilitair. Jij ziet facilitair donderdag.',
            lines: [
              'Voor we over die rekken beginnen: die koffieautomaat in de gang is echt niet te doen. Elke ochtend weer.',
              'Ja, prima. Maar die automaat staat al sinds maart kapot en niemand die er iets mee doet.',
            ],
            after: 'Eerst een zijspoor: de koffieautomaat. Daarna hetzelfde zijspoor, met iets nieuws erin: hij staat al sinds maart kapot, en niemand doet er iets mee.',
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['gaveBack', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je na een goede parkeeractie kunt horen: “Prima, als het maar niet weer in een la verdwijnt.”',
      recall: [
        {
          q: 'In een overleg over nieuwe zaalteksten begint een collega over een lek boven het depot. Onder dat lek staan schilderijen. Wat doe je?',
          hint: 'Wat gebeurt er als dit tot vrijdag wacht?',
          options: [
            'Je erkent het, parkeert het tot vrijdag en gaat door',
            'Je legt de zaalteksten stil en regelt eerst het lek',
            'Je zegt dat het een ander overleg is en houdt de agenda',
            'Je vraagt hoe lang het lek er al is en gaat dan verder',
          ],
          answer: 'Je legt de zaalteksten stil en regelt eerst het lek',
          why: 'Dit is geen zijspoor: het kan de collectie beschadigen en kan niet wachten. Parkeren is prima voor een klemmende deur, niet voor water boven een schilderij.',
        },
        {
          q: 'Jullie plannen de zomer. Een collega praat al vijf minuten over de bordjes in de gang, die steeds loslaten. Je wilt terug naar de planning, maar hij moet eerst merken dat je zijn probleem begrijpt. Welke zinnen doen dat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'In welke zinnen herkent hij zijn eigen verhaal?',
          options: [
            '“Ik hoor je, maar we moeten nu echt door met de zomer.”',
            '“Jij plakt die bordjes dus elke week opnieuw vast.”',
            '“Iedereen heeft hier wel eens zo’n klacht over iets.”',
            '“Vervelend, een bordje dat er de volgende dag weer ligt.”',
            '“Zo, dat was weer een heel verhaal over die bordjes.”',
          ],
          answers: [
            '“Jij plakt die bordjes dus elke week opnieuw vast.”',
            '“Vervelend, een bordje dat er de volgende dag weer ligt.”',
          ],
          why: 'Hier hoort hij terug wat er misgaat en wat het hem kost. Na “ik hoor je, maar” onthoudt hij vooral dat hij moet ophouden. “Een heel verhaal” en “iedereen heeft wel eens een klacht” zeggen niets over de bordjes en laten hem zeuren lijken.',
        },
        {
          q: 'Je leidt een overleg en een collega begint steeds weer over de trage handscanner. Die repareer jij niet, maar dinsdag spreek je de systeembeheerder. Met welke zin zet je het punt netjes opzij?',
          hint: 'Wie, wanneer, en wat kun jij echt doen?',
          options: [
            '“Die scanner parkeren we even, daar kom ik ooit op terug.”',
            '“Die scanner is dinsdag weer snel, dat regel ik voor je.”',
            '“Dat is iets voor de beheerder, dus dat hoort niet hier.”',
            '“Dinsdag vraag ik het na, en woensdag hoor je het.”',
          ],
          answer: '“Dinsdag vraag ik het na, en woensdag hoor je het.”',
          why: 'Er staat een dag, een actie van jou en wanneer hij antwoord krijgt. Een snelle scanner beloof je niet, daar ga je niet over. “Ooit” is weggooien. Een parkeerlijst waar nooit iets van wegrijdt, is een sloperij.',
        },
        {
          q: 'Je overleg gaat over welke kisten het eerst weg moeten. Iemand begon over iets anders, en je zei wanneer dat aan de beurt komt. Nu is het stil. Je wilt dat het weer over de kisten gaat. Wat zeg je?',
          hint: 'Wie praat er als jij nu niets zegt?',
          options: [
            '“Goed, laten we dan maar weer verder gaan met zijn allen.”',
            '“Zijn er nog andere punten die iemand kwijt wil?”',
            '“Evelien, welke kist moet er als eerste uit, en waarom?”',
            '“En dat andere punt, is dat zo voor iedereen goed geregeld?”',
          ],
          answer: '“Evelien, welke kist moet er als eerste uit, en waarom?”',
          why: 'De vraag is terug en iemand heeft de beurt. “Verder gaan” zegt niet waarheen. Vraag je naar het andere punt, of naar nog meer punten, dan ben je weer weg van de kisten.',
          lintOk: 'een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les',
        },
        {
          q: 'Je leidt een overleg over de voorraadtelling. Een collega is afgedwaald naar het kerstpakket. Welke ene zin brengt jullie het best terug?',
          hint: 'Wat wil hij horen voordat hij het kerstpakket loslaat?',
          options: [
            '“Dat pakket leeft, ik vraag het vrijdag na. Nu: wie telt hal twee?”',
            '“Dat pakket leeft echt, zeg. Maar nu even: wie telt hal twee?”',
            '“Ik vraag het vrijdag na bij de directie. Nu: wie telt hal twee?”',
            '“Dat pakket leeft, ik vraag het vrijdag na. Goed, we gaan door.”',
          ],
          answer: '“Dat pakket leeft, ik vraag het vrijdag na. Nu: wie telt hal twee?”',
          why: 'Hij hoort dat het telt, wanneer jij het navraagt en waar het nu over gaat. Zonder dag is het punt kwijt, zonder erkenning voelt hij zich afgekapt, en “we gaan door” geeft niemand de beurt.',
        },
        {
          q: 'Jullie overleg gaat over de sleutels. De kapotte printer bespreek je donderdag, zei je net. Jeroen begint weer: “Maar hij doet het al twee weken niet.” Hij moet zich gehoord voelen. Wat is de beste reactie?',
          kind: 'best',
          hint: 'Wat is er nieuw in zijn tweede zin?',
          options: [
            '“Jeroen, die had ik toch al geparkeerd? We gaan verder.”',
            '“Twee weken? Dat meld ik er donderdag bij. Nu de sleutels.”',
            '“Twee weken is lang. Laten we eerst de printer regelen.”',
            '“Vertel dan je hele verhaal maar, we hebben de tijd.”',
          ],
          answer: '“Twee weken? Dat meld ik er donderdag bij. Nu de sleutels.”',
          close: '“Vertel dan je hele verhaal maar, we hebben de tijd.”',
          why: 'Het nieuwe feit neem je mee naar donderdag, en de toon blijft. Hem laten uitpraten past als het echt hoog zit; hier is dat niet nodig. Het overleg omgooien is te veel.',
        },
      ],
      practice: [
        {
          q: 'Je leidt een overleg en een collega begint over iets wat niet op de agenda staat. Zet in de goede volgorde wat je doet.',
          kind: 'order',
          hint: 'Wat moet je weten voordat je iemand onderbreekt?',
          items: [
            'Je gaat na of dit misschien belangrijker is dan de agenda',
            'Dat is het niet: je zegt zijn naam en dat je zijn punt snapt',
            'Je zegt wie zijn punt oppakt en op welke dag',
            'Je stelt iemand de vraag waar het overleg over ging',
          ],
          why: 'Soms is het andere punt dringender, dus dat bekijk je eerst. Zo niet, dan wil hij weten dat je hem hoorde en wanneer zijn punt aan de beurt komt. Pas dan kan hij het loslaten en luistert hij mee naar de volgende vraag.',
        },
        {
          q: 'Aan tafel bij je ouders gaat het al een kwartier over ananas op pizza. De pizzeria sluit bijna, en je weet nog van niemand wat hij wil eten. Je wilt het gezellig houden. Wat zeg je?',
          hint: 'Welke zin houdt iedereen vriendelijk en komt bij de bestelling?',
          options: [
            '“Ananas, groot onderwerp. Zondag verder. Nu: wat bestel ik?”',
            '“Zo komen we er niet uit. Ik bestel voor ons vier margherita’s.”',
            '“We stemmen erover. Wie is er voor ananas en wie is tegen?”',
            '“Ananas, groot onderwerp. Ik zoek even op wat Italianen vinden.”',
          ],
          answer: '“Ananas, groot onderwerp. Zondag verder. Nu: wat bestel ik?”',
          why: 'Je geeft het onderwerp een plek, en iedereen weet wat je nu van hem wilt horen. Stemmen of opzoeken is leuk als er tijd is, maar dan gaat het weer over ananas. Zelf bestellen is snel als je weet wat ze lusten. Zondag heeft iedereen zijn argumenten klaar, en jij vanavond gewoon pizza.',
        },
      ],
      situation: {
        scene: 'Het museumdepot. De vraag is wie de sleutel van de nieuwe kast krijgt. Je collega Lieke begint over de vakantieplanning en blijft doorpraten.',
        ask: 'Wat zeg je?',
        model: '“Lieke, die vakantieweken moeten rond, dat snap ik. Ik zet het woensdag op de lijst van het teamoverleg. Nu: wie krijgt de sleutel?”',
        rubric: [
          'Je erkende haar punt met haar eigen woorden',
          'Je noemde een dag en wie het oppakt',
          'Je eindigde met de vraag van nu',
        ],
      },
      sayIt: 'Bedenk het zijspoor dat in jouw overleg het vaakst opduikt. Zeg hardop je zin: punt, dag, vraag.',
      terms: [
        { term: 'zijspoor', def: 'Een onderwerp dat van de vraag van nu wegleidt, tenzij het het echte onderwerp blijkt.' },
        { term: 'parkeren', def: 'Een punt opzij zetten met de naam van wie het oppakt en de dag.' },
      ],
    },
  ],
};

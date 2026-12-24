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
          why: 'Het water is een echte vraag, en die komt nog. Komt hij als eerste, dan is het idee al klein voordat je het kent. In deze les leer je hoe je eerst iets toevoegt, zonder te beloven dat het gebeurt.',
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
          title: 'Ja, en',
          teach: [
            '“Ja, en” heeft twee helften. Met “ja” neem je haar idee serieus. Met “en” komt er iets van jou bij: een eerste stap, een persoon, een voorbeeld.\n\n“Ja, en de nachtploeg mag beginnen, die proeft toch al alles.”\n\nDat toevoegen heet aanvullen. Alleen “ja, leuk” is te weinig: dan moet zij het weer alleen dragen. Eén ding erbij is genoeg. Vijf dingen, en het is jouw plan geworden.',
          ],
          why: [
            '“Ja, en” komt uit het improvisatietheater. Wie het eerst zei, is niet duidelijk. Volgens de auteur Jeffery Sweet vat het een uitgangspunt van theaterdocent Viola Spolin samen: ontken nooit de werkelijkheid van de ander.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Corrie: “We kunnen op de open dag een ijskar bij de poort zetten.”\n\nJe eerste gedachte: wie gaat daar de hele dag staan?\n\nWat je zegt: “Ja, en dan kan de vullijn er laten zien welke smaken ze die week draaien.”\n\nCorrie: “En de kinderen mogen kiezen.”\n\nPas later vraag je: “Wie zouden we bij de kar kunnen zetten?” Dat is nu een vraag over iets wat jullie samen maken. Ze noemt er twee.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'mean',
          title: 'Ernstig nemen is geen toezegging',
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
            'Nu met een idee van het werk. Corrie stelt voor dat elke ploeg om de beurt een maand lang de smaak van de maand bedenkt.\n\nJe hebt twintig seconden. Zeg “ja”, noem wat je eraan serieus neemt, en voeg met “en” één ding toe. Beloof niet dat het doorgaat.',
          ],
          why: [
            'Op het werk is de verleiding groot om meteen te zeggen wat het kost. Dat mag, straks.',
          ],
          voice: {
            kind: 'free',
            text: 'Idee van Corrie: elke ploeg bedenkt om de beurt een maand lang de smaak van de maand.',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je kunt horen als je “en” goed valt: “O, en dan kunnen we ook nog…”',
      recall: [
        {
          q: 'Een operator zegt: “Laten we bij de wissel van smaak een bel luiden.” Jij denkt: in die herrie hoort niemand een bel. Wat doet “ja, maar een bel hoor je hier niet” met het gesprek?',
          hint: 'Wat blijft er na die zin over om over te praten?',
          options: [
            'Het gaat over de herrie, en niet over wat hij wilde bereiken',
            'Hij weet nu wat er mis is en komt met een beter plan',
            'Hij hoort dat je meedenkt, dus hij praat gewoon door',
            'Het idee ligt even stil tot jullie de herrie hebben gemeten',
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
            '“Ja, en wij deden vroeger alles zonder maatje.”',
          ],
          answer: '“Ja, en het maatje eet de eerste week met ze mee.”',
          why: 'Hier komt iets bij waar hij op verder kan. De uren zijn een eerlijk punt, maar na “en” is het nog steeds een rem. Alleen juichen voegt niets toe.',
        },
        {
          q: 'Corrie: “We kunnen de proefbekers met naam van de ploeg bedrukken.” Welke zinnen beginnen als “ja, en” en zijn het ook? Kies alle juiste antwoorden.',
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
          why: 'Een stem, een proef en een kleur bouwen verder op de beker. De vraag wie betaalt is terecht, maar remt. Stickers zijn een ander idee, met “ja, en” ervoor.',
        },
        {
          q: 'Na jouw “ja, en” zegt Corrie blij: “Mooi, dan vertel ik de ploeg dat het doorgaat.” Jij gaat daar niet over. Wat zeg je?',
          hint: 'Wat heb je wel gezegd, en wat niet?',
          options: [
            '“Ja, en zeg er vooral bij dat ze zelf mogen kiezen.”',
            '“Ho, ik zei alleen ja omdat je zo enthousiast was.”',
            '“Ik denk graag mee. Of het doorgaat, beslis ik niet.”',
            '“Vertel het maar, dan zien we later wel of het lukt.”',
          ],
          answer: '“Ik denk graag mee. Of het doorgaat, beslis ik niet.”',
          why: 'Je houdt je interesse vast en zegt eerlijk wat je niet kunt geven. Met “ik zei het voor je enthousiasme” neem je haar idee alsnog terug. Laten lopen lijkt aardig, tot de ploeg erop rekent.',
        },
        {
          q: 'In de oefenronde zegt de stem iets wat je onzin vindt, en je hebt vijftien seconden. Wat doe je?',
          hint: 'Wat oefen je hier: oordelen of iets anders?',
          options: [
            'Je zegt eerlijk dat je het onzin vindt en legt uit waarom',
            'Je begint met “ja, en” en voegt één stap of voorbeeld toe',
            'Je bedenkt eerst een beter idee en zet dat ervoor in de plaats',
            'Je herhaalt het idee met “ja, en dat lijkt me heel leuk”',
          ],
          answer: 'Je begint met “ja, en” en voegt één stap of voorbeeld toe',
          why: 'In de ronde oefen je het aanvullen, niet je oordeel. Een eigen beter idee vervangt het andere. “Lijkt me leuk” klinkt positief, maar er komt niets bij.',
        },
        {
          q: 'Een monteur wil de afscherming van de vulmachine weghalen, dan gaat schoonmaken sneller. Iemand kan dan met zijn hand in de machine komen. Wat zeg je?',
          hint: 'Wat kan er gebeuren als dit idee groter wordt?',
          options: [
            '“Ja, en dan hangen we er een duidelijk bordje bij.”',
            '“Ja, en we proberen het eerst een week op één lijn.”',
            '“Interessant. Daar komen we een keer rustig op terug.”',
            '“Nee, die kap blijft. Hoe krijgen we schoonmaken sneller?”',
          ],
          answer: '“Nee, die kap blijft. Hoe krijgen we schoonmaken sneller?”',
          why: 'Kan iemand gewond raken, dan zeg je nee, direct. Zijn doel, sneller schoonmaken, neem je wel mee. Een bordje of een proefweek laat de hand gewoon in de buurt van de machine.',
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
            'Met het deel van zijn idee waar je iets aan hebt',
            'Met de reden waarom het in deze vorm niet gaat lukken',
            'Met een dankwoord en de belofte dat je ernaar kijkt',
            'Met een beter plan dat hetzelfde doet, maar dan slimmer',
          ],
          answer: 'Met het deel van zijn idee waar je iets aan hebt',
          why: 'In een idee dat niet kan, zit vaak een wens die wel klopt. Begin je met de reden tegen, dan hoort hij alleen dat. In deze les leer je ook eerlijk nee zeggen als het echt niet kan.',
        },
      ],
      parts: [
        {
          id: 'useful',
          title: 'Zoek het bruikbare deel',
          teach: [
            'Hugo is beheerder van een camping in een keten. “Laat gasten zelf inchecken met een code bij de slagboom.”\n\nJij denkt aan gasten zonder telefoon. Parkeer die gedachte even. Vraag je af: wat wil hij bereiken? Geen rij bij de balie op vrijdag.\n\nDat is het bruikbare deel. Zeg het hardop: “Die vrijdagrij kwijt, daar ben ik voor.” Dan weet hij dat je het snapt, ook als de code straks sneuvelt.',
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
              'Ik heb iets bedacht. Gasten checken zelf in met een code bij de slagboom. Dan staat er vrijdag niemand meer in de rij.',
              'Ja, misschien. Al zit ik niet zo met die rij. Ik sta vrijdagavond om negen uur pas bij de eerste lekkende kraan.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['hisWord', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat een beheerder kan zeggen na een goed gesprek: “Als jij die telefoons regelt, weet ik nog wel iets.”',
      recall: [
        {
          q: 'Een receptionist zegt: “Geef elke gast een plattegrond op papier, dan bellen ze niet meer waar de winkel is.” Wat is het bruikbare deel?',
          hint: 'Haal het papier uit haar zin. Wat wil ze nog steeds?',
          options: [
            'Dat de gasten iets op papier in handen krijgen',
            'Dat gasten de weg vinden zonder haar te bellen',
            'Dat de winkel voortaan beter te zien moet zijn',
            'Dat zij minder met de gasten te maken wil hebben',
          ],
          answer: 'Dat gasten de weg vinden zonder haar te bellen',
          why: 'Het papier is haar oplossing, niet haar doel. Een bord bij de ingang doet misschien hetzelfde. Dat zij van gasten af wil, heeft ze niet gezegd.',
        },
        {
          q: 'Een schoonmaker wil de douches op een ander uur poetsen, om de drukte te mijden. Welke toevoeging hangt aan haar doel?',
          hint: 'Wat wil ze niet meer meemaken?',
          options: [
            '“Ja, en dan krijgen de douches ook meteen nieuwe haakjes.”',
            '“Ja, en we tellen een week wanneer het er het drukst is.”',
            '“Ja, en ze kunnen ook nog een keer geschilderd worden.”',
            '“Ja, en ik vraag of de poetskar een nieuwe kleur krijgt.”',
          ],
          answer: '“Ja, en we tellen een week wanneer het er het drukst is.”',
          why: 'Met een week tellen kan ze haar uur kiezen. Haakjes, verf en een kar zijn niet verkeerd, maar ze doen niets aan de drukte. Dan praat je beleefd langs haar heen.',
        },
        {
          q: 'Je hebt het bruikbare deel genoemd en aangevuld. Nu zie je een probleem: de slagboomcode werkt niet als de stroom uitvalt. Welke zin maakt er iets van dat jullie samen oplossen?',
          hint: 'Na welke zin kan hij zelf iets bedenken?',
          options: [
            '“Heb je er eigenlijk bij stilgestaan dat de stroom kan uitvallen?”',
            '“Dan is er één ding: bij stroomuitval komt niemand erin. Hoe vangen we dat op?”',
            '“Alleen: bij stroomuitval werkt het niet, dus dat wordt lastig.”',
            '“Ik regel zelf wel iets voor als de stroom uitvalt, laat maar.”',
          ],
          answer: '“Dan is er één ding: bij stroomuitval komt niemand erin. Hoe vangen we dat op?”',
          why: 'Het probleem ligt op tafel en hij mag meedenken. “Heb je er bij stilgestaan” is een oordeel. Zelf oplossen maakt van zijn idee jouw klus.',
        },
        {
          q: 'Een medewerker stelt een app voor het sanitair voor. Het hoofdkantoor heeft vorige week besloten: dit jaar geen nieuwe systemen. Wat zeg je?',
          hint: 'Wat kan hij doen met elk van deze antwoorden?',
          options: [
            '“Mooi idee, ik neem het mee naar boven en we zien wel.”',
            '“Kan niet, hoofdkantoor wil geen nieuwe systemen. Jammer.”',
            '“Dit jaar lukt een app niet, door het kantoor. Wat speelt er bij het sanitair?”',
            '“We kunnen de app toch vast maken en hem later aanzetten.”',
          ],
          answer: '“Dit jaar lukt een app niet, door het kantoor. Wat speelt er bij het sanitair?”',
          why: 'Hij weet waarom, en zijn probleem blijft op tafel. “Ik neem het mee” laat hem wachten op iets wat niet komt. Alvast maken gaat tegen het besluit in.',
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
        },
        {
          q: 'Hugo zegt: “Ja, maar mijn echte punt is dat ik te laat bij de kraan ben.” Welk antwoord bouwt daarop?',
          hint: 'Wat is zijn doel nu, en waar hing je eerste antwoord aan?',
          options: [
            '“Dus niet de rij. Jij wilt eerder bij de klussen zijn. Wie kan de balie doen?”',
            '“Met de code is die rij weg, dus dan komt het vanzelf goed.”',
            '“Een lekkende kraan is lastig. Zullen we een loodgieter vragen?”',
            '“Ik dacht dat het je om de rij ging. Wat wil je nu eigenlijk?”',
          ],
          answer: '“Dus niet de rij. Jij wilt eerder bij de klussen zijn. Wie kan de balie doen?”',
          why: 'Je geeft zijn nieuwe doel terug en bouwt daarop voort. Met de code houd je vast aan je eerste beeld. De loodgieter lost één kraan op, niet zijn vrijdag.',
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
            'Je praat zelf langzamer en vraagt om de beurt',
            'Je wacht tot een van de twee vanzelf stilvalt',
          ],
          answer: 'Je praat zelf langzamer en vraagt om de beurt',
          why: 'Jouw tempo is iets wat je kunt kiezen. “Rustig” roepen voegt een derde harde stem toe. In deze les leer je wat er na die eerste zin kan komen, en wanneer kalmeren niet meer de bedoeling is.',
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
            'Zeg in gewone woorden wat je van allebei hoort, ook wat het met ze doet: dat is het gevoel teruggeven. “Erik, je mensen stonden drie keer in de gang, dat zit je hoog. Saskia, jij wilt dat je ploeg ergens op kan rekenen. Klopt dat?”\n\nHerhaal de scherpe woorden niet. “Volgeboekt” en “nooit op tijd” laat je liggen, anders klinken ze nu ook uit jouw mond.',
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
            'Zoek onder de ruzie het gezamenlijk belang: iets wat ze allebei willen. “Volgens mij willen jullie allebei dat je mensen maandag kunnen beginnen. Toch?”\n\nVraag het, verklaar het niet. Zegt Erik nee, dan had je het mis en vraag je wat het bij hem wel is.\n\nHet werkt alleen als het waar is. “We willen allemaal het beste voor het bedrijf” zegt niets.',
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
            '“Jongens, nu allebei even rustig, zo komen we nergens.”',
            '“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”',
            '“Rutger heeft de auto vorige week ook al gehad, toch?”',
            '“Laten we stemmen, dan is het meteen beslist.”',
          ],
          answer: '“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”',
          why: 'Zo praat er één tegelijk en wordt niemand op zijn kop gegeven. “Allebei rustig” wijst naar hun gedrag. Stemmen over een auto kan later, als je weet waarvoor die nodig is.',
        },
        {
          q: 'Saskia zegt fel: “Jij pakt die kamer alsof hij van jou is!” Welke zin geeft terug wat je hoort zonder het scherpe woord over te nemen?',
          hint: 'Welke woorden van haar laat de zin liggen?',
          options: [
            '“Jij vindt dus dat Erik die kamer inpikt, klopt dat?”',
            '“Je wilt ook een kans op die kamer, en dat gaat nu mis. Klopt dat?”',
            '“Dat valt wel mee hoor, hij heeft hem niet echt ingepikt.”',
            '“Erik, wat vind jij er zelf van dat ze zoiets zegt?”',
          ],
          answer: '“Je wilt ook een kans op die kamer, en dat gaat nu mis. Klopt dat?”',
          why: 'Je houdt haar punt vast en laat de beschuldiging liggen. “Inpikt” zet jouw stem onder haar verwijt. Ontkennen dat het ingepikt is, kiest partij.',
        },
        {
          q: 'Een inkoper en een verkoper ruziën over een levertijd die je aan de klant beloofde. Welke zin zoekt het gezamenlijk belang, zonder het te verzinnen?',
          hint: 'Kun je bij de zin nee zeggen, en heeft de zin inhoud?',
          options: [
            '“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”',
            '“We willen toch allemaal het beste voor het bedrijf?”',
            '“Jullie willen eigenlijk precies hetzelfde, dat weet ik zeker.”',
            '“Belangrijk is dat we als één team naar buiten gaan.”',
          ],
          answer: '“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”',
          why: 'Een concrete wens, als vraag, en ze kunnen nee zeggen. Het beste voor het bedrijf wil iedereen, dus het helpt niet. Zeker weten dat ze hetzelfde willen, is gokken.',
        },
        {
          q: 'Erik en Saskia herhalen voor de derde keer hetzelfde en het wordt persoonlijk. Welke zin schorst het overleg goed?',
          hint: 'Wat moet iemand weten om na de pauze verder te kunnen?',
          options: [
            '“Zo gaat het niet, we houden ermee op en zien elkaar wel.”',
            '“Laten we even koffie halen, dan kijken we daarna wel.”',
            '“Tien minuten pauze. Om elf uur verder, neem je dagen mee.”',
            '“We gaan nog vijf minuten door, dan beslis ik het zelf.”',
          ],
          answer: '“Tien minuten pauze. Om elf uur verder, neem je dagen mee.”',
          why: 'De tijd en de opdracht staan erin. Koffie zonder afspraak loopt vaak uit op niets. Met “we zien wel” hoeft niemand iets mee te nemen.',
        },
        {
          q: 'Tijdens het overleg zegt de ene collega tegen de andere: “Als je dit doorzet, wacht ik je vanavond op de parkeerplaats op.” Wat doe je?',
          hint: 'Is dit nog een verhit gesprek?',
          options: [
            'Je vertraagt het tempo en geeft terug dat hij boos klinkt',
            'Je zoekt wat ze allebei willen en vraagt of dat klopt',
            'Je stopt het overleg en meldt het direct bij de leidinggevende',
            'Je schorst tien minuten en spreekt hem daarna in je eentje aan',
          ],
          answer: 'Je stopt het overleg en meldt het direct bij de leidinggevende',
          why: 'Dit is een dreiging, en dan is kalmeren niet meer jouw taak. Na een pauze van tien minuten staat de ander nog steeds op dezelfde parkeerplaats.',
        },
        {
          q: 'Erik zegt: “Weet je wat, neem die kamer maar. Ik zeg al niks meer.” Saskia wil meteen ja zeggen. Wat is de beste zin van jou?',
          kind: 'best',
          hint: 'Heeft Erik iets opgelost, of is hij gestopt?',
          options: [
            '“Mooi, dat lost het op. Saskia, hij is van jou.”',
            '“Erik, zo klinkt het niet als ja. Wat heb jij maandag nodig?”',
            '“We stoppen hier even. Om twee uur verder, ieder met zijn dagen.”',
            '“Kom op Erik, niet zo, dat maakt het alleen erger.”',
          ],
          answer: '“Erik, zo klinkt het niet als ja. Wat heb jij maandag nodig?”',
          close: '“We stoppen hier even. Om twee uur verder, ieder met zijn dagen.”',
          why: 'Hij haakt af, en met zijn zorg nog open. Daarom eerst zijn behoefte. Schorsen is goed als het daarna weer rondgaat. “Mooi” neemt een opgave als akkoord.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk moment in een verhit overleg aan wat het nodig heeft.',
          kind: 'match',
          hint: 'Praten ze door elkaar, herhaalt het zich, of kan er iemand gewond raken?',
          pairs: [
            ['Ze praten door elkaar en niemand maakt een zin af', 'Trager praten en de beurt geven'],
            ['Een van de twee zegt: “Niemand hoort mij hier”', 'Teruggeven wat je hoort'],
            ['Voor de derde keer dezelfde ronde, en het wordt persoonlijk', 'Schorsen met tijd en opdracht'],
            ['Iemand tilt een stoel op en dreigt ermee', 'Stoppen en direct de leidinggevende halen'],
          ],
          why: 'Kies per minuut. Bij de stoel is er niets meer te sussen.',
        },
        {
          q: 'Op de achterbank ruziën twee kinderen over het raam. Na vijf minuten gaat het over wie vorig jaar begon. Wat doe je?',
          hint: 'Komt er nog iets nieuws uit deze ronde?',
          options: [
            '“Wie begon er vorig jaar eigenlijk? Vertel eens.”',
            '“Bij het volgende tankstation gaan we even stoppen.”',
            '“Als jullie zo doorgaan, gaan we gewoon terug.”',
            '“Jullie willen toch allebei lekker op vakantie?”',
          ],
          answer: '“Bij het volgende tankstation gaan we even stoppen.”',
          why: 'Het gaat rond en niemand weet meer waarom. Een stop met ijs is schorsen voor gevorderden. Teruggaan meen je niet, en dat weten ze.',
        },
      ],
      situation: {
        scene: 'Een overleg op een uitgeverij. Twee afdelingshoofden willen allebei de enige grote printer op dinsdag. Zij zegt: “Ik heb dit nu drie keer gezegd!” Hij zegt: “En ik luister nu al drie keer.”',
        ask: 'Wat zeg je, als voorzitter?',
        model: '“We doen het even rustiger. Jij hebt het drie keer gezegd en wilt horen dat het aankomt. Jij hebt drie keer geluisterd en zoekt een weg. Klopt dat?”',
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
      gist: 'Weeg eerst of het zijspoor het echte onderwerp is, erken het punt, parkeer het met een naam en een dag, en noem de vraag van nu.',
      title: 'De groep terugbrengen',
      pre: [
        {
          q: 'Een overleg over verhuiskisten gaat al tien minuten over de koffieautomaat. Jij leidt het. Wat doe je, zonder dat iemand zich afgekapt voelt?',
          hint: 'Wat heeft hij nodig om de automaat los te laten?',
          options: [
            'Je zegt dat dit niet op de agenda staat en gaat verder',
            'Je laat het uitrazen, dan is het vanzelf een keer klaar',
            'Je zegt dat het punt telt, waar het heen gaat en wat nu de vraag is',
            'Je belooft dat je de automaat zelf vandaag nog regelt',
          ],
          answer: 'Je zegt dat het punt telt, waar het heen gaat en wat nu de vraag is',
          why: 'Wie weet dat zijn punt niet verdwijnt, kan het loslaten. In deze les leer je ook eerst wegen of het zijspoor misschien het echte onderwerp is.',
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
            'Is het een zijspoor, onderbreek dan zo: eerst zijn naam, wacht op een ademhaling, en praat niet harder.\n\nErken daarna het punt zelf, niet in het algemeen: “Jeroen, die rolpoort die hapert, dat kost je elke dag tijd.” Niet “goed punt, maar”.\n\nIn “Je zin afmaken” nam je het woord terug. Hier geef je iemand eerst krediet voor wat hij zei, dan pas de grens.',
          ],
          why: [
            'Een erkenning met zijn eigen woorden kost je vijf tellen. Een algemene “goed punt” hoort hij als: nu kap ik je af.',
          ],
          ask: ['r1'],
        },
        {
          id: 'park',
          title: 'Parkeer met een naam en een dag',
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
          title: 'Noem de vraag van nu',
          teach: [
            'Sluit af met de vraag waar het om ging, in één zin: “De vraag nu: welk rek krijgt de grootste kist?” Stel hem aan iemand, dan is er direct een beurt.\n\nZonder die zin blijft er stilte, en de eerste die daarin praat, pakt de automaat weer op.',
          ],
          why: [
            '“Laten we verder gaan” zegt niet waarheen. De vraag zelf geeft het gesprek een plek om te landen.',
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
            'Nu een ronde Echte situaties, met je aanvoerdersband om. Iemand moet het gesprek terugbrengen.\n\nDe opdracht vraagt één zin. Zet er alle drie in: wat eraan telt, waar het naartoe gaat met wie en wanneer, en waar het nu wel over moet. Kies zelf die naam, dag en vraag. Zeg de zin staand en rustig.',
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
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'calmPace'],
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
            'Je legt de zaalteksten stil en handelt het lek eerst af',
            'Je zegt dat het een ander overleg is en houdt de agenda',
            'Je vraagt hoe lang het lek er al is en gaat dan verder',
          ],
          answer: 'Je legt de zaalteksten stil en handelt het lek eerst af',
          why: 'Dit is geen zijspoor: het kan de collectie beschadigen en kan niet wachten. Parkeren is prima voor de koffie, niet voor water boven een schilderij.',
        },
        {
          q: 'Jeroen praat vijf minuten over de haperende rolpoort, terwijl jullie over de agenda van de zomer gaan. Welke zin erkent het punt zelf?',
          hint: 'In welke zin zit iets wat hij kan herkennen als zijn verhaal?',
          options: [
            '“Goed punt, Jeroen, maar daar hebben we nu geen tijd voor.”',
            '“Jeroen, die rolpoort die hapert kost je elke dag tijd.”',
            '“Jeroen, we hebben allemaal wel eens zo’n klacht.”',
            '“Zo, Jeroen, dat was weer een heel verhaal, hè?”',
          ],
          answer: '“Jeroen, die rolpoort die hapert kost je elke dag tijd.”',
          why: 'Zijn eigen woorden komen terug en de ernst klopt. Met “goed punt, maar” hoort hij alleen de maar. De andere twee maken het klein.',
        },
        {
          q: 'Je wilt de rolpoort parkeren. Jij kunt hem niet repareren, maar je spreekt facilitair donderdag. Welke zin parkeert goed?',
          hint: 'Wie, wanneer, en wat kun jij echt doen?',
          options: [
            '“Die rolpoort parkeren we even, daar kom ik ooit op terug.”',
            '“Die rolpoort wordt donderdag gerepareerd, ik regel dat.”',
            '“Donderdag vraag ik facilitair naar de rolpoort, vrijdag hoor je het.”',
            '“Dat is iets voor facilitair, dus dat hoort niet hier.”',
          ],
          answer: '“Donderdag vraag ik facilitair naar de rolpoort, vrijdag hoor je het.”',
          why: 'Er staat een dag, een actie van jou en wanneer hij antwoord krijgt. Repareren beloof je niet, dat kun je niet. “Ooit” is weggooien.',
        },
        {
          q: 'Je hebt erkend en geparkeerd, en het wordt stil. De vraag van het overleg was welke kisten het eerst het depot uit gaan. Wat zeg je?',
          hint: 'Wie praat er als jij nu niets zegt?',
          options: [
            '“Goed, laten we dan maar weer verder gaan met zijn allen.”',
            '“Zijn er nog andere punten die iemand kwijt wil?”',
            '“Evelien, welke kist moet er als eerste uit, en waarom?”',
            '“Dan was dat het wel zo’n beetje, denk ik, of niet?”',
          ],
          answer: '“Evelien, welke kist moet er als eerste uit, en waarom?”',
          why: 'De vraag is terug en iemand heeft de beurt. “Verder gaan” zegt niet waarheen, en nog andere punten opent een nieuw zijspoor.',
        },
        {
          q: 'In de oefening moet je in één zin terugbrengen. Welke opbouw past in die ene zin?',
          hint: 'Welke drie dingen heb je in de les geoefend?',
          options: [
            'Een excuus, je reden voor het afbreken en de agenda',
            'Waarom het telt, met wie en wanneer, en de vraag',
            'De klacht herhalen, instemmen en een oplossing',
            'Een grapje, dan stilte en dan het volgende punt',
          ],
          answer: 'Waarom het telt, met wie en wanneer, en de vraag',
          why: 'Erkennen, parkeren en de vraag: drie stukjes, één zin. Een excuus hoeft niet, en een oplossing is nu niet aan de beurt.',
        },
        {
          q: 'Jeroen zegt voor de tweede keer: “Maar die automaat staat al sinds maart kapot.” Wat is de beste reactie?',
          kind: 'best',
          hint: 'Wat is er nieuw in zijn tweede zin?',
          options: [
            '“Jeroen, ik had hem toch al geparkeerd? Nu verder.”',
            '“Sinds maart, dat wist ik niet. Ik meld donderdag dat, en nu de rekken.”',
            '“Je hebt gelijk, dit is belangrijker. Laten we het nu regelen.”',
            '“Vertel dan alles maar, we hebben toch de tijd.”',
          ],
          answer: '“Sinds maart, dat wist ik niet. Ik meld donderdag dat, en nu de rekken.”',
          close: '“Vertel dan alles maar, we hebben toch de tijd.”',
          why: 'Het nieuwe feit neem je mee naar donderdag, en de toon blijft. Hij mag uitpraten als het echt hoog zit; hier hoeft dat niet. Het hele overleg omgooien is te veel.',
        },
      ],
      practice: [
        {
          q: 'Zet in de goede volgorde hoe je een zijspoor afhandelt.',
          kind: 'order',
          hint: 'Wat moet je weten voordat je iemand onderbreekt?',
          items: [
            'Je kijkt of het zijspoor misschien het echte onderwerp is',
            'Je zegt zijn naam en erkent het punt zelf',
            'Je zegt wie het oppakt en op welke dag',
            'Je stelt de vraag van nu aan iemand',
          ],
          why: 'Eerst wegen, anders parkeer je het belangrijkste punt van de ochtend. Daarna krediet, afspraak en vraag.',
        },
        {
          q: 'Aan tafel bij je ouders gaat het al een kwartier over ananas op pizza, terwijl de pizza besteld moet worden. Welke zin brengt jullie terug?',
          hint: 'Welke zin houdt iedereen vriendelijk en komt bij de bestelling?',
          options: [
            '“Ananas, groot onderwerp. Dessert zondag, nu: wat bestel ik?”',
            '“Jullie kletsen maar door, ik bestel wel gewoon iets.”',
            '“Kunnen we alsjeblieft ooit over iets anders praten?”',
            '“Laten we er een keer goed over stemmen, met z’n allen.”',
          ],
          answer: '“Ananas, groot onderwerp. Dessert zondag, nu: wat bestel ik?”',
          why: 'Erkennen, parkeren op zondag, en de vraag van nu. Ananas op pizza wordt dan een dessertkwestie, en dat is misschien de enige echte oplossing.',
        },
      ],
      situation: {
        scene: 'Het museumdepot. De vraag is wie de sleutel van de nieuwe kast krijgt. Een collega begint over de vakantieplanning, en hij blijft doorpraten.',
        ask: 'Wat zeg je?',
        model: '“Thijs, die vakantieweken moeten rond, dat snap ik. Ik zet het woensdag op de lijst van het teamoverleg. Nu: wie krijgt de sleutel?”',
        rubric: [
          'Je erkende zijn punt met zijn eigen woorden',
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

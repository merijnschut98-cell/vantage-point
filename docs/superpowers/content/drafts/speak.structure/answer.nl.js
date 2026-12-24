// speak.structure (NL), onderwerp answer: Antwoord eerst. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.structure.first',
      gist: 'Geef in je eerste zin antwoord op wat de ander wil weten, dan één reden, en stop.',
      title: 'Je antwoord in de eerste zin',
      pre: [
        {
          q: 'Op de trap vraagt je manager: “Halen we vrijdag?” Je weet dat het dinsdag wordt. Waarmee begin je?',
          hint: 'Ze is over tien treden boven. Wat wil ze dan weten?',
          options: [
            '“We wachten nog op gegevens van de leverancier.”',
            '“Goede vraag, voor vrijdag moet er nog veel af.”',
            '“Nee, vrijdag lukt niet. Het wordt dinsdag.”',
            '“Het zit zo: vorige week ging er iets mis.”',
          ],
          answer: '“Nee, vrijdag lukt niet. Het wordt dinsdag.”',
          why: 'Ze vroeg of het vrijdag wordt, en dat weet ze nu. De leverancier is een goede reden, maar die hoort erachter. Begin je daarmee, dan moet ze zelf raden of het ja of nee is.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'Eerst ja of nee',
          teach: [
            '“Halen we vrijdag?” Jij begint: “Nou, de leverancier zou gisteren sturen, en toen belde hij dat…” Je manager wacht. Is dat nu ja of nee?\n\nDraai het om: antwoord eerst, dan één reden. “Nee, het wordt dinsdag. De leverancier stuurt maandag pas.” Klaar. Wil ze meer weten, dan vraagt ze het.\n\nVoor een heel verhaal ken je dit al uit Projecten, uit “Communiceren met stakeholders”. Hier gaat het om die ene zin op de trap.',
          ],
          why: [
            'Lezers van een vage tekst onthielden meer als ze vooraf een titel of plaatje kregen (Long en Spooner, 2010). Dat was lezen, geen gesprek. Uit de praktijk: ken je het antwoord, dan snap je ook de reden sneller.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Ruud, hoofd planning, vraagt aan Iris: “Kan het nieuwe rooster maandag in?”\n\nEerste poging: “We hebben het met twee afdelingen getest, en bij inkoop zagen we…” Ruud weet nog niets.\nTweede poging: “Ja hoor.” Ruud plant het in, en bij inkoop loopt het vast.\nDerde poging: “Ja, voor twee van de drie afdelingen. Inkoop volgt een week later, want daar kloppen de werktijden nog niet.”\n\nRuud zegt: “Dan bel ik inkoop.”',
          },
          ask: ['r0'],
        },
        {
          id: 'behind',
          title: 'De vraag achter de vraag',
          teach: [
            '“Heb je het druk?” Dat klinkt als belangstelling. Vaak wil je collega weten of er nog iets bij kan.\n\nHoor je zo’n vraag achter de vraag, geef dan daar antwoord op: “Deze week kan er nog één kleine klus bij.” Twijfel je, zeg dan wat je denkt te horen: “Bedoel je of ik iets kan overnemen?”\n\nGa niet te lang zitten raden. Vraagt iemand ja of nee, zeg dan eerst ja of nee.',
          ],
          why: [
            'Antwoord je netjes op de letterlijke woorden, dan moet hij alsnog met zijn echte vraag komen. Vraag je even wat hij bedoelt, dan kost dat één zin.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'unknown',
          title: 'Als je het nog niet weet',
          teach: [
            'Je weet nog niet of vrijdag lukt. Dan is dat je antwoord: “Dat weet ik nog niet. Ik bel de leverancier om drie uur, daarna hoor je het.”\n\nZeg geen ja omdat ze dat graag hoort. Begin ook niet met alles wat je wél weet. Dan luistert ze een minuut lang naar een antwoord dat niet komt.',
          ],
          why: [
            'Met een tijdstip erbij kan ze verder: ze weet wanneer ze iets hoort en hoeft je niet achterna te lopen.',
          ],
          ask: ['r2'],
        },
        {
          id: 'say',
          title: 'Zeg het in vijftien seconden',
          teach: [
            'Denk aan iets wat deze week af moet. Je manager vraagt: “Halen we vrijdag, ja of nee?”\n\nZeg ja, nee, of wanneer je het weet. Dan één reden. Stop.\n\nLuister terug en let op het stukje vóór je antwoord. Neem het daarna nog een keer op, zonder dat stukje.',
          ],
          why: [
            '“Nou”, “kijk”, “het zit zo”: tijdens het praten merk je zulke woorden amper. In je opname wel.',
          ],
          voice: {
            kind: 'free',
            seconds: 15,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'thenQuiet'],
            compare: 'previous',
          },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat je managers hoort zeggen: “Ja of nee? De rest hoor ik zo wel.”',
      recall: [
        {
          q: 'Een collega van verkoop vraagt: “Kan mijn klant woensdag bij de lijn komen kijken?” Die dag is er onderhoud. Wat zeg je?',
          hint: 'Hij heeft de klant aan de andere lijn. Wat kan hij na jouw eerste woorden doorgeven?',
          options: [
            '“Nee, woensdag niet. Donderdag draait de lijn weer.”',
            '“Woensdag is er onderhoud, dat stond al een tijd gepland.”',
            '“Leuk dat hij komt! Met hoeveel mensen is hij dan?”',
            '“Daar moet ik even naar kijken, het is een drukke week.”',
          ],
          answer: '“Nee, woensdag niet. Donderdag draait de lijn weer.”',
          why: 'Hij vroeg of het kan, en hij hoort meteen van niet. Het onderhoud is waar, maar dan moet hij zelf bedenken of de klant toch mag komen.',
        },
        {
          q: 'Je staat al een uur met een stopwatch aan de lijn. De ploegleider vraagt: “Hoe lang blijf je nog?” Je weet niet waarom hij dat vraagt. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Er kunnen twee dingen spelen. Met welke zin kom je achter allebei?',
          options: [
            '“Dat hangt af van wat er vanmiddag nog aan de lijn gebeurt.”',
            '“Tot een uur of drie, dan heb ik genoeg metingen.”',
            '“Ik ben zo klaar, je hebt bijna geen last meer van me.”',
            '“Tot een uur of drie. Sta ik jullie hier in de weg?”',
          ],
          answer: '“Tot een uur of drie. Sta ik jullie hier in de weg?”',
          close: '“Tot een uur of drie, dan heb ik genoeg metingen.”',
          why: 'Hij krijgt zijn tijd, en hij kan zeggen wat er speelt. Met je metingen als reden is het ook een goed antwoord, als hij alleen de tijd wil weten. Maar dat weet je hier niet.',
        },
        {
          q: 'Je manager belt: “Passen die nieuwe pallets in ons rek?” Je hebt het nog niet gemeten. Wat zeg je?',
          hint: 'Ze moet straks iets tegen de leverancier zeggen. Waar heeft ze dan iets aan?',
          options: [
            '“Ik denk het wel. Volgens de leverancier is het een gewone maat.”',
            '“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”',
            '“Het rek is al wat ouder en de pallets zijn nieuw, dus het kan allebei.”',
            '“Daar kan ik nog weinig over zeggen, ze zijn er pas sinds gisteren.”',
          ],
          answer: '“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”',
          why: 'Nu weet ze waar ze aan toe is, en wanneer ze meer hoort. “Ik denk het wel” klinkt behulpzaam, maar ze kan het doorgeven alsof het vaststaat.',
        },
        {
          q: 'De klant vraagt: “Is de presentatie af?” In welke antwoorden hoort hij dat in de eerste zin? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat de verbinding na elke eerste zin wegvalt. Weet hij het dan?',
          options: [
            '“Op één pagina na. Die krijg ik vanmiddag van Ruud.”',
            '“Ik heb er gisteravond nog lang aan gezeten. Hij is mooi.”',
            '“Nee, de cijfers van mei ontbreken nog. Morgen wel.”',
            '“Het is een lastig verhaal om kort te houden. Bijna klaar.”',
            '“Ja, hij staat in de projectmap. Kijk maar even.”',
          ],
          answers: [
            '“Op één pagina na. Die krijg ik vanmiddag van Ruud.”',
            '“Nee, de cijfers van mei ontbreken nog. Morgen wel.”',
            '“Ja, hij staat in de projectmap. Kijk maar even.”',
          ],
          why: 'Ja, nee en “op één pagina na” zijn alle drie een antwoord. Bij de andere twee gaat de eerste zin over jou of over het verhaal, en moet hij nog even wachten.',
        },
        {
          q: 'In je opname hoor je: “Nou, kijk, het zit zo: we halen het, want de laatste test is gelukt.” Wat laat je de tweede keer weg?',
          hint: 'Haal steeds één stukje weg. Wanneer mist je manager niets?',
          options: [
            'De reden, want daar vroeg ze eigenlijk niet naar',
            '“De laatste”, want ze weet niet hoeveel testen er waren',
            'Het stukje vóór “we halen het”, want daar staat nog niets',
            'Niets, want zo’n begin klinkt gewoon wat vriendelijker',
          ],
          answer: 'Het stukje vóór “we halen het”, want daar staat nog niets',
          why: 'Zonder “nou, kijk, het zit zo” begint je zin bij het antwoord. De reden mag blijven: die is kort en ze kan er iets mee.',
        },
      ],
      practice: [
        {
          q: 'Welke vraag zit er waarschijnlijk achter? Koppel.',
          kind: 'match',
          hint: 'Denk bij elke vraag aan het moment waarop iemand hem stelt. Waar maakt hij zich zorgen over?',
          pairs: [
            ['“Wat kost zo’n dag met jullie eigenlijk?”', 'Krijg ik hier genoeg voor terug?'],
            ['“Hebben jullie dit vaker gedaan?”', 'Kan ik dit aan jullie overlaten?'],
            ['“Hoe lang duurt jullie project nog?”', 'Wie doet dit als jullie weg zijn?'],
          ],
          why: 'Zeker weet je het niet. Geef dus eerst kort antwoord op de vraag zelf, en check dan wat je denkt te horen.',
        },
      ],
      situation: {
        scene: 'In de kantine vraagt de plantmanager: “Is dat onderzoek van jullie nou klaar?” Het rapport heeft ze woensdag, want twee grafieken kloppen nog niet. De uitkomst staat al vast. Ze praat vanmiddag met haar directeur.',
        ask: 'Wat zeg je?',
        model: '“Nee, het rapport heb je woensdag, want twee grafieken kloppen nog niet. De uitkomst staat al wel vast. Heb je die vanmiddag nodig?”',
        rubric: [
          'Je eerste zin zegt of het klaar is, of wanneer',
          'Je geeft hooguit één reden',
          'Je gaat in op haar gesprek van vanmiddag',
        ],
      },
      sayIt: 'Welke vraag kreeg je vandaag op je werk? Zeg je antwoord nog eens, nu in één zin met één reden.',
      terms: [
        { term: 'antwoord eerst', def: 'Je eerste zin beantwoordt de vraag; je reden komt erachter.' },
        { term: 'vraag achter de vraag', def: 'Wat iemand eigenlijk wil weten als hij iets anders vraagt.' },
      ],
    },
    {
      id: 'speak.structure.prep',
      gist: 'Met PREP geef je een mening in vier stappen: punt, reden, een voorbeeld dat die reden laat zien, en weer je punt.',
      title: 'Dertig seconden met PREP',
      pre: [
        {
          q: 'In een overleg vraagt iemand of nieuwe planners eerst een week op de vloer moeten meelopen. Jij zegt: “Ja, dat vind ik gewoon belangrijk.” Wat mist de ander het meest?',
          hint: 'Stel dat je het zelf hoort en je twijfelt. Wat zou je dan terugvragen?',
          options: [
            'Een inleiding, zodat hij weet waar het over gaat',
            'Een waarom, met iets wat je zelf hebt gezien',
            'Een voorbehoud, want een ander denkt er anders over',
            'Een rustiger toon, want nu klinkt het wat streng',
          ],
          answer: 'Een waarom, met iets wat je zelf hebt gezien',
          why: 'Hij weet nu wat je vindt, maar hij kan er niets mee. Met een reden en iets wat echt gebeurd is, kan hij meedenken of tegenspreken.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Punt, reden, voorbeeld, punt',
          teach: [
            '“Moeten nieuwe planners eerst een week op de vloer meelopen?” Iedereen kijkt naar jou. Eén zin is nu wat weinig.\n\nPREP geeft je een volgorde: punt, reden, voorbeeld, punt (point, reason, example, point). Je zegt wat je vindt en waarom. Dan iets wat echt gebeurd is. En je eindigt waar je begon.\n\nDe stappen zelf noem je niet. Niemand zegt in een overleg: “En nu mijn reden.”',
          ],
          why: [
            'Ligt de volgorde vast, dan hoef je onder het praten niet te bedenken wat er nu komt. Dat is ervaring van trainers, geen onderzoek. Wie PREP bedacht, is ons niet bekend.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Iris zegt in dat overleg:\n\n“Ja, laat ze eerst een week meelopen. (punt)\nDan snappen ze waarom een order soms niet kan. (reden)\nIn mijn eerste maand plande ik twee orders na elkaar die dezelfde mal nodig hadden. Op mijn scherm klopte het. Aan de lijn stond iedereen te wachten. (voorbeeld)\nDus: eerst een week de vloer op, dan pas plannen.” (punt)\n\nDat past ruim in dertig seconden.',
          },
          ask: ['r0'],
        },
        {
          id: 'proof',
          title: 'Laat je voorbeeld je reden zien?',
          teach: [
            'Iris had ook dit kunnen zeggen: “Vorig jaar liep Ruud een week mee, en hij vond het hartstikke leuk.” Fijn voor Ruud, maar haar reden was dat planners dan snappen waarom een order niet kan.\n\nIn een passend voorbeeld zie je de reden gebeuren. Plak je reden er in gedachten achter: “…en toen snapte hij waarom die order niet kon.” Klinkt dat raar? Zoek dan een ander voorbeeld.\n\nMaak het ook niet groter dan het is. Eén keer is één keer.',
          ],
          why: [
            'Gaat je voorbeeld over iets anders, dan praat de ander daarop door. Voor je het weet, heeft het overleg het over Ruud.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'round',
          title: 'Een ronde PREP',
          teach: [
            'Nu jij, in een ronde PREP. De vraag: moeten managers het grootste deel van hun tijd op de werkvloer zijn?\n\nKies een kant, ook als je twijfelt. Zoek dan eerst je voorbeeld: iets wat je bij een klant of op kantoor hebt gezien. Vaak weet je dan ook je reden.',
          ],
          why: [
            'Een reden zonder voorbeeld verzin je zo, en dan blijf je bij grote woorden. Begin je bij iets wat je zag, dan heb je al iets te vertellen.',
          ],
          drill: { id: 'prep', promptId: 'opinion:o03' },
          ask: ['r3'],
        },
        {
          id: 'thirty',
          title: 'Rond af met je punt',
          teach: [
            '“Dus ja… dat is het een beetje.” Zo eindigen veel meningen. Zeg liever je punt nog een keer, in bijna dezelfde woorden, en wees dan stil.\n\nNeem jezelf op. De vraag: is een half uur genoeg voor de meeste overleggen? Je hebt dertig seconden.\n\nLuister terug. Hoor je in je laatste zin hetzelfde punt als in je eerste?',
          ],
          why: [
            'Met je punt aan het eind hoort iedereen dat je klaar bent. Zonder die zin wachten ze nog op de rest, of blijft je voorbeeld hangen in plaats van je mening.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je in een overleg hoort: “Oké, dat vind je. Maar waar heb je dat dan gezien?”',
      recall: [
        {
          q: 'Iemand vraagt: “Moeten we de klant echt elke week bellen?” Zet het antwoord in de volgorde van PREP.',
          kind: 'order',
          hint: 'Zoek eerst de zin die ook zonder de andere een antwoord is.',
          items: [
            '“Ja, bel hem elke week, ook als er niets speelt.”',
            '“Dan hoort hij het van ons en niet van een ander.”',
            '“In april las hij in een mail van de vervoerder dat zijn order later kwam.”',
            '“Dus: elke week bellen, al is het twee minuten.”',
          ],
          why: 'Eerst wat je vindt, dan waarom, dan de keer dat het misging. Met “dus” kom je terug bij je punt.',
        },
        {
          q: 'Je vindt dat operators hun uitval zelf moeten tellen. Je reden: wie zelf telt, vertrouwt het cijfer. Welk voorbeeld past daarbij?',
          hint: 'Plak achter elk voorbeeld: “…en daarom vertrouwen ze het cijfer.”',
          options: [
            '“Op lijn 2 tellen ze zelf. Dat kost ze vijf minuten per dienst.”',
            '“Op lijn 2 hangt het cijfer groot naast de machine, bij de koffie.”',
            '“Op lijn 2 is de uitval gedaald sinds ze een nieuwe mal hebben.”',
            '“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”',
          ],
          answer: '“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”',
          why: 'Hier zie je de reden gebeuren: ze tellen zelf, en de twijfel is weg. Vijf minuten per dienst is ook een mooi voorbeeld, maar dan voor een andere reden: dat het weinig tijd kost.',
        },
        {
          q: 'Je vertelt over een bestelling die twee keer was ingevoerd. Een collega zegt: “Ja, dat is één keer gebeurd.” Je weet niet of het vaker voorkomt. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Hij heeft een punt. Wat weet je wel, en wat weet je nog niet?',
          options: [
            '“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”',
            '“Klopt, maar die ene keer kostte ons wel een halve dag.”',
            '“Ik hoor er ook anderen over, dus het zal wel vaker zijn.”',
            '“Het gaat me om het idee, niet om die ene bestelling.”',
          ],
          answer: '“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”',
          close: '“Klopt, maar die ene keer kostte ons wel een halve dag.”',
          why: 'Je geeft hem gelijk en je zegt wat je voorbeeld wel laat zien. De halve dag is een sterk antwoord als één keer al te veel is. Hier wil hij weten of het vaker gebeurt.',
        },
        {
          q: 'Je vindt dat managers vaker op de vloer moeten zijn. Je voorbeeld: een manager zag tijdens een rondje een plas water waar iedereen al een week omheen liep. Welke reden hoort daarbij?',
          hint: 'Wat laat die plas zien wat je op kantoor niet had gehoord?',
          options: [
            '“Dan leren ze de mensen op de vloer kennen.”',
            '“Dan zien managers wat niemand nog meldt.”',
            '“Dan durven mensen sneller iets te vragen.”',
            '“Dan hoeven managers minder rapporten te lezen.”',
          ],
          answer: '“Dan zien managers wat niemand nog meldt.”',
          why: 'Iedereen liep eromheen en niemand zei iets: dat is wat de plas laat zien. De andere redenen kunnen best kloppen, maar daar heb je een ander voorbeeld voor nodig.',
        },
        {
          q: 'Je begon met: “Hang de instructie op de machine, niet in een map.” Met welke zinnen kom je terug bij dat punt? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat iemand pas bij je laatste zin binnenkomt. Weet hij dan wat je wilt?',
          options: [
            '“Nou ja, zo kijk ik er een beetje tegenaan.”',
            '“Dus: ophangen, daar waar je hem nodig hebt.”',
            '“En die map is trouwens ook al drie jaar oud.”',
            '“Maar misschien zien jullie dat heel anders.”',
            '“Daarom zou ik hem op de machine hangen.”',
          ],
          answers: [
            '“Dus: ophangen, daar waar je hem nodig hebt.”',
            '“Daarom zou ik hem op de machine hangen.”',
          ],
          why: 'In deze twee hoor je weer wat je wilt. De oude map is een nieuw punt, en de andere twee gaan over jouw twijfel. Meningen van anderen vraag je liever ná je punt, in een aparte zin.',
        },
      ],
      practice: [
        {
          q: 'Je neefje van zestien kent PREP ook: “Ik wil tot één uur blijven. Dan kan ik met de rest mee terugfietsen. Vorige keer moest ik om elf uur weg en fietste ik alleen.” Welke zin maakt het af?',
          hint: 'Zijn vader heeft zijn mond al open. Wat moet hij als laatste horen?',
          options: [
            '“En in mijn klas mag iedereen het, vraag maar na.”',
            '“En om elf uur wordt het daar net een beetje leuk.”',
            '“Dus mag ik tot één uur? Dan fiets ik met de rest.”',
            '“Dus wat vind jij eigenlijk een normale tijd, pap?”',
          ],
          answer: '“Dus mag ik tot één uur? Dan fiets ik met de rest.”',
          why: 'Hij komt terug bij wat hij wil. De klas en de gezelligheid zijn nieuwe redenen, en die lokken een nieuwe discussie uit. Met “wat vind jij een normale tijd” geeft hij zijn punt weg.',
        },
      ],
      situation: {
        scene: 'In een teamoverleg vraagt je projectleider: “Moet er altijd een tweede naar een rapport kijken voordat het naar de klant gaat?” Vorige maand stond er 4,5 procent in je rapport waar 45 hoorde. Een collega zag het op tijd.',
        ask: 'Geef je mening in ongeveer dertig seconden, met PREP.',
        model: '“Ja, laat er een tweede naar kijken. In je eigen tekst lees je makkelijk over een fout heen, omdat je weet wat er had moeten staan. Vorige maand stond er bij mij 4,5 procent waar 45 hoorde. Ik had het drie keer gelezen; een collega zag het meteen. Dus: eerst een tweede paar ogen, dan pas versturen.”',
        rubric: [
          'Je mening zit in je eerste zin',
          'Je voorbeeld laat jouw reden zien, en niet iets anders',
          'In je laatste zin hoor je weer je punt',
        ],
      },
      sayIt: 'Waar was je het deze week op je werk mee eens of oneens? Zeg het in vier zinnen: punt, reden, voorbeeld, punt.',
      terms: [
        { term: 'PREP', def: 'Een volgorde voor een mening: punt, reden, voorbeeld, punt.' },
        { term: 'passend voorbeeld', def: 'Een voorbeeld waarin je de reden ziet gebeuren die je net gaf.' },
      ],
    },
    {
      id: 'speak.structure.pick',
      gist: 'Kies de volgorde van je verhaal op wat de ander wil weten, en laat hem los als één zin genoeg is.',
      title: 'Welk raamwerk past?',
      pre: [
        {
          q: 'Een teamleider vraagt: “Wat is er bij de poort aan de hand?” Jij begint: “Ik vind dat we met vaste tijden moeten werken, want…” Waarom raakt hij je kwijt?',
          hint: 'Leg zijn vraag en jouw eerste zin naast elkaar.',
          options: [
            'Je geeft een mening, en hij weet nog niet wat er speelt',
            'Je begint met jezelf, en dat klinkt een beetje eigenwijs',
            'Je noemt een oplossing die misschien nog niet haalbaar is',
            'Je geeft een reden voordat hij daar zelf om gevraagd heeft',
          ],
          answer: 'Je geeft een mening, en hij weet nog niet wat er speelt',
          why: 'Voor een mening is dit een prima begin. Alleen vroeg hij naar nieuws. Hij moet eerst weten wat er bij de poort gebeurt, en pas dan kan hij iets met jouw idee.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Wat wil de ander weten?',
          teach: [
            'PREP past als iemand vraagt wat je vindt. Vaak wil hij iets anders weten, en dan past een ander raamwerk (frame): een vaste volgorde voor je verhaal.\n\nWat heb je meegemaakt? STAR, uit “Vertel wat jij deed”: situatie, taak, actie, resultaat.\nWat is er aan de hand? Wat, dus wat, wat nu.\nWat stel je voor? Probleem, oplossing, voordeel.\n\nLuister dus eerst naar de vraag. Je favoriete volgorde komt daarna pas.',
          ],
          why: [
            'Matt Abrahams, docent aan Stanford, raadt zulke volgordes aan: je weet hoe je het gaat zeggen, en kunt nadenken over wat. Dat is zijn advies, geen proef.',
          ],
          ask: ['r0'],
        },
        {
          id: 'news',
          title: 'Wat, dus wat, wat nu',
          teach: [
            '“Er stonden vanochtend vier vrachtwagens voor de poort.” En dan? Met nieuws alleen kan niemand iets.\n\nDus wat: wat merkt deze luisteraar ervan? Voor het magazijn is het drukte om half acht. Voor de planner is het een rit die te laat vertrekt. Hier kies je, per persoon.\n\nWat nu: wat ga jij doen, of wat vraag je van hem?',
          ],
          why: [
            'De drie vragen komen uit het onderwijs, van Terry Borton (1970), als hulp bij terugkijken op een ervaring. Voor een update op je werk gebruiken we ze omdat het handig is.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Al twee weken staan er om zeven uur vier vrachtwagens voor de poort. Het magazijn gaat om half acht open. De eerste rit vertrekt daardoor een half uur te laat. De receptie krijgt boze chauffeurs aan de telefoon.\n\nJe loopt Ruud tegen het lijf, het hoofd planning. Hij vraagt: “Is er iets bij de poort?”',
            ask: 'Wat zeg je tegen Ruud? En wat laat je weg?',
            reveal: '“Ja, al twee weken staan er om zeven uur vier vrachtwagens te wachten tot het magazijn opengaat. Jouw eerste rit vertrekt daardoor een half uur te laat. Ik vraag het magazijn vandaag of er iemand om zeven uur kan beginnen. Je hoort het voor vier uur.”\n\nDe boze chauffeurs laat je weg: daar merkt Ruud niets van. Sta je bij de receptie, dan is dat juist je “dus wat”.',
          },
          ask: ['r1', 'r2'],
        },
        {
          id: 'same',
          title: 'Zelfde feiten, andere vraag',
          teach: [
            'Over die vrachtwagens kun je vier verhalen vertellen. “Wat vind jij van vaste tijden?” “Heb je dit eerder opgelost?” “Wat is er aan de hand?” “Wat stel je voor?” De feiten zijn hetzelfde, je eerste zin niet.\n\nSoms passen er twee: in je nieuws zit ook een voorstel. Kijk dan wat hij hierna moet doen. Iets weten, of ja zeggen?',
            'En soms past er geen. “Staan ze er nu ook?” krijgt gewoon “ja, drie”. Een raamwerk maakt daar een toespraak van.\n\nIs er gevaar, dan roep je. Over de volgorde denk je dan niet na.',
          ],
          why: [
            'Je eerste zin volgt uit de vraag. Begin je met een ander soort verhaal, dan zoekt de ander naar het antwoord terwijl jij doorpraat.',
            'Een kort antwoord op een korte vraag kan zo klaar zijn. Dan heeft de ander tijd over voor wat hij verder nog wilde vragen.',
          ],
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'round',
          title: 'Kies zelf, en praat',
          teach: [
            'Nu een ronde Spreekstructuren, over een stand-up bij een klant. Als je al verder bent in die oefening, kies je zelf de volgorde. Bedenk eerst tegen wie je praat en wat die hierna wil weten.\n\nMerk je halverwege dat je de verkeerde koos? Begin niet opnieuw. Maak je zin af en ga naar het stuk dat de ander nodig heeft.',
          ],
          why: [
            'Een verkeerde keuze merk je vaak pas onder het praten: de volgende stap wil niet. Dat overkomt je beter hier dan bij de klant.',
          ],
          drill: { id: 'frame', promptId: 'frame:f03' },
          ask: ['r5'],
        },
      ],
      said: 'Wat een ervaren collega je kan zeggen: “Mooi verhaal. Maar dat vroeg hij niet.”',
      recall: [
        {
          q: 'Vier mensen vragen je iets. Koppel elke vraag aan de volgorde die erbij past.',
          kind: 'match',
          hint: 'Zeg bij elke vraag eerst in één woord wat hij wil horen.',
          pairs: [
            ['“Zou jij iedereen op vrijdag thuis laten werken?”', 'Punt, reden, voorbeeld, punt'],
            ['“Vertel eens over een klus die flink tegenzat.”', 'Situatie, taak, actie, resultaat'],
            ['“Ik zag een mail over de verhuizing. Wat speelt er?”', 'Wat, dus wat, wat nu'],
            ['“Jij had een idee voor dat volle archief?”', 'Probleem, oplossing, voordeel'],
          ],
          why: 'Zou jij: een mening. Vertel eens: iets wat je hebt meegemaakt. Wat speelt er: nieuws. Een idee: een voorstel.',
        },
        {
          q: 'De zij-ingang gaat maandag drie weken dicht. Je vertelt het aan het hoofd van de receptie. Welke zin is haar “dus wat”?',
          hint: 'Loop in gedachten maandagochtend een uur met haar mee.',
          options: [
            '“Er komt een nieuwe vloer in, en die moet goed drogen.”',
            '“Kun jij maandag een bordje bij de ingang zetten?”',
            '“Het stond vorige week al in de nieuwsbrief.”',
            '“Bezoekers staan straks bij een deur die niet opengaat.”',
          ],
          answer: '“Bezoekers staan straks bij een deur die niet opengaat.”',
          why: 'Dit is wat zij ervan merkt. De nieuwe vloer is de oorzaak. Het bordje is een goede volgende stap, maar zonder deze zin weet ze niet waarom.',
        },
        {
          q: 'Je belt een collega van IT. Zet je zinnen in de volgorde wat, dus wat, wat nu.',
          kind: 'order',
          hint: 'Welke zin kun je pas begrijpen als je de andere twee kent?',
          items: [
            '“De paslezer bij de hoofdingang weigert vanochtend de helft van de pasjes.”',
            '“Daardoor staan er nu twintig mensen buiten in de rij.”',
            '“Kun jij hem opnieuw starten? Ik laat ze zolang via de receptie binnen.”',
          ],
          why: 'Eerst wat er is, dan wat het betekent, dan wat jij doet en wat hij kan doen. Begin je met de vraag, dan vraagt hij meteen: hoezo?',
        },
        {
          q: 'Je hebt een dag meegelopen met de schoonmaak. Het hoofd facilitair vraagt: “En, moet ik iets aan het rooster doen?” Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Welk soort vraag stelt hij: wat je zag, of wat je ervan vindt?',
          options: [
            '“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”',
            '“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”',
            '“Het rooster is gemaakt toen er nog twee keer zoveel mensen zaten.”',
            '“Ik liep mee vanaf zes uur, en toen viel me meteen al iets op.”',
          ],
          answer: '“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”',
          close: '“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”',
          why: 'Hij vraagt om jouw oordeel, dus daar begin je. De zin over twee keer legen is een sterk begin als hij vraagt wat je hebt gezien. Nu moet hij zelf bedenken wat jij ervan vindt.',
        },
        {
          q: 'De directeur steekt zijn hoofd om de deur: “Is dat gedoe bij de poort vandaag opgelost?” Vandaag niet; vanaf morgen begint er iemand om zeven uur. Wat zeg je?',
          hint: 'Hij houdt de deurklink nog vast.',
          options: [
            '“Bijna. Het magazijn heeft er vandaag hard aan gewerkt.”',
            '“Om zeven uur stonden er vier wagens, en dat raakte de eerste rit.”',
            '“Nee, morgen wel. Dan begint er iemand om zeven uur.”',
            '“Heb je even? Dan vertel ik je het verhaal van de poort.”',
          ],
          answer: '“Nee, morgen wel. Dan begint er iemand om zeven uur.”',
          why: 'Hij stelt een korte vraag en heeft weinig tijd. Het verhaal over de wagens en de rit is keurig opgebouwd, maar hij weet daarna nog niet of het opgelost is.',
        },
        {
          q: 'Je vertelt Ruud hoe jullie bij een andere klant de wachtrij oplosten. Halverwege zegt hij: “Ja, maar wat wil je nu híér?” Wat zeg je?',
          hint: 'Welk stuk van je verhaal is nu nog nuttig voor hem?',
          options: [
            '“Nog twee zinnen, dan snap je waarom ik dit vertel.”',
            '“Hier zou ik de vroege ritten een vaste tijd geven.”',
            '“Sorry, ik begin opnieuw, dan wordt het duidelijker.”',
            '“Daar duurde het een maand, dat moet je wel weten.”',
          ],
          answer: '“Hier zou ik de vroege ritten een vaste tijd geven.”',
          why: 'Zijn vraag is nu wat jij voorstelt, dus daar ga je heen. Opnieuw beginnen voelt netjes, maar dan hoort hij het begin twee keer en wacht hij nog langer.',
        },
      ],
      practice: [
        {
          q: 'Je oma vraagt op haar verjaardag: “Wat doe jij nou eigenlijk de hele dag?” Welk antwoord geef je?',
          hint: 'Ze wil het morgen aan de buurvrouw kunnen vertellen.',
          options: [
            '“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”',
            '“Ik ben junior consultant. Ik help klanten met Lean.”',
            '“De situatie was dat een klant zijn levertijd niet haalde, en mijn taak was…”',
            '“Dat verschilt echt per dag, oma. Gisteren was ik bij een klant.”',
          ],
          answer: '“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”',
          why: 'Dit kan ze doorvertellen. Je functie klopt, maar daar heeft ze een woordenboek bij nodig. En STAR bewaar je voor een sollicitatie, niet voor bij de taart.',
        },
      ],
      situation: {
        scene: 'Je loopt met de locatiemanager van een voedselfabriek naar buiten. Hij vraagt: “Nog iets gezien deze week?” De avondploeg gebruikt de nieuwe weegschaal niet, omdat hij te ver van de lijn staat. Ze wegen nog op de oude, en die geeft geen cijfers door. Jij wilt hem morgen met de ploegleider dichterbij zetten.',
        ask: 'Kies je volgorde en zeg het in hooguit vier zinnen.',
        model: '“Ja, de avondploeg gebruikt de nieuwe weegschaal niet, want hij staat te ver van de lijn. Jij mist daardoor de cijfers van de avond. Ik wil hem morgen met de ploegleider dichterbij zetten. Vind je dat goed?”',
        rubric: [
          'Je begint met wat er aan de hand is, niet met wat je vindt',
          'Je zegt wat hij er zelf van merkt',
          'Je eindigt met wat er nu gebeurt',
        ],
      },
      sayIt: 'Neem één ding van je werk van vandaag. Vertel het eerst als nieuws, en daarna als voorstel. Hoor je dat je eerste zin verandert?',
      terms: [
        { term: 'raamwerk', def: 'Een vaste volgorde voor wat je gaat vertellen.' },
        { term: 'dus wat', def: 'Het stukje van je nieuws waarin je zegt wat deze luisteraar ervan merkt.' },
      ],
    },
    {
      id: 'speak.structure.mt',
      gist: 'Breng het MT in twee minuten naar één besluit, en laat je opbouw los zodra zij iets anders nodig hebben.',
      title: 'Twee minuten voor het MT',
      pre: [
        {
          q: 'Je krijgt twee minuten in het MT en hebt een besluit nodig. Iedereen aan tafel kent je project. Waar gaat de meeste tijd naartoe?',
          hint: 'Wat weten zij nog niet als ze gaan zitten?',
          options: [
            'Waarom het project begon, zodat iedereen er weer in zit',
            'Hoe je hebt gemeten, zodat ze niet over cijfers beginnen',
            'Wat er goed ging, zodat ze met een goed gevoel kiezen',
            'Wat er nu veranderd is, en wat jij van ze nodig hebt',
          ],
          answer: 'Wat er nu veranderd is, en wat jij van ze nodig hebt',
          why: 'Het begin kennen ze. Wat er veranderd is, is de reden dat je er vandaag zit. Over je metingen vragen ze vanzelf iets als ze twijfelen; heb dat antwoord dus klaar.',
        },
      ],
      parts: [
        {
          id: 'build',
          title: 'Van bekend naar besluit',
          teach: [
            'Voor een collega is wat, dus wat, wat nu genoeg. In het MT moet er ook gekozen worden, en dan helpt SCQA: situatie, complicatie, vraag, antwoord (situation, complication, question, answer).\n\nDe eerste drie zijn van Barbara Minto. Je kent ze uit Projecten, uit “Het voorstel schrijven”. Op papier leg je de situatie uit. Hier krijgt ze één zin, want ze weten het al.',
            '“In mei keurde het lab een partij binnen drie dagen goed. Met de nieuwe sauzen duurt het weer vijf dagen. Wachten we tot het lab eraan gewend is, of helpen we nu? Ik adviseer helpen: vier weken lang twee dagen een extra analist, vanaf maandag.”\n\nDe tweede zin is de complicatie: daardoor valt er vandaag iets te kiezen. In de laatste zin hoor je wie, hoeveel en vanaf wanneer. Daar kunnen ze ja op zeggen.',
          ],
          why: [
            'Een lange situatie voelt veilig, omdat niemand het ermee oneens is. Maar je twee minuten lopen gewoon door.',
            'Op “we moeten het lab beter helpen” knikt iedereen, en daarna gebeurt er niets. Pas bij een naam, een aantal en een datum kan iemand ja of nee zeggen.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'order',
          title: 'Het besluit eerst of laatst?',
          teach: [
            'Met SCQA komt je advies als laatste. In Projecten, in “Voor de directie”, begin je juist met het besluit. Wat doe je?\n\nWeten ze dat er iets te kiezen valt, begin dan met het besluit: “Ik heb vandaag een extra analist nodig, vier weken lang.” Daarna pas waarom.\n\nKomt je vraag uit de lucht vallen, geef dan eerst één zin situatie en één zin complicatie. Bij twijfel gaat het besluit voorop: wie de aanloop mist, vraagt ernaar.',
          ],
          why: [
            'Zonder aanleiding klinkt een besluit als een bestelling. Kennen ze de aanleiding al, dan zitten ze te wachten tot je zegt wat je wilt. Dit is een afweging uit de praktijk.',
          ],
          ask: ['r2'],
        },
        {
          id: 'round',
          title: 'Een ronde voor het MT',
          teach: [
            'Nu een ronde Spreekstructuren: je praat een MT bij over de doorlooptijd.\n\nBedenk eerst je zin met het besluit: wat, hoeveel, vanaf wanneer. Dan de zin waarmee je begint. Wat ertussen moet, is minder dan je denkt.',
          ],
          why: [
            'Weet je waar je uitkomt, dan durf je onderweg te schrappen. Begin je bij het begin, dan is je tijd vaak op vóór je vraag.',
          ],
          drill: { id: 'frame', promptId: 'frame:f45' },
          ask: ['r3'],
        },
        {
          id: 'drop',
          title: 'Als ze je onderbreken',
          teach: [
            'Je zit bij je tweede zin, en de directeur vraagt: “Wat kost die analist?” Geef het getal, nu. Dan één zin terug naar je besluit: “Ongeveer 3.000 euro. Mag ze maandag beginnen?”\n\nMet “daar kom ik zo op” red je je opbouw, niet je besluit. Hij zit op dat getal te wachten.',
            'Soms moet je hele verhaal weg. Zegt het hoofd van het lab: “Mijn mensen trekken dit niet meer”, dan is dat nu het onderwerp. Ga erop in en vraag wat ze nodig heeft. Je update kan op de mail.\n\nEen raamwerk helpt jou om te praten. Voor hen hoeft het niet af.',
          ],
          why: [
            'Wie je onderbreekt, laat horen waar hij over nadenkt. Dat is nuttiger dan de zin die je had voorbereid.',
            'Praat je door over cijfers als iemand vertelt dat het niet meer gaat, dan herinneren ze zich dat, en niet je cijfers.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je vraagt het MT om zes weken vaste tijden te proberen voor de vier vroege vrachtwagens.\n\nNa twee zinnen zegt de directeur: “Vaste tijden? Dat hebben we drie jaar geleden geprobeerd. Dat werd niks.” Jij weet van Ruud dat het toen om alle ritten ging, de hele dag.',
            ask: 'Wat zeg je? En wat doe je met de rest van je verhaal?',
            reveal: '“Klopt, en toen gold het voor alle ritten. Nu gaat het om de vier vroegste, zes weken lang. Mag ik maandag beginnen?”\n\nHij heeft gelijk, je noemt het verschil, en je vraagt je besluit. De rest van je verhaal laat je zitten.\n\nWist je niets van drie jaar geleden? Zeg dat dan, en vraag wat er toen misging. Doen alsof je het wist, merkt hij.',
          },
          ask: ['r4', 'c0'],
        },
        {
          id: 'reply',
          title: 'Twee minuten, met een onderbreking',
          teach: [
            'Nu hardop. In het voorjaar zijn de lekken in de perslucht gerepareerd, en het verbruik daalde. Sinds de zomer stijgt het weer, want niemand zoekt nog naar nieuwe lekken.\n\nDit besluit wil je: een monteur zoekt elke maand een halve dag naar lekken, vanaf januari.\n\nDe feiten blijven straks in beeld. Praat het MT in hooguit een minuut bij en vraag dat besluit. Daarna komt er iemand tussen. Geef hem antwoord, en ga dan terug naar je besluit.',
          ],
          why: [
            'Een update oefenen lukt ook voor de spiegel. Terugkomen bij je besluit nadat iemand je uit je verhaal haalt, oefen je alleen zo.',
          ],
          voice: {
            kind: 'reply',
            text: 'Voorjaar: lekken gerepareerd, verbruik omlaag. Sinds de zomer: verbruik omhoog, niemand zoekt nog naar nieuwe lekken. Besluit: een monteur zoekt elke maand een halve dag, vanaf januari.',
            lines: [
              'Jij had iets over de perslucht. De lekken zijn in het voorjaar gerepareerd, en toch stijgt het verbruik weer. Je hebt twee minuten.',
              'Wacht even. Elke maand een monteur die lekken zoekt? Ze waren toch gerepareerd? Waarom zitten we hier dan weer?',
            ],
            seconds: 120,
            measure: ['pauses', 'pace'],
            check: ['decisionSaid', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je een directeur kunt horen zeggen: “Prima verhaal. En wat wil je nu van ons?”',
      recall: [
        {
          q: 'Je praat het MT bij over de helpdesk. Zet je zinnen in de volgorde situatie, complicatie, vraag, antwoord.',
          kind: 'order',
          hint: 'Welke zin kunnen ze zelf al vertellen? Daar begin je.',
          items: [
            '“In maart loste de helpdesk de meeste vragen dezelfde dag op.”',
            '“Sinds de nieuwe laptops blijven vragen drie dagen liggen.”',
            '“Wachten we tot het zakt, of zetten we er iemand bij?”',
            '“Ik adviseer één stagiair erbij, tot eind februari.”',
          ],
          why: 'Ze beginnen bij iets bekends, dan verandert er iets, en daaruit volgt de vraag. Je advies geeft er antwoord op, met een aantal en een einddatum.',
        },
        {
          q: 'Je sluit je update over het lab af. Op welke zin kan het MT vandaag ja of nee zeggen?',
          hint: 'Stel dat ze ja zeggen. Wie doet er dan maandag iets anders?',
          options: [
            '“Ik stel voor dat we het lab de komende tijd echt beter steunen.”',
            '“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”',
            '“Ik hoor graag van jullie hoe we hier samen mee verder gaan.”',
            '“Ik wil dat het lab voor de zomer weer net zo snel is als eerst.”',
          ],
          answer: '“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”',
          why: 'Wie, hoeveel en vanaf wanneer: daar kunnen ze over beslissen. Weer net zo snel als eerst is een mooi doel, maar na hun ja weet nog niemand wat hij moet doen.',
        },
        {
          q: 'Vorige maand vroeg het MT je om twee plekken voor het archief te vergelijken. Vandaag kom je terug, en iedereen van toen zit er weer. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Waar hebben ze een maand op gewacht?',
          options: [
            '“Jullie vroegen me vorige maand om twee plekken te vergelijken.”',
            '“Beide plekken hebben voordelen, en die loop ik even met jullie na.”',
            '“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”',
            '“Het archief is een stuk groter dan de meesten van ons dachten.”',
          ],
          answer: '“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”',
          close: '“Jullie vroegen me vorige maand om twee plekken te vergelijken.”',
          why: 'Ze weten dat er iets te kiezen valt, dus het advies kan voorop. De zin over vorige maand is beter als er nieuwe mensen aan tafel zitten: die missen anders de aanleiding.',
        },
        {
          q: 'Er staat sinds september ’s nachts een eigen monteur, als proef. Het MT weet dat. Je hebt twee minuten en wilt dat de proef doorloopt. Welke zinnen houd je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Schrap een zin en kijk of ze nog kunnen kiezen.',
          options: [
            '“Sinds september is er ’s nachts een eigen monteur.”',
            '“Over het storingsformulier deden we eerst drie weken.”',
            '“De dagploeg leent hem nu twee nachten per week.”',
            '“De ploegleiders hebben fijn meegewerkt aan de proef.”',
            '“Ik vraag jullie: houd hem tot maart in de nacht.”',
          ],
          answers: [
            '“Sinds september is er ’s nachts een eigen monteur.”',
            '“De dagploeg leent hem nu twee nachten per week.”',
            '“Ik vraag jullie: houd hem tot maart in de nacht.”',
          ],
          why: 'Eén zin over wat ze weten, één over wat er schuurt, en je besluit. Het formulier is voorbij. Het compliment is terecht, maar geef dat aan de ploegleiders zelf.',
        },
        {
          q: 'Bij je tweede zin vraagt de financieel directeur: “En wat gaat dat kosten?” Je hebt één offerte van 8.000 euro. De tweede komt vrijdag. Wat zeg je?',
          hint: 'Wat schrijft ze na jouw antwoord op haar blaadje?',
          options: [
            '“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”',
            '“Dat zoek ik nog uit, vrijdag weet ik het bedrag zeker.”',
            '“Dat valt mee, als je ziet wat een dag stilstand ons kost.”',
            '“Dat hangt af van de offertes. Ik heb de tweede nog niet.”',
          ],
          answer: '“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”',
          why: 'Ze krijgt het getal dat je hebt, en je zegt wat er nog ontbreekt. “Ik heb de tweede nog niet” is eerlijk, maar je weet meer dan dat. En “dat valt mee” is geen getal.',
        },
        {
          q: 'Je vroeg het MT om een stagiair voor de helpdesk, tot maart. Iemand zegt: “Die laptops zijn toch allang uitgedeeld?” Welk antwoord brengt je terug bij je besluit?',
          hint: 'Hij krijgt antwoord. Waar eindigt jouw laatste zin?',
          options: [
            '“Klopt, en daar heeft de helpdesk flink hard voor gewerkt.”',
            '“Ik pak de cijfers van de helpdesk erbij, dan zie je het zelf.”',
            '“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”',
            '“Klopt. Nieuwe laptops geven nu eenmaal gedoe, dat zakt wel weer.”',
          ],
          answer: '“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”',
          why: 'Hij krijgt gelijk en een antwoord, en jij staat weer bij je vraag. Met de cijfers erbij wordt het een gesprek over laptops, en je twee minuten zijn bijna om.',
        },
      ],
      practice: [
        {
          q: 'Je praat het MT bij over de drukte in de expeditie. Het hoofd expeditie zegt zacht: “Er zitten al twee van mijn mensen ziek thuis.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Kijk even niet naar je papier, maar naar haar.',
          options: [
            '“Juist daarom heb ik dit besluit vandaag van jullie nodig.”',
            '“Dat wist ik niet. Wat heb je deze week van ons nodig?”',
            '“Goed dat je het zegt. Ik zet het in de volgende update.”',
            '“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”',
          ],
          answer: '“Dat wist ik niet. Wat heb je deze week van ons nodig?”',
          close: '“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”',
          why: 'Je legt je verhaal weg en vraagt door. Kort afmaken is goed als het besluit echt vandaag moet. Met “juist daarom” gebruik je haar zieke mensen als argument, en dat voelt de hele tafel.',
        },
      ],
      situation: {
        scene: 'MT van een netbeheerder. Wie een nieuwe aansluiting aanvroeg, kreeg in mei binnen een week antwoord. Nu duurt het drie weken, door de vele aanvragen voor laadpalen. Jij wilt twee mensen van Beheer, één dag per week, vanaf maandag tot en met januari. Het MT weet dat je om hulp komt vragen. Halverwege vraagt de directeur: “Kan dat niet automatisch?” Dat kan, maar pas na de zomer.',
        ask: 'Geef je update in een paar zinnen, en antwoord op de onderbreking.',
        model: '“Ik vraag jullie om twee mensen van Beheer, één dag per week, vanaf maandag tot en met januari. In mei kreeg een klant binnen een week antwoord. Nu duurt het drie weken, door de aanvragen voor laadpalen.” (de directeur vraagt) “Ja, dat kan, maar pas na de zomer. Tot die tijd liggen de aanvragen er. Mogen die twee maandag beginnen?”',
        rubric: [
          'Je zegt welk besluit je nodig hebt: wie, hoeveel, tot wanneer',
          'Wat ze al weten, kost je hooguit één of twee zinnen',
          'Je geeft de directeur eerst antwoord en vraagt dan weer om je besluit',
        ],
      },
      sayIt: 'Voor welk besluit heb jij nu iemand boven je nodig? Zeg alleen die zin: wie, hoeveel, vanaf wanneer.',
      terms: [
        { term: 'SCQA', def: 'Een volgorde naar een besluit: situatie, complicatie, vraag, antwoord.' },
        { term: 'complicatie', def: 'Wat er veranderd is, waardoor er nu iets te kiezen valt.' },
      ],
    },
  ],
};

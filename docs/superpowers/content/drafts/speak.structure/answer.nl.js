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
            '“De leverancier stuurt maandag pas, dus het wordt dinsdag.”',
            '“Vrijdag wordt krap, maar misschien lukt het nog.”',
            '“Nee, vrijdag lukt niet. Het wordt dinsdag.”',
            '“Bijna. We wachten nog op gegevens van de leverancier.”',
          ],
          answer: '“Nee, vrijdag lukt niet. Het wordt dinsdag.”',
          why: 'Ze vroeg of het vrijdag wordt, en dat weet ze nu. Begin je bij de leverancier, dan hoort ze hetzelfde nieuws, maar pas achteraan. En “krap” of “bijna” klinkt alsof vrijdag nog kan.',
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
          model: { id: 'speak.structure.first.behind', after: 0 },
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
          model: { id: 'speak.structure.first.unknown', after: 0 },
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
          q: 'Een collega van verkoop vraagt: “Kan mijn klant woensdag bij de lijn komen kijken?” Die dag is er onderhoud en mag er geen bezoek bij. Hij geeft jouw antwoord meteen door, en de klant mag niet voor niets komen. Wat zeg je?',
          hint: 'Hij heeft de klant aan de andere lijn. Wat kan hij na jouw eerste woorden doorgeven?',
          options: [
            '“Nee, woensdag niet. Donderdag draait de lijn weer.”',
            '“Donderdag is beter, want woensdag is er onderhoud.”',
            '“Woensdag is er onderhoud, dus dan staat de lijn stil.”',
            '“Dat wordt lastig. Ik vraag het na bij het onderhoud.”',
          ],
          answer: '“Nee, woensdag niet. Donderdag draait de lijn weer.”',
          why: 'Hij vroeg of het kan, en hij hoort meteen van niet. “Donderdag is beter” lijkt erop, maar klinkt als een voorkeur: dan zegt hij woensdag misschien toch toe. En navragen hoeft niet, want je weet het al.',
        },
        {
          q: 'Je staat al een uur met een stopwatch aan de lijn. De ploegleider vraagt: “Hoe lang blijf je nog?” Je weet niet waarom hij dat vraagt. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Er kunnen twee dingen spelen. Met welke zin kom je achter allebei?',
          options: [
            '“Sta ik in de weg? Dan kom ik morgen terug met de stopwatch.”',
            '“Tot een uur of drie, dan heb ik genoeg metingen.”',
            '“Nog wel even. Ik wil aan deze lijn ook nog een wissel zien.”',
            '“Tot een uur of drie. Sta ik jullie hier in de weg?”',
          ],
          answer: '“Tot een uur of drie. Sta ik jullie hier in de weg?”',
          close: '“Tot een uur of drie, dan heb ik genoeg metingen.”',
          why: 'Hij krijgt zijn tijd, en hij kan zeggen wat er speelt. Met je metingen als reden is het ook goed, als hij alleen de tijd wil weten. Maar dat weet je hier niet. Vraag je eerst of je in de weg staat, dan wacht hij nog op zijn antwoord.',
        },
        {
          q: 'Je manager belt: “Passen die nieuwe pallets in ons rek?” Je hebt het nog niet gemeten. Ze moet overmorgen beslissen of ze de pallets bestelt. Wat zeg je?',
          hint: 'Ze moet straks iets tegen de leverancier zeggen. Waar heeft ze dan iets aan?',
          options: [
            '“Waarschijnlijk wel. Volgens de leverancier is het een gewone maat.”',
            '“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”',
            '“Weet ik nog niet. Ik zoek het uit en laat het je snel weten.”',
            '“Ik denk het wel, maar ik meet het morgen voor de zekerheid na.”',
          ],
          answer: '“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”',
          why: 'Nu weet ze waar ze aan toe is, en wanneer ze meer hoort. “Ik laat het je snel weten” is net zo eerlijk, maar dan moet ze je straks zelf bellen. En “waarschijnlijk wel” geeft ze misschien door alsof het vaststaat.',
        },
        {
          q: 'De klant vraagt: “Is de presentatie af?” In welke antwoorden hoort hij dat in de eerste zin? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat de verbinding na elke eerste zin wegvalt. Weet hij het dan?',
          options: [
            '“Op één pagina na. Die krijg ik vanmiddag van Ruud.”',
            '“Ruud heeft er vanochtend naar gekeken. Hij is bijna af.”',
            '“Nee, de cijfers van mei ontbreken nog. Morgen wel.”',
            '“Ik was gisteravond nog met de presentatie bezig. Ja, hij is af.”',
            '“Ja, hij staat in de projectmap. Kijk maar even.”',
          ],
          answers: [
            '“Op één pagina na. Die krijg ik vanmiddag van Ruud.”',
            '“Nee, de cijfers van mei ontbreken nog. Morgen wel.”',
            '“Ja, hij staat in de projectmap. Kijk maar even.”',
          ],
          why: 'Ja, nee en “op één pagina na” zijn alle drie een antwoord. Bij de andere twee staat het antwoord er ook, maar pas in de tweede zin. De eerste gaat over Ruud of over jouw avond.',
        },
        {
          q: 'Je manager wil weten of jullie de datum halen. In je proefopname hoor je jezelf: “Nou, kijk, de laatste test is gelukt, dus we halen het.” Hoe zeg je het de tweede keer?',
          hint: 'Stel dat ze na vier woorden doorloopt. Met welke versie weet ze genoeg?',
          options: [
            '“De laatste test is gelukt, dus we halen het.”',
            '“Het ziet er goed uit, de laatste test is gelukt.”',
            '“We halen het, want de laatste test is gelukt.”',
            '“De testen liepen eerst stroef, maar we halen het.”',
          ],
          answer: '“We halen het, want de laatste test is gelukt.”',
          why: 'Nu begint je zin bij het antwoord. Haal je alleen “nou, kijk” weg, dan is het al korter, maar staat de reden nog vooraan. “Het ziet er goed uit” is minder dan je weet.',
        },
      ],
      practice: [
        {
          q: 'Je werkt als consultant bij een klant en iemand stelt je deze vragen. Wat wil diegene waarschijnlijk eigenlijk weten?',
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
          q: 'In een overleg vraagt iemand of nieuwe planners eerst een week op de vloer moeten meelopen. Jij zegt: “Ja, want dan leren ze de praktijk kennen.” Een collega twijfelt nog. Wat voeg je toe?',
          hint: 'Stel dat je het zelf hoort en je twijfelt. Wat zou je dan terugvragen?',
          options: [
            'Een tweede reden, zodat je niet op één argument leunt',
            'Een keer dat je zag wat er zonder zo’n week misging',
            'Een voorbehoud, want bij jullie kan het anders liggen',
            'Een samenvatting, zodat hij je mening goed onthoudt',
          ],
          answer: 'Een keer dat je zag wat er zonder zo’n week misging',
          why: 'Je punt en je reden heeft hij al. Met iets wat echt gebeurd is, ziet hij waarom die reden telt. Een tweede reden lijkt sterker, maar dan heeft hij twee beweringen en nog niets om voor zich te zien.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Punt, reden, voorbeeld, punt',
          model: { id: 'speak.structure.prep.steps', after: 0 },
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
          q: 'Iemand vraagt: “Moeten we de klant echt elke week bellen?” Jij vindt van wel en wilt dat meteen zeggen. Zet je vier zinnen in een goede volgorde.',
          kind: 'order',
          hint: 'Zoek eerst de zin die ook zonder de andere een antwoord is.',
          items: [
            '“Ja, bel hem elke week, ook als er niets speelt.”',
            '“Want dan hoort hij het van ons en niet van een ander.”',
            '“Neem april: toen las hij in een mail van de vervoerder dat zijn order later kwam.”',
            '“Dus: elke week bellen, al is het twee minuten.”',
          ],
          why: 'Eerst wat je vindt, dan waarom, dan de keer dat het misging. Met “dus” kom je terug bij je punt.',
        },
        {
          q: 'Je vindt dat operators hun uitval zelf moeten tellen. Je reden: wie zelf telt, vertrouwt het cijfer. Welk voorbeeld past daarbij?',
          hint: 'Plak achter elk voorbeeld: “…en daarom vertrouwen ze het cijfer.”',
          options: [
            '“Op lijn 2 tellen ze zelf. Dat kost ze vijf minuten per dienst.”',
            '“Op lijn 2 tellen ze zelf. Het cijfer hangt groot bij de machine.”',
            '“Op lijn 2 tellen ze zelf. De uitval is er flink gedaald.”',
            '“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”',
          ],
          answer: '“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”',
          why: 'Hier zie je de reden gebeuren: ze tellen zelf, en de twijfel is weg. Minder uitval is het mooiste nieuws, maar het hoort bij een andere reden: dat tellen helpt. Of ze het cijfer vertrouwen, weet je dan nog niet.',
        },
        {
          q: 'Je vertelt over een bestelling die twee keer was ingevoerd. Een collega zegt: “Ja, maar dat is één keer gebeurd. Gebeurt het vaker?” Je weet het niet. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Hij heeft een punt. Wat weet je wel, en wat weet je nog niet?',
          options: [
            '“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”',
            '“Klopt, maar die ene keer kostte ons wel een halve dag.”',
            '“Klopt, maar wat één keer kan, gebeurt vast wel vaker.”',
            '“Klopt. Dan zoek ik een voorbeeld dat vaker voorkomt.”',
          ],
          answer: '“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”',
          close: '“Klopt, maar die ene keer kostte ons wel een halve dag.”',
          why: 'Je geeft hem gelijk en zegt wat je voorbeeld wel laat zien. De halve dag is een sterk antwoord als één keer al te veel is. Hier wil hij weten of het vaker gebeurt. “Vast wel vaker” maakt het groter dan je weet.',
        },
        {
          q: 'Je vindt dat managers vaker op de vloer moeten zijn. Je voorbeeld: een manager zag tijdens een rondje een plas water waar iedereen al een week omheen liep. Welke reden hoort daarbij?',
          hint: 'Wat deed de manager in dit voorbeeld, en wat deden de anderen?',
          options: [
            '“Dan horen managers van de mensen zelf wat er speelt.”',
            '“Dan zien managers wat niemand nog meldt.”',
            '“Dan lossen managers kleine dingen meteen op.”',
            '“Dan merken mensen dat managers op veiligheid letten.”',
          ],
          answer: '“Dan zien managers wat niemand nog meldt.”',
          why: 'Iedereen liep eromheen en niemand zei iets: dat is wat de plas laat zien. “Van de mensen zelf horen” ligt dichtbij, maar hier vertelde juist niemand iets. Voor die reden heb je een ander voorbeeld nodig.',
        },
        {
          q: 'Je begon je korte betoog met: “Hang de instructie op de machine, niet in een map.” Aan het eind wil je dat punt nog eens zeggen. Welke zinnen doen dat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat iemand pas bij je laatste zin binnenkomt. Weet hij dan wat je wilt?',
          options: [
            '“Dus laten we eens goed kijken naar die instructie op de machine.”',
            '“Dus: ophangen, daar waar je hem nodig hebt.”',
            '“Zo hoeft niemand meer in een map te bladeren.”',
            '“Hoe zien jullie dat: op de machine of in de map?”',
            '“Daarom zou ik hem op de machine hangen.”',
          ],
          answers: [
            '“Dus: ophangen, daar waar je hem nodig hebt.”',
            '“Daarom zou ik hem op de machine hangen.”',
          ],
          why: 'In deze twee hoor je weer wat je wilt. “Eens goed kijken” is minder dan je net vroeg, en niet meer bladeren is een reden. Meningen van anderen vraag je liever ná je punt, in een aparte zin.',
        },
      ],
      practice: [
        {
          q: 'Je neefje zegt tegen zijn vader: “Ik wil tot één uur op het feest blijven. Dan kan ik met de rest terugfietsen. Vorige keer moest ik om elf uur weg en fietste ik alleen.” Welke slotzin maakt zijn verhaal af?',
          hint: 'Zijn vader heeft zijn mond al open. Wat moet hij als laatste horen?',
          options: [
            '“En om elf uur wordt het daar net een beetje leuk.”',
            '“Dus ik wil niet nog een keer in m’n eentje terugfietsen.”',
            '“Dus mag ik tot één uur? Dan fiets ik met de rest.”',
            '“Dus wat vind jij eigenlijk een normale tijd, pap?”',
          ],
          answer: '“Dus mag ik tot één uur? Dan fiets ik met de rest.”',
          why: 'Hij komt terug bij wat hij wil. Eindigt hij bij het fietsen, dan zegt zijn vader: “Dan haal ik je om elf uur op.” Met “wat vind jij een normale tijd” geeft hij zijn punt weg.',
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
          q: 'Een teamleider vraagt: “Wat is er bij de poort aan de hand?” Met welke zin begin je?',
          hint: 'Leg zijn vraag naast elke zin. Wat wil hij straks weten?',
          options: [
            '“Om zeven uur staan er vier wagens voor een dichte poort.”',
            '“Ik vind dat we bij de poort met vaste tijden moeten werken.”',
            '“Met vaste tijden kunnen we de rij bij de poort oplossen.”',
            '“Bij een vorige klant hadden ze ook zo’n rij bij de poort.”',
          ],
          answer: '“Om zeven uur staan er vier wagens voor een dichte poort.”',
          why: 'Hij vraagt naar nieuws: wat gebeurt daar? Vaste tijden kunnen een goed idee zijn, maar dat kan hij pas wegen als hij weet wat er speelt. De vorige klant bewaar je tot hij vraagt of je dit vaker zag.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Wat wil de ander weten?',
          model: { id: 'speak.structure.pick.four', after: 0 },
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
          model: { id: 'speak.structure.pick.news', after: 0 },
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
          q: 'Vier mensen vragen je iets. In welke volgorde bouw je elk antwoord op?',
          kind: 'match',
          hint: 'Zeg bij elke vraag eerst in één woord wat hij wil horen.',
          pairs: [
            ['“Zou jij iedereen op vrijdag thuis laten werken?”', 'Punt, reden, voorbeeld, punt'],
            ['“Vertel eens over een klus die flink tegenzat.”', 'Situatie, taak, actie, resultaat'],
            ['“Ik zag een mail over de verhuizing. Wat speelt er?”', 'Wat er is, wat het betekent, wat nu'],
            ['“Jij had een idee voor dat volle archief?”', 'Probleem, oplossing, voordeel'],
          ],
          why: 'Bij een mening wil iemand eerst je punt horen en dan waarom. Een ervaring vertel je als verhaal, van begin tot uitkomst. Bij nieuws hoort hij eerst wat er is en dan wat hij ermee moet. Een idee snapt hij pas als hij het probleem kent.',
        },
        {
          q: 'De zij-ingang gaat maandag drie weken dicht. Je vertelt het aan het hoofd van de receptie. Welke zin zegt wat zij daarvan gaat merken?',
          hint: 'Loop in gedachten maandagochtend een uur met haar mee.',
          options: [
            '“Er komt een nieuwe vloer in, en die moet goed drogen.”',
            '“Kun jij maandag een bordje bij de ingang zetten?”',
            '“Het magazijn moet drie weken omrijden met de pallets.”',
            '“Bezoekers staan straks bij een deur die niet opengaat.”',
          ],
          answer: '“Bezoekers staan straks bij een deur die niet opengaat.”',
          why: 'Dit is wat zij ervan merkt. Dat het magazijn moet omrijden is ook een gevolg, maar dan voor een ander. Het bordje is een goede volgende stap; zonder deze zin weet ze niet waarom.',
        },
        {
          q: 'Je belt een collega van IT over de paslezer bij de ingang. Zet je drie zinnen zo dat hij meteen snapt waarom je iets van hem vraagt.',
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
          q: 'Bij de middagronde van de schoonmaak zijn de bakken nog leeg. Jij vindt dat die ronde eruit kan. Het hoofd facilitair vraagt: “Moet ik iets aan het rooster doen?” Welke eerste zin geeft hem het beste antwoord?',
          kind: 'best',
          hint: 'Welk soort vraag stelt hij: wat je zag, of wat je ervan vindt?',
          options: [
            '“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”',
            '“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”',
            '“Bij een andere klant ging de middagronde eruit, en dat liep goed.”',
            '“Dat ligt eraan: wil je tijd winnen, of moet het vooral schoner?”',
          ],
          answer: '“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”',
          close: '“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”',
          why: 'Hij vraagt om jouw oordeel, dus daar begin je. De zin over twee keer legen is sterk als hij vraagt wat je hebt gezien. Nu moet hij zelf bedenken wat jij ervan vindt. De andere klant past goed als voorbeeld, ná je antwoord.',
        },
        {
          q: 'De directeur steekt zijn hoofd om de deur: “Is dat gedoe bij de poort vandaag opgelost?” Vandaag niet; vanaf morgen begint er iemand om zeven uur. Wat zeg je?',
          hint: 'Hij houdt de deurklink nog vast.',
          options: [
            '“Er stonden weer vier wagens, de rit was laat, en morgen is er iemand.”',
            '“Ja, zo goed als. Er is morgen iemand om zeven uur.”',
            '“Nee, morgen wel. Dan begint er iemand om zeven uur.”',
            '“De poort gaat te laat open. Ik stel voor dat er iemand eerder begint.”',
          ],
          answer: '“Nee, morgen wel. Dan begint er iemand om zeven uur.”',
          why: 'Hij vroeg of het vandaag is opgelost, dus het eerste woord is nee, met erachter wanneer wel. Begin je bij de wagens en de late rit, dan moet hij zijn antwoord zelf zoeken. “Zo goed als” klopt niet: vandaag is het nog niet opgelost.',
        },
        {
          q: 'Je vertelt Ruud hoe jullie bij een andere klant de wachtrij oplosten. Halverwege zegt hij: “Ja, maar wat wil je nu híér?” Wat zeg je?',
          hint: 'Welk stuk van je verhaal is nu nog nuttig voor hem?',
          options: [
            '“Nog twee zinnen, dan snap je waarom ik dit vertel.”',
            '“Hier zou ik de vroege ritten een vaste tijd geven.”',
            '“Daar kregen de vroege ritten toen een vaste tijd.”',
            '“Dat hoor ik graag eerst van jou: wat wil je zelf?”',
          ],
          answer: '“Hier zou ik de vroege ritten een vaste tijd geven.”',
          why: 'Zijn vraag is nu wat jij voorstelt, dus daar ga je heen. Twee zinnen klinkt weinig, maar hij heeft net gezegd dat hij genoeg over daar weet. Vraag je wat hij zelf wil, dan wacht hij nog steeds op jouw idee.',
        },
      ],
      practice: [
        {
          q: 'Je oma vraagt op haar verjaardag: “Wat doe jij nou eigenlijk de hele dag?” Je wilt dat ze het voor zich ziet en het aan de buurvrouw kan vertellen. Welk antwoord geef je?',
          hint: 'Ze wil het morgen aan de buurvrouw kunnen vertellen.',
          options: [
            '“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”',
            '“Ik ben junior consultant. Ik help klanten met Lean.”',
            '“Ik help klanten om hun processen beter te laten lopen.”',
            '“De situatie was dat een klant zijn levertijd niet haalde, en mijn taak was…”',
          ],
          answer: '“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”',
          why: 'Hier ziet ze iets voor zich, en ze kan het doorvertellen. “Processen” klinkt gewoon, maar dan vraagt de buurvrouw: welke processen? Een verhaal met situatie en taak past bij een sollicitatie, niet bij de taart.',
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
            'Hoe je in het project hebt gemeten, zodat ze je cijfers vertrouwen',
            'Wat je sinds de vorige keer deed, zodat ze voortgang zien',
            'Wat er veranderd is, zodat ze zien waarom er iets te kiezen valt',
          ],
          answer: 'Wat er veranderd is, zodat ze zien waarom er iets te kiezen valt',
          why: 'Wat er veranderd is, is de reden dat je er vandaag zit. Vertellen wat je allemaal deed voelt netjes, maar daar hoeven ze niets over te besluiten. Over je metingen vragen ze vanzelf als ze twijfelen; heb dat antwoord dus klaar.',
        },
      ],
      parts: [
        {
          id: 'build',
          title: 'Van bekend naar besluit',
          model: { id: 'speak.structure.mt.build', after: 1 },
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
          model: { id: 'speak.structure.mt.order', after: 0 },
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
          q: 'Je praat het MT bij over de helpdesk. Je geeft je advies pas als ze snappen waarom er iets te kiezen valt. Zet je zinnen in een volgorde die ze kunnen volgen.',
          kind: 'order',
          hint: 'Welke zin kunnen ze zelf al vertellen? Daar begin je.',
          items: [
            '“In maart loste de helpdesk de meeste vragen dezelfde dag op.”',
            '“Sinds de nieuwe laptops blijven vragen drie dagen liggen.”',
            '“Wachten we tot het zakt, of zetten we er iemand bij?”',
            '“Ik adviseer één stagiair erbij, tot eind februari.”',
          ],
          why: 'Eerst iets wat ze al weten: de situatie. Dan wat er veranderde: de complicatie. Daardoor snappen ze waarom je een vraag stelt, en je advies is het antwoord op die vraag. Begin je met de stagiair, dan weten ze nog niet waar die voor nodig is.',
        },
        {
          q: 'Je sluit je update over het lab af. Op welke zin kan het MT vandaag ja of nee zeggen?',
          hint: 'Stel dat ze ja zeggen. Wie doet er dan maandag iets anders?',
          options: [
            '“Ik stel voor dat we het lab vanaf 1 maart extra gaan steunen.”',
            '“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”',
            '“Ik stel voor dat Iris het lab een tijdje een handje gaat helpen.”',
            '“Ik stel voor dat het lab in mei weer binnen drie dagen goedkeurt.”',
          ],
          answer: '“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”',
          why: 'Wie, hoeveel en vanaf wanneer: daar kunnen ze over beslissen. Met een datum of een naam alleen moet de rest nog geregeld worden. Binnen drie dagen is een mooi doel, maar na hun ja weet nog niemand wat hij moet doen.',
        },
        {
          q: 'Vorige maand vroeg het MT je om twee plekken voor het archief te vergelijken. Vandaag kom je terug, en iedereen van toen zit er weer. Je wilt dat ze een besluit nemen. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Waar hebben ze een maand op gewacht?',
          options: [
            '“Jullie vroegen me vorige maand om twee plekken te vergelijken.”',
            '“Van de twee plekken is Noord het goedkoopst, en dat telt voor mij.”',
            '“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”',
            '“Welke van de twee plekken heeft na een maand jullie voorkeur?”',
          ],
          answer: '“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”',
          close: '“Jullie vroegen me vorige maand om twee plekken te vergelijken.”',
          why: 'Ze weten al een maand dat er iets te kiezen valt, dus het advies kan voorop. De zin over vorige maand is beter als er nieuwe mensen aan tafel zitten: die missen anders de aanleiding. Goedkoper is een reden, en die komt na je advies. Vraag je naar hun voorkeur, dan begint het vergelijken opnieuw.',
        },
        {
          q: 'In september keurde het MT een proef goed: ’s nachts een eigen monteur. Sindsdien hoorde het er niets meer over. Jij wilt dat ze de proef vandaag verlengen en je hebt twee minuten. Welke zinnen houd je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Schrap een zin en kijk of ze nog kunnen kiezen.',
          options: [
            '“Sinds september is er ’s nachts een eigen monteur.”',
            '“We hebben eerst drie manieren bekeken om dit te regelen.”',
            '“De dagploeg leent hem nu twee nachten per week.”',
            '“De ploegleiders hebben fijn meegewerkt aan de proef.”',
            '“Ik vraag jullie: houd hem tot maart in de nacht.”',
          ],
          answers: [
            '“Sinds september is er ’s nachts een eigen monteur.”',
            '“De dagploeg leent hem nu twee nachten per week.”',
            '“Ik vraag jullie: houd hem tot maart in de nacht.”',
          ],
          why: 'Ze hebben er maanden niets over gehoord, dus je zegt eerst weer waar het over gaat. Daarna horen ze wat er misgaat: de dagploeg leent hem. Dan kunnen ze over je vraag beslissen. Hoe je tot de proef kwam en wie er hielp, verandert hun besluit niet.',
        },
        {
          q: 'Bij je tweede zin vraagt de financieel directeur: “En wat gaat dat kosten?” Je hebt één offerte, van 8.000 euro. De tweede komt vrijdag, en je weet niet hoe hoog die wordt. Je wilt nu een antwoord geven zonder iets te verzinnen. Wat zeg je?',
          hint: 'Wat schrijft ze na jouw antwoord op haar blaadje?',
          options: [
            '“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”',
            '“Dat weet ik vrijdag zeker, dan heb ik twee offertes.”',
            '“Tussen de 6.000 en 10.000 euro, vrijdag weet ik meer.”',
            '“Dat is 8.000 euro. Mag ik het vandaag vastleggen?”',
          ],
          answer: '“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”',
          why: 'Ze krijgt het getal dat je hebt, en je zegt wat er nog ontbreekt. Meteen terug naar je besluit is een goede gewoonte, maar dan verzwijg je de tweede offerte. En die 6.000 tot 10.000 heb je zelf bedacht.',
        },
        {
          q: 'Je vroeg het MT om een stagiair voor de helpdesk, tot maart. Iemand zegt: “Die laptops zijn toch allang uitgedeeld?” Welk antwoord brengt je terug bij je besluit?',
          hint: 'Hij krijgt antwoord. Waar eindigt jouw laatste zin?',
          options: [
            '“Klopt, maar de helpdesk krijgt de vragen nu pas. Kijk maar in de cijfers.”',
            '“De meeste wel. De laatste tien gingen er vorige week pas uit.”',
            '“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”',
            '“Klopt. We kunnen ook tot maart wachten en kijken of het zakt.”',
          ],
          answer: '“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”',
          why: 'Hij krijgt gelijk en een antwoord, en jij staat weer bij je vraag. Eindig je bij de cijfers, dan gaat het gesprek over cijfers. Met “we kunnen ook wachten” geef je je besluit weg, terwijl hij alleen iets vroeg.',
        },
      ],
      practice: [
        {
          q: 'Je praat het MT bij over de drukte in de expeditie. Het hoofd expeditie zegt zacht: “Er zitten al twee van mijn mensen ziek thuis.” Jouw besluit kan ook volgende week nog. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Kijk even niet naar je papier, maar naar haar.',
          options: [
            '“Juist daarom heb ik dit besluit vandaag van jullie nodig.”',
            '“Dat wist ik niet. Wat heb je deze week van ons nodig?”',
            '“Goed dat je het zegt. Dat verklaart ook de cijfers van mei.”',
            '“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”',
          ],
          answer: '“Dat wist ik niet. Wat heb je deze week van ons nodig?”',
          close: '“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”',
          why: 'Je legt je verhaal weg en vraagt door. Kort afmaken is goed als het besluit echt vandaag moet. Met “juist daarom” gebruik je haar zieke mensen als argument, en bij de cijfers van mei gaat het weer over jouw verhaal.',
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

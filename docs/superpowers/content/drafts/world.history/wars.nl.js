// world.history (NL), onderwerp wars: Twee wereldoorlogen. Vier niveaus als microlessen. Concept; bronnen in README-wars.md.
export default {
  lessons: [
    {
      id: 'world.history.twowars',
      gist: 'Er waren twee wereldoorlogen: in de eerste bleef Nederland neutraal, in de tweede was het bezet, en daarin viel de Holocaust.',
      title: 'Twee oorlogen in grote lijnen',
      noModel: 'Twee tijdlijnen als plaatje volstaan; er is geen model of kader om op een aparte kaart te zetten.',
      pre: [
        {
          q: 'Raad eens: je krijgt vier verzonnen krantenkoppen uit 1916, midden in de Eerste Wereldoorlog. Nederland is dan neutraal. Welke kop kan niet uit dat jaar komen?',
          hint: 'Wat betekent neutraal voor een leger uit een ander land?',
          options: ['“Nederland kiest nog altijd geen partij”', '“Duitse soldaten besturen Amsterdam”', '“Belgische vluchtelingen nog in kampen”', '“Zorgen over de koloniën in Azië”'],
          answer: '“Duitse soldaten besturen Amsterdam”',
          why: 'In de Eerste Wereldoorlog bleef Nederland neutraal en werd het niet bezet. Duits bestuur kwam pas in 1940, in de Tweede Wereldoorlog. De andere drie koppen passen wel bij 1916: neutraliteit, Belgische vluchtelingen en zorg om de koloniën.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'De eerste oorlog',
          teach: [
            'De Eerste Wereldoorlog duurde van 1914 tot 1918. Duitsland, Oostenrijk-Hongarije en het Ottomaanse (Turkse) Rijk stonden tegenover onder meer Frankrijk, Groot-Brittannië en Rusland. Later kwamen de Verenigde Staten erbij.\n\nEr werd ook gevochten in Afrika, Azië en het Midden-Oosten, en soldaten uit koloniën werden opgeroepen. Ongeveer tien miljoen soldaten en minstens evenveel burgers kwamen om, volgens de Canon van Nederland.',
          ],
          why: ['De namen “wereldoorlog” en “eerste” zeggen iets: het was een oorlog waarin miljoenen mensen op meerdere werelddelen werden meegetrokken.'],
          simpler: ['Twee groepen landen vochten tegen elkaar. Omdat die landen ook gebieden overzee bestuurden, kwamen ook mensen van ver in de oorlog terecht.'],
          ask: ['r0'],
        },
        {
          id: 'neutral',
          title: 'Nederland blijft neutraal',
          teach: [
            'Nederland was neutraal: het koos geen kant en vocht niet mee. Dat lukte mede omdat Duitsland en Groot-Brittannië daar allebei iets aan hadden. België werd wel binnengevallen, en in 1914 vluchtten rond een miljoen Belgen naar Nederland.\n\nDe oorlog was toch te voelen: de handel liep vast, honderden Nederlandse schepen vergingen door mijnen en torpedo’s, en eten ging op de bon.',
          ],
          why: ['Neutraal zijn houdt een land niet buiten alles. Wie handel en buren heeft, merkt een oorlog ook zonder te vechten.'],
          simpler: ['Als twee buren ruzie maken en jij doet niet mee, kan je toch last hebben: ze slapen bij je, en de winkel in de straat gaat dicht.'],
          ask: ['r1'],
        },
        {
          id: 'second',
          title: 'De tweede oorlog',
          teach: [
            'De Tweede Wereldoorlog begon in Europa in 1939, toen nazi-Duitsland Polen aanviel, en eindigde daar in mei 1945. Het nazi-regime onder Hitler wilde “leefruimte” veroveren, vooral in het oosten. Het was een veroveringsoorlog en een oorlog van rassenmoord.',
            'De Britse historicus Richard Overy schrijft dat de oorlog in het oosten werd beslist, tussen Duitsland en de Sovjet-Unie. In Rusland heet die strijd de Grote Vaderlandse Oorlog. De Russische statistische dienst meldde in 2020, samen met het Overwinningsmuseum in Moskou, ruim 26 miljoen mensen bevolkingsverlies.',
          ],
          why: ['Wat de Tweede Wereldoorlog anders maakte, was niet alleen de schaal. Het nazi-regime wilde ook hele groepen mensen vermoorden.', 'Wie de oorlog vooral uit westerse films kent, ziet Normandië. Voor de Sovjet-Unie en Rusland ligt het zwaartepunt in het oosten.'],
          simpler: ['Het ging niet alleen om wie het land bestuurt. Het regime wilde land afpakken en mensen die daar woonden vermoorden of wegjagen.', null],
          ask: ['r2'],
        },
        {
          id: 'occupied',
          title: 'Nederland bezet',
          teach: [
            'Op 10 mei 1940 viel het Duitse leger Nederland binnen. Na het bombardement op het centrum van Rotterdam gaf het leger zich over; de regering en de koningin waren naar Engeland gegaan.\n\nSommigen gingen in verzet, NSB-leden hielpen de bezetter, en de meesten pasten zich aan. Rond twintigduizend Nederlandse mannen gingen bij het Duitse leger. In de hongerwinter van 1944-1945 stierven naar schatting zeker twintigduizend mensen.',
          ],
          why: ['Een bezetting is meer dan verzet en daders: de meeste mensen leefden ergens daartussen. Dat maakt het verhaal eerlijker dan alleen helden en verraders.'],
          simpler: ['Het leger van een ander land was de baas, vijf jaar lang. Een paar mensen vochten terug, een paar hielpen mee, de meesten probeerden door te leven.'],
          ask: ['r3'],
        },
        {
          id: 'shoah',
          title: 'De Holocaust',
          teach: [
            'De Holocaust, ook Shoah genoemd, is de systematische moord op zes miljoen Europese Joden door nazi-Duitsland, met bondgenoten en handlangers. Zij vermoordden ook miljoenen anderen, onder wie Roma en Sinti en mensen met een handicap.',
            'Van ongeveer 140.000 Joden in Nederland overleefden er ongeveer 104.000 de vervolging niet. Vaak hoor je 102.000: 104.000 telt ook wie in Nederland zelf, in de onderduik of op de vlucht omkwam (Griffioen en Zeller).\n\nDe meesten werden vanaf 1942 in treinen weggevoerd, vooral naar Auschwitz en Sobibor. Ook Nederlandse politiemensen arresteerden Joden.',
          ],
          why: ['Zes miljoen is geen getal om te raden, maar mensen: mannen, vrouwen en kinderen. Zij werden vervolgd omdat de nazi’s hen Joods noemden.', 'De vervolging in Nederland werd door de Duitse bezetter geleid, maar Nederlanders werkten er op plekken aan mee. Dat hoort bij het verhaal.'],
          simpler: ['Het nazi-regime wilde alle Joden in Europa vermoorden en deed dat stap voor stap, met hulp van anderen.', null],
          ask: ['r4', 'c2'],
        },
        {
          id: 'asia',
          title: 'De oorlog in Azië',
          teach: [
            'In Azië was Japan al sinds 1937 met China in oorlog. In 1942 viel Japan Nederlands-Indië binnen. Nederlanders, en later ook Indische Nederlanders, kwamen in kampen. Veel Indonesiërs leden en stierven, onder meer door dwangarbeid.\n\nJapan capituleerde op 15 augustus 1945. Toen eindigde de oorlog ook in Indië, drie maanden na de bevrijding van Nederland.',
          ],
          why: ['Voor veel Nederlandse families begon of eindigde de oorlog niet in Europa. Daarom klinkt op 15 augustus een tweede herdenking.'],
          simpler: ['Toen Nederland bevrijd was, was de oorlog in Azië nog niet voorbij. Daar duurde het nog tot augustus.'],
          example: {
            kind: 'worked',
            text: 'Op 4 mei vraagt een buitenlandse collega: “Wat herdenken jullie vandaag?”\n\nStap 1: de oorlogsslachtoffers, vooral van de Tweede Wereldoorlog.\nStap 2: noem wat er gebeurde: de bezetting, de moord op de Joden, en in Azië de Japanse bezetting van Indië.\nStap 3: houd het uit elkaar: 5 mei is de viering van de vrijheid.',
          },
          ask: ['r5', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort: “Toen de oorlog uitbrak …” Vraag zelf: welke oorlog, en waar was je familie toen?',
      recall: [
        {
          q: 'In de Eerste Wereldoorlog (1914-1918) vochten ook soldaten uit Afrika en Azië mee, vaak ver van huis. Waardoor kwamen zij in die oorlog terecht?',
          hint: 'Wie had gebieden overzee in die tijd?',
          options: ['Hun eigen landen verklaarden zelf de oorlog aan een van de kampen', 'Europese landen met koloniën riepen ook daar soldaten op', 'Zij meldden zich vooral aan om in Europa te mogen gaan wonen', 'Japan bezette hun gebieden en dwong hen mee te vechten'],
          answer: 'Europese landen met koloniën riepen ook daar soldaten op',
          why: 'Landen die koloniën hadden, riepen ook daar mensen op. Zo werd een oorlog tussen Europese kampen een oorlog met soldaten uit de hele wereld. Japan bezette in de Eerste Wereldoorlog geen Nederlandse of Afrikaanse gebieden.',
        },
        {
          q: 'Een kennis zegt: “Nederland was in de Eerste Wereldoorlog neutraal, dus niemand had er last van.” Wat antwoord je?',
          hint: 'Vechten is niet de enige manier om een oorlog te merken.',
          options: ['Klopt: de strijd en de blokkades bleven ver van het land', 'Klopt niet: het Duitse leger bezette in 1914 een deel van het land', 'Klopt niet: er kwamen vluchtelingen, schaarste en gezonken schepen', 'Klopt niet: Nederland vocht vanaf 1917 mee aan de Britse kant'],
          answer: 'Klopt niet: er kwamen vluchtelingen, schaarste en gezonken schepen',
          why: 'Nederland vocht niet en werd niet bezet, maar het ving Belgen op, verloor schepen en zette eten op de bon. Neutraal zijn betekent geen partij kiezen, niet nergens last van hebben.',
        },
        {
          q: 'Een neefje vraagt waarom nazi-Duitsland in de Tweede Wereldoorlog zo ver naar het oosten trok. Wat past bij wat het regime zelf wilde?',
          hint: 'Denk aan het woord “leefruimte”, en aan wat er met de mensen daar gebeurde.',
          options: ['De grenzen van vóór 1914 herstellen en daarna vrede sluiten', 'Daar handel drijven en na de oorlog weer weggaan', 'De herstelbetalingen van 1919 daar terugverdienen', 'Land veroveren en er bevolkingsgroepen vermoorden of verdrijven'],
          answer: 'Land veroveren en er bevolkingsgroepen vermoorden of verdrijven',
          why: 'Het nazi-regime wilde het oosten veroveren om er zelf te wonen. Het was daarnaast een oorlog van rassenmoord. Daarin verschilt deze oorlog van de eerste, waarin het vooral om macht en bondgenootschappen ging.',
        },
        {
          q: 'Een collega denkt dat na de Duitse inval van 1940 bijna alle Nederlanders in het verzet gingen. Wat klopt volgens de Canon van Nederland beter?',
          hint: 'Bij de meesten ging het om gewoon doorleven.',
          options: ['Sommigen verzetten zich, sommigen hielpen de bezetter, de meesten pasten zich aan', 'Bijna niemand verzette zich en de meeste mensen hielpen de bezetter actief', 'De meesten verzetten zich en alleen de NSB deed niet mee aan het verzet', 'Het verzet ontstond pas na de bevrijding, toen het weer veilig was'],
          answer: 'Sommigen verzetten zich, sommigen hielpen de bezetter, de meesten pasten zich aan',
          why: 'Er was verzet, met eigen kranten en aanslagen, en het groeide tegen het einde. Daarnaast hielpen NSB-leden en profiteurs de bezetter. De grootste groep was passief anti-Duits: tegen, maar niet actief.',
        },
        {
          q: 'Iemand zegt: “De deportatie van Joden uit Nederland was alleen het werk van Duitsers.” Welk feit spreekt dat tegen?',
          hint: 'Zoek een feit over wie er behalve de bezetter iets deed.',
          options: ['De Duitse bezetter had de leiding over de vervolging in Nederland', 'De regering en de koningin waren tijdens de bezetting in Engeland', 'Ook Nederlandse politiemensen arresteerden Joden voor deportatie', 'Veel Nederlanders moesten in Duitse fabrieken gaan werken'],
          answer: 'Ook Nederlandse politiemensen arresteerden Joden voor deportatie',
          why: 'De Duitse bezetter leidde de vervolging, maar ook Nederlanders werkten eraan mee, onder wie politiemensen die Joden arresteerden. De andere feiten zijn waar, maar zeggen niet wie hielp bij de deportaties.',
        },
        {
          q: 'Op een herdenking vraagt een buitenlandse collega waarom 5 mei 1945, de bevrijding van Nederland, niet voor iedereen in het Koninkrijk het einde van de oorlog was. Wat zeg je?',
          hint: 'Denk aan het andere deel van het Koninkrijk, in Azië.',
          options: ['Nederlands-Indië bleef tot 15 augustus door Japan bezet', 'Duitsland bleef nog tot augustus in het noorden van Nederland', 'In Europa werd nog tot augustus om Berlijn gevochten', 'De bevrijding werd pas in augustus officieel bekendgemaakt'],
          answer: 'Nederlands-Indië bleef tot 15 augustus door Japan bezet',
          why: 'Op 5 mei gaf het Duitse leger zich over, maar Nederlands-Indië was nog in Japanse handen. Japan capituleerde op 15 augustus 1945. Daarom herdenken veel families ook die dag.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze gebeurtenissen horen bij de Eerste Wereldoorlog (1914-1918)? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bedenk bij elk feit of Nederland toen bezet was.',
          options: ['Japan bezet Nederlands-Indië', 'Belgen vluchten in groten getale naar Nederland', 'Het Duitse leger bezet Nederland', 'Nederland blijft neutraal en vecht niet mee', 'Er is in Nederland een hongerwinter'],
          answers: ['Belgen vluchten in groten getale naar Nederland', 'Nederland blijft neutraal en vecht niet mee'],
          why: 'In de eerste oorlog bleef Nederland neutraal en vluchtten veel Belgen erheen. De Duitse bezetting, de hongerwinter en de Japanse bezetting van Indië horen bij de Tweede Wereldoorlog.',
        },
        {
          q: 'Zet deze momenten uit de twee wereldoorlogen in de volgorde van de tijd, van vroeg naar laat.',
          kind: 'order',
          hint: 'Begin bij de oorlog waarin Nederland neutraal bleef.',
          items: ['Belgen vluchten naar het neutrale Nederland', 'Nazi-Duitsland valt Polen aan', 'Het Duitse leger valt Nederland binnen', 'Nederland wordt bevrijd', 'Japan capituleert'],
          why: 'De vluchtelingen horen bij 1914, Polen bij 1939, de inval in Nederland bij mei 1940, de bevrijding bij mei 1945 en de capitulatie van Japan bij augustus 1945.',
        },
        {
          q: 'Koppel elk woord over de oorlogen aan de juiste betekenis.',
          kind: 'match',
          hint: 'Begin met het woord dat alleen over één land in 1914 gaat.',
          pairs: [
            ['Neutraal zijn', 'Geen kant kiezen en niet meevechten'],
            ['Holocaust', 'De systematische moord op zes miljoen Joden'],
            ['Hongerwinter', 'De winter van 1944-1945 met weinig eten in West-Nederland'],
            ['Capituleren', 'Je overgeven na de strijd'],
          ],
          why: 'Met deze woorden kun je een gesprek over beide oorlogen volgen en de eerste niet met de tweede verwarren.',
        },
      ],
      situation: {
        scene: 'Op 4 mei om acht uur ’s avonds vraagt een collega uit het buitenland: “Wat herdenken jullie eigenlijk?”',
        ask: 'Wat vertel je, in drie zinnen?',
        model: 'We herdenken de oorlogsslachtoffers, vooral van de Tweede Wereldoorlog, toen Nederland vijf jaar bezet was. In die tijd werden de meeste Joden uit Nederland vermoord. In Azië duurde de oorlog nog tot augustus 1945, omdat Japan Nederlands-Indië bezette.',
        rubric: ['Zegt wie of wat er herdacht wordt', 'Noemt de bezetting en de moord op de Joden', 'Noemt dat de oorlog in Azië later eindigde'],
      },
      sayIt: 'Welke oorlog bedoel je, de eerste of de tweede?',
      terms: [
        { term: 'Neutraal', def: 'Geen kant kiezen en niet meevechten.' },
        { term: 'Bezetting', def: 'Een ander land heeft de baas over je land met zijn leger.' },
        { term: 'Holocaust', def: 'De systematische moord op zes miljoen Europese Joden door nazi-Duitsland en zijn helpers.' },
        { term: 'Capituleren', def: 'Zich overgeven.' },
      ],
    },
  ],
};

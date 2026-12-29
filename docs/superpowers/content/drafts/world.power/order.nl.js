// world.power (NL), onderwerp order: Internationale orde en conflict. Vier niveaus als microlessen. Concept; bronnen in README-order.md.
export default {
  lessons: [
    {
      id: 'world.power.un',
      gist: 'De VN is de tafel van bijna alle staten, de NAVO een groep die elkaar verdedigt, en geen van beide is een wereldregering.',
      title: 'VN en NAVO: waar ze voor zijn',
      noModel: 'Twee organisaties naast elkaar is een tabel; de modelkaart van dit onderwerp begint bij het veto (les 2).',
      pre: [
        {
          q: 'Raad eens: de Verenigde Naties (VN) hebben zes hoofdorganen. Vijf zitten in New York. Waar zit de zesde?',
          hint: 'Het is het orgaan dat juridische uitspraken doet.',
          options: ['In de Zwitserse stad Genève', 'In de Oostenrijkse stad Wenen', 'In de Nederlandse stad Den Haag', 'In de Belgische stad Brussel'],
          answer: 'In de Nederlandse stad Den Haag',
          why: 'Het Internationaal Gerechtshof, het rechtsorgaan van de VN, zit in het Vredespaleis in Den Haag. Het is het enige hoofdorgaan buiten New York.',
        },
      ],
      parts: [
        {
          id: 'un',
          title: 'Bijna elk land',
          teach: [
            'De Verenigde Naties (VN) zijn in 1945 opgericht door 51 staten. Nu zijn er 193 leden (stand december 2026): bijna elk land ter wereld.\n\nHet eerste doel in het oprichtingsverdrag, het Handvest, is de internationale vrede en veiligheid bewaren. Het noemt ook samenwerken bij economische en sociale problemen en het bevorderen van mensenrechten.',
          ],
          why: ['Wie weet waarvoor een organisatie is opgericht, vraagt haar niet om iets waar ze niet voor gebouwd is.'],
          simpler: ['Zie de VN als een vergaderzaal waar bijna elk land een stoel heeft, met als eerste afspraak: we proberen oorlog te voorkomen.'],
          ask: ['r0'],
        },
        {
          id: 'organs',
          title: 'Drie organen en een hof',
          teach: [
            'De VN heeft zes hoofdorganen. Drie hoor je vaak. In de Algemene Vergadering zitten alle leden, elk met één stem. De Veiligheidsraad, met vijftien leden, gaat over vrede en oorlog. Daarover gaat de volgende les. Het Secretariaat doet het dagelijkse werk, onder de secretaris-generaal.',
            'Het vierde om te onthouden is het Internationaal Gerechtshof, in het Vredespaleis in Den Haag. Het beslist juridische geschillen die staten aan het Hof voorleggen en geeft advies aan VN-organen.\n\nVerdachten van oorlogsmisdaden komen daar niet voor de rechter. Dat doet een ander hof, het Internationaal Strafhof, ook in Den Haag.',
          ],
          why: ['De organen verschillen in wat ze mogen. Wie zegt “de VN moet iets doen”, bedoelt vaak een van deze, en niet elk kan hetzelfde.', 'Twee hoven in dezelfde stad worden vaak verward. Het ene gaat over staten, het andere over personen.'],
          simpler: ['Vergelijk het met een vereniging: een ledenvergadering, een klein bestuur dat snel beslist, een bureau dat het werk doet en een geschillencommissie.', 'Twee landen met ruzie over een grens gaan naar het Gerechtshof. Een persoon die van oorlogsmisdaden wordt verdacht, komt bij het Strafhof terecht.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'nato',
          title: 'Een bondgenootschap',
          teach: [
            'De NAVO is een bondgenootschap voor verdediging. Twaalf landen richtten haar op, op 4 april 1949, en Nederland was er een van. Nu zijn er 32 leden (stand december 2026). Zweden kwam er als laatste bij, op 7 maart 2024.\n\nDe kern, volgens de NAVO zelf: een gewapende aanval op één lid geldt als een aanval op alle leden.',
          ],
          why: ['Een bondgenootschap werkt door wat leden elkaar beloven. Wie geen lid is, valt niet onder die belofte.'],
          simpler: ['Het is als een groep buren die afspreekt: wordt er bij één van ons ingebroken, dan komen de anderen helpen.'],
          ask: ['r3'],
        },
        {
          id: 'differ',
          title: 'Wie zit waar',
          teach: [
            'Houd drie dingen uit elkaar. Aan de tafel van de VN zit bijna elke staat: daar praten ze en maken ze afspraken. De NAVO is een kleinere groep die elkaar heeft beloofd te verdedigen. De EU maakt wetten voor haar lidstaten, zoals je in de lessen over de EU zag.\n\nDe leden verschillen. Noorwegen is wel lid van de NAVO, niet van de EU. Ierland is wel lid van de EU, niet van de NAVO. Nederland zit in alle drie.',
          ],
          why: ['In gesprekken lopen “Europa”, “het Westen”, “de VN” en “de NAVO” door elkaar. Wie de leden kent, weet wie er echt iets kan besluiten.'],
          simpler: ['Stel je drie appgroepen voor met deels dezelfde mensen. Een afspraak in de ene groep bindt de andere groepen niet.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'limits',
          title: 'Wat ze niet zijn',
          teach: [
            'De VN is geen wereldregering. Ze is gebouwd op gelijke, soevereine staten en mengt zich in beginsel niet in binnenlandse zaken.\n\nEen eigen leger heeft ze niet. Blauwhelmen, de vredessoldaten van de VN, komen uit de legers van lidstaten. Ze gaan pas op pad als de Veiligheidsraad dat heeft besloten.',
          ],
          why: ['“Waarom doet de VN niets?” is vaak de vraag: welke lidstaten willen iets doen, en hebben ze dat besloten?'],
          simpler: ['De VN lijkt meer op een vereniging dan op een overheid: zonder geld, mensen en medewerking van de leden kan ze weinig beginnen.'],
          example: {
            kind: 'worked',
            text: 'Aan tafel zegt je huisgenoot: “Laat de VN er een leger heen sturen.”\n\nStap 1: heeft de VN een eigen leger? Nee.\nStap 2: van wie zouden de soldaten zijn? Van lidstaten die ze willen uitlenen.\nStap 3: wie moet akkoord zijn? De Veiligheidsraad, met een besluit.\n\nJe zegt: “Dan moet de Raad dat besluiten, en moeten landen soldaten leveren.”',
          },
          ask: ['r5', 'c1', 'c2'],
        },
      ],
      said: 'Wat je hoort: “Waarom doet de VN niets?” Vraag: wat zouden de lidstaten moeten doen, en hebben ze dat besloten?',
      recall: [
        {
          q: 'Op een verjaardag zegt iemand dat de Verenigde Naties vooral een hulporganisatie zijn. Wat noemt het oprichtingsverdrag van de VN als eerste doel?',
          hint: 'Denk aan het jaar waarin de VN werd opgericht.',
          options: ['Armere landen aan geld en voedsel helpen', 'Internationale vrede en veiligheid bewaren', 'De handel tussen de lidstaten vrijer maken', 'Een eigen mensenrechtenwet in lidstaten invoeren'],
          answer: 'Internationale vrede en veiligheid bewaren',
          why: 'Het Handvest noemt vrede en veiligheid als eerste. Samenwerken bij sociale problemen en mensenrechten bevorderen staan er ook in, maar verderop in de lijst. Een eigen wet die de VN in lidstaten invoert, staat er niet.',
        },
        {
          q: 'In de Algemene Vergadering van de VN stemmen een land met ruim een miljard inwoners en een eilandstaat met honderdduizend inwoners over hetzelfde voorstel. Hoe zwaar tellen hun stemmen?',
          hint: 'De VN rekent in staten.',
          options: ['Naar inwoners, dus die van het grote land zwaarder', 'Naar betaling, dus die van de grootste betaler zwaarder', 'Even zwaar, maar het eiland mag alleen adviseren', 'Even zwaar, want elk lid heeft daar één stem'],
          answer: 'Even zwaar, want elk lid heeft daar één stem',
          why: 'In de Algemene Vergadering heeft elk lid één stem. Inwoners en betaling tellen daar niet mee. Daarmee is nog niet gezegd dat elk land buiten de zaal even veel invloed heeft.',
        },
        {
          q: 'Een toerist bij het Vredespaleis in Den Haag vraagt voor wie het Internationaal Gerechtshof, dat daar zit, zaken behandelt. Wat zeg je?',
          hint: 'Wie kunnen er bij dit hof een geschil voorleggen?',
          options: ['Voor staten die een geschil aan het Hof voorleggen', 'Voor burgers die hun eigen regering willen aanklagen', 'Voor personen die van oorlogsmisdaden worden verdacht', 'Voor bedrijven uit verschillende landen met ruzie'],
          answer: 'Voor staten die een geschil aan het Hof voorleggen',
          why: 'Het Internationaal Gerechtshof beslist geschillen tussen staten en adviseert VN-organen. Personen die van oorlogsmisdaden worden verdacht, horen bij het Internationaal Strafhof, een ander hof in Den Haag.',
        },
        {
          q: 'Een huisgenoot denkt dat de NAVO een onderdeel van de Verenigde Naties is. Wat is de NAVO wel?',
          hint: 'Wat hebben de leden elkaar beloofd?',
          options: ['Het leger van de VN, dat in conflicten de vrede bewaart', 'Het deel van de Europese Unie dat over defensie gaat', 'Een apart bondgenootschap van landen om elkaar te verdedigen', 'Een vaste werkgroep van de Veiligheidsraad voor Europa'],
          answer: 'Een apart bondgenootschap van landen om elkaar te verdedigen',
          why: 'De NAVO is een eigen organisatie met 32 leden (stand december 2026), los van de VN en de EU. De leden beloven elkaar te verdedigen. Ook niet-Europese landen, zoals Canada, zijn lid.',
        },
        {
          q: 'Een collega zegt dat een land dat lid is van de Europese Unie (EU) vanzelf ook in de NAVO zit. Welk voorbeeld laat zien dat dat niet zo is?',
          hint: 'Ga per land na of het in de EU zit, en daarna of het in de NAVO zit.',
          options: ['Nederland, dat in de EU zit en ook in de NAVO', 'Noorwegen, dat in de NAVO zit en niet in de EU', 'Frankrijk, dat in de EU zit en ook in de NAVO', 'Ierland, dat in de EU zit en niet in de NAVO'],
          answer: 'Ierland, dat in de EU zit en niet in de NAVO',
          why: 'Ierland is EU-lid en geen NAVO-lid. Noorwegen is het omgekeerde geval: dat laat zien dat een NAVO-lid niet in de EU hoeft te zitten, maar het weerlegt de zin van je collega niet.',
        },
        {
          q: 'Aan tafel zegt iemand: “Laat de VN er een leger heen sturen.” Stel dat de Veiligheidsraad dat besluit. Waar komen de soldaten dan vandaan?',
          hint: 'Heeft de VN zelf mensen in dienst om te vechten?',
          options: ['Uit een eigen VN-leger dat klaarstaat bij New York', 'Uit de legers van lidstaten die soldaten uitlenen', 'Uit de NAVO, die optreedt als het leger van de VN', 'Uit de vijftien landen die in de Veiligheidsraad zitten'],
          answer: 'Uit de legers van lidstaten die soldaten uitlenen',
          why: 'De VN heeft geen eigen leger. Blauwhelmen komen uit de legers van lidstaten. Die hoeven niet in de Veiligheidsraad te zitten.',
        },
      ],
      practice: [
        {
          q: 'Je legt aan een stagiair uit welke organisatie wat is. Koppel elke naam aan de juiste omschrijving.',
          kind: 'match',
          hint: 'Begin met de twee die alleen over een deel van de wereld gaan.',
          pairs: [
            ['Verenigde Naties', 'Bijna elke staat, met vrede als eerste doel'],
            ['NAVO', 'Leden die beloven elkaar te verdedigen'],
            ['Europese Unie', 'Lidstaten met gezamenlijke wetten'],
            ['Internationaal Gerechtshof', 'Beslist geschillen tussen staten'],
          ],
          why: 'De VN is breed, de NAVO gaat over verdediging, de EU maakt wetten voor haar leden en het Gerechtshof doet uitspraken tussen staten.',
        },
        {
          q: 'Je vriend wil weten wat de Verenigde Naties (VN) wel en niet zijn. Welke zinnen kloppen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Loop de leden, de stemmen, het hof en het leger na.',
          options: ['Bijna elk land ter wereld is lid', 'In de Algemene Vergadering heeft elk lid een stem', 'Het Internationaal Gerechtshof zit in Den Haag', 'De VN houdt een eigen leger paraat', 'De VN staat als regering boven de lidstaten'],
          answers: ['Bijna elk land ter wereld is lid', 'In de Algemene Vergadering heeft elk lid een stem', 'Het Internationaal Gerechtshof zit in Den Haag'],
          why: 'De VN is breed en het Hof zit in Den Haag. Een eigen leger heeft ze niet, en ze is geen regering boven de staten.',
        },
        {
          q: 'Het verzonnen land Zuidland is lid van de VN en niet van de NAVO. Het wordt met wapens aangevallen. Een collega zegt: “De NAVO moet nu helpen.” Wat klopt?',
          hint: 'Aan wie hebben de NAVO-landen hun belofte gedaan?',
          options: ['De belofte geldt ook voor Zuidland, omdat het VN-lid is', 'De belofte geldt niet voor Zuidland, want het is geen lid', 'De belofte geldt zodra de Algemene Vergadering dat vraagt', 'De belofte geldt voor de buurlanden van Zuidland in de EU'],
          answer: 'De belofte geldt niet voor Zuidland, want het is geen lid',
          why: 'De belofte van de NAVO is er tussen haar leden. Andere landen mogen wel helpen als ze dat willen, maar die NAVO-belofte verplicht hen niet tegenover Zuidland.',
        },
      ],
      situation: {
        scene: 'Aan het eten zegt je huisgenoot: “De VN doet weer niets. Laat ze er een leger heen sturen.”',
        ask: 'Wat zeg je terug, in drie zinnen?',
        model: 'De VN heeft zelf geen leger: soldaten komen van lidstaten. De Veiligheidsraad moet dat eerst besluiten, en landen moeten ze willen leveren. De vraag is dus eerder wie dat wil.',
        rubric: ['Zegt dat de VN geen eigen leger heeft', 'Noemt dat de Veiligheidsraad moet besluiten', 'Legt de vraag bij de lidstaten, zonder partij te kiezen'],
      },
      sayIt: 'Van wie zouden die soldaten zijn, en wie moet daarmee akkoord gaan?',
      terms: [
        { term: 'Verenigde Naties', def: 'De organisatie van bijna alle staten, opgericht in 1945.' },
        { term: 'Handvest', def: 'Het oprichtingsverdrag van de VN, met haar doelen en regels.' },
        { term: 'Algemene Vergadering', def: 'Het VN-orgaan waarin elk lid één stem heeft.' },
        { term: 'Bondgenootschap', def: 'Landen die elkaar beloven te steunen, bijvoorbeeld bij een aanval.' },
        { term: 'Lidstaat', def: 'Een land dat lid is van een organisatie.' },
      ],
    },
  ],
};

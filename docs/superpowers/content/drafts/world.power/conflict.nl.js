// world.power (NL), onderwerp conflict: Oorlog toen en nu. Vier niveaus als microlessen. Concept; bronnen in README-conflict.md.
export default {
  lessons: [
    {
      id: 'world.power.wartypes',
      gist: 'Conflict, oorlog, bestand en vrede zijn vier verschillende dingen, en wie het woord kiest doet ertoe.',
      title: 'Wat we oorlog noemen',
      pre: [
        {
          q: 'Raad eens: onderzoekers in Uppsala tellen elk jaar de gewapende conflicten waarbij een staat betrokken is. Hoeveel telden zij er over heel 2025?',
          hint: 'Ze tellen ook kleinere gevechten mee, niet alleen grote oorlogen.',
          options: ['Ongeveer 15', 'Ongeveer 35', 'Ongeveer 65', 'Ongeveer 150'],
          answer: 'Ongeveer 65',
          why: 'Zij telden er 65, het hoogste aantal sinds hun telling in 1946 begint. Daaronder vallen ook conflicten die veel kleiner zijn dan wat je op het journaal een oorlog hoort noemen.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Conflict of oorlog',
          teach: [
            'Onderzoekers van de universiteit van Uppsala, in het programma UCDP, tellen een gewapend conflict als er in één jaar minstens 25 mensen door gevechten sterven. Vanaf 1.000 noemen zij het een oorlog. Er moet om de regering of om grondgebied worden gestreden.\n\nHet journaal gebruikt de woorden losser. Hoor je “de meeste oorlogen sinds jaren”, dan hangt alles van die grens af.',
          ],
          why: ['Zonder vaste grens kan niemand jaren vergelijken. De ene teller zou dan elke schermutseling meenemen en de andere alleen de grote oorlogen.'],
          simpler: ['Het is als bij storingen: een bedrijf spreekt af vanaf welke duur iets als stilstand telt. Wie die grens verschuift, krijgt een ander jaarcijfer bij dezelfde fabriek.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'kinds',
          title: 'Drie soorten',
          teach: [
            'Drie soorten hoor je het vaakst.\n\nTussen staten: het leger van het ene land tegen dat van het andere. Binnen een staat: de regering tegen een gewapende groep, vaak burgeroorlog genoemd. Binnen een staat met buitenlandse troepen: een andere regering stuurt soldaten om een kant te helpen.\n\nSinds de jaren zestig is binnen een staat de gewoonste soort. De koloniale oorlog, de vierde soort, hoort bij geschiedenis.',
          ],
          why: ['De soort bepaalt wie aan tafel moet. Bij een burgeroorlog met buitenlandse troepen stoppen de twee binnenlandse partijen niet zomaar zonder de helpers.'],
          simpler: ['Denk aan ruzie tussen buren, ruzie in één huishouden en een huishouden waar een oom van buiten komt meevechten. Elk vraagt een ander gesprek.'],
          ask: ['r1'],
        },
        {
          id: 'count',
          title: 'Wat de telling zegt',
          teach: [
            'Over 2025 telde UCDP 65 gewapende conflicten met een staat aan minstens één kant, in 35 landen. Het hoogste aantal sinds 1946, waar de telling begint. 13 daarvan waren oorlogen, het meeste sinds 1992. 8 waren tussen staten, ook een record sinds 1946.\n\nMeer conflicten dan landen dus: in sommige landen lopen er meerdere tegelijk.',
          ],
          why: ['Eén land kan met meerdere groepen tegelijk vechten om verschillende zaken. De telling noemt dat aparte conflicten.'],
          simpler: ['Stel dat je klachten per klant telt en sommige klanten er drie tegelijk hebben. Het aantal klachten zegt dan niet hoeveel klanten ontevreden zijn.'],
          ask: ['r2'],
        },
        {
          id: 'stop',
          title: 'Als het schieten stopt',
          teach: [
            'Drie woorden, niet hetzelfde. Een bestand (staakt-het-vuren) legt het vechten stil: de oorlog is niet voorbij. Een wapenstilstand beëindigt volgens veel juristen de oorlog, maar herstelt de vrede niet. Een vredesakkoord herstelt ook de gewone betrekkingen.\n\nIn de praktijk lopen de woorden door elkaar. Lees dus wat er is afgesproken. In Korea geldt sinds 1953 een wapenstilstand in plaats van een vredesverdrag (zie de geschiedenisles over de blokken).',
          ],
          why: ['Na een bestand kan het vechten opnieuw beginnen zonder dat er iets aan de oorzaak is veranderd. Daarom zegt het woord zo weinig over de afloop.'],
          simpler: ['Pauzeren, ophouden en het weer goed maken: bij een ruzie zijn dat ook drie verschillende dingen. Stil zijn betekent nog niet dat het is uitgepraat.'],
          ask: ['r3', 'r4', 'c2'],
          example: {
            kind: 'worked',
            text: 'Het journaal zegt: “Na de militaire operatie is er een bestand in het conflict.”\n\n“Militaire operatie”: een naam die een partij zelf kiest.\n“Conflict”: er wordt gevochten; het woord zegt niet hoe erg.\n“Bestand”: het schieten ligt stil.\n\nOf de oorlog voorbij is, staat er niet. Dat vraag je na.',
          },
        },
        {
          id: 'rules',
          title: 'Twee regels',
          teach: [
            'Twee regels kom je in veel nieuws tegen.\n\nHet Handvest van de Verenigde Naties verbiedt staten geweld tegen elkaar te gebruiken. Twee uitzonderingen: jezelf verdedigen tegen een gewapende aanval, en een mandaat van de Veiligheidsraad.\n\nDe Verdragen van Genève uit 1949 beschermen wie niet (meer) meevecht: burgers, hulpverleners, gewonden en krijgsgevangenen.',
          ],
          why: ['De eerste regel gaat over de vraag of je mag beginnen, de tweede over hoe je vecht. Een staat kan de ene schenden en de andere niet.'],
          simpler: ['In een sport is er een regel wie mag meedoen en een regel hoe je speelt. Ook wie terecht op het veld staat, mag niet alles doen.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort: “Er is nu een bestand, dus het is voorbij.” Vraag: wat is er precies afgesproken, en wat blijft open?',
      recall: [
        {
          q: 'In Veldrië, een verzonnen land, vechten het leger en een rebellengroep. Onderzoekers noemen het wel een gewapend conflict, maar nog geen oorlog. Waarin zit het verschil volgens hun regels?',
          hint: 'Denk aan de twee grenzen van UCDP.',
          options: ['In het aantal doden door gevechten in een jaar', 'In de vraag of een regering de oorlog heeft verklaard', 'In de vraag of er buitenlandse troepen meevechten', 'In het aantal jaren dat het vechten al duurt'],
          answer: 'In het aantal doden door gevechten in een jaar',
          why: 'UCDP kijkt naar gevechtsdoden per jaar: vanaf 25 een gewapend conflict, vanaf 1.000 een oorlog. Een oorlogsverklaring, buitenlandse hulp of de duur beslissen dat niet.',
        },
        {
          q: 'In Veldrië, een verzonnen land, vecht het leger tegen een gewapende groep van eigen inwoners. Een buurland stuurt soldaten om de regering te helpen. Welke soort conflict is dit?',
          hint: 'Wie vecht tegen wie, en wie komt van buiten?',
          options: ['Tussen staten, want twee landen vechten nu mee', 'Binnen een staat, met buitenlandse troepen aan een kant', 'Binnen een staat zonder hulp, want de regering vroeg er zelf om', 'Nog geen conflict, want het buurland heeft geen oorlog verklaard'],
          answer: 'Binnen een staat, met buitenlandse troepen aan een kant',
          why: 'De strijd is tussen de regering en een groep uit eigen land, met een buitenlands leger erbij. Tussen staten is het alleen als twee regeringen tegenover elkaar staan. Dat de hulp gevraagd is, verandert niets aan de soort.',
        },
        {
          q: 'Een nieuwsbericht zegt: onderzoekers telden 65 gewapende conflicten in 35 landen. Een collega concludeert dat er in 65 landen gevochten werd. Wat klopt er wel?',
          hint: 'Vergelijk de twee getallen.',
          options: ['Dat de helft van de conflicten in werkelijkheid oorlogen waren', 'Dat er in minstens 65 landen gevochten werd', 'Dat sommige landen er meer dan één tegelijk hadden', 'Dat 30 van die conflicten tussen twee staten werden uitgevochten'],
          answer: 'Dat sommige landen er meer dan één tegelijk hadden',
          why: '65 conflicten in 35 landen kan alleen als sommige landen er meerdere hadden. Over het aantal oorlogen of het aantal tussen staten zegt deze zin niets.',
        },
        {
          q: 'Het journaal meldt dat een leger en een rebellengroep een staakt-het-vuren hebben getekend. Je huisgenoot zegt: “Mooi, die oorlog is voorbij.” Wat kun je het beste antwoorden?',
          kind: 'best',
          hint: 'Vraag je af wat er precies stilligt.',
          options: ['Niet per se: het vechten ligt stil, de oorlog niet', 'Klopt: wie tekent, geeft de strijd daarmee op', 'Dat weet je pas als een rechtbank het heeft bevestigd', 'Klopt, zolang er waarnemers komen om toe te zien'],
          answer: 'Niet per se: het vechten ligt stil, de oorlog niet',
          close: 'Klopt, zolang er waarnemers komen om toe te zien',
          why: 'Een bestand legt het vechten stil, de oorlog niet. Waarnemers helpen het te houden, maar maken er geen vrede van. Zij zouden het beste argument zijn als de vraag was of het bestand zal standhouden.',
        },
        {
          q: 'Twee staten hebben een wapenstilstand getekend, maar geen vredesverdrag. Veel juristen zeggen dan iets bepaalds over de oorlog en de vrede. Wat?',
          hint: 'Denk aan Korea na 1953.',
          options: ['De oorlog gaat door, alleen het schieten is uitgesteld', 'De oorlog is voorbij en de vrede is ook hersteld', 'De oorlog is pas voorbij als de Veiligheidsraad dat zegt', 'De oorlog is voorbij, de vrede is nog niet hersteld'],
          answer: 'De oorlog is voorbij, de vrede is nog niet hersteld',
          why: 'In het moderne gebruik beëindigt een wapenstilstand volgens veel juristen de oorlog. Voor gewone betrekkingen is een vredesverdrag nodig. Alleen uitstel is eerder het bestand.',
        },
        {
          q: 'Een staat wordt door een ander leger aangevallen en schiet terug. De Veiligheidsraad heeft nog niets besloten. Wat zegt het Handvest van de VN daarover?',
          hint: 'Denk aan de twee uitzonderingen op het verbod.',
          options: ['Dat eerst de Raad toestemming moet geven, anders mag het niet', 'Dat het verboden is: het Handvest verbiedt alle geweld', 'Dat het mag, want jezelf verdedigen is een uitzondering', 'Dat het pas mag nadat een rechtbank de aanval heeft vastgesteld'],
          answer: 'Dat het mag, want jezelf verdedigen is een uitzondering',
          why: 'Artikel 51 noemt het recht op zelfverdediging na een gewapende aanval, tot de Raad maatregelen neemt. Toestemming vooraf is daarvoor niet nodig, en een rechtbank hoeft er niet eerst over te oordelen.',
        },
      ],
      practice: [
        {
          q: 'Op het achtuurjournaal vallen vier woorden in één item. Koppel elk woord aan wat het over de strijd zegt.',
          kind: 'match',
          hint: 'Begin met het woord dat een regering zelf kiest.',
          pairs: [
            ['Gewapend conflict', 'Er wordt gevochten, genoeg om mee te tellen'],
            ['Militaire operatie', 'De naam die een regering of leger zelf kiest'],
            ['Bestand', 'Het schieten ligt voorlopig stil'],
            ['Vredesakkoord', 'Een afspraak die de gewone betrekkingen herstelt'],
          ],
          why: 'Het eerste is een telwoord, het tweede een naam van een partij, het derde stopt het vechten en het vierde regelt wat daarna komt.',
        },
        {
          q: 'In een oorlog ontmoet een soldaat verschillende mensen. Wie beschermen de Verdragen van Genève? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'De vraag is steeds of iemand nog meevecht.',
          options: ['Een gewonde soldaat die niet meer kan vechten', 'Een krijgsgevangene in een kamp', 'Een verpleegkundige die de gewonden helpt', 'Een boer die thuis blijft en niet meevecht', 'Een soldaat die op dat moment schiet'],
          answers: ['Een gewonde soldaat die niet meer kan vechten', 'Een krijgsgevangene in een kamp', 'Een verpleegkundige die de gewonden helpt', 'Een boer die thuis blijft en niet meevecht'],
          why: 'Beschermd is wie niet meevecht of niet meer kan: burgers, hulpverleners, gewonden en gevangenen. Een soldaat die op dat moment vecht, valt daar niet onder.',
        },
        {
          q: 'Een collega zoekt het juiste woord voor een afspraak die het vechten stillegt, maar de oorlog niet beëindigt. Welk woord geef je hem?',
          kind: 'gap',
          hint: 'Het woord dat over het schieten gaat, niet over vrede.',
          text: 'Een ___ legt het vechten stil.',
          accept: ['bestand'],
          choices: ['bestand', 'vredesakkoord', 'handvest', 'mandaat'],
          why: 'Een bestand, ook wel staakt-het-vuren, legt het vechten stil. Een vredesakkoord gaat verder en herstelt de gewone betrekkingen.',
        },
      ],
      situation: {
        scene: 'Het achtuurjournaal gebruikt in één item “conflict”, “oorlog”, “militaire operatie” en “bestand”. Je huisgenoot vraagt: “Is dat niet allemaal hetzelfde?”',
        ask: 'Wat zeg je, in drie zinnen?',
        model: 'Conflict en oorlog zijn telwoorden met een grens, en “militaire operatie” is de naam die een partij zelf kiest. Een bestand legt alleen het schieten stil. Of de oorlog voorbij is, hangt af van wat er daarna wordt afgesproken.',
        rubric: ['Zegt dat conflict en oorlog niet dezelfde telgrens hebben', 'Merkt op dat een partij zelf een naam kan kiezen', 'Zegt dat een bestand de oorlog niet beëindigt'],
      },
      sayIt: 'Wat is er precies afgesproken: stoppen met schieten, of einde van de oorlog?',
      terms: [
        { term: 'Gewapend conflict', def: 'Strijd om regering of grondgebied met minstens 25 gevechtsdoden in een jaar.' },
        { term: 'Oorlog', def: 'In de telling van UCDP: een conflict vanaf 1.000 gevechtsdoden in een jaar.' },
        { term: 'Bestand', def: 'Staakt-het-vuren: het vechten ligt stil, de oorlog niet.' },
        { term: 'Wapenstilstand', def: 'Volgens veel juristen het einde van de oorlog, zonder herstelde vrede.' },
        { term: 'Vredesakkoord', def: 'Een afspraak die de gewone betrekkingen herstelt.' },
        { term: 'Oorlogsrecht', def: 'De regels over hoe gevochten mag worden, zoals de Verdragen van Genève.' },
      ],
    },
  ],
};

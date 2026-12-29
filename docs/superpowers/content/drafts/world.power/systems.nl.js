// world.power (NL), onderwerp systems: Staatsvormen en verkiezingen. Vier niveaus als microlessen. Concept; bronnen in README-systems.md.
export default {
  lessons: [
    {
      id: 'world.power.regimes',
      gist: 'Kijk bij elk land wie de macht heeft, of kiezers die kunnen wegsturen en wie haar tussendoor controleert.',
      title: 'Wie heeft de macht, en wie controleert',
      pre: [
        {
          q: 'Raad eens: in welk van deze landen kiezen de kiezers het staatshoofd niet?',
          hint: 'Let op het verschil tussen een koning en een president.',
          options: ['Nederland', 'Frankrijk', 'De Verenigde Staten', 'Nederland en de Verenigde Staten'],
          answer: 'Nederland',
          why: 'Het Nederlandse staatshoofd is de Koning, en dat word je door geboorte. Fransen kiezen hun president rechtstreeks, Amerikanen via kiesmannen.',
        },
      ],
      parts: [
        {
          id: 'democracy',
          title: 'Wegsturen met je stem',
          teach: [
            'In een democratie kunnen mensen de machthebbers met hun stem wegsturen, en de verliezer legt de macht neer.\n\nDaar hoort meer bij dan een stembus. De verkiezingen zijn vrij en komen terug, de gekozen mensen hebben echt de macht, en je mag je mening geven, een partij oprichten en vrije media volgen. Zonder die rechten valt er weinig te kiezen.',
          ],
          why: ['De dreiging van wegsturen dwingt bestuurders om te luisteren. Die dreiging is pas echt als de tegenpartij kan winnen.'],
          simpler: ['Denk aan een vereniging: je kunt het bestuur op de jaarvergadering vervangen, iedereen mag zich kandidaat stellen en het oude bestuur gaat echt weg.'],
          ask: ['r0'],
        },
        {
          id: 'autocracy',
          title: 'Macht die blijft zitten',
          teach: [
            'In een autocratie kunnen kiezers de machthebbers niet wegstemmen.\n\nSoms zijn er geen verkiezingen met meer partijen. Soms wel, maar de stem is niet vrij genoeg: de media staan onder druk of tegenkandidaten worden gehinderd. Onderzoekers noemen dat een electorale autocratie: er wordt gestemd, met meer partijen, en toch verandert de macht niet zomaar.',
          ],
          why: ['Een stembus alleen zegt weinig. De vraag is of de uitslag de macht echt kan verplaatsen.'],
          simpler: ['Het is als een aanbesteding waarbij drie bedrijven mogen inschrijven, maar de winnaar al vaststaat. Meedoen is iets anders dan kunnen winnen.'],
          ask: ['r1', 'c1'],
        },
        {
          id: 'trias',
          title: 'Drie machten',
          teach: [
            'Montesquieu schreef in 1748 dat drie machten elkaar in evenwicht moeten houden: wetten maken, besturen en rechtspreken. Zit alles in één hand, dan voert wie de wet bedenkt die ook uit.\n\nNederland spreidt de macht meer dan dat het haar scheidt: regering en parlement maken samen wetten, en het parlement controleert de regering. Een land waar ook machthebbers aan de wet gebonden zijn, heet een rechtsstaat.',
          ],
          why: ['Kiezers sturen maar eens in de paar jaar. Daartussen moet iemand anders nee kunnen zeggen, bijvoorbeeld een rechter.'],
          simpler: ['Op een project laat je niet dezelfde persoon iets ontwerpen, uitvoeren en goedkeuren. Elke stap heeft een eigen paar ogen.'],
          ask: ['r2', 'r3'],
        },
        {
          id: 'head',
          title: 'Staatshoofd en regeringsleider',
          teach: [
            'Het staatshoofd vertegenwoordigt het land. De regeringsleider leidt het dagelijkse bestuur.\n\nIn een monarchie is het staatshoofd een koning of koningin door geboorte, in een republiek meestal een president. Nederland is een constitutionele monarchie: de bevoegdheden van de Koning staan in de Grondwet en zijn zeer beperkt. De ministers dragen de verantwoordelijkheid.',
          ],
          why: ['Wie het land vertegenwoordigt, is niet altijd wie beslist. Daarom loont het om bij een nieuwsbericht te vragen welke van de twee iemand is.'],
          simpler: ['Een vereniging kan een erevoorzitter hebben die linten doorknipt en leden toespreekt, en daarnaast een bestuur dat beslist en het werk doet.'],
          ask: ['r4', 'c2'],
        },
        {
          id: 'president',
          title: 'Drie bouwvormen',
          teach: [
            'In de Verenigde Staten is de president niet door het parlement gekozen. Hij is staatshoofd én leidt zelf het bestuur.\n\nIn Duitsland kiest het parlement de bondskanselier, die de regering leidt. De bondspresident is staatshoofd, met weinig politieke macht. Het Verenigd Koninkrijk kent een koning zonder politieke rol en een premier die de regering leidt.',
            'Frankrijk mengt de twee. De kiezers kiezen de president rechtstreeks, voor vijf jaar. Hij benoemt de premier. Die premier leidt de regering, en de regering legt verantwoording af aan het parlement.\n\nVandaar dat een Franse president en een Nederlandse premier heel verschillende banen hebben, ook al zitten ze aan dezelfde tafel.',
          ],
          why: ['Het verschil zit in de vraag van wie de regeringsleider afhangt: van de kiezers, van het parlement, of van allebei.', 'Een mengvorm verdeelt de macht over twee personen. Wie het sterkst is, hangt dan ook af van wie in het parlement de meerderheid heeft.'],
          simpler: ['Vraag bij elk land twee dingen: wie wijst de baas van het dagelijkse bestuur aan, en wie kan hem weer naar huis sturen?', 'Stel je een vereniging voor met een door de leden gekozen voorzitter én een directeur die de afdelingen aanstuurt. Dan hebben twee mensen gezag.'],
          example: {
            kind: 'worked',
            text: 'Je huisgenoot vraagt: “Waarom heeft Duitsland een president én een kanselier?”\n\nStap 1: wie is staatshoofd? De bondspresident.\nStap 2: wie leidt de regering? De bondskanselier.\nStap 3: van wie hangt de kanselier af? Van het parlement, dat hem kiest.\n\nJe zegt: “De president vertegenwoordigt het land, de kanselier bestuurt het.”',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je hoort: “Daar wordt gewoon gestemd, dus het is een democratie.” Vraag: kan de uitslag de macht echt verplaatsen?',
      recall: [
        {
          q: 'In een land wordt elke vier jaar gestemd. Vorig jaar verloor de regering, maar zij weigert te vertrekken en regeert door. Wat ontbreekt er vooral om dit een democratie te noemen?',
          hint: 'Wat hoort er na de uitslag te gebeuren?',
          options: ['Dat de verliezer na de stem de macht neerlegt', 'Dat er vaker dan om de vier jaar wordt gestemd', 'Dat een staatshoofd boven de partijen staat', 'Dat het parlement de premier apart mag kiezen'],
          answer: 'Dat de verliezer na de stem de macht neerlegt',
          why: 'Stemmen heeft pas zin als de uitslag de macht verplaatst. Vaker stemmen helpt niet als de verliezer toch blijft zitten.',
        },
        {
          q: 'In een land stemmen mensen elke vijf jaar, met meerdere partijen. De regering bepaalt wat de televisie zegt en sluit haar grootste tegenkandidaat uit. Hoe zou je dit land noemen?',
          hint: 'Er zijn verkiezingen. Kunnen die de macht verplaatsen?',
          options: ['Een democratie, want er doen meerdere partijen mee', 'Een democratie, want er wordt geregeld gestemd', 'Een autocratie, want de stem kan de macht niet verplaatsen', 'Een autocratie, want het land heeft geen koning of president'],
          answer: 'Een autocratie, want de stem kan de macht niet verplaatsen',
          why: 'De televisie en de tegenkandidaat maken de stem niet vrij. Onderzoekers noemen zoiets een electorale autocratie. Een koning of president zegt hier niets over.',
        },
        {
          q: 'Een rechter verklaart een besluit van de regering ongeldig. Daarop wil de regering die rechter zelf vervangen door een medestander. Welk idee van Montesquieu komt hier in de knel?',
          hint: 'Welke twee machten lopen hier door elkaar?',
          options: ['Dat wie wetten maakt, door de kiezers wordt gekozen', 'Dat wie bestuurt, niet meeschrijft aan de wetten', 'Dat wie het land leidt, na een tijd moet aftreden', 'Dat wie rechtspreekt, los staat van wie bestuurt'],
          answer: 'Dat wie rechtspreekt, los staat van wie bestuurt',
          why: 'Als de regering de rechter kiest die haar bevalt, controleert niemand haar meer. Meeschrijven aan wetten doet de Nederlandse regering ook, dus dat is het punt niet.',
        },
        {
          q: 'Een buitenlandse collega zegt: “In Nederland maakt het parlement de wetten en voert de regering ze alleen uit, net zoals Montesquieu het bedoelde.” Wat antwoord je?',
          hint: 'Wie zit er allemaal aan tafel bij een Nederlands wetsvoorstel?',
          options: ['Niet helemaal: de regering maakt de wetten mee', 'Niet helemaal: de rechter keurt wetten vooraf goed', 'Klopt: in Nederland zijn de drie machten strikt gescheiden', 'Klopt: de regering mag uitvoeren wat al besloten is'],
          answer: 'Niet helemaal: de regering maakt de wetten mee',
          why: 'Regering en parlement maken in Nederland samen de wetten. Daarom spreekt men van spreiding van machten. Een rechter keurt wetten niet vooraf goed.',
        },
        {
          q: 'Op het journaal ontvangt de Duitse bondspresident een gast, en later verdedigt de bondskanselier een wetsplan. Je huisgenoot vraagt wie van de twee de regering leidt. Wat zeg je?',
          hint: 'Welke van de twee wordt door het parlement gekozen om te besturen?',
          options: ['De president, want als staatshoofd is hij de baas over de regering', 'De kanselier, want het parlement koos hem om te besturen', 'Allebei, want zij besturen samen met evenveel macht', 'De president, want hij bepaalt het beleid en de ministers voeren uit'],
          answer: 'De kanselier, want het parlement koos hem om te besturen',
          why: 'De bondspresident is staatshoofd en heeft weinig politieke macht. De kanselier leidt de regering en hangt af van het parlement.',
        },
        {
          q: 'In een land kiezen de kiezers apart een parlement en een president. De president is niet door het parlement gekozen en leidt zelf het bestuur. Op welk land lijkt dit het meest?',
          hint: 'In welk land is de president ook zelf de baas van het bestuur?',
          options: ['Op Duitsland, met een kanselier die door het parlement is gekozen', 'Op Nederland, met ministers die aan het parlement uitleg geven', 'Op de Verenigde Staten, met een president die zelf bestuurt', 'Op het Verenigd Koninkrijk, met een premier onder een koning'],
          answer: 'Op de Verenigde Staten, met een president die zelf bestuurt',
          why: 'In de Verenigde Staten is de president staatshoofd en leider van het bestuur. In de andere drie landen leidt een premier of kanselier de regering.',
        },
      ],
      practice: [
        {
          q: 'Je bereidt een praatje over vier landen voor. Koppel elk land aan hoe de regeringsleider aan zijn plek komt.',
          kind: 'match',
          hint: 'Begin met het land waar de president zelf bestuurt.',
          pairs: [
            ['Verenigde Staten', 'De president bestuurt zelf, los van het parlement'],
            ['Duitsland', 'Het parlement kiest de kanselier'],
            ['Frankrijk', 'Een gekozen president benoemt de premier'],
            ['Nederland', 'Een kabinet steunt op het parlement, onder een koning'],
          ],
          why: 'Het verschil zit in van wie de regeringsleider afhangt: de kiezers, het parlement, of een mengvorm van die twee.',
        },
        {
          q: 'Een vriend wil weten hoe je democratie en staatsvorm uit elkaar houdt. Welke zinnen kun je hem zonder problemen zeggen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Een koning of president zegt iets anders dan of kiezers de macht kunnen wegsturen.',
          options: ['Een monarchie kan een democratie zijn', 'Een republiek kan een autocratie zijn', 'Zonder vrije media zegt een stem minder', 'Waar gestemd wordt, is de macht vrij te wisselen', 'Een president heeft meer macht dan een premier'],
          answers: ['Een monarchie kan een democratie zijn', 'Een republiek kan een autocratie zijn', 'Zonder vrije media zegt een stem minder'],
          why: 'Monarchie of republiek gaat over het staatshoofd, niet over vrijheid. Een stembus is niet genoeg, en hoeveel macht een president heeft verschilt per land.',
        },
        {
          q: 'In Duitsland leidt de bondskanselier de regering en is de bondspresident het staatshoofd. Welk woord past bij de taak van de kanselier?',
          kind: 'gap',
          hint: 'Het gaat om het dagelijkse bestuur, niet om het vertegenwoordigen van het land.',
          text: 'De kanselier is de ___.',
          accept: ['regeringsleider'],
          choices: ['regeringsleider', 'staatshoofd', 'volksvertegenwoordiger', 'rechter'],
          why: 'De regeringsleider leidt het dagelijkse bestuur. Het staatshoofd vertegenwoordigt het land, en dat is in Duitsland de bondspresident.',
        },
      ],
      situation: {
        scene: 'Een huisgenoot kijkt naar het buitenlandse nieuws en zegt: “In dat land wordt gewoon gestemd, dus het is een democratie, net als hier.” Verder weet je niets over dat land.',
        ask: 'Wat vraag je terug, in drie zinnen?',
        model: 'Kan de tegenpartij ook echt winnen, en mag de pers vrij over de regering schrijven? Legt de verliezer na de uitslag de macht neer? En wie kan de regering tussen twee verkiezingen tegenhouden, bijvoorbeeld een rechter?',
        rubric: ['Vraagt of de uitslag de macht echt kan verplaatsen', 'Noemt vrije media of vrije tegenkandidaten', 'Vraagt wie de machthebbers tussendoor controleert'],
      },
      sayIt: 'Kunnen kiezers hen wegsturen, en wie houdt hen tegen tussen twee verkiezingen?',
      terms: [
        { term: 'Democratie', def: 'Een bestuur waarin kiezers de machthebbers vrij kunnen wegstemmen.' },
        { term: 'Autocratie', def: 'Een bestuur waarin kiezers de machthebbers niet kunnen wegstemmen.' },
        { term: 'Rechtsstaat', def: 'Een land waar ook machthebbers aan de wet gebonden zijn.' },
        { term: 'Staatshoofd', def: 'Wie het land vertegenwoordigt, bijvoorbeeld een koning of president.' },
        { term: 'Regeringsleider', def: 'Wie het dagelijkse bestuur leidt, bijvoorbeeld een premier of kanselier.' },
        { term: 'Constitutionele monarchie', def: 'Een koninkrijk waarin de Grondwet de macht van de koning begrenst.' },
      ],
    },
  ],
};

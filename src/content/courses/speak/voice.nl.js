// speak.voice (NL): Hoe je het zegt: je stem als instrument. Onderwerpen Tempo en de pauze en Toonhoogte en melodie, 4 niveaus als microlessen.
// Geschreven met T(nl, en)-paren en hier uitgeschreven; de pilot van de Spreken-modules (docs/superpowers/specs/2026-12-10-speaking-modules-design.md).
export default {
  lessons: [
    {
      id: 'speak.voice.pace',
      gist: 'Tempo is hoeveel je per seconde zegt, en een pauze geeft de luisteraar tijd om je te volgen.',
      title: 'Wat tempo is',
      pre: [
        {
          q: 'Je geeft je team een korte update en wilt dat het blijft hangen. Wat denk je dat de luisteraar het meest helpt?',
          options: ['Op het kernpunt even stil zijn', 'Sneller praten om het kort te houden', 'Het hele verhaal herhalen, in hetzelfde tempo', 'Zachter praten, zodat de luisteraar beter oplet'],
          answer: 'Op het kernpunt even stil zijn',
          why: 'Een korte stilte geeft het kernpunt ruimte en de luisteraar tijd om het te verwerken. Sneller praten doet het omgekeerde.',
        },
      ],
      parts: [
        {
          id: 'words',
          title: 'Tempo in woorden en lettergrepen',
          teach: [
            'Tempo is hoeveel je zegt per tijd. Je kunt het tellen in woorden per minuut, maar Nederlandse woorden zijn vaak lang, dus lettergrepen per seconde zijn eerlijker. Reken je de pauzes mee, dan heet het de spreeksnelheid. Laat je de pauzes weg, dan meet je de articulatiesnelheid: hoe snel je praat terwijl je praat.\n\nEr is geen norm waar jij aan moet voldoen. Je vergelijkt jezelf met jezelf: eerst je eigen basislijn, daarna elke nieuwe opname.',
          ],
          ask: ['r0'],
        },
        {
          id: 'nerves',
          title: 'Waarom zenuwen versnellen',
          teach: [
            'Onder spanning gaat je lichaam op scherp. Je ademt hoger en korter en je praat sneller, vaak zonder dat je het merkt. Je wilt het snel achter de rug hebben.\n\nVoor de luisteraar is dat vermoeiend. Hij kan je niet bijhouden en vat een gejaagd tempo gemakkelijk op als onzekerheid. Dat je het zelf niet hoort, is normaal: daarom nemen we op en kijken we terug.',
          ],
          ask: ['r1'],
        },
        {
          id: 'pause',
          title: 'Wat een pauze doet',
          teach: [
            'Een pauze is een stilte van een kwart seconde of langer. Ze doet drie dingen. De luisteraar krijgt tijd om te verwerken wat je net zei. Wat voor en na de pauze komt, valt op. En jij kunt ademen en denken.\n\nVoor een spreker voelt een pauze van een seconde lang, voor de luisteraar is ze meestal korter. Je hoeft niets te vullen: gewoon even stil zijn is genoeg.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'measure',
          title: 'Meet je tempo',
          teach: [
            'Nu lees je een vaste tekst hardop voor, in je eigen tempo: “De noordenwind en de zon”. Het is de standaardtekst die taalkundigen gebruiken, zodat opnames van verschillende mensen en dagen te vergelijken zijn.\n\nDe app laat daarna je pauzes, de lengte van je zinsstukken en je lettergrepen per seconde zien. Dit is geen toets. Het is je basislijn, het beginpunt waartegen elke latere opname afgezet wordt.',
          ],
          voice: {
            kind: 'read',
            text: 'Noordenwind en zon hadden eens ruzie over wie van hen beiden de sterkste was, toen er juist een reiziger langs kwam, die gehuld was in een warme mantel. Zij kwamen overeen dat degene die de reiziger zou nopen zijn mantel uit te trekken, als de sterkste zou worden beschouwd. De noordenwind blies uit al zijn macht, maar hoe harder hij blies, hoe dichter de reiziger zijn mantel om zich heen trok; en ten laatste gaf de noordenwind het op. Nu verwarmde de zon de lucht met haar vriendelijke stralen, en weldra deed de reiziger zijn mantel uit; zodat de noordenwind moest bekennen dat de zon van hen beiden de sterkste was.',
            seconds: 75,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'heardBack'],
            compare: 'none',
            baseline: true,
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Sanne leest de tekst voor en ziet haar beeld. De pauzestrook heeft vier blokjes, vooral aan het eind van zinnen, en haar langste stuk zonder pauze duurt negen seconden. Ze luistert terug en hoort dat ze halverwege een zin haast geen adem heeft. Ze schrijft op: “Mijn lange stuk is mijn adem, niet mijn tempo.” Over een week leest ze dezelfde tekst opnieuw. De vraag is niet of haar getal goed is, maar of het langste stuk korter is geworden.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik dacht dat ik rustig praatte, tot ik mezelf terughoorde.”',
      recall: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            [
              'Spreeksnelheid',
              'Lettergrepen per seconde, pauzes meegerekend',
            ],
            [
              'Articulatiesnelheid',
              'Lettergrepen per seconde zonder de pauzes',
            ],
            [
              'Pauze',
              'Een stilte van een kwart seconde of langer',
            ],
            [
              'Basislijn',
              'Je eigen eerste opname, om mee te vergelijken',
            ],
          ],
          why: 'De spreeksnelheid telt de pauzes mee, de articulatiesnelheid niet. De basislijn is je eigen beginpunt, geen norm van buiten.',
        },
        {
          q: 'Wat doen zenuwen meestal met je tempo, en merk je dat zelf?',
          options: [
            'Je gaat sneller praten en merkt het vaak niet',
            'Je gaat trager praten en merkt het meteen',
            'Je tempo blijft gelijk, je toon verandert',
            'Je praat gelijkmatiger dan anders',
          ],
          answer: 'Je gaat sneller praten en merkt het vaak niet',
          why: 'Spanning versnelt adem en spraak, en je eigen tempo hoor je slecht. Een opname maakt het zichtbaar.',
        },
        {
          q: 'Wat doet een korte pauze voor de luisteraar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Hij krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'Hij denkt meteen dat je na de pauze de draad kwijt bent',
            'Hij kan je beter bijhouden',
          ],
          answers: [
            'Hij krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'Hij kan je beter bijhouden',
          ],
          why: 'Een pauze geeft de luisteraar tijd en laat het belangrijke opvallen. Een korte stilte leest meestal als rust, niet als verlies van de draad.',
        },
        {
          q: 'Zet de stappen van je tempometing in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de vaste tekst hardop in je eigen tempo',
            'Bekijk je pauzes en lettergrepen per seconde',
            'Luister je opname terug',
            'Bewaar het als je basislijn voor later',
          ],
          why: 'Eerst opnemen, dan kijken, dan luisteren, en pas daarna bewaren als punt om latere opnames mee te vergelijken.',
        },
        {
          q: 'Je ziet je beeld en je getal ligt hoger dan dat van een collega. Wat is de beste volgende stap?',
          kind: 'best',
          options: [
            'Je opname terugluisteren en kijken wat voor jou verandert',
            'Zo traag praten als je collega',
            'De opname laten staan en niets doen',
            'Stoppen met opnemen tot je tempo lager is',
          ],
          answer: 'Je opname terugluisteren en kijken wat voor jou verandert',
          close: 'Zo traag praten als je collega',
          why: 'Telefoons, kamers en stemmen verschillen: een getal van een ander is geen doel. Jij vergelijkt met je eigen vorige opname.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Een pauze geeft de luisteraar tijd om te ___.',
          accept: ['verwerken'],
          choices: ['verwerken', 'vertrekken', 'vergeten', 'versnellen'],
          why: 'De luisteraar moet je zin nog verwerken terwijl jij al verder bent.',
        },
      ],
      situation: {
        scene: 'Je bent net teamcaptain en geeft je eerste teamupdate. Na afloop zegt een collega vriendelijk dat hij je niet goed kon bijhouden.',
        ask: 'Wat zeg je, en wat ga je de volgende keer anders doen met je tempo?',
        model: 'Dank dat je dat zegt. Ik merk dat ik sneller ga als ik zenuwachtig ben. Volgende keer houd ik na elk punt even stil, en vraag ik na het derde punt of het te volgen is.',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt een oorzaak zonder drama',
          'Je noemt één concrete aanpassing, zoals een pauze na elk punt',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat tempo is en waarom een pauze de luisteraar helpt, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'spreeksnelheid',
          def: 'Hoeveel lettergrepen je per seconde zegt, pauzes meegerekend.',
        },
        {
          term: 'articulatiesnelheid',
          def: 'Hoeveel lettergrepen je per seconde zegt terwijl je praat, zonder de pauzes.',
        },
        {
          term: 'basislijn',
          def: 'Je eigen eerste opname van een vaste tekst, waarmee je latere opnames vergelijkt.',
        },
      ],
    },
    {
      id: 'speak.voice.pause',
      gist: 'Vervang je opvuller door een stilte, en zet die stilte voor en na het punt dat de luisteraar moet onthouden.',
      title: 'Pauze in plaats van eh',
      pre: [
        {
          q: 'Je zegt vaak “eh” als je nadenkt. Wat hoort een luisteraar als jij op die plek gewoon even stil bent?',
          options: ['Iemand die in de stilte rustig en zeker overkomt', 'Iemand die in de stilte de draad kwijt is', 'Iemand die zich in de stilte verveelt', 'Iemand die in de stilte niets te zeggen heeft'],
          answer: 'Iemand die in de stilte rustig en zeker overkomt',
          why: 'Een korte stilte leest meestal als rust en controle. Een opvuller klinkt als zoeken.',
        },
      ],
      parts: [
        {
          id: 'swap',
          title: 'De pauze vervangt de opvuller',
          teach: [
            'Een opvuller is een geluid dat de stilte bezet: “eh”, “ehm”, “dus”, “zeg maar”. Je gebruikt hem om de beurt te houden terwijl je denkt.\n\nDie beurt houd je ook met je mond dicht. Maak je zinsstuk af, sluit je mond, adem rustig in door je neus en begin dan het volgende stuk. Het voelt in het begin lang. Voor de luisteraar klinkt het rustig en zeker.',
          ],
          ask: ['r0'],
        },
        {
          id: 'keypoint',
          title: 'Pauze voor en na je kernpunt',
          teach: [
            'Je kernpunt is de zin die de luisteraar na afloop moet onthouden: de datum, het besluit, het verzoek. Zet er een pauze vóór en een pauze ná.\n\nDe stilte ervoor laat horen dat er iets belangrijks aankomt. De stilte erna geeft het tijd om te landen. Zo maak je zonder harder te praten duidelijk wat telt. In de tekst hierna staat zo’n stilte als een streep: houd er een tel stil.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'read',
          title: 'Lezen met pauzestrepen',
          teach: [
            'Lees de tekst hardop. Bij elke streep houd je een tel stil, met je mond dicht. Praat tussen de strepen op een rustig tempo.\n\nHet gaat er niet om dat je alles goed doet. Je kijkt daarna naar je beeld: staat er een pauze waar een streep stond? Dan oefen je precies dat.',
          ],
          voice: {
            kind: 'read',
            text: 'Goedemorgen. | Vandaag drie punten. | Eén: de lijn stond gisteren twee uur stil. | De oorzaak is gevonden, | en die is te verhelpen. | Twee: de nieuwe operator begint maandag. | Drie, en dit is het belangrijkste: | we missen een onderdeel voor de volgende serie. | Daar heb ik jullie hulp bij nodig.',
            seconds: 60,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'free',
          title: 'Een halve minuut met pauzes',
          teach: [
            'Nu zonder tekst. Vertel in een halve minuut waar je deze week aan werkt, en laat een stilte vallen vóór het ene ding dat je wilt dat ze onthouden. Zeg het zo rustig dat je tussen de zinsstukken kunt ademen.\n\nZit er een “eh” in? Dat is geen fout. Luister terug waar het zat en probeer het bij de volgende opname te vervangen door stilte.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['pauseAtKey', 'fewFillers'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Voor en na',
          example: {
            kind: 'worked',
            text: 'Daan neemt zijn weekupdate op en ziet twee pauzes, allebei aan het eind van een zin. Hij luistert terug en hoort “eh” precies vóór zijn belangrijkste punt: dat de levering vrijdag is. Bij de tweede opname maakt hij zijn zin af, sluit zijn mond, telt één en zegt dan “De levering is vrijdag”. Zijn beeld heeft nu een pauze direct voor dat punt en één direct erna. Het zijn er niet meer dan eerst, maar ze staan op de plek die telt. Als hij terugluistert, hoort hij het verschil in het kernpunt zelf.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zodra jij even stil bent, weet ik dat het nu belangrijk wordt.”',
      recall: [
        {
          q: 'Zet de stappen in de goede volgorde om een “eh” door een pauze te vervangen.',
          kind: 'order',
          items: ['Maak je zinsstuk af', 'Sluit je mond', 'Adem rustig in door je neus', 'Begin het volgende zinsstuk'],
          why: 'Eerst afmaken, dan de stilte zelf, met adem, en pas daarna verder. Zo houd je je beurt zonder geluid.',
        },
        {
          q: 'Je wilt dat je team onthoudt dat de levering vrijdag is. Wat is de beste manier om dat te zeggen?',
          kind: 'best',
          options: [
            'Even stil zijn, dan “de levering is vrijdag” zeggen en weer even stil zijn',
            'De zin harder zeggen en meteen doorpraten',
            'Het tussen twee andere zinnen laten vallen',
            '“Eh, de levering is eh vrijdag” zeggen, om voorzichtig te klinken',
          ],
          answer: 'Even stil zijn, dan “de levering is vrijdag” zeggen en weer even stil zijn',
          close: 'De zin harder zeggen en meteen doorpraten',
          why: 'Een stilte voor en na zet het kernpunt apart. Harder praten helpt een beetje, maar zonder ruimte erna blijft het niet hangen.',
        },
        {
          q: 'Koppel wat je ziet of hoort aan wat het in de oefentekst betekent.',
          kind: 'match',
          pairs: [
            ['Een streep in de tekst', 'Houd hier een tel stil'],
            [
              'Een “eh”',
              'Een opvuller die je door stilte vervangt',
            ],
            ['Het kernpunt', 'De zin die ze moeten onthouden'],
            ['Een ademstilte', 'Even stil om rustig in te ademen'],
          ],
          why: 'De streep is jouw teken om stil te zijn. De opvuller vervang je, het kernpunt omlijst je en de ademstilte gebruik je om rustig te blijven.',
        },
        {
          q: 'Wat is een goede vervanger voor “eh” op de plek waar je nadenkt?',
          options: [
            'Mond dicht en rustig door je neus ademen',
            'Een ander opvulwoord, zoals “dus”',
            'Sneller doorpraten tot je het weet',
            'De vorige zin nog een keer zeggen',
          ],
          answer: 'Mond dicht en rustig door je neus ademen',
          why: 'Een stilte houdt je beurt vast zonder geluid. Een ander opvulwoord blijft een opvuller.',
        },
        {
          q: 'Daans tweede opname heeft niet meer pauzes dan de eerste, maar klinkt beter. Wat is hierbij de beste verklaring?',
          kind: 'best',
          options: [
            'De pauzes staan nu op de plek van zijn kernpunt',
            'Hij praat nu veel trager dan eerst',
            'Zijn microfoon stond dichterbij',
            'De opname is korter geworden',
          ],
          answer: 'De pauzes staan nu op de plek van zijn kernpunt',
          close: 'Hij praat nu veel trager dan eerst',
          why: 'Het gaat om waar de pauzes staan, niet om hoeveel het er zijn. Ze staan nu voor en na wat hij wil dat ze onthouden.',
        },
      ],
      practice: [
        {
          q: 'Waar past een pauze goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Vlak voor je kernpunt', 'Midden in een woord van je kernpunt', 'Tussen losse woorden van een zin', 'Direct na je kernpunt'],
          answers: ['Vlak voor je kernpunt', 'Direct na je kernpunt'],
          why: 'Een pauze zet het kernpunt apart, en je legt hem aan het einde van zinsstukken. Midden in een woord of tussen losse woorden breekt hij de zin.',
        },
      ],
      situation: {
        scene: 'Je geeft de wekelijkse update aan je team. Het belangrijkste punt: een onderdeel is pas vrijdag binnen, dus de start van de nieuwe serie schuift een dag.',
        ask: 'Zeg het kernpunt zo dat het blijft hangen, met een pauze ervoor en erna.',
        model: 'Dan het belangrijkste. | Het onderdeel is pas vrijdag binnen. | De start van de serie schuift daarom een dag. | Wie daar morgen last van krijgt, laat het me nu weten.',
        rubric: [
          'Je zet een stilte vlak voor het kernpunt',
          'Je zet een stilte direct na het kernpunt',
          'Je vult die stilte niet met “eh” of “dus”',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat je deze week gaat doen, met een duidelijke stilte vóór het punt dat je wilt dat ze onthouden.',
      terms: [
        {
          term: 'opvuller',
          def: 'Een geluid of woordje zoals “eh” dat de stilte bezet terwijl je nadenkt.',
        },
        {
          term: 'kernpunt',
          def: 'De zin die de luisteraar na afloop moet onthouden.',
        },
      ],
    },
    {
      id: 'speak.voice.chunk',
      gist: 'Praat in denkgroepen, trager op wat telt en vlotter door de context, en wacht na een vraag.',
      title: 'Tempo afwisselen',
      pre: [
        {
          q: 'In je update zit context, een besluit dat je nodig hebt en een vraag aan het team. Welk deel zeg je het langzaamst?',
          options: ['Het besluit dat je nodig hebt', 'De context', 'De vraag aan het team', 'Overal hetzelfde tempo'],
          answer: 'Het besluit dat je nodig hebt',
          why: 'Het besluit is wat ze na afloop moeten weten. Wat telt, zeg je trager, de context mag vlotter.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Denkgroepen',
          teach: [
            'Een denkgroep is een stukje van drie tot zeven woorden dat één gedachte draagt, met een kleine stilte of een ademmoment erna. Luisteraars volgen groepen, geen losse woorden.\n\nSplits een lange zin dus op de gedachten: “Gisteren hebben we de lijn gestopt, | omdat de sensor afweek, | en dat kostte twee uur.” Het zijn dezelfde woorden, maar de luisteraar kan nu na elke groep even bijkomen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'vary',
          title: 'Langzaam wat telt, sneller de context',
          teach: [
            'Wissel je tempo bewust. Context en bekende dingen mogen vlot: wat er gebeurde, wie erbij was. Het getal, het besluit en het verzoek zeg je trager, met een korte stilte ervoor.\n\nTrager is niet slepen. Je neemt de klinkers wat meer tijd en laat de stilte het werk doen. Zeg je alles traag, dan klinkt alles even belangrijk, en dan valt niets meer op.',
          ],
          ask: ['r1'],
        },
        {
          id: 'wait',
          title: 'Wachten na een vraag',
          teach: [
            'Krijg je een vraag, tel dan in gedachten twee voor je antwoordt. Dat is wachttijd: je geeft jezelf ruimte om te kiezen wat je zegt. Het klinkt overwogen, niet traag.\n\nStel je zelf een vraag aan het team, wacht dan ruim twee tot drie seconden voordat je jezelf redt met een voorbeeld of de vraag omgooit. Mensen moeten nadenken. In het Nederlands is die stilte snel ongemakkelijk, dus je zult de neiging voelen hem te vullen. Hou vol.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'standup',
          title: 'Een stand-up, één trage kernzin',
          teach: [
            'Lees de update hardop. Tussen de strepen praat je vlot, in korte groepen. De vetgedrukte zin zeg je trager, met een stilte ervoor en erna.\n\nKijk daarna naar je beeld. Is de vetgedrukte zin trager dan de rest? Het gaat om het verschil binnen je eigen opname, niet om een getal dat je moet halen.',
          ],
          voice: {
            kind: 'read',
            text: 'Gisteren draaide de lijn weer. | De sensor is vervangen en getest. | Vandaag starten we de nieuwe serie. | **Maar let op: | de eerste zestig stuks controleren we met de hand.** | Daarna schakelen we terug naar de gewone controle. | Vragen kunnen jullie na afloop stellen.',
            seconds: 60,
            measure: ['pace', 'pauses', 'phrases'],
            check: ['slowKey', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'example',
          title: 'Uitgewerkt voorbeeld, half ingevuld',
          example: {
            kind: 'faded',
            text: 'Je hebt twee minuten in het MT. Je opent met de context, de storing van vorige week, in een vlot tempo. Dan kom je bij wat je nodig hebt: een extra shift van vier uur voor twee weken. Je merkt in je opname dat je bij die vraag net zo snel gaat als bij de context.',
            ask: 'Wat verander je aan je tempo, en wat doe je direct na je vraag?',
            reveal: 'Je zet het verzoek in een eigen groep, trager en met stilte ervoor: “Ik vraag een extra shift | van vier uur | voor twee weken.” Daarna wacht je twee tot drie seconden en zegt niets. Die stilte laat het MT het verzoek afwegen. Begin je meteen uit te leggen of af te zwakken, dan maak je je eigen vraag kleiner. De context houd je vlot.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Niet de lange zin maakt het moeilijk, maar dat ik geen adempunten had.”',
      recall: [
        {
          q: 'Je zegt: “Gisteren hebben we de lijn gestopt omdat de sensor afweek en dat kostte twee uur.” Waar zet je een kleine stilte? Kies alle juiste plekken.',
          kind: 'all',
          options: ['Tussen “de” en “lijn”', 'Na “gisteren hebben we de lijn gestopt”', 'Na “omdat de sensor afweek”', 'Midden in het woord “sensor”'],
          answers: ['Na “gisteren hebben we de lijn gestopt”', 'Na “omdat de sensor afweek”'],
          why: 'Een denkgroep eindigt waar een gedachte af is. Tussen een lidwoord en zijn woord of midden in een woord breek je de gedachte.',
        },
        {
          q: 'Je geeft een update met een besluit dat je nodig hebt. Hoe verdeel je je tempo het beste over de update?',
          kind: 'best',
          options: [
            'Vlotter door de context en trager met stilte op het besluit',
            'Overal rustig en gelijk, zodat niets te snel gaat',
            'Vlot op het besluit, zodat het niet blijft hangen',
            'Trager door de context, zodat ze mee kunnen',
          ],
          answer: 'Vlotter door de context en trager met stilte op het besluit',
          close: 'Overal rustig en gelijk, zodat niets te snel gaat',
          why: 'Verschil in tempo laat horen wat telt. Overal even rustig is beter dan gejaagd, maar dan valt het besluit niet op.',
        },
        {
          q: 'Een collega vraagt in het overleg hoe lang de ombouw duurt. Wat doe je als eerste, nog voor je antwoordt?',
          options: [
            'Twee tellen stil zijn en dan antwoorden',
            'Meteen in een hoog tempo beginnen, om zeker te klinken',
            'De vraag herhalen zonder iets toe te voegen',
            'Eerst zeggen dat het een goede vraag is',
          ],
          answer: 'Twee tellen stil zijn en dan antwoorden',
          why: 'Met wachttijd kies je wat je zegt, en het klinkt overwogen. Een standaardzin als “goede vraag” koopt tijd, maar vult alleen de stilte.',
        },
        {
          q: 'Koppel het deel van je update aan het tempo dat erbij past.',
          kind: 'match',
          pairs: [
            ['De context van gisteren', 'Vlot, in korte groepen'],
            ['Het besluit dat je nodig hebt', 'Trager, met stilte ervoor'],
            [
              'Een vraag aan het team',
              'Gevolgd door twee tot drie seconden wachten',
            ],
            ['Een getal of een datum', 'Rustig en duidelijk, met een pauze erna'],
          ],
          why: 'Context zonder risico mag vlot. Wat ze moeten onthouden of beantwoorden krijgt tijd.',
        },
        {
          q: 'In het voorbeeld ging het verzoek net zo snel als de context. Wat is de beste aanpassing?',
          kind: 'best',
          options: [
            'Het verzoek trager zeggen, met stilte ervoor en erna',
            'Ook de context trager zeggen',
            'Het verzoek herhalen om het te benadrukken',
            'De context weglaten, zodat het verzoek korter wordt',
          ],
          answer: 'Het verzoek trager zeggen, met stilte ervoor en erna',
          close: 'Ook de context trager zeggen',
          why: 'Het verschil in tempo laat het verzoek opvallen. Alles trager dempt dat verschil, en herhalen kost tijd zonder dat de stilte werkt.',
        },
      ],
      practice: [
        {
          q: 'Je vraagt het team: “Wie ziet een risico?” en niemand reageert meteen. Wat doe je het best?',
          options: [
            'Drie seconden stil blijven en rustig rondkijken',
            'De vraag meteen anders formuleren',
            'Zelf een risico noemen om te beginnen',
            'Na een korte stilte doorgaan naar het volgende punt',
          ],
          answer: 'Drie seconden stil blijven en rustig rondkijken',
          why: 'Mensen hebben tijd nodig om na te denken. Wie meteen invult, krijgt nooit hun antwoord.',
        },
      ],
      situation: {
        scene: 'Je zit in het MT en moet een extra shift voor twee weken aanvragen. Je hebt vier minuten. Een collega kijkt op zijn telefoon.',
        ask: 'Zeg je verzoek, met je tempo en je stiltes bewust ingezet.',
        model: 'Vorige week stond de lijn drie dagen stil. | Dat is opgelost, en de achterstand lopen we in. | Daarom vraag ik één ding. | Een extra shift van vier uur, | voor twee weken. | Dat besluit heb ik vandaag nodig.',
        rubric: [
          'De context gaat vlot, in korte groepen',
          'Het verzoek komt trager en met stilte ervoor',
          'Na het verzoek wacht je zonder uit te leggen',
        ],
      },
      sayIt: 'Zeg in een minuut een korte update waarin één zin duidelijk trager en met stilte komt, en waarna je even wacht.',
      terms: [
        {
          term: 'denkgroep',
          def: 'Een stukje van drie tot zeven woorden dat één gedachte draagt, met een kleine stilte erna.',
        },
        {
          term: 'wachttijd',
          def: 'De stilte van twee tot drie seconden waarin jij of de ander nadenkt voor het antwoord.',
        },
      ],
    },
    {
      id: 'speak.voice.silence',
      gist: 'Stilte is een keuze: na een lastige vraag of een voorstel geeft ze gewicht, en je stemt haar af op wie luistert.',
      title: 'Stilte als instrument',
      pre: [
        {
          q: 'Een directeur vraagt je in een overleg onverwacht naar de oorzaak van een storing. Hoe snel antwoord je?',
          options: [
            'Na een korte denkpauze, ook al voelt die lang',
            'Binnen een seconde, anders lijk je onzeker',
            'Pas na een halve minuut',
            'Zo snel mogelijk, om de sfeer goed te houden',
          ],
          answer: 'Na een korte denkpauze, ook al voelt die lang',
          why: 'Twee tellen stilte voelt voor jou lang, maar klinkt voor anderen overwogen. Een te snel antwoord is vaker onnauwkeurig.',
        },
      ],
      parts: [
        {
          id: 'silence',
          title: 'Stilte na vraag of voorstel',
          teach: [
            'Een lastige vraag zet je onder druk om meteen te antwoorden. Wie twee tellen stil blijft, klinkt overwogen en bepaalt het tempo van het gesprek. Na een voorstel van jou geldt iets vergelijkbaars: zeg het en zwijg. Wie de stilte direct vult met herhalen of verzachten, maakt zijn eigen voorstel kleiner.\n\nWeeg het wel. Bij tijdsdruk, in een crisis, of bij mensen die stilte als afkeuring lezen, houd je haar kort of benoem je haar: “Ik denk even na.”',
          ],
          ask: ['r0'],
        },
        {
          id: 'online',
          title: 'Tempo voor anderstaligen en online',
          teach: [
            'Wie in een tweede taal luistert, heeft meer tijd nodig voor elke groep. Praat iets trager, in kortere denkgroepen, en laat je pauzes iets langer duren. Gebruik weinig spreekwoorden of grapjes die op taal leunen.\n\nIn een videogesprek komt er vertraging bij en zie je weinig reacties. Wacht na een vraag iets langer, zodat jullie niet door elkaar praten, en vraag zo nu en dan: “Is dit te volgen?” Dat is geen zwakte, maar vakmanschap.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Je tempoprofiel',
          teach: [
            'Je tempoprofiel is wat je opnames over de weken laten zien: je lettergrepen per seconde, het aantal pauzes per minuut en de lengte van je zinsstukken. Het verschilt per dag, per zenuw en per zaal.\n\nDaarom vergelijk je alleen met jezelf, bij voorkeur met dezelfde tekst. Kijk niet naar één getal maar naar wat steeds terugkomt, en kies één gewoonte om te houden: bijvoorbeeld twee tellen stilte voor een lastig antwoord.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Antwoord met twee tellen stilte',
          teach: [
            'Stel dat iemand scherp vraagt: “Waarom is de levering een dag later?” Je telt twee in je hoofd, met je mond dicht. Daarna antwoord je in korte groepen, met de oorzaak vóór de verontschuldiging.\n\nNeem je antwoord op, zonder tekst, en kijk naar de pauze aan het begin. Staat er stilte voor je eerste woord? Zo ja, dan heb je gedaan wat deze oefening vraagt.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['twoCounts', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'announce',
          title: 'Voorbeeld: de captain kondigt iets aan',
          example: {
            kind: 'faded',
            text: 'Je kondigt je team aan dat de pauzetijden vanaf maandag verschuiven. Je bent nerveus en begint meteen met de reden, in één adem. Na je laatste zin zegt iemand scherp: “En wie bepaalt dat?”',
            ask: 'Hoe zet je stilte en tempo in, bij de aankondiging en bij die vraag?',
            reveal: 'Je opent met één kernzin en laat er stilte op volgen: “Vanaf maandag verschuiven de pauzetijden.” Dan de reden in vlotte groepen, en het nieuwe tijdstip trager. Bij de vraag blijf je twee tellen stil en verdedig je je niet. Je zegt: “Dat besluit ik samen met de planning, en ik leg graag uit waarom.” Wordt de stilte te lang voor de kamer, dan benoem je haar. Voor mensen die stilte als afkeuring lezen, houd je haar korter dan voor een collega die je kent.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat ervaren sprekers zeggen: “De stilte na je voorstel is het moeilijkste stuk, en het stuk dat het meeste werk doet.”',
      recall: [
        {
          q: 'Een collega vraagt in het MT scherp waarom jouw project vertraagt. Wat is je beste eerste reactie?',
          kind: 'best',
          options: [
            'Twee tellen stil zijn en dan rustig antwoorden',
            'Meteen antwoorden, zodat je zeker klinkt',
            'Eerst vertellen wat er allemaal goed gaat',
            'De vraag terugkaatsen naar de vragensteller',
          ],
          answer: 'Twee tellen stil zijn en dan rustig antwoorden',
          close: 'Meteen antwoorden, zodat je zeker klinkt',
          why: 'Een korte stilte geeft je ruimte om te kiezen en klinkt overwogen. Meteen antwoorden lijkt zeker, maar vergroot de kans op een gejaagd antwoord.',
        },
        {
          q: 'Je spreekt voor een internationaal team in een videogesprek. Wat helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Iets trager praten, in korte denkgroepen', 'Na een vraag iets langer wachten', 'Sneller praten, want de verbinding kost tijd', 'Vragen of het te volgen is', 'Gezegden en grapjes gebruiken om het levendig te houden'],
          answers: ['Iets trager praten, in korte denkgroepen', 'Na een vraag iets langer wachten', 'Vragen of het te volgen is'],
          why: 'Anderstalige luisteraars en vertraging vragen meer tijd per groep. Sneller praten en taalgrappen maken het moeilijker.',
        },
        {
          q: 'Zet in de goede volgorde hoe je je tempoprofiel gebruikt.',
          kind: 'order',
          items: [
            'Neem een basislijn op met de vaste tekst',
            'Neem na een paar weken dezelfde tekst opnieuw op',
            'Kijk wat er voor jou veranderd is',
            'Kies één gewoonte om te houden',
          ],
          why: 'Je vergelijkt alleen met je eigen basislijn, met dezelfde tekst, en eindigt met één gewoonte in plaats van een stapel getallen.',
        },
        {
          q: 'Koppel de keuze aan wat ze meestal doet.',
          kind: 'match',
          pairs: [
            [
              'Twee tellen stil voor je antwoord',
              'Je klinkt overwogen in plaats van gejaagd',
            ],
            ['Een voorstel doen en zwijgen', 'De ander krijgt ruimte om te reageren'],
            [
              'Een stilte benoemen: “Ik denk even na”',
              'Een lange stilte voelt rustig in plaats van ongemakkelijk',
            ],
            [
              'Een lange stilte bij tijdsdruk',
              'Kan de druk vergroten, dus houd haar kort',
            ],
          ],
          why: 'Stilte werkt als je haar kiest en afstemt. Bij tijdsdruk wordt ze zelf een bron van druk.',
        },
        {
          q: 'In het voorbeeld vraagt iemand scherp wie het besluit neemt. Wat is de beste reactie van de captain?',
          kind: 'best',
          options: [
            'Twee tellen stil zijn en dan rustig zeggen wie beslist en waarom',
            'Meteen uitleggen waarom de planning geen andere keuze liet',
            'Zeggen dat je het nog niet weet en erop terugkomt',
            'De vraag zachtjes negeren en verdergaan met het rooster',
          ],
          answer: 'Twee tellen stil zijn en dan rustig zeggen wie beslist en waarom',
          close: 'Meteen uitleggen waarom de planning geen andere keuze liet',
          why: 'De stilte laat zien dat je de vraag serieus neemt en niet in de verdediging schiet. Een snel verweer klinkt als schuld, negeren kost vertrouwen.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Na een voorstel van jou laat je de ___ het werk doen.',
          accept: ['stilte'],
          choices: ['stilte', 'planning', 'bijlage', 'deadline'],
          why: 'Wie na zijn voorstel zwijgt, geeft de ander ruimte en het voorstel gewicht.',
        },
      ],
      situation: {
        scene: 'In het MT stel je voor om de nachtshift één week te verlengen. De directeur kijkt je aan en zegt niets. Je voelt de neiging om je voorstel te verzachten.',
        ask: 'Wat doe je met die stilte, en wat zeg je daarna?',
        model: 'Ik wacht. Na drie seconden zeg ik: “Ik zie dat u erover nadenkt. Wat heeft u nodig om hierover te beslissen?”',
        rubric: [
          'Je vult de stilte niet met een verzachting',
          'Je houdt haar kort genoeg om niet ongemakkelijk te worden',
          'Je opent daarna het gesprek met een vraag',
        ],
      },
      sayIt: 'Zeg in een minuut een voorstel voor je team, zwijg daarna twee tot drie seconden en vraag dan wat ze ervan vinden.',
      terms: [
        {
          term: 'tempoprofiel',
          def: 'Wat je opnames over de weken laten zien van je tempo, je pauzes en je zinsstukken.',
        },
        {
          term: 'vakmanschap',
          def: 'Een keuze die je bewust maakt en afstemt op de luisteraar, in plaats van een gewoonte.',
        },
      ],
    },
    {
      id: 'speak.voice.pitch',
      gist: 'Toonhoogte is hoe hoog of laag je stem klinkt, en melodie is hoe die toon tijdens het praten beweegt.',
      title: 'Wat toonhoogte is',
      pre: [
        {
          q: 'Twee collega’s lezen dezelfde update voor. De een blijft op één toon, de ander beweegt op en neer. Bij wie blijft de update volgens jou het best hangen?',
          options: ['Bij de collega met een stem die beweegt', 'Bij de collega die op één toon blijft, want dat klinkt rustig', 'Bij de collega met de hoogste stem', 'Bij de collega die het zachtst praat'],
          answer: 'Bij de collega met een stem die beweegt',
          why: 'Beweging in je stem laat horen wat belangrijk is. Een stem op één toon geeft de luisteraar niets om zich aan vast te houden.',
        },
      ],
      parts: [
        {
          id: 'melody',
          title: 'Hoog, laag en melodie',
          teach: [
            'Toonhoogte is hoe hoog of laag je stem klinkt. Melodie is hoe die toonhoogte tijdens het praten omhoog en omlaag beweegt.\n\nJe praat altijd met een melodie, ook als je dat niet merkt. Ze vertelt de luisteraar wat nieuw is, wat belangrijk is en of je klaar bent met je zin.',
          ],
          why: [
            'Een hogere toon komt van sneller trillende stembanden. Je spant ze tijdens het praten steeds een beetje meer of minder aan, en zo ontstaat de melodie.',
          ],
          ask: ['r0'],
        },
        {
          id: 'comfort',
          title: 'Je comfortabele toonhoogte',
          teach: [
            'Je comfortabele toonhoogte is de plek waar je stem zonder inspanning werkt. Je vindt haar met een zacht “mm-hm”, zoals je instemmend knikt. Houd het laatste “mm” een paar seconden vast, ontspannen, op de toon die vanzelf komt.\n\nEr is geen goede toon. Een lage stem is niet beter dan een hoge. Het is je eigen uitgangspunt, waar je later naar terugkeert. De app meet hier alleen hoeveel je het volhoudt; de toon beoordeel je zelf, met je oren.',
          ],
          why: [
            'Op je eigen toon hoeven je stembanden en keel niet te spannen of te rekken. Daarom klinkt je stem daar ontspannen en kost praten het minste moeite.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['pitch', 'phonation'],
            check: ['steadyTone', 'heardBack'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'flat',
          title: 'Vlak of levendig',
          teach: [
            'Een vlakke stem blijft bijna op één toon. Het klinkt rustig, maar de luisteraar hoort niet wat telt en haakt sneller af. Een levendige stem beweegt: hoger bij wat nieuw of belangrijk is, lager bij wat af is.\n\nLevendig is niet overdreven. Als je iets aan een vriend vertelt, beweegt je stem vanzelf. Voor een groep durven we dat vaak niet, en dan gaan we voorlezen.',
          ],
          why: [
            'Je hoofd let vooral op wat verandert. Een stem op één toon geeft niets om op te letten, een sprong in toon trekt de aandacht naar dat woord.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'siren',
          title: 'Sirene op “oe”',
          teach: [
            'Zeg zacht “oe”, als een sirene. Begin op je laagste comfortabele toon, glijd langzaam omhoog naar je hoogste zonder te knijpen, en glijd weer terug. Het gaat om een vloeiende lijn, niet om hoe hoog je komt.\n\nDe app laat zien hoeveel halve tonen je stem bewoog: je bereik. Dat getal is alleen om later mee te vergelijken. Doet het pijn of word je schor, stop dan.',
          ],
          why: [
            'Een glijdende lijn loopt langs elke toon die je stem kan maken. Zo zie je waar je bereik begint en eindigt, zonder dat woorden of klemtonen je afleiden.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['steadyTone', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Karim doet de sirene en ziet dat zijn stem ongeveer twaalf halve tonen bewoog. Hij luistert terug en hoort dat de lijn bovenaan wiebelt, want daar knijpt hij. Dan leest hij een zin uit zijn update en ziet een veel kleiner getal: drie halve tonen. Hij schrijft op: “Mijn stem kan veel meer dan ik gebruik.” Hij wil niet hoger of lager praten, maar wat meer bewegen op het woord dat telt.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik dacht dat ik levendig praatte, tot ik zag hoe weinig mijn stem bewoog.”',
      recall: [
        {
          q: 'Koppel elke term aan wat hij betekent.',
          kind: 'match',
          pairs: [
            ['Toonhoogte', 'Hoe hoog of laag je stem klinkt'],
            ['Melodie', 'Hoe je toon tijdens het praten omhoog en omlaag beweegt'],
            ['Wat melodie vertelt', 'Wat nieuw of belangrijk is en of je zin af is'],
          ],
          why: 'Toonhoogte is de hoogte op één moment, melodie is de beweging erin. Die beweging vertelt de luisteraar wat telt en of je klaar bent.',
        },
        {
          q: 'Wat is je comfortabele toonhoogte?',
          options: [
            'De toon waarop je stem zonder inspanning werkt',
            'De hoogste toon die je kunt halen',
            'De toon van de mensen om je heen',
            'De laagste toon die je kunt halen',
          ],
          answer: 'De toon waarop je stem zonder inspanning werkt',
          why: 'Het gaat om wat voor jou ontspannen werkt, niet om hoog of laag. Die toon is je uitgangspunt.',
        },
        {
          q: 'Je update klinkt vlak. Wat is de beste eerste stap?',
          kind: 'best',
          options: [
            'Je stem laten bewegen op het woord dat telt',
            'Overal harder praten',
            'Sneller praten, zodat het levendiger klinkt',
            'Je toon de hele update hoger zetten',
          ],
          answer: 'Je stem laten bewegen op het woord dat telt',
          close: 'Overal harder praten',
          why: 'Beweging op het kernwoord geeft de luisteraar iets om te volgen. Harder praten maakt alles luider, maar niet levendiger.',
        },
        {
          q: 'Wat klopt over de sirene? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je glijdt vloeiend omhoog en omlaag',
            'Je gaat zo hoog mogelijk, ook als het knijpt',
            'Het getal gebruik je om met jezelf te vergelijken',
            'Je stopt als het pijn doet of je schor wordt',
          ],
          answers: [
            'Je glijdt vloeiend omhoog en omlaag',
            'Het getal gebruik je om met jezelf te vergelijken',
            'Je stopt als het pijn doet of je schor wordt',
          ],
          why: 'Een vloeiende lijn zonder knijpen is de oefening. Knijpen of doorzetten bij pijn schaadt je stem en leert je niets.',
        },
        {
          q: 'Zet de stappen van je toonmeting in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg een zachte sirene op “oe”',
            'Kijk hoeveel halve tonen je stem bewoog',
            'Luister je opname terug',
            'Noteer je getal om later mee te vergelijken',
          ],
          why: 'Eerst opnemen, dan kijken, dan luisteren, en pas daarna bewaren als punt om latere opnames mee te vergelijken.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Een stem die bijna niet beweegt, noem je ___.',
          accept: ['vlak'],
          choices: ['vlak', 'levendig', 'hoog', 'zacht'],
          why: 'Een vlakke stem blijft op één toon. Levendig is het tegenovergestelde.',
        },
      ],
      situation: {
        scene: 'Je collega zegt na je presentatie vriendelijk dat het inhoudelijk klopte, maar dat hij halverwege zijn aandacht verloor.',
        ask: 'Wat zeg je, en wat ga je de volgende keer met je stem doen?',
        model: 'Dank voor je eerlijkheid. Ik denk dat ik te vlak praatte. Volgende keer laat ik mijn stem bewegen op de twee dingen die ze moeten onthouden, en laat ik de rest rustig.',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt je stem als oorzaak zonder drama',
          'Je noemt één concrete aanpassing, zoals beweging op het kernwoord',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat toonhoogte en melodie zijn en waarom een stem die beweegt beter blijft hangen, alsof je het uitlegt aan een collega.',
      terms: [
        { term: 'toonhoogte', def: 'Hoe hoog of laag je stem klinkt.' },
        { term: 'melodie', def: 'Hoe je toonhoogte tijdens het praten omhoog en omlaag beweegt.' },
        { term: 'bereik', def: 'Het verschil tussen je laagste en je hoogste comfortabele toon, in halve tonen.' },
      ],
    },
    {
      id: 'speak.voice.stress',
      gist: 'Geef het woord dat telt een duidelijke klemtoon, met hoogte, lengte en volume, en gebruik je bereik daarvoor.',
      title: 'Klemtoon op het woord dat telt',
      pre: [
        {
          q: 'Je wilt dat je team onthoudt dat de levering vrijdag komt, niet donderdag. Welk woord geef je de meeste nadruk?',
          options: ['Vrijdag', 'De', 'Levering', 'Komt'],
          answer: 'Vrijdag',
          why: 'De nadruk hoort op wat nieuw is of wat ze moeten onthouden. Hier is dat de dag.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          title: 'Eén zin, vier betekenissen',
          teach: [
            'Neem de zin: “Ik stuur het rapport morgen.” Leg je de nadruk op “ik”, dan klinkt het alsof een ander het niet doet. Op “stuur”: niet brengen. Op “rapport”: niet de offerte. Op “morgen”: niet vandaag.\n\nDezelfde woorden, een andere boodschap. De luisteraar hoort de klemtoon als antwoord op een vraag die hij zich stelt: wie, wat, wanneer.',
          ],
          why: [
            'De klemtoon wijst het woord aan dat nieuw is of tegenover iets anders staat. De luisteraar hoort dus vanzelf mee wat jij uitsluit: een ander woord met klemtoon laat een andere tegenstelling horen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          title: 'Klemtoon met hoogte, lengte en volume',
          teach: [
            'Je kunt een woord op drie manieren laten opvallen. Je zet het op een andere toon, meestal hoger of met een sprong. Je rekt het iets uit. Of je zegt het iets luider.\n\nGebruik vooral de eerste twee. Alleen harder gaan kan snel klinken als boos worden, en kost je stem meer moeite. Een lichte stijging op de klinker van het kernwoord, een fractie langer: dat is meestal genoeg.',
          ],
          why: [
            'Luisteraars horen klemtoon vooral aan een toonsprong en aan lengte. Volume alleen is een zwak signaal, en luider praten kost je stem meer moeite.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twice',
          title: 'Eerst vlak, dan met melodie',
          teach: [
            'Lees de tekst twee keer. De eerste keer vlak, alsof je een lijst voorleest. De tweede keer met klemtoon op de woorden die tellen: “vrijdag”, “plan”, “direct”.\n\nTik na de eerste opname op “Opnieuw” en neem de tweede op. De app vergelijkt de twee: je ziet of je stem meer bewoog. Of het beter klonk, hoor je zelf bij het terugluisteren.',
          ],
          why: [
            'Terwijl je praat, let je op je woorden en hoor je je eigen toon slecht. Pas twee opnames achter elkaar laten het verschil horen.',
          ],
          voice: {
            kind: 'read',
            text: 'Goedemorgen allemaal. | De levering komt niet donderdag, | maar vrijdag. | Plan je werk daar dus omheen. | Vragen mag je direct stellen.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'bold',
          title: 'Lezen met vetgedrukte kernwoorden',
          teach: [
            'Nu staan de kernwoorden vet. Geef alleen die woorden klemtoon, de rest blijft rustig. Een woord dat vet staat, maakt de zin niet luider: het krijgt een kleine sprong in toon, en iets meer tijd.\n\nStaat alles vet, dan valt niets meer op. Kies bij je eigen teksten ook per zin maar één of twee woorden.',
          ],
          why: [
            'Een toonsprong valt alleen op tegen een rustige achtergrond. Hoe minder woorden je markeert, hoe groter het verschil dat de luisteraar hoort.',
          ],
          voice: {
            kind: 'read',
            text: 'We hebben **twee** problemen. | Het **eerste** is de sensor. | Het **tweede** is de planning. | Daar heb ik **vandaag** een besluit over nodig.',
            seconds: 40,
            measure: ['pitch', 'volume'],
            check: ['keyWord', 'wholePhrases'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'compare',
          title: 'Voor en na',
          example: {
            kind: 'worked',
            text: 'Lotte leest haar weekbericht voor en hoort bij het terugluisteren dat het klinkt als een boodschappenlijstje. Haar bereik in de opname is klein: twee halve tonen. Ze markeert in de tekst één woord per zin en leest opnieuw, met een lichte stijging op die woorden. De tweede keer is het getal groter, vier halve tonen. Wat ze vooral merkt: de zin “De levering is vrijdag” klinkt nu als iets om te onthouden.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Als jij een woord iets rekt, weet ik dat het erom gaat.”',
      recall: [
        {
          q: 'Je zegt: “Ik stuur het rapport morgen.” Je wilt dat de luisteraar hoort dat het niet vandaag is. Op welk woord leg je de klemtoon?',
          options: ['Morgen', 'Ik', 'Stuur', 'Rapport'],
          answer: 'Morgen',
          why: 'De klemtoon hoort op het woord dat antwoord geeft op wat de luisteraar wil weten. Hier is dat het moment.',
        },
        {
          q: 'Wat is de beste manier om een kernwoord te laten opvallen?',
          kind: 'best',
          options: [
            'Een lichte stijging in toon en het woord iets langer houden',
            'Het woord veel harder zeggen dan de rest',
            'Het woord twee keer zeggen',
            'Het woord sneller zeggen, zodat het kort en krachtig klinkt',
          ],
          answer: 'Een lichte stijging in toon en het woord iets langer houden',
          close: 'Het woord veel harder zeggen dan de rest',
          why: 'Hoogte en lengte laten een woord opvallen zonder dat je stem moe of boos klinkt. Alleen harder gaan is het minst bruikbaar.',
        },
        {
          q: 'Wat doe je bij de oefening “eerst vlak, dan met melodie”? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De eerste keer lees je bewust vlak',
            'Je leest de tweede keer harder voor',
            'De tweede keer leg je klemtoon op de kernwoorden',
            'Je kijkt of je stem de tweede keer meer bewoog',
          ],
          answers: [
            'De eerste keer lees je bewust vlak',
            'De tweede keer leg je klemtoon op de kernwoorden',
            'Je kijkt of je stem de tweede keer meer bewoog',
          ],
          why: 'Het verschil zit in beweging op de kernwoorden. Harder praten is niet de bedoeling en laat de melodie onaangetast.',
        },
        {
          q: 'Waarom kies je per zin maar één of twee woorden voor klemtoon?',
          options: [
            'Als alles klemtoon krijgt, valt niets meer op',
            'Meer woorden raken je stem sneller kwijt',
            'De luisteraar kan maar twee woorden onthouden',
            'Klemtoon hoort alleen aan het begin van een zin',
          ],
          answer: 'Als alles klemtoon krijgt, valt niets meer op',
          why: 'Klemtoon is een contrast. Zonder rustige woorden eromheen is er niets om uit te springen.',
        },
        {
          q: 'Lotte leest opnieuw, nu met klemtoon, en haar getal wordt groter. Wat is hierbij de beste conclusie?',
          kind: 'best',
          options: [
            'Haar stem bewoog meer; of het beter klinkt, hoort ze bij het terugluisteren',
            'Een groter getal betekent een betere opname',
            'Ze moet voortaan vier halve tonen halen',
            'Het getal zegt niets, dus ze hoeft niet terug te luisteren',
          ],
          answer: 'Haar stem bewoog meer; of het beter klinkt, hoort ze bij het terugluisteren',
          close: 'Een groter getal betekent een betere opname',
          why: 'Het getal laat beweging zien, niet kwaliteit. Dat oordeel geef je zelf, met je oren.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Op het woord dat telt, laat je je stem iets ___.',
          accept: ['stijgen'],
          choices: ['stijgen', 'zakken', 'wegvallen', 'verstoppen'],
          why: 'Een lichte stijging, met iets meer tijd, laat het kernwoord opvallen.',
        },
      ],
      situation: {
        scene: 'Je geeft in het overleg een planning door. Het enige wat telt: de eerste serie start niet maandag, maar woensdag.',
        ask: 'Zeg de zin zo dat het goed overkomt, en zeg welk woord je de klemtoon geeft.',
        model: 'De eerste serie start niet maandag, maar woensdag. Ik geef “woensdag” de klemtoon, met een lichte stijging, en laat de rest rustig.',
        rubric: [
          'Je kiest één kernwoord, niet meerdere',
          'Je legt de klemtoon met toon en lengte, niet alleen met volume',
          'Je laat de rest van de zin rustig',
        ],
      },
      sayIt: 'Zeg in een halve minuut de zin “Ik stuur het rapport morgen” op drie manieren, met de klemtoon op een ander woord, en vertel wat elke versie betekent.',
      terms: [
        { term: 'klemtoon', def: 'Het woord dat je laat opvallen met toon, lengte of volume.' },
        { term: 'kernwoord', def: 'Het woord in een zin dat de luisteraar moet onthouden.' },
      ],
    },
    {
      id: 'speak.voice.endings',
      gist: 'Een dalend einde klinkt als een besluit, een stijgend einde als een vraag of twijfel.',
      title: 'Zinseinden',
      pre: [
        {
          q: 'Je zegt “Vrijdag is de levering” en je stem gaat aan het eind omhoog. Wat hoort de luisteraar vaak?',
          options: ['Een vraag, of twijfel', 'Een besluit', 'Een afgeronde mededeling', 'Een verzoek waar hij op kan rekenen'],
          answer: 'Een vraag, of twijfel',
          why: 'Een stijgende toon aan het eind leest in het Nederlands snel als een vraag. Ook als je een mededeling doet.',
        },
      ],
      parts: [
        {
          id: 'fall',
          title: 'Dalen klinkt als een besluit',
          teach: [
            'Aan het einde van een mededeling, een besluit of een verzoek laat je je stem zakken. Het laatste woord landt lager dan het begin. Dat klinkt als: dit is af, ik sta erachter.\n\nHet gaat om de laatste twee of drie lettergrepen, niet om de hele zin. Een zin die op de laatste woorden hoog blijft hangen, klinkt alsof er nog iets komt.',
          ],
          why: [
            'Je toon daalt van nature naarmate je uitademt. Een dalend einde gaat met die beweging mee, dus de luisteraar hoort een stem die tot rust komt: de zin is af.',
          ],
          ask: ['r0'],
        },
        {
          id: 'rise',
          title: 'Stijgen klinkt als een vraag',
          teach: [
            'Een stijgend einde hoort bij een vraag, bij een opsomming waarin nog iets komt, en bij twijfel. Gebruik je het bij een besluit of verzoek, dan hoort de luisteraar: weet je het zeker?\n\nOok een woordje als “denk ik” of “oké?” erachter maakt van een besluit een vraag. Dat kan gebeuren als je zenuwachtig bent of iemand wilt plezieren. Een stijging is niet fout: bij een echte vraag hoort ze juist. Het gaat erom dat je haar kiest.',
          ],
          why: [
            'Een stijgende toon is niet af: de stem komt niet tot rust. Luisteraars kennen dat van vragen en opsommingen, waarop nog iets volgt, en horen het daarom ook zo bij jouw besluit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'five',
          title: 'Vijf besluiten met een dalend einde',
          teach: [
            'Lees de vijf zinnen. Na elke streep houd je een tel stil. Laat op het laatste woord van elke zin je stem zakken, alsof je een punt zet.\n\nDe app telt na afloop hoeveel zinseinden dalend, stijgend of vlak waren. Dat werkt het best met een pauze tussen de zinnen, en het is een schatting, geen oordeel. Luister terug of elk einde afgerond klinkt.',
          ],
          why: [
            'Een spiergewoonte groeit door herhaling. Vijf korte zinnen achter elkaar laten je stem steeds opnieuw landen, zonder dat je over de inhoud hoeft na te denken.',
          ],
          voice: {
            kind: 'read',
            text: 'De lijn start om zes uur. | De sensor wordt vandaag vervangen. | Wij leveren vrijdag. | Ik neem dit besluit. | Het rapport staat morgen klaar.',
            seconds: 45,
            measure: ['endings', 'pitch'],
            check: ['fallEnd', 'heardBack'],
            compare: 'previous',
          },
          ask: ['r2'],
        },
        {
          id: 'standup',
          title: 'Voorbeeld: een afspraak bij de stand-up',
          example: {
            kind: 'faded',
            text: 'Je sluit de stand-up af en wilt een afspraak met Sanne over de nieuwe planning. Je zegt: “Sanne, kunnen we morgen om tien uur even de planning doornemen?”, en je stem stijgt aan het eind. Sanne zegt: “Ja, misschien, kijk ik even.”',
            ask: 'Wat verandert er aan de zin en aan je einde, zodat Sanne het als een afspraak hoort?',
            reveal: 'Je maakt er een verzoek van: “Sanne, ik wil morgen om tien uur de planning doornemen. Past dat?” Het eerste deel is een mededeling en landt, dus je stem zakt. Pas bij “Past dat?” stijgt je stem, want dat is echt een vraag. Zo weet Sanne wat je wilt en blijft er ruimte om nee te zeggen. Je vraagt dus niet om toestemming voor het hele verzoek.',
          },
          ask: ['r3'],
        },
        {
          id: 'request',
          title: 'Hetzelfde verzoek, nu vrij',
          teach: [
            'Nu zonder tekst. Doe een verzoek aan een collega dat je deze week echt moet doen, in twee of drie korte zinnen. Maak elke zin af met een dalend einde en laat tussen de zinnen een kleine stilte.\n\nHoor je bij het terugluisteren een stijging op de zin die een mededeling is? Zeg die zin dan nog een keer, met een rustige landing.',
          ],
          why: [
            'Een dalend einde sluit de zin af, dus er valt niets meer te onderhandelen. Een stijgend einde laat hem open, en de ander vult die opening in als: jij beslist.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['endings', 'pauses'],
            check: ['fallEnd', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zodra je stem aan het eind zakt, weet ik dat je het meent.”',
      recall: [
        {
          q: 'Je kondigt een besluit aan voor je team. Welk einde van je zin past daar het beste bij?',
          options: [
            'Dalend: het laatste woord landt lager',
            'Stijgend: zo blijft het vriendelijk',
            'Vlak: dan klinkt het neutraal',
            'Het maakt voor de luisteraar niets uit',
          ],
          answer: 'Dalend: het laatste woord landt lager',
          why: 'Een dalend einde klinkt af en zeker. Een stijging maakt van je besluit een vraag.',
        },
        {
          q: 'Wanneer past een stijgend einde wél goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Bij een echte vraag',
            'Bij een besluit dat je meedeelt',
            'Bij een opsomming waarin nog iets komt',
            'Bij een verzoek waar je niet over twijfelt',
          ],
          answers: ['Bij een echte vraag', 'Bij een opsomming waarin nog iets komt'],
          why: 'Een stijging zegt: er komt nog iets, of ik wil antwoord. Bij een besluit of verzoek past dat niet.',
        },
        {
          q: 'Je zegt een besluit met een dalend einde. Welke toevoeging maakt er toch weer een vraag van?',
          options: [
            'Een woordje als “denk ik” of “oké?” erachter',
            'Een korte stilte na de zin',
            'Een rustige landing op het laatste woord',
            'Een tel stilte vóór het besluit',
          ],
          answer: 'Een woordje als “denk ik” of “oké?” erachter',
          why: 'Een twijfelwoordje achteraan haalt het effect van een dalend einde weg. Stilte en een rustige landing versterken het juist.',
        },
        {
          q: 'Het verzoek “kunnen we morgen even de planning doornemen?” stijgt aan het eind. Wat is de beste manier om het sterker te maken?',
          kind: 'best',
          options: [
            'Een mededeling met een dalend einde, en dan een korte echte vraag',
            'Dezelfde vraag harder zeggen',
            'De vraag twee keer stellen',
            'Er “misschien” aan toevoegen, om het vriendelijk te houden',
          ],
          answer: 'Een mededeling met een dalend einde, en dan een korte echte vraag',
          close: 'Dezelfde vraag harder zeggen',
          why: 'De mededeling zegt wat je wilt, de vraag laat ruimte. Harder zeggen verandert het einde niet.',
        },
        {
          q: 'Zet de stappen van je oefening in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg de zin',
            'Laat je stem op het laatste woord zakken, alsof je een punt zet',
            'Houd een tel stil',
            'Luister terug of het einde afgerond klonk',
          ],
          why: 'Eerst de zin, dan de landing, dan de stilte waarin hij blijft hangen, en pas daarna terugluisteren.',
        },
      ],
      practice: [
        {
          q: 'Je hoort een collega een zin zeggen waarvan de stem aan het eind stijgt. Hoe klinkt die zin?',
          options: [
            'Als een vraag of twijfel',
            'Als een besluit',
            'Als een bevel',
            'Als een grap',
          ],
          answer: 'Als een vraag of twijfel',
          why: 'Een stijging zegt de luisteraar dat er nog iets komt of dat jij antwoord wilt.',
        },
      ],
      situation: {
        scene: 'Je vraagt een collega bij de koffieautomaat of hij morgen je extra shift kan overnemen. Je hoort jezelf zeggen: “Zou jij morgen mijn shift kunnen overnemen?”, met een stijgende toon.',
        ask: 'Zeg het opnieuw, zodat het klinkt als een verzoek en niet als een vraag om toestemming.',
        model: 'Ik heb morgen je hulp nodig. Kun jij mijn shift overnemen? Dat vraag ik omdat ik vrij moet zijn.',
        rubric: [
          'Je opent met een mededeling met een dalend einde',
          'Je stelt daarna een korte echte vraag',
          'Je voegt geen twijfelwoordjes toe',
        ],
      },
      sayIt: 'Zeg in een halve minuut drie besluiten voor je team, elk met een dalend einde, en laat na elk besluit een kleine stilte.',
      terms: [
        { term: 'dalend einde', def: 'Je stem zakt op de laatste woorden van een zin.' },
        { term: 'stijgend einde', def: 'Je stem gaat omhoog op de laatste woorden van een zin.' },
      ],
    },
    {
      id: 'speak.voice.melody',
      gist: 'Gebruik je melodie bewust: terug naar je eigen toon als je zenuwachtig bent, lager en trager voor gewicht, meer beweging voor energie.',
      title: 'Melodie bewust inzetten',
      pre: [
        {
          q: 'Je moet het MT toespreken en voelt dat je stem hoger klinkt dan normaal. Wat is het meest zinvol?',
          options: [
            'Rustig uitademen en op je eigen toon beginnen',
            'Je adem inhouden en op een hogere toon beginnen',
            'Harder praten om je toon te compenseren',
            'Sneller praten, dan hoort niemand je toon',
          ],
          answer: 'Rustig uitademen en op je eigen toon beginnen',
          why: 'Spanning tilt je stem op. Terug naar je eigen toon haalt de spanning eruit voordat je begint.',
        },
      ],
      parts: [
        {
          id: 'nerves',
          title: 'Zenuwen tillen je stem op',
          teach: [
            'Spanning spant je schouders, nek en stembanden aan, en je ademt hoger. Daardoor stijgt je toon bij veel mensen, en je klinkt dunner en strakker. Je merkt het niet altijd zelf.\n\nJe kunt terug naar je eigen toon met een korte reset. Adem langzaam uit, laat je schouders zakken, neem even een zacht “mm-hm” op je comfortabele toon uit het niveau Basis, en begin je eerste zin daarop. Het eerste zinnetje zet de toon voor de rest.',
          ],
          why: [
            'Spanning maakt de spieren rond je stembanden strakker. Strakkere stembanden trillen sneller, en sneller trillen is een hogere toon. Een rustige uitademing en een zacht “mm-hm” laten die spanning zakken.',
          ],
          ask: ['r0'],
        },
        {
          id: 'weight',
          title: 'Lager en trager voor gewicht',
          teach: [
            'Er zijn twee soorten melodie. Voor gewicht, zoals een besluit, slecht nieuws of een afspraak, ga je wat lager, trager en met minder beweging. Voor energie, zoals een kick-off of een compliment, beweeg je meer en praat je wat sneller en hoger.\n\nBeide zijn goed. Fout gaat het als de melodie niet bij de boodschap past: een slecht bericht met een opgewekte stem klinkt vals, een kick-off op één lage toon klinkt als een begrafenis.',
          ],
          why: [
            'Lager en trager klinkt zoals mensen klinken als ze kalm of ernstig zijn, sneller en hoger zoals bij opwinding. Een luisteraar leest die toon als het gevoel bij de boodschap, dus de twee moeten kloppen.',
          ],
          ask: ['r1'],
        },
        {
          id: 'dutch',
          title: 'Nederlandse en Engelse melodie',
          teach: [
            'Elke taal heeft eigen melodie. Nederlands bewegt in zinnen met een duidelijke landing. Brits Engels gebruikt gemiddeld een groter toonbereik, en in veel soorten Engels betekent een stijging niet altijd een vraag.\n\nDaardoor kun je in het Engels vlakker klinken dan je bedoelt, en kunnen Engelse collega’s je directe, vlakke toon soms als afstandelijk horen. Luister naar hoe collega’s in jouw team praten, en geef in het Engels iets meer beweging op je kernwoorden.',
          ],
          why: [
            'Je neemt de toongewoonten van je moedertaal onbewust mee in een andere taal. Onderzoek wijst erop dat Nederlands gemiddeld een smaller toonbereik gebruikt dan Brits Engels.',
          ],
          ask: ['r2'],
        },
        {
          id: 'two',
          title: 'Eén boodschap in twee versies',
          teach: [
            'Lees de boodschap twee keer. De eerste keer voor gewicht: lager, trager, weinig beweging, dalende einden. De tweede keer voor energie: meer beweging, een tikje sneller, een levendige toon.\n\nDe app vergelijkt de twee opnames: je ziet of je stem meer bewoog en sneller ging. Luister terug en beoordeel zelf welke versie bij welke boodschap past.',
          ],
          why: [
            'Als de woorden gelijk blijven, kan het verschil alleen in toon, tempo en beweging zitten. Daardoor hoor je wat melodie met dezelfde boodschap doet.',
          ],
          voice: {
            kind: 'read',
            text: 'De nachtshift wordt een week verlengd. | Dat is nodig om de achterstand in te halen. | Vanaf maandag zijn er twee extra mensen. | Wie vragen heeft, mag ze nu stellen.',
            seconds: 50,
            measure: ['pitch', 'pace'],
            check: ['lowerSlower', 'moreMelody'],
            compare: 'previous',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'profile',
          title: 'Je melodieprofiel',
          example: {
            kind: 'faded',
            text: 'Na vier weken oefenen kijk je naar je opnames van dezelfde tekst. Je bereik schommelt tussen drie en zes halve tonen, en je vlakste opname is die van de dag voor een lastig overleg. Je ziet ook dat je zinseinden vooral dalen als je pauzeert.',
            ask: 'Welke ene gewoonte kies je om vast te houden, en hoe ga je met de schommeling om?',
            reveal: 'Je kiest één gewoonte, bijvoorbeeld: voor een lastig overleg eerst een zacht “mm-hm” op je eigen toon. Dat getal van drie tot zes hoef je niet gelijk te trekken. Je kijkt wat je opnames steeds laten zien, niet naar één dag. Een vlakke dag voor spanning is herkenbaar, en dus bij te sturen. Je vergelijkt alleen met jezelf, bij voorkeur met dezelfde tekst.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat ervaren sprekers zeggen: “Ik begin nu altijd op mijn eigen toon, en de rest volgt.”',
      recall: [
        {
          q: 'Wat gebeurt er vaak met je stem onder spanning? Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Hij stijgt; adem uit en begin op je eigen toon',
            'Hij zakt; ga hoger praten om de toon goed te maken',
            'Hij blijft gelijk; je toon verandert niet',
            'Hij wordt luider; praat zachter op je toon',
          ],
          answer: 'Hij stijgt; adem uit en begin op je eigen toon',
          close: 'Hij blijft gelijk; je toon verandert niet',
          why: 'Spanning tilt je toon op. Uitademen en op je eigen toon beginnen is de reset.',
        },
        {
          q: 'Koppel de boodschap aan de melodie die erbij past.',
          kind: 'match',
          pairs: [
            ['Een besluit of slecht nieuws', 'Lager, trager, weinig beweging'],
            ['Een kick-off of compliment', 'Meer beweging en een levendige toon'],
            ['Een slecht bericht met een opgewekte stem', 'Klinkt vals'],
            ['Een kick-off op één lage toon', 'Klinkt als een begrafenis'],
          ],
          why: 'Gewicht vraagt rust, energie vraagt beweging. Past de melodie niet bij de boodschap, dan klinkt het vals of levenloos.',
        },
        {
          q: 'Wat kan er misgaan als je Engels spreekt met de melodie van je Nederlands? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je kunt vlakker klinken dan je bedoelt',
            'Je kernwoorden vallen vanzelf meer op',
            'Je directe toon kan als afstandelijk klinken',
            'Een stijging kan in het Engels iets anders betekenen dan in het Nederlands',
          ],
          answers: [
            'Je kunt vlakker klinken dan je bedoelt',
            'Je directe toon kan als afstandelijk klinken',
            'Een stijging kan in het Engels iets anders betekenen dan in het Nederlands',
          ],
          why: 'Elke taal heeft eigen melodie. Wie de eigen melodie meeneemt, klinkt voor anderen soms anders dan bedoeld.',
        },
        {
          q: 'Je leest de boodschap twee keer. Wat is de beste manier om de tweede versie te doen?',
          kind: 'best',
          options: [
            'Meer beweging in je stem en een tikje sneller',
            'Harder praten dan de eerste keer',
            'Nog trager en lager praten',
            'Dezelfde toon, met een glimlach',
          ],
          answer: 'Meer beweging in je stem en een tikje sneller',
          close: 'Harder praten dan de eerste keer',
          why: 'Energie zit in beweging en tempo, niet in luidheid. Trager en lager is de versie voor gewicht.',
        },
        {
          q: 'Zet in de goede volgorde hoe je je melodieprofiel opbouwt.',
          kind: 'order',
          items: [
            'Neem steeds dezelfde tekst op',
            'Bekijk na een paar weken wat steeds terugkomt',
            'Kies één gewoonte om te houden',
            'Neem daarna dezelfde tekst weer op en vergelijk',
          ],
          why: 'Een profiel zit in wat steeds terugkomt over weken, niet in één dag. Eindig met één gewoonte in plaats van een stapel getallen.',
        },
      ],
      practice: [
        {
          q: 'Welke melodie past bij het nieuws dat de nachtshift een week langer duurt?',
          options: [
            'Lager, trager, met een dalend einde',
            'Hoog en opgewekt',
            'Een vlakke stem zonder beweging',
            'Met een stijgend einde, als een vraag',
          ],
          answer: 'Lager, trager, met een dalend einde',
          why: 'Slecht nieuws vraagt gewicht. Opgewekt klinkt vals en een stijging klinkt als twijfel.',
        },
      ],
      situation: {
        scene: 'Je opent als captain een kick-off voor een nieuwe serie. Je bent zenuwachtig en voelt dat je stem hoog begint.',
        ask: 'Wat doe je in de eerste tien seconden met je stem?',
        model: 'Ik adem langzaam uit, laat mijn schouders zakken en zeg zacht “mm-hm” op mijn eigen toon. Dan begin ik met één rustige, dalende zin. Daarna laat ik mijn stem meer bewegen, want dit is een kick-off met energie.',
        rubric: [
          'Je reset eerst op je eigen toon',
          'Je begint met een rustige zin met een dalend einde',
          'Je kiest de melodie die bij de boodschap past',
        ],
      },
      sayIt: 'Zeg in een minuut dezelfde mededeling twee keer: eerst voor gewicht en dan voor energie, en vertel wat je verschil zelf hoort.',
      terms: [
        { term: 'reset', def: 'Een korte oefening om terug te gaan naar je eigen toon voordat je begint.' },
        { term: 'gewicht', def: 'Een rustige, lagere melodie met weinig beweging, voor een besluit of slecht nieuws.' },
      ],
    },
    {
      id: 'speak.voice.breath',
      gist: 'Je stem is uitgeademde lucht die je stembanden laat trillen, dus een rustige, lage ademhaling geeft je stem een goede basis.',
      title: 'Adem maakt stem',
      pre: [
        {
          q: 'Waar komt het geluid van je stem vandaan?',
          options: [
            'Je tong, die het geluid maakt',
            'Je mond en lippen op zichzelf',
            'Uitgeademde lucht die je stembanden laat trillen',
            'Je longen, die zelf trillen',
          ],
          answer: 'Uitgeademde lucht die je stembanden laat trillen',
          why: 'Lucht uit je longen stroomt langs je stembanden en zet ze in trilling. Keel, mond en neus geven dat geluid daarna kleur en vorm.',
        },
      ],
      parts: [
        {
          id: 'machine',
          title: 'Longen, stembanden, mond',
          teach: [
            'Je stem heeft drie onderdelen. Je longen leveren de lucht. Je stembanden, twee plooien in je strottenhoofd, trillen als die lucht er langs stroomt en maken het geluid. Je keel, mond en neus geven dat geluid kleur en vorm, en je tong en lippen maken er woorden van.\n\nMeer lucht erdoorheen jagen maakt je stem dus niet vanzelf sterker. Een rustige, gelijkmatige luchtstroom werkt beter.',
          ],
          why: [
            'Zonder luchtstroom trillen je stembanden niet, en zonder trilling is er geen toon. Bij een gelijkmatige stroom blijft de trilling gelijkmatig, dus de stem ook.',
          ],
          ask: ['r0'],
        },
        {
          id: 'lowhigh',
          title: 'Laag en hoog ademen',
          teach: [
            'Bij laag ademen zakt je middenrif naar beneden als je inademt. Je buik en onderste ribben komen een beetje naar buiten en je schouders blijven rustig. Bij hoog ademen til je schouders en borst op, en neem je minder lucht in een kortere adem.\n\nLeg een hand op je buik en een op je borst en adem rustig in. Welke hand beweegt het meest? Voor praten werkt laag ademen meestal beter: het is rustiger en zuiniger.',
            'Zit of sta met je voeten plat op de grond, je knieën los en je rug lang, zonder stijf te zijn. Je kin staat recht, niet omhoog en niet op je borst, en je schouders hangen. Zo hebben je ribben en middenrif ruimte en staat je keel niet in een knik.\n\nControleer het kort: kun je rustig in- en uitademen en slikken zonder dat iets knelt? Dan zit je goed.',
          ],
          why: [
            'Je middenrif is de grote spier onder je longen. Als hij naar beneden gaat, krijgen je longen ruimte en komt er lucht binnen zonder dat je schouders hoeven te tillen.',
            'Een ingezakte of strakke houding drukt op je ribben en buik, waardoor je ademruimte kleiner wordt. Een rechte, losse houding laat je middenrif vrij bewegen.',
          ],
          ask: ['r1', 'r2', 'c0'],
        },
        {
          id: 'hold',
          title: 'Een lange sss, dan aaa',
          teach: [
            'Adem rustig in, zoals je altijd doet, en laat dan een zachte “sss” lopen zolang dat gemakkelijk gaat. Adem even normaal. Zeg daarna een zachte “aaa” op je comfortabele toon, ook zolang het ontspannen kan. Forceer niets en pers de laatste lucht er niet uit. Word je licht in het hoofd, stop dan en adem gewoon door.\n\nDe app laat zien hoe lang je langste geluid duurde. Het getal is alleen om later mee te vergelijken, geen norm.',
          ],
          why: [
            'Een gelijkmatige luchtstroom geeft een geluid dat lang en egaal klinkt. Een stem die schokt of snel opraakt, verraadt dat de lucht ongelijkmatig of te snel naar buiten gaat.',
          ],
          voice: {
            kind: 'hold',
            seconds: 30,
            measure: ['phonation'],
            check: ['easyBreath', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'warmup',
          title: 'Warming-up van twee minuten',
          teach: [
            'Een korte warming-up maakt je stem soepel voor je gaat spreken. Doe de stappen in deze volgorde, zacht en zonder inspanning. Rek je schouders en nek rustig los. Adem een paar keer laag en rustig. Neurie een zacht “mm” op je comfortabele toon. Laat je lippen bibberen als een motortje en glijd van laag naar hoog. Zeg tot slot een zin hardop met een ruime mond.\n\nVoel je druk of pijn in je keel, ga dan zachter of stop.',
          ],
          why: [
            'Je stem werkt met kleine spieren, en veel stemcoaches en logopedisten laten ze rustig opwarmen voordat ze veel moeten doen. Neuriën en een lipbibber zijn zacht, dus ze belasten je stembanden weinig.',
          ],
          ask: ['r4'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Jorn doet de lange sss en de lange aaa en ziet dat zijn aaa korter duurt dan zijn sss. Hij luistert terug en hoort dat zijn stem aan het eind trilt en dat hij zijn schouders optrekt bij het inademen. De volgende dag ademt hij laag in, laat zijn schouders hangen en neemt zijn tijd. Hij schrijft op: “Mijn stem raakt niet op door te weinig lucht, maar doordat ik te veel in één keer wil.” Het getal is voor hem alleen een vergelijking met gisteren.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik merkte pas hoe hoog ik ademde toen ik mijn hand op mijn buik legde.”',
      recall: [
        {
          q: 'Koppel elk onderdeel aan wat het doet.',
          kind: 'match',
          pairs: [
            ['Longen', 'Leveren de lucht'],
            ['Stembanden', 'Trillen en maken het geluid'],
            ['Keel, mond en neus', 'Geven het geluid kleur en vorm'],
            ['Tong en lippen', 'Maken er woorden van'],
          ],
          why: 'De lucht komt uit je longen, het geluid ontstaat in je stembanden en de ruimte erboven geeft het vorm. Tong en lippen maken er woorden van.',
        },
        {
          q: 'Wat gebeurt er bij laag ademen?',
          options: [
            'Je schouders gaan omhoog en je borst vult zich',
            'Je houdt je buik strak en ademt met je borst',
            'Je middenrif zakt en je buik en onderste ribben komen een beetje naar buiten',
            'Je ademt zo diep mogelijk in',
          ],
          answer: 'Je middenrif zakt en je buik en onderste ribben komen een beetje naar buiten',
          why: 'Bij laag ademen zakt je middenrif, zodat je longen ruimte krijgen. Je hoeft niet zo diep mogelijk in te ademen.',
        },
        {
          q: 'Wat hoort bij een houding die helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Schouders opgetrokken, voor houvast',
            'Voeten plat op de grond',
            'Een lange rug, zonder stijf te zijn',
            'Kin omhoog, zodat je keel vrij is',
          ],
          answers: ['Voeten plat op de grond', 'Een lange rug, zonder stijf te zijn'],
          why: 'Voeten op de grond en een lange, losse rug geven je ribben en middenrif ruimte. Opgetrokken schouders en een opgeheven kin spannen je juist aan.',
        },
        {
          q: 'Tijdens de lange “aaa” voel je dat het knijpt in je keel. Wat is de beste reactie?',
          kind: 'best',
          options: [
            'Doorduwen tot de lucht op is',
            'Nog dieper inademen en langer proberen',
            'Stoppen, rustig doorademen en zachter opnieuw proberen',
            'Harder gaan, dan knijpt het minder',
          ],
          answer: 'Stoppen, rustig doorademen en zachter opnieuw proberen',
          close: 'Nog dieper inademen en langer proberen',
          why: 'Knijpen, pijn of een licht gevoel in je hoofd zijn signalen om te stoppen. De oefening gaat om een gemakkelijke luchtstroom, niet om de laatste seconde.',
        },
        {
          q: 'Zet de stappen van de warming-up in de goede volgorde.',
          kind: 'order',
          items: [
            'Rek je schouders en nek rustig los',
            'Adem een paar keer laag en rustig',
            'Neurie zacht een “mm” op je comfortabele toon',
            'Laat je lippen bibberen en glijd van laag naar hoog',
            'Zeg een zin hardop met een ruime mond',
          ],
          why: 'Eerst het lichaam losmaken en rustig ademen, dan zacht geluid maken, en pas daarna een zin met een ruime mond.',
        },
        {
          q: 'Jorn ziet dat zijn aaa korter duurt dan zijn sss. Wat is voor hem de beste conclusie?',
          kind: 'best',
          options: [
            'Hij moet zijn longen trainen tot de getallen gelijk zijn',
            'Hij kijkt naar spanning in zijn schouders en keel en vergelijkt met gisteren',
            'Zijn getal is te laag, dus hij is niet geschikt om te spreken',
            'Hij neemt een veel diepere adem, zodat hij langer kan',
          ],
          answer: 'Hij kijkt naar spanning in zijn schouders en keel en vergelijkt met gisteren',
          close: 'Hij neemt een veel diepere adem, zodat hij langer kan',
          why: 'Het getal is geen norm. Jorn vergelijkt met zichzelf en kijkt waar hij spant, want dat is wat hij kan veranderen.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Bij laag ademen zakt je ___ naar beneden.',
          accept: ['middenrif'],
          choices: ['middenrif', 'strottenhoofd', 'schouder', 'tong'],
          why: 'Het middenrif is de spier onder je longen die bij het inademen naar beneden gaat.',
        },
      ],
      situation: {
        scene: 'Een collega hoort je voor het eerst in een overleg en zegt: “Je stem klinkt aan het eind van je zinnen alsof je buiten adem bent.”',
        ask: 'Wat zeg je, en wat ga je doen?',
        model: 'Dank je, dat is goed om te horen. Ik adem vaak hoog en kort. Ik ga oefenen met laag en rustig ademen voor ik begin.',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt je adem als oorzaak zonder drama',
          'Je noemt één concrete aanpassing, zoals laag en rustig ademen',
        ],
      },
      sayIt: 'Zeg in een halve minuut hoe je stem ontstaat en wat laag ademen is, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'stembanden',
          def: 'Twee plooien in je strottenhoofd die trillen als er lucht langs stroomt en zo het geluid maken.',
        },
        {
          term: 'middenrif',
          def: 'De grote spier onder je longen die bij het inademen naar beneden gaat.',
        },
        {
          term: 'warming-up',
          def: 'Een korte, zachte reeks oefeningen die je stem soepel maakt voor je gaat spreken.',
        },
      ],
    },
    {
      id: 'speak.voice.breathpoints',
      gist: 'Adem op de plek waar je zin een pauze heeft, niet midden in een zin, en kies die plekken van tevoren.',
      title: 'Ademen op de pauze',
      pre: [
        {
          q: 'Je leest een lange zin voor en moet halverwege naar adem happen. Wat had je vooraf het best kunnen doen?',
          options: [
            'Sneller praten, zodat je er voor het einde bent',
            'Heel diep inademen en dan zonder ademplek doorpraten',
            'Ademplekken kiezen bij de komma’s en zinsgrenzen',
            'De zin zachter lezen, zodat je minder lucht gebruikt',
          ],
          answer: 'Ademplekken kiezen bij de komma’s en zinsgrenzen',
          why: 'Je adem raakt in een vaste tijd op. Kies je vooraf waar je ademt, dan valt die adem samen met een pauze die je luisteraar toch al kan gebruiken.',
        },
      ],
      parts: [
        {
          id: 'groups',
          title: 'Ademgroepen',
          teach: [
            'Een ademgroep is het stuk dat je in één adem zegt. Het valt meestal samen met een denkgroep: een stuk met één idee, zoals “de lijn staat stil” of “vanaf morgen om zes uur”. Je adem en je zin horen daar bij elkaar.\n\nEen ademgroep van een paar seconden is voor de meeste luisteraars goed te volgen. Wie alles in één groep perst, gaat sneller praten en raakt buiten adem.',
          ],
          why: [
            'Bij praten adem je langzaam en gelijkmatig uit. Een zin die langer duurt dan je lucht, dwingt je tot haasten, persen of midden in een woord ademen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'places',
          title: 'Ademplekken in een tekst',
          teach: [
            'Markeer in je tekst waar je ademt. Goede plekken zijn na een punt, na een komma die een stukje afsluit en voor een nieuw idee. Slechte plekken zijn midden in een groep, zoals tussen een lidwoord en zijn zelfstandig naamwoord, of vlak voor het laatste woord van een zin.\n\nZet er een streep bij en lees hardop. Past een stuk niet in één adem? Maak het stuk korter of kies een extra ademplek.',
          ],
          why: [
            'Een adempauze op een zinsgrens klinkt als een bewuste pauze. Een adem midden in een groep breekt de betekenis en klinkt als zoeken of buiten adem zijn.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'long',
          title: 'Een lange zin in ademgroepen',
          teach: [
            'Lees de tekst. Bij elke streep adem je rustig in, met je schouders laag. Praat tussen de strepen in een rustig tempo, zodat elk stuk in één adem past.\n\nDe app laat de lengte van je stukken en de plek van je pauzes zien. Het gaat niet om een mooi getal: luister of je midden in een stuk adem tekortkwam.',
          ],
          why: [
            'Je stem laat je merken waar je adem wringt. Een stuk dat net te lang is, hoor je terug als een stem die naar het eind zakt, trilt of versnelt.',
          ],
          voice: {
            kind: 'read',
            text: 'Vandaag leggen we de planning voor de komende weken vast, | omdat de nieuwe machine donderdag wordt geleverd, | de operators vrijdag een training krijgen | en de eerste productie maandag om zes uur start. | Als iets daarvan niet lukt, | hoor ik dat graag vandaag nog.',
            seconds: 50,
            measure: ['phrases', 'pauses'],
            check: ['breathAtPauses', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'daily',
          title: 'Je dagelijkse warming-up',
          teach: [
            'Een warming-up werkt als je hem vaak doet, niet als hij lang is. Kies vier of vijf onderdelen uit de warming-up van de eerste les en doe ze elke dag op dezelfde plek, bijvoorbeeld in de auto of bij de koffieautomaat voor je eerste overleg.\n\nSchrijf je routine in één zin op. Een routine van twee minuten die je doet, is meer waard dan een van tien minuten die je overslaat.',
          ],
          why: [
            'Een vaste plek en tijd koppelen de oefening aan iets wat je toch al doet. Daardoor hoef je er niet telkens voor te kiezen, en blijft het langer bestaan dan een goed voornemen.',
          ],
          ask: ['r4', 'c0'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Fatma markeert haar weekupdate met streepjes en leest hem voor. Ze ziet dat haar tweede stuk bijna vier seconden langer duurt dan de rest en dat ze daar versnelt. Ze luistert terug en hoort dat ze bij “de nieuwe machine” geen adem neemt. Ze zet een extra streep na “donderdag wordt geleverd” en leest opnieuw. Het stuk is korter en haar tempo is gelijkmatiger. Ze noteert: “Als het te lang is voor één adem, kies ik een plek.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik hoefde alleen maar te weten waar ik mocht ademen.”',
      recall: [
        {
          q: 'Wat is een ademgroep?',
          options: [
            'Het aantal woorden dat je per minuut zegt',
            'Het stuk dat je in één adem zegt, meestal één idee',
            'Een pauze van een kwart seconde',
            'De adem die je neemt vlak voor je begint',
          ],
          answer: 'Het stuk dat je in één adem zegt, meestal één idee',
          why: 'Een ademgroep valt meestal samen met een denkgroep, zodat adem en betekenis bij elkaar blijven.',
        },
        {
          q: 'Waar adem je het best? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Midden tussen een lidwoord en zijn zelfstandig naamwoord',
            'Na een punt',
            'Op een komma die een stukje afsluit',
            'Vlak voor het laatste woord van een zin',
            'Voor een nieuw idee',
          ],
          answers: ['Na een punt', 'Op een komma die een stukje afsluit', 'Voor een nieuw idee'],
          why: 'Goede ademplekken liggen op zinsgrenzen en voor een nieuw idee. Midden in een groep breekt de adem de betekenis.',
        },
        {
          q: 'Zet de stappen om ademplekken te kiezen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees je tekst door en zoek de ideeën',
            'Zet een streep waar een stuk eindigt',
            'Lees hardop en kijk of elk stuk in één adem past',
            'Kort het stuk in of kies een extra ademplek waar het niet past',
          ],
          why: 'Eerst de ideeën vinden, dan markeren, dan hardop testen en pas daarna bijstellen waar het niet past.',
        },
        {
          q: 'Midden in je update raak je buiten adem. Wat is de beste aanpak voor de volgende keer?',
          kind: 'best',
          options: [
            'Harder en sneller praten tot het einde',
            'Een extra ademplek op een zinsgrens in het lange stuk zetten',
            'Voor je begint extra diep inademen',
            'De hele tekst zachter lezen',
          ],
          answer: 'Een extra ademplek op een zinsgrens in het lange stuk zetten',
          close: 'Voor je begint extra diep inademen',
          why: 'Een extra ademplek lost het echte probleem op: het stuk is te lang voor één adem. Dieper inademen verlengt het stuk nauwelijks.',
        },
        {
          q: 'Wat maakt een dagelijkse warming-up vol te houden?',
          options: [
            'Kort houden en koppelen aan een vaste plek en tijd',
            'Zo lang mogelijk maken',
            'Een warming-up van tien minuten doen als het uitkomt',
            'Af en toe een andere warming-up proberen',
          ],
          answer: 'Kort houden en koppelen aan een vaste plek en tijd',
          why: 'Wat kort is en aan een vast moment hangt, doe je vaker dan een lange oefening die je moet inplannen.',
        },
        {
          q: 'Koppel elk signaal aan wat het betekent in Fatma’s tekst.',
          kind: 'match',
          pairs: [
            ['Je tempo versnelt in een stuk', 'Het stuk is waarschijnlijk te lang voor één adem'],
            ['Een streep na een afgesloten stukje', 'Een goede ademplek'],
            ['Een streep midden in een groep', 'Een slechte ademplek'],
          ],
          why: 'Een versnelling verraadt een stuk dat te lang is. Strepen horen op de grenzen van ideeën, niet in het midden.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Kies je ademplekken van tevoren, dan valt je adem samen met een ___.',
          accept: ['pauze'],
          choices: ['pauze', 'zin', 'toon', 'vraag'],
          why: 'De adem valt op een pauze, zodat de luisteraar het niet als hijgen hoort.',
        },
      ],
      situation: {
        scene: 'Je geeft de teamupdate en merkt dat je halverwege een zin buiten adem raakt. Een collega vraagt na afloop of alles goed ging.',
        ask: 'Wat zeg je, en wat doe je de volgende keer anders?',
        model: 'Het ging, maar ik raakte buiten adem in de lange zin. Volgende keer markeer ik waar ik adem haal en maak ik die zin in twee stukken.',
        rubric: [
          'Je blijft eerlijk en luchtig',
          'Je noemt de oorzaak: een stuk te lang voor één adem',
          'Je noemt één concrete aanpassing, zoals een extra ademplek',
        ],
      },
      sayIt: 'Zeg in een halve minuut waar je ademt in een lange zin en waarom dat op een pauze moet vallen, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'ademgroep',
          def: 'Het stuk dat je in één adem zegt, meestal één idee.',
        },
        {
          term: 'ademplek',
          def: 'De plek in je tekst waar je kort inademt, het liefst op een pauze.',
        },
      ],
    },
    {
      id: 'speak.voice.calm',
      gist: 'Spanning maakt je adem hoog en kort, een lange uitademing helpt je kalmeren en een herstart midden in een zin geeft je rust terug.',
      title: 'Adem onder spanning',
      pre: [
        {
          q: 'Vijf minuten voor een belangrijk overleg voel je je hart kloppen. Wat helpt je adem het meest?',
          options: [
            'Een paar keer heel diep en snel inademen',
            'Rustig inademen en langer uitademen dan je inademt',
            'Je adem even inhouden tot je kalm bent',
            'Gewoon doorgaan, want je adem past zich vanzelf aan',
          ],
          answer: 'Rustig inademen en langer uitademen dan je inademt',
          why: 'Een lange, rustige uitademing past bij een rustig lichaam, en veel mensen voelen zich er kalmer door. Snel en diep ademen kan je juist onrustig of duizelig maken.',
        },
      ],
      parts: [
        {
          id: 'stress',
          title: 'Wat spanning met je adem doet',
          teach: [
            'Onder spanning gaat je lichaam op scherp. Je ademt sneller, hoger in je borst, en je schouders gaan mee omhoog. Je adem wordt korter, dus je zinnen worden korter of je gaat haasten, en je stem klinkt vaak hoger en dunner.\n\nDat is geen zwakte maar een lichaamsreactie. Je kunt haar niet uitzetten, maar je kunt haar wel bijsturen met je adem.',
          ],
          why: [
            'Spanning activeert het deel van je zenuwstelsel dat je klaarmaakt voor actie, en dat verhoogt je ademfrequentie. Een korte, hoge adem geeft je stembanden minder rustige lucht.',
          ],
          ask: ['r0'],
        },
        {
          id: 'exhale',
          title: 'Lang uitademen voor een overleg',
          teach: [
            'Zit of sta rechtop. Adem rustig in door je neus, zoals je altijd doet, en adem daarna langzaam uit door licht getuite lippen, langer dan je inademde. Doe dat ongeveer een minuut en neem de tijd.\n\nAdem niet dieper of sneller dan normaal: het gaat om de rustige uitademing. Word je licht in het hoofd of tintelen je handen, ga dan gewoon weer normaal ademen.',
          ],
          why: [
            'Bij een lange uitademing vertraagt je hartslag meestal een beetje, en veel mensen voelen zich daarna rustiger. Onderzoek naar langzaam ademen is bemoedigend, maar de effecten zijn bescheiden en verschillen per persoon.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'reset',
          title: 'Herstart halverwege',
          teach: [
            'Merk je dat je gejaagd klinkt, dan onderbreek je jezelf niet met een excuus. Je maakt je zinsstuk af, houdt twee tellen stil, laat de lucht rustig uit en neemt dan een rustige adem. Daarna ga je verder met een iets lagere, rustigere stem.\n\nLees de tekst en doe de herstart bij twee strepen: stil, uitademen, inademen, verder. De app laat zien of je tempo na de stilte rustiger was.',
          ],
          why: [
            'Twee tellen stilte geven je lichaam tijd om de adem te laten zakken. De luisteraar hoort daar een pauze en geen paniek, en jij begint het volgende stuk rustiger.',
          ],
          voice: {
            kind: 'read',
            text: 'We hebben drie dingen nodig voor de overdracht. | Eén: de werkinstructie moet vrijdag klaar zijn. | Twee: de operators krijgen maandag een korte uitleg. | Drie: ik wil woensdag een korte terugkoppeling van jullie. | Als er iets onduidelijk is, | hoor ik dat nu.',
            seconds: 60,
            measure: ['pace', 'pauses'],
            check: ['calmStart', 'breathAtPauses'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'before',
          title: 'Vijf minuten voor een MT-update',
          example: {
            kind: 'faded',
            text: 'Het is tien voor negen. Om negen uur geef je de MT-update. Je voelt je hart kloppen en je adem zit hoog. Je hebt nog vijf minuten en staat in de gang bij de koffieautomaat.',
            ask: 'Wat doe je in die vijf minuten met je adem, en wat doe je als je halverwege je update gejaagd gaat klinken?',
            reveal: 'Je loopt rustig naar de zaal, laat je schouders zakken en doet ongeveer een minuut de lange uitademing, zonder dieper of sneller te ademen. Loop je eerste zin nog eens na. In de update maak je een zinsstuk af, houd je twee tellen stil en adem je rustig uit en in voor je verdergaat. Zo blijft je stem rustiger en hoort niemand een gat, alleen een pauze.',
          },
          ask: ['r4', 'r5', 'c0'],
        },
      ],
      said: 'Wat sprekers zeggen: “Zodra ik wist dat ik even stil mocht zijn, werd ik rustiger.”',
      recall: [
        {
          q: 'Je merkt vlak voor een overleg dat je gespannen bent. Wat doet die spanning meestal met je adem en je zinnen?',
          options: [
            'Je ademt trager en dieper',
            'Je adem blijft gelijk, maar je stem wordt harder',
            'Je ademt hoger, sneller en korter, en je zinnen worden korter',
            'Je ademt vooral lang uit door je mond',
          ],
          answer: 'Je ademt hoger, sneller en korter, en je zinnen worden korter',
          why: 'Spanning zet je lichaam op scherp, en dat laat je hoger en korter ademen. Je stem krijgt daardoor minder rustige lucht.',
        },
        {
          q: 'Zet de stappen van de lange uitademing in de goede volgorde.',
          kind: 'order',
          items: [
            'Ga of zit rechtop',
            'Adem rustig in door je neus',
            'Adem langzaam uit door licht getuite lippen, langer dan je inademde',
            'Herhaal dit ongeveer een minuut in je eigen tempo',
          ],
          why: 'Eerst een rustige houding, dan een gewone inademing, dan de lange uitademing, en dat een minuut lang herhalen.',
        },
        {
          q: 'Je doet de lange uitademing voor een overleg. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je ademt dieper dan normaal in',
            'Je ademt langer uit dan in',
            'Je gaat gewoon door als je licht in het hoofd wordt',
            'Je ademt weer normaal als het tintelt of duizelt',
            'Veel mensen voelen zich er rustiger door',
          ],
          answers: [
            'Je ademt langer uit dan in',
            'Je ademt weer normaal als het tintelt of duizelt',
            'Veel mensen voelen zich er rustiger door',
          ],
          why: 'De oefening draait om een rustige, lange uitademing, niet om diep of snel ademen. Bij duizeligheid of tintelen ga je terug naar gewoon ademen.',
        },
        {
          q: 'Midden in je update merk je dat je gejaagd klinkt. Wat is de beste herstart?',
          kind: 'best',
          options: [
            'Sneller praten om de tijd in te halen',
            'Jezelf excuseren en opnieuw beginnen',
            'Je zin afmaken, twee tellen stil zijn en rustig uit en in ademen',
            'Je adem inhouden tot je rustig bent',
          ],
          answer: 'Je zin afmaken, twee tellen stil zijn en rustig uit en in ademen',
          close: 'Jezelf excuseren en opnieuw beginnen',
          why: 'Een stilte met een rustige adem klinkt als een pauze en kost je geen geloofwaardigheid. Een excuus trekt juist de aandacht naar je zenuwen.',
        },
        {
          q: 'Koppel elk moment aan wat je met je adem doet.',
          kind: 'match',
          pairs: [
            ['Vijf minuten voor het overleg', 'Ongeveer een minuut lang uitademen'],
            ['Midden in een gejaagde zin', 'Afmaken, stil zijn, rustig uit en in'],
            ['Tussen twee punten', 'Een rustige adem op de pauze'],
          ],
          why: 'Voor het overleg stuur je je adem bij met de lange uitademing. Tijdens het spreken doe je dat met een korte stilte op een pauze.',
        },
        {
          q: 'Je neemt halverwege een zin twee tellen stilte voor een herstart. Waarom hoort de luisteraar daar meestal geen paniek in?',
          options: [
            'Omdat je de herstart hardop uitlegt',
            'Omdat een stilte van een paar tellen als een pauze klinkt',
            'Omdat je verdergaat met een zachtere stem',
            'Omdat je sneller verdergaat',
          ],
          answer: 'Omdat een stilte van een paar tellen als een pauze klinkt',
          why: 'Luisteraars horen een korte stilte meestal als rust. Pas een excuus of haast laat horen dat er iets misgaat.',
        },
      ],
      practice: [
        {
          q: 'Vul het ontbrekende woord in.',
          kind: 'gap',
          text: 'Bij de lange uitademing adem je ___ uit dan in.',
          accept: ['langer'],
          choices: ['langer', 'korter', 'harder', 'dieper'],
          why: 'Het gaat om de rustige, lange uitademing, niet om een diepere of snellere adem.',
        },
      ],
      situation: {
        scene: 'Vijf minuten voor je update loop je met een collega mee naar de zaal. Hij zegt: “Je ziet er gespannen uit.”',
        ask: 'Wat zeg je, en wat doe je met je adem?',
        model: 'Klopt, een beetje. Ik adem even rustig uit en neem een minuut om te komen. Daarna ben ik weer scherp.',
        rubric: [
          'Je erkent de spanning zonder drama',
          'Je noemt een rustige uitademing',
          'Je blijft kort en vriendelijk',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat spanning met je adem doet en hoe je je adem rustig maakt voor een overleg, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'uitademing',
          def: 'Het deel van je ademhaling waarin de lucht naar buiten gaat, en waarin je stem klinkt.',
        },
        {
          term: 'herstart',
          def: 'Een korte stilte midden in een zin waarin je rustig uit- en inademt voor je verdergaat.',
        },
      ],
    },
    {
      id: 'speak.voice.voiceday',
      gist: 'Een hele dag spreken belast je stem, dus plan rust, water en zacht stemgebruik in en let op waarschuwingssignalen.',
      title: 'Je stem een hele dag',
      pre: [
        {
          q: 'Je begeleidt drie dagen workshops. Wat is voor je stem het slimst?',
          options: [
            'Zo hard praten dat de achterste rij je hoort',
            'Rustmomenten en water inplannen en de groep zelf laten werken',
            'Je keel schrapen als hij schor wordt',
            'Pas water drinken als je keel pijn doet',
          ],
          answer: 'Rustmomenten en water inplannen en de groep zelf laten werken',
          why: 'Net als andere spieren raken je stemspieren moe van langdurig gebruik. Rust en een gemakkelijke manier van spreken houden ze langer fit.',
        },
      ],
      parts: [
        {
          id: 'load',
          title: 'Een dag workshops: belasting en rust',
          teach: [
            'Een hele dag praten is zware belasting voor je stem, zeker in een lawaaierige of droge ruimte. Plan rust in: korte stiltes tussendoor, groepsopdrachten waarin jij niet praat, en na een zware dag een avond zonder lange telefoongesprekken als dat kan.\n\nDrink regelmatig water. Water dat je drinkt komt niet langs je stembanden, maar stemdeskundigen raden breed aan om goed gehydrateerd te blijven, ook al is het bewijs bescheiden.',
          ],
          why: [
            'Je stembanden trillen honderd keer per seconde of vaker, en bij lang spreken doen ze dat uren achter elkaar. Rustmomenten laten ze herstellen, zoals bij andere spieren.',
          ],
          ask: ['r0'],
        },
        {
          id: 'signs',
          title: 'Waarschuwingssignalen en wanneer hulp',
          teach: [
            'Let op signalen dat je stem overbelast is: een schorre of ruwe stem, een droge of branderige keel, pijn bij het praten, een stem die zwakker wordt tegen het eind van de dag of die wegvalt. Eén schorre dag na een lange dag of een verkoudheid is meestal geen reden tot zorg. Rust uit en spaar je stem.',
            'Blijft je stem langer dan ongeveer drie weken schor, ga dan naar je huisarts. Ga eerder bij pijn, moeite met slikken of ademen, bloed ophoesten, een knobbel in je hals of een stem die zonder reden plotseling verandert. De huisarts kan je doorverwijzen naar een KNO-arts of een logopedist. Dit is algemene informatie, geen medisch advies.',
          ],
          why: [
            'Een stem die schor, pijnlijk of zwak wordt, laat zien dat je stembanden en de spieren eromheen overbelast zijn. Het lichaam geeft dit signaal om je te laten sparen.',
            'Een stem die weken schor blijft, kan een oorzaak hebben die rust alleen niet oplost, en een arts kan dat controleren. Een logopedist kan helpen als je stemgebruik zelf het probleem is.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'floor',
          title: 'Niet schreeuwen op de vloer',
          teach: [
            'Op een lawaaierige vloer ga je vanzelf harder en vaak hoger praten. Dat is de natuurlijke reactie op lawaai, het Lombard-effect, maar het slijt je stem. Schreeuwen helpt bovendien weinig: je woorden worden er vaak niet duidelijker van.\n\nLoop liever naar de ander toe en praat van dichtbij. Vraag aandacht met een gebaar of een signaal, gebruik een microfoon voor een grotere groep, of zoek een rustiger hoek.',
          ],
          why: [
            'Lawaai overstemt je geluid, dus je lichaam duwt automatisch meer lucht en spanning in je stem. Van dichtbij praten maakt de afstand kleiner, zodat je minder kracht nodig hebt.',
          ],
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Ochtend en eind van de dag',
          teach: [
            'Doe de sirene op “oe” aan het begin van je werkdag en nog eens aan het eind, zacht en zonder te knijpen. Neem beide op dezelfde plek en op dezelfde afstand van je telefoon op.\n\nDe app laat de twee beelden naast elkaar zien. Het is geen medische meting: telefoonopnames zijn daarvoor niet nauwkeurig genoeg. Jij luistert: klinkt het eind van de dag zwakker, ruwer of lager? Dan was het een zware dag.',
          ],
          why: [
            'Een vermoeide stem klinkt vaak ruwer en bereikt minder gemakkelijk de hoge of zachte tonen. Twee opnames op dezelfde manier naast elkaar laten dat het best horen.',
          ],
          voice: {
            kind: 'glide',
            seconds: 20,
            measure: ['pitch'],
            check: ['easyBreath', 'steadyTone'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'kaizen',
          title: 'Voorbeeld: een kaizenweek begeleiden',
          example: {
            kind: 'faded',
            text: 'Je begeleidt een kaizenweek van vijf dagen. Elke dag sta je acht uur in een lawaaierige hal met een groep van twaalf mensen. Op woensdag merk je dat je stem aan het eind van de middag schor klinkt.',
            ask: 'Wat pas je aan voor donderdag en vrijdag, en wanneer ga je naar de huisarts?',
            reveal: 'Je plant meer stiltes in: opdrachten waarin jij niet praat en een pauze zonder gesprek. Je loopt naar de groep toe, praat zacht van dichtbij en gebruikt een microfoon voor de grote momenten. Je drinkt water en schraapt je keel niet. Na een paar dagen rust zou je stem moeten herstellen. Blijft hij langer dan ongeveer drie weken schor, of heb je pijn, dan ga je naar je huisarts.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat sprekers zeggen: “Pas toen ik rust inplande, hield mijn stem de hele week.”',
      recall: [
        {
          q: 'Je begeleidt een dag vol workshops en wilt je stem sparen. Welke aanpak past daar het beste bij?',
          options: [
            'Zo hard praten dat iedereen je hoort',
            'Korte rustmomenten zonder praten en regelmatig water',
            'Je keel schrapen tegen de droogte',
            'Pas rusten als je stem wegvalt',
          ],
          answer: 'Korte rustmomenten zonder praten en regelmatig water',
          why: 'Rust laat je stemspieren herstellen. Schrapen en doorzetten tot de stem wegvalt belasten ze juist extra.',
        },
        {
          q: 'Welke signalen laten zien dat je stem overbelast kan zijn? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een stem die na de koffie weer normaal klinkt',
            'Pijn bij het praten',
            'Een stem die zwakker wordt tegen het eind van de dag',
            'Een schorre of ruwe stem',
          ],
          answers: [
            'Pijn bij het praten',
            'Een stem die zwakker wordt tegen het eind van de dag',
            'Een schorre of ruwe stem',
          ],
          why: 'Pijn, zwakte en een ruwe stem zijn signalen van overbelasting. Een stem die gewoon normaal klinkt, geeft geen signaal.',
        },
        {
          q: 'Je bent al meer dan drie weken schor. Wat is de beste volgende stap?',
          kind: 'best',
          options: [
            'Meer water drinken en doorgaan zoals je deed',
            'Naar de huisarts gaan, die zo nodig doorverwijst',
            'Harder praten om je stem te trainen',
            'Een paar dagen helemaal niet praten en dan weer zien',
          ],
          answer: 'Naar de huisarts gaan, die zo nodig doorverwijst',
          close: 'Een paar dagen helemaal niet praten en dan weer zien',
          why: 'Schor blijven langer dan ongeveer drie weken is een reden voor een arts, ook als je je verder goed voelt. Wachten of doorzetten lost het niet op.',
        },
        {
          q: 'Op een lawaaierige vloer kun je dichterbij gaan staan of harder gaan praten. Waarom helpt dichterbij meer?',
          options: [
            'Je hoeft minder kracht te gebruiken om gehoord te worden',
            'Je stem klinkt dan hoger en helderder',
            'De ander luistert dan beter naar je',
            'Het lawaai om je heen wordt zachter',
          ],
          answer: 'Je hoeft minder kracht te gebruiken om gehoord te worden',
          why: 'Dichtbij is de afstand kleiner, dus je stem hoeft minder te overbruggen. Het lawaai zelf blijft hetzelfde.',
        },
        {
          q: 'Zet de stappen van je ochtend-en-avondvergelijking in de goede volgorde.',
          kind: 'order',
          items: [
            'Neem ’s ochtends de sirene op',
            'Doe aan het eind van de dag dezelfde sirene op dezelfde plek',
            'Bekijk de twee beelden naast elkaar',
            'Luister of het eind van de dag zwakker of ruwer klinkt',
          ],
          why: 'Eerst twee opnames op dezelfde manier, dan naast elkaar kijken en tot slot zelf luisteren, want de app meet niet medisch.',
        },
        {
          q: 'Koppel elke situatie aan wat je ermee doet.',
          kind: 'match',
          pairs: [
            ['Lawaai op de vloer', 'Van dichtbij praten of een microfoon gebruiken'],
            ['Een droge stem na een lange dag', 'Rust, water en niet schrapen'],
            ['Schor langer dan ongeveer drie weken', 'Naar de huisarts'],
            ['Pijn bij het praten', 'Rust nemen, en bij aanhouden naar de huisarts'],
          ],
          why: 'Voor elk signaal past een andere stap: aanpassen op de vloer, rust bij moeheid en een arts als het aanhoudt.',
        },
      ],
      practice: [
        {
          q: 'Een collega zegt dat zijn stem na de werkdag schor is en pijn doet bij praten. Wat is een veilige eerste stap?',
          options: [
            'Hem laten doorpraten, want een schorre stem hoort erbij',
            'Hem aanraden harder te praten om te wennen',
            'Hem een zuur snoepje geven en de keel laten schrapen',
            'Hem aanraden rust te nemen en bij aanhouden naar de huisarts te gaan',
          ],
          answer: 'Hem aanraden rust te nemen en bij aanhouden naar de huisarts te gaan',
          why: 'Pijn en schorheid zijn een reden om te sparen. Houdt het aan, dan hoort een huisarts ernaar te kijken.',
        },
      ],
      situation: {
        scene: 'Een collega die ook workshops geeft, is al twee weken schor en praat elke dag door. Hij vraagt of dat erbij hoort.',
        ask: 'Wat zeg je, zonder medisch advies te geven?',
        model: 'Dat hoort er niet vanzelf bij. Spaar je stem een paar dagen, en als je na een paar weken nog steeds schor bent, ga dan naar je huisarts. Die kan kijken of er iets anders speelt.',
        rubric: [
          'Je blijft vriendelijk en geeft geen diagnose',
          'Je noemt rust en sparen',
          'Je noemt de huisarts als het aanhoudt',
        ],
      },
      sayIt: 'Zeg in een halve minuut hoe je je stem spaart op een lange dag en wanneer je naar de huisarts gaat, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'logopedist',
          def: 'Een deskundige in stem en spraak die je kan leren je stem anders te gebruiken.',
        },
        {
          term: 'Lombard-effect',
          def: 'De automatische neiging om in lawaai harder, en vaak hoger, te gaan praten.',
        },
      ],
    },
  ],
};

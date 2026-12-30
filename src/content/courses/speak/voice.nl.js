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
          options: ['Het hele verhaal herhalen, in hetzelfde tempo', 'Sneller praten om het kort te houden', 'Op het kernpunt even stil zijn', 'Zachter praten, zodat de luisteraar beter oplet'],
          answer: 'Op het kernpunt even stil zijn',
          why: 'Een korte stilte geeft het kernpunt ruimte en de luisteraar tijd om het te verwerken. Sneller praten doet het omgekeerde.',
        },
      ],
      parts: [
        {
          id: 'words',
          model: { id: 'speak.voice.pace.words', after: 0 },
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
            'Onder spanning gaat je lichaam op scherp. Je ademt hoger en korter en je praat sneller, vaak zonder dat je het merkt. Je wilt het snel achter de rug hebben.\n\nVoor de luisteraar is dat vermoeiend: je bent moeilijk bij te houden en een gejaagd tempo komt snel over als onzekerheid. Dat je het zelf niet hoort, is normaal: daarom nemen we op en kijken we terug.',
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
          q: 'Je neemt jezelf op, en een app meet hoe snel je praat. Je ziet vier woorden op je scherm. Wat betekent elk woord?',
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
          why: 'Praat je vlot maar met veel pauzes, dan is je spreeksnelheid laag en je articulatiesnelheid hoog. De basislijn is je eigen beginpunt: je vergelijkt met jezelf, niet met een ander.',
        },
        {
          q: 'Wat doen zenuwen meestal met je tempo, en merk je dat zelf?',
          options: [
            'Je praat gelijkmatiger dan anders',
            'Je gaat trager praten en merkt het meteen',
            'Je tempo blijft gelijk, je toon verandert',
            'Je gaat sneller praten en merkt het vaak niet',
          ],
          answer: 'Je gaat sneller praten en merkt het vaak niet',
          why: 'Spanning versnelt adem en spraak, en je eigen tempo hoor je slecht. Een opname maakt het zichtbaar.',
        },
        {
          q: 'Wat doet een korte pauze voor de luisteraar? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De luisteraar krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'De luisteraar denkt meteen dat je na de pauze de draad kwijt bent',
            'De luisteraar kan je beter bijhouden',
          ],
          answers: [
            'De luisteraar krijgt tijd om te verwerken wat je zei',
            'Wat voor of na de pauze komt, valt meer op',
            'De luisteraar kan je beter bijhouden',
          ],
          why: 'Een pauze geeft de luisteraar tijd en laat het belangrijke opvallen. Een korte stilte leest meestal als rust, niet als verlies van de draad.',
        },
        {
          q: 'Je doet je eerste tempometing: je neemt jezelf op, en de app laat zien hoe snel je praat en waar je pauzeert. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de vaste tekst hardop in je eigen tempo',
            'Bekijk je pauzes en lettergrepen per seconde',
            'Luister terug of je hoort wat je in de app zag',
            'Bewaar de opname voor later, met erbij wat je hoorde',
          ],
          why: 'Eerst neem je op, dan kijk je naar de cijfers. Bij het terugluisteren hoor je of je ze herkent. Dat schrijf je erbij, zodat je een volgende opname hiermee kunt vergelijken.',
        },
        {
          q: 'Je hebt jezelf weer opgenomen, en de app laat zien hoe snel je praat. Je getal is hoger dan dat van een collega. Wat is de beste volgende stap?',
          options: [
            'Je getal vergelijken met dat van je eigen vorige opname',
            'Zo traag gaan praten als de collega met het lagere getal',
            'De opname laten staan en er verder niets mee doen',
            'Stoppen met opnemen tot je tempo flink lager ligt',
          ],
          answer: 'Je getal vergelijken met dat van je eigen vorige opname',
          why: 'Een ander getal kan ook komen door een andere telefoon, kamer of stem. Wat je collega haalt, is dus geen doel voor jou. Je eigen vorige opname laat wel zien of jij sneller of rustiger bent gaan praten.',
        },
      ],
      practice: [
        {
          hint: 'Stel je voor dat jij luistert en de nieuwe tijd in je agenda wilt zetten.',
          q: 'Je noemt in een update een nieuwe begintijd en praat meteen door over het volgende punt. Wat gebeurt er waarschijnlijk bij je luisteraar?',
          options: [
            'Hij onthoudt de tijd beter, omdat je hem meteen aan het volgende koppelt',
            'Hij is nog met die tijd bezig op het moment dat jij al verder bent',
            'Hij mist de tijd vooral als je die niet luider zegt dan de rest',
            'Hij hoort de tijd wel, en verwerkt die later vanzelf als je klaar bent',
          ],
          answer: 'Hij is nog met die tijd bezig op het moment dat jij al verder bent',
          why: 'Horen is nog niet verwerken. Zonder pauze moet de luisteraar de tijd verwerken terwijl jij al het volgende zegt. Luider praten of later nadenken lost dat niet op.',
        },
      ],
      situation: {
        scene: 'Je bent net teamcaptain en geeft je eerste teamupdate. Na afloop zegt een collega vriendelijk dat je moeilijk bij te houden was.',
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
          options: ['Iemand die rustig en zeker overkomt', 'Iemand die de draad kwijt is in de stilte', 'Iemand die zich staat te vervelen', 'Iemand die niets meer te zeggen heeft'],
          answer: 'Iemand die rustig en zeker overkomt',
          why: 'Voor jou voelt zo’n stilte lang, maar de luisteraar krijgt even tijd om je zin te laten landen. Hij denkt dat je je woorden kiest. Een “eh” op dezelfde plek hoort hij als zoeken, en bij veel “eh’s” gaat hij daarop letten in plaats van op je verhaal.',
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
          model: { id: 'speak.voice.pause.keypoint', after: 0 },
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
            'Even stil zijn, “de levering is vrijdag” zeggen, weer stil zijn',
            'De zin duidelijk harder zeggen dan de rest en meteen doorpraten',
            'Het terloops tussen twee andere zinnen laten vallen',
            '“Eh, de levering is eh vrijdag” zeggen, om voorzichtig te klinken',
          ],
          answer: 'Even stil zijn, “de levering is vrijdag” zeggen, weer stil zijn',
          close: 'De zin duidelijk harder zeggen dan de rest en meteen doorpraten',
          why: 'Een stilte voor en na zet het kernpunt apart, en dan blijft het hangen. Harder praten helpt een beetje, en is goed als ze je achterin niet verstaan. Maar wie meteen doorpraat, geeft niemand tijd om de vrijdag te onthouden.',
        },
        {
          q: 'Je oefent met een tekst om stiltes te plaatsen waar je ze wilt. Wat betekent elk van deze dingen daarbij?',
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
          q: 'Je zegt vaak “eh” terwijl je nadenkt over je volgende zin. Dat wil je afleren. Wat doe je op dat moment in plaats daarvan?',
          options: [
            'De vorige zin nog eens herhalen om tijd te winnen',
            'Een ander opvulwoord, zoals “dus” of “zeg maar”',
            'Sneller doorpraten tot je weet wat je wilt zeggen',
            'Mond dicht en rustig door je neus ademen',
          ],
          answer: 'Mond dicht en rustig door je neus ademen',
          why: 'Even stil zijn houdt je beurt vast, en je kunt intussen ademen en nadenken. Een ander opvulwoord of een herhaalde zin vult de stilte nog steeds met iets wat de luisteraar niet nodig heeft. Praat je sneller door, dan heb je juist minder tijd om na te denken.',
        },
        {
          q: 'Daan neemt zijn weekupdate twee keer op. Hij praat even snel en pauzeert even vaak. Toch onthouden collega’s pas bij de tweede opname dat de levering vrijdag komt. Wat deed hij waarschijnlijk anders?',
          options: [
            'Hij was stil vlak voor en vlak na die dag',
            'Hij praatte de hele update lang wat harder',
            'Hij hield zijn microfoon een stuk dichterbij',
            'Hij haalde vooraf een keer extra diep adem',
          ],
          answer: 'Hij was stil vlak voor en vlak na die dag',
          why: 'Door de stilte eromheen valt “vrijdag” op, en hebben ze even tijd om het te onthouden. Praat hij overal harder, dan springt er niets uit. Hij pauzeerde even vaak, dus het gaat om de plek van de pauzes. En stilte kun je nooit verkeerd uitspreken.',
        },
      ],
      practice: [
        {
          q: 'Je oefent met pauzes in je verhaal, zodat je kernpunt beter blijft hangen. Waar zet je een pauze? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Vlak voor je kernpunt', 'Midden in een woord van je kernpunt', 'Tussen losse woorden van een zin', 'Direct na je kernpunt'],
          answers: ['Vlak voor je kernpunt', 'Direct na je kernpunt'],
          why: 'Een pauze zet het kernpunt apart, en je plaatst die aan het einde van een zinsstuk. Midden in een woord of tussen losse woorden breekt die de zin.',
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
          q: 'In je update zit wat er gebeurd is, een besluit dat de groep vandaag moet nemen en een vraag over de planning van volgende week. Wat zeg je het langzaamst?',
          options: ['Niets: overal hetzelfde rustige tempo', 'Wat er gebeurd is, want dat is nieuw voor ze', 'De vraag, want daar moeten ze over nadenken', 'Het besluit, want dat heb je vandaag nodig'],
          answer: 'Het besluit, want dat heb je vandaag nodig',
          why: 'Mist iemand het besluit, dan kan de groep vandaag niet kiezen. Zeg je het trager dan de rest, dan valt het op. De vraag gaat pas over volgende week. Wat er gebeurd is mag vlotter, want dat helpt alleen om het besluit te begrijpen.',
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
          model: { id: 'speak.voice.chunk.vary', after: 0 },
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
            'Krijg je een vraag, tel dan in gedachten twee voor je antwoordt. Dat is wachttijd: je geeft jezelf ruimte om te kiezen wat je zegt. Het klinkt overwogen, niet traag.\n\nStel je zelf een vraag aan het team, wacht dan ruim twee tot drie seconden voordat je jezelf redt met een voorbeeld of de vraag omgooit. Mensen moeten nadenken. In het Nederlands is die stilte snel ongemakkelijk, dus je zult de neiging voelen haar te vullen. Hou vol.',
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
          why: 'Op die twee plekken is een stukje van je verhaal af: wat er gebeurde, en waarom. Stop je tussen “de” en “lijn” of midden in een woord, dan klinkt het alsof je hapert.',
        },
        {
          q: 'Je geeft een update met een besluit dat je nodig hebt. Hoe verdeel je je tempo het beste over de update?',
          kind: 'best',
          options: [
            'Vlot door de context, trager met stilte op het besluit',
            'Overal rustig en gelijk, zodat niets te snel voorbijgaat',
            'Vlot door het besluit heen, zodat het niet blijft hangen',
            'Trager door de context heen, zodat ze goed mee kunnen',
          ],
          answer: 'Vlot door de context, trager met stilte op het besluit',
          close: 'Overal rustig en gelijk, zodat niets te snel voorbijgaat',
          why: 'Je hebt een besluit nodig, en verschil in tempo laat horen dat het daarom gaat. Overal even rustig is beter dan gejaagd, en past bij een uitleg waarin elk deel even zwaar telt. Hier valt je besluit dan niet op.',
        },
        {
          q: 'Een collega vraagt in het overleg hoe lang de ombouw duurt. Je weet het ongeveer, maar je wilt even nadenken hoe je het zegt. Wat doe je het best?',
          options: [
            'Meteen in een hoog tempo beginnen, om zeker te klinken',
            'Twee tellen stil zijn en dan antwoorden',
            'De vraag herhalen zonder iets toe te voegen',
            'Eerst zeggen dat het een goede vraag is',
          ],
          answer: 'Twee tellen stil zijn en dan antwoorden',
          why: 'Twee tellen zijn genoeg om te kiezen wat je zegt, en voor de ander klinkt het alsof je er goed over nadenkt. “Goede vraag” of de vraag herhalen geeft ook tijd, maar dan praat je terwijl je wilt nadenken.',
        },
        {
          q: 'Je geeft je team een update. Hoe snel zeg je elk van deze vier delen, en waar ben je stil?',
          kind: 'match',
          pairs: [
            ['De context van gisteren', 'Vlot, want dit weten de meesten al'],
            ['Het besluit dat je nodig hebt', 'Trager, met een stilte ervoor zodat ze opletten'],
            [
              'Een vraag aan het team',
              'Daarna twee tot drie seconden wachten op antwoord',
            ],
            ['Een getal of een datum', 'Duidelijk, met een pauze erna om het op te schrijven'],
          ],
          why: 'Wat ze al weten, mag snel. Voor het besluit moeten ze opletten, dus maak je het eerst stil. Na een vraag hebben ze tijd nodig om iets te bedenken. En een datum willen ze opschrijven, dus wacht je daar even.',
        },
        {
          q: 'Je hebt twee minuten bij het management. Eerst vertel je wat er speelt, dan vraag je om een extra dienst. In je opname zeg je dat verzoek net zo snel als de rest. Wat is de beste aanpassing?',
          kind: 'best',
          options: [
            'Het verzoek trager zeggen, met stilte ervoor en erna',
            'Ook de context trager zeggen, zodat ze goed kunnen volgen',
            'Het verzoek een tweede keer herhalen om het te benadrukken',
            'De context weglaten, zodat het verzoek korter wordt',
          ],
          answer: 'Het verzoek trager zeggen, met stilte ervoor en erna',
          close: 'Ook de context trager zeggen, zodat ze goed kunnen volgen',
          why: 'Het verschil in tempo laat het verzoek opvallen. De context trager zeggen is goed als die nieuw of lastig is voor je publiek, maar dan klinkt alles weer even snel. Herhalen kost tijd zonder dat de stilte werkt.',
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
        scene: 'Je zit in het MT en moet een extra shift voor twee weken aanvragen. Je hebt vier minuten. Een collega zit tijdens je verhaal op de telefoon te kijken.',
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
          q: 'Een directeur vraagt je in een overleg onverwacht naar de oorzaak van een storing. Je weet de oorzaak, maar niet meteen hoe je het zegt. Hoe snel antwoord je?',
          options: [
            'Na een korte denkpauze, ook al voelt die lang',
            'Binnen een seconde, anders lijk je onzeker',
            'Pas na een halve minuut, zodat je zeker weet wat je zegt',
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
            'Een lastige vraag zet je onder druk om meteen te antwoorden. Wie twee tellen stil blijft, klinkt overwogen en bepaalt het tempo van het gesprek. Na een voorstel van jou geldt iets vergelijkbaars: zeg het en zwijg. Vul je de stilte direct met herhalen of verzachten, dan maak je je eigen voorstel kleiner.\n\nWeeg het wel. Bij tijdsdruk, in een crisis, of bij mensen die stilte als afkeuring lezen, houd je haar kort of benoem je haar: “Ik denk even na.”',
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
          q: 'In het managementteam vraagt een collega scherp: “Waarom is jouw project te laat?” Je kent de oorzaak, maar je voelt je aangevallen en je hart bonst. Wat is je beste eerste reactie?',
          kind: 'best',
          options: [
            'Twee tellen stil zijn en dan de oorzaak noemen',
            'Meteen de oorzaak noemen, zonder stilte vooraf',
            'Twee tellen stil zijn en dan je excuses maken',
            'Eerst vragen wat hij hierover van je wil weten',
          ],
          answer: 'Twee tellen stil zijn en dan de oorzaak noemen',
          close: 'Meteen de oorzaak noemen, zonder stilte vooraf',
          why: 'De stilte geeft je tijd om rustig te kiezen wat je zegt. Meteen antwoorden is prima bij een simpel feit of als je kalm bent, maar met een bonzend hart klink je gejaagd. Excuses komen na de oorzaak, want daar vroeg hij naar. En zijn vraag is al duidelijk.',
        },
        {
          q: 'Je praat in een videogesprek met collega’s uit andere landen. Jullie spreken Engels, en dat is voor de meesten niet hun eigen taal. Wat helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Iets trager praten, in korte stukjes', 'Na een vraag iets langer wachten', 'Sneller praten, want de verbinding kost tijd', 'Vragen of het te volgen is', 'Gezegden en grapjes gebruiken om het levendig te houden'],
          answers: ['Iets trager praten, in korte stukjes', 'Na een vraag iets langer wachten', 'Vragen of het te volgen is'],
          why: 'Wie luistert in een andere taal heeft meer tijd nodig, en online komt het geluid ook nog iets later aan. Gezegden en grapjes begrijpt niet iedereen, en sneller praten maakt het moeilijker.',
        },
        {
          q: 'Je wilt over de weken zien hoe je tempo en je pauzes veranderen, met je eigen opnames. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees een tekst voor en neem jezelf op',
            'Neem na een paar weken dezelfde tekst opnieuw op',
            'Kijk wat er voor jou veranderd is',
            'Kies één gewoonte om te houden',
          ],
          why: 'De eerste opname is je beginpunt. Lees je later dezelfde tekst, dan zie je wat er bij jou veranderd is. Eén ding dat je wilt vasthouden is genoeg: daar kun je elke dag aan denken.',
        },
        {
          q: 'Een stilte kan in een gesprek verschillende dingen doen. Wat doet ze meestal in elk van deze gevallen?',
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
          why: 'Ben je even stil of zeg je dat je nadenkt, dan klinkt dat rustig. Zwijg je na een voorstel, dan is de ander aan de beurt. Maar heeft iedereen haast, dan maakt een lange stilte het juist spannender.',
        },
        {
          q: 'Jij leidt een team en vertelt dat de pauzetijden verschuiven. Iemand vraagt scherp: “En wie bepaalt dat?” Jij weet wie het besloot. Wat is je beste reactie?',
          options: [
            'Twee tellen stil zijn en dan rustig zeggen wie beslist',
            'Meteen uitleggen waarom de planning geen andere keuze liet',
            'Zeggen dat je het nog niet weet en erop terugkomt',
            'De vraag zachtjes negeren en verdergaan met het rooster',
          ],
          answer: 'Twee tellen stil zijn en dan rustig zeggen wie beslist',
          why: 'Hij vraagt wie het besloot, en dat hoort hij. Door de korte stilte klinkt je antwoord rustig, ook al was de vraag scherp. Ga je meteen uitleggen waarom het moest, dan klinkt het alsof je je verdedigt, en weet hij nog niet wie.',
        },
      ],
      practice: [
        {
          hint: 'Stel je voor dat jij degene bent die moet beslissen. Wat denk je na elke reactie over wat er gevraagd werd?',
          q: 'Je hebt net een voorstel gedaan en niemand zegt iets. Met welke reacties maak je je eigen voorstel kleiner? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Meteen hetzelfde nog eens zeggen, in andere woorden',
            'Met je mond dicht de groep blijven aankijken',
            'Erbij zeggen dat het maar een eerste idee is',
            'Na een paar tellen vragen wat ze nodig hebben om te beslissen',
            'Snel aanbieden dat een korte proef ook goed is',
          ],
          answers: [
            'Meteen hetzelfde nog eens zeggen, in andere woorden',
            'Erbij zeggen dat het maar een eerste idee is',
            'Snel aanbieden dat een korte proef ook goed is',
          ],
          why: 'Herhalen en verzachten vullen de stilte en halen gewicht van je voorstel. Zwijgen geeft de ander ruimte, en een vraag na een paar tellen opent het gesprek zonder iets terug te nemen.',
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
          q: 'Twee collega’s lezen dezelfde update voor. Anna klinkt rustig: haar stem blijft steeds even hoog. Bij Bram gaat de stem omhoog en omlaag, zoals in een gewoon gesprek. Van wie onthoud je waarschijnlijk het meest?',
          options: ['Van allebei evenveel, want ze lezen dezelfde tekst voor', 'Van Anna, want een rustige stem leidt minder af', 'Van allebei weinig, want voorlezen blijft slecht hangen', 'Van Bram, want een stem die beweegt houdt je erbij'],
          answer: 'Van Bram, want een stem die beweegt houdt je erbij',
          why: 'Je let vanzelf op wat verandert. Bij Bram hoor je wat nieuw of belangrijk is, doordat zijn stem daar beweegt. Anna klinkt prettig rustig, maar bij haar klinkt elk woord even belangrijk: je moet zelf uitzoeken wat telt, en dan dwaal je sneller af. De tekst is gelijk, maar wat je ervan hoort niet.',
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
          model: { id: 'speak.voice.pitch.flat', after: 0 },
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
          q: 'Je luistert een opname van jezelf terug en let op hoe je stem op en neer gaat. Wat hoort bij elk van deze drie?',
          kind: 'match',
          pairs: [
            ['Toonhoogte', 'Hoe hoog of laag je stem klinkt'],
            ['Melodie', 'Hoe je toon tijdens het praten omhoog en omlaag beweegt'],
            ['Wat je luisteraar uit de melodie haalt', 'Wat nieuw of belangrijk is en of je zin af is'],
          ],
          why: 'Toonhoogte is hoe hoog je op één moment klinkt, melodie is hoe dat verandert terwijl je praat. Gaat je stem op een woord omhoog, dan valt dat woord op. Daalt hij aan het eind, dan klinkt je zin af. Klinkt je stem op een opname vreemd? Normaal hoor je jezelf deels door je eigen schedel.',
        },
        {
          q: 'Een stemcoach vraagt je een oefening te beginnen op je comfortabele toonhoogte. Welke toon bedoelt hij?',
          options: [
            'De hoogste toon die je met je stem kunt halen',
            'De toon waar je stem zonder moeite werkt',
            'De toon die past bij de mensen om je heen',
            'De laagste toon die je nog net kunt halen',
          ],
          answer: 'De toon waar je stem zonder moeite werkt',
          why: 'Op die toon hoef je geen moeite te doen, dus je houdt het lang vol. Zoek je de laagste of hoogste toon die je haalt, dan span je je keel aan. Wat voor een ander prettig is, kan voor jou te hoog of te laag zijn.',
        },
        {
          q: 'Een collega zegt dat je update saai klinkt: elk woord heeft dezelfde toon. Wat probeer je het best als eerste?',
          options: [
            'Je stem laten bewegen op het woord dat telt',
            'Overal harder praten',
            'Sneller praten, zodat het levendiger klinkt',
            'Je toon de hele update hoger zetten',
          ],
          answer: 'Je stem laten bewegen op het woord dat telt',
          why: 'Beweging op het kernwoord geeft de luisteraar iets om te volgen. Harder praten maakt alles luider, maar niet levendiger.',
        },
        {
          q: 'Je doet de stemoefening die de sirene heet, om te zien hoe ver je toonhoogte kan bewegen. Wat klopt daarover? Kies alle juiste antwoorden.',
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
          q: 'Je laat de app meten hoe ver je stem van laag naar hoog kan. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Zeg een zachte sirene op “oe”',
            'Kijk hoeveel halve tonen je stem bewoog',
            'Luister terug of je hoort wat de app liet zien',
            'Noteer je getal, met erbij wat je bij het terugluisteren hoorde',
          ],
          why: 'Eerst opnemen, dan kijken, dan luisteren, en pas daarna bewaren als punt om latere opnames mee te vergelijken.',
        },
      ],
      practice: [
        {
          hint: 'Haal bij elke collega uit elkaar wat over hard of zacht, over snel of traag en over de toon gaat.',
          q: 'Vier collega’s geven dezelfde update. Wie van hen praat met een vlakke stem?',
          options: [
            'Rob praat zacht: zijn toon blijft eerst gelijk en springt bij nieuws omhoog',
            'Ilse praat traag, met lange pauzes, en haar toon gaat op en neer',
            'Daan praat laag en blijft laag klinken, maar zakt nog verder waar iets af is',
            'Noor praat hard en wisselt van tempo, maar blijft bijna op dezelfde toon',
          ],
          answer: 'Noor praat hard en wisselt van tempo, maar blijft bijna op dezelfde toon',
          why: 'Vlak gaat over hoe weinig de toonhoogte beweegt. Een zachte, trage of lage stem kan heel levendig zijn, en een harde stem kan vlak zijn.',
        },
      ],
      situation: {
        scene: 'Je collega zegt na je presentatie vriendelijk dat het inhoudelijk klopte, maar dat de aandacht halverwege wegzakte.',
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
          options: ['Levering', 'De', 'Vrijdag', 'Komt'],
          answer: 'Vrijdag',
          why: 'De nadruk hoort op wat nieuw is of wat ze moeten onthouden. Hier is dat de dag.',
        },
      ],
      parts: [
        {
          id: 'meaning',
          model: { id: 'speak.voice.stress.meaning', after: 0 },
          title: 'Eén zin, vier betekenissen',
          teach: [
            'Neem de zin: “Ik stuur het rapport morgen.” Leg je de nadruk op “ik”, dan klinkt het alsof een ander het niet doet. Op “stuur”: niet brengen. Op “rapport”: niet de offerte. Op “morgen”: niet vandaag.\n\nDezelfde woorden, een andere boodschap. De luisteraar hoort de klemtoon als antwoord op een stille vraag: wie, wat, wanneer.',
          ],
          why: [
            'De klemtoon wijst het woord aan dat nieuw is of tegenover iets anders staat. De luisteraar hoort dus vanzelf mee wat jij uitsluit: een ander woord met klemtoon laat een andere tegenstelling horen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'how',
          model: { id: 'speak.voice.stress.how', after: 0 },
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
          q: 'Je baas wil het rapport vanmiddag in zijn vergadering gebruiken. Dat lukt niet. Je zegt: “Ik stuur het rapport morgen.” Op welk woord leg je de klemtoon, zodat hij dat meteen hoort?',
          options: ['Morgen', 'Ik', 'Stuur', 'Rapport'],
          answer: 'Morgen',
          why: 'De klemtoon hoort op het woord dat anders is dan hij verwacht. Hij rekent op vanmiddag, dus “morgen” is het nieuws. Leg je hem op “rapport”, dan hoort hij dat er nog iets anders is dat je niet stuurt.',
        },
        {
          q: 'Je praat met vijf mensen in een stille kamer. Wat is de beste manier om een kernwoord te laten opvallen?',
          kind: 'best',
          options: [
            'Een lichte stijging in toon en het woord iets langer houden',
            'Het woord veel harder zeggen dan de rest',
            'Het woord twee keer zeggen',
            'Het woord sneller zeggen, zodat het kort en krachtig klinkt',
          ],
          answer: 'Een lichte stijging in toon en het woord iets langer houden',
          close: 'Het woord veel harder zeggen dan de rest',
          why: 'Hoogte en lengte laten een woord opvallen zonder dat je boos klinkt, en in een stille kamer is dat genoeg. Harder praten is goed als er lawaai is; hier schrikken de vijf eerder van je volume dan dat ze het woord onthouden.',
        },
        {
          q: 'Collega’s vinden je stem eentonig. Daarom doe je een oefening: je leest één tekst twee keer voor, eerst vlak en dan met melodie. Wat hoort daarbij? Kies alle juiste antwoorden.',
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
          why: 'Is de eerste keer echt vlak, dan hoor je het verschil goed. De tweede keer beweegt je stem op de woorden die tellen. Harder lezen maakt je stem luider, maar niet levendiger.',
        },
        {
          hint: 'Zeg een zin hardop, eerst met één zwaar woord en dan met vijf.',
          q: 'Waarom kies je per zin maar één of twee woorden voor klemtoon?',
          options: [
            'Klemtoon hoort alleen aan het begin van een zin',
            'Meer woorden raken je stem sneller kwijt',
            'De luisteraar kan maar twee woorden onthouden',
            'Als alles klemtoon krijgt, valt niets meer op',
          ],
          answer: 'Als alles klemtoon krijgt, valt niets meer op',
          why: 'Een woord valt op doordat de woorden eromheen rustig klinken. Leg je overal nadruk op, dan moet de luisteraar zelf uitzoeken wat belangrijk is.',
        },
        {
          q: 'Lotte leest een bericht twee keer. De tweede keer legt ze nadruk op de kernwoorden, en de app laat zien dat haar toon meer bewoog. Wat kan ze daaruit concluderen?',
          options: [
            'Haar stem bewoog meer; of het beter klinkt, hoort ze straks terug',
            'Een groter getal betekent dat de opname duidelijk beter is geworden',
            'Ze moet voortaan minstens vier halve tonen halen',
            'Het getal zegt niets, dus ze hoeft niet terug te luisteren',
          ],
          answer: 'Haar stem bewoog meer; of het beter klinkt, hoort ze straks terug',
          why: 'Het getal laat beweging zien, niet kwaliteit. Dat oordeel geef je zelf, met je oren.',
        },
      ],
      practice: [
        {
          hint: 'Kijk eerst wat je team al weet voordat jij begint te praten.',
          q: 'Je team weet dat er een proef liep en dat er een levering gepland stond. Jij leest voor: “De proef is gelukt, maar de levering komt later.” Welke twee woorden zijn voor hen nieuw, zodat je daar je nadruk op legt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['“proef”', '“gelukt”', '“levering”', '“later”', '“maar”'],
          answers: ['“gelukt”', '“later”'],
          why: 'Klemtoon hoort op wat nieuw is: dat het gelukt is en dat het later wordt. Van de proef en de levering wisten ze al. Leg je daar ook nadruk op, dan valt het nieuws minder op.',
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
          options: ['Een vraag, of twijfel', 'Een besluit', 'Een afgeronde mededeling', 'Een stellig verzoek'],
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
          model: { id: 'speak.voice.endings.rise', after: 0 },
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
            'Een dalend einde sluit de zin af, dus er valt niets meer te onderhandelen. Een stijgend einde laat de zin open, en de ander vult die opening in als: jij beslist.',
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
          q: 'Je kondigt een besluit aan voor je team. Het staat vast en je wilt dat ze dat ook horen. Welk einde van je zin past daar het beste bij?',
          options: [
            'Het maakt voor de luisteraar niets uit',
            'Stijgend: zo blijft het vriendelijk',
            'Vlak: dan klinkt het neutraal',
            'Dalend: het laatste woord landt lager',
          ],
          answer: 'Dalend: het laatste woord landt lager',
          why: 'Zakt je stem op het laatste woord, dan klinkt het af. Gaat hij omhoog, dan lijkt het een vraag en gaan mensen misschien meepraten over iets wat al vaststaat.',
        },
        {
          q: 'Soms gaat je stem aan het eind van een zin omhoog. Bij welke zinnen past dat goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Bij een echte vraag',
            'Bij een besluit dat je meedeelt',
            'Bij een opsomming waarin nog iets komt',
            'Bij een verzoek dat stellig moet klinken',
          ],
          answers: ['Bij een echte vraag', 'Bij een opsomming waarin nog iets komt'],
          why: 'Een stijging zegt: er komt nog iets, of ik wil antwoord. Een besluit of een stellig verzoek klinkt er juist onzeker door.',
        },
        {
          q: 'Je vertelt een besluit en laat je stem aan het eind zakken, zodat het vaststaat. Wat maakt er toch weer een vraag van?',
          options: [
            'Een korte stilte direct na de laatste woorden',
            'Een woordje als “denk ik” of “oké?” erachter',
            'Een rustige landing van je stem op het laatste woord',
            'Een tel stilte vóór je het besluit uitspreekt',
          ],
          answer: 'Een woordje als “denk ik” of “oké?” erachter',
          why: 'Een twijfelwoordje achteraan haalt het effect van een dalend einde weg. Stilte en een rustige landing versterken het juist.',
        },
        {
          q: 'Je vraagt een collega: “Kunnen we morgen even de planning doornemen?” Het klinkt onzeker, want je stem gaat aan het eind omhoog. Wat is de beste manier om het sterker te maken?',
          options: [
            'Zeggen: “Ik wil morgen de planning doornemen.” Dan vragen: “Past dat?”',
            'De vraag over de planning nog eens stellen, maar dan harder',
            'Twee keer achter elkaar vragen of het morgen kan, voor de zekerheid',
            'Er het woord “misschien” aan toevoegen, om het vriendelijk te houden',
          ],
          answer: 'Zeggen: “Ik wil morgen de planning doornemen.” Dan vragen: “Past dat?”',
          why: 'De ander hoort eerst wat je wilt, met een stem die aan het eind daalt. Daarna kan hij nog steeds nee zeggen. Stel je dezelfde vraag harder, dan gaat je stem aan het eind nog steeds omhoog.',
        },
        {
          q: 'Je oefent om een zin zo te zeggen dat hij klinkt alsof hij af is. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Begin je zin op je gewone toon',
            'Laat je stem op het laatste woord zakken, alsof je een punt zet',
            'Houd een tel stil',
            'Luister terug of het einde afgerond klonk',
          ],
          why: 'Eerst de zin, dan de landing, dan de stilte waarin de zin blijft hangen, en pas daarna terugluisteren.',
        },
      ],
      practice: [
        {
          q: 'Een collega vertelt iets, maar zijn stem gaat aan het eind van de zin omhoog. Hoe klinkt die zin dan meestal?',
          options: [
            'Als een vraag of twijfel',
            'Als een afgerond besluit',
            'Als een bevel',
            'Als een grap',
          ],
          answer: 'Als een vraag of twijfel',
          why: 'Bij een vraag gaat je stem aan het eind vaak omhoog. Hoort iemand dat bij een gewone zin, dan denkt hij dat je antwoord wilt of het niet zeker weet. Bij een besluit laat je je stem juist zakken.',
        },
      ],
      situation: {
        scene: 'Je vraagt een collega bij de koffieautomaat of die morgen je extra shift kan overnemen. Je hoort jezelf zeggen: “Zou jij morgen mijn shift kunnen overnemen?”, met een stijgende toon.',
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
          q: 'Je vertelt zo de gewone maandcijfers aan het managementteam. Door de spanning klinkt je stem hoger en dunner dan anders. Hoe begin je?',
          options: [
            'Rustig uitademen en op je eigen toon beginnen',
            'Diep inademen en wat harder dan anders beginnen',
            'Bewust een stuk lager en trager beginnen',
            'De spanning gebruiken en levendig beginnen',
          ],
          answer: 'Rustig uitademen en op je eigen toon beginnen',
          why: 'Rustig uitademen haalt spanning weg, en dan vind je je eigen toon terug. Lager en trager past bij slecht nieuws of een besluit, vlot en levendig bij een kick-off. Voor gewone maandcijfers klinkt dat allebei vreemd. Harder praten maakt je tempo vaak gejaagd.',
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
          model: { id: 'speak.voice.melody.weight', after: 0 },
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
          q: 'Je bent gespannen, vlak voordat je iets gaat zeggen. Wat gebeurt er dan vaak met je stem, en wat helpt?',
          options: [
            'Je stem stijgt; adem uit en begin op je gewone toon',
            'Je stem zakt; ga hoger praten om de toon goed te maken',
            'Je stem blijft gelijk; je toon verandert niet',
            'Je stem wordt luider; praat zachter op je toon',
          ],
          answer: 'Je stem stijgt; adem uit en begin op je gewone toon',
          why: 'Als je gespannen bent, spannen de spieren rond je stembanden ook aan, en daardoor klink je hoger. Adem je eerst rustig uit, dan ontspan je wat, en kun je weer op je gewone hoogte beginnen.',
        },
        {
          q: 'Je melodie kan bij je boodschap passen of ertegenin gaan. Wat hoort bij elk van deze?',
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
          why: 'Elke taal heeft een eigen melodie. In Brits Engels gaat een stem gemiddeld meer op en neer, en een stijging is daar niet altijd een vraag. Met je Nederlandse melodie klink je dus sneller vlak of afstandelijk, ook als je het vriendelijk bedoelt. Je kernwoorden vallen er niet vanzelf door op.',
        },
        {
          q: 'Je oefent één boodschap twee keer: eerst met gewicht, alsof het slecht nieuws is, dan met energie, alsof je iets leuks aftrapt. Wat doe je de tweede keer anders?',
          options: [
            'Meer beweging in je stem en een tikje sneller',
            'Veel harder praten dan de eerste keer',
            'Nog trager en lager praten dan de eerste keer',
            'Op dezelfde toon blijven, maar met een glimlach',
          ],
          answer: 'Meer beweging in je stem en een tikje sneller',
          why: 'Iets leuks hoor je aan een stem die op en neer gaat en iets vlotter is. Harder praten klinkt niet vrolijker. En trager en lager was juist hoe je het slechte nieuws bracht.',
        },
        {
          q: 'Je wilt ontdekken hoe je stem meestal op en neer gaat als je praat. Zet de stappen over een paar weken in de goede volgorde.',
          kind: 'order',
          items: [
            'Neem steeds dezelfde tekst op',
            'Bekijk na een paar weken wat steeds terugkomt',
            'Kies één gewoonte om te houden',
            'Neem daarna weer op, met die gewoonte, en vergelijk',
          ],
          why: 'Eén opname zegt weinig, want je stem klinkt niet elke dag hetzelfde. Wat na een paar weken steeds terugkomt, is jouw gewoonte. Kies er één, en kijk later of het gelukt is.',
        },
      ],
      practice: [
        {
          q: 'Je vertelt je team dat ze een week langer nachtdienst hebben. Daar baalt iedereen van. Hoe laat je je stem klinken?',
          options: [
            'Lager, trager, met een dalend einde',
            'Hoog en opgewekt',
            'Een vlakke stem zonder beweging',
            'Met een stijgend einde, als een vraag',
          ],
          answer: 'Lager, trager, met een dalend einde',
          why: 'Zo hoort je team dat jij het ook serieus neemt. Klink je opgewekt, dan lijkt het of je hun teleurstelling niet ziet. En gaat je stem aan het eind omhoog, dan denken ze dat er nog over te praten valt.',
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
            'Je longen, die zelf gaan trillen en zo de toon maken',
          ],
          answer: 'Uitgeademde lucht die je stembanden laat trillen',
          why: 'Lucht uit je longen stroomt langs je stembanden en zet ze in trilling. Keel, mond en neus geven dat geluid daarna kleur en vorm.',
        },
      ],
      parts: [
        {
          id: 'machine',
          model: { id: 'speak.voice.breath.machine', after: 0 },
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
          model: { id: 'speak.voice.breath.lowhigh', after: 0 },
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
            'Adem rustig in, zoals je altijd doet, en laat dan een zachte “sss” lopen zolang dat gemakkelijk gaat. Adem even normaal. Zeg daarna een zachte “aaa” op je comfortabele toon, ook zolang het ontspannen kan. Forceer niets en pers de laatste lucht er niet uit. Word je licht in het hoofd, stop dan en adem gewoon door.\n\nDe app laat zien hoeveel stukken geluid je maakte en hoe lang die ongeveer duurden. Het getal is alleen om later mee te vergelijken, geen norm.',
          ],
          why: [
            'Een gelijkmatige luchtstroom geeft een geluid dat lang en egaal klinkt. Een stem die schokt of snel opraakt, verraadt dat de lucht ongelijkmatig of te snel naar buiten gaat.',
          ],
          voice: {
            kind: 'hold',
            seconds: 30,
            measure: ['phrases'],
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
            text: 'Jorn doet de lange sss en de lange aaa en ziet dat zijn aaa korter duurt dan zijn sss. Hij luistert terug en hoort dat zijn stem aan het eind trilt, en hij merkt dat hij zijn schouders optrekt bij het inademen. De volgende dag ademt hij laag in, laat zijn schouders hangen en neemt zijn tijd. Hij schrijft op: “Mijn stem raakt niet op door te weinig lucht, maar doordat ik te veel in één keer wil.” Het getal is voor hem alleen een vergelijking met gisteren.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik merkte pas hoe hoog ik ademde toen ik mijn hand op mijn buik legde.”',
      recall: [
        {
          q: 'Als je praat, werken verschillende delen van je lichaam samen. Wat doet elk deel?',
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
          q: 'Een stemcoach vraagt je om laag in te ademen voordat je gaat praten. Wat gebeurt er dan in je lichaam?',
          options: [
            'Je schouders gaan omhoog en je borst vult zich',
            'Je houdt je buik strak en vult vooral je borst met lucht',
            'Je middenrif zakt en je buik komt iets naar buiten',
            'Je ademt zo diep mogelijk in, tot je longen helemaal vol zitten',
          ],
          answer: 'Je middenrif zakt en je buik komt iets naar buiten',
          why: 'Bij laag ademen zakt je middenrif, zodat je longen ruimte krijgen. Je hoeft niet zo diep mogelijk in te ademen.',
        },
        {
          q: 'Je wilt rustig en laag ademen voordat je gaat praten. Wat hoort bij een houding die daarbij helpt? Kies alle juiste antwoorden.',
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
          q: 'Je doet een stemoefening: je houdt één “aaa” aan, zo lang als dat ontspannen gaat. Na een paar tellen voel je dat het knijpt in je keel. Wat doe je het best?',
          options: [
            'Doorduwen tot de lucht op is',
            'Nog dieper inademen en het daarna net iets langer volhouden',
            'Stoppen, rustig doorademen en zachter opnieuw proberen',
            'Harder gaan, dan knijpt het minder',
          ],
          answer: 'Stoppen, rustig doorademen en zachter opnieuw proberen',
          why: 'Knijpt het, dan gebruik je te veel kracht, en daar wordt je stem moe van. Zachter gaat het vaak wel ontspannen. Het gaat er niet om wie het langst volhoudt. Stop ook als het pijn doet of als je licht in je hoofd wordt.',
        },
        {
          q: 'Je warmt je stem op voor een lange dag praten. Je begint zonder geluid en maakt daarna steeds meer geluid. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Rek je schouders en nek rustig los',
            'Adem met je losse schouders een paar keer laag en rustig',
            'Neurie zacht een “mm” op één gewone toon',
            'Ga vanaf die ene toon met bibberende lippen van laag naar hoog',
            'Zeg een hele zin hardop, met je mond goed open',
          ],
          why: 'Eerst maak je je lichaam los en adem je rustig. Dan begin je met één zachte toon, en pas daarna laat je je stem van laag naar hoog gaan. Praten vraagt het meest, dus dat komt als laatste.',
        },
        {
          q: 'Jorn doet elke dag een ademoefening. Na één inademing houdt hij een zachte ‘sss’ aan, en daarna een ‘aaa’. Zijn ‘aaa’ stopt eerder, en hij merkt dat hij zich spant. Wat kan hij het best doen?',
          options: [
            'Hij traint dagelijks zijn longen tot de ‘aaa’ en de ‘sss’ even lang duren',
            'Hij laat zijn schouders en keel los en kijkt of het morgen beter gaat',
            'Hij is niet geschikt om veel te praten, want zijn ‘aaa’ is te kort',
            'Hij neemt een veel diepere adem, zodat hij langer kan',
          ],
          answer: 'Hij laat zijn schouders en keel los en kijkt of het morgen beter gaat',
          why: 'Opgetrokken schouders en een strakke keel kosten lucht, en daar kan hij iets aan doen. Hoeveel seconden goed is, staat nergens vast: hij vergelijkt met zichzelf. Een heel diepe adem maakt hem juist meer gespannen.',
        },
      ],
      practice: [
        {
          hint: 'Volg de lucht vanaf je neus. Waar kan ze heen, en wat beweegt er ondertussen?',
          q: 'Bij laag ademen komt je buik naar buiten. Een collega zegt: “Dus de lucht gaat je buik in.” Wat gebeurt er echt?',
          options: [
            'Je middenrif zakt en je buik geeft mee; de lucht komt in je longen',
            'Je middenrif zakt en een deel van de lucht zakt mee tot in je buik',
            'Je buikspieren duwen naar voren en zuigen zo lucht in je longen',
            'Je longen zakken onder je ribben uit en vullen zo je buik',
          ],
          answer: 'Je middenrif zakt en je buik geeft mee; de lucht komt in je longen',
          why: 'Het middenrif is de grote spier onder je longen. Gaat het omlaag, dan krijgen je longen ruimte en wordt wat eronder zit naar beneden en naar voren geduwd: daarom komt je buik naar buiten.',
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
          why: 'Eén adem is genoeg voor een beperkt aantal woorden. Bij een komma of punt verwacht je luisteraar al een pauze, dus daar valt een adem niet op. Sneller praten of diep inademen helpt even, maar je hebt nog steeds geen plek om bij te ademen.',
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
          model: { id: 'speak.voice.breathpoints.places', after: 0 },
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
          q: 'Een tekst voorlezen gaat makkelijker als je hem vooraf in ademgroepen verdeelt. Wat is een ademgroep?',
          options: [
            'Het aantal woorden dat je per minuut zegt',
            'Het stuk dat je in één adem zegt, meestal één idee',
            'Een pauze van een kwart seconde',
            'De adem die je vlak voor je eerste zin neemt, zo diep als het kan',
          ],
          answer: 'Het stuk dat je in één adem zegt, meestal één idee',
          why: 'Meestal is dat precies één idee. Dan adem je op een plek waar toch al een pauze past, en hoort de luisteraar wat bij elkaar hoort.',
        },
        {
          q: 'Je leest een tekst hardop voor. Op welke plekken adem je het best? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Midden tussen een lidwoord en zijn zelfstandig naamwoord',
            'Na een punt',
            'Op een komma die een stukje afsluit',
            'Vlak voor het laatste woord van een zin',
            'Voor een nieuw idee',
          ],
          answers: ['Na een punt', 'Op een komma die een stukje afsluit', 'Voor een nieuw idee'],
          why: 'Op deze plekken is een stukje af, dus een adem klinkt daar als een gewone pauze. Tussen “de” en “deur”, of vlak voor het laatste woord, breek je iets doormidden wat bij elkaar hoort.',
        },
        {
          q: 'Je houdt een toespraak van papier en kiest vooraf de plekken waar je gaat ademen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees je tekst door en zoek de ideeën',
            'Zet een streep waar een stuk eindigt',
            'Lees hardop en kijk of elk stuk in één adem past',
            'Kort het stuk in of kies een extra ademplek waar het niet past',
          ],
          why: 'Waar een idee af is, kun je goed ademen, dus die ideeën zoek je eerst. Of één adem genoeg is, merk je pas als je hardop leest. Dan weet je ook welk stuk korter moet.',
        },
        {
          q: 'Midden in je update raak je buiten adem. Wat is de beste aanpak voor de volgende keer?',
          options: [
            'Harder en sneller praten tot het einde',
            'Een extra ademplek op een zinsgrens in het lange stuk zetten',
            'Voor je begint extra diep inademen, zodat je lucht tot het eind reikt',
            'De hele tekst zachter lezen',
          ],
          answer: 'Een extra ademplek op een zinsgrens in het lange stuk zetten',
          why: 'Het stuk is te lang voor één adem. Zet je een extra ademplek op een zinsgrens, dan haal je lucht waar het niet opvalt. Extra diep inademen aan het begin helpt maar een klein beetje, en harder en sneller praten kost je juist meer lucht.',
        },
        {
          hint: 'Denk aan een goed voornemen dat je liet vallen. Wat vroeg het elke dag van je?',
          q: 'Je wilt elke dag je stem opwarmen, maar na een week vergeet je het steeds. Hoe houd je het beter vol?',
          options: [
            'Kort houden en koppelen aan een vaste plek en tijd',
            'Zo lang mogelijk maken',
            'Een warming-up van tien minuten doen als het uitkomt',
            'Af en toe een andere warming-up proberen',
          ],
          answer: 'Kort houden en koppelen aan een vaste plek en tijd',
          why: 'Doe je het elke ochtend in de auto of bij de koffieautomaat, dan herinnert die plek je eraan. En twee minuten passen altijd wel. Een lange oefening voor als het uitkomt, schuif je steeds voor je uit.',
        },
        {
          q: 'Fatma zet streepjes in haar weekupdate op de plekken waar ze wil ademen. Dan leest ze hem hardop voor. Wat zegt elk van deze dingen haar?',
          kind: 'match',
          pairs: [
            ['Ze gaat aan het eind van een stuk steeds sneller lezen', 'Dit stuk is waarschijnlijk te lang voor één adem'],
            ['Er staat een streepje waar een idee af is', 'Hier kan ze goed ademen'],
            ['Er staat een streepje midden in een idee', 'Hier kan ze beter niet ademen'],
          ],
          why: 'Wie bijna geen lucht meer heeft, gaat vanzelf haasten. Dan is het stuk te lang. Adem je waar een idee af is, dan klinkt dat als een gewone pauze. Midden in een idee hoort de luisteraar een hapering.',
        },
      ],
      practice: [
        {
          hint: 'Bedenk waar in de tekst de stilte valt, en wat de luisteraar op dat punt verwacht.',
          q: 'Je hebt vooraf je ademplekken gemarkeerd, steeds aan het eind van een idee, en ademt daar rustig in. Wat hoort je luisteraar dan het meest waarschijnlijk?',
          options: [
            'Niets bijzonders: je tekst loopt door alsof je geen adem neemt',
            'Een lange stilte die klinkt alsof je je tekst even kwijt bent',
            'Een korte pauze die klinkt alsof je die zo bedoeld hebt',
            'Een korte pauze die vooral laat horen dat je lucht op was',
          ],
          answer: 'Een korte pauze die klinkt alsof je die zo bedoeld hebt',
          why: 'Is een idee af, dan verwacht de luisteraar een pauze, en jij kunt ademen. Adem je midden in een idee, dan lijkt het eerder of je zoekt of geen lucht meer hebt.',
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
            'Gewoon doorgaan, want je adem past zich vanzelf aan',
            'Je adem even inhouden tot je kalm bent',
            'Rustig inademen en langer uitademen dan je inademt',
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
          model: { id: 'speak.voice.calm.exhale', after: 0 },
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
            'Merk je dat je gejaagd klinkt, dan onderbreek je jezelf niet met een excuus. Je maakt je zinsstuk af, houdt twee tellen stil, laat de lucht rustig uit en neemt dan een rustige adem. Daarna ga je verder met een iets lagere, rustigere stem.\n\nLees de tekst en doe de herstart bij twee strepen: stil, uitademen, inademen, verder. De app laat je tempo en je pauzes zien. Of je na de stilte rustiger verderging, hoor je zelf bij het terugluisteren.',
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
            'Je adem blijft rustig en gelijk, maar je stem wordt vanzelf harder en voller',
            'Je ademt hoger, sneller en korter, en je zinnen worden korter',
            'Je ademt vooral lang uit door je mond',
          ],
          answer: 'Je ademt hoger, sneller en korter, en je zinnen worden korter',
          why: 'Door spanning adem je vooral hoog in je borst, en kort. Je hebt dan minder lucht voor een lange zin, dus je stopt eerder.',
        },
        {
          q: 'Je bent gespannen voor een presentatie en doet een ademoefening: de lange uitademing. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Zit of sta rechtop',
            'Adem rustig in door je neus',
            'Adem langzaam uit door licht getuite lippen, langer dan je inademde',
            'Herhaal dit ongeveer een minuut in je eigen tempo',
          ],
          why: 'Als je rechtop zit, heeft je adem de ruimte. Dan adem je eerst rustig in, want zonder lucht kun je niet lang uitademen. Van één keer merk je vaak nog weinig, dus je gaat er ongeveer een minuut mee door.',
        },
        {
          q: 'Vlak voor een overleg doe je een ademoefening om rustiger te worden: de lange uitademing. Wat klopt daarover? Kies alle juiste antwoorden.',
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
          hint: 'Vraag bij elke keuze wat de luisteraar ervan zou merken.',
          q: 'Midden in je update merk je dat je gejaagd klinkt. Wat is de beste herstart?',
          options: [
            'Sneller praten om de tijd in te halen',
            'Jezelf kort excuseren en de zin helemaal opnieuw beginnen',
            'Zin afmaken, twee tellen stil, rustig uit- en inademen',
            'Je adem inhouden tot je rustig bent',
          ],
          answer: 'Zin afmaken, twee tellen stil, rustig uit- en inademen',
          why: 'Een stilte met een rustige adem klinkt als een pauze en kost je geen geloofwaardigheid. Een excuus trekt juist de aandacht naar je zenuwen.',
        },
        {
          q: 'Je hebt een spannend overleg en wilt rustig blijven praten. Wat doe je met je adem op elk van deze momenten?',
          kind: 'match',
          pairs: [
            ['Het overleg begint over vijf minuten', 'Ongeveer een minuut lang steeds langer uit- dan inademen'],
            ['Je merkt midden in een zin dat je haast', 'Je zin afmaken, stil zijn en rustig uit- en inademen'],
            ['Je hebt een punt af en gaat naar het volgende', 'In de pauze één keer rustig ademen'],
          ],
          why: 'Vooraf heb je tijd voor een hele oefening. Tijdens het praten niet: dan maak je eerst je zin af en ben je even stil. Tussen twee punten hoort al een pauze, dus daar valt een rustige adem niet op.',
        },
        {
          q: 'Je praat te snel en merkt dat halverwege een zin. Je bent twee tellen stil, ademt en gaat rustiger verder. Waarom merkt de luisteraar meestal niet dat je gespannen was?',
          options: [
            'Omdat je de luisteraar eerst hardop uitlegt waarom je even stopt',
            'Omdat een stilte van een paar tellen als een pauze klinkt',
            'Omdat je verdergaat met een zachtere stem',
            'Omdat je sneller verdergaat',
          ],
          answer: 'Omdat een stilte van een paar tellen als een pauze klinkt',
          why: 'Voor een luisteraar is een korte stilte heel gewoon. Hij weet niet dat jij hem nodig had. Pas als je sorry zegt of je gaat haasten, hoort hij dat er iets is.',
        },
      ],
      practice: [
        {
          hint: 'Kijk per collega welke getallen over welk deel van de adem gaan.',
          q: 'Collega’s willen voor een overleg rustiger worden en tellen hun adem. Wie ademt op de manier die daarbij helpt? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Sam: drie tellen in en vijf tellen uit',
            'Kim: vijf tellen in en drie tellen uit',
            'Bo: vier tellen in en vier tellen uit',
            'Lou: drie tellen in, vijf vasthouden, drie uit',
            'Mo: vier tellen in en zeven tellen uit',
          ],
          answers: ['Sam: drie tellen in en vijf tellen uit', 'Mo: vier tellen in en zeven tellen uit'],
          why: 'Het gaat erom dat het uitademen langer duurt dan het inademen. Even lang of korter is dat niet, en vasthouden maakt de uitademing niet langer.',
        },
      ],
      situation: {
        scene: 'Vijf minuten voor je update loop je met een collega mee naar de zaal. Je collega zegt: “Je ziet er gespannen uit.”',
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
          q: 'Je begeleidt drie dagen achter elkaar een workshop voor acht mensen, in een rustige zaal. Wat spaart je stem het meest?',
          options: [
            'Water klaarzetten, zodat je de hele dag kunt drinken',
            'Een rustige derde dag plannen, als je stem moe wordt',
            'Een microfoon regelen, zodat je zachter kunt praten',
            'Opdrachten plannen waarin de groep praat en jij niet',
          ],
          answer: 'Opdrachten plannen waarin de groep praat en jij niet',
          why: 'Je stem wordt moe van lang praten, net als een spier. Praat de groep, dan rust jouw stem, elke dag weer. Water is goed erbij, maar je praat er niet minder door. Een microfoon helpt bij een grote groep of lawaai, en dat is hier niet zo.',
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
            'Blijft je stem langer dan ongeveer drie weken schor, neem dan contact op met je huisarts, zeker als je rookt, veel alcohol drinkt of ouder bent dan 50. Neem eerder contact op bij veel pijn, moeite met slikken, bloed ophoesten, een knobbel in je hals of een stem die zonder duidelijke reden plotseling wegvalt. Bij moeite met ademen bel je meteen de huisarts, of 112 als het ernstig is. De huisarts kan je doorverwijzen naar een KNO-arts of een logopedist. Dit is algemene informatie, geen medisch advies.',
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
            check: ['steadyTone', 'heardBack'],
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
            reveal: 'Je plant meer stiltes in: opdrachten waarin jij niet praat en een pauze zonder gesprek. Je loopt naar de groep toe, praat zacht van dichtbij en gebruikt een microfoon voor de grote momenten. Je drinkt water en schraapt je keel niet. Meestal herstelt je stem na een paar dagen rust. Blijft hij langer dan ongeveer drie weken schor, dan ga je naar je huisarts, en eerder bij veel pijn of moeite met slikken.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat sprekers zeggen: “Pas toen ik rust inplande, hield mijn stem de hele week.”',
      recall: [
        {
          q: 'Je geeft morgen zes uur les in een droge zaal. Je wilt om vier uur ’s middags nog goed klinken. Wat plan je in?',
          options: [
            'Eén lange pauze rond de lunch, en verder doorpraten',
            'Korte stiltes over de hele dag, met af en toe water',
            'Een stille avond erna, zodat je stem kan herstellen',
            'Een volle kan water, voor als je keel droog aanvoelt',
          ],
          answer: 'Korte stiltes over de hele dag, met af en toe water',
          why: 'Met korte stiltes krijgt je stem de hele dag door rust. Bij één lange pauze praat je ervoor en erna uren achter elkaar. Een stille avond is een goed idee na zo’n dag, maar helpt je niet om vier uur. Water is goed erbij, maar vervangt de rust niet.',
        },
        {
          q: 'Je praat al een paar dagen veel. Waaraan merk je dat je je stem misschien te zwaar belast? Kies alle juiste antwoorden.',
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
          q: 'Je rookt, en je bent al bijna vier weken schor, sinds een drukke week met veel lesgeven. Je hebt geen pijn en je hebt je stem al twee weken gespaard. Wat is nu de beste stap?',
          options: [
            'Je stem nog twee weken sparen en dan weer kijken',
            'De huisarts laten kijken, die zo nodig doorverwijst',
            'Oefenen met een app, zodat je stem sterker wordt',
            'Minder lesgeven, en voortaan met een microfoon',
          ],
          answer: 'De huisarts laten kijken, die zo nodig doorverwijst',
          why: 'Rook je en blijf je langer dan ongeveer drie weken schor, dan laat je de huisarts kijken, ook zonder pijn. Er kan iets zijn wat rust niet oplost, en nog twee weken sparen stelt dat uit. Sparen past in de eerste dagen, een microfoon om het later te voorkomen.',
        },
        {
          q: 'Op een lawaaierige vloer kun je dichterbij gaan staan of harder gaan praten. Waarom helpt dichterbij meer?',
          options: [
            'Je hebt minder kracht nodig om gehoord te worden',
            'Je stem klinkt dan hoger en helderder',
            'De ander luistert dan beter naar je',
            'Het lawaai om je heen wordt zachter als je dichterbij staat',
          ],
          answer: 'Je hebt minder kracht nodig om gehoord te worden',
          why: 'Dichtbij is de afstand kleiner, dus je stem hoeft minder te overbruggen. Het lawaai zelf blijft hetzelfde.',
        },
        {
          q: 'Je wilt weten of je stem na een werkdag anders klinkt dan ’s ochtends. Je gebruikt de sirene: een “oe” die van laag naar hoog en terug glijdt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Neem ’s ochtends de sirene op',
            'Doe aan het eind van de dag dezelfde sirene op dezelfde plek',
            'Bekijk de twee beelden naast elkaar',
            'Luister of je dat verschil ook zelf hoort: zwakker of ruwer',
          ],
          why: 'Eerst twee opnames op dezelfde manier, dan naast elkaar kijken en tot slot zelf luisteren, want de app meet niet medisch.',
        },
        {
          q: 'Je praat veel op je werk en wilt zuinig zijn op je stem. Wat doe je in elk van deze situaties?',
          kind: 'match',
          pairs: [
            ['Lawaai op de vloer', 'Van dichtbij praten of een microfoon gebruiken'],
            ['Een droge stem na een lange dag', 'Rust, water en niet schrapen'],
            ['Schor langer dan ongeveer drie weken', 'Contact met de huisarts'],
          ],
          why: 'In lawaai ga je vanzelf schreeuwen, en dat voorkom je door dichterbij te komen. Een vermoeide stem herstelt meestal met rust en water, terwijl schrapen hem juist irriteert. Blijf je wekenlang schor, dan moet een arts ernaar kijken.',
        },
      ],
      practice: [
        {
          q: 'Een collega gaf vandaag acht uur training. Zijn stem is schor en praten doet een beetje pijn. Slikken en ademen gaan gewoon, en hij had dit nooit eerder. Wat raad je hem aan?',
          options: [
            'Vanavond nog de huisarts bellen, omdat praten pijn doet',
            'Een logopedist zoeken, die hem zuiniger leert praten',
            'Veel water drinken en morgen weer gewoon lesgeven',
            'Zijn stem sparen, en de huisarts bellen als het blijft',
          ],
          answer: 'Zijn stem sparen, en de huisarts bellen als het blijft',
          why: 'Schor na één zware dag gaat meestal over met rust; water alleen geeft die rust niet. Een logopedist past als het vaker terugkomt. Veel pijn, moeite met slikken of na drie weken nog schor? Dan de huisarts. Bij moeite met ademen bel je meteen, zo nodig 112.',
        },
      ],
      situation: {
        scene: 'Een collega die ook workshops geeft, is al twee weken schor en praat elke dag door. Je krijgt de vraag: “Hoort dat er gewoon bij?”',
        ask: 'Wat zeg je, zonder medisch advies te geven?',
        model: 'Dat hoort er niet vanzelf bij. Spaar je stem een paar dagen, en als het na een week of drie nog niet over is, ga dan naar je huisarts. Die kan kijken of er iets anders speelt.',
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
    {
      id: 'speak.voice.volume',
      gist: 'Een stem die draagt is niet luider maar gerichter: rustige adem, een klank naar voren en duidelijke medeklinkers.',
      title: 'Volume en projectie',
      pre: [
        {
          hint: 'Toets elke optie op de persoon die het verst weg zit: wat vangt die op?',
          q: 'Je moet een kleine zaal met je stem bereiken. Wat helpt het meest?',
          options: [
            'Schreeuwen tot de achterste rij je hoort',
            'Je stem op de achterste rij richten, rustig en met duidelijke medeklinkers',
            'Heel zacht praten, zodat de zaal vanzelf stil wordt en beter gaat luisteren',
            'Sneller praten, zodat ze achterin geen tijd krijgen om af te dwalen',
          ],
          answer: 'Je stem op de achterste rij richten, rustig en met duidelijke medeklinkers',
          why: 'Een stem die draagt, komt meer van helderheid dan van kracht. Schreeuwen kost je stem veel en maakt woorden vaak juist minder duidelijk.',
        },
      ],
      parts: [
        {
          id: 'loud',
          model: { id: 'speak.voice.volume.loud', after: 0 },
          title: 'Volume is niet schreeuwen',
          teach: [
            'Volume is hoe hard je klinkt. Projectie is dat je stem de luisteraar bereikt zonder dat je hoeft te forceren. Bij projectie richt je je stem op de plek waar je luisteraar zit, adem je rustig en gelijkmatig uit en spreek je duidelijk.\n\nJe hoeft dus niet harder te worden dan je lichaam prettig vindt. Een stem die op de achterste rij is gericht, draagt ook zonder dat je schreeuwt.',
          ],
          why: [
            'Geluid wordt zwakker naarmate de afstand groter wordt, en een gespannen stem vermoeit je snel. Door je stem te richten en gelijkmatig door te ademen, blijft hij dragen zonder dat je keel het zware werk doet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'hum',
          title: 'Klank: neuriën naar voren',
          teach: [
            'Klank is wat je stem kleur en draagkracht geeft. Hij ontstaat in je keel, mond en neus. Neurie zacht een lange “mmm” en voel waar het trilt. Zoek de plek waar het kriebelt, bij je lippen en je neus: dat noemen we een stem naar voren.\n\nZeg daarna met dezelfde kriebel “mmm-ja, goedemorgen”. De app kan klank niet meten. Hij laat alleen zien welk deel van de opname je geluid maakte. Het gevoel beoordeel je zelf.',
          ],
          why: [
            'Het geluid van je stembanden wordt in keel, mond en neus versterkt, zoals een gitaarkast een snaar versterkt. Een kriebel bij je lippen is een bruikbaar gevoel om op te sturen, geen bewijs.',
          ],
          voice: {
            kind: 'hold',
            seconds: 15,
            measure: ['phonation'],
            check: ['frontHum', 'easyBreath'],
            compare: 'none',
          },
          ask: ['r1'],
        },
        {
          id: 'jaw',
          title: 'Kaak, lippen en medeklinkers',
          teach: [
            'Veel mensen praten met een bijna gesloten mond en een stijve kaak. Dat dempt je klank en maakt woorden onduidelijk. Laat je kaak los zakken, zodat de klinkers ruimte krijgen, en gebruik je lippen en tong actief voor de medeklinkers, zoals p, t, k, s en f.\n\nMedeklinkers dragen veel van wat de luisteraar nodig heeft om woorden te herkennen. Een luide stem met slappe medeklinkers blijft onduidelijk, een rustige stem met scherpe medeklinkers wordt verstaan.',
          ],
          why: [
            'Medeklinkers hebben weinig geluidsenergie, dus ze verdwijnen als eerste in lawaai of op afstand. Toch heeft de luisteraar ze nodig om woorden van elkaar te onderscheiden.',
          ],
          ask: ['r2', 'r3', 'c0'],
        },
        {
          id: 'distance',
          title: 'Dezelfde zin op drie afstanden',
          teach: [
            'Lees de tekst drie keer. Eerst alsof je tegen iemand naast je praat, dan tegen iemand aan de overkant van een tafel, dan tegen iemand aan het eind van de zaal. Je schreeuwt niet. Je richt je stem verder weg, met rustige adem en duidelijkere medeklinkers.\n\nDe app laat per keer het volume zien, in verhouding tot je eigen opname. Dat zijn relatieve getallen, want telefoons verschillen. Houd je telefoon steeds op dezelfde plek.',
          ],
          why: [
            'Je stem moet verder dragen als de luisteraar verder weg zit, dus je past je inzet aan de afstand aan. Door het drie keer te doen leert je lichaam wat bij welke afstand hoort.',
          ],
          voice: {
            kind: 'read',
            text: 'Goedemorgen, welkom bij de start van de dag. | We beginnen over vijf minuten. | Zijn jullie er klaar voor?',
            seconds: 60,
            measure: ['volume'],
            check: ['carries', 'clearWords'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Emre leest de zin op drie afstanden en ziet dat de tweede en derde keer luider waren, maar dat zijn stem aan het eind van elke zin zakte. Hij luistert terug en hoort dat hij bij de derde keer eerder schreeuwt dan richt. Hij probeert opnieuw met een rustige adem en een kaak die meer open staat. Nu is de derde keer niet veel luider, maar wel duidelijker. Hij schrijft op: “Verder weg betekent duidelijker, niet harder.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat sprekers zeggen: “Ik dacht dat ik harder moest, maar ik moest duidelijker.”',
      recall: [
        {
          q: 'Je wilt dat iemand achter in de zaal je goed verstaat. Een stemcoach gebruikt daarbij drie woorden. Wat betekent elk woord?',
          kind: 'match',
          pairs: [
            ['Volume', 'Hoe hard je klinkt'],
            ['Projectie', 'Je stem de luisteraar laten bereiken zonder te schreeuwen'],
            ['Klank', 'De kleur en draagkracht van je stem'],
          ],
          why: 'Harder praten is maar één manier om verstaan te worden, en je stem wordt er moe van. Met projectie en een volle klank kom je ook achterin aan, zonder te schreeuwen.',
        },
        {
          q: 'Sprekers zeggen dat je stem “naar voren” moet zitten, dan draagt hij beter. Waaraan merk je dat dat zo is?',
          options: [
            'Je keel voelt strak en je stem klinkt hard',
            'Je neuriet zo hard mogelijk en voelt het in je borst',
            'Een zachte mmm kriebelt bij je lippen en neus',
            'Je hebt tijdens het praten geen adem meer nodig',
          ],
          answer: 'Een zachte mmm kriebelt bij je lippen en neus',
          why: 'De kriebel bij je lippen en neus is het gevoel waar je op stuurt. Een strakke keel of zo hard mogelijk neuriën hoort er niet bij.',
        },
        {
          q: 'Een collega praat hard genoeg, maar mompelt: niemand kan zijn woorden goed verstaan. Wat is de beste tip?',
          options: [
            'Voorstellen de kaak los te laten en medeklinkers scherp te zetten',
            'Voorstellen nog wat harder te praten, zodat het boven het lawaai uitkomt',
            'Voorstellen zachter te gaan praten',
            'Voorstellen de woorden sneller uit te spreken',
          ],
          answer: 'Voorstellen de kaak los te laten en medeklinkers scherp te zetten',
          why: 'Bij mompelen gaat de mond nauwelijks open en vallen de medeklinkers weg. Met een losse kaak en een duidelijke p, t en k hoor je weer waar een woord begint en eindigt. Praat hij harder, dan hoor je alleen luider gemompel.',
        },
        {
          q: 'Wat helpt je medeklinkers duidelijk te maken? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je mond bijna gesloten houden',
            'Je kaak los laten zakken',
            'Je lippen en tong actief gebruiken',
            'Harder en sneller praten',
            'De p, t en k scherp zetten',
          ],
          answers: ['Je kaak los laten zakken', 'Je lippen en tong actief gebruiken', 'De p, t en k scherp zetten'],
          why: 'Een losse kaak en actieve lippen en tong maken de medeklinkers scherp. Een bijna gesloten mond of haast maakt ze juist slap.',
        },
        {
          q: 'Je oefent met één zin hoe je stem verder komt zonder te schreeuwen. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de zin alsof je tegen iemand naast je praat',
            'Lees hem alsof je tegen iemand aan de overkant van de tafel praat',
            'Lees hem alsof je tegen iemand aan het eind van de zaal praat',
            'Luister terug of de zin verder weg duidelijker klinkt',
          ],
          why: 'Je gaat van dichtbij naar ver weg, zodat je voelt wat er verandert, en luistert pas aan het eind terug.',
        },
        {
          q: 'Emre zegt dezelfde zin op drie afstanden. Bij de verste gaat hij eerst schreeuwen. Dan ademt hij rustig en doet zijn kaak meer open, en dat klinkt beter. Wat leert hij hiervan?',
          options: [
            'Verder weg vraagt duidelijker, niet harder',
            'Hij moet voortaan zachter praten',
            'Zijn telefoon meet het volume op afstand verkeerd',
            'Hij moet de derde keer voortaan overslaan',
          ],
          answer: 'Verder weg vraagt duidelijker, niet harder',
          why: 'Emre merkt dat schreeuwen niet duidelijker maakt. Rustige adem, een open kaak en scherpe medeklinkers doen dat wel.',
        },
      ],
      practice: [
        {
          hint: 'Scheid wat je stem klank geeft van wat een letter herkenbaar maakt.',
          q: 'Bij een collega vallen de t en de k vaak weg. Hij wil daarom gaan oefenen “vanuit zijn keel”. Wat is het beste advies?',
          options: [
            'Oefen met je keel, want daar krijgen die letters hun vorm',
            'Oefen met je adem, want meer lucht maakt een t en k vanzelf scherp',
            'Oefen met je neus, want daar gaat je klank naar voren',
            'Oefen met je tong en een losse kaak, want je tong maakt deze klanken',
          ],
          answer: 'Oefen met je tong en een losse kaak, want je tong maakt deze klanken',
          why: 'De t maak je met je tongpunt net achter je boventanden, de k met je achtertong tegen je gehemelte, en een losse kaak geeft de tong ruimte. Keel en neus geven klank, en meer lucht maakt een slappe t niet scherp.',
        },
      ],
      situation: {
        scene: 'Een collega op de achterste rij zegt na je update: “Ik kon je soms moeilijk verstaan.”',
        ask: 'Wat zeg je, en wat ga je de volgende keer doen?',
        model: 'Dank dat je het zegt. Ik richt mijn stem de volgende keer naar achteren en maak mijn medeklinkers duidelijker. Als het nog niet lukt, zeg je het dan meteen?',
        rubric: [
          'Je bedankt zonder je te verdedigen',
          'Je noemt richten en medeklinkers, niet alleen harder',
          'Je nodigt je collega uit je direct te corrigeren',
        ],
      },
      sayIt: 'Zeg in een halve minuut wat projectie is en waarom schreeuwen niet helpt, alsof je het uitlegt aan een collega.',
      terms: [
        {
          term: 'projectie',
          def: 'Je stem de luisteraar laten bereiken zonder te schreeuwen.',
        },
        {
          term: 'klank',
          def: 'De kleur en draagkracht van je stem, gevormd in keel, mond en neus. Het woord staat ook voor één los geluid, zoals s of f.',
        },
        {
          term: 'medeklinker',
          def: 'Een klank die je maakt met je lippen, tong of tanden, zoals p, t, k, s en f.',
        },
      ],
    },
    {
      id: 'speak.voice.finish',
      gist: 'Houd het einde van je zin even helder als het begin: adem door, maak de medeklinkers af en zeg het laatste woord.',
      title: 'Helder tot het eind',
      pre: [
        {
          q: 'Het laatste woord van je zinnen zakt vaak weg. Wat is de meest waarschijnlijke oorzaak?',
          options: [
            'Je praat te langzaam, waardoor de zin te lang duurt',
            'Je lucht raakt op en je let niet meer op dat woord',
            'Je kaak staat te ver open',
            'Je toon staat te hoog aan het eind',
          ],
          answer: 'Je lucht raakt op en je let niet meer op dat woord',
          why: 'Tijdens een zin blaas je lucht uit, dus tegen het eind is er minder over. Doe je daar niets tegen, dan zakt het volume van je laatste woorden.',
        },
      ],
      parts: [
        {
          id: 'fade',
          title: 'Wegzakkende zinseinden',
          teach: [
            'Veel sprekers worden bij het zinseinde zachter. Het laatste woord is vaak juist het belangrijkste, en het wordt niet verstaan. Dat komt doordat je tijdens de zin lucht verliest en je aandacht al bij de volgende zin ligt.\n\nDe oplossing is klein: adem door tot het laatste woord, zeg dat woord nog helder en houd daarna even stil. Een kortere zin helpt ook, want dan is je adem niet op.',
          ],
          why: [
            'Tijdens het praten neemt je longvolume af, en meestal ook de druk waarmee de lucht naar buiten gaat. Daarom neemt je volume aan het eind van een zin vanzelf af, tenzij je er iets tegenover zet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'over',
          title: 'Overarticuleren als oefening',
          teach: [
            'Overarticuleren is een oefening: je spreekt bewust te precies, met een grote kaak, actieve lippen en een duidelijke t en k. In je eigen oren klinkt het overdreven. Doe het in twee of drie zinnen en zeg dezelfde zinnen daarna normaal.\n\nHet doel is niet dat je zo gaat praten. Het doel is dat je gewone spreken er een stuk scherper van wordt, omdat je spieren weer weten hoe ver ze kunnen gaan. Voor een luisteraar klinkt het meestal minder overdreven dan voor jou.',
          ],
          why: [
            'Je hoort je eigen stem deels door je botten, dus je schat zelf anders in hoe duidelijk je bent dan de luisteraar. Een bewust te grote beweging corrigeert je gevoel voor wat al duidelijk genoeg is.',
          ],
          ask: ['r1'],
        },
        {
          id: 'twisters',
          title: 'Tongbrekers',
          teach: [
            'Lees de tongbrekers langzaam, met een losse kaak en scherpe medeklinkers. Maak elke zin eerst langzaam goed en ga pas sneller als de woorden helder blijven. Struikel je? Dat hoort erbij, begin gewoon opnieuw.\n\nDe app kan niet horen of woorden helder zijn. Hij laat alleen je tempo zien. Jij luistert of elke medeklinker er was.',
          ],
          why: [
            'Een tongbreker laat je tong en lippen snel wisselen tussen dezelfde plekken. Langzaam beginnen leert de bewegingen goed aan, en daarna kunnen ze sneller zonder dat ze uitsmeren.',
          ],
          voice: {
            kind: 'read',
            text: 'Zes zingende zusters zoeken zeven zachte zeilen. | De kat krabt de krullen van de trap. | Kleine kinderen kopen kleurige kauwgomkoekjes.',
            seconds: 45,
            measure: ['pace'],
            check: ['clearWords', 'heardBack'],
            compare: 'none',
          },
          ask: ['r2'],
        },
        {
          id: 'strong',
          model: { id: 'speak.voice.finish.strong', after: 0 },
          title: 'Lezen met sterke einden',
          teach: [
            'Lees de tekst. Houd na elke streep een tel stil. Zeg het laatste woord van elke zin even helder als het eerste: adem door, maak de laatste medeklinker af en laat je volume niet wegzakken. Je toon mag wel dalen, dat klinkt afgerond.\n\nDe app vergelijkt het volume van de laatste 0,3 seconde van elk stuk met de rest van het stuk. Dat is een schatting van hoe sterk je einden zijn, geen oordeel.',
          ],
          why: [
            'Toon en volume zijn los van elkaar te regelen. Je toon mag aan het eind dalen voor een afgerond gevoel, terwijl volume en medeklinkers blijven, zodat het woord verstaanbaar is.',
          ],
          voice: {
            kind: 'read',
            text: 'Het proces draait stabiel. | De oorzaak was een vervuilde sensor. | Wij hebben hem vervangen. | Vanaf morgen controleren we elke dag. | Dat is de afspraak.',
            seconds: 45,
            measure: ['volume', 'phrases'],
            check: ['strongEnd', 'clearWords'],
            compare: 'previous',
          },
          ask: ['r3', 'r4', 'c0'],
        },
        {
          id: 'listen',
          title: 'Luister terug',
          example: {
            kind: 'worked',
            text: 'Lotte leest de tekst en ziet dat de laatste woorden “sensor”, “vervangen” en “afspraak” zachter zijn dan de rest. Ze luistert terug en hoort dat ze de laatste medeklinker nauwelijks uitspreekt. Ze oefent de zinnen met overarticuleren en leest dan opnieuw. De einden zijn nu bijna even sterk als de rest, en ze ziet bij “afspraak” het grootste verschil. Ze schrijft op: “Het laatste woord is het woord dat ze onthouden.”',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat collega’s zeggen: “Ik hoorde het laatste woord vaak niet, tot je er aandacht aan gaf.”',
      recall: [
        {
          q: 'Collega’s verstaan de laatste woorden van je zinnen vaak niet, omdat je stem dan wegzakt. Waardoor komt dat meestal?',
          options: [
            'Omdat je kaak te los staat om het laatste woord nog scherp uit te spreken',
            'Omdat je te duidelijk praat voor de ruimte',
            'Omdat je te hard begint en dan moe wordt',
            'Omdat je lucht afneemt en je aandacht al bij de volgende zin ligt',
          ],
          answer: 'Omdat je lucht afneemt en je aandacht al bij de volgende zin ligt',
          why: 'Er is aan het eind van de zin minder lucht over, en je denkt al aan wat komt. Daardoor zakt het laatste woord weg.',
        },
        {
          q: 'Collega’s vinden dat je mompelt. Als je duidelijker praat, voelt dat voor jou al snel raar. Wat is de beste oefening?',
          options: [
            'Vooral zachter en langzamer praten',
            'Sneller praten, zodat het vanzelf strakker en scherper gaat klinken',
            'De hele tekst in één adem lezen',
            'Een paar zinnen overdreven duidelijk zeggen en ze dan normaal herhalen',
          ],
          answer: 'Een paar zinnen overdreven duidelijk zeggen en ze dan normaal herhalen',
          why: 'Door te overdrijven bewegen je lippen en tong meer dan je gewend bent. Zeg je de zin daarna gewoon, dan blijft daar iets van over, en klinkt hij duidelijker. Alleen zachter en langzamer praten helpt niet als je mond bijna dicht blijft.',
        },
        {
          q: 'Je mompelt soms en oefent daarom met een tongbreker: een zin die moeilijk uit te spreken is. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de zin langzaam met scherpe medeklinkers',
            'Herhaal tot elk woord helder is',
            'Maak het tempo pas dan wat sneller',
            'Luister terug of je ook sneller nog elke medeklinker hoort',
          ],
          why: 'Langzaam leer je de klanken goed te maken. Ga je te vroeg sneller, dan oefen je de fouten mee. Of het in dat hogere tempo nog duidelijk was, hoor je pas als je terugluistert.',
        },
        {
          q: 'Je wilt dat de laatste woorden van je zinnen goed te horen zijn en blijven hangen. Wat helpt daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Doorademen tot het laatste woord',
            'De laatste medeklinker afmaken',
            'Het laatste woord inslikken',
            'Na de zin even stil zijn',
            'Je zinnen langer maken',
          ],
          answers: ['Doorademen tot het laatste woord', 'De laatste medeklinker afmaken', 'Na de zin even stil zijn'],
          why: 'Doorademen en de laatste medeklinker afmaken houden het woord helder, en de stilte erna laat het landen. Inslikken of langer worden werkt tegen je.',
        },
        {
          q: 'Je leest in de app een tekst om te oefenen dat je zinnen tot het eind goed klinken. Wat laat de app daarna zien?',
          options: [
            'Of je woorden aan het eind verstaanbaar waren voor de luisteraar',
            'Hoeveel decibel je volume in totaal haalde',
            'Het volume van je laatste stukje tegenover de rest van het stuk',
            'Of je zinnen grammaticaal correct waren',
          ],
          answer: 'Het volume van je laatste stukje tegenover de rest van het stuk',
          why: 'De app vergelijkt je eigen einden met je eigen midden. Of woorden verstaanbaar zijn en hoeveel decibel je haalt, kan hij niet horen.',
        },
        {
          q: 'Lotte oefent om duidelijker te spreken. Ze vraagt je om raad bij drie dingen. Wat zeg je haar bij elk ding?',
          kind: 'match',
          pairs: [
            ['“Het eind van mijn zinnen is te zacht.”', 'Bewaar wat adem en maak ook de laatste letter af'],
            ['“Ik struikel steeds in die moeilijke oefenzin.”', 'Begin opnieuw, en doe het nu langzamer'],
            ['“Mag ik altijd zo overdreven duidelijk praten?”', 'Nee, dat is om te oefenen, niet voor een gesprek'],
          ],
          why: 'Een zacht eind komt vaak door te weinig lucht. Struikelen komt vaak door te veel haast. Overdreven duidelijk praten went je mond aan grotere bewegingen, maar in een gewoon gesprek klinkt het vreemd.',
        },
      ],
      practice: [
        {
          hint: 'Denk bij elk onderdeel aan wat de achterste rij nodig heeft om het slotwoord te verstaan.',
          q: 'Je oefent een tekst waarbij elke zin tot het eind goed moet klinken. Wat doe je met elk van deze dingen?',
          kind: 'match',
          pairs: [
            ['Je toon', 'Mag dalen, zodat het afgerond klinkt'],
            ['Je volume', 'Blijft op peil tot de zin uit is'],
            ['De laatste medeklinker', 'Spreek je helemaal uit'],
            ['De streep in de tekst', 'Daar ben je een tel stil'],
          ],
          why: 'Toon en volume regel je los van elkaar: de toon mag zakken, het volume niet. Maak de laatste medeklinker af en laat daarna een tel stilte vallen.',
        },
      ],
      situation: {
        scene: 'Na je update vraagt je teamleider: “Wat was je besluit ook alweer? Dat laatste stuk verstond ik niet.”',
        ask: 'Wat zeg je, en wat pas je aan?',
        model: 'Mijn besluit was: we vervangen de sensor vrijdag. Excuses dat het wegviel, ik adem voortaan door tot het laatste woord.',
        rubric: [
          'Je herhaalt het besluit helder',
          'Je maakt er geen drama van',
          'Je noemt doorademen of het laatste woord afmaken',
        ],
      },
      sayIt: 'Zeg in een halve minuut drie besluiten voor je team, elk met een helder laatste woord, en laat na elk besluit een kleine stilte.',
      terms: [
        {
          term: 'zinseinde',
          def: 'De laatste woorden van een zin, waar volume en medeklinkers vaak wegzakken.',
        },
        {
          term: 'overarticuleren',
          def: 'Bewust te precies spreken als oefening, met een grote kaak en scherpe medeklinkers.',
        },
        {
          term: 'tongbreker',
          def: 'Een zin waarin dezelfde klanken snel op elkaar volgen, om je tong en lippen te trainen.',
        },
      ],
    },
    {
      id: 'speak.voice.room',
      gist: 'Stem je stem af op de plek: lawaai vraagt dichtbij en korte zinnen, een zaal vraagt richting, en een telefoon vraagt duidelijke medeklinkers.',
      title: 'Afstemmen op de ruimte',
      pre: [
        {
          q: 'Je moet een korte instructie geven naast een luide machine. De ander moet alles goed verstaan, want een fout is gevaarlijk. Wat werkt het best?',
          options: [
            'Op afstand staan en harder schreeuwen',
            'Dichtbij gaan staan, kort spreken en laten herhalen',
            'De instructie in één lange uitleg geven',
            'Zachter praten, zodat de ander vanzelf beter gaat luisteren',
          ],
          answer: 'Dichtbij gaan staan, kort spreken en laten herhalen',
          why: 'Lawaai overstemt vooral zachte klanken, en afstand maakt dat erger. Dichtbij gaan staan, kort spreken en laten herhalen verkleint de kans op een misverstand.',
        },
      ],
      parts: [
        {
          id: 'noise',
          title: 'Lawaai op de werkvloer',
          teach: [
            'In lawaai ga je vanzelf harder praten, maar niet per se duidelijker. De luisteraar mist vooral de zachte klanken, zoals s, f en de medeklinkers aan het eind van woorden. Gebruik korte zinnen, spreek scherper in plaats van alleen harder, ga dichtbij staan en laat de ander herhalen wat er is aangekomen.\n\nVeel mensen lezen mee van je mond. Sta dus recht voor de ander en praat niet vanaf de zijkant.',
            'Gehoorbescherming dempt de omgeving, en je eigen stem klinkt in je hoofd vaak luider. Daardoor ga je gemakkelijk zachter praten, dus controleer of je nog gehoord wordt. Volgens de Europese regels, die in Nederland in het Arbobesluit staan, moet je werkgever gehoorbescherming geven als het geluid gemiddeld over een werkdag boven 80 dB(A) komt, en vanaf 85 dB(A) moet je die ook dragen. Check wat op je eigen werkplek geldt.',
          ],
          why: [
            'Lawaai overstemt zachte klanken als s en f, en eindmedeklinkers dragen weinig geluid. Korte zinnen en een herhaling door de luisteraar laten zien of je boodschap is aangekomen.',
            'Met een dop in hoor je je eigen stem door je botten luider dan normaal. Daardoor schat je je volume lager in dan de ander het hoort.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'hall',
          title: 'De vergaderzaal',
          teach: [
            'In een zaal praat je tegen mensen op verschillende afstanden, vaak met galm en een ventilator of beamer die ruis maakt. Richt je stem op de achterste rij, praat iets langzamer en laat langere pauzes vallen, zodat de galm kan uitsterven. Kijk naar de mensen, niet naar je scherm.\n\nVraag aan het begin kort: “Kunnen jullie achterin me goed horen?” Dat kost vijf seconden en voorkomt een uur zwijgend zitten.',
          ],
          why: [
            'In een ruimte met galm blijft een woord even doorklinken terwijl het volgende al komt. Langzamer praten met pauzes geeft elk woord de tijd om weg te sterven, en de luisteraars zien je mond mee.',
          ],
          ask: ['r2'],
        },
        {
          id: 'call',
          title: 'Teams en telefoon',
          teach: [
            'Op een telefoon of in een videogesprek wordt je stem samengeperst. Vooral hoge klanken, zoals s en f, gaan vaak verloren, en je ziet de ander niet altijd. Praat iets langzamer, met duidelijke medeklinkers en korte zinnen, en houd een vaste afstand tot je microfoon, ongeveer een handbreedte.\n\nWacht even na een vraag, want er zit vaak een korte vertraging in de lijn. Praat je door elkaar, laat dan één persoon opnieuw beginnen. Gebruik een headset of een rustige ruimte als dat kan.',
          ],
          why: [
            'Een telefoonverbinding laat vooral lage en middentonen door, en s en f zijn hoge klanken. Daardoor gaan vooral woorden met een s of f, zoals zes, vijf of zeventien, gemakkelijk mis.',
          ],
          ask: ['r3'],
        },
        {
          id: 'twice',
          title: 'Dezelfde boodschap, twee ruimtes',
          teach: [
            'Lees dezelfde boodschap twee keer. De eerste keer voor een vergaderzaal: gericht op de achterste rij, iets langzamer, met pauzes. De tweede keer op de werkvloer naast een luide machine: korter, dichtbij, met scherpe medeklinkers en een stem die niet hoger wordt. Je schreeuwt in geen van beide.\n\nDe app laat volume en tempo van beide keren naast elkaar zien. Het verschil is een aanwijzing: klonk de vloerversie duidelijker, of alleen harder?',
          ],
          why: [
            'Dezelfde woorden dragen anders afhankelijk van de plek. Als je dezelfde boodschap voor twee plekken zegt, hoor je zelf welke aanpassingen je al doet en welke nog niet.',
          ],
          voice: {
            kind: 'read',
            text: 'Let op, vanaf morgen start de nieuwe lijn om zes uur. | De operators melden zich vandaag nog bij de teamleider. | Dank jullie wel.',
            seconds: 60,
            measure: ['volume', 'pace'],
            check: ['fitsRoom', 'clearWords'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'toolbox',
          title: 'Voorbeeld: de toolbox-meeting',
          example: {
            kind: 'faded',
            text: 'Je start de dag op de vloer met een korte toolbox-meeting voor tien operators naast een lopende machine. Veel van hen dragen gehoorbescherming en de machine blijft aan.',
            ask: 'Hoe pas je je stem en je boodschap aan zodat iedereen het verstaat?',
            reveal: 'Je staat in een halve kring, dichtbij en zichtbaar voor iedereen. Je zegt drie korte punten met een pauze ertussen, met scherpe medeklinkers maar zonder te schreeuwen. Je laat één operator herhalen wat er gezegd is. Het belangrijkste punt schrijf je ook op een bord. Zo hangt de boodschap niet van je stem alleen af.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat sprekers zeggen: “Op de vloer won ik niet door harder te praten, maar door dichterbij te gaan staan.”',
      recall: [
        {
          q: 'Je moet op de werkvloer naast een luide machine een korte instructie geven. Wat helpt het meest om verstaan te worden?',
          options: [
            'Op afstand blijven en gewoon harder praten',
            'De instructie snel afraffelen, zodat het lawaai minder kan storen',
            'Korte zinnen, scherpe medeklinkers, dichtbij en laten herhalen',
            'Je hand voor je mond houden en zachter praten',
          ],
          answer: 'Korte zinnen, scherpe medeklinkers, dichtbij en laten herhalen',
          why: 'Dichtbij en kort, met scherpe medeklinkers en een herhaling, vangt wat het lawaai overstemt. Alleen harder praten doet dat niet.',
        },
        {
          q: 'Je draagt gehoorbescherming en praat met een collega. Wat klopt daarover? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Je eigen stem klinkt in je hoofd vaak luider',
            'Je moet jezelf juist hoger laten klinken',
            'Je praat daardoor al snel te zacht',
            'Je hoeft niet te controleren of de ander je verstaat',
            'De ander hoort je gedempt',
          ],
          answers: [
            'Je eigen stem klinkt in je hoofd vaak luider',
            'Je praat daardoor al snel te zacht',
            'De ander hoort je gedempt',
          ],
          why: 'Je eigen stem klinkt met een dop vaak luider, dus je praat gemakkelijk te zacht. De ander hoort je ook gedempt, dus controleer of je verstaan wordt.',
        },
        {
          q: 'Je geeft een presentatie in een zaal met veel galm: elke klank blijft even hangen. Hoe zorg je dat iedereen achterin je ook verstaat?',
          options: [
            'Zo snel mogelijk door je tekst gaan',
            'Zachter praten, zodat de galm in de zaal minder hard terugkaatst',
            'Iets langzamer praten met pauzes, gericht op de achterste rij',
            'Naar je scherm kijken en harder praten',
          ],
          answer: 'Iets langzamer praten met pauzes, gericht op de achterste rij',
          why: 'Pauzes laten de galm uitsterven en een gerichte stem bereikt de achterste rij. Zachter praten maakt je stem vooral zwakker.',
        },
        {
          q: 'Niet elke plek vraagt dezelfde manier van spreken. Wat doe je waar?',
          kind: 'match',
          pairs: [
            ['Luide machine', 'Dichtbij, korte zinnen en laten herhalen'],
            ['Galmende zaal', 'Langzamer met pauzes, gericht op de achterste rij'],
            ['Telefoon of Teams', 'Duidelijke medeklinkers en een vaste afstand tot de microfoon'],
          ],
          why: 'Elke plek haalt iets anders weg: lawaai de zachte klanken, galm de scherpte, een lijn de hoge klanken. Daar past een andere aanpassing bij.',
        },
        {
          q: 'Je leest dezelfde boodschap twee keer: zoals voor een zaal en zoals op een lawaaierige werkvloer. Zet de stappen van die oefening in de goede volgorde.',
          kind: 'order',
          items: [
            'Lees de boodschap voor de zaal: gericht, langzamer, met pauzes',
            'Lees daarna dezelfde boodschap voor de vloer: dichtbij, kort, scherp',
            'Bekijk volume en tempo van beide naast elkaar',
            'Luister of het verschil echt duidelijkheid was of alleen volume',
          ],
          why: 'Eerst twee opnames voor twee plekken, dan naast elkaar kijken en luisteren of het verschil duidelijkheid was en niet alleen volume.',
        },
        {
          q: 'Je houdt een korte bespreking naast een lopende machine, voor mensen met gehoorbescherming. Waarom schrijf je het belangrijkste punt ook op een bord?',
          options: [
            'Omdat iemand in al dat lawaai makkelijk iets mist',
            'Omdat de regels voor gehoorbescherming dat verplicht stellen',
            'Omdat korte zinnen niet werken',
            'Omdat je stem toch niet draagt',
          ],
          answer: 'Omdat iemand in al dat lawaai makkelijk iets mist',
          why: 'Hoe goed je ook spreekt, naast een machine mist er altijd wel iemand een woord. Wat op het bord staat, kan hij nalezen.',
        },
      ],
      practice: [
        {
          q: 'Aan de telefoon verstaat een leverancier je getallen steeds verkeerd. Wat is het slimst om te doen?',
          options: [
            'Langzamer spreken, met scherpe medeklinkers, en laten terugzeggen',
            'Harder praten en de getallen in hetzelfde tempo telkens weer herhalen',
            'Sneller praten zodat het gesprek snel klaar is',
            'Het gesprek afbreken zonder iets af te spreken',
          ],
          answer: 'Langzamer spreken, met scherpe medeklinkers, en laten terugzeggen',
          why: 'Op een lijn verdwijnen hoge klanken, dus scherpe medeklinkers en een terugzegging lossen het op. Harder praten helpt daar weinig.',
        },
      ],
      situation: {
        scene: 'Op de werkvloer moet je een collega met gehoorbescherming een wijziging doorgeven terwijl de machine draait.',
        ask: 'Wat zeg je, en hoe zeg je het?',
        model: 'Ik loop ernaartoe, ga dichtbij en recht voor mijn collega staan en zeg kort: “Vanaf nu lijn twee, niet lijn drie.” Dan vraag ik het te herhalen.',
        rubric: [
          'Je gaat dichtbij staan',
          'Je zegt het kort en duidelijk, zonder te schreeuwen',
          'Je laat het herhalen',
        ],
      },
      sayIt: 'Zeg in een halve minuut hoe je je stem aanpast voor een luide werkvloer, een galmende zaal en een telefoongesprek.',
      terms: [
        {
          term: 'galm',
          def: 'Het nageluid in een ruimte, waardoor een woord nog even doorklinkt.',
        },
        {
          term: 'gehoorbescherming',
          def: 'Oordoppen of oorkappen die je gehoor beschermen tegen lawaai.',
        },
      ],
    },
    {
      id: 'speak.voice.presence',
      gist: 'Uitstraling is tempo, toonhoogte en volume samen, passend bij de situatie, en een stemprofiel van je opnames laat zien wat je moet bijsturen.',
      title: 'Eén stem, veel situaties',
      pre: [
        {
          q: 'In een zaal luisteren mensen goed naar je, online haken ze af. Je luistert een online overleg terug: je bent goed te verstaan en te volgen, maar elk stuk klinkt hetzelfde. Wat helpt het meest?',
          options: [
            'Harder en lager praten, zodat je woorden gewicht krijgen',
            'Per stuk wisselen tussen vlot en traag, hard en zacht',
            'Sneller en hoger praten, zodat er meer energie in zit',
            'Trager praten met meer pauzes, zodat ze het bijhouden',
          ],
          answer: 'Per stuk wisselen tussen vlot en traag, hard en zacht',
          why: 'Praat je de hele tijd harder, sneller of trager, dan klinkt het nog steeds overal hetzelfde. Door te wisselen horen mensen wat belangrijk is. Trager met meer pauzes helpt als ze je niet kunnen volgen, bijvoorbeeld in een tweede taal. Hier volgen ze je prima.',
        },
      ],
      parts: [
        {
          id: 'together',
          model: { id: 'speak.voice.presence.together', after: 0 },
          title: 'Tempo, hoogte en volume samen',
          teach: [
            'Luisteraars horen geen losse onderdelen, ze horen één stem. Tempo, toonhoogte en volume beïnvloeden elkaar: sneller praten maakt je vaak ook hoger en vlakker, en hard praten maakt je tempo vaak gejaagd. Uitstraling ontstaat als ze samen kloppen met wat je wilt zeggen.\n\nVoor een belangrijk punt: iets langzamer, iets lager, wat meer volume en een pauze. Voor energie: wat sneller, meer beweging en lichte afwisseling in volume. Het is een keuze per moment, geen vast patroon.',
          ],
          why: [
            'Je lichaam koppelt deze drie aan elkaar: spanning verhoogt tempo, toon en volume tegelijk. Wie ze samen bewust stuurt, houdt de stem eerder in de hand dan wie ze een voor een probeert te corrigeren.',
          ],
          ask: ['r0'],
        },
        {
          id: 'third',
          title: 'Energie in het derde uur',
          teach: [
            'Na twee of drie uur spreken raakt je stem moe en word je zelf vlakker. Je tempo zakt of je gaat sneller om klaar te komen, je toon vlakt af en je einden worden zachter. Plan dus energie: begin niet op volle kracht, bouw op naar je belangrijkste momenten, en neem rust, water en een korte reset tussendoor.\n\nLaat ook de groep iets doen. Met een vraag of een opdracht rust je stem en blijft de energie in de ruimte.',
          ],
          why: [
            'Bij langdurig spreken raakt je stemgebruik vermoeid, en bij vermoeidheid gebruikt je lichaam kleinere bewegingen en minder variatie. Rust inplannen en de groep laten werken geeft je stem herstel.',
          ],
          ask: ['r1'],
        },
        {
          id: 'profile',
          title: 'Je stemprofiel uit je opnames',
          teach: [
            'Je opnames over de weken vormen je stemprofiel: je gebruikelijke toonhoogte, je bereik, je tempo, je pauzes per minuut en je zinslengte. De app vergelijkt je met jezelf, niet met een norm, en laat het verloop zien als je de basistekst om de vier weken opnieuw leest.\n\nKijk naar de richting: wordt je bereik groter, je pauzes duidelijker, je tempo rustiger? Eén opname zegt weinig, want sommige dagen klink je moe. Een trend over weken zegt meer.',
          ],
          why: [
            'Eén opname hangt af van je dag, je kamer en je telefoon. Over meerdere opnames middelen die toevalligheden weg, dus het verloop laat beter zien of je echt verandert.',
          ],
          ask: ['r2'],
        },
        {
          id: 'kickoff',
          title: 'Een kick-off van 60 seconden',
          teach: [
            'Geef een kick-off van een minuut als captain, zonder tekst: waarom we vandaag samenwerken, wat het doel is en wie wat doet. Gebruik wat je geleerd hebt: een rustige adem vooraf, een pauze voor je kernpunt, duidelijke medeklinkers en sterke einden.\n\nDe app laat tempo, pauzes, toonhoogte en volume zien. Luister terug als iemand anders: zou je deze captain volgen?',
          ],
          why: [
            'Uitstraling is het samenspel van alles tegelijk, en dat oefen je het best vrij, zonder losse punten. Een vrije kick-off laat zien wat blijft hangen als je niet meer aan elk punt denkt.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'pitch', 'volume'],
            check: ['together', 'strongEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'plan',
          title: 'Kies twee aandachtspunten',
          example: {
            kind: 'faded',
            text: 'Marcel kijkt naar zijn stemprofiel na zes weken. Zijn bereik is iets groter en hij pauzeert vaker. Bij het terugluisteren van zijn opnames hoort hij dat zijn einden nog wegzakken, en collega’s zeggen dat hij in het derde uur van een workshop steeds sneller gaat. Hij wil niet alles tegelijk aanpakken.',
            ask: 'Welke twee punten kiest hij, en hoe oefent hij ze?',
            reveal: 'Hij kiest sterke einden en een rustig tempo in het derde uur. Voor de einden leest hij elke dag twee minuten de tekst met sterke einden. Voor het tempo plant hij in de middag een korte reset en een vraag aan de groep. Over vier weken vergelijkt hij zijn nieuwe opname met deze. Twee punten zijn genoeg: praten zelf vraagt al aandacht, dus op meer punten tegelijk letten lukt nauwelijks.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat sprekers zeggen: “Pas toen ik maar twee dingen koos, veranderde er echt iets.”',
      recall: [
        {
          q: 'Je merkt dat je sneller gaat praten en daardoor hoger en vlakker klinkt. Hoe hangen tempo, toonhoogte en volume samen?',
          options: [
            'Ze beïnvloeden elkaar, dus je stuurt ze samen bij',
            'Tempo, toon en volume werken los van elkaar, dus je oefent ze apart',
            'Voor een luisteraar telt vooral het volume',
            'Voor een luisteraar telt vooral het tempo',
          ],
          answer: 'Ze beïnvloeden elkaar, dus je stuurt ze samen bij',
          why: 'Praat je sneller, dan gaat je stem vaak mee omhoog en klink je vlakker. Ga je weer rustiger praten, dan komen je toon en volume vaak vanzelf mee. Los van elkaar oefenen helpt dus minder.',
        },
        {
          q: 'Je staat in het derde uur van een workshop en je stem vlakt af. Wat helpt je energie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Niet op volle kracht beginnen',
            'Een korte reset of warming-up tussendoor',
            'Zonder pauze doorpraten',
            'De groep zelf iets laten doen',
            'Je stem zo luid mogelijk houden',
          ],
          answers: [
            'Niet op volle kracht beginnen',
            'Een korte reset of warming-up tussendoor',
            'De groep zelf iets laten doen',
          ],
          why: 'Energie bouw je op en verdeel je: rust, een reset en werk voor de groep. Zonder pauze doorgaan of luider worden put je stem juist uit.',
        },
        {
          q: 'Om de paar weken lees je dezelfde tekst voor, en een app meet hoe snel je praat. Vijf keer was je tempo rustig, vandaag opeens veel sneller. Je had een drukke dag. Wat doe je met die uitkomst?',
          options: [
            'De komende weken extra oefenen op een rustig tempo',
            'De tekst nog eens lezen en de beste opname bewaren',
            'Haar laten staan en letten op de volgende opnames',
            'Opzoeken welk tempo voor sprekers gebruikelijk is',
          ],
          answer: 'Haar laten staan en letten op de volgende opnames',
          why: 'Eén opname hangt af van je dag en je kamer; pas een reeks laat zien of je echt verandert. Oefenen op tempo past als het een paar keer achter elkaar sneller gaat. Bewaar je alleen de beste opname, dan klopt je reeks niet meer.',
        },
        {
          q: 'Je begeleidt een workshop. Wat doe je voor elk van deze drie?',
          kind: 'match',
          pairs: [
            ['Een belangrijk punt', 'Iets langzamer, iets lager, met een pauze'],
            ['Energie opbouwen', 'Wat sneller, meer beweging, lichte variatie in volume'],
            ['Het derde uur, als iedereen moe is', 'Rust, water, een korte reset en de groep laten werken'],
          ],
          why: 'Ga je langzamer en ben je even stil, dan merken mensen dat dit punt telt. Een stem die sneller gaat en meer beweegt, klinkt levendiger. Maar is de groep na drie uur moe, dan kan jouw stem dat niet oplossen: dan moeten ze zelf iets doen.',
        },
        {
          q: 'Je gaat een project aftrappen met een korte toespraak. Je oefent die en neemt jezelf op. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: [
            'Adem rustig uit en in voor je begint',
            'Zeg waarom, dan het doel, dan wie wat doet',
            'Sluit af: eerst een pauze, dan je kernpunt',
            'Luister terug alsof je iemand uit het publiek bent',
          ],
          why: 'Eerst een rustige adem, dan klinkt je eerste zin niet gehaast. Weten mensen waarom het project er is, dan snappen ze ook het doel en de taken. Je kernpunt komt als laatste, want dat blijft hangen. Terugluisteren kan pas als alles erop staat.',
        },
        {
          q: 'Marcel hoort in zijn opnames vijf dingen die beter kunnen aan hoe hij praat. Hij werkt vier weken aan twee ervan en bewaart de andere drie voor later. Waarom is dat verstandig?',
          options: [
            'Omdat twee goede punten voor een zaal genoeg zijn',
            'Omdat de andere drie dan vanzelf mee verbeteren',
            'Omdat hij onder het praten weinig aandacht over heeft',
            'Omdat luisteraars vooral op die twee punten letten',
          ],
          answer: 'Omdat hij onder het praten weinig aandacht over heeft',
          why: 'Praten vraagt zelf al aandacht. Let hij dan ook nog op vijf dingen, dan lukt er geen een goed. De andere drie gaan niet vanzelf mee en zijn ook niet overbodig: hij bewaart ze voor later. Waar luisteraars op letten, helpt kiezen welke punten eerst komen, niet hoeveel.',
        },
      ],
      practice: [
        {
          hint: 'Wat kan er bij een opname op een andere dag anders zijn?',
          q: 'Marcel oefende een week om de laatste woorden van zijn zinnen beter te laten horen. In een nieuwe opname klinken ze duidelijk. “Klaar, opgelost”, zegt hij. Wat is het beste antwoord?',
          options: [
            'Wacht even: kijk of je dit de komende weken terug blijft horen',
            'Mooi: je einden zijn nu sterker, dus die gewoonte heb je te pakken',
            'Mooi: een week oefenen is genoeg om dit zo vast te houden',
            'Wacht even: leg je opname naast die van een collega en vergelijk ze',
          ],
          answer: 'Wacht even: kijk of je dit de komende weken terug blijft horen',
          why: 'Eén opname hangt af van de dag, de kamer en de telefoon. Pas als sterke einden over weken terugkomen, weet je dat er iets veranderd is. Vergelijken met een collega zegt daar niets over.',
        },
      ],
      situation: {
        scene: 'Je teamleider vraagt je de kick-off te doen voor een nieuwe lijn: zestig mensen, een zaal met galm en een deel van het team online.',
        ask: 'Hoe stem je je stem af, en wat kies je als twee aandachtspunten?',
        model: 'Voor de zaal richt ik mijn stem naar achteren, iets langzamer en met pauzes. Voor het online deel praat ik duidelijk, met een vaste afstand tot mijn microfoon. Mijn twee punten: sterke einden en een rustig tempo.',
        rubric: [
          'Je past je stem aan op de zaal en op online',
          'Je noemt tempo, toon en volume samen',
          'Je kiest twee concrete aandachtspunten',
        ],
      },
      sayIt: 'Zeg in een halve minuut hoe tempo, toonhoogte en volume samen je uitstraling bepalen en welke twee punten je gaat oefenen.',
      terms: [
        {
          term: 'uitstraling',
          def: 'Het effect van tempo, toonhoogte en volume samen, passend bij wat je wilt zeggen.',
        },
        {
          term: 'stemprofiel',
          def: 'Je eigen cijfers over weken: toonhoogte, bereik, tempo, pauzes en zinslengte.',
        },
      ],
    },
  ],
  // The set piece for gold: one recording of it that he rates himself (ui/spokencheck.js).
  setPiece: {
    task: 'Vertel een team in ongeveer een minuut over één verandering in jullie werk, bijvoorbeeld een dagstart die vanaf maandag een kwartier eerder begint: wat er verandert, waarom, en wat je van hen vraagt. Wees even stil voor je hoofdpunt, leg de klemtoon op de woorden die tellen en laat je zinnen aan het eind zakken.',
    voice: { kind: 'free', seconds: 75, measure: ['pauses', 'pace', 'pitch', 'endings'], check: ['pauseAtKey', 'keyWord', 'fallEnd', 'calmPace'], compare: 'none' },
  },
};

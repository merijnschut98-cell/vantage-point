// world.how (NL), onderwerp fire: Vuur en energie. Vier niveaus als microlessen. Concept; cijfers en veiligheidsregels met bron in README-fire.md.
export default {
  lessons: [
    {
      id: 'world.how.burn',
      gist: 'Vuur heeft brandstof, zuurstof en warmte tegelijk nodig; haal er één weg en het dooft, maar nooit met water op brandend vet.',
      title: 'Hoe vuur werkt',
      pre: [
        {
          q: 'Je bakt patat in een pan met olie op het fornuis en de olie vat vlam. Wat doe je om de vlammen te stoppen?',
          hint: 'Bedenk wat vuur van buiten nodig heeft om door te branden.',
          options: ['Een glas water erin gieten', 'De brandende pan naar de gootsteen dragen', 'Er een passend deksel op schuiven', 'De afzuigkap op de hoogste stand zetten'],
          answer: 'Er een passend deksel op schuiven',
          why: 'Een deksel houdt de zuurstof weg, en zonder zuurstof geen vuur. Water en lopen met de pan maken het juist erger.',
        },
      ],
      parts: [
        {
          id: 'triangle',
          title: 'Drie dingen tegelijk',
          teach: [
            'Een vuur heeft drie dingen tegelijk nodig: brandstof (hout, gas, vet, papier), zuurstof (uit de lucht) en warmte, genoeg om het te laten branden.\n\nDit heet de branddriehoek. Haal één zijde weg en het vuur dooft. Gas dichtdraaien haalt brandstof weg, een deksel haalt zuurstof weg, koelen haalt warmte weg.',
          ],
          why: ['Daarom heeft een brand stoppen drie mogelijke routes, en je kiest de route die in die situatie veilig werkt.'],
          simpler: ['Denk aan een barbecue. Kolen zijn de brandstof, de lucht levert zuurstof en de aanmaker levert de eerste warmte. Zonder een van die drie krijg je geen worstje.'],
          ask: ['r0', 'r4', 'c2'],
          model: { id: 'world.how.burn.triangle', after: 0 },
        },
        {
          id: 'water',
          title: 'Water helpt niet altijd',
          teach: [
            'Water koelt goed. Bij een brandende prullenbak of een houtvuur kan dat helpen.\n\nBij brandende olie of vet doe je dat nooit: het water zakt in de hete olie, kookt direct en de stoom slingert druppels brandende olie de keuken in. Ook op een brandend elektrisch apparaat hoort geen water.',
          ],
          why: ['Water dat stoom wordt, neemt veel meer ruimte in en sleurt hete olie mee. Die wolk van oliedruppels brandt heel makkelijk.'],
          simpler: ['Gooi een druppel water in een hete koekenpan en hij spat. Stel je nu een volle pan brandende olie voor: dan spat er vuur in plaats van een beetje vet.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'pan',
          title: 'Vlam in de pan',
          teach: [
            'De Brandweer zegt: blijf rustig, draai de warmtebron uit, dek de pan af met een deksel, bakplaat of stevig dienblad, zet de afzuigkap uit en laat de pan afgedekt tot ze is afgekoeld.\n\nLoop niet met de pan en gebruik geen blusdeken. Til het deksel niet vroeg op: nieuwe zuurstof kan het vet weer laten ontvlammen.',
          ],
          why: ['De olie is nog heel heet als de vlammen weg zijn. Komt er lucht bij, dan heeft het vuur weer alle drie de dingen.'],
          simpler: ['Zie het als een slapende hond. De vlammen zijn weg, maar maak hem niet wakker door meteen onder het deksel te kijken.'],
          example: {
            kind: 'worked',
            text: 'Je bakt kroketten in een koekenpan en de olie vlamt op.\n\nStap 1: je draait de pit uit.\nStap 2: je houdt de bakplaat als een schild voor je en schuift haar van voren naar achteren over de pan.\nStap 3: afzuigkap uit, pan laten staan.\n\nDe kroketten haal je daarna niet meer op tafel. Jammer, maar de keuken staat er nog.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'leave',
          title: 'Wanneer je weggaat',
          teach: [
            'Een beginnende brand kun je soms zelf blussen, maar alleen als je zonder gevaar weg kunt. Twijfel je, ga dan.\n\nVaak heb je maar drie minuten om veilig buiten te komen. Rook is het grootste gevaar: blijf laag bij de vloer, sluit deuren achter je en bel buiten 112. Ga niet terug voor spullen.',
          ],
          why: ['Rook is giftig en je ziet er niets in. Een dichte deur houdt rook en vuur een tijd tegen.'],
          simpler: ['Stel je een trap vol zwarte rook voor. Daar wil je niet zoeken naar je laptop. Laag bij de grond is de lucht nog het best.'],
          ask: ['r3'],
        },
        {
          id: 'outside',
          title: 'Barbecue en verbranding',
          teach: [
            'Barbecue buiten, nooit binnen of in een schuur: koolstofmonoxide kun je niet zien of ruiken. Gooi nooit spiritus of benzine op een brandende barbecue.\n\nVerbrand je je toch? Koel 10 tot 20 minuten met lauw, zacht stromend water. Is de brandwond ernstig, bel dan 112.',
          ],
          why: ['Spiritus geeft in één keer veel damp, en de vlam kan terugslaan naar jouw hand. Lang koelen beperkt de schade aan de huid.'],
          simpler: ['Een barbecue die niet wil? Wacht, of gebruik meer aanmaakblokjes. Spiritus is de snelste route naar een verbrande arm en een verpest feest.'],
          ask: ['r5'],
        },
      ],
      said: 'Wat je hoort: “Gooi er maar water op, dat werkt altijd.”',
      recall: [
        {
          q: 'Een kampvuur van hout brandt. Iemand schuift er zand over tot de vlammen weg zijn. Welke van de drie dingen neemt het zand vooral weg?',
          hint: 'Denk aan wat zand doet met de lucht rond het hout.',
          options: ['De brandstof, want het hout is weg', 'De warmte, want zand is koud', 'De zuurstof, want lucht kan niet bij het hout', 'De rook, want die blijft onder het zand'],
          answer: 'De zuurstof, want lucht kan niet bij het hout',
          why: 'Zand dekt het hout af, zodat er geen verse lucht bij komt. Het hout ligt er nog, dus de brandstof is niet verdwenen.',
        },
        {
          q: 'In je keuken brandt een pan met frituurvet. Een vriend pakt een emmer water. Wat gebeurt er als hij die in de pan gooit?',
          hint: 'Water kookt veel eerder dan vet heet genoeg is om te branden.',
          options: ['De vlammen doven, omdat water koelt', 'Het water drijft bovenop en smoort de vlammen', 'Er gebeurt weinig, het water verdampt langzaam', 'Er ontstaat een vuurbal van spattende olie'],
          answer: 'Er ontstaat een vuurbal van spattende olie',
          why: 'Het water zakt in de hete olie, wordt in een klap stoom en slingert oliedruppels omhoog. Een deksel is de veilige weg.',
        },
        {
          q: 'Je hebt een vlam in de pan gesmoord met een deksel en de pit staat uit. Na een minuut wil je kijken of het uit is. Wat doe je?',
          hint: 'Wat heeft het vuur nog als de vlam net weg is?',
          options: ['Het deksel erop laten tot de pan is afgekoeld', 'Het deksel even optillen om te kijken', 'De pan naar buiten dragen om af te koelen', 'De afzuigkap aanzetten tegen de rook'],
          answer: 'Het deksel erop laten tot de pan is afgekoeld',
          why: 'Het vet is nog heel heet. Zuurstof onder het deksel kan het opnieuw laten branden. De Brandweer raadt minstens een half uur wachten aan.',
        },
        {
          q: 'Je flatje vult zich met zwarte rook na een brandje in de gang en je kunt de uitgang nog bereiken. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Denk aan de lucht bij de grond en aan wat een dichte deur doet.',
          options: ['Eerst je laptop en paspoort uit de rook redden', 'Laag bij de vloer naar buiten gaan', 'De ramen openzetten om de rook te verdrijven', 'Deuren achter je dichtdoen', 'Buiten 112 bellen'],
          answers: ['Laag bij de vloer naar buiten gaan', 'Deuren achter je dichtdoen', 'Buiten 112 bellen'],
          why: 'Snel weg, laag blijven, deuren dicht en buiten bellen. Spullen kosten tijd en open ramen geven het vuur lucht.',
        },
        {
          q: 'Het gas van je fornuis brandt en je draait de knop dicht. De vlam is meteen weg. Vul het woord in voor het ding dat je weghaalde.',
          kind: 'gap',
          hint: 'Wat stroomt er niet meer door de brander?',
          text: 'Door de knop dicht te draaien haal ik de ___ weg.',
          accept: ['brandstof'],
          choices: ['brandstof', 'zuurstof', 'warmte', 'rook'],
          why: 'Gas is de brandstof. De lucht en de hete brander zijn er nog, maar zonder gas is er niets meer dat brandt.',
        },
        {
          q: 'Op een feestje wil de gastheer spiritus op de al brandende barbecue gieten omdat het vuur zwak is. Wat zeg je om iedereen veilig te houden?',
          hint: 'Denk aan waar de damp van de spiritus naartoe brandt.',
          options: ['Giet de spiritus in kleine scheutjes', 'Gooi dan benzine, dat brandt minder fel', 'Zet de barbecue binnen, dan waait het niet', 'Giet er niets op; gebruik aanmaakblokjes of wacht'],
          answer: 'Giet er niets op; gebruik aanmaakblokjes of wacht',
          why: 'Vloeistof op een brandend vuur kan in een steekvlam terugslaan, en ook benzine doet dat. Binnen barbecueën geeft koolstofmonoxide.',
        },
      ],
      practice: [
        {
          q: 'Je laadt je telefoon op een tafel en de stekkerdoos begint te branden. Je hebt geen blusser, wel een emmer water, en je kunt veilig weg. Wat doe je?',
          hint: 'Water en stroom gaan slecht samen.',
          options: ['Water erover gooien om te koelen', 'Een vochtige handdoek op de brand leggen', 'Met je hand de stekker uit de brandende doos trekken', 'Weggaan, deur dicht en 112 bellen'],
          answer: 'Weggaan, deur dicht en 112 bellen',
          why: 'Bij brandende stroom gebruik je geen water. Lukt blussen niet veilig met een blusser, dan ga je en bel je.',
        },
        {
          q: 'Zet de stappen bij een vlam in de pan in een veilige volgorde.',
          kind: 'order',
          hint: 'Eerst de warmte weg, dan de lucht.',
          items: ['Rustig blijven en de pit uitdraaien', 'Deksel of bakplaat over de pan schuiven', 'De afzuigkap uitzetten', 'De pan afgedekt laten afkoelen'],
          why: 'De volgorde van de Brandweer: warmtebron uit, pan afdekken, afzuiging uit en daarna afwachten.',
        },
        {
          q: 'Koppel elke actie aan het deel van de branddriehoek dat ze vooral weghaalt.',
          kind: 'match',
          hint: 'Drie zijden, drie acties.',
          pairs: [['Gaskraan dichtdraaien', 'Brandstof'], ['Deksel op de brandende pan', 'Zuurstof'], ['Water op een brandende houten plank', 'Warmte']],
          why: 'Dicht gas levert niets meer om te verbranden, een deksel sluit lucht af, water koelt hout onder de temperatuur waarop het brandt.',
        },
      ],
      situation: {
        scene: 'Een collega wil op het terras een frituurpan op een gasstel gebruiken voor de teamborrel.',
        ask: 'Wat spreek je af voordat de olie aangaat?',
        model: 'Ik vraag of we een passend deksel binnen handbereik hebben, niemand de pan onbeheerd laat en we nooit water gebruiken. Vlamt het op, dan draaien we het gas uit, schuiven het deksel erop en laten de pan staan.',
        rubric: ['Deksel klaar en iemand bij de pan', 'Geen water op brandend vet', 'Weten wanneer je weggaat en 112 belt'],
      },
      sayIt: 'Ik haal er één van de drie weg: brandstof, zuurstof of warmte.',
      terms: [
        { term: 'Branddriehoek', def: 'Model met de drie dingen die vuur nodig heeft: brandstof, zuurstof en warmte.' },
        { term: 'Brandstof', def: 'De stof die verbrandt, zoals hout, gas, vet of papier.' },
        { term: 'Koolstofmonoxide', def: 'Giftig gas uit onvolledige verbranding dat je niet ziet of ruikt.' },
      ],
    },
  ],
};

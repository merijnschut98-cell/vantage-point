// world.power (NL), onderwerp netherlands: Nederland bestuurd. Vier niveaus als microlessen. Concept; bronnen in README-netherlands.md.
export default {
  lessons: [
    {
      id: 'world.power.hague',
      gist: 'Je kiest de Tweede Kamer, niet het kabinet, en het kabinet heeft steun in die Kamer nodig.',
      title: 'Wie beslist in Den Haag',
      pre: [
        {
          q: 'Raad eens: hoeveel stemmen had een partij in 2023 ongeveer nodig voor één zetel in de Tweede Kamer?',
          hint: 'Ruim tien miljoen mensen stemden, en de Kamer heeft 150 zetels.',
          options: ['Ongeveer 7.000', 'Ongeveer 70.000', 'Ongeveer 700.000', 'Ongeveer 7 miljoen'],
          answer: 'Ongeveer 70.000',
          why: 'In 2023 werden ruim 10,4 miljoen geldige stemmen uitgebracht. Gedeeld door 150 zetels is dat ongeveer 70.000 stemmen per zetel.',
        },
      ],
      parts: [
        {
          id: 'chamber',
          title: 'De Tweede Kamer',
          teach: [
            'De Tweede Kamer telt 150 gekozen leden. Samen met de Eerste Kamer vormt zij het parlement.\n\nDe Tweede Kamer heeft twee grote taken. Zij maakt wetten samen met de regering, en zij controleert of de regering haar werk goed doet. Als je op het journaal een Kamerdebat ziet, gebeurt er meestal een van die twee.',
          ],
          why: ['Wie een wet maakt en wie controleert zijn zo niet dezelfde mensen. De ministers voeren uit, de Kamer kijkt mee en kan bijsturen.'],
          simpler: ['Zie de Kamer als de raad van toezicht die ook meeschrijft aan de regels. Zij doet het dagelijkse werk niet zelf, maar mag er wel vragen over stellen.'],
          ask: ['r0', 'c1'],
        },
        {
          id: 'cabinet',
          title: 'Kabinet en regering',
          teach: [
            'Het kabinet bestaat uit de ministers en de staatssecretarissen. Niemand kiest het rechtstreeks: je stemt op Kamerleden.\n\nDe regering is de Koning samen met de ministers. De Koning heeft weinig eigen macht: in de Grondwet staat dat hij onschendbaar is en dat de ministers verantwoordelijk zijn. Daarom beantwoordt een minister de vragen, niet de Koning.',
          ],
          why: ['Er moet altijd iemand zijn die aan de Kamer uitleg kan geven. Daarom dragen de ministers de verantwoordelijkheid, ook voor wat de Koning tekent.'],
          simpler: ['Het is als een bedrijf met een erevoorzitter. Hij zet zijn handtekening onder stukken, maar de directeuren leggen de keuzes uit en krijgen de vragen van de vergadering.'],
          ask: ['r1', 'r5'],
        },
        {
          id: 'coalition',
          title: 'Samen regeren',
          teach: [
            'Een kabinet heeft steun in de Kamer nodig. Daarom onderhandelen partijen na de verkiezingen over een coalitie, meestal met een meerderheid: 76 van de 150 zetels.\n\nSinds 1945 heeft geen kabinet uit één partij bestaan. Het kan ook een minderheidskabinet zijn, dat per plan steun moet zoeken. Aan tafel zegt iemand dan: “Zij wonnen, dus zij regeren.” Zo simpel is het niet.',
          ],
          why: ['Zonder genoeg steun in de Kamer kan een kabinet weinig: elke wet moet door de Kamer. Winnen is dus nog niet hetzelfde als meeregeren.'],
          simpler: ['Stel dat je met vijf teams een verbouwing moet goedkeuren. Het grootste team kan niet in zijn eentje beslissen en moet eerst een paar andere teams meekrijgen.'],
          ask: ['r2'],
        },
        {
          id: 'vote',
          title: 'Van stem naar zetel',
          teach: [
            'Stemmen mag je als Nederlander van 18 jaar of ouder, normaal elke vier jaar. Je kiest één persoon op een lijst.\n\nDe zetels volgen de stemmen nauw. Je deelt alle geldige stemmen door 150, en dat getal heet de kiesdeler. Elke keer dat een partij de kiesdeler haalt, krijgt zij een zetel. De zetels die overblijven, verdeel je met een aparte rekenregel.\n\nDe volgende gewone verkiezing is op 15 mei 2030, tenzij een kabinet eerder valt.',
          ],
          why: ['Zo is de Kamer ongeveer een spiegel van de stemmen. Een partij met twee keer zoveel stemmen krijgt ongeveer twee keer zoveel zetels.'],
          simpler: ['Het is als een taart die je in 150 gelijke punten snijdt. Elke partij krijgt meer punten naarmate zij meer stemmen kreeg, ongeveer in dezelfde verhouding.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'words',
          title: 'Wie bedoelt men?',
          teach: [
            '“Den Haag” kan alles betekenen. Kort gezegd:\n\nKabinet: de ministers en staatssecretarissen. Regering: de Koning en de ministers. Coalitie: de partijen die samen regeren. Oppositie: de partijen in de Kamer die niet meedoen. Demissionair: een kabinet dat ontslag heeft gevraagd en nog even doorwerkt.',
          ],
          why: ['Wie het verschil kent, weet bij een kop meteen wie iets deed: de ministers, de Kamer of een partij.'],
          simpler: ['Denk aan een project: opdrachtgever, uitvoerend team, stuurgroep en de afdelingen erbuiten. Elk woord wijst naar andere mensen, en je wilt ze niet door elkaar halen.'],
          example: {
            kind: 'worked',
            text: 'Maandag bij de koffie zegt de plantmanager: “De regering heeft gisteren die wet weggestemd.”\n\nStap 1: wie stemt over een wet? De Kamer, niet de regering.\nStap 2: wat betekent dat hier? Een meerderheid in de Kamer was tegen.\nStap 3: wat zeg je? “Het was de Kamer die tegen stemde. Welke Kamer was het?” Dan weet je ook of er nog iets te halen valt.',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort: “Den Haag heeft besloten.” Vraag wie: de Kamer of het kabinet.',
      recall: [
        {
          q: 'Het journaal meldt dat de Tweede Kamer een debat over netcongestie houdt. Een nieuwe collega vraagt wat die Kamer doet naast wetten maken. Wat antwoord je?',
          hint: 'Kijk welke taak de Kamer naast het wetgevende heeft.',
          options: ['Zij benoemt de ministers na de verkiezing', 'Zij controleert het werk van de regering', 'Zij stuurt de ministers bij hun dagelijkse werk', 'Zij tekent wetten samen met de Koning'],
          answer: 'Zij controleert het werk van de regering',
          why: 'De Kamer maakt wetten samen met de regering en controleert of zij haar werk goed doet. Ministeries worden door ministers geleid, en de Koning en de minister tekenen de wet.',
        },
        {
          q: 'Een collega zegt aan de koffietafel: “Bij de verkiezingen kies ik de minister die ik wil.” Wat leg je hem uit?',
          hint: 'Waar staan de namen op het stembiljet voor?',
          options: ['Ministers volgen uit de partij met de meeste stemmen', 'Ministers staan bovenaan de lijst met kandidaten', 'Je kiest Kamerleden, het kabinet ontstaat pas daarna', 'De Eerste Kamer wijst de ministers na de stemming aan'],
          answer: 'Je kiest Kamerleden, het kabinet ontstaat pas daarna',
          why: 'Het kabinet wordt niet gekozen. Na de verkiezingen onderhandelen partijen over een coalitie, en daaruit komt een kabinet. Je stem bepaalt dus wie er in de Kamer zit.',
        },
        {
          q: 'Na de verkiezingen heeft de grootste partij 40 van de 150 zetels. Een collega zegt: “Dan regeert die partij nu.” Wat is jouw reactie?',
          hint: 'Reken na wat er nodig is om in de Kamer genoeg steun te krijgen.',
          options: ['Nog niet, eerst moet een kabinet steun krijgen in de Kamer', 'Ja, want de grootste partij heeft de meeste zetels', 'Nog niet, eerst moet de Eerste Kamer de uitslag toetsen', 'Ja, tot de volgende verkiezing beslist zij in haar eentje'],
          answer: 'Nog niet, eerst moet een kabinet steun krijgen in de Kamer',
          why: 'Met 40 zetels heb je geen meerderheid van 76. Partijen onderhandelen eerst over een coalitie of over steun per plan. De grootste partij zit niet vanzelf in het kabinet.',
        },
        {
          q: 'Bij een verkiezing haalt partij A ongeveer twee keer zoveel geldige stemmen als partij B. Beide halen genoeg voor een zetel. Wat verwacht je?',
          hint: 'Hoe verdeel je 150 zetels over stemmen, met de kiesdeler?',
          options: ['Partij A krijgt ook de zetels die B had moeten krijgen', 'Partij A en B krijgen ongeveer evenveel zetels', 'Partij A krijgt ongeveer vier keer zoveel zetels', 'Partij A krijgt ongeveer twee keer zoveel zetels'],
          answer: 'Partij A krijgt ongeveer twee keer zoveel zetels',
          why: 'De zetels volgen de stemmen: hoe vaker een partij de kiesdeler haalt, hoe meer zetels. De grootste partij krijgt geen extra bonus.',
        },
        {
          q: 'Een kop luidt: “Coalitie verdeeld over nieuw belastingplan.” Een collega vraagt wie er in die coalitie zitten. Wat zeg je?',
          hint: 'Denk aan wie na de verkiezingen afspraken maakten.',
          options: ['De partijen die zetels hebben in de Tweede Kamer', 'De partijen die samen het kabinet hebben gevormd', 'De ministers en de staatssecretarissen met elkaar', 'De partijen die het kabinet het hardst bekritiseren'],
          answer: 'De partijen die samen het kabinet hebben gevormd',
          why: 'De coalitie bestaat uit de partijen die samen regeren. De partijen die niet meedoen heten de oppositie, ook als zij soms voor een plan stemmen.',
        },
        {
          q: 'Een krant schrijft: “De regering wil de regels voor bedrijven veranderen.” Een collega vraagt wie dat precies zijn. Wat zeg je?',
          hint: 'Het woord ‘regering’ omvat meer dan alleen de ministers.',
          options: ['De 150 leden van de Tweede Kamer samen', 'De ministers en hun staatssecretarissen', 'De Koning samen met de ministers', 'De partijen die het kabinet steunen'],
          answer: 'De Koning samen met de ministers',
          why: 'Regering is de Koning met de ministers. De ministers en staatssecretarissen samen heten het kabinet. De Kamer en de partijen horen niet tot de regering.',
        },
      ],
      practice: [
        {
          q: 'Vier woorden uit het nieuws. Koppel elk woord aan de juiste betekenis.',
          kind: 'match',
          hint: 'Let op wie er wel en niet in het kabinet zit.',
          pairs: [
            ['Kabinet', 'Ministers en staatssecretarissen'],
            ['Regering', 'De Koning en de ministers'],
            ['Coalitie', 'Partijen die samen regeren'],
            ['Oppositie', 'Partijen in de Kamer die niet meedoen'],
          ],
          why: 'Kabinet en regering klinken hetzelfde maar niet: de Koning hoort bij de regering, de staatssecretarissen bij het kabinet. Coalitie en oppositie gaan over partijen.',
        },
        {
          q: 'Een nieuwe collega vraagt wat je wel zeker over de Tweede Kamer kunt zeggen. Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Denk aan het aantal zetels, de taken en wie er gekozen wordt.',
          options: ['Zij telt 150 gekozen leden', 'Zij controleert de regering', 'Zij maakt wetten met de regering', 'Zij kiest de ministers per stem', 'Zij bestaat uit ministers'],
          answers: ['Zij telt 150 gekozen leden', 'Zij controleert de regering', 'Zij maakt wetten met de regering'],
          why: 'De Kamer heeft 150 gekozen leden, controleert en maakt mee wetten. Ministers kiest zij niet, en ministers zijn geen Kamerleden.',
        },
        {
          q: 'Het aantal geldige stemmen wordt gedeeld door 150. Dat getal is wat een partij nodig heeft voor één volle zetel. Hoe heet het?',
          kind: 'gap',
          hint: 'Het woord zegt zelf dat het om delen van stemmen gaat.',
          text: 'Dat getal heet de ___.',
          accept: ['kiesdeler'],
          choices: ['kiesdeler', 'coalitie', 'meerderheid', 'restzetel'],
          why: 'De kiesdeler is alle geldige stemmen gedeeld door 150. Wie hem twee keer haalt, krijgt twee volle zetels. Restzetels zijn de zetels die daarna overblijven.',
        },
      ],
      situation: {
        scene: 'Maandag bij de koffie zegt de plantmanager van een klant: “De regering heeft gisteren die wet weggestemd.”',
        ask: 'Hoe corrigeer je hem vriendelijk, in drie zinnen?',
        model: 'Kort voor de zekerheid: een wet stem je niet weg als regering, dat doet de Kamer. De regering, dus de Koning en de ministers, dient voorstellen in. Weet je toevallig of het de Tweede of de Eerste Kamer was?',
        rubric: ['Zegt dat de Kamer over wetten stemt', 'Legt uit wie met regering bedoeld wordt', 'Vraagt welke Kamer het was, zonder de ander klein te maken'],
      },
      sayIt: 'Wie heeft het besloten: de Kamer of het kabinet?',
      terms: [
        { term: 'Tweede Kamer', def: 'De 150 gekozen leden die wetten maken met de regering en haar controleren.' },
        { term: 'Kabinet', def: 'De ministers en staatssecretarissen.' },
        { term: 'Regering', def: 'De Koning samen met de ministers.' },
        { term: 'Coalitie', def: 'De partijen die samen regeren.' },
        { term: 'Oppositie', def: 'De partijen in de Kamer die niet in de coalitie zitten.' },
        { term: 'Kiesdeler', def: 'Het aantal geldige stemmen gedeeld door 150, dus de prijs van één zetel.' },
      ],
    },
  ],
};

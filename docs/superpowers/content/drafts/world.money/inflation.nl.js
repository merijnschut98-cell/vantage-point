// world.money (NL), onderwerp inflation: Geld en inflatie. Vier niveaus als microlessen. Concept; cijfers met bron in README.md.
export default {
  lessons: [
    {
      id: 'world.money.money',
      gist: 'Geld is wat iedereen als betaling aanneemt, en inflatie betekent dat je met dezelfde euro gemiddeld minder kunt kopen.',
      title: 'Geld en prijzen',
      pre: [
        {
          q: 'Raad eens: in november 2026 was de inflatie in Nederland 3,4 procent. Wat deden de prijzen van eten ten opzichte van een jaar eerder?',
          hint: 'Het inflatiecijfer is één gemiddelde over heel veel soorten uitgaven. Denk ook aan gas en benzine.',
          options: ['Ze lagen ongeveer 3,4 procent hoger', 'Ze lagen flink meer dan 3,4 procent hoger', 'Ze lagen iets lager dan een jaar eerder', 'Ze lagen vrijwel gelijk aan een jaar eerder'],
          answer: 'Ze lagen iets lager dan een jaar eerder',
          why: 'Eten was volgens het CBS 1,6 procent goedkoper dan een jaar eerder. Energie en motorbrandstoffen waren juist flink duurder. Het inflatiecijfer is een gemiddelde.',
        },
      ],
      parts: [
        {
          id: 'use',
          title: 'Wat geld doet',
          teach: [
            'Bij de kassa houd je je pas voor het apparaat en de winkel is tevreden. Geld werkt omdat iedereen het aanneemt.\n\nHet doet drie dingen. Je betaalt ermee. Je vergelijkt er prijzen mee, want alles staat in euro’s. En je bewaart het om later iets te kopen. Vooral dat laatste gaat minder goed als de prijzen stijgen.',
          ],
          why: ['Zonder geld moet je iemand vinden die precies jouw spullen wil ruilen. Iets wat iedereen aanneemt, haalt dat zoekwerk weg.'],
          simpler: ['Denk aan de muntjes op een festival. Iedere bar neemt ze aan, je ziet aan de borden hoeveel iets kost, en wat je overhoudt kun je later op de dag gebruiken.'],
          ask: ['r0'],
        },
        {
          id: 'bank',
          title: 'Waar je geld staat',
          teach: [
            'Het meeste geld is geen munt of biljet, maar een getal op een bankrekening. Dat heet giraal geld.\n\nEen groot deel daarvan ontstaat als een bank leent. Krijgt je buurman een autolening, dan schrijft de bank het bedrag op zijn rekening bij. Dat geld is nieuw. Betaalt hij de lening terug, dan verdwijnt het weer. Banken kunnen dit niet onbeperkt: ze moeten buffers aanhouden.',
          ],
          why: ['De bank boekt de lening en het bedrag op de rekening tegelijk. Daardoor komt er geld bij zonder dat iemand anders het eerst hoeft in te leveren.'],
          simpler: ['Zie het als een afspraak in een schrift. De bank schrijft bij je buurman op dat hij geld heeft en ook dat hij het terug moet betalen. Is alles terugbetaald, dan worden beide regels doorgestreept.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'basket',
          title: 'Wat inflatie is',
          teach: [
            'Wordt olijfolie duur door een slechte oogst, dan is dat nog geen inflatie. Inflatie is dat prijzen over de hele linie stijgen: eten, huur, kapper, energie.\n\nStel je een grote boodschappenkar voor met alles wat je in een jaar koopt. Kostte die kar vorig jaar €100 en nu €103, dan is de inflatie 3 procent. Met dezelfde euro koop je iets minder.',
          ],
          why: ['Sommige prijzen stijgen en andere dalen tegelijk. Pas het gemiddelde over alles samen zegt iets over de waarde van je euro.'],
          whyMore: ['Uitgaven waar je veel aan kwijt bent, zoals wonen, tellen in dat gemiddelde zwaarder mee dan kleine uitgaven zoals postzegels.'],
          simpler: ['Het is als het gemiddelde cijfer op een rapport. Eén onvoldoende zegt weinig over het hele rapport. Zakken bijna alle vakken, dan is er iets aan de hand. Zo kijk je ook naar prijzen.'],
          ask: ['r2'],
        },
        {
          id: 'slower',
          title: 'Lager cijfer, toch duurder',
          teach: [
            'Daalt de inflatie van 5 naar 2 procent, dan stijgen de prijzen nog steeds, alleen langzamer. Dat heet desinflatie.\n\nDalen de prijzen echt, dan heet dat deflatie: de inflatie is dan onder nul. Een lager inflatiecijfer maakt je boodschappen dus niet goedkoper.',
          ],
          why: ['Het cijfer meet de snelheid waarmee prijzen veranderen, niet hoe hoog ze staan. Minder snel omhoog is nog steeds omhoog.'],
          simpler: ['Denk aan een auto die vaart mindert. De teller gaat omlaag, maar de auto rijdt nog vooruit en komt dus steeds verder van huis. Pas in zijn achteruit gaat hij terug.'],
          example: {
            kind: 'worked',
            text: 'Je vaste boodschappen kosten dit jaar €80.\n\nStap 1: het eerste jaar is de inflatie 5 procent. Dan betaal je €80 × 1,05 = €84.\nStap 2: het tweede jaar is de inflatie 2 procent. Dan betaal je €84 × 1,02 = €85,68.\nStap 3: vergelijk. Het inflatiecijfer ging van 5 naar 2, maar de kar werd weer duurder.\n\nBij een inflatie van min 1 procent had je in het tweede jaar minder dan €84 betaald.',
          },
          ask: ['r3', 'r4'],
        },
        {
          id: 'power',
          title: 'Koopkracht',
          teach: [
            'Wat je met je loon kunt kopen, heet je koopkracht. Die hangt af van twee dingen: hoeveel je verdient en hoe duur alles is.\n\nStijgt je loon met 3 procent terwijl prijzen met 5 procent stijgen, dan krijg je meer euro’s en kun je toch minder kopen. Vergelijk loonsverhoging dus altijd met de inflatie.',
          ],
          why: ['Je leeft van spullen en diensten, niet van het bedrag zelf. Daarom telt de verhouding tussen je loon en de prijzen.'],
          simpler: ['Stel dat je iets meer zakgeld krijgt, maar de snoepwinkel verhoogt zijn prijzen nog harder. Je hebt meer munten in je hand en komt toch met een kleiner zakje naar buiten.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort: “De inflatie daalt, dus alles wordt weer goedkoper.”',
      recall: [
        {
          q: 'Koppel elke situatie aan wat geld daar doet.',
          kind: 'match',
          hint: 'Vraag per zin: gaat het om nu afrekenen, om twee bedragen naast elkaar of om later?',
          pairs: [
            ['Je rekent je lunch af met je pas', 'Betaalmiddel'],
            ['Je legt twee offertes in euro’s naast elkaar', 'Rekeneenheid'],
            ['Je zet geld opzij voor een vakantie in de zomer', 'Spaarmiddel'],
          ],
          why: 'Afrekenen is betalen, twee offertes vergelijken kan doordat beide in euro’s staan, en opzij zetten is waarde bewaren voor later.',
        },
        {
          q: 'Je collega krijgt een lening van de bank voor een keuken. Het bedrag verschijnt op zijn rekening. Waar komt dat geld vooral vandaan?',
          hint: 'Kijk naar wat de bank op het moment van lenen zelf in haar boeken zet.',
          options: ['De bank schrijft het bij, en daarmee ontstaat nieuw geld', 'De centrale bank drukt voor die lening nieuwe biljetten', 'De bank haalt het van de spaarrekening van een andere klant', 'Het komt uit de kluis, uit de reserve aan biljetten en munten'],
          answer: 'De bank schrijft het bij, en daarmee ontstaat nieuw geld',
          why: 'Een bank hoeft niet eerst het spaargeld van iemand anders op te halen: ze boekt de lening en het saldo tegelijk. Spaargeld en buffers blijven wel nodig.',
        },
        {
          q: 'Op een feestje zegt iemand: “Koffie is een stuk duurder, dus dit is inflatie.” Wat is het beste weerwoord?',
          hint: 'Waarover gaat het woord inflatie: over welk soort prijsverandering?',
          options: ['Koffie telt niet mee, omdat het uit het buitenland komt', 'Eén prijs is nog geen inflatie, het gaat om het hele pakket', 'Het klopt, zolang de koffieprijs een jaar lang hoog blijft', 'Het klopt, want koffie koop je vaker dan andere dingen'],
          answer: 'Eén prijs is nog geen inflatie, het gaat om het hele pakket',
          why: 'Inflatie is een brede stijging. Koffie telt wel mee, ook al komt het van ver, maar het is een klein onderdeel van alle uitgaven.',
        },
        {
          q: 'De inflatie was in 2022 gemiddeld 10,0 procent en in 2023 gemiddeld 3,8 procent. Wat betekent dat voor de prijzen in 2023?',
          hint: 'Lees wat het cijfer meet: een niveau of een verandering?',
          options: ['Ze daalden met ruim zes procent ten opzichte van 2022', 'Ze kwamen weer op het niveau van vóór 2022 uit', 'Ze bleven ongeveer gelijk, omdat de piek voorbij was', 'Ze stegen verder, maar minder snel dan het jaar ervoor'],
          answer: 'Ze stegen verder, maar minder snel dan het jaar ervoor',
          why: 'Ook 3,8 procent is een stijging. Die komt bovenop de 10,0 procent van het jaar ervoor. De prijzen gingen dus niet terug.',
        },
        {
          q: 'Welke uitspraken kloppen? Kies alle juiste.',
          kind: 'all',
          hint: 'Ga per zin na of het over de hoogte van prijzen gaat of over hoe snel ze veranderen.',
          options: ['Bij deflatie dalen de prijzen gemiddeld', 'Bij een inflatie van 1 procent dalen de prijzen', 'Bij desinflatie stijgen de prijzen minder snel', 'Na een jaar met hoge inflatie gaan de prijzen vanzelf terug'],
          answers: ['Bij deflatie dalen de prijzen gemiddeld', 'Bij desinflatie stijgen de prijzen minder snel'],
          why: 'Deflatie is een daling van prijzen, desinflatie alleen een tragere stijging. Bij 1 procent inflatie stijgen prijzen nog, en hoge prijzen zakken niet vanzelf terug.',
        },
        {
          q: 'Je krijgt 2 procent loonsverhoging in een jaar met 3 procent inflatie. Je uitgavenpatroon is gemiddeld. Wat is er met je koopkracht gebeurd?',
          hint: 'Zet de twee percentages naast elkaar.',
          options: ['Die is gestegen, want je krijgt meer euro’s', 'Die is gelijk gebleven, omdat allebei omhoog gingen', 'Die is ongeveer 1 procent gedaald', 'Die is ongeveer 5 procent gedaald'],
          answer: 'Die is ongeveer 1 procent gedaald',
          why: 'Je loon stijgt minder hard dan de prijzen, dus je kunt iets minder kopen: ongeveer het verschil van 1 procent. De percentages tel je niet op.',
        },
      ],
      practice: [
        {
          q: 'Je buurman lost het laatste deel van zijn autolening af. Wat gebeurt er met dat geld?',
          hint: 'Denk aan wat er bij het afsluiten van de lening gebeurde, en draai het om.',
          options: ['De bank zet het als biljetten terug in de kluis', 'Het verdwijnt, net zoals het bij de lening ontstond', 'Het gaat als belasting naar de centrale bank', 'Het blijft als nieuw geld op de rekening van de bank staan'],
          answer: 'Het verdwijnt, net zoals het bij de lening ontstond',
          why: 'Aflossen maakt de boeking ongedaan. De bank verdient aan de rente, maar het geleende bedrag zelf bestaat daarna niet meer.',
        },
        {
          q: 'Een pakket boodschappen kost €200. Het jaar daarop is de inflatie 4 procent. Wat kost het pakket dan, als het precies meestijgt?',
          hint: 'Reken eerst uit hoeveel 4 procent van het bedrag is.',
          kind: 'num',
          number: 208,
          tolerance: 0.5,
          unit: 'euro',
          why: '4 procent van €200 is €8, dus samen €208. Het jaar daarna reken je verder vanaf dat nieuwe bedrag.',
        },
      ],
      situation: {
        scene: 'Verjaardag, een oom zegt: “Volgens het nieuws daalt de inflatie. Nou, dan kunnen de winkels de prijzen weer terugzetten.”',
        ask: 'Leg in twee of drie zinnen uit wat een dalende inflatie wel en niet betekent.',
        model: 'Een lager inflatiecijfer betekent dat de prijzen minder snel stijgen, niet dat ze dalen. Wat je vorig jaar duurder zag worden, blijft dus meestal duur. Pas bij deflatie, onder nul, gaan prijzen gemiddeld omlaag.',
        rubric: ['Je zegt dat de prijzen nog stijgen', 'Je maakt het verschil met echte prijsdaling duidelijk', 'Je doet dat zonder de ander dom te laten voelen'],
      },
      sayIt: 'Leg in twintig seconden uit waarom een dalende inflatie je boodschappen niet goedkoper maakt, met een voorbeeld van je eigen kar.',
      terms: [
        { term: 'inflatie', def: 'Een brede stijging van prijzen, zodat je met dezelfde euro minder kunt kopen.' },
        { term: 'desinflatie', def: 'De inflatie wordt lager: prijzen stijgen nog, maar minder snel.' },
        { term: 'deflatie', def: 'Een daling van het gemiddelde prijspeil, dus inflatie onder nul.' },
        { term: 'koopkracht', def: 'Wat je met je inkomen kunt kopen, gezien de prijzen.' },
        { term: 'giraal geld', def: 'Geld als tegoed op een bankrekening, niet als munt of biljet.' },
      ],
    },
  ],
};

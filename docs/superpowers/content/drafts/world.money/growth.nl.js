// world.money (NL), onderwerp growth: Groei en werk. Vier niveaus als microlessen. Concept; cijfers met bron in README-growth.md.
export default {
  lessons: [
    {
      id: 'world.money.gdp',
      gist: 'Het bbp telt wat een land in een jaar toevoegt, en pas zonder prijsstijging zie je of er echt meer is.',
      title: 'Wat het bbp meet',
      pre: [
        {
          q: 'Raad eens: in euro’s was de Nederlandse economie in 2025 ongeveer 5 procent groter dan in 2024. Hoeveel meer werd er echt geproduceerd?',
          hint: 'Denk aan wat er in dat jaar met de prijzen gebeurde.',
          options: ['Ongeveer evenveel, zo’n 5 procent meer', 'Een stuk minder, nog geen 2 procent meer', 'Nog een stuk meer, ruim 7 procent', 'Niets, de hele stijging kwam door de prijzen'],
          answer: 'Een stuk minder, nog geen 2 procent meer',
          why: 'Volgens voorlopige cijfers van het CBS ging het van ongeveer 1.115 naar 1.171 miljard euro. Na aftrek van de prijsstijging bleef 1,6 procent groei over.',
        },
      ],
      parts: [
        {
          id: 'value',
          title: 'Wat er bij komt',
          teach: [
            'Het bruto binnenlands product, het bbp, telt op wat er in een land in een jaar wordt gemaakt aan goederen en diensten.\n\nHet telt alleen wat ieder bedrijf toevoegt. Een bakker verkoopt voor €100 brood en kocht daarvoor voor €40 meel en energie in. Zijn bijdrage is €60. Wat de molenaar toevoegde, telt bij de molenaar.',
          ],
          why: ['Tel je alle verkopen bij elkaar op, dan telt het meel twee keer: bij de molenaar en nog eens in de prijs van het brood.'],
          simpler: ['Denk aan een estafette. Je telt niet bij elke loper de afstand vanaf de start, maar alleen het stuk dat hij zelf liep. Samen is dat precies de baan.'],
          ask: ['r0'],
        },
        {
          id: 'total',
          title: 'Een groot getal',
          teach: [
            'In 2025 was het Nederlandse bbp ongeveer 1.171 miljard euro. Dat is een voorlopig cijfer van het CBS.\n\nMet het bbp zet je andere bedragen op schaal. De schuld van een land noem je daarom meestal als deel van het bbp. Eind 2025 was de Nederlandse staatsschuld ongeveer 44 procent ervan.',
          ],
          why: ['Een bedrag zegt weinig zonder iets om het naast te leggen. Het bbp laat zien hoe groot de economie is die de schuld moet dragen.'],
          simpler: ['Dezelfde schuld is zwaar voor een student en licht voor een groot bedrijf. Daarom zet je hem naast wat er binnenkomt. Voor een land doet het bbp ongeveer die dienst.'],
          ask: ['r1'],
        },
        {
          id: 'real',
          title: 'Meer euro’s of meer spullen',
          teach: [
            'Stel dat een land een jaar later precies evenveel broden bakt, maar elk brood kost meer. In euro’s is de economie gegroeid, terwijl er niets extra’s is.\n\nDaarom haalt het CBS de prijsstijging eruit. Wat overblijft heet volumegroei, of reële groei. Als het nieuws zegt dat de economie groeide, gaat het om dit cijfer.',
          ],
          why: ['Een hogere prijs maakt niemand rijker in spullen. Alleen meer of betere goederen en diensten doen dat.'],
          simpler: ['Denk aan je loonstrook na een verhoging. Of je er echt op vooruit bent gegaan, zie je pas als je kijkt wat de boodschappen intussen kosten.'],
          example: {
            kind: 'worked',
            text: 'Een klant verkocht vorig jaar 1.000 pompen van €200: €200.000 omzet. Dit jaar 1.020 pompen van €210: €214.200.\n\nStap 1: in euro’s is dat ruim 7 procent meer.\nStap 2: het aantal ging van 1.000 naar 1.020, dus 2 procent meer.\nStap 3: de rest komt door de hogere prijs.\n\nDe volumegroei is die 2 procent.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'outside',
          title: 'Wat niet meetelt',
          teach: [
            'Kook je zelf, dan telt je werk niet mee. Eet je in een restaurant, dan telt het koken wel. Het bbp meet vooral wat via een markt loopt en een prijs in geld heeft.\n\nEr zijn uitzonderingen. Woon je in een eigen huis, dan telt er een soort huur mee die je aan jezelf betaalt, net als bij de inflatie.',
          ],
          why: ['Voor werk dat niemand verkoopt, is er geen prijs. Het meetellen zou vooral schatten worden.'],
          simpler: ['Stel dat twee buren elkaars tuin gaan doen en elkaar daarvoor betalen. Het bbp gaat omhoog, terwijl de tuinen er niet anders uitzien dan toen ieder zijn eigen tuin deed.'],
          ask: ['r3', 'r4'],
        },
        {
          id: 'head',
          title: 'Per persoon',
          teach: [
            'Een economie kan groeien doordat er meer mensen wonen. Daarom kijk je ook naar het bbp per inwoner: het bbp gedeeld door het aantal mensen.\n\nGroeien het bbp en de bevolking allebei met 1 procent, dan is er per persoon niets bij gekomen. En ook per persoon is het een gemiddelde: het zegt niet wie wat krijgt.',
          ],
          why: ['Een taart die groter wordt terwijl er meer mensen aan tafel komen, levert niet vanzelf een groter stuk op.'],
          simpler: ['Denk aan een team dat meer orders draait omdat er evenredig meer mensen zijn gekomen. De stapel is hoger, maar per persoon is er niets veranderd.'],
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat je hoort: “De economie groeit, dus iedereen gaat erop vooruit.”',
      recall: [
        {
          q: 'Een meubelmaker koopt hout, maakt een tafel en verkoopt die. Wat van die verkoop hoort bij zijn bijdrage aan het bbp?',
          hint: 'Bedenk dat de houtzagerij ook in de optelling zit.',
          options: ['Het hele bedrag waarvoor hij de tafel verkoopt', 'Wat hij bovenop het ingekochte hout toevoegde', 'De winst op de verkoop, na al zijn kosten', 'Het bedrag dat hij voor het hout betaalde'],
          answer: 'Wat hij bovenop het ingekochte hout toevoegde',
          why: 'Het hout telt al bij de zagerij. De toegevoegde waarde is meer dan de winst: ook zijn loon en de afschrijving van zijn zaag zitten erin.',
        },
        {
          q: 'Waarom noemt men de staatsschuld meestal als deel van het bbp?',
          hint: 'Waarmee wil je een schuld vergelijken?',
          options: ['Dan zie je hoeveel rente de staat dit jaar betaalt', 'Dan zie je welk deel van de schuld bij buitenlanders ligt', 'Dan valt de prijsstijging van dit jaar uit het cijfer weg', 'Dan zie je de schuld naast de economie die hem draagt'],
          answer: 'Dan zie je de schuld naast de economie die hem draagt',
          why: 'Een miljard is voor een klein land veel en voor een groot land weinig. Rente en geldschieters zie je in andere cijfers.',
        },
        {
          q: 'Wat maakt de volumegroei van een land hoger? Kies alle juiste.',
          kind: 'all',
          hint: 'Haal in gedachten de prijsverandering weg en kijk wat er overblijft.',
          options: ['Er rollen meer fietsen van de band tegen dezelfde prijs', 'Dezelfde fietsen worden 10 procent duurder', 'Een ziekenhuis behandelt meer patiënten', 'Benzine wordt duurder en er wordt evenveel getankt', 'Kappers knippen meer klanten voor hetzelfde bedrag'],
          answers: ['Er rollen meer fietsen van de band tegen dezelfde prijs', 'Een ziekenhuis behandelt meer patiënten', 'Kappers knippen meer klanten voor hetzelfde bedrag'],
          why: 'Volume is meer goederen en diensten. Duurdere fietsen of benzine maken het bedrag groter, maar leveren niets extra’s op.',
        },
        {
          q: 'Je vader past elke woensdag gratis op je neefje. Je zus brengt hem voortaan naar de betaalde opvang. Wat doet dat met het bbp?',
          hint: 'Vergelijk hoe de zorg voor het kind voor en na de wijziging is geregeld.',
          options: ['Het stijgt, want de zorg wordt nu een betaalde dienst', 'Niets, want het kind krijgt evenveel zorg als eerst', 'Het daalt, want je vader doet voortaan minder werk', 'Niets, want kinderopvang valt buiten de economie'],
          answer: 'Het stijgt, want de zorg wordt nu een betaalde dienst',
          why: 'De zorg zelf is niet anders, maar nu loopt ze via de markt en krijgt ze een prijs. Het werk van je vader telde niet mee.',
        },
        {
          q: 'Vul het woord in.',
          kind: 'gap',
          hint: 'Denk aan de plek waar iets een prijs krijgt.',
          text: 'Het bbp meet vooral wat via een ___ loopt.',
          accept: ['markt'],
          choices: ['markt', 'gezin', 'vereniging', 'wet'],
          why: 'Wat wordt gekocht en verkocht, heeft een prijs en laat zich tellen. Werk in huis of voor een club meestal niet.',
        },
        {
          q: 'Het bbp van een land groeit dit jaar 2 procent en het aantal inwoners 3 procent. Wat gebeurde er per inwoner?',
          hint: 'Zet de taart naast het aantal mensen aan tafel.',
          options: ['Het is ongeveer 5 procent gestegen', 'Het is ongeveer 2 procent gestegen', 'Het is ongeveer gelijk gebleven', 'Het is ongeveer 1 procent gedaald'],
          answer: 'Het is ongeveer 1 procent gedaald',
          why: 'Er kwam meer bij aan mensen dan aan productie. Het totaal is groter, maar ieder krijgt gemiddeld iets minder.',
        },
      ],
      practice: [
        {
          q: 'Een klant meldt trots 4 procent meer omzet. De prijzen van zijn producten gingen ook 4 procent omhoog. Wat gebeurde er met de productie?',
          hint: 'Splits de omzet in een aantal en een prijs.',
          options: ['Die is ongeveer 4 procent gegroeid', 'Die is ongeveer 8 procent gegroeid', 'Die is ongeveer gelijk gebleven', 'Die is ongeveer 4 procent gekrompen'],
          answer: 'Die is ongeveer gelijk gebleven',
          why: 'De hele omzetstijging komt uit de prijs. Het aantal producten bleef ongeveer gelijk, dus in volume is er geen groei.',
        },
        {
          q: 'Een manager zegt: “Onze regio heeft het hoogste bbp, dus de mensen hebben het daar het best.” Wat is de beste eerste vraag?',
          kind: 'best',
          hint: 'Wat moet je weten om van een totaal naar een mens te komen?',
          options: ['Hoeveel bedrijven staan er in die regio?', 'Is dat bbp gecorrigeerd voor de prijsstijging?', 'Hoeveel inwoners zijn er, en wie krijgt wat?', 'Welke bedrijfstak levert daar het meeste op?'],
          answer: 'Hoeveel inwoners zijn er, en wie krijgt wat?',
          close: 'Is dat bbp gecorrigeerd voor de prijsstijging?',
          why: 'Een groot totaal kan komen door veel mensen, en het gemiddelde zegt niet hoe het verdeeld is. Corrigeren voor prijzen helpt pas bij vergelijken tussen jaren.',
        },
      ],
      situation: {
        scene: 'Aan de lunchtafel zegt een collega: “Het bbp ging in euro’s 5 procent omhoog. Dan maken we dus 5 procent meer spullen.”',
        ask: 'Leg in twee of drie zinnen uit wat er mis is aan die stap.',
        model: 'Een deel van die 5 procent is prijsstijging. Pas als je die eraf haalt, zie je hoeveel er echt meer is gemaakt. Bij de Nederlandse cijfers over 2025 was dat nog geen 2 procent.',
        rubric: ['Je noemt de prijsstijging', 'Je noemt volumegroei of echt meer gemaakt', 'Je zegt het zonder de ander af te kappen'],
      },
      sayIt: 'Leg in twintig seconden uit waarom het bbp omhoog kan gaan als twee buren elkaars tuin gaan doen.',
      terms: [
        { term: 'bbp', def: 'Wat er in een land in een jaar aan waarde wordt toegevoegd met goederen en diensten.' },
        { term: 'toegevoegde waarde', def: 'De verkoop van een bedrijf min wat het bij anderen inkocht om dat te maken.' },
        { term: 'volumegroei', def: 'Groei van de economie zonder de invloed van prijsstijgingen.' },
        { term: 'bbp per inwoner', def: 'Het bbp gedeeld door het aantal inwoners.' },
      ],
    },
  ],
};

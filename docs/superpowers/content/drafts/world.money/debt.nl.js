// world.money (NL), onderwerp debt: Rente, schuld en de staat. Vier niveaus als microlessen. Concept; cijfers met bron in README-debt.md.
export default {
  lessons: [
    {
      id: 'world.money.loan',
      gist: 'Rente is de prijs van geleend geld: wie leent betaalt, wie uitleent ontvangt, en tijd maakt het verschil groot.',
      title: 'Rente en lenen',
      pre: [
        {
          q: 'Raad eens: twee mensen lenen hetzelfde bedrag, met dezelfde rente en dezelfde looptijd. De een betaalt elke maand hetzelfde totaal, de ander lost elke maand evenveel af. Wie betaalt in totaal meer rente?',
          lintOk: 'offtopic false positive: the distractors are everyday ideas about the same question',
          hint: 'Rente reken je over wat er nog openstaat. Bij wie blijft de schuld langer hoog?',
          options: ['Die met het vaste maandbedrag', 'Die met de vaste aflossing', 'Ze betalen precies evenveel', 'Dat hangt van de bank af'],
          answer: 'Die met het vaste maandbedrag',
          why: 'Bij een vast maandbedrag los je in het begin weinig af. De schuld blijft langer hoog, en over een hogere schuld betaal je meer rente. Dat heet een annuïteit.',
        },
      ],
      parts: [
        {
          id: 'price',
          title: 'De prijs van geld',
          teach: [
            'Zet je spaargeld op een rekening, dan krijg je er iets voor terug. Leen je geld, dan betaal je er iets voor. Dat is rente: de prijs van geld van iemand anders, meestal in procenten per jaar.\n\nLeen je €1.000 tegen 5 procent, dan kost een jaar lenen €50. Het geleende bedrag zelf betaal je daarbovenop terug.',
          ],
          why: ['Wie uitleent, kan het geld zelf niet gebruiken en loopt het risico dat hij het niet terugkrijgt. Rente vergoedt beide.'],
          simpler: ['Stel dat je een boormachine huurt. Je betaalt huur zolang je hem hebt en daarna geef je hem terug. Bij geld heet de huur rente.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'compound',
          title: 'De sneeuwbal',
          teach: [
            'Laat je de rente op je rekening staan, dan krijg je volgend jaar ook rente over die rente. Dat heet rente-op-rente, een sneeuwbal die bij het rollen meer sneeuw pakt.\n\nBij 5 procent per jaar is een bedrag na ongeveer veertien jaar verdubbeld. Bij een schuld waar je niets op aflost, werkt dezelfde sneeuwbal tegen je.',
          ],
          why: ['Elk jaar wordt het percentage over een groter bedrag genomen. Daardoor groeit de toename zelf ook, en dat merk je vooral na lange tijd.'],
          simpler: ['Laat je alles staan, dan krijg je volgend jaar rente over een groter bedrag, ook over de rente van vorig jaar. Zo komt er elke keer iets meer bij dan de keer ervoor.'],
          ask: ['r1'],
        },
        {
          id: 'repay',
          title: 'Aflossen',
          teach: [
            'Terugbetalen heet aflossen. Bij een annuïteit is je maandbedrag aan rente plus aflossing steeds gelijk. In het begin is dat vooral rente, later vooral aflossing.\n\nBij een lineaire lening los je elke maand evenveel af. De rente daalt dan mee, dus je maandbedrag begint hoger en wordt steeds lager.',
          ],
          why: ['Rente wordt berekend over wat er nog openstaat. Hoe eerder de schuld krimpt, hoe minder je in totaal betaalt.'],
          simpler: ['Denk aan een emmer die je leegschept. Schep je bij het begin veel, dan staat er het grootste deel van de tijd weinig water in en kost het dus minder.'],
          ask: ['r2'],
        },
        {
          id: 'mortgage',
          title: 'De hypotheek',
          teach: [
            'Een hypotheek is een lening waarbij je huis het onderpand is: betaal je niet, dan kan de bank het huis laten verkopen.\n\nJe kiest vaak een rentevaste periode, bijvoorbeeld tien jaar. Zo lang verandert je rente niet. Een deel van de rente is aftrekbaar van de belasting; bij een nieuwe hypotheek moet je dan annuïtair of lineair in 30 jaar aflossen.',
          ],
          why: ['Met een huis als zekerheid loopt de bank minder risico. Daarom is de rente vaak lager dan bij een lening zonder onderpand.'],
          whyMore: ['De rentevaste periode is een ruil: je krijgt zekerheid over je maandbedrag, en je profiteert niet als de rente daarna daalt.'],
          simpler: ['Stel dat je een vriend geld leent en zijn fiets als borg houdt. Je bent geruster dan zonder borg, en daarom vraag je minder vergoeding.'],
          ask: ['r3'],
        },
        {
          id: 'compare',
          title: 'Leningen vergelijken',
          teach: [
            'Een lage rente kan duur uitvallen door kosten. Het jaarlijks kostenpercentage, JKP, telt rente en kosten samen. Zo kun je leningen vergelijken.\n\nEen weetje voor op een feestje: de rente van DUO op studieschuld hangt aan wat de Nederlandse staat zelf betaalt om te lenen. Na je studie staat ze telkens vijf jaar vast. Wie in 35 jaar terugbetaalt, kreeg voor 2025 2,57 procent.',
          ],
          why: ['De overheid leent het geld eerst zelf, voordat ze het doorleent. Haar eigen rente is dan de basis voor wat jij betaalt.'],
          simpler: ['Twee telefoonabonnementen met dezelfde maandprijs kunnen anders uitpakken als één van de twee instapkosten vraagt. Je vergelijkt daarom het hele plaatje, niet alleen de maandprijs.'],
          example: {
            kind: 'worked',
            text: 'Je leent €2.000 en betaalt alles na een jaar in één keer terug.\n\nStap 1: aanbod A rekent 6 procent rente, zonder kosten. Dat is €120.\nStap 2: aanbod B rekent 5 procent, plus €50 kosten. Dat is €100 + €50 = €150.\nStap 3: vergelijk. B heeft de lagere rente, maar A is €30 goedkoper.',
          },
          ask: ['r4', 'r5', 'c1'],
        },
      ],
      said: 'Wat je hoort: “De rente is maar een paar procent, dus lenen kost bijna niets.”',
      recall: [
        {
          q: 'Een collega zet geld op een spaarrekening en een ander neemt een lening. Wie van de twee ontvangt rente, en waarvoor?',
          hint: 'Vraag je per persoon af wiens geld er door de ander gebruikt wordt.',
          options: ['De spaarder, omdat hij zijn geld uitleent', 'De lener, als korting op het bedrag', 'Beiden, want de bank rekent het uit', 'Geen van beiden, zolang er niets wordt afgelost'],
          answer: 'De spaarder, omdat hij zijn geld uitleent',
          why: 'Rente is de prijs van geld van een ander. De spaarder leent aan de bank en ontvangt; de lener gebruikt geld van de bank en betaalt.',
        },
        {
          q: 'Je laat €1.000 tegen 5 procent staan, en de rente blijft op de rekening. Wat krijg je het tweede jaar aan rente, vergeleken met het eerste?',
          hint: 'Over welk bedrag wordt het percentage in het tweede jaar gerekend?',
          options: ['Evenveel, want het percentage blijft gelijk', 'Iets minder, want de bank heeft al een keer betaald', 'Iets meer, want het saldo is groter geworden', 'Twee keer zoveel, want het is het tweede jaar'],
          answer: 'Iets meer, want het saldo is groter geworden',
          why: 'Na een jaar staat er €1.050. 5 procent daarvan is €52,50, iets meer dan de eerste €50.',
        },
        {
          q: 'Je neemt een lineaire lening in plaats van een annuïteit, met dezelfde rente en looptijd. Wat merk je?',
          hint: 'Bij lineair ligt het bedrag aan aflossing vast. Wat gebeurt er dan met de rente?',
          options: ['Je maandbedrag blijft gelijk, met minder totale rente', 'Je begint lager en eindigt hoger, met meer totale rente', 'Je maandbedrag stijgt jaarlijks met de prijzen mee', 'Je begint hoger en eindigt lager, met minder totale rente'],
          answer: 'Je begint hoger en eindigt lager, met minder totale rente',
          why: 'Je lost meteen veel af, dus de rente daalt elke maand. Dat vraagt wel ruimte in je budget aan het begin.',
        },
        {
          q: 'Een vriendin kiest een rentevaste periode van tien jaar. Na drie jaar daalt de rente in de markt flink. Wat geldt voor haar?',
          hint: 'Lees wat de afspraak vastlegt, en voor hoe lang.',
          options: ['De bank verlaagt haar rente vanzelf mee', 'Haar rente blijft wat ze is afgesproken', 'Ze betaalt vanaf nu geen rente meer', 'Haar schuld wordt kleiner gemaakt'],
          answer: 'Haar rente blijft wat ze is afgesproken',
          why: 'De vaste periode geeft zekerheid in beide richtingen. Eerder overstappen kan, maar dat kost vaak een vergoeding.',
        },
        {
          q: 'Aanbod A: €2.000 tegen 6 procent, zonder kosten. Aanbod B: 5 procent plus €50 kosten. Je betaalt alles na een jaar terug. Wat kies je, en waarom?',
          hint: 'Reken beide aanbiedingen om naar euro’s.',
          options: ['B, want de rente is een procentpunt lager', 'A, want die kost in totaal minder', 'B, want kosten betaal je maar een keer', 'Maakt niet uit, het scheelt niets per jaar'],
          answer: 'A, want die kost in totaal minder',
          why: 'A kost €120, B €100 plus €50 is €150. Over meer jaren kan de lagere rente van B de kosten wel terugverdienen.',
        },
        {
          q: 'Welke uitspraken over een hypotheek kloppen? Kies alle juiste.',
          kind: 'all',
          hint: 'Vraag per zin wat de bank en de lener elkaar beloven.',
          options: ['Het huis dient als onderpand voor de bank', 'De rentevaste periode houdt je rente tijdelijk gelijk', 'Een vaste rente daalt mee met de markt', 'Rente trek je af, ongeacht hoe je aflost'],
          answers: ['Het huis dient als onderpand voor de bank', 'De rentevaste periode houdt je rente tijdelijk gelijk'],
          why: 'Het huis is de zekerheid en de vaste periode houdt de rente gelijk. Voor renteaftrek gelden voorwaarden aan de manier van aflossen.',
        },
      ],
      practice: [
        {
          q: 'Je leent €2.000 tegen 6 procent per jaar en lost pas na een jaar alles af. Wat betaal je aan rente, in euro?',
          hint: 'Bereken eerst wat 1 procent van het bedrag is.',
          kind: 'num',
          number: 120,
          tolerance: 0.5,
          unit: 'euro',
          why: '1 procent van €2.000 is €20, dus 6 procent is €120. De €2.000 zelf betaal je daarbovenop terug.',
        },
        {
          q: 'Koppel elk begrip aan wat het betekent.',
          kind: 'match',
          hint: 'Vraag bij elk begrip of het over de prijs, de zekerheid of het terugbetalen gaat.',
          pairs: [
            ['Rente', 'De prijs voor geld van een ander'],
            ['Aflossen', 'Een deel van de schuld terugbetalen'],
            ['Onderpand', 'Iets waar de bank op terug kan vallen'],
            ['JKP', 'Rente en kosten samen per jaar'],
          ],
          why: 'Rente is de prijs, aflossen verkleint de schuld, onderpand is de zekerheid en het JKP maakt aanbiedingen vergelijkbaar.',
        },
      ],
      situation: {
        scene: 'Bij de lunch zegt een collega: “Ik los niets af op mijn lening, die rente is toch maar een paar procent.”',
        ask: 'Reageer in twee of drie zinnen, zonder hem de les te lezen.',
        model: 'Een paar procent klinkt klein, maar zolang je niet aflost, betaal je het elk jaar opnieuw over het hele bedrag. Komt de rente er ook nog bij, dan rolt de sneeuwbal. Heb je gekeken wat het over tien jaar kost?',
        rubric: ['Je legt uit dat rente jaarlijks terugkomt', 'Je noemt het effect van niet aflossen', 'Je stelt een open vraag in plaats van te oordelen'],
      },
      sayIt: 'Leg in twintig seconden uit waarom een lineaire lening minder rente kost, met een voorbeeld.',
      terms: [
        { term: 'rente', def: 'De prijs voor het gebruiken van geld van een ander, meestal in procenten per jaar.' },
        { term: 'aflossen', def: 'Een deel van de geleende som terugbetalen.' },
        { term: 'annuïteit', def: 'Een vast maandbedrag van rente plus aflossing.' },
        { term: 'onderpand', def: 'Iets van waarde dat de geldverstrekker mag laten verkopen als je niet betaalt.' },
        { term: 'JKP', def: 'Jaarlijks kostenpercentage: rente en kosten samen, om leningen te vergelijken.' },
      ],
    },
  ],
};

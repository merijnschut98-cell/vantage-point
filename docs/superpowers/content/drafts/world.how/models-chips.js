// Draft model cards of world.how, topic chips. At wiring: move to src/content/courses/models/world.how.js, beside those of models.js.
const L = (nl, en) => ({ nl, en });

export default {
  'world.how.web.route': {
    shape: 'steps',
    name: L('De weg van een webpagina', 'The route of a web page'),
    own: true,
    alt: L('Vier stappen onder elkaar: je telefoon, de zendmast of wifi, de kabels en de server. De pagina gaat dezelfde soort weg terug.', 'Four steps below each other: your phone, the mast or wifi, the cables and the server. The page travels back the same kind of way.'),
    draw: {
      steps: [
        { label: L('Telefoon', 'Phone'), ask: L('stuurt een verzoek', 'sends a request') },
        { label: L('Mast of wifi', 'Mast or wifi'), ask: L('vangt je signaal op', 'picks up your signal') },
        { label: L('Kabels', 'Cables'), ask: L('via je aanbieder', 'via your provider') },
        { label: L('Server', 'Server'), ask: L('stuurt de pagina terug', 'sends the page back') },
      ],
    },
    parts: [
      [L('Telefoon', 'Phone'), L('Je tikt op een link; je telefoon stuurt een verzoek.', 'You tap a link; your phone sends a request.')],
      [L('Mast of wifi', 'Mast or wifi'), L('Dit stuk is draadloos: een antenne vangt je signaal op.', 'This stretch is wireless: an antenna picks up your signal.')],
      [L('Kabels', 'Cables'), L('Meestal de langste weg, via je aanbieder.', 'Usually the longest way, via your provider.')],
      [L('Server', 'Server'), L('Bewaart de site en stuurt de pagina terug.', 'Stores the site and sends the page back.')],
    ],
    work: L('Laadt bij een klant alleen het planbord niet, terwijl mail werkt? Dan zijn de eerste stappen in orde en kijk je bij de server.', 'At a client only the planning board fails to load while email works? Then the first steps are fine and you look at the server.'),
  },
  'world.how.gps.distances': {
    shape: 'distances',
    name: L('Je plek uit drie afstanden', 'Your spot from three distances'),
    own: true,
    alt: L('Drie satellieten met elk een cirkel eromheen. De drie cirkels komen op één punt samen: jouw telefoon. Twee ervan kruisen ook op een ander punt.', 'Three satellites, each with a circle around it. The three circles meet at one point: your phone. Two of them also cross at another point.'),
    draw: {
      sats: [L('satelliet 1', 'satellite 1'), L('satelliet 2', 'satellite 2'), L('satelliet 3', 'satellite 3')],
      distance: L('afstand', 'distance'),
      also: L('met 1 en 2: ook hier mogelijk', 'with 1 and 2: here too'),
      spot: L('jouw plek', 'your spot'),
      fourth: L('een vierde zet je telefoonklok gelijk', 'a fourth sets your phone’s clock right'),
    },
    parts: [
      [L('Satelliet 1', 'Satellite 1'), L('Je bent ergens op zijn cirkel.', 'You are somewhere on its circle.')],
      [L('Satelliet 2', 'Satellite 2'), L('Met 1 en 2: ook hier mogelijk.', 'With 1 and 2: here too.')],
      [L('Satelliet 3', 'Satellite 3'), L('Zijn cirkel laat één punt over: jouw plek.', 'Its circle leaves one point: your spot.')],
      [L('Satelliet 4', 'Satellite 4'), L('Een vierde zet je telefoonklok gelijk.', 'A fourth sets your phone’s clock right.')],
      [L('In het echt', 'In reality'), L('De satellieten staan hoog boven je en de cirkels zijn bollen.', 'The satellites are high above you and the circles are spheres.')],
    ],
    work: L('Een verdwaalde vriend staat 3 kilometer van de kerk, 2 van het station en 4 van de brug. Teken drie cirkels op de kaart: waar ze samenkomen, staat hij.', 'A lost friend is 3 kilometres from the church, 2 from the station and 4 from the bridge. Draw three circles on the map: he is where they meet.'),
  },
  'world.how.chips.chain': {
    shape: 'steps',
    name: L('Van ontwerp tot product', 'From design to product'),
    own: true,
    alt: L('Vier stappen onder elkaar: ontwerpen, maken, testen en inbouwen, met bij elke stap wie het doet.', 'Four steps below each other: design, make, test and build in, each with who does it.'),
    draw: {
      steps: [
        { label: L('Ontwerpen', 'Design'), ask: L('soms zonder fabriek', 'sometimes with no factory') },
        { label: L('Maken', 'Make'), ask: L('foundry, met machines van ASML', 'foundry, with machines from ASML') },
        { label: L('Testen', 'Test'), ask: L('verpakken en nakijken', 'package and check') },
        { label: L('Inbouwen', 'Build in'), ask: L('telefoon, auto of machine', 'phone, car or machine') },
      ],
    },
    parts: [
      [L('Ontwerpen', 'Design'), L('Bedenken hoe de chip werkt, soms zonder fabriek.', 'Working out how the chip works, sometimes with no factory.')],
      [L('Maken', 'Make'), L('In een foundry, met machines van ASML en anderen.', 'At a foundry, with machines from ASML and others.')],
      [L('Testen', 'Test'), L('De chip verpakken en nakijken of hij werkt.', 'Package and check: does the chip work?')],
      [L('Inbouwen', 'Build in'), L('In een telefoon, auto of machine.', 'Into a phone, car or machine.')],
    ],
    work: L('Een machine in een fabriek wacht op één stuurkaart. Vraag welke chip erop zit en in welke stap het vastloopt.', 'A machine in a plant waits for one control board. Ask which chip is on it and at which step it is stuck.'),
  },
  'world.how.ai.nextword': {
    shape: 'stack',
    name: L('Het volgende woord voorspellen', 'Predicting the next word'),
    own: true,
    alt: L('Het begin van een zin met drie mogelijke volgende woorden, van waarschijnlijk tot onwaarschijnlijk. Het model kiest er een en begint opnieuw.', 'The start of a sentence with three possible next words, from likely to unlikely. The model picks one and starts again.'),
    draw: {
      groups: [
        { head: L('De lijn staat stil door een …', 'The line stops because of a …'), items: [L('storing: heel waarschijnlijk', 'fault: very likely'), L('tekort: ook goed mogelijk', 'shortage: quite possible'), L('eekhoorn: zelden', 'squirrel: rarely')] },
        { head: L('Het model kiest en gaat verder', 'The model picks and goes on'), items: [L('De lijn staat stil door een storing …', 'The line stops because of a fault …')] },
      ],
    },
    parts: [
      [L('Begin', 'Start'), L('De lijn staat stil door een … is wat er al staat.', 'The line stops because of a … is what is there already.')],
      [L('Kandidaten', 'Candidates'), L('Storing: heel waarschijnlijk. Tekort: ook goed mogelijk. Eekhoorn: zelden.', 'Fault: very likely. Shortage: quite possible. Squirrel: rarely.')],
      [L('Verder', 'Onwards'), L('Het model kiest en gaat verder: De lijn staat stil door een storing …', 'The model picks and goes on: The line stops because of a fault …')],
    ],
    work: L('Laat je een chatbot een verstoring beschrijven, dan vult hij een passende oorzaak in. Of die klopt, weet alleen wie ging kijken.', 'Ask a chatbot to describe a stoppage and it fills in a fitting cause. Only whoever went to look knows if it is right.'),
  },
  'world.how.ai.questions': {
    shape: 'stack',
    name: L('Vier vragen vooraf', 'Four questions beforehand'),
    own: true,
    alt: L('Vier vragen onder elkaar: wat mag erin, wie kijkt het na, wat kost het en kan een fout schade doen.', 'Four questions below each other: what may go in, who checks, what does it cost and can a mistake do harm.'),
    draw: {
      groups: [{ head: L('Voor je begint', 'Before you start'), items: [L('Wat mag erin?', 'What may go in?'), L('Wie kijkt het na?', 'Who checks it?'), L('Wat kost het?', 'What does it cost?'), L('Kan een fout schade doen?', 'Can a mistake do harm?')] }],
    },
    parts: [
      [L('Invoer', 'Input'), L('Wat mag erin? Denk aan persoonsgegevens en klantcijfers.', 'What may go in? Think of personal data and client figures.')],
      [L('Controle', 'Check'), L('Wie kijkt het na? Iemand die de bron kent.', 'Who checks it? Someone who knows the source.')],
      [L('Kosten', 'Cost'), L('Wat kost het? Abonnement plus de tijd voor nakijken.', 'What does it cost? Subscription plus time for checking.')],
      [L('Schade', 'Harm'), L('Kan een fout schade doen? Dan beslist een mens.', 'Can a mistake do harm? Then a person decides.')],
    ],
    work: L('Voor je een storingslogboek laat samenvatten, loop je de vier vragen langs: namen eruit, chef technische dienst kijkt na.', 'Before a fault log is summarised, you walk the four questions: names out, the maintenance lead checks it.'),
  },
};

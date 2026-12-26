// Model cards of world.how: the picture that belongs to an idea a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// All our own drawings; the facts behind them are in docs/superpowers/content/drafts/world.how/.
const L = (nl, en) => ({ nl, en });

export default {
  'world.how.burn.triangle': {
    shape: 'triangle',
    name: L('Branddriehoek', 'Fire triangle'),
    own: true,
    alt: L('Driehoek van drie losse zijden met een vlam in het midden: links brandstof, rechts zuurstof, onder warmte.', 'Triangle of three separate sides with a flame in the middle: fuel on the left, oxygen on the right, heat below.'),
    draw: {
      inside: L('Vuur', 'Fire'),
      sides: [L('brandstof', 'fuel'), L('zuurstof', 'oxygen'), L('warmte', 'heat')],
      under: [L('hout, gas, vet, papier', 'wood, gas, fat, paper'), L('uit de lucht', 'from the air'), L('genoeg om te branden', 'enough to burn')],
      note: L('haal één zijde weg en het vuur dooft', 'take one side away and the fire goes out'),
    },
    parts: [
      [L('Brandstof', 'Fuel'), L('Wat er brandt: hout, gas, vet, papier. Is het op, dan stopt het vuur.', 'What burns: wood, gas, fat, paper. When it runs out, the fire stops.')],
      [L('Zuurstof', 'Oxygen'), L('Komt uit de lucht. Een deksel op de pan houdt die tegen.', 'Comes from the air. A lid on the pan keeps it out.')],
      [L('Warmte', 'Heat'), L('Er moet genoeg om te branden zijn. Koelen haalt die weg.', 'There must be enough to burn. Cooling takes it away.')],
    ],
    work: L('Een kampvuur wil niet branden. Je hebt droog hout en een lucifer, maar de blokken liggen strak op elkaar. Stapel ze losser: er moet lucht tussen.', 'A campfire will not burn. You have dry wood and a match, but the logs lie tightly together. Stack them more loosely: they need air in between.'),
  },
  'world.how.convert.chain': {
    shape: 'shrink',
    name: L('Energieketen met verlies', 'Energy chain with losses'),
    own: true,
    alt: L('Balken die korter worden: 100 kWh stroom, 75 kWh waterstof, 45 kWh stroom.', 'Bars getting shorter: 100 kWh electricity, 75 kWh hydrogen, 45 kWh electricity.'),
    draw: {
      unit: L('kWh', 'kWh'),
      bars: [
        { label: L('Begin', 'Start'), value: 100 },
        { label: L('Waterstof', 'Hydrogen'), value: 75, step: L('Maken: 25% weg', 'Making: 25% lost') },
        { label: L('Terug', 'Back'), value: 45, step: L('Terug: 40% weg', 'Back: 40% lost') },
      ],
    },
    parts: [
      [L('Stroom', 'Electricity'), L('Waar je begint: 100 kWh.', 'Where you start: 100 kWh.')],
      [L('Waterstof', 'Hydrogen'), L('Na de eerste omzetting zo’n 75 kWh over.', 'After the first conversion about 75 kWh left.')],
      [L('Verlies', 'Loss'), L('Maken: 25% weg. Terug: 40% weg. Vooral als warmte.', 'Making: 25% lost. Back: 40% lost. Mostly as heat.')],
    ],
    work: L('Wil je in de winter 45 kWh stroom terug, dan stop je er in de zomer 100 kWh in. Wie stroom voor later bewaart, rekent dus vooraf met verlies.', 'If you want 45 kWh of electricity back in winter, you put in 100 kWh in summer. So whoever keeps electricity for later counts on loss beforehand.'),
  },
  'world.how.heatclaim.ladder': {
    shape: 'steps',
    name: L('Ladder van kWh tot TWh', 'Ladder from kWh to TWh'),
    own: true,
    alt: L('Vier treden, elk duizend keer de vorige: kWh, MWh, GWh, TWh, met een voorbeeld erbij.', 'Four rungs, each a thousand times the one before: kWh, MWh, GWh, TWh, with an example.'),
    draw: {
      steps: [
        { label: L('1 kWh', '1 kWh'), ask: L('2 kW waterkoker, half uur', '2 kW kettle, half an hour') },
        { label: L('1 MWh', '1 MWh'), ask: L('huishouden: 2,4 per jaar', 'household: 2.4 a year') },
        { label: L('1 GWh', '1 GWh'), ask: L('ongeveer 400 huishoudens', 'about 400 households') },
        { label: L('1 TWh', '1 TWh'), ask: L('Nederland: 119 per jaar', 'Netherlands: 119 a year') },
      ],
    },
    parts: [
      [L('1 kWh', '1 kWh'), L('Een 2 kW waterkoker, half uur aan.', 'A 2 kW kettle, half an hour on.')],
      [L('1 MWh', '1 MWh'), L('Duizend kWh. Een huishouden: 2,4 per jaar aan stroom.', 'A thousand kWh. A household: 2.4 a year of electricity.')],
      [L('1 GWh', '1 GWh'), L('Duizend MWh: ongeveer 400 huishoudens per jaar.', 'A thousand MWh: about 400 households a year.')],
      [L('1 TWh', '1 TWh'), L('Duizend GWh. Nederland: 119 per jaar aan stroom (2024).', 'A thousand GWh. Netherlands: 119 a year of electricity (2024).')],
    ],
    work: L('Een fabriek bespaart 2 GWh per jaar. Op de ladder is dat het verbruik van zo’n 800 huishoudens: veel voor een fabriek, weinig voor Nederland.', 'A factory saves 2 GWh a year. On the ladder that is what about 800 households use: a lot for a factory, little for the Netherlands.'),
  },
  // Weather.
  'world.how.sky.front': {
    shape: 'fronts',
    name: L('Een front van opzij', 'A front from the side'),
    own: true,
    alt: L('Doorsnede van een lagedrukgebied: links een steil koufront met een hoge wolk en buien, rechts een flauw warmtefront met sluierwolken en motregen.', 'Cross-section of a low: on the left a steep cold front with a tall cloud and showers, on the right a shallow warm front with thin cloud and drizzle.'),
    draw: {
      clear: L('opklaring', 'clearing'),
      high: L('sluierwolken', 'high, thin cloud'),
      cold: L('koude lucht', 'cold air'),
      warm: L('warme lucht', 'warm air'),
      coldFront: L('koufront', 'cold front'),
      warmFront: L('warmtefront', 'warm front'),
      showers: L('buien', 'showers'),
      drizzle: L('motregen', 'drizzle'),
      move: L('het weer trekt naar rechts', 'the weather moves to the right'),
    },
    parts: [
      [L('Warmtefront', 'Warm front'), L('Lichte, warme lucht glijdt langzaam over de koude lucht: sluierwolken, dan motregen.', 'Light, warm air slides slowly over the cold air: high, thin cloud, then drizzle.')],
      [L('Koufront', 'Cold front'), L('Koude lucht duwt de warme lucht steil omhoog: felle buien.', 'Cold air pushes the warm air up steeply: heavy showers.')],
      [L('Opklaring', 'Clearing'), L('Achter het koufront klaart het meestal op.', 'Behind the cold front it usually clears.')],
      [L('Let op', 'Note'), L('Een echt warmtefront is veel flauwer.', 'A real warm front is far less steep.')],
    ],
    work: L('Je tent staat rechts in de tekening, en het weer trekt naar rechts. De opklaring komt dus als laatste bij je aan.', 'Your tent stands on the right of the drawing, and the weather moves to the right. So the clearing is the last to reach you.'),
  },
  'world.how.chaos.plume': {
    shape: 'plume',
    name: L('De pluim', 'The plume'),
    own: true,
    alt: L('Grafiek van de temperatuur over twee weken: een middelste lijn met een binnenste en een buitenste band, die naar rechts steeds breder worden.', 'Graph of the temperature over two weeks: a middle line with an inner and an outer band, which get wider and wider to the right.'),
    draw: {
      y: L('temperatuur', 'temperature'),
      from: L('vandaag', 'today'),
      to: L('over twee weken', 'in two weeks'),
      narrow: L('smal is zekerder', 'narrow is more certain'),
      wide: L('breed is onzeker', 'wide is uncertain'),
      line: L('middelste uitkomst', 'middle result'),
      half: L('de helft van de uitkomsten', 'half of the results'),
      most: L('90 procent van de uitkomsten', '90 percent of the results'),
      days: [[46, 47, 48, 49, 50], [46, 50, 52, 54, 57], [35, 43, 49, 55, 63], [29, 42, 54, 65, 77], [18, 36, 51, 67, 86], [13, 34, 52, 70, 93]],
    },
    parts: [
      [L('Lijn', 'Line'), L('De middelste uitkomst van ongeveer vijftig berekeningen. Geen belofte.', 'The middle result of about fifty calculations. Not a promise.')],
      [L('Binnenste band', 'Inner band'), L('Hier ligt de helft van de uitkomsten. Bij het KNMI donker.', 'Here lies half of the results. The KNMI draws it dark.')],
      [L('Buitenste band', 'Outer band'), L('Hier ligt 90 procent van de uitkomsten. Bij het KNMI licht.', 'Here lie 90 percent of the results. The KNMI draws it light.')],
      [L('Breedte', 'Width'), L('Smal is zekerder, breed is onzeker.', 'Narrow is more certain, wide is uncertain.')],
    ],
    work: L('Vandaag plan je een klus: over twee weken de schutting verven. De band voor de temperatuur is dan breed. Koop de verf gerust, maar kies de dag later.', 'Today you plan a job: paint the fence in two weeks. The band for the temperature is wide by then. Do buy the paint, but pick the day later.'),
  },
  // The arrow of `stairs` points at the lowest step, so the note names that step.
  'world.how.forecast.codes': {
    shape: 'stairs',
    name: L('De kleurcodes van het KNMI', 'The KNMI colour codes'),
    own: true,
    alt: L('Een trap van vier treden: groen, geel, oranje en rood, met bij elke kleur wat je doet.', 'A stair of four steps: green, yellow, orange and red, each with what you do.'),
    draw: {
      note: L('minst ernstig', 'least severe'),
      steps: [
        { label: L('Groen: geen waarschuwing', 'Green: no warning') },
        { label: L('Geel: let extra op', 'Yellow: take care') },
        { label: L('Oranje: reis uitstellen', 'Orange: postpone travel') },
        { label: L('Rood: blijf binnen', 'Red: stay indoors'), on: true },
      ],
    },
    parts: [
      [L('Groen', 'Green'), L('Groen: geen waarschuwing, het minst ernstig. Elke trede hoger heeft het weer grotere gevolgen.', 'Green: no warning, the least severe. With each step up the weather has bigger consequences.')],
      [L('Geel', 'Yellow'), L('Geel: let extra op, vooral onderweg. Kans op gevaarlijk weer.', 'Yellow: take care, above all on the road. Chance of dangerous weather.')],
      [L('Oranje', 'Orange'), L('Oranje: reis uitstellen als het kan. Grote kans, grote impact.', 'Orange: postpone travel if you can. High chance, large impact.')],
      [L('Rood', 'Red'), L('Rood: blijf binnen. Weeralarm; doe wat de hulpdiensten zeggen, bel 112 bij acuut gevaar.', 'Red: stay indoors. Weather alarm; do what the emergency services say, call 112 in acute danger.')],
    ],
    work: L('Vanmorgen oranje voor gladheid. Je belt dat je thuis werkt en later komt, in plaats van toch te rijden.', 'This morning orange for slippery roads. You ring to say you work from home and come later, instead of driving anyway.'),
  },
  'world.how.climate.worlds': {
    shape: 'stack',
    name: L('Attributie: twee werelden', 'Attribution: two worlds'),
    own: true,
    alt: L('Twee kolommen naast elkaar, de wereld van nu en die zonder opwarming, en daaronder het verschil: wat de opwarming doet.', 'Two columns side by side, the world now and the one without warming, and below them the difference: what the warming does.'),
    draw: {
      split: true,
      groups: [
        { head: L('Wereld van nu', 'World now'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Zonder opwarming', 'Without warming'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Het verschil', 'The difference'), items: [L('wat de opwarming doet', 'what the warming does')] },
      ],
    },
    parts: [
      [L('Nu', 'Now'), L('Wereld van nu: hoe vaak? En hoe zwaar? Uit metingen en modellen.', 'World now: how often? And how severe? From measurements and models.')],
      [L('Zonder', 'Without'), L('Zonder opwarming: dezelfde vragen, in modellen zonder de invloed van de mens.', 'Without warming: the same questions, in models without human influence.')],
      [L('Verschil', 'Difference'), L('Het verschil laat zien wat de opwarming doet, met een marge.', 'The difference shows what the warming does, with a margin.')],
    ],
    work: L('Stel: zulke regen valt nu eens in de 50 jaar, en zonder opwarming eens in de 100 jaar. Dan maakte de opwarming die regen twee keer zo waarschijnlijk.', 'Suppose: such rain now falls once in 50 years, and without warming once in 100 years. Then the warming made it twice as likely.'),
  },
  // Lowest step first. No note: this shape points its note at the lowest step, and "usually stronger" belongs at the top.
  // It stands on the back instead.
  'world.how.claims.ladder': {
    shape: 'stairs',
    name: L('Trap van bewijs', 'Ladder of evidence'),
    own: true,
    alt: L('Trap van vier treden, van onder naar boven: een verhaal, groepen volgen, een gelote proef, meerdere proeven samen.', 'Stairs of four, from the bottom up: a story, following groups, a randomised trial, several trials together.'),
    draw: {
      steps: [
        { mark: '1', label: L('een verhaal', 'one story') },
        { mark: '2', label: L('groepen volgen', 'following groups') },
        { mark: '3', label: L('gelote proef', 'randomised trial') },
        { mark: '4', label: L('proeven samen', 'trials together') },
      ],
    },
    parts: [
      [L('Een verhaal', 'One story'), L('Eén ervaring, zonder vergelijking.', 'One experience, with no comparison.')],
      [L('Groepen volgen', 'Following groups'), L('Vergelijkt wie iets al doet met wie niet. Andere verschillen lopen mee.', 'Compares who already does something with who does not. Other differences tag along.')],
      [L('Gelote proef', 'Randomised trial'), L('Het lot verdeelt de groepen, dus andere verschillen vallen grotendeels weg.', 'Chance splits the groups, so other differences largely drop out.')],
      [L('Proeven samen', 'Trials together'), L('Systematisch gewogen. Zo goed als de proeven die erin gaan.', 'Weighed systematically. Only as good as the trials that go in.')],
    ],
    work: L('Hoe hoger op de trap, hoe sterker het bewijs meestal is. Niet altijd: een goed gevolgde groep kan een rommelige proef verslaan.', 'The higher on the stairs, the stronger the evidence usually is. Not always: a well followed group can beat a messy trial.'),
  },
  // Seen from the front, so the right half of the heart is on the left of the drawing; the card says so on both sides.
  'world.how.body.circuit': {
    shape: 'circuit',
    name: L('Dubbele bloedsomloop', 'Double circulation'),
    own: true,
    alt: L('Twee rondes die in het hart samenkomen: boven langs de longen, onder langs het lichaam. De rechterhelft krijgt zuurstofarm bloed, de linkerhelft zuurstofrijk.', 'Two rounds that meet in the heart: past the lungs above, past the body below. The right half gets oxygen-poor blood, the left half oxygen-rich blood.'),
    draw: {
      lungs: L('longen', 'lungs'),
      right: L('rechts', 'right'),
      left: L('links', 'left'),
      body: L('lichaam', 'body'),
      poor: L('zuurstofarm', 'oxygen-poor'),
      rich: L('zuurstofrijk', 'oxygen-rich'),
      note: L('links en rechts zoals bij iemand die je aankijkt', 'left and right as in someone who faces you'),
    },
    parts: [
      [L('Hart rechts', 'Heart right'), L('Krijgt zuurstofarm bloed uit het lichaam en pompt het naar de longen.', 'Gets oxygen-poor blood from the body and pumps it to the lungs.')],
      [L('Hart links', 'Heart left'), L('Krijgt zuurstofrijk bloed uit de longen en pompt het het lichaam in.', 'Gets oxygen-rich blood from the lungs and pumps it into the body.')],
      [L('Kijkrichting', 'Which side'), L('Links en rechts zoals bij iemand die je aankijkt: zijn rechts is jouw links.', 'Left and right as in someone who faces you: his right is your left.')],
    ],
    work: L('Tijdens een sprint klopt je hart vaker. Het bloed gaat deze twee rondes dan sneller rond, en je spieren krijgen meer zuurstof.', 'During a sprint your heart beats more often. The blood then goes round these two rounds faster, and your muscles get more oxygen.'),
  },
  'world.how.claims.risk': {
    shape: 'dots',
    name: L('Relatief en absoluut', 'Relative and absolute'),
    own: true,
    alt: L('Twee vakken met elk 1.000 stippen. Links zijn er 20 gevuld, een hele rij, rechts 10, een halve rij. De rest is leeg.', 'Two boxes of 1,000 dots each. On the left 20 are filled, a whole row, on the right 10, half a row. The rest is empty.'),
    draw: {
      total: 1000,
      groups: [
        { on: 20, label: L('zonder programma', 'without programme'), count: L('20 van de 1.000', '20 in 1,000') },
        { on: 10, label: L('met programma', 'with programme'), count: L('10 van de 1.000', '10 in 1,000') },
      ],
      note: L('elke stip is een speler', 'each dot is a player'),
    },
    parts: [
      [L('Stippen', 'Dots'), L('Elke stip is een speler. Een gevulde stip is een speler met een blessure.', 'Each dot is a player. A filled dot is a player with an injury.')],
      [L('Aantallen', 'Numbers'), L('Zonder programma 20 van de 1.000, met programma 10 van de 1.000.', 'Without programme 20 in 1,000, with programme 10 in 1,000.')],
      [L('Relatief', 'Relative'), L('10 is de helft van 20: de blessures halveren.', '10 is half of 20: the injuries are halved.')],
      [L('Absoluut', 'Absolute'), L('10 spelers minder op de 1.000, dus 1 op de 100.', '10 players fewer in 1,000, so 1 in 100.')],
    ],
    work: L('Lees je “halveert”? Zoek dan de gevulde stippen: hoeveel waren het er eerst, en van hoeveel?', 'Do you read “halves”? Then look for the filled dots: how many were there at first, and out of how many?'),
  },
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

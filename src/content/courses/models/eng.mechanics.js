// Model cards of eng.mechanics: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.mechanics.toughness.transition': {
    shape: 'curve',
    name: L('De taai-brosovergang', 'The ductile-to-brittle transition'),
    // Charpy proposed his test in 1901; ferritic steels give an S-shaped curve of energy against temperature.
    source: 'https://en.wikipedia.org/wiki/Charpy_impact_test',
    by: L('Gemeten met de kerfslagproef van Charpy, 1901', 'Measured with Charpy’s impact test, 1901'),
    alt: L('Een S-vormige lijn: links bij kou weinig energie, bros; in het midden een overgang; rechts bij warmte veel energie, taai.', 'An S-shaped line: little energy on the cold left, brittle; a transition in the middle; much energy on the warm right, tough.'),
    draw: {
      x: L('temperatuur', 'temperature'), y: L('kerfslagwaarde (J)', 'impact energy (J)'),
      zones: [{ to: 32, label: L('bros', 'brittle') }, { to: 68, label: L('overgang', 'transition') }, { to: 100, label: L('taai', 'tough') }],
      line: [[0, 8], [18, 9], [34, 16], [50, 48], [66, 80], [82, 87], [100, 88]],
    },
    parts: [
      P('Taai', 'Tough', 'Warm genoeg is de kerfslagwaarde (J) hoog. Het staal vervormt eerst en breekt vezelig.', 'Warm enough, the impact energy (J) is high. The steel deforms first and breaks fibrous.'),
      P('Overgang', 'Transition', 'In deze strook zakt de waarde snel als het kouder wordt. Elk staal heeft zijn eigen strook.', 'In this strip the value drops fast as it gets colder. Every steel has its own strip.'),
      P('Bros', 'Brittle', 'Koud breekt het als glas, met weinig energie en zonder waarschuwing.', 'Cold, it breaks like glass, with little energy and no warning.'),
    ],
    work: L('Aan een kraan buiten hangt een haak van gewoon staal. Vraag de engineer bij welke temperatuur dat staal getest is en hoe koud het daar kan worden.', 'An ordinary steel hook hangs on an outdoor crane. Ask the engineer at which temperature that steel was tested and how cold it can get there.'),
  },

  'eng.mechanics.snlife.miner': {
    shape: 'damage',
    name: L('De regel van Miner', 'Miner’s rule'),
    // Palmgren proposed it in 1924, Miner made it a design tool in 1945.
    source: 'https://en.wikipedia.org/wiki/Fatigue_(material)',
    by: L('Palmgren, 1924; bekend door Miner, 1945', 'Palmgren, 1924; made known by Miner, 1945'),
    alt: L('Een glas met drie lagen schade: zware starts 0,2, volle last 0,3 en licht draaien 0,1. Samen 0,6, onder de streep bij D = 1.', 'A glass with three layers of damage: heavy starts 0.2, full load 0.3 and light running 0.1. Together 0.6, under the line at D = 1.'),
    draw: {
      levels: [
        { name: L('zware starts', 'heavy starts'), n: 20000, breaks: 100000 },
        { name: L('volle last', 'full load'), n: 150000, breaks: 500000 },
        { name: L('licht draaien', 'light running'), n: 1000000, breaks: 10000000 },
      ],
      full: L('D = 1: breuk verwacht', 'D = 1: failure predicted'), total: L('samen', 'total'),
    },
    parts: [
      P('Een laag', 'A layer', 'Deel het aantal wisselingen dat de soort had door het aantal tot breuk. Dat is zijn deel.', 'Divide the cycles this kind of load had by the cycles to failure. That is its share.'),
      P('Optellen', 'Adding up', 'De delen gaan bij elkaar in één glas. Met de volgorde van de lasten rekent de regel niet.', 'The shares go into one glass as a total. The rule ignores the order of loads.'),
      P('Vol', 'Full', 'D = 1: breuk verwacht. Het is een grove regel, dus echte delen breken soms veel eerder.', 'D = 1: failure predicted. It is a rough rule, so real parts sometimes break much earlier.'),
    ],
    work: L('Licht draaien heeft de meeste wisselingen, maar volle last en zware starts kosten hier veel meer. Vraag of de lastgegevens gemeten zijn of aangenomen.', 'Light running has the most cycles, but full load and heavy starts cost far more here. Ask whether the load data was measured or assumed.'),
  },

  'eng.mechanics.designation.usage': {
    shape: 'namecut',
    name: L('S355J2+N in stukken', 'S355J2+N in pieces'),
    // EN 10027-1: S for structural steel, the minimum yield strength, J2 = 27 J at -20 °C, +N the delivery condition.
    source: 'https://en.wikipedia.org/wiki/Steel_grades',
    by: L('Zo bouwt EN 10027-1 een staalnaam op', 'This is how EN 10027-1 builds a steel name'),
    alt: L('De naam S355J2+N in vier stukken: constructiestaal, vloeigrens, kerfslag en leveringstoestand.', 'The name S355J2+N in four pieces: structural steel, yield strength, impact test and delivery condition.'),
    draw: {
      name: 'S355J2+N',
      pieces: [
        { text: 'S', name: L('constructiestaal', 'structural steel'), note: L('voor bouwen', 'for building things') },
        { text: '355', name: L('vloeigrens', 'yield strength'), note: L('minstens 355 MPa, tot 16 mm dik', 'at least 355 MPa, up to 16 mm thick') },
        { text: 'J2', name: L('kerfslag', 'impact test'), note: L('27 J bij −20 °C', '27 J at −20 °C') },
        { text: '+N', name: L('leveringstoestand', 'delivery condition'), note: L('normaalgegloeid', 'normalised') },
      ],
    },
    parts: [
      P('S', 'S', 'De letter zegt waarvoor het staal is, hier voor bouwen: balken en frames.', 'The letter says what the steel is for, here for building things: beams and frames.'),
      P('355', '355', 'Het is minstens 355 MPa, tot 16 mm dik. Tot die spanning veert het staal terug.', 'It is at least 355 MPa, up to 16 mm thick. Below it, the steel springs back.'),
      P('J2', 'J2', 'Een proefstaafje moet 27 J bij −20 °C opnemen voordat het breekt.', 'A test bar must absorb 27 J at −20 °C before it breaks.'),
      P('+N', '+N', 'Normaalgegloeid: opnieuw verwarmd en rustig afgekoeld. Zo wordt de structuur gelijkmatiger.', 'Normalised: reheated and cooled gently. That makes the structure more even.'),
    ],
    work: L('Een order zegt alleen S355 voor plaat van 30 mm. Vraag welke kwaliteitsklasse erbij hoort. Bij die dikte is het minimum 345 MPa.', 'An order says only S355 for 30 mm plate. Ask which quality grade goes with it. At that thickness the minimum is 345 MPa.'),
  },
};

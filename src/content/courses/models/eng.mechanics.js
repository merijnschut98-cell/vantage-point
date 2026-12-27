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
      P('Overgang', 'Transition', 'In deze strook zakt de waarde snel als het kouder wordt. Elk gewoon staal heeft zijn eigen strook.', 'In this strip the value drops fast as it gets colder. Every ordinary steel has its own strip.'),
      P('Bros', 'Brittle', 'Koud breekt het als glas, met weinig energie en zonder waarschuwing.', 'Cold, it breaks like glass, with little energy and no warning.'),
    ],
    work: L('Een balk van gewoon staal draagt buiten een takel. Vraag de engineer bij welke temperatuur dat staal getest is en hoe koud het daar wordt. J0 is bijvoorbeeld getest bij 0 °C.', 'A beam of ordinary steel carries a hoist outdoors. Ask the engineer at which temperature that steel was tested and how cold it gets there. J0, for example, was tested at 0 °C.'),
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
      P('Een laag', 'A layer', 'Elke laag is één soort last. Deel het aantal wisselingen door het aantal tot breuk.', 'Each layer is one kind of load. Divide its number of cycles by the cycles to failure.'),
      P('Optellen', 'Adding up', 'De lagen samen zijn D, de schade tot nu toe. De regel let niet op de volgorde.', 'The total D is the damage so far. The rule ignores the order of the loads.'),
      P('Vol', 'Full', 'D = 1: breuk verwacht. De regel is grof, dus echte delen breken soms veel eerder.', 'D = 1: failure predicted. The rule is rough, so real parts sometimes break much earlier.'),
    ],
    work: L('Zware starts, volle last en licht draaien geven hier samen 0,6. Vraag de engineer hoe vaak de zware starts echt voorkomen. Is dat twee keer zo vaak, dan staat het glas op 0,8.', 'Heavy starts, full load and light running give 0.6 here. Ask the engineer how often the heavy starts really happen. If that is twice as often, the glass stands at 0.8.'),
  },

  'eng.mechanics.designation.usage': {
    shape: 'namecut',
    name: L('S355J2+N in stukken', 'S355J2+N in pieces'),
    // A mill’s page for this steel to EN 10025-2: 355 MPa to 16 mm, 345 MPa to 40 mm, 27 J at -20 °C, delivered normalised or normalised rolled.
    source: 'https://www.ssab.com/en/brands-and-products/ssab-multisteel/product-offer/ssab-multisteel-sn',
    by: L('Zo bouwt EN 10027-1 een staalnaam op', 'This is how EN 10027-1 builds a steel name'),
    alt: L('De naam S355J2+N in vier stukken: constructiestaal, vloeigrens, kerfslag en leveringstoestand.', 'The name S355J2+N in four pieces: structural steel, yield strength, impact test and delivery condition.'),
    draw: {
      name: 'S355J2+N',
      pieces: [
        { text: 'S', name: L('constructiestaal', 'structural steel'), note: L('voor delen die dragen', 'for parts that carry a load') },
        { text: '355', name: L('vloeigrens', 'yield strength'), note: L('minstens 355 MPa, tot 16 mm dik', 'at least 355 MPa, up to 16 mm thick') },
        { text: 'J2', name: L('kerfslag', 'impact test'), note: L('minstens 27 J bij −20 °C', 'at least 27 J at −20 °C') },
        { text: '+N', name: L('leveringstoestand', 'delivery condition'), note: L('normaalgegloeid', 'normalised') },
      ],
    },
    parts: [
      P('S', 'S', 'Constructiestaal: staal voor delen die dragen, zoals balken.', 'Structural steel: steel for parts that carry a load, such as beams.'),
      P('355', '355', 'De vloeigrens: minstens 355 MPa, tot 16 mm dik. Blijft de spanning eronder, dan veert het staal terug.', 'The yield strength: at least 355 MPa, up to 16 mm thick. Below it, the steel springs back.'),
      P('J2', 'J2', 'Een proefstaafje met een kerf neemt minstens 27 J bij −20 °C op als het breekt.', 'A notched test bar absorbs at least 27 J at −20 °C when it breaks.'),
      P('+N', '+N', 'Normaalgegloeid: opnieuw verwarmd en rustig afgekoeld, of zo gewalst dat het effect gelijk is.', 'Normalised: reheated and cooled gently, or rolled in such a way that the effect is the same.'),
    ],
    work: L('Een order zegt alleen S355 voor plaat van 30 mm. Vraag naar de kwaliteitsklasse. Bij die dikte is de vloeigrens minstens 345 MPa, niet 355.', 'An order says only S355 for 30 mm plate. Ask which quality grade goes with it. At that thickness the yield strength is at least 345 MPa, not 355.'),
  },
};

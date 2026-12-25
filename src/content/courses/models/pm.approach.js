// Model cards of pm.approach: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The five steps and their order: https://en.wikipedia.org/wiki/DMAIC. "Define came later": also https://www.isixsigma.com/getting-started/what-six-sigma/ (MAIC, 1986).
  'pm.approach.route.phases': {
    shape: 'steps',
    name: L('DMAIC', 'DMAIC'),
    by: L('Uit Six Sigma: Bill Smith en Mikel Harry, Motorola, vanaf 1986. Define kwam er later bij.', 'From Six Sigma: Bill Smith and Mikel Harry, Motorola, from 1986. Define was added later.'),
    source: 'https://sixsigmastudyguide.com/dmaic/',
    alt: L('Vijf pijlen onder elkaar, elk met een vraag: Define, Measure, Analyse, Improve, Control.', 'Five arrows below each other, each with a question: Define, Measure, Analyse, Improve, Control.'),
    draw: {
      steps: [
        { label: L('Define', 'Define'), ask: L('Wat is het probleem?', 'What is the problem?') },
        { label: L('Measure', 'Measure'), ask: L('Hoe loopt het nu, in getallen?', 'How does it run now, in numbers?') },
        { label: L('Analyse', 'Analyse'), ask: L('Waar zit het verlies, en waarom?', 'Where is the loss, and why?') },
        { label: L('Improve', 'Improve'), ask: L('Welke oplossing werkt?', 'Which solution works?') },
        { label: L('Control', 'Control'), ask: L('Blijft het zo?', 'Does it stay that way?') },
      ],
    },
    parts: [
      [L('Define', 'Define'), L('Leg probleem en doel samen vast.', 'Agree on the problem and the goal.')],
      [L('Measure', 'Measure'), L('Meet voordat je iets verandert.', 'Measure before you change anything.')],
      [L('Analyse', 'Analyse'), L('Zoek waar het verlies ontstaat.', 'Find where the loss arises.')],
      [L('Improve', 'Improve'), L('Probeer een oplossing klein uit.', 'Try a solution on a small scale.')],
      [L('Control', 'Control'), L('Draag het over en blijf meten.', 'Hand it over and keep measuring.')],
    ],
    work: L('Een directeur zegt: “Zorg dat de werkvoorbereiding sneller wordt.” Je begint niet met een oplossing, maar bij de eerste pijl: wat gaat er mis, en hoeveel beter moet het?', 'A director says: “Make the job preparation faster.” You do not start with a solution, but at the first arrow: what goes wrong, and how much better must it get?'),
  },
  // Our own drawing, from the four families of this lesson. The two axes are our reading of it, not a known matrix. Left does not say "only for new things": the example of this lesson uses all four on existing work.
  'pm.approach.families.example': {
    shape: 'quad',
    name: L('Vier methodefamilies', 'Four method families'),
    own: true,
    by: L('Eigen tekening. Vaak worden families gemengd: dat heet hybride.', 'Our own drawing. Families are often mixed: that is called hybrid.'),
    alt: L('Vier vakken. Boven eerst uitzoeken: voorspellend en DMAIC. Onder korte rondes en kleine experimenten: agile en Lean. Rechts: gemaakt voor bestaand werk.', 'Four boxes. Top, find out first: predictive and DMAIC. Bottom, short rounds and small experiments: agile and Lean. Right: made for existing work.'),
    draw: {
      y: L('eerst uitzoeken, dan doen', 'find out first, then do'),
      x: L('gemaakt voor bestaand werk', 'made for existing work'),
      cells: [
        L('Voorspellend: eerst plannen', 'Predictive: plan first'),
        L('DMAIC: eerst meten', 'DMAIC: measure first'),
        L('Agile: korte rondes', 'Agile: short rounds'),
        L('Lean: kleine experimenten', 'Lean: small experiments'),
      ],
    },
    parts: [
      [L('Voorspellend: eerst plannen', 'Predictive: plan first'), L('Boven: eerst uitzoeken, dan doen. Waterfall, PRINCE2, stage-gate.', 'Top: find out first, then do. Waterfall, PRINCE2, stage-gate.')],
      [L('Agile: korte rondes', 'Agile: short rounds'), L('Scrum, Kanban, SAFe. Links kan bijna alles, ook bestaand werk.', 'Scrum, Kanban, SAFe. The left side fits almost anything, existing work too.')],
      [L('Lean: kleine experimenten', 'Lean: small experiments'), L('Wie het werk doet, verbetert het: PDCA, A3, kaizenevent.', 'Those who do the work improve it: PDCA, A3, kaizen event.')],
      [L('DMAIC: eerst meten', 'DMAIC: measure first'), L('Rechts, net als Lean: gemaakt voor bestaand werk. Vijf fasen, ook zonder Six Sigma.', 'Right, like Lean: made for existing work. Five phases, also without Six Sigma.')],
    ],
    work: L('Een verpakkingsfabriek wil minder afkeur op de sealmachine. De oorzaak is onbekend. Jij stelt DMAIC voor: eerst vier weken meten, dan pas iets aanpassen.', 'A packaging factory wants less scrap on its sealing machine. The cause is unknown. You propose DMAIC: first measure for four weeks, only then change something.'),
  },

  // Our own drawing: the principle of proportionality of this lesson, with its two example projects.
  'pm.approach.tailor.size': {
    shape: 'curve',
    name: L('Route op maat', 'A route that fits'),
    own: true,
    by: L('Eigen tekening van het principe in deze les', 'Our own drawing of the principle in this lesson'),
    alt: L('Stijgende lijn: hoe groter de omvang en het risico, hoe meer route. Links een klein project met één pagina, rechts een groot project met elke fase op papier.', 'Rising line: the bigger the size and risk, the more route. Left a small project with one page, right a large one with every phase on paper.'),
    draw: {
      y: L('hoeveel route', 'how much route'),
      x: L('omvang en risico', 'size and risk'),
      line: [
        [0, 10],
        [25, 20],
        [50, 42],
        [75, 70],
        [100, 90],
      ],
      zones: [
        { to: 50, label: L('klein: één pagina', 'small: one page') },
        { to: 100, label: L('groot: elke fase op papier', 'large: every phase on paper') },
      ],
    },
    parts: [
      [L('Omvang en risico', 'Size and risk'), L('Daar groeit de route mee. Dat heet proportionaliteit.', 'The route grows with them. That is called proportionality.')],
      [L('Klein: één pagina', 'Small: one page'), L('Hoeveel route? Een klus van twee weken heeft genoeg aan één pagina.', 'How much route? One page is enough for a two-week job.')],
      [L('Groot: elke fase op papier', 'Large: every phase on paper'), L('Elk faseproduct en een besluitmoment tussen de fasen.', 'Every phase product and a decision point between the phases.')],
      [L('Naast de lijn', 'Off the line'), L('Te veel route maakt mensen cynisch. Te weinig laat besluiten onzichtbaar worden.', 'Too much route makes people cynical. Too little makes decisions invisible.')],
    ],
    work: L('In een metaalfabriek wil de ploegleider een gereedschapsbord verplaatsen: één pagina. Verhuist de hele zaagafdeling, met aannemer en leveranciers, dan schrijf je elke fase uit.', 'In a metal factory the shift lead wants to move a tool board: one page. If the whole sawing department moves, with contractor and suppliers, you write out every phase.'),
  },
};

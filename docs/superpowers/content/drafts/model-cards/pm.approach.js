// Model cards of pm.approach, draft. Sources opened on 24 December 2026.
const L = (nl, en) => ({ nl, en });

export default {
  // The five steps and their order: https://en.wikipedia.org/wiki/DMAIC. "Define came later": also https://www.isixsigma.com/getting-started/what-six-sigma/ (MAIC, 1986).
  'pm.approach.route.phases': {
    shape: 'steps',
    name: L('DMAIC', 'DMAIC'),
    by: L('Uit Six Sigma: Bill Smith en Mikel Harry, Motorola, vanaf 1986. Define kwam er later bij.', 'From Six Sigma: Bill Smith and Mikel Harry, Motorola, from 1986. Define was added later.'),
    source: 'https://sixsigmastudyguide.com/dmaic/',
    alt: L('Vijf pijlen onder elkaar, elk met een vraag: Define, Measure, Analyse, Improve, Control.', 'Five arrows below each other, each with a question: Define, Measure, Analyse, Improve, Control.'),
    altBare: L('Vijf pijlen onder elkaar, elk met een vraag. De namen van de fasen ontbreken.', 'Five arrows below each other, each with a question. The names of the phases are missing.'),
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
};

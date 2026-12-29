// Model cards of perf.kpis, draft. Source opened on 24 December 2026. The KPI tree is one of the six in the prototype.
const L = (nl, en) => ({ nl, en });

export default {
  // The four questions were read in the 1992 article itself. The cross with something in the middle is the usual later form.
  'perf.kpis.steer.views': {
    shape: 'cross',
    name: L('Balanced scorecard', 'Balanced scorecard'),
    by: L('Naar Kaplan en Norton, 1992. Leren en groeien heette toen “innovatie en leren”.', 'After Kaplan and Norton, 1992. Learning and growth was then “innovation and learning”.'),
    source: 'https://steinbeis-bi.de/images/artikel/hbr_1992.pdf',
    alt: L('Visie en strategie in het midden, met vier invalshoeken eromheen: financieel, klant, interne processen, leren en groeien.', 'Vision and strategy in the middle, with four views around it: financial, customer, internal processes, learning and growth.'),
    altBare: L('Een cirkel in het midden met vier vakken eromheen, zonder namen.', 'A circle in the middle with four boxes around it, without names.'),
    draw: {
      middle: L('visie en strategie', 'vision and strategy'),
      top: L('Financieel', 'Financial'), left: L('Klant', 'Customer'), right: L('Interne processen', 'Internal processes'), bottom: L('Leren en groeien', 'Learning and growth'),
    },
    parts: [
      [L('Visie en strategie', 'Vision and strategy'), L('Het doel, zoals betrouwbaar leveren.', 'The goal, such as reliable delivery.')],
      [L('Klant', 'Customer'), L('Hoe zien klanten ons? (leverbetrouwbaarheid)', 'How do customers see us? (delivery reliability)')],
      [L('Interne processen', 'Internal processes'), L('Waarin moeten we uitblinken? (uitval)', 'What must we excel at? (scrap)')],
      [L('Leren en groeien', 'Learning and growth'), L('Kunnen we blijven verbeteren? (operators die zelf omstellen)', 'Can we keep improving? (operators who can change over)')],
      [L('Financieel', 'Financial'), L('Hoe zien aandeelhouders ons? (marge per order)', 'How do shareholders see us? (margin per order)')],
    ],
    work: L('Leg de cijfers van het maandoverleg naast de vier vakken. Welk vak blijft leeg?', 'Lay the numbers of the monthly meeting next to the four boxes. Which box stays empty?'),
  },
};

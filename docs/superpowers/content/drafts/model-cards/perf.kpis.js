// Model cards of perf.kpis, draft. Source opened on 24 December 2026. The KPI tree is one of the six in the prototype.
const L = (nl, en) => ({ nl, en });

export default {
  // The four questions were read in the 1992 article itself. The cross with something in the middle is the usual later form.
  'perf.kpis.steer.views': {
    shape: 'cross',
    name: L('Balanced scorecard', 'Balanced scorecard'),
    by: L('Naar Robert Kaplan en David Norton, 1992', 'After Robert Kaplan and David Norton, 1992'),
    source: 'https://steinbeis-bi.de/images/artikel/hbr_1992.pdf',
    alt: L('Het doel in het midden, met vier invalshoeken eromheen: financieel, klant, interne processen, leren en groeien.', 'The goal in the middle, with four views around it: financial, customer, internal processes, learning and growth.'),
    altBare: L('Een cirkel in het midden met vier vakken eromheen, zonder namen.', 'A circle in the middle with four boxes around it, without names.'),
    draw: {
      middle: L('doel', 'goal'),
      top: L('Financieel', 'Financial'), left: L('Klant', 'Customer'), right: L('Interne processen', 'Internal processes'), bottom: L('Leren en groeien', 'Learning and growth'),
    },
    parts: [
      [L('Klant', 'Customer'), L('Hoe zien klanten ons? Bijvoorbeeld: leverbetrouwbaarheid.', 'How do customers see us? For example: delivery reliability.')],
      [L('Interne processen', 'Internal processes'), L('Waarin moeten we uitblinken? Bijvoorbeeld: uitval in de perslijn.', 'What must we excel at? For example: scrap on the press line.')],
      [L('Leren en groeien', 'Learning and growth'), L('Kunnen we blijven verbeteren? Bijvoorbeeld: operators die zelf kunnen omstellen.', 'Can we keep improving? For example: operators who can change over on their own.')],
      [L('Financieel', 'Financial'), L('Hoe zien aandeelhouders ons? Bijvoorbeeld: marge per order.', 'How do shareholders see us? For example: margin per order.')],
    ],
    work: L('Een onderdelenfabrikant heeft als doel: betrouwbaar leveren. Leg de cijfers van het maandoverleg naast de vier vakken. Onder welk vak staat nog niets?', 'A parts manufacturer has one goal: deliver reliably. Lay the numbers of the monthly meeting next to the four boxes. Which box has nothing under it yet?'),
  },
};

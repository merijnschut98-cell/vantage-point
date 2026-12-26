// perf.kpis pictures for the Basis lesson pm.perform.kpis (K1), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
// Moved here from pictures.tree.js (Merijn, 21 Dec: the balanced scorecard stays in the Basis lesson). Pictures of the reworked old lessons need a final id when the lesson is split into micro parts.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.perform.kpis, new part "four views": one goal with the four perspectives, one example number each
  'pm.perform.kpis.four': {
    kind: 'tree',
    root: {
      label: L('delivering reliably', 'betrouwbaar leveren'),
      children: [
        { label: L('financial', 'financieel'), children: [{ label: L('margin per order', 'marge per order') }] },
        { label: L('customer', 'klant'), children: [{ label: L('delivery reliability against the requested date', 'leverbetrouwbaarheid tegen de gevraagde datum') }] },
        { label: L('internal processes', 'interne processen'), children: [{ label: L('scrap on the press line', 'uitval in de perslijn') }] },
        { label: L('learning and growth', 'leren en groeien'), children: [{ label: L('the share of operators who can change over on their own', 'het aandeel operators dat zelfstandig kan omstellen') }] },
      ],
    },
  },
};

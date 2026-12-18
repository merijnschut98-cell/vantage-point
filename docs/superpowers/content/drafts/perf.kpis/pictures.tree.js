// perf.kpis pictures for topic tree (K3), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.kpis.drivers, part read: a three-level driver tree for the lead time of a new connection (no numbers)
  'perf.kpis.drivers.tree': {
    kind: 'tree',
    root: {
      label: L('lead time of a new connection', 'doorlooptijd van een nieuwe aansluiting'),
      children: [
        { label: L('preparation', 'voorbereiding'), children: [{ label: L('intake', 'intake') }, { label: L('design and permits', 'ontwerp en vergunningen') }] },
        { label: L('waiting for a crew', 'wachten op een ploeg'), children: [{ label: L('too few crews', 'te weinig ploegen') }, { label: L('jobs that are not ready to start', 'klussen die niet klaar zijn voor de start') }] },
        { label: L('execution', 'uitvoeren'), children: [{ label: L('the job itself', 'de klus zelf') }, { label: L('fitting the meter', 'meter plaatsen') }] },
      ],
    },
  },
  // perf.kpis.scorecard, part four: one goal with the four perspectives, one example number each
  'perf.kpis.scorecard.four': {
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

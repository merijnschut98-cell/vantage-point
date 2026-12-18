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
};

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
  // perf.kpis.shape, part depth: unequal depth, only the biggest branch (finding the cause) is split further
  'perf.kpis.shape.depth': {
    kind: 'tree',
    root: {
      label: L('duration of a power outage', 'duur van een stroomstoring'),
      children: [
        { label: L('detecting the fault', 'de storing ontdekken') },
        { label: L('travel', 'reistijd') },
        {
          label: L('finding the cause', 'de oorzaak vinden'),
          children: [
            { label: L('information from the control room', 'informatie uit de verkeersleiding') },
            { label: L('remote diagnosis', 'diagnose op afstand') },
            { label: L('the crew on site', 'de ploeg ter plaatse') },
          ],
        },
        { label: L('repair', 'herstel') },
        { label: L('switching back', 'terugschakelen') },
      ],
    },
  },
};

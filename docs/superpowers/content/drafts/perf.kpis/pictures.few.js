// Draft pictures for perf.kpis topic K1 (not registered; belongs in src/content/courses/pictures/perf.kpis.js later).
// Drawn by src/ui/picture.js; every label occurs in the lesson text of its lesson.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.kpis.basket.levels: one director number above three team sets
  'perf.kpis.basket.levels': {
    kind: 'tree',
    root: {
      label: L('customer minutes lost', 'verloren klantminuten'),
      children: [
        { label: L('outage crew', 'storingsploeg'), children: [
          { label: L('time to the first technician on site', 'tijd tot de eerste monteur ter plaatse') },
          { label: L('repeat outages within thirty days', 'herhaalstoringen binnen dertig dagen') },
        ] },
        { label: L('planning', 'planning'), children: [
          { label: L('jobs done on the planned day', 'afspraken uitgevoerd op de geplande dag') },
        ] },
        { label: L('maintenance crew', 'onderhoudsploeg'), children: [
          { label: L('preventive maintenance on time', 'preventief onderhoud op tijd') },
        ] },
      ],
    },
  },
};

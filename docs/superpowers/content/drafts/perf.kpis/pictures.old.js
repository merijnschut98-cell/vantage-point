// perf.kpis pictures for the four reworked old lessons, DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
import basis from './pictures.basis.js';

const L = (en, nl) => ({ en, nl });

export default {
  // perf.kpis.steer, part views: the picture of pictures.basis.js under the new lesson id
  'perf.kpis.steer.four': basis['pm.perform.kpis.four'],
  // perf.kpis.tree, part factors: the calculation tree of the press line, with the owner of each factor
  'perf.kpis.tree.press': {
    kind: 'tree',
    root: {
      label: L('weekly good output of a press line', 'goede output van een perslijn per week'),
      children: [
        { label: L('available hours', 'beschikbare uren'), children: [{ label: L('owner: planning', 'eigenaar: planning') }] },
        { label: L('share of those hours running', 'aandeel van die uren dat hij draait'), children: [{ label: L('owner: maintenance', 'eigenaar: onderhoud') }] },
        { label: L('parts per running hour', 'stuks per draaiuur'), children: [{ label: L('owner: engineering', 'eigenaar: engineering') }] },
        { label: L('share of good parts', 'aandeel goede stuks'), children: [{ label: L('owner: quality', 'eigenaar: kwaliteit') }] },
      ],
    },
  },
  // perf.kpis.kpicard, part card: a filled-in KPI card
  'perf.kpis.kpicard.card': {
    kind: 'table',
    head: [L('field', 'veld'), L('filled in', 'ingevuld')],
    rows: [
      [L('name and decision', 'naam en besluit'), L('on-time delivery: must planning step in?', 'leverbetrouwbaarheid: moet de planning ingrijpen?')],
      [L('formula', 'formule'), L('order lines complete and on time, divided by all order lines that were due', 'orderregels volledig op tijd, gedeeld door alle orderregels die geleverd moesten worden')],
      [L('included', 'telt mee'), L('customer order lines, against the first confirmed date', 'klantorderregels, tegen de eerst bevestigde datum')],
      [L('excluded', 'telt niet mee'), L('internal orders', 'interne orders')],
      [L('source', 'bron'), L('the ERP system', 'het ERP-systeem')],
      [L('frequency', 'frequentie'), L('every week', 'elke week')],
      [L('owner', 'eigenaar'), L('the planning lead', 'de planningsleider')],
      [L('target and trigger', 'doel en actiegrens'), L('target 92%; below 85% we look for the cause', 'doel 92%; onder 85% zoeken we de oorzaak')],
      [L('direction', 'richting'), L('higher is better', 'hoger is beter')],
    ],
  },
  // perf.kpis.strategymap, part test: four boxes from cause to effect, one arrow marked untested
  'perf.kpis.strategymap.map': {
    kind: 'flow',
    steps: [
      L('Learning and growth: operators learn quick changeovers', 'Leren en groeien: operators leren snel omstellen'),
      L('Internal processes: changeovers get shorter', 'Interne processen: omstellingen worden korter'),
      { label: L('Customer: smaller batches and shorter lead time', 'Klant: kleinere series en kortere doorlooptijd'), note: L('arrow into this box: not yet tested', 'pijl hierheen: nog niet getest') },
      L('Financial: more special orders with less stock', 'Financieel: meer speciale orders met minder voorraad'),
    ],
  },
};

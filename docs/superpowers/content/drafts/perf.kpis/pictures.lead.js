// Draft pictures of perf.kpis.chain and predict (lead.nl.js, lead.en.js). They move to src/content/courses/pictures/perf.kpis.js with the module.
const L = (en, nl) => ({ en, nl });
const percent = L('%', '%');

export default {
  // perf.kpis.chain, part words: the four steps with an example from each company
  'perf.kpis.chain': {
    kind: 'table',
    head: [L('Step', 'Stap'), L('Grid operator', 'Netbeheerder'), L('Manufacturer', 'Fabrikant')],
    rows: [
      [L('Input', 'Input'), L('crews that are scheduled', 'ingeplande ploegen'), L('raw material', 'grondstof')],
      [L('Activity', 'Activiteit'), L('carrying out jobs', 'klussen uitvoeren'), L('the press runs', 'de pers draait')],
      [L('Output', 'Output'), L('connections that are live', 'aansluitingen die in bedrijf zijn'), L('good parts', 'goede onderdelen')],
      [L('Outcome', 'Outcome'), L('customers who are satisfied', 'klanten die tevreden zijn'), L('order on time', 'bestelling op tijd')],
    ],
  },
  'perf.kpis.twolines': {
    kind: 'chart', type: 'line', title: L('Two numbers of the same crew, 13 weeks', 'Twee cijfers van dezelfde ploeg, 13 weken'),
    x: { from: 1, title: L('Week', 'Week') },
    panels: [
      { title: L('Moves first', 'Beweegt eerst'), axis: { min: 60, max: 90, step: 10, unit: percent }, series: [{ look: 'solid', label: L('leading number', 'voorlopend cijfer'), values: [66, 65, 67, 66, 71, 76, 80, 82, 81, 83, 82, 84, 83] }] },
      { title: L('Moves later', 'Beweegt later'), axis: { min: 80, max: 95, step: 5, unit: percent }, series: [{ look: 'solid', label: L('result', 'resultaat'), values: [82, 83, 82, 82, 83, 82, 83, 85, 88, 91, 92, 92, 93] }] },
    ],
  },
};

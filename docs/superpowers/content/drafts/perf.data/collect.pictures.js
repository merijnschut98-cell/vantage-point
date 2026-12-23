// perf.data pictures for topic D0 (collect), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text. Move to src/content/courses/pictures/perf.data.js at wiring.
const L = (en, nl) => ({ en, nl });

export default {
  'perf.data.record.line': {
    kind: 'table',
    head: [L('Field', 'Veld'), L('This line', 'Deze regel')],
    rows: [
      [L('order number', 'ordernummer'), L('4711', '4711')],
      [L('line number', 'regelnummer'), L('2', '2')],
      [L('agreed delivery date', 'afgesproken leverdatum'), L('12 May', '12 mei')],
      [L('actual delivery date', 'werkelijke leverdatum'), L('14 May', '14 mei')],
    ],
  },
  'perf.data.routine.sheet': {
    kind: 'table',
    head: [L('Machine', 'Machine'), L('Minutes', 'Minuten'), L('Reason', 'Reden')],
    rows: [
      [L('Press 1', 'Pers 1'), L('15', '15'), L('no material', 'geen materiaal')],
      [L('Press 3', 'Pers 3'), L('40', '40'), L('breakdown', 'storing')],
      [L('Press 2', 'Pers 2'), L('10', '10'), L('changeover', 'omstellen')],
    ],
  },
};

// perf.behaviour pictures for topic H2 (reward), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.behaviour.bonusread, part "page": the five questions filled in for one made-up scheme
  'perf.behaviour.bonusread.scheme': {
    kind: 'table',
    head: [L('Question', 'Vraag'), L('answer', 'antwoord')],
    rows: [
      [L('What for', 'Waarvoor'), L('Orders that leave on time', 'Orders die op tijd vertrekken')],
      [L('Limit', 'Grens'), L('96 percent, all or nothing', '96 procent, alles of niets')],
      [L('Period', 'Periode'), L('A quarter', 'Een kwartaal')],
      [L('Influence', 'Invloed'), L('Partly: late supply is not theirs to steer', 'Deels: late aanvoer sturen ze niet')],
      [L('Not in it', 'Niet erin'), L('Mistakes in the order', 'Fouten in de order')],
    ],
  },
};

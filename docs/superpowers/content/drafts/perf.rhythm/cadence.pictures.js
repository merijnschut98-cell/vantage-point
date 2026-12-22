// perf.rhythm pictures for topic R1 (cadence), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.rhythm.meetings, part "decides": four rhythms, what each decides, one example
  'perf.rhythm.meetings.rhythms': {
    kind: 'table',
    head: [L('Rhythm', 'Ritme'), L('decides', 'beslist'), L('Example', 'Voorbeeld')],
    rows: [
      [L('Day', 'Dag'), L('what has to change today', 'wat vandaag anders moet'), L('save this order today', 'deze order vandaag redden')],
      [L('Week', 'Week'), L('which cause keeps coming back', 'welke oorzaak terugkomt'), L('why parts arrive late', 'waarom onderdelen te laat komen')],
      [L('Month', 'Maand'), L('whether the trend over months is good enough', 'of de trend over maanden goed genoeg is'), L('on-time delivery per month', 'op tijd leveren per maand')],
      [L('Quarter', 'Kwartaal'), L('bigger choices about money or people', 'grotere keuzes met geld of mensen'), L('choosing a second supplier', 'een tweede leverancier kiezen')],
    ],
  },
  // perf.rhythm.calendar, part "month": one month in weeks, with the decision that moves (words, not colour)
  'perf.rhythm.calendar.month': {
    kind: 'table',
    head: [L('Week', 'Week'), L('month', 'maand')],
    rows: [
      [L('Week 1', 'Week 1'), [L('month close, then the monthly review', 'maandafsluiting, dan de maandreview'), L('Now: extra shifts, too late', 'Nu: extra diensten, te laat')]],
      [L('Week 2', 'Week 2'), L('group report', 'groepsrapport')],
      [L('Week 3', 'Week 3'), [L('order plan for next month, ready on Wednesday', 'orderplan voor volgende maand, klaar op woensdag'), L('Proposal: decide here', 'Voorstel: hier beslissen')]],
      [L('Week 4', 'Week 4'), L('roster for next month fixed', 'rooster voor volgende maand vast')],
    ],
  },
};

// perf.rhythm pictures for topic R2 (daystart), DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.rhythm.tenminutes, part "order": the five steps with the minutes of the worked example
  'perf.rhythm.tenminutes.steps': {
    kind: 'flow',
    steps: [
      { label: L('Safety', 'Veiligheid'), note: L('1 minute', '1 minuut') },
      { label: L('Yesterday', 'Gisteren'), note: L('4 minutes', '4 minuten') },
      { label: L('Today', 'Vandaag'), note: L('3 minutes', '3 minuten') },
      { label: L('Who needs help', 'Wie heeft hulp nodig'), note: L('2 minutes', '2 minuten') },
      { label: L('Who does what', 'Wie doet wat'), note: L('2 minutes', '2 minuten') },
    ],
  },
  // perf.rhythm.triage, part "ways": one problem, four ways out; the arrows mean "no: next question"
  'perf.rhythm.triage.ways': {
    kind: 'flow',
    steps: [
      { label: L('Can someone get hurt?', 'Kan iemand gewond raken?'), note: L('Make it safe first', 'Eerst veilig maken') },
      { label: L('Someone from outside needed?', 'Iemand van buiten nodig?'), note: L('One level up', 'Een laag hoger') },
      { label: L('Small and known?', 'Klein en bekend?'), note: L('Fix it now', 'Nu fixen') },
      { label: L('Does someone need to dig in?', 'Moet iemand het uitzoeken?'), note: L('Afterwards, with two', 'Erna, met twee') },
      { label: L('All no?', 'Alles nee?'), note: L('Leave it', 'Laten') },
    ],
  },
};

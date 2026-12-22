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
  // perf.rhythm.triage, part "ways": one problem, four ways out; each box says where yes and no lead
  'perf.rhythm.triage.ways': {
    kind: 'flow',
    steps: [
      { label: L('Can someone get hurt?', 'Kan iemand gewond raken?'), note: L('Yes: make it safe first, then go on. No: next question', 'Ja: eerst veilig maken, dan verder. Nee: volgende vraag') },
      { label: L('Someone from outside needed?', 'Iemand van buiten nodig?'), note: L('Yes: one level up. No: next question', 'Ja: een laag hoger. Nee: volgende vraag') },
      { label: L('Small and known?', 'Klein en bekend?'), note: L('Yes: fix it now. No: next question', 'Ja: nu fixen. Nee: volgende vraag') },
      { label: L('Does someone need to dig in?', 'Moet iemand het uitzoeken?'), note: L('Yes: afterwards, with two. No: next question', 'Ja: erna, met twee. Nee: volgende vraag') },
      { label: L('All no?', 'Alles nee?'), note: L('Leave it', 'Laten') },
    ],
  },
};

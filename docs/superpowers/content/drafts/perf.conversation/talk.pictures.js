// perf.conversation pictures for topic C1, DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.conversation.purpose: “You're behind again” taken apart
  'perf.conversation.purpose.split': {
    kind: 'table',
    head: [L('kind', 'soort'), L('what you can say', 'wat je kunt zeggen')],
    rows: [
      [L('Fact', 'Feit'), L('last week 7 of the 10 orders left on the planned day', 'vorige week gingen 7 van de 10 orders op de geplande dag weg')],
      [L('Explanation', 'Verklaring'), L('the sheet material arrives too late', 'het plaatmateriaal komt te laat')],
      [L('Judgement', 'Oordeel'), L('Ron plans badly', 'Ron plant slecht')],
    ],
  },
  // perf.conversation.dialogue: facts, cause, commitment with one question each
  'perf.conversation.dialogue.flow': {
    kind: 'flow',
    steps: [
      { label: L('Facts', 'Feiten'), note: L('What does the number show?', 'Wat laat het cijfer zien?') },
      { label: L('Cause', 'Oorzaak'), note: L('Where did the jobs get stuck?', 'Waar bleven de klussen hangen?') },
      { label: L('Commitment', 'Afspraak'), note: L('Who does what, on which day?', 'Wie doet wat, op welke dag?') },
    ],
  },
};

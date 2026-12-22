// perf.conversation pictures for topic C3, DRAFT: plain data like src/content/courses/pictures/*.js; every label occurs in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.conversation.owner: four vague actions, before and after
  'perf.conversation.owner.table': {
    kind: 'table',
    head: [L('vague', 'vaag'), L('clear', 'duidelijk')],
    rows: [
      [L('Check stock', 'Voorraad checken'), L('Kees counts the bearings, Thursday, number on the board', 'Kees telt de lagers, donderdag, aantal op het bord')],
      [L('Call planning', 'Planning bellen'), L('Sara calls planning, today, new date on the job slip', 'Sara belt de planning, vandaag, nieuwe datum op de bon')],
      [L('Make an instruction', 'Instructie maken'), L('Mark arranges the instruction, Friday, at the machine', 'Mark zorgt voor de instructie, vrijdag, bij de machine')],
      [L('Have a look', 'Er even naar kijken'), L('Ahmed tests the pump, tomorrow, result in the log', 'Ahmed test de pomp, morgen, uitslag in het logboek')],
    ],
  },
  // perf.conversation.promise: first, second and third time, and what changes
  'perf.conversation.promise.flow': {
    kind: 'flow',
    steps: [
      { label: L('First time', 'Eerste keer'), note: L('ask and help', 'vraag en help') },
      { label: L('Second time', 'Tweede keer'), note: L('name the pattern', 'noem je het patroon') },
      { label: L('Third time', 'Derde keer'), note: L('someone who can decide', 'iemand die kan beslissen') },
    ],
  },
};

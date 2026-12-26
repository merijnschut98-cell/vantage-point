// Model cards of pm.intake: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.intake.stakeholders.map': {
    shape: 'quad',
    name: L('Stakeholdermap', 'Stakeholder map'),
    // His paper is in the proceedings of 1981; "1991" in many texts goes back to a citation of that same conference.
    source: 'https://aisel.aisnet.org/icis1981/',
    by: L('Meestal toegeschreven aan Aubrey Mendelow, 1981 (vaak staat er 1991)', 'Usually credited to Aubrey Mendelow, 1981 (many texts say 1991)'),
    alt: L('Vier vakken: invloed omhoog, belang naar rechts. Rechtsboven, veel invloed en veel belang: wekelijks betrekken.', 'Four boxes: influence upwards, interest to the right. Top right, high influence and high interest: involve weekly.'),
    draw: {
      y: L('Invloed', 'Influence'), x: L('Belang', 'Interest'), on: 1,
      cells: [L('Tevreden houden', 'Keep satisfied'), L('Wekelijks betrekken', 'Involve weekly'), L('In de gaten houden', 'Keep an eye on them'), L('Goed informeren', 'Keep informed')],
    },
    parts: [
      [L('Invloed en belang', 'Influence and interest'), L('Kan iemand het project stoppen? Verandert zijn of haar werk?', 'Can someone stop the project? Does their work change?')],
      [L('Wekelijks betrekken', 'Involve weekly'), L('Veel van allebei. Verras ze nooit.', 'High on both. Never surprise them.')],
      [L('Tevreden houden', 'Keep satisfied'), L('Korte updates in hun taal.', 'Short updates in their terms.')],
      [L('Goed informeren', 'Keep informed'), L('Zij kennen de details.', 'They know the details.')],
      [L('In de gaten houden', 'Keep an eye on them'), L('Weinig van allebei.', 'Low on both.')],
    ],
    work: L('Bij een netbeheerder beslissen de teamleiders welke ploeg waarheen gaat. Niemand had ze uitgenodigd. Op je map staan ze rechtsboven.', 'At a grid operator the team leads decide which crew goes where. Nobody had invited them. On your map they are top right.'),
  },

  'pm.intake.sipoc.whatis': {
    shape: 'columns',
    name: L('SIPOC', 'SIPOC'),
    by: L('Uit de kwaliteitswereld, al in de jaren tachtig', 'From the quality world, already in the 1980s'),
    source: 'https://en.wikipedia.org/wiki/SIPOC',
    alt: L('Vel met vijf kolommen: Suppliers, Inputs, Process, Outputs, Customers. Het proces staat in het midden; daar begin je, en dan werk je naar buiten.', 'Sheet with five columns: Suppliers, Inputs, Process, Outputs, Customers. The process is in the middle; you start there and work outwards.'),
    draw: {
      columns: [L('Suppliers', 'Suppliers'), L('Inputs', 'Inputs'), L('Process', 'Process'), L('Outputs', 'Outputs'), L('Customers', 'Customers')],
      steps: 5,
      note: L('begin in het midden', 'start in the middle'),
    },
    parts: [
      [L('Suppliers', 'Suppliers'), L('Wie levert, ook intern.', 'Who supplies, also internally.')],
      [L('Inputs', 'Inputs'), L('Wat zij aan het proces leveren.', 'What they supply to the process.')],
      [L('Process', 'Process'), L('Vier tot zeven hoofdstappen. De eerste en de laatste zijn je projectgrens.', 'Four to seven main steps. The first and the last are your project boundary.')],
      [L('Outputs', 'Outputs'), L('Wat eruit komt.', 'What comes out.')],
      [L('Customers', 'Customers'), L('Wie het krijgt, ook intern.', 'Who receives it, also internally.')],
    ],
    work: L('Voor de één begint “het aansluitproces” bij de aanvraag, voor de ander bij het dossier. Spreek eerst de eerste en de laatste stap af.', 'For one person “the connection process” starts at the request, for another at the file. First agree on the first and the last step.'),
  },
};

// Pictures of the Intake module (v18 G2, in the pm.intake pass). Plain data, drawn by
// src/ui/picture.js; every label is { nl, en } and occurs in the text of the lesson
// that shows it (tests/picture.test.js). Two static structures: a table of
// the worked example and a short flow. Nothing here replaces a film.
const L = (en, nl) => ({ en, nl });

export default {
  // pm.intake.sipoc: the five parts, filled in with the connection process
  'pm.intake.sipoc.map': {
    kind: 'table',
    head: [L('SIPOC', 'SIPOC'), L('grid operator', 'netbeheerder')],
    rows: [
      [L('Suppliers', 'Suppliers'), L('the customer', 'de klant')],
      [L('Inputs', 'Inputs'), L('complete application received', 'aanvraag compleet ontvangen')],
      [L('Process', 'Process'), [L('assess application', 'aanvraag beoordelen'), L('design', 'ontwerp'), L('permit and material', 'vergunning en materiaal'), L('execution', 'uitvoering'), L('install meter', 'meter plaatsen')]],
      [L('Outputs', 'Outputs'), L('customer has power', 'klant heeft stroom')],
      [L('Customers', 'Customers'), L('small business customers', 'kleinzakelijke klanten')],
    ],
  },
  // pm.intake.phasing: diagnosis, pilot and roll-out, each ending in a decision
  'pm.intake.phasing.flow': {
    kind: 'flow',
    steps: [
      { label: L('Diagnosis', 'Diagnose'), note: L('go/no-go decision', 'go/no-go-besluit') },
      { label: L('Pilot', 'Pilot'), note: L('go/no-go decision', 'go/no-go-besluit') },
      { label: L('Roll-out', 'Uitrol'), note: L('go/no-go decision', 'go/no-go-besluit') },
    ],
  },
};

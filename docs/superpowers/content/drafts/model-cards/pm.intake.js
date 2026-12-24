// Model cards of pm.intake, draft. Source opened on 24 December 2026. The stakeholder map is one of the six in the prototype.
const L = (nl, en) => ({ nl, en });

export default {
  'pm.intake.sipoc.whatis': {
    shape: 'columns',
    name: L('SIPOC', 'SIPOC'),
    by: L('Uit de kwaliteitswereld, al in de jaren tachtig', 'From the quality world, already in the 1980s'),
    source: 'https://en.wikipedia.org/wiki/SIPOC',
    alt: L('Vel met vijf kolommen: Suppliers, Inputs, Process, Outputs, Customers. Het proces staat in het midden; daar begin je, en dan werk je naar buiten.', 'Sheet with five columns: Suppliers, Inputs, Process, Outputs, Customers. The process is in the middle; you start there and work outwards.'),
    altBare: L('Vel met vijf kolommen, de middelste gekleurd, zonder namen.', 'Sheet with five columns, the middle one coloured, without names.'),
    draw: {
      columns: [L('Suppliers', 'Suppliers'), L('Inputs', 'Inputs'), L('Process', 'Process'), L('Outputs', 'Outputs'), L('Customers', 'Customers')],
      steps: 5,
      note: L('begin in het midden', 'start in the middle'),
    },
    parts: [
      [L('Suppliers', 'Suppliers'), L('Leveranciers, ook binnen je bedrijf.', 'Who supplies, inside or outside.')],
      [L('Inputs', 'Inputs'), L('Wat zij aan het proces leveren.', 'What they supply to the process.')],
      [L('Process', 'Process'), L('Vier tot zeven hoofdstappen. De eerste en de laatste zijn je projectgrens.', 'Four to seven main steps. The first and the last are your project boundary.')],
      [L('Outputs', 'Outputs'), L('Wat eruit komt.', 'What comes out.')],
      [L('Customers', 'Customers'), L('Klanten, ook binnen je bedrijf.', 'Who it is for, inside or outside.')],
    ],
    work: L('Voor de één begint “het aansluitproces” bij de aanvraag, voor de ander bij het dossier. Spreek eerst de eerste en de laatste stap af.', 'For one person “the connection process” starts at the request, for another at the file. First agree on the first and the last step.'),
  },
};

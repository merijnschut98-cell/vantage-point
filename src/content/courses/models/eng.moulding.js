// Model cards of eng.moulding: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.moulding.validation.steps': {
    shape: 'steps',
    name: L('IQ, OQ en PQ', 'IQ, OQ and PQ'),
    // GHTF/SG3/N99-10:2004, definitions 2.1 to 2.3.
    source: 'https://gmp-compliance.org/files/guidemgr/ghtf-sg3-n99-10-2004-qms-process-guidance-04010.pdf',
    by: L('GHTF-richtlijn voor procesvalidatie, 2004', 'GHTF guidance on process validation, 2004'),
    alt: L('Drie stappen onder elkaar: IQ over de installatie, OQ over de grenzen, PQ over de gewone productie.', 'Three steps, one below the other: IQ on the installation, OQ on the limits, PQ on normal production.'),
    draw: {
      steps: [
        { label: L('IQ', 'IQ'), ask: L('geïnstalleerd en gekalibreerd', 'installed to specification and calibrated') },
        { label: L('OQ', 'OQ'), ask: L('op de randen van zijn venster', 'at the edges of its window') },
        { label: L('PQ', 'PQ'), ask: L('normale productieomstandigheden', 'normal production conditions') },
      ],
    },
    parts: [
      P('IQ', 'IQ', 'Installatiekwalificatie: pers, matrijs, droger en temperatuurregelaars staan volgens specificatie en zijn gekalibreerd.', 'Installation qualification: the press, mould, dryer and temperature units are installed to specification and calibrated.'),
      P('OQ', 'OQ', 'Operationele kwalificatie: je zet instellingen expres hoog en laag. Goede producten daar leggen de grenzen vast.', 'Operational qualification: you set the settings high and low on purpose. Good parts there fix the limits.'),
      P('PQ', 'PQ', 'Prestatiekwalificatie: gewone productie, vaak drie runs met andere materiaalpartijen en diensten. Blijft het dan goed?', 'Performance qualification: normal production, often three runs with other material batches and shifts. Does it stay good?'),
    ],
    work: L('Een klant vraagt om het validatiedossier. Kijk bij OQ welke instellingen zijn gevarieerd en bij PQ hoeveel partijen en diensten meededen.', 'A customer asks for the validation file. Check in the OQ which settings were varied and in the PQ how many batches and shifts took part.'),
  },
};

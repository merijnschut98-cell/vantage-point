// Model cards of speak.words: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  'speak.words.tone.build': {
    shape: 'stones',
    own: true,
    name: L('Zien, denken, willen', 'See, think, want'),
    by: L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing'),
    alt: L('Drie stenen door het water: zie, denk, wil. Je springt van je eigen oever naar die van de ander.', 'Three stones across the water: see, think, want. You hop from your own bank to the other person’s.'),
    draw: {
      from: L('jij', 'you'), to: L('de ander', 'the other person'),
      steps: [L('Zie', 'See'), L('Denk', 'Think'), L('Wil', 'Want')],
    },
    parts: [
      [L('Zie', 'See'), L('Iets wat de ander kan nagaan.', 'Something the other person can check.')],
      [L('Denk', 'Think'), L('Wat dat betekent voor het werk, niet wat je van de persoon vindt.', 'What that means for the work, not what you think of the person.')],
      [L('Wil', 'Want'), L('Eén ding dat de ander kan doen.', 'One thing they can do.')],
      [L('Steen overslaan?', 'Skip a stone?'), L('Zonder “zie” klinkt je vraag als een verwijt.', 'Without “see”, your request sounds like blame.')],
    ],
    work: L('“De cijfers kwamen twee keer op woensdag. Dan krijg ik het rapport donderdag niet af. Stuur je ze voortaan op dinsdag?”', '“The figures came on Wednesday twice. Then I can’t finish the report by Thursday. Will you send them on Tuesday from now on?”'),
  },
};

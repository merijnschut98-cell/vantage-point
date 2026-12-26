// Draft model cards of world.how, topic body. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  // Lowest step first. No note: this shape points its note at the lowest step, and "usually stronger" belongs at the top.
  // It stands on the back instead. Two more cards wait for a new shape: see README-body.md.
  'world.how.claims.ladder': {
    shape: 'stairs',
    name: L('Trap van bewijs', 'Ladder of evidence'),
    own: true,
    alt: L('Trap van vier treden, van onder naar boven: een verhaal, groepen volgen, een gelote proef, meerdere proeven samen.', 'Stairs of four, from the bottom up: a story, following groups, a randomised trial, several trials together.'),
    draw: {
      steps: [
        { mark: '1', label: L('een verhaal', 'one story') },
        { mark: '2', label: L('groepen volgen', 'following groups') },
        { mark: '3', label: L('gelote proef', 'randomised trial') },
        { mark: '4', label: L('proeven samen', 'trials together') },
      ],
    },
    parts: [
      [L('Een verhaal', 'One story'), L('Eén ervaring, zonder vergelijking.', 'One experience, with no comparison.')],
      [L('Groepen volgen', 'Following groups'), L('Vergelijkt wie iets al doet met wie niet. Andere verschillen lopen mee.', 'Compares who already does something with who does not. Other differences tag along.')],
      [L('Gelote proef', 'Randomised trial'), L('Het lot verdeelt de groepen, dus andere verschillen vallen grotendeels weg.', 'Chance splits the groups, so other differences largely drop out.')],
      [L('Proeven samen', 'Trials together'), L('Systematisch gewogen. Zo goed als de proeven die erin gaan.', 'Weighed systematically. Only as good as the trials that go in.')],
    ],
    work: L('Hoe hoger op de trap, hoe sterker het bewijs meestal is. Niet altijd: een goed gevolgde groep kan een rommelige proef verslaan.', 'The higher on the stairs, the stronger the evidence usually is. Not always: a well followed group can beat a messy trial.'),
  },
};

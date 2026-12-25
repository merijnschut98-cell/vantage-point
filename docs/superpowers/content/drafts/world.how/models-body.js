// Draft model cards of world.how, topic body. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  // The arrows mean the real order in which the blood passes, so the ring shape is honest.
  'world.how.body.circuit': {
    shape: 'loop',
    name: L('Dubbele bloedsomloop', 'Double circulation'),
    own: true,
    alt: L('Kring van vier: hart rechts, longen, hart links, lichaam, en weer terug naar hart rechts.', 'Ring of four: heart right, lungs, heart left, body, and back to heart right.'),
    draw: {
      steps: [L('hart rechts', 'heart right'), L('longen', 'lungs'), L('hart links', 'heart left'), L('lichaam', 'body')],
    },
    parts: [
      [L('Hart rechts', 'Heart right'), L('Krijgt zuurstofarm bloed uit het lichaam en duwt het naar de longen.', 'Gets oxygen-poor blood from the body and pushes it to the lungs.')],
      [L('Longen', 'Lungs'), L('Zuurstof gaat het bloed in, koolzuurgas gaat eruit.', 'Oxygen goes into the blood, carbon dioxide goes out.')],
      [L('Hart links', 'Heart left'), L('Krijgt zuurstofrijk bloed uit de longen en duwt het het lichaam in.', 'Gets oxygen-rich blood from the lungs and pushes it into the body.')],
      [L('Lichaam', 'Body'), L('Organen en spieren nemen zuurstof op en geven koolzuurgas af.', 'Organs and muscles take up oxygen and give off carbon dioxide.')],
    ],
    work: L('Tijdens een sprint vraagt je lichaam meer zuurstof. Je hart draait deze kring dan vaker per minuut.', 'During a sprint your body asks for more oxygen. Your heart then runs this ring more often per minute.'),
  },
  // The honest comparison is in counts out of 1,000, so no bars that only show the ratio. A picture of 1,000 dots per group
  // would be better: see README-body.md.
  'world.how.claims.risk': {
    shape: 'stack',
    name: L('Relatief en absoluut risico', 'Relative and absolute risk'),
    own: true,
    alt: L('Twee kolommen van 1.000 spelers. Zonder programma 20 geblesseerd en 980 niet, met programma 10 geblesseerd en 990 niet.', 'Two columns of 1,000 players. Without the programme 20 injured and 980 not, with the programme 10 injured and 990 not.'),
    draw: {
      split: true,
      groups: [
        { head: L('Zonder programma', 'Without programme'), items: [L('20 geblesseerd', '20 injured'), L('980 niet', '980 not')] },
        { head: L('Met programma', 'With programme'), items: [L('10 geblesseerd', '10 injured'), L('990 niet', '990 not')] },
      ],
    },
    parts: [
      [L('Relatief', 'Relative'), L('10 is de helft van 20: de blessures halveren.', '10 is half of 20: the injuries are halved.')],
      [L('Absoluut', 'Absolute'), L('10 spelers minder op de 1.000, dus 1 op de 100.', '10 players fewer in 1,000, so 1 in 100.')],
      [L('Vraag', 'Question'), L('Van welk getal is het de helft? Zonder dat weet je niets.', 'Half of what number? Without it you know nothing.')],
    ],
    work: L('Zonder programma 20 geblesseerd, 980 niet. Met programma 10 geblesseerd, 990 niet. Het verschil is 10 spelers van de 1.000.', 'Without programme 20 injured, 980 not. With programme 10 injured, 990 not. The difference is 10 players in 1,000.'),
  },
  // Lowest step first. "Usually stronger" on the back: it is no strict order.
  'world.how.claims.ladder': {
    shape: 'stairs',
    name: L('Trap van bewijs', 'Ladder of evidence'),
    own: true,
    alt: L('Trap van vier treden, van onder naar boven: een verhaal, groepen volgen, een gelote proef, meerdere proeven samen.', 'Stairs of four, from the bottom up: a story, following groups, a randomised trial, several trials together.'),
    draw: {
      note: L('meestal sterker', 'usually stronger'),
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
    work: L('Meestal sterker hoger op de trap, niet altijd: een goed gevolgde groep kan een rommelige proef verslaan.', 'Usually stronger higher up, not always: a well followed group can beat a messy trial.'),
  },
};

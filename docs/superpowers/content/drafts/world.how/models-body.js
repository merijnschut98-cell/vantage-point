// Draft model cards of world.how, topic body. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  // Lowest step first. No note: this shape points its note at the lowest step, and "usually stronger" belongs at the top.
  // It stands on the back instead.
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
  // Seen from the front, so the right half of the heart is on the left of the drawing; the card says so on both sides.
  'world.how.body.circuit': {
    shape: 'circuit',
    name: L('Dubbele bloedsomloop', 'Double circulation'),
    own: true,
    alt: L('Twee rondes die in het hart samenkomen: boven langs de longen, onder langs het lichaam. De rechterhelft krijgt zuurstofarm bloed, de linkerhelft zuurstofrijk.', 'Two rounds that meet in the heart: past the lungs above, past the body below. The right half gets oxygen-poor blood, the left half oxygen-rich blood.'),
    draw: {
      lungs: L('longen', 'lungs'),
      right: L('rechts', 'right'),
      left: L('links', 'left'),
      body: L('lichaam', 'body'),
      poor: L('zuurstofarm', 'oxygen-poor'),
      rich: L('zuurstofrijk', 'oxygen-rich'),
      note: L('links en rechts zoals bij iemand die je aankijkt', 'left and right as in someone who faces you'),
    },
    parts: [
      [L('Hart rechts', 'Heart right'), L('Krijgt zuurstofarm bloed uit het lichaam en pompt het naar de longen.', 'Gets oxygen-poor blood from the body and pumps it to the lungs.')],
      [L('Hart links', 'Heart left'), L('Krijgt zuurstofrijk bloed uit de longen en pompt het het lichaam in.', 'Gets oxygen-rich blood from the lungs and pumps it into the body.')],
      [L('Kijkrichting', 'Which side'), L('Links en rechts zoals bij iemand die je aankijkt: zijn rechts is jouw links.', 'Left and right as in someone who faces you: his right is your left.')],
    ],
    work: L('Tijdens een sprint klopt je hart vaker. Het bloed gaat deze twee rondes dan sneller rond, en je spieren krijgen meer zuurstof.', 'During a sprint your heart beats more often. The blood then goes round these two rounds faster, and your muscles get more oxygen.'),
  },
  'world.how.claims.risk': {
    shape: 'dots',
    name: L('Relatief en absoluut', 'Relative and absolute'),
    own: true,
    alt: L('Twee vakken met elk 1.000 stippen. Links zijn er 20 gevuld, een hele rij, rechts 10, een halve rij. De rest is leeg.', 'Two boxes of 1,000 dots each. On the left 20 are filled, a whole row, on the right 10, half a row. The rest is empty.'),
    draw: {
      total: 1000,
      groups: [
        { on: 20, label: L('zonder programma', 'without programme'), count: L('20 van de 1.000', '20 in 1,000') },
        { on: 10, label: L('met programma', 'with programme'), count: L('10 van de 1.000', '10 in 1,000') },
      ],
      note: L('elke stip is een speler', 'each dot is a player'),
    },
    parts: [
      [L('Stippen', 'Dots'), L('Elke stip is een speler. Een gevulde stip is een speler met een blessure.', 'Each dot is a player. A filled dot is a player with an injury.')],
      [L('Aantallen', 'Numbers'), L('Zonder programma 20 van de 1.000, met programma 10 van de 1.000.', 'Without programme 20 in 1,000, with programme 10 in 1,000.')],
      [L('Relatief', 'Relative'), L('10 is de helft van 20: de blessures halveren.', '10 is half of 20: the injuries are halved.')],
      [L('Absoluut', 'Absolute'), L('10 spelers minder op de 1.000, dus 1 op de 100.', '10 players fewer in 1,000, so 1 in 100.')],
    ],
    work: L('Lees je “halveert”? Zoek dan de gevulde stippen: hoeveel waren het er eerst, en van hoeveel?', 'Do you read “halves”? Then look for the filled dots: how many were there at first, and out of how many?'),
  },
};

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
};

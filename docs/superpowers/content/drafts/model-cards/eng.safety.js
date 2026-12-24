// Model cards of eng.safety, draft. Sources opened on 24 December 2026.
const L = (nl, en) => ({ nl, en });

export default {
  // The Arbowet has the same order in four steps (source, collective, individual, PPE): https://www.rendement.nl/arbeidsomstandigheden/nieuws/maatregelen-volgens-de-arbeidshygienische-strategie.html
  // Order and names also on https://en.wikipedia.org/wiki/Hierarchy_of_hazard_controls. The NIOSH page itself refused us (403).
  'eng.safety.risk.strategy': {
    shape: 'funnel',
    name: L('Arbeidshygiënische strategie', 'Hierarchy of controls'),
    by: L('Naar de National Safety Council (VS), jaren 50. Arbowet: zelfde volgorde.', 'After the National Safety Council (US), 1950s. Dutch law: same order.'),
    source: 'https://blog.thinkreliability.com/what-is-the-hierarchy-of-controls',
    alt: L('Piramide op zijn punt met vijf lagen, van breed naar smal: weghalen, vervangen, technische maatregel, organisatorisch, PBM.', 'Pyramid standing on its tip with five layers, from wide to narrow: eliminate, substitute, engineering control, administrative, PPE.'),
    altBare: L('Piramide op zijn punt met vijf lagen, de bovenste gekleurd, zonder namen.', 'Pyramid standing on its tip with five layers, the top one coloured, without names.'),
    draw: {
      note: L('sterkste eerst', 'strongest first'),
      layers: [L('weghalen', 'eliminate'), L('vervangen', 'substitute'), L('technische maatregel', 'engineering control'), L('organisatorisch', 'administrative'), L('PBM', 'PPE')],
    },
    parts: [
      [L('Weghalen', 'Eliminate'), L('Het gevaar is er niet meer.', 'The hazard is gone.')],
      [L('Vervangen', 'Substitute'), L('Iets minder gevaarlijks gebruiken.', 'Use something less hazardous.')],
      [L('Technische maatregel', 'Engineering control'), L('Iets fysieks, zoals een afscherming.', 'Something physical, such as a guard.')],
      [L('Organisatorisch', 'Administrative'), L('Procedures, training en borden. Mensen moeten eraan denken.', 'Procedures, training and signs. People have to remember.')],
      [L('PBM', 'PPE'), L('Handschoenen, bril, masker.', 'Gloves, glasses, mask.')],
    ],
    work: L('Een oplosmiddel geeft operators hoofdpijn. Iemand stelt maskers voor. Vraag eerst: kan een reiniger op waterbasis ook?', 'A solvent gives operators headaches. Someone suggests masks. Ask first: would a water-based cleaner do?'),
  },
};

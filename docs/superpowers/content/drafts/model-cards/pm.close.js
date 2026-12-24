// Model cards of pm.close, draft. Sources opened on 24 December 2026.
const L = (nl, en) => ({ nl, en });

export default {
  // The registered mark and the owner's own summary: https://www.barbaraminto.com/. Named once, with the mark; own drawing, own words.
  'pm.close.report.pyramid': {
    shape: 'blocks',
    name: L('Piramideprincipe', 'Pyramid principle'),
    by: L('Naar Barbara Minto, 1985 (Minto Pyramid Principle®)', 'After Barbara Minto, 1985 (Minto Pyramid Principle®)'),
    source: 'https://en.wikipedia.org/wiki/Barbara_Minto',
    alt: L('Piramide van blokken: bovenaan de hoofdboodschap, daaronder drie onderbouwende punten, onderaan het bewijs.', 'Pyramid of blocks: the main message on top, three supporting points under it, the evidence at the bottom.'),
    altBare: L('Piramide van blokken in drie lagen: één, drie en negen, zonder namen.', 'Pyramid of blocks in three layers: one, three and nine, without names.'),
    draw: {
      note: L('antwoord eerst', 'answer first'),
      top: L('hoofdboodschap', 'main message'),
      points: [L('punt 1', 'point 1'), L('punt 2', 'point 2'), L('punt 3', 'point 3')],
      facts: L('bewijs', 'evidence'),
    },
    parts: [
      [L('Hoofdboodschap', 'Main message'), L('Je conclusie in een of twee zinnen. Daar begin je mee.', 'Your conclusion in one or two sentences. That is where you start.')],
      [L('Punt 1, punt 2, punt 3', 'Point 1, point 2, point 3'), L('Een stuk of drie onderbouwende punten: waarom klopt je conclusie?', 'About three supporting points: why is your conclusion right?')],
      [L('Bewijs', 'Evidence'), L('Cijfers en feiten, elk onder het punt waar ze bij horen.', 'Figures and facts, each under the point they belong to.')],
    ],
    work: L('“De afzeggingen gingen van 18 naar 7%, en de planningsteams draaien de nieuwe check zelf.” Dat is je eerste zin. De grafiek met voor en na staat eronder, als bewijs.', '“Cancellations went from 18 to 7%, and the planning teams now run the new check themselves.” That is your first sentence. The chart with before and after comes below it, as evidence.'),
  },
};

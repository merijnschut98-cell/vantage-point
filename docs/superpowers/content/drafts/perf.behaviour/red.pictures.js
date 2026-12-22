// Draft pictures for perf.behaviour topic H3 (not registered; belongs in src/content/courses/pictures/perf.behaviour.js later).
const L = (en, nl) => ({ en, nl });

export default {
  'perf.behaviour.confidence.routes': {
    kind: 'table',
    head: [L('what you heard', 'wat je hoorde'), L('who hears it', 'wie het hoort'), L('whether the name goes along', 'of de naam meegaat')],
    rows: [
      [L('danger', 'gevaar'), L('report it at once', 'meld het direct'), L('what is needed to fix it', 'wat nodig is om het te verhelpen')],
      [L('signs of fraud', 'tekenen van fraude'), L('your own lead', 'je eigen leidinggevende'), L('follow the company’s rules', 'volg de regels van het bedrijf')],
      [L('harassment', 'ongewenst gedrag'), L('confidential adviser', 'vertrouwenspersoon'), L('the person chooses', 'de persoon kiest')],
      [L('other news', 'ander nieuws'), L('whoever can act', 'wie er iets mee kan'), L('only if the teller agrees', 'als de verteller dat goed vindt')],
    ],
  },
  'perf.behaviour.blame.advice': {
    kind: 'flow',
    steps: [
      { label: L('what you saw', 'wat je zag'), note: L('two things', 'twee dingen') },
      { label: L('your choice', 'je keuze'), note: L('go, go smaller or not yet', 'doorgaan, kleiner of nog niet') },
      { label: L('put it to your own project lead', 'voorleggen aan je eigen projectleider') },
    ],
  },
};

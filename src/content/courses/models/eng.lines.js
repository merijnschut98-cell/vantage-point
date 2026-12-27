// Model cards of eng.lines: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. All drawings are our own.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  // Shingo's mistake and defect: https://en.wikipedia.org/wiki/Poka-yoke
  'eng.lines.errors.see': {
    shape: 'gatecatch',
    name: L('Een vergissing is nog geen defect', 'A mistake is not yet a defect'),
    by: L('Het onderscheid komt van Shigeo Shingo; eigen tekening', 'The distinction is Shigeo Shingo’s; our own drawing'),
    source: 'https://en.wikipedia.org/wiki/Poka-yoke',
    alt: L('Twee rijen. Zonder poka-yoke wordt een vergissing een defect. Met poka-yoke houdt een stop haar tegen en komt er geen defect.', 'Two rows. Without poka-yoke a mistake becomes a defect. With poka-yoke a stop holds it back and there is no defect.'),
    draw: {
      without: L('zonder poka-yoke', 'without poka-yoke'), with: L('met poka-yoke', 'with poka-yoke'),
      mistake: L('vergissing', 'mistake'), gate: L('stop', 'stop'), defect: L('defect', 'defect'), none: L('geen defect', 'no defect'),
    },
    parts: [
      P('Vergissing', 'Mistake', 'Een handeling gaat mis. Zonder poka-yoke kan dat zo een fout product worden.', 'An action goes wrong. Without poka-yoke that can easily turn into a faulty product.'),
      P('Defect', 'Defect', 'Dit is het foute product dat eruit komt als niets de vergissing opvangt.', 'This is the faulty product that results when nothing catches the mistake.'),
      P('Stop', 'Stop', 'Met poka-yoke houdt iets het product tegen, zodat er geen defect uit komt.', 'With poka-yoke something holds the product back, so there is no defect.'),
    ],
    work: L('Bij het inpakken vergeet iemand soms het zakje schroeven. Zet een weegschaal onder de doos: klopt het gewicht niet, dan blijft de band staan.', 'At packing, someone sometimes forgets the bag of screws. Put a scale under the box: if the weight is wrong, the belt stays still.'),
  },

  // The risk graph of ISO 13849-1, Figure A.1, as printed in IFA Report 2/2017e, figure 5.9.
  'eng.lines.safety.pl': {
    shape: 'riskgraph',
    name: L('De risicograaf voor PL', 'The risk graph for PL'),
    by: L('ISO 13849-1, bijlage A', 'ISO 13849-1, annex A'),
    source: 'https://www.dguv.de/medien/ifa/en/pub/rep/pdf/reports-2019/report0217e/rep0217e.pdf',
    alt: L('Een beslisboom met drie vragen: hoe ernstig, hoe vaak en kan iemand wegkomen. Acht paden eindigen in PL a tot en met e.', 'A decision tree with three questions: how severe, how often and can someone get away. Eight paths end in PL a to e.'),
    draw: {
      heads: [L('letsel', 'injury'), L('hoe vaak', 'how often'), L('wegkomen', 'escape'), L('PL', 'PL')],
      severity: [L('licht', 'slight'), L('ernstig', 'severe')],
      often: [L('zelden', 'seldom'), L('vaak', 'frequent')],
      escape: [L('mogelijk', 'possible'), L('nauwelijks', 'hardly')],
    },
    parts: [
      P('Letsel', 'Injury', 'Licht letsel geneest meestal. Ernstig letsel is blijvend, of het is de dood.', 'Slight injury usually heals. Severe injury is lasting, or it is death.'),
      P('Hoe vaak', 'How often', 'Is iemand zelden en kort bij het gevaar, of juist vaak of lang?', 'Is someone near the hazard only seldom and briefly, or often or for long?'),
      P('Wegkomen', 'Escape', 'Kan iemand het zien aankomen en opzij gaan, of lukt dat nauwelijks?', 'Can someone see it coming and step aside, or is that hardly possible?'),
      P('PL', 'PL', 'Elk pad eindigt in een letter: het performance level dat de veiligheidsfunctie moet halen.', 'Each path ends in a letter: the performance level the safety function has to reach.'),
    ],
    work: L('Een etiketteerkop kan je vinger licht kneuzen, je komt er vaak en hij is te snel om weg te trekken. Volg licht, vaak en nauwelijks: dat geeft PL c.', 'A labelling head can lightly bruise a finger, you reach in often and it is too fast to pull away. Follow slight, frequent and hardly: that gives PL c.'),
  },

  'eng.lines.detection.reaction': {
    shape: 'escapes',
    own: true,
    name: L('Gemaakt, gevangen, doorgelaten', 'Made, caught, let through'),
    alt: L('Twintig rode stippen boven een stippellijn, de check die 90% vangt. Eronder blijven twee stippen over: de escapes.', 'Twenty red dots above a dashed line, the check that catches 90%. Below it two dots remain: the escapes.'),
    draw: { made: 2000, caught: 90, dots: 20, madeName: L('gemaakte fouten', 'defects made'), checkName: L('de check vangt', 'the check catches'), outName: L('escapes', 'escapes') },
    parts: [
      P('Stippen', 'Dots', 'Elke stip staat voor 100 fouten per miljoen stuks. Boven de lijn staan alle gemaakte fouten.', 'Each dot stands for 100 defects per million pieces. All defects made sit above the line.'),
      P('Check', 'Check', 'De stippellijn is de controle: de check vangt hier negen van de tien fouten.', 'The dashed line is the check. Here the check catches nine out of ten defects.'),
      P('Escapes', 'Escapes', 'Dit zijn de fouten die de klant bereiken, geteld in ppm: per miljoen stuks.', 'These are the defects that reach the customer, counted in ppm: per million pieces.'),
    ],
    work: L('Werkt deze check niet meer, dan vangt hij niets en krijgt de klant alle 2.000 ppm. Vraag daarom wanneer hij voor het laatst bewees dat hij werkt.', 'If this check stops working, it catches nothing and the customer gets all 2,000 ppm. So ask when it last proved that it works.'),
  },

  // Read inputs, run the program, write outputs: https://en.wikipedia.org/wiki/Programmable_logic_controller
  'eng.lines.plc.steps': {
    shape: 'scancycle',
    name: L('De scancyclus', 'The scan cycle'),
    by: L('Zo werkt een PLC, zonder vaste bedenker; eigen tekening', 'This is how a PLC works, with no single author; our own drawing'),
    source: 'https://en.wikipedia.org/wiki/Programmable_logic_controller',
    alt: L('Een kring met drie vakken: ingangen lezen, programma doorlopen, uitgangen schrijven. In het midden: 20 ms, 50 keer per seconde.', 'A circle of three boxes: read inputs, run the program, write outputs. In the middle: 20 ms, 50 times a second.'),
    draw: { ms: 20, read: L('ingangen lezen', 'read inputs'), run: L('programma doorlopen', 'run the program'), write: L('uitgangen schrijven', 'write outputs'), scan: L('één scan', 'one scan'), per: L('keer per seconde', 'times a second') },
    parts: [
      P('Ingangen lezen', 'Read inputs', 'De PLC kijkt eerst welke signalen op dat moment aan of uit staan.', 'The PLC first looks at which signals are on or off at that moment.'),
      P('Programma', 'Program', 'Daarna loopt hij alle regels van het programma van boven naar beneden door.', 'Then it goes through all the lines of the program from top to bottom.'),
      P('Uitgangen', 'Outputs', 'Tot slot zet hij aan of uit wat het programma besliste, en begint hij opnieuw.', 'Finally it switches on or off what the program decided, and starts again.'),
      P('Tijd', 'Time', 'Hier duurt één scan 20 milliseconden, dus er passen er 50 in een seconde.', 'One round takes 20 milliseconds here, so it runs 50 times a second.'),
    ],
    work: L('Een flesje staat maar 5 ms voor een sensor en kan tussen twee keer lezen door glippen. Vraag de engineer of daar een snelle ingang nodig is.', 'A bottle is in front of a sensor for only 5 ms and can slip between two reads. Ask the engineer whether a fast input is needed there.'),
  },

  'eng.lines.autobasics.quality': {
    shape: 'automap',
    own: true,
    name: L('Automatiseren of niet', 'Automate or not'),
    alt: L('Volume naar rechts, variatie omhoog. Rechtsonder staat automatiseren, linksboven mensen met mallen. Eronder: weeg ook arbeid en kwaliteit.', 'Volume to the right, variation upwards. Bottom right says automate, top left people with fixtures. Below: also weigh labour and quality.'),
    draw: {
      x: L('volume', 'volume'), y: L('variatie', 'variation'), auto: L('automatiseren', 'automate'), people: L('mensen met mallen', 'people with fixtures'),
      weigh: L('weeg ook', 'also weigh'), labour: L('arbeid', 'labour'), quality: L('kwaliteit', 'quality'),
    },
    parts: [
      P('Rechtsonder', 'Bottom right', 'Je maakt veel producten die op elkaar lijken. Hier past een machine goed.', 'You make many products that are alike. A machine fits well here.'),
      P('Linksboven', 'Top left', 'Je maakt er weinig en ze verschillen veel. Hier passen mensen met mallen en instructies.', 'You make few and they differ a lot. Here people with fixtures and instructions fit.'),
      P('Lege vakken', 'Empty boxes', 'Daar zegt de vuistregel niets; dan wegen de andere twee punten extra zwaar.', 'The rule of thumb says nothing there; the other two points then weigh more.'),
      P('Arbeid en kwaliteit', 'Labour and quality', 'Weeg ook hoeveel werk de machine overneemt en hoe stabiel de aangeleverde onderdelen zijn.', 'Also weigh how much work the machine takes over and how steady the incoming parts are.'),
    ],
    work: L('Een bakkerij wil bakblikken automatisch invetten: één soort blik, de hele nacht door. Dat hoort rechtsonder. Vraag dan nog hoeveel uur werk het scheelt.', 'A bakery wants to grease baking tins automatically: one kind of tin, all night long. That belongs bottom right. Then still ask how many hours of work it saves.'),
  },
};

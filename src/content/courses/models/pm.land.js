// Model cards of pm.land: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The four steps and the years 1940 to 1945: https://en.wikipedia.org/wiki/Training_Within_Industry. The labels and questions are the words of this lesson.
  'pm.land.training.twi': {
    shape: 'steps',
    name: L('Job Instruction', 'Job Instruction'),
    by: L('Training Within Industry, Verenigde Staten, 1940 tot 1945', 'Training Within Industry, United States, 1940 to 1945'),
    source: 'https://en.wikipedia.org/wiki/Training_Within_Industry',
    alt: L('Vier pijlen onder elkaar: voorbereiden, voordoen, zelf laten proberen en nagaan, elk met wat de instructeur doet.', 'Four arrows below each other: prepare, show, let them try and follow up, each with what the instructor does.'),
    draw: {
      steps: [
        { label: L('Voorbereiden', 'Prepare'), ask: L('bereid de leerling voor', 'prepare the learner') },
        { label: L('Voordoen', 'Show'), ask: L('doe voor en leg uit', 'show and explain') },
        { label: L('Proberen', 'Try'), ask: L('laat hem zelf proberen terwijl jij corrigeert', 'let them try while you correct') },
        { label: L('Nagaan', 'Follow up'), ask: L('ga later na hoe het gaat', 'check later how it goes') },
      ],
    },
    parts: [
      [L('Voorbereiden', 'Prepare'), L('Stel de leerling op zijn gemak en zeg wat hij gaat leren.', 'Put the learner at ease and say what they are going to learn.')],
      [L('Voordoen', 'Show'), L('Eén stap tegelijk, met de kernpunten en het waarom.', 'One step at a time, with the key points and the reasons.')],
      [L('Proberen', 'Try'), L('De leerling doet het zelf. Jij corrigeert meteen.', 'The learner does it. You correct straight away.')],
      [L('Nagaan', 'Follow up'), L('Eerst vaak, daarna steeds minder, tot hij het alleen kan.', 'Often at first, then less and less, until they work alone.')],
    ],
    work: L('Op een afvullijn leert een nieuwe operator het filter wisselen. De ploegleider doet het voor, de operator doet het twee keer zelf, en de volgende dag kijkt de ploegleider nog eens.', 'On a filling line a new operator learns to change the filter. The shift lead shows it, the operator does it twice, and the next day the shift lead looks again.'),
  },

  // The four levels, 1959 and "stuck in levels 1 and 2": https://en.wikipedia.org/wiki/Donald_Kirkpatrick. "A taxonomy, flawed as an evaluation model": E. Holton, Human Resource Development Quarterly, 1996 (abstract, https://api.openalex.org/works/doi:10.1002/hrdq.3920070103); Alliger and Janak, 1989, question the causal links.
  'pm.land.training.check': {
    shape: 'funnel',
    name: L('Kirkpatrick-niveaus®', 'Kirkpatrick levels®'),
    by: L('Donald Kirkpatrick, 1959. Het ene niveau leidt niet vanzelf tot het volgende: onderzoekers noemen het een indeling, geen bewezen keten.', 'Donald Kirkpatrick, 1959. One level does not automatically lead to the next: researchers call it a classification, not a proven chain.'),
    source: 'https://en.wikipedia.org/wiki/Donald_Kirkpatrick',
    alt: L('Vier lagen, van breed naar smal: reactie, leren, gedrag en resultaat, elk met een vraag. De meeste projecten meten alleen de bovenste.', 'Four layers, from wide to narrow: reaction, learning, behaviour and results, each with a question. Most projects only measure the top one.'),
    draw: {
      note: L('de meeste stoppen bij de eerste', 'most stop at the first'),
      layers: [
        L('Reactie: leuk?', 'Reaction: liked it?'),
        L('Leren: geleerd?', 'Learning: learned it?'),
        L('Gedrag: doen ze het?', 'Behaviour: doing it?'),
        L('Resultaat: beter?', 'Results: better?'),
      ],
    },
    parts: [
      [L('Reactie: leuk?', 'Reaction: liked it?'), L('Het formulier met smileys. De meeste stoppen bij de eerste.', 'The form with smileys. Most stop at the first.')],
      [L('Leren: geleerd?', 'Learning: learned it?'), L('Kunnen ze uitleggen of voordoen hoe het moet?', 'Can they explain or show how it is done?')],
      [L('Gedrag: doen ze het?', 'Behaviour: doing it?'), L('Kijk op de werkplek, een week later, zonder hulp.', 'Look at the workplace, a week later, without help.')],
      [L('Resultaat: beter?', 'Results: better?'), L('Is het werk beter: minder fouten, minder overdoen?', 'Is the work better: fewer faults, less rework?')],
    ],
    work: L('Na een training over de nieuwe lasinstelling geeft iedereen een acht. Een week later gebruikt de halve nachtploeg nog de oude instelling. Laag één was goed, laag drie niet.', 'After a training on the new weld setting everyone scores it eight out of ten. A week later half the night shift still uses the old one. Layer one was fine, layer three was not.'),
  },

  // Imai, maintenance (SDCA) and improvement (PDCA): the lesson, https://kaizen.com/concept-library/ and https://kaizen.com/insights/standardize-improve-standards/; Kaizen, 1986: https://en.wikipedia.org/wiki/Masaaki_Imai; PDCA after Shewhart and Deming: https://en.wikipedia.org/wiki/PDCA.
  'pm.land.sdca.two': {
    shape: 'curve',
    name: L('SDCA en PDCA', 'SDCA and PDCA'),
    by: L('Naar Masaaki Imai, Kaizen, 1986. PDCA komt van Shewhart en Deming.', 'After Masaaki Imai, Kaizen, 1986. PDCA comes from Shewhart and Deming.'),
    source: 'https://kaizen.com/insights/standardize-improve-standards/',
    alt: L('Trapvormige lijn over de tijd: bij PDCA gaat de prestatie omhoog, bij SDCA blijft ze op dat niveau, daarna volgt de volgende stap.', 'Staircase line over time: during PDCA performance rises, during SDCA it stays at that level, then the next step follows.'),
    draw: {
      y: L('prestatie', 'performance'),
      x: L('tijd', 'time'),
      line: [
        [0, 8],
        [7, 12],
        [18, 36],
        [25, 42],
        [37, 43],
        [50, 43],
        [57, 47],
        [68, 71],
        [75, 77],
        [87, 78],
        [100, 78],
      ],
      zones: [
        { to: 25, label: L('PDCA', 'PDCA') },
        { to: 50, label: L('SDCA', 'SDCA') },
        { to: 75, label: L('PDCA', 'PDCA') },
        { to: 100, label: L('SDCA', 'SDCA') },
      ],
    },
    parts: [
      [L('PDCA', 'PDCA'), L('Plan, Do, Check, Act: de standaard omhoog brengen.', 'Plan, Do, Check, Act: raising the standard.')],
      [L('SDCA', 'SDCA'), L('Standardize, Do, Check, Act: vastleggen, doen, checken en bijsturen.', 'Standardize, Do, Check, Act: fix it, do it, check and correct.')],
      [L('Prestatie over de tijd', 'Performance over time'), L('Na elke PDCA volgt SDCA, anders zakt de winst weg.', 'After every PDCA comes SDCA, or the gain slips away.')],
    ],
    work: L('Een inpaklijn haalt na een verbeterweek meer dozen per uur. De teamleider legt de nieuwe volgorde op één blad vast en kijkt elke dienst of ze gevolgd wordt.', 'A packing line reaches more boxes per hour after an improvement week. The team leader puts the new sequence on one sheet and checks every shift that it is followed.'),
  },

  // The eight steps: https://www.kotterinc.com/methodology/8-steps/ (the words here are those of the lesson). Leading Change, 1996: https://en.wikipedia.org/wiki/John_Kotter. Own experience, support for most steps, no study of the whole: Appelbaum and others, Journal of Management Development, 2012 (abstract, https://api.openalex.org/works/doi:10.1108/02621711211253231).
  'pm.land.change.models': {
    shape: 'steps',
    name: L('De acht stappen van Kotter', 'Kotter’s eight steps'),
    by: L('John Kotter, Leading Change, 1996, op eigen ervaring. Een overzicht uit 2012 vond geen onderzoek dat de acht als geheel toetst.', 'John Kotter, Leading Change, 1996, from his own experience. A 2012 review found no study testing all eight as a whole.'),
    source: 'https://en.wikipedia.org/wiki/John_Kotter',
    alt: L('Drie pijlen onder elkaar met samen acht stappen: van urgentie creëren tot verankeren in hoe dingen werken.', 'Three arrows below each other with eight steps in total: from creating urgency to anchoring it in how things work.'),
    draw: {
      steps: [
        { label: L('1 tot 3', '1 to 3'), ask: L('1 urgentie, 2 een groep, 3 helder beeld', '1 urgency, 2 a group, 3 a clear picture') },
        { label: L('4 tot 6', '4 to 6'), ask: L('4 communiceren, 5 obstakels weg, 6 quick wins', '4 communicate, 5 remove obstacles, 6 quick wins') },
        { label: L('7 en 8', '7 and 8'), ask: L('7 doorzetten, 8 verankeren', '7 keep going, 8 anchor it') },
      ],
    },
    parts: [
      [L('Stap 1 tot 3', 'Steps 1 to 3'), L('1 urgentie, 2 een groep, 3 helder beeld: waarom, wie en waarheen.', '1 urgency, 2 a group, 3 a clear picture: why, who and where to.')],
      [L('Stap 4 tot 6', 'Steps 4 to 6'), L('4 communiceren, 5 obstakels weg, 6 quick wins: snelle zichtbare successen.', '4 communicate, 5 remove obstacles, 6 quick wins: early visible successes.')],
      [L('Stap 7 en 8', 'Steps 7 and 8'), L('7 doorzetten, 8 verankeren in hoe dingen werken.', '7 keep going, 8 anchor it in how things work.')],
      [L('Voor wie', 'For whom'), L('Voor de organisatie. ADKAR kijkt naar één persoon.', 'For the organisation. ADKAR looks at one person.')],
    ],
    work: L('Een fabriek wil digitale werkorders op drie afdelingen. Jij begint niet met training: eerst laat de fabrieksleider zien wat de papieren bonnen nu kosten, en kiest hij een trekkersgroep.', 'A factory wants digital work orders in three departments. You do not start with training: first the plant manager shows what paper slips cost now, and picks a lead group.'),
  },

  // Our own drawing. The dip is a rule of thumb from practice, as the lesson says.
  'pm.land.sustain.dip': {
    shape: 'curve',
    name: L('De dip na drie maanden', 'The three-month dip'),
    own: true,
    by: L('Eigen tekening. Een vuistregel uit de praktijk, geen wet.', 'Our own drawing. A practitioner rule of thumb, not a law.'),
    alt: L('Lijn van het resultaat over de tijd: omhoog tijdens het project, in de maanden erna weer een stuk omlaag.', 'Line of the result over time: up during the project, partly down again in the months after it.'),
    draw: {
      y: L('resultaat', 'result'),
      x: L('tijd', 'time'),
      line: [
        [0, 14],
        [14, 30],
        [30, 68],
        [44, 80],
        [58, 78],
        [72, 62],
        [86, 52],
        [100, 52],
      ],
      zones: [
        { to: 52, label: L('tijdens het project', 'during the project') },
        { to: 100, label: L('3 maanden erna', '3 months later') },
      ],
    },
    parts: [
      [L('Tijdens het project', 'During the project'), L('Iedereen let op. Het resultaat klimt.', 'Everyone pays attention. The result climbs.')],
      [L('3 maanden erna', '3 months later'), L('Aandacht weg, mensen wisselen, uitzonderingen worden gewoontes.', 'Attention moves on, people change jobs, exceptions become habits.')],
      [L('Inplannen', 'Plan for it'), L('Verwacht de dip in je resultaat en houd er vooraf rekening mee, met tijd om terug te komen.', 'Expect the dip in your result and allow for it in advance, with time to come back.')],
    ],
    work: L('Een gieterij had na je project 90% van de orders op tijd, drie maanden later 81%. Je had dat terugkommoment al afgesproken en bespreekt met de teamleider wat is teruggekomen.', 'A foundry had 90% of orders on time after your project, three months later 81%. You had booked that return visit and discuss with the team leader what has crept back.'),
  },
};

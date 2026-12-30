// Model cards of perf.data: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// Most are our own way of drawing the lesson's own list; a maker is named only where the source was opened (29 December 2026).
const L = (nl, en) => ({ nl, en });

export default {
  'perf.data.record.rows': {
    shape: 'steps',
    own: true,
    name: L('Terugwerken naar de regel', 'Working back to the record'),
    alt: L('Vier stappen omlaag: besluit, cijfer, per geval, velden. Je begint bij het besluit en eindigt bij wat er op elke regel moet staan.', 'Four steps down: decision, number, per case, fields. You start at the decision and end at what each record must hold.'),
    draw: { steps: [
      { label: L('Besluit', 'Decision'), ask: L('Welk besluit hangt eraan?', 'Which decision hangs on it?') },
      { label: L('Cijfer', 'Number'), ask: L('Welk cijfer is nodig?', 'Which number is needed?') },
      { label: L('Per geval', 'Each case'), ask: L('Wat staat er per geval?', 'What is there per case?') },
      { label: L('Velden', 'Fields'), ask: L('Dit leg je vast', 'This you record') },
    ] },
    parts: [
      [L('Achteraan beginnen', 'Start at the end'), L('Welk cijfer is nodig? Eerst het besluit, dan pas wat je vastlegt.', 'Which number is needed? First the decision, only then what you record.')],
      [L('Regels onder het cijfer', 'Records under the number'), L('Wat staat er per geval? Een percentage is opgebouwd uit losse gevallen.', 'What is there per case? A percentage is built from single cases.')],
      [L('Velden', 'Fields'), L('Dit leg je vast, en je weet van elk gegeven waarom het er staat.', 'This you record, and you know why each item is there.')],
    ],
    work: L('Besluit: huren we een extra bus? Cijfer: hoeveel ritten te laat vertrekken. Per rit dus de geplande en de echte vertrektijd.', 'Decision: do we hire an extra van? Number: how many trips leave late. So per trip the planned and the real departure time.'),
  },

  'perf.data.routine.back': {
    shape: 'loop',
    own: true,
    name: L('Een blad dat blijft leven', 'A sheet that stays alive'),
    alt: L('Vijf stappen in een ring: kijken, weinig velden, redenen, proefdienst, terugzien, en weer van voren.', 'Five steps in a ring: look, few fields, reasons, trial shift, seen again, and round again.'),
    draw: { steps: [L('Kijken', 'Look'), L('Weinig', 'Few'), L('Redenen', 'Reasons'), L('Proberen', 'Try'), L('Terugzien', 'See back')] },
    parts: [
      [L('Kijken en weinig', 'Look and keep it few'), L('Gebruik wat er al is. Elk veld moet een vraag beantwoorden.', 'Use what already exists. Each field must answer a question.')],
      [L('Redenen', 'Reasons'), L('Een korte lijst in de woorden van de ploeg.', 'A short list in the crew’s own words.')],
      [L('Proberen', 'Try'), L('Eén proefdienst, erbij staan en dezelfde week aanpassen.', 'One trial shift, be there, adjust the same week.')],
      [L('Terugzien', 'See back'), L('Zeg wat er met de regels gebeurt, of dat er niets aan te doen is.', 'Say what happens with the records, or that nothing can be done.')],
    ],
    work: L('Een magazijn turft verkeerde picks. De teamleider zegt bij de dagstart dat stelling 4 opnieuw gelabeld wordt, en door wie.', 'A warehouse tallies wrong picks. At the start of the day the team leader says rack 4 gets new labels, and by whom.'),
  },

  'perf.data.method.ways': {
    shape: 'blocks',
    own: true,
    name: L('Drie manieren om gegevens te halen', 'Three ways to get data'),
    alt: L('Gegevens splitsen in drie: uit een systeem, automatisch en met de hand, elk met waar het goed in is.', 'Data splits into three: from a system, automatically and by hand, each with what it is good at.'),
    draw: {
      note: L('drie manieren', 'three ways'), top: L('Gegevens', 'Data'),
      points: [L('Systeem', 'System'), L('Automatisch', 'Automatic'), L('Met de hand', 'By hand')],
      under: [L('wat geboekt is', 'what was booked'), L('wanneer en hoe lang', 'when and how long'), L('ook het waarom', 'also the why')],
    },
    parts: [
      [L('Systeem', 'System'), L('Goedkoop en al aanwezig, maar het telt volgens zijn eigen definitie.', 'Cheap and already there, but it counts by its own definition.')],
      [L('Automatisch', 'Automatic'), L('Precieze tijden. Je richt het eerst in, en voor het waarom is een mens nodig.', 'Precise times. You set it up first, and the why still needs a person.')],
      [L('Met de hand', 'By hand'), L('Jouw eigen definitie en ook het waarom, maar het kost elke keer tijd.', 'Your own definition and also the why, but it takes time every time.')],
      [L('Kiezen', 'Choosing'), L('Waar is het cijfer voor, wat kost het mensen, wat kan misgaan?', 'What is the number for, what does it cost people, what can go wrong?')],
    ],
    work: L('Hoe vaak een deur van het koelhuis openstaat, meet een sensor. Waarom hij openstond, weet alleen degene die erbij was.', 'How often a cold store door is open, a sensor can measure. Why it stood open, only the person there knows.'),
  },

  'perf.data.burden.drop': {
    shape: 'triage',
    own: true,
    name: L('Stoppen met een formulier', 'Stopping a form'),
    alt: L('Eén vraag: verplicht? Zo ja, dan blijft het en laat je de eis nakijken. Zo nee, dan stoppen, samenvoegen of korter maken.', 'One question: compulsory? If yes, it stays and you have the requirement checked. If no: stop, merge or shorten.'),
    draw: {
      ask: L('Is het verplicht?', 'Is it compulsory?'), yes: L('ja', 'yes'), no: L('nee', 'no'),
      keep: L('Houden', 'Keep'), keepNote: L('eerst de eis laten nakijken', 'first have the requirement checked'),
      ways: [L('Stoppen', 'Stop'), L('Samenvoegen', 'Merge'), L('Korter', 'Shorter')],
    },
    parts: [
      [L('Eerst de eis', 'The requirement first'), L('Is het verplicht? Door wet, klant of norm? Eerst de eis laten nakijken.', 'Is it compulsory? By law, customer or standard? First have the requirement checked.')],
      [L('Wie beslist', 'Who decides'), L('De proceseigenaar, niet wie er genoeg van heeft.', 'The process owner, not whoever is fed up with it.')],
      [L('Niet verplicht', 'Not compulsory'), L('Dan stop je het formulier, voeg je het samen of maak je het korter.', 'Then you stop the form, merge it or make it shorter.')],
      [L('Opschrijven', 'Write it down'), L('Wat stopt, waarom, en wanneer je terugkijkt.', 'What stops, why, and when you look back.')],
    ],
    work: L('Een receptie houdt een bezoekersschrift en een inlogscherm bij. Eerst nakijken wat de brandveiligheid vraagt, dan pas samenvoegen.', 'A reception keeps a visitor book and a sign-in screen. First check what fire safety requires, only then merge.'),
  },

  'perf.data.error.spots': {
    shape: 'blocks',
    own: true,
    name: L('Drie zwakke plekken', 'Three weak spots'),
    alt: L('Een registratie heeft drie zwakke plekken: vergeten, schatten en kiezen, elk met zijn gevolg voor het cijfer.', 'A record has three weak spots: forgetting, guessing and choosing, each with its effect on the number.'),
    draw: {
      note: L('drie zwakke plekken', 'three weak spots'), top: L('Registratie', 'Record'),
      points: [L('Vergeten', 'Forgetting'), L('Schatten', 'Guessing'), L('Kiezen', 'Choosing')],
      under: [L('te laag', 'too low'), L('uit het hoofd', 'from memory'), L('andere oorzaak', 'wrong cause')],
    },
    parts: [
      [L('Vergeten', 'Forgetting'), L('Iets gebeurt wel, maar niemand zet het op de lijst.', 'Something does happen, but nobody puts it on the list.')],
      [L('Schatten', 'Guessing'), L('De tijd is achteraf bedacht, uit het hoofd, in plaats van gemeten.', 'The time is thought up afterwards, from memory, instead of measured.')],
      [L('Kiezen', 'Choosing'), L('Uit gemak een reden aanklikken. Je zoekt dan een andere oorzaak dan de echte.', 'Ticking whatever reason is easiest. You then chase the wrong cause.')],
    ],
    work: L('Op een helpdesk staat bijna elk gesprek als “algemene vraag”, de eerste in de lijst. Het aantal klopt, het soort niet.', 'At a help desk almost every call is logged as “general question”, the first on the list. The count is right, the type is not.'),
  },

  'perf.data.goodenough.choices': {
    shape: 'choice',
    own: true,
    name: L('Vier keuzes voor een cijfer', 'Four choices for a number'),
    alt: L('Boom: verandert de fout het besluit niet, dan gebruiken, eventueel met kanttekening. Kan hij het omdraaien, dan repareren of niet meer tonen.', 'Tree: if the error does not change the decision, use it, perhaps with a caveat. If it can turn it, repair or stop showing.'),
    draw: { branches: [
      { label: L('Zelfde besluit', 'Same decision'), leaves: [
        { when: L('geen uitleg nodig', 'no note needed'), label: L('Gebruiken', 'Use it') },
        { when: L('lezer moet iets weten', 'reader must know'), label: L('Met kanttekening', 'With a caveat') },
      ] },
      { label: L('Kan omdraaien', 'Can turn round'), leaves: [
        { when: L('te herstellen', 'can be fixed'), label: L('Eerst repareren', 'Repair first') },
        { when: L('niet te herstellen', 'cannot be fixed'), label: L('Niet meer tonen', 'Stop showing') },
      ] },
    ] },
    parts: [
      [L('Zelfde besluit', 'Same decision'), L('Gebruik het cijfer. Geen uitleg nodig, of met kanttekening als de lezer iets moet weten.', 'Use the number. No note needed, or with a caveat if the reader must know something.')],
      [L('Kan omdraaien', 'Can turn round'), L('Is het te herstellen, dan eerst repareren. Anders niet meer tonen.', 'If it can be fixed, repair first. Otherwise stop showing it.')],
      [L('Wie beslist', 'Who decides'), L('Jij stelt voor, wie het cijfer beheert kiest.', 'You propose, whoever looks after the number chooses.')],
    ],
    work: L('Een teller bij de poort mist fietsers. Voor het aantal vrachtwagens maakt dat niets uit, voor de fietsenstalling wel.', 'A counter at the gate misses cyclists. For the number of lorries it does not matter, for the bike shed it does.'),
  },

  'perf.data.goodenough.five': {
    shape: 'numbered',
    own: true,
    name: L('Vijf vragen bij een cijfer', 'Five questions for a number'),
    alt: L('Lijst van vijf vragen: waar komt het vandaan, wat telt mee, wat ontbreekt, welke kant op, welk besluit.', 'List of five questions: where from, what counts, what is missing, which way, which decision.'),
    draw: { rows: [
      { label: L('Bron', 'Source'), note: L('Waar komt het vandaan?', 'Where does it come from?') },
      { label: L('Telling', 'Count'), note: L('Wat telt mee, en wat niet?', 'What counts, and what does not?') },
      { label: L('Gat', 'Gap'), note: L('Wat ontbreekt?', 'What is missing?') },
      { label: L('Richting', 'Direction'), note: L('Naar welke kant trekt een fout?', 'Which way would a mistake pull?') },
      { label: L('Besluit', 'Decision'), note: L('Zou de fout het veranderen?', 'Would the mistake change it?') },
    ] },
    parts: [
      [L('Bron en telling', 'Source and count'), L('Zonder herkomst en telregel weet je niet wat er staat.', 'Without origin and counting rule you do not know what it says.')],
      [L('Gat en richting', 'Gap and direction'), L('Naar welke kant trekt een fout? Ontbreekt er iets, dan wijkt het cijfer één kant op.', 'Which way would a mistake pull? If something is missing, the number leans one way.')],
      [L('Besluit', 'Decision'), L('Welk besluit hangt eraan, en zou de fout het veranderen?', 'Which decision hangs on it, and would the mistake change it?')],
      [L('Uit de praktijk', 'From practice'), L('Een handige lijst, niet in onderzoek getest.', 'A handy list, not tested in research.')],
    ],
    work: L('Een wethouder noemt 4.000 bezoekers. Vraag of de teller bij de ingang ook het personeel meetelt, en of dat uitmaakt.', 'An alderman quotes 4,000 visitors. Ask whether the counter at the door includes staff, and whether that matters.'),
  },

  'perf.data.extract.ask': {
    shape: 'numbered',
    own: true,
    name: L('Vier dingen in je vraag', 'Four things in your request'),
    alt: L('Lijst van vier: welke regels, welke periode, welke velden, welke filters.', 'List of four: which records, which period, which fields, which filters.'),
    draw: { rows: [
      { label: L('Regels', 'Records'), note: L('Eén regel per wat?', 'One line per what?') },
      { label: L('Periode', 'Period'), note: L('Van wanneer tot wanneer?', 'From when to when?') },
      { label: L('Velden', 'Fields'), note: L('Welke kolommen?', 'Which columns?') },
      { label: L('Filters', 'Filters'), note: L('Wat doet wel en niet mee?', 'What is in and what is out?') },
    ] },
    parts: [
      [L('Regels en periode', 'Records and period'), L('Eén regel per wat? Van wanneer tot wanneer? Zeg op welke datum je telt.', 'One line per what? From when to when? Say which date you count on.')],
      [L('Velden en filters', 'Fields and filters'), L('Welke kolommen? Wat doet wel en niet mee? Denk aan geannuleerde orders.', 'Which columns? What is in and what is out? Think of cancelled orders.')],
      [L('Waarom en wanneer', 'Why and when'), L('Zeg wat je wilt weten en wanneer: de ander kan dan waarschuwen.', 'Say what you want to know and by when: then they can warn you.')],
    ],
    work: L('Aan de winkelchef: één regel per retour, van juli, met artikel, datum en reden, zonder ruilingen. Ik zoek wat het vaakst terugkomt.', 'To the shop manager: one line per return, July, with item, date and reason, no swaps. I want what comes back most.'),
  },

  'perf.data.extract.edges': {
    shape: 'flags',
    own: true,
    name: L('Een uitdraai nakijken', 'Checking an extract'),
    alt: L('Tabel met bestellingen waarin vier fouten zijn gemerkt: een datum buiten de periode, een leeg veld, een dubbele regel en een onmogelijk aantal.', 'Table of orders with four faults marked: a date outside the period, an empty field, a double line and an impossible count.'),
    draw: {
      head: [L('Order', 'Order'), L('Datum', 'Date'), L('Aantal', 'Count')],
      rows: [
        { cells: ['1', '28-4', '5'], mark: 1, col: 1 },
        { cells: ['2', '3-5', L('leeg', 'empty')], mark: 2, col: 2 },
        { cells: ['3', '9-5', '12'], mark: 0, col: 0 },
        { cells: ['3', '9-5', '12'], mark: 3, col: 0 },
        { cells: ['4', '17-5', '-6'], mark: 4, col: 2 },
      ],
      legend: [L('Randen', 'Edges'), L('Leeg', 'Empty'), L('Dubbel', 'Double'), L('Onmogelijk', 'Impossible')],
    },
    parts: [
      [L('Randen', 'Edges'), L('Passen de eerste en de laatste datum bij je periode?', 'Do the first and last date fit your period?')],
      [L('Leeg en dubbel', 'Empty and double'), L('Tel de lege velden en zoek twee keer dezelfde gebeurtenis.', 'Count the empty fields and look for the same event twice.')],
      [L('Onmogelijk', 'Impossible'), L('Een aantal onder nul of een datum in de toekomst kan niet bestaan.', 'A count below zero or a date in the future cannot exist.')],
    ],
    work: L('Je vroeg de bestellingen van mei. Voor je iets optelt, loop je deze vier na en zet je erbij wat je met elke fout deed.', 'You asked for the May orders. Before adding anything up you check these four and note what you did with each fault.'),
  },

  'perf.data.reconcile.piles': {
    shape: 'venn',
    own: true,
    name: L('Vier stapels', 'Four piles'),
    alt: L('Twee cirkels, lijst A en lijst B. Links alleen in A, rechts alleen in B, in het midden in beide: gelijk of verschillend.', 'Two circles, list A and list B. Left only in A, right only in B, in the middle in both: equal or different.'),
    draw: {
      a: L('Lijst A', 'List A'), b: L('Lijst B', 'List B'), onlyA: L('Alleen in A', 'Only in A'), onlyB: L('Alleen in B', 'Only in B'),
      same: L('In beide, gelijk', 'In both, equal'), differ: L('In beide, anders', 'In both, different'), key: L('gekoppeld op één sleutel, zoals het ordernummer', 'matched on one key, such as the order number'),
    },
    parts: [
      [L('In beide, gelijk', 'In both, equal'), L('Klaar. Hier hoef je niets mee.', 'Done. Nothing to do here.')],
      [L('In beide, anders', 'In both, different'), L('Zelfde nummer, andere inhoud, zoals een andere einddatum. Zoek de oorzaak.', 'Same number, other content, such as another end date. Find the cause.')],
      [L('Alleen in A of B', 'Only in A or B'), L('Neem een paar regels uit lijst A of lijst B en zoek de oorzaak.', 'Take a few records from list A or list B and find the cause.')],
      [L('De sleutel', 'The key'), L('Gekoppeld op één sleutel, zoals het ordernummer. Daarna tellen per oorzaak.', 'Matched on one key, such as the order number. Then count per cause.')],
    ],
    work: L('De ledenlijst en de bank verschillen. Zoek per lidnummer: wie betaalt maar niet op de lijst staat, en andersom.', 'The member list and the bank differ. Search per member number: who pays but is not listed, and the other way round.'),
  },

  'perf.data.summary.three': {
    shape: 'threemarks',
    own: true,
    name: L('Drie vragen, drie cijfers', 'Three questions, three numbers'),
    alt: L('Tien wachttijden als stippen met drie strepen: de mediaan, de belofte en het 90e percentiel.', 'Ten waiting times as dots with three lines: the median, the promise and the 90th percentile.'),
    draw: {
      values: [4, 5, 6, 7, 8, 10, 11, 14, 18, 31], promise: 12, unit: L('dagen', 'days'), of: L('van', 'of'),
      median: L('Mediaan', 'Median'), share: L('Op tijd', 'On time'), worst: L('90e percentiel', '90th percentile'),
    },
    parts: [
      [L('Mediaan', 'Median'), L('Wat is normaal? De middelste waarde op volgorde.', 'What is normal? The middle value in order.')],
      [L('Op tijd', 'On time'), L('Houden we onze belofte? Hier is die 12 dagen.', 'Do we keep our promise? Here it is 12 days.')],
      [L('90e percentiel', '90th percentile'), L('Hoe erg kan het worden? Negen van de tien zijn dan klaar.', 'How bad can it get? Nine out of ten are done by then.')],
    ],
    work: L('Een huisartsenpost kijkt hoe lang mensen wachten: de gewone wachttijd, hoe vaak binnen een uur, en de uitschieters.', 'A GP night service looks at how long people wait: the usual wait, how often within an hour, and the worst ones.'),
  },
};

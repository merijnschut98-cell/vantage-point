// Model cards of pm.measure: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Our own drawing, to scale: four pieces of 2 hours in a bar of 160 hours, the numbers of this lesson.
  'pm.measure.flowbasics.times': {
    shape: 'strip',
    name: L('Doorlooptijd en bewerkingstijd', 'Lead time and process time'),
    own: true,
    by: L('Eigen tekening, op schaal', 'Our own drawing, to scale'),
    alt: L('Een lange balk van 160 uur met vier smalle streepjes werk. Tegen elkaar geschoven zijn de streepjes samen 8 uur.', 'A long bar of 160 hours with four narrow stripes of work. Pushed together the stripes are 8 hours.'),
    draw: {
      total: 160,
      pieces: [{ at: 18, size: 2 }, { at: 52, size: 2 }, { at: 112, size: 2 }, { at: 144, size: 2 }],
      whole: { label: L('doorlooptijd', 'lead time'), value: L('160 uur', '160 hours') },
      work: { label: L('bewerkingstijd', 'process time'), value: L('8 uur', '8 hours') },
      wait: L('wachten', 'waiting'),
    },
    parts: [
      [L('Doorlooptijd', 'Lead time'), L('De hele balk: 160 uur, dus 20 werkdagen van binnenkomst tot vertrek.', 'The whole bar: 160 hours, so 20 working days from entering to leaving.')],
      [L('Bewerkingstijd', 'Process time'), L('De vier streepjes, samen 8 uur. Alleen dan werkt er iemand aan.', 'The four stripes, 8 hours together. Only then is someone working on it.')],
      [L('Wachttijd', 'Waiting time'), L('Alles tussen de streepjes: 152 uur ligt het werk stil. Daar valt de meeste tijd te winnen.', 'All between the stripes: the work lies still for 152 hours. Most time can be won there.')],
    ],
    work: L('In een machinefabriek volg je één pompsteun. Hij is tien werkdagen onderweg en wordt nog geen uur bewerkt. De rest van de tijd ligt hij in een krat tussen de machines.', 'In a machine shop you follow one pump bracket. It is on the way for ten working days, with under an hour of machining. The rest of the time it lies in a crate.'),
  },
  // The law and its year: https://en.wikipedia.org/wiki/Little%27s_law. A block is what is finished in a week: 120 is 4 blocks of 30, 60 is 2.
  'pm.measure.little.law': {
    shape: 'pipe',
    name: L('De wet van Little', 'Little’s law'),
    by: L('Naar John Little, die de wet in 1961 bewees', 'After John Little, who proved the law in 1961'),
    source: 'https://en.wikipedia.org/wiki/Little%27s_law',
    alt: L('Twee buizen waar 30 per week uitgaat. Met 120 open, vier blokjes van 30, duurt het 4 weken. Met 60 open 2 weken.', 'Two pipes that let out 30 a week. With 120 open, four blocks of 30, it takes 4 weeks. With 60 open, 2 weeks.'),
    draw: {
      time: L('doorlooptijd', 'lead time'),
      sum: L('onderhanden werk ÷ throughput', 'work in progress ÷ throughput'),
      rate: 30,
      out: L('per week', 'a week'),
      pipes: [
        { open: 120, label: L('120 open', '120 open'), time: L('4 weken', '4 weeks') },
        { open: 60, label: L('60 open', '60 open'), time: L('2 weken', '2 weeks') },
      ],
    },
    parts: [
      [L('Onderhanden werk', 'Work in progress'), L('Alles in de buis: gestart en nog niet klaar. Elk blokje is 30 aanvragen.', 'Everything in the pipe: started and not finished. Each block is 30 requests.')],
      [L('Throughput', 'Throughput'), L('Wat er per week klaar komt. Bij beide buizen is dat één blokje.', 'What gets finished in a week. For both pipes that is one block.')],
      [L('Doorlooptijd', 'Lead time'), L('Vier blokjes, elke week één eruit: 4 weken. Met de helft in de buis 2 weken.', 'Four blocks, one out each week: 4 weeks. With half of it in the pipe, 2 weeks.')],
      [L('Let op', 'Note'), L('De wet klopt voor een stabiel proces en geeft een gemiddelde. Eén aanvraag kan langer of korter duren.', 'The law holds for a stable process and gives an average. One request may take longer or shorter.')],
    ],
    work: L('In een fabriek liggen 200 halve producten tussen de machines en komen er 40 per dag klaar. Een product is dus gemiddeld 5 werkdagen onderweg. Wil je dat korter? Start er minder tegelijk.', 'In a factory 200 half-finished products lie between the machines and 40 are finished a day. So a product takes 5 working days on average. Want that shorter? Start fewer at once.'),
  },
  // The three kinds of measure: https://www.ihi.org/library/model-for-improvement/establishing-measures. Another case than the quotes of the lesson, which come back in its questions.
  'pm.measure.metrics.balancing': {
    shape: 'blocks',
    name: L('Uitkomst, proces en tegenmaat', 'Outcome, process and balancing measure'),
    by: L('Naar de drie soorten maten van het IHI (Institute for Healthcare Improvement)', 'After the three types of measures of the IHI (Institute for Healthcare Improvement)'),
    source: 'https://www.ihi.org/library/model-for-improvement/establishing-measures',
    alt: L('Eén project bovenaan met drie soorten maten eronder: uitkomstmaat, procesmaat en tegenmaat, elk met wat hij laat zien.', 'One project on top with three kinds of measure below: outcome, process and balancing measure, each with what it shows.'),
    draw: {
      note: L('drie soorten maten', 'three kinds of measure'),
      top: L('Het project', 'The project'),
      points: [L('Uitkomstmaat', 'Outcome measure'), L('Procesmaat', 'Process measure'), L('Tegenmaat', 'Balancing measure')],
      under: [L('wat de klant voelt', 'what the customer feels'), L('lopen de stappen zoals gepland?', 'do the steps run as planned?'), L('wat slechter kan worden', 'what could get worse')],
    },
    parts: [
      [L('Uitkomstmaat', 'Outcome measure'), L('Wat de klant voelt. Hieraan zie je of het project iets oplevert.', 'What the customer feels. This tells you if the project delivers.')],
      [L('Procesmaat', 'Process measure'), L('Lopen de stappen zoals gepland? Hieraan zie je of er echt anders gewerkt wordt.', 'Do the steps run as planned? This tells you if people really work differently.')],
      [L('Tegenmaat', 'Balancing measure'), L('Wat slechter kan worden door de verandering. Zo merk je het als je het probleem alleen verplaatst.', 'What could get worse because of the change. So you notice when you only move the problem.')],
    ],
    work: L('Een spuitgieterij wil korter omstellen. De uitkomstmaat is de stilstand per omstelling, de procesmaat hoe vaak het gereedschap klaarlag, en de tegenmaat de afkeur in het eerste uur daarna.', 'A moulding shop wants shorter changeovers. The outcome measure is the stop per changeover, the process measure how often the tools were ready, the balancing measure the scrap in the first hour after.'),
  },
  // Our own drawing: a lognormal shape with median 6.2 days and spread 0.715, so the average is 8.0 days and 85% is at 13.0 days. x: 5 units a day.
  'pm.measure.metrics.percentile': {
    shape: 'curve',
    name: L('Gemiddelde en 85e percentiel', 'Average and 85th percentile'),
    own: true,
    by: L('Eigen tekening, met verzonnen offertes', 'Our own drawing, with made-up quotes'),
    alt: L('Een lijn met een top links en een lange staart naar rechts. Het gemiddelde ligt op 8 dagen, het 85e percentiel op 13 dagen.', 'A line with a peak on the left and a long tail to the right. The average is at 8 days, the 85th percentile at 13 days.'),
    draw: {
      y: L('offertes', 'quotes'),
      x: L('dagen', 'days'),
      zones: [
        { to: 65, label: L('85% van de offertes', '85% of the quotes') },
        { to: 100, label: L('langzame staart', 'slow tail') },
      ],
      line: [[0, 0], [4, 7.9], [8, 39.9], [13, 70.6], [18.5, 80], [25, 73.4], [32.5, 59], [40, 45.1], [50, 30.7], [65, 17.3], [80, 10], [100, 5]],
      marks: [
        { x: 40, y: 92, name: L('gemiddelde', 'average'), value: L('8 dagen', '8 days') },
        { x: 65, y: 64, name: L('85e percentiel', '85th percentile'), value: L('13 dagen', '13 days') },
      ],
    },
    parts: [
      [L('Gemiddelde', 'Average'), L('Hier 8 dagen. De vele korte tijden trekken het omlaag, dus van de trage offertes merk je weinig.', 'Here 8 days. The many short times pull it down, so you notice little of the slow quotes.')],
      [L('85e percentiel', '85th percentile'), L('Binnen 13 dagen is 85% van de offertes klaar. Zo zie je ook hoe lang het vaak duurt.', 'Within 13 days 85% of the quotes are done. So you also see how long it often takes.')],
      [L('De langzame staart', 'The slow tail'), L('De 15% die nog langer duurt. Juist die klanten onthouden het.', 'The 15% that take even longer. Those are the customers who remember it.')],
    ],
    work: L('Een werkplaats meldt dat een reparatie gemiddeld 3 dagen duurt. Je zet er veertig op volgorde: pas na 9 dagen is 85% klaar. Voortaan noemt de chef beide getallen.', 'A workshop reports that a repair takes 3 days on average. You put forty of them in order: only after 9 days are 85% done. From now on the manager quotes both numbers.'),
  },
  // Ohno's seven and the eighth, "unused skills", added later; TIM WOODS: https://en.wikipedia.org/wiki/Muda_(Japanese_term). Names and order of the lesson.
  'pm.measure.walk.eight': {
    shape: 'tiles',
    name: L('De acht verspillingen', 'The eight wastes'),
    by: L('Naar Taiichi Ohno (Toyota). Ezelsbrug: TIM WOODS, de Engelse beginletters (S = skills)', 'After Taiichi Ohno (Toyota). Memory aid: TIM WOODS, the first letters (S = skills)'),
    source: 'https://en.wikipedia.org/wiki/Muda_(Japanese_term)',
    alt: L('Acht even grote vakken met elk een teken: transport, voorraad, beweging, wachten, overproductie, overbewerking, fouten en, later toegevoegd, onbenut talent.', 'Eight equal tiles, each with a sign: transport, inventory, motion, waiting, overproduction, overprocessing, defects and, added later, unused talent.'),
    draw: {
      tiles: [
        { label: L('transport', 'transport'), sign: 'truck' },
        { label: L('voorraad', 'inventory'), sign: 'pile' },
        { label: L('beweging', 'motion'), sign: 'walk' },
        { label: L('wachten', 'waiting'), sign: 'clock' },
        { label: L('overproductie', 'overproduction'), sign: 'extra' },
        { label: L('overbewerking', 'overprocessing'), sign: 'twice' },
        { label: L('fouten', 'defects'), sign: 'cross' },
        { label: L('onbenut talent', 'unused talent'), sign: 'bulb', later: L('kwam er later bij', 'added later') },
      ],
    },
    parts: [
      [L('Transport en beweging', 'Transport and motion'), L('Bij transport verplaats je spullen. Bij beweging lopen of reiken mensen.', 'Transport is moving things. Motion is people walking or reaching.')],
      [L('Voorraad en wachten', 'Inventory and waiting'), L('Bij voorraad ligt er te veel. Bij wachten staat het werk of een mens stil.', 'Inventory is too much lying around. Waiting is work or a person standing still.')],
      [L('Overproductie en overbewerking', 'Overproduction and overprocessing'), L('Te veel of te vroeg maken, en iets twee keer of te mooi doen.', 'Making too much or too early, and doing something twice or too well.')],
      [L('Fouten', 'Defects'), L('Alles wat je moet weggooien of overdoen.', 'Everything you have to throw away or do again.')],
      [L('Onbenut talent', 'Unused talent'), L('Ideeën en vaardigheden waar niemand om vraagt. Deze achtste kwam er later bij, na de zeven van Ohno.', 'Ideas and skills nobody asks for. This eighth one was added later to Ohno’s seven.')],
    ],
    work: L('Je volgt één order bij een plaatwerker. De heftruck zet platen twee keer om (transport), iemand zoekt zijn mal (beweging) en er worden tien stuks extra gebogen (overproductie).', 'At a sheet-metal shop you follow one order. A forklift moves the sheets twice (transport), someone looks for his jig (motion) and ten extra pieces are bent (overproduction).'),
  },
  // Lanes with arrows between them, and the name from Rummler and Brache (1990): https://en.wikipedia.org/wiki/Swimlane. The lanes are those of this lesson.
  'pm.measure.map.lanes': {
    shape: 'lanes',
    name: L('Swimlane-kaart', 'Swimlane map'),
    by: L('Naar Geary Rummler en Alan Brache, die de kaart in 1990 deze naam gaven', 'After Geary Rummler and Alan Brache, who gave the map this name in 1990'),
    source: 'https://en.wikipedia.org/wiki/Swimlane',
    alt: L('Vier banen onder elkaar met vijf stappen. Elke pijl gaat naar een andere baan en daar staat een zandloper: daar wacht het werk.', 'Four lanes below each other with five steps. Every arrow goes to another lane, with an hourglass at the crossing: work waits there.'),
    draw: {
      lanes: [L('klantenservice', 'customer service'), L('planbureau', 'planning office'), L('ontwerp', 'design'), L('monteurs', 'crews')],
      steps: [
        { lane: 0, label: L('ontvangen', 'receive') },
        { lane: 1, label: L('controleren', 'check') },
        { lane: 2, label: L('tekenen', 'draw') },
        { lane: 1, label: L('inplannen', 'schedule') },
        { lane: 3, label: L('aansluiten', 'connect') },
      ],
      wait: L('hier wacht het werk vaak', 'work often waits here'),
    },
    parts: [
      [L('Baan', 'Lane'), L('Eén persoon of afdeling. Je ziet meteen wie wat doet.', 'One person or department. You see at once who does what.')],
      [L('Vak', 'Box'), L('Eén stap, zoals tekenen of aansluiten. Eronder zet je je cijfers, zoals de bewerkingstijd.', 'One step, such as draw or connect. Below it you put your figures, such as the process time.')],
      [L('Overdracht', 'Hand-off'), L('Een pijl naar een andere baan. Let op de zandloper: hier wacht het werk vaak.', 'An arrow to another lane. Look for the hourglass: work often waits here.')],
      [L('Zo lees je hem', 'How to read it'), L('Tel de zandlopers. Vraag daar als eerste hoe lang het werk blijft liggen.', 'Count the hourglasses. Ask there first how long the work stays lying.')],
    ],
    work: L('In een garage teken je één reparatie, samen met de mensen die het doen. Het sleutelen kost een uur. Bij balie, magazijn en monteur ligt de klus samen drie dagen te wachten.', 'In a garage you draw one repair, together with the people who do it. The repair takes an hour. Between front desk, stockroom and mechanic the job waits three days in all.'),
  },
  // What is in such a plan (what, how measured, who): https://sixsigmastudyguide.com/data-collection-plan/ and https://citoolkit.com/templates/data-collection-plan-template/. The columns and the values are those of this lesson.
  'pm.measure.plan.table': {
    shape: 'sheet',
    name: L('Dataverzamelplan', 'Data collection plan'),
    by: L('Een vast onderdeel van Measure in Six Sigma', 'A standard part of Measure in Six Sigma'),
    source: 'https://sixsigmastudyguide.com/data-collection-plan/',
    alt: L('Eén ingevulde regel van een plan, onder elkaar: wat precies, bron, wie verzamelt, hoe lang en hoeveel, en hoe vastgelegd.', 'One filled-in row of a plan, listed downwards: what exactly, source, who collects it, how long and how many, and how it is recorded.'),
    draw: {
      widths: [112, 184],
      rows: [
        { cells: [L('wat precies', 'what exactly'), L('doorlooptijd in werkdagen', 'lead time in working days')] },
        { cells: [L('bron', 'source'), L('tijdstempels van het planningssysteem', 'planning system stamps')] },
        { cells: [L('wie verzamelt', 'who collects it'), L('dienstdoende planner', 'planner on duty')] },
        { cells: [L('hoe lang en hoeveel', 'how long and how many'), L('20 werkdagen met zo’n 10 aanvragen per dag', '20 working days with about 10 requests a day')] },
        { cells: [L('hoe vastgelegd', 'how it is recorded'), L('één regel per aanvraag op een turflijst', 'one line per request on a check sheet')] },
      ],
    },
    parts: [
      [L('Wat precies', 'What exactly'), L('De maat, met de definitie erbij, zodat iedereen hetzelfde telt.', 'The measure with its definition, so that everyone counts the same thing.')],
      [L('Bron', 'Source'), L('Waar het getal vandaan komt. Controleer tien items met de hand voordat je een systeem gelooft.', 'Where the number comes from. Check ten items by hand before you believe a system.')],
      [L('Wie verzamelt', 'Who collects it'), L('Eén rol of naam. Anders denkt iedereen dat een ander het doet.', 'One role or name. Otherwise everyone thinks someone else is doing it.')],
      [L('Hoe lang en hoeveel', 'How long and how many'), L('Reken vooraf uit wat het oplevert. Hier: 20\u00a0×\u00a010 = 200 aanvragen.', 'Work out in advance what it gives. Here: 20\u00a0×\u00a010 = 200 requests.')],
      [L('Hoe vastgelegd', 'How it is recorded'), L('Met de hand op een turflijst, of als export uit het systeem.', 'By hand on a check sheet, or as an extract from the system.')],
    ],
    work: L('Afkeur bij een spuitgietmachine. Wat: afgekeurde stuks per matrijs. Bron: de afkeurbak. Wie: de operator. Hoe lang: vier weken, elke dienst. Hoe: een turflijst naast de machine.', 'Scrap at a moulding machine. What: rejected parts per mould. Source: the scrap bin. Who: the operator. How long: four weeks, every shift. How: a check sheet at the machine.'),
  },
};

// Model cards of pm.measure: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 25 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Our own drawing with the numbers of this lesson. The four pieces are 1.25 of 100 units wide each, so 5 in total: 8 of 160 hours.
  'pm.measure.flowbasics.times': {
    shape: 'curve',
    name: L('Doorlooptijd en bewerkingstijd', 'Lead time and process time'),
    own: true,
    by: L('Eigen tekening.', 'Our own drawing.'),
    alt: L('Een lange platte lijn van 160 uur met vier smalle pieken. Alleen op de pieken wordt aan de aanvraag gewerkt: samen 8 uur.', 'A long flat line of 160 hours with four narrow peaks. Work on the request happens only at the peaks: 8 hours together.'),
    draw: {
      y: L('bewerkingstijd: samen 8 uur', 'process time: 8 hours in all'),
      x: L('tijd: plat = wachten', 'time: flat = waiting'),
      zones: [{ to: 100, label: L('doorlooptijd: 160 uur', 'lead time: 160 hours') }],
      line: [[0, 8], [11.4, 8], [12, 8], [12, 12], [12, 24], [12, 44], [12, 56], [12, 60], [13.25, 60], [13.25, 56], [13.25, 44], [13.25, 24], [13.25, 12], [13.25, 8], [13.85, 8], [36.4, 8], [37, 8], [37, 12], [37, 24], [37, 44], [37, 56], [37, 60], [38.25, 60], [38.25, 56], [38.25, 44], [38.25, 24], [38.25, 12], [38.25, 8], [38.85, 8], [64.4, 8], [65, 8], [65, 12], [65, 24], [65, 44], [65, 56], [65, 60], [66.25, 60], [66.25, 56], [66.25, 44], [66.25, 24], [66.25, 12], [66.25, 8], [66.85, 8], [89.4, 8], [90, 8], [90, 12], [90, 24], [90, 44], [90, 56], [90, 60], [91.25, 60], [91.25, 56], [91.25, 44], [91.25, 24], [91.25, 12], [91.25, 8], [91.85, 8], [100, 8]],
    },
    parts: [
      [L('Doorlooptijd', 'Lead time'), L('Van binnenkomst tot vertrek. Hier de doorlooptijd: 160 uur, 20 werkdagen.', 'From entering to leaving. Here the lead time: 160 hours, 20 working days.')],
      [L('Bewerkingstijd', 'Process time'), L('De vier pieken. Hier de bewerkingstijd: samen 8 uur echt werk.', 'The four peaks. Here the process time: 8 hours in all of real work.')],
      [L('Wachttijd', 'Waiting time'), L('Onderaan, tijd: plat = wachten. Daar valt het meest te winnen.', 'Along the bottom, time: flat = waiting. Most can be won there.')],
    ],
    work: L('In een machinefabriek volgt een consultant één pompsteun: tien werkdagen onderweg, nog geen uur bewerkt. De rest staat hij in kratten tussen de machines.', 'In a machine shop a consultant follows one pump bracket: ten working days on the way, under an hour of machining. The rest it sits in crates between machines.'),
  },
  // The law and its year: https://en.wikipedia.org/wiki/Little%27s_law. 120 and 60 open at 30 a week are 4 and 2 weeks.
  'pm.measure.little.law': {
    shape: 'shrink',
    name: L('De wet van Little', 'Little’s law'),
    by: L('John Little, bewijs uit 1961', 'John Little, proof from 1961'),
    source: 'https://en.wikipedia.org/wiki/Little%27s_law',
    alt: L('Twee balken: met 120 open aanvragen duurt het 4 weken, met 60 open 2 weken, steeds bij 30 afgerond per week.', 'Two bars: with 120 open requests it takes 4 weeks, with 60 open 2 weeks, each at 30 finished per week.'),
    draw: {
      unit: L('weken', 'weeks'),
      bars: [
        { value: 4, label: L('120 open', '120 open') },
        { value: 2, label: L('60 open', '60 open'), step: L('60 minder, nog steeds 30 per week af', '60 fewer, still 30 finished a week') },
      ],
    },
    parts: [
      [L('Onderhanden werk', 'Work in progress'), L('Gestart en nog niet klaar: eerst 120 open, daarna 60 open.', 'Started and not finished: first 120 open, then 60 open.')],
      [L('Throughput', 'Throughput'), L('Wat klaar komt. Hier: 60 minder, nog steeds 30 per week af.', 'What gets finished. Here: 60 fewer, still 30 finished a week.')],
      [L('Doorlooptijd', 'Lead time'), L('Gemiddeld: 120 ÷ 30 = 4 weken, 60 ÷ 30 = 2 weken.', 'On average: 120 ÷ 30 = 4 weeks, 60 ÷ 30 = 2 weeks.')],
      [L('Voorwaarde', 'Condition'), L('Een stabiel proces. Het zegt niets over één aanvraag.', 'A stable process. It says nothing about one request.')],
    ],
    work: L('In een fabriek liggen 200 halve producten tussen de machines en komen er 40 per dag klaar. Een product is dus gemiddeld 5 werkdagen onderweg.', 'In a factory 200 half-finished products lie between the machines and 40 are finished a day. So a product is on the way 5 working days on average.'),
  },
  // The three kinds of measure: https://www.ihi.org/resources/how-to-improve/model-for-improvement-establishing-measures. The examples are those of the table this card replaces.
  'pm.measure.metrics.set': {
    shape: 'blocks',
    name: L('Uitkomst, proces en tegenmaat', 'Outcome, process and balancing measure'),
    by: L('Model for Improvement van het IHI (Institute for Healthcare Improvement)', 'Model for Improvement of the IHI (Institute for Healthcare Improvement)'),
    source: 'https://www.ihi.org/resources/how-to-improve/model-for-improvement-establishing-measures',
    alt: L('Eén project bovenaan met drie soorten maat eronder: uitkomstmaat, procesmaat en tegenmaat, elk met wat hij laat zien.', 'One project on top with three kinds of measure below: outcome, process and balancing measure, each with what it shows.'),
    draw: {
      note: L('drie soorten maten', 'three kinds of measure'),
      top: L('Offertes', 'Quotes'),
      points: [L('Uitkomstmaat', 'Outcome measure'), L('Procesmaat', 'Process measure'), L('Tegenmaat', 'Balancing measure')],
      under: [L('wat de klant voelt', 'what the customer feels'), L('lopen de stappen zoals gepland', 'do the steps run as planned'), L('wat slechter kan worden', 'what could get worse')],
    },
    parts: [
      [L('Uitkomstmaat', 'Outcome measure'), L('Wat de klant voelt: het aandeel offertes dat binnen 10 werkdagen is verstuurd.', 'What the customer feels: the share of quotes sent within 10 working days.')],
      [L('Procesmaat', 'Process measure'), L('Lopen de stappen zoals gepland: % compleet en juist bij de controle.', 'Do the steps run as planned: % complete and accurate at the check.')],
      [L('Tegenmaat', 'Balancing measure'), L('Wat slechter kan worden: het aandeel offertes dat na verzending is herzien.', 'What could get worse: the share of quotes revised after sending.')],
    ],
    work: L('Op een spuitgietafdeling moet het omstellen korter. Je meet de stilstand per omstelling, of het gereedschap klaarlag, en de afkeur in het eerste uur.', 'In a moulding shop the changeover has to get shorter. You measure the stop per changeover, whether the tools were ready, and the scrap in the first hour.'),
  },
  // Our own drawing: a lognormal shape with median 6.2 days and spread 0.715, so the average is 8 days and 85% is at 13 days.
  'pm.measure.metrics.percentile': {
    shape: 'curve',
    name: L('Gemiddelde en 85e percentiel', 'Average and 85th percentile'),
    own: true,
    by: L('Eigen tekening, met een voorbeeldverdeling.', 'Our own drawing, with an example spread.'),
    alt: L('Een lijn met een top links en een lange staart naar rechts. Het gemiddelde ligt op 8 dagen, 85% is binnen 13 dagen klaar.', 'A line with a peak on the left and a long tail to the right. The average is at 8 days, 85% is done within 13 days.'),
    draw: {
      y: L('aantal offertes', 'number of quotes'),
      x: L('dagen, 0 tot 20', 'days, 0 to 20'),
      zones: [
        { to: 40, label: L('tot gemiddeld 8', 'up to average 8') },
        { to: 65, label: L('tot\u00a013: 85%', 'to\u00a013: 85%') },
        { to: 100, label: L('trage 15%', 'slowest 15%') },
      ],
      line: [[0, 0], [4, 7.9], [8, 39.9], [13, 70.6], [18.5, 80], [25, 73.4], [32.5, 59], [40, 45.1], [50, 30.7], [65, 17.3], [80, 10], [100, 5]],
    },
    parts: [
      [L('Gemiddelde', 'Average'), L('Links, tot gemiddeld 8 dagen. De korte tijden verdunnen de lange.', 'On the left, up to average 8 days. The short times water down the long ones.')],
      [L('85e percentiel', '85th percentile'), L('De grens waar een vast deel binnen blijft. Van 0 tot\u00a013: 85% van de offertes.', 'The limit a fixed share stays within. From 0 to\u00a013: 85% of the quotes.')],
      [L('De staart', 'The tail'), L('De trage 15%. De lijn: aantal offertes per aantal dagen, 0 tot 20.', 'The slowest 15%. The line: number of quotes per number of days, 0 to 20.')],
    ],
    work: L('Een werkplaats meldt: reparaties duren gemiddeld 3 dagen. De consultant sorteert er veertig: pas na 9 dagen is 85% klaar. De chef noemt voortaan beide.', 'A workshop reports: repairs take 3 days on average. The consultant sorts forty of them: 85% is only done after 9 days. The manager now quotes both.'),
  },
};

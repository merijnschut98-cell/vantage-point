// Model cards of eng.gridops (running the grid): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. Both pictures are our own; the numbers in them too.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridops.chain.wait': {
    shape: 'strip',
    name: L('Werken en wachten aan een aansluiting', 'Working and waiting on a connection'),
    own: true,
    alt: L('Een lange balk van 30 weken met vier dunne blokjes werk erin. Daaronder staan de blokjes tegen elkaar: samen 3 weken.', 'A long bar of 30 weeks with four thin blocks of work in it. Below, the blocks stand together: 3 weeks in all.'),
    draw: {
      whole: { label: L('doorlooptijd', 'lead time'), value: L('30 weken', '30 weeks') },
      work: { label: L('werk', 'work'), value: L('samen 3 weken', '3 weeks in all') },
      wait: L('wachten', 'waiting'),
      total: 30, pieces: [{ at: 0, size: 0.5 }, { at: 4, size: 1 }, { at: 14, size: 0.5 }, { at: 29, size: 1 }],
    },
    parts: [
      P('De blokjes', 'The blocks', 'In elk blokje is iemand echt bezig, zoals met tekenen of graven. Dat is hier samen 3 weken.', 'In each block someone is actually busy, such as designing or digging: 3 weeks in all.'),
      P('Wachten', 'Waiting', 'Daartussen ligt de order stil. Hij wacht op een ontwerper, een vergunning, een transformator of een schakelmoment.', 'In between the order sits still. It waits for a designer, permit, transformer or switching slot.'),
      P('Doorlooptijd', 'Lead time', 'De hele balk: van aanvraag tot werkende aansluiting. Dat merkt de klant, hier 30 weken.', 'The whole bar: from request to working connection. The customer notices this, here 30 weeks.'),
    ],
    work: L('Een teamleider wil een extra graafploeg om sneller te leveren. Jij tekent deze balk: zelfs als het graven niets meer kost, blijven er 29 van de 30 weken over.', 'A team leader wants an extra digging crew to deliver faster. You draw this bar: even if digging took no time at all, 29 of the 30 weeks would remain.'),
  },

  'eng.gridops.cmbasics.cycle': {
    shape: 'loop',
    name: L('De dagelijkse congestieronde', 'The daily congestion round'),
    own: true,
    alt: L('Een kring van vijf stappen: prognose, beslissen, inkopen, volgen en afrekenen. Daarna begint de ronde opnieuw.', 'A ring of five steps: forecast, decide, buy, watch and settle. Then the round starts again.'),
    draw: { steps: [L('prognose', 'forecast'), L('beslissen', 'decide'), L('inkopen', 'buy'), L('volgen', 'watch'), L('afrekenen', 'settle')] },
    parts: [
      P('Prognose en beslissen', 'Forecast and decide', 'Het team voorspelt de drukte per station. Komt dat boven de grens, dan dreigt een tekort.', 'The team predicts tomorrow’s load per station. If that is above the limit, there is a shortfall.'),
      P('Inkopen', 'Buy', 'Bij een tekort betaalt het team klanten om minder te gebruiken, via GOPACS of een contract.', 'With a shortfall the team pays customers to use less, through GOPACS or a contract.'),
      P('Volgen', 'Watch', 'Op de dag zelf kijkt het team of de belasting zich gedraagt zoals verwacht.', 'On the day itself the team checks whether the load behaves as expected.'),
      P('Afrekenen', 'Settle', 'Achteraf controleert het of de klant echt leverde, en daarna volgt de betaling.', 'Afterwards it checks whether the customer really delivered, and then payment follows.'),
    ],
    work: L('De desk is elke avond laat klaar. Jij loopt met het team één hele ronde door en vraagt bij elke stap waar de tijd heen gaat.', 'The desk finishes late every evening. You walk through one whole round with the team and ask at each step where the time goes.'),
  },

  'eng.gridops.promise.queues': {
    shape: 'queues',
    name: L('Twee rijen', 'Two queues'),
    own: true,
    alt: L('Twee wachtrijen onder elkaar. De bovenste wacht op ruimte in het net, de onderste is werk dat wacht op een ploeg.', 'Two queues, one below the other. The top one waits for room in the grid, the bottom one is work waiting for a crew.'),
    draw: { fix: L('helpt', 'helps'), rows: [
      { name: L('wachtrij voor transportcapaciteit', 'queue for transport capacity'), fix: L('verzwaren en congestiemanagement', 'reinforcement and congestion management') },
      { name: L('werkvoorraad', 'work stock'), fix: L('flow', 'flow') },
    ] },
    parts: [
      P('Wachtrij voor transportcapaciteit', 'Queue for transport capacity', 'Deze klanten kunnen pas verder als er in het net weer ruimte is.', 'These customers can only move on once there is room in the grid again.'),
      P('Werkvoorraad', 'Work stock', 'Deze klussen mogen al, maar er is nog voorbereiding, een ploeg of materiaal nodig.', 'These jobs are allowed already, but still need preparation, a crew or materials.'),
      P('Wat helpt', 'What helps', 'Elke rij heeft zijn eigen middel. Het middel van de ene rij maakt de andere niet korter.', 'Each line has its own remedy. The remedy for one line does not shorten the other.'),
    ],
    work: L('Een klant belt over zijn datum. Zijn aanvraag is goedgekeurd en wacht op een ploeg. Dat is werkvoorraad: een zwaardere transformator maakt zijn datum niet eerder.', 'A customer calls about his date. His request is approved and waits for a crew. That is work stock: a bigger transformer does not bring his date forward.'),
  },

  'eng.gridops.data.asbuilt': {
    shape: 'loop',
    name: L('De lus van late revisie', 'The loop of late as-builts'),
    own: true,
    alt: L('Een kring van vier stappen: klus, late revisie, slechtere kaart en een verrassing in de grond. Daarna begint het opnieuw.', 'A ring of four steps: job, late as-built, worse map and a surprise in the ground. Then it starts again.'),
    draw: { steps: [L('klus', 'job'), L('late revisie', 'late as-built'), L('slechtere kaart', 'worse map'), L('verrassing', 'surprise')] },
    parts: [
      P('Klus', 'Job', 'Een ploeg legt of repareert iets. Wat er nu in de grond ligt, is veranderd.', 'A crew lays or repairs something. What is in the ground has now changed.'),
      P('Late revisie', 'Late as-built', 'De revisietekening komt laat of onvolledig binnen en blijft liggen als verborgen wachtrij.', 'The as-built drawing arrives late or incomplete and sits there as a hidden queue.'),
      P('Slechtere kaart', 'Worse map', 'Het GIS klopt een stukje minder met de straat.', 'The GIS matches the street a little less.'),
      P('Verrassing', 'Surprise', 'De volgende ploeg vindt iets anders dan verwacht. Die klus kost meer tijd en levert weer haast op.', 'The next crew finds something else than expected. That job takes longer and creates new hurry.'),
    ],
    work: L('Een graafploeg zoekt een kabel op de plek van de kaart en vindt niets. Vraag hoeveel weken revisiewerk er nog ligt te wachten.', 'A digging crew looks for a cable where the map shows it and finds nothing. Ask how many weeks of as-built work are still waiting.'),
  },

  // ACM, "vergoeding bij stroomstoring": 35 euro from 4 hours, 20 euro more for every 4 further hours (up to 3x25 A).
  // Opened 2026-12-29. A large connection starts earlier for a fault higher up: 2 hours (1 to 35 kV), 1 hour (from 35 kV):
  // Systeemcode elektriciteit 2026, article 8.20, https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0052336/
  'eng.gridops.control.compensation': {
    shape: 'stairs',
    name: L('De trap van de compensatie', 'The compensation staircase'),
    by: L('ACM, aansluiting tot 3 × 25 A', 'ACM, connection up to 3 × 25 A'),
    source: 'https://www.acm.nl/nl/node/24620',
    alt: L('Een trap van vier treden. Onder vier uur krijg je niets; daarna 35 euro, en met elke volle periode 20 euro meer.', 'A staircase of four steps. Under four hours you get nothing; then 35 euros, and 20 euros more for each full period.'),
    draw: { steps: [
      { label: L('korter dan 4 uur', 'under 4 hours'), sub: L('niets', 'nothing') },
      { label: L('vanaf 4 uur', 'from 4 hours'), sub: L('€ 35', '€ 35'), on: true },
      { label: L('vanaf 12 uur', 'from 12 hours'), sub: L('€ 55', '€ 55') },
      { label: L('vanaf 16 uur', 'from 16 hours'), sub: L('€ 75', '€ 75') },
    ] },
    parts: [
      P('Drempel', 'Threshold', 'Korter dan 4 uur krijg je niets. Vanaf 4 uur betaalt de netbeheerder.', 'Under 4 hours you get nothing. From 4 hours the operator pays.'),
      P('Treden', 'Steps', 'Alleen volle periodes van 4 uur tellen erbij: vanaf 12 uur € 55, vanaf 16 uur € 75.', 'Only full periods of 4 hours count: from 12 hours € 55, from 16 hours € 75.'),
      P('Grotere aansluiting', 'Larger connection', 'Van 3 × 35 tot 3 × 80 A: € 195, treden van € 100. Bij een fout hogerop begint hij eerder.', '3 × 35 to 3 × 80 A: € 195, steps of € 100. For faults higher up it starts sooner.'),
      P('Zonder aanvraag', 'Unasked', 'De netbeheerder betaalt binnen 6 maanden. Gepland werk telt niet mee.', 'The operator pays within 6 months. Planned work does not count.'),
    ],
    work: L('Een bakkerij met 3 × 63 A zit 5 uur zonder stroom door een kabelfout. Ze krijgt € 195, zonder erom te vragen.', 'A bakery with 3 × 63 A is without power for 5 hours after a cable fault. It gets € 195, without asking.'),
  },

  'eng.gridops.learn.pareto': {
    shape: 'twocounts',
    name: L('Twee pareto’s naast elkaar', 'Two Paretos side by side'),
    own: true,
    alt: L('Drie oorzaken met links het aandeel storingen en rechts het aandeel klantminuten. De volgorde links en rechts verschilt.', 'Three causes with the share of outages on the left and of customer minutes on the right. The order differs.'),
    draw: { count: L('storingen', 'outages'), minutes: L('klantminuten', 'customer minutes'), rows: [
      { name: L('graafschade', 'digging damage'), count: 45, minutes: 20 },
      { name: L('mof', 'joint'), count: 20, minutes: 50 },
      { name: L('overig', 'other'), count: 35, minutes: 30 },
    ] },
    parts: [
      P('Storingen', 'Outages', 'Links tel je hoe vaak iets gebeurt. Daar valt op wat vaak en klein is.', 'On the left you count how often something happens. Frequent, small things stand out there.'),
      P('Klantminuten', 'Customer minutes', 'Rechts tel je wat klanten ervan merken: hoeveel huizen, hoelang.', 'On the right you count what customers notice: how many homes, for how long.'),
      P('Voorbeeldcijfers', 'Sample figures', 'De getallen zijn verzonnen. Het gaat erom dat de twee ranglijsten niet hetzelfde zijn.', 'The figures are made up. The point is that the two rankings are not the same.'),
      P('Overig', 'Other', 'Alle kleinere oorzaken samen.', 'All smaller causes together.'),
    ],
    work: L('Het team wil alleen storingen tellen. Vraag ook de minuten per streng: een enkele kwetsbare kabel kan bovenaan komen te staan.', 'The team wants to count outages only. Ask for the minutes per feeder too: one weak cable may end up on top.'),
  },

  // GOPACS: the joint platform of TenneT and the regional operators for redispatch across a congested area (lesson text;
  // the national balance stays the same through an opposite order). Our own drawing.
  'eng.gridops.cmbasics.redispatch': {
    shape: 'shift',
    name: L('Verschuiven over de grens van een gebied', 'Moving across the edge of an area'),
    own: true,
    alt: L('Twee gebieden. In het volle gebied gaat de vraag omlaag, buiten dat gebied gaat hij evenveel omhoog.', 'Two areas. In the full area demand goes down, outside it goes up by the same amount.'),
    draw: { inside: L('vol gebied', 'full area'), outside: L('erbuiten', 'outside'), less: L('minder', 'less'), more: L('meer', 'more'), sum: L('opgeteld: evenveel als eerst', 'added up: the same as before') },
    parts: [
      P('Vol gebied', 'Full area', 'Een kabel of station zit aan zijn grens. Een klant binnen biedt aan om minder af te nemen.', 'A cable or station here is at its limit. A customer inside offers to take less.'),
      P('Erbuiten', 'Outside', 'Daar neemt iemand evenveel meer af. Op die plek heeft het net wel ruimte.', 'Someone there takes the same amount more. The grid does have room in that spot.'),
      P('Opgeteld', 'Added up', 'Opgeteld: evenveel als eerst. Alleen de plek van het verbruik of de productie verandert.', 'Added up: the same as before. Only the place of the demand or production changes.'),
    ],
    work: L('Te veel zon in een gebied: een zonnepark binnen levert even minder, en een centrale erbuiten levert meer.', 'Too much sun in an area: a solar park inside feeds in less for a while, and a plant outside feeds in more.'),
  },

  'eng.gridops.cmstudy.shortage': {
    shape: 'stackline',
    name: L('Wanneer heet het schaarste?', 'When is it called scarcity?'),
    own: true,
    alt: L('Drie kolommen uit drie lagen, nu en later. De latere kolommen komen boven wat het net kan dragen.', 'Three columns of three layers, now and later. The later columns rise above what the grid can carry.'),
    draw: {
      columns: ['2027', '2029', '2031'],
      layers: [
        { name: L('piek van nu', 'today’s peak'), values: [25, 25, 25] },
        { name: L('toegezegde capaciteit', 'promised capacity'), values: [0, 11, 13] },
        { name: L('groei', 'growth'), values: [0, 3, 7] },
      ],
      limit: 36, limitName: L('wat het net kan dragen', 'what the grid can carry'), y: L('verwachte piek', 'expected peak'),
    },
    parts: [
      P('Piek van nu', 'Today’s peak', 'Wat het station op zijn drukste moment echt levert.', 'What the station really delivers at its busiest moment.'),
      P('Toegezegde capaciteit', 'Promised capacity', 'Dit is al weggegeven, ook al zie je het nog niet op de meter.', 'This has been given away already, even though the meter does not show it yet.'),
      P('Groei', 'Growth', 'Wat er naar verwachting nog bij komt.', 'What is expected to come on top.'),
      P('Grens', 'Limit', 'Komt de verwachte piek erboven, dan is er transportschaarste en volgt eerst een onderzoek.', 'If the expected peak goes above it, there is transport scarcity and a study comes first.'),
    ],
    work: L('Een wethouder zegt dat het station in de winter nog nooit vol zat. Vraag wat er al is toegezegd en wat er bij komt.', 'An alderman says the station has never been full in winter. Ask what has been promised already and what is coming.'),
  },

  'eng.gridops.cmdesk.baseline': {
    shape: 'duo',
    name: L('Baseline en meting', 'Baseline and measurement'),
    own: true,
    alt: L('Twee lijnen door de dag. Tijdens de afroep zakt de meting onder de gestippelde baseline.', 'Two lines through the day. During the call-off the measurement drops below the dashed baseline.'),
    draw: {
      x: L('tijd', 'time'), y: L('afname', 'demand'),
      lines: [
        { name: L('meting', 'measurement'), pts: [[0, 62], [20, 68], [36, 70], [42, 40], [66, 38], [72, 68], [86, 66], [100, 56]] },
        { name: L('baseline', 'baseline'), pts: [[0, 62], [20, 68], [36, 70], [54, 72], [72, 68], [86, 66], [100, 56]] },
      ],
      marks: [{ x: 54, y: 55, dot: false, dy: 0, label: L('geleverd', 'delivered') }],
      zones: [{ x: 54, label: L('afroep', 'call-off') }],
    },
    parts: [
      P('Meting', 'Measurement', 'De volle lijn: de afname die de meter over de tijd echt heeft gezien.', 'The solid line: the demand the meter really saw over time.'),
      P('Baseline', 'Baseline', 'De stippellijn. Niemand heeft hem gemeten, want zo is die middag nooit verlopen.', 'The dashed line. Nobody measured it, because that afternoon never happened.'),
      P('Geleverd', 'Delivered', 'Het gat tussen de twee lijnen tijdens de afroep.', 'The gap between the two lines during the call-off.'),
      P('Leveringsgraad', 'Delivery rate', 'Geleverd, afgezet tegen wat er besteld was.', 'Delivered, set against what was ordered.'),
    ],
    work: L('De afroep viel op een feestdag, en de baseline komt van gewone werkdagen. Vraag of je dan wel eerlijk vergelijkt.', 'The call-off fell on a public holiday, and the baseline comes from ordinary working days. Ask whether that is a fair comparison.'),
  },

  'eng.gridops.cmvalue.bridge': {
    shape: 'duo',
    name: L('De brug tot de verzwaring', 'The bridge to the reinforcement'),
    own: true,
    alt: L('De vraag stijgt door de jaren. De ruimte in het net springt pas omhoog als de verzwaring klaar is.', 'Demand rises over the years. The room in the grid only jumps up once the reinforcement is ready.'),
    draw: {
      x: L('jaren', 'years'), y: L('vermogen', 'capacity'),
      lines: [
        { name: L('vraag van klanten', 'demand from customers'), pts: [[0, 28], [68, 74], [100, 84]] },
        { name: L('ruimte in het net', 'room in the grid'), pts: [[0, 48], [68, 48], [68, 94], [100, 94]] },
      ],
      marks: [{ x: 68, y: 94, label: L('verzwaring klaar', 'reinforcement ready'), anchor: 'end', dx: -4, dy: -10, width: 160 }],
      zones: [{ x: 48, label: L('overbruggingsperiode', 'bridging period'), width: 170 }],
    },
    parts: [
      P('Vraag van klanten', 'Demand from customers', 'Alles wat klanten willen afnemen, ook wie nu op de wachtrij staat.', 'Everything customers want to take, including those on the queue now.'),
      P('Ruimte in het net', 'Room in the grid', 'Blijft gelijk tot de verzwaring klaar is, en springt dan omhoog.', 'Stays the same until the reinforcement is ready, then jumps up.'),
      P('Overbruggingsperiode', 'Bridging period', 'In die jaren vult flexibiliteit een deel van het verschil. Sommige klanten kunnen dan eerder verder.', 'In those years flexibility covers part of the difference. Some of the customers can then go ahead sooner.'),
      P('Verzwaring klaar', 'Reinforcement ready', 'Vanaf hier is de brug niet meer nodig.', 'From here the bridge is no longer needed.'),
    ],
    work: L('Een woonwijk wacht tot 2031 op een zwaardere kabel. Vraag welk deel van de wijk met flexibiliteit eerder aan kan, en wat dat kost.', 'A housing estate waits until 2031 for a heavier cable. Ask which part can connect earlier with flexibility, and what that costs.'),
  },
};

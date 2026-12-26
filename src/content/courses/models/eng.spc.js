// The model cards of eng.spc (design 2026-12-23): { [cardId]: card }, the id ends in the micro lesson that shows it.
// shape and draw go to src/ui/modelspc.js, parts and work stand on the back. by needs a source; own: our own picture.
const L = (nl, en) => ({ nl, en });
const P = (a, b, c, d) => [L(a, b), L(c, d)];

export default {
  // Our own picture; the shots are the same six every time, only moved (bias) and stretched (spread).
  'eng.spc.measerror.width': {
    name: L('Ernaast of verspreid?', 'Off target or spread out?'),
    shape: 'targets',
    draw: {
      cols: [L('Weinig spreiding', 'Little spread'), L('Veel spreiding', 'Much spread')],
      rows: [L('Gemiddeld in de roos', 'On target on average'), L('Gemiddeld ernaast: bias', 'Off on average: bias')],
      shots: [[-1, -0.4], [0.6, -0.9], [0.9, 0.5], [-0.3, 1], [0.2, -0.1], [-0.4, -0.1]],
      off: [26, -22],
      wide: [9, 30],
    },
    alt: L('Vier schietschijven: dicht bijeen of wijd verspreid, en rond de roos of steeds rechtsboven ernaast.', 'Four targets: shots close together or far apart, and around the centre or off to the upper right.'),
    parts: [
      P('Gemiddeld in de roos', 'On target on average', 'De roos is de echte maat. Elk schot is één meting van hetzelfde stuk.', 'The centre is the true size. Each shot is one reading of the same part.'),
      P('Gemiddeld ernaast: bias', 'Off on average: bias', 'Een liggingsfout: steeds naar dezelfde kant mis. Vaker meten helpt niet.', 'A location error: missing to the same side every time. Reading more often does not help.'),
      P('Veel spreiding', 'Much spread', 'Een breedtefout: dezelfde maat geeft elke keer iets anders.', 'A width error: the same size gives something else each time.'),
    ],
    work: L('Een momentsleutel klikt steeds zo’n 3 Nm te vroeg, en heel gelijkmatig: weinig spreiding, wel bias. Die fout haal je weg door hem te laten afstellen.', 'A torque wrench always clicks about 3 Nm early, and very evenly: little spread, but bias. You remove that error by having it adjusted.'),
    own: true,
  },

  // Our own picture: the two by two of truth against verdict (detection theory).
  'eng.spc.attribute.errors': {
    name: L('Twee soorten fouten', 'Two kinds of mistake'),
    shape: 'verdict',
    draw: {
      judge: L('Wat de inspecteur zegt', 'What the inspector says'),
      part: L('Het stuk is', 'The part is'),
      cols: [L('Goedgekeurd', 'Passed'), L('Afgekeurd', 'Rejected')],
      rows: [L('Goed', 'Good'), L('Fout', 'Bad')],
      cells: [L('Klopt', 'Right'), L('Onterechte afkeur', 'False reject'), L('Ontsnapping', 'Escape'), L('Klopt', 'Right')],
    },
    alt: L('Tabel van twee bij twee: een goed stuk dat wordt afgekeurd is onterechte afkeur, een fout stuk dat doorgaat is een ontsnapping.', 'A two by two table: a good part that is rejected is a false reject, a bad part that passes is an escape.'),
    parts: [
      P('Ontsnapping', 'Escape', 'Wat de inspecteur zegt is “goed”, maar het stuk is fout: goedgekeurd, en de deur uit.', 'What the inspector says is “good”, but the part is bad: passed, and out of the door.'),
      P('Onterechte afkeur', 'False reject', 'Het stuk is goed en de inspecteur keurt het toch af. Je gooit goed werk weg.', 'The part is good and the inspector rejects it anyway. You throw away good work.'),
      P('Klopt, of fout geoordeeld', 'Right, or judged wrong', 'Eén percentage “klopt” verbergt naar welke kant de inspecteur fout gaat.', 'One percentage “right” hides to which side the inspector goes wrong.'),
    ],
    work: L('Bij de controle van etiketten gaat een scheef etiket toch door: een ontsnapping. Een recht etiket in de afkeurbak is onterechte afkeur.', 'In a label check a crooked label goes through anyway: an escape. A straight label in the reject bin is a false reject.'),
    own: true,
  },

  // Our own picture. The control limits are worked out from the 20 values (average +/- 2.66 x average moving range).
  'eng.spc.limits.short': {
    name: L('Twee stemmen op één kaart', 'Two voices on one chart'),
    shape: 'voices',
    draw: {
      values: [50, 52, 49, 51, 48, 50, 53, 49, 51, 50, 47, 52, 50, 51, 49, 54, 50, 48, 51, 50],
      lsl: 40,
      usl: 53.5,
      lsln: L('LSL', 'LSL'),
      usln: L('USL', 'USL'),
      ucl: L('Bovenste regelgrens', 'Upper control limit'),
      lcl: L('Onderste regelgrens', 'Lower control limit'),
      process: L('Stem van het proces', 'Voice of the process'),
      customer: L('Stem van de klant (spec)', 'Voice of the customer (spec)'),
    },
    alt: L('Meetwaarden tussen twee regelgrenzen. De bovenste specgrens ligt lager dan de bovenste regelgrens: één punt valt buiten spec, niet buiten de regelgrenzen.', 'Readings between two control limits. The upper spec limit lies below the upper control limit: one point is out of spec, not outside the control limits.'),
    parts: [
      P('Stem van het proces', 'Voice of the process', 'De bovenste regelgrens en de onderste regelgrens: wat dit proces uit zichzelf doet.', 'The upper control limit and lower control limit: what this process does by itself.'),
      P('Stem van de klant (spec)', 'Voice of the customer (spec)', 'LSL en USL: wat de klant accepteert. Die krijg je, die bereken je niet.', 'LSL and USL: what the customer accepts. You are given them, you do not compute them.'),
      P('Het rode punt', 'The red point', 'Het proces doet hier niets bijzonders, maar het stuk is wel buiten spec.', 'The process does nothing unusual here, but the part is out of spec.'),
    ],
    work: L('Een sealmachine houdt elke zak netjes binnen zijn regelgrenzen. De klant wil een smallere naad: stabiel, en toch voldoet niet elke zak.', 'A sealing machine keeps every bag neatly inside its control limits. The customer wants a narrower seam: stable, yet not every bag passes.'),
    own: true,
  },

  // Our own picture, computed from the six subgroups: within sigma = average range / 2.326, overall = standard deviation of
  // all thirty; both indices use the same distance, to the nearest limit.
  'eng.spc.ppk.stable': {
    name: L('Cpk en Ppk: smal en breed', 'Cpk and Ppk: narrow and wide'),
    shape: 'wander',
    draw: {
      groups: [
        [7.4, 8.9, 8.5, 9.6, 8.1],
        [9.9, 11.4, 11, 12.1, 10.6],
        [8.4, 9.9, 9.5, 10.6, 9.1],
        [10.9, 12.4, 12, 13.1, 11.6],
        [6.9, 8.4, 8, 9.1, 7.6],
        [9.9, 11.4, 11, 12.1, 10.6],
      ],
      lsl: 5,
      usl: 15,
      lsln: L('LSL', 'LSL'),
      usln: L('USL', 'USL'),
      short: L('Elke subgroep: smal', 'Each subgroup: narrow'),
      long: L('Alles bij elkaar: breed', 'Everything together: wide'),
      cpk: L('Cpk', 'Cpk'),
      ppk: L('Ppk', 'Ppk'),
    },
    alt: L('Zes smalle klokken die heen en weer schuiven tussen twee grenzen, en daaronder één brede klok van alle metingen. Ppk is lager dan Cpk.', 'Six narrow bells that shift back and forth between two limits, and below them one wide bell of all readings. Ppk is lower than Cpk.'),
    parts: [
      P('Elke subgroep: smal', 'Each subgroup: narrow', 'Stuks vlak na elkaar. Cpk rekent met deze smalle spreiding, tot LSL of USL.', 'Parts made close together. Cpk uses this narrow spread, up to LSL or USL.'),
      P('Alles bij elkaar: breed', 'Everything together: wide', 'Alle metingen, met het schuiven erbij. Ppk rekent met deze brede spreiding.', 'All readings, shifting included. Ppk uses this wide spread.'),
      P('Het verschil', 'The gap', 'Hoe verder Ppk onder Cpk ligt, hoe meer het gemiddelde in de tijd heen en weer gaat.', 'The further Ppk lies below Cpk, the more the mean moves about over time.'),
    ],
    work: L('Een extrusielijn draait per uur strak, maar na elke materiaalwissel ligt het gemiddelde anders. De Cpk oogt goed; de klant merkt de Ppk.', 'An extrusion line runs tight within each hour, but after every material change the mean sits elsewhere. The Cpk looks good; the customer feels the Ppk.'),
    own: true,
  },

  // Source (opened 26 Dec): https://en.wikipedia.org/wiki/Taguchi_loss_function (Genichi Taguchi; L = k(y - m) squared,
  // against "goal post" thinking). The curve is that square: half way to a limit a quarter of the loss at the limit.
  'eng.spc.capspec.manager': {
    name: L('Taguchi: het verlies naast het doel', 'Taguchi: the loss off target'),
    shape: 'loss',
    draw: {
      lsl: -1,
      target: 0,
      usl: 1,
      marks: [0.5, 1],
      y: L('Verlies', 'Loss'),
      lsln: L('LSL', 'LSL'),
      usln: L('USL', 'USL'),
      goal: L('Doel', 'Target'),
      square: L('Taguchi: groeit vanaf het doel', 'Taguchi: grows from the target'),
      post: L('Alleen de grens telt', 'Only the limit counts'),
    },
    alt: L('Een kom van verlies met zijn bodem op het doel: halverwege de grens een kwart van het verlies bij de grens.', 'A bowl of loss with its bottom on the target: half way to the limit a quarter of the loss at the limit.'),
    parts: [
      P('Alleen de grens telt', 'Only the limit counts', 'De oude kijk: binnen LSL en USL is er geen verlies, erbuiten is het meteen mis.', 'The old view: inside LSL and USL there is no loss, outside it is wrong at once.'),
      P('Taguchi: groeit vanaf het doel', 'Taguchi: grows from the target', 'Het verlies begint bij het doel: twee keer zo ver weg is vier keer zoveel.', 'The loss starts at the target: twice as far away is four times as much.'),
      P('Een model, geen kassabon', 'A model, not a receipt', 'De precieze vorm is een aanname. Richt op het doel, niet alleen binnen de grens.', 'The exact shape is an assumption. Aim at the target, not just inside the limit.'),
    ],
    work: L('Twee deuren passen allebei binnen spec. De deur op maat sluit soepel; de deur vlak bij de grens klemt al bij vochtig weer.', 'Two doors are both within spec. The one on size closes smoothly; the one close to the limit already sticks in damp weather.'),
    by: L('Genichi Taguchi.', 'Genichi Taguchi.'),
    source: 'https://en.wikipedia.org/wiki/Taguchi_loss_function',
  },

  // Source (opened 26 Dec): https://en.wikipedia.org/wiki/Western_Electric_rules (the 1956 handbook; stratification,
  // mixture). Values in standard deviations; each panel is checked to show its pattern.
  'eng.spc.patterns.split': {
    name: L('Zes patronen op een regelkaart', 'Six patterns on a control chart'),
    shape: 'runs',
    draw: {
      panels: [
        { kind: 'shift', label: L('Verschuiving', 'Shift'), values: [-0.4, 0.3, -0.8, 0.1, -0.5, -0.2, 0.4, 1.2, 1.8, 1, 2.1, 1.4, 0.8, 1.6, 1.9, 1.3] },
        { kind: 'trend', label: L('Trend', 'Trend'), values: [-2, -1.5, -1.7, -1.3, -1.1, -0.8, -0.5, -0.3, 0.1, 0.4, 0.5, 1, 1.2, 1.7, 2, 2.4] },
        { kind: 'cycle', label: L('Cyclus', 'Cycle'), values: [0, 1.3, 1.9, 1.3, 0, -1.3, -1.9, -1.3, 0, 1.3, 1.9, 1.3, 0, -1.3, -1.9, -1.3, 0, 1.3] },
        { kind: 'mixture', label: L('Mengpatroon', 'Mixture'), values: [1.8, 2.1, 1.6, -1.9, -1.7, -2.2, -1.5, 1.7, 2.3, 1.5, -1.6, -2, 1.9, 1.6, -2.1, -1.8] },
        { kind: 'strata', label: L('Stratificatie', 'Stratification'), values: [0.3, -0.2, 0.4, -0.5, 0.1, 0.2, -0.3, 0.5, -0.1, -0.4, 0.2, 0, -0.2, 0.3, -0.3, 0.1] },
        { kind: 'outside', label: L('Buiten de grens', 'Outside a limit'), values: [0.3, -0.6, 0.5, 0.1, -0.9, 0.7, -0.2, 0.4, 3.5, -0.5, 0.2, -0.1, 0.8, -0.7, 0.1] },
      ],
    },
    alt: L('Zes kleine regelkaarten: een sprong omhoog, een stijgende lijn, een golf, punten bij de grenzen, punten op de middellijn en één punt erbuiten.', 'Six small control charts: a jump up, a rising line, a wave, points near the limits, points on the centre line and one point outside.'),
    parts: [
      P('Verschuiving en trend', 'Shift and trend', 'Verschuiving: op één moment veranderde er iets. Trend: iets slijt of warmt langzaam op.', 'Shift: something changed at one moment. Trend: something slowly wears or warms up.'),
      P('Cyclus', 'Cycle', 'Op en neer in een vast ritme: zoek wat hetzelfde ritme heeft.', 'Up and down in a fixed rhythm: look for what has the same rhythm.'),
      P('Mengpatroon en stratificatie', 'Mixture and stratification', 'Twee stromen: om de beurt geeft punten bij de grenzen, samen in elke subgroep punten op het midden.', 'Two streams: taking turns gives points near the limits, together in each subgroup points on the middle.'),
      P('Buiten de grens', 'Outside a limit', 'Eén punt voorbij de stippellijn is altijd een signaal.', 'One point beyond the dashed line is always a signal.'),
    ],
    work: L('In een droogoven ligt de vochtwaarde elke middag hoger en elke ochtend lager. Dat is een cyclus: kijk eerst naar de temperatuur in de hal.', 'In a drying oven the moisture reads higher every afternoon and lower every morning. That is a cycle: look at the temperature in the hall first.'),
    by: L('Western Electric, handboek uit 1956; de getekende waarden zijn van ons.', 'Western Electric, handbook of 1956; the values drawn are ours.'),
    source: 'https://en.wikipedia.org/wiki/Western_Electric_rules',
  },

  // Our own picture of the lesson's checks. Order as the lesson gives it: speed and likelihood.
  'eng.spc.patterns.ocap': {
    name: L('OCAP: wat je doet bij een signaal', 'OCAP: what to do at a signal'),
    shape: 'ocap',
    draw: {
      signal: L('Signaal op de kaart', 'Signal on the chart'),
      checks: [L('Meet het stuk opnieuw', 'Re-measure the part'), L('Check het meetmiddel op de master', 'Check the gauge on its master'), L('Kijk naar de laatste gereedschapswissel', 'Look at the last tool change')],
      found: L('Iets gevonden? Handelen', 'Found it? Act'),
      none: L('Niets gevonden: escaleren', 'Nothing found: escalate'),
      note: L('Noteer wat je vond en deed', 'Note what you found and did'),
    },
    alt: L('Stroomschema: na een signaal drie checks op volgorde, bij een vondst handelen, anders escaleren, en altijd een notitie.', 'A flowchart: after a signal three checks in order, act when you find something, otherwise escalate, and always a note.'),
    parts: [
      P('Signaal op de kaart', 'Signal on the chart', 'Hier begint het schema. Het hangt bij de kaart, ook voor de nachtploeg.', 'The chart starts here. It hangs beside the control chart, for the night shift too.'),
      P('Eerst snel en waarschijnlijk', 'First quick and likely', 'Meet het stuk opnieuw. Check het meetmiddel op de master. Kijk naar de laatste gereedschapswissel.', 'Re-measure the part. Check the gauge on its master. Look at the last tool change.'),
      P('Niets gevonden: escaleren', 'Nothing found: escalate', 'Het schema zegt wie je belt en wanneer. Niemand hoeft te gokken.', 'The chart says who to call and when. Nobody has to guess.'),
      P('Noteer wat je vond en deed', 'Note what you found and did', 'Bij elk signaal, ook als het loos alarm blijkt. Iets gevonden? Handelen.', 'At every signal, also a false alarm. Found it? Act.'),
    ],
    work: L('Een vulgewicht geeft een signaal. De operator weegt opnieuw, controleert de weegschaal en ziet dat er net een nieuwe rol folie op zit.', 'A filling weight gives a signal. The operator weighs again, checks the scale and sees that a new roll of film was just put on.'),
    own: true,
  },

  // Source (opened 26 Dec): https://www.aiag.org/training-and-resources/manuals/details/MSA-4 (AIAG publishes the manual).
  // The widths are the squares of made-up sigmas: parts 0.010, repeatability 0.005, reproducibility 0.003.
  'eng.spc.msa.truth': {
    name: L('Gauge R&R: waar de spreiding zit', 'Gauge R&R: where the spread sits'),
    shape: 'gaugesplit',
    draw: {
      sigma: { part: 0.01, repeat: 0.005, repro: 0.003 },
      all: L('Alle spreiding in de studie', 'All the spread in the study'),
      parts: L('Onderdelen', 'Parts'),
      gauge: L('Meetmiddel (R&R)', 'Gauge (R&R)'),
      repeat: L('Herhaalbaarheid', 'Repeatability'),
      repro: L('Reproduceerbaarheid', 'Reproducibility'),
      fixRepeat: L('Meetmiddel en opspanning', 'Gauge and fixture'),
      fixRepro: L('Methode en instructie', 'Method and instruction'),
      note: L('In kwadraten (varianties)', 'In squares (variances)'),
    },
    alt: L('Een balk met alle spreiding, verdeeld in onderdelen en meetmiddel. Het meetmiddeldeel is weer verdeeld in herhaalbaarheid en reproduceerbaarheid.', 'A bar of all the spread, split into parts and gauge. The gauge part is split again into repeatability and reproducibility.'),
    parts: [
      P('Alle spreiding in de studie', 'All the spread in the study', 'De onderdelen verschillen echt van elkaar; het meetmiddel (R&R) voegt daar ruis aan toe.', 'The parts really differ; the gauge (R&R) adds noise on top of that.'),
      P('Herhaalbaarheid', 'Repeatability', 'Eén persoon krijgt steeds iets anders. Kijk naar meetmiddel en opspanning.', 'One person gets something else each time. Look at gauge and fixture.'),
      P('Reproduceerbaarheid', 'Reproducibility', 'Mensen verschillen onderling. Kijk naar methode en instructie.', 'People differ from each other. Look at method and instruction.'),
      P('In kwadraten (varianties)', 'In squares (variances)', 'Zo tellen de stukken op. Rapportpercentages vergelijken σ en tellen niet op.', 'This way the pieces add up. Report percentages compare σ and do not add up.'),
    ],
    work: L('Bij een schuifmaat zit bijna alles in reproduceerbaarheid: de een knijpt harder dan de ander. Leg de meetplek en de druk vast.', 'With a caliper almost all of it sits in reproducibility: one person squeezes harder than another. Fix the spot and the pressure.'),
    by: L('AIAG geeft het MSA-handboek uit.', 'AIAG publishes the MSA manual.'),
    source: 'https://www.aiag.org/training-and-resources/manuals/details/MSA-4',
  },

  // Source (opened 26 Dec): https://standards.iteh.ai/catalog/standards/iso/db344fb2-cbb5-448c-b097-6a81d6e4414d/iso-14253-1-2017
  // (decision rules; since 2017 a default conformance probability of 95% instead of k = 2). Drawn with the full U:
  // 25 +/- 0.05 with U = 0.008 gives 24.958 to 25.042.
  'eng.spc.uncertainty.guard': {
    name: L('De veiligheidsband', 'The guard band'),
    shape: 'guard',
    draw: {
      nominal: 25,
      tol: 0.05,
      u: 0.008,
      digits: 3,
      unit: 'mm',
      lsln: L('LSL', 'LSL'),
      usln: L('USL', 'USL'),
      good: L('Bewezen goed', 'Proven good'),
      band: L('Veiligheidsband: niet bewezen', 'Guard band: not proven'),
      bad: L('Buiten spec', 'Out of spec'),
    },
    alt: L('Een liniaal van 24,950 tot 25,050 mm met aan beide kanten een strook van U: alleen van 24,958 tot 25,042 is een stuk bewezen goed.', 'A ruler from 24.950 to 25.050 mm with a strip of U at both ends: only from 24.958 to 25.042 is a part proven good.'),
    parts: [
      P('Bewezen goed', 'Proven good', 'De uitlezing ligt minstens U binnen LSL en USL. U is de meetonzekerheid.', 'The reading lies at least U inside LSL and USL. U is the measurement uncertainty.'),
      P('Veiligheidsband: niet bewezen', 'Guard band: not proven', 'Hierin kan de uitlezing bij een goed of bij een fout stuk horen.', 'A reading in here may belong to a good part or to a bad one.'),
      P('Buiten spec', 'Out of spec', 'De uitlezing zelf ligt al voorbij een grens van de tekening.', 'The reading itself already lies beyond a limit on the drawing.'),
      P('Hoe breed', 'How wide', 'Hier de volle U. ISO 14253-1 neemt sinds 2017 standaard 95% zekerheid: iets smaller.', 'Here the full U. Since 2017 ISO 14253-1 defaults to 95% certainty: a bit narrower.'),
    ],
    work: L('Een klant krijgt een as die 25,045 mm mat. Dat is binnen spec, maar de leverancier heeft niet bewezen dat de as goed is.', 'A customer gets a shaft that read 25.045 mm. That is within spec, but the supplier has not proven that the shaft is good.'),
    by: L('ISO 14253-1.', 'ISO 14253-1.'),
    source: 'https://standards.iteh.ai/catalog/standards/iso/db344fb2-cbb5-448c-b097-6a81d6e4414d/iso-14253-1-2017',
  },

  // Source (opened 26 Dec): https://support.sas.com/documentation/cdl/en/qcug/65562/HTML/default/qcug_shewhart_sect003.htm
  // (Shewhart 1931: rational subgroups). Limits computed: grand average +/- 0.729 x average range, subgroups of 4.
  'eng.spc.charts.freeze': {
    name: L('Rationele subgroep', 'Rational subgroup'),
    shape: 'mixing',
    draw: {
      a: [[10, 10.2, 9.9, 10.1], [9.9, 10.1, 10, 10.2], [10.1, 9.8, 10, 10.1], [10, 10.2, 10.1, 9.9], [9.9, 10.1, 10.2, 10], [10.1, 10, 9.9, 10.2], [10.6, 10.8, 10.5, 10.7], [10.7, 10.5, 10.8, 10.6]],
      b: [[11.1, 11.3, 11.2, 11], [11.2, 11, 11.3, 11.1], [11, 11.2, 11.1, 11.3], [11.3, 11.1, 11, 11.2], [11.1, 11.2, 11.3, 11], [11.2, 11.3, 11, 11.1], [11, 11.1, 11.2, 11.3], [11.3, 11, 11.2, 11.1]],
      heads: [L('Eén spindel per groep', 'One spindle per group'), L('Twee spindels per groep', 'Two spindles per group')],
      says: [L('De verschuiving valt op', 'The shift stands out'), L('Dezelfde verschuiving is onzichtbaar', 'The same shift is invisible')],
    },
    alt: L('Twee regelkaarten van dezelfde metingen. Met één spindel per groep vallen twee punten buiten de grenzen, met twee spindels door elkaar geen enkel.', 'Two control charts of the same readings. With one spindle per group two points fall outside the limits, with two spindles mixed none.'),
    parts: [
      P('Eén spindel per groep', 'One spindle per group', 'Stuks uit één bron vlak na elkaar: een rationele subgroep. De verschuiving valt op.', 'Parts from one source made close together: a rational subgroup. The shift stands out.'),
      P('Twee spindels per groep', 'Two spindles per group', 'Hun vaste verschil telt als ruis, de grenzen gaan wijd open. Dezelfde verschuiving is onzichtbaar.', 'Their fixed difference counts as noise, the limits open wide. The same shift is invisible.'),
      P('Wat je doet', 'What you do', 'Vraag wat er in één subgroep zit, en geef elke bron een eigen kaart.', 'Ask what is in one subgroup, and give each source its own chart.'),
    ],
    work: L('Een vulmachine heeft twee koppen. Meet vier zakken achter elkaar van kop 1, en houd voor kop 2 een eigen kaart bij.', 'A filling machine has two heads. Measure four bags in a row from head 1, and keep a chart of its own for head 2.'),
    by: L('Walter Shewhart, 1931.', 'Walter Shewhart, 1931.'),
    source: 'https://support.sas.com/documentation/cdl/en/qcug/65562/HTML/default/qcug_shewhart_sect003.htm',
  },

  // Source (opened 26 Dec): https://en.wikipedia.org/wiki/CUSUM (E. S. Page, 1954). Same readings as the EWMA card; slack
  // k = 0.5 sigma and h = 5 sigma as in the lesson. No reading passes 3 sigma; the sum passes h at the seventh after the shift.
  'eng.spc.smallshift.cusum': {
    name: L('CUSUM: kleine stappen tellen op', 'CUSUM: small steps add up'),
    shape: 'cusum',
    draw: {
      readings: [0.3, -0.8, 0.5, -0.2, 0.9, -1.1, 0.2, -0.4, 1.6, 0.7, 1.9, 1.1, -0.2, 2.1, 1.5, 1.8, 1.3, 1.6],
      k: 0.5,
      h: 5,
      raw: L('Losse metingen', 'Single readings'),
      sum: L('CUSUM: de opgetelde afwijking', 'CUSUM: the deviations added up'),
      target: L('doel', 'target'),
      limit: L('Beslisgrens h', 'Decision value h'),
      signal: L('Rood: signaal', 'Red: signal'),
    },
    alt: L('Boven losse metingen die na een kleine verschuiving binnen 3σ blijven. Onder de opgetelde som, die klimt en de beslisgrens passeert.', 'Above, single readings that stay within 3σ after a small shift. Below, the running sum, which climbs and passes the decision value.'),
    parts: [
      P('Losse metingen', 'Single readings', 'Halverwege schuift het gemiddelde ongeveer 1σ op. Geen enkel punt komt voorbij 3σ.', 'Half way the mean moves up by about 1σ. Not one point passes 3σ.'),
      P('CUSUM: de opgetelde afwijking', 'CUSUM: the deviations added up', 'Van elke afwijking van het doel gaat wat speling af; de rest wordt opgeteld.', 'A little slack comes off each deviation from the target; the rest is added up.'),
      P('Rood: signaal', 'Red: signal', 'Ruis heft zich grotendeels op, een blijvende verschuiving stapelt zich op tot voorbij de grens.', 'Noise largely cancels out, a lasting shift piles up until it passes the limit.'),
    ],
    work: L('Een doseerpomp geeft na onderhoud net iets te veel. Op de gewone kaart zie je niets vreemds; de som blijft klimmen en slaat alarm.', 'After maintenance a dosing pump gives just a bit too much. The ordinary chart shows nothing odd; the sum keeps climbing and raises the alarm.'),
    by: L('E. S. Page, 1954.', 'E. S. Page, 1954.'),
    source: 'https://en.wikipedia.org/wiki/CUSUM',
  },

  // Source (opened 26 Dec): https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm (Roberts, 1959; the formula and
  // the limits). lambda 0.2: long-run limits 1 sigma, passed at the eighth reading after the shift.
  'eng.spc.smallshift.ewma': {
    name: L('EWMA: oude metingen vervagen', 'EWMA: old readings fade'),
    shape: 'ewma',
    draw: {
      readings: [0.3, -0.8, 0.5, -0.2, 0.9, -1.1, 0.2, -0.4, 1.6, 0.7, 1.9, 1.1, -0.2, 2.1, 1.5, 1.8, 1.3, 1.6],
      lambda: 0.2,
      raw: L('Losse metingen', 'Single readings'),
      average: L('EWMA: het gewogen gemiddelde', 'EWMA: the weighted average'),
      target: L('doel', 'target'),
      limit: L('EWMA-grens', 'EWMA limit'),
      weights: L('Gewicht van elke meting', 'Weight of each reading'),
      older: L('ouder', 'older'),
    },
    alt: L('Dezelfde metingen; eronder een vloeiende gewogen lijn die een smallere grens passeert, met balkjes: hoe ouder een meting, hoe minder gewicht.', 'The same readings; below them a smooth weighted line that passes a narrower limit, with bars: the older a reading, the less weight.'),
    parts: [
      P('EWMA: het gewogen gemiddelde', 'EWMA: the weighted average', 'Dezelfde losse metingen, gemiddeld: de nieuwste telt voor 20%, hoe ouder hoe minder.', 'The same single readings, averaged: the newest counts for 20%, the older the less.'),
      P('EWMA-grens', 'EWMA limit', 'Een gemiddelde schommelt minder dan losse punten, dus kan de grens dichter bij het doel.', 'An average swings less than single points, so the limit can sit closer to the target.'),
      P('Gewicht van elke meting', 'Weight of each reading', 'Elk balkje is één meting. Zo onthoudt de kaart een kleine verschuiving.', 'Each bar is one reading. This is how the chart remembers a small shift.'),
    ],
    work: L('De zuurgraad in een tank schuift heel langzaam op. Elke losse meting lijkt gewoon; de gewogen lijn laat zien dat hij weg is van het doel.', 'The acidity in a tank drifts very slowly. Each single reading looks ordinary; the weighted line shows that it has left the target.'),
    by: L('S. W. Roberts, 1959.', 'S. W. Roberts, 1959.'),
    source: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm',
  },

  // Our own picture. Each dot is a reading against the place a normal curve with the same average and spread gives it.
  // First set: close to normal. Second: skewed to the right (lognormal), so the ends lie above the line.
  'eng.spc.nonnormal.fit': {
    name: L('Kansplot: past de kromme?', 'Probability plot: does the curve fit?'),
    shape: 'probplot',
    draw: {
      panels: [
        { label: L('Rechte lijn: past', 'Straight line: fits'), values: [9.31, 9.48, 9.61, 9.68, 9.78, 9.84, 9.9, 9.99, 10.01, 10.1, 10.17, 10.22, 10.29, 10.41, 10.5, 10.72] },
        { label: L('Buigt weg: past niet', 'Bends away: does not fit'), values: [0.25, 0.35, 0.46, 0.53, 0.64, 0.73, 0.82, 0.96, 1.04, 1.21, 1.39, 1.57, 1.81, 2.25, 2.76, 4.16] },
      ],
      x: L('verwacht bij deze kromme', 'expected by this curve'),
      y: L('echt', 'real'),
    },
    alt: L('Twee kansplots met een normale kromme: boven liggen de punten op de rechte lijn, onder buigen de grootste waarden er ver boven uit.', 'Two probability plots against a normal curve: above, the dots lie on the straight line; below, the largest values bend far above it.'),
    parts: [
      P('Rechte lijn: past', 'Straight line: fits', 'De punten liggen op de stippellijn: de gekozen kromme voorspelt ze goed.', 'The dots lie on the dashed line: the chosen curve predicts them well.'),
      P('Buigt weg: past niet', 'Bends away: does not fit', 'Kijk bovenaan: daar zit de staart, die bepaalt hoeveel stuks boven de grens komen.', 'Look at the top: the tail is there, and it decides how many parts exceed the limit.'),
      P('Een punt', 'A dot', 'Eén meting. Opzij: verwacht bij deze kromme. Omhoog: wat hij echt was.', 'One reading. Sideways: expected by this curve. Upwards: what it really was.'),
    ],
    work: L('Lektesten: de meeste stuks lekken bijna niets, een paar veel meer. Tegen een normale kromme steken die paar ver boven de lijn uit.', 'Leak tests: most parts leak almost nothing, a few much more. Against a normal curve those few stick out far above the line.'),
    own: true,
  },
};

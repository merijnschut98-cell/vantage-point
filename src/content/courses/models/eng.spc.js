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
      P('Gemiddeld in de roos', 'On target on average', 'De roos is de echte maat. De schoten liggen er gemiddeld op.', 'The centre is the true size. On average the shots lie on it.'),
      P('Gemiddeld ernaast: bias', 'Off on average: bias', 'De schoten liggen gemiddeld naast de roos. Vaker meten helpt niet: elke meting houdt dezelfde afwijking.', 'On average the shots miss the centre. Reading more often does not help: every reading keeps that offset.'),
      P('Weinig spreiding', 'Little spread', 'De schoten liggen dicht bijeen, maar soms toch allemaal fout.', 'The shots lie close together, but sometimes all in the wrong place.'),
      P('Veel spreiding', 'Much spread', 'Hetzelfde stuk geeft bij elke meting een ander getal.', 'The same part gives a different number at every reading.'),
    ],
    work: L('Een momentsleutel klikt steeds zo’n 3 Nm te vroeg, en heel gelijkmatig. Dat is de schijf linksonder: weinig spreiding, wel bias. Zo’n vaste fout haal je weg door hem te laten afstellen.', 'A torque wrench always clicks about 3 Nm early, and very evenly. That is the target at the bottom left: little spread, but bias. You remove such a fixed error by having it adjusted.'),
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
      P('Ontsnapping', 'Escape', 'Een fout stuk wordt goedgekeurd en gaat door, alsof er niets aan de hand is.', 'A bad part is passed and moves on as if nothing were wrong.'),
      P('Onterechte afkeur', 'False reject', 'Een goed stuk wordt afgekeurd. Je gooit het weg of herstelt het, terwijl er niets mis mee was.', 'A good part is rejected. You scrap or rework it, although nothing was wrong with it.'),
      P('Klopt', 'Right', 'Wat de inspecteur zegt, is ook wat het stuk is volgens de expert.', 'What the inspector says matches what the part is, according to the expert.'),
      P('Waarom twee getallen', 'Why two numbers', 'Met alleen “90% klopt” weet je niet of er foute stuks doorgaan of goede stuks sneuvelen.', 'With only “90% right” you do not know whether bad parts pass or good parts are lost.'),
    ],
    work: L('Een inspecteur controleert etiketten. Laat hij een scheef etiket door, dan is dat een ontsnapping. Gooit hij een recht etiket in de afkeurbak, dan is dat onterechte afkeur.', 'An inspector checks labels. If he lets a crooked label through, that is an escape. If he throws a straight label in the reject bin, that is a false reject.'),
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
      P('Stem van het proces', 'Voice of the process', 'De bovenste regelgrens en de onderste regelgrens volgen uit de metingen. Daartussen schommelt dit proces vanzelf.', 'The upper control limit and lower control limit follow from the readings. This process naturally swings between them.'),
      P('Stem van de klant (spec)', 'Voice of the customer (spec)', 'LSL en USL zijn de kleinste en grootste maat die de klant accepteert.', 'LSL and USL are the smallest and largest size that the customer accepts.'),
      P('Het rode punt', 'The red point', 'Dit stuk is te groot voor de klant, terwijl het proces doet wat het altijd doet.', 'This part is too large for the customer, while the process does what it always does.'),
      P('Wat dan helpt', 'What helps then', 'Bijstellen na één punt helpt niet. Het proces moet minder schommelen, of verder van USL liggen.', 'Adjusting after one point does not help. The process must swing less or run further from USL.'),
    ],
    work: L('Een sealmachine blijft bij elke zak binnen de regelgrenzen. Toch is de naad soms te breed voor de klant. Het proces is stabiel, maar niet goed genoeg.', 'A sealing machine stays inside the control limits with every bag. Still the seam is sometimes too wide. The process is stable, but not good enough.'),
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
      time: L('tijd', 'time'),
      short: L('Elke subgroep: smal', 'Each subgroup: narrow'),
      long: L('Alles bij elkaar: breed', 'Everything together: wide'),
      cpk: L('Cpk', 'Cpk'),
      ppk: L('Ppk', 'Ppk'),
    },
    alt: L('Zes smalle klokken onder elkaar in de tijd, die heen en weer schuiven tussen twee grenzen. Daaronder één brede klok van alle metingen. Ppk is lager dan Cpk.', 'Six narrow bells below each other in time, shifting back and forth between two limits. Below them one wide bell of all readings. Ppk is lower than Cpk.'),
    parts: [
      P('Elke subgroep: smal', 'Each subgroup: narrow', 'Een subgroep is een groepje stuks van vlak na elkaar. Cpk rekent met de spreiding daarbinnen.', 'A subgroup is a few parts made close together. Cpk uses the spread inside it.'),
      P('Alles bij elkaar: breed', 'Everything together: wide', 'Ppk rekent met de spreiding van alles samen, dus ook met het schuiven.', 'Ppk uses the spread of everything together, so also the shifting.'),
      P('Cpk en Ppk', 'Cpk and Ppk', 'Beide delen de ruimte tot de dichtstbijzijnde grens (LSL of USL) door drie keer hun spreiding, sigma.', 'Both divide the room to the nearest limit (LSL or USL) by three times their spread, sigma.'),
      P('Het verschil', 'The gap', 'Elk groepje past ruim, het geheel maar net. In de tijd schuift het gemiddelde: dit proces is instabiel.', 'Each group fits easily, the whole only just. The mean moves over time: this process is unstable.'),
    ],
    work: L('Een extrusielijn draait per uur strak, maar na elke materiaalwissel ligt het gemiddelde anders. De Cpk oogt goed, maar de klant merkt de Ppk.', 'An extrusion line runs tight within each hour, but after every material change the mean sits elsewhere. The Cpk looks good, but the customer feels the Ppk.'),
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
      post: L('Oude kijk: pas buiten de grens', 'Old view: only past the limit'),
    },
    alt: L('Een kom van verlies met zijn bodem op het doel: halverwege de grens een kwart van het verlies bij de grens.', 'A bowl of loss with its bottom on the target: half way to the limit a quarter of the loss at the limit.'),
    parts: [
      P('Oude kijk: pas buiten de grens', 'Old view: only past the limit', 'Verlies is wat een slechte passing kost. Vroeger telde dat pas buiten de klantgrenzen LSL en USL.', 'Loss is what a poor fit costs. Once it counted only beyond LSL and USL, the customer’s limits.'),
      P('Taguchi: groeit vanaf het doel', 'Taguchi: grows from the target', 'Elke afwijking kost iets: halverwege de grens al 25% van het verlies dat je op de grens hebt.', 'Every deviation costs something: half way to the limit already 25% of the loss at the limit.'),
      P('Een model, geen kassabon', 'A model, not a receipt', 'De vorm van de kromme is een aanname. Mik op het doel, maar beloof geen bedrag per stuk.', 'The shape of the curve is an assumption. Aim at the target, but promise no exact amount.'),
    ],
    work: L('Twee deuren zijn allebei goedgekeurd. De ene heeft precies de doelmaat en sluit soepel. De andere zit vlak bij de grens en klemt al bij vochtig weer.', 'Two doors have both been passed. One is exactly on target and closes smoothly. The other is close to the limit and already sticks in damp weather.'),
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
        { kind: 'shift', label: L('Verschuiving', 'Shift'), values: [-0.4, 0.3, -0.7, 0.2, 0.6, -0.5, 0.1, 1.6, 2.1, 1.3, 1.9, 1.5, 1.2, 2, 1.4, 1.7] },
        { kind: 'trend', label: L('Trend', 'Trend'), values: [-2, -1.5, -1.7, -1.3, -1.1, -0.8, -0.5, -0.3, 0.1, 0.4, 0.5, 1, 1.2, 1.7, 2, 2.4] },
        { kind: 'cycle', label: L('Cyclus', 'Cycle'), values: [0, 1.3, 1.9, 1.3, 0, -1.3, -1.9, -1.3, 0, 1.3, 1.9, 1.3, 0, -1.3, -1.9, -1.3, 0, 1.3] },
        { kind: 'mixture', label: L('Mengpatroon', 'Mixture'), values: [1.8, 2.1, 1.6, -1.9, -1.7, -2.2, -1.5, 1.7, 2.3, 1.5, -1.6, -2, 1.9, 1.6, -2.1, -1.8] },
        { kind: 'strata', label: L('Stratificatie', 'Stratification'), values: [0.3, -0.2, 0.4, -0.5, 0.1, 0.2, -0.3, 0.5, -0.1, -0.4, 0.2, 0, -0.2, 0.3, -0.3, 0.1] },
        { kind: 'outside', label: L('Buiten de grens', 'Outside a limit'), values: [0.3, -0.6, 0.5, 0.1, -0.9, 0.7, -0.2, 0.4, 3.5, -0.5, 0.2, -0.1, 0.8, -0.7, 0.1] },
      ],
    },
    alt: L('Zes kleine regelkaarten: een sprong omhoog, een stijgende lijn, een golf, punten bij de grenzen, punten op de middellijn en één punt erbuiten.', 'Six small control charts: a jump up, a rising line, a wave, points near the limits, points on the centre line and one point outside.'),
    parts: [
      P('Verschuiving en trend', 'Shift and trend', 'Een verschuiving komt in één klap, een trend langzaam, zoals bij slijtage.', 'A shift comes all at once, a trend comes slowly, as with wear.'),
      P('Mengpatroon', 'Mixture', 'Twee machines leveren om de beurt: de ene hoog, de andere laag.', 'Two machines supply in turns: one runs high, the other low.'),
      P('Stratificatie', 'Stratification', 'Elk punt is een gemiddelde van gemengde bronnen. De grenzen worden te wijd en de punten kleven middenin.', 'Each point is an average of mixed sources. The limits become too wide; the points hug the middle.'),
      P('Buiten de grens', 'Outside a limit', 'Eén punt voorbij de stippellijn, de regelgrens, is al een signaal.', 'One point beyond the dashed line, the control limit, is already a signal.'),
    ],
    work: L('Een droogoven is elke middag warmer en elke ochtend koeler. Dat is een cyclus. Zoek wat met de dag meegaat, zoals de warmte in de hal.', 'A drying oven is warmer every afternoon and cooler every morning. That is a cycle. Look for what follows the day, such as the heat in the hall.'),
    by: L('Western Electric, 1956; waarden van ons.', 'Western Electric, 1956; values ours.'),
    source: 'https://en.wikipedia.org/wiki/Western_Electric_rules',
  },

  // Our own picture of the lesson's checks. Order as the lesson gives it: speed and likelihood.
  'eng.spc.patterns.ocap': {
    name: L('OCAP: wat je doet bij een signaal', 'OCAP: what to do at a signal'),
    shape: 'ocap',
    draw: {
      signal: L('Signaal op de kaart', 'Signal on the chart'),
      checks: [L('Het stuk opnieuw meten', 'Re-measure the part'), L('Het meetmiddel op de master checken', 'Check the gauge on its master'), L('De laatste gereedschapswissel', 'Look at the last tool change')],
      found: L('Iets gevonden? Handelen', 'Found it? Act'),
      none: L('Niets gevonden: escaleren', 'Nothing found: escalate'),
      note: L('Noteer wat je vond en deed', 'Note what you found and did'),
    },
    alt: L('Stroomschema: na een signaal drie checks op volgorde, bij een vondst handelen, anders escaleren, en altijd een notitie.', 'A flowchart: after a signal three checks in order, act when you find something, otherwise escalate, and always a note.'),
    parts: [
      P('Drie checks op volgorde', 'Three checks in order', 'Na een signaal op de kaart doe je eerst de snelle, waarschijnlijke checks. De master is een ijkstuk.', 'After a signal on the chart, do the quick, likely checks first. The master is a reference part.'),
      P('Iets gevonden? Handelen', 'Found it? Act', 'Je neemt de oorzaak weg en houdt de verdachte stuks apart.', 'You remove the cause and keep the suspect parts aside.'),
      P('Niets gevonden: escaleren', 'Nothing found: escalate', 'Je haalt iemand erbij die meer weet of mag beslissen. Het schema zegt wie, en wanneer.', 'You call in someone who knows more or may decide. The plan says who, and when.'),
      P('Noteer wat je vond en deed', 'Note what you found and did', 'Dat doe je bij elk signaal, ook als het loos alarm blijkt.', 'You do that at every signal, also when it turns out to be a false alarm.'),
    ],
    work: L('Een vulgewicht geeft een signaal. De operator weegt de zak opnieuw en checkt de weegschaal. Dan ziet hij dat er net een nieuwe rol folie op zit, en dat schrijft hij op.', 'A filling weight gives a signal. The operator weighs the bag again and checks the scale. Then he sees that a new roll of film was just put on, and he writes that down.'),
    own: true,
  },

  // Our own picture of the split in the MSA manual of AIAG (https://www.aiag.org/training-and-resources/manuals/details/MSA-4).
  // The widths are the squares of made-up sigmas: parts 0.010, repeatability 0.005, reproducibility 0.003.
  'eng.spc.msa.truth': {
    name: L('Gauge R&R: de spreiding', 'Gauge R&R: the spread'),
    shape: 'gaugesplit',
    draw: {
      sigma: { part: 0.01, repeat: 0.005, repro: 0.003 },
      all: L('Alle spreiding in de studie', 'All the spread in the study'),
      parts: L('Onderdelen', 'Parts'),
      gauge: L('Gauge R&R', 'Gauge R&R'),
      repeat: L('Herhaalbaarheid', 'Repeatability'),
      repro: L('Reproduceerbaarheid', 'Reproducibility'),
      fixRepeat: L('Meetmiddel en opspanning', 'Gauge and fixture'),
      fixRepro: L('Methode en instructie', 'Method and instruction'),
      note: L('In kwadraten (varianties)', 'In squares (variances)'),
    },
    alt: L('Een balk met alle spreiding, verdeeld in onderdelen en meetmiddel. Het meetmiddeldeel is weer verdeeld in herhaalbaarheid en reproduceerbaarheid.', 'A bar of all the spread, split into parts and gauge. The gauge part is split again into repeatability and reproducibility.'),
    parts: [
      P('Alle spreiding in de studie', 'All the spread in the study', 'Onderdelen verschillen echt. De rest komt van het meten: de gauge R&R.', 'Parts really differ. The rest comes from measuring: the gauge R&R.'),
      P('Herhaalbaarheid', 'Repeatability', 'Eén persoon meet opnieuw en krijgt iets anders. Kijk naar meetmiddel en opspanning.', 'One person measures again and gets something else. Look at gauge and fixture.'),
      P('Reproduceerbaarheid', 'Reproducibility', 'Twee mensen komen verschillend uit. Kijk naar methode en instructie.', 'Two people get different results. Look at method and instruction.'),
      P('In kwadraten (varianties)', 'In squares (variances)', 'Varianties (σ in het kwadraat) tellen op: 75% plus 25%. De σ’s zelf, 86% en 50%, niet.', 'Variances (σ squared) add up: 75% plus 25%. The σ’s themselves, 86% and 50%, do not.'),
    ],
    work: L('Met een schuifmaat knijpt de een harder dan de ander, dus ze komen verschillend uit. Spreek af waar je meet en hoe hard je drukt.', 'With a caliper one person squeezes harder than the other, so they get different results. Agree where you measure and how hard you press.'),
    own: true,
  },

  // Source (opened 26 Dec): https://standards.iteh.ai/catalog/standards/iso/db344fb2-cbb5-448c-b097-6a81d6e4414d/iso-14253-1-2017
  // (decision rules; since 2017 a default conformance probability of 95% instead of k = 2; the uncertainty zone lies on both
  // sides of a limit: neither good nor bad can be proven there). Drawn with the full U:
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
      band: L('Te dicht bij de grens', 'Too close to the limit'),
      bad: L('Bewezen fout', 'Proven bad'),
    },
    alt: L('Een liniaal van 24,950 tot 25,050 mm met rond elke grens een strook van U: alleen van 24,958 tot 25,042 is een stuk bewezen goed.', 'A ruler from 24.950 to 25.050 mm with a strip of U around each limit: only from 24.958 to 25.042 is a part proven good.'),
    parts: [
      P('Bewezen goed', 'Proven good', 'De meting ligt minstens U, de meetonzekerheid, binnen de grenzen op de tekening (LSL en USL).', 'The reading lies at least U, the uncertainty, inside the limits on the drawing (LSL and USL).'),
      P('Te dicht bij de grens', 'Too close to the limit', 'Het stuk kan goed of fout zijn. Binnen de grens heet dit de veiligheidsband.', 'The part may be good or bad. Inside the limit this is the guard band.'),
      P('Bewezen fout', 'Proven bad', 'De meting ligt meer dan U buiten de grens.', 'The reading lies more than U beyond the limit.'),
      P('Hoe breed', 'How wide', 'Dit is de volle U. Bij 95% zekerheid, de standaard sinds 2017, is het iets smaller.', 'This is the full U. At 95% certainty, the default since 2017, it is a bit narrower.'),
    ],
    work: L('Een leverancier meet een as op 25,045 mm. Dat is binnen de grens, maar te dichtbij. Hij heeft niet bewezen dat de as goed is.', 'A supplier reads a shaft at 25.045 mm. That is inside the limit, but too close to it. He has not proven that the shaft is good.'),
    by: L('ISO 14253-1.', 'ISO 14253-1.'),
    source: 'https://standards.iteh.ai/catalog/standards/iso/db344fb2-cbb5-448c-b097-6a81d6e4414d/iso-14253-1-2017',
  },

  // Source (opened 27 Dec): https://support.sas.com/documentation/cdl/en/qcug/65562/HTML/default/qcug_shewhart_sect003.htm
  // (Shewhart 1931: rational subgroups). Limits computed from the six stable moments and frozen: their grand average +/- 0.729 x
  // their average range, subgroups of 4.
  'eng.spc.charts.freeze': {
    name: L('Rationele subgroep', 'Rational subgroup'),
    shape: 'mixing',
    draw: {
      stable: 6,
      a: [[10, 10.2, 9.9, 10.1], [9.9, 10.1, 10, 10.2], [10.1, 9.8, 10, 10.1], [10, 10.2, 10.1, 9.9], [9.9, 10.1, 10.2, 10], [10.1, 10, 9.9, 10.2], [10.6, 10.8, 10.5, 10.7], [10.7, 10.5, 10.8, 10.6]],
      b: [[11.1, 11.3, 11.2, 11], [11.2, 11, 11.3, 11.1], [11, 11.2, 11.1, 11.3], [11.3, 11.1, 11, 11.2], [11.1, 11.2, 11.3, 11], [11.2, 11.3, 11, 11.1], [11, 11.1, 11.2, 11.3], [11.3, 11, 11.2, 11.1]],
      heads: [L('Eén spindel per groep', 'One spindle per group'), L('Twee spindels per groep', 'Two spindles per group')],
      says: [L('De verschuiving valt op', 'The shift stands out'), L('Dezelfde verschuiving is onzichtbaar', 'The same shift is invisible')],
    },
    alt: L('Twee regelkaarten van hetzelfde proces. Met één spindel per groep vallen twee punten buiten de grenzen, met twee spindels door elkaar geen enkel.', 'Two control charts of the same process. With one spindle per group two points fall outside the limits, with two spindles mixed none.'),
    parts: [
      P('Eén spindel per groep', 'One spindle per group', 'Elk punt is een rationele subgroep: vier stuks na elkaar uit één bron. De verschuiving valt op.', 'Each point is a rational subgroup: four parts in a row from one source. The shift stands out.'),
      P('Twee spindels per groep', 'Two spindles per group', 'Het vaste verschil tussen de spindels telt nu als ruis. De grenzen worden wijd. Dezelfde verschuiving is onzichtbaar.', 'The fixed difference between spindles now counts as noise. The limits become wide. The same shift is invisible.'),
      P('Vaste grenzen', 'Fixed limits', 'De grenzen komen uit de eerste zes groepjes en staan vast. Normaal neem je er 20 tot 25.', 'The limits come from the first six groups and stay put. Normally you take 20 to 25.'),
    ],
    work: L('Een vulmachine heeft twee koppen die net iets anders vullen. Weeg vier zakken achter elkaar van kop 1 en zet hun gemiddelde op de kaart. Kop 2 krijgt een eigen kaart.', 'A filling machine has two heads that fill slightly differently. Weigh four bags in a row from head 1 and plot their average. Head 2 gets a chart of its own.'),
    by: L('Walter Shewhart, 1931.', 'Walter Shewhart, 1931.'),
    source: 'https://support.sas.com/documentation/cdl/en/qcug/65562/HTML/default/qcug_shewhart_sect003.htm',
  },

  // Source (opened 26 Dec): https://en.wikipedia.org/wiki/CUSUM (E. S. Page, 1954). Same readings as the EWMA card; slack
  // k = 0.5 sigma and h = 5 sigma as in the lesson. No reading passes 3 sigma; the sum passes h at the seventh after the shift.
  'eng.spc.smallshift.cusum': {
    name: L('CUSUM: kleine stappen tellen op', 'CUSUM: small steps add up'),
    shape: 'cusum',
    draw: {
      readings: [0.3, -0.8, 0.5, -0.2, 0.4, -1.1, 0.2, -0.4, 1.6, 0.7, 1.9, 1.1, -0.2, 2.1, 1.5, 1.8, 1.3, 1.6],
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
      P('Losse metingen', 'Single readings', 'Halverwege schuift het gemiddelde ruim 1σ op (σ is de gewone spreiding). Geen punt komt voorbij 3σ.', 'Half way the mean rises by just over 1σ (σ is the ordinary spread). No point passes 3σ.'),
      P('CUSUM: de opgetelde afwijking', 'CUSUM: the deviations added up', 'Van elke afwijking van het doel gaat wat speling af. Wat overblijft, komt bij de som.', 'A little slack comes off each deviation from the target. What is left is added to the sum.'),
      P('Rood: signaal', 'Red: signal', 'Ruis valt grotendeels weg, een blijvende verschuiving niet. Zeven metingen later gaat de som over h.', 'Noise largely cancels out, a lasting shift does not. Seven readings later the sum passes h.'),
    ],
    work: L('Een doseerpomp geeft na onderhoud steeds net iets te veel. Op de gewone kaart valt geen punt buiten de grenzen. De som blijft klimmen en slaat alarm.', 'After maintenance a dosing pump always gives just a bit too much. On the ordinary chart no point falls outside the limits. The sum keeps climbing and raises the alarm.'),
    by: L('E. S. Page, 1954.', 'E. S. Page, 1954.'),
    source: 'https://en.wikipedia.org/wiki/CUSUM',
  },

  // Source (opened 26 Dec): https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm (Roberts, 1959; the formula and
  // the limits). lambda 0.2: long-run limits 1 sigma, passed at the eighth reading after the shift.
  'eng.spc.smallshift.price': {
    name: L('EWMA: oude metingen vervagen', 'EWMA: old readings fade'),
    shape: 'ewma',
    draw: {
      readings: [0.3, -0.8, 0.5, -0.2, 0.4, -1.1, 0.2, -0.4, 1.6, 0.7, 1.9, 1.1, -0.2, 2.1, 1.5, 1.8, 1.3, 1.6],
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
      P('EWMA: het gewogen gemiddelde', 'EWMA: the weighted average', 'Elk punt mengt de nieuwste meting (20%) met waar de lijn al stond (80%). Rood is een signaal.', 'Each point mixes the newest reading (20%) with where the line already was (80%). Red is a signal.'),
      P('EWMA-grens', 'EWMA limit', 'Een gemiddelde schommelt minder dan losse metingen. Daarom kan de grens dichter bij het doel liggen.', 'An average swings less than single readings. So the limit can sit closer to the target.'),
      P('Gewicht van elke meting', 'Weight of each reading', 'Elk balkje is één meting. De nieuwste telt voor 20%, die ervoor voor 16%, en zo verder terug.', 'Each bar is one reading. The newest counts for 20%, the one before for 16%, and so on.'),
    ],
    work: L('De zuurgraad in een tank schuift heel langzaam op. Elke losse meting lijkt gewoon. De gewogen lijn laat zien dat hij van het doel is weggelopen.', 'The acidity in a tank drifts very slowly. Each single reading looks ordinary. The weighted line shows that it has moved away from the target.'),
    by: L('S. W. Roberts, 1959.', 'S. W. Roberts, 1959.'),
    source: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc324.htm',
  },

  // Our own picture. Each dot is a reading against the place a normal curve with the same average and spread gives it.
  // First set: close to normal. Second: skewed to the right (lognormal), so the ends lie above the line.
  'eng.spc.nonnormal.why': {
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
      P('Een punt', 'A dot', 'Elk punt is een meting. Opzij staat wat je verwacht bij deze kromme, omhoog wat het echt was.', 'Each dot is a reading. Sideways is what is expected by this curve, upwards what it really was.'),
      P('Rechte lijn: past', 'Straight line: fits', 'Echt en verwacht zijn bijna gelijk. De klokvorm beschrijft deze metingen.', 'Real and expected are almost equal. The bell curve describes these readings.'),
      P('Buigt weg: past niet', 'Bends away: does not fit', 'De grootste metingen zijn groter dan verwacht. Er vallen dus meer stuks boven de grens.', 'The largest readings are larger than expected. So more parts exceed the limit.'),
      P('Wat je dan doet', 'What you do then', 'Vraag eerst waarom. Kies pas daarna een kromme die wel past.', 'First ask why. Only then choose a curve that does fit.'),
    ],
    work: L('Bij een lektest lekken de meeste stuks bijna niets en een paar veel meer. Die paar steken ver boven de lijn uit. Reken dan niet met de gewone formule.', 'In a leak test most parts leak almost nothing and a few much more. Those few stick out far above the line. Then do not use the ordinary formula.'),
    own: true,
  },
};

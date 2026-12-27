// Model cards of eng.power (motors and energy): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. source: the page for the form or the figures, opened on 27 December
// 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.power.energy.peak': {
    shape: 'dayload',
    name: L('Het belastingprofiel van een dag', 'The load profile of a day'),
    // https://www.osti.gov/servlets/purl/985909 (Price, LBNL, 2010): base load and peak load in a load shape
    source: 'https://www.osti.gov/servlets/purl/985909',
    by: L('Een gewone meetgrafiek; de begrippen onder meer bij Price (2010)', 'An ordinary meter chart; terms as used by Price (2010), among others'),
    alt: L('Een dag per uur: een nachtelijke basislast, een piek in de ochtend en daarboven een stippellijn voor het afgesproken vermogen.', 'A day by the hour: a base load at night, a peak in the morning and above it a dashed line for the agreed power.'),
    draw: {
      hours: [400, 400, 400, 400, 400, 400, 600, 1000, 850, 850, 850, 850, 800, 850, 850, 850, 850, 700, 500, 400, 400, 400, 400, 400], limit: 1200,
      base: L('basislast', 'base load'), peak: L('piek', 'peak'), agreed: L('afgesproken vermogen', 'agreed power'), y: L('vermogen', 'power'),
    },
    parts: [
      P('Basislast', 'Base load', 'Dit vermogen loopt altijd door, ook ’s nachts als er niets wordt gemaakt.', 'This power keeps running, also at night when nothing is being made.'),
      P('Piek', 'Peak', 'Het hoogste moment van de dag. Hier valt het ’s ochtends, bij het opstarten.', 'The highest moment of the day. Here it falls in the morning, at start-up.'),
      P('Afgesproken vermogen', 'Agreed power', 'De stippellijn is wat met de netbeheerder is afgesproken. De piek hoort eronder te blijven.', 'The dashed line is what was agreed with the grid operator. The peak should stay below it.'),
    ],
    work: L('Een productieleider wil alle ovens om zeven uur tegelijk aanzetten. Jij tekent wat dat met de piek doet en vraagt of een deel een uur later kan.', 'A production manager wants to start all ovens at seven at once. You draw what that does to the peak and ask whether some can start an hour later.'),
  },

  'eng.power.energy.order': {
    shape: 'stairs',
    name: L('De volgorde van aanpak', 'The order of attack'),
    own: true,
    alt: L('Een trap van vijf treden. Onderaan uitzetten, dan lekken oplossen, terugschroeven, warmte terugwinnen en bovenaan pas nieuwe installaties.', 'Five stairs. At the bottom switching off, then fixing leaks, turning down, recovering heat and only at the top new equipment.'),
    draw: {
      note: L('begin onderaan', 'start at the bottom'),
      steps: [
        { mark: '1', label: L('uitzetten wat niet nodig is', 'switch off what is not needed') },
        { mark: '2', label: L('lekken en verliezen oplossen', 'fix leaks and losses') },
        { mark: '3', label: L('terugschroeven wat te hoog staat', 'turn down what is set too high') },
        { mark: '4', label: L('warmte terugwinnen', 'recover heat') },
        { mark: '5', label: L('pas dan nieuw kopen', 'only then buy new') },
      ],
    },
    parts: [
      P('Trede 1 en 2', 'Steps 1 and 2', 'Begin onderaan: uitzetten wat niet nodig is, dan lekken en verliezen oplossen.', 'Start at the bottom: switch off what is not needed, then fix leaks and losses.'),
      P('Trede 3', 'Step 3', 'Daarna terugschroeven wat te hoog staat, zoals druk of temperatuur. Vraag wie dat mag.', 'Next turn down what is set too high, such as pressure or temperature. Ask who may.'),
      P('Trede 4', 'Step 4', 'Warmte die nu verdwijnt, kun je ergens anders in de fabriek gebruiken.', 'Heat that now escapes can be used somewhere else in the plant.'),
      P('Trede 5', 'Step 5', 'Pas dan nieuw kopen. De vraag is kleiner, dus de installatie kan kleiner zijn.', 'Only then buy new. Demand is lower, so the equipment can be smaller.'),
    ],
    work: L('Iemand wil een nieuwe, zuinige afzuiging kopen. Jij vraagt eerst of de oude uit kan als niemand werkt, en of hij niet harder draait dan nodig.', 'Someone wants to buy a new efficient extractor. You first ask whether the old one can be off when nobody works, and whether it runs harder than needed.'),
  },

  'eng.power.reactive.causes': {
    shape: 'powertri',
    name: L('De vermogensdriehoek', 'The power triangle'),
    // https://en.wikipedia.org/wiki/AC_power : the sides of the power triangle
    source: 'https://en.wikipedia.org/wiki/AC_power',
    by: L('Uit de elektrotechniek, zonder vaste bedenker', 'From electrical engineering, no single author'),
    alt: L('Een rechthoekige driehoek: 80 kW liggend, 60 kvar staand en 100 kVA als schuine zijde.', 'A right triangle: 80 kW lying flat, 60 kvar upright and 100 kVA as the long side.'),
    draw: {
      kw: 80, pf: 0.8,
      work: L('doet het werk', 'does the work'), magnet: L('heen en weer', 'to and fro'), cable: L('moet door de kabel', 'goes through the cable'),
      factor: L('arbeidsfactor', 'power factor'),
    },
    parts: [
      P('kW', 'kW', 'Dit werkelijk vermogen draait motoren en geeft warmte. Daar heb je iets aan.', 'This active power turns motors and gives heat. It is what you benefit from.'),
      P('kvar', 'kvar', 'Blindvermogen doet geen werk. Het gaat heen en weer om magnetische velden op te bouwen.', 'Reactive power does no work. It goes to and fro to build up magnetic fields.'),
      P('kVA', 'kVA', 'Dit schijnbaar vermogen moet door de kabel en de transformator.', 'This apparent power is what goes through the cable and the transformer.'),
      P('Arbeidsfactor', 'Power factor', 'Dat is kW gedeeld door kVA. Hoe lager de staande zijde, hoe dichter bij 1.', 'This is kW divided by kVA. The shorter the upright side, the closer to 1.'),
    ],
    work: L('Een machinebouwer vraagt 80 kW bij een arbeidsfactor van 0,8. Jij vraagt of de kabel en de transformator 100 kVA aankunnen, niet alleen 80.', 'A machine builder asks for 80 kW at a power factor of 0.8. You ask whether the cable and transformer can take 100 kVA, not just 80.'),
  },

  'eng.power.baseline.mv': {
    shape: 'baseline',
    name: L('De energiebaseline', 'The energy baseline'),
    // DOE Better Plants, Energy Intensity Baselining and Tracking Guidance (2020): a regression line over the base year,
    // and the gap between the modelled and the actual use
    source: 'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Energy%20Intensity%20Baselining%20and%20Tracking%20Guidance%202020.pdf',
    by: L('De werkwijze staat onder meer in een gids van het Amerikaanse ministerie van Energie (2020)', 'The method is set out in a US Department of Energy guide (2020), among others'),
    alt: L('Stippen per maand met een rechte lijn erdoor. Een maand na het project ligt onder de lijn; het gat is de besparing.', 'A dot for each month with a straight line through them. A month after the project lies below the line; the gap is the saving.'),
    draw: {
      months: [[500, 505], [600, 535], [700, 585], [800, 615], [900, 665], [1000, 700]], after: [800, 540], xMax: 1200, yMax: 900,
      saving: L('besparing', 'saving'), line: L('baseline', 'baseline'), fixed: L('vast deel', 'fixed part'),
      x: L('productie (ton)', 'production (tonnes)'), y: L('energie (MWh)', 'energy (MWh)'), before: L('maanden vooraf', 'months before'), afterName: L('maand erna', 'month after'),
    },
    parts: [
      P('De stippen', 'The dots', 'Elke donkere stip is een van de maanden vooraf: productie (ton) opzij, energie (MWh) omhoog.', 'Dark dots are the months before: production (tonnes) across and energy (MWh) up.'),
      P('De lijn', 'The line', 'De lijn door die stippen is de baseline. Het vaste deel verbruik je ook zonder productie.', 'The line through those dots is the baseline. You use the fixed part even without production.'),
      P('De maand erna', 'The month after', 'De lijn zegt wat je bij die productie had verbruikt. De gekleurde stip is het echte verbruik.', 'The month after: the line shows expected use at that output. The dot is actual.'),
      P('Besparing', 'Saving', 'Het gat daartussen is de besparing. Die heet ook vermeden energie.', 'The gap between them is the saving. It is also called avoided energy.'),
    ],
    work: L('Na een nieuwe oven zegt de directie dat er niets is bespaard, want de rekening bleef gelijk. Jij legt de maanden op de lijn: misschien is er veel meer gemaakt.', 'After a new oven the management says nothing was saved, since the bill stayed the same. You plot the months on the line: perhaps far more was made.'),
  },

  'eng.power.motorpolicy.lcc': {
    shape: 'iceberg',
    name: L('De ijsberg van de motorkosten', 'The iceberg of motor costs'),
    // DOE motor systems sourcebook: electricity about 95% of the lifetime operating costs of a 100 hp motor
    // (6,300 hours a year, 18 years). The iceberg itself is a common picture.
    source: 'https://www1.eere.energy.gov/manufacturing/tech_assistance/pdfs/motor.pdf',
    by: L('Een veelgebruikt beeld; het aandeel energie komt uit een DOE-gids', 'A common picture; the energy share comes from a DOE guide'),
    alt: L('Een ijsberg: boven water de aanschafprijs, daaronder energie, onderhoud en stilstand.', 'An iceberg: above water the purchase price, below it energy, maintenance and downtime.'),
    draw: {
      above: { label: L('aanschafprijs', 'purchase price'), note: L('wat je ziet', 'what you see') },
      below: [
        { label: L('energie', 'energy'), note: L('vaak 90% of meer', 'often 90% or more') },
        { label: L('onderhoud', 'maintenance'), note: L('en herwikkelen', 'and rewinding') },
        { label: L('stilstand', 'downtime'), note: L('en afvoer', 'and disposal') },
      ],
      over: L('boven water', 'above water'), under: L('onder water', 'under water'),
    },
    parts: [
      P('Aanschafprijs', 'Purchase price', 'Boven water staat wat je ziet: de prijs op de offerte.', 'Above water is what you see: the price on the quote.'),
      P('Energie', 'Energy', 'Stroom is meestal veruit de grootste post, vaak 90% of meer van de levensduurkosten.', 'Electricity is usually by far the largest cost, often 90% or more of life-cycle cost.'),
      P('Onderhoud en stilstand', 'Maintenance and downtime', 'Reparaties en herwikkelen, stilstand en afvoer horen er ook bij.', 'Repairs and rewinding, downtime and disposal count as well.'),
    ],
    work: L('Inkoop vergelijkt twee offertes alleen op prijs. Jij vraagt bij elke offerte ook het rendement, want dat bepaalt de stroomrekening onder water.', 'Purchasing compares two quotes on price alone. You ask for the efficiency with each quote too, because it sets the power bill under water.'),
  },

  'eng.power.motors.torque': {
    shape: 'torque',
    name: L('De koppelkromme van een motor', 'The torque curve of a motor'),
    // https://en.wikipedia.org/wiki/Induction_motor : locked-rotor torque 75 to 275%, breakdown torque 175 to 300% of
    // rated, slip 0.5 to 5%. The curve is Kloss's formula above the top; numbers ours.
    source: 'https://en.wikipedia.org/wiki/Induction_motor',
    by: L('Uit de motorenleer, zonder vaste bedenker', 'From motor theory, no single author'),
    alt: L('Het koppel bij elk toerental: het aanloopkoppel, een top en een steile daling. De lijn van de ventilator kruist in het werkpunt.', 'Torque at every speed: the starting torque, a top and a steep fall. The fan line crosses at the working point.'),
    draw: {
      sync: 1500, rated: 1470, top: 2.7, start: 2,
      startName: L('aanloopkoppel', 'starting torque'), topName: L('maximaal koppel', 'maximum torque'), point: L('werkpunt', 'working point'),
      load: L('wat de ventilator vraagt', 'what the fan asks'), x: L('toerental', 'speed'), y: L('koppel', 'torque'),
    },
    parts: [
      P('Aanloopkoppel', 'Starting torque', 'Zo hard trekt de motor uit stilstand aan. Vraagt de last meer, dan komt hij niet op gang.', 'This is the pull from standstill. If the load asks more, the motor does not get going.'),
      P('Maximaal koppel', 'Maximum torque', 'Meer kan de motor niet leveren. Vraagt de last nog meer, dan valt hij stil.', 'The motor cannot give more. If the load asks more still, it stalls.'),
      P('Werkpunt', 'Working point', 'Hier kruist de motorlijn wat de ventilator vraagt, iets onder 1.500 toeren per minuut.', 'Here the motor line crosses what the fan asks, a little below 1,500 turns a minute.'),
      P('1× op de as', '1× on the axis', 'Dat is het nominale koppel, dat de motor langdurig mag leveren.', 'This is the rated torque, which the motor may give continuously.'),
    ],
    work: L('Een monteur zegt dat een volle molen niet aanloopt. Jij vraagt of die molen bij stilstand meer koppel vraagt dan het aanloopkoppel van de motor.', 'A technician says a full mill will not start. You ask whether the mill needs more torque at standstill than the starting torque of the motor.'),
  },

  'eng.power.harmonics.source': {
    shape: 'waves',
    name: L('Een golf met harmonischen', 'A wave with harmonics'),
    // https://en.wikipedia.org/wiki/Harmonics_(electrical_power) : a distorted wave is a sum of sines (Fourier);
    // https://en.wikipedia.org/wiki/Rectifier : a six-pulse rectifier gives the orders 6n plus or minus 1
    source: 'https://en.wikipedia.org/wiki/Harmonics_(electrical_power)',
    by: L('Golven optellen gaat terug op Fourier', 'Adding waves goes back to Fourier'),
    alt: L('Een gladde golf van 50 hertz, twee kleine snellere golven van 250 en 350 hertz, en hun som: een golf met twee bulten.', 'A smooth 50 hertz wave, two small faster waves of 250 and 350 hertz, and their sum: a wave with two humps.'),
    draw: {
      small: [{ times: 5, amp: -0.3 }, { times: 7, amp: -0.14 }],
      names: [L('50 Hz', '50 Hz'), L('5e op 250 Hz', '5th at 250 Hz'), L('7e op 350 Hz', '7th at 350 Hz'), L('samen', 'together')],
    },
    parts: [
      P('De gladde golf', 'The smooth wave', 'Zo loopt de stroom bij een gewone verwarming: rustig heen en weer, 50 keer per seconde.', 'This is how current flows into a plain heater: calmly to and fro, 50 times a second.'),
      P('De kleine golven', 'The small waves', 'De 5e op 250 Hz en de 7e op 350 Hz: veel kleiner en sneller.', 'The 5th at 250 Hz and the 7th at 350 Hz: much smaller and faster.'),
      P('Samen', 'Together', 'Tel je ze op elk moment op, dan krijg je een golf met twee bulten.', 'Add them at every moment and you get a wave with two humps.'),
      P('De rest', 'The rest', 'Een echte regelaar heeft er nog meer, zoals de 11e en 13e, en trekt nog spitsere pulsen.', 'A real drive has more, such as the 11th and 13th, and draws even sharper pulses.'),
    ],
    work: L('Op een meting zie je een golf met twee bulten. Jij vraagt welke regelaars op die kabel zitten en of ze een smoorspoel hebben.', 'A measurement shows a wave with two humps. You ask which drives are on that cable and whether they have a choke.'),
  },
};

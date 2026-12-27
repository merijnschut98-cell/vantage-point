// Model cards of eng.power (motors and energy): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. source: the page for the form or the figures, opened on 27 December
// 2026, not shown in the app. The numbers in the drawings are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.power.energy.profile': {
    shape: 'dayload',
    name: L('Het belastingprofiel van een dag', 'The load profile of a day'),
    // https://www.osti.gov/servlets/purl/985909 (Price, LBNL, 2010): base load and peak load in a load shape
    source: 'https://www.osti.gov/servlets/purl/985909',
    by: L('Een gewone meetgrafiek; de begrippen onder meer bij Price (2010)', 'An ordinary meter chart; terms as used by Price (2010), among others'),
    alt: L('Een dag per uur: ’s nachts een lage, vlakke basislast, een piek bij het opstarten en overdag een hoger verbruik zolang er productie is.', 'A day by the hour: a low, flat base load at night, a peak at start-up and higher use in the daytime while there is production.'),
    draw: {
      hours: [400, 400, 400, 400, 400, 400, 600, 1000, 850, 850, 850, 850, 800, 850, 850, 850, 850, 700, 500, 400, 400, 400, 400, 400], shift: [6, 18],
      base: L('basislast', 'base load'), peak: L('piek', 'peak'), making: L('productie', 'production'), y: L('vermogen', 'power'),
    },
    parts: [
      P('Basislast', 'Base load', 'Dit vermogen loopt dag en nacht door, ook als er niets wordt gemaakt. Een deel kan vaak uit.', 'This power runs day and night, also when nothing is made. Part of it can often go off.'),
      P('Piek', 'Peak', 'Het hoogste moment van de dag. Hier valt het ’s ochtends, bij het opstarten.', 'The highest moment of the day. Here it falls in the morning, at start-up.'),
      P('Productie', 'Production', 'Wat boven de basislast ligt, hoort met de productie mee te bewegen. Zo niet, vraag dan waarom.', 'The part above the base load should move with production. If it does not, ask why.'),
    ],
    work: L('Een fabriek geeft je alleen haar verbruik per maand. Jij vraagt om de meting per kwartier van een paar weken, want in een maandtotaal zie je geen basislast en geen piek.', 'A plant only gives you its use per month. You ask for the readings per 15 minutes over a few weeks, because a monthly total shows no base load and no peak.'),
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

  'eng.power.reactive.triangle': {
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
      P('kW', 'kW', 'Dit is het werkelijk vermogen. Het doet het werk: motoren draaien, ovens verwarmen.', 'This is the active power. It does the work: turning motors, heating ovens.'),
      P('kvar', 'kvar', 'Dit is het blindvermogen. Het gaat heen en weer voor de magneetvelden in motoren en transformatoren.', 'This is the reactive power. It goes to and fro for the magnetic fields in motors and transformers.'),
      P('kVA', 'kVA', 'Dit schijnbaar vermogen moet door de kabel en de transformator. Het is minder dan 80 plus 60.', 'This apparent power goes through the cable and the transformer. It is less than 80 plus 60.'),
      P('Arbeidsfactor', 'Power factor', 'Dat is kW gedeeld door kVA. Hoe lager de staande zijde, hoe dichter bij 1.', 'This is kW divided by kVA. The shorter the upright side, the closer to 1.'),
    ],
    work: L('Een leverancier zegt dat zijn machine 80 kW vraagt. Jij vraagt ook naar de arbeidsfactor. Is die 0,8, dan kiest de elektrotechnisch ontwerper de kabel op 100 kVA.', 'A supplier says his machine needs 80 kW. You also ask for the power factor. If it is 0.8, the electrical designer chooses the cable for 100 kVA.'),
  },

  'eng.power.baseline.baseline': {
    shape: 'baseline',
    name: L('De energiebaseline', 'The energy baseline'),
    // DOE Better Plants, Energy Intensity Baselining and Tracking Guidance (2020): a regression line over the base year,
    // and the gap between the modelled and the actual use
    source: 'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Energy%20Intensity%20Baselining%20and%20Tracking%20Guidance%202020.pdf',
    by: L('De werkwijze staat onder meer in een gids van het Amerikaanse ministerie van Energie (2020)', 'The method is set out in a US Department of Energy guide (2020), among others'),
    alt: L('Stippen per maand met een rechte lijn erdoor. Een maand na het project ligt onder de lijn; het gat is de besparing.', 'A dot for each month with a straight line through them. A month after the project lies below the line; the gap is the saving.'),
    draw: {
      months: [[480, 505], [530, 460], [590, 550], [640, 585], [690, 545], [740, 625], [780, 585], [830, 670], [900, 625], [950, 705], [1000, 660], [1040, 740]], after: [865, 500], xMax: 1200, yMax: 900,
      saving: L('besparing', 'saving'), line: L('baseline', 'baseline'), fixed: L('vast deel', 'fixed part'),
      x: L('productie (ton)', 'production (tonnes)'), y: L('energie (MWh)', 'energy (MWh)'), before: L('maanden vooraf', 'months before'), afterName: L('maand erna', 'month after'),
    },
    parts: [
      P('De stippen', 'The dots', 'Dit zijn de maanden vooraf. Opzij staat de productie (ton), omhoog de energie (MWh).', 'These are the months before. Production (tonnes) runs across, energy (MWh) runs up.'),
      P('De lijn', 'The line', 'De baseline loopt midden door de stippen. Hij begint niet bij nul: het vaste deel verbruik je altijd.', 'The baseline runs through the dots. It does not start at zero: you always use the fixed part.'),
      P('De maand erna', 'The month after', 'De lijn zegt wat deze productie vroeger had gekost. Het gat tot de gekleurde stip is de besparing.', 'The line says what this production used to take. The gap to the coloured dot is the saving.'),
    ],
    work: L('Een leverancier claimt 3% besparing. Jij kijkt naar de stippen van vóór het project. Liggen die zelf al 10% van de lijn, dan kan 3% toeval zijn: vraag om meer maanden.', 'A supplier claims a 3% saving. You look at the dots from before the project. If those already lie 10% off the line, 3% may be chance: ask for more months.'),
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
      P('Aanschafprijs', 'Purchase price', 'Boven water zit alleen wat je ziet: de prijs op de offerte.', 'Above water is only what you see: the price on the quote.'),
      P('Energie', 'Energy', 'Bij een motor die het grootste deel van het jaar draait, is stroom vaak 90% of meer.', 'For a motor that runs most of the year, electricity is often 90% or more.'),
      P('Onderhoud en stilstand', 'Maintenance and downtime', 'Repareren en herwikkelen, stilstand en afvoer zijn meestal kleinere posten, maar tellen ook mee.', 'Repairs and rewinding, downtime and disposal are usually smaller, but count as well.'),
    ],
    work: L('Inkoop vergelijkt twee offertes alleen op prijs. Jij vraagt ook naar het rendement en de draaiuren, want samen bepalen die de stroomrekening onder water.', 'Purchasing compares two quotes on price alone. You also ask for the efficiency and the running hours, because together they set the power bill under water.'),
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
      P('Aanloopkoppel', 'Starting torque', 'Dit is het koppel uit stilstand. Vraagt de machine meer, dan komt de motor niet op gang.', 'This is the torque from standstill. If the machine asks more, the motor does not get going.'),
      P('Maximaal koppel', 'Maximum torque', 'Hier 2,7 keer het nominale koppel. Vraagt de machine meer, dan valt de motor stil.', 'Here 2.7 times the rated torque. If the machine asks more, the motor stalls.'),
      P('Werkpunt', 'Working point', 'Hier geeft de motor precies wat de ventilator vraagt. Het verschil met 1.500 toeren is de slip.', 'Here the motor gives exactly what the fan asks. The difference with 1,500 rpm is the slip.'),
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
      P('De kleine golven', 'The small waves', 'Dit zijn de harmonischen. De 5e gaat vijf keer zo snel als 50 Hz, de 7e zeven keer.', 'These are the harmonics. The 5th goes five times as fast as 50 Hz, the 7th seven times.'),
      P('Samen', 'Together', 'Tel de drie golven op. Dan krijg je ongeveer de stroom die een regelaar trekt, met twee bulten.', 'Add up the three waves. You get roughly the current a drive draws, with two humps.'),
      P('De rest', 'The rest', 'Een echte regelaar heeft er nog meer, zoals de 11e en 13e.', 'A real drive has more, such as the 11th and 13th.'),
    ],
    work: L('Een elektricien laat een meting zien van een golf met twee bulten. Jij vraagt welke regelaars op die kabel zitten, en of ze een smoorspoel hebben die de golf gladder maakt.', 'An electrician shows a measurement of a wave with two humps. You ask which drives are on that cable, and whether they have a choke that makes the wave smoother.'),
  },
};

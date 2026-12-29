// Model cards of eng.flow: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The six losses in the lesson's words: https://www.oee.com/oee-six-big-losses/. The numbers are those of the micro lesson "use".
  'eng.flow.oee.six': {
    shape: 'shrink',
    name: L('OEE en de zes grote verliezen', 'OEE and the six big losses'),
    by: L('Naar Seiichi Nakajima, TPM Tenkai, 1982', 'After Seiichi Nakajima, TPM Tenkai, 1982'),
    source: 'https://en.wikipedia.org/wiki/Overall_equipment_effectiveness',
    alt: L('Vier balken, steeds korter: 450 minuten gepland, 375 na beschikbaarheid, 300 na performance, 285 na kwaliteit.', 'Four bars, each shorter: 450 minutes planned, 375 after availability, 300 after performance, 285 after quality.'),
    draw: {
      unit: L('min', 'min'),
      bars: [
        { value: 450, label: L('geplande productietijd', 'planned production time') },
        { value: 375, label: L('looptijd', 'run time'), step: L('beschikbaarheid', 'availability') },
        { value: 300, label: L('op volle snelheid', 'at full speed'), step: L('performance', 'performance') },
        { value: 285, label: L('goede stuks', 'good parts'), step: L('kwaliteit', 'quality') },
      ],
    },
    parts: [
      [L('Beschikbaarheid', 'Availability'), L('Verlies 1 en 2: storingen, en omstellen en afstellen.', 'Losses 1 and 2: breakdowns, and setups and adjustments.')],
      [L('Performance', 'Performance'), L('Verlies 3 en 4: microstops en verlaagde snelheid.', 'Losses 3 and 4: small stops and reduced speed.')],
      [L('Kwaliteit', 'Quality'), L('Verlies 5 en 6: opstart- en productieafkeur.', 'Losses 5 and 6: start-up and production rejects.')],
      [L('OEE', 'OEE'), L('Wat overblijft. Vermenigvuldig de drie, neem nooit het gemiddelde.', 'What is left. Multiply the three, never average them.')],
    ],
    work: L('Van 450 minuten blijven er 285 over: OEE 63%. Beschikbaarheid en performance kosten elk 75, kwaliteit 15. Begin bij die twee.', 'Of 450 minutes, 285 are left: OEE 63%. Availability and performance cost 75 each, quality 15. Start with those two.'),
  },

  // Order of the steps also on https://www.allaboutlean.com/smed-theory/; Shingo's years on https://en.wikipedia.org/wiki/Shigeo_Shingo.
  // The numbers are those of the mould change in the micro lesson "batch": 25 fetching, 20 heating, 15 water (later 5), 30 trial shots.
  'eng.flow.changeover.smed': {
    shape: 'stopbars',
    name: L('SMED: snel omstellen', 'SMED: quick changeover'),
    by: L('Naar Shigeo Shingo, vanaf de jaren vijftig. Of hij of Toyota eerst was, is omstreden.', 'After Shigeo Shingo, from the 1950s on. Whether he or Toyota was first is disputed.'),
    source: 'https://en.wikipedia.org/wiki/Single-minute_exchange_of_die',
    alt: L('Vier balken. De stop krimpt van 90 naar 65, 45 en 35 minuten, doordat werk naar vóór de stop schuift.', 'Four bars. The stop shrinks from 90 to 65, 45 and 35 minutes, because work moves to before the stop.'),
    draw: {
      unit: L('min', 'min'),
      out: L('extern', 'external'), in: L('intern', 'internal'),
      // out: minutes before the stop; mixed: external minutes still inside the stop; in: internal minutes
      bars: [
        { label: L('alles in de stop', 'all in the stop'), out: 0, mixed: 25, in: 65 },
        { label: L('extern werk eruit', 'external work out'), out: 25, mixed: 0, in: 65 },
        { label: L('intern wordt extern', 'internal to external'), out: 45, mixed: 0, in: 45 },
        { label: L('stroomlijnen', 'streamline'), out: 45, mixed: 0, in: 35 },
      ],
    },
    parts: [
      [L('Alles in de stop', 'All in the stop'), L('Stap 1 en 2: film het, markeer intern (stilstand) en extern (draait).', 'Steps 1 and 2: film it, mark internal (stopped) and external (running).')],
      [L('Extern werk eruit', 'External work out'), L('Stap 3: haal gereedschap vóór de stop.', 'Step 3: fetch tools before the stop.')],
      [L('Intern wordt extern', 'Internal to external'), L('Stap 4: warm de matrijs vooraf op.', 'Step 4: heat the mould beforehand.')],
      [L('Stroomlijnen', 'Streamline'), L('Stap 5: snelspanners, geen bouten.', 'Step 5: quick clamps, no bolts.')],
    ],
    work: L('Matrijswissel van 90 minuten. Klaarzetten scheelt er 25, voorverwarmen 20, snelkoppelingen 10. Er blijven 35 over, waarvan 30 aan proefschoten. SMED mikt op onder de 10: je volgende vraag.', 'Mould change of 90 minutes. Setting out saves 25, preheating 20, quick couplings 10. That leaves 35, of which 30 are trial shots. SMED aims for under 10: your next question.'),
  },

  // TEEP = OEE × utilisation (planned time ÷ all time): https://www.oee.com/teep/ (26 December 2026). Other numbers than the lesson's: 120 of 168 hours, OEE 70%.
  'eng.flow.teep.teep': {
    shape: 'shrink',
    name: L('TEEP: de hele kalender', 'TEEP: the whole calendar'),
    by: L('Naar de formule van oee.com, die bij de OEE van Nakajima aansluit', 'After the formula on oee.com, which builds on Nakajima’s OEE'),
    source: 'https://www.oee.com/teep/',
    alt: L('Drie balken, steeds korter: alle tijd 168 uur, geplande tijd 120 uur en 84 uur goede productie na de OEE.', 'Three bars, each shorter: all time 168 hours, planned time 120 hours and 84 hours of good output after OEE.'),
    draw: {
      unit: L('uur', 'h'),
      bars: [
        { value: 168, label: L('alle tijd', 'all time') },
        { value: 120, label: L('geplande tijd', 'planned time'), step: L('kalenderbezetting', 'calendar utilisation') },
        { value: 84, label: L('goede productie', 'good output'), step: L('OEE', 'OEE') },
      ],
    },
    parts: [
      [L('Kalenderbezetting', 'Calendar utilisation'), L('Geplande tijd ÷ alle tijd: 120 ÷ 168 = 71%.', 'Planned time ÷ all time: 120 ÷ 168 = 71%.')],
      [L('Goede productie', 'Good output'), L('Wat OEE overlaat: 70% van 120 is 84 uur.', 'What OEE leaves: 70% of 120 is 84 hours.')],
      [L('TEEP', 'TEEP'), L('OEE × kalenderbezetting: 84 van 168 uur, dus 50%.', 'OEE × calendar utilisation: 84 of 168 hours, so 50%.')],
    ],
    work: L('Een lasrobot draait één ploeg: 40 van 168 uur, bij 75% OEE. TEEP is dan 18%. In zijn ploeg doet hij het goed, maar de meeste uren van de week staat hij stil.', 'A welding robot runs one shift: 40 of 168 hours, at 75% OEE. TEEP is then 18%. It does well in its shift, but stands still for most hours of the week.'),
  },

  // Circle of the five steps: https://www.leanproduction.com/theory-of-constraints/; the two authors: https://en.wikipedia.org/wiki/The_Goal_(novel) (26 December 2026).
  'eng.flow.toc.steps': {
    shape: 'loop',
    name: L('De vijf focusstappen', 'The five focusing steps'),
    by: L('Naar Eli Goldratt en Jeff Cox, The Goal, 1984', 'After Eli Goldratt and Jeff Cox, The Goal, 1984'),
    source: 'https://www.leanproduction.com/theory-of-constraints/',
    alt: L('Kring van vijf stappen: vind, benut, onderschik, verhoog en opnieuw, met een pijl terug naar de eerste.', 'Ring of five steps: identify, exploit, subordinate, elevate and start again, with an arrow back to the first.'),
    draw: { steps: [L('vind', 'identify'), L('benut', 'exploit'), L('onderschik', 'subordinate'), L('verhoog', 'elevate'), L('opnieuw', 'start again')] },
    parts: [
      [L('Vind en benut', 'Identify and exploit'), L('Zoek de langzaamste stap en haal er zonder geld uit te geven alles uit.', 'Find the slowest step and get all you can from it without spending money.')],
      [L('Onderschik', 'Subordinate'), L('De rest van de fabriek werkt voor die ene stap.', 'The rest of the plant works for that one step.')],
      [L('Verhoog', 'Elevate'), L('Nu pas investeren in meer capaciteit.', 'Only now invest in more capacity.')],
      [L('Opnieuw', 'Start again'), L('De bottleneck verschuift: terug naar stap 1.', 'The bottleneck moves: back to step 1.')],
    ],
    work: L('De controle houdt een machinefabriek op. Eerst: nooit wachten op papieren. Dan: de rest plant naar de controle. Pas daarna een tweede meetbank.', 'Inspection holds up a machine shop. First: never wait for paperwork. Then: everyone plans around inspection. Only then a second measuring bench.'),
  },

  // Drum, buffer before the constraint, rope back to the release: https://www.leanproduction.com/theory-of-constraints/ (26 December 2026).
  'eng.flow.toc.subordinate': {
    shape: 'rope',
    name: L('Drum-buffer-rope', 'Drum-buffer-rope'),
    by: L('Naar Eli Goldratt en Robert Fox, The Race, 1986', 'After Eli Goldratt and Robert Fox, The Race, 1986'),
    source: 'https://www.encyclopedia.com/management/encyclopedias-almanacs-transcripts-and-maps/theory-constraints',
    alt: L('Rij stappen met de bottleneck: een trommel erboven, een buffer ervoor en een touw terug naar het begin.', 'A row of steps with the bottleneck: a drum above it, a buffer before it and a rope back to the start.'),
    draw: { neck: L('bottleneck', 'bottleneck'), drum: L('drum', 'drum'), buffer: L('buffer', 'buffer'), rope: L('rope', 'rope'), release: L('nieuw werk', 'new work') },
    parts: [
      [L('Drum (trommel)', 'Drum'), L('Het tempo van de bottleneck: het ritme voor iedereen.', 'The pace of the bottleneck: the rhythm for everyone.')],
      [L('Buffer', 'Buffer'), L('Een paar uur werk vóór de bottleneck, zodat een storing hem niet stilzet.', 'A few hours of work before the bottleneck, so a breakdown does not stop it.')],
      [L('Rope (touw)', 'Rope'), L('Nieuw werk start pas als de bottleneck er ruimte voor heeft.', 'New work starts only when the bottleneck has room for it.')],
    ],
    work: L('In een lakkerij is de oven het traagst. Er hangt vier uur werk voor klaar, en stralen start pas als er een rek uit de oven komt.', 'In a paint shop the oven is slowest. Four hours of work hang ready before it, and blasting starts only when a rack leaves the oven.'),
  },

  // Three lines, and equal costs at the lowest point: https://en.wikipedia.org/wiki/Economic_order_quantity (26 December 2026).
  // The lines are fall / x and rise * x; the drawing works out the lowest point.
  'eng.flow.batch.eoq': {
    shape: 'costs',
    name: L('EOQ: de beste serie', 'EOQ: the best batch'),
    by: L('Naar Ford W. Harris, 1913', 'After Ford W. Harris, 1913'),
    source: 'https://en.wikipedia.org/wiki/Economic_order_quantity',
    alt: L('Drie lijnen: omstelkosten dalen, voorraadkosten stijgen, en samen zijn ze het laagst waar die twee elkaar kruisen.', 'Three lines: setup cost falls, holding cost rises, and their total is lowest where those two cross.'),
    draw: {
      fall: 900, rise: 0.8,
      y: L('kosten per jaar', 'cost per year'), x: L('seriegrootte', 'batch size'),
      falling: L('omstelkosten', 'setup cost'), rising: L('voorraadkosten', 'holding cost'), total: L('samen', 'total'), best: L('beste serie', 'best batch'),
    },
    parts: [
      [L('Omstelkosten', 'Setup cost'), L('Grotere series, dus minder omstellen: de kosten per jaar dalen.', 'Bigger batches, so fewer changeovers: the cost per year falls.')],
      [L('Voorraadkosten', 'Holding cost'), L('Grotere series, dus meer op de plank: deze lijn stijgt.', 'Bigger batches, so more on the shelf: this line rises.')],
      [L('Beste serie', 'Best batch'), L('Hier zijn ze samen het laagst. De lijn is er vlak: iets ernaast kost weinig.', 'Here the total is lowest. The line is flat there: a little off costs little.')],
    ],
    work: L('Een stansafdeling maakt ringen in series van 20.000. Omstellen kost nu nog een derde. De beste serie wordt 11.500: ruim de helft, geen derde.', 'A press shop makes rings in batches of 20,000. A changeover now costs a third. The best batch becomes 11,500: well over half, not a third.'),
  },

  // Slices, changeovers between them, slow movers every second or fourth turn: https://www.fabrico.io/blog/product-wheel-scheduling/;
  // the book: https://www.routledge.com/product/isbn/9781466554184 (both 26 December 2026).
  'eng.flow.wheel.wheel': {
    shape: 'wheel',
    name: L('Het productwiel', 'The product wheel'),
    by: L('Naar Peter en Jennifer King, The Product Wheel Handbook, 2013', 'After Peter and Jennifer King, The Product Wheel Handbook, 2013'),
    source: 'https://www.routledge.com/product/isbn/9781466554184',
    alt: L('Een wiel met een punt per product en een omstelling na elke punt. Eén ronde is de EPEI.', 'A wheel with a slice per product and a changeover after each slice. One turn is the EPEI.'),
    draw: {
      round: L('één ronde', 'one turn'), time: L('EPEI', 'EPEI'),
      // shares of one turn, together 100
      slices: [{ name: 'A', run: 34, change: 3 }, { name: 'B', run: 25, change: 3 }, { name: 'C', run: 17, change: 4 }, { name: 'D/E', run: 10, change: 4, slow: true }],
      legend: [L('hardloper', 'high runner'), L('langzaamloper', 'slow mover'), L('omstelling', 'changeover')],
    },
    parts: [
      [L('Eén ronde', 'One turn'), L('Een vaste volgorde, steeds opnieuw. De tijd ervan is de EPEI.', 'A fixed sequence, over and over. Its time is the EPEI.')],
      [L('Hardloper', 'High runner'), L('Draait elke ronde. Hoe breder de punt, hoe langer de serie.', 'Runs every turn. The wider the slice, the longer the run.')],
      [L('Langzaamloper', 'Slow mover'), L('D en E delen één plek: elk om de ronde. Hun interval is dus twee rondes.', 'D and E share one place, each every second turn. So their interval is two turns.')],
      [L('Omstelling', 'Changeover'), L('Samen passen ze in het omsteltijdbudget.', 'Together they fit the changeover time budget.')],
    ],
    work: L('Een extrusielijn draait vier profielen in vaste volgorde, één ronde per week. Op dinsdag weet iedereen al wat er donderdag draait, dus het gereedschap ligt klaar.', 'An extrusion line runs four profiles in a fixed order, one turn a week. On Tuesday everyone knows what runs on Thursday, so the tools are ready.'),
  },

  // A table from product to product with times: https://docs.infor.com/scp/20.x/en-us/map_as/user/c_as_about_changeover_matrices.html (26 December 2026).
  'eng.flow.wheel.matrix': {
    shape: 'fromto',
    own: true,
    name: L('De omstelmatrix', 'The changeover matrix'),
    alt: L('Tabel van kleur naar kleur in minuten. Van licht naar donker is kort, van donker naar licht is lang.', 'Table from colour to colour in minutes. Light to dark is short, dark to light is long.'),
    draw: {
      from: L('van', 'from'), to: L('naar', 'to'), round: L('korte route', 'short route'), long: 35,
      names: [L('wit', 'white'), L('rood', 'red'), L('zwart', 'black')],
      minutes: [[null, 5, 15], [45, null, 10], [50, 35, null]],
    },
    parts: [
      [L('Van en naar', 'From and to'), L('De rij is het oude product, de kolom het nieuwe.', 'The row is the old product, the column the new one.')],
      [L('Kort en lang', 'Short and long'), L('Van wit naar zwart 15 minuten, van zwart naar wit 50: reinigen.', 'White to black 15 minutes, black to white 50: cleaning.')],
      [L('Korte route', 'Short route'), L('Wit, rood, zwart en terug kost 65 minuten. De andere volgorde kost 95.', 'White, red, black and back takes 65 minutes. The other order takes 95.')],
    ],
    work: L('Een lijmfabriek: van dunne naar dikke lijm 15 minuten, terug 90. Dus draait de dikste lijm als laatste van de week.', 'A glue plant: thin to thick glue 15 minutes, back again 90. So the thickest glue runs last in the week.'),
  },

  // Tasks as nodes with their time, arrows for the order: https://home.zcu.cz/~preuss/UPPK/DS-install/HTMLfiles/BALANCE.HTM (26 December 2026).
  // No maker found: the tasks and times are ours.
  'eng.flow.precedence.diagram': {
    shape: 'network',
    own: true,
    name: L('Het volgordediagram', 'The precedence diagram'),
    alt: L('Zes taken in hokjes met hun tijd. Pijlen lopen van taak 1 naar taak 6. Taak 4 wacht op 2 én op 3.', 'Six tasks in boxes with their times. Arrows run from task 1 to task 6. Task 4 waits for 2 and for 3.'),
    draw: {
      unit: 's', task: L('werkelement', 'work element'), time: L('taaktijd', 'task time'), before: L('moet vóór', 'must come before'),
      tasks: [{ time: 30, at: [0, 1] }, { time: 15, at: [1, 0], after: [1] }, { time: 40, at: [1, 2], after: [1] }, { time: 20, at: [2, 0], after: [2, 3] }, { time: 10, at: [2, 2], after: [3] }, { time: 25, at: [3, 1], after: [4, 5] }],
    },
    parts: [
      [L('Hokje', 'Box'), L('Eén werkelement met zijn taaktijd.', 'One work element with its task time.')],
      [L('Pijl', 'Arrow'), L('“Moet vóór”: taak 4 wacht op 2 én op 3.', '“Must come before”: task 4 waits for 2 and for 3.')],
      [L('Geen pijl', 'No arrow'), L('Taak 2 en 3 mogen in elke volgorde, of tegelijk.', 'Tasks 2 and 3 may go in any order, or at once.')],
    ],
    work: L('Een pomp bouwen: eerst het huis op de drager, dan de as, dan het deksel. De typeplaat mag op elk moment na het huis.', 'Building a pump: first the casing on the frame, then the shaft, then the cover. The type plate can go on any time after the casing.'),
  },

  // Takt: https://en.wikipedia.org/wiki/Takt_time (26 December 2026). The drawing and the numbers are ours.
  'eng.flow.takt.lead': {
    shape: 'clocks',
    own: true,
    name: L('Takt, cyclustijd en doorlooptijd', 'Takt, cycle and lead time'),
    alt: L('De klant vraagt elke 60 seconden een product, de lijn levert elke 52. Daaronder één lange balk: 4 dagen, bijna alles wachten.', 'The customer asks for a part every 60 seconds, the line delivers every 52. Below, one long bar: 4 days, almost all waiting.'),
    draw: {
      unit: 's',
      clocks: [{ name: L('takt', 'takt'), who: L('klant', 'customer'), every: 60 }, { name: L('cyclustijd', 'cycle time'), who: L('lijn', 'line'), every: 52 }],
      whole: { name: L('doorlooptijd', 'lead time'), value: L('4 dagen', '4 days'), wait: L('wachten', 'waiting') },
      note: L('niet op dezelfde schaal', 'not to the same scale'),
    },
    parts: [
      [L('Takt', 'Takt'), L('Het tempo van de klant: beschikbare tijd ÷ vraag.', 'The customer’s pace: available time ÷ demand.')],
      [L('Cyclustijd', 'Cycle time'), L('Wat de lijn echt doet: de tijd tussen twee goede producten.', 'What the line really does: the time between two good parts.')],
      [L('Doorlooptijd', 'Lead time'), L('De hele weg van één product: 4 dagen, vooral wachten. Niet op dezelfde schaal.', 'The whole way of one part: 4 days, mostly waiting. Not to the same scale.')],
    ],
    work: L('Een lampenlijn: de klant vraagt elke 90 seconden, de lijn levert elke 80. Toch is een lamp zes dagen onderweg. Kort dus het wachten in, niet de cyclustijd.', 'A lamp line: the customer asks every 90 seconds, the line delivers every 80. Yet a lamp takes six days. So cut the waiting, not the cycle time.'),
  },

  // Bars per station with the takt line, from Toyota: https://en.wikipedia.org/wiki/Yamazumi_chart (26 December 2026). The times are ours.
  'eng.flow.balance.yamazumi': {
    shape: 'piles',
    name: L('De Yamazumi', 'The Yamazumi'),
    by: L('Naar Toyota. Yamazumi is Japans voor “opgestapeld”.', 'After Toyota. Yamazumi is Japanese for “piled up”.'),
    source: 'https://en.wikipedia.org/wiki/Yamazumi_chart',
    alt: L('Vier gestapelde balken met een taktlijn op 70 seconden. Station 2 steekt erboven uit, station 3 heeft ruimte.', 'Four stacked bars with a takt line at 70 seconds. Station 2 sticks out above it, station 3 has room.'),
    draw: {
      unit: 's', takt: 70, line: L('takt', 'takt'), over: L('boven takt', 'above takt'), room: L('ruimte', 'room'), task: L('taak', 'task'), station: L('station', 'station'),
      // seconds per task, from the bottom up
      piles: [[20, 25, 15], [30, 25, 20], [25, 20], [20, 30, 12]],
    },
    parts: [
      [L('Balk', 'Bar'), L('Alle taken van één station, op elkaar gestapeld.', 'All the tasks of one station, piled on top of each other.')],
      [L('Boven takt', 'Above takt'), L('Station 2: 75 seconden. Dat haalt het tempo van de klant niet.', 'Station 2: 75 seconds. That cannot keep the customer’s pace.')],
      [L('Ruimte', 'Room'), L('Station 3 heeft 25 seconden over: daar past de taak van 20.', 'Station 3 has 25 seconds left: the task of 20 fits there.')],
    ],
    work: L('In een meubelfabriek hangt de Yamazumi met magneetstrips aan de wand. Operators schuiven samen een taak van het volle naar het lege station.', 'A furniture factory has its Yamazumi on the wall with magnetic strips. Operators move a task together from the full station to the empty one.'),
  },
};

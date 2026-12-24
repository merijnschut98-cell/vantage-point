// Model cards of eng.flow, draft. Sources opened on 24 December 2026.
const L = (nl, en) => ({ nl, en });

export default {
  // The six losses in the lesson's words: https://www.oee.com/oee-six-big-losses/. The numbers are those of the micro lesson "use".
  'eng.flow.oee.three': {
    shape: 'shrink',
    name: L('OEE en de zes grote verliezen', 'OEE and the six big losses'),
    by: L('Naar Seiichi Nakajima, TPM Tenkai, 1982', 'After Seiichi Nakajima, TPM Tenkai, 1982'),
    source: 'https://en.wikipedia.org/wiki/Overall_equipment_effectiveness',
    alt: L('Vier balken, steeds korter: 450 minuten gepland, 375 na beschikbaarheid, 300 na performance, 285 na kwaliteit.', 'Four bars, each shorter: 450 minutes planned, 375 after availability, 300 after performance, 285 after quality.'),
    altBare: L('Vier balken, steeds korter: 450, 375, 300 en 285 minuten, zonder namen.', 'Four bars, each shorter: 450, 375, 300 and 285 minutes, without names.'),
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
    altBare: L('Vier balken: de stop krimpt van 90 naar 35 minuten, zonder namen.', 'Four bars: the stop shrinks from 90 to 35 minutes, without names.'),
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
};

// Draft model cards of world.how, topic fire. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  // Three equal conditions without an order, so no steps shape. `blocks` with `under` is on branch next-814. A real triangle
  // (three sides with their names, the fire in the middle) would be the known picture: see README-pattern.md.
  'world.how.burn.triangle': {
    shape: 'blocks',
    name: L('Branddriehoek', 'Fire triangle'),
    own: true,
    alt: L('Eén blok vuur, gedragen door drie gelijke blokken: brandstof, zuurstof en warmte, elk met een voorbeeld.', 'One block, fire, carried by three equal blocks: fuel, oxygen and heat, each with an example.'),
    draw: {
      note: L('drie dingen tegelijk', 'three things at the same time'),
      top: L('Vuur', 'Fire'),
      points: [L('brandstof', 'fuel'), L('zuurstof', 'oxygen'), L('warmte', 'heat')],
      under: [L('hout, gas, vet, papier', 'wood, gas, fat, paper'), L('uit de lucht', 'from the air'), L('genoeg om te branden', 'enough to burn')],
    },
    parts: [
      [L('Brandstof', 'Fuel'), L('Wat er brandt: hout, gas, vet, papier. Is het op, dan stopt het vuur.', 'What burns: wood, gas, fat, paper. When it runs out, the fire stops.')],
      [L('Zuurstof', 'Oxygen'), L('Komt uit de lucht. Een deksel op de pan houdt haar tegen.', 'Comes from the air. A lid on the pan keeps it out.')],
      [L('Warmte', 'Heat'), L('Er moet genoeg om te branden zijn. Koelen haalt haar weg.', 'There must be enough to burn. Cooling takes it away.')],
    ],
    work: L('Een kampvuur wil niet branden. Je hebt droog hout en een lucifer, maar de blokken liggen strak op elkaar. Stapel ze losser: er moet lucht tussen.', 'A campfire will not burn. You have dry wood and a match, but the logs lie tightly together. Stack them more loosely: they need air in between.'),
  },
  'world.how.convert.chain': {
    shape: 'shrink',
    name: L('Energieketen met verlies', 'Energy chain with losses'),
    own: true,
    alt: L('Balken die korter worden: 100 kWh stroom, 75 kWh waterstof, 45 kWh stroom.', 'Bars getting shorter: 100 kWh electricity, 75 kWh hydrogen, 45 kWh electricity.'),
    draw: {
      unit: L('kWh', 'kWh'),
      bars: [
        { label: L('Begin', 'Start'), value: 100 },
        { label: L('Waterstof', 'Hydrogen'), value: 75, step: L('Maken: 25% weg', 'Making: 25% lost') },
        { label: L('Terug', 'Back'), value: 45, step: L('Terug: 40% weg', 'Back: 40% lost') },
      ],
    },
    parts: [
      [L('Stroom', 'Electricity'), L('Waar je begint: 100 kWh.', 'Where you start: 100 kWh.')],
      [L('Waterstof', 'Hydrogen'), L('Na de eerste omzetting zo’n 75 kWh over.', 'After the first conversion about 75 kWh left.')],
      [L('Verlies', 'Loss'), L('Maken: 25% weg. Terug: 40% weg. Vooral als warmte.', 'Making: 25% lost. Back: 40% lost. Mostly as heat.')],
    ],
    work: L('Wil je in de winter 45 kWh stroom terug, dan stop je er in de zomer 100 kWh in. Wie stroom voor later bewaart, rekent dus vooraf met verlies.', 'If you want 45 kWh of electricity back in winter, you put in 100 kWh in summer. So whoever keeps electricity for later counts on loss beforehand.'),
  },
  'world.how.claim.ladder': {
    shape: 'steps',
    name: L('Ladder van kWh tot TWh', 'Ladder from kWh to TWh'),
    own: true,
    alt: L('Vier treden, elk duizend keer de vorige: kWh, MWh, GWh, TWh, met een voorbeeld erbij.', 'Four rungs, each a thousand times the one before: kWh, MWh, GWh, TWh, with an example.'),
    draw: {
      steps: [
        { label: L('1 kWh', '1 kWh'), ask: L('2 kW waterkoker, half uur', '2 kW kettle, half an hour') },
        { label: L('1 MWh', '1 MWh'), ask: L('huishouden: 2,4 per jaar', 'household: 2.4 a year') },
        { label: L('1 GWh', '1 GWh'), ask: L('ongeveer 400 huishoudens', 'about 400 households') },
        { label: L('1 TWh', '1 TWh'), ask: L('Nederland: 119 per jaar', 'Netherlands: 119 a year') },
      ],
    },
    parts: [
      [L('1 kWh', '1 kWh'), L('Een 2 kW waterkoker, half uur aan.', 'A 2 kW kettle, half an hour on.')],
      [L('1 MWh', '1 MWh'), L('Duizend kWh. Een huishouden: 2,4 per jaar aan stroom.', 'A thousand kWh. A household: 2.4 a year of electricity.')],
      [L('1 GWh', '1 GWh'), L('Duizend MWh: ongeveer 400 huishoudens per jaar.', 'A thousand MWh: about 400 households a year.')],
      [L('1 TWh', '1 TWh'), L('Duizend GWh. Nederland: 119 per jaar aan stroom (2024).', 'A thousand GWh. Netherlands: 119 a year of electricity (2024).')],
    ],
    work: L('Een fabriek bespaart 2 GWh per jaar. Op de ladder is dat het verbruik van zo’n 800 huishoudens: veel voor een fabriek, weinig voor Nederland.', 'A factory saves 2 GWh a year. On the ladder that is what about 800 households use: a lot for a factory, little for the Netherlands.'),
  },
};

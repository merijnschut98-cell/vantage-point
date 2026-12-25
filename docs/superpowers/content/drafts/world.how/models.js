// Draft model cards of world.how, topic fire. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  'world.how.burn.triangle': {
    // There is no triangle shape yet: the steps shape shows the three sides with how you remove each. See README-fire.md.
    shape: 'steps',
    name: L('Branddriehoek', 'Fire triangle'),
    own: true,
    alt: L('Drie blokken onder elkaar: brandstof, zuurstof, warmte, elk met de manier om het weg te halen.', 'Three blocks: fuel, oxygen, heat, each with the way to take it away.'),
    draw: {
      steps: [
        { label: L('Brandstof', 'Fuel'), ask: L('gas dichtdraaien', 'turning off the gas') },
        { label: L('Zuurstof', 'Oxygen'), ask: L('deksel op de pan', 'lid on the pan') },
        { label: L('Warmte', 'Heat'), ask: L('koelen', 'cooling') },
      ],
    },
    parts: [
      [L('Brandstof', 'Fuel'), L('Wat brandt: hout, gas, vet, papier.', 'What burns: wood, gas, fat, paper.')],
      [L('Zuurstof', 'Oxygen'), L('Zit in de lucht. Een deksel op de pan sluit haar af.', 'It is in the air. A lid on the pan shuts it out.')],
      [L('Warmte', 'Heat'), L('Genoeg om het te laten blijven branden.', 'Enough to keep it burning.')],
    ],
    work: L('Brandt er iets, vraag dan welke van de drie je veilig weg kunt halen. Bij vet nooit met water.', 'If something burns, ask which of the three you can safely take away. Never water on fat.'),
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
    work: L('Tel niet 25 en 40 op. De tweede stap werkt alleen op wat er na de eerste over is.', 'Do not add 25 and 40. The second step works only on what is left after the first.'),
  },
  'world.how.claim.ladder': {
    shape: 'steps',
    name: L('Ladder van ordes van grootte', 'Ladder of orders of magnitude'),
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
    work: L('Hoor je een groot getal, zet het dan op een trede en vergelijk met het anker ernaast.', 'Hear a big number, put it on a rung and compare with the anchor beside it.'),
  },
};

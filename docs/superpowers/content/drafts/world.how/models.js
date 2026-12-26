// Draft model cards of world.how, topics fire and weather. At wiring: move to src/content/courses/models/world.how.js.
const L = (nl, en) => ({ nl, en });

export default {
  'world.how.burn.triangle': {
    shape: 'triangle',
    name: L('Branddriehoek', 'Fire triangle'),
    own: true,
    alt: L('Driehoek van drie losse zijden met een vlam in het midden: links brandstof, rechts zuurstof, onder warmte.', 'Triangle of three separate sides with a flame in the middle: fuel on the left, oxygen on the right, heat below.'),
    draw: {
      inside: L('Vuur', 'Fire'),
      sides: [L('brandstof', 'fuel'), L('zuurstof', 'oxygen'), L('warmte', 'heat')],
      under: [L('hout, gas, vet, papier', 'wood, gas, fat, paper'), L('uit de lucht', 'from the air'), L('genoeg om te branden', 'enough to burn')],
      note: L('haal één zijde weg en het vuur dooft', 'take one side away and the fire goes out'),
    },
    parts: [
      [L('Brandstof', 'Fuel'), L('Wat er brandt: hout, gas, vet, papier. Is het op, dan stopt het vuur.', 'What burns: wood, gas, fat, paper. When it runs out, the fire stops.')],
      [L('Zuurstof', 'Oxygen'), L('Komt uit de lucht. Een deksel op de pan houdt die tegen.', 'Comes from the air. A lid on the pan keeps it out.')],
      [L('Warmte', 'Heat'), L('Er moet genoeg om te branden zijn. Koelen haalt die weg.', 'There must be enough to burn. Cooling takes it away.')],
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
  'world.how.heatclaim.ladder': {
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
  // Weather.
  'world.how.sky.front': {
    shape: 'fronts',
    name: L('Een front van opzij', 'A front from the side'),
    own: true,
    alt: L('Doorsnede van een lagedrukgebied: links een steil koufront met een hoge wolk en buien, rechts een flauw warmtefront met sluierwolken en motregen.', 'Cross-section of a low: on the left a steep cold front with a tall cloud and showers, on the right a shallow warm front with thin cloud and drizzle.'),
    draw: {
      clear: L('opklaring', 'clearing'),
      high: L('sluierwolken', 'high, thin cloud'),
      cold: L('koude lucht', 'cold air'),
      warm: L('warme lucht', 'warm air'),
      coldFront: L('koufront', 'cold front'),
      warmFront: L('warmtefront', 'warm front'),
      showers: L('buien', 'showers'),
      drizzle: L('motregen', 'drizzle'),
      move: L('het weer trekt naar rechts', 'the weather moves to the right'),
    },
    parts: [
      [L('Warmtefront', 'Warm front'), L('Lichte, warme lucht glijdt langzaam over de koude lucht: sluierwolken, dan motregen.', 'Light, warm air slides slowly over the cold air: high, thin cloud, then drizzle.')],
      [L('Koufront', 'Cold front'), L('Koude lucht duwt de warme lucht steil omhoog: felle buien.', 'Cold air pushes the warm air up steeply: heavy showers.')],
      [L('Opklaring', 'Clearing'), L('Achter het koufront klaart het meestal op.', 'Behind the cold front it usually clears.')],
      [L('Let op', 'Note'), L('Een echt warmtefront is veel flauwer.', 'A real warm front is far less steep.')],
    ],
    work: L('Je tent staat rechts in de tekening, en het weer trekt naar rechts. De opklaring komt dus als laatste bij je aan.', 'Your tent stands on the right of the drawing, and the weather moves to the right. So the clearing is the last to reach you.'),
  },
  'world.how.chaos.plume': {
    shape: 'plume',
    name: L('De pluim', 'The plume'),
    own: true,
    alt: L('Grafiek van de temperatuur over twee weken: een middelste lijn met een binnenste en een buitenste band, die naar rechts steeds breder worden.', 'Graph of the temperature over two weeks: a middle line with an inner and an outer band, which get wider and wider to the right.'),
    draw: {
      y: L('temperatuur', 'temperature'),
      from: L('vandaag', 'today'),
      to: L('over twee weken', 'in two weeks'),
      narrow: L('smal is zekerder', 'narrow is more certain'),
      wide: L('breed is onzeker', 'wide is uncertain'),
      line: L('middelste uitkomst', 'middle result'),
      half: L('de helft van de uitkomsten', 'half of the results'),
      most: L('90 procent van de uitkomsten', '90 percent of the results'),
      days: [[46, 47, 48, 49, 50], [46, 50, 52, 54, 57], [35, 43, 49, 55, 63], [29, 42, 54, 65, 77], [18, 36, 51, 67, 86], [13, 34, 52, 70, 93]],
    },
    parts: [
      [L('Lijn', 'Line'), L('De middelste uitkomst van ongeveer vijftig berekeningen. Geen belofte.', 'The middle result of about fifty calculations. Not a promise.')],
      [L('Binnenste band', 'Inner band'), L('Hier ligt de helft van de uitkomsten. Bij het KNMI donker.', 'Here lies half of the results. The KNMI draws it dark.')],
      [L('Buitenste band', 'Outer band'), L('Hier ligt 90 procent van de uitkomsten. Bij het KNMI licht.', 'Here lie 90 percent of the results. The KNMI draws it light.')],
      [L('Breedte', 'Width'), L('Smal is zekerder, breed is onzeker.', 'Narrow is more certain, wide is uncertain.')],
    ],
    work: L('Vandaag plan je een klus: over twee weken de schutting verven. De band voor de temperatuur is dan breed. Koop de verf gerust, maar kies de dag later.', 'Today you plan a job: paint the fence in two weeks. The band for the temperature is wide by then. Do buy the paint, but pick the day later.'),
  },
  // The arrow of `stairs` points at the lowest step, so the note names that step.
  'world.how.forecast.codes': {
    shape: 'stairs',
    name: L('De kleurcodes van het KNMI', 'The KNMI colour codes'),
    own: true,
    alt: L('Een trap van vier treden: groen, geel, oranje en rood, met bij elke kleur wat je doet.', 'A stair of four steps: green, yellow, orange and red, each with what you do.'),
    draw: {
      note: L('minst ernstig', 'least severe'),
      steps: [
        { label: L('Groen: geen waarschuwing', 'Green: no warning') },
        { label: L('Geel: let extra op', 'Yellow: take care') },
        { label: L('Oranje: reis uitstellen', 'Orange: postpone travel') },
        { label: L('Rood: blijf binnen', 'Red: stay indoors'), on: true },
      ],
    },
    parts: [
      [L('Groen', 'Green'), L('Groen: geen waarschuwing, het minst ernstig. Elke trede hoger heeft het weer grotere gevolgen.', 'Green: no warning, the least severe. With each step up the weather has bigger consequences.')],
      [L('Geel', 'Yellow'), L('Geel: let extra op, vooral onderweg. Kans op gevaarlijk weer.', 'Yellow: take care, above all on the road. Chance of dangerous weather.')],
      [L('Oranje', 'Orange'), L('Oranje: reis uitstellen als het kan. Grote kans, grote impact.', 'Orange: postpone travel if you can. High chance, large impact.')],
      [L('Rood', 'Red'), L('Rood: blijf binnen. Weeralarm; doe wat de hulpdiensten zeggen, bel 112 bij acuut gevaar.', 'Red: stay indoors. Weather alarm; do what the emergency services say, call 112 in acute danger.')],
    ],
    work: L('Vanmorgen oranje voor gladheid. Je belt dat je thuis werkt en later komt, in plaats van toch te rijden.', 'This morning orange for slippery roads. You ring to say you work from home and come later, instead of driving anyway.'),
  },
  'world.how.climate.worlds': {
    shape: 'stack',
    name: L('Attributie: twee werelden', 'Attribution: two worlds'),
    own: true,
    alt: L('Twee kolommen naast elkaar, de wereld van nu en die zonder opwarming, en daaronder het verschil: wat de opwarming doet.', 'Two columns side by side, the world now and the one without warming, and below them the difference: what the warming does.'),
    draw: {
      split: true,
      groups: [
        { head: L('Wereld van nu', 'World now'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Zonder opwarming', 'Without warming'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Het verschil', 'The difference'), items: [L('wat de opwarming doet', 'what the warming does')] },
      ],
    },
    parts: [
      [L('Nu', 'Now'), L('Wereld van nu: hoe vaak? En hoe zwaar? Uit metingen en modellen.', 'World now: how often? And how severe? From measurements and models.')],
      [L('Zonder', 'Without'), L('Zonder opwarming: dezelfde vragen, in modellen zonder de invloed van de mens.', 'Without warming: the same questions, in models without human influence.')],
      [L('Verschil', 'Difference'), L('Het verschil laat zien wat de opwarming doet, met een marge.', 'The difference shows what the warming does, with a margin.')],
    ],
    work: L('Stel: zulke regen valt nu eens in de 50 jaar, en zonder opwarming eens in de 100 jaar. Dan maakte de opwarming die regen twee keer zo waarschijnlijk.', 'Suppose: such rain now falls once in 50 years, and without warming once in 100 years. Then the warming made it twice as likely.'),
  },
};

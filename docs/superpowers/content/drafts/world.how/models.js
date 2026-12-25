// Draft model cards of world.how, topics fire and weather. At wiring: move to src/content/courses/models/world.how.js.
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
  // Weather. The known picture of a front is a cross-section (see README-weather.md); no shared shape draws it, so this card
  // shows what a passing low brings, in its usual order: steps.
  'world.how.sky.front': {
    shape: 'steps',
    name: L('Een depressie trekt voorbij', 'A low passes over'),
    own: true,
    alt: L('Vier stappen onder elkaar: sluierwolken, motregen, buien en opklaring, met bij elke stap het front.', 'Four steps one below the other: high cloud, drizzle, showers and clearing, each with its front.'),
    draw: {
      steps: [
        { label: L('Sluierwolken', 'High, thin cloud'), ask: L('warmtefront', 'warm front') },
        { label: L('Motregen', 'Drizzle'), ask: L('warmtefront', 'warm front') },
        { label: L('Buien', 'Showers'), ask: L('koufront', 'cold front') },
        { label: L('Opklaring', 'Clearing'), ask: L('koufront', 'cold front') },
      ],
    },
    parts: [
      [L('Warmtefront', 'Warm front'), L('Lichtere warme lucht schuift over koude lucht: wolken, dan vaak lichte regen.', 'Lighter warm air slides over cold air: cloud, then often light rain.')],
      [L('Koufront', 'Cold front'), L('De koude lucht komt binnen, met fellere buien.', 'The cold air moves in, with heavier showers.')],
      [L('Opklaring', 'Clearing'), L('Na het koufront klaart het meestal. Een front kan ook vertragen.', 'After the cold front there is usually clearing. A front can also slow down.')],
    ],
    work: L('Je ziet ’s morgens dunne sluiers en plant ’s avonds een terras. Kijk even op de verwachting: de motregen kan onderweg zijn.', 'You see thin high cloud in the morning and plan a terrace for the evening. Check the forecast: drizzle may be on its way.'),
  },
  'world.how.forecast.codes': {
    shape: 'stairs',
    name: L('De kleurcodes van het KNMI', 'The KNMI colour codes'),
    own: true,
    alt: L('Een trap van vier treden: groen, geel, oranje en rood, met bij elke kleur wat je doet.', 'A stair of four steps: green, yellow, orange and red, each with what you do.'),
    draw: {
      note: L('ernstiger', 'more severe'),
      steps: [
        { label: L('Groen: geen waarschuwing', 'Green: no warning') },
        { label: L('Geel: let extra op', 'Yellow: take care') },
        { label: L('Oranje: reis uitstellen', 'Orange: postpone travel') },
        { label: L('Rood: blijf binnen', 'Red: stay indoors'), on: true },
      ],
    },
    parts: [
      [L('Groen', 'Green'), L('Groen: geen waarschuwing. Elke trede hoger is ernstiger.', 'Green: no warning. Each step up is more severe.')],
      [L('Geel', 'Yellow'), L('Geel: let extra op, vooral onderweg. Kans op gevaarlijk weer.', 'Yellow: take care, above all on the road. Chance of dangerous weather.')],
      [L('Oranje', 'Orange'), L('Oranje: reis uitstellen als het kan. Grote kans, grote impact.', 'Orange: postpone travel if you can. High chance, large impact.')],
      [L('Rood', 'Red'), L('Rood: blijf binnen. Weeralarm; volg de hulpdiensten, bel 112 bij acuut gevaar.', 'Red: stay indoors. Weather alarm; follow emergency services, call 112 in acute danger.')],
    ],
    work: L('Vanmorgen oranje voor gladheid. Je belt dat je thuis werkt en later komt, in plaats van toch te rijden.', 'This morning orange for slippery roads. You ring to say you work from home and come later, instead of driving anyway.'),
  },
  // The plume turned a quarter: time runs downwards and the width is the spread. funnel with up: true is narrow on top.
  'world.how.chaos.plume': {
    shape: 'funnel',
    name: L('De pluim: spreiding groeit', 'The plume: the spread grows'),
    own: true,
    alt: L('Drie lagen die naar beneden breder worden: de eerste dagen, rond een week en twee weken vooruit.', 'Three layers getting wider downwards: the first days, around a week and two weeks ahead.'),
    draw: {
      up: true,
      note: L('zekerder', 'more certain'),
      layers: [L('eerste dagen', 'first days'), L('rond een week', 'about a week'), L('twee weken vooruit', 'two weeks ahead')],
    },
    parts: [
      [L('Smal', 'Narrow'), L('De eerste dagen liggen de berekeningen dicht bij elkaar: zekerder.', 'In the first days the calculations lie close together: more certain.')],
      [L('Breder', 'Wider'), L('Rond een week lopen ze meestal verder uit elkaar.', 'At about a week they are usually further apart.')],
      [L('Breed', 'Wide'), L('Twee weken vooruit kan er nog veel. Kijk later opnieuw.', 'Two weeks ahead a lot can still happen. Look again later.')],
    ],
    work: L('Over twaalf dagen wil je de schutting verven: de band is breed. Koop de verf gerust, maar kies de dag pas later.', 'In twelve days you want to paint the fence: the band is wide. Buy the paint by all means, but pick the day later.'),
  },
  'world.how.climate.worlds': {
    shape: 'stack',
    name: L('Attributie: twee werelden', 'Attribution: two worlds'),
    own: true,
    alt: L('Twee kolommen naast elkaar, de wereld van nu en die zonder opwarming, en daaronder het verschil.', 'Two columns side by side, the world now and the one without warming, and below them the difference.'),
    draw: {
      split: true,
      groups: [
        { head: L('Wereld van nu', 'World now'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Zonder opwarming', 'Without warming'), items: [L('hoe vaak?', 'how often?'), L('hoe zwaar?', 'how severe?')] },
        { head: L('Het verschil', 'The difference'), items: [L('de rol van het klimaat', 'the role of climate')] },
      ],
    },
    parts: [
      [L('Nu', 'Now'), L('Wereld van nu: hoe vaak? En hoe zwaar? Uit metingen en modellen.', 'World now: how often? And how severe? From measurements and models.')],
      [L('Zonder', 'Without'), L('Zonder opwarming: dezelfde vragen, in modellen zonder de invloed van de mens.', 'Without warming: the same questions, in models without human influence.')],
      [L('Verschil', 'Difference'), L('Het verschil is de rol van het klimaat, met een marge.', 'The difference is the role of climate, with a margin.')],
    ],
    work: L('Een studie over hitte: nu eens in de 20 jaar, zonder opwarming bijna nooit. Dat verschil is de rol van het klimaat.', 'A study on heat: now once in 20 years, without warming almost never. That difference is the role of climate.'),
  },
};

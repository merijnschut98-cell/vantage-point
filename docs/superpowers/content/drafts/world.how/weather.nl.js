// world.how (NL), onderwerp weather: Weer. Vier niveaus als microlessen. Concept; cijfers en veiligheidsadviezen met bron in README-weather.md.
export default {
  lessons: [
    {
      id: 'world.how.sky',
      gist: 'Lucht die stijgt, koelt af, en dan ontstaan wolken en regen; fronten en de zee sturen waar dat gebeurt.',
      title: 'Waarom het regent',
      pre: [
        {
          q: 'Je fietst morgen naar je werk. De barometer thuis zakt al sinds gisteravond flink. Wat kun je het beste verwachten?',
          hint: 'Wat betekent het voor de lucht boven je als de druk daalt?',
          options: ['Rustig en droog weer met weinig wind', 'Mist die de hele dag blijft hangen', 'Meer wind en een goede kans op regen', 'Koeler weer dat droog en stil blijft'],
          answer: 'Meer wind en een goede kans op regen',
          why: 'Zakt de druk, dan komt er meestal een lagedrukgebied aan. De wind trekt aan en vaak valt er neerslag. Rustig en droog hoort eerder bij hoge druk.',
        },
      ],
      parts: [
        {
          id: 'pressure',
          title: 'Lucht weegt iets',
          teach: [
            'Lucht weegt iets: een liter ongeveer 1,3 gram. Alle lucht boven je drukt op de grond. Dat heet luchtdruk.\n\nWarme lucht is lichter en drukt minder. Lucht stroomt van een gebied met hoge druk naar een gebied met lage druk. Dat voel je als wind. Hoe groter het drukverschil over een stuk land, hoe harder het waait.',
          ],
          why: ['De lucht wil het verschil in druk opheffen. Een groot verschil op korte afstand duwt haar dus harder vooruit.'],
          simpler: ['Knijp in een opgeblazen ballon en laat de opening los: de lucht schiet van de volle plek naar buiten. Hoe harder je knijpt, hoe harder ze blaast.'],
          ask: ['r0'],
        },
        {
          id: 'rise',
          title: 'Omhoog is nat',
          teach: [
            'In een lagedrukgebied stroomt de lucht naar het midden en kan dan alleen nog omhoog. Hoger koelt ze af. Koude lucht kan minder waterdamp vasthouden, dus de damp wordt druppeltjes: een wolk. Pas als de druppels groot genoeg zijn, vallen ze als regen.\n\nRond hoge druk waait het meestal weinig. Blijft zo’n gebied lang liggen, dan komt de regen er moeilijk bij.',
          ],
          why: ['Stijgen koelt de lucht af, en afkoelen dwingt waterdamp om water te worden. Zonder dat stijgen ontstaat er veel minder snel een wolk.'],
          simpler: ['Zet een koud blikje op tafel: er komen druppels op. Warme lucht raakt het koude blik, koelt af en kan haar water niet meer vasthouden. In de lucht gebeurt iets dergelijks.'],
          ask: ['r1'],
        },
        {
          id: 'front',
          title: 'Fronten',
          teach: [
            'Een front is de grens tussen twee soorten lucht, bijvoorbeeld warme en koude. Meestal komt eerst een warmtefront en daarna een koufront.\n\nBij een warmtefront schuift de lichtere warme lucht over de koude heen. Je ziet eerst hoge sluierwolken, dan vaak lichte regen of motregen, soms uren. Bij een koufront vallen fellere buien, en daarna klaart het meestal op.',
          ],
          why: ['Warme lucht is lichter dan koude. Waar de twee elkaar raken, gaat de warme dus omhoog, koelt af en maakt wolken en regen.'],
          simpler: ['Stel je een schuine helling van koude lucht voor. De warme lucht glijdt er langzaam tegenop. Ver vooruit zie je al de hoogste, dunste wolken.'],
          ask: ['r2', 'c1'],
          model: { id: 'world.how.sky.front', after: 0 },
        },
        {
          id: 'place',
          title: 'Zee en heuvels',
          teach: [
            'Waar je woont maakt uit. In de herfst vallen aan de kust vaker en zwaardere buien dan in het binnenland. De Noordzee is dan nog warm van de zomer en voedt de buien. In het voorjaar is het andersom: dan krijgt het binnenland meer regen.\n\nOok hoogte telt. Bij de Veluwe wordt de lucht gedwongen om te stijgen, en daar valt opvallend veel neerslag.',
          ],
          why: ['Water warmt en koelt langzaam. Daarom loopt de zee achter op het land, en dat merk je aan de buien.'],
          simpler: ['De zee is als een grote kruik: in de herfst is hij nog warm, in het voorjaar nog koud. Een heuvel werkt als een drempel waar de lucht overheen moet.'],
          ask: ['r3', 'c2'],
        },
        {
          id: 'thunder',
          title: 'Bui en donder',
          teach: [
            'Een bui duurt meestal minder dan een uur. Zware buien kunnen onweer geven. Donder doet ongeveer drie seconden over een kilometer, dus na een flits kun je tellen hoe ver weg die was.\n\nWacht niet op het tellen. De wind kan al opsteken als de bui nog ver weg is. Ga naar binnen, schuil niet onder bomen en blijf weg bij open water en open velden.',
          ],
          why: ['Bliksem verhit de lucht zo snel dat ze uitzet: dat hoor je. Licht is er vrijwel meteen, geluid komt later aan.'],
          simpler: ['Denk aan vuurwerk ver weg: je ziet de knal eerder dan je hem hoort. Bij onweer is dat hetzelfde, alleen wil je dan vooral binnen staan.'],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat je hoort: “De druk zakt, pak je regenjas.”',
      recall: [
        {
          q: 'Je wilt zaterdag barbecueën. De weerkaart toont een diep lagedrukgebied vlak naast Nederland, met veel grotere drukverschillen dan normaal. Waar houd je vooral rekening mee?',
          hint: 'Wat doet lucht als het drukverschil op korte afstand groot is?',
          options: ['Met harde wind, die rook en spullen wegblaast', 'Met stil weer, omdat de druk er zo laag is', 'Met hitte, omdat warme lucht licht is', 'Met een droge dag, want lage druk houdt regen weg'],
          answer: 'Met harde wind, die rook en spullen wegblaast',
          why: 'Lucht stroomt naar de lage druk, en bij een groot verschil gaat dat hard. Lage druk geeft juist vaker regen, niet minder. Zet losse spullen vast of verzet de barbecue.',
        },
        {
          q: 'Op een zomermiddag heeft de zon het land flink opgewarmd. Boven de weilanden groeien hoge witte stapelwolken. Hoe zijn die wolken ontstaan?',
          hint: 'Wat gebeurt er met warme lucht, en wat doet hoogte met haar temperatuur?',
          options: ['Water uit de sloten spatte omhoog en bleef zweven', 'De zon verdampte water, en die damp zie je als wolk', 'Koude lucht zakte, warmde op en gaf haar water af', 'Warme lucht steeg, koelde af en de damp werd druppels'],
          answer: 'Warme lucht steeg, koelde af en de damp werd druppels',
          why: 'Warme lucht is licht en stijgt. Hogerop koelt ze af en kan ze minder waterdamp vasthouden. Waterdamp zelf zie je niet: een wolk bestaat uit druppeltjes of ijs.',
        },
        {
          q: 'Op de bouwplaats trokken vanmorgen dunne sluierwolken binnen. Nu motregent het al uren. Het weerbericht zegt dat een warmtefront overtrekt. Wat volgt daarna meestal?',
          hint: 'Welke grens tussen warme en koude lucht komt er meestal na deze?',
          options: ['Nog dagen motregen, want het front blijft liggen', 'Een koufront met fellere buien, daarna opklaringen', 'Een strakblauwe lucht, direct na de motregen', 'Vorst, want de warme lucht duwt de koude weg'],
          answer: 'Een koufront met fellere buien, daarna opklaringen',
          why: 'Meestal komt na het warmtefront een koufront. Dat geeft stevigere buien. Daarna wordt de lucht helderder en zie je verder. Een front kan vertragen, maar dat is de uitzondering.',
        },
        {
          q: 'Je collega uit Den Helder zegt dat het bij haar in oktober veel buiiger is dan in Midden-Limburg. Ze wil weten hoe dat komt. Wat leg je uit?',
          hint: 'Welk verschil is er in het najaar tussen de temperatuur van zee en land?',
          options: ['De Noordzee is dan nog warm en voedt de buien', 'De zee is dan al koud, en kou maakt meer regen', 'De kust ligt laag, dus wolken zakken daar uit', 'Aan zee waait het hard, en wind maakt water aan'],
          answer: 'De Noordzee is dan nog warm en voedt de buien',
          why: 'De zee koelt langzaam af. Boven warm water krijgt koele lucht veel vocht en warmte mee, en daaruit groeien buien. In het voorjaar is de zee koel en krijgt juist het binnenland meer regen.',
        },
        {
          q: 'Je staat thuis bij het raam. Je ziet een flits en telt negen seconden tot de donder. Hoe ver weg was de bliksem ongeveer?',
          kind: 'gap',
          hint: 'Hoeveel seconden heeft het geluid nodig voor één kilometer?',
          text: 'Ongeveer ___ kilometer.',
          accept: ['3', 'drie'],
          choices: ['1', '3', '9', '27'],
          why: 'Het geluid doet ongeveer drie seconden over een kilometer, dus negen gedeeld door drie. Drie kilometer is niet ver: blijf binnen.',
        },
      ],
      practice: [
        {
          q: 'Tijdens een hockeywedstrijd op een open veld hoor je onweer naderen. Langs het veld staan hoge bomen en er ligt een vijver. Wat doe je? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Waar is de kans dat de bliksem jou treft het kleinst?',
          options: ['Van het open veld af gaan', 'Onder de hoge bomen gaan schuilen', 'Het clubhuis in gaan', 'Uit de buurt van de vijver blijven', 'Doorspelen tot flits en donder samen komen'],
          answers: ['Van het open veld af gaan', 'Het clubhuis in gaan', 'Uit de buurt van de vijver blijven'],
          why: 'Binnen ben je het veiligst. Een boom kan de bliksem vangen en die springt over naar wie eronder staat. Op een open veld en bij water steek je uit. Wachten tot flits en donder samenvallen is veel te laat.',
        },
        {
          q: 'Een lagedrukgebied trekt over Nederland: eerst met een warmtefront, daarna met een koufront. Zet wat je meestal ziet in de juiste volgorde.',
          kind: 'order',
          hint: 'Wat zie je al van ver, en wat pas als de koude lucht er is?',
          items: ['Hoge, dunne sluierwolken', 'Lichte regen of motregen', 'Fellere buien', 'Opklaringen en beter zicht'],
          why: 'De dunne hoge wolken lopen voor het warmtefront uit. Daarna zakt de bewolking en motregent het. Het koufront brengt de stevige buien, en erachter klaart het meestal op.',
        },
        {
          q: 'Je legt een nieuwe collega uit waar wind en regen vandaan komen. Welke oorzaak hoort bij welk weer?',
          kind: 'match',
          hint: 'Denk bij elk geval aan wat de lucht dwingt om te bewegen of te stijgen.',
          pairs: [['Het waait hard', 'Een groot drukverschil op korte afstand'], ['Buien langs de kust in oktober', 'Een Noordzee die nog warm is'], ['Veel regen bij de Veluwe', 'Lucht die door de hoogte moet stijgen'], ['Urenlang motregen', 'Een warmtefront dat overtrekt']],
          why: 'Wind komt van drukverschil. Regen komt van stijgende lucht, en die kan stijgen door een warme zee, door hoogte of doordat warme lucht over koude schuift.',
        },
      ],
      situation: {
        scene: 'Aan de koffietafel zegt een collega: “Vanmorgen zakte de barometer, dus straks regent het. Maar waarom eigenlijk?”',
        ask: 'Hoe leg je dat in een paar zinnen uit?',
        model: 'Lage druk betekent dat lucht naar dat gebied stroomt en daar omhoog moet. Omhoog koelt ze af, en dan wordt de waterdamp tot druppels. Zo krijg je wolken en vaak regen. En omdat de lucht ernaartoe stroomt, waait het meestal ook harder.',
        rubric: ['Koppelt lage druk aan stijgende lucht', 'Noemt afkoelen en druppels', 'Houdt het kort en zonder vaktaal'],
      },
      sayIt: 'Stijgende lucht koelt af, en dan komen de wolken.',
      terms: [
        { term: 'Luchtdruk', def: 'Het gewicht van de lucht boven je, gemeten in hectopascal (hPa).' },
        { term: 'Front', def: 'De grens tussen twee soorten lucht, bijvoorbeeld warme en koude.' },
        { term: 'Lagedrukgebied', def: 'Een gebied met lage luchtdruk, vaak met wind en regen. Ook wel depressie.' },
      ],
    },
  ],
};

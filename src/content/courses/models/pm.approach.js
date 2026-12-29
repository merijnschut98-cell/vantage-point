// Model cards of pm.approach: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // The five steps and their order: https://en.wikipedia.org/wiki/DMAIC. "Define came later": also https://www.isixsigma.com/getting-started/what-six-sigma/ (MAIC, 1986).
  'pm.approach.route.phases': {
    shape: 'steps',
    name: L('DMAIC', 'DMAIC'),
    by: L('Uit Six Sigma: Bill Smith en Mikel Harry, Motorola, vanaf 1986. Define kwam er later bij.', 'From Six Sigma: Bill Smith and Mikel Harry, Motorola, from 1986. Define was added later.'),
    source: 'https://sixsigmastudyguide.com/dmaic/',
    alt: L('Vijf pijlen onder elkaar, elk met een vraag: Define, Measure, Analyse, Improve, Control.', 'Five arrows below each other, each with a question: Define, Measure, Analyse, Improve, Control.'),
    draw: {
      steps: [
        { label: L('Define', 'Define'), ask: L('Wat is het probleem?', 'What is the problem?') },
        { label: L('Measure', 'Measure'), ask: L('Hoe loopt het nu, in getallen?', 'How does it run now, in numbers?') },
        { label: L('Analyse', 'Analyse'), ask: L('Waar zit het verlies, en waarom?', 'Where is the loss, and why?') },
        { label: L('Improve', 'Improve'), ask: L('Welke oplossing werkt?', 'Which solution works?') },
        { label: L('Control', 'Control'), ask: L('Blijft het zo?', 'Does it stay that way?') },
      ],
    },
    parts: [
      [L('Define', 'Define'), L('Leg probleem en doel samen vast.', 'Agree on the problem and the goal.')],
      [L('Measure', 'Measure'), L('Meet voordat je iets verandert.', 'Measure before you change anything.')],
      [L('Analyse', 'Analyse'), L('Zoek waar het verlies ontstaat.', 'Find where the loss arises.')],
      [L('Improve', 'Improve'), L('Probeer een oplossing klein uit.', 'Try a solution on a small scale.')],
      [L('Control', 'Control'), L('Draag het over en blijf meten.', 'Hand it over and keep measuring.')],
    ],
    work: L('Een directeur zegt: “Zorg dat de werkvoorbereiding sneller wordt.” Je begint niet met een oplossing, maar bij de eerste pijl: wat gaat er mis, en hoeveel beter moet het?', 'A director says: “Make the job preparation faster.” You do not start with a solution, but at the first arrow: what goes wrong, and how much better must it get?'),
  },
  // Our own drawing, from the four families of this lesson. The two axes are our reading of it, not a known matrix. Left does not say "only for new things": the example of this lesson uses all four on existing work.
  'pm.approach.families.example': {
    shape: 'quad',
    name: L('Vier methodefamilies', 'Four method families'),
    own: true,
    by: L('Eigen tekening. Vaak worden families gemengd: dat heet hybride.', 'Our own drawing. Families are often mixed: that is called hybrid.'),
    alt: L('Vier vakken. Boven eerst uitzoeken: voorspellend en DMAIC. Onder korte rondes en kleine experimenten: agile en Lean. Rechts: gemaakt voor bestaand werk.', 'Four boxes. Top, find out first: predictive and DMAIC. Bottom, short rounds and small experiments: agile and Lean. Right: made for existing work.'),
    draw: {
      y: L('eerst uitzoeken, dan doen', 'find out first, then do'),
      x: L('gemaakt voor bestaand werk', 'made for existing work'),
      cells: [
        L('Voorspellend: eerst plannen', 'Predictive: plan first'),
        L('DMAIC: eerst meten', 'DMAIC: measure first'),
        L('Agile: korte rondes', 'Agile: short rounds'),
        L('Lean: kleine experimenten', 'Lean: small experiments'),
      ],
    },
    parts: [
      [L('Voorspellend: eerst plannen', 'Predictive: plan first'), L('Boven: eerst uitzoeken, dan doen. Waterfall, PRINCE2, stage-gate.', 'Top: find out first, then do. Waterfall, PRINCE2, stage-gate.')],
      [L('Agile: korte rondes', 'Agile: short rounds'), L('Scrum, Kanban, SAFe. Links kan bijna alles, ook bestaand werk.', 'Scrum, Kanban, SAFe. The left side fits almost anything, existing work too.')],
      [L('Lean: kleine experimenten', 'Lean: small experiments'), L('Wie het werk doet, verbetert het: PDCA, A3, kaizenevent.', 'Those who do the work improve it: PDCA, A3, kaizen event.')],
      [L('DMAIC: eerst meten', 'DMAIC: measure first'), L('Rechts, net als Lean: gemaakt voor bestaand werk. Vijf fasen, ook zonder Six Sigma.', 'Right, like Lean: made for existing work. Five phases, also without Six Sigma.')],
    ],
    work: L('Een verpakkingsfabriek wil minder afkeur op de sealmachine. De oorzaak is onbekend. Jij stelt DMAIC voor: eerst vier weken meten, dan pas iets aanpassen.', 'A packaging factory wants less scrap on its sealing machine. The cause is unknown. You propose DMAIC: first measure for four weeks, only then change something.'),
  },

  // Our own drawing: the principle of proportionality of this lesson, with its two example projects.
  'pm.approach.tailor.size': {
    shape: 'curve',
    name: L('Route op maat', 'A route that fits'),
    own: true,
    by: L('Eigen tekening van het principe in deze les', 'Our own drawing of the principle in this lesson'),
    alt: L('Stijgende lijn: hoe groter de omvang en het risico, hoe meer route. Links een klein project met één pagina, rechts een groot project met elke fase op papier.', 'Rising line: the bigger the size and risk, the more route. Left a small project with one page, right a large one with every phase on paper.'),
    draw: {
      y: L('hoeveel route', 'how much route'),
      x: L('omvang en risico', 'size and risk'),
      line: [
        [0, 10],
        [25, 20],
        [50, 42],
        [75, 70],
        [100, 90],
      ],
      zones: [
        { to: 50, label: L('klein: één pagina', 'small: one page') },
        { to: 100, label: L('groot: elke fase op papier', 'large: every phase on paper') },
      ],
    },
    parts: [
      [L('Omvang en risico', 'Size and risk'), L('Daar groeit de route mee. Dat heet proportionaliteit.', 'The route grows with them. That is called proportionality.')],
      [L('Klein: één pagina', 'Small: one page'), L('Hoeveel route? Een klus van twee weken heeft genoeg aan één pagina.', 'How much route? One page is enough for a two-week job.')],
      [L('Groot: elke fase op papier', 'Large: every phase on paper'), L('Elk faseproduct en een besluitmoment tussen de fasen.', 'Every phase product and a decision point between the phases.')],
      [L('Naast de lijn', 'Off the line'), L('Te veel route maakt mensen cynisch. Te weinig laat besluiten onzichtbaar worden.', 'Too much route makes people cynical. Too little makes decisions invisible.')],
    ],
    work: L('In een metaalfabriek wil de ploegleider een gereedschapsbord verplaatsen: één pagina. Verhuist de hele zaagafdeling, met aannemer en leveranciers, dan schrijf je elke fase uit.', 'In a metal factory the shift lead wants to move a tool board: one page. If the whole sawing department moves, with contractor and suppliers, you write out every phase.'),
  },

  // Added 29 December. Our own drawings of what these lessons teach, unless a maker is named (source opened on 29 December 2026).
  'pm.approach.route.gates': {
    shape: 'tollgates',
    name: L('Fasepoorten', 'Tollgates'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Vijf fasen onder elkaar met na elke fase een ruit. Rechts vier beheersfasen van PRINCE2; een daarvan beslaat Measure en Analyse samen.', 'Five phases below each other with a diamond after each. On the right four PRINCE2 management stages; one covers Measure and Analyse together.'),
    draw: {
      route: L('DMAIC-fasen', 'DMAIC phases'),
      stage: L('beheersfasen', 'PRINCE2 stages'),
      phases: [L('Define', 'Define'), L('Measure', 'Measure'), L('Analyse', 'Analyse'), L('Improve', 'Improve'), L('Control', 'Control')],
      stages: [[0, 0], [1, 2], [3, 3], [4, 4]],
      gate: L('fasepoort', 'tollgate'),
    },
    parts: [
      [L('Fasepoort', 'Tollgate'), L('De ruit na elke fase: daar kiest de stuurgroep tussen doorgaan en stoppen.', 'The diamond after each phase: there the steering group chooses to go on or stop.')],
      [L('Andere namen', 'Other names'), L('Stage-gate zegt gate, PRINCE2 zegt fasegrens. Het is hetzelfde soort moment.', 'Stage-gate says gate, PRINCE2 says stage boundary. It is the same kind of moment.')],
      [L('PRINCE2-beheersfasen', 'PRINCE2 stages'), L('Die volgen de DMAIC-fasen of nemen er twee samen, zoals hier in het midden.', 'They follow the DMAIC phases or take two together, as in the middle here.')],
    ],
    work: L('Een ziekenhuis verbetert de planning van operaties. Aan het eind van Measure vraagt de stuurgroep: kloppen de cijfers, en gaan we verder?', 'A hospital improves the planning of operations. At the end of Measure the steering group asks: are the figures right, and do we go on?'),
  },

  'pm.approach.tailor.merge': {
    shape: 'sheets',
    name: L('Samenvoegen of apart', 'Merged or separate'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Links een blad met Define, Measure en Analyse onder elkaar. Rechts drie losse bladen: Define groot, Measure en Analyse licht.', 'Left one sheet with Define, Measure and Analyse below each other. Right three separate sheets: Define full, Measure and Analyse light.'),
    draw: {
      one: L('klus van twee weken', 'two-week job'),
      apart: L('opleverproject', 'delivery project'),
      phases: [L('Define', 'Define'), L('Measure', 'Measure'), L('Analyse', 'Analyse')],
    },
    parts: [
      [L('Klus van twee weken', 'Two-week job'), L('Define, Measure en Analyse delen een pagina: probleem, huidige duur en eerste oorzaak.', 'Define, Measure and Analyse share a page: problem, current duration and first cause.')],
      [L('Opleverproject', 'Delivery project'), L('Measure en Analyse houden een eigen blad, maar een dun blad.', 'Measure and Analyse keep a sheet of their own, but a thin one.')],
      [L('Toets', 'Test'), L('Kun je in drie zinnen zeggen wat het probleem was, wie besloot en wat het opleverde?', 'Can you say in three sentences what the problem was, who decided and what it delivered?')],
    ],
    work: L('Het magazijn wil de vakken anders nummeren, een klus van tien dagen. Op een blad staan het zoekprobleem, de zoektijd van twintig orders en de eerste oorzaak.', 'The warehouse wants to renumber its shelves, a ten-day job. One sheet holds the search problem, the search time of twenty orders and the first cause.'),
  },

  'pm.approach.tailor.minimum': {
    shape: 'groundwork',
    name: L('De minimale governance', 'Minimum governance'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een vloer met vier blokken: beslisser, doel, ritme en afsluiting. Daarboven, gestippeld, wat je per project kunt toevoegen.', 'A floor with four blocks: decision-maker, goal, rhythm and closing. Above it, dashed, what you can add per project.'),
    draw: {
      extra: L('erbovenop: per project', 'on top: per project'),
      base: L('blijft altijd', 'always stays'),
      stays: [L('beslisser', 'decision-maker'), L('opgeschreven doel', 'written goal'), L('vast ritme', 'fixed rhythm'), L('afsluiting', 'closing')],
    },
    parts: [
      [L('Blijft altijd', 'Always stays'), L('Een benoemde beslisser, een opgeschreven doel, een vast ritme van overleg en een afsluiting.', 'A named decision-maker, a written goal, a fixed rhythm of meetings and a closing.')],
      [L('Erbovenop', 'On top'), L('Alles erbovenop: per project onderbouwen, niet afvinken.', 'Everything on top: per project you justify it, you do not tick it off.')],
      [L('De prijs', 'The price'), L('Die vier samen kosten maar een paar uur.', 'Those four together cost only a few hours.')],
    ],
    work: L('Een sportclub vernieuwt de kantine in een maand. De voorzitter beslist, het doel staat op papier, maandag is overleg en de afsluiting staat gepland.', 'A sports club refits its canteen in a month. The chair decides, the goal is on paper, Monday is the meeting and the closing is planned.'),
  },

  'pm.approach.clientroute.change': {
    shape: 'besides',
    name: L('Prosci naast je fasen', 'Prosci beside your phases'),
    by: L('Prosci 3-fasenproces', 'Prosci 3-Phase Process'),
    source: 'https://www.prosci.com/methodology/3-phase-process',
    alt: L('Boven een rij van vijf projectfasen. Daaronder drie brede fasen die na elkaar beginnen: de aanpak voorbereiden, de verandering managen, de uitkomsten borgen.', 'On top a row of five project phases. Below it three wide phases that start one after another: prepare the approach, manage the change, sustain the outcomes.'),
    draw: {
      top: L('jouw projectfasen', 'your project phases'),
      bottom: L('de mensen (Prosci)', 'the people (Prosci)'),
      under: [L('aanpak voorbereiden', 'prepare approach'), L('verandering managen', 'manage change'), L('uitkomsten borgen', 'sustain outcomes')],
    },
    parts: [
      [L('Aanpak voorbereiden', 'Prepare approach'), L('Vooraf bedenken hoe je mensen door de verandering helpt.', 'Think beforehand about how you help people through the change.')],
      [L('Verandering managen', 'Manage change'), L('Dat plan uitvoeren terwijl het project loopt.', 'Carry out that plan while the project runs.')],
      [L('Uitkomsten borgen', 'Sustain outcomes'), L('Zorgen dat de nieuwe manier blijft, ook na de start.', 'Make sure the new way stays, also after the start.')],
      [L('Twee sporen', 'Two tracks'), L('Het spoor van de mensen (Prosci) loopt naast je projectfasen en vervangt ze niet.', 'The track of the people (Prosci) runs beside your project phases and does not replace them.')],
    ],
    work: L('Een gemeente voert een nieuw meldingensysteem in. Jij plant de bouw; een collega plant wie uitleg krijgt, wie oefent en wie na drie maanden nakijkt.', 'A council introduces a new system for reports. You plan the build; a colleague plans who gets an explanation, who practises and who checks after three months.'),
  },

  'pm.approach.dmaic.size': {
    shape: 'sizes',
    name: L('Welke verbeterweg past', 'Which improvement route fits'),
    own: true,
    by: L('Eigen tekening van de vuistregel uit deze les', 'Our own drawing of the rule of thumb in this lesson'),
    alt: L('Drie balken: A3 met een persoon over een paar weken, kaizenevent met een groep over een paar dagen, DMAIC met een projectteam over maanden.', 'Three bars: A3 with one person over a few weeks, kaizen event with a group over a few days, DMAIC with a project team over months.'),
    draw: {
      rows: [
        { name: L('A3', 'A3'), time: L('een paar weken', 'a few weeks'), long: 100, people: 1, who: L('een eigenaar', 'one owner') },
        { name: L('Kaizenevent', 'Kaizen event'), time: L('3 tot 5 dagen', '3 to 5 days'), long: 44, people: 5, who: L('de mensen van het gebied', 'the people of the area') },
        { name: L('DMAIC', 'DMAIC'), time: L('enkele maanden', 'several months'), long: 296, people: 3, who: L('projectteam', 'project team') },
      ],
    },
    parts: [
      [L('A3', 'A3'), L('Een verbeterrapport op één blad, voor een probleem dat één eigenaar aankan.', 'An improvement report on one sheet, for a problem one owner can handle.')],
      [L('Kaizenevent', 'Kaizen event'), L('3 tot 5 dagen in één gebied, met de mensen van het gebied die het werk doen.', '3 to 5 days in one area, with the people of the area who do the work.')],
      [L('DMAIC', 'DMAIC'), L('Een projectteam met een vaste structuur, met of zonder Six Sigma-statistiek.', 'A project team with a fixed structure, with or without Six Sigma statistics.')],
    ],
    work: L('Een bakkerij: een verkeerde etikettenmap is een A3, de inpakhoek herindelen een kaizenevent, en al jaren wisselend broodgewicht een DMAIC-project.', 'A bakery: a muddled label folder is an A3, rearranging the packing corner a kaizen event, and years of varying loaf weight a DMAIC project.'),
  },

  'pm.approach.choose.five': {
    shape: 'fiveknobs',
    name: L('Vijf keuzecriteria', 'Five selection criteria'),
    own: true,
    by: L('Eigen tekening van de vijf vragen uit deze les', 'Our own drawing of the five questions in this lesson'),
    alt: L('Vijf schuiven, elk tussen twee uitersten: oplossing, eisen, data, team en contract. De knoppen staan op verschillende plekken.', 'Five sliders, each between two ends: solution, requirements, data, team and contract. The knobs stand at different places.'),
    draw: {
      rows: [
        { label: L('oplossing: vaag → helder', 'solution: vague → clear'), at: 22 },
        { label: L('eisen: schuiven → vast', 'requirements: moving → fixed'), at: 35 },
        { label: L('data: weinig → veel', 'data: little → plenty'), at: 70 },
        { label: L('team: geleend → vast', 'team: borrowed → fixed'), at: 18 },
        { label: L('contract: open → vast', 'contract: open → fixed'), at: 60 },
      ],
    },
    parts: [
      [L('De schuiven', 'The sliders'), L('Oplossing: vaag → helder. Eisen: schuiven → vast. Geen ja of nee, maar een plek.', 'Solution: vague → clear. Requirements: moving → fixed. Not yes or no, but a spot.')],
      [L('Data en team', 'Data and team'), L('Data: weinig → veel. Team: geleend → vast. Bestaan er al cijfers, en is het team beschikbaar?', 'Data: little → plenty. Team: borrowed → fixed. Are there figures, and is the team available?')],
      [L('Contract', 'Contract'), L('Contract: open → vast. Liggen scope en prijs al vast?', 'Contract: open → fixed. Are scope and price fixed already?')],
      [L('Vraag', 'Ask'), L('Stel de vijf vragen aan sponsor en team en schrijf de antwoorden op.', 'Put the five questions to the sponsor and the team and write the answers down.')],
    ],
    work: L('Een bibliotheek wil haar uitleen vernieuwen. Jij tekent de vijf lijnen op een flipover en laat directeur en medewerkers hun knoppen zetten. Waar ze verschillen, praat je door.', 'A library wants to renew its lending. You draw the five lines on a flipchart and let director and staff place their knobs. Where they differ, you talk.'),
  },

  'pm.approach.choose.hybrid': {
    shape: 'mixed',
    name: L('De hybride vorm', 'The hybrid form'),
    own: true,
    by: L('Eigen tekening van het voorbeeld uit deze les', 'Our own drawing of the example in this lesson'),
    alt: L('Boven een rechte lijn voor de hardware met twee vaste leveringen. Onder een streepjesgrens vier rondjes voor de software.', 'On top a straight line for the hardware with two fixed deliveries. Below a dashed border four loops for the software.'),
    draw: {
      fixed: L('hardware: vooraf gepland', 'hardware: planned up front'),
      delivery: L('levering', 'delivery'),
      rounds: L('software: korte rondes', 'software: short rounds'),
      border: L('grens', 'boundary'),
    },
    parts: [
      [L('Hardware', 'Hardware'), L('Hardware: vooraf gepland, want elke levering van een leverancier heeft een vaste datum.', 'Hardware: planned up front, because each delivery from a supplier has a fixed date.')],
      [L('Software', 'Software'), L('Software: korte rondes, want die is nog niet uitgedacht.', 'Software: short rounds, because it is not yet thought out.')],
      [L('De grens', 'The boundary'), L('Spreek af wat aan welke kant valt, anders gaan de twee door elkaar lopen.', 'Agree what falls on which side, or the two get mixed up.')],
    ],
    work: L('Een museum plaatst nieuwe vitrines met een informatiescherm. De vitrines bestel je op een vaste planning; de teksten en het scherm probeer je elke twee weken op bezoekers.', 'A museum installs new display cases with an information screen. You order the cases on a fixed plan and try the texts and screen on visitors every two weeks.'),
  },

  'pm.approach.translate.theatre': {
    shape: 'theatre',
    name: L('Methodetheater', 'Method theatre'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Boven gaat een document naar een besluit. Onder draait een document rond en komt nergens uit.', 'On top a document leads to a decision. Below a document goes round and ends nowhere.'),
    draw: {
      real: L('methode in gebruik', 'method in use'),
      decision: L('besluit', 'decision'),
      fake: L('methodetheater', 'method theatre'),
      none: L('niets', 'nothing'),
    },
    parts: [
      [L('Methode in gebruik', 'Method in use'), L('Het document helpt iemand om iets te kiezen, te stoppen of te veranderen.', 'The document helps someone choose, stop or change something.')],
      [L('Theater', 'Theatre'), L('Alles is netjes ingevuld, maar er gebeurt niets mee.', 'Everything is neatly filled in, but nothing happens with it.')],
      [L('Toets', 'Test'), L('Volg een document en kijk of er een besluit aan hangt.', 'Follow a document and see whether a decision hangs on it.')],
    ],
    work: L('Bij een theatergroep vult iemand elke week een risicoblad in. Niemand opent het, ook niet als de zaalhuur stijgt. Dat is theater op papier.', 'At a theatre group someone fills in a risk sheet every week. Nobody opens it, not even when the hall rent rises. That is theatre on paper.'),
  },

  'pm.approach.board.buckets': {
    shape: 'taskboard',
    name: L('Een takenbord', 'A task board'),
    own: true,
    by: L('Naar een bord in de stijl van Planner', 'After a board in the style of Planner'),
    alt: L('Een bord met drie kolommen: Voorbereiden, Uitvoeren en Wachten op klant, met kaartjes erin; de laatste kolom is het volst.', 'A board with three columns: Prepare, Execute and Waiting for client, with cards in them; the last column is the fullest.'),
    draw: {
      columns: [L('Voorbereiden', 'Prepare'), L('Uitvoeren', 'Execute'), L('Wachten op klant', 'Waiting for client')],
      cards: [2, 3, 5],
    },
    parts: [
      [L('Bucket', 'Bucket'), L('Een kolom die een stap in het werk is.', 'A column that stands for a step in the work.')],
      [L('Kaart', 'Card'), L('Een stuk werk; het schuift naar rechts als het verder is.', 'One piece of work; it moves to the right as it gets further.')],
      [L('Wachten op klant', 'Waiting for client'), L('Een volle kolom hier laat zien waar het project vastzit.', 'A full column here shows where the project is stuck.')],
    ],
    work: L('Een buurthuis organiseert een markt. Na twee weken staan vijf kaartjes in de derde kolom: de gemeente heeft de vergunningen nog niet beantwoord.', 'A community centre organises a market. After two weeks five cards sit in the third column: the council has not yet answered about the permits.'),
  },

  'pm.approach.board.card': {
    shape: 'taskcard',
    name: L('Drie dingen op een kaart', 'Three things on a card'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een kaart met een titel en drie velden: eigenaar, datum en klaar-criterium.', 'A card with a title and three fields: owner, date and done criterion.'),
    draw: {
      title: L('Banner voor de ingang', 'Banner for the entrance'),
      fields: [
        { name: L('eigenaar', 'owner'), value: L('Sana', 'Sana') },
        { name: L('datum', 'date'), value: L('vrijdag 12 maart', 'Friday 12 March') },
        { name: L('klaar-criterium', 'done criterion'), value: L('hangt en leesbaar', 'hung and readable') },
      ],
    },
    parts: [
      [L('Eigenaar', 'Owner'), L('Een naam, geen groep.', 'One name, not a group.')],
      [L('Datum', 'Date'), L('De dag waarop het klaar moet zijn.', 'The day by which it must be done.')],
      [L('Klaar-criterium', 'Done criterion'), L('Een zin die zegt wat je ziet als het af is.', 'One sentence that says what you see when it is finished.')],
    ],
    work: L('Op de kaart “Banner voor de ingang” staat Sana, vrijdag 12 maart, en als klaar-criterium: hangt en leesbaar vanaf de stoep.', 'The card “Banner for the entrance” says Sana, Friday 12 March, and as done criterion: hung and readable from the pavement.'),
  },

  'pm.approach.toolchoice.grid': {
    shape: 'tickgrid',
    name: L('Keuzematrix voor een tool', 'Selection grid for a tool'),
    own: true,
    by: L('Eigen tekening van deze les. Geen optelsom van punten.', 'Our own drawing of this lesson. No adding up of points.'),
    alt: L('Tabel met vier eisen als rijen en twee tools als kolommen, met vinkjes en kruisjes. De rij dataregels is gemarkeerd als beslissend.', 'Table with four requirements as rows and two tools as columns, with ticks and crosses. The data rules row is marked as deciding.'),
    draw: {
      options: [L('Tool A', 'Tool A'), L('Tool B', 'Tool B')],
      rows: [
        { label: L('afhankelijkheden', 'dependencies'), fits: [true, false] },
        { label: L('externe gasten', 'external guests'), fits: [true, true] },
        { label: L('dataregels', 'data rules'), fits: [false, true], decides: true },
        { label: L('teamgrootte', 'team size'), fits: [true, true] },
      ],
      decides: L('deze eis beslist', 'this requirement decides'),
    },
    parts: [
      [L('Rijen', 'Rows'), L('Je eisen, zoals afhankelijkheden, gasten, dataregels en teamgrootte.', 'Your requirements, such as dependencies, guests, data rules and team size.')],
      [L('Kolommen', 'Columns'), L('Hier Tool A en Tool B; het kunnen ook drie opties zijn.', 'Here Tool A and Tool B; there can also be three options.')],
      [L('Beslissende eis', 'Deciding requirement'), L('A wint op de meeste rijen, maar deze eis beslist: A mag de data niet bewaren.', 'A wins on most rows, but this requirement decides: A may not hold the data.')],
    ],
    work: L('Een zorginstelling kiest een planningstool. De grid laat de directeur zien waarom de goedkoopste afvalt: cliëntgegevens mogen niet buiten de EU staan.', 'A care provider chooses a scheduling tool. The grid shows the director why the cheapest drops out: client data may not sit outside the EU.'),
  },

  'pm.approach.recordof.home': {
    shape: 'onehome',
    name: L('Een feit, een thuis', 'One fact, one home'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een huis met het klantsysteem, waar de uren staan. Pijlen naar het teambord en het rapport, die hetzelfde getal alleen tonen.', 'A house with the client system, where the hours are. Arrows to the team board and the report, which only show the same figure.'),
    draw: {
      home: L('het thuis', 'the home'),
      system: L('klantsysteem', 'client system'),
      fact: L('uren: 40', 'hours: 40'),
      screens: [
        { name: L('teambord', 'team board'), how: L('koppeling', 'link') },
        { name: L('rapport', 'report'), how: L('export', 'export') },
      ],
    },
    parts: [
      [L('Het thuis', 'The home'), L('Daar wordt het feit ingevoerd en daar geldt het.', 'That is where the fact is entered and where it counts.')],
      [L('De andere schermen', 'The other screens'), L('Ze tonen het via een koppeling of export, of worden volgens afspraak bijgewerkt.', 'They show it through a link or export, or are updated by agreement.')],
      [L('Verschil', 'Difference'), L('Zie je twee getallen, zoek dan eerst welk scherm het thuis is.', 'If you see two figures, first find out which screen is the home.')],
    ],
    work: L('Bij een verhuisbedrijf is het klantsysteem het thuis: daar staat uren: 40. Het teambord en de weekmail halen het daar op.', 'At a removal firm the client system is the home: it says hours: 40. The team board and the weekly email fetch it there.'),
  },

  'pm.approach.recordof.double': {
    shape: 'cutoff',
    name: L('Het afsluitmoment', 'The cut-off moment'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Twee perioden met een vlag ertussen. Wat vóór de vlag is bijgewerkt telt nu mee, wat erna komt pas een maand later.', 'Two periods with a flag between them. What is updated before the flag counts now, what comes after only a month later.'),
    draw: {
      before: L('vóór het moment', 'before the moment'),
      after: L('erna', 'after it'),
      moment: L('afsluitmoment', 'cut-off'),
      now: L('telt in deze rapportage', 'counts in this report'),
      later: L('pas volgende maand', 'only next month'),
    },
    parts: [
      [L('Bron', 'Source'), L('Spreek af welk systeem het getal levert en wie het daar invoert.', 'Agree which system supplies the figure and who enters it there.')],
      [L('Afsluitmoment', 'Cut-off'), L('De datum waarop de cijfers vastliggen. Wat vóór het moment is ingevoerd, telt in deze rapportage.', 'The date the figures are fixed. What is entered before the moment counts in this report.')],
      [L('Erna', 'After it'), L('Werk de PMO-tool altijd vóór dat moment bij, anders telt het pas volgende maand.', 'Always update the PMO tool before that moment, or it counts only next month.')],
    ],
    work: L('Het rapport van een aannemer sluit op de eerste van de maand. Jij werkt de uren op de dertigste bij; op de tweede had het een maand verkeerd gestaan.', 'A builder’s report closes on the first of the month. You update the hours on the thirtieth; on the second it would have been wrong for a month.'),
  },

  'pm.approach.recordof.report': {
    shape: 'reporttile',
    name: L('Een rapport lezen', 'Reading a report'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een tegel met een groot getal en balkjes. Gemarkeerd: welke pagina, welk filter, de ververstijd en de definitie van het getal.', 'A tile with a large number and bars. Marked: which page, which filter, the refresh time and the definition of the number.'),
    draw: {
      asks: [L('pagina: storingen', 'page: faults'), L('filter: locatie Noord', 'filter: site North'), L('ververst: ma 06:00', 'refreshed: Mon 06:00'), L('telt: open storingen', 'counts: open faults')],
      title: L('nu open', 'open now'),
      value: '7',
    },
    parts: [
      [L('Pagina en filter', 'Page and filter'), L('Kijk eerst welke pagina en welk filter je ziet, zoals pagina: storingen en filter: locatie Noord.', 'First see which page and filter you have, such as page: faults and filter: site North.')],
      [L('Ververstijd', 'Refresh time'), L('Ververst: ma 06:00 betekent dat alles daarna nog ontbreekt.', 'Refreshed: Mon 06:00 means everything after that is still missing.')],
      [L('Definitie', 'Definition'), L('Telt: open storingen. Vraag wat open is en welke storingen meedoen.', 'Counts: open faults. Ask what counts as open and which faults take part.')],
      [L('Bron', 'Source'), L('Uit welk systeem komt het getal?', 'Which system does the number come from?')],
    ],
    work: L('De manager ziet “nu open: 7” en belt ongerust. Jij kijkt: alleen locatie Noord, geladen maandagochtend. Sindsdien zijn er drie gesloten.', 'The manager sees “open now: 7” and phones, worried. You look: site North only, loaded on Monday morning. Three have been closed since.'),
  },

  'pm.approach.guest.items': {
    shape: 'itemtree',
    name: L('Werkitems in een backlog', 'Work items in a backlog'),
    own: true,
    by: L('Gangbare indeling, bijvoorbeeld in Azure DevOps; eigen tekening', 'A common layout, for example in Azure DevOps; our own drawing'),
    alt: L('Een boom: een epic, daaronder twee features, daaronder stories en een bug. Onderaan vier statussen op een rij.', 'A tree: one epic, under it two features, under those stories and a bug. At the bottom four states in a row.'),
    draw: {
      epic: L('Epic', 'Epic'),
      feature: L('Feature', 'Feature'),
      story: L('Story', 'Story'),
      bug: L('Bug', 'Bug'),
      states: [L('To do', 'To do'), L('In progress', 'In progress'), L('Blocked', 'Blocked'), L('Done', 'Done')],
    },
    parts: [
      [L('Epic en feature', 'Epic and feature'), L('Het grote stuk werk en de delen waarin het uiteenvalt.', 'The large piece of work and the parts it splits into.')],
      [L('Story en bug', 'Story and bug'), L('Een kleine behoefte van een gebruiker, of een fout.', 'A small need of a user, or a defect.')],
      [L('Status', 'State'), L('Elk item staat ergens in de rij; de namen verschillen per team.', 'Every item stands somewhere in the row; the names differ per team.')],
    ],
    work: L('Epic “Leden melden zich online aan”. Feature: betalen. Story: ik wil met iDEAL betalen. Bug: de bevestiging komt twee keer binnen.', 'Epic “Members join online”. Feature: paying. Story: I want to pay by bank app. Bug: the confirmation arrives twice.'),
  },

  'pm.approach.guest.hours': {
    shape: 'hourbars',
    name: L('Geboekte uren tegen klaar werk', 'Booked hours against progress'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Drie balken op een schaal: gepland 100 procent, geboekt 75 procent en klaar werk 45 procent. Het verschil is gemarkeerd.', 'Three bars on one scale: planned 100 percent, booked 75 percent and work done 45 percent. The difference is marked.'),
    draw: {
      planned: L('geplande uren', 'planned hours'),
      booked: L('geboekte uren', 'booked hours'),
      ready: L('klaar werk', 'work done'),
      spent: 75,
      done: 45,
      gap: L('uren lopen voor', 'hours run ahead'),
    },
    parts: [
      [L('Geboekte uren', 'Booked hours'), L('Wat mensen op jouw project hebben geschreven, uit het ERP.', 'What people have written down on your project, from the ERP.')],
      [L('Het gat', 'The gap'), L('Uren lopen voor: de geboekte balk is veel langer dan het werk dat klaar is.', 'Hours run ahead: the booked bar is much longer than the work that is done.')],
      [L('Let op', 'Beware'), L('Uren kunnen achterlopen of op een verkeerde code staan.', 'Hours can lag or sit on the wrong code.')],
    ],
    work: L('Een vereniging plant 200 uur voor een nieuwe website. Er staan 150 uur geboekt, terwijl net iets minder dan de helft van de pagina’s af is.', 'A club plans 200 hours for a new website. 150 hours are booked while just under half of the pages are finished.'),
  },

  'pm.approach.guest.calendar': {
    shape: 'changecal',
    name: L('De wijzigingskalender', 'The change calendar'),
    own: true,
    by: L('Eigen tekening van deze les', 'Our own drawing of this lesson'),
    alt: L('Een weekkalender met twee bezette tijdsloten. Jouw wijziging staat op een vrij moment.', 'A week calendar with two taken time slots. Your change sits at a free moment.'),
    draw: {
      week: L('wijzigingen deze week', 'changes this week'),
      release: L('release', 'release'),
      other: L('ander team', 'other team'),
      yours: L('jouw wijziging', 'your change'),
    },
    parts: [
      [L('Tijdslot', 'Time slot'), L('Bij de wijzigingen deze week is een tijdslot al van een release of een ander team.', 'Among the changes this week a slot is already taken by a release or another team.')],
      [L('Vrij moment', 'Free moment'), L('Daar plan je jouw wijziging, via hun proces.', 'That is where you plan your change, through their process.')],
      [L('Waarom', 'Why'), L('Zo raken niet twee dingen tegelijk de productie.', 'So two things do not hit production at once.')],
    ],
    work: L('Jouw nieuwe formulier moet live. Dinsdag is de release en woensdag werkt een ander team aan de database. Je vraagt donderdag aan.', 'Your new form must go live. Tuesday is the release and Wednesday another team works on the database. You ask for Thursday.'),
  },
};

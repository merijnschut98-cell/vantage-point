// Model cards of perf.dashboards (B4, dashboards and visual management): the picture that belongs to a model a lesson
// explains (src/ui/modelcard.js). Loaded with the lesson. source: the page for the form and the maker, opened on
// 29 December 2026, not shown in the app. The numbers and names in the drawings are ours (src/ui/modeldash.js).
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'perf.dashboards.decide.uses': {
    shape: 'dashrows',
    name: L('Drie manieren om cijfers te gebruiken', 'Three ways to use numbers'),
    own: true,
    alt: L('Kijken bij een cijfer met het plan ernaast, uitzoeken bij staven naast elkaar, opzoeken bij één regel in een tabel.', 'Watching beside a number with its plan, finding out beside a set of bars, looking up beside one line of a table.'),
    draw: {
      rows: [
        { sketch: 'number', big: '46', beside: 'plan 50', head: L('kijken', 'watching'), line: L('loopt het zoals bedoeld?', 'is it going as intended?') },
        { sketch: 'bars', head: L('uitzoeken', 'finding out'), line: L('waarom loopt het zo?', 'why is it going this way?') },
        { sketch: 'lookup', head: L('opzoeken', 'looking up'), line: L('hoe staat het met dit ene ding?', 'where does this one thing stand?') },
      ],
    },
    parts: [
      P('Kijken', 'Watching', 'Je ziet kort, op een vast moment, of het goed loopt. Vooral daarvoor is een dashboard.', 'At a set moment you check briefly whether things are going well. Dashboards are mainly for this.'),
      P('Uitzoeken', 'Finding out', 'Je wilt weten waarom iets zo loopt. Je klikt door of vraagt meer gegevens.', 'You want to know why something is happening. You click through or ask for more data.'),
      P('Opzoeken', 'Looking up', 'Je wilt weten hoe één ding ervoor staat. Dat vind je in een lijst of tabel.', 'You want to know where one thing stands. You find that in a list or a table.'),
    ],
    work: L('Een hotel ziet om negen uur hoeveel kamers klaar zijn: dat is kijken. Vragen waarom de derde verdieping achterloopt, is uitzoeken. Vragen of kamer 12 al klaar is, is opzoeken.', 'At nine a hotel sees how many rooms are ready: that is watching. Asking why the third floor lags is finding out. Asking whether room 12 is ready is looking up.'),
  },

  'perf.dashboards.layers.down': {
    shape: 'dashrows',
    name: L('De weg naar beneden', 'The way down'),
    own: true,
    alt: L('Een cijfer onder plan op het eerste scherm leidt tot een vraag, en die vraag naar staven een klik dieper.', 'A number below plan on the first screen leads to a question, and that question to bars a click deeper.'),
    draw: {
      flow: true,
      rows: [
        { sketch: 'number', big: '46', beside: 'plan 50', head: L('eerste scherm', 'first screen'), line: L('als dit afwijkt', 'if this is off') },
        { sketch: 'ask', head: L('volgende vraag', 'next question'), line: L('wat wil je dan weten?', 'what do you want to know?') },
        { sketch: 'bars', head: L('klik dieper', 'click deeper'), line: L('per lijn, per week, de redenen', 'per line, per week, the reasons') },
      ],
    },
    parts: [
      P('Eerste scherm', 'First screen', 'Hier zie je zonder te klikken dat een cijfer afwijkt.', 'Here you see, without clicking, that a number is off.'),
      P('Volgende vraag', 'Next question', 'Bedenk vooraf bij elk cijfer: als dit afwijkt, wat wil je dan weten?', 'Think ahead for each number: if this is off, what do you want to know?'),
      P('Klik dieper', 'Click deeper', 'Daar staat het antwoord op die vraag, bijvoorbeeld de cijfers per lijn of de redenen.', 'There you find the answer to that question, such as the figures per line or the reasons.'),
    ],
    work: L('Een zwembad ziet op het eerste scherm dat er vandaag te weinig toezicht is. De volgende vraag is: op welke uren? Daarom staat een klik dieper het rooster per uur.', 'The first screen of a swimming pool shows too few lifeguards today. The next question is: at which hours? So the roster per hour is a click deeper.'),
  },

  'perf.dashboards.owner.not': {
    shape: 'gates',
    name: L('Wat een nieuw scherm niet oplost', 'What a new screen does not fix'),
    own: true,
    alt: L('Een weg met vier poorten: zeggen, overleg, ingrijpen en capaciteit. De laatste is dicht, en een nieuw scherm lost dat niet op.', 'A road with four gates: say it, meeting, step in and capacity. The last one is shut, and a new screen does not fix that.'),
    draw: {
      shut: 3,
      mark: L('een nieuw scherm lost dat niet op', 'a new screen does not fix that'),
      gates: [
        { name: L('zeggen', 'say it'), ask: L('durft iemand het te zeggen?', 'does anyone dare to say it?') },
        { name: L('overleg', 'meeting'), ask: L('is er een overleg dat beslist?', 'is there a meeting that decides?') },
        { name: L('ingrijpen', 'step in'), ask: L('mogen mensen ingrijpen?', 'may people step in?') },
        { name: L('capaciteit', 'capacity'), ask: L('is er tijd en zijn er mensen?', 'are there time and people?') },
      ],
    },
    parts: [
      P('Durft iemand het te zeggen?', 'Does anyone dare to say it?', 'Zo niet, dan staat het slechte nieuws op het scherm en praat niemand erover.', 'If not, the bad news is on the screen and nobody talks about it.'),
      P('Is er een overleg dat beslist?', 'Is there a meeting that decides?', 'Anders is er geen moment waarop iemand iets met het cijfer doet.', 'Otherwise there is no moment when someone acts on the number.'),
      P('Mogen mensen ingrijpen?', 'May people step in?', 'Soms gaat een ander over wat er moet veranderen.', 'Sometimes what has to change is up to someone else.'),
      P('Is er tijd en zijn er mensen?', 'Are there time and people?', 'Zonder capaciteit blijft het werk liggen, ook als iedereen weet wat nodig is.', 'Without capacity the work waits, even when everyone knows what is needed.'),
    ],
    work: L('In een restaurant weet iedereen dat gasten te lang wachten, maar er staat elke avond één kok te weinig. Een nieuw scherm laat dat alleen beter zien.', 'In a restaurant everyone knows that guests wait too long, but every evening there is one cook too few. A new screen only shows that more clearly.'),
  },

  'perf.dashboards.question.number': {
    shape: 'dashrows',
    name: L('Eerst de vraag, dan de vorm', 'First the question, then the form'),
    own: true,
    alt: L('Vier vragen met hun vorm: een lijngrafiek, een staafgrafiek, een tabel en één groot cijfer met de grens ernaast.', 'Four questions with their form: a line chart, a bar chart, a table and one large number with its limit.'),
    draw: {
      rows: [
        { sketch: 'line', head: L('hoe loopt het?', 'how does it move?'), line: L('lijngrafiek', 'line chart') },
        { sketch: 'bars', head: L('welke is groter?', 'which is bigger?'), line: L('staafgrafiek', 'bar chart') },
        { sketch: 'table', head: L('wat staat er precies?', 'what does it say exactly?'), line: L('tabel', 'table') },
        { sketch: 'number', big: '26', beside: 'max. 20', head: L('hoeveel zijn het er nu?', 'how many are there now?'), line: L('één groot cijfer', 'one large number') },
      ],
    },
    parts: [
      P('Hoe loopt het?', 'How does it move?', 'Een lijngrafiek laat zien of iets omhoog, omlaag of gelijk gaat. Links staat vroeger, rechts later.', 'A line chart shows whether something goes up, down or stays flat. Earlier is on the left.'),
      P('Welke is groter?', 'Which is bigger?', 'In een staafgrafiek is de langste staaf de grootste.', 'In a bar chart the longest bar is the biggest.'),
      P('Wat staat er precies?', 'What does it say exactly?', 'In een tabel zoek je de exacte waarde op. Een patroon zie je er slecht in.', 'In a table you look up the exact value. A pattern is hard to see in it.'),
      P('Hoeveel zijn het er nu?', 'How many are there now?', 'Eén groot cijfer, met iets ernaast om mee te vergelijken, zoals een afgesproken grens.', 'One large number, with something beside it to compare with, such as an agreed limit.'),
    ],
    work: L('Een bibliotheek wil weten of het aantal uitleningen dit jaar daalt. Daar past een lijn bij. Welk filiaal het meest uitleent, laat je met staven zien.', 'A library wants to know whether loans are falling this year. A line suits that. Which branch lends the most is something you show with bars.'),
  },

  'perf.dashboards.clean.eye': {
    shape: 'dashcues',
    name: L('Wat het oog goed vergelijkt', 'What the eye compares well'),
    // Cleveland and McGill, "An experiment in graphical perception", Int. J. Man-Machine Studies 25 (1986), 491-500, opened
    // as a PDF. Abstract: position most accurate, length second, angle and slope third, area last. People judged what
    // percentage one shape was of another. Bars on one baseline are a position judgement there (figure 1, panel III).
    source: 'https://vis.arc.vt.edu/%7Enpolys/projects/safas/science.pdf',
    by: L('Naar William Cleveland en Robert McGill, 1986', 'After William Cleveland and Robert McGill, 1986'),
    alt: L('Twee waarden op vier manieren, van makkelijk naar lastig: plaats, lengte, hoek en oppervlak. De staven beginnen niet op dezelfde lijn.', 'Two values in four ways, from easy to hard: position, length, angle and area. The bars do not start on the same line.'),
    draw: {
      values: [30, 36], easy: L('makkelijkst', 'easiest'), hard: L('lastigst', 'hardest'),
      names: [L('plaats', 'position'), L('lengte', 'length'), L('hoek', 'angle'), L('oppervlak', 'area')],
    },
    parts: [
      P('Plaats is het makkelijkst', 'Position is easiest', 'Punten op één as en staven vanaf dezelfde lijn vergelijk je het nauwkeurigst.', 'Points on one axis and bars from the same line are what you compare most accurately.'),
      P('Lengte', 'Length', 'Beginnen staven niet op dezelfde lijn, dan moet je hun lengte schatten. Dat is lastiger.', 'If bars do not start on the same line, you have to judge their length. That is harder.'),
      P('Hoek en oppervlak', 'Angle and area', 'Taartpunten vergelijk je nog minder goed. Cirkels van verschillende grootte zijn het lastigst.', 'You compare pie slices less well still. Circles of different sizes are the hardest.'),
      P('De proef', 'The experiment', 'Mensen schatten hoeveel procent de ene vorm was van de andere. Andere taken zijn hier niet getest.', 'People judged what percentage one shape was of another. Other tasks were not tested here.'),
    ],
    work: L('Een tuincentrum stapelt per maand planten en potten in één kolom. De planten onderaan vergelijk je makkelijk. De potten niet, want die beginnen elke maand op een andere hoogte.', 'A garden centre stacks plants and pots in one column per month. The plants at the bottom are easy to compare. The pots are not, as they start at a different height every month.'),
  },

  'perf.dashboards.clean.labels': {
    shape: 'dashfive',
    name: L('Vijf keuzes voor een grafiek', 'Five choices for a chart'),
    own: true,
    alt: L('Een staafgrafiek met vijf nummers: 1 de vraag, 2 de vorm, 3 de as vanaf nul, 4 de volgorde, 5 de titel en de labels.', 'A bar chart with five numbers: 1 the question, 2 the form, 3 the axis from zero, 4 the order, 5 the title and the labels.'),
    draw: {
      question: L('welk team heeft de meeste leden?', 'which team has the most members?'),
      title: L('leden per team', 'members per team'),
      bars: [['judo', 48], ['tennis', 36], ['yoga', 27], ['hockey', 15]],
      names: [L('de vraag', 'the question'), L('de vorm', 'the form'), L('de as', 'the axis'), L('de volgorde', 'the order'), L('de titel en de labels', 'the title and the labels')],
    },
    parts: [
      P('1. De vraag', '1. The question', 'Die komt eerst. Hier: welk team heeft de meeste leden?', 'That comes first. Here: which team has the most members?'),
      P('2. De vorm', '2. The form', 'Die past bij de vraag. Om te vergelijken neem je staven.', 'It suits the question. For comparing you use bars.'),
      P('3 en 4. De as en de volgorde', '3 and 4. The axis and the order', 'Staven beginnen bij nul en gaan van groot naar klein, tenzij de namen een vaste volgorde hebben.', 'Bars start at zero and go from large to small, unless the names have a fixed order.'),
      P('5. De titel en de labels', '5. The title and the labels', 'De titel “leden per team” zegt waar het over gaat. Naam en waarde staan bij de staaf.', 'The title “members per team” says what it is about. Name and value stand by the bar.'),
    ],
    work: L('Wil de sportclub weten of het ledental groeit? Dan verandert de vraag, en daarmee de vorm: een lijn, met de maanden op volgorde.', 'Does the sports club want to know whether membership is growing? Then the question changes, and with it the form: a line, with the months in order.'),
  },

  'perf.dashboards.dense.spark': {
    shape: 'dashspark',
    name: L('Sparkline: een lijntje naast het getal', 'Sparkline: a tiny line beside the number'),
    // Edward Tufte, "Sparkline theory and practice", posted 27 May 2004: "a small intense, simple, word-sized graphic".
    // The chapter in his book Beautiful Evidence came later (2006, after charts.README.md).
    source: 'https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/',
    by: L('Naam en vorm naar Edward Tufte, 2004', 'Name and form after Edward Tufte, 2004'),
    alt: L('Drie teams met hetzelfde cijfer, 86%. Het lijntje van team A stijgt, dat van B daalt en dat van C blijft ongeveer gelijk.', 'Three teams with the same number, 86%. The line of team A rises, that of B falls and that of C stays about level.'),
    draw: {
      who: L('team', 'team'), value: L('cijfer', 'number'), trend: L('sparkline', 'sparkline'),
      rows: [
        { name: 'Team A', shown: '86%', points: [70, 74, 73, 79, 78, 83, 86] },
        { name: 'Team B', shown: '86%', points: [98, 96, 97, 92, 93, 89, 86] },
        { name: 'Team C', shown: '86%', points: [86, 88, 85, 87, 84, 87, 86] },
      ],
      note: L('de richting, niet het niveau', 'the direction, not the level'),
    },
    parts: [
      P('Cijfer', 'Number', 'Dat zegt hoe een team er nu voor staat. Hier is het bij alle drie 86%.', 'It says where a team stands now. Here it is 86% for all three.'),
      P('Sparkline', 'Sparkline', 'Het lijntje laat zien of het cijfer steeg, daalde of ongeveer gelijk bleef.', 'The tiny line shows whether the number rose, fell or stayed about level.'),
      P('Geen as', 'No axis', 'Hoe hoog het vroeger was, lees je niet af. Op een andere schaal lijkt hetzelfde lijntje steiler.', 'You cannot read how high it used to be. On another scale the same line looks steeper.'),
    ],
    work: L('Een bibliotheek heeft een tabel met twintig filialen. Achter elk filiaal staan het aantal uitleningen en een lijntje. Zo zie je snel welk filiaal terugloopt.', 'A library has a table of twenty branches. Behind each branch stand its number of loans and a tiny line. So you quickly see which branch is losing ground.'),
  },

  'perf.dashboards.mislead.period': {
    shape: 'dashperiod',
    name: L('De periode maakt het verhaal', 'The period makes the story'),
    own: true,
    alt: L('Eén lijn die op en neer gaat. Vanaf de piek zie je alleen een daling, vanaf het dal alleen groei.', 'One line that goes up and down. From the peak you see only a fall, from the dip only growth.'),
    draw: {
      values: [50, 53, 48, 52, 68, 62, 57, 49, 44, 33, 40, 46, 51, 49, 52], span: 4,
      all: L('de hele periode', 'the whole period'), peak: L('start op een piek', 'start at a peak'), low: L('start in een dal', 'start in a dip'),
      falls: L('dan zie je een daling', 'you see a fall'), rises: L('dan zie je groei', 'you see growth'),
    },
    parts: [
      P('De hele periode', 'The whole period', 'Het cijfer gaat op en neer en eindigt ongeveer waar het begon.', 'The number goes up and down and ends roughly where it began.'),
      P('Start op een piek', 'Start at a peak', 'Na het hoogste punt is alles lager. De grafiek laat dus een daling zien.', 'After the highest point everything is lower. So the chart shows a fall.'),
      P('Start in een dal', 'Start in a dip', 'Na het laagste punt is alles hoger. De grafiek laat dus groei zien.', 'After the lowest point everything is higher. So the chart shows growth.'),
    ],
    work: L('Een camping laat de boekingen zien vanaf de week van de storm en noemt het sterke groei. In werkelijkheid is het weer net zo druk als vóór de storm.', 'A campsite shows its bookings from the week of the storm and calls it strong growth. In reality it is just as busy again as before the storm.'),
  },

  'perf.dashboards.variance.show': {
    shape: 'dashvary',
    name: L('Afwijking of spreiding?', 'Variance or variation?'),
    own: true,
    alt: L('Een cijfer gaat per maand op en neer binnen een vlak. De laatste maand ligt boven het plan, maar nog binnen dat vlak.', 'A number goes up and down each month within a shaded area. The last month is above plan but still within that area.'),
    draw: {
      values: [27, 33, 24, 30, 35, 26, 32, 29, 34], plan: 29, from: 22, to: 37,
      gap: L('afwijking', 'variance'), planName: L('plan', 'plan'), spread: L('spreiding', 'variation'), time: L('per maand', 'per month'),
    },
    parts: [
      P('Afwijking', 'Variance', 'Dat is het gat tussen werkelijk en plan. De laatste maand ligt 5 boven het plan.', 'That is the gap between actual and plan. The last month is 5 above plan.'),
      P('Spreiding', 'Variation', 'Zoveel gaat het cijfer uit zichzelf op en neer. Dat is de hoogte van het vlak.', 'This is how much the number goes up and down by itself: the height of the shaded area.'),
      P('Allebei tegelijk', 'Both at once', 'Deze afwijking valt binnen de spreiding. Ze kan dus toeval zijn.', 'This variance falls within the variation. So it may simply be chance.'),
    ],
    work: L('Een sporthal gebruikte in maart meer water dan gepland. Dat is een afwijking. In andere maanden schommelde het gebruik net zo veel, dus er hoeft niets aan de hand te zijn.', 'A sports hall used more water in March than planned. That is a variance. In other months the use moved just as much, so there may be nothing wrong.'),
  },

  'perf.dashboards.variance.notonly': {
    shape: 'dashgrey',
    name: L('Als de kleur wegvalt', 'When the colour disappears'),
    own: true,
    alt: L('Kosten en omzet liggen 6 boven plan. In grijs zijn ze gelijk; met een plus en een woord zie je welke slecht is.', 'Costs and sales are 6 above plan. In grey they look alike; with a plus and a word you see which is bad.'),
    draw: {
      amount: 6,
      rows: [L('met kleur', 'with colour'), L('op een grijs scherm', 'on a grey screen'), L('met teken en woord', 'with a sign and a word')],
      kinds: [{ name: L('kosten', 'costs'), verdict: L('slecht', 'bad') }, { name: L('omzet', 'sales'), verdict: L('goed', 'good') }],
    },
    parts: [
      P('Met kleur', 'With colour', 'Kosten en omzet liggen allebei 6 boven plan. Rood betekent hier slecht en groen goed.', 'Costs and sales are both 6 above plan. Red means bad here and green means good.'),
      P('Op een grijs scherm', 'On a grey screen', 'Nu zien de staven er hetzelfde uit. Je weet niet meer welke slecht nieuws is.', 'Now the bars look the same. You no longer know which one is bad news.'),
      P('Met teken en woord', 'With a sign and a word', 'De plus zegt dat beide boven plan liggen. Het woord zegt of dat goed of slecht is.', 'The plus says that both are above plan. The word says whether that is good or bad.'),
    ],
    work: L('De eigenaar van een dierenkliniek ziet rood en groen slecht uit elkaar. Achter de energiekosten staat “+3, slecht”. Zo weet hij toch hoe het ervoor staat.', 'The owner of a vet clinic has trouble telling red from green. Behind the energy costs it says “+3, bad”. So he still knows how things stand.'),
  },

  'perf.dashboards.standard.brand': {
    shape: 'dashhouse',
    name: L('Huisstijl en betekenis uit elkaar', 'Keeping brand style and meaning apart'),
    own: true,
    alt: L('Een rapportpagina: de huisstijl in kop en logo, grijze staven, en rood of groen alleen bij het verschil.', 'A report page: brand style in the header and logo, grey bars, and red or green only at the difference.'),
    draw: {
      head: L('huisstijl in kop en logo', 'brand style in the header and logo'), title: L('omzet per winkel', 'sales per shop'), good: L('goed', 'good'), bad: L('slecht', 'bad'),
      rows: [['A', 60, 66], ['B', 72, 64], ['C', 50, 53]],
      calm: L('cijfers in rustige tinten', 'numbers in calm tones'), colour: L('kleur voor goed of slecht', 'colour for good or bad'),
    },
    parts: [
      P('Kop en logo', 'Header and logo', 'Daar staan de merkkleuren. Zo herkent iedereen het bedrijf.', 'That is where the brand colours go. So everyone recognises the company.'),
      P('Rustige tinten', 'Calm tones', 'De staven met de omzet per winkel zijn grijs: het plan omlijnd, werkelijk gevuld.', 'The bars with the sales per shop are grey: plan outlined, actual filled.'),
      P('Kleur voor goed of slecht', 'Colour for good or bad', 'Groen en rood staan alleen bij het verschil, met een teken en een woord erbij.', 'Green and red appear only at the difference, with a sign and a word.'),
    ],
    work: L('Een zwemschool heeft oranje als merkkleur. Het logo en de kop van het rapport zijn oranje, de staven zijn grijs. De kleur bij een cijfer zegt dan altijd iets over dat cijfer.', 'A swimming school has orange as its brand colour. The logo and header of the report are orange, the bars are grey. Colour at a number then always says something about that number.'),
  },

  'perf.dashboards.standard.phone': {
    shape: 'dashphone',
    name: L('Op de telefoon: wat blijft, wat mag weg', 'On the phone: what stays, what may go'),
    own: true,
    alt: L('Een telefoon met periode, namen, plan, werkelijk en het verschil. Rasterlijnen, versiering, oudere maanden en een tweede grafiek mogen weg.', 'A phone with period, names, plan, actual and the difference. Gridlines, decoration, older months and a second chart may go.'),
    draw: {
      keep: L('wat blijft', 'what stays'), drop: L('wat weg mag', 'what may go'), period: L('kosten van maart', 'costs in March'),
      plan: L('plan', 'plan'), actual: L('werkelijk', 'actual'), verdict: L('slecht', 'bad'),
      gone: [L('rasterlijnen', 'gridlines'), L('versiering', 'decoration'), L('oudere maanden', 'older months'), L('tweede grafiek', 'second chart')],
    },
    parts: [
      P('Wat blijft', 'What stays', 'De periode, de namen, de vaste vorm van plan en werkelijk, en plus of min met een woord.', 'The period, the names, the fixed look of plan and actual, and plus or minus with a word.'),
      P('Wat weg mag', 'What may go', 'Alles wat de lezer niet nodig heeft om te beslissen. Dan is de rest goed te lezen.', 'Everything the reader does not need for the decision. Then the rest is easy to read.'),
      P('Als het niet past', 'When it does not fit', 'Moet er iets weg wat nodig is voor het besluit, gebruik dan een groter scherm.', 'If something needed for the decision has to go, use a larger screen.'),
    ],
    work: L('Een bakker bekijkt onderweg de kosten van maart. Hij ziet het plan, wat hij echt uitgaf en het verschil. De oudere maanden bekijkt hij thuis op de computer.', 'On the road a baker checks his costs in March. He sees the plan, what he really spent and the difference. The older months he checks at home on the computer.'),
  },

  'perf.dashboards.board.red': {
    shape: 'dashask',
    name: L('Een rood week- of maandcijfer', 'A red weekly or monthly number'),
    own: true,
    alt: L('Drie vragen onder elkaar: actiegrens, aantal punten en signaal. Bij ja staat ernaast wat je doet. Onderaan staat het niveau apart.', 'Three questions going down: action line, number of points and signal. At a yes, what to do stands beside it. The level stands apart below.'),
    draw: {
      ask: [L('actiegrens overschreden?', 'action line crossed?'), L('minder dan ongeveer tien punten?', 'fewer than about ten points?'), L('is er een signaal?', 'is there a signal?')],
      end: [L('doe dan wat is afgesproken', 'do what was agreed'), L('te vroeg om te zeggen', 'too early to tell'), L('controleer de telling, zoek dan de oorzaak', 'check the count, then find the cause'), L('deze week geen actie', 'no action this week')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
      level: L('niveau niet goed genoeg, signaal of niet: verbeterproject', 'level not good enough, signal or not: improvement project'),
    },
    parts: [
      P('Actiegrens overschreden?', 'Action line crossed?', 'Doe dan wat is afgesproken. Daar hoef je niet meer over te praten.', 'Then you do what was agreed. There is no need to discuss it again.'),
      P('Minder dan ongeveer tien punten?', 'Fewer than about ten points?', 'Dan kun je nog geen signaal zien. Noteer wie de grafiek regelt en wanneer je weer kijkt.', 'Then you cannot see a signal yet. Note who arranges the chart and when you look again.'),
      P('Is er een signaal?', 'Is there a signal?', 'Zo ja, zoek dan de oorzaak. Zo nee, dan is dit de gewone schommeling.', 'If so, look for the cause. If not, this is normal variation.'),
      P('Is het niveau niet goed genoeg?', 'Is the level not good enough?', 'Dan komt er een verbeterproject, ook als er geen signaal is.', 'Then there will be an improvement project, even without a signal.'),
    ],
    work: L('Een bibliotheek heeft afgesproken: bij meer dan vijftig te late boeken in een week bellen we de leners. Deze week zijn het er 61, dus gaan ze bellen.', 'A library has agreed: with more than fifty late books in a week, we call the borrowers. This week there are 61, so they start calling.'),
  },

  'perf.dashboards.board.leaders': {
    shape: 'dashrows',
    name: L('Vier elementen van lean management', 'Four elements of lean management'),
    // The first edition: Productivity Press, 13 May 2005, part I "Principal Elements of Lean Management", with a chapter
    // each on standard work for leaders, visual controls and the daily accountability process. The publisher's page of the
    // third edition (routledge.com, ISBN 9781482243239) speaks of four principal elements that need to work together; the
    // fourth, leadership discipline, is named in a review (leanbuilder.blogspot.com, August 2007). All opened 29 Dec 2026.
    source: 'https://www.schweitzer-online.de/en/buch/Mann/Creating-Lean-Culture/9781563273223/A28873487/',
    by: L('Naar David Mann, Creating a Lean Culture, 2005', 'After David Mann, Creating a Lean Culture, 2005'),
    alt: L('Een chef met een vaste ronde, een bord dat afwijkingen toont en iemand met een actie. Alle drie staan ze op discipline.', 'A manager with a fixed round, a board that shows what is off and someone with an action. All three stand on discipline.'),
    draw: {
      rows: [
        { sketch: 'round', head: L('leiderstandaardwerk', 'leader standard work'), line: L('de chef heeft een vaste ronde', 'the manager has a fixed round') },
        { sketch: 'board', head: L('visuele sturing', 'visual controls'), line: L('in één oogopslag normaal tegenover afwijkend', 'normal against abnormal at a glance') },
        { sketch: 'action', head: L('dagelijkse verantwoording', 'daily accountability'), line: L('wie een actie heeft, zegt hoe het staat', 'whoever has an action says where it stands') },
      ],
      base: { head: L('discipline', 'discipline'), line: L('de ronde gaat ook door als het druk is', 'the round happens when it is busy too') },
    },
    parts: [
      P('Leiderstandaardwerk', 'Leader standard work', 'De chef heeft een vaste ronde en komt dus geregeld bij het bord.', 'The manager has a fixed round and so comes to the board regularly.'),
      P('Visuele sturing', 'Visual controls', 'Op het bord zie je meteen wat normaal is en wat afwijkt.', 'On the board you see at once what is normal and what is off.'),
      P('Dagelijkse verantwoording', 'Daily accountability', 'Wie een actie op zijn naam heeft, vertelt elke dag hoe het ermee staat.', 'Whoever has an action to their name tells the others every day where it stands.'),
      P('Discipline', 'Discipline', 'Leidinggevenden houden de andere drie vol, ook op drukke dagen.', 'Leaders keep up the other three, on busy days too.'),
    ],
    work: L('In een schoolkeuken hangt een mooi bord, maar niemand vraagt naar de acties. Dan is het alleen behang: de vier elementen hebben elkaar nodig.', 'A school kitchen has a fine board, but nobody asks about the actions. Then it is only wallpaper: the four elements need each other.'),
  },

  'perf.dashboards.alive.three': {
    shape: 'dashrows',
    name: L('Muur, scherm of telefoon', 'Wall, screen or phone'),
    own: true,
    alt: L('Een muurbord met streepjes voor een team op één plek, een scherm met een getal dat vaak verandert, een telefoon voor een team onderweg.', 'A wall board with tally marks for a team in one place, a screen with a fast number, a phone for a team on the road.'),
    draw: {
      rows: [
        { sketch: 'wall', head: L('muurbord', 'wall board'), line: L('team op één plek dat zelf schrijft', 'team in one place that writes for itself') },
        { sketch: 'screen', big: '118', head: L('scherm', 'screen'), line: L('cijfer dat elke minuut verandert', 'number that changes every minute') },
        { sketch: 'phone', head: L('telefoon', 'phone'), line: L('team onderweg', 'team out on the road') },
      ],
    },
    parts: [
      P('Muurbord', 'Wall board', 'Het team komt er elke dag langs en schrijft er zelf op. Zo blijft het hun bord.', 'The team passes it every day and writes on it themselves. That keeps it their board.'),
      P('Scherm', 'Screen', 'Handig voor een cijfer dat elke minuut verandert. Het systeem vult het in, niemand hoeft te schrijven.', 'Handy for a number that changes every minute. The system fills it in, nobody has to write.'),
      P('Telefoon', 'Phone', 'Voor een team onderweg, dat bijna nooit bij een bord of scherm komt.', 'For a team out on the road, who hardly ever pass a board or a screen.'),
    ],
    work: L('Vrijwilligers van een kinderboerderij werken op verschillende dagen. Toch lopen ze allemaal langs de stal en schrijven ze zelf op wat er speelt. Daar past een muurbord.', 'Volunteers at a petting zoo work on different days. Still, all of them pass the stable and write down themselves what is going on. A wall board suits that.'),
  },

  'perf.dashboards.alive.repair': {
    shape: 'dashask',
    name: L('Een dood bord: drie uitwegen', 'A dead board: three ways out'),
    own: true,
    alt: L('Drie stappen naar beneden: beslist niemand er iets mee, dan stoppen; is maar een deel nodig, dan kleiner maken; anders repareren.', 'Three steps down: if nobody decides anything with it, stop; if only a part is needed, shrink; otherwise repair.'),
    draw: {
      ask: [L('niemand beslist er nog iets mee', 'nobody decides anything with it any more'), L('een paar cijfers zijn nodig, de rest niet', 'a few numbers are needed, the rest are not'), L('er mist een vast moment of een eigenaar', 'a fixed moment or an owner is missing')],
      end: [L('stoppen', 'stop'), L('kleiner maken', 'shrink'), L('repareren', 'repair')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
      level: L('het team en zijn teamleider beslissen', 'the team and its team lead decide'),
    },
    parts: [
      P('Stoppen', 'Stop', 'Er hangt geen besluit meer aan het bord. Dan mag het weg.', 'No decision depends on the board any more. Then it can go.'),
      P('Kleiner maken', 'Shrink', 'Houd alleen de cijfers die het team gebruikt. Soms moet je daarna ook nog repareren.', 'Keep only the numbers the team uses. Sometimes you then still have to repair it as well.'),
      P('Repareren', 'Repair', 'Neemt het team het besluit nog wel? Zo ja, spreek weer een vast moment en een eigenaar af.', 'Does the team still take the decision? If yes, agree on a fixed moment and an owner again.'),
    ],
    work: L('Vrijwilligers van een park kozen op maandag bij het bord welk perk eerst aan de beurt was. Het overleg verviel, het kiezen bleef. Met een nieuw vast moment leeft het bord weer.', 'On Mondays, park volunteers chose at the board which flower bed came first. The meeting stopped, the choosing did not. With a new fixed moment the board comes back to life.'),
  },

  'perf.dashboards.story.cannot': {
    shape: 'dashpage',
    name: L('Eén pagina voor de directie', 'One page for senior management'),
    own: true,
    alt: L('Een pagina met de boodschap als titel, één grafiek, wat het beeld verandert en de vraag. Eronder wat de grafiek niet kan dragen.', 'A page with the message as title, one chart, what changes the picture and the question. Below it what the chart cannot carry.'),
    draw: {
      values: [32, 38, 36, 46, 52, 58], target: 66,
      title: L('de boodschap als titel', 'the message as the title'), chart: L('periode, eenheid en doel', 'period, unit and target'),
      change: L('wat het beeld zou veranderen', 'what would change the picture'), ask: L('een besluit, hulp, of alleen dat ze het weet', 'a decision, help or only that they know'),
      limit: L('wat je grafiek niet kan dragen', 'what your chart cannot carry'),
    },
    parts: [
      P('De boodschap als titel', 'The message as the title', 'Zet erboven wat de directie moet onthouden.', 'Put on top what senior management should remember.'),
      P('Grafiek', 'Chart', 'Eén grafiek laat die boodschap zien, met periode, eenheid en doel erbij.', 'One chart shows that message, with its period, unit and target.'),
      P('Wat het beeld verandert', 'What changes the picture', 'Laat je iets belangrijks weg, noem het dan in één zin.', 'If you leave out something important, mention it in one sentence.'),
      P('Je vraag', 'Your question', 'Zeg of je een besluit wilt, hulp, of alleen dat de directie het weet.', 'Say whether you want a decision, help or only that they know.'),
      P('Wat de grafiek niet kan', 'What the chart cannot do', 'Zeg dat zelf, voordat een directeur er te veel in leest.', 'Say that yourself, before a director reads too much into it.'),
    ],
    work: L('Een gemeente schrijft: “Wachttijd aan de balie van 12 naar 8 minuten”. Daaronder staan de lijn, een zin over de drukke maandagen en de vraag om een extra loket.', 'A town hall writes: “Waiting time at the desk from 12 to 8 minutes”. Below it are the line, a sentence on busy Mondays and the request for an extra desk.'),
  },
};

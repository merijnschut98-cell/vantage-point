// Model cards of perf.dashboards (B4, dashboards and visual management): the picture that belongs to a model a lesson
// explains (src/ui/modelcard.js). Loaded with the lesson. source: the page for the form and the maker, opened on
// 29 December 2026, not shown in the app. The numbers and names in the drawings are ours (src/ui/modeldash.js).
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'perf.dashboards.decide.uses': {
    shape: 'blocks',
    name: L('Drie manieren om cijfers te gebruiken', 'Three ways to use numbers'),
    own: true,
    alt: L('Cijfers gebruik je op drie manieren: kijken of het loopt, uitzoeken waarom en opzoeken hoe één ding ervoor staat.', 'You use numbers in three ways: watching how it goes, finding out why and looking up where one thing stands.'),
    draw: {
      note: L('mensen gebruiken cijfers', 'people use numbers'), top: L('drie manieren', 'three ways'),
      points: [L('kijken', 'watching'), L('uitzoeken', 'finding out'), L('opzoeken', 'looking up')],
      under: [L('loopt het zoals bedoeld?', 'is it going as intended?'), L('waarom loopt het zo?', 'why is it going this way?'), L('hoe staat het met dit ene ding?', 'where does this one thing stand?')],
    },
    parts: [
      P('Kijken', 'Watching', 'Kort en op een vast moment zie je of het loopt. Hiervoor is een dashboard vooral.', 'Briefly, at a set moment, you see how it goes. This is mainly what a dashboard is for.'),
      P('Uitzoeken', 'Finding out', 'Je klikt door of vraagt meer gegevens, over één vraag tegelijk.', 'You click through or ask for more data, about one question at a time.'),
      P('Opzoeken', 'Looking up', 'Je wilt één ding weten en pakt daar een lijst of tabel bij.', 'You want to know about one thing and use a list or a table.'),
    ],
    work: L('Een hotel ziet om negen uur hoeveel kamers klaar zijn: dat is kijken. Waarom de derde verdieping achterloopt is uitzoeken. Of kamer 12 klaar is, is opzoeken.', 'A hotel sees at nine how many rooms are ready: that is watching. Why the third floor lags is finding out. Whether room 12 is ready is looking up.'),
  },

  'perf.dashboards.layers.down': {
    shape: 'steps',
    name: L('De weg naar beneden', 'The way down'),
    own: true,
    alt: L('Van het eerste scherm via de volgende vraag naar een klik dieper, waar het antwoord staat.', 'From the first screen, by way of the next question, to a click deeper, where the answer is.'),
    draw: {
      steps: [
        { label: L('eerste scherm', 'first screen'), ask: L('als dit afwijkt', 'if this is off') },
        { label: L('volgende vraag', 'next question'), ask: L('wat wil je dan weten?', 'what do you want to know?') },
        { label: L('klik dieper', 'click deeper'), ask: L('per lijn, per week, de redenen', 'per line, per week, the reasons') },
      ],
    },
    parts: [
      P('Eerste scherm', 'First screen', 'Hier zie je dat een cijfer afwijkt, zonder te hoeven klikken.', 'Here you see that a number is off, without having to click.'),
      P('Volgende vraag', 'Next question', 'Schrijf vooraf bij elk cijfer op wat de lezer dan wil weten.', 'Write down beforehand, for each number, what the reader wants to know then.'),
      P('Klik dieper', 'Click deeper', 'Daar staat wat die vraag beantwoordt. Zo ontwerp je een weg en geen stapel schermen.', 'What answers that question is there. That way you design a path, not a pile of screens.'),
    ],
    work: L('Een zwembad ziet dat er vandaag te weinig toezicht is. De volgende vraag is wanneer, dus een klik dieper staat het rooster per uur.', 'A swimming pool sees that there are too few lifeguards today. The next question is when, so a click deeper shows the roster per hour.'),
  },

  'perf.dashboards.owner.not': {
    shape: 'lenses',
    name: L('Wat een nieuw scherm niet oplost', 'What a new screen does not fix'),
    own: true,
    alt: L('Vier redenen waarom er niets gebeurt: niet mogen ingrijpen, geen capaciteit, geen overleg en niet durven zeggen.', 'Four reasons why nothing happens: not allowed to step in, no capacity, no meeting and not daring to say it.'),
    draw: {
      four: [
        { head: L('ingrijpen', 'step in'), ask: L('mensen mogen niet ingrijpen', 'people are not allowed to step in'), who: '' },
        { head: L('capaciteit', 'capacity'), ask: L('er is geen capaciteit', 'there is no capacity'), who: '' },
        { head: L('overleg', 'meeting'), ask: L('geen overleg waarin het besluit valt', 'no meeting where the decision falls'), who: '' },
        { head: L('zeggen', 'say it'), ask: L('niemand durft het te zeggen', 'nobody dares to say it'), who: '' },
      ],
      note: L('een nieuw scherm lost dat niet op', 'a new screen does not fix that'),
    },
    parts: [
      P('Ingrijpen', 'Step in', 'De lezer ziet het probleem, maar iemand anders gaat erover.', 'The reader sees the problem, but someone else decides about it.'),
      P('Capaciteit', 'Capacity', 'Iedereen weet wat er moet gebeuren, maar niemand heeft er tijd of mensen voor.', 'Everyone knows what has to happen, but nobody has the time or the people for it.'),
      P('Overleg', 'Meeting', 'Er is geen moment waarop iemand met deze cijfers een besluit neemt.', 'There is no moment at which someone takes a decision on these numbers.'),
      P('Zeggen', 'Say it', 'Het slechte nieuws staat er, maar niemand spreekt het uit.', 'The bad news is there, but nobody says it out loud.'),
    ],
    work: L('In een restaurant weet iedereen dat de wachttijd oploopt, maar er staat elke avond één kok te weinig. Een scherm maakt dat alleen beter zichtbaar.', 'In a restaurant everyone knows that the waiting time grows, but every evening there is one cook too few. A screen only makes that easier to see.'),
  },

  'perf.dashboards.question.number': {
    shape: 'dashchoose',
    name: L('Eerst de vraag, dan de vorm', 'First the question, then the form'),
    own: true,
    alt: L('Vier vragen met hun vorm: lijndiagram voor verloop, staafdiagram om te vergelijken, tabel om op te zoeken en één groot cijfer.', 'Four questions with their form: line chart for movement, bar chart for comparing, table for looking up and one large number.'),
    draw: {
      rows: [
        { ask: L('hoe beweegt het?', 'how does it move?'), form: L('lijndiagram', 'line chart') },
        { ask: L('welke is groter?', 'which is bigger?'), form: L('staafdiagram', 'bar chart') },
        { ask: L('wat staat er precies?', 'what exactly is it?'), form: L('tabel', 'table') },
        { ask: L('hoe staat het nu?', 'where are we now?'), form: L('één groot cijfer', 'one large number') },
      ],
    },
    parts: [
      P('Hoe beweegt het?', 'How does it move?', 'Een lijndiagram toont omhoog, omlaag of vlak, met eerder links en later rechts.', 'A line chart shows up, down or flat, with earlier on the left and later on the right.'),
      P('Welke is groter?', 'Which is bigger?', 'Een staafdiagram laat dat zien: de langste staaf is de grootste.', 'A bar chart shows it: the longest bar is the biggest.'),
      P('Wat staat er precies?', 'What exactly is it?', 'In een tabel zoek je de exacte waarde op. Een patroon zie je er slecht in.', 'In a table you look up the exact value. A pattern is hard to see in it.'),
      P('Hoe staat het nu?', 'Where are we now?', 'Eén groot cijfer, met iets ernaast om mee te vergelijken.', 'One large number, with something beside it to compare with.'),
    ],
    work: L('Een bibliotheek wil weten of het aantal uitleningen dit jaar daalt. Dat vraagt een lijn. Welk filiaal de meeste uitleent, vraagt staven.', 'A library wants to know whether loans are falling this year. That calls for a line. Which branch lends the most calls for bars.'),
  },

  'perf.dashboards.clean.eye': {
    shape: 'dashcues',
    name: L('Wat het oog goed kan vergelijken', 'What the eye compares well'),
    // Cleveland and McGill, "An experiment in graphical perception", Int. J. Man-Machine Studies 25, 1986:
    // position first, then length, then angle and slope, area last.
    source: 'https://vis.arc.vt.edu/%7Enpolys/projects/safas/science.pdf',
    by: L('Naar William Cleveland en Robert McGill, 1986', 'After William Cleveland and Robert McGill, 1986'),
    alt: L('Twee waarden op vier manieren, van makkelijk naar lastig te vergelijken: plaats, lengte, hoek en oppervlak.', 'Two values in four ways, from easy to hard to compare: position, length, angle and area.'),
    draw: {
      values: [30, 36], easy: L('makkelijkst', 'easiest'), hard: L('lastigst', 'hardest'),
      names: [L('plaats', 'position'), L('lengte', 'length'), L('hoek', 'angle'), L('oppervlak', 'area')],
    },
    parts: [
      P('Plaats', 'Position', 'Punten op één gedeelde as zijn het makkelijkst: die vergelijk je het nauwkeurigst.', 'Points on one shared axis are easiest: you compare them most accurately.'),
      P('Lengte', 'Length', 'Staven die op dezelfde lijn beginnen doen het ook goed.', 'Bars that start on the same line also do well.'),
      P('Hoek', 'Angle', 'Bij taartpunten schat je een klein verschil al slechter in.', 'With pie slices you already judge a small difference less well.'),
      P('Oppervlak', 'Area', 'Cirkels van verschillende grootte zijn het lastigst om te vergelijken.', 'Circles of different sizes are the hardest to compare.'),
    ],
    work: L('Een tuincentrum wil zien welke van twee kassa’s iets meer klanten helpt. Twee staven vanaf nul maken dat duidelijker dan twee cirkels.', 'A garden centre wants to see which of two tills serves slightly more customers. Two bars from zero make that clearer than two circles.'),
  },

  'perf.dashboards.clean.five': {
    shape: 'steps',
    name: L('Vijf keuzes voor een grafiek', 'Five choices for a chart'),
    own: true,
    alt: L('Vijf keuzes op volgorde: de vraag, de vorm, de as, de volgorde van de staven en de titel met labels.', 'Five choices in order: the question, the form, the axis, the order of the bars and the title with labels.'),
    draw: {
      steps: [
        { label: L('de vraag', 'question'), ask: L('wat de grafiek moet beantwoorden', 'what the chart has to answer') },
        { label: L('de vorm', 'form'), ask: L('welke vorm daarbij past', 'which form suits that') },
        { label: L('de as', 'axis'), ask: L('waar begint hij', 'where does it start') },
        { label: L('de volgorde', 'order'), ask: L('van groot naar klein', 'from large to small') },
        { label: L('titel en labels', 'title and labels'), ask: L('waar het over gaat', 'what it is about') },
      ],
    },
    parts: [
      P('De vraag en de vorm', 'Question and form', 'Kies eerst wat de grafiek moet beantwoorden, dan welke vorm daarbij past.', 'First choose what the chart has to answer, then which form suits that.'),
      P('De as en de volgorde', 'Axis and order', 'Staven beginnen bij nul en gaan van groot naar klein, tenzij de namen een vaste volgorde hebben.', 'Bars start at zero and go from large to small, unless the names have a fixed order.'),
      P('Titel en labels', 'Title and labels', 'De titel zegt waar het over gaat. Naam en waarde staan bij de staaf.', 'The title says what it is about. Name and value stand by the bar.'),
    ],
    work: L('Een sportclub heeft een onduidelijke grafiek over het aantal leden per team. Loop de vijf keuzes langs en verbeter de eerste die niet klopt.', 'A sports club has an unclear chart of members per team. Walk through the five choices and fix the first one that is wrong.'),
  },

  'perf.dashboards.dense.spark': {
    shape: 'dashspark',
    name: L('Sparkline: een lijntje naast het getal', 'Sparkline: a tiny line beside the number'),
    // Edward Tufte, "Sparkline theory and practice", posted 27 May 2004: "a small intense, simple, word-sized graphic".
    source: 'https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/',
    by: L('Naam en vorm naar Edward Tufte, 2004', 'Name and form after Edward Tufte, 2004'),
    alt: L('Een tabel met drie teams, elk met een getal en daarnaast een lijntje zonder as dat de richting laat zien.', 'A table with three teams, each with a number and beside it a tiny line without an axis that shows the direction.'),
    draw: {
      who: L('team', 'team'), value: L('cijfer', 'number'), trend: L('sparkline', 'sparkline'),
      rows: [
        { name: 'Team A', shown: '86%', points: [70, 74, 73, 79, 78, 83, 86] },
        { name: 'Team B', shown: '86%', points: [95, 93, 94, 90, 91, 88, 86] },
        { name: 'Team C', shown: '86%', points: [86, 89, 84, 88, 83, 87, 86] },
      ],
      note: L('de richting, niet het niveau', 'the direction, not the level'),
    },
    parts: [
      P('Cijfer', 'Number', 'Het getal zegt hoe hoog het nu staat. Hier is dat bij alle drie gelijk.', 'The number says how high it is now. Here it is the same for all three.'),
      P('Sparkline', 'Sparkline', 'Het lijntje laat de richting zien, niet het niveau: omhoog, omlaag of heen en weer.', 'The tiny line shows the direction, not the level: up, down or to and fro.'),
      P('Geen as', 'No axis', 'Hoe steil het lijntje oogt, hangt af van de schaal. Lees er geen hoogte uit af.', 'How steep the line looks depends on the scale. Do not read a height from it.'),
    ],
    work: L('In een mail over de bezoekers van een museum staat na het weekcijfer een lijntje. Je ziet meteen of het oploopt, zonder extra grafiek.', 'In a mail about visitors to a museum a tiny line follows the weekly figure. You see at once whether it is rising, without an extra chart.'),
  },

  'perf.dashboards.mislead.period': {
    shape: 'dashperiod',
    name: L('De periode maakt het verhaal', 'The period makes the story'),
    own: true,
    alt: L('Eén lijn die op en neer gaat. Vanaf de piek gezien lijkt hij te dalen, vanaf het dal lijkt hij te groeien.', 'One line that goes up and down. Seen from the peak it seems to fall, from the dip it seems to grow.'),
    draw: {
      values: [50, 53, 48, 52, 68, 62, 57, 49, 44, 33, 40, 46, 51, 49, 52], span: 4,
      all: L('de hele periode', 'the whole period'), peak: L('start op een piek', 'start at a peak'), low: L('start in een dal', 'start in a dip'),
      falls: L('je ziet een daling', 'you see a fall'), rises: L('je ziet groei', 'you see growth'),
    },
    parts: [
      P('De hele periode', 'The whole period', 'Het cijfer gaat op en neer en staat aan het eind ongeveer waar het begon.', 'The number goes up and down and ends roughly where it began.'),
      P('Start op een piek', 'Start at a peak', 'Alles na de uitschieter is lager, dus je ziet een daling.', 'Everything after the high point is lower, so you see a fall.'),
      P('Start in een dal', 'Start in a dip', 'Na het laagste punt komt herstel, dus je ziet groei.', 'After the lowest point comes recovery, so you see growth.'),
    ],
    work: L('Een camping laat de boekingen zien vanaf de stormweek en noemt het sterke groei. Vraag naar de weken daarvoor, dan weet je wat er echt gebeurde.', 'A campsite shows bookings from the week of the storm and calls it strong growth. Ask for the weeks before it, and you know what really happened.'),
  },

  'perf.dashboards.variance.show': {
    shape: 'dashvary',
    name: L('Afwijking of spreiding?', 'Variance or variation?'),
    own: true,
    alt: L('Een cijfer beweegt per maand binnen een band. De laatste maand ligt boven het plan, maar nog binnen de spreiding.', 'A number moves month by month within a band. The last month is above plan but still within the variation.'),
    draw: {
      values: [27, 33, 24, 30, 35, 26, 32, 29, 34], plan: 29, from: 22, to: 37,
      gap: L('afwijking', 'variance'), planName: L('plan', 'plan'), spread: L('spreiding', 'variation'), note: L('zoveel beweegt het uit zichzelf', 'this much it moves by itself'),
    },
    parts: [
      P('Afwijking', 'Variance', 'Het gat tussen werkelijk en plan, hier in de laatste maand.', 'The gap between actual and plan, here in the last month.'),
      P('Spreiding', 'Variation', 'De band laat zien: zoveel beweegt het uit zichzelf, van maand tot maand.', 'The band shows it: this much it moves by itself, from month to month.'),
      P('Samen', 'Together', 'Een afwijking die binnen de spreiding valt, kan gewoon toeval zijn.', 'A variance that falls within the variation can simply be chance.'),
    ],
    work: L('Het waterverbruik van een sporthal ligt in maart boven het plan. Andere maanden schommelde het net zo veel, dus kijk eerst daarnaar.', 'The water use of a sports hall is above plan in March. Other months moved just as much, so look at that first.'),
  },

  'perf.dashboards.variance.notonly': {
    shape: 'dashgrey',
    name: L('Als de kleur wegvalt', 'When the colour disappears'),
    own: true,
    alt: L('Kosten en omzet liggen 6 boven plan. In grijs zijn ze gelijk; met plus en het woord zie je welke slecht is.', 'Costs and sales are 6 above plan. In grey they look alike; with a plus and the word you see which is bad.'),
    draw: {
      amount: 6,
      rows: [L('met kleur', 'with colour'), L('op een grijs scherm', 'on a grey screen'), L('grijs, met teken en woord', 'grey, with sign and word')],
      kinds: [{ name: L('kosten', 'costs'), verdict: L('slecht', 'bad') }, { name: L('omzet', 'sales'), verdict: L('goed', 'good') }],
    },
    parts: [
      P('Met kleur', 'With colour', 'Rood en groen vertellen het oordeel, maar niet iedereen ziet dat verschil.', 'Red and green give the verdict, but not everyone can see that difference.'),
      P('Op een grijs scherm', 'On a grey screen', 'Beide staven zien er nu hetzelfde uit: je weet niet welke slecht is.', 'Both bars now look the same: you do not know which one is bad.'),
      P('Teken en woord', 'Sign and word', 'Grijs, met teken en woord, werkt wel: het teken geeft de richting en het woord het oordeel.', 'Grey, with sign and word, does work: the sign gives the direction and the word the verdict.'),
    ],
    work: L('Een theater print het overzicht zwart-wit voor het bestuur. Achter elk verschil staat daarom goed of slecht.', 'A theatre prints the overview in black and white for its committee. So each difference is followed by good or bad.'),
  },

  'perf.dashboards.standard.brand': {
    shape: 'dashhouse',
    name: L('Huisstijl en betekenis uit elkaar', 'Keeping house style and meaning apart'),
    own: true,
    alt: L('Een rapportpagina: huisstijl in kop en logo, rustige staven en alleen bij het verschil kleur met goed of slecht.', 'A report page: house style in header and logo, calm bars and colour with good or bad only at the variance.'),
    draw: {
      head: L('kop en logo', 'header and logo'), good: L('goed', 'good'), bad: L('slecht', 'bad'),
      rows: [['A', 60, 66], ['B', 72, 64], ['C', 50, 53]],
      brand: L('hier woont de huisstijl', 'the house style lives here'), calm: L('cijfers in rustige tinten', 'numbers in calm tones'), colour: L('kleur voor goed of slecht', 'colour for good or bad'),
    },
    parts: [
      P('Kop en logo', 'Header and logo', 'Hier woont de huisstijl. Zo blijft het rapport herkenbaar van het bedrijf.', 'The house style lives here. The report still looks like the company’s own.'),
      P('Rustige tinten', 'Calm tones', 'Plan is omlijnd en werkelijk gevuld, als cijfers in rustige tinten zonder merkkleur.', 'Plan is outlined and actual filled, with the numbers in calm tones and no brand colour.'),
      P('Kleur voor goed of slecht', 'Colour for good or bad', 'Alleen bij het verschil, en altijd met een teken en een woord erbij.', 'Only at the variance, and always with a sign and a word.'),
    ],
    work: L('Een supermarktketen met een groene huisstijl zet groen in de kop. De staven blijven grijs, want groen betekent in het rapport al goed.', 'A supermarket chain with a green house style puts green in the header. The bars stay grey, because green already means good in the report.'),
  },

  'perf.dashboards.standard.phone': {
    shape: 'dashphone',
    name: L('Op de telefoon: wat blijft, wat mag weg', 'On the phone: what stays, what may go'),
    own: true,
    alt: L('Een telefoon met periode, namen, plan en werkelijk en het verschil. Rasterlijnen, versiering, oude maanden en tweede grafiek mogen weg.', 'A phone with period, names, plan and actual and the variance. Gridlines, decoration, older months and a second chart may go.'),
    draw: {
      keep: L('wat blijft', 'what stays'), drop: L('wat weg mag', 'what may go'), period: L('kosten van maart', 'costs in March'),
      plan: L('plan', 'plan'), actual: L('werkelijk', 'actual'), verdict: L('slecht', 'bad'),
      gone: [L('rasterlijnen', 'gridlines'), L('versiering', 'decoration'), L('oudere maanden', 'older months'), L('tweede grafiek', 'second chart')],
    },
    parts: [
      P('Wat blijft', 'What stays', 'De vaste vorm van elke soort, de namen, de periode en plus of min met een woord.', 'The fixed look of each kind, the names, the period and plus or minus with a word.'),
      P('Wat weg mag', 'What may go', 'Alles waarop de lezer niet beslist. Daarmee wint hij ruimte voor wat wel telt.', 'Everything the reader does not decide on. That frees room for what does count.'),
      P('Als het niet past', 'When it does not fit', 'Moet er iets weg wat nodig is, dan hoort dat scherm niet op de telefoon.', 'If something that is needed has to go, that screen does not belong on the phone.'),
    ],
    work: L('Een bakker bekijkt onderweg de kosten van maart van zijn winkel. Plan, werkelijk en het verschil staan erbij, de oude maanden laat hij op de computer.', 'On the way, a baker checks his shop’s costs in March. Plan, actual and variance are there; the older months stay on the computer.'),
  },

  'perf.dashboards.board.red': {
    shape: 'dashreact',
    name: L('Een rood week- of maandcijfer', 'A red weekly or monthly number'),
    own: true,
    alt: L('Drie vragen onder elkaar: actiegrens overschreden, genoeg punten, een signaal. Daaronder: is het niveau niet goed genoeg.', 'Three questions one below the other: action line crossed, enough points, a signal. Below them: is the level not good enough.'),
    draw: {
      ask: [L('actiegrens overschreden?', 'action line crossed?'), L('genoeg punten?', 'enough points?'), L('is er een signaal?', 'is there a signal?')],
      end: [L('doe wat is afgesproken', 'do what was agreed'), L('nog te vroeg om te zeggen', 'too early to tell'), L('controleer de telling, zoek dan de oorzaak', 'check the count, then find the cause'), L('deze week geen actie', 'no action this week')],
      yes: L('ja', 'yes'), no: L('nee', 'no'),
      level: L('niveau niet goed genoeg, signaal of niet: verbeterproject', 'level not good enough, signal or not: improvement project'),
    },
    parts: [
      P('Actiegrens', 'Action line', 'Actiegrens overschreden? Dan hoef je niet te twijfelen: doe wat is afgesproken.', 'Action line crossed? Then there is no doubt: do what was agreed.'),
      P('Genoeg punten', 'Enough points', 'Genoeg punten? Zijn het er minder dan tien, noteer wie de grafiek regelt en wanneer je kijkt.', 'Enough points? With fewer than ten, note who arranges the chart and when you look.'),
      P('Signaal', 'Signal', 'Met een signaal controleer je de telling en zoek je de oorzaak. Anders noteer je geen actie.', 'With a signal, check the count and find the cause. Otherwise note no action.'),
      P('Niveau', 'Level', 'Is het steeds niet goed genoeg, dan komt er een verbeterproject, signaal of niet.', 'If it keeps being not good enough, there is an improvement project, signal or not.'),
    ],
    work: L('Te laat ingeleverde boeken staan in een bibliotheek in het rood. De actiegrens is niet overschreden en er zijn pas zes maanden gemeten: nog te vroeg om te zeggen.', 'Late library books are in the red. The action line has not been crossed and only six months have been measured: too early to tell.'),
  },

  'perf.dashboards.board.leaders': {
    shape: 'lenses',
    name: L('Vier elementen van lean management', 'Four elements of lean management'),
    // The four principal elements as listed from Mann's book (lean blog, August 2007).
    source: 'https://leanbuilder.blogspot.com/2007/08/',
    by: L('Naar David Mann, Creating a Lean Culture', 'After David Mann, Creating a Lean Culture'),
    alt: L('Vier vakken: leiderstandaardwerk, visuele sturing, dagelijkse verantwoording en discipline van leidinggevenden.', 'Four boxes: leader standard work, visual controls, daily accountability and leadership discipline.'),
    draw: {
      four: [
        { head: L('leider-standaardwerk', 'leader standard work'), ask: L('de chef heeft een vaste ronde', 'the manager has a fixed round'), who: '' },
        { head: L('visuele sturing', 'visual controls'), ask: L('in één oogopslag normaal tegenover afwijkend', 'normal against abnormal at a glance'), who: '' },
        { head: L('dagelijkse verantwoording', 'daily accountability'), ask: L('wie een actie heeft, zegt hoe het staat', 'whoever has an action says where it stands'), who: '' },
        { head: L('discipline', 'discipline'), ask: L('de ronde gaat ook door als het druk is', 'the round happens when it is busy too'), who: '' },
      ],
      note: L('het bord is visuele sturing', 'the board is a visual control'),
    },
    parts: [
      P('Leider-standaardwerk', 'Leader standard work', 'De chef heeft een vaste ronde, zodat hij op vaste tijden komt kijken.', 'The manager has a fixed round, so that he comes to look at set times.'),
      P('Visuele sturing', 'Visual controls', 'Het bord en andere signalen tonen normaal tegenover afwijkend.', 'The board and other signs show normal against abnormal.'),
      P('Dagelijkse verantwoording', 'Daily accountability', 'Acties krijgen een naam, en die persoon zegt elke dag hoe het staat.', 'Actions get a name, and that person says each day where it stands.'),
      P('Discipline', 'Discipline', 'Leidinggevenden houden vol, ook als het druk is. Anders wordt het bord behang.', 'Leaders keep it up when busy. Otherwise the board becomes wallpaper.'),
    ],
    work: L('In een schoolkeuken staan acties zonder naam op het bord. Dan ontbreekt de dagelijkse verantwoording.', 'In a school kitchen the actions on the board have no names. Daily accountability is missing.'),
  },

  'perf.dashboards.alive.three': {
    shape: 'blocks',
    name: L('Muur, scherm of telefoon', 'Wall, screen or phone'),
    own: true,
    alt: L('Drie vragen leiden naar drie vormen: een muurbord voor een team op één plek, een scherm voor snelle cijfers, de telefoon onderweg.', 'Three questions lead to three forms: a wall board for a team in one place, a screen for fast numbers, the phone on the road.'),
    draw: {
      note: L('stel eerst drie vragen', 'ask three questions first'), top: L('muur, scherm of telefoon?', 'wall, screen or phone?'),
      points: [L('muurbord', 'wall board'), L('scherm', 'screen'), L('telefoon', 'phone')],
      under: [L('team op één plek dat zelf schrijft', 'team in one place that writes for itself'), L('cijfer dat elke minuut verandert', 'a number that changes every minute'), L('team onderweg', 'a team out on the road')],
    },
    parts: [
      P('Muurbord', 'Wall board', 'Het team staat er samen voor en schrijft zelf. Dat geeft eigenaarschap.', 'The team stands before it together and writes on it. That gives ownership.'),
      P('Scherm', 'Screen', 'Voor een cijfer dat elke minuut verandert: actueel uit het systeem, niemand hoeft te schrijven.', 'For a number that changes every minute: current from the system, nobody has to write.'),
      P('Telefoon', 'Phone', 'Voor een team onderweg: hij gaat overal mee. Spreek af wanneer jullie samen kijken.', 'For a team out on the road: it goes everywhere. Agree when you look together.'),
    ],
    work: L('Op een kinderboerderij werken vrijwilligers op verschillende dagen en schrijven ze zelf op wat er speelt. Allemaal lopen ze langs de stal, dus daar hangt het bord.', 'At a petting zoo, volunteers work on different days and write down themselves what is going on. All of them pass the stable, so the board hangs there.'),
  },

  'perf.dashboards.alive.repair': {
    shape: 'blocks',
    name: L('Een dood bord: drie uitwegen', 'A dead board: three ways out'),
    own: true,
    alt: L('Drie uitwegen voor een dood bord: repareren, kleiner maken of stoppen.', 'Three ways out for a dead board: repair, shrink or stop.'),
    draw: {
      note: L('drie uitwegen', 'three ways out'), top: L('dood bord', 'dead board'),
      points: [L('repareren', 'repair'), L('kleiner maken', 'shrink'), L('stoppen', 'stop')],
      under: [L('er mist een vast moment of een eigenaar', 'a fixed moment or an owner is missing'), L('een paar cijfers zijn nodig, de rest niet', 'a few numbers are needed, the rest are not'), L('niemand beslist er nog iets mee', 'nobody decides anything with it any more')],
    },
    parts: [
      P('Repareren', 'Repair', 'Het besluit bestaat nog. Spreek weer een moment en een eigenaar af.', 'The decision still exists. Agree a moment and an owner again.'),
      P('Kleiner maken', 'Shrink', 'Houd de cijfers die het team gebruikt en haal de andere weg.', 'Keep the numbers the team uses and take the others away.'),
      P('Stoppen', 'Stop', 'Zonder besluit heeft het bord geen werk meer. Het team en de teamleider kiezen.', 'Without a decision the board has no job left. The team and its lead choose.'),
    ],
    work: L('Het bord van een fietsenwinkel over de verbouwing wordt niet meer bijgewerkt. De verbouwing is klaar, dus niemand beslist er nog iets mee.', 'A bike shop’s board about its refurbishment is no longer kept up. The work is finished, so nobody decides anything with it any more.'),
  },

  'perf.dashboards.story.cannot': {
    shape: 'dashpage',
    name: L('Eén pagina voor de directie', 'One page for senior management'),
    own: true,
    alt: L('Een pagina met de boodschap als titel, één grafiek, wat het beeld verandert en de vraag. Daaronder wat de grafiek niet kan dragen.', 'A page with the message as title, one chart, what changes the picture and the question. Below it what the chart cannot carry.'),
    draw: {
      values: [32, 38, 36, 46, 52, 58], target: 66,
      title: L('de boodschap als titel', 'the message as the title'), chart: L('grafiek met periode, eenheid en doel', 'chart with period, unit and target'),
      change: L('wat het beeld zou veranderen', 'what would change the picture'), ask: L('besluit, hulp of alleen aandacht', 'a decision, help or only that they know'),
      limit: L('wat je grafiek niet kan dragen', 'what your chart cannot carry'),
    },
    parts: [
      P('Titel', 'Title', 'Bovenaan staat de boodschap als titel: wat de directie moet onthouden.', 'On top the message as the title: what senior management should remember.'),
      P('Grafiek', 'Chart', 'Eén grafiek met periode, eenheid en doel laat die titel zien.', 'One chart with period, unit and target shows that title.'),
      P('Wat verandert', 'What changes it', 'Laat je iets weg wat het beeld zou veranderen, noem het dan toch.', 'If you leave out something that would change the picture, mention it anyway.'),
      P('Je vraag', 'Your ask', 'Zeg of je een besluit, hulp of alleen aandacht vraagt.', 'Say whether you ask for a decision, help or only that they know.'),
    ],
    work: L('Titel: “Wachttijd aan de balie van 12 naar 8 minuten”. Daaronder de lijn, de zin dat maandag achterblijft en de vraag of je door mag gaan.', 'Title: “Waiting time at the desk from 12 to 8 minutes”. Below it the line, a sentence that Mondays lag and the request to carry on.'),
  },
};

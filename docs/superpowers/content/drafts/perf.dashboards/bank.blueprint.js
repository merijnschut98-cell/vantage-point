// Blueprint perf.dashboards, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.dashboards',
  topics: {
    decisions: {
      1: L(
        ['Zeggen welk besluit een scherm of grafiek dient: wie beslist wat, in welk overleg, op welk cijfer.'],
        ['Say which decision a screen or chart serves: who decides what, in which meeting, on which number.'],
        ['Alles wat gemeten wordt, hoort op het dashboard', 'Eén zin kan alle besluiten tegelijk dragen', 'Een cijfer dat in de buurt komt van het besluit is genoeg'],
        ['Everything that is measured belongs on the dashboard', 'One sentence can carry all decisions at once', 'A number that is close to the decision is enough'],
      ),
      2: L(
        ['Van wens naar getoetste schets komen: vragen opschonen, per vraag een cijfer met iets ernaast, en weten wanneer je mag laten bouwen.'],
        ['Get from a wish to a tested sketch: tidy up the questions, give each a number with something beside it, and know when to have it built.'],
        ['Neem de cijfers die het makkelijkst te halen zijn', 'Meer schermen lost te veel vragen op', 'Na de schets komt altijd nog een ronde uitleg'],
        ['Take the numbers that are easiest to get', 'More screens solve too many questions', 'After the sketch there is always a round of explaining'],
      ),
      3: L(
        ['Beslissen wat op het eerste scherm, een klik dieper, in een melding of in een rapport hoort, en hoe vers het moet zijn.'],
        ['Decide what goes on the first screen, a click deeper, in an alert or in a report, and how fresh it must be.'],
        ['Een rustiger scherm is vanzelf beter', 'Vaker verversen is altijd beter', 'Wat belangrijk is, moet een melding zijn'],
        ['A calmer screen is better by itself', 'Refreshing more often is always better', 'What matters must be an alert'],
      ),
      4: L(
        ['Wegen wie er zichtbaar wordt en wie het dashboard na jou verzorgt, en wat je niet zelf beslist.'],
        ['Weigh who becomes visible and who looks after the dashboard after you, and what you do not decide yourself.'],
        ['Als controleren niet het doel is, spelen de regels niet', 'Een uitleg op papier vervangt een eigenaar', 'Een eigenaar meldt zich vanzelf'],
        ['If checking is not the aim, the rules do not apply', 'Written instructions replace an owner', 'An owner will turn up by itself'],
      ),
    },
    charts: {
      1: L(
        ['De vorm kiezen die bij de vraag past en zien welke vraag een grafiek niet beantwoordt.'],
        ['Choose the form that suits the question and see which question a chart cannot answer.'],
        ['Elke grafiek met dagen erin toont het verloop', 'Een groot getal spreekt voor zich', 'Een stand van vandaag zegt ook of het oploopt'],
        ['Any chart with days in it shows how something moves', 'A large number speaks for itself', 'Today’s position also tells whether it is rising'],
      ),
      2: L(
        ['Een grafiek bouwen en herstellen: volgorde, as, titel en onderdelen, met de vaste volgorde van maanden als uitzondering op sorteren.'],
        ['Build and repair a chart: order, axis, title and parts, with the fixed order of months as the exception to sorting.'],
        ['Staven zet je altijd van groot naar klein', 'Kleur en versiering maken een grafiek duidelijker', 'Een lijn mag ook losse vestigingen verbinden'],
        ['Bars always go from large to small', 'Colour and decoration make a chart clearer', 'A line may also join separate sites'],
      ),
      3: L(
        ['Kiezen tussen bulletgrafiek, kleine grafieken en sparkline en weten wat elk niet laat zien.'],
        ['Choose between bullet graph, small charts and sparkline and know what each does not show.'],
        ['De sterkste daling is ook het laagste niveau', 'Een balk ver op weg laat zien dat het beter gaat', 'Een bulletgrafiek kan zonder doel en grenzen'],
        ['The steepest fall is also the lowest level', 'A bar far along shows that things are improving', 'A bullet graph can do without target and limits'],
      ),
      4: L(
        ['Een grafiek van een ander eerlijk maken en weten bij wie je uitkomt als de maker vasthoudt.'],
        ['Make someone else’s chart honest and know whom to go to when the maker holds on.'],
        ['Een lijn mag zonder meer overal beginnen', 'Dan zet ik mijn versie in het overleg ernaast', 'Als de cijfers kloppen, klopt het beeld'],
        ['A line may start anywhere without a word', 'Then I put my version beside it in the meeting', 'If the numbers are right, the picture is right'],
      ),
    },
    notation: {
      1: L(
        ['De vier soorten cijfers hun vaste vorm geven en een afwijking aflezen.'],
        ['Give the four kinds of number their fixed look and read a variance.'],
        ['De hoogste staaf is de grootste afwijking', 'Een verwachting die bijna zeker is, is werkelijk', 'Een afwijking is het verschil met een ander depot'],
        ['The tallest bar is the largest variance', 'A forecast that is almost certain is actual', 'A variance is the difference with another depot'],
      ),
      2: L(
        ['Het verschil zelf laten zien, met goed en slecht per cijfer, ook als de getallen niet op één schaal passen.'],
        ['Show the difference itself, with good and bad per number, also when the numbers do not fit one scale.'],
        ['Een plus is goed nieuws', 'De langste staaf is het grootste probleem', 'Een afgekapte as is de manier om een klein verschil te tonen'],
        ['A plus is good news', 'The longest bar is the biggest problem', 'A cut axis is the way to show a small difference'],
      ),
      3: L(
        ['Een keuze voor een standaard voorbereiden, met wat het programma kan en wie beslist.'],
        ['Prepare a choice of standard, with what the tool can do and who decides.'],
        ['De instelling van het programma houdt vormen vanzelf gelijk', 'Met een legenda maakt de vorm niet uit', 'Wat het programma niet kan, doe je zelf met de hand'],
        ['The tool’s default keeps looks the same by itself', 'With a legend the look does not matter', 'What the tool cannot do, you do by hand'],
      ),
      4: L(
        ['De rapporten van één afdeling omzetten met dezelfde cijfers en zonder de opdracht ongemerkt te vergroten.'],
        ['Convert one department’s reports with the same numbers and without quietly widening the job.'],
        ['Een klein verschil in cijfers is in een proef niet erg', 'Twee afdelingen tegelijk gaat sneller', 'Eén rapport erbij kost niets'],
        ['A small difference in numbers does not matter in a trial', 'Two departments at once is faster', 'One extra report costs nothing'],
      ),
    },
    board: {
      1: L(
        ['Een teambord lezen: de vier rijen, de leesvolgorde en wat een naam bij een actie betekent.'],
        ['Read a team board: the four rows, the reading order and what a name next to an action means.'],
        ['Je begint bij het rode vak', 'Een naam bij een actie wijst een schuldige aan', 'Te laat leveren hoort bij kosten'],
        ['You start at the red box', 'A name next to an action points at a culprit', 'Late delivery belongs under cost'],
      ),
      2: L(
        ['Van gemiste uren en open acties naar opvolging: eigenaar, datum en vaste momenten van de leiding.'],
        ['Get from missed hours and open actions to follow-up: owner, date and fixed moments of the leaders.'],
        ['Een goed uur maakt de gemiste uren goed', 'Rode uren wachten ook op een signaal', 'Een besproken punt is een actie'],
        ['A good hour makes up for the missed ones', 'Red hours also wait for a signal', 'A point that was discussed is an action'],
      ),
      3: L(
        ['De vorm van een bord kiezen en aan een grafiek zien of een bord echt stilvalt.'],
        ['Choose the form of a board and see from a chart whether a board is really dying.'],
        ['Minder notities betekent een dood bord', 'Wat het systeem telt, schrijft de ploeg ook zelf op', 'Zonder namen is niemand herkenbaar'],
        ['Fewer notes mean a dead board', 'What the system counts, the crew writes down too', 'Without names nobody can be recognised'],
      ),
      4: L(
        ['Voor de directie de grafiek kiezen die de titel draagt en zorgen dat er beslist kan worden.'],
        ['Choose for senior management the chart that carries the title and see to it that a decision can be taken.'],
        ['Begin en eind samen tonen het verloop', 'Wie de grafiek gezien heeft, kan beslissen', 'Elke slotvraag levert vanzelf een besluit'],
        ['Start and end together show the development', 'Whoever has seen the chart can decide', 'Any closing question yields a decision by itself'],
      ),
    },
  },
};

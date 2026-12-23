// Blueprint perf.variation, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.variation',
  topics: {
    signal: {
      1: L(
        ['In een rij weken zien wat gewoon op en neer is en wat daar niet bij past, met de weken in tijdsvolgorde.'],
        ['See in a row of weeks what is ordinary up and down and what does not fit it, with the weeks in time order.'],
        ['Lager dan vorige week is iets om te verklaren', 'De laagste waarde op een rij is vanzelf bijzonder', 'Sorteren van hoog naar laag zegt evenveel als de volgorde in de tijd'],
        ['Lower than last week is something to explain', 'The lowest value in a row is unusual by itself', 'Sorting from high to low says as much as the order in time'],
      ),
      2: L(
        ['Een grafiek met grenzen lezen, kiezen, herstellen en samenstellen: wat valt erbuiten (ook naar de goede kant), wat onderbouwt een verandering en waar rusten de grenzen op.'],
        ['Read, choose, repair and put together a chart with limits: what falls outside (in the good direction too), what supports a change and what the limits rest on.'],
        ['Eén uitschieter bewijst dat het beter gaat', 'Twee waarden naast elkaar zijn genoeg', 'Grenzen uit een handvol weken zijn net zo goed', 'Het doel hoort als grens in de grafiek'],
        ['One outlier proves things got better', 'Two values side by side are enough', 'Limits from a handful of weeks are just as good', 'The target belongs in the chart as a limit'],
      ),
      3: L(
        ['Signaal, grens en doel uit elkaar houden en beslissen wat een overleg daarna doet, ook wanneer de grenzen opnieuw moeten.'],
        ['Keep signal, limit and target apart and decide what a review does next, also when the limits need working out again.'],
        ['Ver boven het gemiddelde is nog geen reden om te kijken', 'Lang groen betekent dat het probleem is opgelost', 'Elk hoger niveau vraagt meteen om nieuwe grenzen', 'Binnen de grenzen is een sprong tussen twee weken nooit een signaal'],
        ['Far above the average is no reason to look yet', 'A long stretch of green means the problem is solved', 'Every higher level calls for new limits at once', 'Inside the limits a jump between two weeks is never a signal'],
      ),
      4: L(
        ['Een managementteam anders laten kijken: klein beginnen, ook bij groen naar signalen kijken en niet meer beloven dan het bewijs draagt.'],
        ['Get a management team to look differently: start small, look for signals on green too and promise no more than the evidence carries.'],
        ['Is alles groen, dan is er niets te zien', 'Begin met het cijfer dat het belangrijkst klinkt', 'Eén studie zonder verschil bewijst dat iets niet werkt'],
        ['If everything is green there is nothing to see', 'Start with the number that sounds most important', 'One study without a difference proves that something does not work'],
      ),
    },
    compare: {
      1: L(
        ['Zien of een vergelijking eerlijk is: dezelfde telling, dezelfde weken, hetzelfde soort werk en meer dan één week.'],
        ['See whether a comparison is fair: same counting, same weeks, same kind of work and more than one week.'],
        ['Twee cijfers uit verschillende weken kun je gewoon naast elkaar zetten', 'Wie onderaan staat, werkt slechter', 'Dat teams om en om laatste zijn, wijst op een probleem bij allemaal'],
        ['Two figures from different weeks can simply be put side by side', 'Whoever is at the bottom works worse', 'Teams taking turns at the bottom points to a problem with all of them'],
      ),
      2: L(
        ['Een voor-en-na-vergelijking toetsen aan het gewone niveau en aan een groep die echt te vergelijken is.'],
        ['Test a before-and-after comparison against the usual level and against a group that can really be compared.'],
        ['Vergelijken met de slechtste of beste week is eerlijk', 'Herstel na een actie bewijst de actie', 'Elk team zonder actie is een goede vergelijking'],
        ['Comparing with the worst or best week is fair', 'A recovery after an action proves the action', 'Any team without the action is a good comparison'],
      ),
      3: L(
        ['Een cijfer lezen met het aantal en de grenzen die bij dat aantal horen, en zeggen wanneer er te weinig is om in te delen.'],
        ['Read a figure with its count and the limits that go with that count, and say when there is too little to place it.'],
        ['De laagste staaf is de vestiging om te bezoeken', 'Voor elke vestiging geldt dezelfde marge', 'Wie heel weinig orders heeft, hoort bij de gewone groep'],
        ['The lowest bar is the site to visit', 'The same margin holds for every site', 'A site with very few orders belongs in the ordinary group'],
      ),
      4: L(
        ['De vergelijking kiezen die de vraag van de directie beantwoordt en zien wat een budgetverschil verbergt.'],
        ['Choose the comparison that answers senior management’s question and see what a budget gap hides.'],
        ['Dezelfde maand vorig jaar is altijd de beste maatstaf', 'Onder budget betekent dat er zuinig is gewerkt', 'Het jaar tot nu toe zegt hoe deze maand was'],
        ['The same month last year is the best yardstick', 'Under budget means the work was done economically', 'Year to date tells how this month was'],
      ),
    },
    decide: {
      1: L(
        ['Ingrijpen, uitzoeken of laten kiezen bij een concreet geval, en zien wat elke keuze kost.'],
        ['Choose to act, look further or leave it in a concrete case, and see what each choice costs.'],
        ['Een hoog cijfer vraagt actie op de laatste week', 'Wie op alles reageert, vergist zich niet', 'Niets doen is geen keuze'],
        ['A high number calls for action on the last week', 'Reacting to everything means making no mistakes', 'Doing nothing is not a choice'],
      ),
      2: L(
        ['Een verzoek om een extra cijfer afwegen tegen wachten en zorgen dat de regel vooraf volledig is.'],
        ['Weigh a request for an extra number against waiting and make sure the rule beforehand is complete.'],
        ['Nu beslissen is altijd beter dan wachten', 'Een drempel alleen is een volledige regel', 'Meer uitsplitsingen maken een besluit beter'],
        ['Deciding now is better than waiting whatever the case', 'A threshold alone is a complete rule', 'More breakdowns make a decision better'],
      ),
      3: L(
        ['Een actiegrens plaatsen en lezen, ook als hoog slecht is, met een eerste stap die bij de plek past.'],
        ['Place and read an action line, also when high is bad, with a first step that fits its place.'],
        ['Een vroege lijn ligt altijd onder het gemiddelde', 'Onder de actiegrens is alles ruis', 'Een vroeg alarm vraagt meteen de zware stap'],
        ['An early line lies below the average whatever the number', 'Short of the action line everything is noise', 'An early alarm calls for the heavy step at once'],
      ),
      4: L(
        ['Iemand aan de hele afspraak houden en weten wanneer je niet doorduwt.'],
        ['Hold someone to the whole agreement and know when not to push.'],
        ['Alleen de lijn telt, niet het signaal', 'Met genoeg grafieken overtuig je iedereen', 'Onder druk mag de lijn even verschuiven'],
        ['Only the line counts, not the signal', 'With enough charts you convince anyone', 'Under pressure the line may shift for once'],
      ),
    },
  },
};

// Blueprint perf.rhythm, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.rhythm',
  topics: {
    cadence: {
      1: L(
        ['Zien wat een overleg beslist, per dag, week, maand en kwartaal, en wat een trend is.'],
        ['See what a meeting decides, by day, week, month and quarter, and what a trend is.'],
        ['Een overleg is duidelijk als de tijd en de deelnemers vastliggen', 'De indeling in vier ritmes is een vaste regel', 'Praten over een onderwerp is hetzelfde als erover beslissen'],
        ['A meeting is clear once its time and members are fixed', 'The split into four rhythms is a fixed rule', 'Talking about a subject is the same as deciding on it'],
      ),
      2: L(
        ['Een ritme opzetten dat zonder jou blijft draaien: frequentie, definities, escaleren en wat je achterlaat.'],
        ['Set up a rhythm that keeps running without you: frequency, definitions, escalation and what you leave behind.'],
        ['Vaker bekijken maakt een cijfer belangrijker', 'Elk niveau mag zijn eigen betekenis van een cijfer houden', '“We gaan ernaar kijken” is een antwoord op een escalatie', 'Hoe meer documenten je achterlaat, hoe beter de overdracht'],
        ['Looking more often makes a number matter more', 'Each level may keep its own meaning of a number', '“We will look into it” answers an escalation', 'The more documents you leave, the better the handover'],
      ),
      3: L(
        ['Een actielijst beoordelen: klaar tegenover gelukt, en per actie kiezen wat ermee gebeurt.'],
        ['Judge an action list: done against worked, and choose what happens to each action.'],
        ['Een uitgevoerde actie is een gelukte actie', 'De lijst is de plek om iemand op zijn gedrag aan te spreken', 'Wat al veel tijd kostte, houd je'],
        ['An action carried out is an action that worked', 'The list is the place to take someone up on their behaviour', 'What has cost much time is worth keeping'],
      ),
      4: L(
        ['Een besluit op zijn plek in de maand zetten: de twee dagen, wat vaststaat en één verschuiving.'],
        ['Put a decision in its place in the month: the two days, what is fixed and one change.'],
        ['Een extra overleg is de eenvoudigste oplossing', 'Elk moment in de maand kan de manager verschuiven', 'Beslissen kan altijd op de cijfers van vorige keer'],
        ['An extra meeting is the simplest fix', 'The manager can move every moment in the month', 'You can always decide on last time’s figures'],
      ),
    },
    daystart: {
      1: L(
        ['Weten waar de dagstart voor is, de volgorde, wat er niet in hoort en wat onderzoek niet aantoont.'],
        ['Know what the daily start is for, its order, what does not belong and what research does not show.'],
        ['Het is bewezen dat een dagstart de productie verhoogt', 'De dagstart is een rondje verslag voor de chef', 'Acties van gisteren horen in een later overleg', 'Vaker samenkomen lost een te lange start op'],
        ['It is proven that a daily start raises output', 'The daily start is a round of reports for the boss', 'Yesterday’s actions belong in a later meeting', 'Meeting more often cures a start that runs long'],
      ),
      2: L(
        ['Zelf leiden: stilte, lange verhalen, laatkomers en een actie die niet gedaan is.'],
        ['Lead it yourself: silence, long stories, latecomers and an action not done.'],
        ['Aanhouden tot iemand iets zegt', 'Voor een laatkomer herhaal je het in de kring', 'Een niet gedane actie neem je zelf over', 'Iemand onderbreken kan alleen door harder te praten'],
        ['Push on until someone says something', 'For a latecomer you repeat it in the circle', 'You take over an action that was not done', 'The only way to interrupt is to talk louder'],
      ),
      3: L(
        ['Per probleem de weg kiezen in de vaste volgorde en zorgen dat het antwoord terugkomt.'],
        ['Choose the way for each problem in the fixed order and see that the answer comes back.'],
        ['Zolang iets werkt, is een veiligheidsmelding niet dringend', 'Een nee hoef je niet terug te melden', 'De moeite waard is de eerste vraag'],
        ['As long as something works, a safety report is not urgent', 'A no does not need reporting back', 'Whether it is worth it is the first question'],
      ),
      4: L(
        ['Oordelen over de start zelf over meerdere weken en weten waar je rol eindigt voor je uitbreidt.'],
        ['Judge the start itself over several weeks and know where your role ends before expanding.'],
        ['Eén rustige ochtend bewijst een lege vorm', 'Jij kunt zeggen of de ondernemingsraad erover gaat', 'Verplicht iets inbrengen maakt de start levend'],
        ['One quiet morning proves an empty form', 'You can say whether the works council has a say', 'Forcing everyone to raise something brings the start to life'],
      ),
    },
    review: {
      1: L(
        ['Een rij lezen met maand en jaar tot nu toe, en weten wie de maandreview houdt.'],
        ['Read a row with month and year to date, and know who holds the monthly review.'],
        ['Een rode maand zegt ook waardoor', 'Een paar rode maanden bewijzen dat iets veranderd is', 'De maandreview is werk voor wie de cijfers maakt'],
        ['A red month also says why', 'A few red months prove that something changed', 'The monthly review is work for whoever makes the figures'],
      ),
      2: L(
        ['De tijd aan de uitzonderingen geven en bij rood de regel voor rood volgen.'],
        ['Give the time to the exceptions and follow the rule for red.'],
        ['De laatste maand geeft het jaar zijn kleur', 'Binnen de grenzen is nooit een signaal', 'Een ernstig voorval wacht tot het overleg', 'Elk rood vraagt meteen een actie', 'Met een handvol punten weet je al of er iets veranderd is'],
        ['The latest month gives the year its colour', 'Within the limits there is never a signal', 'A serious event waits for the meeting', 'Every red needs an action at once', 'A handful of points already tells you whether something changed'],
      ),
      3: L(
        ['Doel, verwachting en inzet uit elkaar houden, ook in een grafiek, en een doel alleen openlijk wijzigen.'],
        ['Keep goal, forecast and resources apart, also in a chart, and change a goal only openly.'],
        ['Een verwachting is al gedaan werk', 'Na een openlijk besluit mag het oude getal weg', 'Een lijn naar het doel is een verwachting'],
        ['A forecast is work already done', 'After an open decision the old number can go', 'A line up to the goal is a forecast'],
      ),
      4: L(
        ['De kwartaalreview voorbereiden en laten oordelen door wie besloot, en afmaken wat stopt.'],
        ['Prepare the quarterly review, leave the judgement to those who decided, and finish what stops.'],
        ['Wie de lijst maakte, weet of het besluit goed was', 'Stoppen is klaar zodra het besloten is', 'Voor de zekerheid nog even doorgaan kan geen kwaad'],
        ['Whoever made the list knows if the decision was good', 'Stopping is finished once it is decided', 'Carrying on a while to be safe does no harm'],
      ),
    },
  },
};

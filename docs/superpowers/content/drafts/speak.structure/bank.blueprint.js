// Blueprint speak.structure, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'speak.structure',
  topics: {
    answer: {
      1: L(
        ['In de eerste zin antwoorden op wat de ander wil weten, ook als dat “weet ik nog niet” is.'],
        ['Answer what the listener wants to know in the first sentence, also when that is “I don’t know yet”.'],
        ['De reden vooraf maakt het antwoord begrijpelijk', 'Een waarschijnlijk ja helpt de ander', 'Alleen letterlijk antwoorden is genoeg'],
        ['The reason first makes the answer clear', 'A probable yes helps the listener', 'Answering only the literal question is enough'],
      ),
      2: L(
        ['Een mening geven met een voorbeeld dat de reden laat zien, en terugkomen op het punt.'],
        ['Give an opinion with an example that shows the reason, and return to the point.'],
        ['Elk waar voorbeeld steunt de mening', 'Een breder slot klinkt doordacht', 'Wat anderen doen is een voorbeeld'],
        ['Any true example supports the opinion', 'A wider close sounds thoughtful', 'What others do counts as an example'],
      ),
      3: L(
        ['De volgorde kiezen op de vraag van de luisteraar, en geen raamwerk gebruiken als een zin genoeg is.'],
        ['Choose the order from the listener’s question, and use no frame when one sentence will do.'],
        ['Het nieuws telt voor iedereen op dezelfde manier', 'Een raamwerk past bij elke vraag', 'Je eigen actie is het begin'],
        ['The news matters the same way to everyone', 'A frame suits every question', 'Your own action is the start'],
      ),
      4: L(
        ['Een managementteam naar een besluit brengen en de opbouw loslaten als er iets groters speelt.'],
        ['Take a management team to a decision and drop the build-up when something bigger comes up.'],
        ['Het besluit kan altijd voorop', 'Bij twijfel eerst iedereen bijpraten', 'Een lange aanloop helpt ze mee te komen', 'Elke opmerking beantwoord je en dan vraag je opnieuw'],
        ['The decision can go first in any case', 'When in doubt, bring everyone up to date first', 'A long run-up helps them follow', 'Answer every remark and then ask again'],
      ),
    },
    explain: {
      1: L(
        ['Uitleggen met eerst een beeld uit de wereld van de ander en dan één vakterm.'],
        ['Explain with a picture from the listener’s world first and then one technical term.'],
        ['De term eerst geeft houvast', 'Je eigen werk is het duidelijkste beeld', 'Synoniemen maken het rijker'],
        ['The term first gives something to hold on to', 'Your own work is the clearest picture', 'Synonyms make it richer'],
      ),
      2: L(
        ['Op de vloer zeggen wat het is, waar hij het ziet en wat er vandaag voor hem verandert.'],
        ['On the floor, say what it is, where he sees it and what changes for him today.'],
        ['Een voorbeeld van een andere lijn is even goed', 'Een doel voor het kwartaal is wat hij moet doen', 'De herkomst maakt het geloofwaardig'],
        ['An example from another line works as well', 'A goal for the quarter is what he has to do', 'The origin makes it credible'],
      ),
      3: L(
        ['Zeggen waar je beeld ophoudt, en laten gebruiken wat je uitlegde.'],
        ['Say where your picture stops, and let them use what you explained.'],
        ['Elk verschil tussen beeld en werkelijkheid telt even zwaar', 'Herhalen bewijst dat het begrepen is', '“Is dat duidelijk?” is een controle'],
        ['Every difference between picture and reality counts the same', 'Repeating proves it was understood', '“Is that clear?” is a check'],
      ),
      4: L(
        ['Opties eerlijk vergelijken en een advies geven met zijn prijs en zijn voorwaarde.'],
        ['Compare options fairly and give advice with its price and its condition.'],
        ['De cijfers noemen de prijs al vanzelf', 'Wachten tot alles bekend is, is zorgvuldig', 'De prijs van de andere optie is de prijs van het advies'],
        ['The figures name the price by themselves', 'Waiting until all is known is careful', 'The price of the other option is the price of the advice'],
      ),
    },
    story: {
      1: L(
        ['Een draai en een punt kiezen dat de luisteraar kan gebruiken, en vlak voor de draai beginnen.'],
        ['Choose a turn and a point the listener can use, and start just before the turn.'],
        ['Iets onverwachts is al een draai', 'Een waarneming is al een punt', 'Beginnen bij het begin geeft context'],
        ['Anything unexpected is a turn', 'An observation is already a point', 'Starting at the beginning gives context'],
      ),
      2: L(
        ['Over eigen werk vertellen in vier stappen, met eerlijk “ik” en “wij”.'],
        ['Tell about your own work in four steps, with honest use of “I” and “we”.'],
        ['Elke zin met “ik” is een actie', 'De situatie zegt al wat je opdracht was', 'Zonder getal is er geen resultaat', '“Wij” is altijd bescheidener en dus beter'],
        ['Every sentence with “I” is an action', 'The situation already says what your task was', 'Without a number there is no result', '“We” is always more modest and so better'],
      ),
      3: L(
        ['Per luisteraar het dragende detail houden en weten wanneer een cijfer nodig is.'],
        ['Keep the load-bearing detail per listener and know when a figure is needed.'],
        ['Een goed detail werkt voor iedereen', 'Wat jij moest doen hoort erbij', 'Een sprekend voorval beantwoordt “hoe vaak”'],
        ['A good detail works for everyone', 'What you had to do belongs in it', 'A vivid incident answers “how often”'],
      ),
      4: L(
        ['Alleen vertellen wat je mag vertellen en de groep één ding vragen, in een goede volgorde.'],
        ['Tell only what you may tell and ask the group one thing, in a sound order.'],
        ['Zonder naam mag het wel', 'Toestemming kan achteraf', 'Na de vraag nog uitleggen helpt'],
        ['Without a name it is fine', 'Permission can come afterwards', 'Explaining after the request helps'],
      ),
    },
    present: {
      1: L(
        ['Punten kiezen die bij de vraag horen en sluiten met wat wie wanneer doet.'],
        ['Pick the points that belong with the request and close with who does what when.'],
        ['Elke echte bevinding hoort erin', 'Eindigen met “vragen?” is netjes', 'Een algemene oproep is een slot'],
        ['Every real finding belongs in it', 'Ending with “questions?” is polite', 'A general appeal is a close'],
      ),
      2: L(
        ['Een brugzin maken die zegt wat was en wat komt, liefst met het verband.'],
        ['Make a bridge sentence that says what was and what comes, preferably with the link.'],
        ['Een nummer aankondigen is een brug', 'Alleen zeggen wat komt is genoeg', 'Zeggen dat er een verband is, legt het verband'],
        ['Announcing a number is a bridge', 'Saying only what comes is enough', 'Saying there is a link gives the link'],
      ),
      3: L(
        ['Pitchen met zijn probleem, wat hij merkt en één stap, en die stap na een tegenwerping opnieuw vragen.'],
        ['Pitch with his problem, what he notices and one step, and ask for that step again after an objection.'],
        ['Je idee eerst laat zien dat je iets hebt', '“Kijk er eens naar” is een stap', 'Een schatting is beter dan “weet ik niet”'],
        ['Your idea first shows you have something', '“Take a look” is a step', 'An estimate beats “I don’t know”'],
      ),
      4: L(
        ['Bij minder tijd de vraag, de sterkste reden en het getal houden en de rest apart meegeven.'],
        ['With less time keep the request, the strongest reason and the figure, and hand over the rest separately.'],
        ['Sneller praten redt het verhaal', 'Elk getal maakt de vraag sterker', 'De rest stuur je in zijn geheel'],
        ['Talking faster saves the talk', 'Any figure makes the request stronger', 'Send the rest in full'],
      ),
    },
  },
};

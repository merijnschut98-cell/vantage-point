// Blueprint perf.data, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.data',
  topics: {
    collect: {
      1: L(
        ['Van een vraag terugwerken naar de losse regels en de velden die daarvoor nodig zijn: welk geval, wat en wanneer.'],
        ['Work back from a question to the single records and the fields it needs: which case, what and when.'],
        ['Een weektotaal geeft dezelfde informatie als losse regels', 'Elk veld is ingevuld, dus de vraag is te beantwoorden', 'De datum kun je er later wel bij zoeken'],
        ['A weekly total carries the same information as single records', 'Every field is filled in, so the question can be answered', 'The date can always be looked up later'],
      ),
      2: L(
        ['Een wekelijkse registratie zo afspreken dat mensen haar volhouden: korte redenenlijst, één bewaker met naam en terugkoppeling.'],
        ['Set up a weekly record that people keep up: a short list of reasons, one named person watching and feedback to the crew.'],
        ['Als iedereen meekijkt, wordt het vanzelf ingevuld', 'Brede redenen zijn makkelijker, dus beter', 'Waar de ploeg niets aan kan doen, bespreek je niet'],
        ['If everyone keeps an eye on it, it gets filled in', 'Broad reasons are easier and therefore better', 'What the crew cannot change is not worth discussing'],
      ),
      3: L(
        ['Kiezen tussen alles of een steekproef, een eerlijke steekproef trekken en vooraf een eind- of herzieningsdatum afspreken.'],
        ['Choose between recording everything and a sample, draw a fair sample and agree an end or review date up front.'],
        ['Meer registreren is altijd veiliger', 'Elke zoveelste is altijd eerlijk', 'Je stopt wel als je genoeg weet'],
        ['Recording more is the safer choice each time', 'Every so-many-th is fair whatever the order', 'You will stop once you know enough'],
      ),
      4: L(
        ['Een registratie beproeven of stoppen: lang genoeg kijken, verplichtingen nagaan en de proceseigenaar laten beslissen.'],
        ['Test or stop a record: look long enough, check requirements and let the process owner decide.'],
        ['Niemand vraagt erom, dus niemand gebruikt het', 'Niet verplicht betekent dat iedereen het mag schrappen', 'Wie er last van heeft, mag beslissen'],
        ['Nobody asks for it, so nobody uses it', 'Not compulsory means anyone may scrap it', 'Whoever carries the burden may decide'],
      ),
    },
    trust: {
      1: L(
        ['Zien of een cijfer naar één kant of naar twee kanten afwijkt, en wat meer gegevens dan wel en niet oplossen.'],
        ['See whether a number is off to one side or to both, and what more data does and does not repair.'],
        ['Met genoeg regels middelt elke fout uit', 'Een verkeerde categorie maakt het aantal fout', 'Wie afrondt, doet iets verkeerd'],
        ['With enough lines any error averages out', 'A wrong category makes the count wrong', 'Whoever rounds is doing something wrong'],
      ),
      2: L(
        ['Een controle in twee richtingen lezen, voorzichtig melden wat je vond en haar op andere momenten herhalen.'],
        ['Read a check in two directions, report with care what you found and repeat it at other moments.'],
        ['Een kleine kijk geeft een rekenfactor', 'Wat ontbreekt, voer je zelf alsnog in', 'Twee keer goed op een rustig moment is genoeg'],
        ['A small look gives a correction factor', 'What is missing you simply enter yourself', 'Twice right at a quiet moment is enough'],
      ),
      3: L(
        ['De mogelijke fout naast het besluit leggen en daaruit een kanttekening, controle of vervolgstap halen.'],
        ['Set the possible error next to the decision and derive the note, check or next step from it.'],
        ['Een cijfer met een fout is onbruikbaar', 'Een controle zonder fouten bewijst dat alles klopt', 'De bovenste van de stapel is net zo goed als loten'],
        ['A number with an error in it is useless', 'A check without errors proves that all is right', 'The top of the pile is as good as drawing lots'],
      ),
      4: L(
        ['Een score lezen als oordeel: zien waar beoordelaars uiteenlopen, wie niet antwoordde en wanneer een score een doel mag worden.'],
        ['Read a score as a judgement: see where assessors differ, who did not answer and when a score may become a target.'],
        ['Een lager cijfer betekent slechter werk', 'Het gemiddelde van twee beoordelaars lost het verschil op', 'Een hogere score dan vorig jaar is genoeg om er een doel van te maken', 'Een hogere respons geeft vanzelf een beter beeld'],
        ['A lower number means worse work', 'Averaging two assessors settles the difference', 'A higher score than last year is enough to make it a target', 'A higher response gives a better picture by itself'],
      ),
    },
    source: {
      1: L(
        ['De stappen van een cijfer herkennen: bron, uitdraai, rapport en bord, en wat er bij een stap verandert.'],
        ['Recognise the steps of a number: source, extract, report and board, and what changes at a step.'],
        ['Het bord toont precies wat er gebeurde', 'De uitdraai is de bron', 'Wat je niet meer ziet, is nooit vastgelegd'],
        ['The board shows exactly what happened', 'The extract is the source', 'What you no longer see was never recorded'],
      ),
      2: L(
        ['Een uitdraai volledig aanvragen, haar nakijken en gaten eerlijk behandelen.'],
        ['Ask for an extract completely, check it and treat gaps honestly.'],
        ['De ander weet wel welke orders je bedoelt', 'Een leeg veld vul je met het gemiddelde', 'Wat uit het systeem komt, hoef je niet na te kijken'],
        ['The other person knows which orders you mean', 'An empty field can be filled with the average', 'What comes out of the system needs no checking'],
      ),
      3: L(
        ['Twee lijsten eerst gelijk zetten, dan regel voor regel koppelen, per geval beslissen of een verschil mag blijven en wat er met een eigen lijst gebeurt.'],
        ['Set two lists alike first, match record by record, decide whether a gap may stay and what happens to a private list.'],
        ['Het officiële systeem wint', 'Gelijke totalen betekenen gelijke lijsten', 'Onder de grens hoef je niets uit te zoeken'],
        ['The official system wins', 'Equal totals mean equal lists', 'Within the limit nothing needs looking into'],
      ),
      4: L(
        ['Afspreken tot wanneer, door wie en met welke zichtbare uitleg een cijfer wordt gewijzigd.'],
        ['Agree until when, by whom and with what visible explanation a number is changed.'],
        ['Na het overleg mag er niets meer veranderen', 'Wie op het cijfer wordt beoordeeld, kan het het best aanpassen', 'Een noot dat het is bijgewerkt is genoeg'],
        ['Nothing may change after the meeting', 'Whoever is judged on the number can best correct it', 'A note that it was updated is enough'],
      ),
    },
    shape: {
      1: L(
        ['Uit losse gevallen lezen wat een gemiddelde wel en niet zegt, en wat de mediaan is.'],
        ['Read from single cases what an average does and does not tell, and what the median is.'],
        ['De helft ligt boven het gemiddelde', 'Hetzelfde gemiddelde betekent dezelfde gevallen', 'Het gemiddelde is wat een klant kan verwachten'],
        ['Half of the cases lie above the average', 'The same average means the same cases', 'The average is what a customer can expect'],
      ),
      2: L(
        ['De samenvatting bij de vraag kiezen (ook een percentiel) en openstaande gevallen zichtbaar meenemen.'],
        ['Choose the summary that fits the question (a percentile too) and keep open cases visibly in.'],
        ['Een gemiddelde onder de norm betekent dat de belofte is gehaald', 'Open werk telt pas mee als het klaar is', 'Een percentiel is een gemiddelde'],
        ['An average under the promise means the promise was kept', 'Open work only counts once it is finished', 'A percentile is a kind of average'],
      ),
      3: L(
        ['Zien of een verandering in het totaal uit de delen of uit de mix komt, en wat naast het totaal moet staan.'],
        ['See whether a change in the total comes from the parts or from the mix, and what must stand next to it.'],
        ['Daalt het totaal, dan is het altijd de mix', 'Stijgt het totaal, dan ging elke soort beter', 'Percentages van groepen mag je gewoon middelen'],
        ['If the total falls it is the mix', 'If the total rises each kind got better', 'Percentages of groups can simply be averaged'],
      ),
      4: L(
        ['Aanwijzen waar een samenvatting is gewisseld, dat van een echte verandering onderscheiden en de ergste gevallen aanwijzen.'],
        ['Point out where a summary was switched, tell that from a real change and point out the worst cases.'],
        ['Na een wissel is elke daling schijn', 'Een daling op het bord is verbetering van het werk', 'Wat meetelt in het percentage hoeft er niet los bij'],
        ['After a switch any fall is only appearance', 'A fall on the board means the work improved', 'What counts in the percentage needs no separate mention'],
      ),
    },
  },
};

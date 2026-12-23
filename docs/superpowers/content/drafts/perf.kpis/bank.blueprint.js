// Blueprint perf.kpis, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.kpis',
  topics: {
    few: {
      1: L(
        ['Zien of een cijfer stuurt of informeert, een bewaker bij een duwcijfer kiezen en cijfers bij de vier invalshoeken plaatsen.'],
        ['See whether a number steers or informs, choose a guard for a push number and place measures in the four views.'],
        ['Een belangrijk cijfer is voor elk team een KPI', 'Een cijfer over drukte bewaakt een outputcijfer', 'Een trainingsmaatstaf is financieel omdat training geld kost'],
        ['An important number is a KPI for every team', 'A number about workload guards an output number', 'A training measure is financial because training costs money'],
      ),
      2: L(
        ['Van een cijfer beslissen of het van het bord gaat, waarheen, en hoe dat zonder strijd en zonder verlies kan.'],
        ['Decide whether a number leaves the board, where it goes, and how to do that without a fight or a loss.'],
        ['Voor de zekerheid is een reden om te houden', 'Wat makkelijk of al lang wordt gemeten, gaat naar het rapport', 'Schrappen is stoppen met meten'],
        ['Just in case is a reason to keep it', 'What is easy or long measured goes to the report', 'Dropping means to stop measuring'],
      ),
      3: L(
        ['Een set beoordelen: bewaker, afspraak over rood, of een cijfer erbij iets toevoegt en of de teamcijfers het cijfer erboven verklaren.'],
        ['Judge a set: the guard, the agreement on red, whether one more number adds anything, and whether team numbers explain the number above.'],
        ['Een groene bewaker bewijst dat de winst echt is', 'Twee cijfers middelen geeft een eerlijk oordeel', 'Elk nuttig cijfer van een afdeling verklaart het doel erboven', 'Meer bewakers is altijd veiliger'],
        ['A green guard proves the gain is real', 'Averaging two numbers gives a fair verdict', 'Every useful department number explains the goal above', 'More guards are always safer'],
      ),
      4: L(
        ['Een geërfd bord opruimen: doorvragen na een vaag antwoord en elk soort cijfer zijn plek geven.'],
        ['Clear an inherited board: ask on after a vague answer and give each kind of number its place.'],
        ['Verplicht door een ander is hetzelfde als sturend', 'Een doel afspreken maakt een cijfer gebruikt', 'Herkomst zegt of een cijfer nu stuurt'],
        ['Demanded by others is the same as steering', 'Agreeing a target makes a number used', 'Where it came from says whether it steers now'],
      ),
    },
    lead: {
      1: L(
        ['Voorlopend en achterlopend als plek in de keten lezen en output van outcome onderscheiden.'],
        ['Read leading and lagging as a place in the chain and tell output from outcome.'],
        ['Wat verder in de keten ligt, loopt voor', 'Wat je kunt tellen aan het eind is de outcome', 'Voorlopend is een vaste eigenschap van een cijfer'],
        ['What lies further down the chain leads', 'What you can count at the end is the outcome', 'Leading is a fixed property of a number'],
      ),
      2: L(
        ['Vanaf een resultaat een voorlopend cijfer vinden, ordenen en zo opschrijven dat het stuurt.'],
        ['From a result, find a leading number, put figures in order and write it down so that it steers.'],
        ['Het resultaat van vorige maand is een vroege waarschuwing', 'Een doel, historie of extra lezer maakt een cijfer tot stuurcijfer', 'Een klantcijfer per kwartaal kan het team deze week bewegen'],
        ['Last month’s result is an early warning', 'A target, history or extra reader makes a number steer', 'A quarterly customer score can be moved by the team this week'],
      ),
      3: L(
        ['Toetsen of een cijfer voorspelt: twee lijnen en een vertraging lezen, een derde oorzaak zien en durven schrappen.'],
        ['Test whether a number predicts: read two lines and a delay, see a third cause and dare to drop it.'],
        ['Samen bewegen is bewijs', 'Wat niet in dezelfde week meebeweegt, voorspelt niet', 'Een cijfer houden tot het een keer klopt'],
        ['Moving together is proof', 'What does not move in the same week does not predict', 'Keep a number until it fits at some point'],
      ),
      4: L(
        ['Dubbele zekerheid toepassen en niet meer beweren dan het onderzoek draagt.'],
        ['Apply double assurance and claim no more than the research carries.'],
        ['Meer activiteit tellen geeft meer zekerheid', 'Een bekende methode is bewezen', 'Geen evaluatie betekent dat het niet werkt'],
        ['Counting more activity gives more assurance', 'A well-known method is proven', 'No evaluation means it does not work'],
      ),
    },
    tree: {
      1: L(
        ['Zien of een boom het hele verhaal vertelt en een tak van onder naar boven lezen.'],
        ['See whether a tree tells the whole story and read a branch from bottom to top.'],
        ['Een ontbrekende tak zien als overlap', 'Een boom is pas een boom met cijfers', 'De rij van boven naar beneden en van onder naar boven door elkaar halen'],
        ['Reading a missing branch as overlap', 'A tree is a tree once it has numbers', 'Mixing up reading downwards and upwards'],
      ),
      2: L(
        ['Een rekenboom herkennen, de tak met het grootste gat kiezen en een tak één eigenaar geven.'],
        ['Recognise a math tree, choose the branch with the biggest gap and give a branch one owner.'],
        ['Wat snel te bewegen is, pak je eerst', 'Een =-teken maakt er een rekensom van', 'Samen eigenaar is ook eigenaar'],
        ['Take first what is quick to move', 'An = sign makes it a sum', 'Owning together is owning'],
      ),
      3: L(
        ['Beslissen hoe diep en welk type boom, toetsen of takken elkaar duwen, en wat de scorecard en de boom elk doen.'],
        ['Decide how deep and which kind of tree, test whether branches push each other, and what the scorecard and the tree each do.'],
        ['De grootste tak splits je altijd verder', 'Elke tak in een som telt mee, ook als stappen tegelijk lopen', 'De scorecard wijst de oorzaak aan', 'Het totaal bovenaan laat zien of de ene tak de andere drukt'],
        ['The biggest branch is always split further', 'Every branch in a sum counts, also when steps run in parallel', 'The scorecard names the cause', 'The total at the top shows whether one branch presses another down'],
      ),
      4: L(
        ['Een pijl beoordelen als er ook iets anders veranderde en weescijfers herkennen.'],
        ['Judge an arrow when something else changed too and spot orphan measures.'],
        ['Een pijl is bewezen als beide vakken bewogen', 'Een pijl is fout als er ook een andere verandering was', 'Wat over mensen gaat en niet over tijd, hoort niet bij een snelheidsstrategie'],
        ['An arrow is proven when both boxes moved', 'An arrow is wrong when something else changed as well', 'What is about people and not about time does not belong to a speed strategy'],
      ),
    },
    define: {
      1: L(
        ['Toetsen of een definitie af is en zien welke van de vier vragen ontbreekt.'],
        ['Test whether a definition is finished and see which of the four questions is missing.'],
        ['Begrepen worden is genoeg voor een definitie', 'Een aannemelijke uitkomst bewijst de definitie', 'Eigenaar en actie maken dat twee mensen hetzelfde tellen'],
        ['Being understood is enough for a definition', 'A plausible result proves the definition', 'Owner and action make two people count the same'],
      ),
      2: L(
        ['Een KPI-kaart gebruiken: noemer, keuzes die het cijfer veranderen, percentiel naast gemiddelde, doel tegenover actiegrens.'],
        ['Use a KPI card: denominator, choices that change the number, percentile beside average, target against action limit.'],
        ['Een lager percentage is beter werk', 'Elk veld van de kaart verandert het cijfer', 'Boven de actiegrens is het doel gehaald', 'Een percentiel of gemiddelde is de tijd van een gewoon geval'],
        ['A lower percentage is better work', 'Every field of the card changes the number', 'Above the action limit the target is met', 'A percentile or average is the time of an ordinary case'],
      ),
      3: L(
        ['Een definitiewijziging doorvoeren: vergelijkbaar maken, twee regels naast elkaar lezen en het doel opnieuw zetten.'],
        ['Carry out a definition change: make units comparable, read two rules side by side and set the target again.'],
        ['Een voetnoot maakt ongelijke cijfers vergelijkbaar', 'Elk verschil tussen twee regels is een vaste verschuiving', 'Het oude doel houden bij een nieuwe regel'],
        ['A footnote makes unlike numbers comparable', 'Every difference between two rules is a fixed shift', 'Keeping the old target under a new rule'],
      ),
      4: L(
        ['Een woordenboek inrichten: wat erin komt, onder welke naam, wie de definitie beheert en hoe een wijziging verloopt.'],
        ['Set up a dictionary: what goes in, under which name, who manages the definition and how a change runs.'],
        ['Elk cijfer hoort in het woordenboek', 'Een lokale regel mag dezelfde naam houden', 'Wie de formule of de invoer kent, is de eigenaar van de definitie', 'Gebruikers mogen het na de ingangsdatum horen en de oude versie kan weg'],
        ['Every number belongs in the dictionary', 'A local rule may keep the same name', 'Whoever knows the formula or the data entry owns the definition', 'Users may hear after the effective date and the old version can go'],
      ),
    },
  },
};

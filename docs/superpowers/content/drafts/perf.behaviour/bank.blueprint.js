// Blueprint perf.behaviour, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.behaviour',
  topics: {
    target: {
      1: L(
        ['Zien dat een cijfer aandacht verschuift, zonder dat iemand vals speelt, en vooraf vragen wat minder tijd krijgt.'],
        ['See that a number moves attention, without anyone cheating, and ask beforehand what will get less time.'],
        ['Wie iets laat liggen, speelt vals', 'Zonder geld verandert een cijfer niets', 'Elk verlies van aandacht moet voorkomen worden'],
        ['Whoever leaves something undone is cheating', 'Without money a number changes nothing', 'Any loss of attention has to be prevented'],
      ),
      2: L(
        ['Herkennen dat mensen het cijfer gaan dienen en de maatstaf herstellen met een tweede cijfer.'],
        ['Recognise that people start serving the number and repair the measure with a second one.'],
        ['Een piek op de grens bewijst knoeien', 'De grens verzetten lost het op', 'Elk extra cijfer laat de bijwerking zien'],
        ['A peak on the line proves tampering', 'Moving the line solves it', 'Any extra number shows the side effect'],
      ),
      3: L(
        ['Kiezen of een cijfer om te leren of om te oordelen is, en zien wanneer het werk zelf lijdt.'],
        ['Choose whether a number is for learning or for judging, and see when the work itself suffers.'],
        ['Minder meldingen betekent minder problemen', 'Eerlijker vergelijken maakt een bonus op meldingen goed', 'Eén cijfer kan vanzelf beide toepassingen dienen', '“Alleen om te leren” mag je zeggen, ook als het cijfer later meetelt'],
        ['Fewer reports means fewer problems', 'A fairer comparison makes a bonus on reports fine', 'One number can serve both uses by itself', 'You may say “only to learn from”, even if the number counts later'],
      ),
      4: L(
        ['Een cijfer invoeren met de uitvoerders, een proef, een einddatum en een stopregel.'],
        ['Introduce a number with the people doing the work, a trial, an end date and a stop rule.'],
        ['Een gevoel is genoeg als stopregel', 'De einddatum is de stopregel', 'Vragen naar uitwegen brengt mensen op ideeën'],
        ['A feeling is enough as a stop rule', 'The end date is the stop rule', 'Asking for ways round gives people ideas'],
      ),
    },
    reward: {
      1: L(
        ['Zien dat een boete of bonus ook zegt wat voor afspraak het is, en niet meer beloven dan een studie draagt.'],
        ['See that a fine or bonus also says what kind of deal it is, and claim no more than a study carries.'],
        ['Een boete vermindert het gedrag vanzelf', 'Een uitkomst uit één bedrijf geldt voor elke ploeg', 'Een klein bedrag mag een teamleider zelf regelen'],
        ['A fine reduces the behaviour by itself', 'A result from one company holds for any crew', 'A team leader can arrange a small sum alone'],
      ),
      2: L(
        ['Een regeling lezen met vijf vragen en het gedrag rond de grens voorspellen als vermoeden.'],
        ['Read a scheme with five questions and predict behaviour around the limit as a hunch.'],
        ['Een bonus duwt even hard boven de grens', 'Een voorspelling is al een waarneming', 'Een hoger bedrag geeft meer invloed'],
        ['A bonus pushes just as hard above the limit', 'A prediction is already an observation', 'A higher sum gives more influence'],
      ),
      3: L(
        ['Kiezen tussen geld, een compliment, iets oplossen of niets, en weten wat stoppen kan doen.'],
        ['Choose between money, a compliment, fixing something or nothing, and know what stopping can do.'],
        ['Geld maakt werk ook beter', 'Na een bonus keert alles vanzelf terug', 'Een opgelost probleem spreekt voor zich'],
        ['Money makes work better as well', 'After a bonus everything returns by itself', 'A solved problem speaks for itself'],
      ),
      4: L(
        ['Binnen je rol adviseren over een bonus: wat van wie is, en je verwachting zonder zekerheid.'],
        ['Advise on a bonus within your role: what belongs to whom, and your expectation without certainty.'],
        ['Wie het cijfer kent, noemt het bedrag', 'Zeker zijn klinkt professioneler', 'Alleen een proef noemen is genoeg'],
        ['Whoever knows the number names the sum', 'Sounding certain is more professional', 'Just mentioning a trial is enough'],
      ),
    },
    red: {
      1: L(
        ['Gewone redenen achter zwijgen onderscheiden en weten wat jij zelf kunt doen.'],
        ['Tell the ordinary reasons for silence apart and know what you can do yourself.'],
        ['Onderzoek zegt waarom deze ene persoon zwijgt', 'Geruststellen helpt bij elke reden', 'De consultant beslist wat er nu gebeurt'],
        ['Research says why this one person is silent', 'Reassurance helps with any reason', 'The consultant decides what happens now'],
      ),
      2: L(
        ['Zo vragen dat zorgen boven komen en na het nieuws zeggen wat er gebeurt.'],
        ['Ask so that worries come up, and say what happens after the news.'],
        ['Stilte moet je snel vullen', 'Hoe scherper de vraag, hoe eerlijker het antwoord', 'Geruststellen is terugkoppelen'],
        ['Silence has to be filled quickly', 'The sharper the question, the more honest the answer', 'Soothing is the same as reporting back'],
      ),
      3: L(
        ['Gehoord nieuws naar de juiste plek brengen, en die plekken vooraf kennen.'],
        ['Take news you hear to the right place, and know those places beforehand.'],
        ['Bij een noodgeval eerst toestemming vragen', 'Wat jou overkomt los je zelf op', 'Zelf even repareren is sneller'],
        ['In an emergency ask permission first', 'What happens to you, you sort out alone', 'Repairing it yourself is quicker'],
      ),
      4: L(
        ['In een afrekencultuur eerlijk zijn over risico’s, klein beginnen en de regel voor rood toepassen.'],
        ['In a blame culture be honest about risks, start small and apply the rule for red.'],
        ['Zonder naam is iemand niet te herkennen', 'Elk rood vraagt een oorzaak', 'Rood groen maken houdt de rust'],
        ['Without a name nobody can be recognised', 'Any red needs a cause', 'Turning red green keeps the peace'],
      ),
    },
  },
};

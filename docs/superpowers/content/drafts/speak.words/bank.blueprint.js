// Blueprint speak.words, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'speak.words',
  topics: {
    short: {
      1: L(
        ["Een boodschap met wat die voor deze luisteraar betekent onderscheiden van een onderwerp, een werkwijze of een oorzaak."],
        ["Tell a message with what it means for this listener apart from a topic, a method or a cause."],
        ["Vertellen wat je deed is al nieuws","De oorzaak is wat de ander wil weten","Het onderwerp aankondigen is een goede eerste zin"],
        ["Saying what you did is already news","The cause is what the listener wants to know","Announcing the topic is a good first sentence"],
      ),
      2: L(
        ["Een update inkorten en weten wat blijft omdat de ander het nodig heeft om te geloven of te beslissen."],
        ["Cut an update and know what stays because the listener needs it to believe or decide."],
        ["Korter is beter, ook zonder de reden","Je zoektocht laat zien dat het klopt","Herhalen maakt een punt sterker"],
        ["Shorter is better, even without the reason","Your search shows that it holds","Repeating makes a point stronger"],
      ),
      3: L(
        ["Per luisteraar kiezen wat meegaat, en gevaar, de vraag en het voorbehoud laten staan."],
        ["Choose per listener what goes in, and keep danger, the ask and the caveat."],
        ["Iedereen krijgt hetzelfde verhaal","Gevaar kan wachten tot het overleg","Een voorbehoud verzwakt een besluitvraag"],
        ["Everyone gets the same story","Danger can wait for the meeting","A caveat weakens an ask"],
      ),
      4: L(
        ["Kort over iets pijnlijks zijn zonder een verkeerd of kil beeld achter te laten."],
        ["Be brief about something painful without leaving a wrong or cold impression."],
        ["Wat waar is, is eerlijk genoeg","Vaag voorbehoud telt als melden","De goede helft eerst noemen kan geen kwaad"],
        ["What is true is honest enough","A vague caveat counts as telling","Leading with the good half does no harm"],
      ),
    },
    assert: {
      1: L(
        ["Horen of een zin zacht, hard of helder is en warmte geven die het verzoek heel laat."],
        ["Hear whether a sentence is soft, hard or clear, and add warmth that leaves the request whole."],
        ["Een uitnodiging om te kijken is een verzoek","Sorry maakt een vraag warm","Een groot compliment vervangt de vraag"],
        ["An invitation to look is a request","Sorry makes a request warm","A big compliment replaces the request"],
      ),
      2: L(
        ["Vragen met wie, wat en wanneer en weigeren met een hoorbaar nee en hooguit één reden."],
        ["Ask with who, what and when, and refuse with an audible no and one reason at most."],
        ["“Lastig” wordt als nee gehoord","Meer redenen maken een nee beter","“Zo snel mogelijk” is een moment"],
        ["“Tricky” is heard as a no","More reasons make a better no","“As soon as possible” is a deadline"],
      ),
      3: L(
        ["Bij aandringen kiezen tussen blijven staan, ruilen en aanpassen, op grond van wat er nieuw is."],
        ["When pushed, choose between holding, trading and changing, based on what is new."],
        ["Harder aandringen is nieuwe informatie","Van antwoord veranderen is verliezen","Allebei doen is een ruil"],
        ["Harder pushing is new information","Changing your answer is losing","Doing both is a trade"],
      ),
      4: L(
        ["Als captain en collega de boodschap even duidelijk houden, vorm en plek aanpassen, navragen en herstellen."],
        ["As captain and colleague keep the message equally clear, adapt form and place, check and repair."],
        ["Een vriend krijgt een zachtere boodschap","De teamapp is eerlijk omdat iedereen het ziet","Een sorry mag met “maar”"],
        ["A friend gets a softer message","The team chat is fair because everyone sees it","An apology may come with “but”"],
      ),
    },
    hedges: {
      1: L(
        ["Voorbehoud, kleinmaker, aanhangvraag en onnodige sorry herkennen en zeggen wat de luisteraar dan mist."],
        ["Recognise hedge, shrinking word, tag question and needless sorry, and say what the listener then misses."],
        ["Bescheidenheid laat de ander beter opletten","Luisteraars horen zulke woorden niet","Een sorry is beleefd en kost niets"],
        ["Modesty makes people listen harder","Listeners do not hear such words","A sorry is polite and costs nothing"],
      ),
      2: L(
        ["Een afzwakker vervangen door stilte, een gewoon werkwoord of een bedankje."],
        ["Swap a softener for silence, a plain verb or thanks."],
        ["Een ander voorbehoud is een verbetering","Excuses zijn hetzelfde als bedanken","Stellig klinken vraagt om grotere woorden"],
        ["Another hedge is an improvement","Apologising is the same as thanking","Sounding firm needs bigger words"],
      ),
      3: L(
        ["Beslissen welk voorbehoud iets waars zegt en het één keer op de plek van de twijfel zetten."],
        ["Decide which hedge says something true and put it once, where the doubt is."],
        ["Elk voorbehoud moet weg","Stapelen is voorzichtig en dus eerlijk","Wie het gemeten heeft, weet ook de rest"],
        ["Every hedge has to go","Stacking is careful and therefore honest","Whoever measured it knows the rest too"],
      ),
      4: L(
        ["Een bereik met voorwaarde en moment geven en bij aandringen een rekengetal met basis kiezen."],
        ["Give a range with condition and date, and when pressed a planning figure with its basis."],
        ["Het midden is het eerlijkste getal","Het mooiste getal helpt de opdrachtgever","“Iets hoger of lager” is net zo goed als een bereik"],
        ["The midpoint is the most honest number","The best number helps the client","“Somewhat higher or lower” is as good as a range"],
      ),
    },
    disagree: {
      1: L(
        ["In twee zinnen oneens zijn: eerst iets wat echt klopt, dan je kijk met één reden."],
        ["Disagree in two sentences: something true first, then your view with one reason."],
        ["“Ja, maar” is ook erkennen","Meer redenen overtuigen meer","Een vage instemming houdt het prettig"],
        ["“Yes, but” also acknowledges","More reasons persuade more","A vague yes keeps it pleasant"],
      ),
      2: L(
        ["Feedback in vier zinnen geven en bij de reactie bij het moment en het verzoek blijven."],
        ["Give feedback in four sentences and stay with the moment and request when they react."],
        ["Wat het team ervan vindt is een sterk effect","Een oordeel over houding verklaart het gedrag","Een vage vraag om beter te letten is een verzoek"],
        ["What the team thinks is a strong effect","A verdict on attitude explains the behaviour","A vague call to do better is a request"],
      ),
      3: L(
        ["Per persoon en moment kiezen tussen vragen en zeggen, zonder verstopt oordeel."],
        ["Choose per person and moment between asking and telling, without a hidden verdict."],
        ["Een coach zegt zijn mening niet","Een vraag met een oordeel is zacht","Na een vraag om je mening vraag je terug"],
        ["A coach does not give an opinion","A question carrying a verdict is gentle","Asked for your view, you ask back"],
      ),
      4: L(
        ["Slecht nieuws vooraan brengen en bij de reactie even groot houden, met wat vaststaat en wanneer meer komt."],
        ["Put bad news first and keep it the same size after the reaction, with what is fixed and when more follows."],
        ["Eerst het goede nieuws verzacht","Uitleg vooraf is netjes","Geruststellen helpt de ander"],
        ["Good news first softens it","Explaining first is courteous","Reassuring helps the other person"],
      ),
    },
  },
};

// Blueprint speak.pressure, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'speak.pressure',
  topics: {
    nerves: {
      1: L(
        ['Beginnen terwijl de zenuwen er zijn, met je aandacht bij wat de ander moet weten.'],
        ['Start while the nerves are there, with your attention on what they need to know.'],
        ['Eerlijk zeggen dat je zenuwachtig bent breekt het ijs', 'Er is niets aan je te zien', 'Eerst rustig worden, dan beginnen'],
        ['Admitting your nerves breaks the ice', 'Nothing shows at all', 'Calm down first, then start'],
      ),
      2: L(
        ['Beginnen met een vaste start die niet afhangt van het scherm of van de belangrijkste persoon.'],
        ['Begin with a fixed start that depends on neither the screen nor the most important person.'],
        ['Een praatje vult de tijd tot de techniek werkt', 'Je kijkt eerst naar wie beslist', 'Praten tijdens het aansluiten scheelt tijd'],
        ['Small talk fills the time until the screen works', 'Look first at whoever decides', 'Talking while plugging in saves time'],
      ),
      3: L(
        ['De weg terug kiezen die past bij wat je nog hebt, wat de zaal ziet en hoeveel tijd er is.'],
        ['Choose the way back that fits what you still have, what the room sees and how much time is left.'],
        ['Je kernzin past op elk moment', 'Een voorzichtige schatting is geen gok', 'Wat je oversloeg, laat je zitten als het ongemakkelijk is'],
        ['Your core sentence fits any moment', 'A careful estimate isn’t a guess', 'What you skipped can stay out if it is awkward'],
      ),
      4: L(
        ['Op een volle dag weggeven wat je kunt overdoen, en eerst rechtzetten waar een ander vandaag last van heeft.'],
        ['On a full day, hand over what you can do over, and first put right what affects someone else today.'],
        ['Alles zelf goed voorbereiden is het zorgvuldigst', 'Vragen of het anders kan mag ook op de dag zelf', 'Wat het dringendst voelt, gaat eerst'],
        ['Preparing everything yourself is most careful', 'You can still ask for a change on the day itself', 'Whatever feels most urgent goes first'],
      ),
    },
    quick: {
      1: L(
        ['Meteen kiezen als het morgen terug te draaien is, en anders zeggen wanneer je kiest.'],
        ['Choose at once if it can be undone tomorrow, and otherwise say when you will choose.'],
        ['Een keuze die je uitsprak ligt vast', 'Een half ja houdt je veilig', '“Ik kom erop terug” is genoeg'],
        ['A choice you spoke out loud is fixed', 'Half a yes keeps you safe', '“I’ll get back to you” is enough'],
      ),
      2: L(
        ['Eerlijk tijd kopen met één korte zin, en de stilte van de ander laten bestaan.'],
        ['Buy time honestly with one short sentence, and let the other person’s silence be.'],
        ['De vraag teruggeven kan bij elke vraag', 'Een compliment voor de vraag is beleefd', 'Je helpt iemand die zwijgt door een antwoord aan te bieden'],
        ['Handing the question back works with any question', 'A compliment for the question is polite', 'You help a silent person by offering an answer'],
      ),
      3: L(
        ['Een kapstok kiezen bij één woord in de vraag, en hem loslaten als hij niet past.'],
        ['Pick a peg from one word in the question, and drop it when it doesn’t fit.'],
        ['Het onderwerp bepaalt de kapstok', 'Een begonnen vorm maak je af', 'Als je de vorm loslaat, moet je dat uitleggen'],
        ['The topic decides the peg', 'A form you started must be finished', 'If you drop the form, you have to explain it'],
      ),
      4: L(
        ['Weten of het jouw moment is, één eigen moment kiezen en stoppen na je wens.'],
        ['Know whether it is your moment, choose one moment of your own and stop after your wish.'],
        ['Wie hem korter kent, geeft het woord altijd door', 'Het spannendste verhaal is het beste', 'Zolang ze luisteren, ga je door'],
        ['Whoever knew him less always passes it on', 'The most exciting story is the best one', 'As long as they listen, you go on'],
      ),
    },
    hard: {
      1: L(
        ['Laten horen dat het aankwam, meteen antwoorden, echt checken en in één zin terug.'],
        ['Show that it landed, answer straight away, really check and go back in one sentence.'],
        ['Erkennen is gelijk geven', 'Eerst de onderbouwing, dan het getal', '“Helder zo?” is een check'],
        ['Acknowledging is agreeing', 'First the grounds, then the number', '“Clear now?” is a check'],
      ),
      2: L(
        ['Eén zin afmaken en dan het woord geven, en het bewust weggeven als iemand boos is.'],
        ['Finish one sentence and then give the floor, and give it away on purpose when someone is angry.'],
        ['Een kort punt erbij kan nog wel', 'Een goede zin haalt de boosheid weg', 'Meteen tegenspreken neemt het misverstand weg'],
        ['One more short point is fine', 'A good sentence takes the anger away', 'Contradicting at once clears up the misunderstanding'],
      ),
      3: L(
        ['Horen wat een vraag aanneemt, toegeven wat klopt en toch antwoord geven.'],
        ['Hear what a question assumes, grant what is true and still answer.'],
        ['Het verwijt ontkennen zet het recht', '“Zo is het niet bedoeld” is een antwoord', 'De zorg die iemand uitspreekt is de aanname'],
        ['Denying the reproach sets it straight', '“That isn’t what we meant” is an answer', 'The worry someone voices is the assumption'],
      ),
      4: L(
        ['Gemeten en gedacht uit elkaar houden, en beloven wat je zelf kunt leveren.'],
        ['Keep measured and thought apart, and promise what you can deliver yourself.'],
        ['“Waarschijnlijk wel” is voorzichtig genoeg', 'Een ander zal zijn deel wel doen', '“Zodra er nieuws is” is een belofte'],
        ['“Probably, yes” is careful enough', 'Someone else will surely do their part', '“As soon as there is news” is a promise'],
      ),
    },
    defend: {
      1: L(
        ['Weten wanneer een mening bewijs nodig heeft, en klein bewijs klein laten.'],
        ['Know when a view needs evidence, and leave small evidence small.'],
        ['Ook een nee over je eigen tijd moet je bewijzen', 'Weinig gezien is niets gezien', 'Algemener klinkt sterker'],
        ['A no about your own time needs proof too', 'Seeing little is seeing nothing', 'More general sounds stronger'],
      ),
      2: L(
        ['De andere kant goed zeggen zonder mee te buigen, en het sterkste bezwaar en je zwakke plek vinden.'],
        ['Put the other side well without giving in, and find the strongest objection and your weak spot.'],
        ['De zwakke plek zit altijd in het bewijs', 'Het bezwaar dat je het vaakst hoort is het sterkste', 'Goed samenvatten is instemmen'],
        ['The weak spot is always in the evidence', 'The objection you hear most is the strongest', 'Summing up well is agreeing'],
      ),
      3: L(
        ['Kiezen tussen toegeven, weerleggen en aanpassen, en eindigen bij je eigen voorstel.'],
        ['Choose between conceding, rebutting and changing, and end on your own proposal.'],
        ['“Klopt, maar” is ook toegeven', 'Als het bezwaar waar is, trek je alles in', 'Begrip voor het gevoel is toegeven'],
        ['“True, but” is conceding too', 'If the objection is true, you withdraw it all', 'Sympathy for the feeling is conceding'],
      ),
      4: L(
        ['Je aan je omslagpunt houden, de ander zijn gezicht laten houden en laten staan wat waar is.'],
        ['Keep to your tipping point, let the other person save face and leave in what is true.'],
        ['Veel beter is goed genoeg om mee te buigen', 'Een fout verbeter je meteen, als het maar vriendelijk is', 'Wat is opgelost, hoeft niet meer in het rapport'],
        ['Much better is good enough to give in', 'You correct a mistake at once, as long as it is kind', 'What has been solved needn’t be in the report'],
      ),
    },
  },
};

// Blueprint speak.talk, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'speak.talk',
  topics: {
    listen: {
      1: L(
        ['In één zin teruggeven wat de ander zei, met zijn punt erin, en stil zijn na “klopt dat?”.'],
        ['Give back in one sentence what the other said, with their point in it, and go quiet after “is that it?”.'],
        ['Een nette opsomming van de feiten is een samenvatting', 'Een oplossing erbij laat zien dat je luisterde', 'Wat logisch volgt, mag je erbij zeggen'],
        ['A neat list of the facts is a summary', 'Adding a solution shows you were listening', 'You may add whatever follows logically'],
      ),
      2: L(
        ['Een gevoel in een paar woorden teruggeven, en haar betere woord overnemen.'],
        ['Give back a feeling in a few words, and take over her better word.'],
        ['Meeleven is het voor iemand opnemen', 'Hulp aanbieden kan het best meteen', 'Een gok die niet klopte, leg je nog even uit'],
        ['Sympathy means taking someone’s side', 'Help is best offered straight away', 'If your guess was wrong, you explain it a little more'],
      ),
      3: L(
        ['Horen dat er iets achter een bezwaar zit, het als vraag voorleggen en een nee laten staan.'],
        ['Hear that something lies behind an objection, put it as a question and let a no stand.'],
        ['Elk bezwaar heeft een oplossing nodig', 'Wie stil is of wegkijkt, verbergt iets', '“Het blijft tussen ons” is geen aandringen'],
        ['Every objection needs a solution', 'Whoever is quiet or looks away is hiding something', '“It stays between us” isn’t pushing'],
      ),
      4: L(
        ['Een groep laten praten zonder beurt of schijn, en vragen voor je iets doorgeeft.'],
        ['Get a group talking without calling on people or showing off, and ask before you pass something on.'],
        ['Zonder naam is het veilig', 'Een goede daad heeft geen toestemming nodig', 'Een persoonlijk verhaal is goed, hoe langer hoe beter'],
        ['Without a name it is safe', 'A good deed needs no permission', 'A personal story is good, the longer the better'],
      ),
    },
    ask: {
      1: L(
        ['Een echte open vraag herkennen aan wat erin zit, en weten wanneer gesloten beter is.'],
        ['Recognise a real open question by what is in it, and know when closed is better.'],
        ['Een vraag met wat of hoe is vanzelf open', 'Gesloten vragen zijn slecht', 'Je vermoeden als vraag klinkt gericht en dus goed'],
        ['A question with what or how is open by itself', 'Closed questions are bad', 'Your hunch as a question sounds focused, so it is good'],
      ),
      2: L(
        ['De volgende vraag uit de woorden van de ander halen, en niet zelf invullen wat erachter zit.'],
        ['Take the next question from the other person’s words, without filling in what lies behind them.'],
        ['Een samenvatting in jouw woorden is hetzelfde', 'Open vragen van je lijst zijn genoeg', 'Een compliment nodigt uit tot vertellen'],
        ['Summing up in your own words is the same', 'Open questions from your list are enough', 'A compliment invites someone to tell more'],
      ),
      3: L(
        ['De trechter volgen van breed naar controle, en weten wanneer gevaar of leren een andere vraag vraagt.'],
        ['Follow the funnel from wide to check, and know when danger or learning calls for another question.'],
        ['Een gesprek begint altijd breed', 'Eerst je eigen idee zeggen helpt de ander nadenken', 'Je kunt meteen vragen of het klopt'],
        ['A conversation always starts wide', 'Giving your own idea first helps the other think', 'You can ask straight away whether it is right'],
      ),
      4: L(
        ['Omhoog vragen met je reden vooraf, en van een half antwoord het open stuk vragen op het goede moment.'],
        ['Ask upwards with your reason first, and ask for the open part of half an answer at the right moment.'],
        ['Zeggen wat je hoorde is eerlijk en dus handig', 'Een goede vraag kan ook een derde keer', 'Een vriendelijk half antwoord is een ja'],
        ['Saying what you heard is honest, so it is useful', 'A good question works a third time too', 'A friendly half answer is a yes'],
      ),
    },
    contact: {
      1: L(
        ['Een praatje beginnen met iets wat je allebei ziet, en zelf ook iets kleins geven.'],
        ['Start a chat with something you can both see, and give something small of your own too.'],
        ['Meeleven met wat je aan iemand ziet is een goed begin', 'Een open vraag redt een stil praatje', 'Een compliment wegwuiven is beleefd bescheiden'],
        ['Sympathy for what you notice about someone is a good start', 'An open question saves a quiet chat', 'Waving a compliment away is politely modest'],
      ),
      2: L(
        ['Doorgaan op wat de ander zelf noemt, en stoppen met een zin die waar is.'],
        ['Carry on with what the other brings up, and stop with a line that is true.'],
        ['Een smoes is beleefder dan de waarheid', 'Je eigen verhaal laat zien dat je het kent', 'Doen alsof het voor de ander is maakt het aardiger'],
        ['An excuse is more polite than the truth', 'Your own story shows that you know the feeling', 'Pretending it is for the other makes it nicer'],
      ),
      3: L(
        ['Op de vloer eerlijk zijn over wat je opschrijft en doorvertelt, en boven en beneden hetzelfde zeggen.'],
        ['Be honest on the floor about what you write down and pass on, and say the same upstairs and down.'],
        ['Geruststellen mag, ook als je het niet zeker weet', 'Het eens zijn over de directie schept een band', '“Een van hen” verraadt niemand'],
        ['You may reassure, even if you aren’t sure', 'Agreeing about management creates a bond', '“One of them” gives nobody away'],
      ),
      4: L(
        ['Kiezen of je naar werk overstapt, en dan open zijn over waarom je belt of vraagt.'],
        ['Choose whether to move on to work, and then be open about why you call or ask.'],
        ['Een warme opening mag je doel even verbergen', 'Een zucht over werk is een vraag om hulp', 'Een probleem dat je kunt oplossen, geef je door'],
        ['A warm opening may hide your aim for a moment', 'A sigh about work is a request for help', 'A problem you could solve is one you pass on'],
      ),
    },
    tension: {
      1: L(
        ['Eén ding toevoegen aan het idee van een ander, en een echt bezwaar gewoon zeggen.'],
        ['Add one thing to someone else’s idea, and say a real objection plainly.'],
        ['Een compliment is ook “ja, en”', 'Een voorwaarde met “en” ervoor is geen rem', 'Hoe meer je toevoegt, hoe beter'],
        ['A compliment is a “yes, and” too', 'A condition with “and” in front is no brake', 'The more you add, the better'],
      ),
      2: L(
        ['Het doel achter een idee vinden, het probleem samen oplossen en eerlijk zijn als het niet doorgaat.'],
        ['Find the aim behind an idea, solve the problem together and be honest when it won’t happen.'],
        ['Het idee is wat iemand wil bereiken', 'Zelf een oplossing maken is het behulpzaamst', '“Ik neem het mee” is vriendelijker dan nee'],
        ['The idea is what someone is after', 'Making the solution yourself is most helpful', '“I’ll take it along” is kinder than no'],
      ),
      3: L(
        ['Van allebei zeggen wat je hoort voor je verder gaat, en zien wanneer iets geen ruzie is.'],
        ['Say what you hear from both before moving on, and see when something is no quarrel.'],
        ['Het gezamenlijke doel haalt de spanning eruit', 'Een pauze is altijd een goed begin', 'Een goed gesprek met z’n drieën lost het op'],
        ['The shared aim takes the tension away', 'A break is always a good start', 'A good talk with the three of you will solve it'],
      ),
      4: L(
        ['Wegen of iets een zijspoor is, en parkeren met een naam, een dag en wat je zelf kunt.'],
        ['Weigh whether something is a side track, and park it with a name, a day and what you can do.'],
        ['Netjes parkeren past bij elk punt dat terugkomt', 'Een bedankje geeft het gesprek weer richting', 'Een stellige belofte is een duidelijke afspraak'],
        ['Neat parking suits any point that keeps coming back', 'A thank you gives the talk direction again', 'A firm promise is a clear agreement'],
      ),
    },
  },
};

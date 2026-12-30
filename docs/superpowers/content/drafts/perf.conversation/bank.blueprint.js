// Blueprint perf.conversation, DRAFT: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });

export default {
  module: 'perf.conversation',
  topics: {
    talk: {
      1: L(
        ['Zien welk soort gesprek iemand voert of vraagt, en feit, verklaring en oordeel uit elkaar houden.'],
        ['See which kind of talk someone is having or asking for, and keep fact, explanation and judgement apart.'],
        ['Voorzichtig gebracht is een oordeel geen oordeel meer', 'Wie cijfers heeft, mag ook zeggen hoe iemand presteert', 'Een geruststellend praatje vervangt zeggen wat je komt doen'],
        ['A verdict put gently is no longer a verdict', 'Whoever has the numbers may also say how someone performs', 'A reassuring chat replaces saying what you came for'],
      ),
      2: L(
        ['Een prestatiegesprek van feiten tot afspraak voeren, ook als de data betwist wordt of nog te kort is.'],
        ['Take a performance conversation from facts to commitment, also when the data is disputed or too short.'],
        ['Uit voorzichtigheid een van twee getallen kiezen', 'De oorzaak met de meeste schade is het patroon', 'Na een paar weken al kunnen zeggen dat het gewone schommeling is'],
        ['Picking one of two figures to be on the safe side', 'The cause with the most damage is the pattern', 'Calling it normal variation after just a few weeks'],
      ),
      3: L(
        ['Kiezen wat je doet als het gesprek vastloopt, en dat hardop zeggen met de reden.'],
        ['Choose what to do when the talk gets stuck, and say it out loud with the reason.'],
        ['Doorpraten tot er een oorzaak op tafel ligt', 'De andere afdeling hoort erbij zodra haar naam valt', 'Een aanvallende baas moet je voor de groep terechtwijzen'],
        ['Keeping on until a cause is on the table', 'The other department has to join as soon as it is named', 'An attacking boss should be put right in front of the group'],
      ),
      4: L(
        ['Onder druk van een manager bij het werk en de gegevens blijven en weten wat je niet zegt, schrijft of doorgeeft.'],
        ['Stick to the work and the data under pressure from a manager, and know what you do not say, write or pass on.'],
        ['Een voorzichtig geschreven oordeel is wel toegestaan', 'Een klein verschil kun je wegwuiven', 'Wat iemand zelf vertelde, verklaart de cijfers en mag dus mee'],
        ['A carefully worded verdict is allowed', 'A small gap can be waved away', 'What someone told you explains the numbers, so it can go along'],
      ),
    },
    feedback: {
      1: L(
        ['Een zin over het werk kiezen in plaats van over de persoon, bij kritiek en bij lof.'],
        ['Pick a sentence about the work rather than the person, for criticism and for praise.'],
        ['Een zachte toevoeging maakt een etiket onschuldig', 'Lof kan geen kwaad en hoeft niet nagekeken te worden', 'Bij tegenspraak trek je de opmerking in of verwijs je door'],
        ['A soft ending makes a label harmless', 'Praise can do no harm and needs no checking', 'When someone pushes back you withdraw the remark or pass it on'],
      ),
      2: L(
        ['Tien minuten met een ploeg voorbereiden en bijsturen als de teamleider iets anders wil of de telling niet klopt.'],
        ['Prepare ten minutes with a crew and adjust when the team lead wants something else or the count is wrong.'],
        ['Een andere ploeg ernaast maakt mensen wakker', 'Een kleine telfout verandert het beeld niet, dus je gaat door', 'Jij bedenkt vooraf wat de ploeg gaat proberen'],
        ['Another crew alongside wakes people up', 'A small counting error does not change the picture, so you carry on', 'You work out beforehand what the crew will try'],
      ),
      3: L(
        ['Uitzoeken waarom feedback niets verandert en kiezen tussen kijken, stoppen, veranderen of een verbeterproject.'],
        ['Find out why feedback changes nothing and choose between looking, stopping, changing or an improvement project.'],
        ['Vaker tonen lost het op', 'Verandert er niets, dan is stoppen de eerste stap', 'Zelf een lijst verbeteringen maken helpt de ploeg op weg'],
        ['Showing it more often solves it', 'If nothing changes, stopping is the first step', 'Writing a list of improvements yourself gets the crew going'],
      ),
      4: L(
        ['Een leidinggevende feedback geven op zijn reactie op rood, en veiligheid combineren met normen en de regel voor rood.'],
        ['Give a leader feedback on his reaction to red, and combine safety with standards and the rule for red.'],
        ['Dat mensen durven melden is genoeg', 'Feedback is een advies over wat hij moet laten', 'Elk rood vraagt een oorzaak, of juist geen enkel rood'],
        ['People daring to report is enough', 'Feedback is advice on what he should stop doing', 'Every red needs a cause, or no red does'],
      ),
    },
    hold: {
      1: L(
        ['Een vage actie concreet maken met één naam, één dag en iets om te zien, ook als gast.'],
        ['Make a vague action concrete with one name, one day and something to see, also as a guest.'],
        ['De eigenaar moet het werk zelf doen', 'Een naam en een dag zijn genoeg', 'Een hecht team heeft geen namen nodig'],
        ['The owner has to do the work himself', 'A name and a day are enough', 'A close team needs no names'],
      ),
      2: L(
        ['Een echte ja krijgen: zwijgen, uren bij de teamleider leggen en een verkeerd teruggezegde afspraak herstellen.'],
        ['Get a real yes: stay silent, take hours to the team lead and repair an agreement said back wrongly.'],
        ['Een stilte moet je vullen om het makkelijk te maken', 'Wie overwerk aanbiedt, heeft ja gezegd', 'Een verkeerd teruggezegde afspraak los je later per mail op'],
        ['A silence has to be filled to make it easy', 'Someone who offers overtime has said yes', 'An agreement said back wrongly can be fixed later by email'],
      ),
      3: L(
        ['Bij een gemiste afspraak de stap kiezen die past bij de keer, de groep of de persoon, en feiten geven zonder oordeel.'],
        ['Pick the step for a missed agreement by the time, the group or the person, and give facts without a verdict.'],
        ['Bij een misverstand eerst bewijzen wie gelijk heeft', 'Een gemiste ploegafspraak vraagt om een schuldige', 'Wie iemand verdedigt, geeft geen oordeel'],
        ['With a misunderstanding, first prove who is right', 'A missed crew agreement calls for a culprit', 'Defending someone is not a verdict'],
      ),
      4: L(
        ['Een stap terug volhouden als er iets blijft liggen, en weten wanneer je wel meteen iets doet.'],
        ['Keep your step back when something is left lying, and know when you do act at once.'],
        ['Eén misser bewijst dat de herinneringen terug moeten', 'Stap terug betekent dat je nergens meer over gaat', 'Zelf op donderdag nalopen is geen bewaken'],
        ['One slip proves the reminders have to return', 'Stepping back means you have no part in anything', 'Checking on Thursdays yourself is not guarding'],
      ),
    },
  },
};

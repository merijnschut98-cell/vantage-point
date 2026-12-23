// Introduction and level openers of perf.dashboards, a draft that waits for the wiring of the module.
// `intro` goes into introtext.js, the entries of `openers` into openers.perf.js.
export const intro = {
  'perf.dashboards': {
    nl: ['Een klant vraagt om een dashboard met alles erop, en een half jaar later kijkt niemand meer. Deze module begint bij het besluit dat het scherm moet helpen nemen. Daarna kun je een schets maken, een passende grafiek kiezen en een bord helpen gebruiken.',
      'Je begint met Eerst het besluit, over wie wat beslist en wat daarvoor nodig is. Dan volgt De juiste grafiek. Bij Eén beeldtaal gaat het erom dat plan en werkelijk er overal hetzelfde uitzien. Het laatste onderwerp is Het bord in gebruik.'],
    en: ['A client asks for a dashboard with everything on it, and six months later nobody looks at it. This module starts from the decision the screen has to support. After it you can draw a sketch, choose a fitting chart and help people use a board.',
      'You start with Decisions first, about who decides what and what they need for it. Then comes Choosing the chart. One visual language is about making plan and actual look the same everywhere. The last topic is The board in use.'],
  },
};

export const openers = {
  'perf.dashboards/decisions': {
    2: {
      nl: 'Het begon met een zin over wie wat beslist. Op Werkkennis maak je van de wens om alles te zien een paar vragen met een cijfer erbij. Je tekent ze op papier en laat de lezer zeggen wat hij nu zou doen, voor iemand gaat bouwen.',
      en: 'It began with one sentence on who decides what. At Working knowledge you turn the wish to see everything into a few questions, each with a number. You draw them on paper and let the reader say what they would do now, before anyone builds.',
    },
    3: {
      nl: 'Niet alles hoeft op het eerste scherm. Met Gevorderd verdeel je cijfers over dat scherm, een klik dieper, een melding en een rapport. Je kiest ook of twee lezers samen kunnen kijken en hoe actueel de gegevens moeten zijn.',
      en: 'Not everything has to be on the first screen. The Advanced level divides numbers between that screen, one click down, an alert and a report. You also choose whether two readers can share a view and how current the data must be.',
    },
    4: {
      nl: 'Een scherm laat ook mensen zien, soms zonder dat zij het weten. Bij Expert kijk je wie zichtbaar wordt en wie het dashboard verzorgt als jij vertrekt. Soms is je advies om niet te bouwen of om een bestaand scherm uit te zetten.',
      en: 'A screen also puts people on view, sometimes without their knowing. As an Expert you check who becomes visible and who looks after the dashboard when you leave. Sometimes your advice is to build nothing or to switch an existing screen off.',
    },
  },
  'perf.dashboards/charts': {
    2: {
      nl: 'Een lijn voor verloop en balken om te vergelijken, zo ver was je. Op Werkkennis bouw je een grafiek in een paar vaste keuzes en zet je de as en de volgorde goed. Ook haal je weg wat niets vertelt.',
      en: 'You had got as far as a line for movement and bars to compare. At Working knowledge you build a chart through a few fixed choices and get the axis and the order right. You also remove whatever tells the reader nothing.',
    },
    3: {
      nl: 'Op een klein scherm is weinig ruimte. Op Gevorderd kies je tussen een smalle balk met een doelstreep, een rij kleine grafieken en een lijntje naast een getal. Van elk weet je wat de lezer dan niet meer ziet.',
      en: 'A small screen leaves little room. At the Advanced level you choose between a slim bar with a target mark, a set of small charts and a tiny line beside a number. For each one you know what the reader can no longer see.',
    },
    4: {
      nl: 'Een grafiek kan kloppen tot op het cijfer en toch een verkeerd beeld geven. Bij Expert controleer je andermans grafiek op de as, de periode en op wat ontbreekt. Je geeft een betere versie terug en vraagt eerst wat de maker wilde laten zien.',
      en: 'A chart can be correct to the last digit and still give a false picture. As an Expert you check someone else’s chart for its axis, its period and what is missing. You hand back a better version, after first asking what the maker wanted to show.',
    },
  },
  'perf.dashboards/notation': {
    2: {
      nl: 'Plan en werkelijk hebben nu elk een vaste vorm. Op Werkkennis laat je het verschil ertussen zelf zien. Je kleurt op goed of slecht, zet er een teken en een woord bij en zorgt dat het ook zonder kleur leesbaar is.',
      en: 'Plan and actual now each have a fixed look. At Working knowledge you show the gap between them directly. You colour it by good or bad, add a sign and a word, and make sure it can still be read without colour.',
    },
    3: {
      nl: 'Een huisregel van een pagina, een gepubliceerde standaard of wat het programma vanzelf doet. Met Gevorderd kies je daartussen en weet je wat elk kost. Je zet de voors en tegens op een rij, ook voor de telefoon en de huisstijl, en de klant beslist.',
      en: 'A one-page house rule, a published standard or whatever the software does by itself. Advanced is about choosing between them and knowing what each costs. You lay out the pros and cons, including for phones and brand colours, and the client decides.',
    },
    4: {
      nl: 'Bij Expert zet je de rapporten van een afdeling echt om. Je begint met een rapport dat veel wordt gebruikt en laat oud en nieuw een tijdje naast elkaar lopen. Je regelt wie een uitzondering mag toestaan en belooft niet meer dan je kunt waarmaken.',
      en: 'As an Expert you actually convert the reports of one department. You start with a report that is used a lot and run old and new side by side for a while. You settle who may allow an exception and promise no more than you can deliver.',
    },
  },
  'perf.dashboards/board': {
    2: {
      nl: 'Een bord lezen kun je al. Op Werkkennis zorg je dat er ook iets gebeurt. Naast elk rood vakje komt een actie of een notitie, en leidinggevenden komen op vaste tijden langs om te vragen hoe het met het werk staat.',
      en: 'Reading a board is something you can already do. At Working knowledge you make sure something also happens. Every red box gets an action or a note, and leaders come by at fixed times to ask how the work is going.',
    },
    3: {
      nl: 'Wand, scherm of telefoon hangt af van wie het ziet en wie erop schrijft. Op Gevorderd maak je die keuze, eventueel als mengvorm. Je herkent ook een bord dat langzaam doodgaat en bespreekt met het team of je het herstelt, inkort of weghaalt.',
      en: 'Wall, screen or phone depends on who sees it and who writes on it. With Advanced you make that choice, possibly as a mix. You also recognise a board that is slowly dying and discuss with the team whether to repair it, shrink it or take it down.',
    },
    4: {
      nl: 'De directie wil geen bord zien maar een boodschap. Bij Expert zet je die als titel boven een grafiek die haar draagt. Je noemt wat je weglaat en wat de grafiek niet kan aantonen, en je sluit af met wat je van hen nodig hebt.',
      en: 'Senior management needs a message more than a board. As an Expert you put it as the title above a chart that carries it. You mention what you leave out and what the chart cannot show, and you end with what you need from them.',
    },
  },
};

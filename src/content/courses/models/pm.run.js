// Model cards of pm.run: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 24 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Shop talk without a known author: the page below only repeats a saying its writer had heard. The drawing is our own.
  'pm.run.status.melon': {
    shape: 'melon',
    name: L('Het watermeloenproject', 'The watermelon project'),
    by: L('Projecttaal, geen bekende bedenker. Eigen tekening.', 'Project slang, no known author. Our own drawing.'),
    source: 'https://learn.microsoft.com/en-us/archive/blogs/anitag/theres-no-room-for-watermelons',
    alt: L('Twee watermeloenen. De hele is groen van buiten: het rapport. De doorgesneden is rood van binnen: het project.', 'Two watermelons. The whole one is green outside: the report. The cut one is red inside: the project.'),
    draw: {
      outside: L('groen van buiten', 'green outside'), inside: L('rood van binnen', 'red inside'),
      report: L('het rapport', 'the report'), project: L('het project', 'the project'),
    },
    parts: [
      [L('Groen van buiten', 'Green outside'), L('Het rapport zegt: we liggen op koers.', 'The report says: we are on track.')],
      [L('Rood van binnen', 'Red inside'), L('Het project haalt het zo niet.', 'The project will not make it this way.')],
      [L('Hoe dat komt', 'How it happens'), L('Mensen hopen het in te halen en zijn bang dat de boodschapper de schuld krijgt.', 'People hope to catch up and fear the messenger will take the blame.')],
      [L('Meld het vroeg', 'Report it early'), L('Dan kan de sponsor nog mensen of tijd regelen.', 'Then the sponsor can still arrange people or time.')],
    ],
    work: L('Een project staat al maanden op groen. Vraag niet “gaat het goed?”, maar: “Welke mijlpaal is op tijd gehaald, en wat ontbreekt er nog?”', 'A project has been green for months. Do not ask “is it going well?”, but: “Which milestone was reached on time, and what is still missing?”'),
  },
};

// Model cards of eng.improve, draft. Same shape as the design's src/content/courses/models/<moduleId>.js.
// Sources were opened on 24 December 2026. source: the page for the form and the maker, not shown in the app.
const L = (nl, en) => ({ nl, en });

export default {
  // Also seen: https://sixsigmastudyguide.com/cause-effect-diagram-aka-ishikawa-fishbone-herringbone-fishikawa/ (1943, popular in the 1960s),
  // https://en.wikipedia.org/wiki/Ishikawa_diagram (popular in the 1960s, basic idea from the 1920s, 5M with extra groups).
  'eng.improve.fishbone.bones': {
    shape: 'fishbone',
    name: L('Visgraat (Ishikawa)', 'Fishbone (Ishikawa)'),
    by: L('Naar Kaoru Ishikawa, jaren veertig. Bekend sinds de jaren zestig.', 'After Kaoru Ishikawa, 1940s. Well known since the 1960s.'),
    source: 'https://www.12manage.com/methods_ishikawa_cause_effect_diagram.html',
    alt: L('Vis met het probleem in de kop en zes graten: mens, machine en methode boven, materiaal, meting en milieu onder.', 'Fish with the problem in its head and six bones: man, machine and method above, material, measurement and mother nature below.'),
    altBare: L('Vis met een kop en zes graten, drie boven en drie onder, zonder namen.', 'Fish with a head and six bones, three above and three below, without names.'),
    draw: {
      head: L('probleem', 'problem'),
      bones: [L('mens', 'man'), L('machine', 'machine'), L('methode', 'method'), L('materiaal', 'material'), L('meting', 'measurement'), L('milieu', 'mother nature')],
    },
    parts: [
      [L('De kop', 'The head'), L('Het probleem, met cijfers.', 'The problem, with numbers.')],
      [L('De graten', 'The bones'), L('Zes groepen waarin je zoekt: de 6M.', 'Six groups to search in: the 6M.')],
      [L('De zijtakjes', 'The twigs'), L('Kandidaat-oorzaken: ze kunnen waar zijn, maar zijn niet bewezen.', 'Candidate causes: they might be true, but are not proven.')],
      [L('Daarna', 'After that'), L('Feiten bepalen welke overblijven. Dan pas 5 keer waarom.', 'Facts decide which ones are left. Only then 5 whys.')],
    ],
    work: L('Stofinsluitingen in spuitcabine 2, sinds week 10. Cabine 1 gebruikt dezelfde grondlak en heeft geen stijging. Het briefje “nieuwe leverancier grondlak” valt dus af.', 'Dust inclusions in paint booth 2, since week 10. Booth 1 uses the same primer and shows no rise. So the note “new primer supplier” drops out.'),
  },

  // Icons checked on https://vsmstudio.app/vsm-symbols; year and maker on https://en.wikipedia.org/wiki/Value-stream_mapping.
  // The numbers are those of the bracket plant in the micro lesson "practice"; the drawing shows two of its four steps.
  'eng.improve.vsm.symbols': {
    shape: 'streammap',
    name: L('Waardestroomkaart', 'Value stream map'),
    by: L('Naar Mike Rother en John Shook, Learning to See, 1999', 'After Mike Rother and John Shook, Learning to See, 1999'),
    source: 'https://www.mmsonline.com/articles/picture-perfect-manufacturing',
    alt: L('Bovenaan klant, productieplanning en leverancier. In het midden procesblokken met voorraaddriehoeken ertussen. Onderaan de tijdlijn: dagen wachten, seconden werk.', 'Customer, production control and supplier on top. Process boxes in the middle with stock triangles between them. The timeline below: days of waiting, seconds of work.'),
    altBare: L('Drie blokken bovenaan, twee blokken en drie driehoeken in het midden, een getrapte lijn onderaan, zonder namen.', 'Three boxes on top, two boxes and three triangles in the middle, a stepped line below, without names.'),
    draw: {
      supplier: L('leverancier', 'supplier'), control: L('productieplanning', 'production control'), customer: L('klant', 'customer'),
      process: L('procesblok', 'process box'), data: L('datablok', 'data box'), stock: L('voorraad', 'stock'), push: L('duwen', 'push'), time: L('tijdlijn', 'timeline'),
      wait: ['10 d', '6 d', '3 d'], work: ['2 s', '45 s'],
    },
    parts: [
      [L('Bovenaan', 'At the top'), L('Wie bestelt, levert en plant.', 'Who orders, supplies and plans.')],
      [L('Procesblok en datablok', 'Process box and data box'), L('Eén stap, met de cijfers eronder.', 'One step, with its figures below.')],
      [L('Voorraad', 'Stock'), L('Driehoek met een I: delen die wachten.', 'Triangle with an I: parts that wait.')],
      [L('Duwen', 'Push'), L('Gestreepte pijl: gemaakt volgens planning, of het nu nodig is of niet.', 'Striped arrow: made to a schedule, whether it is needed now or not.')],
      [L('Tijdlijn', 'Timeline'), L('Boven wachten, onder werken. Hier twee stappen van de vier.', 'Waiting on top, working below. Two of the four steps here.')],
    ],
    work: L('Een beugel wacht 6 dagen op 45 seconden lassen. Vraag dus eerst waarom er zoveel ligt, voordat iemand een snellere lasmachine wil.', 'A bracket waits 6 days for 45 seconds of welding. So first ask why so much is lying there, before anyone wants a faster welder.'),
  },
};

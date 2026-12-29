// The hard cases. Not in the first screen: a screen that needs them imports this file, and each case file is
// loaded when it is opened. `anchor` is the module that must be finished before the case opens (design 4.2).
// These files are the source: edit a case here, and write a new one here on its own branch. The folder of the case in
// docs/superpowers/content/drafts/cases/ holds only its truth table, sources and played paths.
export const CASES = [
  { id: 'eng.case.pomphuis', subject: 'eng', field: 'eng.field.run', anchor: 'eng.quality',
    title: { nl: 'Lekkende pomphuizen', en: 'Leaking pump housings' }, minutes: 10 },
  { id: 'pm.case.omstellen', subject: 'pm', field: 'pm.field.people', anchor: 'pm.stuck',
    title: { nl: 'Het omstelproject dat stil valt', en: 'The changeover project that stalls' }, minutes: 10 },
  { id: 'eng.case.ovenlager', subject: 'eng', field: 'eng.field.run', anchor: 'eng.maintenance',
    title: { nl: 'Het lager van de ovenventilator', en: 'The oven fan bearing' }, minutes: 11 },
  { id: 'eng.case.lasstroom', subject: 'eng', field: 'eng.field.making', anchor: 'eng.joining',
    title: { nl: 'De beste lasser en zijn eigen stroom', en: 'The best welder and his own current' }, minutes: 11 },
  { id: 'eng.case.aansluiting', subject: 'eng', field: 'eng.field.energy', anchor: 'eng.gridops',
    title: { nl: 'De beloofde datum', en: 'The promised date' }, minutes: 11 },
  { id: 'eng.case.modem', subject: 'eng', field: 'eng.field.digital', anchor: 'eng.ot',
    title: { nl: 'Het snelle kastje', en: 'The quick little box' }, minutes: 11 },
  { id: 'eng.case.proefje', subject: 'eng', field: 'eng.field.better', anchor: 'eng.improve',
    title: { nl: 'Hun idee of jouw cijfers', en: 'Their idea or your figures' }, minutes: 11 },
  { id: 'pm.case.golive', subject: 'pm', field: 'pm.field.it', anchor: 'pm.itproject',
    title: { nl: 'Maandag live?', en: 'Live on Monday?' }, minutes: 11 },
  { id: 'pm.case.overdracht', subject: 'pm', field: 'pm.field.lifecycle', anchor: 'pm.land',
    title: { nl: 'Vrijdag ben je weg', en: 'You leave on Friday' }, minutes: 11 },
  { id: 'pm.case.wiezei', subject: 'pm', field: 'pm.field.portfolio', anchor: 'pm.consult',
    title: { nl: 'Wie zei dat?', en: 'Who said that?' }, minutes: 11 },
  { id: 'pm.case.aanvoerder', subject: 'pm', field: 'pm.field.people', anchor: 'pm.lead',
    title: { nl: 'Op de bank?', en: 'On the bench?' }, minutes: 11 },
];

export async function loadCase(id, lang, attempt = 0) {
  if (!CASES.some((c) => c.id === id)) throw new Error(`unknown case ${id}`);
  const mod = await import(`./${id}.${lang === 'en' ? 'en' : 'nl'}.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

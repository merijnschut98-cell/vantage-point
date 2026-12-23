// The hard cases. Not in the first screen: a screen that needs them imports this file, and each case file is
// loaded when it is opened. `anchor` is the module that must be finished before the case opens (design 4.2).
// These files are the source: edit a case here, and write a new one here on its own branch. The folder of the case in
// docs/superpowers/content/drafts/cases/ holds only its truth table, sources and played paths.
export const CASES = [
  { id: 'eng.case.pomphuis', subject: 'eng', field: 'eng.field.run', anchor: 'eng.quality',
    title: { nl: 'Lekkende pomphuizen', en: 'Leaking pump housings' }, minutes: 10 },
  { id: 'pm.case.omstellen', subject: 'pm', field: 'pm.field.people', anchor: 'pm.stuck',
    title: { nl: 'Het omstelproject dat stil valt', en: 'The changeover project that stalls' }, minutes: 10 },
];

export async function loadCase(id, lang, attempt = 0) {
  if (!CASES.some((c) => c.id === id)) throw new Error(`unknown case ${id}`);
  const mod = await import(`./${id}.${lang === 'en' ? 'en' : 'nl'}.js${attempt ? `?retry=${attempt}` : ''}`);
  return mod.default;
}

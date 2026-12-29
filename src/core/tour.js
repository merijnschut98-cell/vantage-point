// The tour page ("What's inside"): what the app holds, counted from the data
// itself so the numbers never go stale. Pure; the screen is src/ui/tour.js.
import { MODULES, FIELDS, SUBJECT_BAR, shownSubjects, isComing } from '../content/courses/index.js';
import { mapFor } from '../content/courses/maps/index.js';
import { DRILLS } from './progress.js';

// The one film the tour plays in place: the Engineering energy field film.
export const FEATURED_FILM = 'eng.field.energy';

// The subjects in the order of the app. Films are counted from the manifest of
// rendered films (null while it has not loaded, so a screen shows no number
// rather than a wrong one). Speaking has no modules: its drills are its content.
export function tourModel(manifest, modules = MODULES) {
  const films = manifest && manifest.films ? Object.keys(manifest.films) : null;
  const course = (id) => {
    const mods = MODULES.filter((m) => m.subject === id);
    const map = mapFor(id);
    // The first module that can be opened, in the order of the fields: where the road or reading order starts.
    // A module still to come opens nothing, so it is never the one to try; null when all are still to come.
    const first = FIELDS.filter((f) => f.subject === id).flatMap((f) => f.modules).find((x) => mods.some((m) => m.id === x && !isComing(m)));
    return {
      id,
      modules: mods.length,
      lessons: mods.reduce((n, m) => n + m.lessons.length, 0),
      films: films ? films.filter((f) => f.startsWith(`${id}.`)).length : null,
      drills: 0,
      hasMap: Boolean(map),
      firstModule: first || null,
    };
  };
  // Speaking, Engineering and Projects are always listed; a later subject once it has a module.
  const listed = (id) => id === 'eng' || id === 'pm' || shownSubjects(modules).includes(id);
  return SUBJECT_BAR.flatMap((id) => {
    if (id === 'speak') return [{ id, modules: 0, lessons: 0, films: 0, drills: DRILLS.length, hasMap: false, firstModule: null }];
    return listed(id) ? [course(id)] : [];
  });
}

// The picture on each card of a subject page: one per theme (a zone of the subject map), and for Speaking, which has
// one theme, one per module. `src` is a painting that exists; without one the card shows `icon` on a tinted field of
// the same size. Prompts for the missing ones: docs/superpowers/content/briefs/theme-paintings.md.
const scene = (name) => `brand/scenes/${name}.webp`;

export const THEME_PICTURES = Object.freeze({
  'eng.field.run': { src: scene('eng.flow.takt'), icon: 'wrench' },
  'eng.field.better': { src: scene('eng.reliability.rca'), icon: 'crosshair' },
  'eng.field.making': { src: scene('eng.flow.smed'), icon: 'ruler' },
  'eng.field.energy': { src: scene('eng.gridbasics.backbone'), icon: 'zap' },
  'eng.field.digital': { icon: 'keyboard' },
  'pm.field.lifecycle': { src: scene('pm'), icon: 'route' },
  'pm.field.people': { icon: 'users' },
  'pm.field.portfolio': { icon: 'briefcase' },
  'pm.field.it': { icon: 'shuffle' },
  'perf.field.direction': { icon: 'compass' },
  'perf.field.data': { src: scene('perf'), icon: 'gauge' },
  'perf.field.people': { icon: 'users' },
  'world.field.works': { icon: 'globe' },
  'world.field.society': { icon: 'scale' },
  'speak.words': { icon: 'book-open' },
  'speak.voice': { icon: 'mic' },
  'speak.structure': { icon: 'layers' },
  'speak.talk': { icon: 'message-circle' },
  'speak.pressure': { icon: 'flame' },
});

// The fifteen cards in the order of the design's first batch, and one way to draw them. The value disciplines come last, as
// number 16: their lesson is not written yet.
import { MODELS as SIX } from '../../../specs/model-cards/models.js';
import { modelSvg } from '../../../specs/model-cards/shapes.js';
import { SHAPES, toSvg } from './shapes.js';
import improve from './eng.improve.js';
import flow from './eng.flow.js';
import safety from './eng.safety.js';
import intake from './pm.intake.js';
import approach from './pm.approach.js';
import close from './pm.close.js';
import run from './pm.run.js';
import kpis from './perf.kpis.js';

const six = (id) => SIX.find((m) => m.id === id);
const all = { ...improve, ...flow, ...safety, ...intake, ...approach, ...close, ...run, ...kpis };
const draft = (id) => ({ id, ...all[id] });

export const DRAFTS = ['eng.improve.fishbone.bones', 'eng.flow.oee.three', 'pm.intake.sipoc.whatis', 'pm.approach.route.phases', 'eng.safety.risk.strategy', 'eng.improve.vsm.symbols', 'pm.close.report.pyramid', 'eng.flow.changeover.smed', 'perf.kpis.steer.views', 'pm.run.status.melon'].map(draft);
export const MODELS = [
  six('eng.improve.pdca.cycle'), six('pm.intake.stakeholders.map'), six('perf.kpis.drivers.read'),
  ...DRAFTS.slice(0, 9),
  six('eng.maintenance.failure.bathtub'), six('speak.words.tone.build'), DRAFTS[9], six('pm.strategy.disciplines.triangle'),
];

// The six come from the prototype as a string: read as XML, never as HTML. Without names their bold and small labels go,
// the grey words on the axes stay.
export function drawModel(model, lang, { names = true } = {}) {
  if (SHAPES[model.shape]) return toSvg(model, lang, { names });
  const doc = new DOMParser().parseFromString(modelSvg(model, lang).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '), 'image/svg+xml');
  const svg = document.importNode(doc.documentElement, true);
  if (!names) {
    svg.querySelectorAll('text:not(.mc-m)').forEach((t) => t.remove());
    svg.setAttribute('aria-label', lang === 'nl' ? 'De tekening zonder namen' : 'The drawing without names');
  }
  return svg;
}

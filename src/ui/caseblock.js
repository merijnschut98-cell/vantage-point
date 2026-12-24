// The way into the hard cases: a block on the subject's home, and the same row on the module a case leans on.
// Only the list of cases and the small record module: no case file and no case screen are loaded here.
import { h, rowCard } from './dom.js';
import { ico } from './icons.js';
import { CASES } from '../content/cases/index.js';
import { metaOf } from '../content/courses/index.js';
import { caseOpen, recordOf } from '../core/caserecord.js';
import { isDone } from '../core/known.js';

// Open, or started or played before: a module that grows later does not take a case away again.
export function caseState(state, meta) {
  const rec = recordOf(state, meta);
  const open = rec.plays > 0 || !!rec.progress || caseOpen(state, meta, metaOf(meta.anchor));
  return { open, started: !!rec.progress, played: rec.plays > 0 };
}

export function caseRow(app, meta, from = null) {
  const t = app.t;
  const lang = app.lang === 'en' ? 'en' : 'nl';
  const s = caseState(app.state, meta);
  const title = meta.title[lang];
  if (!s.open) {
    const module = metaOf(meta.anchor).title;
    return h('div', { class: 'case-row case-locked', 'data-case': meta.id },
      h('span', { class: 'row-icon', 'aria-hidden': 'true' }, ico('hourglass')),
      h('span', { class: 'row-text' },
        h('span', { class: 'row-label' }, title),
        h('span', { class: 'row-meta' }, t('caseLocked', module[lang] || module.en))));
  }
  return rowCard({
    cls: 'case-row',
    icon: s.played && !s.started ? 'circle-check' : 'drama',
    label: title,
    meta: t(s.started ? 'caseBusy' : s.played ? 'casePlayed' : 'caseMinutes', meta.minutes),
    'data-case': meta.id,
    onclick: () => app.go('case', { subject: meta.subject, caseId: meta.id, ...(from ? { from: from.from, moduleId: from.moduleId } : {}) }),
  });
}

function section(app, cases, from = null, more = []) {
  if (!cases.length) return null;
  return h('section', { class: 'card case-block' },
    h('h2', { class: 'card-title' }, app.t('casesTitle')),
    cases.map((c) => caseRow(app, c, from)),
    more.length ? h('details', { class: 'case-more' }, h('summary', {}, app.t('caseMore', more.length)), more.map((c) => caseRow(app, c, from))) : null);
}

const MAX_SHOWN = 3;
// How far he is in the module a case waits for, 0 to 1.
function anchorShare(state, meta) {
  const ids = metaOf(meta.anchor).lessons;
  const lessons = state.courses?.[meta.subject]?.lessons || {};
  return ids.length ? ids.filter((id) => isDone(lessons[id])).length / ids.length : 0;
}

// A subject has up to six cases, so its block stays short: at most three open ones, what he started first and what
// he played last. The rest is behind one line. With none open it is the one he is closest to, which says how it opens.
export function caseBlock(app, subject) {
  const items = CASES.filter((c) => c.subject === subject).map((c) => ({ c, s: caseState(app.state, c) }));
  const rank = ({ s }) => (s.started ? 0 : s.played ? 2 : 1);
  const open = items.filter((x) => x.s.open).sort((a, b) => rank(a) - rank(b));
  const locked = items.filter((x) => !x.s.open).map((x) => ({ ...x, share: anchorShare(app.state, x.c) })).sort((a, b) => b.share - a.share);
  const all = [...open, ...locked].map((x) => x.c);
  const n = open.length ? Math.min(open.length, MAX_SHOWN) : 1;
  return section(app, all.slice(0, n), null, all.slice(n));
}
export const moduleCases = (app, meta, from) => section(app, CASES.filter((c) => c.anchor === meta.id), { from, moduleId: meta.id });

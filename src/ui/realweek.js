import { h } from './dom.js';
import { ico } from './icons.js';
import { flipTo, backFace, dropEarlyTaps } from './flashcard.js';
import { EVENT_TYPES, SKILLS, pickableModules, addEvent, upcoming, needsReflection, reflect, rehearsalPrompts, setShare, runHardQuestion } from '../core/realweek.js';
import { shownSubjects, metaOf } from '../content/courses/index.js';
import { prepQuestions } from '../core/course.js';
import { topicsView } from '../core/idalias.js';

// Event type -> icon name in icons.js.
export const EVENT_ICON = { client: 'handshake', presentation: 'presentation', teamtalk: 'users', networking: 'message-circle', other: 'pin' };

// Short local date, e.g. "do 29 okt".
export function fmtDay(app, day) {
  const [y, m, d] = day.split('-').map(Number);
  return new Intl.DateTimeFormat(app.lang === 'nl' ? 'nl-NL' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(y, m - 1, d));
}

let starting = false; // a second tap while the coach writes must not start twice

export async function startRehearsal(app, shown) {
  if (starting) return;
  starting = true;
  try {
    await startRehearsalOnce(app, shown);
  } finally {
    starting = false;
  }
}

async function startRehearsalOnce(app, shown) {
  // Use the saved event, not the copy captured when the screen was drawn
  // (the share switch may have changed since).
  const event = (app.state.events || []).find((x) => x.id === shown.id) || shown;
  const prompts = rehearsalPrompts(event, app.lang);
  const { apiKey, model } = app.state.settings;
  // Opt-in: the coach writes the hard question; the local one stays on any error.
  if (apiKey && event.shareWithCoach) {
    const seq = app.navSeq;
    app.toast(app.t('rwCoachWriting'));
    const res = await Promise.race([
      runHardQuestion(apiKey, { event, lang: app.lang, model }),
      new Promise((r) => { setTimeout(() => r({ ok: false, error: 'timeout' }), 8000); }),
    ]);
    if (app.navSeq !== seq) return; // he navigated away meanwhile
    if (res.ok) prompts[1] = { ...prompts[1], body: res.question };
  }
  app.session = { prompts, index: 0, xp: 0, levelUp: false };
  app.go('round', { prompt: prompts[0], modifier: null });
}

// The look back after a moment, as a card that turns (design 2026-12-24-everything-in-cards, 3.8): the tap on how it went
// is the answer and is stored there; the back has the skills and one line, both optional. { el, write }.
function reflectCard(app, e) {
  const t = app.t;
  let rating = null;
  // Optional: which skill he used in the real moment (any number of chips).
  const skills = new Set();
  let turning = false;
  let turnedAt = 0;
  let written = '';
  const note = h('input', { type: 'text', maxlength: 160, enterkeyhint: 'done', placeholder: t('rwNextPh'), class: 'text-input' });
  const host = h('div', { class: 'fc' });
  dropEarlyTaps(host, () => turnedAt);

  // Stored when something changed: on a tap at once, the line when he leaves the field or the screen.
  function write() {
    if (rating == null) return;
    const now = JSON.stringify([rating, note.value.trim().replace(/\s+/g, ' '), [...skills]]);
    if (now === written) return;
    written = now;
    app.setState({ ...app.state, events: reflect(app.state.events || [], e.id, { rating, next: note.value, skills: [...skills] }, Date.now()) });
  }
  note.addEventListener('change', write);
  note.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); note.blur(); } });

  const turn = (face) => {
    turning = true;
    turnedAt = Date.now();
    flipTo(host, face, { inPlace: true, onShown: () => { turning = false; turnedAt = Date.now(); } });
  };
  const head = () => h('p', { class: 'muted small' }, ico(EVENT_ICON[e.type]), ` ${fmtDay(app, e.date)}`);
  const drop = () => h('button', {
    type: 'button', class: 'icon-btn', 'aria-label': t('rwDelete'),
    onclick: () => { app.setState({ ...app.state, events: (app.state.events || []).filter((x) => x.id !== e.id) }); app.go('realweek'); },
  }, ico('trash-2'));
  const front = () => h('div', { class: 'fc-face fc-front' },
    h('div', { class: 'rw-event' }, head(), drop()),
    h('p', { class: 'rw-text' }, e.text),
    h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('rwHowWent')),
    h('div', { class: 'rate-row' }, t('rate').map((label, i) => h('button', {
      type: 'button', class: `rate-btn${rating === i + 1 ? ' on' : ''}`, 'aria-pressed': String(rating === i + 1), onclick: () => pick(i + 1),
    }, h('b', {}, i + 1), h('span', {}, label)))));

  function pick(n) {
    if (turning) return;
    if (rating == null) {
      // Another device may have stored this look back since the screen was drawn: its line and skills are taken along.
      const there = ((app.state.events || []).find((x) => x.id === e.id) || {}).reflection;
      if (there) { note.value = there.next || ''; (there.skills || []).forEach((sk) => skills.add(sk)); }
    }
    rating = n;
    write();
    const back = backFace(app, { result: 'noted', ken: false, heading: t('rwYouGave', n, t('rate')[n - 1]), question: e.text });
    back.append(
      h('p', { class: 'muted small' }, t('rwSaved')),
      h('p', { class: 'field-label' }, t('rwSkillsQ')),
      h('div', { class: 'skill-chips' }, SKILLS.map((sk) => h('button', {
        type: 'button', class: `btn btn-ghost small skill-chip${skills.has(sk) ? ' on' : ''}`, 'aria-pressed': String(skills.has(sk)),
        onclick: (ev) => {
          if (skills.has(sk)) skills.delete(sk); else skills.add(sk);
          ev.currentTarget.classList.toggle('on', skills.has(sk));
          ev.currentTarget.setAttribute('aria-pressed', String(skills.has(sk)));
          write();
        },
      }, t(`skill_${sk}`)))),
      h('label', { class: 'field-label rw-next' }, t('rwNext'), note),
      h('button', { type: 'button', class: 'btn btn-quiet small turn-change', onclick: () => { if (!turning) turn(front()); } }, t('roundChange')));
    turn(back);
  }
  host.replaceChildren(front());
  return { el: h('section', { class: 'card rw-reflect' }, host), write };
}

export function renderRealweek(app, _params, root) {
  const t = app.t;
  const today = app.today();
  const events = app.state.events || [];
  const typeSel = h('select', {}, EVENT_TYPES.map((ty) => h('option', { value: ty }, t(`rwType_${ty}`))));
  const dateIn = h('input', { type: 'date', value: today, min: today });
  const textIn = h('input', { type: 'text', maxlength: 120, placeholder: t('rwTextPh'), class: 'text-input' });
  // Optional: a course topic to refresh just before the moment. Built when the
  // disclosure opens, so the closed form stays as simple as before.
  let topicSel = null;
  const makeTopicSel = () => h('select', { class: 'rw-topic-select', 'aria-label': t('rwTopic') },
    h('option', { value: '' }, t('rwTopicNone')),
    shownSubjects().filter((sub) => pickableModules(sub).length > 0).map((sub) => h('optgroup', { label: t(`subject_${sub}`) },
      pickableModules(sub).map((m) => h('option', { value: m.id }, m.title[app.lang] || m.title.en)))));
  // Exactly one filled button: the first action on the screen gets it.
  let filled = false;
  const primary = () => (filled ? 'btn-ghost' : ((filled = true), 'btn-primary'));
  const reflects = needsReflection(events, today).map((e) => reflectCard(app, e));
  const ups = upcoming(events, today);
  const modTitle = (id) => { const m = metaOf(id); return m ? (m.title[app.lang] || m.title.en) : id; };
  const refreshBtn = (e) => {
    const topic = topicsView(e)[0];
    if (!topic) return null;
    const ids = prepQuestions(app.state, { ...e, topics: [topic] }, app.lang, today);
    if (!ids.length) return null;
    return h('button', {
      class: 'btn btn-ghost small rw-refresh',
      onclick: () => app.go('due', { subject: metaOf(topic).subject, questionIds: ids, prep: e.id }),
    }, ico('repeat'), ' ', t('rwRefresh', modTitle(topic)));
  };
  const rehearseCls = ups.map(() => primary());
  const add = h('button', {
    class: `btn ${primary()}`,
    onclick: () => {
      // What a look back above has stored since the screen was drawn stays.
      const next = addEvent(app.state.events || [], { type: typeSel.value, date: dateIn.value, text: textIn.value, topics: topicSel && topicSel.value ? [topicSel.value] : [] }, `e${Date.now().toString(36)}`);
      if (next.length === (app.state.events || []).length) { app.toast(t('rwMissing')); return; }
      app.setState({ ...app.state, events: next });
      app.go('realweek');
    },
  }, t('rwAdd'));
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': t('close'), onclick: () => app.go('home') }, ico('x')),
      h('div', { class: 'round-title' }, ico('calendar'), ' ', t('rwTitle')), h('div', {})),
    h('main', { class: 'screen realweek' },
      h('p', { class: 'muted' }, t('rwIntro')),
      reflects.map((c) => c.el),
      ups.length ? h('section', { class: 'card' },
        h('h2', { class: 'card-title' }, t('rwComing')),
        ups.map((e, i) => h('div', { class: 'rw-event' },
          h('div', {}, h('p', { class: 'muted small' }, ico(EVENT_ICON[e.type]), ` ${fmtDay(app, e.date)}`), h('p', { class: 'rw-text' }, e.text),
            topicsView(e)[0] && metaOf(topicsView(e)[0]) ? h('p', { class: 'muted small rw-topic-line' }, ico('book-open'), ` ${t('rwTopicShown', modTitle(topicsView(e)[0]))}`) : null,
            app.state.settings.apiKey ? h('label', { class: 'toggle small rw-share' },
              h('input', {
                type: 'checkbox', checked: !!e.shareWithCoach,
                onchange: (ev) => app.setState({ ...app.state, events: setShare(app.state.events, e.id, ev.target.checked) }),
              }),
              h('span', {}, t('rwShare'))) : null,
            refreshBtn(e)),
          h('div', { class: 'rw-actions' },
            h('button', { class: `btn ${rehearseCls[i]} small`, onclick: (ev) => { ev.currentTarget.disabled = true; startRehearsal(app, e); } }, ico('mic'), ' ', t('rwRehearse')),
            h('button', {
              class: 'icon-btn', 'aria-label': t('rwDelete'),
              onclick: () => { app.setState({ ...app.state, events: (app.state.events || []).filter((x) => x.id !== e.id) }); app.go('realweek'); },
            }, ico('trash-2')))))) : null,
      h('section', { class: 'card' },
        h('h2', { class: 'card-title' }, t('rwNew')),
        h('label', { class: 'field-label' }, t('rwType')), typeSel,
        h('label', { class: 'field-label' }, t('rwDate')), dateIn,
        h('label', { class: 'field-label' }, t('rwWhat')), textIn,
        h('details', {
          class: 'rw-topic',
          ontoggle: (ev) => {
            if (!ev.currentTarget.open || topicSel) return;
            topicSel = makeTopicSel();
            ev.currentTarget.append(h('label', { class: 'field-label' }, t('rwTopic')), topicSel);
          },
        }, h('summary', {}, t('rwTopicLink'))),
        h('p', { class: 'muted small' }, t('rwPrivacy')),
        add)));
  // The phone may end an app in the background without a word: the line he typed is kept.
  const write = () => reflects.forEach((c) => c.write());
  const onHide = () => { if (document.visibilityState === 'hidden') write(); };
  document.addEventListener('visibilitychange', onHide, true);
  return () => { document.removeEventListener('visibilitychange', onHide, true); write(); };
}

// "Wereld nu" on screen (design 2026-12-18, section 3.5): the card on the World knowledge home, the list of a
// pack's items and the items as a deck of cards. Every string of a pack goes in as text. Packs load on demand.
import { h, rowCard } from './dom.js';
import { ico } from './icons.js';
import { reelPager, showPanel } from './reelpager.js';
import { backFace, twoSides, markWrongOption, markRightOption } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { helpBlock } from './lesson.js';
import { MODULES, isComing } from '../content/courses/index.js';
import { nowSite } from '../content/courses/nowsources.js';
import { blockVersion } from '../core/unclear.js';
import { NOW_SOURCE, openNow, livePacks, visibleItems, packAge, isOld, readItems, applyNowItem, withdrawnRead } from '../core/now.js';

const source = (app) => app.nowSource || NOW_SOURCE;
const open = (app, wanted) => openNow(source(app), app.state, app.today(), wanted);
const fmt = (app, day) => {
  const [y, m, d] = String(day).split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(app.lang === 'en' ? 'en-GB' : 'nl-NL', { day: 'numeric', month: 'short', ...(String(y) === app.today().slice(0, 4) ? {} : { year: 'numeric' }) });
};
const moduleTitle = (app, id) => { const m = MODULES.find((x) => x.id === id); return m ? m.title[app.lang] : ''; };
const age = (app, pack) => { const n = packAge(pack, app.today()); return n === null ? null : app.t('nowAge', n); };
const join = (...parts) => parts.filter(Boolean).join(' · ');
const ageLine = (app, pack) => join(app.t('nowFrom', fmt(app, pack.published)), age(app, pack));
// "23 dec", and for a running event "23 dec, 22:00 (Nederlandse tijd)".
const moment = (app, asOf) => (asOf.length > 10 ? app.t('nowTime', fmt(app, asOf.slice(0, 10)), asOf.slice(11, 16)) : fmt(app, asOf));
// An older pack beside a newer one, or a newest one that is more than a week old.
const oldLine = (app, packs, pack) => {
  const text = packs.length && packs[0].id !== pack.id ? 'nowOlder' : isOld(pack, app.today()) ? 'nowOld' : null;
  return text ? h('p', { class: 'now-old note small' }, app.t(text)) : null;
};

const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// The card on the subject home; `ready` resolves when it is filled. With nothing live to read it stays empty and is
// not drawn (.now-home:empty).
export function nowCard(app) {
  const t = app.t;
  const box = h('div', { class: 'now-home' });
  const src = source(app);
  // With a live pack its place is kept while it loads: the next step below it does not jump under his thumb.
  const index = async () => {
    const list = await src.index();
    if (livePacks(list, app.today()).length) box.classList.add('loading');
    return list;
  };
  box.ready = openNow({ ...src, index }, app.state, app.today()).then(({ pack, failed }) => {
    box.classList.remove('loading');
    if (failed) return;
    const items = visibleItems(pack, app.today());
    if (!items.length) return;
    const done = items.filter((i) => readItems(app.state, pack.id).has(i.id)).length;
    const old = isOld(pack, app.today());
    const meta = join(done ? t('nowProgress', done, items.length) : old ? null : t('nowNew'), t('nowCard', items.length, fmt(app, pack.expires)), old ? age(app, pack) : null);
    box.append(rowCard({ cls: 'now-entry', icon: 'globe', label: t('nowTitle'), meta, onclick: () => app.go('now', { packId: pack.id }) }));
  });
  return box;
}

// app.go('now', { packId?, itemId? }): the list, or with itemId the deck opened at that item.
export function renderNow(app, { packId = null, itemId = null } = {}, root) {
  const t = app.t;
  let pager = null;
  let dead = false;
  const back = h('button', { type: 'button', class: 'btn btn-quiet small now-back', 'data-back': '', onclick: () => (itemId ? app.go('now', { packId }) : app.go('home')) },
    ico('chevron-left'), ' ', itemId ? t('nowToList') : t('lessonBack'));
  const title = h('h1', { class: itemId ? 'sr' : 'now-title' }, t('nowTitle'));
  const head = h('header', { class: 'now-head' }, back, title);
  const main = h('main', { class: 'screen now-screen' }, head);
  root.append(main);

  // The card fills the screen under the lines above it, also after the phone is turned (those lines may wrap).
  function measure() {
    if (!pager || typeof pager.el.getBoundingClientRect !== 'function' || !main.style || typeof main.style.setProperty !== 'function') return;
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0))}px`);
  }
  const stop = () => { dead = true; if (typeof window.removeEventListener === 'function') window.removeEventListener('resize', measure); if (pager) pager.destroy(); pager = null; };
  stop.ready = open(app, packId).then(({ packs, pack, failed }) => {
    if (dead) return;
    const items = visibleItems(pack, app.today());
    if (failed) {
      main.append(h('p', { class: 'note' }, t('nowFail')), h('button', { type: 'button', class: 'btn btn-primary', onclick: () => app.go('now', { packId, itemId }) }, t('retry')));
      return;
    }
    if (!items.length) { main.append(h('p', { class: 'note now-soon' }, t('nowSoon'))); return; }
    // Item numbers are per pack: when another pack than the one asked for is here, show its list.
    const at = !packId || packId === pack.id ? items.findIndex((i) => i.id === itemId) : -1;
    packId = pack.id;
    if (at >= 0) { deck(packs, pack, items, at); return; }
    itemId = null;
    back.replaceChildren(ico('chevron-left'), ' ', t('lessonBack'));
    title.className = 'now-title';
    list(packs, pack, items);
  });
  return stop;

  function list(packs, pack, items) {
    const read = readItems(app.state, pack.id);
    main.append(
      h('p', { class: 'now-age muted small' }, ageLine(app, pack)),
      ...[oldLine(app, packs, pack)].filter(Boolean),
      ...withdrawnRead(pack, app.state).map((w) => h('p', { class: 'now-withdrawn note small' }, t('nowWithdrawn', fmt(app, w.on)), ' ', w.what[app.lang])),
      h('p', { class: 'muted small' }, t('nowProgress', items.filter((i) => read.has(i.id)).length, items.length)),
      h('div', { class: 'now-list' }, items.map((i) => rowCard({
        cls: `now-row${read.has(i.id) ? ' read' : ''}`, icon: read.has(i.id) ? 'circle-check' : 'globe', label: i.title[app.lang],
        meta: join(moduleTitle(app, i.module), read.has(i.id) ? t('nowRead') : null, i.corrected ? t('nowCorrected', fmt(app, i.corrected.on)) : null),
        onclick: () => app.go('now', { packId: pack.id, itemId: i.id }),
      }))));
    const others = packs.filter((e) => e.id !== pack.id);
    if (others.length) {
      main.append(h('h2', { class: 'now-sub' }, t('nowOthers')), ...others.map((e) => rowCard({
        cls: 'now-pack', icon: 'calendar', label: t('nowFrom', fmt(app, e.published)), meta: age(app, e),
        onclick: () => app.go('now', { packId: e.id }),
      })));
    }
  }

  function deck(packs, pack, items, at) {
    main.className = 'screen lesson reel-on now-screen room';
    main.setAttribute('data-step', '1'); // back goes to the list first
    // The pager of the lesson cards, with their one-time hint of the swipe.
    pager = reelPager(app, {
      axis: 'x', surface: root,
      tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    });
    items.forEach((item, i) => pager.add(card(pack, item, i, items.length)));
    pager.go(at, { instant: true });
    main.append(h('p', { class: 'now-age muted small' }, ageLine(app, pack)), ...[oldLine(app, packs, pack)].filter(Boolean), pager.el);
    measure();
    if (typeof window.addEventListener === 'function') window.addEventListener('resize', measure);
  }

  function card(pack, item, i, n) {
    const lang = app.lang;
    const wasRead = readItems(app.state, pack.id).has(item.id);
    const answered = new Set();
    const done = h('p', { class: 'now-done quiet-line small', 'aria-live': 'polite' }, wasRead ? t('nowRead') : null);
    let line = null; // said once the last card has turned
    const onAnswer = (k) => {
      answered.add(k);
      if (answered.size < item.ask.length) return null;
      // every item of the pack, hidden ones too: an item's share of the XP does not move when another expires
      const res = applyNowItem(app.state, { packId: pack.id, itemId: item.id, itemIds: pack.items.map((x) => x && x.id) }, app.today(), Date.now());
      if (res.state === app.state) return null;
      app.setState(res.state);
      line = `${t('nowRead')} · ${t('xpChip', res.xp)}`;
      return res.xp;
    };
    const onTurned = () => { if (line) { done.classList.add('sr'); done.textContent = line; line = null; } }; // to be heard: to be seen it stands on the back of that card
    const guessFirst = !wasRead && !!item.ask[0].first;
    const body = h('div', { class: 'now-body' });
    const questions = item.ask.map((q, k) => question(item, q, k, guessFirst && k === 0, () => onAnswer(k), () => { body.hidden = false; onTurned(); }));
    // The link to the lasting topic: the lesson, else the module, and nothing while that module is not open.
    const meta = MODULES.find((m) => m.id === item.module && m.subject === 'world' && !isComing(m));
    const lesson = meta && meta.lessons.includes(item.lesson) ? item.lesson : null;
    const link = meta ? h('button', {
      type: 'button', class: 'btn btn-ghost small now-lesson',
      onclick: () => (lesson ? app.go('lesson', { subject: 'world', moduleId: meta.id, lessonId: lesson }) : app.go('module', { subject: 'world', moduleId: meta.id })),
    }, ico('book-open'), ' ', lesson ? t('nowLesson') : t('nowModule', meta.title[lang])) : null;
    const fold = (cls, label, ...kids) => h('details', { class: cls }, h('summary', {}, label), ...kids);
    // inside h() a missing part is left out (append() itself would write "null")
    body.append(h('div', { class: 'now-story' },
      item.corrected ? h('p', { class: 'now-corrected note small' }, `${sentence(t('nowCorrected', fmt(app, item.corrected.on)))}: `, item.corrected.what[lang]) : null,
      h('p', { class: 'now-text' }, item.text[lang]),
      h('p', { class: 'now-care' }, h('b', {}, `${t('nowCare')}: `), item.care[lang]),
      fold('now-background', t('nowBackground'), h('p', {}, item.background[lang])),
      item.contested && Array.isArray(item.views) ? h('section', { class: 'now-views' },
        h('h3', { class: 'now-label' }, t('nowViews')),
        item.views.map((v) => h('p', { class: 'now-view' }, h('b', {}, v.who[lang]), ': ', v.view[lang]))) : null,
      item.unknown[lang] ? h('section', { class: 'now-unknown' }, h('h3', { class: 'now-label' }, t('nowUnknown')), h('p', {}, item.unknown[lang])) : null,
      h('p', { class: 'now-asof muted small' }, `${t('nowAsOf', moment(app, item.asOf))} · ${t(`nowHedge_${item.hedge}`)}${item.running ? ` · ${t('nowRunning')}` : ''}`),
      h('p', { class: 'now-sources muted small' }, `${t('nowSource')}: `, item.sources.map((s, k) => {
        const site = nowSite(s.url);
        const label = `${s.name}, ${fmt(app, s.date)}`;
        return [k ? ' · ' : null, site ? h('a', { href: site.href, target: '_blank', rel: 'noopener noreferrer' }, label) : label, site && site.tier === 'party' ? ` (${t('nowParty')})` : null];
      })),
      fold('now-why', t('nowWhy'), h('p', {}, item.why[lang]), link),
      helpBlock(app, { id: pack.id }, { id: item.id, teach: [item.text[lang]] }, 0),
      ...questions.slice(guessFirst ? 1 : 0),
      done));
    body.hidden = guessFirst;
    // The row of the lesson cards: two small arrows; swiping is the main way (Merijn, 23 Dec).
    const row = h('div', { class: 'reel-row' },
      i > 0 ? h('button', { type: 'button', class: 'btn btn-quiet reel-prev', 'aria-label': t('reelPrevCard'), onclick: () => pager.prev() }, ico('chevron-left')) : null,
      i < n - 1 ? h('button', { type: 'button', class: 'btn btn-quiet reel-next', 'aria-label': t('reelNextCard'), onclick: () => pager.next() }, ico('chevron-right')) : null);
    return h('section', { class: 'card now-card', tabindex: '-1' },
      h('p', { class: 'now-meta muted small' }, [moduleTitle(app, item.module), `${i + 1}/${n}`].filter(Boolean).join(' · ')),
      h('h2', { class: 'now-heading' }, item.title[lang]),
      guessFirst ? questions[0] : null,
      body, row);
  }

  // A small card inside the item's card. One tap on an option answers it, and it turns to the right one (his own beside
  // it when that was another) and the why. Nothing is stored about the answer: onAnswer counts it at the tap
  // and gives the XP when it was the last question (shown on the back: the end of the item can be under the fold), and
  // onTurned runs when the back is up.
  function question(item, q, k, guess, onAnswer, onTurned) {
    const lang = app.lang;
    // the same mixed order every time and in both languages
    const order = q.options.map((o, n) => [blockVersion(`${item.id}|${k}|${o.nl}`), n]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([, n]) => n);
    const host = h('div', { class: 'fc now-fc' });
    const live = h('p', { class: 'sr', 'aria-live': 'polite' });
    const label = () => h('h3', { class: 'now-label' }, t(guess ? 'nowGuess' : 'nowCheck'));
    const buttons = order.map((n) => h('button', { type: 'button', class: 'opt', onclick: () => pick(n) }, q.options[n][lang]));
    let mine = null;
    let xp = null;
    let side = null;
    let turned = false;
    function pick(n) {
      if (mine !== null) return;
      mine = n;
      buttons.forEach((b, x) => {
        b.disabled = true;
        if (order[x] === q.answer) markRightOption(t, b); else if (order[x] === n) markWrongOption(t, b);
      });
      xp = onAnswer();
      side.answer();
    }
    const back = () => {
      const ok = mine === q.answer;
      return backFace(app, {
        result: ok ? 'first' : 'wrong',
        count: xp ? sentence(t('nowRead')) : '',
        chip: xp ? t('xpChip', xp) : '',
        heading: t(ok ? 'fcRight' : 'fcWrong'),
        question: q.q[lang],
        answer: ok ? h('p', {}, q.options[q.answer][lang]) : [h('p', { class: 'fc-yours small' }, t('quizYours', q.options[mine][lang])), h('p', { class: 'fc-label' }, t('fcAnswer')), h('p', {}, q.options[q.answer][lang])],
        why: q.why[lang],
      });
    };
    side = twoSides(t, {
      host,
      inPlace: true,
      front: h('div', { class: 'fc-face fc-front' }, label(), h('p', { class: 'quiz-q' }, q.q[lang]), h('div', { class: 'quiz-opts' }, buttons)),
      back,
      onShown: ({ side: up, focused }) => {
        const first = !turned;
        turned = true;
        if (first) onTurned();
        if (!focused) { const head = host.querySelector(up === 'back' ? '.fc-title' : '.quiz-q'); live.textContent = head ? head.textContent : ''; }
        showPanel(host);
      },
    });
    return h('section', { class: 'now-q' }, host, live);
  }
}

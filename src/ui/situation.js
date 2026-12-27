// A situation from his work: he answers (typed or spoken), then rates himself
// against three rubric points, or the coach grades it when there is a key.
// After the model answer, "They push back" (where the lesson has objections):
// two turns of holding his ground, then a rating and a calm, firm reply.
// Cards (design 2026-12-24-everything-in-cards, 3.6): the scene, the question card (Done turns it to his answer and the
// rubric), the model card (a tap turns it to his own answer) and the end card. The push-back adds two question cards and
// a result card. The points are stored where they always were: when the rubric is done, and at the end of the push-back.
import { exitTarget, nextParams } from '../core/moduleexit.js';
import { h } from './dom.js';
import { ico } from './icons.js';
import { applySituation, paragraphs } from '../core/course.js';
import { paraNodes } from './lesson.js';
import { sayItLabel } from './drillround.js';
import { runGrade, runScene } from '../core/coursecoach.js';
import { pushbackTurns, runPushback, runPushbackGrade, applyPushback } from '../core/pushback.js';
import { createRecognizer, speechSupported, refreshOnDevice, onAppHidden } from '../core/speech.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { MOVE_MS } from './motion.js';

const LEAVE_MS = 5000; // how long the question of the phone's back stands, as in a round
const prose = (cls, text) => h('div', { class: cls }, paragraphs(text).map(paraNodes));

export function renderSituation(app, params, root) {
  const { subject, moduleId, lessonId } = params;
  const exit = () => app.go(...exitTarget(params));
  const t = app.t;
  if (speechSupported) refreshOnDevice(app.lang).catch(() => {}); // lazily, never at boot
  const seq = app.navSeq;
  const main = h('main', { class: 'screen situation' }, h('p', { class: 'muted loading' }, '…'));
  let rec = null;
  let micIdle = null; // puts the button and the card of the running answer back
  let pager = null;
  let made = 0; // the deck on screen: a late answer of the coach for an earlier one is dropped
  const cross = h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: exit }, ico('x'));
  const header = h('header', { class: 'top round-top' }, cross,
    h('div', { class: 'round-title' }, ico('drama'), ' ', t('sitTitle')), h('div', {}));
  const live = h('p', { class: 'sr-only', role: 'status' }); // what the screen says, also to who only hears it
  const leave = h('p', { class: 'note sit-leave', role: 'status', hidden: true });
  root.append(header, main);

  // The phone's back asks once while he speaks, as in a round; the cross leaves at once.
  let askedAt = 0;
  let leaveTimer = null;
  const quiet = () => { askedAt = 0; if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; } leave.hidden = true; leave.textContent = ''; };
  cross.vpBack = () => {
    if (!rec || Date.now() - askedAt < LEAVE_MS) { cross.click(); return; }
    askedAt = Date.now();
    leave.hidden = false;
    leave.textContent = t('recLeave');
    leaveTimer = setTimeout(quiet, LEAVE_MS);
  };

  const stopRec = () => {
    if (!rec) return;
    const r = rec;
    micIdle();
    r.stop();
  };

  app.openModule(subject, moduleId).then((mod) => {
    if (seq !== app.navSeq) return;
    const lesson = mod.lessons.find((l) => l.id === lessonId);
    if (!lesson) throw new Error('missing');
    deck(lesson);
  }).catch(() => {
    if (seq !== app.navSeq) return;
    main.replaceChildren(h('section', { class: 'card load-error' }, h('p', {}, t('loadError')),
      h('button', { class: 'btn btn-primary', onclick: () => app.go('situation', nextParams(params, { subject, moduleId, lessonId })) }, t('retry'))));
  });

  // Switching to another app closes the microphone. What he said so far stays in the box.
  const offHidden = onAppHidden(stopRec);

  // A textarea for his answer, with a mic button where speech works. While he speaks the card does not move under his
  // finger.
  function answerBox(cls, ph, card) {
    const ta = h('textarea', { class: `text-input ${cls}`, rows: 5, placeholder: ph, 'aria-label': ph });
    let micBtn = null;
    if (speechSupported) {
      const idle = () => {
        rec = null;
        quiet();
        card.removeAttribute('data-no-swipe');
        if (micBtn.isConnected) micBtn.replaceChildren(ico('mic'), ' ', t('sitSpeak'));
      };
      micBtn = h('button', {
        type: 'button',
        class: 'btn btn-ghost small mic-btn',
        onclick: () => {
          if (rec) { stopRec(); return; }
          const base = ta.value;
          const own = createRecognizer({
            lang: app.lang,
            onText: (final, interim) => { const said = `${final}${final && interim ? ' ' : ''}${interim || ''}`; ta.value = `${base}${base && said ? ' ' : ''}${said}`; },
            onError: () => { if (rec === own) idle(); }, // a late error of an earlier one leaves this one its Stop
          });
          rec = own;
          micIdle = idle;
          if (own.start() === false) { idle(); return; }
          card.setAttribute('data-no-swipe', '');
          micBtn.replaceChildren(ico('square'), ' ', t('sitStop'));
        },
      }, ico('mic'), ' ', t('sitSpeak'));
    }
    return { ta, micBtn };
  }

  // The deck of one scene. base is the lesson as written: a fresh scene is made from it and lives only in memory for
  // this visit; its points are saved under the same lesson.
  function deck(lesson, note = '', base = lesson) {
    stopRec();
    if (pager) pager.destroy();
    const s = lesson.situation;
    const own = ++made;
    const cards = [];
    let answered = false; // Done was pressed: no new scene after that
    let answer = '';
    let pushed = false; // the push-back was opened: its result card ends the deck, the end card is stepped over
    let endAt = 0; // when he came on the last card
    let turnedAt = 0; // when a card last turned: a swipe right after it is not a choice to go on
    const card = (cls, label) => {
      const el = h('section', { class: `card sit-card ${cls}`, tabindex: '-1', 'aria-label': label });
      dropEarlyTaps(el, () => turnedAt);
      cards.push(el);
      return el;
    };
    const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
    const row = (...btns) => h('div', { class: 'reel-row' }, ...btns);
    const prevArrow = () => arrow('prev', () => pager.prev());
    // vpGo: what going on from a card does first (store what he ticked).
    const nextArrow = (el, hidden) => arrow('next', () => { if (el.vpGo) el.vpGo(); pager.next(); }, hidden);
    const mine = () => seq === app.navSeq && own === made;

    // The buttons of the end: say it in a round of its own, or back to where he came from.
    const endButtons = () => h('div', { class: 'round-acts' },
      h('button', { type: 'button', class: 'btn btn-ghost small sit-say', onclick: () => app.startSayIt(subject, moduleId, lesson.id) }, ico('mic'), ' ', t(sayItLabel(subject, lesson, app.content))),
      h('button', { type: 'button', class: 'btn btn-quiet small sit-exit', onclick: exit }, t('backToCourse')));

    // The three points of a rubric as taps: a tap marks, nothing is right or wrong. "None of these" is a choice of its
    // own, so that a swipe never stores zero points by itself. onPick(any): is anything chosen. graded(): the coach's.
    function tickList(rubric, question, onPick) {
      const id = `sit-rubric-${cards.length}`;
      const on = rubric.map(() => false);
      const btns = rubric.map((line, i) => h('button', {
        type: 'button', class: 'btn btn-ghost small rubric-line', 'aria-pressed': 'false',
        onclick: () => { on[i] = !on[i]; zero = false; show(); },
      }, line));
      let zero = false;
      const none = h('button', {
        type: 'button', class: 'btn btn-ghost small rubric-none', 'aria-pressed': 'false',
        onclick: () => { zero = !zero; on.fill(false); show(); },
      }, t('sitNone'));
      function show() {
        btns.forEach((b, i) => b.setAttribute('aria-pressed', String(on[i])));
        none.setAttribute('aria-pressed', String(zero));
        onPick(zero || on.some(Boolean));
      }
      const el = h('div', { class: 'sit-ticks' }, h('p', { class: 'sit-q', id }, question),
        h('div', { class: 'sit-rubric', role: 'group', 'aria-labelledby': id }, btns, none));
      const lock = () => [...btns, none].forEach((b) => { b.disabled = true; });
      return {
        el,
        lock,
        points: () => on.map((v) => (v ? 1 : 0)),
        graded(points) { points.forEach((p, i) => { on[i] = !!p; btns[i].setAttribute('aria-pressed', String(!!p)); }); none.remove(); lock(); },
      };
    }

    // A question card: the question and his field on the front, Done turns it to what he wrote. build(back) adds what
    // the back asks of him. asked(): what stands above his answer there, so that he can judge it.
    function askCard(el, { head, asked, fieldCls, ph, submit, submitCls, onSubmit }) {
      const host = h('div', { class: 'fc' });
      const next = nextArrow(el, true);
      el.append(host, row(prevArrow(), next));
      const open = (on = true) => { next.hidden = !on; pager.lock(cards.indexOf(el), !on); };
      return {
        open,
        fill() {
          const { ta, micBtn } = answerBox(fieldCls, ph, el);
          host.replaceChildren(h('div', { class: 'fc-face fc-front' }, head, micBtn, ta,
            h('button', {
              type: 'button',
              class: `btn btn-primary btn-big ${submitCls}`,
              onclick: () => {
                stopRec();
                const text = ta.value.trim();
                if (!text) { ta.focus(); return; }
                const back = backFace(app, { result: 'noted', heading: t('sitYourAnswer'), question: asked(), answer: text, ken: false });
                back.querySelector('.fc-answer').classList.add('fc-wrote');
                turnedAt = Date.now();
                flipTo(host, back, { onShown: () => { turnedAt = Date.now(); } });
                onSubmit(text, back);
              },
            }, submit)));
        },
        wait() { host.replaceChildren(h('div', { class: 'fc-face fc-front' }, head, h('p', { class: 'muted' }, t('coachThinking')))); },
      };
    }

    // ---- card 1: the scene
    const sceneCard = card('sit-scene-card', lesson.title);
    const key = app.state.settings.apiKey;
    const context = String(app.state.settings.context || '').trim();
    const typed = () => (askEl.querySelector('.sit-answer') || {}).value || '';
    const fresh = key && context ? h('button', {
      type: 'button', class: 'btn btn-quiet small scene-new',
      onclick: async (e) => {
        const btn = e.currentTarget;
        const had = typed();
        btn.disabled = true;
        btn.textContent = t('coachThinking');
        const res = await runScene(key, { lesson: base, context, lang: app.lang, model: app.state.settings.model });
        if (!mine()) return;
        if (answered || pager.index() !== 0 || typed() !== had) { btn.disabled = false; btn.textContent = t('sceneNew'); return; } // he went on with this one: it stays
        if (res.ok) deck({ ...base, situation: res.situation }, '', base);
        else deck(base, t('sceneNote'), base);
      },
    }, t('sceneNew')) : null;
    sceneCard.append(...[
      h('p', { class: 'today-label' }, lesson.title),
      note ? h('p', { class: 'note scene-note', role: 'status' }, note) : null,
      prose('teach-text sit-scene', s.scene),
      fresh,
    ].filter(Boolean), row(arrow('next', () => pager.next())));

    // ---- card 2: the question
    const askEl = card('sit-ask-card', s.ask);
    // ---- card 3: the model answer
    const modelCard = card('sit-result', t('sitModel'));
    // ---- card 4: the end, when there is no push-back
    const endCard = card('sit-end', t('sitDone'));
    endCard.append(h('h2', { class: 'card-title' }, t('sitDone')), endButtons(), row(prevArrow()));

    const ask = askCard(askEl, {
      head: h('p', { class: 'sit-q sit-ask' }, s.ask),
      asked: () => s.ask,
      fieldCls: 'sit-answer',
      ph: t('sitAnswerPh'),
      submit: t('sitSubmit'),
      submitCls: 'sit-done',
      onSubmit: (text, back) => { answered = true; answer = text; if (fresh) fresh.remove(); assess(back); },
    });

    async function assess(back) {
      const apiKey = app.state.settings.apiKey;
      let graded = null;
      if (apiKey) {
        const wait = h('p', { class: 'muted sit-thinking' }, t('coachThinking'));
        back.append(wait);
        live.textContent = t('coachThinking');
        const res = await runGrade(apiKey, { lesson, answer, lang: app.lang, model: app.state.settings.model });
        if (!mine()) return;
        wait.remove();
        if (res.ok) graded = res;
      }
      // Self-rating against the rubric: honest taps, no coach needed.
      const ticks = tickList(s.rubric, t('sitSelfRate'), (any) => {
        askEl.vpGo = any ? () => store(ticks.points(), '') : null;
        ask.open(any);
      });
      back.append(ticks.el);
      let stored = false;
      const store = (points, missed) => {
        if (stored) return;
        stored = true;
        ticks.lock();
        const pts = points.reduce((a, b) => a + b, 0);
        const res = applySituation(app.state, { subject, lessonId: lesson.id, pts }, app.today(), Date.now());
        app.setState(res.state);
        model(points, missed, res.xp);
      };
      if (graded) {
        ticks.graded(graded.points);
        store(graded.points, graded.missed);
        ask.open();
      } else live.textContent = t('sitSelfRate');
    }

    // Points, what he missed and the model answer; a tap turns the card to what he said himself.
    function model(points, missed, xp) {
      const pts = points.reduce((a, b) => a + b, 0);
      live.textContent = `${t('sitPoints', pts)}${xp ? ` · +${xp} XP` : ''}`;
      const host = h('div', { class: 'fc' });
      let side = 'model';
      let turning = false;
      const flip = () => {
        if (turning) return;
        turning = true;
        side = side === 'model' ? 'mine' : 'model';
        flipTo(host, face(), { confirm: false, onShown: () => { turning = false; } });
      };
      const other = (label) => h('button', { type: 'button', class: 'btn btn-quiet small sit-flip', onclick: flip }, ico('repeat'), ' ', label);
      function face() {
        if (side === 'mine') {
          return h('div', { class: 'fc-face fc-back' },
            h('h3', { class: 'fc-title', tabindex: '-1' }, t('sitYourAnswer')),
            h('p', { class: 'sit-mine' }, answer),
            other(t('sitModel')));
        }
        const gone = s.rubric.filter((_, i) => !points[i]);
        return h('div', { class: 'fc-face fc-front' },
          h('h3', { class: 'fc-title xp-line', tabindex: '-1' }, `${t('sitPoints', pts)}${xp ? ` · +${xp} XP` : ''}`),
          gone.map((line) => h('p', { class: 'rubric-result miss' }, ico('x'), ' ', line)),
          missed ? h('p', { class: 'note' }, `${t('coachMissed')}: ${missed}`) : null,
          h('p', { class: 'muted small' }, t('sitModel')),
          h('p', { class: 'said' }, s.model),
          other(t('sitYourAnswer')));
      }
      host.replaceChildren(face());
      modelCard.classList.add('can-turn');
      modelCard.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (typeof getSelection === 'function' && String(getSelection())) return; // the tap ended a text selection
        flip();
      });
      const pbOpen = pushbackTurns(s).length ? h('button', { type: 'button', class: 'btn btn-quiet small pb-open', onclick: (e) => { e.currentTarget.remove(); pushback(); } }, t('pbAsk')) : null;
      modelCard.replaceChildren(...[host, pbOpen, row(prevArrow(), arrow('next', () => pager.next()))].filter(Boolean));
    }

    // Two objections, two replies. With a key the coach plays the other person;
    // without one, or when the coach fails, the lesson's own lines are used.
    function pushback() {
      if (pushed) return;
      pushed = true;
      const pb = s.pushback;
      const lines = pushbackTurns(s);
      const turns = [{ who: 'me', text: answer }];
      const apiKey = app.state.settings.apiKey;
      const els = [1, 2].map((n) => card('pb-turn', `${t('pbOpen')} ${n}/2`));
      const resultCard = card('pb-result', t('pbModel'));
      let stored = false;

      const asks = els.map((el, i) => {
        const they = h('p', { class: 'pb-they' });
        const head = [h('p', { class: 'today-label' }, `${t('pbOpen')} · ${i + 1}/2`), h('p', { class: 'muted small' }, t('pbTheySay')), they];
        const q = askCard(el, {
          head,
          asked: () => they.textContent,
          fieldCls: 'pb-answer',
          ph: t('pbYourReply'),
          submit: t('pbReply'),
          submitCls: 'pb-send',
          onSubmit: (text, back) => {
            turns.push({ who: 'me', text });
            if (i === 0) { q.open(); turn(1); return; }
            // The points are about both his replies, so the first one stands there too.
            const first = turns.find((x, n) => n > 0 && x.who === 'me').text;
            back.querySelector('.fc-q').replaceWith(h('div', { class: 'sit-asked' }, h('p', { class: 'fc-q' }, `${t('pbFirst')}: ${first}`), h('p', { class: 'fc-q' }, they.textContent)));
            grade(back, q);
          },
        });
        return { ...q, say: (text) => { they.textContent = text; } };
      });
      els.forEach((el) => { pager.add(el); pager.lock(cards.indexOf(el)); });
      pager.add(resultCard);

      async function turn(i) {
        let said = lines[i];
        if (apiKey) {
          asks[i].say('');
          asks[i].wait();
          const res = await runPushback(apiKey, { lesson, turns, lang: app.lang, model: app.state.settings.model, context: app.state.settings.context || '' });
          if (!mine()) return;
          if (res.ok) said = res.reply;
        }
        turns.push({ who: 'them', text: said });
        asks[i].say(said);
        asks[i].fill();
        live.textContent = `${t('pbTheySay')}: ${said}`;
      }

      async function grade(back, q) {
        let graded = null;
        if (apiKey) {
          const wait = h('p', { class: 'muted sit-thinking' }, t('coachThinking'));
          back.append(wait);
          live.textContent = t('coachThinking');
          const res = await runPushbackGrade(apiKey, { lesson, turns, lang: app.lang, model: app.state.settings.model });
          if (!mine()) return;
          wait.remove();
          if (res.ok) graded = res;
        }
        const ticks = tickList(pb.rubric, t('pbRate'), (any) => {
          els[1].vpGo = any ? () => { ticks.lock(); done(ticks.points(), ''); } : null;
          q.open(any);
        });
        back.append(ticks.el);
        if (graded) {
          ticks.graded(graded.points);
          done(graded.points, graded.missed);
          q.open();
        } else live.textContent = t('pbRate');
      }

      // Practice only: the points are kept, no XP and not a round.
      function done(points, missed) {
        if (stored) return;
        stored = true;
        const pts = points.reduce((a, b) => a + b, 0);
        app.setState(applyPushback(app.state, { subject, lessonId: lesson.id, pts }, Date.now()));
        live.textContent = t('sitPoints', pts);
        const gone = pb.rubric.filter((_, i) => !points[i]);
        resultCard.replaceChildren(...[
          h('h2', { class: 'xp-line' }, t('sitPoints', pts)),
          ...gone.map((line) => h('p', { class: 'rubric-result miss' }, ico('x'), ' ', line)),
          missed ? h('p', { class: 'note' }, `${t('coachMissed')}: ${missed}`) : null,
          h('p', { class: 'muted small' }, t('pbModel')),
          h('p', { class: 'said' }, pb.model),
          endButtons(),
          row(prevArrow()),
        ].filter(Boolean));
      }

      turn(0);
      pager.go(cards.indexOf(els[0]));
    }

    ask.fill();
    pager = reelPager(app, {
      axis: 'x',
      surface: header,
      tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
      lockText: (i) => (cards[i].querySelector('.rubric-none') ? t('sitPickFirst') : ''),
      skip: (i) => pushed && cards[i] === endCard,
      beforeNext: (i) => {
        const el = cards[i];
        // A swipe on past the last card goes where Back to the course goes. Not the second swipe of two quick ones.
        if (i === cards.length - 1) { if (Date.now() - endAt >= MOVE_MS) exit(); return true; }
        if (!el.vpGo) return false;
        if (Date.now() - turnedAt < MOVE_MS) return true;
        el.vpGo();
        return false;
      },
      onLeave: stopRec,
      onEnter(i) {
        if (i === cards.length - 1) endAt = Date.now();
        cards[i].scrollTop = 0;
        if (typeof cards[i].focus === 'function') cards[i].focus({ preventScroll: true });
      },
    });
    cards.forEach((el) => pager.add(el));
    pager.lock(cards.indexOf(askEl));
    main.classList.add('reel-on');
    main.replaceChildren(pager.el, leave, live);
    if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
      main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
    }
  }

  return () => {
    offHidden();
    quiet();
    if (rec) { try { rec.stop(); } catch { /* already stopped */ } }
    if (pager) pager.destroy();
  };
}

// Live conversation: an AI partner plays the other person in a small-talk scene, four turns of his at most.
// Cards (design 2026-12-24-everything-in-cards, 3.5): the intro card, then one card per line of the other person. His
// reply turns that card to his own words; the next card comes by a swipe, or by itself after a moment when he sent by
// finger or mouse and has not touched the card since. The last line ends the deck, and the way on goes to the
// feedback, where the round is counted and the coach sums it up. Nothing is stored here.
import { h, aiErrorText } from './dom.js';
import { ico } from './icons.js';
import { makePrompt } from '../core/lesson.js';
import { runPartner, MAX_USER_TURNS } from '../core/partner.js';
import { createRecognizer, speechSupported, refreshOnDevice, onAppHidden } from '../core/speech.js';
import { say, hush } from '../core/voice.js';
import { tokenize } from '../core/metrics.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, buzz, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { reducedMotion, MOVE_MS } from './motion.js';

export const AUTO_MS = 2000; // his words stay this long before the next card comes by itself
const LEAVE_MS = 5000; // how long the question of the phone's back stands, as in a round

export function renderConversation(app, _params, root) {
  const t = app.t;
  const lang = app.lang;
  if (speechSupported) refreshOnDevice(lang).catch(() => {}); // lazily, never at boot
  const prompt = makePrompt('smalltalk', app.content, Math.random, app.state.seen);
  const turns = [];
  const st = { mode: speechSupported ? app.state.settings.mode : 'type', speakS: 0 };
  let alive = true;
  let recognizer = null;
  const cards = []; // cards[0] is the intro, then one for each line of the other person
  let autoTimer = null;
  let endAt = 0; // when he came on the last card

  const cross = h('button', { type: 'button', class: 'icon-btn', 'aria-label': t('close'), onclick: () => app.go('home') }, ico('x'));
  const header = h('header', { class: 'top round-top' }, cross,
    h('div', { class: 'round-title' }, ico('message-circle'), ' ', t('convoTitle')),
    h('div', { class: 'muted small' }, ''));
  const main = h('main', { class: 'screen convo reel-on' });
  const live = h('p', { class: 'sr-only', role: 'status' }); // what the screen says, also to who only hears it
  const leave = h('p', { class: 'note rec-leave', role: 'status', hidden: true });
  root.append(header, main);

  // The phone's back asks once while he speaks, as in a round; the cross leaves at once.
  let askedAt = 0;
  let leaveTimer = null;
  const quiet = () => { askedAt = 0; if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; } leave.hidden = true; leave.textContent = ''; };
  cross.vpBack = () => {
    if (!recognizer || Date.now() - askedAt < LEAVE_MS) { cross.click(); return; }
    askedAt = Date.now();
    leave.hidden = false;
    leave.textContent = t('recLeave');
    leaveTimer = setTimeout(quiet, LEAVE_MS);
  };

  const userTurns = () => turns.filter((x) => x.role === 'user').length;
  const stopAuto = () => { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } };
  const top = () => cards[pager.index()];
  const holdsFocus = (el) => {
    for (let n = typeof document !== 'undefined' ? document.activeElement : null; n; n = n.parentNode) if (n === el) return true;
    return false;
  };

  const pager = reelPager(app, {
    axis: 'x',
    surface: header,
    tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
    // A swipe on past the last line goes where its button goes. Not the second swipe of two quick ones.
    beforeNext: (i) => {
      const card = cards[i];
      if (!card.finishes) return false;
      if (Date.now() - endAt >= MOVE_MS) finish();
      return true;
    },
    onLeave(i) { stopAuto(); cards[i].auto = false; stopTake(t('convoStopped')); }, // once he has moved, he stays in charge
    onEnter(i) {
      const card = cards[i];
      if (i === cards.length - 1) endAt = Date.now();
      card.el.scrollTop = 0;
      if (typeof card.el.focus === 'function') card.el.focus({ preventScroll: true });
      speak(card);
    },
  });

  const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const situation = () => h('p', { class: 'muted small' }, `${t('situation')}: ${prompt.extra.setting}`);

  function addCard(label, parts) {
    const el = h('section', { class: 'card talk-card', tabindex: '-1', 'aria-label': label });
    const next = arrow('next', () => { const card = cards.find((c) => c.el === el); if (card.finishes) finish(); else pager.next(); }, true);
    const row = h('div', { class: 'reel-row' }, cards.length ? arrow('prev', () => pager.prev()) : null, next);
    el.append(...parts, row);
    const card = { el, next, touched: false };
    // Anything he does on a card after his answer keeps it where it is.
    for (const type of ['pointerdown', 'touchstart', 'wheel', 'keydown']) el.addEventListener(type, () => { card.touched = true; }, { passive: true });
    const before = cards.at(-1);
    cards.push(card);
    pager.add(el);
    if (before) before.next.hidden = false;
    return card;
  }

  // ---- card 0: what this is, and how he answers
  const segments = ['speak', 'type'].map((m) => h('button', {
    type: 'button',
    role: 'radio',
    disabled: m === 'speak' && !speechSupported,
    onclick: () => { st.mode = m; showMode(); },
  }, ico(m === 'speak' ? 'mic' : 'keyboard'), ' ', m === 'speak' ? t('speak') : t('type')));
  const showMode = () => segments.forEach((b, i) => {
    const on = st.mode === ['speak', 'type'][i];
    b.className = on ? 'on' : '';
    b.setAttribute('aria-checked', String(on));
  });
  showMode();
  const setup = h('div', { class: 'talk-setup' },
    h('div', { class: 'segmented', role: 'radiogroup' }, segments),
    h('button', { type: 'button', class: 'btn btn-primary btn-big talk-start', onclick: start }, t('start')));
  const intro = addCard(t('convoTitle'), [
    h('div', { class: 'intro-icon' }, ico('message-circle')),
    h('h1', {}, t('convoTitle')),
    h('p', {}, t('convoHow')),
    situation(),
    setup,
  ]);

  function start() {
    if (cards.length > 1) return;
    setup.remove();
    partnerSays(prompt.body, false);
    pager.go(1);
  }

  // A line of the other person: in the dialogue at once, on a card of its own.
  function partnerSays(text, end) {
    turns.push({ role: 'partner', text });
    const last = !!end || userTurns() >= MAX_USER_TURNS;
    const label = last ? t('convoEnd') : t('convoTurn', userTurns() + 1, MAX_USER_TURNS);
    const controls = h('div', { class: 'talk-controls' });
    const host = h('div', { class: 'fc' });
    host.append(h('div', { class: 'fc-face fc-front' },
      h('p', { class: 'today-label' }, label),
      situation(),
      h('p', { class: 'muted small' }, t('pbTheySay')),
      h('p', { class: 'talk-line' }, text),
      controls));
    const card = addCard(label, [host]);
    Object.assign(card, { line: text, host, controls, last, said: false, finishes: false, swappedAt: 0 });
    dropEarlyTaps(host, () => card.swappedAt); // the second tap of a double one was meant for what stood there before
    live.textContent = `${t('pbTheySay')}: ${text}`;
  }

  // The card is on top for the first time: hear the line, then his turn (or the end).
  async function speak(card) {
    if (!card.line || card.said) return;
    card.said = true;
    await say(card.line, lang);
    if (!alive || st.finishing) return;
    if (card.last) {
      card.finishes = true;
      card.next.hidden = false;
      card.controls.replaceChildren(h('button', { type: 'button', class: 'btn btn-ghost talk-finish', onclick: finish }, t('finishConvo')));
    } else {
      showInput(card);
    }
  }

  async function finish() {
    if (st.finishing) return;
    st.finishing = true;
    stopAuto();
    hush();
    // Tapped Finish while still recording: keep that last answer.
    if (recognizer) {
      const r = recognizer;
      recognizer = null;
      quiet();
      const last = (await r.stop() || '').trim();
      if (!alive) return;
      if (tokenize(last).length > 0) {
        turns.push({ role: 'user', text: last });
        st.speakS += (performance.now() - st.recStart) / 1000;
      }
    }
    const mine = turns.filter((x) => x.role === 'user').map((x) => x.text);
    app.session = null;
    app.go('feedback', {
      prompt: { ...prompt, extra: { ...prompt.extra, dialogue: turns.slice() } },
      transcript: mine.join('\n'),
      durationS: Math.max(1, st.speakS),
      targetS: 60,
      audio: null,
      mode: st.mode,
    });
  }

  const finishBtn = () => (userTurns() > 0
    ? h('button', { type: 'button', class: 'btn btn-quiet small talk-finish', onclick: finish }, t('finishConvo'))
    : null);

  // Whether this press came from a finger or a mouse: a key or a screen reader sends no pointerdown.
  function byHand(btn) {
    let pointer = false;
    btn.addEventListener('pointerdown', () => { pointer = true; });
    btn.addEventListener('keydown', () => { pointer = false; });
    return () => { const was = pointer; pointer = false; return was; };
  }

  function showInput(card, note) {
    const had = holdsFocus(card.controls);
    const noteEl = note ? h('p', { class: 'note', role: 'status' }, note) : null;
    if (st.mode === 'type') {
      const ta = h('textarea', { class: 'type-input', rows: 3, placeholder: t('typeHere'), 'aria-label': t('typeHere') });
      const startedAt = performance.now();
      const send = h('button', { type: 'button', class: 'btn btn-primary btn-big talk-send' }, t('send'));
      const hand = byHand(send);
      send.addEventListener('click', () => submit(card, ta.value, (performance.now() - startedAt) / 1000, hand()));
      card.controls.replaceChildren(...[noteEl, ta, send, finishBtn()].filter(Boolean));
      if (top() === card && typeof ta.focus === 'function') ta.focus({ preventScroll: true });
      return;
    }
    const words = h('div', { class: 'live small-live', hidden: true });
    const mic = h('button', { type: 'button', class: 'btn btn-primary btn-big mic' }, ico('mic'), ' ', t('tapToTalk'));
    const hand = byHand(mic);
    let startedAt = 0;
    let text = '';
    mic.onclick = async () => {
      const finger = hand();
      if (!recognizer) {
        hush();
        text = '';
        startedAt = performance.now();
        st.recStart = startedAt;
        const rec = createRecognizer({
          lang,
          onText: (full, interim) => { text = full; words.textContent = `${full} ${interim}`.trim(); words.scrollTop = words.scrollHeight; toEnd(card); },
          onError: (code) => {
            // Ignore late errors from an engine we already stopped.
            if (!alive || st.finishing || recognizer !== rec) return;
            recognizer = null;
            endTake(card);
            st.mode = 'type';
            card.swappedAt = Date.now();
            showInput(card, code === 'not-allowed' || code === 'service-not-allowed' ? t('micDenied') : t('speechFailed'));
          },
        });
        recognizer = rec;
        rec.start();
        card.el.setAttribute('data-no-swipe', '');
        card.swappedAt = Date.now();
        words.hidden = false;
        live.textContent = t('roundRuns');
        mic.replaceChildren(ico('send'), ' ', t('send'));
        mic.classList.add('recording');
        toEnd(card);
      } else {
        mic.disabled = true;
        const done = card.controls.querySelector('.talk-finish');
        if (done) done.disabled = true; // or this answer would be left out while the engine flushes it
        const r = recognizer;
        recognizer = null;
        quiet();
        const full = await r.stop();
        if (!alive) return;
        submit(card, full || text, (performance.now() - startedAt) / 1000, finger);
      }
    };
    card.controls.replaceChildren(...[noteEl, words, mic, finishBtn()].filter(Boolean));
    if (had && typeof mic.focus === 'function') mic.focus({ preventScroll: true });
  }

  // While he speaks Send stays in sight, also under a long line or with large text.
  const toEnd = (card) => { card.el.scrollTop = card.el.scrollHeight || 0; };

  function endTake(card) {
    quiet();
    card.el.removeAttribute('data-no-swipe');
    live.textContent = '';
  }

  // The microphone closes without an answer: this turn starts again.
  function stopTake(note) {
    if (!recognizer) return;
    const r = recognizer;
    recognizer = null;
    r.stop();
    const card = cards.at(-1);
    endTake(card);
    card.swappedAt = Date.now();
    showInput(card, note);
  }

  function submit(card, raw, seconds, finger) {
    if (card.answered) return;
    const text = (raw || '').trim();
    endTake(card);
    if (tokenize(text).length < 1) {
      card.swappedAt = Date.now();
      showInput(card, t('nothingHeard'));
      buzz(card.el);
      return;
    }
    card.answered = true;
    turns.push({ role: 'user', text });
    st.speakS += seconds;
    turn(card, text, finger);
    askPartner(card);
  }

  // His reply turns the card: the line he answered, his own words, and under them what the other one is doing.
  function turn(card, text, finger) {
    const back = backFace(app, { result: 'noted', heading: t('pbYourReply'), question: card.line, answer: text, ken: false });
    back.querySelector('.fc-answer').classList.add('fc-wrote');
    card.after = h('div', { class: 'talk-after' });
    back.append(card.after);
    // By hand: nothing on the card keeps the focus, so the next one may come by itself. By key or screen reader the
    // focus goes to the back's heading, and it stays until he goes on.
    if (finger && holdsFocus(card.el) && typeof document.activeElement.blur === 'function') document.activeElement.blur();
    card.auto = finger && !reducedMotion() && top() === card;
    card.shownAt = 0;
    card.touched = false;
    flipTo(card.host, back, { onShown: () => { card.shownAt = Date.now(); comeOn(card); } });
  }

  // The next card by itself: only when the turn is over, the reply is there and he has left the card alone.
  function comeOn(card) {
    stopAuto();
    if (!card.auto || !card.shownAt || cards.at(-1) === card) return;
    autoTimer = setTimeout(() => {
      autoTimer = null;
      if (!alive || st.finishing || top() !== card || card.touched || holdsFocus(card.el)) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      const selected = typeof window.getSelection === 'function' ? window.getSelection() : null;
      if (selected && !selected.isCollapsed) return;
      pager.next();
    }, Math.max(0, card.shownAt + AUTO_MS - Date.now()));
    if (autoTimer && typeof autoTimer.unref === 'function') autoTimer.unref();
  }

  async function askPartner(card) {
    const note = (...nodes) => {
      if (holdsFocus(card.after)) { const head = card.host.querySelector('.fc-title'); if (head && typeof head.focus === 'function') head.focus({ preventScroll: true }); }
      card.after.replaceChildren(...nodes.filter(Boolean));
    };
    note(h('p', { class: 'muted small talk-wait' }, t('convoWaiting')));
    live.textContent = t('convoWaiting');
    const res = await runPartner(app.state.settings.apiKey, {
      setting: prompt.extra.setting, opener: prompt.body, turns, lang, model: app.state.settings.model,
    });
    if (!alive || st.finishing) return;
    if (res.ok) {
      note(h('p', { class: 'muted small' }, t('convoAnswered')));
      partnerSays(res.reply, res.end);
      comeOn(card);
    } else {
      const said = `${t('partnerErr')} ${aiErrorText(t, res)}`;
      card.auto = false;
      note(h('p', { class: 'note' }, said),
        h('button', { type: 'button', class: 'btn btn-ghost small talk-retry', onclick: () => askPartner(card) }, t('coachRetry')),
        finishBtn());
      live.textContent = said;
    }
  }

  // Switching to another app while he talks closes the microphone; the conversation stays and this answer starts again.
  const offHidden = onAppHidden(() => stopTake(t('answerStopped')));

  main.append(pager.el, leave, live);
  if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  }

  return () => {
    alive = false;
    stopAuto();
    offHidden();
    quiet();
    if (recognizer) { try { recognizer.stop(); } catch { /* already stopped */ } recognizer = null; }
    hush();
    pager.destroy();
  };
}

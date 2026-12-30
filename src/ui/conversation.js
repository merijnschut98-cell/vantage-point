// Live conversation: an AI partner plays the other person in a small-talk scene, four turns of his at most.
// Cards (design 2026-12-24-everything-in-cards, 3.5): the intro card, then one card per line of the other person. His
// reply turns that card to his own words; the next card comes by a swipe, or by itself once he has had time to read them,
// when he sent by finger or mouse and has not touched anything since. The last line ends the deck, and the way on goes
// to the feedback, where the round is counted and the coach sums it up. Nothing is stored here.
import { h, aiErrorText, clearOfButtons } from './dom.js';
import { ico } from './icons.js';
import { makePrompt } from '../core/lesson.js';
import { runPartner, MAX_USER_TURNS } from '../core/partner.js';
import { createRecognizer, joinText, speechSupported, refreshOnDevice, onAppHidden } from '../core/speech.js';
import { say, hush } from '../core/voice.js';
import { tokenize } from '../core/metrics.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, buzz, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { reducedMotion, MOVE_MS } from './motion.js';

export const AUTO_MS = 2000; // his words stay at least this long before the next card comes by itself
export const readMs = (text) => Math.max(AUTO_MS, 1000 + 250 * tokenize(text).length); // and as long as reading them takes
const LEAVE_MS = 5000; // how long the question of the phone's back stands, as in a round

export function renderConversation(app, _params, root) {
  const t = app.t;
  const lang = app.lang;
  if (speechSupported) refreshOnDevice(lang).catch(() => {}); // lazily, never at boot
  const prompt = makePrompt('smalltalk', app.content, Math.random, app.state.seen);
  const turns = [];
  const st = { mode: speechSupported ? app.state.settings.mode : 'type', speakS: 0 };
  const gone = new AbortController(); // he left: no request to the coach goes out any more
  let alive = true;
  let recognizer = null;
  let take = null; // the running take: { base, text, startedAt }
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
    clearOfButtons(leave, main);
    leaveTimer = setTimeout(quiet, LEAVE_MS);
  };

  const userTurns = () => turns.filter((x) => x.role === 'user').length;
  const stopAuto = () => { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } };
  const top = () => cards[pager.index()];
  // The next card no longer comes by itself. The nodes stay in place: a finger that starts a swipe on them needs them.
  const hold = (card) => {
    if (!card || !card.auto) return;
    card.auto = false;
    stopAuto();
    if (card.stay) {
      if (holdsFocus(card.stay)) focusTitle(card);
      card.stay.hidden = true;
    }
    if (card.status && card.replied) card.status.textContent = t('convoAnswered');
  };
  const focusTitle = (card) => { const head = card.host.querySelector('.fc-title'); if (head && typeof head.focus === 'function') head.focus({ preventScroll: true }); };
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
    onLeave(i) { hold(cards[i]); stopTake(t('convoStopped')); }, // once he has moved, he stays in charge
    onEnter(i) {
      const card = cards[i];
      if (i === cards.length - 1) endAt = Date.now();
      card.el.scrollTop = 0;
      if (card.failed || (card.kept && !card.answered)) toEnd(card); // what he can do stands at the end
      if (typeof card.el.focus === 'function') card.el.focus({ preventScroll: true });
      speak(card);
    },
  });

  const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
  const situation = () => h('p', { class: 'muted small' }, `${t('situation')}: ${prompt.extra.setting}`);

  function addCard(label, parts) {
    const el = h('section', { class: 'card talk-card', tabindex: '-1', 'aria-label': label });
    const next = arrow('next', (e) => {
      const card = cards.find((c) => c.el === el);
      if (!card.finishes) { pager.next(); return; }
      if (e && e.detail > 0 && Date.now() - endAt < MOVE_MS) return; // this tap was meant for the card before
      finish();
    }, true);
    const row = h('div', { class: 'reel-row' }, cards.length ? arrow('prev', () => pager.prev()) : null, next);
    el.append(...parts, row);
    const card = { el, next, auto: false };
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
    h('div', { class: 'segmented', role: 'radiogroup' }, segments));
  const go = h('div', { class: 'talk-foot' },
    h('button', { type: 'button', class: 'btn btn-primary btn-big talk-start', onclick: start }, t('start')));
  const intro = addCard(t('convoTitle'), [
    h('div', { class: 'intro-icon' }, ico('message-circle')),
    h('h1', {}, t('convoTitle')),
    h('p', {}, t('convoHow')),
    situation(),
    setup,
    go,
  ]);

  function start() {
    if (cards.length > 1) return;
    setup.remove();
    go.remove();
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
      h('p', { class: 'muted small' }, t('convoTheySay')),
      h('p', { class: 'talk-line' }, text),
      controls));
    const card = addCard(label, [host]);
    Object.assign(card, { line: text, host, controls, last, said: false, finishes: false, swappedAt: 0, kept: '', keptS: 0 });
    dropEarlyTaps(host, () => card.swappedAt); // the second tap of a double one was meant for what stood there before
    live.textContent = `${t('convoTheySay')}: ${text}`;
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
      card.swappedAt = Date.now();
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
    // Tapped Finish while still recording, or with words he has not sent yet: keep that last answer.
    const card = cards.at(-1);
    let last = '';
    let seconds = card.keptS;
    if (recognizer) {
      const r = recognizer;
      const own = take;
      recognizer = null;
      take = null;
      quiet();
      last = joinText(own.base, await r.stop() || '');
      if (!alive) return;
      seconds += (performance.now() - own.startedAt) / 1000;
    } else if (card.kept && !card.answered) {
      const field = card.controls.querySelector('.type-input');
      last = (field ? field.value : card.kept).trim();
    }
    if (tokenize(last).length > 0) {
      turns.push({ role: 'user', text: last });
      st.speakS += seconds;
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

  // Whether this press surely came from a finger or a mouse. A key sends no pointerdown, a screen reader mostly not
  // either; when it does, it presses the exact middle of the button, or lets go at once. In doubt the answer is no: then
  // the card waits for his swipe, which costs him nothing.
  function byHand(btn) {
    let down = 0;
    let real = false;
    btn.addEventListener('pointerdown', () => { down = Date.now(); real = false; });
    btn.addEventListener('pointerup', (e) => {
      const b = typeof btn.getBoundingClientRect === 'function' ? btn.getBoundingClientRect() : null;
      const middle = !!b && Math.abs(e.clientX - b.left - b.width / 2) < 1 && Math.abs(e.clientY - b.top - b.height / 2) < 1;
      real = down > 0 && Date.now() - down >= 10 && !middle && ['touch', 'mouse', 'pen'].includes(e.pointerType);
      down = 0;
    });
    for (const type of ['pointercancel', 'keydown']) btn.addEventListener(type, () => { down = 0; real = false; });
    return () => { const was = real; real = false; return was; };
  }

  function showInput(card, note) {
    const had = holdsFocus(card.controls);
    const noteEl = note ? h('p', { class: 'note', role: 'status' }, note) : null;
    card.swappedAt = Date.now(); // what comes under his thumb takes no tap at once
    if (st.mode === 'type') {
      const ta = h('textarea', { class: 'type-input', rows: 3, placeholder: t('typeHere'), 'aria-label': t('typeHere') });
      ta.value = card.kept; // what he said before the microphone failed
      const startedAt = performance.now();
      const send = h('button', { type: 'button', class: 'btn btn-primary btn-big talk-send' }, t('send'));
      const hand = byHand(send);
      send.addEventListener('click', () => submit(card, ta.value, card.keptS + (performance.now() - startedAt) / 1000, hand()));
      card.controls.replaceChildren(...[noteEl, ta, send, finishBtn()].filter(Boolean));
      if (top() === card && typeof ta.focus === 'function') ta.focus({ preventScroll: true });
      return;
    }
    const words = h('div', { class: `live small-live${card.kept ? ' talk-whole' : ''}`, hidden: !card.kept }, card.kept);
    const mic = h('button', { type: 'button', class: 'btn btn-primary btn-big mic' }, ico('mic'), ' ', card.kept ? t('convoGoOn') : t('tapToTalk'));
    const hand = byHand(mic);
    // A take that was cut off: his words stand there, and he chooses: talk on, send them, or start again.
    let rest = null;
    if (card.kept) {
      const send = h('button', { type: 'button', class: 'btn btn-quiet small talk-send-kept' }, t('send'));
      const sendHand = byHand(send);
      send.addEventListener('click', () => submit(card, card.kept, card.keptS, sendHand()));
      rest = h('div', { class: 'talk-kept' }, send,
        h('button', { type: 'button', class: 'btn btn-quiet small talk-again', onclick: () => { card.kept = ''; card.keptS = 0; showInput(card); } }, t('convoAgain')));
    }
    mic.onclick = async () => {
      const finger = hand();
      if (st.finishing || card.answered) return;
      if (!recognizer) {
        hush();
        const own = { base: card.kept, text: '', startedAt: performance.now() };
        const failed = (code) => {
          // Ignore late errors from an engine we already stopped.
          if (!alive || st.finishing || take !== own) return;
          keepTake(card);
          endTake(card);
          st.mode = 'type';
          showInput(card, code === 'not-allowed' || code === 'service-not-allowed' ? t('micDenied') : t('speechFailed'));
        };
        const rec = createRecognizer({
          lang,
          onText: (full, interim) => {
            if (take !== own) return;
            own.text = joinText(full, interim);
            words.textContent = joinText(own.base, own.text);
            words.scrollTop = words.scrollHeight;
            toEnd(card);
          },
          onError: failed,
        });
        recognizer = rec;
        take = own;
        try { rec.start(); } catch { failed('start'); return; }
        card.el.setAttribute('data-no-swipe', '');
        card.swappedAt = Date.now();
        words.hidden = false;
        words.classList.remove('talk-whole');
        if (rest) rest.remove();
        if (noteEl) noteEl.remove();
        live.textContent = ''; // nothing is announced now: a screen reader would talk into his answer
        mic.replaceChildren(ico('send'), ' ', t('send'));
        mic.classList.add('recording');
        toEnd(card);
      } else {
        mic.disabled = true;
        const done = card.controls.querySelector('.talk-finish');
        if (done) done.disabled = true; // or this answer would be left out while the engine flushes it
        const r = recognizer;
        const own = take;
        recognizer = null;
        take = null;
        quiet();
        const full = await r.stop();
        if (!alive) return;
        submit(card, joinText(own.base, full || own.text), card.keptS + (performance.now() - own.startedAt) / 1000, finger);
      }
    };
    card.controls.replaceChildren(...[noteEl, words, h('div', { class: 'talk-foot' }, mic), rest, finishBtn()].filter(Boolean));
    if (had && typeof mic.focus === 'function') mic.focus({ preventScroll: true });
  }

  // While he speaks Send stays in sight, also under a long line or with large text.
  const toEnd = (card) => { card.el.scrollTop = card.el.scrollHeight || 0; };

  function endTake(card) {
    quiet();
    card.el.removeAttribute('data-no-swipe');
    live.textContent = '';
  }

  // The take is over without being sent: what he said in it stays on the card.
  function keepTake(card) {
    if (take.text) {
      card.kept = joinText(take.base, take.text);
      card.keptS += (performance.now() - take.startedAt) / 1000;
    }
    recognizer = null;
    take = null;
  }

  // The microphone closes without an answer (another card, another app).
  function stopTake(note) {
    if (!recognizer) return;
    const r = recognizer;
    const card = cards.at(-1);
    keepTake(card);
    r.stop();
    endTake(card);
    showInput(card, card.kept ? t('convoKept') : note);
  }

  function submit(card, raw, seconds, finger) {
    if (card.answered || st.finishing) return;
    const text = (raw || '').trim();
    endTake(card);
    if (tokenize(text).length < 1) {
      card.kept = '';
      card.keptS = 0;
      showInput(card, t('nothingHeard'));
      buzz(card.el);
      return;
    }
    card.answered = true;
    hush(); // he has answered: the line needs no more reading out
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
    card.mine = text;
    card.shownAt = 0;
    flipTo(card.host, back, { onShown: () => { card.shownAt = Date.now(); card.swappedAt = card.shownAt; if (card.failed) toEnd(card); comeOn(card); } });
  }

  // The next card by itself: only when the turn is over, the reply is there, he has had the time to read his words and
  // has left everything alone.
  function comeOn(card) {
    stopAuto();
    if (!card.auto || !card.shownAt || cards.at(-1) === card) return;
    const long = () => card.el.scrollHeight > card.el.clientHeight + 1; // there is more to read than he can see
    if (long()) { hold(card); return; }
    autoTimer = setTimeout(() => {
      autoTimer = null;
      if (!alive || st.finishing || !card.auto || top() !== card) return;
      const selected = typeof window.getSelection === 'function' ? window.getSelection() : null;
      if (long() || holdsFocus(card.el) || document.visibilityState === 'hidden' || (selected && !selected.isCollapsed)) { hold(card); return; }
      pager.next();
    }, Math.max(0, card.shownAt + readMs(card.mine) - Date.now()));
    if (autoTimer && typeof autoTimer.unref === 'function') autoTimer.unref();
  }

  // Anything he does on the screen after his answer keeps the card where it is.
  const onTouch = () => hold(top());
  for (const type of ['pointerdown', 'touchstart', 'wheel']) for (const el of [pager.el, header]) el.addEventListener(type, onTouch, { passive: true });
  document.addEventListener('keydown', onTouch);

  async function askPartner(card) {
    const note = (...nodes) => {
      if (holdsFocus(card.after)) focusTitle(card);
      card.after.replaceChildren(...nodes.filter(Boolean));
    };
    card.status = h('p', { class: 'muted small talk-wait' }, t('convoWaiting'));
    card.stay = h('button', { type: 'button', class: 'btn btn-quiet small talk-stay', hidden: !card.auto, onclick: () => hold(card) }, t('convoStay'));
    note(card.status, card.stay);
    card.failed = false;
    live.textContent = t('convoWaiting');
    const res = await runPartner(app.state.settings.apiKey, {
      setting: prompt.extra.setting, opener: prompt.body, turns, lang, model: app.state.settings.model,
    }, undefined, gone.signal);
    if (!alive || st.finishing) return;
    if (res.ok) {
      card.replied = true;
      card.status.textContent = t(card.auto ? 'convoComing' : 'convoAnswered');
      partnerSays(res.reply, res.end);
      comeOn(card);
    } else {
      const said = `${t('partnerErr')} ${aiErrorText(t, res)}`;
      hold(card);
      card.swappedAt = Date.now(); // the second tap of a double one is not a second request
      note(h('p', { class: 'note' }, said),
        h('button', { type: 'button', class: 'btn btn-ghost small talk-retry', onclick: () => askPartner(card) }, t('coachRetry')),
        finishBtn());
      live.textContent = said;
      card.failed = true;
      if (card.shownAt) toEnd(card); // with large text it stood under the fold, and nothing seemed to happen
    }
  }

  // Switching to another app while he talks closes the microphone; the conversation stays and this answer starts again.
  const offHidden = onAppHidden(() => stopTake(t('answerStopped')));

  // The keyboard of the phone came up: the field he types in stays in sight.
  const view = typeof window !== 'undefined' ? window.visualViewport : null;
  const onView = () => { const el = document.activeElement; if (el && el.tagName === 'TEXTAREA' && holdsFocus(main) && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' }); };
  if (view) view.addEventListener('resize', onView);

  main.append(pager.el, leave, live);
  if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
    main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
  }

  return () => {
    alive = false;
    gone.abort();
    stopAuto();
    document.removeEventListener('keydown', onTouch);
    if (view) view.removeEventListener('resize', onView);
    offHidden();
    quiet();
    if (recognizer) { try { recognizer.stop(); } catch { /* already stopped */ } recognizer = null; }
    hush();
    pager.destroy();
  };
}

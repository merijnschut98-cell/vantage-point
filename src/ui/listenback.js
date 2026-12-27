// Terugluisteren: the kept recordings grouped by exercise, and the listen-back
// exercise (checklist, rating after listening, one point for the next round,
// before/after on the same prompt). Recordings stay on this device.
import { h, DRILL_ICON, rowCard } from './dom.js';
import { ico } from './icons.js';
import {
  recordings, groupByDrill, beforeAfter, compareRecordings, listenGap, CHECKS, fixOptions, markTranscript,
} from '../core/recordings.js';
import { analyze } from '../core/metrics.js';
import { FIX_MODIFIER, queueModifier } from '../core/modifiers.js';
import { isAndroid, deviceTrackInput } from '../core/micshare.js';
import { reelPager } from './reelpager.js';
import { flipTo, backFace, dropEarlyTaps } from './flashcard.js';
import { swipeSeen, markSwipeSeen } from './guide.js';
import { MOVE_MS } from './motion.js';

export const SPEEDS = [1, 1.25];

function when(app, ts) {
  return new Intl.DateTimeFormat(app.lang === 'nl' ? 'nl-NL' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(ts));
}

// An audio player with a 1× / 1.25× switch. urls collects object URLs to revoke.
// One recording at a time: starting one stops the others.
function player(app, blob, urls, { autoplay = false, onPlay = null } = {}) {
  const t = app.t;
  const url = URL.createObjectURL(blob);
  urls.push(url);
  const audio = h('audio', { controls: true, src: url, preload: 'metadata', class: 'lb-audio' });
  if (onPlay) audio.addEventListener('play', onPlay, { once: true });
  urls.audios = [...(urls.audios || []), audio];
  audio.addEventListener('play', () => urls.audios.forEach((a) => { if (a !== audio) stopAudio(a); }));
  let rate = 1;
  const seg = h('div', { class: 'segmented lb-speed', role: 'radiogroup', 'aria-label': t('lbSpeed') },
    SPEEDS.map((s) => h('button', {
      class: s === rate ? 'on' : '',
      role: 'radio',
      'aria-checked': String(s === rate),
      onclick: (e) => {
        rate = s;
        audio.playbackRate = s;
        audio.defaultPlaybackRate = s;
        seg.querySelectorAll('button').forEach((b) => { const on = b === e.currentTarget; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
      },
    }, `${String(s).replace('.', app.lang === 'nl' ? ',' : '.')}×`)));
  if (autoplay) audio.play().catch(() => {});
  return h('div', { class: 'lb-player' }, audio, seg);
}

const stopAudio = (a) => { if (a && a.paused === false) a.pause(); };

const scoreText = (t, r) => [r.score != null ? t('lbScore', r.score) : null, r.coachScore != null ? t('lbCoach', r.coachScore) : null].filter(Boolean).join(' · ');

function transcriptBlock(r) {
  return h('p', { class: 'transcript lb-transcript' }, markTranscript(r.transcript, r.lang).map((s) => (s.filler ? h('mark', {}, s.text) : s.text)));
}

export function renderListenback(app, params, root) {
  const t = app.t;
  const seq = app.navSeq;
  const urls = [];
  const store = app.recordings || recordings(); // a test brings its own
  const main = h('main', { class: 'screen listenback', 'data-step': params.id ? '1' : null }, h('p', { class: 'muted loading' }, '…'));
  const back = () => (params.id ? app.go('listenback') : app.go('home'));
  root.append(
    h('header', { class: 'top round-top' },
      h('button', { class: 'icon-btn', 'aria-label': params.id ? t('lessonBack') : t('close'), onclick: back }, ico(params.id ? 'chevron-left' : 'x')),
      h('h1', { class: 'round-title' }, ico('headphones'), ' ', t('lbTitle')), h('div', {})),
    main);
  const fill = (...nodes) => main.replaceChildren(...nodes.flat(Infinity).filter(Boolean));

  let deck = null; // the exercise's pager
  let left = false;
  store.list().then((list) => {
    if (seq !== app.navSeq) return;
    const r = params.id != null ? list.find((x) => x.id === params.id) : null;
    if (r) exercise(r, list);
    else overview(list);
  });

  function overview(list) {
    const recordOn = !!app.state.settings.record;
    const newest = list.find((x) => !x.listen) || list[0];
    const primary = list.length
      ? h('button', { class: 'btn btn-primary btn-big lb-start', onclick: () => app.go('listenback', { id: newest.id }) }, ico('headphones'), ' ', newest.listen ? t('lbStartAgain') : t('lbStart'))
      : (!recordOn ? h('button', { class: 'btn btn-primary btn-big', onclick: () => { app.updateSettings({ record: true }); app.go('listenback'); } }, ico('mic'), ' ', t('lbTurnOn')) : null);
    // Android whose Chrome failed the shared-track test: say plainly why nothing is kept here.
    const androidBlocked = isAndroid(navigator) && deviceTrackInput(localStorage, navigator) === false;
    fill(
      h('p', { class: 'muted lb-intro' }, t('lbIntro')),
      androidBlocked ? h('p', { class: 'note lb-android' }, t('lbAndroidNote')) : null,
      !recordOn ? h('section', { class: 'card lb-off' },
        h('p', {}, t('lbOff')),
        h('p', { class: 'muted small' }, t('recordHelp')),
        list.length ? h('button', { class: 'btn btn-ghost small', onclick: () => { app.updateSettings({ record: true }); app.go('listenback'); } }, ico('mic'), ' ', t('lbTurnOn')) : null) : null,
      list.length ? null : h('p', { class: 'note lb-empty' }, recordOn ? t('lbEmptyOn') : t('lbEmpty')),
      primary,
      groupByDrill(list).map((g) => h('section', { class: 'card lb-group' },
        h('h2', { class: 'card-title' }, ico(DRILL_ICON[g.drill] || 'mic'), ' ', t(`drill_${g.drill}`)),
        g.items.map((x) => item(x)))),
      list.length ? h('p', { class: 'muted small lb-local' }, t('lbLocal', list.length)) : null,
    );
  }

  function item(x) {
    const slot = h('div', { class: 'lb-slot' });
    const row = h('div', { class: 'lb-item' },
      h('div', { class: 'lb-item-head' },
        h('div', {},
          h('span', { class: 'small' }, when(app, x.ts)), ' ',
          h('span', { class: 'muted small' }, [`${x.durationS}s`, scoreText(t, x), x.listen ? t('lbDone') : null].filter(Boolean).join(' · '))),
        h('button', {
          class: 'icon-btn lb-delete',
          'aria-label': t('lbDelete'),
          onclick: async () => {
            if (!window.confirm(t('lbDeleteConfirm'))) return;
            await store.remove(x.id);
            if (seq === app.navSeq) app.go('listenback');
          },
        }, ico('trash-2'))),
      h('p', { class: 'lb-body' }, x.body),
      h('div', { class: 'row lb-actions' },
        h('button', {
          class: 'btn btn-ghost small lb-play',
          onclick: async (e) => {
            const btn = e.currentTarget;
            btn.disabled = true;
            const blob = await store.audio(x.id);
            if (left) return; // or it would play on after he has gone
            if (!blob) { slot.replaceChildren(h('p', { class: 'note' }, t('lbNoAudio'))); return; }
            slot.replaceChildren(player(app, blob, urls, { autoplay: true }));
          },
        }, ico('play'), ' ', t('lbPlay')),
        h('button', { class: 'btn btn-ghost small lb-open', onclick: () => app.go('listenback', { id: x.id }) }, ico('ear'), ' ', t('lbExercise'))),
      slot);
    return row;
  }

  // The exercise as cards (design 2026-12-24-everything-in-cards, 3.8): what he expects, with the player on its back; the
  // checks while he listens; how it sounded now; the one point to take along; then, where there is one, the same prompt
  // before and after. It is stored when the point is answered, as one thing; a later correction stores it again.
  async function exercise(r, list) {
    const blob = await store.audio(r.id);
    if (seq !== app.navSeq || left) return;
    const st = { before: r.score, after: null, checks: {}, fix: null, listened: !blob, saved: false, queued: false, was: undefined };
    const m = analyze(r.transcript, r.durationS, r.lang);
    let endAt = 0;

    const arrow = (dir, onclick, hidden = false) => h('button', { type: 'button', class: `btn btn-quiet reel-${dir}`, 'aria-label': t(dir === 'prev' ? 'reelPrevCard' : 'reelNextCard'), hidden, onclick }, ico(dir === 'prev' ? 'chevron-left' : 'chevron-right'));
    // A host that turns: busy while it does, and it takes no early second tap.
    const turner = () => {
      const host = h('div', { class: 'fc' });
      const me = { host, turning: false, at: 0 };
      dropEarlyTaps(host, () => me.at);
      me.turn = (face) => {
        me.turning = true;
        me.at = Date.now();
        flipTo(host, face, { onShown: () => { me.turning = false; me.at = Date.now(); } });
      };
      return me;
    };
    const rateRow = (cls, value, pick) => h('div', { class: `rate-row ${cls}` }, t('rate').map((label, i) => h('button', {
      type: 'button', class: `rate-btn${value === i + 1 ? ' on' : ''}`, 'aria-pressed': String(value === i + 1), onclick: () => pick(i + 1),
    }, h('b', {}, i + 1), h('span', {}, label))));
    const change = (onclick) => h('button', { type: 'button', class: 'btn btn-quiet small turn-change', onclick }, t('roundChange'));

    // Card 1: what he expects, from memory unless he rated the round right after it; on the back the player.
    const first = turner();
    let audio = null;
    const listenBlock = blob ? player(app, blob, urls, { onPlay: () => { st.listened = true; sync(); } }) : h('p', { class: 'note' }, t('lbNoAudio'));
    if (blob) {
      audio = listenBlock.querySelector('audio');
      // A recording this phone cannot play never sends "play": say so, and let him go on.
      audio.addEventListener('error', () => {
        if (!listenBlock.querySelector('.note')) listenBlock.append(h('p', { class: 'note' }, t('lbNoAudio')));
        st.listened = true;
        sync();
      });
    }
    const promptNodes = () => [
      h('p', { class: 'muted small' }, ico(DRILL_ICON[r.drill] || 'mic'), ` ${t(`drill_${r.drill}`)} · ${when(app, r.ts)} · ${r.durationS}s`),
      h('p', { class: 'lb-body' }, r.body),
    ];
    const askFront = () => h('div', { class: 'fc-face fc-front' }, ...promptNodes(),
      h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('lbBeforeQ')),
      rateRow('lb-before-rate', st.before, (n) => {
        if (first.turning) return;
        st.before = n;
        first.turn(listenBack());
        if (second.host.querySelector('.fc-back')) second.host.replaceChildren(afterBack()); // the difference moved with it
        if (st.saved) save();
        sync();
      }));
    function listenBack() {
      return h('div', { class: 'fc-face fc-back', role: 'group', 'data-result': 'noted' }, ...promptNodes(),
        h('p', { class: 'muted small' }, r.score != null ? t('lbBeforeWas', r.score) : t('lbBeforeSaid', st.before)),
        h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('lbListenTitle')),
        listenBlock,
        r.score != null ? null : change(() => { if (!first.turning) first.turn(askFront()); }));
    }
    first.host.replaceChildren(r.score != null ? listenBack() : askFront());

    // Card 2: the checks, ticked while he listens. The player goes on from card 1; one quiet button stops and starts it.
    const hints = { fillers: t('lbHintFillers', m.fillerCount), pace: t('lbHintPace', m.wpm) };
    const toggles = CHECKS.map((c) => h('button', {
      type: 'button', class: 'btn btn-ghost small lb-check', 'aria-pressed': 'false', 'data-check': c,
      onclick: (e) => {
        st.checks[c] = !st.checks[c];
        e.currentTarget.setAttribute('aria-pressed', String(st.checks[c]));
        drawFix();
        if (st.saved) save();
      },
    }, h('b', {}, t(`lbCheck_${c}`)), hints[c] ? h('small', { class: 'muted' }, ` · ${hints[c]}`) : null));
    let again = null;
    if (audio) {
      const label = () => { again.replaceChildren(ico(audio.paused === false ? 'pause' : 'play'), ' ', t(audio.paused === false ? 'lbPause' : 'lbPlay')); };
      again = h('button', { type: 'button', class: 'btn btn-quiet small lb-again', onclick: () => { if (audio.paused === false) audio.pause(); else Promise.resolve(audio.play && audio.play()).catch(() => {}); } });
      for (const type of ['play', 'pause', 'ended']) audio.addEventListener(type, label);
      label();
    }

    // Card 3: how it sounded, and against the rating from before.
    const second = turner();
    const afterFront = () => h('div', { class: 'fc-face fc-front' },
      h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('lbAfterQ')),
      rateRow('lb-after-rate', st.after, (n) => {
        if (second.turning) return;
        st.after = n;
        second.turn(afterBack());
        if (st.saved) save();
        sync();
      }));
    function afterBack() {
      const g = listenGap(st.before, st.after);
      const back = backFace(app, { result: 'noted', ken: false, heading: t('roundNoted') });
      back.append(
        h('p', { class: `lb-gap ${g && g.verdict === 'fair' ? 'good-text' : 'note'}` }, g ? t(`lbGap_${g.verdict}`, g.before, g.after, Math.abs(g.gap)) : ''),
        change(() => { if (!second.turning) second.turn(afterFront()); }));
      return back;
    }
    second.host.replaceChildren(afterFront());

    // Card 4: the one point for the next round. It becomes that round's condition.
    const third = turner();
    const fixFront = () => {
      const opts = fixOptions(st.checks);
      const option = (c, label) => h('button', {
        type: 'button', class: `btn btn-ghost small lb-point${st.saved && st.fix === c ? ' on' : ''}`,
        'aria-pressed': String(st.saved && st.fix === c), 'data-fix': c || 'none', onclick: () => pickFix(c),
      }, label);
      return h('div', { class: 'fc-face fc-front' },
        h('h2', { class: 'card-title fc-title', tabindex: '-1' }, t('lbFixTitle')),
        h('p', { class: 'muted small' }, t('lbFixHelp')),
        h('div', { class: 'fix-options lb-fix-options' },
          (opts.length ? opts : CHECKS).map((c) => option(c, t(`lbCheck_${c}`))),
          opts.length ? null : option(null, t('lbFixNone'))));
    };
    // The ticks decide which points are offered; a card that has turned stays as it is.
    function drawFix() { if (!third.turning && !third.host.querySelector('.fc-back')) third.host.replaceChildren(fixFront()); }
    third.host.replaceChildren(fixFront());

    function pickFix(c) {
      if (third.turning) return;
      st.fix = c;
      st.saved = true;
      save();
      const back = backFace(app, { result: 'noted', ken: false, heading: t('lbSaved') });
      back.append(...[
        c ? h('p', {}, t('lbNextRound', t(`mod_${FIX_MODIFIER[c]}`))) : null,
        change(() => { if (!third.turning) third.turn(fixFront()); }),
        h('button', { type: 'button', class: 'btn btn-quiet small lb-done', onclick: back2list }, ico('chevron-left'), ' ', t('lessonBack')),
      ].filter(Boolean));
      third.turn(back);
      sync();
    }
    const back2list = () => app.go('listenback');

    function save() {
      const listen = { before: st.before, after: st.after, checks: { ...st.checks }, fix: st.fix, ts: Date.now() };
      // Only the two ratings go into the (synced) history: they feed the calibration.
      let next = { ...app.state, history: app.state.history.map((e) => (e.ts === r.ts ? { ...e, listen: { before: st.before, after: st.after } } : e)) };
      if (st.fix) {
        if (!st.queued) { st.queued = true; st.was = (next.ui || {}).nextModifier; }
        next = queueModifier(next, FIX_MODIFIER[st.fix]);
      } else if (st.queued) {
        // "Nothing" after a point: what was waiting for the next round before this exercise comes back.
        const { nextModifier, ...ui } = next.ui || {};
        next = { ...next, ui: st.was ? { ...ui, nextModifier: st.was } : ui };
        st.queued = false;
      }
      app.setState(next);
      store.update(r.id, { listen });
    }

    const pair = beforeAfter(list, r);
    const compareNodes = () => {
      const rows = compareRecordings(pair[0], pair[1]);
      const LABEL = { fillerRate: 'm_fillers', wpm: 'm_wpm', words: 'm_words' };
      const col = (x, label) => h('div', { class: 'lb-col' },
        h('p', { class: 'lb-col-head' }, h('b', {}, label), h('span', { class: 'muted small' }, ` · ${when(app, x.ts)}`)),
        h('button', {
          type: 'button', class: 'btn btn-ghost small lb-col-play',
          onclick: async (e) => {
            const btn = e.currentTarget;
            const b = await store.audio(x.id);
            if (left) return;
            if (b) btn.replaceWith(player(app, b, urls, { autoplay: true }));
          },
        }, ico('play'), ' ', t('lbPlay')),
        transcriptBlock(x));
      return [
        h('h2', { class: 'card-title' }, t('lbCompareTitle')),
        rows.filter((x) => LABEL[x.key]).map((x) => h('div', { class: 'week-row' },
          h('span', {}, t(LABEL[x.key])),
          h('b', { class: x.better === true ? 'good' : x.better === false ? 'bad' : '' }, `${t.num(x.before)} → ${t.num(x.now)} `, x.better === true ? ico('check') : null))),
        h('div', { class: 'lb-cols' }, col(pair[0], t('lbOld')), col(pair[1], t('lbNew'))),
        h('p', { class: 'muted small' }, h('mark', {}, t('lbFillerLegend')))];
    };

    const nextBtns = [];
    const card = (cls, name, body, i, extra = null) => {
      const last = i === (pair ? 4 : 3);
      nextBtns[i] = last ? null : arrow('next', () => pager.next(), true);
      return h('section', { class: `card ${cls}`, tabindex: '-1', 'aria-label': name }, body,
        h('div', { class: 'reel-row' }, i ? arrow('prev', () => pager.prev()) : null, extra, nextBtns[i]));
    };
    const cards = [
      card('lb-card lb-prompt', t('lbListenTitle'), first.host, 0),
      card('lb-card lb-checks', t('lbChecksTitle'), [h('h2', { class: 'card-title' }, t('lbChecksTitle')), h('p', { class: 'muted small' }, t('lbChecksHelp')), h('div', { class: 'lb-toggles' }, toggles), again], 1),
      card('lb-card lb-after', t('lbAfterQ'), second.host, 2),
      card('lb-card lb-fix', t('lbFixTitle'), third.host, 3),
      ...(pair ? [card('lb-card lb-compare', t('lbCompareTitle'), compareNodes().flat(), 4)] : []),
    ];

    // Card 1 asks for one play, card 3 and 4 for an answer: a swipe does not pass them.
    const open = [() => st.before != null && st.listened, () => true, () => st.after != null, () => st.saved, () => true];
    const pager = reelPager(app, {
      axis: 'x',
      surface: root.querySelector('header'),
      tip: { text: t('deckSwipe'), due: () => !swipeSeen(app.state), done: () => app.setState(markSwipeSeen(app.state)) },
      lockText: (i) => (i === 0 && st.before != null ? t('lbListenFirst') : null),
      beforeNext: (i) => {
        if (i !== cards.length - 1) return false;
        // A swipe on past the last card goes back to the list. Not the second swipe of two quick ones.
        if (st.saved && Date.now() - Math.max(endAt, third.at) >= MOVE_MS) back2list();
        return true;
      },
      onEnter(i) {
        // He ticks the checks while he listens; the cards after that have no button to stop the recording.
        if (i > 1) stopAudio(audio);
        if (i !== 4 && cards[4]) cards[4].querySelectorAll('.lb-col audio').forEach(stopAudio);
        if (i === cards.length - 1) endAt = Date.now();
        cards[i].scrollTop = 0;
        if (typeof cards[i].focus === 'function') cards[i].focus({ preventScroll: true });
      },
    });
    deck = pager;
    function sync() {
      cards.forEach((_, i) => {
        const free = open[i]();
        pager.lock(i, !free);
        if (nextBtns[i]) nextBtns[i].hidden = !free;
      });
    }
    cards.forEach((c) => pager.add(c));
    sync();
    main.classList.add('reel-on');
    fill(pager.el);
    if (typeof pager.el.getBoundingClientRect === 'function' && typeof main.style.setProperty === 'function') {
      main.style.setProperty('--reel-offset', `${Math.round(pager.el.getBoundingClientRect().top + (window.scrollY || 0) + 16)}px`);
    }
  }

  return () => { left = true; if (deck) deck.destroy(); urls.forEach((u) => URL.revokeObjectURL(u)); };
}

// A compact way in from the Spreken home; the count fills in once the store answers.
export function listenEntry(app) {
  const t = app.t;
  const row = rowCard({
    cls: 'lb-entry', icon: 'headphones', label: t('lbTitle'), meta: app.state.settings.record ? t('lbEntryOn') : t('lbEntryOff'),
    onclick: () => app.go('listenback'),
  });
  const sub = row.querySelector('.row-meta');
  recordings().list().then((list) => { if (list.length && sub.isConnected) sub.textContent = t('lbEntryCount', list.length); });
  return row;
}

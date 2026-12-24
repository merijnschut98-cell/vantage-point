import { weakestDrill } from '../core/lesson.js';
import { weekFocus } from '../core/weekly.js';
import { masteryOf, ownedDrills } from '../core/mastery.js';
import { todayPick, startNext, neverWorked, homeNotices, SUBJECTS } from '../core/today.js';
import { speakLayout, toggleSpeak, speakOpen, DRILL_GROUPS, groupProgress, openGroups, toggleGroup } from '../core/layout.js';
import { programmeWeek, PROGRAMME, startProgramme, stopProgramme, baselineDue } from '../core/programme.js';
import { challengePrompt } from '../core/share.js';
import { MODULES, isComing, shownSubjects } from '../content/courses/index.js';
import TIPS from '../content/tips.js';
import { upcoming, needsReflection, unusedSkill } from '../core/realweek.js';
import { EVENT_ICON, fmtDay, startRehearsal } from './realweek.js';
import { startHead, kenMedalNode, subjectTitle, guideGreeting, goalLine, dueFor, stepName } from './flairui.js';
import { guide, guideOn, statusModel, leaveAndonIntro } from './guide.js';
import { goalProgress } from '../core/flair.js';
import { h, DRILL_ICON, rowCard } from './dom.js';
import { ico } from './icons.js';
import { isStreakAlive, daysPractised } from '../core/progress.js';
import { currentQuests, questTarget } from '../core/quests.js';
import { bossAvailable } from '../core/boss.js';
import { makePrompt } from '../core/lesson.js';
import { subjectBar, SUBJECT_TABS } from './subjectbar.js';
import { levelsDone, dueSignal } from '../core/course.js';
import { courseHome, modSummary, moduleMeta, planRow } from './coursehome.js';
import { listenEntry } from './listenback.js';
import { streakFlame, sceneImg } from './deckhome.js';
import { SUBJECT_PICTURES } from '../core/scenes.js';
import { minutesLeft } from '../core/micro.js';
import { levelUpAtHome } from './levelup.js';

// The Vantage mark (one image per theme, CSS shows the right one) and the wordmark.
export function brandLockup() {
  return h('div', { class: 'brand' },
    h('img', { class: 'brand-mark mark-light', src: 'brand/mark.svg', alt: '', width: 30, height: 30 }),
    h('img', { class: 'brand-mark mark-dark', src: 'brand/mark-on-dark.svg', alt: '', width: 30, height: 30 }),
    h('span', { class: 'wordmark' }, 'Vantage Point'));
}

export function navBar(app, active) {
  const t = app.t;
  // Home is the start screen: the overview of all three subjects.
  const item = (id, icon) => h('button', {
    class: `nav-item${active === id ? ' active' : ''}`,
    onclick: () => (id === 'home' ? app.setSubject('start') : app.go(id)),
    'aria-current': active === id ? 'page' : null,
  }, h('span', { class: 'nav-icon' }, ico(icon)), h('span', {}, t(`nav_${id}`)));
  return h('nav', { class: 'navbar' }, item('home', 'house'), item('progress', 'gauge'), item('settings', 'settings'));
}

// A fold on the speaking home: closed by default, what he opened is kept in ui.speakOpen.
function speakFold(app, key, cls, open, summary, body) {
  return h('details', {
    class: `${cls} speak-fold`, open,
    ontoggle: (e) => {
      const isOpen = e.currentTarget.open;
      if (speakOpen(app.state.ui).includes(key) === isOpen) return;
      app.setState({ ...app.state, ui: toggleSpeak(app.state.ui, key, isOpen) });
    },
  }, h('summary', { class: 'fold-head' }, summary), body);
}

function questCard(app, open) {
  const t = app.t;
  const items = currentQuests(app.state, app.today());
  const done = items.filter((q) => q.done).length;
  return speakFold(app, 'quests', 'card quest-card', open,
    [h('h2', { class: 'card-title' }, t('questsTitle')),
      h('span', { class: 'muted small quest-reward' }, ico('snowflake'), ' ', done === items.length ? t('questsAllDone') : `${done}/${items.length} · ${t('questsReward')}`)],
    h('div', { class: 'fold-body' }, items.map((q) => questRow(app, q))));
}

// Open what completes a quest. A drill or retry round starts at once; the
// other targets go to the screen where it happens.
export function openQuest(app, id) {
  const go = questTarget(app.state, id);
  if (go.kind === 'drill') return app.startDrill(go.drill);
  if (go.kind === 'lesson') return app.startLesson();
  if (go.kind === 'conversation') return app.go(app.state.settings.apiKey ? 'conversation' : 'settings');
  if (go.kind === 'settings') return app.go('settings');
  if (go.kind === 'retry') {
    const prompt = challengePrompt({ drill: go.entry.drill, promptId: go.entry.promptId }, app.content);
    if (prompt) {
      app.session = null;
      return app.go('round', { prompt, previous: { metrics: go.entry.metrics, durationS: go.entry.durationS }, modifier: null });
    }
  }
  return app.startQuick();
}

// A quest to do is a button that opens it (name, reward and a chevron). A done
// quest stays a plain row: nothing is left to complete, and a second round for
// it would pay nothing, so a tap there would only mislead.
function questRow(app, q) {
  const t = app.t;
  const label = t(`quest_${q.id}`);
  if (q.done) {
    return h('div', { class: 'quest done' },
      h('span', { class: 'quest-check', 'aria-hidden': 'true' }, ico('check')),
      h('span', {}, label),
      h('span', { class: 'muted small' }, '+15'));
  }
  return h('button', { type: 'button', class: 'quest quest-go', 'data-quest': q.id, 'aria-label': `${label}, +15 XP`, onclick: () => openQuest(app, q.id) },
    h('span', { class: 'quest-check', 'aria-hidden': 'true' }, ''),
    h('span', {}, label),
    h('span', { class: 'muted small' }, '+15 ', ico('chevron-right')));
}

// Learn → Practise → Own, as a small label on each drill.
export const masteryBadge = (t, m) => h('span', { class: `mastery m-${m}` }, t(`mastery_${m}`));

// My real week: the next event to rehearse (an action card), a reflection that is due, or an invitation (rows).
function realWeekCard(app) {
  const t = app.t;
  const today = app.today();
  const due = needsReflection(app.state.events, today)[0];
  const next = upcoming(app.state.events, today)[0];
  const open = () => app.go('realweek');
  if (due) return rowCard({ cls: 'rw-card', icon: 'notebook-pen', label: t('rwReflectNow'), meta: due.text, onclick: open });
  if (next) {
    return h('div', { class: 'card action-card rw-home' },
      h('h3', { class: 'action-title rw-text' }, next.text),
      h('p', { class: 'action-line muted' }, ico('calendar'), ` ${t('rwComing')} · `, ico(EVENT_ICON[next.type]), ` ${fmtDay(app, next.date)}`),
      h('div', { class: 'rw-actions' },
        h('button', { class: 'btn btn-ghost small', onclick: (ev) => { ev.currentTarget.disabled = true; startRehearsal(app, next); } }, ico('mic'), ' ', t('rwRehearse')),
        h('button', { class: 'btn btn-quiet small', onclick: open }, t('rwAll'))));
  }
  return rowCard({ cls: 'rw-invite', icon: 'calendar', label: t('rwTitle'), meta: t('rwEntry'), onclick: open });
}

// "One next thing": the single round recommended now, and why.
function todayCard(app) {
  const t = app.t;
  const pick = todayPick(app.state, app.today(), app.content, app.lang);
  const d = pick.prompt.drill;
  const why = pick.reason === 'event' ? t('todayWhy_event', pick.event.text) : t(`todayWhy_${pick.reason}`);
  const go = (ev) => {
    ev.currentTarget.disabled = true;
    if (pick.reason === 'event') { startRehearsal(app, pick.event); return; }
    app.session = null;
    app.go('round', { prompt: pick.prompt });
  };
  const week = programmeWeek(app.state, app.today());
  return h('section', { class: 'card action-card today-card' },
    h('p', { class: 'today-label' }, week ? `${t('todayNext')} · ${t('progWeek', week, t(`progTheme_${PROGRAMME[week - 1].id}`))}` : t('todayNext')),
    h('h3', { class: 'action-title today-what' }, ico(DRILL_ICON[d]), ' ', t(`drill_${d}`)),
    h('p', { class: 'action-line muted' }, why),
    nudgeLine(app),
    h('button', { class: 'btn btn-primary today-go', onclick: go }, ico('play'), ' ', pick.reason === 'event' ? t('todayRehearse') : t('todayGo')));
}

// One line toward the real-life skill he hasn't used lately; the pick itself stays the same.
function nudgeLine(app) {
  const skill = unusedSkill(app.state.events, Date.now());
  return skill ? h('p', { class: 'muted small today-nudge' }, app.t('todayNudge', app.t(`skill_${skill}`))) : null;
}

// "What's coming up?": real situations, each mapped to the drills that train it.
function situationFinder(app) {
  const t = app.t;
  return h('details', { class: 'card finder' },
    h('summary', {}, ico('compass'), ' ', t('finderTitle')),
    TIPS.situations.map((sit) => h('div', { class: 'finder-row' },
      h('p', { class: 'finder-label' }, sit[app.lang] || sit.en),
      h('div', { class: 'finder-drills' }, sit.drills.map((d) => h('button', {
        class: 'btn btn-ghost small', onclick: () => app.startDrill(d),
      }, ico(DRILL_ICON[d]), ' ', t(`drill_${d}`)))))));
}

// The optional 4-week programme, an action card: a line and one button. While it runs, the week's
// drills sit on the card as quiet buttons, so the learner can pick one (Merijn, 12 Dec).
function programmeCard(app) {
  const t = app.t;
  const s = app.state;
  const today = app.today();
  const week = programmeWeek(s, today);
  if (!week) {
    const finished = !!(s.programme && s.programme.start);
    return h('section', { class: 'card action-card programme-card' },
      h('h3', { class: 'action-title' }, t('progTitle')),
      h('p', { class: 'action-line muted' }, finished ? t('progDone') : t('progShort')),
      h('button', {
        class: 'btn btn-ghost',
        onclick: () => {
          const next = startProgramme(app.state, today, app.content, app.lang, Math.random);
          app.setState(next);
          const b = next.programme.baseline;
          const prompt = challengePrompt({ drill: b.drill, promptId: b.promptId }, app.content);
          if (!prompt) { app.go('home'); return; }
          app.session = null;
          app.toast(t('progStarted'));
          app.go('round', { prompt, notice: t('progBaseline'), modifier: null });
        },
      }, finished ? t('progRestart') : t('progStart')));
  }
  const theme = PROGRAMME[week - 1];
  return h('section', { class: 'card action-card programme-card' },
    h('h3', { class: 'action-title' }, t('progTitle')),
    h('p', { class: 'action-line muted' }, t('progWeek', week, t(`progTheme_${theme.id}`))),
    baselineDue(s, today) && s.programme.baseline.lang !== app.lang ? h('p', { class: 'note' }, t('progOtherLang')) : null,
    h('div', { class: 'finder-drills prog-drills' }, theme.drills.map((d) => h('button', { class: 'btn btn-quiet small', onclick: () => app.startDrill(d) },
      ico(DRILL_ICON[d]), ' ', t(`drill_${d}`)))),
    h('button', { class: 'btn btn-ghost prog-stop', onclick: () => { app.setState(stopProgramme(app.state)); app.go('home'); } }, t('progStop')));
}

// A drill tile: icon, name, mastery and level pips.
export function drillTile(app, d) {
  const t = app.t;
  const s = app.state;
  return h('button', { class: `drill drill-${d}`, onclick: () => app.startDrill(d) },
    h('span', { class: 'drill-icon' }, ico(DRILL_ICON[d])),
    h('span', { class: 'drill-name' }, t(`drill_${d}`)),
    masteryBadge(t, masteryOf(s.history, d)),
    h('span', { class: 'pips', 'aria-label': `${t('level')} ${s.drillLevels[d]}` },
      [1, 2, 3, 4, 5].map((n) => h('i', { class: n <= s.drillLevels[d] ? 'on' : '' }))));
}

// A thin progress bar; the share is 0–1. Decorative: the text next to it says it.
export const progressBar = (share) => h('span', { class: 'pbar', 'aria-hidden': 'true' },
  h('i', { style: `--share:${Math.round(Math.max(0, Math.min(1, share)) * 100) / 100}` }));

// One drill group that folds open; its open state is remembered in ui.drillGroups.
function drillGroup(app, g, open) {
  const t = app.t;
  const p = groupProgress(app.state.history, g);
  return h('details', {
    class: `drill-group group-${g.id}`, open,
    ontoggle: (e) => {
      const isOpen = e.currentTarget.open;
      if (openGroups(app.state.ui).includes(g.id) === isOpen) return;
      app.setState({ ...app.state, ui: toggleGroup(app.state.ui, g.id, isOpen) });
    },
  },
  h('summary', { class: 'group-head' },
    h('span', { class: 'group-name' }, t(`group_${g.id}`)),
    h('span', { class: 'group-meta muted small' }, t('groupProgress', p.owned, p.total)),
    progressBar(p.share)),
  h('div', { class: 'drill-grid' }, g.drills.map((d) => drillTile(app, d))));
}

// The speaking modules, first on the practise band: one row per module. An open module opens its
// screen; a module still to come is a quiet row with a label, never a dead button.
function speakModules(app) {
  const t = app.t;
  const rows = MODULES.filter((m) => m.subject === 'speak').map((meta) => (isComing(meta)
    ? h('div', { class: 'module topic-module module-coming' },
      modSummary(app, meta, 'div', { class: 'module-row', 'aria-disabled': 'true' }, h('span', { class: 'pill tier' }, t('moduleComing'))))
    : h('div', { class: 'module topic-module' },
      modSummary(app, meta, 'button', {
        type: 'button', class: 'module-row module-link',
        onclick: () => app.go('module', { subject: 'speak', moduleId: meta.id }),
      }, ...moduleMeta(app, meta, t('moduleLevels', ...((m) => [m.done, m.total])(levelsDone(app.state, meta))))))));
  return h('section', { class: 'card row-group speak-modules', 'aria-label': t('speakModules') }, rows);
}

// The speaking home below the header: four bands (speakLayout), one primary button; quests and practice fold shut.
function speakBands(app) {
  const t = app.t;
  const s = app.state;
  const today = app.today();
  const doneToday = (s.days[today] || 0) >= 3;
  const weak = weekFocus(s, new Date()) || weakestDrill(s.history, ownedDrills(s.history));
  const dueCount = app.dueReviews().length;
  const courseDue = dueSignal(s, 'speak', app.lang, today);
  const open = openGroups(s.ui);
  const ITEMS = {
    next: () => todayCard(app),
    quests: (o) => questCard(app, o),
    lesson: () => rowCard({
      cls: 'btn-hero', icon: 'layers', label: doneToday ? t('lessonDone') : t('todayLesson'),
      meta: weak ? `${t('lessonSub')} · ${t('lessonFocus', t(`drill_${weak}`))}` : t('lessonSub'), onclick: () => app.startLesson(),
    }),
    // Prompt re-takes, and (as on the other subjects) the due questions of speaking lessons: what dueFor counts can be started here.
    reviews: () => [
      dueCount ? rowCard({ cls: 'review-card', icon: 'repeat', label: t('reviewTitle'), meta: t('reviewSub', Math.min(3, dueCount)), onclick: () => app.startReviews() }) : null,
      courseDue ? rowCard({ cls: 'review-card course-due-card', icon: 'repeat', label: t('dueTitle'), meta: t('dueCard', courseDue), onclick: () => app.go('due', { subject: 'speak' }) }) : null,
      planRow(app, 'speak'),
    ].filter(Boolean),
    quick: () => rowCard({ cls: 'quick-btn', icon: 'timer', label: t('quickRound'), onclick: () => app.startQuick() }),
    modules: () => speakModules(app),
    allDrills: (o) => speakFold(app, 'practice', 'card practice-fold', o,
      [h('h2', { class: 'card-title' }, t('speakPractice')),
        h('span', { class: 'muted small' }, t('speakPracticeCount', DRILL_GROUPS.reduce((n, g) => n + g.drills.length, 0)))],
      h('div', { class: 'drill-groups fold-body' }, DRILL_GROUPS.map((g) => drillGroup(app, g, open.includes(g.id))))),
    boss: () => (bossAvailable(s, new Date()) ? rowCard({
      cls: 'boss-card', icon: 'crown', label: t('bossTitle'), meta: t('bossSub'),
      onclick: () => { app.session = null; app.go('round', { prompt: makePrompt('boss', app.content, Math.random, s.seen) }); },
    }) : null),
    programme: () => programmeCard(app),
    targeted: () => rowCard({
      cls: 'convo-card target-card', icon: 'crosshair', label: t('targetTitle'), meta: s.settings.apiKey ? t('targetSubAI') : t('targetSub'),
      onclick: async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.querySelector('.row-meta').textContent = t('targetLoading');
        await app.startTargeted();
      },
    }),
    realweek: () => realWeekCard(app),
    conversation: () => rowCard({
      cls: 'convo-card', icon: 'message-circle', label: t('convoTitle'), meta: s.settings.apiKey ? t('convoSub') : t('convoNeedsKey'),
      onclick: () => app.go(s.settings.apiKey ? 'conversation' : 'settings'),
    }),
    finder: () => situationFinder(app),
    listen: () => listenEntry(app),
  };
  return speakLayout(s).map((b) => {
    const items = b.items.flatMap((i) => ITEMS[i.id](i.open)).filter(Boolean);
    return items.length ? h('section', { class: `band band-${b.id}`, 'aria-labelledby': `band-${b.id}` },
      h('h2', { class: 'band-title', id: `band-${b.id}` }, t(`band_${b.id}`)), items) : null;
  });
}

function breakCard(app, show) {
  if (!show) return null;
  return h('section', { class: 'card break-card' },
    h('p', {}, app.t('streakReset', daysPractised(app.state))),
    h('button', { class: 'icon-btn small', 'aria-label': app.t('dismiss'), onclick: (e) => e.currentTarget.parentElement.remove() }, ico('x')));
}

// After the first v16 start: one quiet line about the medals and title his
// earlier work earned (Q7), shown once.
function flairNote(app, note) {
  if (!note) return null;
  const title = note.rank ? app.t(`title_${note.rank}`) : '';
  return h('p', { class: 'muted small flair-note' }, ico('award'), ' ', app.t('titleSoFar', note.medals, title));
}

// The start screen (design B): the painting of the next lesson over the top half, one card over its lower
// edge with that lesson's subject, and the subjects as round pictures. No recall rounds here.
function renderStart(app, root, showBreak, note, ken = false) {
  const t = app.t;
  const s = app.state;
  const next = startNext(s, app.today(), app.content, app.lang);
  // Ken's medal takes the introduction's place that once.
  const intro = ken ? null : guideGreeting(app);
  const extra = showBreak || note || ken || intro;
  root.append(
    h('main', { class: `screen home start${extra ? ' has-extra' : ''}` },
      h('h1', { class: 'sr' }, t('startTitle')),
      startHero(app, next),
      startCard(app, next),
      breakCard(app, showBreak),
      flairNote(app, note),
      ken ? h('section', { class: 'card ken-medal-card' }, kenMedalNode(app.t, app.state)) : null,
      subjectTiles(app),
      intro,
      neverWorked(s) ? tourEntry(app) : null,
      navigator.onLine ? null : h('p', { class: 'note' }, t('offline'))),
    navBar(app, 'home'));
}

// The painting of the next lesson (a speaking drill: the hall), with the name, the daily ring and the
// streak over its top. The painting is the first thing the screen asks for.
function startHero(app, next) {
  // A drill has no module: the subject's own painting.
  const art = sceneImg(`start-art start-art-${next.subject || 'done'}`, next.kind === 'drill' ? next.subject : next.moduleId, next.lessonId, { fetchpriority: 'high' });
  return h('div', { class: 'start-hero' }, art, h('header', { class: 'start-bar' }, brandLockup(), startHead(app)));
}

// The next lesson: its subject as the largest word, its title, its module and the time left, and one button
// that opens the lesson itself (back from it comes home).
function startCard(app, next) {
  const t = app.t;
  if (next.kind === 'done') {
    return h('section', { class: 'card start-next start-done-card' },
      h('h2', { class: 'start-subject' }, ico('circle-check'), ' ', t('startDoneTitle')),
      h('p', { class: 'muted' }, t('startDoneText')));
  }
  const drill = next.kind === 'drill';
  const meta = drill ? null : MODULES.find((m) => m.id === next.moduleId);
  const title = h('p', { class: 'start-lesson' }, drill ? t(`drill_${next.drill}`) : stepName(app, next));
  // The lesson's title lives in the module file: the topic's name holds its place until it is there.
  if (!drill) {
    app.openModule(next.subject, meta.id).then((mod) => {
      const l = mod.lessons.find((x) => x.id === next.lessonId);
      if (l && title.isConnected) title.textContent = l.title;
    }).catch(() => {});
  }
  const name = meta ? (meta.title[app.lang] || meta.title.en) : '';
  // Minutes only where the deck has an estimate (a split lesson). A rehearsal says which real moment it is for.
  let line = '';
  if (meta) line = next.part ? t('startModuleLeft', name, minutesLeft(next.part)) : t('startModule', name);
  else if (next.reason === 'event') line = t('todayWhy_event', next.event.text);
  const open = (ev) => {
    ev.currentTarget.disabled = true;
    if (!drill) { app.go('lesson', { subject: next.subject, moduleId: next.moduleId, lessonId: next.lessonId }); return; }
    if (next.reason === 'event') { startRehearsal(app, next.event); return; }
    app.session = null;
    app.go('round', { prompt: next.prompt });
  };
  return h('section', { class: 'card start-next', 'data-subject': next.subject, 'data-kind': next.kind, 'data-lesson': next.lessonId || null },
    h('h2', { class: 'start-subject' }, ico(Object.fromEntries(SUBJECT_TABS)[next.subject]), ' ', t(`subject_${next.subject}`)),
    // A lesson's title arrives later and may need two lines: an unseen twin holds that room, so nothing below
    // moves, and a one-line title still sits close under the subject.
    h('div', { class: 'start-text' },
      h('div', { class: 'start-what' }, title, line ? h('p', { class: 'start-module muted small' }, line) : null),
      drill ? null : h('div', { class: 'start-what start-room', 'aria-hidden': 'true' },
        h('p', { class: 'start-room-title' }, 'x\nx'), h('p', { class: 'start-room-line small' }, line))),
    h('button', { class: 'btn btn-primary btn-big start-go', onclick: open }, ico('play'), ' ', next.started ? t('startContinue') : t('startBegin')));
}

// The subjects: a round picture and one word each, to the subject's home. More than fit slide sideways.
function subjectTiles(app) {
  const t = app.t;
  const shown = shownSubjects(MODULES);
  return h('nav', { class: 'start-subjects', 'aria-label': t('subjectsLabel') },
    SUBJECTS.filter((id) => id === 'speak' || shown.includes(id)).map((id) => h('button', {
      type: 'button', class: `start-tile start-tile-${id}`, onclick: () => app.setSubject(id),
    },
    h('img', { src: SUBJECT_PICTURES[id], alt: '', width: 64, height: 64 }),
    h('span', {}, t(`subject_${id}`)))));
}

// A modest way into the tour page, for a visitor: offered until he has done anything.
function tourEntry(app) {
  return h('button', { class: 'btn btn-ghost small tour-entry', onclick: () => app.go('tour') }, ico('compass'), ' ', app.t('tourEntry'));
}

// Inside a subject: a labelled way back to the overview, and the streak.
function subjectHeader(app) {
  const t = app.t;
  const s = app.state;
  const streak = isStreakAlive(s.streak, app.today()) ? s.streak.count : 0;
  return h('header', { class: 'top subject-top' },
    h('button', { class: 'back-btn', onclick: () => app.setSubject('start') }, ico('chevron-left'), h('span', {}, t('overview'))),
    subjectTitle(t, s, app.subject),
    h('div', { class: `streak${streak ? ' on' : ''}`, title: t('streak', streak) },
      streakFlame(app), ' ', h('span', { class: 'streak-label' }, t('streak', streak)),
      s.freezes ? h('span', { class: 'freezes', title: t('freezesTitle') }, ico('snowflake'), ` ${s.freezes}`) : null));
}

// Ken on a subject home speaks only when he has something to say: the daily-goal line, small
// beside the wolf. No introduction here (that is the start screen's), no day line, no bubble.
export function speakGreeting(app) {
  if (!guideOn(app.state)) return null;
  const line = goalLine(app);
  if (!line) return null;
  const status = statusModel({ due: dueFor(app, 'speak'), goalDone: goalProgress(app.state, app.today()).done });
  return h('div', { class: 'guide-greeting guide-quiet', 'data-subject': 'speak', 'data-line': 'goal', 'data-status': status.status },
    guide(app.state, { mood: 'idle', size: 48 }), line);
}

export function renderHome(app, _params, root) {
  const t = app.t;
  const s = app.state;
  const today = app.today();
  // A level-up he left without seeing (the cross on the done card, back, the app closed) shows once, first.
  if (levelUpAtHome(app, root)) return;
  // Gentle, once a day: the streak broke, but the total never resets. And,
  // on the start screen, the one-time flair line. Decided before drawing.
  const once = homeNotices(s, today, { broke: app.broke, onStart: app.subject === 'start' });
  const { showBreak, note, ken } = once;
  if (once.state !== s) app.setState(once.state);

  if (app.subject === 'start') { renderStart(app, root, showBreak, note, ken); return; }
  leaveAndonIntro(app); // into a subject: the start screen's introduction is over
  // A course subject: its own home under the same header and bar.
  if (app.subject !== 'speak') {
    root.append(subjectHeader(app), subjectBar(app), courseHome(app, app.subject), navBar(app, 'home'));
    return;
  }
  // Speaking: four bands, Vandaag first.
  root.append(
    subjectHeader(app),
    subjectBar(app),
    h('main', { class: 'screen home speak-home' },
      h('h1', { class: 'sr' }, t('subject_speak')),
      breakCard(app, showBreak),
      speakGreeting(app),
      h('div', { class: 'bands' }, ...speakBands(app)),
      navigator.onLine ? null : h('p', { class: 'note' }, t('offline'))),
    navBar(app, 'home'),
  );
}

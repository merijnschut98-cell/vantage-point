// Question lint (v18 F2). The pure rules: they flag the machine-checkable patterns of
// docs/superpowers/content/question-standard.md. Findings are warnings for the course content (a word
// list cannot judge a question), and a hard gate for AI-generated test items (v18 T3, src/core/testgen.js),
// which is why the rules live here, in the app, and scripts/lintquestions.js (the command line) imports them.
// A question may carry `lintOk: 'reason'` to be skipped (testgen strips that field from generated items).
// Pure.

export const RULES = ['absolute', 'length', 'offtopic', 'duplicate', 'echo', 'definition', 'shortstem', 'nobody', 'byplace'];

const ABSOLUTE = {
  nl: ['altijd', 'nooit', 'alle', 'alles', 'alleen', 'precies', 'elke', 'elk', 'steeds', 'uitsluitend', 'enkel', 'verdere', 'geen enkele'],
  en: ['always', 'never', 'all', 'every', 'each', 'only', 'exactly', 'solely', 'none', 'further', 'no single'],
};
const DEFINITION = {
  nl: /^(wat\s+(is|zijn|betekent|betekenen|laat|laten|doet|doen|meet|meten|houdt)\b|waar\s+staat|wat\s+bedoelen)/i,
  en: /^(what\s+(is|are|does|do|means|mean|shows|show|measures|measure)\b|what\s+does\s+.*\s+stand\s+for)/i,
};
// Options a professional would never give ("nobody does this"), per the design's small phrase list.
const NOBODY = {
  // anchored at the start of the option: "negeert" or "geen verschil" inside a real option is common
  nl: /^((er is )?geen verschil|negeer|negeren|(niets|niks) doen|doe (niets|niks)|aantal (slides|pagina)|hoeveel (slides|pagina))/i,
  en: /^((there is )?no difference|ignore|ignoring|do nothing|number of (slides|pages)|how many (slides|pages))/i,
};
// An explanation or hint that names an option by its place ("the first answer", "option B"): the place is not
// the same every time an option list is shown. Name the option by what it says. Three forms count:
// 1. "the", an ordinal and "answer" or "option", with at most two of the words in FILL between them ("the last two
//    options"). Without "the" it is an idiom ("a second option", "as a last option") or somebody's own answer ("his
//    first answer"); with "of", "that" or "from" after it, it is an answer or option from the story.
// 2. a letter or a number after "answer" or "option" ("answer C", "option 2").
// 3. not seen: an ordinal alone ("the third blames"). That is far more often a step, a number or a sentence, so
//    a reviewer has to catch it.
// What the question itself calls that ("the second option in the paper", "option B" of a standard) is its own name: see placeNamed.
const ORD = { nl: 'eerste|tweede|derde|vierde|vijfde|zesde|zevende|achtste|laatste|voorlaatste|middelste|bovenste|onderste|[1-8]e', en: 'first|second|third|fourth|fifth|sixth|seventh|eighth|last|middle|top|bottom|1st|2nd|3rd|[4-8]th' };
const FILL = { nl: 'twee|drie|vier|andere|juiste|goede|foute|verkeerde', en: 'two|three|four|other|right|correct|wrong' };
const PLACE = {
  nl: new RegExp(`\\b(?:de|het)\\s+(?:${ORD.nl})(?:(?:\\s*,\\s*|\\s+(?:en|of)\\s+)(?:(?:de|het)\\s+)?(?:${ORD.nl}))*(?:\\s+(?:${FILL.nl})){0,2}\\s+(?:antwoord(?:en)?|opties?)\\b(?!\\s+(?:die|dat|waar)\\b|\\s+(?:van|uit)\\b(?!\\s+(?:de|het)\\s+(?:lijst|rij|vier|vijf|zes)\\b))`, 'i'),
  en: new RegExp(`\\bthe\\s+(?:${ORD.en})(?:(?:\\s*,\\s*|\\s+(?:and|or)\\s+)(?:the\\s+)?(?:${ORD.en}))*(?:\\s+(?:${FILL.en})){0,2}\\s+(?:answers?|options?)\\b(?!\\s+(?:that|which|you|they|he|she)\\b|\\s+(?:of|from)\\b(?!\\s+(?:the|these)\\s+(?:list|row|four|five|six)\\b))`, 'i'),
};
// the letter is a capital; a number is one digit with no decimals, unit or per cent sign after it
const UNIT = '[.,]?\\d|\\s*(?:%|(?:procent|per|weken|week|dagen|dag|uur|uren|minuten|maanden|maand|jaar|keer|stuks|punten|mensen|weeks|days?|hours?|minutes|months?|years?|times|pieces|points|people|met(?:er|re)s?|[mck]?m|kg|k?W)\\b)';
const LABEL = {
  nl: new RegExp(`\\b(?:[Aa]ntwoord|[Oo]ptie)\\s+(?:[A-H]|[1-8](?!${UNIT}))(?![\\p{L}\\d])`, 'u'),
  en: new RegExp(`\\b(?:[Aa]nswer|[Oo]ption)\\s+(?:[A-H]|[1-8](?!${UNIT}))(?![\\p{L}\\d])`, 'u'),
};
function placeNamed(qn, lang) {
  const own = [qn.q, qn.text, ...[qn.options, qn.choices, qn.items].flatMap((x) => (Array.isArray(x) ? x : [])), ...(Array.isArray(qn.pairs) ? qn.pairs.flat() : [])].map(String).join(' \n ').toLowerCase();
  for (const re of [PLACE[lang], LABEL[lang]]) {
    for (const x of [qn.why, qn.hint]) {
      const m = re.exec(String(x || '').slice(0, 4000)); // an explanation is short; a runaway one costs no time
      if (!m || own.includes(m[0].toLowerCase())) continue;
      const digit = /\s([1-8])$/.exec(m[0]);
      if (digit && own.split(' \n ').some((o) => o.trim().startsWith(digit[1]))) continue; // "the answer 6": the value itself
      return m[0];
    }
  }
  return null;
}
// "Wat is de eerste stap" is a decision question, not a definition question.
const DECISION_STEM = /^(wat\s+is\s+(de|het|je|uw)\s+(eerste|beste|juiste|volgende|slimste|verstandigste|belangrijkste|grootste|eerste)\b|what\s+is\s+the\s+(first|best|right|next|smartest|most|biggest|main)\b)/i;
const NEGATION = /\b(niet|geen|nooit|not|no|never|without|zonder)\b/g;
const STOP = new Set(('de het een en of van in op te voor met door naar bij als dat die dit deze er je jij ze zij wij we ik is zijn was waren wordt worden kan kunnen moet moeten niet geen wel maar om uit aan over ook nog dan wat wie hoe waar waarom welke ' +
  'the a an and or of in on to for with by at as that this these those it you we they i is are was were be been can could must not no but from about also then what who how where why which ' +
  'meer minder alle alleen altijd nooit elke dient wordt heeft hebben hebt jouw uw hun haar onze').split(/\s+/));

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const tokens = (s) => norm(s).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
const content = (s, min = 4) => tokens(s).filter((w) => w.length >= min && !STOP.has(w) && !/^\d+$/.test(w));
const stem = (w) => (w.length > 5 ? w.replace(/(en|s|e|n)$/, '') : w); // crude: foutsoort ~ foutsoorten, schaal ~ schalen
const stems = (s, min = 4) => new Set(content(s, min).map(stem));
const wordCount = (s) => tokens(s).length;

export function hasAbsolute(text, lang = 'nl') {
  const t = ` ${tokens(text).join(' ')} `;
  return ABSOLUTE[lang].some((w) => t.includes(` ${norm(w)} `));
}

const finding = (rule, detail) => ({ rule, detail });

const textLen = (o) => String(o).length;

// What a kind offers to pick from, and which of it is right. mc and best have one `answer` (the runner-up
// `close` of best is a wrong option: picking it is not right); all has `answers`; a gap with a word bank
// takes the accepted words. A typed gap, order, match and num have nothing to pick a right one from.
function choiceSet(qn) {
  const isGap = qn.kind === 'gap';
  const options = isGap ? qn.choices : qn.options;
  if (!Array.isArray(options)) return null;
  const right = isGap ? qn.accept : Array.isArray(qn.answers) ? qn.answers : [qn.answer];
  const set = new Set(Array.isArray(right) ? right : []);
  return { options, keys: options.filter((o) => set.has(o)), wrong: options.filter((o) => !set.has(o)) };
}

// order and match are all right answers: the only thing a list of them can do wrong is say one thing twice,
// which leaves two places for it. Only the same text counts: steps and pairs are often opposites one short word
// apart ("before" and "after", "goes up" and "goes down"), which the word comparison of the options drops.
const sameText = (list) => {
  // not tokens: "+20 °C" and "−20 °C" differ; spacing and a full stop at the end do not make another text
  const key = (o) => String(o).trim().replace(/\s+/g, ' ').replace(/[.;]$/, '').toLowerCase();
  const twice = list.find((o, i) => list.findIndex((p) => key(p) === key(o)) < i);
  return twice === undefined ? null : finding('duplicate', `"${twice}" twice`);
};
function listsOf(qn) {
  if (Array.isArray(qn.items)) return [qn.items];
  if (Array.isArray(qn.pairs)) { const pairs = qn.pairs.filter(Array.isArray); return [pairs.map((p) => p[0]), pairs.map((p) => p[1])]; }
  return [];
}

// 4. duplicate or near-duplicate options
function duplicateIn(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      // same words in the same order and the same numbers; reorderings and number variants are legitimate distractors
      const oa = content(list[i], 3).map(stem);
      const ob = content(list[j], 3).map(stem);
      const a = new Set(oa);
      const b = new Set(ob);
      const shared = [...a].filter((w) => b.has(w)).length;
      const union = new Set([...a, ...b]).size;
      const digits = (o) => [...(String(o).match(/\d+(?:[.,]\d+)?/g) || []), ...(String(o).toLowerCase().match(/\b(één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien|elf|twaalf|twintig|honderd|duizend|half|one|two|three|four|five|six|seven|eight|nine|ten|twenty|hundred|thousand)\b/g) || [])].join(',');
      const negs = (o) => (norm(o).match(NEGATION) || []).length;
      // "vóór" and "na" are too short or too common to be content words, yet they turn an option round
      const moment = (o) => (String(o).normalize('NFC').toLowerCase().match(/(?<!\p{L})(vóór|na|before|after)(?!\p{L})/gu) || []).join();
      const sameOrder = oa.filter((w) => b.has(w)).join() === ob.filter((w) => a.has(w)).join();
      if (union >= 3 && shared / union >= 0.8 && sameOrder && digits(list[i]) === digits(list[j]) && negs(list[i]) === negs(list[j]) && moment(list[i]) === moment(list[j])) return finding('duplicate', `"${list[i]}" ~ "${list[j]}"`);
    }
  }
  return null;
}

// 2. one option far longer or shorter than the rest, or (several right answers) the right set as a whole
function lengthFinding({ options, keys, wrong }) {
  const sorted = options.map(textLen).sort((a, b) => b - a);
  const [first, second] = sorted;
  const [next, last] = sorted.slice(-2);
  if (first >= 30 && first > 1.8 * second) return finding('length', `longest option is ${(first / second).toFixed(1)}x the next`);
  if (sorted.length > 2 && last * 2.5 < next && next >= 20) return finding('length', `shortest option is ${(next / Math.max(1, last)).toFixed(1)}x shorter than the next`);
  if (keys.length < 2 || !wrong.length) return null;
  const k = keys.map(textLen);
  const w = wrong.map(textLen);
  if (Math.min(...k) >= 30 && Math.min(...k) > 1.8 * Math.max(...w)) return finding('length', `every right option is over 1.8x longer than every wrong one`);
  if (Math.min(...w) >= 20 && Math.max(...k) * 2.5 < Math.min(...w)) return finding('length', `every right option is over 2.5x shorter than every wrong one`);
  return null;
}

// qn: a question of any kind. ctx: { lang, tier, kind: 'pre'|'recall', topicText }
export function lintQuestion(qn, ctx = {}) {
  const lang = ctx.lang === 'en' ? 'en' : 'nl';
  const out = [];
  if (!qn) return out;
  const set = choiceSet(qn);
  // 9. an option named by its place. Before lintOk: a reason given for another rule does not cover this one.
  if (set || listsOf(qn).length) {
    const by = placeNamed(qn, lang);
    if (by) out.push(finding('byplace', `an option named by its place: "${by}"`));
  }
  if ('lintOk' in qn) return out;
  if (!set) {
    for (const list of listsOf(qn)) {
      const dup = sameText(list);
      if (dup) { out.push(dup); break; }
    }
    return out;
  }
  const { options: opts, keys, wrong } = set;
  const stemText = qn.text ? `${qn.q} ${qn.text}` : qn.q;

  // 1. absolute words in the distractors only
  if (!keys.some((k) => hasAbsolute(k, lang)) && wrong.some((o) => hasAbsolute(o, lang))) {
    const n = wrong.filter((o) => hasAbsolute(o, lang)).length;
    out.push(finding('absolute', `${n} wrong option(s) carry an absolute word, no right one does`));
  }

  const long = lengthFinding(set);
  if (long) out.push(long);

  // 3. an option with no content word that occurs in the lesson topic (likely off-topic)
  // not for a word bank: its other words are picked to be wrong words, not ideas from the lesson
  if (ctx.topicText && qn.kind !== 'gap') {
    const topic = stems(`${ctx.topicText} ${stemText}`, 3);
    const off = wrong.filter((o) => {
      const cw = content(o, 4);
      return cw.length >= 2 && !cw.some((w) => topic.has(stem(w)));
    });
    if (off.length) out.push(finding('offtopic', `shares no content word with the topic: "${off[0]}"`));
  }

  const dup = duplicateIn(opts);
  if (dup) out.push(dup);

  // 5. the right options repeat distinctive words of the question, no wrong one does. With several right
  // answers it takes all of them: then, and only then, "tick what repeats the question" gives the answer.
  const sq = stems(stemText, 5);
  const overlap = (o) => [...stems(o, 5)].filter((w) => sq.has(w)).length;
  const echoes = (o) => overlap(o) >= 2 || [...stems(o, 5)].some((w) => sq.has(w) && w.length >= 7);
  if (sq.size && keys.length && keys.every(echoes) && wrong.every((o) => overlap(o) === 0)) out.push(finding('echo', keys.length > 1 ? 'only the right options repeat words of the question' : 'only the key repeats words of the question'));

  // 6. an option nobody would say
  const nb = wrong.find((o) => NOBODY[lang].test(String(o).trim()));
  if (nb !== undefined) out.push(finding('nobody', `"${nb}"`));

  // 7 and 8: level 3-4 recall questions
  if (ctx.kind === 'recall' && ctx.tier >= 3 && qn.kind !== 'gap') {
    if (DEFINITION[lang].test(String(qn.q).trim()) && !DECISION_STEM.test(String(qn.q).trim())) out.push(finding('definition', 'definition-style question at level 3-4'));
    if (wordCount(qn.q) <= 10) out.push(finding('shortstem', `question text of ${wordCount(qn.q)} words at level 3-4`));
  }
  return out;
}

// A retiring module has no topics any more (perf id move), but its waiting lessons were written for their old
// place in them. The level of each, so the level rules keep judging them as before.
const RETIRING_TIERS = { 'pm.perform': {
  kpis: 1, tree: 2, kpicard: 3, strategymap: 4, smart: 1, targets: 2, hoshin: 3, deming: 4,
  dialogue: 1, gaming: 2, campbell: 3, coach: 4, board: 1, rhythm: 2, monthly: 3, signals: 4,
} };
export const retiringTier = (meta, id) => (meta.retiring === true ? (RETIRING_TIERS[meta.id] || {})[String(id).split('.')[2]] : undefined);

function tiersOf(meta) {
  const tiers = new Map();
  for (const t of Array.isArray(meta.topics) ? meta.topics : []) ((t && t.levels) || []).forEach((id, i) => { if (!tiers.has(id)) tiers.set(id, i + 1); });
  return tiers;
}

// One module in one language -> findings [{ module, lesson, id, lang, level, rule, q, detail }]
export function lintModule(moduleContent, meta, lang) {
  const tiers = tiersOf(meta);
  const out = [];
  for (const l of (moduleContent && moduleContent.lessons) || []) {
    const tier = tiers.get(l.id) ?? retiringTier(meta, l.id) ?? meta.level;
    const topicText = [l.title, ...(l.teach || []), l.example && l.example.text, l.said, ...(l.terms || []).flatMap((t) => [t.term, t.def])].filter(Boolean).join(' ');
    const groups = [['pre', 'p', l.pre || []], ['recall', 'r', l.recall || []], ['recall', 'c', l.practice || []]]; // practice (#c) is linted as recall
    for (const [kind, tag, list] of groups) {
      list.forEach((qn, i) => {
        for (const f of lintQuestion(qn, { lang, tier, kind, topicText })) out.push({ module: meta.id, lesson: l.id, id: `${l.id}#${tag}${i}`, lang, level: tier, q: qn.q, ...f });
      });
    }
  }
  return out;
}

// v18 T1: a test bank in one language, linted like recall questions at the item's own level.
// bank: the bank file's default export; lessons: the module's lessons in that language.
// Finding ids are the full question ids, <lessonId>#b<n>.
export function lintBank(bank, meta, lang, lessons = []) {
  const out = [];
  for (const it of (bank && bank.items) || []) {
    const l = lessons.find((x) => x.id === (it.source && it.source.lesson)) || {};
    const topicText = [l.title, ...(l.teach || []), l.example && l.example.text, l.said, ...(l.terms || []).flatMap((t) => [t.term, t.def])].filter(Boolean).join(' ');
    for (const f of lintQuestion(it, { lang, tier: it.level, kind: 'recall', topicText })) out.push({ module: meta.id, lesson: l.id, id: `${l.id}#${it.id}`, lang, level: it.level, q: it.q, ...f });
  }
  return out;
}

export async function lintAll(modules, loadModule, langs = ['nl', 'en']) {
  const out = [];
  for (const m of modules) for (const lang of langs) out.push(...lintModule(await loadModule(m.subject, m.id, lang), m, lang));
  return out;
}

// { [moduleId]: { [rule]: count } }, zero counts left out
export function countsOf(findings) {
  const c = {};
  for (const f of findings) { c[f.module] ??= {}; c[f.module][f.rule] = (c[f.module][f.rule] || 0) + 1; }
  return c;
}

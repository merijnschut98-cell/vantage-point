// Text-to-speech via speechSynthesis. say() resolves when speaking ends,
// or after a length-based timeout because some engines never fire onend.

export const voiceSupported = typeof window !== 'undefined' && !!window.speechSynthesis;

function pickVoice(lang) {
  const code = lang === 'nl' ? 'nl' : 'en';
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang.toLowerCase().startsWith(code) && v.localService)
    || voices.find((v) => v.lang.toLowerCase().startsWith(code));
}

// False when the phone has voices but none in this language. An empty list may still be loading, so it counts as yes.
export function canSay(lang) {
  return voiceSupported && (!window.speechSynthesis.getVoices().length || Boolean(pickVoice(lang)));
}

// Longest we wait for a line before moving on: at least 6 s, longer for long lines.
export const speakCapMs = (text) => Math.max(6000, 2000 + String(text || '').length * 90);

// Resolves 'spoken', 'failed' when the engine errors or ends at once (no voice), or 'unsure' when the time is over
// and the engine never said that it began.
// rate: 1 by default; a film played at 1.25× asks for 1.25.
export function say(text, lang, rate = 1) {
  if (!voiceSupported || !text) return Promise.resolve('failed');
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'nl' ? 'nl-NL' : 'en-US';
    u.rate = rate === 1.25 ? 1.25 : 1;
    const voice = pickVoice(lang);
    if (voice) u.voice = voice;
    let done = false;
    let began = false;
    const started = Date.now();
    const finish = (result) => { if (!done) { done = true; resolve(result); } };
    u.onstart = () => { began = true; };
    u.onend = () => finish(Date.now() - started < 300 ? 'failed' : 'spoken');
    u.onerror = () => finish('failed');
    setTimeout(() => finish(began ? 'spoken' : 'unsure'), speakCapMs(text) / u.rate);
    synth.speak(u);
  });
}

export function hush() {
  if (voiceSupported) window.speechSynthesis.cancel();
}

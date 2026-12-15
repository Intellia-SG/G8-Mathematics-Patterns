import { audioMap } from './audioMap.js';
import { toSpokenText } from './spokenText.js';

let currentAudio = null;
let currentQueue = null;
let proxyUnavailable = false;
let fallbackNotice = null;
const noticeListeners = new Set();
const sessionCache = new Map();
const inflight = new Map();

function setFallbackNotice(msg) {
  if (fallbackNotice === msg) return;
  fallbackNotice = msg;
  noticeListeners.forEach((cb) => {
    try {
      cb(fallbackNotice);
    } catch (e) {}
  });
}

export function subscribeAudioNotice(cb) {
  noticeListeners.add(cb);
  cb(fallbackNotice);
  return () => noticeListeners.delete(cb);
}

export const assetUrl = (p) => {
  const base = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
  return `${base}${String(p).replace(/^\//, '')}`;
};

export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'instruction' });

export function stopNarration() {
  currentQueue = null;
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
}

let audioCtx = null;
function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio() {
  getAudioContext();
}

export function playSFX(type = 'click') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(360, now + 0.06);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } else if (type === 'run') {
      [440, 587.33].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.09, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.15);
      });
    } else if (type === 'correct' || type === 'celebrate') {
      const notes = type === 'celebrate' ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.11, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.24);
      });
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(170, now + 0.16);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }
  } catch (e) {}
}

export const playClick = () => playSFX('click');
export const playChime = () => playSFX('correct');
export const playBuzz = () => playSFX('wrong');

export async function getAudioUrl(text, style = 'statement') {
  if (!text || typeof text !== 'string') return null;

  const spoken = toSpokenText(text);
  if (audioMap && (audioMap[text] || audioMap[spoken])) {
    return assetUrl(audioMap[text] || audioMap[spoken]);
  }
  if (proxyUnavailable) return null;

  const key = `${style}|${text}`;
  if (sessionCache.has(key)) return sessionCache.get(key);
  if (inflight.has(key)) return inflight.get(key);

  const proxyUrl = assetUrl('api/elevenlabs');

  const p = (async () => {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const res = await fetch(proxyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: spoken, style }),
        });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          sessionCache.set(key, url);
          return url;
        }
        if (res.status === 401 || res.status === 403 || res.status === 404 || res.status === 503) {
          proxyUnavailable = true;
          setFallbackNotice(
            'ElevenLabs voice key is not set yet — using built-in browser voice instead!'
          );
          return null;
        }
      } catch (e) {
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 250));
          continue;
        }
      }
    }
    return null;
  })().finally(() => {
    inflight.delete(key);
  });

  inflight.set(key, p);
  return p;
}

function playAudioClip(url, token) {
  return new Promise((resolve) => {
    if (currentQueue !== token) {
      resolve();
      return;
    }
    const audio = new Audio(url);
    currentAudio = audio;
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      resolve();
    };
    audio.onplay = () => {
      if (fallbackNotice && fallbackNotice.includes('allows Byte voice playback')) {
        setFallbackNotice(null);
      }
    };
    audio.play().catch((err) => {
      if (err?.name === 'NotAllowedError') {
        setFallbackNotice('Click any button or Listen icon once so your browser allows Byte voice playback.');
      }
      resolve();
    });
  });
}

function speakBrowserFallback(text, token) {
  return new Promise((resolve) => {
    if (currentQueue !== token || typeof window === 'undefined' || !window.speechSynthesis) {
      resolve();
      return;
    }
    setTimeout(() => {
      if (currentQueue !== token) {
        resolve();
        return;
      }
      try {
        const utter = new SpeechSynthesisUtterance(toSpokenText(text));
        const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        const preferred = voices.find((v) =>
          /alice|natural|aria|jenny|samantha|zira|google.*female|uk english female/i.test(v.name)
        );
        if (preferred) utter.voice = preferred;
        utter.rate = 0.98;
        utter.pitch = 1.06;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
      } catch (e) {
        resolve();
      }
    }, 50);
  });
}

export async function narrate(segments, enabled = true, { useBrowserFallback = true } = {}) {
  if (!enabled || !segments || !Array.isArray(segments) || segments.length === 0) {
    stopNarration();
    return;
  }
  stopNarration();
  const token = Symbol('queue');
  currentQueue = token;

  for (let i = 0; i < segments.length; i += 1) {
    if (currentQueue !== token) break;
    const seg = segments[i];
    if (!seg || !seg.text) continue;

    if (i + 1 < segments.length && segments[i + 1]?.text) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style).catch(() => {});
    }

    const url = await getAudioUrl(seg.text, seg.style);
    if (currentQueue !== token) break;
    if (url) {
      await playAudioClip(url, token);
    } else if (useBrowserFallback) {
      await speakBrowserFallback(seg.text, token);
    }
  }
}

import { say, ask, cheer, emphasize, think, celebrate, instruct, narrate } from './audio.js';

const STYLE_MAP = {
  happy: say,
  explaining: say,
  curious: ask,
  encouraging: cheer,
  thinking: think,
  celebration: celebrate,
  instruct,
  emphasize,
};

export function buildByteSegment(text, style = 'explaining') {
  const fn = STYLE_MAP[style] || say;
  return fn(text);
}

/**
 * Plays a single spoken line through the hybrid ElevenLabs + browser audio engine.
 */
export async function speakByteLine(text, style = 'explaining', enabled = true) {
  if (!enabled || !text) return;
  await narrate([buildByteSegment(text, style)], enabled);
}

export async function speakSegments(segments, enabled = true) {
  if (!enabled || !Array.isArray(segments) || segments.length === 0) return;
  await narrate(segments, enabled);
}

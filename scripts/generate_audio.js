import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';

dns.setDefaultResultOrder('ipv4first');

import { toSpokenText } from '../src/utils/spokenText.js';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';
import { WONDER_MYSTERIES, SIMULATE_TOOLS } from '../src/data/patternContent.js';
import { STORY_CHAPTERS } from '../src/data/storyChapters.js';
import { PRACTICE_GAMES, ARCHITECT_CHALLENGES } from '../src/data/practiceGames.js';

const EXTRA_PHRASES = [
  { text: 'Hey Pattern Detective! Ready to uncover number sequences, square numbers, shapes, and algebraic rules?', style: 'statement' },
  { text: 'Mathematics patterns power Pattern City! Look for steady steps, square layers, or a position rule like 3n + 2.', style: 'statement' },
  { text: 'Welcome to the Mathematics Pattern Arcade! Complete each mission in order to unlock all six games!', style: 'encouragement' },
  { text: 'Welcome to the Mathematics Pattern Arcade! Complete each game to unlock the next challenge!', style: 'encouragement' },
  { text: 'Look closely at how each number changes from left to right. Which number comes next?', style: 'question' },
  { text: 'Type the missing number that keeps this sequence balanced from start to finish!', style: 'thinking' },
  { text: 'Test position n = 1, 2, 3 in each formula and choose the exact algebraic rule for this sequence!', style: 'statement' },
  { text: 'Rotates 90° clockwise each step (repeats every 4 steps).', style: 'celebration' },
  { text: 'Repeats the 3-shape cycle: Triangle → Square → Pentagon.', style: 'celebration' },
  { text: 'Each stage adds 1 outer ring around the center (+1 each step).', style: 'celebration' },
  { text: 'Welcome to Phase 5 Reflect! Explore your stars, badges, and final pattern check!', style: 'celebration' },
  { text: 'Awesome work completing the Grade 8 Mathematics Patterns module!', style: 'celebration' },
];

export const PHRASES = [
  ...EXTRA_PHRASES,
  ...WONDER_MYSTERIES.flatMap((m) => [
    { text: `${m.title}. ${m.prompt}`, style: 'question' },
    ...(m.explanation ? [{ text: m.explanation, style: 'celebration' }] : []),
    ...(m.choices || []).filter((c) => c.correct).map((c) => ({ text: c.explanation, style: 'celebration' })),
  ]),
  ...STORY_CHAPTERS.flatMap((c) => [
    { text: `${c.title}. ${c.shortText}`, style: 'statement' },
    { text: c.miniChallenge.successMsg, style: 'celebration' },
  ]),
  ...SIMULATE_TOOLS.map((t) => ({ text: t.voiceIntro, style: 'statement' })),
  ...ARCHITECT_CHALLENGES.map((a) => ({ text: a.prompt, style: 'encouragement' })),
  ...PRACTICE_GAMES.flatMap((g) =>
    [0, 1, 2, 3].map((stars) => ({
      text: `Way to go! You completed ${g.title} and earned ${stars} stars!`,
      style: 'celebration',
    }))
  ),
];

const OUT_DIR = 'public/assets/audio';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 56).replace(/_+$/, '');

function loadDotEnvIfPresent() {
  if (fs.existsSync('.env')) {
    const lines = fs.readFileSync('.env', 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq > 0) {
        const key = trimmed.slice(0, eq).trim();
        const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
        if (key && val) process.env[key] = val;
      }
    }
  }
}

async function main() {
  loadDotEnvIfPresent();
  const API_KEY = (process.env.ELEVENLABS_API_KEY || '').trim();
  if (!API_KEY) {
    console.error('ELEVENLABS_API_KEY is not set in .env.');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const map = {};
  const seen = new Set();
  let idx = 0;

  for (const { text, style } of PHRASES) {
    if (!text || seen.has(text)) continue;
    seen.add(text);
    const file = `alice_${slug(text)}_${idx}.mp3`;
    const out = path.join(OUT_DIR, file);
    idx += 1;

    if (!fs.existsSync(out)) {
      let res = null;
      for (let attempt = 0; attempt < 3; attempt += 1) {
        try {
          res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
            method: 'POST',
            signal: AbortSignal.timeout(25000),
            headers: {
              'xi-api-key': API_KEY,
              'Content-Type': 'application/json',
              Accept: 'audio/mpeg',
            },
            body: JSON.stringify({
              text: toSpokenText(text),
              model_id: MODEL_ID,
              voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
            }),
          });
          if (res.ok) break;
          const errText = await res.text().catch(() => '');
          console.warn(`Attempt ${attempt + 1} failed (${res.status}): ${errText}`);
        } catch (err) {
          if (attempt === 2) throw err;
        }
        await new Promise((r) => setTimeout(r, 900));
      }
      if (!res || !res.ok) {
        console.warn(`Stopping early (${res?.status || 'network'}) at clip #${idx}: ${text}`);
        break;
      }
      fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
      await new Promise((r) => setTimeout(r, 350));
    }
    if (fs.existsSync(out)) {
      map[text] = `assets/audio/${file}`;
    }
  }

  fs.writeFileSync(
    'src/utils/audioMap.js',
    `// AUTO-GENERATED by scripts/generate_audio.js (Alice Voice ID: ${VOICE_ID})\nexport const audioMap = ${JSON.stringify(map, null, 2)};\n`
  );
  console.log(`Generated ${Object.keys(map).length} Alice MP3 files and updated src/utils/audioMap.js!`);
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('generate_audio.js')) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

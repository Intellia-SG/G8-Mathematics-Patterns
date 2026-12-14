import fs from 'fs';
import path from 'path';
import { STORY_CHAPTERS } from '../src/data/storyChapters.js';

const audioDir = path.resolve(process.cwd(), 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });

const key = process.env.ELEVENLABS_API_KEY;
if (!key) {
  console.log('ELEVENLABS_API_KEY not set in environment; skipping remote audio generation (app uses hybrid SpeechSynthesis + runtime proxy fallback).');
  process.exit(0);
}

console.log(`Ready to generate ${STORY_CHAPTERS.length} chapter clips into ${audioDir} when ELEVENLABS_API_KEY is supplied.`);

import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { JOURNEY_PHASES, SIMULATE_TOOLS, WONDER_MYSTERIES, REFLECT_CHECK_QUESTIONS, THINK_ABOUT_IT_PROMPTS } from '../src/data/patternContent.js';
import { STORY_CHAPTERS } from '../src/data/storyChapters.js';
import { PRACTICE_GAMES } from '../src/data/practiceGames.js';
import { BADGES } from '../src/data/badges.js';

const root = process.cwd();

const requiredFiles = [
  'src/App.jsx',
  'src/index.css',
  'src/components/layout/JourneyBar.jsx',
  'src/components/layout/RuleWorkbenchModal.jsx',
  'src/components/phases/WonderPhase.jsx',
  'src/components/phases/StoryPhase.jsx',
  'src/components/phases/SimulatePhase.jsx',
  'src/components/phases/PracticePhase.jsx',
  'src/components/phases/ReflectPhase.jsx',
  'src/components/activities/NextTermGame.jsx',
  'src/components/activities/MissingNumberGame.jsx',
  'src/components/activities/ShapeDetectiveGame.jsx',
  'src/components/activities/RuleFinderGame.jsx',
  'src/components/activities/PatternTableGame.jsx',
  'src/components/activities/UltimateArchitectGame.jsx',
  'src/utils/mathPatterns.js',
  'api/elevenlabs.js',
];

for (const rel of requiredFiles) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full), `Missing required file: ${rel}`);
}

assert.strictEqual(JOURNEY_PHASES.length, 5, 'Expected exactly 5 phases: Wonder, Story, Simulate, Practice, Reflect');
assert.strictEqual(WONDER_MYSTERIES.length, 5, 'Expected 5 Wonder math pattern mysteries');
assert.strictEqual(STORY_CHAPTERS.length, 5, 'Expected 5 Pattern City story chapters');
assert.strictEqual(SIMULATE_TOOLS.length, 5, 'Expected 5 Interactive Math Pattern Lab tools');
assert.strictEqual(PRACTICE_GAMES.length, 6, 'Expected 6 Mathematics Pattern games');
assert.strictEqual(REFLECT_CHECK_QUESTIONS.length, 4, 'Expected 4 Reflect check questions');
assert.strictEqual(THINK_ABOUT_IT_PROMPTS.length, 2, 'Expected 2 Think About It prompts');
assert.strictEqual(BADGES.length, 8, 'Expected 8 Mathematics Pattern Badges');

console.log('Parity check passed: All 5 Mathematics Pattern phases, 5 Simulate tools, 6 Practice games, and Reflect prompts present.');

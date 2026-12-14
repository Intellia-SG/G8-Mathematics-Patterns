import assert from 'assert';
import fs from 'fs';
import path from 'path';
import {
  generateArithmeticSequence,
  generateSquareNumbers,
  generateTriangularNumbers,
  evaluateRuleById,
  getGrowingShapeCount,
} from '../src/utils/mathPatterns.js';
import { calculateStars, getMasteryRank, createInitialProgressState } from '../src/utils/scoring.js';
import { evaluateBadges } from '../src/utils/badgeEngine.js';
import { buildByteSegment } from '../src/utils/narration.js';
import { toSpokenText } from '../src/utils/spokenText.js';

// 1. Arithmetic sequence generation (increasing & decreasing)
assert.deepStrictEqual(generateArithmeticSequence(3, 3, 5), [3, 6, 9, 12, 15]);
assert.deepStrictEqual(generateArithmeticSequence(2, 3, 5), [2, 5, 8, 11, 14]);
assert.deepStrictEqual(generateArithmeticSequence(50, -7, 5), [50, 43, 36, 29, 22]);

// 2. Square & Triangular numbers
assert.deepStrictEqual(generateSquareNumbers(5), [1, 4, 9, 16, 25]);
assert.deepStrictEqual(generateTriangularNumbers(5), [1, 3, 6, 10, 15]);

// 3. Algebraic nth-term evaluation
assert.strictEqual(evaluateRuleById('3n+2', 10), 32);
assert.strictEqual(evaluateRuleById('2n+1', 6), 13);
assert.strictEqual(evaluateRuleById('4n-1', 3), 11);
assert.strictEqual(evaluateRuleById('n2', 7), 49);
assert.strictEqual(evaluateRuleById('tri', 5), 15);

// 4. Growing shape object counts
assert.strictEqual(getGrowingShapeCount('l-shape', 4), 7);
assert.strictEqual(getGrowingShapeCount('plus-cross', 4), 13);
assert.strictEqual(getGrowingShapeCount('border-frame', 4), 12);

// 5. Scoring, phases & badges
const initial = createInitialProgressState();
assert.strictEqual(initial.currentPhase, 'home');
assert.strictEqual(calculateStars(3, 3), 3);
assert.strictEqual(calculateStars(2, 3), 2);
const rank = getMasteryRank(500, 16);
assert.strictEqual(rank.title, 'Grand Pattern Architect');

const badgeRes = evaluateBadges({
  ...initial,
  wonderSolved: ['1', '2', '3', '4', '5'],
  storyCompleted: true,
});
assert(badgeRes.updatedBadges.includes('curious-detective'));
assert(badgeRes.updatedBadges.includes('city-restorer'));

// 6. Audio helper checks
assert.deepStrictEqual(buildByteSegment('Great pattern!', 'celebration'), {
  text: 'Great pattern!',
  style: 'celebration',
});
assert.strictEqual(toSpokenText('Check 3n + 2 and n²'), 'Check 3 n plus 2 and n squared');

// 7. Scan src/ ensuring NO Python syntax/editor residue remains & NO unsafe execution / VITE_ELEVENLABS
function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else out.push(full);
  }
  return out;
}

for (const file of walk(path.join(process.cwd(), 'src'))) {
  const content = fs.readFileSync(file, 'utf8');
  assert(!/\bfor\s+i\s+in\s+range\b/.test(content), `Unexpected Python loop reference in ${file}`);
  assert(!/pythonPatternSimulator/i.test(content), `Unexpected Python simulator import in ${file}`);
  assert(!/\beval\s*\(/.test(content), `Forbidden dynamic execution in ${file}`);
  assert(!/VITE_ELEVENLABS/.test(content), `Forbidden VITE_ELEVENLABS env var in ${file}`);
}

console.log('All Grade 8 Mathematics Pattern tests passed cleanly!');

/**
 * Core Grade 8 Mathematics Pattern calculations & sequence generators.
 */

export function generateArithmeticSequence(start = 2, diff = 3, count = 7) {
  const safeCount = Math.max(1, Math.min(20, Number(count) || 7));
  const a = Number(start) || 0;
  const d = Number(diff) || 0;
  return Array.from({ length: safeCount }, (_, idx) => a + idx * d);
}

export function generateSquareNumbers(count = 6) {
  const safeCount = Math.max(1, Math.min(12, Number(count) || 6));
  return Array.from({ length: safeCount }, (_, idx) => (idx + 1) * (idx + 1));
}

export function generateTriangularNumbers(count = 6) {
  const safeCount = Math.max(1, Math.min(12, Number(count) || 6));
  return Array.from({ length: safeCount }, (_, idx) => ((idx + 1) * (idx + 2)) / 2);
}

export const RULE_PRESETS = [
  {
    id: '2n+1',
    label: '2n + 1',
    description: 'Multiply position n by 2, then add 1 (Odd numbers starting at 3)',
    evaluate: (n) => 2 * n + 1,
    stepsText: (n) => `2(${n}) + 1 = ${2 * n} + 1 = ${2 * n + 1}`,
  },
  {
    id: '3n+2',
    label: '3n + 2',
    description: 'Multiply position n by 3, then add 2 (+3 each step, starts at 5)',
    evaluate: (n) => 3 * n + 2,
    stepsText: (n) => `3(${n}) + 2 = ${3 * n} + 2 = ${3 * n + 2}`,
  },
  {
    id: '4n-1',
    label: '4n - 1',
    description: 'Multiply position n by 4, then subtract 1 (+4 each step, starts at 3)',
    evaluate: (n) => 4 * n - 1,
    stepsText: (n) => `4(${n}) - 1 = ${4 * n} - 1 = ${4 * n - 1}`,
  },
  {
    id: '5n',
    label: '5n',
    description: 'Multiply position n by 5 (Multiples of 5)',
    evaluate: (n) => 5 * n,
    stepsText: (n) => `5(${n}) = ${5 * n}`,
  },
  {
    id: 'n2',
    label: 'n²',
    description: 'Square the position n (n × n)',
    evaluate: (n) => n * n,
    stepsText: (n) => `${n} × ${n} = ${n * n}`,
  },
  {
    id: 'tri',
    label: 'n(n + 1) / 2',
    description: 'Triangular number at stage n (sum 1 + 2 + ... + n)',
    evaluate: (n) => (n * (n + 1)) / 2,
    stepsText: (n) => `${n} × ${n + 1} / 2 = ${(n * (n + 1)) / 2}`,
  },
];

export function evaluateRuleById(ruleId, n) {
  const safeN = Math.max(1, Math.min(100, Number(n) || 1));
  const rule = RULE_PRESETS.find((r) => r.id === ruleId) || RULE_PRESETS[0];
  return rule.evaluate(safeN);
}

export function getGrowingShapeCount(shapeType, stage) {
  const n = Math.max(1, Math.min(10, Number(stage) || 1));
  if (shapeType === 'l-shape') return 2 * n - 1;       // 1, 3, 5, 7, ...
  if (shapeType === 'plus-cross') return 4 * (n - 1) + 1; // 1, 5, 9, 13, ...
  if (shapeType === 'border-frame') return n === 1 ? 1 : 4 * (n - 1); // 1, 4, 8, 12, ...
  if (shapeType === 'triangle-dots') return (n * (n + 1)) / 2; // 1, 3, 6, 10, ...
  return n * n;
}

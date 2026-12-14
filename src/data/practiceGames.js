/**
 * Six distinct, progressively challenging Grade 8 Mathematics Pattern games.
 */

export const PRACTICE_GAMES = [
  {
    id: 'next-term',
    num: 1,
    title: 'Next Term Challenge',
    subtitle: 'Find the next number in increasing, decreasing & square patterns',
    icon: '➡️',
    difficulty: 'Level 1 · Sequences',
    color: '#38bdf8',
  },
  {
    id: 'missing-number',
    num: 2,
    title: 'Missing Number Mystery',
    subtitle: 'Crack missing terms hidden inside number trains',
    icon: '🕵️',
    difficulty: 'Level 2 · Deduction',
    color: '#a78bfa',
  },
  {
    id: 'shape-detective',
    num: 3,
    title: 'Shape Pattern Detective',
    subtitle: 'Predict the next visual dot, tile & geometric rotation stage',
    icon: '🔷',
    difficulty: 'Level 3 · Visual Math',
    color: '#34d399',
  },
  {
    id: 'rule-finder',
    num: 4,
    title: 'Rule Finder',
    subtitle: 'Match number sequences with algebraic rules like 3n + 2',
    icon: '⚖️',
    difficulty: 'Level 4 · Algebra Rules',
    color: '#fbbf24',
  },
  {
    id: 'pattern-table',
    num: 5,
    title: 'Pattern Table Challenge',
    subtitle: 'Complete position n vs value tables accurately',
    icon: '📊',
    difficulty: 'Level 5 · Position-to-Term',
    color: '#f472b6',
  },
  {
    id: 'ultimate-architect',
    num: 6,
    title: 'Ultimate Pattern Architect',
    subtitle: 'Solve multi-stage patterns & build custom arithmetic rules!',
    icon: '🏛️',
    difficulty: 'Level 6 · Synthesis',
    color: '#f59e0b',
  },
];

export const NEXT_TERM_ROUNDS = [
  {
    id: 'nt-1',
    title: 'Round 1: Increasing Steps',
    sequence: [7, 12, 17, 22],
    hint: 'Subtract consecutive terms: 12 - 7 = +5. Add 5 to 22.',
    options: ['25', '27', '28'],
    correct: '27',
    explanation: 'Common difference is +5, so 22 + 5 = 27.',
  },
  {
    id: 'nt-2',
    title: 'Round 2: Decreasing Countdown',
    sequence: [50, 43, 36, 29],
    hint: 'Each step goes DOWN: 43 - 50 = -7. Subtract 7 from 29.',
    options: ['21', '22', '23'],
    correct: '22',
    explanation: 'Subtracting 7 each step: 29 - 7 = 22.',
  },
  {
    id: 'nt-3',
    title: 'Round 3: Doubling Growth',
    sequence: [3, 6, 12, 24],
    hint: 'Each number is multiplied by 2 (×2). What is 24 × 2?',
    options: ['36', '42', '48'],
    correct: '48',
    explanation: 'Multiplying by 2 each step: 24 × 2 = 48.',
  },
  {
    id: 'nt-4',
    title: 'Round 4: Square Number Sequence',
    sequence: [4, 9, 16, 25],
    hint: '2², 3², 4², 5² — what is 6²?',
    options: ['30', '35', '36'],
    correct: '36',
    explanation: '6 × 6 = 36 (the next square number!).',
  },
];

export const MISSING_NUMBER_ROUNDS = [
  {
    id: 'mn-1',
    title: 'Case 1: Steady Climb',
    terms: ['4', '10', '?', '22', '28'],
    hint: 'Look at 10 - 4 = +6 and 28 - 22 = +6.',
    answer: '16',
    explanation: 'Adding +6 every step: 10 + 6 = 16, and 16 + 6 = 22.',
  },
  {
    id: 'mn-2',
    title: 'Case 2: Reverse Drop',
    terms: ['45', '?', '31', '24', '17'],
    hint: 'Look at 31 → 24 → 17: each step subtracts 7.',
    answer: '38',
    explanation: '45 - 7 = 38, and 38 - 7 = 31.',
  },
  {
    id: 'mn-3',
    title: 'Case 3: Triangular Steps',
    terms: ['1', '3', '6', '?', '15'],
    hint: 'Differences increase: +2, +3, +4, +5!',
    answer: '10',
    explanation: '6 + 4 = 10, and 10 + 5 = 15 (the 4th triangular number!).',
  },
];

export const SHAPE_DETECTIVE_ROUNDS = [
  {
    id: 'sd-1',
    title: 'Shape 1: Growing L-Shapes',
    prompt: 'Stage 1 = 1 tile, Stage 2 = 3 tiles, Stage 3 = 5 tiles. Choose the Stage 4 tile count & L-shape!',
    stages: [
      { stage: 1, kind: 'l', count: 1 },
      { stage: 2, kind: 'l', count: 3 },
      { stage: 3, kind: 'l', count: 5 },
    ],
    hint: 'Each L-shape adds 2 tiles (1 on top, 1 on right): 1, 3, 5, ...',
    options: [
      { id: 'o1', label: '6 tiles (3×2 block)', count: 6, correct: false },
      { id: 'o2', label: '7 tiles (L-shape: 4 tall, 4 wide)', count: 7, correct: true },
      { id: 'o3', label: '8 tiles (L-shape: 5 tall, 4 wide)', count: 8, correct: false },
    ],
    explanation: 'Rule 2n - 1: at Stage 4, 2(4) - 1 = 7 tiles!',
  },
  {
    id: 'sd-2',
    title: 'Shape 2: Repeating Polygon Rotation',
    prompt: 'Notice the clockwise rotation: Arrow Up (↑) → Right (→) → Down (↓) → Left (←) → Up (↑). What is Stage 7?',
    cycle: ['↑', '→', '↓', '←'],
    hint: 'Stage 5 is ↑, Stage 6 is →. What comes at Stage 7?',
    options: [
      { id: 'o1', label: '↓ (Pointing Down)', correct: true },
      { id: 'o2', label: '← (Pointing Left)', correct: false },
      { id: 'o3', label: '↑ (Pointing Up)', correct: false },
    ],
    explanation: 'Repeating cycle of 4: 5=↑, 6=→, 7=↓!',
  },
  {
    id: 'sd-3',
    title: 'Shape 3: Plus Cross Growth',
    prompt: 'Stage 1 = 1 center dot. Stage 2 adds 4 outer arms (total 5). Stage 3 has 9 dots. How many dots in Stage 4?',
    stages: [
      { stage: 1, kind: 'cross', count: 1 },
      { stage: 2, kind: 'cross', count: 5 },
      { stage: 3, kind: 'cross', count: 9 },
    ],
    hint: 'Every new stage adds 1 dot to each of the 4 arms (+4 total)!',
    options: [
      { id: 'o1', label: '12 dots', correct: false },
      { id: 'o2', label: '13 dots', correct: true },
      { id: 'o3', label: '16 dots', correct: false },
    ],
    explanation: 'Rule 4n - 3: 9 + 4 = 13 dots!',
  },
];

export const RULE_FINDER_ROUNDS = [
  {
    id: 'rf-1',
    title: 'Sequence A: 3, 5, 7, 9, 11, ...',
    sequenceText: '3, 5, 7, 9, 11',
    hint: 'Difference is +2, and for n = 1 the value is 3 (2×1 + 1).',
    options: [
      { id: 'r1', label: '2n + 1', correct: true, reason: 'For n=1: 2(1)+1 = 3; n=2: 2(2)+1 = 5; matches every term!' },
      { id: 'r2', label: '3n', correct: false, reason: '3n produces 3, 6, 9, 12, which jumps by +3 instead of +2.' },
      { id: 'r3', label: 'n + 2', correct: false, reason: 'n + 2 gives 3, 4, 5, 6 (+1 jump, not +2).' },
    ],
  },
  {
    id: 'rf-2',
    title: 'Sequence B: 5, 8, 11, 14, 17, ...',
    sequenceText: '5, 8, 11, 14, 17',
    hint: 'Difference is +3, so try 3n plus an adjustment to hit 5 at n = 1.',
    options: [
      { id: 'r1', label: '3n - 2', correct: false, reason: 'At n=1, 3(1) - 2 = 1, not 5.' },
      { id: 'r2', label: '3n + 2', correct: true, reason: 'Spot on! 3(1)+2 = 5, 3(2)+2 = 8, 3(3)+2 = 11!' },
      { id: 'r3', label: '5n', correct: false, reason: '5n gives 5, 10, 15, 20 (+5 jump).' },
    ],
  },
  {
    id: 'rf-3',
    title: 'Sequence C: 1, 4, 9, 16, 25, ...',
    sequenceText: '1, 4, 9, 16, 25',
    hint: 'Compare each position n with its value: 1→1, 2→4, 3→9, 4→16.',
    options: [
      { id: 'r1', label: '2n', correct: false, reason: '2n gives 2, 4, 6, 8.' },
      { id: 'r2', label: 'n²', correct: true, reason: 'Yes! Square numbers equal n × n = n²!' },
      { id: 'r3', label: '3n - 2', correct: false, reason: '3n - 2 gives 1, 4, 7, 10.' },
    ],
  },
];

export const PATTERN_TABLE_ROUNDS = [
  {
    id: 'pt-1',
    title: 'Table 1: Rule = 4n + 1',
    ruleLabel: '4n + 1',
    rows: [
      { n: 1, value: 5, editable: false },
      { n: 2, value: 9, editable: false },
      { n: 3, value: null, expected: 13, editable: true },
      { n: 5, value: null, expected: 21, editable: true },
    ],
    hint: 'Plug n = 3 and n = 5 into 4n + 1: 4(3) + 1 = ? and 4(5) + 1 = ?.',
  },
  {
    id: 'pt-2',
    title: 'Table 2: Square Rule = n² + 1',
    ruleLabel: 'n² + 1',
    rows: [
      { n: 1, value: 2, editable: false },
      { n: 2, value: 5, editable: false },
      { n: 4, value: null, expected: 17, editable: true },
      { n: 6, value: null, expected: 37, editable: true },
    ],
    hint: 'Square n first, then add 1: 4² + 1 = 16 + 1, and 6² + 1 = 36 + 1.',
  },
];

export const ARCHITECT_CHALLENGES = [
  {
    id: 'ua-1',
    type: 'predict-far',
    title: 'Challenge 1: Far-Term Prediction',
    prompt: 'A pattern of square tables seats people around it: 1 table seats 6, 2 tables seat 10, 3 tables seat 14 (Rule: 4n + 2). How many people can 12 tables seat?',
    hint: 'Substitute n = 12 directly into 4n + 2!',
    options: ['48', '50', '54'],
    correct: '50',
    explanation: '4(12) + 2 = 48 + 2 = 50 seats!',
  },
  {
    id: 'ua-2',
    type: 'custom-builder',
    title: 'Challenge 2: Design Your Own Arithmetic Sequence!',
    prompt: 'Configure Start Term (a) and Common Difference (d) so your 5-term sequence begins at 6 and reaches 26 on the 5th term!',
    targetSequence: [6, 11, 16, 21, 26],
    hint: 'Start a = 6. How much must you add 4 times to climb from 6 to 26? (26 - 6) ÷ 4 = 5!',
  },
  {
    id: 'ua-3',
    type: 'synthesis',
    title: 'Challenge 3: Square + Triangle Sum Surprise!',
    prompt: 'Look at consecutive Triangular Numbers: 1 + 3 = 4, 3 + 6 = 9, 6 + 10 = 16! What Square Number do you get when adding the 4th and 5th Triangular Numbers (10 + 15)?',
    hint: 'Simply add 10 + 15 — notice what square number it equals!',
    options: ['25 (5²)', '20 (4×5)', '36 (6²)'],
    correct: '25 (5²)',
    explanation: 'Amazing math symmetry: two consecutive triangular numbers ALWAYS sum to a square number: 10 + 15 = 25 = 5²!',
  },
];

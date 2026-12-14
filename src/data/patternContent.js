/**
 * Grade 8 Mathematics: Patterns — Complete lesson datasets for Wonder, Simulate, and Reflect.
 */

export const MODULE_META = {
  platform: 'Intellia360',
  grade: 'Grade 8',
  subject: 'Mathematics',
  topic: 'Patterns',
  title: 'PatternCraft: Grade 8 Mathematics · Patterns',
  subtitle: 'Explore arithmetic sequences, square & triangular numbers, geometric shapes, and nth-term algebraic rules!',
};

export const JOURNEY_PHASES = [
  { id: 'wonder', num: '01', label: 'Wonder', emoji: '🔍' },
  { id: 'story', num: '02', label: 'Story', emoji: '🏙️' },
  { id: 'simulate', num: '03', label: 'Simulate', emoji: '🧪' },
  { id: 'practice', num: '04', label: 'Practice', emoji: '🎮' },
  { id: 'reflect', num: '05', label: 'Reflect', emoji: '🏆' },
];

export const WONDER_MYSTERIES = [
  {
    id: 'w-next-add',
    type: 'next-term',
    badge: 'Mystery 1 of 5 · Constant Jump',
    title: 'Predict the Next Number!',
    prompt: 'Look at how this sequence climbs step by step: 3, 6, 9, 12, ?. What comes next?',
    hint: 'Find the jump between consecutive numbers: 6 - 3 = +3, 9 - 6 = +3. Add 3 to 12!',
    sequence: ['3', '6', '9', '12', '?'],
    choices: [
      { id: 'a', label: '14', explanation: '12 + 2 = 14, but each step jumps by +3!' },
      { id: 'b', label: '15', correct: true, explanation: 'Spot on! Every step adds +3, so 12 + 3 = 15 (these are multiples of 3!).' },
      { id: 'c', label: '18', explanation: '18 skips a term—check 12 + 3.' },
    ],
    formulaReveal: 'Arithmetic Rule: Start at 3 and add +3 each time (Rule: 3n).',
  },
  {
    id: 'w-missing-shift',
    type: 'missing-term',
    badge: 'Mystery 2 of 5 · Shifted Sequence',
    title: 'Crack the Missing Clue!',
    prompt: 'Notice the sequence 2, 5, ?, 11, 14. Which number completes this steady jump?',
    hint: 'Check 5 - 2 = +3 and 14 - 11 = +3. What is 5 + 3?',
    sequence: ['2', '5', '?', '11', '14'],
    choices: [
      { id: 'a', label: '7', explanation: '5 + 2 = 7, which would leave a +4 gap to 11. Keep the jump steady!' },
      { id: 'b', label: '8', correct: true, explanation: 'Yes! Adding +3 at every step gives 2, 5, 8, 11, 14!' },
      { id: 'c', label: '9', explanation: 'If the missing number were 9, the jump from 5 would be +4 instead of +3.' },
    ],
    formulaReveal: 'Position Rule: 3n - 1 (At position n = 3, 3(3) - 1 = 8!).',
  },
  {
    id: 'w-odd-one-out',
    type: 'odd-one-out',
    badge: 'Mystery 3 of 5 · Spot the Impostor',
    title: 'Spot the Odd Number Out!',
    prompt: 'One number in 4, 8, 12, 15, 20 broke the pattern rule! Click the number that does NOT belong.',
    hint: 'Most numbers increase by +4 (multiples of 4). Which number is NOT a multiple of 4?',
    sequence: ['4', '8', '12', '15', '20'],
    oddValue: '15',
    explanation: 'Every term should be a multiple of 4 (+4 jump): 4, 8, 12, 16, 20. So 15 is the impostor!',
    formulaReveal: 'Rule Check: 12 + 4 = 16, not 15! Steady rules help us debug data instantly.',
  },
  {
    id: 'w-squares-doubling',
    type: 'squares-mystery',
    badge: 'Mystery 4 of 5 · Square Numbers',
    title: 'Secret of Growing Squares!',
    prompt: 'Look at 1, 4, 9, 16, ? — notice the gaps grow (+3, +5, +7)! Which number comes next?',
    hint: '1 = 1×1, 4 = 2×2, 9 = 3×3, 16 = 4×4. Or add the next odd number (+9) to 16!',
    sequence: ['1', '4', '9', '16', '?'],
    dotGridSide: 4,
    choices: [
      { id: 'a', label: '24', explanation: 'Close! Check 5 × 5 or 16 + 9.' },
      { id: 'b', label: '25', correct: true, explanation: 'Brilliant! 5 × 5 = 25 (and 16 + 9 = 25). Square numbers grow by odd steps!' },
      { id: 'c', label: '32', explanation: '32 would double 16, whereas 1, 4, 9, 16 are square numbers n²!' },
    ],
    formulaReveal: 'Square Pattern: Term n = n² (1², 2², 3², 4², 5² = 25).',
  },
  {
    id: 'w-dots-geometric',
    type: 'growing-dots',
    badge: 'Mystery 5 of 5 · Geometric & Dot Growth',
    title: 'Predict Stage 4 of the Dot Pattern!',
    prompt: 'Watch the doubling pattern 2, 4, 8, 16, ? AND the growing dot stages (1, 3, 6, ?). What is the 4th triangular dot total?',
    hint: 'Stage 1 = 1 dot. Stage 2 adds +2 (3). Stage 3 adds +3 (6). Stage 4 adds +4!',
    triStages: [1, 3, 6],
    choices: [
      { id: 'a', label: '9 dots', explanation: '9 is a square (3×3), whereas adding +4 to 6 dots gives the 4th triangle.' },
      { id: 'b', label: '10 dots', correct: true, explanation: 'Yes! 1 + 2 + 3 + 4 = 10 dots (the 4th Triangular Number!). Meanwhile 2, 4, 8, 16 doubles to 32!' },
      { id: 'c', label: '12 dots', explanation: 'Adding +4 to 6 gives 10, not 12.' },
    ],
    formulaReveal: 'Triangular Growth: Stage n adds n dots to the bottom row (1, 3, 6, 10, 15...).',
  },
];

export const SIMULATE_TOOLS = [
  {
    id: 'sequence-explorer',
    title: 'Number Sequence Explorer',
    icon: '🔢',
    subtitle: 'Arithmetic jumps & common differences',
    voiceIntro: 'Welcome to the Number Sequence Explorer! Pick a starting number and common difference to watch the arithmetic jumps appear.',
  },
  {
    id: 'growing-shapes',
    title: 'Growing Shape Builder',
    icon: '🟦',
    subtitle: 'Visual dot, tile & block stages 1 to 6',
    voiceIntro: 'Explore Growing Shapes! Step through stages 1 to 6 to count tiles and uncover how each geometric figure expands.',
  },
  {
    id: 'square-triangular',
    title: 'Square & Triangular Lab',
    icon: '🔺',
    subtitle: 'Visual layers of 1, 4, 9, 16, 25 & 1, 3, 6, 10, 15',
    voiceIntro: 'In the Square and Triangular Lab, watch how adding a new layer builds square numbers and triangular numbers!',
  },
  {
    id: 'rule-machine',
    title: 'Pattern Rule Machine',
    icon: '⚙️',
    subtitle: 'Plug position n into 2n + 1, 3n + 2, n²',
    voiceIntro: 'Step inside the Pattern Rule Machine! Enter any position n to compute its exact value using an algebraic pattern rule.',
  },
  {
    id: 'geometric-explorer',
    title: 'Geometric Pattern Explorer',
    icon: '💠',
    subtitle: 'Repeating shapes, rotations & color sequences',
    voiceIntro: 'Discover repeating rotations, alternating polygons, and growing geometric rings—and predict the next stage!',
  },
];

export const REFLECT_CHECK_QUESTIONS = [
  {
    id: 'mq1',
    question: 'What is the 7th term of the arithmetic sequence 4, 9, 14, 19, ...?',
    options: ['29', '34', '39'],
    correctIndex: 1,
    explanation: 'The sequence starts at 4 and adds +5 each time (Rule: 5n - 1). At n = 7: 5(7) - 1 = 34.',
  },
  {
    id: 'mq2',
    question: 'Which rule describes the sequence 5, 8, 11, 14, 17, ... for position n?',
    options: ['3n + 2', '2n + 3', '5n'],
    correctIndex: 0,
    explanation: 'Common difference is +3, so start with 3n. When n = 1, 3(1) + 2 = 5. Every term matches 3n + 2!',
  },
  {
    id: 'mq3',
    question: 'Which list shows the first five Triangular Numbers?',
    options: ['1, 4, 9, 16, 25', '1, 3, 6, 10, 15', '2, 4, 8, 16, 32'],
    correctIndex: 1,
    explanation: 'Triangular numbers add consecutive counting steps (+2, +3, +4, +5): 1, 3, 6, 10, 15.',
  },
  {
    id: 'mq4',
    question: 'If a geometric pattern repeats every 4 rotations (Up → Right → Down → Left), what is the 10th rotation?',
    options: ['Up', 'Right', 'Down'],
    correctIndex: 1,
    explanation: 'Since it repeats every 4 steps: step 8 returns to Left, step 9 is Up, and step 10 is Right!',
  },
];

export const THINK_ABOUT_IT_PROMPTS = [
  {
    id: 'm-think-1',
    prompt: '1. Why is an algebraic rule like 3n + 2 faster than counting step by step when finding the 50th term?',
    placeholder: 'Explain how plugging n = 50 into 3n + 2 finds the answer directly...',
    sampleAnswer: 'Instead of adding +3 forty-nine times, you just substitute n = 50 once: 3(50) + 2 = 152!',
  },
  {
    id: 'm-think-2',
    prompt: '2. How can you tell whether 1, 4, 9, 16, 25 is a square pattern instead of an arithmetic pattern?',
    placeholder: 'Compare the differences between consecutive terms...',
    sampleAnswer: 'An arithmetic pattern always has the SAME difference between terms, whereas 1, 4, 9, 16, 25 has growing odd differences (+3, +5, +7, +9) and equals n × n.',
  },
];

export const MASTERED_SKILLS = [
  'Extending increasing, decreasing & doubling sequences',
  'Spotting missing terms & odd-one-out errors',
  'Visualizing Square (n²) & Triangular (n(n+1)/2) numbers',
  'Analyzing growing dot, tile & block shapes stage by stage',
  'Writing position-to-term algebraic rules like 3n + 2 & 2n + 1',
  'Predicting repeating rotations & geometric arrangements',
];

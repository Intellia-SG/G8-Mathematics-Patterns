/**
 * Phase 2: STORY — The Mystery of Pattern City (5 interactive chapters).
 */

export const STORY_CHAPTERS = [
  {
    id: 'ch1',
    sceneType: 'missing-sequence',
    title: 'Chapter 1: The Missing Sequence',
    shortText:
      'Power across Pattern City just flickered! The Central Bridge lights follow an arithmetic jump of +4 volts per lamp: 5, 9, 13, 17, ?. Help Tanvi & Byte find the missing bridge voltage!',
    highlightQuote: 'In an arithmetic sequence, every consecutive step adds (or subtracts) the exact same number!',
    byteMood: 'curious',
    byteLine: 'Check the steady jump: 5 → 9 → 13 → 17. What voltage lights up Lamp 5?',
    miniChallenge: {
      question: 'What is the 5th lamp value in 5, 9, 13, 17, ?:',
      options: ['20', '21', '22'],
      correct: '21',
      successMsg: 'Bridge power restored! 17 + 4 = 21!',
    },
  },
  {
    id: 'ch2',
    sceneType: 'growing-garden',
    title: 'Chapter 2: The Growing Garden',
    shortText:
      'Next stop: Sky Garden! Each glowing flowerbed grows in neat L-shaped borders: Stage 1 has 1 tile, Stage 2 has 4 tiles, Stage 3 has 7 tiles. Every new stage adds 3 fresh border tiles!',
    highlightQuote: 'Visual shape patterns grow systematically—each new stage adds a predictable block of tiles!',
    byteMood: 'explaining',
    byteLine: 'Count the added tiles: 1 → 4 (+3) → 7 (+3). How many tiles shine in Stage 4?',
    miniChallenge: {
      question: 'How many tiles will Stage 4 of the flowerbed contain?',
      options: ['9', '10', '11'],
      correct: '10',
      successMsg: 'Sky Garden bloomed! 7 + 3 = 10 tiles!',
    },
  },
  {
    id: 'ch3',
    sceneType: 'number-tower',
    title: 'Chapter 3: The Number Tower',
    shortText:
      'To unlock the Clockwork Number Tower, Tanvi discovered two ancient staircases: Square floors (1, 4, 9, 16...) and Triangular balconies (1, 3, 6, 10...). Notice triangles add +2, +3, +4!',
    highlightQuote: 'Square numbers build n × n grids; Triangular numbers stack 1 + 2 + 3 + ... + n!',
    byteMood: 'thinking',
    byteLine: 'We already stacked 1, 3, 6, 10 dots! Add +5 to unlock the 5th Triangular balcony!',
    miniChallenge: {
      question: 'What is the 5th Triangular Number after 1, 3, 6, 10?',
      options: ['14', '15', '16'],
      correct: '15',
      successMsg: 'Tower gears locked in! 10 + 5 = 15!',
    },
  },
  {
    id: 'ch4',
    sceneType: 'rule-machine',
    title: 'Chapter 4: The Rule Machine',
    shortText:
      'Byte repaired the City Rule Machine! Instead of counting all the way to Term 20, the machine links any position n directly to its value using the formula 3n + 2!',
    highlightQuote: 'An algebraic rule like 3n + 2 turns any position n straight into its exact term value!',
    byteMood: 'happy',
    byteLine: 'Plug position n = 10 straight into 3n + 2 to jump ahead instantly!',
    miniChallenge: {
      question: 'Using the rule 3n + 2, what is the value at position n = 10?',
      options: ['30', '32', '35'],
      correct: '32',
      successMsg: 'Rule Machine humming! 3(10) + 2 = 32!',
    },
  },
  {
    id: 'ch5',
    sceneType: 'restore-city',
    title: 'Chapter 5: Restore Pattern City',
    shortText:
      'One final master lock guards the Grand Beacon! Combine arithmetic (+5), square (n²), and repeating rotation rules to re-illuminate every skyline tower in Pattern City!',
    highlightQuote: 'Patterns connect numbers, geometry, and algebra—and now you hold all three keys!',
    byteMood: 'celebration',
    byteLine: 'Final lock: In 2n + 1, what is the 6th odd beacon value?',
    miniChallenge: {
      question: 'Compute the 6th term using 2n + 1 (at n = 6):',
      options: ['12', '13', '15'],
      correct: '13',
      successMsg: 'Pattern City is glowing bright! Enter the Math Pattern Lab!',
    },
  },
];

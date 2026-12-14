/**
 * Scoring, XP, and star rating helpers for Grade 8 Mathematics: Patterns.
 */

export function calculateStars(score, maxScore) {
  if (!maxScore || maxScore <= 0) return 0;
  const ratio = score / maxScore;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.65) return 2;
  if (ratio > 0) return 1;
  return 0;
}

export function calculateAccuracy(correctCount, totalCount) {
  if (!totalCount || totalCount <= 0) return 0;
  return Math.round((correctCount / totalCount) * 100);
}

export function getMasteryRank(xp, starsEarned) {
  if (starsEarned >= 15 && xp >= 450) {
    return {
      title: 'Grand Pattern Architect',
      badge: '🏛️',
      message: 'Outstanding mastery of arithmetic sequences, square & triangular numbers, geometry, and algebraic rules!',
    };
  }
  if (starsEarned >= 10 && xp >= 280) {
    return {
      title: 'Sequence Strategist',
      badge: '⚡',
      message: 'Strong command of term differences, shape stages, and nth-term expressions!',
    };
  }
  if (starsEarned >= 5 || xp >= 140) {
    return {
      title: 'Pattern Detective',
      badge: '🔭',
      message: 'Great progress! Explore more visual shapes and pattern rules to climb higher.',
    };
  }
  return {
    title: 'Pattern Explorer',
    badge: '✨',
    message: 'Great start! Try more Wonder mysteries, Pattern Labs, and Practice games!',
  };
}

export function createInitialProgressState() {
  return {
    currentPhase: 'home',
    completedPhases: [],
    wonderSolved: [],
    storyPage: 0,
    storySolved: [],
    storyCompleted: false,
    simulateVisitedLabs: [],
    simulateCompleted: false,
    unlockedGames: 1,
    completedGames: [],
    gameScores: {},
    xp: 0,
    bestStreak: 0,
    currentStreak: 0,
    quizCompleted: false,
    quizScore: 0,
    quizTotal: 5,
    earnedBadges: [],
    workbenchRuns: 0,
  };
}

import { BADGES } from '../data/badges.js';

/**
 * Evaluates newly earned badges from current progress state.
 * Returns { updatedBadges: string[], newlyEarned: Array<Badge> }.
 */
export function evaluateBadges(state) {
  const existing = new Set(state.earnedBadges || []);
  const shouldHave = new Set(existing);

  if ((state.wonderSolved || []).length >= 5) {
    shouldHave.add('curious-detective');
  }
  if (state.storyCompleted) {
    shouldHave.add('city-restorer');
  }
  if ((state.simulateVisitedLabs || []).length >= 5 || state.simulateCompleted) {
    shouldHave.add('lab-scientist');
  }
  if ((state.completedGames || []).length >= 3) {
    shouldHave.add('star-collector');
  }
  if ((state.completedGames || []).length >= 6) {
    shouldHave.add('pattern-architect');
  }
  if ((state.bestStreak || 0) >= 4) {
    shouldHave.add('streak-spark');
  }
  if ((state.workbenchRuns || 0) >= 1) {
    shouldHave.add('rule-explorer');
  }
  if (state.quizCompleted) {
    shouldHave.add('pattern-master');
  }

  const newlyEarned = BADGES.filter((b) => shouldHave.has(b.id) && !existing.has(b.id));
  return {
    updatedBadges: Array.from(shouldHave),
    newlyEarned,
  };
}

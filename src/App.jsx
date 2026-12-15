import React, { useEffect, useState } from 'react';
import FloatingPatternSymbols from './components/layout/FloatingPatternSymbols.jsx';
import JourneyBar from './components/layout/JourneyBar.jsx';
import RuleWorkbenchModal from './components/layout/RuleWorkbenchModal.jsx';
import IntroScreen from './components/phases/IntroScreen.jsx';
import WonderPhase from './components/phases/WonderPhase.jsx';
import StoryPhase from './components/phases/StoryPhase.jsx';
import SimulatePhase from './components/phases/SimulatePhase.jsx';
import PracticePhase from './components/phases/PracticePhase.jsx';
import ReflectPhase from './components/phases/ReflectPhase.jsx';
import { createInitialProgressState } from './utils/scoring.js';
import { evaluateBadges } from './utils/badgeEngine.js';
import { preloadStoryImages } from './components/shared/PatternStoryIllustration.jsx';
import { stopNarration, subscribeAudioNotice, unlockAudio, playSFX } from './utils/audio.js';

const STORAGE_KEY = 'intellia_g8_math_patterns_v1';
const VALID_PHASES = new Set(['home', 'wonder', 'story', 'simulate', 'practice', 'reflect']);

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = { ...createInitialProgressState(), ...JSON.parse(raw) };
    if (!VALID_PHASES.has(parsed.currentPhase)) parsed.currentPhase = 'home';
    return parsed;
  } catch {
    return createInitialProgressState();
  }
}

export default function App() {
  const [progress, setProgress] = useState(loadSavedState);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [workbenchOpen, setWorkbenchOpen] = useState(false);
  const [badgeToast, setBadgeToast] = useState(null);
  const [audioNotice, setAudioNotice] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  useEffect(() => {
    preloadStoryImages();
    return subscribeAudioNotice((msg) => setAudioNotice(msg));
  }, []);

  const applyProgressUpdate = (updater) => {
    setProgress((prev) => {
      const draft = updater(prev);
      const { updatedBadges, newlyEarned } = evaluateBadges(draft);
      if (newlyEarned.length > 0) {
        setBadgeToast(newlyEarned[0]);
        setTimeout(() => setBadgeToast(null), 4000);
      }
      return { ...draft, earnedBadges: updatedBadges };
    });
  };

  const navigatePhase = (phaseId) => {
    stopNarration();
    unlockAudio();
    applyProgressUpdate((prev) => ({ ...prev, currentPhase: phaseId }));
  };

  const markPhaseCompleted = (phaseId, nextPhaseId) => {
    stopNarration();
    applyProgressUpdate((prev) => {
      const doneSet = new Set(prev.completedPhases || []);
      doneSet.add(phaseId);
      return {
        ...prev,
        completedPhases: Array.from(doneSet),
        currentPhase: nextPhaseId || prev.currentPhase,
      };
    });
  };

  const handleToggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    if (!next) stopNarration();
    else {
      unlockAudio();
      playSFX('click');
    }
  };

  const handleSolveWonder = (puzzleId, xpBonus = 30) => {
    applyProgressUpdate((prev) => {
      if ((prev.wonderSolved || []).includes(puzzleId)) return prev;
      return {
        ...prev,
        wonderSolved: [...(prev.wonderSolved || []), puzzleId],
        xp: (prev.xp || 0) + xpBonus,
      };
    });
  };

  const handleSolveStoryChapter = (chapterId) => {
    applyProgressUpdate((prev) => {
      if ((prev.storySolved || []).includes(chapterId)) return prev;
      return {
        ...prev,
        storySolved: [...(prev.storySolved || []), chapterId],
        xp: (prev.xp || 0) + 20,
      };
    });
  };

  const handleVisitLab = (labId) => {
    applyProgressUpdate((prev) => {
      if ((prev.simulateVisitedLabs || []).includes(labId)) return prev;
      return {
        ...prev,
        simulateVisitedLabs: [...(prev.simulateVisitedLabs || []), labId],
        xp: (prev.xp || 0) + 15,
      };
    });
  };

  const handleRecordResult = (isCorrect) => {
    applyProgressUpdate((prev) => {
      if (isCorrect) {
        const nextStreak = (prev.currentStreak || 0) + 1;
        return {
          ...prev,
          currentStreak: nextStreak,
          bestStreak: Math.max(prev.bestStreak || 0, nextStreak),
          xp: (prev.xp || 0) + 25,
        };
      }
      return { ...prev, currentStreak: 0 };
    });
  };

  const handleCompleteGame = (gameId, gameNum, score, total, stars) => {
    applyProgressUpdate((prev) => {
      const doneSet = new Set(prev.completedGames || []);
      doneSet.add(gameId);
      const prevBestStars = prev.gameScores?.[gameId]?.stars || 0;
      const nextScores = {
        ...(prev.gameScores || {}),
        [gameId]: { score, total, stars: Math.max(prevBestStars, stars) },
      };
      return {
        ...prev,
        completedGames: Array.from(doneSet),
        unlockedGames: Math.min(6, Math.max(prev.unlockedGames || 1, gameNum + 1)),
        gameScores: nextScores,
        xp: (prev.xp || 0) + 40,
      };
    });
  };

  const handleRestart = () => {
    stopNarration();
    const fresh = createInitialProgressState();
    setProgress(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {}
  };

  return (
    <div className="app-container">
      <FloatingPatternSymbols />

      <JourneyBar
        currentPhase={progress.currentPhase}
        completedPhases={progress.completedPhases}
        onSelectPhase={navigatePhase}
        onGoHome={() => navigatePhase('home')}
        onOpenWorkbench={() => setWorkbenchOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {audioNotice && (
        <div
          style={{
            maxWidth: '920px',
            margin: '74px auto 0',
            padding: '8px 14px',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            color: '#fde68a',
            fontSize: '0.84rem',
            zIndex: 20,
          }}
        >
          🔊 {audioNotice}
        </div>
      )}

      {progress.currentPhase === 'home' && (
        <IntroScreen
          onStartJourney={() => navigatePhase('wonder')}
          onSelectPhase={navigatePhase}
          completedPhases={progress.completedPhases}
          xp={progress.xp || 0}
          onReset={handleRestart}
        />
      )}

      {progress.currentPhase === 'wonder' && (
        <WonderPhase
          solvedIds={progress.wonderSolved || []}
          onSolvePuzzle={handleSolveWonder}
          onCompletePhase={() => markPhaseCompleted('wonder', 'story')}
          audioEnabled={audioEnabled}
        />
      )}

      {progress.currentPhase === 'story' && (
        <StoryPhase
          storyPage={progress.storyPage || 0}
          storySolved={progress.storySolved || []}
          onChangePage={(page) =>
            applyProgressUpdate((prev) => ({ ...prev, storyPage: page }))
          }
          onSolveChapter={handleSolveStoryChapter}
          onCompleteStory={() => {
            applyProgressUpdate((prev) => ({ ...prev, storyCompleted: true, xp: (prev.xp || 0) + 40 }));
            markPhaseCompleted('story', 'simulate');
          }}
          audioEnabled={audioEnabled}
        />
      )}

      {progress.currentPhase === 'simulate' && (
        <SimulatePhase
          visitedLabs={progress.simulateVisitedLabs || []}
          onVisitLab={handleVisitLab}
          onCompleteSimulate={() => {
            applyProgressUpdate((prev) => ({ ...prev, simulateCompleted: true }));
            markPhaseCompleted('simulate', 'practice');
          }}
          audioEnabled={audioEnabled}
        />
      )}

      {progress.currentPhase === 'practice' && (
        <PracticePhase
          unlockedGames={progress.unlockedGames || 1}
          completedGames={progress.completedGames || []}
          gameScores={progress.gameScores || {}}
          xp={progress.xp || 0}
          audioEnabled={audioEnabled}
          onCompleteGame={handleCompleteGame}
          onRecordResult={handleRecordResult}
          onOpenWorkbench={() => setWorkbenchOpen(true)}
          onGoReflect={() => markPhaseCompleted('practice', 'reflect')}
        />
      )}

      {progress.currentPhase === 'reflect' && (
        <ReflectPhase
          progress={progress}
          onCompleteQuiz={(quizScore, quizTotal) =>
            applyProgressUpdate((prev) => {
              const doneSet = new Set(prev.completedPhases || []);
              doneSet.add('reflect');
              return {
                ...prev,
                quizCompleted: true,
                quizScore,
                quizTotal,
                completedPhases: Array.from(doneSet),
                xp: (prev.xp || 0) + quizScore * 20,
              };
            })
          }
          onRestartModule={handleRestart}
          audioEnabled={audioEnabled}
        />
      )}

      <RuleWorkbenchModal
        open={workbenchOpen}
        onClose={() => setWorkbenchOpen(false)}
        onUseWorkbench={() =>
          applyProgressUpdate((prev) => ({
            ...prev,
            workbenchRuns: (prev.workbenchRuns || 0) + 1,
            xp: (prev.xp || 0) + 5,
          }))
        }
      />

      {badgeToast && (
        <div className="badge-toast" role="status">
          <span style={{ fontSize: '1.8rem' }}>{badgeToast.icon}</span>
          <div>
            <div style={{ fontSize: '0.72rem', color: '#fbbf24', fontWeight: 800, textTransform: 'uppercase' }}>
              Badge Unlocked!
            </div>
            <div style={{ fontWeight: 800, color: '#f8fafc' }}>{badgeToast.title}</div>
          </div>
        </div>
      )}
    </div>
  );
}

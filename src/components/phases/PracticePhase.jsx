import React, { useEffect, useState } from 'react';
import { ArrowRight, Lock, Calculator, Volume2 } from 'lucide-react';
import { PRACTICE_GAMES } from '../../data/practiceGames.js';
import ByteMascot from '../shared/ByteMascot.jsx';
import NextTermGame from '../activities/NextTermGame.jsx';
import MissingNumberGame from '../activities/MissingNumberGame.jsx';
import ShapeDetectiveGame from '../activities/ShapeDetectiveGame.jsx';
import RuleFinderGame from '../activities/RuleFinderGame.jsx';
import PatternTableGame from '../activities/PatternTableGame.jsx';
import UltimateArchitectGame from '../activities/UltimateArchitectGame.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { playSFX, stopNarration, unlockAudio } from '../../utils/audio.js';
import { calculateStars } from '../../utils/scoring.js';

export default function PracticePhase({
  unlockedGames = 1,
  completedGames = [],
  gameScores = {},
  xp = 0,
  audioEnabled = true,
  onCompleteGame,
  onRecordResult,
  onOpenWorkbench,
  onGoReflect,
}) {
  const [activeGameId, setActiveGameId] = useState(null);

  useEffect(() => {
    if (!activeGameId && audioEnabled) {
      speakByteLine(
        'Welcome to the Mathematics Pattern Arcade! Complete each mission in order to unlock all six games!',
        'encouraging',
        true
      );
    }
    return () => stopNarration();
  }, [activeGameId, audioEnabled]);

  const totalStars = PRACTICE_GAMES.reduce((acc, g) => {
    const rec = gameScores[g.id];
    return acc + (rec ? rec.stars : 0);
  }, 0);

  const handleGameFinish = (game, score, total) => {
    const stars = calculateStars(score, total);
    onCompleteGame(game.id, game.num, score, total, stars);
    speakByteLine(
      `Way to go! You completed ${game.title} and earned ${stars} stars!`,
      'celebration',
      audioEnabled
    );
    setActiveGameId(null);
  };

  const renderActiveGame = () => {
    const props = (game) => ({
      onFinish: (s, t) => handleGameFinish(game, s, t),
      onBack: () => setActiveGameId(null),
      onRecordResult,
    });
    const gObj = PRACTICE_GAMES.find((g) => g.id === activeGameId);
    if (!gObj) return null;
    if (activeGameId === 'next-term') return <NextTermGame {...props(gObj)} />;
    if (activeGameId === 'missing-number') return <MissingNumberGame {...props(gObj)} />;
    if (activeGameId === 'shape-detective') return <ShapeDetectiveGame {...props(gObj)} />;
    if (activeGameId === 'rule-finder') return <RuleFinderGame {...props(gObj)} />;
    if (activeGameId === 'pattern-table') return <PatternTableGame {...props(gObj)} />;
    if (activeGameId === 'ultimate-architect') return <UltimateArchitectGame {...props(gObj)} />;
    return null;
  };

  return (
    <div className="main-stage">
      <div className="phase-container">
        <div className="glass-card phase-card">
          <div className="phase-band phase-band--play" />
          {activeGameId ? (
            renderActiveGame()
          ) : (
            <>
              <div className="phase-header">
                <div>
                  <span className="phase-tag">PHASE 4 — PRACTICE · MATHEMATICS PATTERN ARCADE</span>
                  <h2>Six Progressive Pattern Challenges</h2>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="listen-pill-btn"
                    onClick={() => {
                      unlockAudio();
                      speakByteLine(
                        'Welcome to the Mathematics Pattern Arcade! Complete each game to unlock the next challenge!',
                        'encouraging',
                        true
                      );
                    }}
                  >
                    <Volume2 size={15} /> Hear Voice
                  </button>
                  <span className="sim-gloss-chip active">⭐ {totalStars} / 18 Stars</span>
                  <span className="sim-gloss-chip">⚡ {xp} XP</span>
                </div>
              </div>

              <div className="practice-arcade-layout">
                <div className="practice-cartoon-booth">
                  <ByteMascot expression={completedGames.length >= 6 ? 'celebration' : 'encouraging'} size={105} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginTop: 10, marginBottom: 6, color: '#fde68a' }}>
                    Pattern Arcade Host
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                    {completedGames.length === 0
                      ? 'Start with Game 1: Next Term Challenge to unlock Game 2!'
                      : completedGames.length < 6
                      ? `Nice streak! Complete Game ${Math.min(6, unlockedGames)} next to unlock higher pattern levels.`
                      : 'All 6 games conquered! Replay any game for 3 stars or enter Reflect!'}
                  </p>
                  <div className="sim-gloss-chip active" style={{ justifyContent: 'center', width: '100%' }}>
                    Unlocked: {unlockedGames} / 6 Games
                  </div>
                </div>

                <div>
                  <div className="practice-hub-grid">
                    {PRACTICE_GAMES.map((game) => {
                      const isUnlocked = game.num <= unlockedGames || completedGames.includes(game.id);
                      const rec = gameScores[game.id];
                      const isDone = completedGames.includes(game.id);

                      return (
                        <button
                          key={game.id}
                          type="button"
                          disabled={!isUnlocked}
                          className={`activity-hub-card ${!isUnlocked ? 'locked-card' : ''}`}
                          onClick={() => {
                            if (!isUnlocked) return;
                            playSFX('click');
                            setActiveGameId(game.id);
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                            <span className="arcade-icon-medallion" style={{ borderColor: game.color }}>
                              {isUnlocked ? game.icon : <Lock size={18} color="#94a3b8" />}
                            </span>
                            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: game.color }}>
                              {isDone && rec ? '⭐'.repeat(rec.stars || 1) : game.difficulty}
                            </span>
                          </div>
                          <div style={{ fontWeight: 800, fontSize: '1.02rem', color: '#f8fafc' }}>
                            {game.num}. {game.title}
                          </div>
                          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                            {game.subtitle}
                          </div>
                          <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                            <span className="arcade-play-pill">
                              {isUnlocked ? (isDone ? 'Replay Game →' : 'Play Game →') : `Locked · Finish Game ${game.num - 1}`}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    className="glossy-panel-cyan"
                    style={{
                      marginTop: 16,
                      padding: '14px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: '0.96rem' }}>
                        🧮 Need to test an nth-term formula like 3n + 2?
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        Open the quick Rule Calculator anytime to verify position-to-term outputs!
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          playSFX('click');
                          onOpenWorkbench();
                        }}
                      >
                        <Calculator size={15} /> Rule Calculator
                      </button>
                      <button
                        type="button"
                        className="btn-gold"
                        onClick={() => {
                          playSFX('celebrate');
                          onGoReflect();
                        }}
                      >
                        Reflect &amp; Scoreboard <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, Sparkles, RotateCcw, Volume2 } from 'lucide-react';
import { BADGES } from '../../data/badges.js';
import { PRACTICE_GAMES } from '../../data/practiceGames.js';
import { MASTERED_SKILLS, REFLECT_CHECK_QUESTIONS, THINK_ABOUT_IT_PROMPTS } from '../../data/patternContent.js';
import { getMasteryRank } from '../../utils/scoring.js';
import ByteMascot from '../shared/ByteMascot.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { playSFX, stopNarration, unlockAudio } from '../../utils/audio.js';

export default function ReflectPhase({
  progress,
  onCompleteQuiz,
  onRestartModule,
  audioEnabled = true,
}) {
  const [answers, setAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(progress.quizCompleted || false);
  const [thinkNotes, setThinkNotes] = useState({});
  const [revealedSamples, setRevealedSamples] = useState({});

  const totalStars = PRACTICE_GAMES.reduce(
    (sum, g) => sum + (progress.gameScores?.[g.id]?.stars || 0),
    0
  );
  const rank = getMasteryRank(progress.xp || 0, totalStars);

  useEffect(() => {
    if (audioEnabled) {
      speakByteLine(
        `Welcome to Phase 5 Reflect! You hold the rank of ${rank.title} with ${totalStars} stars!`,
        'celebration',
        true
      );
    }
    return () => stopNarration();
  }, [audioEnabled]);

  const computedScore = REFLECT_CHECK_QUESTIONS.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitCheck = () => {
    const score = computedScore;
    setQuizSubmitted(true);
    onCompleteQuiz(score, REFLECT_CHECK_QUESTIONS.length);
    playSFX('celebrate');
    try {
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
    } catch {}
    speakByteLine(
      `Congratulations Pattern Detective! You scored ${score} out of ${REFLECT_CHECK_QUESTIONS.length} on the Grade 8 Mathematics Pattern check!`,
      'celebration',
      audioEnabled
    );
  };

  return (
    <div className="main-stage">
      <div className="phase-container">
        <div className="glass-card phase-card">
          <div className="phase-band phase-band--reflect" />
          <div className="phase-header">
            <div>
              <span className="phase-tag">PHASE 5 — REFLECT · MATHEMATICAL MASTERY</span>
              <h2>Grade 8 Mathematics · Patterns Summary</h2>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className="listen-pill-btn"
                onClick={() => {
                  unlockAudio();
                  speakByteLine(
                    `You hold the rank of ${rank.title} with ${totalStars} stars and ${progress.xp || 0} experience points!`,
                    'celebration',
                    true
                  );
                }}
              >
                <Volume2 size={15} /> Hear Summary
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  playSFX('click');
                  onRestartModule();
                }}
              >
                <RotateCcw size={15} /> Restart Module
              </button>
            </div>
          </div>

          <div className="glossy-panel" style={{ padding: 20, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
              <ByteMascot expression="celebration" size={96} />
              <div>
                <span className="sim-gloss-chip active" style={{ marginBottom: 8 }}>
                  {rank.badge} Rank: {rank.title}
                </span>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '4px 0' }}>
                  {rank.message}
                </h2>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
              <div className="glossy-panel-cyan" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fbbf24' }}>⭐ {totalStars} / 18</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Arcade Stars Earned</div>
              </div>
              <div className="glossy-panel-cyan" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#38bdf8' }}>⚡ {progress.xp || 0} XP</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total Experience</div>
              </div>
              <div className="glossy-panel-cyan" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#34d399' }}>
                  {(progress.completedGames || []).length} / 6
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Games Completed</div>
              </div>
              <div className="glossy-panel-cyan" style={{ padding: 14, textAlign: 'center' }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, color: '#f472b6' }}>🔥 {progress.bestStreak || 0}x</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Best Accuracy Streak</div>
              </div>
            </div>
          </div>

          <div className="split-grid-2" style={{ marginBottom: 20, alignItems: 'start' }}>
            <div className="glossy-panel" style={{ padding: 18 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: 12, color: '#6ee7b7' }}>
                <Sparkles size={16} style={{ verticalAlign: 'middle' }} /> Mathematics Pattern Skills Mastered
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {MASTERED_SKILLS.map((skill) => (
                  <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.92rem', color: '#e2e8f0' }}>
                    <span style={{ color: '#34d399', fontWeight: 800 }}>✓</span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glossy-panel" style={{ padding: 18 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', marginBottom: 12, color: '#fde68a' }}>
                <Award size={16} style={{ verticalAlign: 'middle' }} /> Achievement Badges ({(progress.earnedBadges || []).length} / {BADGES.length})
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
                {BADGES.map((b) => {
                  const earned = (progress.earnedBadges || []).includes(b.id);
                  return (
                    <div
                      key={b.id}
                      style={{
                        padding: 10,
                        borderRadius: 12,
                        background: earned ? 'rgba(245, 158, 11, 0.14)' : 'rgba(255,255,255,0.03)',
                        border: earned ? '1px solid rgba(251, 191, 36, 0.45)' : '1px solid rgba(255,255,255,0.08)',
                        opacity: earned ? 1 : 0.52,
                      }}
                      title={b.description}
                    >
                      <div style={{ fontSize: '1.25rem' }}>{b.icon}</div>
                      <div style={{ fontWeight: 800, fontSize: '0.84rem', color: '#f8fafc' }}>{b.title}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="glossy-panel" style={{ padding: 20, marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#38bdf8' }}>
                Final Understanding Check
              </h3>
              {quizSubmitted && (
                <span className="sim-gloss-chip active">
                  Final Check Score: {progress.quizScore ?? computedScore} / {REFLECT_CHECK_QUESTIONS.length}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {REFLECT_CHECK_QUESTIONS.map((q, qIdx) => {
                const picked = answers[q.id];
                return (
                  <div key={q.id} style={{ padding: 14, borderRadius: 14, background: 'rgba(10,15,36,0.6)', border: '1px solid rgba(255,255,255,0.14)' }}>
                    <div style={{ fontWeight: 700, marginBottom: 10, fontSize: '0.96rem' }}>
                      {qIdx + 1}. {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {q.options.map((opt, oIdx) => {
                        const isSel = picked === oIdx;
                        let stateClass = isSel ? 'selected' : '';
                        if (quizSubmitted) {
                          if (oIdx === q.correctIndex) stateClass = 'correct';
                          else if (isSel && oIdx !== q.correctIndex) stateClass = 'wrong';
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            className={`option-card-btn ${stateClass}`}
                            onClick={() => {
                              playSFX('click');
                              setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div style={{ marginTop: 8, fontSize: '0.86rem', color: '#bae6fd' }}>
                        💡 {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
              <button type="button" className="btn-gold" onClick={handleSubmitCheck}>
                <CheckCircle2 size={16} /> Submit Understanding Check
              </button>
            </div>
          </div>

          <div className="glossy-panel" style={{ padding: 20 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: '#fde68a', marginBottom: 12 }}>
              Think About It · Mathematical Pattern Reasoning
            </h3>
            <div className="split-grid-2">
              {THINK_ABOUT_IT_PROMPTS.map((item) => (
                <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label style={{ fontWeight: 700, fontSize: '0.92rem', color: '#f8fafc' }}>{item.prompt}</label>
                  <textarea
                    rows={3}
                    placeholder={item.placeholder}
                    value={thinkNotes[item.id] || ''}
                    onChange={(e) => setThinkNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 12,
                      background: '#0a0f24',
                      border: '1px solid rgba(255,255,255,0.16)',
                      color: '#f8fafc',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9rem',
                    }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                      onClick={() => {
                        playSFX('click');
                        setRevealedSamples((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      }}
                    >
                      {revealedSamples[item.id] ? 'Hide Sample Reasoning' : 'Compare with Byte Reasoning'}
                    </button>
                  </div>
                  {revealedSamples[item.id] && (
                    <div style={{ padding: '10px 12px', borderRadius: 10, background: 'rgba(16,185,129,0.14)', border: '1px solid rgba(52,211,153,0.4)', fontSize: '0.86rem', color: '#a7f3d0' }}>
                      🤖 {item.sampleAnswer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

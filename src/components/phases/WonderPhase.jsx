import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, HelpCircle, Volume2 } from 'lucide-react';
import { WONDER_MYSTERIES } from '../../data/patternContent.js';
import ByteMascot from '../shared/ByteMascot.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { playSFX, stopNarration, unlockAudio } from '../../utils/audio.js';

const ORB_THEMES = [
  {
    bg: 'radial-gradient(circle at 32% 28%, #bae6fd 0%, #38bdf8 48%, #0369a1 100%)',
    border: '#7dd3fc',
    glow: '0 8px 24px rgba(56, 189, 248, 0.45), inset 0 3px 6px rgba(255, 255, 255, 0.75)',
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, #bbf7d0 0%, #34d399 48%, #047857 100%)',
    border: '#6ee7b7',
    glow: '0 8px 24px rgba(52, 211, 153, 0.45), inset 0 3px 6px rgba(255, 255, 255, 0.75)',
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, #e9d5ff 0%, #a855f7 50%, #6b21a8 100%)',
    border: '#d8b4fe',
    glow: '0 8px 24px rgba(168, 85, 247, 0.45), inset 0 3px 6px rgba(255, 255, 255, 0.75)',
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, #fbcfe8 0%, #f472b6 50%, #be185d 100%)',
    border: '#f9a8d4',
    glow: '0 8px 24px rgba(244, 114, 182, 0.45), inset 0 3px 6px rgba(255, 255, 255, 0.75)',
  },
  {
    bg: 'radial-gradient(circle at 32% 28%, #c7d2fe 0%, #6366f1 50%, #3730a3 100%)',
    border: '#a5b4fc',
    glow: '0 8px 24px rgba(99, 102, 241, 0.45), inset 0 3px 6px rgba(255, 255, 255, 0.75)',
  },
];

const GOLD_ORB = {
  bg: 'radial-gradient(circle at 32% 28%, #fef9c3 0%, #facc15 52%, #ca8a04 100%)',
  border: '#fef08a',
  glow: '0 0 28px rgba(250, 204, 21, 0.65), inset 0 3px 8px rgba(255, 255, 255, 0.85)',
};

const JUMP_LABELS = {
  'w-next-add': '+3',
  'w-missing-shift': '+3',
  'w-odd-one-out': '+4?',
  'w-squares-doubling': 'n²',
  'w-dots-geometric': '+row',
};

export default function WonderPhase({
  solvedIds = [],
  onSolvePuzzle,
  onCompletePhase,
  audioEnabled = true,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pickedChoiceId, setPickedChoiceId] = useState(null);
  const [pickedOddVal, setPickedOddVal] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const mystery = WONDER_MYSTERIES[activeIdx];
  const isSolved = solvedIds.includes(mystery.id);
  const jumpTag = JUMP_LABELS[mystery.id] || '→';

  useEffect(() => {
    if (audioEnabled) {
      speakByteLine(`${mystery.title}. ${mystery.prompt}`, 'curious', true);
    } else {
      stopNarration();
    }
    return () => stopNarration();
  }, [activeIdx, audioEnabled, mystery.title, mystery.prompt]);

  const switchMystery = (idx) => {
    unlockAudio();
    playSFX('click');
    setActiveIdx(idx);
    setPickedChoiceId(null);
    setPickedOddVal(null);
    setFeedback(null);
    setShowHint(false);
  };

  const celebrateWin = (msg) => {
    playSFX('correct');
    setFeedback({ ok: true, msg });
    onSolvePuzzle(mystery.id, 30);
    speakByteLine(msg, 'celebration', audioEnabled);
    try {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.65 } });
    } catch {}
  };

  const handleSelectChoice = (choice) => {
    unlockAudio();
    setPickedChoiceId(choice.id);
    if (choice.correct) {
      celebrateWin(choice.explanation);
    } else {
      playSFX('wrong');
      setFeedback({ ok: false, msg: choice.explanation });
    }
  };

  const handlePickOddNumber = (term) => {
    if (mystery.type !== 'odd-one-out') return;
    unlockAudio();
    setPickedOddVal(term);
    if (term === mystery.oddValue) {
      celebrateWin(mystery.explanation);
    } else {
      playSFX('wrong');
      setFeedback({ ok: false, msg: `${term} fits the +4 rule! Tap the impostor number!` });
    }
  };

  const solvedAnswerDisplay =
    mystery.choices?.find((c) => c.correct)?.label?.replace(/\s*dots$/, '') || '';

  return (
    <div className="main-stage">
      <div className="phase-container">
        <div className="glass-card phase-card">
          <div className="phase-band phase-band--wonder" />

          <div className="phase-header">
            <div>
              <span className="phase-tag">PHASE 1 — WONDER · PATTERN DETECTIVE</span>
              <h2>Crack the Glowing Number &amp; Shape Mysteries!</h2>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="listen-pill-btn"
                onClick={() => {
                  unlockAudio();
                  speakByteLine(`${mystery.title}. ${mystery.prompt}`, 'curious', true);
                }}
              >
                <Volume2 size={15} /> Hear Clue
              </button>
              <span className="sim-gloss-chip active">
                🔍 {solvedIds.length} / {WONDER_MYSTERIES.length} Solved
              </span>
            </div>
          </div>

          {/* Centered Mystery Tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
            {WONDER_MYSTERIES.map((m, idx) => {
              const done = solvedIds.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`sim-gloss-chip ${idx === activeIdx ? 'active' : ''}`}
                  style={{ minHeight: 36, padding: '6px 14px', fontSize: '0.84rem' }}
                  onClick={() => switchMystery(idx)}
                >
                  {done ? '✅' : `${idx + 1}.`} {m.title.replace(/!$/, '')}
                </button>
              );
            })}
          </div>

          {/* CENTERED GLOSSY SHOWCASE CARD */}
          <div
            className="glossy-panel"
            style={{
              maxWidth: 820,
              margin: '0 auto',
              padding: '24px 22px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 20,
            }}
          >
            {/* Compact Byte Prompt Pill */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
              <ByteMascot expression={feedback?.ok || isSolved ? 'celebration' : 'curious'} size={66} />
              <div style={{ maxWidth: 560, textAlign: 'left' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 900, color: '#fde047', letterSpacing: '0.06em' }}>
                  {mystery.badge.toUpperCase()}
                </div>
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4 }}>
                  {mystery.prompt}
                </div>
              </div>
              <button
                type="button"
                className="btn-secondary"
                style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.82rem' }}
                onClick={() => {
                  playSFX('click');
                  setShowHint((v) => !v);
                }}
              >
                <HelpCircle size={14} /> {showHint ? 'Hide Hint' : 'Hint'}
              </button>
            </div>

            {showHint && (
              <div
                style={{
                  padding: '9px 16px',
                  borderRadius: 999,
                  background: 'rgba(250, 204, 21, 0.18)',
                  border: '1.5px solid rgba(250, 204, 21, 0.5)',
                  color: '#fef08a',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                }}
              >
                💡 {mystery.hint}
              </div>
            )}

            {/* CENTERPIECE: GLOSSY CIRCULAR NUMBER ORBS */}
            {mystery.sequence && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '18px 16px',
                  width: '100%',
                  borderRadius: 22,
                  background: 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.14), rgba(11, 17, 44, 0.86))',
                  border: '1.5px solid rgba(255, 255, 255, 0.16)',
                }}
              >
                {mystery.sequence.map((term, idx) => {
                  const isMissing = term === '?';
                  const isOddMode = mystery.type === 'odd-one-out';
                  const isPickedOdd = isOddMode && pickedOddVal === term;
                  const orbStyle = isMissing ? GOLD_ORB : ORB_THEMES[idx % ORB_THEMES.length];
                  const shownText = isMissing && (feedback?.ok || isSolved) ? solvedAnswerDisplay : term;

                  return (
                    <React.Fragment key={idx}>
                      <button
                        type="button"
                        disabled={!isOddMode}
                        onClick={() => handlePickOddNumber(term)}
                        className="cell-pop"
                        style={{
                          width: 74,
                          height: 74,
                          borderRadius: '50%',
                          background: isPickedOdd
                            ? 'radial-gradient(circle at 32% 28%, #fecdd3 0%, #f43f5e 55%, #9f1239 100%)'
                            : orbStyle.bg,
                          border: isMissing
                            ? '3px dashed #fef08a'
                            : isPickedOdd
                            ? '3px solid #ffffff'
                            : `2.5px solid ${orbStyle.border}`,
                          boxShadow: orbStyle.glow,
                          color: isMissing ? '#0c0424' : '#ffffff',
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.55rem',
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: isOddMode ? 'pointer' : 'default',
                          textShadow: isMissing ? 'none' : '0 2px 6px rgba(0, 0, 0, 0.4)',
                          transition: 'transform 0.2s ease',
                        }}
                      >
                        {shownText}
                      </button>

                      {idx < mystery.sequence.length - 1 && (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 32 }}>
                          <span
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 900,
                              color: '#fde047',
                              fontFamily: 'var(--font-code)',
                            }}
                          >
                            {jumpTag}
                          </span>
                          <span style={{ color: '#7dd3fc', fontWeight: 900, fontSize: '1rem', lineHeight: 1 }}>→</span>
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            {/* Visual Dot Circles for Square / Triangular Mysteries */}
            {mystery.dotGridSide && (
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
                {[1, 2, 3, 4].map((side, sIdx) => (
                  <div
                    key={side}
                    style={{
                      padding: 10,
                      borderRadius: 18,
                      background: 'rgba(11, 17, 44, 0.72)',
                      border: '1.5px solid rgba(168, 85, 247, 0.4)',
                    }}
                  >
                    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${side}, 12px)`, gap: 4 }}>
                      {Array.from({ length: side * side }).map((_, k) => (
                        <span
                          key={k}
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: '50%',
                            background: ORB_THEMES[sIdx % ORB_THEMES.length].bg,
                            display: 'block',
                          }}
                        />
                      ))}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#fde047', marginTop: 6 }}>
                      {side}×{side} = {side * side}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {mystery.triStages && (
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
                {[1, 2, 3].map((stage, sIdx) => (
                  <div
                    key={stage}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 18,
                      background: 'rgba(11, 17, 44, 0.72)',
                      border: '1.5px solid rgba(52, 211, 153, 0.45)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    {Array.from({ length: stage }).map((_, rIdx) => (
                      <div key={rIdx} style={{ display: 'flex', gap: 4 }}>
                        {Array.from({ length: rIdx + 1 }).map((__, cIdx) => (
                          <span
                            key={cIdx}
                            style={{
                              width: 11,
                              height: 11,
                              borderRadius: '50%',
                              background: ORB_THEMES[(sIdx + 1) % ORB_THEMES.length].bg,
                              display: 'block',
                            }}
                          />
                        ))}
                      </div>
                    ))}
                    <span style={{ fontSize: '0.8rem', fontWeight: 900, color: '#86efac', marginTop: 4 }}>
                      {(stage * (stage + 1)) / 2} dots
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: GOLD_ORB.bg,
                    border: '3px dashed #fef08a',
                    boxShadow: GOLD_ORB.glow,
                    color: '#0c0424',
                    fontWeight: 900,
                    fontSize: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {feedback?.ok || isSolved ? '10' : '?'}
                </div>
              </div>
            )}

            {/* Centered Glossy Answer Buttons */}
            {mystery.choices ? (
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
                {mystery.choices.map((c) => {
                  const isPicked = pickedChoiceId === c.id;
                  const stateStyle =
                    isPicked && c.correct
                      ? { background: 'linear-gradient(135deg, #4ade80, #059669)', color: '#052e16', borderColor: '#ffffff' }
                      : isPicked && !c.correct
                      ? { background: 'linear-gradient(135deg, #fb7185, #be123c)', color: '#ffffff', borderColor: '#ffffff' }
                      : undefined;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="sim-gloss-chip"
                      style={{
                        minWidth: 112,
                        minHeight: 48,
                        fontSize: '1.15rem',
                        fontFamily: 'var(--font-display)',
                        ...stateStyle,
                      }}
                      onClick={() => handleSelectChoice(c)}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ fontSize: '0.94rem', fontWeight: 800, color: '#38bdf8' }}>
                👆 Tap the glowing circle above that breaks the pattern!
              </div>
            )}

            {/* Single Clean Feedback Banner (No Duplicate Theory Boxes) */}
            {(feedback || isSolved) && (
              <div
                style={{
                  width: '100%',
                  maxWidth: 640,
                  padding: '12px 18px',
                  borderRadius: 16,
                  background: feedback?.ok || isSolved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.18)',
                  border: `1.5px solid ${feedback?.ok || isSolved ? '#4ade80' : '#fb7185'}`,
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.96rem',
                }}
              >
                {feedback?.msg || mystery.formulaReveal}
              </div>
            )}

            {/* Next / Continue CTA */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 4 }}>
              {activeIdx < WONDER_MYSTERIES.length - 1 ? (
                <button type="button" className="btn-gold" onClick={() => switchMystery(activeIdx + 1)}>
                  Next Mystery <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    playSFX('celebrate');
                    onCompletePhase();
                  }}
                >
                  Enter Pattern City Story <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

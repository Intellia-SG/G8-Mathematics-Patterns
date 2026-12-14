import React from 'react';
import { RotateCcw, Volume2 } from 'lucide-react';
import ByteMascot from '../shared/ByteMascot.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { playSFX, unlockAudio } from '../../utils/audio.js';

const FLOW_NODES = [
  { id: 'wonder', icon: '🔍', title: 'Wonder', sub: 'Pattern Detective', border: '#c084fc', bg: 'rgba(88, 28, 135, 0.72)', glow: 'rgba(192, 132, 252, 0.55)' },
  { id: 'story', icon: '🏙️', title: 'Story', sub: 'Pattern City', border: '#fbbf24', bg: 'rgba(120, 53, 15, 0.72)', glow: 'rgba(251, 191, 36, 0.55)' },
  { id: 'simulate', icon: '🧪', title: 'Simulate', sub: '5 Math Labs', border: '#2dd4bf', bg: 'rgba(19, 78, 74, 0.72)', glow: 'rgba(45, 212, 191, 0.55)' },
  { id: 'practice', icon: '🎮', title: 'Practice', sub: '6 Math Games', border: '#34d399', bg: 'rgba(6, 78, 59, 0.72)', glow: 'rgba(52, 211, 153, 0.55)' },
  { id: 'reflect', icon: '📝', title: 'Reflect', sub: 'Check & Badges', border: '#818cf8', bg: 'rgba(49, 46, 129, 0.72)', glow: 'rgba(129, 140, 248, 0.55)' },
];

const HOME_VOICE_LINE =
  'Hey Pattern Detective! Ready to uncover number sequences, square numbers, shapes, and algebraic rules?';

export default function IntroScreen({
  onStartJourney,
  onSelectPhase,
  completedPhases = [],
  xp = 0,
  onReset,
}) {
  const completedCount = ['wonder', 'story', 'simulate', 'practice', 'reflect'].filter((k) =>
    completedPhases.includes(k)
  ).length;

  return (
    <div className="main-stage">
      <div className="intro-screen-layout">
        <div className="grade-badge-pill">
          <span>✨ Intellia360 · Grade 8 · Mathematics · Patterns</span>
        </div>

        <h1 className="hero-main-title">
          Byte&apos;s Math <span className="hero-title-accent">Pattern Lab</span>
        </h1>

        <div className="intro-speech-pill-row">
          <ByteMascot expression="happy" size={88} />
          <div className="intro-white-pill">
            <span>&ldquo;{HOME_VOICE_LINE}&rdquo;</span>
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                speakByteLine(HOME_VOICE_LINE, 'happy', true);
              }}
              title="Listen to Byte"
              aria-label="Listen to Byte"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: 'none',
                background: '#2d1b6b',
                color: '#facc15',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Volume2 size={16} />
            </button>
          </div>
        </div>

        <p className="hero-subtitle">
          Discover arithmetic sequences, square &amp; triangular numbers, growing shapes, and algebraic rules like{' '}
          <strong style={{ color: '#fde047' }}>3n + 2</strong>!
        </p>

        {/* YOUR LEARNING JOURNEY 5-Phase Flow Card */}
        <div className="journey-flow-card">
          <div
            style={{
              fontFamily: 'var(--font-display)',
              color: '#facc15',
              fontSize: '0.98rem',
              letterSpacing: '0.08em',
              marginBottom: 14,
            }}
          >
            YOUR LEARNING JOURNEY
          </div>

          <div className="journey-flow-nodes" style={{ marginBottom: 12 }}>
            {FLOW_NODES.slice(0, 3).map((node, i) => {
              const done = completedPhases.includes(node.id);
              return (
                <React.Fragment key={node.id}>
                  {i > 0 && <span style={{ color: '#facc15', fontWeight: 900, fontSize: '1.25rem' }}>→</span>}
                  <button
                    type="button"
                    className="journey-node-btn"
                    onClick={() => {
                      playSFX('click');
                      onSelectPhase(node.id);
                    }}
                  >
                    <div
                      className="journey-node-circle"
                      style={{
                        border: `2px solid ${node.border}`,
                        background: node.bg,
                        boxShadow: `0 0 18px ${node.glow}`,
                      }}
                    >
                      {done ? '✅' : node.icon}
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{node.title}</span>
                    <span style={{ fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 700 }}>{node.sub}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <div className="journey-flow-nodes" style={{ gap: 22 }}>
            {FLOW_NODES.slice(3).map((node, i) => {
              const done = completedPhases.includes(node.id);
              return (
                <React.Fragment key={node.id}>
                  {i > 0 && <span style={{ color: '#facc15', fontWeight: 900, fontSize: '1.25rem' }}>→</span>}
                  <button
                    type="button"
                    className="journey-node-btn"
                    onClick={() => {
                      playSFX('click');
                      onSelectPhase(node.id);
                    }}
                  >
                    <div
                      className="journey-node-circle"
                      style={{
                        border: `2px solid ${node.border}`,
                        background: node.bg,
                        boxShadow: `0 0 18px ${node.glow}`,
                      }}
                    >
                      {done ? '✅' : node.icon}
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>{node.title}</span>
                    <span style={{ fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 700 }}>{node.sub}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="btn-begin-journey"
          onClick={() => {
            unlockAudio();
            playSFX('celebrate');
            onStartJourney();
          }}
        >
          <span>🚀</span>
          <span>{completedCount > 0 ? 'Continue Learning!' : 'Start Learning!'}</span>
        </button>

        <div className="intro-bottom-cards">
          <div className="intro-feature-box">
            <div style={{ fontSize: '1.4rem', marginBottom: 2 }}>🔢</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Number Sequences</span>
            <span style={{ fontSize: '0.82rem', color: '#cbd5e1', fontWeight: 700 }}>Differences, squares &amp; triangles</span>
          </div>
          <div className="intro-feature-box">
            <div style={{ fontSize: '1.4rem', marginBottom: 2 }}>📐</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>Shapes &amp; Rules</span>
            <span style={{ fontSize: '0.82rem', color: '#cbd5e1', fontWeight: 700 }}>Growing stages &amp; 3n + 2</span>
          </div>
          <div className="intro-feature-box">
            <div style={{ fontSize: '1.4rem', marginBottom: 2 }}>🏆</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>6 Math Games</span>
            <span style={{ fontSize: '0.82rem', color: '#cbd5e1', fontWeight: 700 }}>XP, stars &amp; badges</span>
          </div>
        </div>

        <div className="bottom-feature-tags">
          <div className="feature-tag-pill">📈 Progress: {completedCount} / 5 Phases</div>
          <div className="feature-tag-pill">⚡ {xp} XP Earned</div>
          {completedCount > 0 && onReset && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ minHeight: 36, padding: '6px 14px', fontSize: '0.86rem' }}
              onClick={() => {
                playSFX('click');
                onReset();
              }}
            >
              <RotateCcw size={14} />
              <span>Start Fresh</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

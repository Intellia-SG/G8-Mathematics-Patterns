import React from 'react';
import ByteMascot from './ByteMascot.jsx';

export default function FeedbackOverlay({
  open,
  correct,
  title,
  message,
  xpGain = 0,
  onContinue,
  continueLabel = 'Continue',
}) {
  if (!open) return null;

  return (
    <div className="feedback-overlay-backdrop" role="dialog" aria-modal="true">
      <div className={`feedback-modal-card ${correct ? 'correct' : 'incorrect'}`}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
          <ByteMascot expression={correct ? 'celebration' : 'encouraging'} size={96} />
        </div>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.5rem',
            color: correct ? '#6ee7b7' : '#fda4af',
            marginBottom: '8px',
          }}
        >
          {title || (correct ? 'Pattern Nailed!' : 'Almost There!')}
        </h3>
        <p style={{ color: '#e2e8f0', fontSize: '0.98rem', lineHeight: 1.55, marginBottom: '14px' }}>
          {message}
        </p>
        {correct && xpGain > 0 && (
          <div
            style={{
              display: 'inline-block',
              padding: '6px 16px',
              borderRadius: '999px',
              background: 'rgba(245, 158, 11, 0.2)',
              border: '1px solid rgba(251, 191, 36, 0.5)',
              color: '#fde68a',
              fontWeight: 800,
              marginBottom: '16px',
            }}
          >
            +{xpGain} XP Earned! ⚡
          </div>
        )}
        <div>
          <button type="button" className="btn-gold" onClick={onContinue} style={{ padding: '11px 28px' }}>
            {continueLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

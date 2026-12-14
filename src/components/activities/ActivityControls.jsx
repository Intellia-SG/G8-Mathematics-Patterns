import React from 'react';
import { HelpCircle, RotateCcw, ArrowLeft } from 'lucide-react';
import { playSFX } from '../../utils/audio.js';

export default function ActivityControls({
  title,
  roundIndex,
  totalRounds,
  score,
  showHint,
  onToggleHint,
  onReset,
  onBack,
  hintText,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '14px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '7px 14px', fontSize: '0.84rem' }}
            onClick={() => {
              playSFX('click');
              onBack();
            }}
          >
            <ArrowLeft size={14} /> Arcade Hub
          </button>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem' }}>{title}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="sim-gloss-chip active">
            Round {roundIndex + 1} / {totalRounds}
          </span>
          <span className="sim-gloss-chip" style={{ borderColor: '#fbbf24', color: '#fde68a' }}>
            Score: {score} / {totalRounds}
          </span>
          {hintText && (
            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => {
                playSFX('click');
                onToggleHint();
              }}
            >
              <HelpCircle size={14} /> {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            onClick={() => {
              playSFX('click');
              onReset();
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {showHint && hintText && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: '12px',
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(251, 191, 36, 0.45)',
            color: '#fef3c7',
            fontSize: '0.9rem',
          }}
        >
          💡 <strong>Byte Hint:</strong> {hintText}
        </div>
      )}
    </div>
  );
}

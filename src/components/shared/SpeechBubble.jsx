import React from 'react';
import { Volume2 } from 'lucide-react';
import ByteMascot from './ByteMascot.jsx';
import { speakByteLine } from '../../utils/narration.js';
import { unlockAudio } from '../../utils/audio.js';

export default function SpeechBubble({
  label = 'BYTE SAYS',
  text,
  expression = 'explaining',
  mascotSize = 72,
  onListen,
  listenLabel = 'Listen',
  children,
}) {
  return (
    <div
      className="glossy-panel"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '14px 18px',
        flexWrap: 'wrap',
      }}
    >
      <ByteMascot expression={expression} size={mascotSize} />
      <div style={{ flex: 1, minWidth: '210px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '4px', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: '#fbbf24',
            }}
          >
            {label}
          </span>
          {(onListen || text) && (
            <button
              type="button"
              className="listen-pill-btn"
              onClick={() => {
                unlockAudio();
                if (onListen) onListen();
                else speakByteLine(text, expression, true);
              }}
            >
              <Volume2 size={14} /> {listenLabel}
            </button>
          )}
        </div>
        <p style={{ color: '#eef2ff', fontSize: '0.96rem', lineHeight: 1.5, margin: 0 }}>{text}</p>
        {children}
      </div>
    </div>
  );
}

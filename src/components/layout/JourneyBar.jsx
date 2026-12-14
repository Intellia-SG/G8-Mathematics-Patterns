import React from 'react';
import { Home, Volume2, VolumeX, Calculator } from 'lucide-react';
import { JOURNEY_PHASES } from '../../data/patternContent.js';
import { playSFX } from '../../utils/audio.js';

export default function JourneyBar({
  currentPhase,
  completedPhases = [],
  onSelectPhase,
  onGoHome,
  onOpenWorkbench,
  audioEnabled,
  onToggleAudio,
}) {
  return (
    <>
      {currentPhase !== 'home' && (
        <button
          type="button"
          className="home-btn"
          onClick={() => {
            playSFX('click');
            onGoHome();
          }}
        >
          <Home size={16} />
          <span>Home</span>
        </button>
      )}

      {currentPhase !== 'home' && (
        <nav className="journey-bar" aria-label="Five-Phase Learning Journey">
          {JOURNEY_PHASES.map((phase, idx) => {
            const isActive = currentPhase === phase.id;
            const isDone = completedPhases.includes(phase.id);
            return (
              <React.Fragment key={phase.id}>
                <button
                  type="button"
                  className={`journey-step ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`}
                  onClick={() => {
                    playSFX('click');
                    onSelectPhase(phase.id);
                  }}
                >
                  <span className="journey-step-num">{isDone ? '✓' : phase.num}</span>
                  <span>{phase.emoji}</span>
                  <span className="journey-step-label">{phase.label}</span>
                </button>
                {idx < JOURNEY_PHASES.length - 1 && (
                  <span className={`journey-connector ${isDone ? 'filled' : ''}`} />
                )}
              </React.Fragment>
            );
          })}
        </nav>
      )}

      <div className="top-right-controls">
        <button
          type="button"
          className="lab-pill-btn"
          onClick={() => {
            playSFX('click');
            onOpenWorkbench();
          }}
        >
          <Calculator size={15} />
          <span>Rule Calculator</span>
        </button>
        <button
          type="button"
          className="audio-toggle-btn"
          onClick={onToggleAudio}
          title={audioEnabled ? 'Mute narration' : 'Enable narration'}
          aria-label={audioEnabled ? 'Mute narration audio' : 'Unmute narration audio'}
          style={{ color: audioEnabled ? '#fde047' : '#fda4af' }}
        >
          {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>
    </>
  );
}

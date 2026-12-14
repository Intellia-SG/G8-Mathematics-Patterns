import React, { useState } from 'react';
import { SHAPE_DETECTIVE_ROUNDS } from '../../data/practiceGames.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function ShapeDetectiveGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedId, setPickedId] = useState(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const round = SHAPE_DETECTIVE_ROUNDS[roundIdx];

  const handleChoose = (opt) => {
    setPickedId(opt.id);
    onRecordResult(opt.correct);
    if (opt.correct) {
      playSFX('correct');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Geometric Pattern Solved!',
        message: round.explanation,
        xpGain: 30,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Look Closer at the Stage Growth!',
        message: round.hint,
        xpGain: 0,
        nextScore: score,
      });
    }
  };

  const handleContinue = () => {
    const wasCorrect = overlay?.correct;
    const finalScore = overlay?.nextScore ?? score;
    setOverlay(null);
    if (!wasCorrect) return;
    if (roundIdx < SHAPE_DETECTIVE_ROUNDS.length - 1) {
      setRoundIdx((i) => i + 1);
      setPickedId(null);
      setShowHint(false);
    } else {
      onFinish(finalScore, SHAPE_DETECTIVE_ROUNDS.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 3 · Shape Pattern Detective"
        roundIndex={roundIdx}
        totalRounds={SHAPE_DETECTIVE_ROUNDS.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => setPickedId(null)}
        onBack={onBack}
        hintText={round.hint}
      />

      <SpeechBubble label={round.title} text={round.prompt} expression="curious" />

      <div
        style={{
          marginTop: 16,
          padding: 16,
          borderRadius: 18,
          background: '#f8fafc',
          color: '#1e1b4b',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 14,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {round.stages &&
          round.stages.map((st) => (
            <div
              key={st.stage}
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: '#e0f2fe',
                border: '2px solid #38bdf8',
                textAlign: 'center',
                minWidth: 105,
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 900, color: '#0369a1' }}>Stage {st.stage}</div>
              <div style={{ fontSize: '1.35rem', fontWeight: 900, color: '#1e1b4b', margin: '4px 0' }}>{st.count}</div>
              <div style={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 90 }}>
                {Array.from({ length: st.count }).map((_, k) => (
                  <span key={k} style={{ width: 9, height: 9, borderRadius: 3, background: '#4f46e5', display: 'inline-block' }} />
                ))}
              </div>
            </div>
          ))}

        {round.cycle &&
          round.cycle.map((sym, idx) => (
            <div
              key={idx}
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: '#f3e8ff',
                border: '2px solid #a855f7',
                textAlign: 'center',
                minWidth: 68,
              }}
            >
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#6b21a8' }}>S{idx + 1}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>{sym}</div>
            </div>
          ))}

        <div
          style={{
            padding: '16px 20px',
            borderRadius: 12,
            background: '#fef08a',
            border: '2.5px dashed #d97706',
            fontWeight: 900,
            color: '#92400e',
          }}
        >
          {round.cycle ? 'Stage 7: ?' : 'Stage 4: ?'}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
        {round.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`option-card-btn ${pickedId === opt.id ? (opt.correct ? 'correct' : 'wrong') : ''}`}
            onClick={() => handleChoose(opt)}
          >
            <span>{opt.label}</span>
          </button>
        ))}
      </div>

      <FeedbackOverlay
        open={Boolean(overlay)}
        correct={overlay?.correct}
        title={overlay?.title}
        message={overlay?.message}
        xpGain={overlay?.xpGain}
        onContinue={handleContinue}
        continueLabel={overlay?.correct ? (roundIdx === SHAPE_DETECTIVE_ROUNDS.length - 1 ? 'Finish Game 3' : 'Next Shape') : 'Try Again'}
      />
    </div>
  );
}

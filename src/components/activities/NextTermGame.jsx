import React, { useState } from 'react';
import { NEXT_TERM_ROUNDS } from '../../data/practiceGames.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function NextTermGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const round = NEXT_TERM_ROUNDS[roundIdx];

  const handleSelect = (opt) => {
    setPicked(opt);
    const isCorrect = opt === round.correct;
    onRecordResult(isCorrect);
    if (isCorrect) {
      playSFX('correct');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Exact Next Term!',
        message: round.explanation,
        xpGain: 25,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Check the Step Difference!',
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
    if (roundIdx < NEXT_TERM_ROUNDS.length - 1) {
      setRoundIdx((i) => i + 1);
      setPicked(null);
      setShowHint(false);
    } else {
      onFinish(finalScore, NEXT_TERM_ROUNDS.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 1 · Next Term Challenge"
        roundIndex={roundIdx}
        totalRounds={NEXT_TERM_ROUNDS.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => setPicked(null)}
        onBack={onBack}
        hintText={round.hint}
      />

      <SpeechBubble
        label={round.title}
        text="Look closely at how each number changes from left to right. Which number comes next?"
        expression="curious"
      />

      <div
        style={{
          marginTop: 16,
          padding: 18,
          borderRadius: 18,
          background: '#f8fafc',
          color: '#1e1b4b',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          justifyContent: 'center',
        }}
      >
        {round.sequence.map((val, idx) => (
          <div
            key={idx}
            style={{
              minWidth: 60,
              height: 56,
              borderRadius: 14,
              background: '#e0f2fe',
              border: '2px solid #38bdf8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-code)',
              fontWeight: 900,
              fontSize: '1.25rem',
            }}
          >
            {val}
          </div>
        ))}
        <div
          style={{
            minWidth: 60,
            height: 56,
            borderRadius: 14,
            background: '#fef08a',
            border: '2.5px dashed #d97706',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-code)',
            fontWeight: 900,
            fontSize: '1.25rem',
            color: '#92400e',
          }}
        >
          ?
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginTop: 16 }}>
        {round.options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`option-card-btn ${picked === opt ? (opt === round.correct ? 'correct' : 'wrong') : ''}`}
            style={{ justifyContent: 'center', fontFamily: 'var(--font-code)', fontSize: '1.2rem' }}
            onClick={() => handleSelect(opt)}
          >
            {opt}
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
        continueLabel={overlay?.correct ? (roundIdx === NEXT_TERM_ROUNDS.length - 1 ? 'Finish Game 1' : 'Next Round') : 'Try Again'}
      />
    </div>
  );
}

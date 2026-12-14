import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MISSING_NUMBER_ROUNDS } from '../../data/practiceGames.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function MissingNumberGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const round = MISSING_NUMBER_ROUNDS[roundIdx];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = guess.trim();
    const isCorrect = cleaned === round.answer;
    onRecordResult(isCorrect);

    if (isCorrect) {
      playSFX('correct');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Mystery Cracked!',
        message: round.explanation,
        xpGain: 30,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Not Quite Right!',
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
    if (roundIdx < MISSING_NUMBER_ROUNDS.length - 1) {
      setRoundIdx((i) => i + 1);
      setGuess('');
      setShowHint(false);
    } else {
      onFinish(finalScore, MISSING_NUMBER_ROUNDS.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 2 · Missing Number Mystery"
        roundIndex={roundIdx}
        totalRounds={MISSING_NUMBER_ROUNDS.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => setGuess('')}
        onBack={onBack}
        hintText={round.hint}
      />

      <SpeechBubble
        label={round.title}
        text="Type the missing number that keeps this sequence balanced from start to finish!"
        expression="thinking"
      />

      <form onSubmit={handleSubmit}>
        <div
          style={{
            marginTop: 16,
            padding: 18,
            borderRadius: 18,
            background: '#f8fafc',
            color: '#1e1b4b',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {round.terms.map((val, idx) =>
            val === '?' ? (
              <input
                key={idx}
                type="number"
                aria-label="Missing number input"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                placeholder="?"
                style={{
                  width: 82,
                  height: 58,
                  borderRadius: 14,
                  border: '3px solid #f59e0b',
                  background: '#fef9c3',
                  textAlign: 'center',
                  fontFamily: 'var(--font-code)',
                  fontWeight: 900,
                  fontSize: '1.25rem',
                  color: '#92400e',
                }}
              />
            ) : (
              <div
                key={idx}
                style={{
                  minWidth: 62,
                  height: 58,
                  borderRadius: 14,
                  background: '#ede9fe',
                  border: '2px solid #8b5cf6',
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
            )
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
          <button type="submit" className="btn-gold" disabled={!guess.trim()}>
            <CheckCircle2 size={16} /> Check Missing Term
          </button>
        </div>
      </form>

      <FeedbackOverlay
        open={Boolean(overlay)}
        correct={overlay?.correct}
        title={overlay?.title}
        message={overlay?.message}
        xpGain={overlay?.xpGain}
        onContinue={handleContinue}
        continueLabel={overlay?.correct ? (roundIdx === MISSING_NUMBER_ROUNDS.length - 1 ? 'Finish Game 2' : 'Next Mystery') : 'Retry'}
      />
    </div>
  );
}

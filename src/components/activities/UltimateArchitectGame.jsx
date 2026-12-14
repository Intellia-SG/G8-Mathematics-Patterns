import React, { useState } from 'react';
import { CheckCircle2, Rocket } from 'lucide-react';
import { ARCHITECT_CHALLENGES } from '../../data/practiceGames.js';
import { generateArithmeticSequence } from '../../utils/mathPatterns.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function UltimateArchitectGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState(null);
  const [customStart, setCustomStart] = useState(2);
  const [customDiff, setCustomDiff] = useState(3);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const challenge = ARCHITECT_CHALLENGES[roundIdx];
  const builtSeq = generateArithmeticSequence(customStart, customDiff, 5);

  const handleSubmit = () => {
    let isCorrect = false;
    let msg = '';

    if (challenge.type === 'custom-builder') {
      isCorrect =
        builtSeq.length === challenge.targetSequence.length &&
        builtSeq.every((v, idx) => v === challenge.targetSequence[idx]);
      msg = isCorrect
        ? 'You built [6, 11, 16, 21, 26] cleanly using Start = 6 and Difference = +5!'
        : challenge.hint;
    } else {
      isCorrect = pickedOption === challenge.correct;
      msg = isCorrect ? challenge.explanation : challenge.hint;
    }

    onRecordResult(isCorrect);
    if (isCorrect) {
      playSFX('celebrate');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Master Pattern Architect!',
        message: msg,
        xpGain: 50,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Keep Refining Your Pattern!',
        message: msg,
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
    if (roundIdx < ARCHITECT_CHALLENGES.length - 1) {
      setRoundIdx((i) => i + 1);
      setPickedOption(null);
      setShowHint(false);
    } else {
      onFinish(finalScore, ARCHITECT_CHALLENGES.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 6 · Ultimate Pattern Architect"
        roundIndex={roundIdx}
        totalRounds={ARCHITECT_CHALLENGES.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => {
          setPickedOption(null);
          setCustomStart(2);
          setCustomDiff(3);
        }}
        onBack={onBack}
        hintText={challenge.hint}
      />

      <SpeechBubble label={challenge.title} text={challenge.prompt} expression="encouraging" />

      {challenge.type === 'custom-builder' ? (
        <div className="glossy-panel" style={{ marginTop: 16, padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            <label style={{ fontWeight: 800, color: '#38bdf8', flex: 1, minWidth: 200 }}>
              Start Term (a) = {customStart}
              <input type="range" min={1} max={12} value={customStart} onChange={(e) => setCustomStart(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ fontWeight: 800, color: '#4ade80', flex: 1, minWidth: 200 }}>
              Common Difference (d) = +{customDiff}
              <input type="range" min={1} max={10} value={customDiff} onChange={(e) => setCustomDiff(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            {builtSeq.map((val, idx) => (
              <div
                key={idx}
                style={{
                  minWidth: 62,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: val === challenge.targetSequence[idx] ? 'rgba(34,197,94,0.22)' : '#0b112c',
                  border: val === challenge.targetSequence[idx] ? '2px solid #4ade80' : '1.5px solid #6366f1',
                  textAlign: 'center',
                  fontFamily: 'var(--font-code)',
                  fontWeight: 900,
                  fontSize: '1.15rem',
                }}
              >
                {val}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="btn-gold" onClick={handleSubmit}>
              <Rocket size={16} /> Lock Sequence
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
          {challenge.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`option-card-btn ${pickedOption === opt ? 'selected' : ''}`}
              onClick={() => {
                playSFX('click');
                setPickedOption(opt);
              }}
            >
              <span>{opt}</span>
            </button>
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button type="button" className="btn-gold" disabled={!pickedOption} onClick={handleSubmit}>
              <CheckCircle2 size={16} /> Submit Answer
            </button>
          </div>
        </div>
      )}

      <FeedbackOverlay
        open={Boolean(overlay)}
        correct={overlay?.correct}
        title={overlay?.title}
        message={overlay?.message}
        xpGain={overlay?.xpGain}
        onContinue={handleContinue}
        continueLabel={overlay?.correct ? (roundIdx === ARCHITECT_CHALLENGES.length - 1 ? 'Complete All 6 Games!' : 'Next Architect Challenge') : 'Adjust & Retry'}
      />
    </div>
  );
}

import React, { useState } from 'react';
import { RULE_FINDER_ROUNDS } from '../../data/practiceGames.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function RuleFinderGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedId, setPickedId] = useState(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const round = RULE_FINDER_ROUNDS[roundIdx];

  const handleChoose = (opt) => {
    setPickedId(opt.id);
    onRecordResult(opt.correct);
    if (opt.correct) {
      playSFX('correct');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Algebraic Rule Found!',
        message: opt.reason,
        xpGain: 35,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Test n = 1, 2, 3 Carefully!',
        message: opt.reason,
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
    if (roundIdx < RULE_FINDER_ROUNDS.length - 1) {
      setRoundIdx((i) => i + 1);
      setPickedId(null);
      setShowHint(false);
    } else {
      onFinish(finalScore, RULE_FINDER_ROUNDS.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 4 · Rule Finder"
        roundIndex={roundIdx}
        totalRounds={RULE_FINDER_ROUNDS.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => setPickedId(null)}
        onBack={onBack}
        hintText={round.hint}
      />

      <SpeechBubble
        label={round.title}
        text="Test position n = 1, 2, 3 in each formula and choose the exact algebraic rule for this sequence!"
        expression="explaining"
      />

      <div
        className="glossy-panel-cyan"
        style={{
          marginTop: 16,
          padding: 18,
          textAlign: 'center',
          fontFamily: 'var(--font-code)',
          fontSize: '1.35rem',
          fontWeight: 900,
          color: '#fde047',
        }}
      >
        {round.sequenceText}, ...
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginTop: 16 }}>
        {round.options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            className={`option-card-btn ${pickedId === opt.id ? (opt.correct ? 'correct' : 'wrong') : ''}`}
            style={{ justifyContent: 'center', fontFamily: 'var(--font-code)', fontSize: '1.18rem' }}
            onClick={() => handleChoose(opt)}
          >
            {opt.label}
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
        continueLabel={overlay?.correct ? (roundIdx === RULE_FINDER_ROUNDS.length - 1 ? 'Finish Game 4' : 'Next Rule') : 'Try Another'}
      />
    </div>
  );
}

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PATTERN_TABLE_ROUNDS } from '../../data/practiceGames.js';
import ActivityControls from './ActivityControls.jsx';
import SpeechBubble from '../shared/SpeechBubble.jsx';
import FeedbackOverlay from '../shared/FeedbackOverlay.jsx';
import { playSFX } from '../../utils/audio.js';

export default function PatternTableGame({ onFinish, onBack, onRecordResult }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [inputs, setInputs] = useState({});
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [overlay, setOverlay] = useState(null);

  const round = PATTERN_TABLE_ROUNDS[roundIdx];
  const editableRows = round.rows.filter((r) => r.editable);

  const handleCheck = (e) => {
    e.preventDefault();
    const allMatch = editableRows.every((r) => Number(inputs[r.n]) === r.expected);
    onRecordResult(allMatch);

    if (allMatch) {
      playSFX('correct');
      const nextScore = score + 1;
      setScore(nextScore);
      setOverlay({
        correct: true,
        title: 'Pattern Table Complete!',
        message: `Every position n maps cleanly through ${round.ruleLabel}!`,
        xpGain: 35,
        nextScore,
      });
    } else {
      playSFX('wrong');
      setOverlay({
        correct: false,
        title: 'Recheck Your Table Values!',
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
    if (roundIdx < PATTERN_TABLE_ROUNDS.length - 1) {
      setRoundIdx((i) => i + 1);
      setInputs({});
      setShowHint(false);
    } else {
      onFinish(finalScore, PATTERN_TABLE_ROUNDS.length);
    }
  };

  return (
    <div>
      <ActivityControls
        title="Game 5 · Pattern Table Challenge"
        roundIndex={roundIdx}
        totalRounds={PATTERN_TABLE_ROUNDS.length}
        score={score}
        showHint={showHint}
        onToggleHint={() => setShowHint((v) => !v)}
        onReset={() => setInputs({})}
        onBack={onBack}
        hintText={round.hint}
      />

      <SpeechBubble
        label={round.title}
        text={`Use the rule ${round.ruleLabel} to fill in the missing output values for each highlighted position n!`}
        expression="thinking"
      />

      <form onSubmit={handleCheck}>
        <div className="glossy-panel" style={{ marginTop: 16, padding: 18 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-code)' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(255,255,255,0.2)', color: '#38bdf8' }}>
                <th style={{ padding: 10, textAlign: 'left' }}>Position (n)</th>
                <th style={{ padding: 10, textAlign: 'left' }}>Rule</th>
                <th style={{ padding: 10, textAlign: 'right' }}>Term Value</th>
              </tr>
            </thead>
            <tbody>
              {round.rows.map((r) => (
                <tr key={r.n} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <td style={{ padding: 10, fontWeight: 900, color: '#fde047' }}>n = {r.n}</td>
                  <td style={{ padding: 10, color: '#cbd5e1' }}>{round.ruleLabel}</td>
                  <td style={{ padding: 10, textAlign: 'right' }}>
                    {r.editable ? (
                      <input
                        type="number"
                        aria-label={`Value for n=${r.n}`}
                        value={inputs[r.n] ?? ''}
                        onChange={(e) => setInputs((prev) => ({ ...prev, [r.n]: e.target.value }))}
                        placeholder="?"
                        style={{
                          width: 90,
                          height: 40,
                          borderRadius: 10,
                          border: '2px solid #facc15',
                          background: '#0b112c',
                          color: '#ffffff',
                          textAlign: 'center',
                          fontWeight: 900,
                          fontSize: '1.05rem',
                        }}
                      />
                    ) : (
                      <span style={{ fontWeight: 900, color: '#4ade80', fontSize: '1.1rem' }}>{r.value}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 14 }}>
          <button
            type="submit"
            className="btn-gold"
            disabled={editableRows.some((r) => String(inputs[r.n] ?? '').trim() === '')}
          >
            <CheckCircle2 size={16} /> Submit Table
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
        continueLabel={overlay?.correct ? (roundIdx === PATTERN_TABLE_ROUNDS.length - 1 ? 'Finish Game 5' : 'Next Table') : 'Recalculate'}
      />
    </div>
  );
}
